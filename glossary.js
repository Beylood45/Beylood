/* Beylood — Qaamuuska Erayada Beeraha (glossary): search + category filter.
   Works offline; searches all four languages at once. */
(function () {
  'use strict';
  var input = document.getElementById('glsSearch');
  var list = document.getElementById('glsList');
  if (!input || !list) return;
  var items = Array.prototype.slice.call(list.querySelectorAll('.gls-item'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.gls-chip'));
  var countEl = document.getElementById('glsCount');
  var emptyEl = document.getElementById('glsEmpty');
  var cat = 'all';

  var PH = { so: 'Raadi eray… (tusaale: bacrin, ayax, Deyr)', en: 'Search a term… (e.g. fertilizer, locust, Deyr)',
             ar: 'ابحث عن مصطلح… (مثلاً: سماد، جراد)', sw: 'Tafuta neno… (k.m. mbolea, nzige)' };
  var CNT = { so: ' eray', en: ' terms', ar: ' مصطلح', sw: ' maneno' };
  function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ']/g, ''); }

  // Pre-compute a search string for each term (all languages)
  items.forEach(function (it) { it._q = norm(it.textContent); });

  function apply() {
    var q = norm(input.value.trim());
    var shown = 0;
    items.forEach(function (it) {
      var ok = (cat === 'all' || it.getAttribute('data-cat') === cat) && (!q || it._q.indexOf(q) !== -1);
      it.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) countEl.textContent = shown + (CNT[lang()] || CNT.so);
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }
  function setPlaceholder() { input.placeholder = PH[lang()] || PH.so; apply(); }

  input.addEventListener('input', apply);
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      cat = c.getAttribute('data-cat') || 'all';
      chips.forEach(function (x) { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
      apply();
    });
  });
  // Open a term from a link like qaamuus.html#bacrin
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) t.classList.add('is-target');
  }
  new MutationObserver(setPlaceholder).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setPlaceholder();
})();
