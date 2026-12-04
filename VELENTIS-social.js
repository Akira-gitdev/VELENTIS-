/* Social: private chats with friends, guilds, and invitations. Uses the same online account as Friends.
   Needs the second SQL file (VELENTIS-supabase-2.sql) to be run once in your Supabase project. */
(function () {
  'use strict';
  var V = window.Velentis, u = V.u, $ = u.$, esc = u.esc, ic = u.ic, bar = u.bar;
  var O = V.online;
  function ses() { return O && O.session(); }
  function ok() { return !!(O && O.ready && ses()); }
  function gate(el, title, icon) {
    el.innerHTML = bar(u.BACK_TOOLS, title) + '<div class="card hero"><span class="chip">' + ic(icon) + '</span><h2>Log in first</h2><p>' + (O && O.ready ? 'This needs an account.' : 'Online is not set up yet.') + '</p></div><button class="btn2 main" data-act="go" data-to="online">Account and sync</button>';
  }
  function nice(e) {
    var m = String(e && (e.raw || e.message) || '');
    if (e && (e.status === 404 || /relation|does not exist|schema cache|Could not find/i.test(m))) return 'Chats and guilds need the second setup file. Run VELENTIS-supabase-2.sql in Supabase once (see the README).';
    if (/duplicate|unique/i.test(m)) return 'That name or request already exists.';
    if (/guilds? with that code|up to 5|invite is gone/i.test(m)) return m.replace(/^.*?"message":"?/, '').replace(/".*$/, '');
    return O.plain(e);
  }
  function when(t) { var d = new Date(t), now = new Date(); return (d.toDateString() === now.toDateString() ? '' : (d.getDate() + '/' + (d.getMonth() + 1) + ' ')) + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
  var RX = { like: '\ud83d\udc4d', love: '\u2764\ufe0f', haha: '\ud83d\ude02', wow: '\ud83d\ude2e', sad: '\ud83d\ude22' };
  function mutes() { try { return JSON.parse(localStorage.getItem('velentis.mute') || '[]'); } catch (e) { return []; } }
  function bubblesDM(list) {
    if (!list.length) return '<p class="note">No messages yet. Say hello.</p>';
    var me = ses().id;
    return list.map(function (m) {
      var mine = m.sender === me, sel = T.sel === m.id, q = '', rx = (T.rx || []).filter(function (r) { return r.msg_id === m.id; });
      if (m.reply_to) { var o = list.filter(function (z) { return z.id === m.reply_to; })[0]; q = '<div class="note" style="border-left:3px solid currentColor;padding-left:6px;margin-bottom:4px;opacity:.8">' + esc(o ? (o.deleted ? 'Message deleted' : (o.body === '[photo]' ? 'Photo' : o.body).slice(0, 60)) : 'Earlier message') + '</div>'; }
      var body = m.deleted ? 'Message deleted' : (m.has_pic && m.body === '[photo]' ? '' : esc(m.body));
      var pic = !m.deleted && m.has_pic ? (T.pics && T.pics[m.id] ? '<img src="' + T.pics[m.id] + '" alt="" style="width:100%;max-width:260px;border-radius:10px;display:block;margin:4px 0">' : (T.pics && T.pics[m.id] === false ? '<div class="note">The photo is no longer online.</div>' : '<button class="btn2" data-act="sc-pic" data-id="' + m.id + '" style="margin:4px 0">Tap to see photo</button>')) : '';
      var counts = {}; rx.forEach(function (r) { counts[r.emoji] = (counts[r.emoji] || 0) + 1; });
      var rxh = rx.length ? '<div style="margin-top:3px">' + Object.keys(counts).map(function (k) { return '<span class="pill">' + RX[k] + (counts[k] > 1 ? ' ' + counts[k] : '') + '</span>'; }).join(' ') + '</div>' : '';
      var act = sel && !m.deleted ? '<div class="chips" style="margin-top:6px"><button class="tag" data-act="sc-reply" data-id="' + m.id + '">Reply</button>' + Object.keys(RX).map(function (k) { return '<button class="tag" data-act="sc-rx" data-id="' + m.id + '" data-k="' + k + '">' + RX[k] + '</button>'; }).join('') + (mine ? '<button class="tag" data-act="sc-rdel" data-id="' + m.id + '">' + (T.dpend === m.id ? 'Tap again to delete for everyone' : 'Delete') + '</button>' : '') + '</div>' : '';
      return '<div class="msg ' + (mine ? 'you' : 'ai') + '" data-act="sc-msg" data-id="' + m.id + '"' + (m.deleted ? ' style="opacity:.65;font-style:italic"' : '') + '>' + q + body + pic + '<div class="note" style="text-align:right;margin-top:2px;opacity:.7">' + when(m.created_at) + (mine && typeof m.read === 'boolean' && !m.deleted ? (m.read ? ' \u2713\u2713' : ' \u2713') : '') + '</div>' + rxh + act + '</div>';
    }).join('');
  }
  function shrinkPic(file) {
    return new Promise(function (ok2, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error('That file is not a picture.')); };
      im.onload = function () {
        var k = Math.min(1, 640 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        var q = 0.7, d = c.toDataURL('image/jpeg', q); while (d.length > 150000 && q > 0.3) { q -= 0.1; d = c.toDataURL('image/jpeg', q); } ok2(d);
      };
      im.src = url;
    });
  }
  function composeDM() {
    var rp = T.reply ? (T.msgs.filter(function (z) { return z.id === T.reply; })[0] || {}) : null;
    return (rp ? '<div class="note" style="display:flex;justify-content:space-between;gap:8px;padding:0 4px">Replying to: ' + esc((rp.body === '[photo]' ? 'Photo' : rp.body || '').slice(0, 50)) + '<button class="tag" data-act="sc-noreply">x</button></div>' : '') +
      (T.pic ? '<div class="note" style="display:flex;justify-content:space-between;gap:8px;padding:0 4px">Photo ready<button class="tag" data-act="sc-nopic">x</button></div>' : '') +
      '<form class="form chatbox" id="scForm" novalidate><label class="btn2" style="cursor:pointer;display:flex;align-items:center;padding:0 12px;width:auto" aria-label="Add photo">Photo<input type="file" accept="image/*" id="scFile" hidden></label><input class="field" id="scFormIn" maxlength="500" placeholder="Message ' + esc(name(T.id)) + '" aria-label="Message" autocomplete="off"><button class="add" type="submit">Send</button></form>';
  }
  function bubbles(list, who) {
    if (!who) return bubblesDM(list);
    if (!list.length) return '<p class="note">No messages yet. Say hello.</p>';
    return list.map(function (m) {
      var mine = m.sender === ses().id;
      return '<div class="msg ' + (mine ? 'you' : 'ai') + '">' + (who && !mine ? '<div class="note" style="font-weight:700;margin-bottom:2px">' + esc(who(m.sender)) + '</div>' : '') + esc(m.body) + '<div class="note" style="text-align:right;margin-top:2px;opacity:.7">' + when(m.created_at) + (mine && typeof m.read === 'boolean' ? (m.read ? ' \u2713\u2713' : ' \u2713') : '') + '</div></div>';
    }).join('');
  }
  function compose(id, ph) {
    return '<form class="form chatbox" id="' + id + '" novalidate><input class="field" id="' + id + 'In" maxlength="500" placeholder="' + ph + '" aria-label="Message" autocomplete="off"><button class="add" type="submit">Send</button></form>';
  }
  function keep(el) { var l = el.querySelector('.msgs'); if (l && l.lastElementChild) l.lastElementChild.scrollIntoView({ block: 'end' }); }

  /* ---------- shared data ---------- */
  var S = { friends: null, prof: {}, unread: {}, last: {}, guilds: null, invites: [], finv: [], msg: '', busy: false, bonds: {}, show: true };
  /* ---------- online dot, bonds ---------- */
  var BK = { buddy: ['Buddies', ['New buddies', 'Chat pals', 'Good buddies', 'Close buddies', 'Best buddies', 'Buddy legends']], bro: ['Bros', ['New bros', 'Squad bros', 'Solid bros', 'Ride or die', 'Brotherhood', 'Bro legends']], bestie: ['Besties', ['New besties', 'Sweet besties', 'Close besties', 'Inseparable', 'Heart besties', 'Bestie legends']], soulmate: ['Soulmates', ['Just matched', 'Kindred', 'Bound', 'Devoted', 'Eternal', 'Legendary soulmates']] };
  var BL = [0, 50, 150, 400, 900, 1800];
  function blevel(pts) { var l = 0; BL.forEach(function (t, i) { if (pts >= t) l = i; }); return l; }
  function bondOf(id) { return S.bonds[id] || null; }
  function bondTxt(b) { return b.status === 'pending' ? BK[b.kind][0] + ' (waiting)' : BK[b.kind][0] + ' · Lv ' + (blevel(b.points) + 1); }
  function isOn(p) { return p && p.show_online !== false && p.last_seen && Date.now() - new Date(p.last_seen).getTime() < 150000; }
  function dot(p) { return '<span aria-label="' + (isOn(p) ? 'online' : 'offline') + '" style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;background:' + (isOn(p) ? '#3bb273' : '#8a8f98') + '"></span>'; }
  function seenTxt(p) {
    if (!p) return '';
    if (p.show_online === false) return 'Status hidden';
    if (isOn(p)) return 'Online';
    if (!p.last_seen) return 'Offline';
    var s = Math.round((Date.now() - new Date(p.last_seen).getTime()) / 1000);
    return 'Last seen ' + (s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min ago' : s < 86400 ? Math.round(s / 3600) + ' h ago' : Math.round(s / 86400) + ' days ago');
  }
  function loadBonds() {
    if (!ok()) return Promise.resolve(); var me = ses().id;
    return O.req('GET', '/rest/v1/bonds?select=a,b,kind,status,requested_by,points&or=(a.eq.' + me + ',b.eq.' + me + ')').then(function (rows) {
      S.bonds = {}; (rows || []).forEach(function (b) { var o = b.a === me ? b.b : b.a; S.bonds[o] = b; });
    }, function () { S.bonds = S.bonds || {}; });
  }
  function loadBase() {
    if (!ok()) return Promise.resolve();
    var me = ses().id;
    return O.req('GET', '/rest/v1/friends?select=user_id,friend_id,status&or=(user_id.eq.' + me + ',friend_id.eq.' + me + ')').then(function (rows) {
      rows = rows || []; var acc = [], incoming = [];
      rows.forEach(function (r) { var o = r.user_id === me ? r.friend_id : r.user_id; if (r.status === 'accepted') acc.push(o); else if (r.friend_id === me) incoming.push(o); });
      S.friends = acc; S.finv = incoming;
      var ids = acc.concat(incoming); if (!ids.length) return [];
      return O.req('GET', '/rest/v1/profiles?select=id,username,level,week_xp,total_xp,last_seen,show_online&id=in.(' + ids.join(',') + ')').catch(function () { return O.req('GET', '/rest/v1/profiles?select=id,username,level,week_xp,total_xp&id=in.(' + ids.join(',') + ')'); });
    }).then(function (ps) { (ps || []).forEach(function (p) { S.prof[p.id] = p; }); S.msg = ''; return loadBonds(); }, function (e) { S.msg = nice(e); });
  }
  function loadUnread() {
    if (!ok()) return Promise.resolve();
    return O.req('GET', '/rest/v1/direct_messages?select=sender,body,created_at,read,recipient&or=(sender.eq.' + ses().id + ',recipient.eq.' + ses().id + ')&order=created_at.desc&limit=200').then(function (rows) {
      S.unread = {}; S.last = {};
      (rows || []).forEach(function (m) {
        var other = m.sender === ses().id ? m.recipient : m.sender;
        if (!S.last[other]) S.last[other] = m;
        if (m.recipient === ses().id && !m.read) S.unread[other] = (S.unread[other] || 0) + 1;
      });
    }, function (e) { S.msg = nice(e); });
  }
  function loadInvites() {
    if (!ok()) return Promise.resolve();
    return O.req('GET', '/rest/v1/guild_invites?select=id,guild_id,from_user,created_at,guilds(name,motto)&to_user=eq.' + ses().id).then(function (rows) {
      S.invites = rows || [];
      var ids = S.invites.map(function (r) { return r.from_user; }).filter(function (i) { return !S.prof[i]; });
      if (!ids.length) return [];
      return O.req('GET', '/rest/v1/profiles?select=id,username,level,week_xp,total_xp&id=in.(' + ids.join(',') + ')');
    }).then(function (ps) { (ps || []).forEach(function (p) { S.prof[p.id] = p; }); }, function (e) { S.msg = nice(e); });
  }
  function name(id) { return (S.prof[id] && S.prof[id].username) || 'someone'; }

  /* ---------- Chats: list of friends ---------- */
  function renderChats() {
    var el = $('v-chats'); if (!ok()) { gate(el, 'Correspondence', 'mail'); return; }
    var list = (S.friends || []).slice().sort(function (a, b) { var x = S.last[a] ? S.last[a].created_at : '', y = S.last[b] ? S.last[b].created_at : ''; return x < y ? 1 : -1; });
    var reqs = Object.keys(S.bonds).filter(function (k) { var b = S.bonds[k]; return b.status === 'pending' && b.requested_by !== ses().id; });
    el.innerHTML = bar(u.BACK_TOOLS, 'Correspondence') + reqs.map(function (k) { var b = S.bonds[k]; return '<div class="card pad"><div class="nm"><b>' + esc(name(k)) + '</b> wants to be ' + esc(BK[b.kind][0]) + ' with you.</div><div class="chips" style="margin-top:8px"><button class="btn2 main" data-act="sb-yes" data-id="' + k + '">Accept</button><button class="btn2" data-act="sb-no" data-id="' + k + '">No thanks</button></div></div>'; }).join('') + (S.msg ? '<div class="card pad"><p class="note" style="margin:0">' + esc(S.msg) + '</p></div>' : '') +
      (list.length ? '<ul class="list">' + list.map(function (id) {
        var p = S.prof[id] || { username: 'friend' }, l = S.last[id], n = S.unread[id] || 0;
        var bd = bondOf(id);
        return '<li><button class="card row btn" data-act="sc-open" data-id="' + id + '"><span class="chip"><b>' + esc(p.username.charAt(0).toUpperCase()) + '</b></span><span class="txt"><div class="nm">' + dot(p) + esc(p.username) + (bd ? ' <span class="pill">' + esc(bondTxt(bd)) + '</span>' : '') + '</div><div class="sub">' + (l ? esc((l.sender === ses().id ? 'You: ' : '') + l.body.slice(0, 40)) : 'Say hello') + '</div></span>' + (n ? '<span class="pill" style="color:var(--accent);border-color:var(--accent)">' + n + ' new</span>' : ic('chev')) + '</button></li>';
      }).join('') + '</ul>' : '<div class="card hero"><span class="chip">' + ic('users') + '</span><h2>No friends to chat with yet</h2><p>Add a friend by username first. Then you can message each other here.</p></div><button class="btn2 main" data-act="go" data-to="friends">Open friends</button>') +
      '<button class="btn2" data-act="sc-online" style="margin-top:10px">' + (S.show ? 'Showing my online status. Tap to hide' : 'Hiding my online status. Tap to show') + '</button><p class="note">Chats are only between you and your friend. Be kind. Use Report in a chat if someone is rude.</p>';
  }
  V.registerTool('chats', function () { renderChats(); if (ok()) Promise.all([loadBase(), loadUnread()]).then(function () { if (V.view() === 'chats') renderChats(); }); });

  /* ---------- one chat thread ---------- */
  var T = { id: null, msgs: [], busy: false };
  function renderThread() {
    var el = $('v-chat'); if (!ok() || !T.id) { gate(el, 'Chat', 'mail'); return; }
    var bd = bondOf(T.id), p = S.prof[T.id];
    var pan = '';
    if (T.panel === 'bond') {
      pan = '<div class="card pad">' + (bd ? '<div class="nm"><b>' + esc(bondTxt(bd)) + '</b></div><div class="sub">' + esc(BK[bd.kind][1][blevel(bd.points)]) + ' · ' + bd.points + ' points' + (blevel(bd.points) < 5 ? ' · next level at ' + BL[blevel(bd.points) + 1] : ' · max level') + '</div><div class="note">Points grow when you chat (up to 30 a day) and send gifts.</div><button class="btn2' + (T.pend ? ' warn' : '') + '" data-act="sb-end" style="margin-top:8px">' + (T.pend ? 'Tap again to end it' : (bd.status === 'pending' ? 'Cancel request' : 'End this bond')) + '</button>' :
        '<div class="nm"><b>Make a bond</b></div><div class="note">Both of you must accept. Either can end it anytime.</div><div class="chips" style="margin-top:8px">' + Object.keys(BK).map(function (k) { return '<button class="btn2" data-act="sb-ask" data-id="' + k + '">' + BK[k][0] + '</button>'; }).join('') + '</div>') + '</div>';
    } else if (T.panel === 'report') {
      pan = '<form class="form" id="scRep"><div class="note">Tell us what happened. The owner will read it.</div><input class="field" id="scRepIn" maxlength="300" placeholder="What did they do?"><button class="add" type="submit">Send report</button></form>';
    } else if (T.panel === 'block') {
      pan = '<div class="card pad"><div class="note">Blocking removes ' + esc(name(T.id)) + ' from your friends and ends the chat and any bond.</div><button class="btn2 warn" data-act="sc-blockyes" style="margin-top:8px">Yes, block</button></div>';
    }
    el.innerHTML = bar('data-act="go" data-to="chats"', name(T.id)) + '<div class="note" id="scTyp" style="padding:0 4px">' + (p ? dot(p) : '') + esc(seenTxt(p)) + '</div><div class="chips" style="margin:6px 0"><button class="tag" data-act="sc-panel" data-id="bond">' + (bd ? esc(bondTxt(bd)) : 'Bond') + '</button><button class="tag" data-act="sc-panel" data-id="report">Report</button><button class="tag" data-act="sc-panel" data-id="block">Block</button><button class="tag" data-act="sc-mute">' + (mutes().indexOf(T.id) >= 0 ? 'Unmute' : 'Mute') + '</button></div>' + pan + '<div class="msgs" id="scList">' + bubbles(T.msgs) + '</div>' + composeDM();
    keep(el);
  }
  V.registerView('chat', function () { renderThread(); });
  function pullThread() {
    if (!ok() || !T.id) return Promise.resolve();
    var me = ses().id, other = T.id, rows0;
    return O.req('GET', '/rest/v1/direct_messages?select=id,sender,recipient,body,created_at,read,reply_to,has_pic,deleted&or=(and(sender.eq.' + me + ',recipient.eq.' + other + '),and(sender.eq.' + other + ',recipient.eq.' + me + '))&order=created_at.asc&limit=100').then(function (rows) {
      rows0 = rows || [];
      var ids = rows0.map(function (m) { return m.id; });
      return ids.length ? O.req('GET', '/rest/v1/dm_reactions?select=msg_id,user_id,emoji&msg_id=in.(' + ids.join(',') + ')').catch(function () { return []; }) : [];
    }).then(function (rx) {
      var rows = rows0, sig = function (a, r) { return (a || []).map(function (m) { return m.id + (m.read ? 'r' : '') + (m.deleted ? 'd' : ''); }).join(',') + '|' + (r || []).map(function (x) { return x.msg_id + x.emoji + x.user_id.slice(0, 2); }).join(','); };
      var changed = sig(rows, rx) !== sig(T.msgs, T.rx);
      T.msgs = rows; T.rx = rx || [];
      if (changed && V.view() === 'chat') { var inp = $('scFormIn'), v = inp ? inp.value : ''; renderThread(); if ($('scFormIn')) $('scFormIn').value = v; }
      O.req('GET', '/rest/v1/typing?select=at&from_user=eq.' + other + '&to_user=eq.' + me).then(function (r) { var el = $('scTyp'), p = S.prof[other]; if (el && V.view() === 'chat' && T.id === other) { var on = r && r[0] && Date.now() - new Date(r[0].at).getTime() < 6000; el.innerHTML = on ? '<b>typing...</b>' : (p ? dot(p) : '') + esc(seenTxt(p)); } }, function () {});
      return O.req('PATCH', '/rest/v1/direct_messages?recipient=eq.' + me + '&sender=eq.' + other + '&read=eq.false', { read: true }, { 'Prefer': 'return=minimal' });
    }).catch(function (e) { S.msg = nice(e); });
  }

  /* ---------- Guilds ---------- */
  function loadGuilds() {
    if (!ok()) return Promise.resolve();
    return O.req('GET', '/rest/v1/guild_members?select=role,guilds(id,name,motto,code,owner)&user_id=eq.' + ses().id).then(function (rows) {
      S.guilds = (rows || []).filter(function (r) { return r.guilds; }).map(function (r) { return Object.assign({ role: r.role }, r.guilds); });
      S.msg = '';
    }, function (e) { S.guilds = S.guilds || []; S.msg = nice(e); });
  }
  function renderGuilds() {
    var el = $('v-guilds'); if (!ok()) { gate(el, 'Houses', 'shield'); return; }
    var gl = S.guilds || [];
    el.innerHTML = bar(u.BACK_TOOLS, 'Houses') + (S.msg ? '<div class="card pad"><p class="note" style="margin:0">' + esc(S.msg) + '</p></div>' : '') +
      (gl.length ? '<ul class="list">' + gl.map(function (g) {
        return '<li><button class="card row btn" data-act="sg-open" data-id="' + g.id + '"><span class="chip">' + ic('shield') + '</span><span class="txt"><div class="nm">' + esc(g.name) + '</span><span class="sub">' + esc(g.motto || (g.role === 'owner' ? 'You lead this guild' : 'Member')) + '</span></span>' + ic('chev') + '</button></li>';
      }).join('') + '</ul>' : '<div class="card hero"><span class="chip">' + ic('shield') + '</span><h2>No guild yet</h2><p>A guild is a small group that cheers each other on. Start one, or join with a code a friend gives you.</p></div>') +
      '<div class="card pad"><div class="eyebrow">Start a guild</div><form class="stack" id="sgNew" novalidate style="gap:8px;margin-top:10px"><input class="field" id="sgName" maxlength="24" placeholder="Guild name (3 to 24 letters)" aria-label="Guild name" autocomplete="off"><input class="field" id="sgMotto" maxlength="80" placeholder="Motto (optional)" aria-label="Motto" autocomplete="off"><button class="add" type="submit" style="width:100%">Create guild</button></form></div>' +
      '<div class="card pad"><div class="eyebrow">Join with a code</div><form class="form" id="sgJoin" novalidate style="margin-top:10px"><input class="field" id="sgCode" maxlength="6" autocapitalize="none" placeholder="6 letter code" aria-label="Guild code" autocomplete="off"><button class="add" type="submit">Join</button></form></div>';
  }
  V.registerTool('guilds', function () { renderGuilds(); loadGuilds().then(function () { if (V.view() === 'guilds') renderGuilds(); }); });

  var G = { id: null, g: null, members: [], msgs: [], tab: 'chat', msg: '', pend: false };
  function renderGuild() {
    var el = $('v-guild'); if (!ok() || !G.g) { gate(el, 'Guild', 'shield'); return; }
    var g = G.g, wk = 0, tot = 0;
    G.members.forEach(function (m) { var p = S.prof[m.user_id]; if (p) { wk += p.week_xp || 0; tot += p.total_xp || 0; } });
    var head = '<div class="card pad"><div class="eyebrow">' + esc(g.motto || 'Guild') + '</div><div style="font-family:var(--serif);font-weight:700;font-size:20px;margin:4px 0">' + esc(g.name) + '</div><div class="note">' + G.members.length + ' member' + (G.members.length === 1 ? '' : 's') + ' · ' + wk + ' XP together this week</div></div>';
    var tabs = '<div class="chips">' + [['chat', 'Chat'], ['quest', 'Quest'], ['members', 'Members'], ['invite', 'Invite']].map(function (t) { return '<button class="tag' + (G.tab === t[0] ? ' on' : '') + '" data-act="sg-tab" data-id="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    var body;
    if (G.tab === 'chat') body = '<div class="msgs" id="sgList">' + bubbles(G.msgs, name) + '</div>' + compose('sgForm', 'Message the guild');
    else if (G.tab === 'quest') {
      var q = G.q;
      body = !q ? '<p class="note">Loading...</p>' : '<div class="card pad"><div class="eyebrow">This week\u2019s guild quest</div><div style="font-family:var(--serif);font-weight:700;font-size:20px;margin:4px 0">Earn ' + q.target + ' XP together</div>' + '<div style="height:12px;border-radius:6px;background:rgba(128,128,128,.25);overflow:hidden"><div style="height:100%;width:' + Math.min(100, Math.round(100 * q.xp / q.target)) + '%;background:var(--accent,#c47a2c)"></div></div>' + '<div class="note" style="margin-top:6px">' + q.xp + ' of ' + q.target + ' XP · ' + q.members + ' member' + (q.members === 1 ? '' : 's') + '</div>' +
        (q.xp >= q.target ? (q.claimed ? '<div class="note" style="margin-top:8px"><b>You already claimed this week\u2019s reward.</b></div>' : '<button class="btn2 main" data-act="sg-qclaim" style="margin-top:8px">Claim ' + q.reward + ' crystals</button>') : '<div class="note" style="margin-top:8px">Everyone gets ' + q.reward + ' crystals when the goal is reached. The goal grows with the guild and resets every Monday.</div>') + '</div>' + (G.qmsg ? '<div class="note">' + esc(G.qmsg) + '</div>' : '');
    }
    else if (G.tab === 'members') {
      body = '<ul class="list">' + G.members.slice().sort(function (a, b) { return ((S.prof[b.user_id] || {}).week_xp || 0) - ((S.prof[a.user_id] || {}).week_xp || 0); }).map(function (m, i) {
        var p = S.prof[m.user_id] || { username: 'hidden' };
        return '<li class="card row"><span class="rank">' + (i + 1) + '</span><div class="txt"><div class="nm">' + esc(p.username) + (m.role === 'owner' ? ' · leader' : '') + (m.user_id === ses().id ? ' (you)' : '') + '</div><div class="sub">' + (p.level ? 'Level ' + p.level : '') + '</div></div><strong>' + (p.week_xp || 0) + ' XP</strong></li>';
      }).join('') + '</ul>' +
        '<button class="btn2' + (G.pend ? ' warn' : '') + '" data-act="sg-leave">' + (G.pend ? 'Tap again to ' + (g.owner === ses().id ? 'delete this guild' : 'leave') : (g.owner === ses().id ? 'Delete guild' : 'Leave guild')) + '</button>';
    } else {
      var inGuild = G.members.map(function (m) { return m.user_id; });
      var cand = (S.friends || []).filter(function (id) { return inGuild.indexOf(id) < 0; });
      body = '<div class="card pad"><div class="eyebrow">Guild code</div><div style="font-family:var(--serif);font-weight:700;font-size:26px;letter-spacing:.2em;margin:8px 0">' + esc(g.code) + '</div><p class="note" style="margin:0">Anyone with this code can join. Share it only with people you trust.</p></div>' +
        '<div class="eyebrow" style="padding:0 4px">Invite a friend</div>' + (cand.length ? '<ul class="list">' + cand.map(function (id) { return '<li class="card row"><span class="chip"><b>' + esc(name(id).charAt(0).toUpperCase()) + '</b></span><div class="txt"><div class="nm">' + esc(name(id)) + '</div></div><button class="add" data-act="sg-invite" data-id="' + id + '">Invite</button></li>'; }).join('') + '</ul>' : '<p class="note">All your friends are already here, or you have no friends yet.</p>');
    }
    el.innerHTML = bar('data-act="go" data-to="guilds"', 'Guild') + head + tabs + (G.msg ? '<p class="note">' + esc(G.msg) + '</p>' : '') + body;
    keep(el);
  }
  V.registerView('guild', function () { renderGuild(); });
  function loadQuest() { G.qmsg = ''; O.req('POST', '/rest/v1/rpc/guild_quest', { gid: G.id }).then(function (r) { G.q = r; if (V.view() === 'guild') renderGuild(); }, function (er) { G.qmsg = nice(er); if (V.view() === 'guild') renderGuild(); }); }
  function pullGuild() {
    if (!ok() || !G.id) return Promise.resolve();
    return Promise.all([
      O.req('GET', '/rest/v1/guild_members?select=user_id,role&guild_id=eq.' + G.id),
      O.req('GET', '/rest/v1/guild_messages?select=id,sender,body,created_at&guild_id=eq.' + G.id + '&order=created_at.asc&limit=100')
    ]).then(function (r) {
      var members = r[0] || [], msgs = r[1] || [];
      var ids = members.map(function (m) { return m.user_id; }).concat(msgs.map(function (m) { return m.sender; })).filter(function (i, k, a) { return a.indexOf(i) === k; });
      return O.req('GET', '/rest/v1/profiles?select=id,username,level,week_xp,total_xp,last_seen,show_online&id=in.(' + ids.join(',') + ')').then(function (ps) {
        (ps || []).forEach(function (p) { S.prof[p.id] = p; });
        var changed = msgs.length !== G.msgs.length || members.length !== G.members.length || (msgs.length && msgs[msgs.length - 1].id !== (G.msgs[G.msgs.length - 1] || {}).id);
        G.members = members; G.msgs = msgs;
        if (V.view() === 'guild' && (changed || !G.seen)) { G.seen = 1; var inp = $('sgFormIn'), v = inp ? inp.value : ''; renderGuild(); if ($('sgFormIn')) $('sgFormIn').value = v; }
      });
    }).catch(function (e) { G.msg = nice(e); if (V.view() === 'guild') renderGuild(); });
  }

  /* ---------- Invites ---------- */
  function renderInvites() {
    var el = $('v-invites'); if (!ok()) { gate(el, 'Summons', 'bell'); return; }
    var gi = S.invites || [], fi = S.finv || [];
    el.innerHTML = bar(u.BACK_TOOLS, 'Summons') + (S.msg ? '<div class="card pad"><p class="note" style="margin:0">' + esc(S.msg) + '</p></div>' : '') +
      '<div class="eyebrow" style="padding:0 4px">Guild invitations</div>' +
      (gi.length ? '<ul class="list">' + gi.map(function (r) {
        return '<li class="card row"><span class="chip">' + ic('shield') + '</span><div class="txt"><div class="nm">' + esc(r.guilds ? r.guilds.name : 'A guild') + '</div><div class="sub">from ' + esc(name(r.from_user)) + '</div></div><button class="add" data-act="si-yes" data-id="' + r.id + '">Join</button><button class="icon-btn" data-act="si-no" data-id="' + r.id + '" aria-label="Decline">' + ic('trash') + '</button></li>';
      }).join('') + '</ul>' : '<p class="note">No guild invitations right now.</p>') +
      '<div class="eyebrow" style="padding:0 4px">Friend requests</div>' +
      (fi.length ? '<ul class="list">' + fi.map(function (id) {
        return '<li class="card row"><span class="chip"><b>' + esc(name(id).charAt(0).toUpperCase()) + '</b></span><div class="txt"><div class="nm">' + esc(name(id)) + '</div><div class="sub">wants to be friends</div></div><button class="add" data-act="si-fyes" data-id="' + id + '">Accept</button><button class="icon-btn" data-act="si-fno" data-id="' + id + '" aria-label="Decline">' + ic('trash') + '</button></li>';
      }).join('') + '</ul>' : '<p class="note">No friend requests right now.</p>');
  }
  V.registerTool('invites', function () { renderInvites(); if (ok()) Promise.all([loadBase(), loadInvites()]).then(function () { if (V.view() === 'invites') renderInvites(); }); });

  /* ---------- actions ---------- */
  function fail(e, rerender) { S.msg = nice(e); G.msg = S.msg; rerender(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t || t.disabled) return;
    var a = t.getAttribute('data-act'), id = t.getAttribute('data-id');
    if (a === 'sc-open') { T = { id: id, msgs: [], busy: false, panel: null, pend: false, rx: [], pics: {}, sel: null, reply: null, pic: null }; V.go('chat'); pullThread(); }
    else if (a === 'sc-msg') { if (window.getSelection && String(window.getSelection())) return; T.sel = T.sel === +id ? null : +id; T.dpend = null; var inp0 = $('scFormIn'), v0 = inp0 ? inp0.value : ''; renderThread(); if ($('scFormIn')) $('scFormIn').value = v0; }
    else if (a === 'sc-reply') { T.reply = +id; T.sel = null; var i1 = $('scFormIn'), v1 = i1 ? i1.value : ''; renderThread(); if ($('scFormIn')) { $('scFormIn').value = v1; $('scFormIn').focus(); } }
    else if (a === 'sc-noreply') { T.reply = null; var i2 = $('scFormIn'), v2 = i2 ? i2.value : ''; renderThread(); if ($('scFormIn')) $('scFormIn').value = v2; }
    else if (a === 'sc-nopic') { T.pic = null; var i3 = $('scFormIn'), v3 = i3 ? i3.value : ''; renderThread(); if ($('scFormIn')) $('scFormIn').value = v3; }
    else if (a === 'sc-rx') { O.req('POST', '/rest/v1/rpc/dm_react', { mid: +id, e: t.getAttribute('data-k') }).then(function () { T.sel = null; return pullThread(); }, function (er) { V.toast(nice(er)); }); }
    else if (a === 'sc-rdel') { if (T.dpend !== +id) { T.dpend = +id; renderThread(); return; } O.req('POST', '/rest/v1/rpc/dm_delete', { mid: +id }).then(function () { T.sel = null; T.dpend = null; return pullThread(); }, function (er) { V.toast(nice(er)); }); }
    else if (a === 'sc-pic') { t.disabled = true; t.textContent = 'Loading...'; O.req('GET', '/rest/v1/direct_messages?select=pic&id=eq.' + id).then(function (r) { T.pics[id] = (r && r[0] && r[0].pic) || false; renderThread(); }, function () { T.pics[id] = false; renderThread(); }); }
    else if (a === 'sc-mute') { var mm = mutes(), ix = mm.indexOf(T.id); if (ix >= 0) mm.splice(ix, 1); else mm.push(T.id); try { localStorage.setItem('velentis.mute', JSON.stringify(mm)); } catch (x) {} renderThread(); badge(); }
    else if (a === 'sc-panel') { T.panel = T.panel === id ? null : id; T.pend = false; renderThread(); }
    else if (a === 'sb-ask') { O.req('POST', '/rest/v1/rpc/bond_request', { other: T.id, k: id }).then(loadBonds).then(function () { T.panel = 'bond'; renderThread(); }, function (er) { T.panel = null; renderThread(); V.toast(nice(er)); }); }
    else if (a === 'sb-yes') { O.req('POST', '/rest/v1/rpc/bond_accept', { other: id }).then(loadBonds).then(function () { if (V.view() === 'chats') renderChats(); V.toast('Bond made'); }, function (er) { V.toast(nice(er)); }); }
    else if (a === 'sb-no') { O.req('POST', '/rest/v1/rpc/bond_end', { other: id }).then(loadBonds).then(function () { if (V.view() === 'chats') renderChats(); }); }
    else if (a === 'sb-end') { if (!T.pend) { T.pend = true; renderThread(); setTimeout(function () { T.pend = false; if (V.view() === 'chat') renderThread(); }, 3000); return; } O.req('POST', '/rest/v1/rpc/bond_end', { other: T.id }).then(loadBonds).then(function () { T.pend = false; T.panel = null; renderThread(); }); }
    else if (a === 'sc-blockyes') { var me2 = ses().id; O.req('POST', '/rest/v1/rpc/bond_end', { other: T.id }).catch(function () {}).then(function () { return O.req('DELETE', '/rest/v1/friends?or=(and(user_id.eq.' + me2 + ',friend_id.eq.' + T.id + '),and(user_id.eq.' + T.id + ',friend_id.eq.' + me2 + '))'); }).then(loadBase).then(function () { V.toast('Blocked'); V.go('chats'); }, function (er) { V.toast(nice(er)); }); }
    else if (a === 'sc-online') { S.show = !S.show; O.req('POST', '/rest/v1/rpc/set_show_online', { v: S.show }).then(function () { renderChats(); }, function (er) { S.show = !S.show; V.toast(nice(er)); }); }
    else if (a === 'sg-open') {
      G = { id: id, g: (S.guilds || []).filter(function (g) { return g.id === id; })[0], members: [], msgs: [], tab: 'chat', msg: '', pend: false };
      V.go('guild'); Promise.all([loadBase(), pullGuild()]);
    }
    else if (a === 'sg-tab') { G.tab = id; G.msg = ''; renderGuild(); if (id === 'quest') loadQuest(); }
    else if (a === 'sg-qclaim') { O.req('POST', '/rest/v1/rpc/guild_quest_claim', { gid: G.id }).then(function () { G.qmsg = 'Reward on its way!'; loadQuest(); claim(); }, function (er) { G.qmsg = nice(er); renderGuild(); }); }
    else if (a === 'sg-invite') {
      O.req('POST', '/rest/v1/guild_invites', { guild_id: G.id, from_user: ses().id, to_user: id }, { 'Prefer': 'return=minimal' }).then(function () { G.msg = 'Invitation sent to ' + name(id) + '.'; renderGuild(); }, function (er) { G.msg = /duplicate|unique/i.test(String(er.raw)) ? 'They already have an invitation.' : nice(er); renderGuild(); });
    }
    else if (a === 'sg-leave') {
      if (!G.pend) { G.pend = true; renderGuild(); setTimeout(function () { G.pend = false; if (V.view() === 'guild') renderGuild(); }, 3000); return; }
      var del = G.g.owner === ses().id;
      (del ? O.req('DELETE', '/rest/v1/guilds?id=eq.' + G.id) : O.req('DELETE', '/rest/v1/guild_members?guild_id=eq.' + G.id + '&user_id=eq.' + ses().id)).then(function () { G = { id: null, g: null, members: [], msgs: [], tab: 'chat', msg: '', pend: false }; V.go('guilds'); }, function (er) { fail(er, renderGuild); });
    }
    else if (a === 'si-yes') { O.req('POST', '/rest/v1/rpc/accept_guild_invite', { inv: id }).then(function () { return Promise.all([loadInvites(), loadGuilds()]); }).then(function () { S.msg = 'Welcome to the guild.'; renderInvites(); }, function (er) { fail(er, renderInvites); }); }
    else if (a === 'si-no') { O.req('DELETE', '/rest/v1/guild_invites?id=eq.' + id).then(loadInvites).then(renderInvites, function (er) { fail(er, renderInvites); }); }
    else if (a === 'si-fyes') { O.req('PATCH', '/rest/v1/friends?user_id=eq.' + id + '&friend_id=eq.' + ses().id, { status: 'accepted' }, { 'Prefer': 'return=minimal' }).then(loadBase).then(renderInvites, function (er) { fail(er, renderInvites); }); }
    else if (a === 'si-fno') { O.req('DELETE', '/rest/v1/friends?user_id=eq.' + id + '&friend_id=eq.' + ses().id).then(loadBase).then(renderInvites, function (er) { fail(er, renderInvites); }); }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.id;
    if (f === 'scForm') {
      e.preventDefault(); var v = $('scFormIn').value.trim(); if ((!v && !T.pic) || T.busy) return; T.busy = true;
      var row = { sender: ses().id, recipient: T.id, body: v || '[photo]' }; if (T.reply) row.reply_to = T.reply; if (T.pic) row.pic = T.pic;
      O.req('POST', '/rest/v1/direct_messages', row, { 'Prefer': 'return=minimal' }).then(function () { T.reply = null; T.pic = null; T.sel = null; return pullThread(); }, function (er) { S.msg = nice(er); }).then(function () { T.busy = false; if (V.view() === 'chat') { var l = $('scList'); if (S.msg && l) l.insertAdjacentHTML('beforeend', '<div class="msg err">' + esc(S.msg) + '</div>'); S.msg = ''; renderThread(); } });
    } else if (f === 'scRep') {
      e.preventDefault(); var rr = $('scRepIn').value.trim(); if (!rr) return;
      O.req('POST', '/rest/v1/reports', { reporter: ses().id, target: T.id, reason: rr }, { 'Prefer': 'return=minimal' }).then(function () { T.panel = null; renderThread(); V.toast('Report sent. Thank you.'); }, function (er) { V.toast(nice(er)); });
    } else if (f === 'sgForm') {
      e.preventDefault(); var w = $('sgFormIn').value.trim(); if (!w) return;
      O.req('POST', '/rest/v1/guild_messages', { guild_id: G.id, sender: ses().id, body: w }, { 'Prefer': 'return=minimal' }).then(function () { $('sgFormIn').value = ''; return pullGuild(); }, function (er) { G.msg = nice(er); renderGuild(); });
    } else if (f === 'sgNew') {
      e.preventDefault(); var n = $('sgName').value.trim(), m = $('sgMotto').value.trim();
      if (n.length < 3) { S.msg = 'Guild name needs 3 or more letters.'; renderGuilds(); return; }
      if (V.eco && !V.eco.has('guild')) { S.msg = 'Starting a guild costs ' + V.eco.cost('guild') + ' crystals. Unlock it in the Market. Joining a guild is free.'; renderGuilds(); return; }
      O.req('POST', '/rest/v1/rpc/create_guild', { gname: n, gmotto: m }).then(function () { return loadGuilds(); }).then(function () { S.msg = 'Guild created.'; renderGuilds(); }, function (er) { fail(er, renderGuilds); });
    } else if (f === 'sgJoin') {
      e.preventDefault(); var c = $('sgCode').value.trim().toLowerCase(); if (c.length < 4) return;
      O.req('POST', '/rest/v1/rpc/join_guild_code', { c: c }).then(function () { return loadGuilds(); }).then(function () { S.msg = 'You joined the guild.'; renderGuilds(); }, function (er) { fail(er, renderGuilds); });
    }
  });
  /* new messages arrive while a chat is open */
  setInterval(function () {
    if (document.hidden || !ok()) return;
    if (V.view() === 'chat') pullThread(); else if (V.view() === 'guild') pullGuild();
  }, 6000);

  document.addEventListener('change', function (e) {
    if (e.target.id !== 'scFile') return;
    var f = e.target.files && e.target.files[0]; if (!f) return;
    shrinkPic(f).then(function (d) { T.pic = d; var i = $('scFormIn'), v = i ? i.value : ''; renderThread(); if ($('scFormIn')) $('scFormIn').value = v; }, function (er) { V.toast(nice(er)); });
  });
  /* red number on the Messages button: unread chats (not muted) and bond requests waiting for you */
  function badge() {
    var b = document.getElementById('n-messages'); if (!b) return;
    var mm = mutes(), n = 0, me = ok() ? ses().id : '';
    Object.keys(S.unread || {}).forEach(function (k) { if (mm.indexOf(k) < 0) n += S.unread[k]; });
    Object.keys(S.bonds || {}).forEach(function (k) { var x = S.bonds[k]; if (x.status === 'pending' && x.requested_by !== me) n++; });
    var el = b.querySelector('.nbadge');
    if (!n) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('span'); el.className = 'nbadge'; b.appendChild(el); }
    el.textContent = n > 99 ? '99+' : String(n);
  }
  /* typing: tell the friend while you type */
  var lastTyp = 0;
  document.addEventListener('input', function (e) {
    if (e.target.id !== 'scFormIn' || !T.id || Date.now() - lastTyp < 3000) return;
    lastTyp = Date.now(); O.req('POST', '/rest/v1/rpc/typing_ping', { other: T.id }).catch(function () {});
  });
  /* presence, bans, gifts from the owner, announcements */
  function banScreen(b) {
    var d = $('banBox');
    if (!d) { d = document.createElement('div'); d.id = 'banBox'; d.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);color:#fff;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center'; document.body.appendChild(d); }
    var perm = new Date(b.banned_until).getFullYear() > 2090;
    d.innerHTML = '<div style="max-width:320px"><h2>Your online account is paused</h2><p>' + (b.reason ? esc(b.reason) : 'The owner paused it.') + '</p><p>' + (perm ? 'This is permanent.' : 'Until ' + esc(new Date(b.banned_until).toLocaleString()) + '.') + '</p><p style="opacity:.8">Your offline tools still work. Close the app to use them.</p></div>';
  }
  function claim() {
    O.req('POST', '/rest/v1/rpc/grants_claim', {}).then(function (rows) {
      (rows || []).forEach(function (g, i) {
        var key = Date.now() + '-' + i, msg = g.note || 'A gift from Aki';
        if (g.kind === 'crystals' && V.eco && V.eco.gift) V.eco.gift('crystals', g.amount);
        else if (g.kind === 'loot' && V.eco && V.eco.gift) V.eco.gift('loot', g.amount, g.item);
        else if (g.kind === 'xp' && V.core && V.core.gift) V.core.gift(g.amount, msg, key);
        else if (g.kind === 'note') V.toast(msg);
      });
    }).catch(function () {});
  }
  function news() {
    O.req('GET', '/rest/v1/announcements?select=id,body&order=id.desc&limit=1').then(function (r) {
      if (!r || !r[0]) return; var seen = 0; try { seen = +localStorage.getItem('velentis.news') || 0; } catch (x) {}
      if (r[0].id <= seen) return;
      var d = document.createElement('div'); d.className = 'card pad'; d.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:9000';
      d.innerHTML = '<div class="eyebrow">News from the owner</div><p style="margin:4px 0 8px">' + esc(r[0].body) + '</p><button class="btn2 main" id="newsOk">OK</button>';
      document.body.appendChild(d); $('newsOk').onclick = function () { try { localStorage.setItem('velentis.news', String(r[0].id)); } catch (x) {} d.remove(); };
    }).catch(function () {});
  }
  var pingN = 0;
  function ping() {
    if (document.hidden || !ok()) return;
    O.req('POST', '/rest/v1/rpc/ping', {}).then(function (r) {
      if (!r) return; S.show = r.show_online !== false;
      if (r.banned_until && new Date(r.banned_until) > new Date()) { banScreen(r); return; }
      var b = $('banBox'); if (b) b.remove();
      if (pingN++ % 5 === 0) { claim(); news(); }
      Promise.all([loadUnread(), loadBonds()]).then(badge);
    }).catch(function () {});
  }
  setInterval(ping, 60000); setTimeout(ping, 4000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(ping, 500); });
  V.registerSearch(function (q) {
    var out = [];
    if (/chat|messag|dm/.test(q)) out.push({ icon: 'mail', title: 'Correspondence', sub: 'Message friends', to: 'chats' });
    if (/guild|clan|team/.test(q)) out.push({ icon: 'shield', title: 'Houses', sub: 'Groups with friends', to: 'guilds' });
    if (/invit/.test(q)) out.push({ icon: 'bell', title: 'Summons', sub: 'Guild and friend invites', to: 'invites' });
    return out;
  });
  V.social = { unread: function () { return Object.keys(S.unread).reduce(function (n, k) { return n + S.unread[k]; }, 0); }, refresh: function () { return Promise.all([loadBase(), loadUnread(), loadInvites(), loadGuilds()]); }, ping: ping, badge: badge, claim: claim };
})();
