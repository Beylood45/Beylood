/* ============================================================
   Beylood — Digniinta Webiyada / River Flood Watch
   Live river-flow data for the Shabelle and Juba rivers.
   Source: Open-Meteo Flood API (GloFAS, Copernicus) — free, no key.
   Updates automatically on every visit (data refresh: daily).
   Thresholds come from each station's own 2000–2025 daily record:
     Feejignaan (watch)  ≥ 80th percentile
     Khatar     (danger) ≥ 95th percentile
   External file (CSP-safe). 4 languages.
   ============================================================ */
(function () {
  'use strict';

  var API = 'https://flood-api.open-meteo.com/v1/flood';
  var CACHE_KEY = 'beylood_river_v1';
  var root = document.getElementById('rwApp');
  if (!root) return;

  // River-channel grid cells (GloFAS 0.05°) chosen near each town; p80/p95 in m³/s (2000–2025)
  var STATIONS = [
    { id: 'beled',  river: 'shabelle', name: 'Beledweyne',  lat: 4.575,  lon: 45.225, p80: 674,  p95: 1029 },
    { id: 'bulo',   river: 'shabelle', name: 'Bulo Burte',  lat: 3.875,  lon: 45.525, p80: 672,  p95: 1032 },
    { id: 'jowhar', river: 'shabelle', name: 'Jowhar',      lat: 2.625,  lon: 45.475, p80: 681,  p95: 1037 },
    { id: 'afgooye',river: 'shabelle', name: 'Afgooye',     lat: 2.125,  lon: 45.025, p80: 683,  p95: 1039 },
    { id: 'dolow',  river: 'juba',     name: 'Doolow',      lat: 4.125,  lon: 42.225, p80: 1041, p95: 1569 },
    { id: 'luuq',   river: 'juba',     name: 'Luuq',        lat: 3.675,  lon: 42.475, p80: 1041, p95: 1569 },
    { id: 'bardh',  river: 'juba',     name: 'Baardheere',  lat: 2.225,  lon: 42.125, p80: 1044, p95: 1573 },
    { id: 'jamaame',river: 'juba',     name: 'Jamaame',     lat: -0.025, lon: 42.575, p80: 1741, p95: 2387 }
  ];

  function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
  function L(o) { return o[lang()] || o.so; }
  var T = {
    loading:  { so: 'Xogta webiyada ayaa la soo dejinayaa…', en: 'Loading river data…', ar: 'جارٍ تحميل بيانات الأنهار…', sw: 'Inapakia takwimu za mito…' },
    error:    { so: 'Xogta lama soo dejin karo hadda. Hubi internet-ka oo mar kale isku day.', en: 'River data could not be loaded right now. Check your connection and try again.', ar: 'تعذّر تحميل بيانات الأنهار الآن. تحقق من الاتصال وحاول مجدداً.', sw: 'Takwimu za mito hazikupakiwa sasa. Angalia mtandao na ujaribu tena.' },
    cached:   { so: 'Xog la kaydiyay ayaa la muujinayaa (offline).', en: 'Showing saved data (offline).', ar: 'يتم عرض بيانات محفوظة (دون اتصال).', sw: 'Inaonyesha takwimu zilizohifadhiwa (nje ya mtandao).' },
    retry:    { so: 'Isku day mar kale', en: 'Try again', ar: 'أعد المحاولة', sw: 'Jaribu tena' },
    updated:  { so: 'La cusboonaysiiyay', en: 'Updated', ar: 'آخر تحديث', sw: 'Imesasishwa' },
    shabelle: { so: 'Wabiga Shabeelle', en: 'Shabelle River', ar: 'نهر شبيلي', sw: 'Mto Shabelle' },
    juba:     { so: 'Wabiga Jubba', en: 'Juba River', ar: 'نهر جوبا', sw: 'Mto Juba' },
    today:    { so: 'Maanta', en: 'Today', ar: 'اليوم', sw: 'Leo' },
    next7:    { so: 'Ugu sarreeya 7-da maalmood ee soo socda', en: 'Highest in the next 7 days', ar: 'الأعلى خلال 7 أيام قادمة', sw: 'Juu zaidi siku 7 zijazo' },
    flow:     { so: 'qulqul', en: 'flow', ar: 'التدفق', sw: 'mtiririko' },
    rising:   { so: '↑ kor u kacaya', en: '↑ rising', ar: '↑ في ارتفاع', sw: '↑ inapanda' },
    falling:  { so: '↓ hoos u dhacaya', en: '↓ falling', ar: '↓ في انخفاض', sw: '↓ inashuka' },
    steady:   { so: '→ deggan', en: '→ steady', ar: '→ مستقر', sw: '→ tulivu' },
    past:     { so: '30 maalmood ee la soo dhaafay', en: 'Past 30 days', ar: 'آخر 30 يوماً', sw: 'Siku 30 zilizopita' },
    fcst:     { so: 'saadaal', en: 'forecast', ar: 'توقع', sw: 'utabiri' },
    lv0: { so: 'Caadi', en: 'Normal', ar: 'طبيعي', sw: 'Kawaida' },
    lv1: { so: 'Feejignaan', en: 'Watch', ar: 'انتباه', sw: 'Tahadhari' },
    lv2: { so: 'Khatar', en: 'Danger', ar: 'خطر', sw: 'Hatari' },
    sum0: { so: 'Dhammaan goobaha waa heer caadi ah.', en: 'All stations are at normal levels.', ar: 'جميع المحطات عند مستويات طبيعية.', sw: 'Vituo vyote viko katika viwango vya kawaida.' },
    sum1: { so: 'Goobaha qaar qulqulkoodu wuu ka sarreeyaa caadiga — feejignaan.', en: 'Some stations are above normal — stay alert.', ar: 'بعض المحطات فوق المعدل — كن منتبهاً.', sw: 'Baadhi ya vituo viko juu ya kawaida — kuwa macho.' },
    sum2: { so: 'Khatar daad: qulqul aad u sarreeya ayaa la arkay ama la saadaaliyay.', en: 'Flood danger: very high flow observed or forecast.', ar: 'خطر فيضان: تدفق مرتفع جداً مرصود أو متوقع.', sw: 'Hatari ya mafuriko: mtiririko mkubwa sana umeonekana au unatarajiwa.' },
    adv0: { so: 'Sii la soco digniinaha; hubi biyo-mareennada beertaada.', en: 'Keep following alerts; check your field drainage.', ar: 'تابع التنبيهات وتحقق من تصريف حقلك.', sw: 'Endelea kufuatilia tahadhari; kagua mifereji ya shamba lako.' },
    adv1: { so: 'Diyaargarow: kor u qaad abuurka iyo kaydka, nadiifi biyo-mareennada, la soco SWALIM iyo SODMA.', en: 'Prepare: lift seed and stores, clear drainage, follow SWALIM and SODMA.', ar: 'استعد: ارفع البذور والمخزون، نظّف قنوات التصريف، وتابع SWALIM وSODMA.', sw: 'Jiandae: inua mbegu na akiba, safisha mifereji, fuatilia SWALIM na SODMA.' },
    adv2: { so: 'Goo dalagga bislaaday, xoolaha u rar meel sare, ha ka gudbin biyo socda, raac amarrada SODMA iyo maamulka.', en: 'Harvest mature crops, move livestock to high ground, never cross moving water, follow SODMA and local orders.', ar: 'احصد المحاصيل الناضجة، انقل الماشية لمكان مرتفع، لا تعبر المياه الجارية، واتبع تعليمات SODMA والسلطات.', sw: 'Vuna mazao yaliyokomaa, hamisha mifugo juu, usivuke maji yanayotiririka, fuata maagizo ya SODMA na mamlaka.' }
  };
  var COLORS = ['#16A34A', '#D97706', '#DC2626'];

  function level(v, s) { return v >= s.p95 ? 2 : (v >= s.p80 ? 1 : 0); }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function url() {
    return API + '?latitude=' + STATIONS.map(function (s) { return s.lat; }).join(',') +
      '&longitude=' + STATIONS.map(function (s) { return s.lon; }).join(',') +
      '&daily=river_discharge&past_days=30&forecast_days=7&timezone=Africa%2FMogadishu';
  }

  function parse(json) {
    var arr = Array.isArray(json) ? json : [json];
    var today = new Date(); var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return STATIONS.map(function (s, i) {
      var d = arr[i] && arr[i].daily; if (!d) return null;
      var t = d.time, v = d.river_discharge.map(function (x) { return x == null ? null : +x; });
      var ti = t.indexOf(iso); if (ti < 0) ti = Math.min(30, t.length - 1);
      var now = v[ti], prev = v[Math.max(0, ti - 3)];
      var fut = v.slice(ti + 1).filter(function (x) { return x != null; });
      var maxF = fut.length ? Math.max.apply(null, fut) : now;
      return { s: s, time: t, vals: v, ti: ti, now: now, maxF: maxF, trend: (now - prev) / Math.max(prev, 1) };
    }).filter(Boolean);
  }

  function spark(r) {
    var W = 280, H = 64, v = r.vals, n = v.length;
    var top = Math.max(r.s.p95 * 1.08, Math.max.apply(null, v.filter(function (x) { return x != null; })) * 1.05);
    function X(i) { return (i / (n - 1)) * W; }
    function Y(x) { return H - (x / top) * H; }
    var past = '', fut = '';
    v.forEach(function (x, i) { if (x == null) return; var p = X(i).toFixed(1) + ',' + Y(x).toFixed(1); if (i <= r.ti) past += (past ? ' ' : '') + p; if (i >= r.ti) fut += (fut ? ' ' : '') + p; });
    return '<svg class="rw-spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect x="0" y="0" width="' + W + '" height="' + Y(r.s.p95).toFixed(1) + '" fill="#DC2626" opacity=".06"/>' +
      '<line x1="0" x2="' + W + '" y1="' + Y(r.s.p95).toFixed(1) + '" y2="' + Y(r.s.p95).toFixed(1) + '" stroke="#DC2626" stroke-dasharray="4 4" stroke-width="1"/>' +
      '<line x1="0" x2="' + W + '" y1="' + Y(r.s.p80).toFixed(1) + '" y2="' + Y(r.s.p80).toFixed(1) + '" stroke="#D97706" stroke-dasharray="4 4" stroke-width="1"/>' +
      '<line x1="' + X(r.ti).toFixed(1) + '" x2="' + X(r.ti).toFixed(1) + '" y1="0" y2="' + H + '" stroke="#94A3B8" stroke-width="1"/>' +
      '<polyline points="' + past + '" fill="none" stroke="#0F3F7E" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polyline points="' + fut + '" fill="none" stroke="#0F3F7E" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function card(r) {
    var lvNow = level(r.now, r.s), lvF = level(r.maxF, r.s), lv = Math.max(lvNow, lvF);
    var tr = r.trend > 0.05 ? L(T.rising) : (r.trend < -0.05 ? L(T.falling) : L(T.steady));
    return '<div class="rw-card lv' + lv + '">' +
      '<div class="rw-top"><h4>' + esc(r.s.name) + '</h4><span class="rw-chip" style="background:' + COLORS[lv] + '">' + L(T['lv' + lv]) + '</span></div>' +
      '<div class="rw-now"><b>' + fmt(r.now) + '</b> m³/s <span class="rw-tr">' + tr + '</span></div>' +
      '<div class="rw-sub">' + L(T.next7) + ': <b style="color:' + COLORS[lvF] + '">' + fmt(r.maxF) + ' m³/s</b></div>' +
      spark(r) +
      '<div class="rw-legend"><span>' + L(T.past) + '</span><span>— — ' + L(T.fcst) + '</span></div>' +
      '</div>';
  }

  function render(rows, meta) {
    var worst = 0;
    rows.forEach(function (r) { worst = Math.max(worst, level(r.now, r.s), level(r.maxF, r.s)); });
    var html = '<div class="rw-summary lv' + worst + '"><span class="rw-dot" style="background:' + COLORS[worst] + '"></span><div><b>' + L(T['sum' + worst]) + '</b><p>' + L(T['adv' + worst]) + '</p></div></div>';
    html += '<p class="rw-updated">' + L(T.updated) + ': ' + esc(meta.when) + (meta.cached ? ' · ' + L(T.cached) : '') + '</p>';
    ['shabelle', 'juba'].forEach(function (rv) {
      html += '<h3 class="rw-river">' + L(T[rv]) + '</h3><div class="rw-grid">';
      rows.filter(function (r) { return r.s.river === rv; }).forEach(function (r) { html += card(r); });
      html += '</div>';
    });
    root.innerHTML = html;
  }

  function showError() {
    root.innerHTML = '<div class="rw-summary lv1"><span class="rw-dot" style="background:#94A3B8"></span><div><b>' + L(T.error) + '</b><p><button type="button" class="rw-retry">' + L(T.retry) + '</button></p></div></div>';
    var b = root.querySelector('.rw-retry'); if (b) b.addEventListener('click', load);
  }

  var last = null;
  function load() {
    root.innerHTML = '<p class="rw-loading">' + L(T.loading) + '</p>';
    fetch(url(), { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (json) {
        var when = new Date().toLocaleString(lang() === 'ar' ? 'ar' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ json: json, when: when })); } catch (e) {}
        last = { rows: parse(json), meta: { when: when, cached: false } };
        render(last.rows, last.meta);
      })
      .catch(function () {
        var c = null; try { c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
        if (c && c.json) { last = { rows: parse(c.json), meta: { when: c.when, cached: true } }; render(last.rows, last.meta); }
        else showError();
      });
  }

  load();
  // Re-render in the new language when the user switches language
  new MutationObserver(function () { if (last) render(last.rows, last.meta); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  // Refresh when the user comes back to the tab after a while (data updates daily)
  var hiddenAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt > 30 * 60 * 1000) load();
  });
})();
