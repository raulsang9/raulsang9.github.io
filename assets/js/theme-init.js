/* Runs synchronously in <head>: applies the stored or system theme before the
   first paint so the page never flashes the wrong colours. Kept tiny on purpose. */
(function () {
  var theme = 'light';
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      theme = stored;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    }
  } catch (e) { /* storage blocked: fall back to light */ }
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.add('js');
})();
