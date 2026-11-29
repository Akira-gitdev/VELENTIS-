/* VELENTIS Word course: Russian pack.
   100 verbs (with full present tables and past forms), 100 objects (with gender and object form), 100 subjects,
   100 helper words, the Cyrillic alphabet, 8 grammar lessons and 24 practice sentences. Most used words come first.
   In the source a CAPITAL vowel marks the stressed vowel; it is lowered for display and shown in capitals in the Letters line. */
(function () {
  'use strict';
  var V = window.Velentis; if (!V || !V.course) return;

  /* ----- stress marks and letters line ----- */
  var VOW = 'аеёиоуыэюя', HARD = 'жшцчщ';
  var LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'ye', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'oo', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', '-': '-' };
  var FIX = { 'сегодня': 'se-VOD-nya', 'что': 'shto', 'чтобы': 'SHTO-by', 'что-то': 'shto-ta', 'здравствуйте': 'ZDRA-stvooy-te', 'конечно': 'ka-NYESH-na', 'сердце': 'SYER-tse', 'солнце': 'SON-tse', 'чувствовать': 'CHOOV-stva-vat', 'чувствую': 'CHOOV-stvooyu', 'чувствуешь': 'CHOOV-stvooyesh', 'чувствует': 'CHOOV-stvooyet', 'чувствуем': 'CHOOV-stvooyem', 'чувствуете': 'CHOOV-stvooyete', 'чувствуют': 'CHOOV-stvooyut', 'его': 'ye-VO', 'лестница': 'LYES-nitsa', 'потому что': 'pa-ta-MOO shto', 'вокзал': 'vak-ZAL', 'здесь': 'zdyes', 'здравствуй': 'ZDRA-stvooy' };
  function plain(m) { return m.toLowerCase(); }
  function isV(c) { return VOW.indexOf(c) >= 0; }
  function trWord(m) {
    var w = plain(m);
    if (FIX[w]) return FIX[w];
    var i, n = w.length, out = [], st = -1;
    for (i = 0; i < n; i++) {
      var c = w[i], p = w[i - 1], L = LAT[c];
      if (L == null) L = c;
      if (c === 'е' && p && HARD.indexOf(p) >= 0) L = 'e';
      if (c === 'ё' && p && 'жшчщ'.indexOf(p) >= 0) L = 'o';
      out.push(L);
    }
    /* syllable breaks */
    var vs = [], k;
    for (i = 0; i < n; i++) if (isV(w[i])) vs.push(i);
    if (vs.length < 2) return out.join('');
    var starts = [0];
    for (k = 0; k + 1 < vs.length; k++) {
      var a = vs[k] + 1, b = vs[k + 1], cl = w.slice(a, b), cons = 0, j, cut = a;
      for (j = 0; j < cl.length; j++) if ('ьъ'.indexOf(cl[j]) < 0) cons++;
      if (cl.length === 0) cut = a;
      else if (cons >= 2) { cut = a; while (cut < b && 'ьъ'.indexOf(w[cut]) >= 0) cut++; cut++; while (cut < b && 'ьъ'.indexOf(w[cut]) >= 0) cut++; }
      else { cut = a; while (cut < b && 'ьъ'.indexOf(w[cut]) >= 0) cut++; }
      starts.push(cut);
    }
    var sy = [], sx = -1;
    for (k = 0; k < starts.length; k++) {
      var e = k + 1 < starts.length ? starts[k + 1] : n, s = out.slice(starts[k], e).join('');
      for (i = starts[k]; i < e; i++) if (w[i] === 'ё' || m[i] !== w[i] && isV(w[i])) sx = k;
      sy.push(s);
    }
    if (sx >= 0) sy[sx] = sy[sx].toUpperCase();
    return sy.join('-');
  }
  function ro(m) { return m.split(' ').map(trWord).join(' '); }
  function W(m, en, extra) { var o = extra || {}; o.w = plain(m); o.m = m; o.r = ''; o.ro = ro(m); o.en = en; return o; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function B(s, g) { return [s, '', g || '']; }
  function lines(a) { return a.join('\n').split('\n'); }

  /* ----- verbs: infinitive|English|present (я, ты, он, мы, вы, они)|past (m,f,n,pl; blank = regular)|object (a = thing after verb, v = в + place, n = none) ----- */
  var verbs = lines([
    'быть|be||был,былА,бЫло,бЫли|a',
    'имЕть|have (formal)|имЕю,имЕешь,имЕет,имЕем,имЕете,имЕют||a',
    'идтИ|go (on foot)|идУ,идёшь,идёт,идём,идёте,идУт|шёл,шлА,шлО,шлИ|v',
    'дЕлать|do, make|дЕлаю,дЕлаешь,дЕлает,дЕлаем,дЕлаете,дЕлают||a',
    'говорИть|speak, say|говорЮ,говорИшь,говорИт,говорИм,говорИте,говорЯт||a',
    'хотЕть|want|хочУ,хОчешь,хОчет,хотИм,хотИте,хотЯт||a',
    'мочь|be able|могУ,мОжешь,мОжет,мОжем,мОжете,мОгут|мог,моглА,моглО,моглИ|n',
    'вИдеть|see|вИжу,вИдишь,вИдит,вИдим,вИдите,вИдят||a',
    'есть|eat|ем,ешь,ест,едИм,едИте,едЯт|ел,Ела,Ело,Ели|a',
    'знАть|know|знАю,знАешь,знАет,знАем,знАете,знАют||a',
    'дУмать|think|дУмаю,дУмаешь,дУмает,дУмаем,дУмаете,дУмают||n',
    'пить|drink|пью,пьёшь,пьёт,пьём,пьёте,пьют|пил,пилА,пИло,пИли|a',
    'любИть|love, like|люблЮ,лЮбишь,лЮбит,лЮбим,лЮбите,лЮбят||a',
    'жить|live|живУ,живёшь,живёт,живём,живёте,живУт|жил,жилА,жИло,жИли|n',
    'рабОтать|work|рабОтаю,рабОтаешь,рабОтает,рабОтаем,рабОтаете,рабОтают||n',
    'читАть|read|читАю,читАешь,читАет,читАем,читАете,читАют||a',
    'писАть|write|пишУ,пИшешь,пИшет,пИшем,пИшете,пИшут||a',
    'смотрЕть|watch, look at|смотрЮ,смОтришь,смОтрит,смОтрим,смОтрите,смОтрят||a',
    'слУшать|listen to|слУшаю,слУшаешь,слУшает,слУшаем,слУшаете,слУшают||a',
    'брать|take|берУ,берёшь,берёт,берём,берёте,берУт|брал,бралА,брАло,брАли|a',
    'давАть|give|даЮ,даёшь,даёт,даём,даёте,даЮт||a',
    'покупАть|buy|покупАю,покупАешь,покупАет,покупАем,покупАете,покупАют||a',
    'продавАть|sell|продаЮ,продаёшь,продаёт,продаём,продаёте,продаЮт||a',
    'Ехать|go (by vehicle)|едУ,Едешь,Едет,Едем,Едете,едУт||v',
    'ходИть|go (on foot, often)|хожУ,хОдишь,хОдит,хОдим,хОдите,хОдят||v',
    'бежАть|run|бегУ,бежИшь,бежИт,бежИм,бежИте,бегУт||n',
    'стоЯть|stand|стоЮ,стоИшь,стоИт,стоИм,стоИте,стоЯт||n',
    'сидЕть|sit|сижУ,сидИшь,сидИт,сидИм,сидИте,сидЯт||n',
    'лежАть|lie (be lying)|лежУ,лежИшь,лежИт,лежИм,лежИте,лежАт||n',
    'спать|sleep|сплю,спИшь,спИт,спИм,спИте,спЯт|спал,спалА,спАло,спАли|n',
    'ждать|wait for|жду,ждёшь,ждёт,ждём,ждёте,ждут|ждал,ждалА,ждАло,ждАли|a',
    'искАть|look for|ищУ,Ищешь,Ищет,Ищем,Ищете,Ищут||a',
    'находИть|find|нахожУ,нахОдишь,нахОдит,нахОдим,нахОдите,нахОдят||a',
    'понимАть|understand|понимАю,понимАешь,понимАет,понимАем,понимАете,понимАют||a',
    'пОмнить|remember|пОмню,пОмнишь,пОмнит,пОмним,пОмните,пОмнят||a',
    'забывАть|forget|забывАю,забывАешь,забывАет,забывАем,забывАете,забывАют||a',
    'учИть|learn (a thing)|учУ,Учишь,Учит,Учим,Учите,Учат||a',
    'учИться|study|учУсь,Учишься,Учится,Учимся,Учитесь,Учатся||n',
    'спрАшивать|ask|спрАшиваю,спрАшиваешь,спрАшивает,спрАшиваем,спрАшиваете,спрАшивают||a',
    'отвечАть|answer|отвечАю,отвечАешь,отвечАет,отвечАем,отвечАете,отвечАют||n',
    'просИть|ask for|прошУ,прОсишь,прОсит,прОсим,прОсите,прОсят||a',
    'звать|call|зовУ,зовёшь,зовёт,зовём,зовёте,зовУт|звал,звалА,звАло,звАли|a',
    'открывАть|open|открывАю,открывАешь,открывАет,открывАем,открывАете,открывАют||a',
    'закрывАть|close|закрывАю,закрывАешь,закрывАет,закрывАем,закрывАете,закрывАют||a',
    'начинАть|begin|начинАю,начинАешь,начинАет,начинАем,начинАете,начинАют||a',
    'закАнчивать|finish|закАнчиваю,закАнчиваешь,закАнчивает,закАнчиваем,закАнчиваете,закАнчивают||a',
    'продолжАть|continue|продолжАю,продолжАешь,продолжАет,продолжАем,продолжАете,продолжАют||a',
    'готОвить|cook, prepare|готОвлю,готОвишь,готОвит,готОвим,готОвите,готОвят||a',
    'мыть|wash|мОю,мОешь,мОет,мОем,мОете,мОют|мыл,мылА,мЫло,мЫли|a',
    'носИть|carry, wear|ношУ,нОсишь,нОсит,нОсим,нОсите,нОсят||a',
    'нестИ|carry (on foot)|несУ,несёшь,несёт,несём,несёте,несУт|нёс,неслА,неслО,неслИ|a',
    'вестИ|lead|ведУ,ведёшь,ведёт,ведём,ведёте,ведУт|вёл,велА,велО,велИ|a',
    'плАвать|swim|плАваю,плАваешь,плАвает,плАваем,плАваете,плАвают||n',
    'игрАть|play|игрАю,игрАешь,игрАет,игрАем,игрАете,игрАют||a',
    'петь|sing|поЮ,поёшь,поёт,поём,поёте,поЮт|пел,пелА,пЕло,пЕли|a',
    'танцевАть|dance|танцУю,танцУешь,танцУет,танцУем,танцУете,танцУют||n',
    'рисовАть|draw|рисУю,рисУешь,рисУет,рисУем,рисУете,рисУют||a',
    'стрОить|build|стрОю,стрОишь,стрОит,стрОим,стрОите,стрОят||a',
    'ломАть|break|ломАю,ломАешь,ломАет,ломАем,ломАете,ломАют||a',
    'рЕзать|cut|рЕжу,рЕжешь,рЕжет,рЕжем,рЕжете,рЕжут||a',
    'бросАть|throw|бросАю,бросАешь,бросАет,бросАем,бросАете,бросАют||a',
    'ловИть|catch|ловлЮ,лОвишь,лОвит,лОвим,лОвите,лОвят||a',
    'держАть|hold|держУ,дЕржишь,дЕржит,дЕржим,дЕржите,дЕржат||a',
    'класть|put (lay down)|кладУ,кладёшь,кладёт,кладём,кладёте,кладУт|клал,клалА,клАло,клАли|a',
    'стАвить|put (stand up)|стАвлю,стАвишь,стАвит,стАвим,стАвите,стАвят||a',
    'помогАть|help|помогАю,помогАешь,помогАет,помогАем,помогАете,помогАют||n',
    'платИть|pay|плачУ,плАтишь,плАтит,плАтим,плАтите,плАтят||a',
    'вставАть|get up|встаЮ,встаёшь,встаёт,встаём,встаёте,встаЮт||n',
    'приходИть|come|прихожУ,прихОдишь,прихОдит,прихОдим,прихОдите,прихОдят||v',
    'уходИть|leave|ухожУ,ухОдишь,ухОдит,ухОдим,ухОдите,ухОдят||n',
    'возвращАться|come back|возвращАюсь,возвращАешься,возвращАется,возвращАемся,возвращАетесь,возвращАются||n',
    'входИть|go in|вхожУ,вхОдишь,вхОдит,вхОдим,вхОдите,вхОдят||v',
    'выходИть|go out|выхожУ,выхОдишь,выхОдит,выхОдим,выхОдите,выхОдят||n',
    'встречАть|meet|встречАю,встречАешь,встречАет,встречАем,встречАете,встречАют||a',
    'гулЯть|go for a walk|гулЯю,гулЯешь,гулЯет,гулЯем,гулЯете,гулЯют||n',
    'отдыхАть|rest|отдыхАю,отдыхАешь,отдыхАет,отдыхАем,отдыхАете,отдыхАют||n',
    'убирАть|tidy up|убирАю,убирАешь,убирАет,убирАем,убирАете,убирАют||a',
    'чУвствовать|feel|чУвствую,чУвствуешь,чУвствует,чУвствуем,чУвствуете,чУвствуют||a',
    'надЕяться|hope|надЕюсь,надЕешься,надЕется,надЕемся,надЕетесь,надЕются||n',
    'вЕрить|believe|вЕрю,вЕришь,вЕрит,вЕрим,вЕрите,вЕрят||n',
    'боЯться|be afraid|боЮсь,боИшься,боИтся,боИмся,боИтесь,боЯтся||n',
    'смеЯться|laugh|смеЮсь,смеёшься,смеётся,смеёмся,смеётесь,смеЮтся||n',
    'плАкать|cry|плАчу,плАчешь,плАчет,плАчем,плАчете,плАчут||n',
    'улыбАться|smile|улыбАюсь,улыбАешься,улыбАется,улыбАемся,улыбАетесь,улыбАются||n',
    'растИ|grow|растУ,растёшь,растёт,растём,растёте,растУт|рос,рослА,рослО,рослИ|n',
    'умирАть|die|умирАю,умирАешь,умирАет,умирАем,умирАете,умирАют||n',
    'становИться|become|становлЮсь,стАновишься,стАновится,стАновимся,стАновитесь,стАновятся||n',
    'менЯть|change|менЯю,менЯешь,менЯет,менЯем,менЯете,менЯют||a',
    'выбирАть|choose|выбирАю,выбирАешь,выбирАет,выбирАем,выбирАете,выбирАют||a',
    'решАть|decide|решАю,решАешь,решАет,решАем,решАете,решАют||a',
    'объяснЯть|explain|объяснЯю,объяснЯешь,объяснЯет,объяснЯем,объяснЯете,объяснЯют||a',
    'покАзывать|show|покАзываю,покАзываешь,покАзывает,покАзываем,покАзываете,покАзывают||a',
    'посылАть|send|посылАю,посылАешь,посылАет,посылАем,посылАете,посылАют||a',
    'получАть|receive|получАю,получАешь,получАет,получАем,получАете,получАют||a',
    'пОльзоваться|use|пОльзуюсь,пОльзуешься,пОльзуется,пОльзуемся,пОльзуетесь,пОльзуются||n',
    'летЕть|fly|лечУ,летИшь,летИт,летИм,летИте,летЯт||v',
    'сражАться|fight|сражАюсь,сражАешься,сражАется,сражАемся,сражАетесь,сражАются||n',
    'защищАть|protect|защищАю,защищАешь,защищАет,защищАем,защищАете,защищАют||a',
    'побеждАть|win|побеждАю,побеждАешь,побеждАет,побеждАем,побеждАете,побеждАют||a',
    'колдовАть|cast spells|колдУю,колдУешь,колдУет,колдУем,колдУете,колдУют||n'
  ]).map(function (l) {
    var a = l.split('|'), o = W(a[0], a[1]), ps = a[2] ? a[2].split(',') : [], inf = a[0], pa, rf = /ться$/.test(inf), base;
    o.pres = ps; o.obj = a[4]; o.be = inf === 'быть';
    if (a[3]) pa = a[3].split(',');
    else { base = inf.slice(0, rf ? -4 : -2); pa = rf ? [base + 'лся', base + 'лась', base + 'лось', base + 'лись'] : [base + 'л', base + 'ла', base + 'ло', base + 'ли']; }
    o.past = pa; return o;
  });

  /* ----- objects: word|English|gender (m f n p)|object form if it changes ----- */
  var objects = lines([
    'водА|water|f','едА|food|f','хлеб|bread|m','молокО|milk|n','мЯсо|meat|n','рЫба|fish|f','суп|soup|m','чай|tea|m','кОфе|coffee|m','Яблоко|apple|n',
    'сыр|cheese|m','яйцО|egg|n','соль|salt|f','сАхар|sugar|m','кнИга|book|f','письмО|letter|n','газЕта|newspaper|f','рУчка|pen|f','бумАга|paper|f','кАрта|map|f',
    'дом|house|m','кОмната|room|f','дверь|door|f','окнО|window|n','стол|table|m','стул|chair|m','кровАть|bed|f','ключ|key|m','дЕньги|money|p','рабОта|work, job|f',
    'врЕмя|time|n','слОво|word|n','Имя|name|n','вопрОс|question|m','отвЕт|answer|m','дЕло|matter, business|n','идЕя|idea|f','истОрия|story, history|f','пЕсня|song|f','мУзыка|music|f',
    'фильм|film|m','игрА|game|f','телефОн|phone|m','компьЮтер|computer|m','машИна|car|f','автОбус|bus|m','пОезд|train|m','билЕт|ticket|m','дорОга|road|f','гОрод|city|m',
    'Улица|street|f','магазИн|shop|m','шкОла|school|f','рЫнок|market|m','мост|bridge|m','сад|garden|m','лес|forest|m','рекА|river|f','мОре|sea|n','горА|mountain|f',
    'Озеро|lake|n','кАмень|stone|m','огОнь|fire|m','дЕрево|tree, wood|n','цветОк|flower|m','травА|grass|f','погОда|weather|f','день|day|m','ночь|night|f','Утро|morning|n',
    'жизнь|life|f','сон|dream, sleep|m','семьЯ|family|f','собАка|dog|f','кОшка|cat|f','лОшадь|horse|f','птИца|bird|f','одЕжда|clothes|f','плАтье|dress|n','кУртка|jacket|f',
    'сУмка|bag|f','шлЯпа|hat|f','подАрок|gift|m','картИна|picture|f','лАмпа|lamp|f','нож|knife|m','меч|sword|m','щит|shield|m','лук|bow|m','корОна|crown|f',
    'сокрОвище|treasure|n','зОлото|gold|n','зЕлье|potion|n','зАмок|castle|m','бАшня|tower|f','мАгия|magic|f','сИла|strength|f','пОмощь|help|f','любОвь|love|f','прАвда|truth|f'
  ]).map(function (l) {
    var a = l.split('|'), o = W(a[0], a[1], { g: a[2] }), w = o.w, c = w.slice(-1), lc = o.m.slice(-1), rep, ov = { 'вода': 'вОду', 'река': 'рЕку', 'гора': 'гОру' };
    rep = c === 'а' ? 'у' : 'ю'; if (lc !== c) rep = rep.toUpperCase();
    if (a[2] === 'f' && (c === 'а' || c === 'я')) { o.acc = w.slice(0, -1) + rep.toLowerCase(); o.accm = ov[w] || (o.m.slice(0, -1) + rep); o.acc = plain(o.accm); }
    else { o.acc = w; o.accm = o.m; }
    return o;
  });

  /* ----- subjects: word|English|person (0 я, 1 ты, 2 он/она/оно, 3 мы, 4 вы, 5 они)|gender (m f n p, a = either) ----- */
  var subjects = lines([
    'я|I|0|a','ты|you (one friend)|1|a','он|he|2|m','онА|she|2|f','мы|we|3|p','вы|you (many, or polite)|4|p','онИ|they|5|p','онО|it|2|n','Это|this is|2|n','кто|who|2|m',
    'что|what, something|2|n','всЕ|everyone|5|p','мАма|mom|2|f','пАпа|dad|2|m','брат|brother|2|m','сестрА|sister|2|f','сын|son|2|m','дочь|daughter|2|f','ребёнок|child|2|m','друг|friend (man)|2|m',
    'подрУга|friend (woman)|2|f','человЕк|person|2|m','мужчИна|man|2|m','жЕнщина|woman|2|f','мАльчик|boy|2|m','дЕвочка|girl|2|f','дЕти|children|5|p','лЮди|people|5|p','учитель|teacher (man)|2|m','учИтельница|teacher (woman)|2|f',
    'врач|doctor|2|m','студЕнт|student|2|m','пОвар|cook|2|m','солдАт|soldier|2|m','продавЕц|seller|2|m','хозЯин|owner, host|2|m','сосЕд|neighbor|2|m','гость|guest|2|m','бАбушка|grandmother|2|f','дЕдушка|grandfather|2|m',
    'муж|husband|2|m','женА|wife|2|f','дЯдя|uncle|2|m','тЁтя|aunt|2|f','дЕвушка|young woman|2|f','пАрень|young man|2|m','дирЕктор|boss, director|2|m','писАтель|writer|2|m','хУдожник|artist|2|m','певЕц|singer|2|m',
    'водИтель|driver|2|m','полицЕйский|police officer|2|m','фЕрмер|farmer|2|m','торгОвец|trader|2|m','вор|thief|2|m','пирАт|pirate|2|m','капитАн|captain|2|m','собАка|dog|2|f','кОшка|cat|2|f','лОшадь|horse|2|f',
    'птИца|bird|2|f','волк|wolf|2|m','медвЕдь|bear|2|m','коровА|cow|2|f','мышь|mouse|2|f','лиса|fox|2|f','лев|lion|2|m','змеЯ|snake|2|f','зАяц|hare|2|m','Утка|duck|2|f',
    'дождь|rain|2|m','сОлнце|sun|2|n','вЕтер|wind|2|m','снег|snow|2|m','лунА|moon|2|f','звездА|star|2|f','нЕбо|sky|2|n','огонь|fire|2|m','водА|water|2|f','мОре|sea|2|n',
    'корОль|king|2|m','корОлева|queen|2|f','принц|prince|2|m','принцЕсса|princess|2|f','герОй|hero|2|m','волшЕбник|wizard|2|m','дракон|dragon|2|m','рЫцарь|knight|2|m','воИн|warrior|2|m','вЕдьма|witch|2|f',
    'Эльф|elf|2|m','гном|dwarf|2|m','великАн|giant|2|m','призрАк|ghost|2|m','монстр|monster|2|m','бог|god|2|m','жрец|priest|2|m','рАзбойник|bandit|2|m','лекАрь|healer|2|m','тигр|tiger|2|m'
  ]).map(function (l) {
    var a = l.split('|'); return W(a[0], a[1], { p: +a[2], g: a[3] });
  });

  /* ----- helpers: word|English|example|example English ----- */
  var helpers = lines([
    'не|not|Я не знаю.|I do not know.','и|and|Хлеб и вода.|Bread and water.','а|and, but (a contrast)|Я дома, а он на работе.|I am at home, and he is at work.','но|but|Я хочу, но не могу.|I want to, but I cannot.','в|in, into|Я в доме.|I am in the house.',
    'на|on, at|Книга на столе.|The book is on the table.','с|with|Я иду с другом.|I go with a friend.','к|toward, to (a person)|Я иду к брату.|I go to my brother.','у|at, by (also: to have)|У меня есть книга.|I have a book.','о|about|Я думаю о тебе.|I think about you.',
    'из|from, out of|Я из города.|I am from the city.','от|from (a person or thing)|Письмо от мамы.|A letter from mom.','для|for|Это для тебя.|This is for you.','по|along, by, on|Мы идём по улице.|We walk along the street.','за|behind, for|Спасибо за помощь.|Thanks for the help.',
    'без|without|Чай без сахара.|Tea without sugar.','до|until, as far as|Я иду до дома.|I walk as far as the house.','пОсле|after|После работы я дома.|After work I am at home.','пЕред|in front of, before|Машина перед домом.|The car is in front of the house.','над|above|Птица над домом.|A bird above the house.',
    'под|under|Кошка под столом.|The cat is under the table.','мЕжду|between|Дом между рекой и лесом.|A house between the river and the forest.','чЕрез|through, across|Мы идём через мост.|We go across the bridge.','кто|who|Кто это?|Who is this?','что|what|Что это?|What is this?',
    'где|where (at)|Где ты?|Where are you?','кудА|where to|Куда ты идёшь?|Where are you going?','когдА|when|Когда ты идёшь?|When are you going?','как|how|Как дела?|How are things?','почемУ|why|Почему ты не спишь?|Why are you not sleeping?',
    'зачЕм|what for|Зачем ты идёшь?|What are you going for?','какОй|which, what kind of|Какой это дом?|What kind of house is it?','скОлько|how much, how many|Сколько стоит хлеб?|How much is the bread?','ли|(question word: "if")|Знаешь ли ты?|Do you know?',
    'Этот|this (with a noun)|Этот дом большой.|This house is big.','тот|that (with a noun)|Тот дом мой.|That house is mine.','Очень|very|Я очень рад.|I am very glad.',
    'всегдА|always|Я всегда дома.|I am always at home.','чАсто|often|Я часто читаю.|I often read.','иногдА|sometimes|Иногда я гуляю.|Sometimes I go for a walk.','никогдА|never|Я никогда не сплю днём.|I never sleep in the day.','сейчАс|now|Я сейчас дома.|I am at home now.',
    'сегОдня|today|Сегодня я дома.|Today I am at home.','зАвтра|tomorrow|Завтра мы идём домой.|Tomorrow we go home.','вчерА|yesterday|Вчера я был дома.|Yesterday I was at home.','здесь|here|Я здесь.|I am here.','там|there|Он там.|He is there.',
    'ужЕ|already|Я уже дома.|I am already at home.','ещЁ|still, more|Я ещё дома.|I am still at home.','тОже|also, too|Я тоже дома.|I am at home too.','тОлько|only|Только вода.|Only water.','мнОго|a lot, many|У меня много книг.|I have many books.',
    'мАло|a little, few|Я мало сплю.|I sleep little.','бЫстро|quickly|Он быстро бежит.|He runs fast.','мЕдленно|slowly|Он медленно идёт.|He walks slowly.','хорошО|good, well|Я хорошо понимаю.|I understand well.','плОхо|bad, badly|Он плохо видит.|He sees badly.',
    'вмЕсте|together|Мы идём вместе.|We go together.','потОм|then, later|Потом мы едим.|Then we eat.','снАчала|at first|Сначала мы пьём чай.|First we drink tea.','снОва|again|Он снова здесь.|He is here again.','почтИ|almost|Я почти дома.|I am almost at home.',
    'нУжно|need to, necessary|Мне нужно идти.|I need to go.','нАдо|have to|Мне надо спать.|I have to sleep.','мОжно|it is allowed, one can|Можно войти?|May I come in?',
    'нельзЯ|it is not allowed|Здесь нельзя спать.|You must not sleep here.','должЕн|must (he)|Он должен идти.|He must go.','бУду|I will be|Я буду дома.|I will be at home.','есть|there is, (I) have|У меня есть дом.|I have a house.','нет|no, there is not|У меня нет денег.|I have no money.',
    'да|yes|Да, я знаю.|Yes, I know.','пожАлуйста|please, you are welcome|Воды, пожалуйста.|Water, please.','спасИбо|thank you|Спасибо за помощь.|Thank you for the help.','извинИте|sorry, excuse me|Извините, где дом?|Excuse me, where is the house?','привЕт|hi|Привет, друг!|Hi, friend!',
    'здравствуйте|hello (polite)|Здравствуйте, доктор!|Hello, doctor!','до свидАния|goodbye|До свидания, друг!|Goodbye, friend!','покА|bye (friendly)|Пока, мама!|Bye, mom!','лАдно|okay|Ладно, идём.|Okay, let us go.','потомУ что|because|Я дома, потому что дождь.|I am at home because of rain.',
    'Если|if|Если дождь, я дома.|If it rains, I am at home.','чтОбы|in order to|Я иду, чтобы пить воду.|I go in order to drink water.','Или|or|Чай или кофе?|Tea or coffee?','тогдА|then, in that case|Тогда идём.|Then let us go.','поэтомУ|so, that is why|Дождь, поэтому я дома.|It rains, so I am at home.',
    'мОй|my|Это мой дом.|This is my house.','твОй|your (friend)|Это твой дом.|This is your house.','нАш|our|Это наш дом.|This is our house.','ваш|your (many, polite)|Это ваш дом.|This is your house.','егО|his|Это его дом.|This is his house.',
    'её|her|Это её дом.|This is her house.','их|their|Это их дом.|This is their house.','мнЕ|to me|Мне нужна вода.|I need water.','менЯ|me|Он видит меня.|He sees me.','тебЯ|you (object)|Я люблю тебя.|I love you.',
    'нАс|us|Он видит нас.|He sees us.','один|one|У меня один брат.|I have one brother.','два|two|У меня два брата.|I have two brothers.','три|three|У меня три книги.|I have three books.','тут|here (close)|Я тут.|I am here.'
  ]).map(function (l) {
    var a = l.split('|'); return W(a[0], a[1], { ex: [a[2], '', a[3]] });
  });

  /* ----- letters ----- */
  var letters = [
    { name: 'Letters like English', rows: [[['А', 'a'], ['К', 'k'], ['М', 'm'], ['О', 'o'], ['Т', 't'], ['Е', 'ye']]] },
    { name: 'Look familiar, sound different', rows: [[['В', 'v'], ['Н', 'n'], ['Р', 'r (rolled)'], ['С', 's'], ['У', 'oo'], ['Х', 'kh (rough h)']]] },
    { name: 'New letters', rows: [
      [['Б', 'b'], ['Г', 'g'], ['Д', 'd'], ['Ж', 'zh (like s in vision)'], ['З', 'z'], ['И', 'ee']],
      [['Й', 'y (short)'], ['Л', 'l'], ['П', 'p'], ['Ф', 'f'], ['Ц', 'ts'], ['Ч', 'ch']],
      [['Ш', 'sh'], ['Щ', 'shch'], ['Ы', 'i (deep, in bit)'], ['Э', 'e (in bed)'], ['Ю', 'yoo'], ['Я', 'ya']],
      [['Ё', 'yo'], ['Ь', 'soft sign'], ['Ъ', 'hard sign']]
    ] }
  ];

  /* ----- lessons ----- */
  var lessons = [
    { t: 'Letters and stress', intro: ['Russian uses the Cyrillic alphabet: 33 letters. Many look like English letters. Some look the same but sound different.'],
      points: ['A, K, M, O, T sound like in English. Е says “ye”.', 'В = v, Н = n, Р = r, С = s, У = oo, Х = kh. Watch out for these!', 'Each word has one stressed vowel: say it longer and louder. In the Letters line it is in CAPITALS, like vo-DA.', 'Unstressed о sounds like a short “a”, so молоко sounds like ma-la-KO.'],
      ex: [{ s: [B('водА', 'vo-DA'.toLowerCase().replace('vo-da', 'vo-DA'), 'water')], en: 'Say: vo-DA. The stress is on the last part.', say: 'вода' }, { s: [B('мАма', 'MA-ma', 'mom')], en: 'Say: MA-ma.', say: 'мама' }] },
    { t: 'Word order, no “is”, no “a/the”', intro: ['The basic order is the same as English: who, action, thing. Subject, verb, object. Russian has no words for “a” or “the”.'],
      points: ['Я читаю книгу = I read a/the book.', 'In the present there is no “am, is, are”. You just put the words side by side: Я студент = I (am a) student.', 'Это дом = This (is a) house.', 'The past of “be” does exist: был, была, было, были.'],
      ex: [{ s: [B('я'), B('читаю', '', 'read'), B('книгу', '', 'book')], en: 'I read the book.', say: 'я читаю книгу' }, { s: [B('я', '', 'I'), B('студент', '', 'student')], en: 'I am a student. (no “am”)', say: 'я студент' }] },
    { t: 'Gender: he, she, it nouns', intro: ['Every Russian noun is masculine, feminine or neuter. You can usually tell from the last letter.'],
      points: ['Masculine: ends in a consonant. дом, стол, брат.', 'Feminine: ends in -а or -я. книга, вода, семья. (Also some in a soft sign: ночь, дверь.)', 'Neuter: ends in -о or -е. окно, море.', 'Gender decides: мой дом, моя книга, моё окно (my) and the past verb.'],
      ex: [{ s: [B('мой', '', 'my'), B('дом', '', 'house (m)')], en: 'my house', say: 'мой дом' }, { s: [B('моя', '', 'my'), B('книга', '', 'book (f)')], en: 'my book', say: 'моя книга' }, { s: [B('моё', '', 'my'), B('окно', '', 'window (n)')], en: 'my window', say: 'моё окно' }] },
    { t: 'Present: the verb changes', intro: ['In the present the verb ending shows who does it. Here is читать (to read). Every verb in the app has its own table.'],
      points: ['я читаю (I read)', 'ты читаешь (you read, one friend)', 'он, она читает (he, she reads)', 'мы читаем (we read)', 'вы читаете (you read, many or polite)', 'они читают (they read)'],
      ex: [{ s: [B('я', '', 'I'), B('читаю', '', 'read')], en: 'I read.', say: 'я читаю' }, { s: [B('ты', '', 'you'), B('читаешь', '', 'read')], en: 'You read.', say: 'ты читаешь' }, { s: [B('они', '', 'they'), B('читают', '', 'read')], en: 'They read.', say: 'они читают' }] },
    { t: 'Past: gender decides', intro: ['The past tense does not care about “I, you, we”. It cares about gender and number. Take the infinitive, remove -ть, add an ending.'],
      points: ['he, a masculine thing: читал', 'she, a feminine thing: читала', 'it, a neuter thing: читало', 'we, you (many), they: читали', 'I and you (one friend): a boy says я читал, a girl says я читала.', 'Some verbs are irregular: идти = шёл, шла, шло, шли.'],
      ex: [{ s: [B('он', '', 'he'), B('читал', '', 'read')], en: 'He read.', say: 'он читал' }, { s: [B('она', '', 'she'), B('читала', '', 'read')], en: 'She read.', say: 'она читала' }, { s: [B('они', '', 'they'), B('читали', '', 'read')], en: 'They read.', say: 'они читали' }] },
    { t: 'The thing after the verb', intro: ['When a thing receives the action, the noun changes its ending a little. This is called the accusative. Only some nouns change.'],
      points: ['Feminine -а becomes -у: книга → книгу, вода → воду.', 'Feminine -я becomes -ю: семья → семью.', 'Masculine things and neuter things do not change: Я вижу дом. Я пью молоко.', 'Feminine nouns ending in a soft sign do not change: Я вижу дверь.', 'After в (into) the same form is used: Я иду в школу.'],
      ex: [{ s: [B('я', '', 'I'), B('читаю', '', 'read'), B('книгу', '', 'book')], en: 'I read the book. (книга becomes книгу)', say: 'я читаю книгу' }, { s: [B('я', '', 'I'), B('пью', '', 'drink'), B('воду', '', 'water')], en: 'I drink water. (вода becomes воду)', say: 'я пью воду' }, { s: [B('я', '', 'I'), B('вижу', '', 'see'), B('дом', '', 'house')], en: 'I see the house. (дом does not change)', say: 'я вижу дом' }] },
    { t: 'Saying no, and questions', intro: ['Put не in front of the word you deny. For a question, keep the same words and raise your voice at the key word.'],
      points: ['Я не читаю книгу = I do not read the book.', 'Да = yes. Нет = no.', 'Question: Ты читаешь книгу? Just a rising voice and a question mark.', 'Question words: кто (who), что (what), где (where), куда (where to), когда (when), почему (why), как (how).'],
      ex: [{ s: [B('я', '', 'I'), B('не', '', 'not'), B('знаю', '', 'know')], en: 'I do not know.', say: 'я не знаю' }, { s: [B('где', '', 'where'), B('ты', '', 'you')], en: 'Where are you?', say: 'где ты' }, { s: [B('что', '', 'what'), B('ты', '', 'you'), B('читаешь', '', 'read')], en: 'What are you reading?', say: 'что ты читаешь' }] },
    { t: 'Want, can, please, because', intro: ['Use хотеть and мочь, then a second verb in its dictionary form (the infinitive). The second verb does not change.'],
      points: ['Я хочу пить воду = I want to drink water.', 'Я могу читать = I can read.', 'Polite request: Вы не могли бы читать, пожалуйста? = Could you please read?', 'и = and, а = and/but, но = but, потому что = because.'],
      ex: [{ s: [B('я', '', 'I'), B('хочу', '', 'want'), B('пить', '', 'to drink'), B('воду', '', 'water')], en: 'I want to drink water.', say: 'я хочу пить воду' }, { s: [B('я', '', 'I'), B('дома', '', 'at home'), B('потому что', '', 'because'), B('дождь', '', 'rain')], en: 'I am at home because it rains.', say: 'я дома потому что дождь' }] }
  ];
  lessons[0].ex[0].s[0][1] = 'vo-DA'; lessons[0].ex[0].s[0][0] = 'вода';
  lessons[0].ex[1].s[0] = ['мама', 'MA-ma', 'mom'];

  /* ----- practice sentences ----- */
  function T(a) { return a.map(function (x) { var p = x.split('|'); return [p[0], '', p[1] || '']; }); }
  var sentences = [
    ['Hi, friend!', 'привет|hi,друг|friend', 'Привет, друг!'],
    ['Who is this?', 'кто|who,это|this', 'Кто это?'],
    ['I drink water.', 'я|I,пью|drink,воду|water', 'Я пью воду.'],
    ['I eat bread.', 'я|I,ем|eat,хлеб|bread', 'Я ем хлеб.'],
    ['Mom reads a book.', 'мама|mom,читает|reads,книгу|book', 'Мама читает книгу.'],
    ['I do not know.', 'я|I,не|not,знаю|know', 'Я не знаю.'],
    ['He does not like fish.', 'он|he,не|not,любит|likes,рыбу|fish', 'Он не любит рыбу.'],
    ['This is my house.', 'это|this is,мой|my,дом|house', 'Это мой дом.'],
    ['Do you see the dog?', 'ты|you,видишь|see,собаку|dog', 'Ты видишь собаку?'],
    ['We were here.', 'мы|we,были|were,здесь|here', 'Мы были здесь.'],
    ['She read a book.', 'она|she,читала|read,книгу|book', 'Она читала книгу.'],
    ['I go to school.', 'я|I,иду|go,в|into,школу|school', 'Я иду в школу.'],
    ['I want to drink water.', 'я|I,хочу|want,пить|to drink,воду|water', 'Я хочу пить воду.'],
    ['I can read.', 'я|I,могу|can,читать|to read', 'Я могу читать.'],
    ['We go to the shop.', 'мы|we,идём|go,в|into,магазин|shop', 'Мы идём в магазин.'],
    ['My brother listens to music.', 'брат|brother,слушает|listens to,музыку|music', 'Брат слушает музыку.'],
    ['Mom is cooking soup now.', 'мама|mom,сейчас|now,готовит|cooks,суп|soup', 'Мама сейчас готовит суп.'],
    ['Today I am not sleeping.', 'сегодня|today,я|I,не|not,сплю|sleep', 'Сегодня я не сплю.'],
    ['The children play a game.', 'дети|children,играют|play,в|in,игру|game', 'Дети играют в игру.'],
    ['The hero protects the castle.', 'герой|hero,защищает|protects,замок|castle', 'Герой защищает замок.'],
    ['The wizard loves magic.', 'волшебник|wizard,любит|loves,магию|magic', 'Волшебник любит магию.'],
    ['I am at home because it rains.', 'я|I,дома|at home,потому что|because,дождь|rain', 'Я дома, потому что дождь.'],
    ['Tomorrow we go to the forest.', 'завтра|tomorrow,мы|we,идём|go,в|into,лес|forest', 'Завтра мы идём в лес.'],
    ['The king and the queen live in the castle.', 'король|king,и|and,королева|queen,живут|live,в|in,замке|castle', 'Король и королева живут в замке.']
  ].map(function (s) { return { en: s[0], t: T(s[1].split(',')), say: s[2] }; });
  sentences[8].t = T('ты|you,видишь|see,собаку|dog'.split(','));

  /* ----- builders ----- */
  var FORMS = ['Now', 'Not', 'Past', 'Want to', 'Can', 'Please'];
  var FEN = ['', '', ' (past)', '', '', ''];
  var WANT = verbs[5], CAN = verbs[6];
  function pastIdx(S) { return S.g === 'm' || S.g === 'a' ? 0 : S.g === 'f' ? 1 : S.g === 'n' ? 2 : 3; }
  function make(S, O, Vb, f) {
    var parts = [], rom = [], text = [], needs = Vb.obj !== 'n' && !Vb.be;
    function add(m, gloss, r) { var w = plain(m); parts.push([w, '', gloss || '']); rom.push(ro(m)); text.push(w); }
    function addS() { add(S.m, S.en); }
    function inf(skipSelf) { add(Vb.m, Vb.en); }
    function tail() {
      if (Vb.be) { add('здесь', 'here'); return; }
      if (needs) { if (Vb.obj === 'v') add('в', 'into'); add(O.accm, O.en); }
    }
    var p = S.p, pre, pa;
    if (f === 5) {
      add('Вы', 'you'); add('не', 'not'); add('могли', 'could'); add('бы', 'would');
      if (Vb !== CAN) inf(); tail(); add('пожалуйста', 'please');
    } else if (f === 3 || f === 4) {
      var M = f === 3 ? WANT : CAN;
      addS(); add(M.pres[p], M.en);
      if (Vb !== M) { inf(); tail(); }
    } else if (f === 2) {
      addS(); pa = Vb.past[pastIdx(S)];
      add(pa, Vb.en + ' (past)');
      if (S.g === 'a') parts[parts.length - 1][2] += ' · girl: ' + plain(Vb.past[1]);
      tail();
    } else if (Vb.be) {
      addS(); if (f === 1) add('не', 'not'); tail();
    } else {
      addS(); if (f === 1) add('не', 'not'); add(Vb.pres[p], Vb.en); tail();
    }
    var t = text.join(' ').replace(' пожалуйста', ', пожалуйста'); t = t.charAt(0).toUpperCase() + t.slice(1) + (f === 5 ? '?' : '.');
    return { parts: parts, rom: rom.join(' '), text: t, needsObj: needs };
  }
  function demo(set, w) {
    if (set === 'verbs') {
      if (w.be) return { parts: [['я', '', 'I'], ['здесь', '', 'here']], en: 'No “am” in the present: Я здесь = I am here. Past: был, была, было, были.' };
      var ps = [['я', '', 'I'], [plain(w.pres[0]), '', w.en]];
      if (w.obj === 'a') ps.push(['что-то', '', 'something']);
      if (w.obj === 'v') ps.push(['куда-то', '', 'somewhere']);
      return { parts: ps, en: 'Я = I. Here: ' + w.en + (w.obj === 'n' ? '.' : w.obj === 'v' ? ' (to somewhere).' : ' (something).') };
    }
    if (set === 'objects') return { parts: [['это', '', 'this is'], [w.w, '', w.en]], en: 'This is ' + w.en + '.' };
    if (set === 'subjects') return { parts: [[w.w, '', w.en], ['здесь', '', 'here']], en: '(' + w.en + ') is here.' };
    if (w.ex && w.ex[0]) return { parts: [[w.ex[0], '', '']], en: w.ex[2] };
    return null;
  }

  V.course.add({
    id: 'ru', name: 'Russian', tts: 'ru-RU', labels: { r: null, ro: 'Letters' }, letters: letters, lessons: lessons, sentences: sentences, forms: FORMS, make: make, demo: demo,
    sets: { verbs: verbs, objects: objects, subjects: subjects, helpers: helpers }
  });
})();
