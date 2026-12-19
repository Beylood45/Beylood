/* Beylood — Dhirta (plant origins & anatomy): region + category filters and search.
   Works offline; searches all four languages and scientific names. */
(function () {
  'use strict';
  var grid = document.getElementById('plGrid');
  var input = document.getElementById('plSearch');
  if (!grid || !input) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.pl-card'));
  var regBtns = Array.prototype.slice.call(document.querySelectorAll('.pl-reg'));
  var catBtns = Array.prototype.slice.call(document.querySelectorAll('.gls-chip[data-cat]'));
  var countEl = document.getElementById('plCount');
  var emptyEl = document.getElementById('plEmpty');
  var reg = '', cat = 'all';

  var PH = { so: 'Raadi geed… (tusaale: galley, Mexico, Poaceae)', en: 'Search a plant… (e.g. maize, Mexico, Poaceae)',
             ar: 'ابحث عن نبات… (مثلاً: الذرة، المكسيك)', sw: 'Tafuta mmea… (k.m. mahindi, Mexico)' };
  var CNT = { so: ' geed', en: ' plants', ar: ' نبات', sw: ' mimea' };
  function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g, ''); }
  cards.forEach(function (c) { c._q = norm(c.textContent); });

  function apply() {
    var q = norm(input.value.trim()), shown = 0;
    cards.forEach(function (c) {
      var ok = (!reg || c.getAttribute('data-reg') === reg) &&
               (cat === 'all' || c.getAttribute('data-cat') === cat) &&
               (!q || c._q.indexOf(q) !== -1);
      c.hidden = !ok; if (ok) shown++;
    });
    if (countEl) countEl.textContent = shown + (CNT[lang()] || CNT.so);
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }
  input.addEventListener('input', apply);
  regBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var r = b.getAttribute('data-reg');
      reg = (reg === r) ? '' : r;                       // click again to clear
      regBtns.forEach(function (x) { var on = x.getAttribute('data-reg') === reg; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      apply();
    });
  });
  catBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      cat = b.getAttribute('data-cat') || 'all';
      catBtns.forEach(function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      apply();
    });
  });
  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && t.classList.contains('pl-card')) t.classList.add('is-target');
  }
  function setPh() { input.placeholder = PH[lang()] || PH.so; apply(); }
  new MutationObserver(setPh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  setPh();
})();
