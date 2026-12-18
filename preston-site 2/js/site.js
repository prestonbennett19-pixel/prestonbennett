(function () {
  var m = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() { document.documentElement.setAttribute('data-bs-theme', m.matches ? 'dark' : 'light'); }
  apply();
  m.addEventListener('change', apply);
})();
