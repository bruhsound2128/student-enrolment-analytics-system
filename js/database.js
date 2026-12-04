/*
===============================================================================
FILE PURPOSE: Adds interaction to the Database page's sample tables and SQL demos.

THREE FEATURES:
1. SAMPLE-TABLE TABS: buttons carry data-tab values and panels carry data-panel
   values. Clicking a tab marks it selected and hides every panel except the one
   whose name matches the clicked button.
2. QUERY OUTPUTS: each Show output button has data-target pointing to an output
   element id. setOutput() changes the element's hidden property, updates the
   accessible aria-expanded state, and changes the button label. A master button
   repeats that operation for every query output.
3. COPY SQL: each Copy SQL button has data-copy pointing to a <code> element.
   The Clipboard API copies that element's text. A promise callback temporarily
   changes the button label to Copied and then restores it.

WHY data-* ATTRIBUTES ARE USED:
They connect HTML controls to JavaScript behaviour without hard-coding a separate
click handler for every individual tab/output. dataset.tab, dataset.target and
dataset.copy read those custom attribute values.
===============================================================================
*/
// Database page: sample-data tabs, show/hide query output, copy SQL.

// ---------- Feature 1: tabs for the sample tables ----------
const tabButtons = document.querySelectorAll('[data-tab]');
const tabPanels = document.querySelectorAll('[data-panel]');

// Register click behaviour for each tab button instead of writing separate handlers.
tabButtons.forEach(function (button) {
  button.addEventListener('click', function () {
        // The data-tab attribute identifies which sample table panel this button should activate.
    const name = button.dataset.tab;

    tabButtons.forEach(function (b) {
      const active = b === button;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('border-brand', active);
      b.classList.toggle('text-brand', active);
      b.classList.toggle('border-transparent', !active);
      b.classList.toggle('text-muted', !active);
    });

        // Show the panel whose data-panel name matches the clicked tab; hide all other panels.
    tabPanels.forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== name;
    });
  });
});

// ---------- Feature 2: show / hide the output of each query ----------
// Reusable helper: show=true reveals the output; show=false hides it. It also keeps
// the button label and aria-expanded accessibility state consistent with visibility.
function setOutput(button, show) {
  const output = document.getElementById(button.dataset.target);
  output.hidden = !show;
  button.setAttribute('aria-expanded', String(show));
  button.textContent = show ? 'Hide output' : 'Show output';
}

const outputButtons = document.querySelectorAll('[data-target]');

outputButtons.forEach(function (button) {
  button.addEventListener('click', function () {
        // Read the current state from aria-expanded, then invert it to open or close this output.
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    setOutput(button, !isOpen);
  });
});

// "Show all / Hide all" button
const toggleAll = document.getElementById('toggle-all');
// Remember the master toggle state so its next click performs the opposite action.
let allOpen = false;

toggleAll.addEventListener('click', function () {
  allOpen = !allOpen;
  outputButtons.forEach(function (button) {
    setOutput(button, allOpen);
  });
  toggleAll.textContent = allOpen ? 'Hide all outputs' : 'Show all outputs';
});

// ---------- Feature 3: copy the SQL text ----------
document.querySelectorAll('[data-copy]').forEach(function (button) {
  button.addEventListener('click', function () {
        // data-copy contains the id of the code element; textContent retrieves only the SQL text.
    const sql = document.getElementById(button.dataset.copy).textContent;
        // Clipboard writing is asynchronous. The then() callback runs after the browser copies the text.
    navigator.clipboard.writeText(sql).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = 'Copy SQL'; }, 1500);
    });
  });
});
