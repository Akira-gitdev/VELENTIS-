/* Dilly: the owner's little helper. Before an admin action it shows pros and cons. It never blocks: you always decide.
   Uses your AI key when one is saved, and a built-in checklist when it is not. */
(function () {
  'use strict';
  var V = window.Velentis;
  var TIPS = [
    [/ban|pause/i, 'Pros: stops the trouble quickly and protects other players. Cons: they lose online features, and a prank report could mean you ban the wrong person. Tip: read their chats first, and try a short ban before a long one.'],
    [/unban|allow/i, 'Pros: a fair second chance, and it fixes a mistake fast. Cons: if they were really the problem, it may repeat. Tip: watch them for a day.'],
    [/remove (this )?post/i, 'Pros: bad content is gone for everyone right away. Cons: it cannot be undone, and the player may feel punished. Tip: if it is only unclear, "Allow it" is gentler.'],
    [/remove|delete/i, 'Pros: a clean end for a serious problem. Cons: the account and its cloud data are gone for good. Tip: a ban is reversible, so try that first.'],
    [/break|bond/i, 'Pros: settles a complaint fast. Cons: the bond and its points are lost, and both players may be upset. Tip: check the report and the chat before you decide.'],
    [/everyone|all/i, 'Pros: it makes every player happy at once. Cons: it adds to the whole economy, and it cannot be taken back. Tip: keep it small and add a friendly note.'],
    [/announce/i, 'Pros: everyone hears it once. Cons: a typo or a harsh tone reaches everybody. Tip: read it out loud before you press the button.'],
    [/gold|crystal|xp|loot|give|change/i, 'Pros: a reward feels good and keeps players active. Cons: too much makes the game feel too easy, and others may compare. Tip: small amounts, with a note saying why.']
  ];
  function fallback(title) {
    for (var i = 0; i < TIPS.length; i++) if (TIPS[i][0].test(title)) return TIPS[i][1];
    return 'Pros: it does what you want right now. Cons: it may surprise the player. Tip: it is logged, so you can always look back.';
  }
  function advise(title, text) {
    var base = fallback(title || '');
    if (!V.ai || !V.ai.hasKey || !V.ai.hasKey() || !V.ai.ask) return Promise.resolve(base);
    var sys = 'You are Dilly, a gentle, cute little helper for the owner of a small friendly game. Reply in plain simple English, at most 70 words: one short line of pros, one short line of cons, one short tip. Never refuse and never lecture. The owner decides.';
    var ai = V.ai.ask([{ role: 'user', content: 'The owner wants to do this: ' + title + '. Details: ' + text }], sys, { temp: 0.5, max: 200 }).then(function (r) { r = typeof r === 'string' ? r : (r && (r.text || r.content)) || ''; return r.trim() || base; });
    var timer = new Promise(function (res) { setTimeout(function () { res(base); }, 6000); });
    return Promise.race([ai.catch(function () { return base; }), timer]);
  }
  V.dilly = { advise: advise };
})();
