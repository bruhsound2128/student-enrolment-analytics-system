// Explorer page: quick lookup form + searchable district table.
// All data comes from enrolmentData (see data.js).

const PAGE_SIZE = 15;

// ============ Part 1: quick lookup form ============
const lookupForm = document.getElementById('lookup-form');
const stateSelect = document.getElementById('lookup-state');
const classSelect = document.getElementById('lookup-class');
const stateError = document.getElementById('state-error');
const lookupResult = document.getElementById('lookup-result');

// Fill the drop-downs
const stateNames = Object.keys(enrolmentData.stateClass).sort();
const filterStateSelect = document.getElementById('filter-state');

stateNames.forEach(function (name) {
  stateSelect.add(new Option(name, name));
  filterStateSelect.add(new Option(name, name));
});
for (let i = 1; i <= 12; i++) {
  classSelect.add(new Option('Class ' + i, i));
}

lookupForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Form validation: a state must be chosen
  if (stateSelect.value === '') {
    stateError.hidden = false;
    stateSelect.setAttribute('aria-invalid', 'true');
    lookupResult.hidden = true;
    return;
  }
  stateError.hidden = true;
  stateSelect.removeAttribute('aria-invalid');

  const classes = enrolmentData.stateClass[stateSelect.value]; // 12 items
  let boys = 0;
  let girls = 0;
  let nationalTotal = 0;
  let label = 'Classes 1 to 12';

  if (classSelect.value === 'all') {
    classes.forEach(function (c) { boys += c.boys; girls += c.girls; });
    nationalTotal = enrolmentData.totals.boys + enrolmentData.totals.girls;
  } else {
    const index = Number(classSelect.value) - 1;
    boys = classes[index].boys;
    girls = classes[index].girls;
    nationalTotal = enrolmentData.classes[index].boys + enrolmentData.classes[index].girls;
    label = 'Class ' + classSelect.value;
  }

  const total = boys + girls;
  document.getElementById('result-title').textContent = stateSelect.value + ' · ' + label;
  document.getElementById('result-boys').textContent = formatNumber(boys);
  document.getElementById('result-girls').textContent = formatNumber(girls);
  document.getElementById('result-total').textContent = formatNumber(total);
  document.getElementById('result-note').textContent =
    'Girls are ' + (girls / total * 100).toFixed(2) + '% of this total. It is ' +
    (total / nationalTotal * 100).toFixed(2) + '% of the national recorded enrolment for ' + label.toLowerCase() + '.';
  lookupResult.hidden = false;
});

// ============ Part 2: district table ============
// Each row in enrolmentData.districts is: [state, district, boys, girls]
const allRows = enrolmentData.districts.map(function (r) {
  return { state: r[0], district: r[1], boys: r[2], girls: r[3], total: r[2] + r[3], girlShare: (r[2] + r[3]) === 0 ? 0 : r[3] / (r[2] + r[3]) };
});

const searchBox = document.getElementById('search-box');
const tableBody = document.getElementById('district-body');
const countText = document.getElementById('count-text');
const pageText = document.getElementById('page-text');
const prevButton = document.getElementById('prev-page');
const nextButton = document.getElementById('next-page');
const sortButtons = document.querySelectorAll('[data-sort]');

let sortKey = 'total';
let sortDirection = 'desc';
let currentPage = 1;
let visibleRows = allRows;

function applyFilters() {
  const text = searchBox.value.trim().toLowerCase();
  const state = filterStateSelect.value;

  visibleRows = allRows.filter(function (row) {
    const matchesText = row.district.toLowerCase().includes(text);
    const matchesState = state === '' || row.state === state;
    return matchesText && matchesState;
  });

  visibleRows.sort(function (a, b) {
    const x = a[sortKey];
    const y = b[sortKey];
    const result = typeof x === 'string' ? x.localeCompare(y) : x - y;
    return sortDirection === 'asc' ? result : -result;
  });

  render();
}

function render() {
  const totalPages = Math.max(1, Math.ceil(visibleRows.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageRows = visibleRows.slice(start, start + PAGE_SIZE);

  if (pageRows.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="text-muted">No district matches your search.</td></tr>';
  } else {
    tableBody.innerHTML = pageRows.map(function (row) {
      const share = row.total === 0 ? '–' : (row.girls / row.total * 100).toFixed(1) + '%';
      return '<tr>' +
        '<th scope="row" class="font-medium">' + row.district + '</th>' +
        '<td>' + row.state + '</td>' +
        '<td class="num">' + formatNumber(row.boys) + '</td>' +
        '<td class="num">' + formatNumber(row.girls) + '</td>' +
        '<td class="num">' + formatNumber(row.total) + '</td>' +
        '<td class="num">' + share + '</td>' +
        '</tr>';
    }).join('');
  }

  const shownFrom = visibleRows.length === 0 ? 0 : start + 1;
  const shownTo = start + pageRows.length;
  countText.textContent = 'Showing ' + shownFrom + '–' + shownTo + ' of ' + visibleRows.length + ' districts';
  pageText.textContent = 'Page ' + currentPage + ' of ' + totalPages;
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;
}

// Search and state filter
searchBox.addEventListener('input', function () { currentPage = 1; applyFilters(); });
filterStateSelect.addEventListener('change', function () { currentPage = 1; applyFilters(); });

// Click a column heading to sort
sortButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const key = button.dataset.sort;
    if (key === sortKey) {
      sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDirection = key === 'district' || key === 'state' ? 'asc' : 'desc';
    }

    sortButtons.forEach(function (b) {
      const th = b.parentElement;
      th.setAttribute('aria-sort', b === button ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none');
    });
    applyFilters();
  });
});

// Previous / next page
prevButton.addEventListener('click', function () { currentPage--; render(); });
nextButton.addEventListener('click', function () { currentPage++; render(); });

// Reset
document.getElementById('reset-button').addEventListener('click', function () {
  searchBox.value = '';
  filterStateSelect.value = '';
  currentPage = 1;
  applyFilters();
});

// Download the filtered rows as a CSV file
document.getElementById('download-button').addEventListener('click', function () {
  let csv = 'district,state,boys,girls,total\n';
  visibleRows.forEach(function (row) {
    csv += '"' + row.district + '","' + row.state + '",' + row.boys + ',' + row.girls + ',' + row.total + '\n';
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  link.download = 'districts.csv';
  link.click();
});

applyFilters();
