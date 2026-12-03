// Runs on every page.

// 1. Format numbers like 250,971,683 (same style as the EDA report)
function formatNumber(n) {
  return Number(n).toLocaleString('en-US');
}

// 2. Open / close the menu on small screens
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('menu');

menuButton.addEventListener('click', function () {
  const isHidden = menu.classList.toggle('hidden');
  menuButton.setAttribute('aria-expanded', String(!isHidden));
});
