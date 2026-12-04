"""
FLASK BACKEND FOR THE STUDENT ENROLMENT WEBSITE

This file is the bridge between the browser and the MySQL database. The browser
does not connect directly to MySQL: it sends HTTP requests to these Flask routes.
Each route validates request values, calls run_query() to execute parameterised
SQL, and returns a JSON response that the JavaScript frontend can understand.

ROUTE MAP
- GET /api/states: return state names for the Manage page dropdown.
- GET /api/districts: search/filter districts and return a paginated result.
- GET /api/enrolment: read one row using its four-part identifying key.
- PUT /api/enrolment: validate and update the student count for that row.
- GET / and /<path:name>: serve the website's HTML/CSS/JS/image files.

SECURITY/RELIABILITY IDEAS
- Database credentials are read from environment variables, not hard-coded here.
- SQL uses %s placeholders and a separate params tuple to avoid string-building
  user input directly into SQL statements.
- Connections and cursors are closed in a finally block, even if a query fails.
- API errors are returned as JSON with suitable HTTP status codes.
"""
# The backend. Run with:  python app.py   then open http://localhost:5000
import os
from flask import Flask, jsonify, request, send_from_directory, abort
import mysql.connector
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
SITE_FOLDER = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PAGE_SIZE = 15


def run_query(sql, params=(), one=False, write=False):
    """Run one parameterised SQL statement and always release database resources.

    sql: SQL statement containing %s placeholders where values belong.
    params: tuple/list of values supplied separately to the connector.
    one: when True, return one dictionary row; otherwise return all rows.
    write: when True, commit the transaction and return affected-row count.
    """
    """Open MySQL, run one query, close. Returns rows (or the row count for writes)."""
    # Open a fresh connection using values loaded from backend/.env. Defaults are for local development.
    conn = mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "enrolment_db"),
    )
    # dictionary=True means each returned row can be accessed by column name, e.g. row["students"].
    cur = conn.cursor(dictionary=True)
    try:
        # The connector binds params to %s placeholders; values are not concatenated into SQL text.
        cur.execute(sql, params)
        if write:
            # SELECT does not need a commit. INSERT/UPDATE/DELETE changes are made permanent here.
            conn.commit()
            return cur.rowcount
        return cur.fetchone() if one else cur.fetchall()
    finally:
        # Always release the cursor and connection, including when execute() raises an error.
        cur.close()
        conn.close()


@app.errorhandler(mysql.connector.Error)
def database_error(error):
    return jsonify(error="Database error: " + str(error)), 500


# ---------- API ----------
# GET routes are read-only endpoints: they return JSON and do not change stored records.
@app.get("/api/states")
def list_states():
    return jsonify(run_query("SELECT state_name FROM state ORDER BY state_name"))


@app.get("/api/districts")
def search_districts():
    """Return districts matching the optional text/state filters for one page."""
    """Search by name, filter by state, 15 per page."""
    # LIKE with % wildcards finds the search text anywhere in the district name.
    search = "%" + request.args.get("search", "").strip() + "%"
    state = request.args.get("state", "")
    page = max(1, int(request.args.get("page", 1)))

    where = "WHERE d.district_name LIKE %s AND (%s = '' OR s.state_name = %s)"
    params = (search, state, state)

    # Count separately so the frontend can calculate how many pages exist.
    count = run_query(
        "SELECT COUNT(*) AS n FROM district d JOIN state s ON d.state_cd = s.state_cd " + where,
        params, one=True)["n"]

    # GROUP BY combines all enrolment records belonging to each district into one total.
    # LIMIT and OFFSET implement server-side pagination instead of sending every district.
    rows = run_query(
        "SELECT d.district_cd, d.district_name, s.state_name, "
        "       CAST(SUM(e.students) AS UNSIGNED) AS total "
        "FROM district d "
        "JOIN state s ON d.state_cd = s.state_cd "
        "JOIN enrolment e ON e.district_cd = d.district_cd " + where +
        " GROUP BY d.district_cd, d.district_name, s.state_name "
        "ORDER BY total DESC LIMIT %s OFFSET %s",
        params + (PAGE_SIZE, (page - 1) * PAGE_SIZE))

    return jsonify(count=count, page=page, page_size=PAGE_SIZE, rows=rows)


def read_key():
    """Extract and validate the four values that identify one enrolment record."""
    """Reads district_cd, class_no, age, gender from the request."""
    # GET requests usually supply query-string arguments; PUT requests supply a JSON body.
    # This helper accepts either format so both endpoints share the same validation.
    data = request.get_json(silent=True) or request.args
    try:
        key = (int(data["district_cd"]), int(data["class_no"]), int(data["age"]), data["gender"])
    except (KeyError, ValueError):
        abort(400, "district_cd, class_no, age and gender are required")
    if key[3] not in ("Boys", "Girls"):
        abort(400, "gender must be Boys or Girls")
    return key


# Reuse one SELECT statement in both the read endpoint and the update endpoint's existence check.
# The four WHERE conditions correspond to the unique record key in the enrolment table.
FIND_ROW = ("SELECT students FROM enrolment "
            "WHERE district_cd = %s AND class_no = %s AND age = %s AND gender = %s")


@app.get("/api/enrolment")
def get_enrolment():
    """GET: look up the student count for the exact record key."""
    row = run_query(FIND_ROW, read_key(), one=True)
    if row is None:
        return jsonify(error="No record for that combination"), 404
    return jsonify(row)


@app.put("/api/enrolment")
def update_enrolment():
    """PUT: validate a new count and update the matching enrolment row."""
    key = read_key()
    try:
        students = int(request.get_json()["students"])
    except (KeyError, TypeError, ValueError):
        return jsonify(error="students must be a number"), 400
    if students < 0:
        return jsonify(error="students cannot be negative"), 400
    # Confirm the requested combination exists before attempting the UPDATE.
    if run_query(FIND_ROW, key, one=True) is None:
        return jsonify(error="No record for that combination"), 404

    # Update only the students field for the row identified by the four key values.
    run_query("UPDATE enrolment SET students = %s "
              "WHERE district_cd = %s AND class_no = %s AND age = %s AND gender = %s",
              (students,) + key, write=True)
    return jsonify(ok=True, students=students)


@app.errorhandler(400)
def bad_request(error):
    return jsonify(error=error.description), 400


# ---------- Serve the website pages ----------
# These routes serve static website files through Flask. The API routes above handle data separately.
@app.get("/")
def home():
    return send_from_directory(SITE_FOLDER, "index.html")


@app.get("/<path:name>")
def site_file(name):
    # Block access to backend files (especially .env) and unexpected file types.
    # Only website assets with the listed extensions are sent to the browser.
    if name.startswith("backend") or not name.endswith((".html", ".css", ".js", ".png")):
        abort(404)
    return send_from_directory(SITE_FOLDER, name)


# This block runs only when this file is started directly with `python app.py`.
# Importing app.py from another Python module will define the app but will not start a server.
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
