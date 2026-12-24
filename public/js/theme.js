// Runs before first paint so the saved or system theme never flashes.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('eterniti-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
})();
