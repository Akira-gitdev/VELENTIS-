/* VELENTIS Invite friends: share your code. A new player who types it gets 20 crystals, you get 20 crystals, and you become friends. */
(function () {
  'use strict';
  var V = window.Velentis, u = V.u, $ = u.$, esc = u.esc, ic = u.ic, bar = u.bar, O = V.online;
  var I = { code: '', count: 0, used: false, msg: '', busy: false, loaded: false };
  function ses() { return O && O.session && O.session(); }
  function rpc(n, b) { return O.req('POST', '/rest/v1/rpc/' + n, b || {}); }
  function nice(e) { var m = String((e && (e.message || (e.body && e.body.message))) || e || 'Something went wrong'); return /function|does not exist/i.test(m) ? 'Invites are not set up yet. Run VELENTIS-supabase-8.sql in Supabase.' : m; }
  function render() {
    var el = $('v-invite'); if (!el) return;
    if (!ses()) { el.innerHTML = bar(u.BACK_TOOLS, 'Invite friends') + '<div class="card pad"><b>Log in first</b><div class="note">Open Account and sync, then come back.</div></div>'; return; }
    el.innerHTML = bar(u.BACK_TOOLS, 'Invite friends') +
      '<div class="card hero"><span class="chip">' + ic('users') + '</span><h2>Bring a friend</h2><p>You both get 20 crystals, and you become friends right away.</p></div>' +
      (I.msg ? '<div class="card pad"><b>' + esc(I.msg) + '</b></div>' : '') +
      '<div class="card pad" style="margin-top:10px"><div class="eyebrow">Your code</div><div style="font-family:var(--serif);font-weight:700;font-size:30px;letter-spacing:.25em;margin:8px 0">' + (I.code ? esc(I.code) : '...') + '</div>' +
      '<div class="note">' + I.count + ' of 10 friends joined with it.</div><div class="chips" style="margin-top:8px"><button class="btn2 main" data-act="iv-share"' + (I.code ? '' : ' disabled') + '>Share</button><button class="btn2" data-act="iv-copy"' + (I.code ? '' : ' disabled') + '>Copy code</button></div></div>' +
      (I.used ? '<p class="note" style="margin-top:10px">You already used an invite code.</p>' : '<div class="card pad" style="margin-top:10px"><b>Got a code from a friend?</b><div class="note">Only for new players, in the first 7 days.</div><form class="form" id="ivForm"><input class="field" id="ivIn" maxlength="6" placeholder="6-letter code" autocapitalize="characters" autocomplete="off"><button class="add" type="submit"' + (I.busy ? ' disabled' : '') + '>Use code</button></form></div>');
  }
  function load() { if (!ses()) { render(); return; } render(); rpc('my_invite').then(function (r) { I.code = r.code; I.count = r.count; I.used = r.used; I.loaded = true; render(); }, function (e) { I.msg = nice(e); render(); }); }
  V.registerTool('invite', function () { I.msg = ''; load(); });
  function text() { return 'Join me on Velentis, the RPG companion app! Make an account, then type my invite code ' + I.code + ' in Invite friends. We both get 20 crystals.'; }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act^="iv-"]'); if (!t) return; var a = t.getAttribute('data-act');
    if (a === 'iv-share') {
      if (navigator.share) navigator.share({ text: text() }).catch(function () {});
      else copy(text());
    } else if (a === 'iv-copy') copy(I.code);
  });
  function copy(s) { try { navigator.clipboard.writeText(s).then(function () { V.toast('Copied'); }, function () { V.toast('Could not copy. Long press the code.'); }); } catch (e) { V.toast('Could not copy. Long press the code.'); } }
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'ivForm') return; e.preventDefault();
    var c = $('ivIn').value.trim(); if (!c || I.busy) return; I.busy = true; I.msg = ''; render();
    rpc('redeem_invite', { c: c }).then(function (r) { I.busy = false; I.used = true; I.msg = 'You and ' + r.friend + ' are friends now, and you got ' + r.crystals + ' crystals!'; render(); if (V.social && V.social.claim) V.social.claim(); }, function (er) { I.busy = false; I.msg = nice(er); render(); });
  });
})();
