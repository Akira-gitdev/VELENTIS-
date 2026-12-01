/* VELENTIS owner panel. Hidden: tap Inventory, Home, Inventory, Messages within 5 seconds, then type the password.
   The real check is on the server (VELENTIS-supabase-5.sql + admin-setup.sql). Anyone else who opens this only sees a password box that never works. */
(function () {
  'use strict';
  var V = window.Velentis, u = V.u, esc = u.esc, O = V.online;
  var PATT = ['inventory', 'home', 'inventory', 'messages'], seq = [];
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#n-home,#n-inventory,#n-messages,#n-world,#n-workshop'); if (!b) return;
    var now = Date.now(); seq.push({ to: b.getAttribute('data-to'), t: now });
    seq = seq.filter(function (x) { return now - x.t <= 5000; }).slice(-4);
    if (seq.length === 4 && seq.every(function (x, i) { return x.to === PATT[i]; })) { seq = []; pin(); }
  }, true);

  function rpc(n, b) { return O.req('POST', '/rest/v1/rpc/' + n, b || {}); }
  function nice(e) { return String((e && (e.message || e.body && e.body.message)) || e || 'Something went wrong'); }
  var el, A = { tab: 'players', q: '', players: [], names: {}, sel: null, d: null, extra: null, act: [], actK: 'trades', reps: [], posts: null, log: [], msg: '' };

  function shell() {
    if (el) return el;
    el = document.createElement('div'); el.id = 'admOv';
    el.style.cssText = 'position:fixed;inset:0;z-index:9500;overflow:auto;background:var(--bg,#12141a);color:var(--fg,var(--text,#eee));padding:calc(12px + env(safe-area-inset-top,0px)) 14px calc(24px + env(safe-area-inset-bottom,0px))';
    document.body.appendChild(el); return el;
  }
  function close() { if (el) { el.remove(); el = null; } rpc('admin_lock').catch(function () {}); }

  /* ---------- password ---------- */
  function pin(msg) {
    if (!O || !O.session || !O.session()) { V.toast('Log in first'); return; }
    var d = shell();
    d.innerHTML = '<div style="max-width:320px;margin:20vh auto 0;text-align:center"><h2>Password</h2><form id="admPin"><input class="field" id="admPinIn" type="password" inputmode="numeric" autocomplete="off" placeholder="Password" style="text-align:center"><button class="btn2 main" type="submit" style="margin-top:10px;width:100%">Enter</button></form><p class="note" id="admPinMsg">' + esc(msg || '') + '</p><button class="btn2" id="admPinX" style="margin-top:10px">Cancel</button></div>';
    document.getElementById('admPinIn').focus();
    document.getElementById('admPinX').onclick = function () { el.remove(); el = null; };
    document.getElementById('admPin').onsubmit = function (e) {
      e.preventDefault(); var v = document.getElementById('admPinIn').value; if (!v) return;
      rpc('admin_unlock', { p: v }).then(function (r) {
        if (r && r.ok) open();
        else { var m = document.getElementById('admPinMsg'); if (m) m.textContent = r && r.wait ? 'Too many tries. Wait 10 minutes.' : 'Wrong password.'; document.getElementById('admPinIn').value = ''; }
      }, function () { var m = document.getElementById('admPinMsg'); if (m) m.textContent = 'Wrong password.'; });
    };
  }

  /* ---------- helpers ---------- */
  function nm(id) { return A.names[id] || (id ? String(id).slice(0, 6) : '-'); }
  var UU = /^[0-9a-f]{8}-[0-9a-f]{4}-/;
  function val(v) { if (v == null) return '-'; if (typeof v === 'string' && UU.test(v)) return nm(v); if (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v)) return new Date(v).toLocaleString(); if (typeof v === 'object') return esc(JSON.stringify(v)).slice(0, 120); return String(v).slice(0, 120); }
  function rowTxt(o) { return Object.keys(o).filter(function (k) { return k !== 'id' && o[k] !== '' && o[k] !== null; }).map(function (k) { return '<span class="note"><b>' + esc(k) + '</b> ' + esc(val(o[k])) + '</span>'; }).join(' · '); }
  function list(rows) { return rows && rows.length ? '<ul class="list">' + rows.map(function (o) { return '<li class="card pad" style="word-break:break-word">' + rowTxt(o) + '</li>'; }).join('') + '</ul>' : '<p class="note">Nothing yet.</p>'; }
  function ask(title, text, fn) {
    var m = document.createElement('div'); m.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px';
    m.innerHTML = '<div class="card pad" style="max-width:340px;width:100%"><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p><p class="note" id="admAru"></p><div class="chips"><button class="btn2 main" id="admYes">Do it</button><button class="btn2" id="admNo">Cancel</button></div></div>';
    document.body.appendChild(m);
    document.getElementById('admNo').onclick = function () { m.remove(); };
    document.getElementById('admYes').onclick = function () { m.remove(); fn(); };
    var adv = V.dilly || V.aru; if (adv && adv.advise) adv.advise(title, text).then(function (t) { var a = document.getElementById('admAru'); if (a && t) a.textContent = 'Dilly says: ' + t; }, function () {});
  }
  function say(t) { A.msg = t; render(); }
  function fail(e) { say(nice(e)); }

  /* ---------- load ---------- */
  function open() {
    if (el) el.innerHTML = '';
    rpc('admin_names').then(function (n) { A.names = n || {}; });
    A.tab = 'players'; A.sel = null; A.msg = ''; loadPlayers();
  }
  function loadPlayers() { rpc('admin_players', { q: A.q }).then(function (r) { A.players = r || []; render(); }, fail); render(); }
  function loadPlayer(id) {
    A.sel = id; A.d = null; A.extra = null; render();
    rpc('admin_player', { uid: id }).then(function (r) { A.d = r; render(); }, fail);
  }
  function loadAct(k) { A.actK = k; A.act = null; render(); rpc('admin_activity', { k: k }).then(function (r) { A.act = r || []; render(); }, fail); }

  /* ---------- screens ---------- */
  function tabs() {
    return '<div class="chips" style="margin:8px 0">' + [['players', 'Players'], ['reports', 'Reports'], ['posts', 'Posts'], ['activity', 'Activity'], ['send', 'Send'], ['log', 'Log']].map(function (t) { return '<button class="tag' + (A.tab === t[0] && !A.sel ? ' on' : '') + '" data-ad="tab" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
  }
  function render() {
    if (!el || !document.getElementById('admOv')) return;
    if (document.getElementById('admPin')) return;
    var h = '<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;white-space:nowrap">Aki panel</h2><button class="btn2" data-ad="close" style="width:auto;white-space:nowrap">Lock and close</button></div>' +
      '<p class="note">You have full control. Every action is saved in the log.</p>' + (A.msg ? '<div class="card pad"><b>' + esc(A.msg) + '</b></div>' : '');
    if (A.sel) h += detail(); else h += tabs() + body();
    el.innerHTML = h;
  }
  function body() {
    if (A.tab === 'players') return '<form id="admQ" class="form"><input class="field" id="admQIn" placeholder="Search a name" value="' + esc(A.q) + '"><button class="add" type="submit">Search</button></form><ul class="list">' + A.players.map(function (p) {
      var banned = p.banned_until && new Date(p.banned_until) > new Date();
      return '<li><button class="card row btn" data-ad="pl" data-v="' + p.id + '"><span class="txt"><div class="nm">' + esc(p.username) + (banned ? ' <span class="pill">banned</span>' : '') + '</div><div class="sub">Lv ' + (p.level || 0) + ' · ' + (p.total_xp || 0) + ' XP · ' + p.gold + ' gold' + (p.last_seen ? ' · seen ' + new Date(p.last_seen).toLocaleDateString() : '') + '</div></span></button></li>';
    }).join('') + '</ul>';
    if (A.tab === 'reports') return A.reps === null ? '<p class="note">Loading...</p>' : (A.reps.length ? '<ul class="list">' + A.reps.map(function (r) { return '<li class="card pad"><div class="nm"><b>' + esc(nm(r.reporter)) + '</b> reported <b>' + esc(nm(r.target)) + '</b> <span class="pill">' + r.status + '</span></div><div>' + esc(r.reason) + '</div><div class="chips" style="margin-top:6px"><button class="btn2" data-ad="pl" data-v="' + r.target + '">Open player</button>' + (r.status === 'open' ? '<button class="btn2" data-ad="repdone" data-v="' + r.id + '">Close</button>' : '') + '</div></li>'; }).join('') + '</ul>' : '<p class="note">No reports.</p>');
    if (A.tab === 'posts') return A.posts === null ? '<p class="note">Loading...</p>' : (A.posts.length ? '<p class="note">These posts were reported and are hidden from everyone until you decide.</p><ul class="list">' + A.posts.map(function (p) {
      return '<li class="card pad" style="word-break:break-word"><div class="nm"><b>' + esc(p.name) + '</b> <span class="note">' + esc(p.kind) + '</span></div><div>' + esc(p.caption || '') + '</div>' + (p.pic ? '<img src="' + p.pic + '" alt="" style="width:100%;max-height:300px;object-fit:cover;border-radius:10px;margin-top:6px">' : '') +
        (p.reports || []).map(function (r) { return '<div class="note"><b>' + esc(nm(r.reporter)) + '</b>: ' + esc(r.reason) + '</div>'; }).join('') +
        '<div class="chips" style="margin-top:8px"><button class="btn2 main" data-ad="prel" data-v="' + p.id + '">Allow it</button><button class="btn2 warn" data-ad="prem" data-v="' + p.id + '">Remove it</button><button class="btn2" data-ad="pl" data-v="' + p.author + '">Open player</button></div></li>';
    }).join('') + '</ul>' : '<p class="note">No reported posts.</p>');
    if (A.tab === 'activity') {
      var c = '<div class="chips">' + ['trades', 'duels', 'gifts', 'dungeons'].map(function (k) { return '<button class="tag' + (A.actK === k ? ' on' : '') + '" data-ad="act" data-v="' + k + '">' + k + '</button>'; }).join('') + '</div>';
      if (A.act === null) return c + '<p class="note">Loading...</p>';
      return c + (A.actK === 'dungeons' ? dung(A.act) : list(A.act));
    }
    if (A.tab === 'send') return '<div class="card pad"><div class="nm"><b>Announcement</b></div><form id="admAnn" class="form"><input class="field" id="admAnnIn" maxlength="300" placeholder="Shown to everyone once"><button class="add" type="submit">Post</button></form></div>' +
      '<div class="card pad" style="margin-top:10px"><div class="nm"><b>Gift to everyone</b></div><form id="admAll" class="form"><select class="field" id="admAllK"><option value="crystals">Crystals</option><option value="xp">XP</option><option value="loot">Loot item</option></select><input class="field" id="admAllA" type="number" placeholder="Amount" min="1"><input class="field" id="admAllI" placeholder="Loot name (loot only)"><input class="field" id="admAllN" placeholder="Note they see" maxlength="80"><button class="add" type="submit">Send to all</button></form></div>';
    if (A.tab === 'log') return A.log === null ? '<p class="note">Loading...</p>' : list(A.log);
    return '';
  }
  function dung(rows) {
    var out = rows.map(function (r) {
      var D = r.dungeon; if (typeof D === 'string') { try { D = JSON.parse(D); } catch (e) { D = null; } }
      var h = (D && D.history) || [], w = h.filter(function (x) { return x.result === 'clear'; }), rk = w.map(function (x) { return +x.rank || 0; });
      return { n: nm(r.id), wins: w.length, best: rk.length ? Math.max.apply(0, rk) : '-', low: rk.length ? Math.min.apply(0, rk) : '-', quit: h.filter(function (x) { return x.result !== 'clear'; }).length };
    }).sort(function (a, b) { return b.wins - a.wins; });
    return out.length ? '<ul class="list">' + out.map(function (o) { return '<li class="card pad"><b>' + esc(o.n) + '</b> <span class="note">wins ' + o.wins + ' · highest rank ' + o.best + ' · lowest rank won ' + o.low + ' · failed or quit ' + o.quit + ' (last 20 runs)</span></li>'; }).join('') + '</ul>' : '<p class="note">No dungeon data.</p>';
  }
  function imgs(data) {
    var out = [];
    (function walk(x) { if (out.length >= 24 || x == null) return; if (typeof x === 'string') { if (x.indexOf('data:image') === 0) out.push(x); else if (x.charAt(0) === '{' || x.charAt(0) === '[') { try { walk(JSON.parse(x)); } catch (e) {} } } else if (typeof x === 'object') Object.keys(x).forEach(function (k) { walk(x[k]); }); })(data);
    return out.length ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">' + out.map(function (s) { return '<img src="' + s + '" alt="" style="width:84px;height:84px;object-fit:cover;border-radius:8px">'; }).join('') + '</div>' : '<p class="note">No photos saved.</p>';
  }
  function detail() {
    var D = A.d, back = '<button class="btn2" data-ad="back" style="margin:8px 0">Back</button>';
    if (!D) return back + '<p class="note">Loading...</p>';
    var p = D.profile || {}, banned = p.banned_until && new Date(p.banned_until) > new Date(), id = A.sel;
    var h = back + '<div class="card hero"><h2>' + esc(p.username || '?') + '</h2><p>Level ' + (p.level || 0) + ' · ' + (p.total_xp || 0) + ' XP · ' + D.gold + ' gold' + (banned ? ' · BANNED' + (p.ban_reason ? ' (' + esc(p.ban_reason) + ')' : '') : '') + '</p><p class="note">Last backup: ' + (D.saved_at ? new Date(D.saved_at).toLocaleString() : 'none') + '</p></div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Gold</b><form id="admGold" class="form"><input class="field" id="admGoldA" type="number" placeholder="+50 or -50"><button class="add" type="submit">Change gold</button></form></div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Give crystals, XP or loot</b><p class="note">It lands next time they open the app.</p><form id="admGrant" class="form"><select class="field" id="admGK"><option value="crystals">Crystals</option><option value="xp">XP</option><option value="loot">Loot item</option><option value="note">Message only</option></select><input class="field" id="admGA" type="number" placeholder="Amount"><input class="field" id="admGI" placeholder="Loot name (loot only)"><input class="field" id="admGN" placeholder="Note they see" maxlength="80"><button class="add" type="submit">Give</button></form></div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Ban</b><form id="admBan" class="form"><select class="field" id="admBH"><option value="1">1 hour</option><option value="24">1 day</option><option value="168">1 week</option><option value="-1">Forever</option></select><input class="field" id="admBW" placeholder="Reason they see" maxlength="100"><button class="add" type="submit">Ban</button></form>' + (banned ? '<button class="btn2" data-ad="unban">Unban now</button>' : '') + '</div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Bonds</b>' + ((D.bonds || []).length ? D.bonds.map(function (b) { return '<div style="margin-top:6px">' + esc(nm(b.a)) + ' and ' + esc(nm(b.b)) + ' · ' + esc(b.kind) + ' · ' + b.status + ' · ' + b.points + ' pts <button class="btn2" data-ad="endbond" data-a="' + b.a + '" data-b="' + b.b + '">Break</button></div>'; }).join('') : '<p class="note">No bonds.</p>') + '</div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Look</b><div class="chips" style="margin-top:6px"><button class="btn2" data-ad="chats">Chats</button><button class="btn2" data-ad="vault" data-v="chefpics">Cooking photos</button><button class="btn2" data-ad="vault" data-v="wardrobe">Outfits</button><button class="btn2" data-ad="snap">Dungeon record</button></div><div id="admX">' + (A.extra || '') + '</div></div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Trades</b>' + list(D.trades) + '<b>Duels</b>' + list(D.duels) + '<b>Gifts</b>' + list(D.gifts) + '<b>Gifts from Aki</b>' + list(D.grants) + '</div>';
    h += '<div class="card pad" style="margin-top:10px"><b>Remove account</b><p class="note">Deletes the online account and its cloud data. Cannot be undone.</p><button class="btn2 warn" data-ad="del">Remove ' + esc(p.username || '') + '</button></div>';
    return h;
  }

  /* ---------- clicks and forms ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-ad]'); if (!t || !el || !el.contains(t)) return;
    var a = t.getAttribute('data-ad'), v = t.getAttribute('data-v'), who = A.sel && A.d && A.d.profile ? A.d.profile.username : '';
    if (a === 'close') close();
    else if (a === 'tab') { A.tab = v; A.msg = ''; if (v === 'players') loadPlayers(); else if (v === 'reports') { A.reps = null; render(); rpc('admin_reports').then(function (r) { A.reps = r || []; render(); }, fail); } else if (v === 'posts') { A.posts = null; render(); rpc('admin_feed_frozen').then(function (r) { A.posts = r || []; render(); }, fail); } else if (v === 'activity') loadAct(A.actK); else if (v === 'log') { A.log = null; render(); rpc('admin_activity', { k: 'log' }).then(function (r) { A.log = r || []; render(); }, fail); } else render(); }
    else if (a === 'pl') { loadPlayer(v); }
    else if (a === 'prel' || a === 'prem') ask(a === 'prel' ? 'Allow this post' : 'Remove this post', a === 'prel' ? 'Friends can see it again.' : 'The post and its picture are deleted for good. Phones are told to delete their copy.', function () { rpc('admin_feed_resolve', { pid: v, act: a === 'prel' ? 'release' : 'remove' }).then(function () { A.posts = null; render(); return rpc('admin_feed_frozen'); }).then(function (r) { A.posts = r || []; say(a === 'prel' ? 'Allowed.' : 'Removed.'); }, fail); });
    else if (a === 'back') { A.sel = null; A.d = null; A.msg = ''; render(); }
    else if (a === 'act') loadAct(v);
    else if (a === 'repdone') rpc('admin_report_close', { rid: +v }).then(function () { A.reps = null; render(); return rpc('admin_reports'); }).then(function (r) { A.reps = r || []; render(); }, fail);
    else if (a === 'unban') ask('Unban ' + who, 'They can use online features again.', function () { rpc('admin_ban', { uid: A.sel, hours: 0, why: '' }).then(function () { loadPlayer(A.sel); say('Unbanned.'); }, fail); });
    else if (a === 'endbond') ask('Break this bond', nm(t.getAttribute('data-a')) + ' and ' + nm(t.getAttribute('data-b')) + ' will lose their bond and its points.', function () { rpc('admin_end_bond', { p1: t.getAttribute('data-a'), p2: t.getAttribute('data-b') }).then(function () { loadPlayer(A.sel); say('Bond broken.'); }, fail); });
    else if (a === 'del') ask('Remove ' + who, 'The account and cloud data are deleted for good.', function () { rpc('admin_delete_user', { uid: A.sel }).then(function () { A.sel = null; loadPlayers(); say('Removed.'); }, fail); });
    else if (a === 'chats') rpc('admin_chats', { uid: A.sel }).then(function (r) { A.extra = (r && r.length ? r.map(function (m) { return '<div class="note" style="margin-top:4px;word-break:break-word"><b>' + esc(nm(m.sender)) + ' to ' + esc(nm(m.recipient)) + '</b> ' + esc(m.body) + '</div>'; }).join('') : '<p class="note">No chats.</p>'); render(); }, fail);
    else if (a === 'vault') rpc('admin_vault', { uid: A.sel, k: v }).then(function (r) { A.extra = r ? imgs(r) : '<p class="note">Nothing saved.</p>'; render(); }, fail);
    else if (a === 'snap') rpc('admin_snapshot', { uid: A.sel }).then(function (r) { A.extra = r ? dung([{ id: A.sel, dungeon: r['velentis.dungeon.v1'] }]) : '<p class="note">No backup.</p>'; render(); }, fail);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target; if (!el || !el.contains(f)) return;
    var g = function (i) { var n = document.getElementById(i); return n ? n.value : ''; }, who = A.d && A.d.profile ? A.d.profile.username : '';
    if (f.id === 'admQ') { e.preventDefault(); A.q = g('admQIn').trim(); loadPlayers(); }
    else if (f.id === 'admGold') { e.preventDefault(); var n = parseInt(g('admGoldA'), 10); if (!n) return; ask('Change ' + who + "'s gold", (n > 0 ? 'Add ' : 'Take ') + Math.abs(n) + ' gold.', function () { rpc('admin_gold', { uid: A.sel, delta: n, why: 'admin' }).then(function () { loadPlayer(A.sel); say('Gold changed.'); }, fail); }); }
    else if (f.id === 'admGrant') { e.preventDefault(); var k = g('admGK'), am = parseInt(g('admGA'), 10) || 0; if (k !== 'note' && am < 1) return; ask('Give ' + who + ' ' + k, k === 'note' ? 'Send a message.' : am + (k === 'loot' ? ' value ' + (g('admGI') || 'item') : ' ' + k) + '.', function () { rpc('admin_grant', { uid: A.sel, k: k, amt: am, itm: g('admGI'), nt: g('admGN') }).then(function () { loadPlayer(A.sel); say('Sent. It lands when they open the app.'); }, fail); }); }
    else if (f.id === 'admBan') { e.preventDefault(); var hh = parseInt(g('admBH'), 10); ask('Ban ' + who, hh < 0 ? 'Forever.' : hh + ' hours.', function () { rpc('admin_ban', { uid: A.sel, hours: hh, why: g('admBW') }).then(function () { loadPlayer(A.sel); say('Banned.'); }, fail); }); }
    else if (f.id === 'admAnn') { e.preventDefault(); var tx = g('admAnnIn').trim(); if (!tx) return; ask('Post announcement', tx, function () { rpc('admin_announce', { txt: tx }).then(function () { say('Posted.'); }, fail); }); }
    else if (f.id === 'admAll') { e.preventDefault(); var k2 = g('admAllK'), a2 = parseInt(g('admAllA'), 10) || 0; if (a2 < 1) return; ask('Gift everyone', a2 + ' ' + k2 + ' to every player.', function () { rpc('admin_grant_all', { k: k2, amt: a2, itm: g('admAllI'), nt: g('admAllN') }).then(function (c) { say('Sent to ' + c + ' players.'); }, fail); }); }
  });
  V.admin = { open: pin };
})();
