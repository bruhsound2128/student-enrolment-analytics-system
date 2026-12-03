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
async function callApi(url, options) {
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
async function loadDistricts() {
  const params = new URLSearchParams({ search: manageSearch.value, state: manageState.value, page: page });
  const data = await callApi('/api/districts?' + params);

  totalPages = Math.max(1, Math.ceil(data.count / data.page_size));
  manageCount.textContent = data.count + ' districts found';
  managePageText.textContent = 'Page ' + page + ' of ' + totalPages;
  managePrev.disabled = page === 1;
  manageNext.disabled = page >= totalPages;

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
function currentKey() {
  return {
    district_cd: selectedDistrict,
    class_no: document.getElementById('update-class').value,
    age: document.getElementById('update-age').value,
    gender: document.getElementById('update-gender').value,
  };
}

document.getElementById('show-current').addEventListener('click', async function () {
  try {
    const data = await callApi('/api/enrolment?' + new URLSearchParams(currentKey()));
    document.getElementById('update-students').value = data.students;
    showMessage('Current value: ' + formatNumber(data.students) + ' students.', false);
  } catch (error) {
    showMessage(error.message, true);
  }
});

updateForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  const students = document.getElementById('update-students').value;

  // Form validation
  if (students === '' || Number(students) < 0 || !Number.isInteger(Number(students))) {
    showMessage('Enter a whole number, 0 or more.', true);
    return;
  }

  try {
    const body = Object.assign(currentKey(), { students: Number(students) });
    await callApi('/api/enrolment', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    showMessage('Saved. The database now has ' + formatNumber(Number(students)) + ' students.', false);
    loadDistricts(); // refresh the totals in the table
  } catch (error) {
    showMessage(error.message, true);
  }
});

// ---------- Start ----------
function showOffline() {
  document.getElementById('offline-note').hidden = false;
  document.getElementById('manage-content').hidden = true;
}

// Fill the age and class lists
const classList = document.getElementById('update-class');
for (let i = 1; i <= 12; i++) classList.add(new Option('Class ' + i, i));
const ageList = document.getElementById('update-age');
for (let i = 4; i <= 23; i++) ageList.add(new Option(i + ' years', i));

callApi('/api/states')
  .then(function (states) {
    states.forEach(function (s) { manageState.add(new Option(s.state_name, s.state_name)); });
    return loadDistricts();
  })
  .catch(showOffline);
