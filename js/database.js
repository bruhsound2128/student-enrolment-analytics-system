// Database page: sample-data tabs, show/hide query output, copy SQL.

// ---------- Feature 1: tabs for the sample tables ----------
const tabButtons = document.querySelectorAll('[data-tab]');
const tabPanels = document.querySelectorAll('[data-panel]');

tabButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const name = button.dataset.tab;

    tabButtons.forEach(function (b) {
      const active = b === button;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('border-brand', active);
      b.classList.toggle('text-brand', active);
      b.classList.toggle('border-transparent', !active);
      b.classList.toggle('text-muted', !active);
    });

    tabPanels.forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== name;
    });
  });
});

// ---------- Feature 2: show / hide the output of each query ----------
function setOutput(button, show) {
  const output = document.getElementById(button.dataset.target);
  output.hidden = !show;
  button.setAttribute('aria-expanded', String(show));
  button.textContent = show ? 'Hide output' : 'Show output';
}

const outputButtons = document.querySelectorAll('[data-target]');

outputButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    setOutput(button, !isOpen);
  });
});

// "Show all / Hide all" button
const toggleAll = document.getElementById('toggle-all');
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
    const sql = document.getElementById(button.dataset.copy).textContent;
    navigator.clipboard.writeText(sql).then(function () {
      button.textContent = 'Copied';
      setTimeout(function () { button.textContent = 'Copy SQL'; }, 1500);
    });
  });
});
