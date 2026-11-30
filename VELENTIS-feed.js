/* VELENTIS Feed: friends post what they did (dungeon, run, cooking). Pictures stay on the server for 5 days only.
   Day 4 to day 5: a phone that already opened a picture saves its own copy, unless the post was reported. */
(function () {
  'use strict';
  var V = window.Velentis, u = V.u, $ = u.$, esc = u.esc, ic = u.ic, bar = u.bar, O = V.online;
  var DK = 'velentis.feed.drafts', SK = 'velentis.feed.seen', DAYS4 = 96, KEEP = 50;
  var F = { posts: [], removed: [], loaded: false, busy: false, msg: '', open: null, cm: {}, pics: {}, rep: null, del: null, err: '' };
  var KINDS = { dungeon_win: 'Cleared a dungeon', dungeon_loss: 'Lost a dungeon', run: 'Went for a run', cook: 'Cooked a dish', outfit: 'New outfit', level: 'Leveled up', bond: 'New bond', custom: 'Post' };

  function ses() { return O && O.session && O.session(); }
  function rpc(n, b) { return O.req('POST', '/rest/v1/rpc/' + n, b || {}); }
  function nice(e) { return String((e && (e.message || (e.body && e.body.message))) || e || 'Something went wrong'); }
  function jget(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function jput(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function ago(iso) { var s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000)); return s < 60 ? 'just now' : s < 3600 ? Math.round(s / 60) + ' min ago' : s < 86400 ? Math.round(s / 3600) + ' h ago' : Math.round(s / 86400) + ' d ago'; }

  /* ---------- picture cache on this phone (IndexedDB) ---------- */
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      try { var r = indexedDB.open('velentis-feed', 1); r.onupgradeneeded = function () { r.result.createObjectStore('pics', { keyPath: 'id' }); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; } catch (e) { rej(e); }
    });
    return dbp;
  }
  function tx(mode, fn) { return db().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction('pics', mode), s = t.objectStore('pics'), q = fn(s); t.oncomplete = function () { res(q && q.result); }; t.onerror = function () { rej(t.error); }; }); }); }
  function cGet(id) { return tx('readonly', function (s) { return s.get(id); }).then(function (r) { return r ? r.data : null; }, function () { return null; }); }
  function cPut(id, data) {
    return tx('readwrite', function (s) { return s.put({ id: id, data: data, at: Date.now() }); }).then(function () {
      return tx('readonly', function (s) { return s.getAll(); });
    }).then(function (all) {
      all = (all || []).sort(function (a, b) { return b.at - a.at; });
      if (all.length > KEEP) return tx('readwrite', function (s) { all.slice(KEEP).forEach(function (x) { s.delete(x.id); }); });
    }).catch(function () {});
  }
  function cDel(id) { return tx('readwrite', function (s) { return s.delete(id); }).catch(function () {}); }

  /* ---------- drafts: things worth posting ---------- */
  function drafts() { return jget(DK, []); }
  function addDraft(d) {
    var a = drafts(); d.id = 'd' + u.uid(); d.at = Date.now(); a.unshift(d); a = a.slice(0, 8);
    if (!jput(DK, a)) { d.pic = null; a[0] = d; a = a.slice(0, 4); jput(DK, a); }
    V.toast('A post is ready in Feed');
  }
  V.on('dungeon.clear', function (d) { addDraft({ kind: 'dungeon_win', caption: 'Cleared a rank ' + ((d.units || 1)) + ' dungeon!', meta: { rank: d.units || 1 } }); });
  V.on('dungeon.fail', function (d) { addDraft({ kind: 'dungeon_loss', caption: 'The rank ' + ((d.rank || 0) + 1) + ' dungeon beat me this time.', meta: { rank: (d.rank || 0) + 1 } }); });
  V.on('run.done', function (d) { var km = d.m ? (d.m / 1000).toFixed(2) : ''; addDraft({ kind: 'run', caption: km ? 'Ran ' + km + ' km' + (d.sec ? ' in ' + Math.max(1, Math.round(d.sec / 60)) + ' min' : '') + '.' : 'Went for a run.', meta: { m: d.m || 0, sec: d.sec || 0 } }); });
  V.on('chef.cook', function (d) { addDraft({ kind: 'cook', caption: d.name ? 'Cooked ' + d.name + '!' : 'Cooked something tasty!', meta: {}, pic: d.pic || null }); });

  function shrink(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error('That file is not a picture.')); };
      im.onload = function () {
        var w = im.width, h = im.height, m = 720, k = Math.min(1, m / Math.max(w, h)), c = document.createElement('canvas');
        c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        var q = 0.7, d = c.toDataURL('image/jpeg', q); while (d.length > 200000 && q > 0.3) { q -= 0.1; d = c.toDataURL('image/jpeg', q); } ok(d);
      };
      im.src = url;
    });
  }

  /* ---------- loading ---------- */
  function load(quiet) {
    if (!ses()) { F.loaded = true; render(); return Promise.resolve(); }
    if (!quiet) { F.busy = true; render(); }
    return rpc('feed_list').then(function (r) {
      F.posts = (r && r.posts) || []; F.removed = (r && r.removed) || []; F.loaded = true; F.busy = false; F.err = '';
      F.removed.forEach(function (id) { cDel(id); delete F.pics[id]; });
      render(); saveRule();
    }, function (e) { F.busy = false; F.loaded = true; F.err = /relation|does not exist|function/i.test(nice(e)) ? 'The Feed is not set up yet. Run VELENTIS-supabase-6.sql in Supabase.' : nice(e); render(); });
  }
  /* day 4 rule: keep a permanent copy of pictures this phone already opened, if not reported */
  function saveRule() {
    var seen = jget(SK, []);
    F.posts.forEach(function (p) {
      if (!p.has_pic || !p.pic_ok || p.frozen || p.age_h < DAYS4) return;
      cGet(p.id).then(function (have) {
        if (have) return;
        if (F.pics[p.id]) { cPut(p.id, F.pics[p.id]); return; }
        if (p.author === (ses() || {}).id || seen.indexOf(p.id) >= 0) rpc('feed_pic', { pid: p.id }).then(function (d) { if (d) cPut(p.id, d); }, function () {});
      });
    });
  }
  function markSeen(id) { var s = jget(SK, []); if (s.indexOf(id) < 0) { s.push(id); jput(SK, s.slice(-200)); } }

  /* ---------- screen ---------- */
  function draftCard(d) {
    return '<li class="card pad" data-d="' + d.id + '"><div class="eyebrow">Ready to post · ' + esc(KINDS[d.kind] || 'Post') + '</div>' +
      (d.pic ? '<img src="' + d.pic + '" alt="" style="width:100%;max-height:260px;object-fit:cover;border-radius:12px;margin:6px 0">' : '') +
      '<input class="field fd-cap" data-id="' + d.id + '" maxlength="200" value="' + esc(d.caption || '') + '" placeholder="Say something">' +
      '<div class="chips" style="margin-top:8px"><label class="btn2" style="cursor:pointer;display:flex;align-items:center;justify-content:center">' + (d.pic ? 'Change picture' : 'Add picture') + '<input type="file" accept="image/*" class="fd-file" data-id="' + d.id + '" hidden></label>' +
      (d.pic ? '<button class="btn2" data-act="fd-nopic" data-id="' + d.id + '">Remove picture</button>' : '') +
      '<button class="btn2 main" data-act="fd-send" data-id="' + d.id + '"' + (F.busy ? ' disabled' : '') + '>Post</button><button class="btn2" data-act="fd-skip" data-id="' + d.id + '">Skip</button></div></li>';
  }
  function postCard(p) {
    var me = ses() && ses().id === p.author, o = F.open === p.id, cm = F.cm[p.id];
    var pic = '';
    if (p.has_pic) pic = '<div class="fd-pic" data-p="' + p.id + '" data-ok="' + (p.pic_ok ? 1 : 0) + '" style="margin:8px 0"></div>';
    return '<li class="card pad"><div style="display:flex;justify-content:space-between;gap:8px"><div class="nm"><b>' + esc(p.name) + '</b> <span class="note">' + esc(KINDS[p.kind] || '') + ' · ' + ago(p.created_at) + '</span></div></div>' +
      (p.caption ? '<div style="margin-top:4px;word-break:break-word">' + esc(p.caption) + '</div>' : '') + pic +
      (p.frozen ? '<div class="note"><b>Under review.</b> Friends cannot see it until the owner checks it.</div>' : '') +
      '<div class="chips" style="margin-top:6px"><button class="tag' + (p.liked ? ' on' : '') + '" data-act="fd-like" data-id="' + p.id + '">' + (p.liked ? 'Liked' : 'Like') + ' ' + p.likes + '</button>' +
      '<button class="tag' + (o ? ' on' : '') + '" data-act="fd-cm" data-id="' + p.id + '">Comments ' + p.comments + '</button>' +
      (me ? '<button class="tag" data-act="fd-del" data-id="' + p.id + '">' + (F.del === p.id ? 'Tap again to delete' : 'Delete') + '</button>' : '<button class="tag" data-act="fd-rep" data-id="' + p.id + '">Report</button>') + '</div>' +
      (F.rep === p.id ? '<form class="form" data-fr="' + p.id + '" style="margin-top:6px"><input class="field" maxlength="200" placeholder="What is wrong with it?" id="fdRepIn"><button class="add" type="submit">Send report</button></form><div class="note">A report hides the post from everyone until the owner checks it.</div>' : '') +
      (o ? '<div style="margin-top:8px">' + (cm ? (cm.length ? cm.map(function (c) { return '<div class="note" style="margin:4px 0;word-break:break-word"><b>' + esc(c.name) + '</b> ' + esc(c.body) + (c.user_id === (ses() || {}).id || me ? ' <button class="tag" data-act="fd-cmdel" data-id="' + c.id + '" data-p="' + p.id + '">x</button>' : '') + '</div>'; }).join('') : '<div class="note">No comments yet.</div>') : '<div class="note">Loading...</div>') +
        '<form class="form" data-fc="' + p.id + '"><input class="field" maxlength="200" placeholder="Write a comment" id="fdCmIn"><button class="add" type="submit">Send</button></form></div>' : '') + '</li>';
  }
  function render() {
    var el = $('v-feed'); if (!el) return;
    var d = drafts();
    el.innerHTML = bar('data-act="go" data-to="messages"', 'Feed') +
      (!ses() ? '<div class="card pad"><div class="nm"><b>Log in to use the Feed</b></div><div class="note">Open Account and sync, then come back.</div></div>' :
        '<div class="chips"><button class="btn2 main" data-act="fd-new">New post</button><button class="btn2" data-act="fd-refresh"' + (F.busy ? ' disabled' : '') + '>' + (F.busy ? 'Loading...' : 'Refresh') + '</button></div>' +
        (F.err ? '<div class="card pad"><b>' + esc(F.err) + '</b></div>' : '') + (F.msg ? '<div class="note">' + esc(F.msg) + '</div>' : '') +
        (d.length ? '<ul class="list" style="margin-top:10px">' + d.map(draftCard).join('') + '</ul>' : '') +
        '<ul class="list" style="margin-top:10px">' + (F.posts.length ? F.posts.map(postCard).join('') : (F.loaded && !F.busy ? '<li class="note">Nothing here yet. Friends’ posts show up here. Finish a dungeon, run or recipe to make one.</li>' : '')) + '</ul>' +
        '<p class="note">Pictures stay online for 5 days. If you opened one, your phone keeps a copy once it is 4 days old, unless it was reported. Posts are for friends only.</p>');
    hydrate();
  }
  function hydrate() {
    var els = document.querySelectorAll('#v-feed .fd-pic');
    Array.prototype.forEach.call(els, function (n) {
      var id = n.getAttribute('data-p'), ok = n.getAttribute('data-ok') === '1';
      function show(d) { n.innerHTML = '<img src="' + d + '" alt="" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px">'; }
      if (F.pics[id]) { show(F.pics[id]); return; }
      cGet(id).then(function (d) {
        if (d) { F.pics[id] = d; show(d); }
        else if (ok) n.innerHTML = '<button class="btn2" data-act="fd-view" data-id="' + id + '">Tap to see the picture</button>';
        else n.innerHTML = '<div class="note">The picture is no longer online.</div>';
      });
    });
  }
  V.registerTool('feed', function () { render(); load(false); });

  /* ---------- actions ---------- */
  function setDraft(id, fn) { var a = drafts(), d = a.filter(function (x) { return x.id === id; })[0]; if (!d) return null; fn(d); jput(DK, a); return d; }
  document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('fd-cap')) setDraft(e.target.getAttribute('data-id'), function (d) { d.caption = e.target.value; }); });
  document.addEventListener('change', function (e) {
    if (!e.target.classList || !e.target.classList.contains('fd-file')) return;
    var id = e.target.getAttribute('data-id'), f = e.target.files && e.target.files[0]; if (!f) return;
    shrink(f).then(function (p) { setDraft(id, function (d) { d.pic = p; }); render(); }, function (er) { F.msg = nice(er); render(); });
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act^="fd-"]'); if (!t) return;
    var a = t.getAttribute('data-act'), id = t.getAttribute('data-id');
    if (a === 'fd-new') { var x = drafts(); x.unshift({ id: 'd' + u.uid(), kind: 'custom', caption: '', meta: {}, at: Date.now() }); jput(DK, x.slice(0, 8)); render(); }
    else if (a === 'fd-refresh') load(false);
    else if (a === 'fd-skip') { jput(DK, drafts().filter(function (d) { return d.id !== id; })); render(); }
    else if (a === 'fd-nopic') { setDraft(id, function (d) { d.pic = null; }); render(); }
    else if (a === 'fd-send') {
      var d = drafts().filter(function (z) { return z.id === id; })[0]; if (!d) return;
      if (!d.caption && !d.pic) { F.msg = 'Add a caption or a picture first.'; render(); return; }
      F.busy = true; F.msg = ''; render();
      rpc('feed_post', { k: d.kind, cap: d.caption || '', m: d.meta || {}, pic: d.pic || '' }).then(function (pid) {
        if (d.pic && pid) { F.pics[pid] = d.pic; cPut(pid, d.pic); }
        jput(DK, drafts().filter(function (z) { return z.id !== id; })); F.busy = false; V.toast('Posted'); load(true);
      }, function (er) { F.busy = false; F.msg = nice(er); render(); });
    }
    else if (a === 'fd-view') {
      t.disabled = true; t.textContent = 'Loading...';
      rpc('feed_pic', { pid: id }).then(function (d) { if (d) { F.pics[id] = d; markSeen(id); render(); } else { F.msg = 'That picture is not available.'; render(); } }, function (er) { F.msg = nice(er); render(); });
    }
    else if (a === 'fd-like') { rpc('feed_like', { pid: id }).then(function (on) { var p = F.posts.filter(function (z) { return z.id === id; })[0]; if (p) { p.liked = on; p.likes += on ? 1 : -1; } render(); }, function (er) { F.msg = nice(er); render(); }); }
    else if (a === 'fd-cm') { if (F.open === id) { F.open = null; render(); return; } F.open = id; render(); loadCm(id); }
    else if (a === 'fd-cmdel') { var pp = t.getAttribute('data-p'); rpc('feed_comment_delete', { cid: +id }).then(function () { loadCm(pp); load(true); }); }
    else if (a === 'fd-rep') { F.rep = F.rep === id ? null : id; render(); }
    else if (a === 'fd-del') {
      if (F.del !== id) { F.del = id; render(); setTimeout(function () { if (F.del === id) { F.del = null; if (V.view() === 'feed') render(); } }, 3000); return; }
      rpc('feed_delete', { pid: id }).then(function () { F.del = null; cDel(id); delete F.pics[id]; load(true); }, function (er) { F.msg = nice(er); render(); });
    }
  });
  function loadCm(id) { rpc('feed_comments', { pid: id }).then(function (r) { F.cm[id] = r || []; if (V.view() === 'feed') render(); }, function () { F.cm[id] = []; render(); }); }
  document.addEventListener('submit', function (e) {
    var f = e.target, pid = f.getAttribute && (f.getAttribute('data-fc') || f.getAttribute('data-fr')); if (!pid) return;
    e.preventDefault();
    if (f.getAttribute('data-fc')) {
      var v = $('fdCmIn').value.trim(); if (!v) return;
      rpc('feed_comment', { pid: pid, txt: v }).then(function () { loadCm(pid); var p = F.posts.filter(function (z) { return z.id === pid; })[0]; if (p) p.comments++; }, function (er) { F.msg = nice(er); render(); });
    } else {
      var w = $('fdRepIn').value.trim(); if (!w) return;
      rpc('feed_report', { pid: pid, why: w }).then(function () { F.rep = null; F.msg = 'Report sent. The post is hidden until the owner checks it.'; load(true); }, function (er) { F.msg = nice(er); render(); });
    }
  });
  setInterval(function () { if (!document.hidden && ses() && V.view() === 'feed') load(true); }, 90000);
  setInterval(function () { if (!document.hidden && ses() && V.view() !== 'feed') rpc('feed_list').then(function (r) { F.posts = (r && r.posts) || []; F.removed = (r && r.removed) || []; F.removed.forEach(function (id) { cDel(id); }); saveRule(); }, function () {}); }, 600000);
})();
