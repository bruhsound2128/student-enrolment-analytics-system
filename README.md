# Enrolment Register: Student Management (FSD I Integrated Project)

A front-end website for the Student Management project. It presents the database design and the exploratory data analysis of the UDISE Plus "Enrolment by Age and Class" dataset (2019-20).

**Team:** Prem (SCFU425043), Piyush (SCFU425046), Raj (SCFU425039), Rehan (SCFU425045)
**Live site:** TODO — replace this with the actual GitHub Pages URL before submission.

## Pages
| Page | What it has |
|---|---|
| `index.html` | Title, problem statement, dataset fact sheet, team, links to all pages |
| `database.html` | ER diagram, relational schema, sample data tabs, 6 SQL queries with output |
| `analysis.html` | Dataset description, data quality, 5 charts with insights, key findings |
| `explorer.html` | State/class lookup form, searchable and sortable district table, CSV download |
| `manage.html` | Search districts and update enrolment counts in MySQL (needs the backend) |
| `team.html` | Who built what, tools, file structure |

## JavaScript features
1. Mobile menu (all pages)
2. Tabs for sample tables, show/hide SQL output, copy SQL (Database)
3. Chart.js charts with a Boys / Girls / Both toggle (Analysis)
4. Lookup form with validation (Explorer)
5. Search, state filter, column sort, pagination and CSV download on the project data (Explorer)

## Run it
Open `index.html` in a browser. No build step. Tailwind CSS and Chart.js load from a CDN, so an internet connection is needed.

## Run with the MySQL backend (optional)
1. Install MySQL Server and make sure it is running.
2. In the `backend` folder, copy `.env.example` to `.env` and enter your MySQL password.
3. Install dependencies: `pip install -r requirements.txt`.
4. Run `python load_data.py` once to create and populate `enrolment_db`. **Warning:** `schema.sql` drops and recreates the project tables, so running the loader again deletes any changes made through the Manage page.
5. Run `python app.py`, then open http://127.0.0.1:5000. The Manage page uses this Flask API to read and update MySQL.

**Deployment note:** GitHub Pages hosts only the static HTML/CSS/JavaScript site; it cannot run this Flask/MySQL backend. The Manage page's database operations work locally as described above, or after deploying the Flask API and MySQL database to a separate backend host and configuring the frontend API URL.

## Deploy on GitHub Pages
Repository Settings > Pages > Deploy from branch > `main` / root.

## Screenshots
![Home](screenshots/index.png)
![Database](screenshots/database.png)
![Analysis](screenshots/analysis.png)
![Explorer](screenshots/explorer.png)
![Manage](screenshots/manage.png)
![Team](screenshots/team.png)

## Data
Ministry of Education, Department of School Education and Literacy, Government of India. Enrolment by Age and Class (UDISE Plus), OGD Platform India. https://www.data.gov.in/catalog/enrolment-age-and-class-udise-plus
