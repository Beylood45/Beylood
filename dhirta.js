/* Beylood — Dhirta directory (list + detail sheet): A–Z list + search + filters, and a detail sheet on click.
   Works offline; searches all four languages, scientific names and families. */
(function () {
  'use strict';
  var DX = window.DX || { v: {}, p: [] }, V = DX.v, LI = { so: 0, en: 1, ar: 2, sw: 3 };
  function nm(a) { return { so: a[0], en: a[1], ar: a[2] || a[1], sw: a[3] || a[1] }; }
  var DATA = DX.p.map(function (p) { var o = V.orig[p.o];
    return { id: p.i, cat: p.c, ic: p.ic, k: p.k, n: nm(p.n), sci: p.s, fam: p.m, short: nm(p.d), regs: o[0], raw: p }; });
  var root = document.getElementById('dx');
  if (!root || !DATA.length) return;
  var only = (root.getAttribute('data-dx-only') || '').split(',').filter(Boolean);
  if (only.length) DATA = DATA.filter(function (p) { return only.indexOf(p.cat) !== -1; });

  var UI = {
    ph:      { so: 'Raadi geed… (cambe, Solanaceae, Aasiya)', en: 'Search a plant… (mango, Solanaceae, Asia)', ar: 'ابحث عن نبات… (المانجو، آسيا)', sw: 'Tafuta mmea… (embe, Solanaceae, Asia)' },
    cnt:     { so: ' geed', en: ' plants', ar: ' نبات', sw: ' mimea' },
    all:     { so: 'Dhammaan', en: 'All', ar: 'الكل', sw: 'Zote' },
    fruit:   { so: 'Midho', en: 'Fruit', ar: 'فاكهة', sw: 'Tunda' },
    veg:     { so: 'Khudaar', en: 'Vegetable', ar: 'خضار', sw: 'Mboga' },
    pulse:   { so: 'Digir', en: 'Pulse', ar: 'بقوليات', sw: 'Kunde' },
    herb:    { so: 'Xawaash & udgoon', en: 'Herb or spice', ar: 'أعشاب وتوابل', sw: 'Kiungo' },
    aka:     { so: 'Magacyo kale', en: 'Other Somali names', ar: 'أسماء صومالية أخرى', sw: 'Majina mengine ya Kisomali' },
    cereal:  { so: 'Cereal', en: 'Cereal', ar: 'حبوب', sw: 'Nafaka' },
    oil:     { so: 'Saliid & sonkor', en: 'Oil or sugar crop', ar: 'محصول زيتي أو سكري', sw: 'Zao la mafuta au sukari' },
    full:    { so: 'Bog dheer', en: 'Full page', ar: 'صفحة كاملة', sw: 'Ukurasa kamili' },
    crop:    { so: 'Dalag kale', en: 'Field crop', ar: 'محصول حقلي', sw: 'Zao la shambani' },
    eco:     { so: 'Shuruudaha beerista (FAO)', en: 'Growing conditions (FAO)', ar: 'ظروف الزراعة (الفاو)', sw: 'Mahitaji ya kilimo (FAO)' },
    temp:    { so: 'Heerkulka ugu fiican', en: 'Best temperature', ar: 'الحرارة المثلى', sw: 'Joto bora' },
    rain:    { so: 'Roobka/biyaha sannadkii', en: 'Water per year', ar: 'الماء سنوياً', sw: 'Maji kwa mwaka' },
    acid:    { so: 'pH-ka ciidda', en: 'Soil pH', ar: 'حموضة التربة', sw: 'pH ya udongo' },
    alt:     { so: 'Joogga ugu badan', en: 'Highest altitude', ar: 'أقصى ارتفاع', sw: 'Mwinuko wa juu zaidi' },
    soil:    { so: 'Nooca ciidda', en: 'Soil type', ar: 'نوع التربة', sw: 'Aina ya udongo' },
    cycle:   { so: 'Muddada dalagga', en: 'Crop cycle', ar: 'دورة المحصول', sw: 'Muda wa zao' },
    days:    { so: 'maalmood', en: 'days', ar: 'يوماً', sw: 'siku' },
    tol:     { so: 'Wuxuu u adkaystaa', en: 'Tolerates', ar: 'يتحمل', sw: 'Hustahimili' },
    sus:     { so: 'Waxaa dhibta', en: 'Sensitive to', ar: 'يتأثر بـ', sw: 'Huathiriwa na' },
    nsrc:    { so: 'Magaca Soomaaliga', en: 'Somali name', ar: 'الاسم الصومالي', sw: 'Jina la Kisomali' },
    fsrc:    { so: 'Shuruudaha beerista', en: 'Growing conditions', ar: 'ظروف الزراعة', sw: 'Mahitaji ya kilimo' },
    ksrc:    { so: 'Magaca sayniska', en: 'Scientific name', ar: 'الاسم العلمي', sw: 'Jina la kisayansi' },
    src:     { so: 'Ilaha xogta', en: 'Sources', ar: 'المصادر', sw: 'Vyanzo' },
    empty:   { so: 'Waxba lama helin. Isku day magac kale.', en: 'Nothing found. Try another name.', ar: 'لم يُعثر على شيء. جرّب اسماً آخر.', sw: 'Hakuna kilichopatikana. Jaribu jina jingine.' },
    type:    { so: 'Nooca geedka', en: 'Plant type', ar: 'نوع النبات', sw: 'Aina ya mmea' },
    origin:  { so: 'Asalka', en: 'Origin', ar: 'الموطن الأصلي', sw: 'Asili' },
    edible:  { so: 'Qaybta la cuno', en: 'Edible part', ar: 'الجزء المأكول', sw: 'Sehemu inayoliwa' },
    climate: { so: 'Cimilada', en: 'Climate', ar: 'المناخ', sw: 'Hali ya hewa' },
    harvest: { so: 'Goosashada', en: 'Harvest', ar: 'الحصاد', sw: 'Mavuno' },
    botany:  { so: 'Midho mise khudaar?', en: 'Fruit or vegetable?', ar: 'فاكهة أم خضار؟', sw: 'Tunda au mboga?' },
    history: { so: 'Asalka & taariikhda', en: 'Origin & history', ar: 'الأصل والتاريخ', sw: 'Asili na historia' },
    anat:    { so: 'Qaab-dhismeedka geedka', en: 'Plant anatomy', ar: 'تشريح النبات', sw: 'Muundo wa mmea' },
    grow:    { so: 'Beerashada — Bariga Afrika', en: 'Growing in East Africa', ar: 'الزراعة في شرق أفريقيا', sw: 'Kilimo Afrika Mashariki' },
    nutr:    { so: 'Nafaqada & isticmaalka', en: 'Nutrition & uses', ar: 'التغذية والاستخدامات', sw: 'Lishe na matumizi' },
    fact:    { so: 'Ma ogtahay?', en: 'Did you know?', ar: 'هل تعلم؟', sw: 'Je, wajua?' },
    more:    { so: 'Akhri wax dheeraad ah', en: 'Read more', ar: 'اقرأ المزيد', sw: 'Soma zaidi' },
    profile: { so: 'Xogta buuxda', en: 'Full profile', ar: 'الملف الكامل', sw: 'Wasifu kamili' },
    article: { so: 'Hagaha beerashada', en: 'Growing guide', ar: 'دليل الزراعة', sw: 'Mwongozo wa kilimo' },
    pest:    { so: 'Cayayaanka', en: 'Pest guide', ar: 'دليل الآفات', sw: 'Mwongozo wa wadudu' },
    note:    { so: 'Tirooyinku waa tilmaam guud — waxay ku kala duwan yihiin nooca, cimilada, ciidda iyo goobta.', en: 'Figures are general guidance — they vary by variety, climate, soil and location.', ar: 'الأرقام إرشادية وتختلف حسب الصنف والمناخ والتربة والموقع.', sw: 'Takwimu ni mwongozo wa jumla — hutofautiana kwa aina, hali ya hewa, udongo na eneo.' },
    prev:    { so: 'Kii hore', en: 'Previous', ar: 'السابق', sw: 'Uliopita' },
    next:    { so: 'Kan xiga', en: 'Next', ar: 'التالي', sw: 'Unaofuata' },
    close:   { so: 'Xidh', en: 'Close', ar: 'إغلاق', sw: 'Funga' },
    root:    { so: 'Xidid', en: 'Root', ar: 'الجذر', sw: 'Mzizi' },
    stem:    { so: 'Jirrid', en: 'Stem', ar: 'الساق', sw: 'Shina' },
    leaf:    { so: 'Caleen', en: 'Leaf', ar: 'الورقة', sw: 'Jani' },
    flower:  { so: 'Ubax', en: 'Flower', ar: 'الزهرة', sw: 'Ua' },
    fruitp:  { so: 'Midho', en: 'Fruit', ar: 'الثمرة', sw: 'Tunda' }
  };
  var REG = {
    africa:   { so: 'Afrika', en: 'Africa', ar: 'أفريقيا', sw: 'Afrika' },
    asia:     { so: 'Aasiya', en: 'Asia', ar: 'آسيا', sw: 'Asia' },
    americas: { so: 'Ameerikooyinka', en: 'Americas', ar: 'الأمريكتان', sw: 'Amerika' },
    mideast:  { so: 'Bariga Dhexe', en: 'Middle East', ar: 'الشرق الأوسط', sw: 'Mashariki ya Kati' },
    europe:   { so: 'Yurub', en: 'Europe', ar: 'أوروبا', sw: 'Ulaya' }
  };
  var SHAPE = {"round": "<circle cx=\"12\" cy=\"14\" r=\"7.5\"/><path d=\"M12 6.5V4M12 5c1.500-2 3.500-2.500 5.500-2-.5 2-2.500 3-5.500 2z\"/>", "citrus": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"6.200\"/><path d=\"M12 5.800v12.400M5.800 12h12.400M7.600 7.600l8.800 8.800M16.400 7.600l-8.800 8.800\"/>", "stone": "<path d=\"M12 8c-3-2.500-8-1-8 4.500C4 17 8 21 12 21s8-4 8-8.500C20 7 15 5.500 12 8z\"/><path d=\"M12 8c-1.500 3-1.500 6 0 9M12 8c0-2.500 1.500-4.500 4-5\"/>", "berries": "<circle cx=\"8\" cy=\"12\" r=\"3.200\"/><circle cx=\"16\" cy=\"12\" r=\"3.200\"/><circle cx=\"12\" cy=\"17.800\" r=\"3.200\"/><path d=\"M8 8.800C8.500 6.500 10 5 12 4M16 8.800C15.500 6.500 14 5 12 4M12 4V2\"/>", "nut": "<path d=\"M5 10c0-3.500 3-6 7-6s7 2.500 7 6z\"/><path d=\"M6.500 10c0 5 2.500 8.500 5.500 11 3-2.500 5.500-6 5.500-11M12 4V2\"/>", "palm": "<path d=\"M12 9c.5 4 .5 8-1 13M12 9C10 6 7 5 4 6.500M12 9c2-3 5-4 8-2.500M12 9c-3 0-5.500 1.500-6.500 4.500M12 9c3 0 5.500 1.500 6.500 4.500M12 9c0-2.500 0-4.500 1.500-6\"/>", "tree": "<path d=\"M12 22v-8M12 18l-3-2.500M12 17l3-2.500\"/><path d=\"M7 14a4.500 4.500 0 0 1-1-8.500A6 6 0 0 1 17.500 5 4.700 4.700 0 0 1 17 14z\"/>", "gourd": "<path d=\"M12 8c-2-1.800-8.500-1.500-8.500 5s5.500 8 8.500 6.500c3 1.500 8.500 0 8.500-6.500S14 6.200 12 8z\"/><path d=\"M12 8c-2.500 3-2.500 8.500 0 11.500M12 8c2.500 3 2.500 8.500 0 11.500M12 8c0-2 .8-3.500 2.500-4.500\"/>", "long": "<path d=\"M6 18c-3-3-1-7 2-7.500 3-.5 4.500-1.500 6.500-4.500 1.200-1.700 3.500-1.500 4.300 0 1 2-.3 3.300-1.600 4.800-2 2.300-1.700 3.700-2.700 6.200C13 20.500 9 21 6 18z\"/><path d=\"M18.500 5.500L21 3\"/>", "pod": "<path d=\"M3 17C9 19 19 14 21 4c-7 0-16 4-18 13z\"/><circle cx=\"8.800\" cy=\"13.700\" r=\"1.300\"/><circle cx=\"12.500\" cy=\"11\" r=\"1.300\"/><circle cx=\"16\" cy=\"8\" r=\"1.300\"/>", "root": "<path d=\"M8 9c0-1 1.800-2 4-2s4 1 4 2c0 5-2 10-4 13-2-3-4-8-4-13z\"/><path d=\"M12 7c0-2 0-3.500-.5-5M12 7c1-2 2.500-3.500 4.500-4M12 7c-1-2-2.500-3.500-4.500-4M9 12h2.500M13 15h1.800\"/>", "tuber": "<path d=\"M5 8c2.500-4 8-4.500 11.500-2s4.500 8 1.500 11-8 2-10.500 0S2.500 12 5 8z\"/><path d=\"M9 9.500h.01M14 8.500h.01M12 13h.01M16 14h.01M8.500 14.500h.01\"/>", "bulb": "<path d=\"M12 3c0 4-7 5-7 11 0 4 3.500 6 7 6s7-2 7-6c0-6-7-7-7-11z\"/><path d=\"M12 8c-2 2.500-3 4-3 6.500S10.500 19 12 20M12 8c2 2.500 3 4 3 6.500S13.500 19 12 20\"/>", "leaf": "<path d=\"M11 20A7 7 0 0 1 9.800 6.100C15.500 5 17 4.500 19 2c1 2 2 4.200 2 8 0 5.500-4.800 10-10 10Z\"/><path d=\"M2 21c0-3 1.900-5.400 5.100-6C9.500 14.500 12 13 13 12\"/>", "sprig": "<path d=\"M12 22V6\"/><path d=\"M12 9c-3 0-5-1.500-5.500-5C9.500 4 12 6 12 9zM12 9c3 0 5-1.500 5.500-5C14.500 4 12 6 12 9zM12 16c-3.500 0-5.500-1.500-6-5.500 3.500 0 6 2 6 5.500zM12 16c3.500 0 5.500-1.500 6-5.500-3.500 0-6 2-6 5.500z\"/>", "chilli": "<path d=\"M9 7c3-1.500 6 0 6.500 3C16 15 12 20 4 21c5-3.500 5-7 4.500-10C8.300 9.500 8 8 9 7z\"/><path d=\"M11.500 6.500C11.500 4.500 13 3 15 3\"/>", "grain": "<path d=\"M12 22V7M12 7c0-2 1-3.500 0-5-1 1.500 0 3 0 5zM12 12c-3 0-5-1.500-5-4 3 0 5 1.500 5 4zM12 12c3 0 5-1.500 5-4-3 0-5 1.500-5 4zM12 17c-3 0-5-1.500-5-4 3 0 5 1.500 5 4zM12 17c3 0 5-1.500 5-4-3 0-5 1.500-5 4z\"/>", "cactus": "<path d=\"M9 21V7a3 3 0 0 1 6 0v14\"/><path d=\"M9 14H7a2.500 2.500 0 0 1-2.500-2.500V10M15 12h2a2.500 2.500 0 0 0 2.500-2.500V8M6 21h12\"/>", "banana": "<path d=\"M5 3c0 9 6 14.500 15 13.500-2 3.500-6 4.700-9.500 3.700C5 18.500 2.500 12 3.500 4z\"/><path d=\"M7.500 9c1.500 4 4.500 7 9 8.500\"/>", "cane": "<path d=\"M9 22V4M15 22V7M7.500 9.500h3M7.500 15.500h3M13.500 12.500h3M13.500 18h3M9 6C7.500 3.500 5.500 3 3.500 3.500M9 5c1-2 3-3 5-2.500M15 9c1.500-2.500 3.500-3 5.500-2.500\"/>"};
  var PART_IC = {
    root: '<path d="M12 3v8M12 11l-4 5M12 11l4 5M8 16l-2 5M16 16l2 5M12 11v10"/>',
    stem: '<path d="M12 22V4M12 10l-4-3M12 14l4-3"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    flower: '<circle cx="12" cy="12" r="3"/><path d="M12 2a3 3 0 0 1 0 7M12 15a3 3 0 0 1 0 7M2 12a3 3 0 0 1 7 0M15 12a3 3 0 0 1 7 0"/>',
    fruit: '<path d="M12 7c-3-3-9-2-9 4 0 5 3.5 10 6 10 1.2 0 2-.7 3-.7s1.8.7 3 .7c2.5 0 6-5 6-10 0-6-6-7-9-4z"/>'
  };

  function L() { var l = (document.documentElement.lang || 'so').slice(0, 2); return UI.all[l] ? l : 'so'; }
  function t(o) { if (!o) return ''; var l = L(); return o[l] || o.en || o.so || ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, ''); }
  function sci(p) {   // italicise the binomial, keep rank words (spp., subsp., var.) upright
    return ('<i>' + esc(p.sci).replace(/ (spp\.|subsp\.|var\.)( |$)/g, '</i> $1$2<i>') + '</i>').replace(/<i><\/i>/g, '');
  }
  function icon(p, big) { return p.ic ? '<span class="dx-emo" aria-hidden="true">' + p.ic + '</span>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SHAPE[p.k] + '</svg>'; }

  function regTxt(p) { return p.regs.map(function (r) { return t(REG[r]); }).join(' / '); }
  DATA.forEach(function (p) {
    p._q = norm([p.n.so, p.n.en, p.n.ar, p.n.sw, p.sci, p.fam, (p.raw.w || []).join(' '),
      p.regs.map(function (r) { return [REG[r].so, REG[r].en, REG[r].ar, REG[r].sw].join(' '); }).join(' '),
      UI[p.cat].so, UI[p.cat].en, UI[p.cat].ar, UI[p.cat].sw].join(' '));
  });

  var input = root.querySelector('.dx-search input');
  var listEl = root.querySelector('.dx-list');
  var azEl = root.querySelector('.dx-az');
  var countEl = root.querySelector('.dx-count');
  var emptyEl = root.querySelector('.dx-empty');
  var catBtns = [].slice.call(root.querySelectorAll('[data-dx-cat]'));
  var regBtns = [].slice.call(root.querySelectorAll('[data-dx-reg]'));
  var cat = 'all', reg = '', shown = [];

  function render() {
    var l = L(), q = norm(input.value.trim());
    shown = DATA.filter(function (p) {
      return (cat === 'all' || p.cat === cat) && (!reg || p.regs.indexOf(reg) !== -1) && (!q || p._q.indexOf(q) !== -1);
    }).sort(function (a, b) { return a.n[l].localeCompare(b.n[l], l); });
    var html = '', letters = {}, cur = '';
    shown.forEach(function (p) {
      var first = p.n[l].charAt(0).toUpperCase().replace(/[أإآ]/, 'ا');
      if (first !== cur) { cur = first; letters[first] = 1; html += '<h3 class="dx-letter" id="dx-L-' + esc(first) + '">' + esc(first) + '</h3>'; }
      var alt = l === 'en' ? p.n.so : p.n.en;
      html += '<a class="dx-row dx-' + p.cat + '" href="#p-' + p.id + '" data-id="' + p.id + '">' +
        '<span class="dx-ic">' + icon(p) + '</span>' +
        '<span class="dx-main"><span class="dx-name"><b>' + esc(p.n[l]) + '</b><span class="dx-alt">' + esc(alt) + '</span>' +
        ((p.raw.l || []).some(function (k) { return k[1] === 'profile'; }) ? '<span class="dx-full">' + esc(t(UI.full)) + '</span>' : '') + '</span>' +
        '<span class="dx-sci">' + sci(p) + ' · ' + esc(p.fam) + '</span>' +
        '<span class="dx-short">' + esc(t(p.short)) + '</span></span>' +
        '<span class="dx-meta"><span class="dx-tag">' + esc(t(UI[p.cat])) + '</span><span class="dx-reg">' + esc(regTxt(p)) + '</span></span>' +
        '<svg class="dx-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>';
    });
    listEl.innerHTML = html;
    countEl.textContent = shown.length + t(UI.cnt);
    emptyEl.hidden = shown.length !== 0;
    // A–Z strip: every letter of the alphabet, active only where plants exist
    var abc = l === 'ar' ? 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    azEl.innerHTML = abc.split('').map(function (ch) {
      return letters[ch] ? '<a href="#dx-L-' + ch + '" data-az="' + ch + '">' + ch + '</a>' : '<span aria-hidden="true">' + ch + '</span>';
    }).join('');
  }

  function pick(btns, attr, v) { btns.forEach(function (x) { var on = x.getAttribute(attr) === v; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
  input.addEventListener('input', render);
  catBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      cat = b.getAttribute('data-dx-cat');
      catBtns.forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      render();
    });
  });
  regBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var r = b.getAttribute('data-dx-reg'); reg = reg === r ? '' : r;
      regBtns.forEach(function (x) { var on = x.getAttribute('data-dx-reg') === reg; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      render();
    });
  });
  azEl.addEventListener('click', function (e) {
    var a = e.target.closest('[data-az]'); if (!a) return;
    e.preventDefault();
    var h = document.getElementById('dx-L-' + a.getAttribute('data-az'));
    if (!h) return;
    var bar = root.querySelector('.dx-bar'), under = (parseInt(getComputedStyle(bar).top, 10) || 0) + bar.offsetHeight;   // the sticky bar covers this much
    window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - under - 6, behavior: 'smooth' });
  });

  /* ---------- Detail sheet ---------- */
  var ov = document.createElement('div');
  ov.className = 'dx-ov'; ov.hidden = true;
  ov.innerHTML = '<div class="dx-sheet" role="dialog" aria-modal="true" aria-labelledby="dxTitle" tabindex="-1"></div>';
  document.body.appendChild(ov);
  var sheet = ov.firstChild, openId = null, lastFocus = null;

  function vt(g, k) { var a = V[g] && V[g][k]; return a ? a[LI[L()] + (g === 'orig' ? 1 : 0)] : ''; }
  function vlist(g, ks) { return (ks || []).map(function (k) { return vt(g, k); }).join(L() === 'ar' ? '، ' : ', '); }
  function rng(a, u) { return '<bdi dir="ltr">' + (a[0] === a[1] ? a[0] : a[0] + '–' + a[1]) + (u ? ' ' + u : '') + '</bdi>'; }
  function tile(k, v) { return v ? '<div class="dx-fact"><dt>' + esc(t(UI[k])) + '</dt><dd>' + v + '</dd></div>' : ''; }
  function part(k, label, v) {
    return v ? '<li><span class="dx-part"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + PART_IC[k] + '</svg>' + esc(t(UI[label])) + '</span><span>' + esc(v) + '</span></li>' : '';
  }
  function h3(k, body) { return body ? '<h3>' + esc(t(UI[k])) + '</h3>' + body : ''; }

  function sheetHtml(p) {
    var l = L(), li = LI[l], r = p.raw, q = r.q, i = shown.indexOf(p), pv = shown[i - 1], nx = shown[i + 1];
    var names = ['so', 'en', 'ar', 'sw'].map(function (k) {
      return '<span class="dx-nm"><small>' + k.toUpperCase() + '</small><bdi>' + esc(p.n[k]) + '</bdi></span>';
    }).join('');
    var facts = tile('type', esc(vt('type', r.t))) + tile('origin', esc(vt('orig', r.o))) + tile('edible', esc(vlist('part', r.e)));
    var anat = part('root', 'root', vt('root', r.a[0])) + part('leaf', 'leaf', vt('leaf', r.a[1])) +
               part('flower', 'flower', vt('flower', r.a[2])) + part('fruit', 'fruitp', vt('fruit', r.a[3]));
    var eco = '<dl class="dx-facts">' + tile('temp', rng(q.t, '°C')) + tile('rain', q.r && rng(q.r, 'mm')) + tile('acid', rng(q.p)) +
        tile('soil', esc(vlist('tex', q.x))) + tile('alt', q.al && '<bdi dir="ltr">' + q.al + ' m</bdi>') +
        tile('cycle', q.cy && rng(q.cy) + ' ' + esc(t(UI.days))) + tile('tol', esc(vlist('str', q.to))) + tile('sus', esc(vlist('str', q.su))) + '</dl>';
    function pills(g, ks, cls) { return (ks || []).map(function (k) { return '<span class="dx-pill ' + cls + '">' + esc(vt(g, k)) + '</span>'; }).join(''); }
    var nutr = q.nu || q.us ? '<div class="dx-pills">' + pills('nut', q.nu, '') + pills('use', q.us, 'is-use') + '</div>' : '';
    var links = (r.l || []).map(function (k) {
      return '<a class="dx-link" href="' + k[0] + '">' + esc(t(UI[k[1]])) + ' <span aria-hidden="true">' + (l === 'ar' ? '←' : '→') + '</span></a>';
    }).join('');
    function out(k, u, s) { return '<li><span>' + esc(t(UI[k])) + '</span><a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(s) + '</a></li>'; }
    var src = (r.ns || []).map(function (s) { return out('nsrc', s[1], s[0]); }).join('') +
      out('fsrc', 'https://ecocrop.apps.fao.org/ecocrop/srv/en/dataSheet?id=' + q.id, 'FAO Ecocrop') +
      out('ksrc', 'https://powo.science.kew.org/results?q=' + encodeURIComponent(p.sci.replace('× ', '')), 'Kew · Plants of the World Online');
    function nav(x, key, cls) {
      return x ? '<a class="dx-nav ' + cls + '" href="#p-' + x.id + '" data-id="' + x.id + '"><small>' + esc(t(UI[key])) + '</small><b>' + esc(x.n[l]) + '</b></a>' : '<span></span>';
    }
    return '<header class="dx-head dx-' + p.cat + '">' +
      '<button type="button" class="dx-x" aria-label="' + esc(t(UI.close)) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="dx-hero"><span class="dx-big">' + icon(p) + '</span><div>' +
      '<span class="dx-kicker">' + esc(t(UI[p.cat])) + ' · ' + esc(regTxt(p)) + '</span>' +
      '<h2 id="dxTitle">' + esc(p.n[l]) + '</h2><p class="dx-sub"><bdi>' + sci(p) + '</bdi> · ' + esc(p.fam) + '</p></div></div>' +
      '<div class="dx-names">' + names + '</div>' +
      (r.w ? '<p class="dx-aka">' + esc(t(UI.aka)) + ': <b>' + r.w.map(esc).join(', ') + '</b></p>' : '') + '</header>' +
      '<div class="dx-body"><div class="dx-did"><span aria-hidden="true">💡</span><div><b>' + esc(t(UI.fact)) + '</b><p>' + esc(t(p.short)) + '</p></div></div>' +
      '<dl class="dx-facts dx-top">' + facts + '</dl>' +
      h3('history', '<p>' + esc(r.h[li]) + '</p>') + h3('anat', '<ul class="dx-anat">' + anat + '</ul>') +
      h3('eco', eco) + h3('nutr', nutr) + h3('more', links && '<div class="dx-links">' + links + '</div>') +
      h3('src', '<ul class="dx-src">' + src + '</ul>') +
      '<p class="dx-note">⚠️ ' + esc(t(UI.note)) + '</p>' +
      '<div class="dx-navs">' + nav(pv, 'prev', 'is-prev') + nav(nx, 'next', 'is-next') + '</div></div>';
  }

  function open(id, push) {
    var p = DATA.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    if (shown.indexOf(p) === -1) { input.value = ''; pick(catBtns, 'data-dx-cat', cat = 'all'); pick(regBtns, 'data-dx-reg', reg = ''); render(); }
    if (!openId) lastFocus = document.activeElement;
    openId = id;
    sheet.innerHTML = sheetHtml(p);
    ov.hidden = false;
    sheet.scrollTop = 0;   // must run after un-hiding, or the old position is restored
    document.documentElement.classList.add('dx-lock');
    void ov.offsetWidth;                     // start the fade from the hidden state, without waiting for a frame
    ov.classList.add('is-open');
    sheet.focus({ preventScroll: true });
    if (push !== false && location.hash !== '#p-' + id) history.replaceState(null, '', '#p-' + id);
  }
  function close() {
    if (!openId) return;
    openId = null;
    ov.classList.remove('is-open');
    document.documentElement.classList.remove('dx-lock');
    setTimeout(function () { if (!openId) ov.hidden = true; }, 200);
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  listEl.addEventListener('click', function (e) {
    var a = e.target.closest('.dx-row'); if (!a) return;
    e.preventDefault(); open(a.getAttribute('data-id'));
  });
  ov.addEventListener('click', function (e) {
    if (e.target === ov || e.target.closest('.dx-x')) { close(); return; }
    var n = e.target.closest('.dx-nav'); if (n) { e.preventDefault(); open(n.getAttribute('data-id')); }
  });
  document.addEventListener('keydown', function (e) {
    if (!openId) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      var f = sheet.querySelectorAll('a[href], button'), a = document.activeElement;
      if (e.shiftKey && (a === f[0] || a === sheet)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      var i = shown.map(function (p) { return p.id; }).indexOf(openId);
      var step = (e.key === 'ArrowRight') === (document.documentElement.dir !== 'rtl') ? 1 : -1;
      if (shown[i + step]) open(shown[i + step].id);
    }
  });
  function fromHash() {
    var m = /^#(?:p-)?([a-z0-9-]+)$/.exec(location.hash);   // old links such as #maize still work
    if (m && DATA.some(function (x) { return x.id === m[1]; })) open(m[1], false); else if (openId) close();
  }
  window.addEventListener('hashchange', fromHash);

  catBtns.forEach(function (b) {
    var c = b.getAttribute('data-dx-cat'), s = document.createElement('small');
    s.textContent = c === 'all' ? DATA.length : DATA.filter(function (p) { return p.cat === c; }).length;
    b.appendChild(s);
  });

  function relang() {
    input.placeholder = t(UI.ph);
    render();
    if (openId) sheet.innerHTML = sheetHtml(DATA.filter(function (x) { return x.id === openId; })[0]);
  }
  new MutationObserver(relang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  relang();
  fromHash();
})();
