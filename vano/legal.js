// Rellena los campos de legal-config.js, elige el idioma y muestra solo el bloque que corresponde.
(function () {
  var L = window.LEGAL || {}, q = /[?&]l=(es|en)/.exec(location.search);
  var lang = q ? q[1] : (/^es/i.test(navigator.language || '') ? 'es' : 'en');
  document.documentElement.lang = lang;
  if (/[?&]embed=1/.test(location.search)) document.body.className = 'embed';
  document.querySelectorAll('[data-f]').forEach(function (el) {
    var k = el.getAttribute('data-f'), v = L[k + '_' + lang] || L[k];
    if (v) el.textContent = v; else { el.textContent = lang === 'es' ? '[falta: legal-config.js]' : '[missing: legal-config.js]'; el.className = 'missing'; }
  });
  document.querySelectorAll('[data-if]').forEach(function (el) { if (!!L.analyticsServer !== (el.getAttribute('data-if') === 'server')) el.remove(); });
  document.querySelectorAll('[data-l]').forEach(function (el) { if (el.getAttribute('data-l') !== lang) el.remove(); });
  var sw = document.getElementById('sw'); if (sw) { var o = lang === 'es' ? 'en' : 'es'; sw.textContent = o.toUpperCase(); sw.href = '?l=' + o; }
})();
