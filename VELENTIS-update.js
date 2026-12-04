/* VELENTIS update banner: shows "New version ready" when the server knows a newer build than this app. */
(function () {
  'use strict';
  var BUILD = 10;
  window.VELENTIS_VERSION = BUILD;
  var V = window.Velentis, SKEY = 'velentis.update.seen';
  function seen() { try { return Number(localStorage.getItem(SKEY)) || 0; } catch (e) { return 0; } }
  function mark(n) { try { localStorage.setItem(SKEY, String(n)); } catch (e) {} }
  function show(latest, note, url) {
    if (document.getElementById('upBanner')) return;
    var b = document.createElement('div');
    b.id = 'upBanner'; b.className = 'card pad'; b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:60;display:flex;gap:10px;align-items:center;justify-content:space-between';
    var t = document.createElement('span'); t.textContent = note; t.style.flex = '1';
    var go = document.createElement('button'); go.className = 'btn2 main'; go.textContent = 'Update';
    var x = document.createElement('button'); x.className = 'btn2'; x.textContent = 'Later'; x.setAttribute('aria-label', 'Hide');
    go.onclick = function () { try { window.open(url, '_blank'); } catch (e) { location.href = url; } };
    x.onclick = function () { mark(latest); b.remove(); };
    b.appendChild(t); b.appendChild(go); b.appendChild(x); document.body.appendChild(b);
  }
  function check() {
    if (!V || !V.online || !V.online.req) return;
    V.online.req('GET', '/rest/v1/app_config?select=k,v').then(function (rows) {
      var c = {}; (rows || []).forEach(function (r) { c[r.k] = r.v; });
      var latest = Number(c.latest_build) || 0;
      if (latest > BUILD && latest > seen()) show(latest, c.update_note || 'New version ready.', c.update_url || 'https://github.com/Akira-gitdev/VELENTIS-');
    }, function () {});
  }
  setTimeout(check, 6000);
})();
