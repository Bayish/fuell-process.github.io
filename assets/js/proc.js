// Process graphic (stations open one at a time; without JS everything stays visible) – same as on fuell-dispensing.com
(function () {
  // process graphic (home page): areas (Entwicklung / Produktion / Qualitätskontrolle) and stations open one at a time;
  // without JS everything stays visible as a list
  document.querySelectorAll('[data-proc]').forEach(function (box) {
    box.classList.add('is-js');
    var groups = { phase: [], station: [] };
    box.querySelectorAll('[data-proc-btn]').forEach(function (b) { groups[b.getAttribute('data-proc-btn')].push(b); });
    function show(kind, btn) {
      groups[kind].forEach(function (b) {
        var on = b === btn || b.getAttribute('aria-controls') === btn.getAttribute('aria-controls');
        b.setAttribute('aria-expanded', String(on));
        var el = document.getElementById(b.getAttribute('aria-controls')); if (el) el.hidden = !on;
      });
      // phones: the station row scrolls sideways – keep the chosen station in view (without moving the page)
      var row = btn.closest('.proc__stations');
      if (row && row.scrollWidth > row.clientWidth) row.scrollLeft = btn.parentNode.offsetLeft - row.offsetLeft - 8;
    }
    ['phase', 'station'].forEach(function (kind) {
      var start = groups[kind].filter(function (b) { return b.getAttribute('aria-expanded') === 'true'; })[0];
      if (start) show(kind, start);
      groups[kind].forEach(function (b) { b.addEventListener('click', function () { show(kind, b); }); });
    });
  });
})();
