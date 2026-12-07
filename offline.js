/* Beylood — offline page: retry button + list of articles saved for offline.
   External file so the site's Content-Security-Policy (no inline scripts) allows it. */
(function () {
  'use strict';
  var retry = document.getElementById('retryBtn');
  if (retry) retry.addEventListener('click', function (e) { e.preventDefault(); location.reload(); });

  var section = document.getElementById('savedSection');
  var ul = document.getElementById('savedList');
  if (!section || !ul) return;
  var list;
  try { list = JSON.parse(localStorage.getItem('beylood_saved_articles') || '[]'); } catch (e) { list = []; }
  if (!Array.isArray(list) || !list.length) return;
  section.hidden = false;
  list.slice(0, 30).forEach(function (a) {
    if (!a || !a.url) return;
    // Only same-site relative links (never javascript:, data:, or other origins)
    var url = String(a.url);
    if (!/^[a-z0-9._\-\/]+\.html(\?[^#]*)?(#.*)?$/i.test(url.replace(/^\//, ''))) return;
    var li = document.createElement('li');
    var link = document.createElement('a');
    link.href = url;
    link.textContent = a.title || url;
    li.appendChild(link);
    ul.appendChild(li);
  });
})();
