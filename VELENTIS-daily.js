/* VELENTIS Daily reward: open the app each day, press Claim, keep the streak. Day 7 gives the big prize. */
(function () {
  'use strict';
  var V = window.Velentis, u = V.u, $ = u.$, esc = u.esc, ic = u.ic, bar = u.bar;
  var KEY = 'velentis.daily.v1', PRIZE = [2, 3, 3, 4, 5, 6, 10];
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dayBefore() { var d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY)); if (v && typeof v === 'object') return v; } catch (e) {} return { last: '', streak: 0, total: 0 }; }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function state() { var d = load(), t = today(); return { d: d, claimable: d.last !== t, shown: d.last === t || d.last === dayBefore() ? d.streak : 0 }; }
  var msg = '';
  function render() {
    var el = $('v-daily'); if (!el) return;
    var s = state(), next = s.claimable ? (s.shown % 7) : ((s.d.streak) % 7), i;
    var days = '';
    for (i = 0; i < 7; i++) {
      var done = s.claimable ? i < s.shown % 7 || (s.shown > 0 && s.shown % 7 === 0 && false) : i < ((s.d.streak - 1) % 7) + 1;
      days += '<div class="card pad" style="text-align:center;padding:10px 4px;' + (i === next ? 'outline:2px solid var(--accent)' : '') + (done ? ';opacity:.6' : '') + '"><div class="note">Day ' + (i + 1) + '</div><b>' + PRIZE[i] + '</b><div class="note">' + (i === 6 ? 'crystals + chest' : 'crystals') + '</div>' + (done ? '<div>' + ic('check') + '</div>' : '') + '</div>';
    }
    el.innerHTML = bar(u.BACK_TOOLS, 'Daily reward') +
      '<div class="card hero"><span class="chip">' + ic('award') + '</span><h2>' + (s.claimable ? 'Your reward is ready' : 'Come back tomorrow') + '</h2><p>Streak: ' + s.shown + ' day' + (s.shown === 1 ? '' : 's') + ' · ' + s.d.total + ' claimed in total</p></div>' +
      (msg ? '<div class="card pad"><b>' + esc(msg) + '</b></div>' : '') +
      '<button class="btn2 main" data-act="dy-claim"' + (s.claimable ? '' : ' disabled') + ' style="margin:10px 0">' + (s.claimable ? 'Claim today’s reward' : 'Claimed today') + '</button>' +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">' + days + '</div>' +
      '<p class="note" style="margin-top:10px">Open the app and claim every day. If you miss a day, the streak starts again at day 1.</p>';
  }
  function claim() {
    var s = state(); if (!s.claimable) return;
    var d = s.d, streak = d.last === dayBefore() ? d.streak + 1 : 1, idx = (streak - 1) % 7, n = PRIZE[idx];
    d.last = today(); d.streak = streak; d.total = (d.total || 0) + 1;
    if (!save(d)) { msg = 'Your phone has no room to save this. Free some space and try again.'; render(); return; }
    if (V.eco && V.eco.gift) { V.eco.gift('crystals', n); if (idx === 6) V.eco.gift('loot', 40, 'Streak chest'); }
    msg = 'You got ' + n + ' crystals' + (idx === 6 ? ' and a Streak chest' : '') + '! Streak: ' + streak + '.';
    V.toast(msg); render();
  }
  V.registerTool('daily', function () { msg = ''; render(); });
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-act="dy-claim"]'); if (t && !t.disabled) claim(); });
  setTimeout(function () { if (state().claimable && !localStorage.getItem('velentis.dailynudge.' + today())) { try { localStorage.setItem('velentis.dailynudge.' + today(), '1'); } catch (e) {} V.toast('Your daily reward is ready'); } }, 5000);
  V.daily = { state: state };
})();
