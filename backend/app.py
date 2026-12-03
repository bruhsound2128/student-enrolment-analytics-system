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
    """Open MySQL, run one query, close. Returns rows (or the row count for writes)."""
    conn = mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "enrolment_db"),
    )
    cur = conn.cursor(dictionary=True)
    try:
        cur.execute(sql, params)
        if write:
            conn.commit()
            return cur.rowcount
        return cur.fetchone() if one else cur.fetchall()
    finally:
        cur.close()
        conn.close()


@app.errorhandler(mysql.connector.Error)
def database_error(error):
    return jsonify(error="Database error: " + str(error)), 500


# ---------- API ----------
@app.get("/api/states")
def list_states():
    return jsonify(run_query("SELECT state_name FROM state ORDER BY state_name"))


@app.get("/api/districts")
def search_districts():
    """Search by name, filter by state, 15 per page."""
    search = "%" + request.args.get("search", "").strip() + "%"
    state = request.args.get("state", "")
    page = max(1, int(request.args.get("page", 1)))

    where = "WHERE d.district_name LIKE %s AND (%s = '' OR s.state_name = %s)"
    params = (search, state, state)

    count = run_query(
        "SELECT COUNT(*) AS n FROM district d JOIN state s ON d.state_cd = s.state_cd " + where,
        params, one=True)["n"]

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
    """Reads district_cd, class_no, age, gender from the request."""
    data = request.get_json(silent=True) or request.args
    try:
        key = (int(data["district_cd"]), int(data["class_no"]), int(data["age"]), data["gender"])
    except (KeyError, ValueError):
        abort(400, "district_cd, class_no, age and gender are required")
    if key[3] not in ("Boys", "Girls"):
        abort(400, "gender must be Boys or Girls")
    return key


FIND_ROW = ("SELECT students FROM enrolment "
            "WHERE district_cd = %s AND class_no = %s AND age = %s AND gender = %s")


@app.get("/api/enrolment")
def get_enrolment():
    row = run_query(FIND_ROW, read_key(), one=True)
    if row is None:
        return jsonify(error="No record for that combination"), 404
    return jsonify(row)


@app.put("/api/enrolment")
def update_enrolment():
    key = read_key()
    try:
        students = int(request.get_json()["students"])
    except (KeyError, TypeError, ValueError):
        return jsonify(error="students must be a number"), 400
    if students < 0:
        return jsonify(error="students cannot be negative"), 400
    if run_query(FIND_ROW, key, one=True) is None:
        return jsonify(error="No record for that combination"), 404

    run_query("UPDATE enrolment SET students = %s "
              "WHERE district_cd = %s AND class_no = %s AND age = %s AND gender = %s",
              (students,) + key, write=True)
    return jsonify(ok=True, students=students)


@app.errorhandler(400)
def bad_request(error):
    return jsonify(error=error.description), 400


# ---------- Serve the website pages ----------
@app.get("/")
def home():
    return send_from_directory(SITE_FOLDER, "index.html")


@app.get("/<path:name>")
def site_file(name):
    # Only website files, never the backend folder (it holds your .env password)
    if name.startswith("backend") or not name.endswith((".html", ".css", ".js", ".png")):
        abort(404)
    return send_from_directory(SITE_FOLDER, name)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
