/* Beylood — Plant Science: library filters + search, and the hub's cross-section search.
   Works offline; searches all four languages and scientific names. */
(function () {
  'use strict';
  function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f']/g, ''); }
  var PH = { so: 'Raadi… (tusaale: cambe, Solanaceae, xidid)', en: 'Search… (e.g. mango, Solanaceae, roots)',
             ar: 'ابحث… (مثلاً: المانجو، الجذور)', sw: 'Tafuta… (k.m. embe, Solanaceae, mizizi)' };
  var CNT = { so: ' natiijo', en: ' results', ar: ' نتيجة', sw: ' matokeo' };

  document.querySelectorAll('[data-ps-lib]').forEach(function (root) {
    var input = root.querySelector('.ps-search input');
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-ps-item]'));
    var chips = Array.prototype.slice.call(root.querySelectorAll('.ps-chip'));
    var countEl = root.querySelector('.ps-count');
    var emptyEl = root.querySelector('.ps-empty');
    var hubMode = root.hasAttribute('data-ps-hub');    // hub: results stay hidden until the user types
    var filter = 'all';
    items.forEach(function (it) { it._q = norm(it.textContent + ' ' + (it.getAttribute('data-ps-tags') || '')); });

    function apply() {
      var q = input ? norm(input.value.trim()) : '';
      var shown = 0;
      items.forEach(function (it) {
        var tags = ' ' + (it.getAttribute('data-ps-tags') || '') + ' ';
        var ok = (filter === 'all' || tags.indexOf(' ' + filter + ' ') !== -1) && (!q || it._q.indexOf(q) !== -1);
        if (hubMode && !q) ok = false;
        it.hidden = !ok; if (ok) shown++;
      });
      if (countEl) { countEl.hidden = hubMode && !q; countEl.textContent = shown + (CNT[lang()] || CNT.so); }
      if (emptyEl) emptyEl.hidden = !(shown === 0 && (!hubMode || q));
    }
    if (input) input.addEventListener('input', apply);
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        filter = c.getAttribute('data-f') || 'all';
        chips.forEach(function (x) { var on = x === c; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        apply();
      });
    });
    function setPh() { if (input) input.placeholder = PH[lang()] || PH.so; apply(); }
    new MutationObserver(setPh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    setPh();
  });
})();
