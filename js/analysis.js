// Analysis page: draws the charts from enrolmentData (see data.js) using Chart.js.

const BOYS = '#2f5f8a';
const GIRLS = '#c8732a';

Chart.defaults.font.family = '"IBM Plex Sans", system-ui, sans-serif';
Chart.defaults.color = '#5d675f';
Chart.defaults.borderColor = '#e4dfd2';

const toMillions = (n) => n / 1000000;

// Tooltip shows the real number, not the rounded millions
function tooltipInMillions(context) {
  return context.dataset.label + ': ' + context.parsed.y.toFixed(2) + ' million';
}

// ---------- Chart 1: boys vs girls ----------
new Chart(document.getElementById('chart-gender'), {
  type: 'bar',
  data: {
    labels: ['Boys', 'Girls'],
    datasets: [{
      data: [toMillions(enrolmentData.totals.boys), toMillions(enrolmentData.totals.girls)],
      backgroundColor: [BOYS, GIRLS],
    }],
  },
  options: {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => c.parsed.y.toFixed(2) + ' million students' } },
    },
    scales: { y: { beginAtZero: true, title: { display: true, text: 'Students (millions)' } } },
  },
});

// ---------- Chart 2: class-wise (with Both / Boys / Girls buttons) ----------
const classChart = new Chart(document.getElementById('chart-class'), {
  type: 'bar',
  data: {
    labels: enrolmentData.classes.map((c) => 'Class ' + c.class),
    datasets: [
      { label: 'Boys', data: enrolmentData.classes.map((c) => toMillions(c.boys)), backgroundColor: BOYS },
      { label: 'Girls', data: enrolmentData.classes.map((c) => toMillions(c.girls)), backgroundColor: GIRLS },
    ],
  },
  options: {
    maintainAspectRatio: false,
    plugins: { tooltip: { callbacks: { label: tooltipInMillions } } },
    scales: { y: { beginAtZero: true, title: { display: true, text: 'Students (millions)' } } },
  },
});

document.querySelectorAll('[data-show]').forEach(function (button) {
  button.addEventListener('click', function () {
    const choice = button.dataset.show; // "both", "boys" or "girls"
    classChart.setDatasetVisibility(0, choice !== 'girls');
    classChart.setDatasetVisibility(1, choice !== 'boys');
    classChart.update();

    document.querySelectorAll('[data-show]').forEach(function (b) {
      const active = b === button;
      b.setAttribute('aria-pressed', String(active));
      b.classList.toggle('bg-brand', active);
      b.classList.toggle('text-white', active);
    });
  });
});

// ---------- Chart 3: age ----------
new Chart(document.getElementById('chart-age'), {
  type: 'line',
  data: {
    labels: enrolmentData.ages.map((a) => a.age),
    datasets: [{
      label: 'Total enrolment',
      data: enrolmentData.ages.map((a) => toMillions(a.boys + a.girls)),
      borderColor: '#24493d',
      backgroundColor: '#24493d',
      tension: 0.2,
    }],
  },
  options: {
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: tooltipInMillions } } },
    scales: {
      x: { title: { display: true, text: 'Age (years)' } },
      y: { beginAtZero: true, title: { display: true, text: 'Students (millions)' } },
    },
  },
});

// ---------- Chart 4: top 10 states ----------
const topStates = enrolmentData.states.slice(0, 10); // already sorted high to low
new Chart(document.getElementById('chart-states'), {
  type: 'bar',
  data: {
    labels: topStates.map((s) => s.name),
    datasets: [
      { label: 'Boys', data: topStates.map((s) => toMillions(s.boys)), backgroundColor: BOYS },
      { label: 'Girls', data: topStates.map((s) => toMillions(s.girls)), backgroundColor: GIRLS },
    ],
  },
  options: {
    indexAxis: 'y',
    maintainAspectRatio: false,
    plugins: {
      tooltip: { callbacks: { label: (c) => c.dataset.label + ': ' + c.parsed.x.toFixed(2) + ' million' } },
    },
    scales: {
      x: { stacked: true, title: { display: true, text: 'Students (millions)' } },
      y: { stacked: true },
    },
  },
});

// ---------- Chart 5: girls' share by class ----------
new Chart(document.getElementById('chart-share'), {
  type: 'line',
  data: {
    labels: enrolmentData.classes.map((c) => c.class),
    datasets: [{
      label: "Girls' share",
      data: enrolmentData.classes.map((c) => (c.girls / (c.boys + c.girls)) * 100),
      borderColor: GIRLS,
      backgroundColor: GIRLS,
      tension: 0.2,
    }],
  },
  options: {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => "Girls' share: " + c.parsed.y.toFixed(2) + '%' } },
    },
    scales: {
      x: { title: { display: true, text: 'Class' } },
      y: { min: 46, max: 50, title: { display: true, text: "Girls' share of enrolment (%)" } },
    },
  },
});
