/* Visitor Counter for Beautiful Beaches */
(function () {
  'use strict';

  var COUNT_KEY = 'beautiful_beaches_visits';
  var SESSION_KEY = 'beautiful_beaches_counted';

  function init() {
    var counter = document.getElementById('visitor-count');
    if (!counter) return;

    try {
      var count = parseInt(localStorage.getItem(COUNT_KEY), 10) || 0;

      // Count only once per tab session
      if (!sessionStorage.getItem(SESSION_KEY)) {
        count++;
        localStorage.setItem(COUNT_KEY, count);
        sessionStorage.setItem(SESSION_KEY, 'true');
      }

      counter.textContent = count.toLocaleString('en-US');
    } catch (e) {
      // Storage is blocked by the browser
      counter.textContent = '1';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();