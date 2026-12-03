# Creates the database and fills it from the CSV.  Run once:  python load_data.py
import os
import pandas as pd
import mysql.connector
from dotenv import load_dotenv

load_dotenv()
HERE = os.path.dirname(os.path.abspath(__file__))

# 1. Connect to MySQL (no database chosen yet, schema.sql creates it)
conn = mysql.connector.connect(
    host=os.getenv("DB_HOST", "localhost"),
    user=os.getenv("DB_USER", "root"),
    password=os.getenv("DB_PASSWORD", ""),
)
cur = conn.cursor()

# 2. Run schema.sql (creates the 4 tables)
with open(os.path.join(HERE, "schema.sql")) as f:
    for statement in f.read().split(";"):
        if statement.strip():
            cur.execute(statement)

# 3. Read the CSV
df = pd.read_csv(os.path.join(HERE, "data", "enrolment_age_2019_20.csv"))

def tidy(name):
    return name.title() if name.isupper() else name   # KUPWARA -> Kupwara

# 4. Fill the small tables
states = df[["state_cd", "state_name"]].drop_duplicates()
cur.executemany("INSERT INTO state VALUES (%s, %s)",
                [(int(a), b) for a, b in states.values])

districts = df[["district_cd", "district_name", "state_cd"]].drop_duplicates()
cur.executemany("INSERT INTO district VALUES (%s, %s, %s)",
                [(int(a), tidy(b), int(c)) for a, b, c in districts.values])

stages = {1: "Primary", 6: "Upper primary", 9: "Secondary", 11: "Senior secondary"}
def stage(n):
    return stages[max(k for k in stages if k <= n)]
cur.executemany("INSERT INTO class_level VALUES (%s, %s)", [(n, stage(n)) for n in range(1, 13)])

# 5. Fill enrolment: each CSV row becomes 24 rows (12 classes x boys/girls)
rows = []
for r in df.itertuples(index=False):
    row = r._asdict()
    for n in range(1, 13):
        rows.append((int(row["district_cd"]), n, int(row["age"]), "Boys",  int(row[f"class_{n}_boys"])))
        rows.append((int(row["district_cd"]), n, int(row["age"]), "Girls", int(row[f"class_{n}_girls"])))

sql = "INSERT INTO enrolment (district_cd, class_no, age, gender, students) VALUES (%s, %s, %s, %s, %s)"
for i in range(0, len(rows), 10000):
    cur.executemany(sql, rows[i:i + 10000])
    print("inserted", min(i + 10000, len(rows)), "of", len(rows))

conn.commit()
conn.close()
print("Done. Database enrolment_db is ready.")
