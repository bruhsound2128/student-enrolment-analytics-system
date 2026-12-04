/*
===============================================================================
FILE PURPOSE: Implements the Manage page, connecting browser UI to Flask and MySQL.

FULL REQUEST/RESPONSE FLOW:
1. A user searches for a district. loadDistricts() builds URL query parameters.
2. callApi() sends an HTTP request with fetch() to a Flask route in backend/app.py.
3. Flask runs SQL against MySQL and returns JSON.
4. response.json() converts the response body into a JavaScript object.
5. loadDistricts() uses the returned rows to build the visible district table.
6. Clicking Update selects a district and reveals the edit form.
7. currentKey() gathers the four columns that uniquely identify one enrolment row:
   district_cd, class_no, age and gender.
8. Show current value sends a GET request to read that row.
9. Save validates the new count, sends a PUT request with JSON, and Flask updates
   MySQL. The page then refreshes district totals.

IMPORTANT ASYNC CONCEPTS:
- async marks a function that can use await and always returns a Promise.
- await pauses this function until the fetch/JSON operation finishes; it does not
  freeze the whole browser interface.
- try/catch handles failures such as network errors or API error responses.
- fetch() communicates with the backend over HTTP.
- URLSearchParams safely builds a query string from key/value pairs.
- JSON.stringify() converts a JavaScript object into request-body JSON text.
- Object.assign(currentKey(), { students: ... }) combines the record key and value.
- The frontend validates input for user feedback; the backend validates again so
  invalid values cannot be written by bypassing the webpage.
===============================================================================
*/
// Manage page: talks to the Flask backend (backend/app.py) which talks to MySQL.

const searchForm = document.getElementById('manage-search-form');
const manageSearch = document.getElementById('manage-search');
const manageState = document.getElementById('manage-state');
const manageBody = document.getElementById('manage-body');
const manageCount = document.getElementById('manage-count');
const managePageText = document.getElementById('manage-page-text');
const managePrev = document.getElementById('manage-prev');
const manageNext = document.getElementById('manage-next');
const updateForm = document.getElementById('update-form');
const updateTitle = document.getElementById('update-title');
const updateMessage = document.getElementById('update-message');

let page = 1;
let totalPages = 1;
let selectedDistrict = null; // the district chosen with the "Update" button

// Ask the backend for something. Throws an Error with a readable message if it fails.
// Shared HTTP helper used by all page features. url is the Flask endpoint; options can
// specify method, headers and body. It parses JSON and turns non-2xx responses into errors.
async function callApi(url, options) {
    // Send the request and wait for Flask to respond. fetch resolves even for HTTP 400/500,
  // so response.ok must be checked separately below.
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

function showMessage(text, isError) {
  updateMessage.textContent = text;
  updateMessage.className = 'text-sm mt-3 ' + (isError ? 'text-red-700' : 'text-brand font-medium');
}

// ---------- Search ----------
// Read current search controls, request one page of matching districts, and draw the table.
async function loadDistricts() {
    // URLSearchParams encodes the search, state and page values into a valid query string.
  const params = new URLSearchParams({ search: manageSearch.value, state: manageState.value, page: page });
  const data = await callApi('/api/districts?' + params);

  totalPages = Math.max(1, Math.ceil(data.count / data.page_size));
  manageCount.textContent = data.count + ' districts found';
  managePageText.textContent = 'Page ' + page + ' of ' + totalPages;
  managePrev.disabled = page === 1;
  manageNext.disabled = page >= totalPages;

    // Convert each JSON row into table markup. The Update button stores the district code/name
  // in data-* attributes so the click handler can identify which district was selected.
  manageBody.innerHTML = data.rows.map(function (row) {
    return '<tr>' +
      '<th scope="row" class="font-medium">' + row.district_name + '</th>' +
      '<td>' + row.state_name + '</td>' +
      '<td class="num">' + formatNumber(row.total) + '</td>' +
      '<td><button type="button" class="text-brand underline" data-district="' + row.district_cd +
      '" data-name="' + row.district_name + '">Update</button></td>' +
      '</tr>';
  }).join('') || '<tr><td colspan="4" class="text-muted">No district matches.</td></tr>';
}

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  page = 1;
  loadDistricts().catch(showOffline);
});
managePrev.addEventListener('click', function () { page--; loadDistricts(); });
manageNext.addEventListener('click', function () { page++; loadDistricts(); });

// ---------- Choose a district to update ----------
// Event delegation: one listener on the table body handles Update buttons created later
// by innerHTML. closest() finds the nearest clicked element carrying data-district.
manageBody.addEventListener('click', function (event) {
  const button = event.target.closest('[data-district]');
  if (!button) return;
  selectedDistrict = button.dataset.district;
  updateTitle.textContent = 'Update enrolment in ' + button.dataset.name;
  updateForm.hidden = false;
  showMessage('', false);
  updateForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ---------- Show current value / save new value ----------
// Build the identifying key for one enrolment record. These four fields together
// match the unique constraint in MySQL, so GET and PUT address exactly one row.
function currentKey() {
  return {
    district_cd: selectedDistrict,
    class_no: document.getElementById('update-class').value,
    age: document.getElementById('update-age').value,
    gender: document.getElementById('update-gender').value,
  };
}

// GET request: retrieve the current database value for the selected district/class/age/gender.
document.getElementById('show-current').addEventListener('click', async function () {
  try {
    const data = await callApi('/api/enrolment?' + new URLSearchParams(currentKey()));
    document.getElementById('update-students').value = data.students;
    showMessage('Current value: ' + formatNumber(data.students) + ' students.', false);
  } catch (error) {
    showMessage(error.message, true);
  }
});

// PUT request: validate the new count, send the identifying key plus students value,
// then show success or error feedback and refresh the district totals.
updateForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  const students = document.getElementById('update-students').value;

  // Form validation
  if (students === '' || Number(students) < 0 || !Number.isInteger(Number(students))) {
    showMessage('Enter a whole number, 0 or more.', true);
    return;
  }

  try {
        // Combine the four identifying fields with the new numeric count into one request object.
    const body = Object.assign(currentKey(), { students: Number(students) });
    await callApi('/api/enrolment', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
            // HTTP request bodies are text; JSON.stringify converts the object to JSON text.
      body: JSON.stringify(body),
    });
    showMessage('Saved. The database now has ' + formatNumber(Number(students)) + ' students.', false);
    loadDistricts(); // refresh the totals in the table
  } catch (error) {
    showMessage(error.message, true);
  }
});

// ---------- Start ----------
// Called when the initial API request fails. It hides controls that cannot work without
// Flask/MySQL and reveals the offline message already present in manage.html.
function showOffline() {
  document.getElementById('offline-note').hidden = false;
  document.getElementById('manage-content').hidden = true;
}

// Fill the age and class lists
const classList = document.getElementById('update-class');
for (let i = 1; i <= 12; i++) classList.add(new Option('Class ' + i, i));
const ageList = document.getElementById('update-age');
for (let i = 4; i <= 23; i++) ageList.add(new Option(i + ' years', i));

// Initialisation sequence: first fetch state names for the dropdown; after that succeeds,
// load the first district page. Any failure shows the offline notice.
callApi('/api/states')
  .then(function (states) {
    states.forEach(function (s) { manageState.add(new Option(s.state_name, s.state_name)); });
    return loadDistricts();
  })
  .catch(showOffline);
