/*
===============================================================================
FILE PURPOSE: Shared JavaScript used by the website pages.

HOW THIS FILE RUNS:
1. The browser downloads this file when a page includes <script src="js/main.js">.
2. The browser executes the statements from top to bottom after the HTML elements
   have been parsed (the script is placed near the end of the body).
3. It defines formatNumber(), then finds the mobile menu button and menu element.
4. It registers a click event. A click changes the menu's hidden CSS class and
   updates aria-expanded so assistive technology knows whether the menu is open.

IMPORTANT CONCEPTS:
- document.getElementById(...) finds one HTML element by its id attribute.
- addEventListener(...) registers code to run later when an event happens.
- classList.toggle('hidden') adds the class if absent and removes it if present.
- toLocaleString('en-US') formats a number with thousands separators.
- This file does not fetch data or change the database; it handles shared UI.
===============================================================================
*/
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
