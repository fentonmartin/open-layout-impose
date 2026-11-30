/* Shared chrome: theme, language and mobile menu. Used by the WA Link and Impose pages.
   No innerHTML, no eval. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function ls(op, k, v) { try { if (op === 'get') return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; }
  var h = document.documentElement;
  function applyLang(l, silent) {
    h.lang = l;
    var t = h.getAttribute('data-title-' + l); if (t) document.title = t;
    $$('[data-aria-id]').forEach(function (n) { var v = n.getAttribute('data-aria-' + l); if (v) n.setAttribute('aria-label', v); });
    $('#id-btn').classList.toggle('active', l === 'id'); $('#id-btn').setAttribute('aria-pressed', String(l === 'id'));
    $('#en-btn').classList.toggle('active', l === 'en'); $('#en-btn').setAttribute('aria-pressed', String(l === 'en'));
    if (!silent) ls('set', 'tools-lang', l);
  }
  function applyTheme(light, silent) {
    h.classList.toggle('light', light); h.classList.toggle('dark', !light);
    $('#theme-btn').setAttribute('aria-pressed', String(light));
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', light ? '#FFFFFF' : '#0B0B0E');
    if (!silent) ls('set', 'fen-theme', light ? 'light' : 'dark');
  }
  applyLang(ls('get', 'tools-lang') === 'en' ? 'en' : 'id', true);
  applyTheme(h.classList.contains('light'), true);
  $('#id-btn').addEventListener('click', function () { applyLang('id'); });
  $('#en-btn').addEventListener('click', function () { applyLang('en'); });
  $('#theme-btn').addEventListener('click', function () { applyTheme(!h.classList.contains('light')); });
  var hb = $('#hamburger'), nl = $('#nav-links');
  if (hb && nl) {
    hb.addEventListener('click', function () { var o = nl.classList.toggle('open'); hb.setAttribute('aria-expanded', String(o)); });
    $$('#nav-links a').forEach(function (a) { a.addEventListener('click', function () { nl.classList.remove('open'); hb.setAttribute('aria-expanded', 'false'); }); });
  }
})();
