// Runs before first paint so the saved theme never flashes.
(function () {
  document.documentElement.classList.add('js');
  var saved = null;
  try { saved = localStorage.getItem('eterniti-theme'); } catch (e) {}
  document.documentElement.dataset.theme = saved === 'light' || (saved === 'system' && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
})();
