"""
ONE-TIME CSV-TO-MYSQL DATA LOADER

This script prepares the relational database and imports the UDISE Plus CSV. It
should be run only when intentionally creating/rebuilding the database, because
schema.sql contains DROP TABLE statements and the loader inserts the full dataset.

PROCESS
1. Connect to the MySQL server without selecting a database.
2. Execute schema.sql to create enrolment_db and its four related tables.
3. Read the source CSV with pandas.
4. Insert distinct state, district and class lookup rows.
5. Expand each source row into one Boys and one Girls record for each of 12 classes.
6. Insert enrolment records in batches, commit, then close the connection.
"""
# Creates the database and fills it from the CSV.  Run once:  python load_data.py
import os
import pandas as pd
import mysql.connector
from dotenv import load_dotenv

# Load DB_HOST, DB_USER, DB_PASSWORD and DB_NAME from the local .env file into environment variables.
load_dotenv()
# Build paths relative to this script, so it works regardless of the terminal current directory.
HERE = os.path.dirname(os.path.abspath(__file__))

# 1. Connect to MySQL (no database chosen yet, schema.sql creates it)
# Connect to the MySQL server itself. No database argument is supplied because schema.sql creates it.
conn = mysql.connector.connect(
    host=os.getenv("DB_HOST", "localhost"),
    user=os.getenv("DB_USER", "root"),
    password=os.getenv("DB_PASSWORD", ""),
)
cur = conn.cursor()

# 2. Run schema.sql (creates the 4 tables)
# Read the schema file and execute each semicolon-separated SQL statement in order.
# The schema creates the database/tables and drops existing tables first.
with open(os.path.join(HERE, "schema.sql")) as f:
    for statement in f.read().split(";"):
        if statement.strip():
            cur.execute(statement)

# 3. Read the CSV
# pandas loads the CSV into a DataFrame: rows represent district/age combinations and columns hold class/gender counts.
df = pd.read_csv(os.path.join(HERE, "data", "enrolment_age_2019_20.csv"))

# Normalise names written entirely in uppercase (e.g. KUPWARA) into title case for display.
def tidy(name):
    return name.title() if name.isupper() else name   # KUPWARA -> Kupwara

# 4. Fill the small tables
# Select only the state code/name columns and keep one copy of each distinct state.
states = df[["state_cd", "state_name"]].drop_duplicates()
cur.executemany("INSERT INTO state VALUES (%s, %s)",
                [(int(a), b) for a, b in states.values])

# District details repeat across ages in the CSV; drop_duplicates creates one lookup row per district.
districts = df[["district_cd", "district_name", "state_cd"]].drop_duplicates()
cur.executemany("INSERT INTO district VALUES (%s, %s, %s)",
                [(int(a), tidy(b), int(c)) for a, b, c in districts.values])

# A class is assigned to the latest school-stage boundary that is less than or equal to its class number.
stages = {1: "Primary", 6: "Upper primary", 9: "Secondary", 11: "Senior secondary"}
def stage(n):
    return stages[max(k for k in stages if k <= n)]
cur.executemany("INSERT INTO class_level VALUES (%s, %s)", [(n, stage(n)) for n in range(1, 13)])

# 5. Fill enrolment: each CSV row becomes 24 rows (12 classes x boys/girls)
# Build a list of enrolment tuples before inserting. Each source row expands into 12 classes x 2 genders = 24 records.
rows = []
# itertuples iterates efficiently over the DataFrame; index=False excludes the pandas row index.
for r in df.itertuples(index=False):
    row = r._asdict()
    for n in range(1, 13):
        rows.append((int(row["district_cd"]), n, int(row["age"]), "Boys",  int(row[f"class_{n}_boys"])))
        rows.append((int(row["district_cd"]), n, int(row["age"]), "Girls", int(row[f"class_{n}_girls"])))

sql = "INSERT INTO enrolment (district_cd, class_no, age, gender, students) VALUES (%s, %s, %s, %s, %s)"
# Insert in batches of 10,000 to avoid one enormous database request and reduce overhead.
for i in range(0, len(rows), 10000):
    cur.executemany(sql, rows[i:i + 10000])
    print("inserted", min(i + 10000, len(rows)), "of", len(rows))

# Commit all inserts together so the imported data is saved in MySQL.
conn.commit()
# Release the connection after the import is complete.
conn.close()
print("Done. Database enrolment_db is ready.")
