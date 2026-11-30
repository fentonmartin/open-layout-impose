/* Runs in <head> before paint: applies the saved theme and language so there is no flash. */
(function () {
  try {
    var h = document.documentElement;
    if (localStorage.getItem('fen-theme') === 'light') { h.classList.remove('dark'); h.classList.add('light'); }
    var l = localStorage.getItem('tools-lang');
    if (l === 'en' || l === 'id') h.lang = l;
  } catch (e) {}
})();
