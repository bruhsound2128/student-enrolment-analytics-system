/*
===============================================================================
FILE PURPOSE: Powers the Explorer page's state/class lookup and district table.

DATA FLOW OVERVIEW:
1. data.js defines the enrolmentData object before this file is loaded.
2. This file reads that object; it does not query MySQL or call the Flask API.
3. It fills dropdowns from the available state names and class numbers.
4. When the lookup form is submitted, it validates the state, calculates totals,
   and writes the result into existing HTML elements.
5. For the district table, it converts compact array rows into named objects.
6. Search and state filtering create a smaller list; sorting orders that list.
7. render() displays only one page of that list and updates pagination controls.
8. The download button converts the currently filtered/sorted list into CSV text.

KEY TERMS USED THROUGHOUT:
- DOM: the browser's object representation of the HTML page.
- Event: an action such as submit, input, change or click.
- Callback: a function passed to an event listener or array method to run later.
- filter(): keeps only array elements that pass a true/false test.
- sort(): rearranges the array in place using a comparison function.
- slice(): returns a section of an array without changing the original array.
- dataset: reads custom HTML data-* attributes, e.g. data-sort.
- textContent: changes visible text safely without interpreting it as HTML.
===============================================================================
*/
// Explorer page: quick lookup form + searchable district table.
// All data comes from enrolmentData (see data.js).

// Controls how many district records are displayed at once; pagination uses this constant.
const PAGE_SIZE = 15;

// ============ Part 1: quick lookup form ============
const lookupForm = document.getElementById('lookup-form');
const stateSelect = document.getElementById('lookup-state');
const classSelect = document.getElementById('lookup-class');
const stateError = document.getElementById('state-error');
const lookupResult = document.getElementById('lookup-result');

// Fill the drop-downs
// Object.keys gets each state property name; sort() puts the dropdown choices in alphabetical order.
const stateNames = Object.keys(enrolmentData.stateClass).sort();
const filterStateSelect = document.getElementById('filter-state');

// Create matching options in both state dropdowns so lookup and table filtering use the same source list.
stateNames.forEach(function (name) {
  stateSelect.add(new Option(name, name));
  filterStateSelect.add(new Option(name, name));
});
for (let i = 1; i <= 12; i++) {
  classSelect.add(new Option('Class ' + i, i));
}

// Run the lookup only when the user submits the form; event contains details about that submission.
lookupForm.addEventListener('submit', function (event) {
    // Stop the browser's default form submission/reload; JavaScript will calculate and show the result.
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

    // Find the selected state's 12 class records. Each record contains boys and girls counts.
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

    // Combine both gender counts to get the total for the selected state/class selection.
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
// Convert compact source arrays into readable objects. For example r[0] becomes row.state.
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

// Rebuild the visible district list whenever search text, state or sort order changes.
function applyFilters() {
  const text = searchBox.value.trim().toLowerCase();
  const state = filterStateSelect.value;

    // Keep a row only when BOTH its district name matches the text and its state matches the dropdown.
  visibleRows = allRows.filter(function (row) {
    const matchesText = row.district.toLowerCase().includes(text);
    const matchesState = state === '' || row.state === state;
    return matchesText && matchesState;
  });

    // Sort the filtered list. Strings use localeCompare; numeric columns use subtraction.
  // Returning a negative/positive number tells sort() which item should come first.
  visibleRows.sort(function (a, b) {
    const x = a[sortKey];
    const y = b[sortKey];
    const result = typeof x === 'string' ? x.localeCompare(y) : x - y;
    return sortDirection === 'asc' ? result : -result;
  });

  render();
}

// Draw the current page of rows and synchronise the count/page labels and button states.
function render() {
  const totalPages = Math.max(1, Math.ceil(visibleRows.length / PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;

    // Convert the page number into a zero-based array offset: page 1 starts at 0, page 2 at 15, etc.
  const start = (currentPage - 1) * PAGE_SIZE;
    // slice() extracts only this page's rows; the complete filtered array remains unchanged.
  const pageRows = visibleRows.slice(start, start + PAGE_SIZE);

  if (pageRows.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="text-muted">No district matches your search.</td></tr>';
  } else {
        // Turn each row object into a table-row HTML string, then join all strings into one HTML block.
    tableBody.innerHTML = pageRows.map(function (row) {
            // Avoid division by zero; otherwise calculate girls as a percentage of the district total.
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
// Re-filter on every text edit. Return to page 1 because the previous page may no longer exist.
searchBox.addEventListener('input', function () { currentPage = 1; applyFilters(); });
filterStateSelect.addEventListener('change', function () { currentPage = 1; applyFilters(); });

// Click a column heading to sort
// Attach one click handler to every sortable heading, identified by its data-sort attribute.
sortButtons.forEach(function (button) {
  button.addEventListener('click', function () {
        // Read the requested sort field from the clicked heading, e.g. district, state or total.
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
    // Create a temporary anchor because browsers download a file when an anchor with a download URL is clicked.
  const link = document.createElement('a');
    // Blob packages the CSV text as a file-like object; createObjectURL gives it a temporary local URL.
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  link.download = 'districts.csv';
  link.click();
});

applyFilters();
