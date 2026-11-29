/* VELENTIS Word course: French pack.
   100 verbs, 100 objects, 100 subjects, 100 helper words, accent and sound charts, grammar lessons and practice sentences.
   Most used words come first. French spelling hides the sound, so this pack hides the Reading and Letters toggles
   and teaches sounds in the Letters chart instead. */
(function () {
  'use strict';
  var V = window.Velentis; if (!V || !V.course) return;

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var VOW = /^[aeiouhàâäéèêëîïôöùûüœ]/i;

  /* ----- present tense tables (je, tu, il, nous, vous, ils) for the irregular verbs ----- */
  var IRR = {};
  ('être|suis es est sommes êtes sont\navoir|ai as a avons avez ont\naller|vais vas va allons allez vont\nfaire|fais fais fait faisons faites font\n' +
   'dire|dis dis dit disons dites disent\npouvoir|peux peux peut pouvons pouvez peuvent\nvouloir|veux veux veut voulons voulez veulent\n' +
   'voir|vois vois voit voyons voyez voient\nsavoir|sais sais sait savons savez savent\nvenir|viens viens vient venons venez viennent\n' +
   'prendre|prends prends prend prenons prenez prennent\ndevoir|dois dois doit devons devez doivent\nboire|bois bois boit buvons buvez boivent\n' +
   'mettre|mets mets met mettons mettez mettent\npartir|pars pars part partons partez partent\ndormir|dors dors dort dormons dormez dorment\n' +
   'sortir|sors sors sort sortons sortez sortent\nlire|lis lis lit lisons lisez lisent\nécrire|écris écris écrit écrivons écrivez écrivent\n' +
   'comprendre|comprends comprends comprend comprenons comprenez comprennent\napprendre|apprends apprends apprend apprenons apprenez apprennent\n' +
   'croire|crois crois croit croyons croyez croient\nconnaître|connais connais connaît connaissons connaissez connaissent\n' +
   'courir|cours cours court courons courez courent\nvivre|vis vis vit vivons vivez vivent\nmourir|meurs meurs meurt mourons mourez meurent\n' +
   'naître|nais nais naît naissons naissez naissent\nouvrir|ouvre ouvres ouvre ouvrons ouvrez ouvrent\noffrir|offre offres offre offrons offrez offrent\n' +
   'recevoir|reçois reçois reçoit recevons recevez reçoivent\nrire|ris ris rit rions riez rient\ntenir|tiens tiens tient tenons tenez tiennent\n' +
   'combattre|combats combats combat combattons combattez combattent').split('\n').forEach(function (l) { var a = l.split('|'); IRR[a[0]] = a[1].split(' '); });

  /* ----- verbs: infinitive | meaning | object type | options ----- */
  /* object type: o = direct object, a = after "à", e = after "de", d = after "dans", n = no object.
     options: pp=participle, e = past uses être, k = spelling change (g mangeons, c commençons, y paie, l appelle, t jette, a achète, p protège) */
  var VD = [
    'être|be|n|pp=été', 'avoir|have|o|pp=eu', 'aller|go|a|e,pp=allé', 'faire|do, make|o|pp=fait', 'dire|say|o|pp=dit',
    'pouvoir|can, be able|n|pp=pu', 'vouloir|want|o|pp=voulu', 'voir|see|o|pp=vu', 'savoir|know (a fact)|o|pp=su', 'venir|come|e|e,pp=venu',
    'prendre|take|o|pp=pris', 'devoir|must, owe|o|pp=dû', 'donner|give|o', 'parler|speak, talk|e', 'manger|eat|o|k=g',
    'boire|drink|o|pp=bu', 'aimer|like, love|o', 'mettre|put|o|pp=mis', 'partir|leave|e|e,pp=parti', 'dormir|sleep|n|pp=dormi',
    'lire|read|o|pp=lu', 'écrire|write|o|pp=écrit', 'comprendre|understand|o|pp=compris', 'trouver|find|o', 'penser|think|a',
    'croire|believe|o|pp=cru', 'passer|pass, spend (time)|o', 'regarder|look at, watch|o', 'écouter|listen to|o', 'attendre|wait for|o',
    'arriver|arrive|a|e', 'entrer|enter|d|e', 'sortir|go out|e|e,pp=sorti', 'rester|stay|a|e', 'tomber|fall|n|e',
    'acheter|buy|o|k=a', 'vendre|sell|o', 'payer|pay for|o|k=y', 'appeler|call|o|k=l', 'demander|ask for|o',
    'répondre|answer|a', 'connaître|know (a person, a place)|o|pp=connu', 'apprendre|learn|o|pp=appris', 'travailler|work|n', 'jouer|play|a',
    'chanter|sing|o', 'danser|dance|n', 'courir|run|n|pp=couru', 'marcher|walk|n', 'nager|swim|n|k=g',
    'voyager|travel|n|k=g', 'habiter|live in|o', 'vivre|be alive, live|n|pp=vécu', 'mourir|die|n|e,pp=mort', 'naître|be born|n|e,pp=né',
    'ouvrir|open|o|pp=ouvert', 'fermer|close|o', 'commencer|begin|o|k=c', 'finir|finish|o', 'choisir|choose|o',
    'aider|help|o', 'chercher|look for|o', 'porter|carry, wear|o', 'utiliser|use|o', 'cuisiner|cook|o',
    'laver|wash|o', 'nettoyer|clean|o|k=y', 'couper|cut|o', 'cacher|hide|o', 'oublier|forget|o',
    'rire|laugh|n|pp=ri', 'pleurer|cry|n', 'gagner|win, earn|o', 'perdre|lose|o', 'combattre|fight|o|pp=combattu',
    'protéger|protect|o|k=pg', 'voler|fly|n', 'sauver|save, rescue|o', 'tuer|kill|o', 'toucher|touch|o',
    'pousser|push|o', 'tirer|pull, shoot|o', 'jeter|throw away|o|k=t', 'lancer|throw, launch|o|k=c', 'envoyer|send|o|k=y',
    'recevoir|receive|o|pp=reçu', 'offrir|give (as a gift)|o|pp=offert', 'montrer|show|o', 'expliquer|explain|o', 'changer|change|o|k=g',
    'continuer|continue|o', 'décider|decide|o', 'essayer|try|o|k=y', 'étudier|study|o', 'enseigner|teach|o',
    'inviter|invite|o', 'rencontrer|meet|o', 'retourner|go back|a|e', 'monter|go up|n|e', 'descendre|go down|n|e,pp=descendu'
  ];
  var verbs = VD.map(function (l) {
    var a = l.split('|'), w = a[0], o = { w: w, r: '', ro: '', en: a[1], tr: a[2], aux: 'a', k: '' };
    (a[3] || '').split(',').forEach(function (t) {
      if (t === 'e') o.aux = 'e'; else if (t.indexOf('pp=') === 0) o.pp = t.slice(3); else if (t.indexOf('k=') === 0) o.k = t.slice(2);
    });
    if (IRR[w]) o.cls = 'x'; else if (/er$/.test(w)) o.cls = 'er'; else if (/ir$/.test(w)) o.cls = 'ir'; else o.cls = 're';
    if (!o.pp) o.pp = w.slice(0, -2) + (o.cls === 'er' ? 'é' : o.cls === 'ir' ? 'i' : 'u');
    return o;
  });

  /* present tense; p = 0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles */
  function pres(v, p) {
    if (v.cls === 'x') return IRR[v.w][p];
    var st = v.w.slice(0, -2), mute = p !== 3 && p !== 4;
    if (v.cls === 'ir') return st + ['is', 'is', 'it', 'issons', 'issez', 'issent'][p];
    if (v.cls === 're') return st + ['s', 's', '', 'ons', 'ez', 'ent'][p];
    var k = v.k;
    if (mute) {
      if (k.indexOf('y') >= 0 && /y$/.test(st)) st = st.slice(0, -1) + 'i';
      if (k.indexOf('l') >= 0 || k.indexOf('t') >= 0) st = st + st.slice(-1);
      if (k.indexOf('a') >= 0) st = st.replace(/e([^e]*)$/, 'è$1');
      if (k.indexOf('p') >= 0) st = st.replace(/é([^é]*)$/, 'è$1');
    }
    if (p === 3) {
      if (k.indexOf('g') >= 0) return st + 'eons';
      if (k.indexOf('c') >= 0) return st.slice(0, -1) + 'çons';
    }
    return st + ['e', 'es', 'e', 'ons', 'ez', 'ent'][p];
  }
  function agree(v, S) { var x = v.pp; if (v.aux === 'e') { if (S.g === 'f') x += 'e'; if (S.p >= 3) x += 's'; } return x; }
  function auxf(v, p) { return IRR[v.aux === 'e' ? 'être' : 'avoir'][p]; }
  function neF(w) { return VOW.test(w) ? 'n\'' + w : 'ne ' + w; }

  /* ----- subjects: word | meaning | person | gender ----- */
  var subjects = ('je|I|0|m\ntu|you (friend)|1|m\nil|he, it|2|m\nelle|she, it|2|f\non|we, one, people|2|m\nnous|we|3|m\nvous|you (polite, or many)|4|m\nils|they (boys, or mixed)|5|m\nelles|they (girls)|5|f\nqui|who|2|m\n' +
    'ça|this, that|2|m\nceci|this|2|m\ncela|that|2|m\nl\'homme|the man|2|m\nla femme|the woman|2|f\nl\'enfant|the child|2|m\nle garçon|the boy|2|m\nla fille|the girl, the daughter|2|f\nle bébé|the baby|2|m\n' +
    'la mère|the mother|2|f\nle père|the father|2|m\nle frère|the brother|2|m\nla sœur|the sister|2|f\nle mari|the husband|2|m\nl\'épouse|the wife|2|f\nla famille|the family|2|f\nl\'ami|the friend (boy)|2|m\nl\'amie|the friend (girl)|2|f\n' +
    'le professeur|the teacher|2|m\nl\'élève|the pupil|2|m\nl\'étudiant|the student (boy)|2|m\nl\'étudiante|the student (girl)|2|f\nle médecin|the doctor|2|m\nl\'infirmière|the nurse|2|f\nle vendeur|the shop clerk|2|m\nle client|the customer|2|m\n' +
    'le patron|the boss|2|m\nle policier|the police officer|2|m\nle chauffeur|the driver|2|m\nle cuisinier|the cook|2|m\nle chanteur|the singer|2|m\nle joueur|the player|2|m\nle voisin|the neighbor|2|m\nles gens|the people|5|m\n' +
    'tout le monde|everyone|2|m\nquelqu\'un|someone|2|m\nle roi|the king|2|m\nla reine|the queen|2|f\nle prince|the prince|2|m\nla princesse|the princess|2|f\nle héros|the hero|2|m\nle guerrier|the warrior|2|m\n' +
    'le magicien|the wizard|2|m\nla sorcière|the witch|2|f\nle chevalier|the knight|2|m\nle voleur|the thief|2|m\nl\'ennemi|the enemy|2|m\nle dragon|the dragon|2|m\nl\'ogre|the ogre|2|m\nle fantôme|the ghost|2|m\n' +
    'le monstre|the monster|2|m\nla fée|the fairy|2|f\nle dieu|the god|2|m\nle chien|the dog|2|m\nle chat|the cat|2|m\nl\'oiseau|the bird|2|m\nle cheval|the horse|2|m\nla vache|the cow|2|f\nle cochon|the pig|2|m\n' +
    'le mouton|the sheep|2|m\nla souris|the mouse|2|f\nl\'insecte|the bug|2|m\nl\'ours|the bear|2|m\nle loup|the wolf|2|m\nle lapin|the rabbit|2|m\nle singe|the monkey|2|m\nl\'éléphant|the elephant|2|m\nl\'animal|the animal|2|m\n' +
    'la pluie|the rain|2|f\nle vent|the wind|2|m\nla neige|the snow|2|f\nle soleil|the sun|2|m\nla lune|the moon|2|f\nl\'étoile|the star|2|f\nle nuage|the cloud|2|m\nle grand-père|the grandfather|2|m\nla grand-mère|the grandmother|2|f\n' +
    'le maire|the mayor|2|m\nle villageois|the villager|2|m\nle marchand|the merchant|2|m\nl\'ange|the angel|2|m\nle lion|the lion|2|m\nle serpent|the snake|2|m\nle canard|the duck|2|m\nla poule|the hen|2|f\nle feu|the fire|2|m\nl\'orage|the storm|2|m\nla rivière|the river|2|f\nl\'elfe|the elf|2|m\nle nain|the dwarf|2|m').split('\n').map(function (l) { var a = l.split('|'); return { w: a[0], r: '', ro: '', en: a[1], p: +a[2], g: a[3] }; });

  /* ----- objects: word with article | meaning | gender ----- */
  var objects = ('l\'eau|water|f\nla nourriture|food|f\nle pain|bread|m\nla viande|meat|f\nle poisson|fish|m\nle fruit|fruit|m\nla pomme|apple|f\nle lait|milk|m\nle café|coffee|m\nle thé|tea|m\nle fromage|cheese|m\nl\'œuf|egg|m\nle repas|meal|m\nle riz|rice|m\n' +
    'le livre|book|m\nla lettre|letter|f\nle stylo|pen|m\nle papier|paper|m\nle sac|bag|m\nla clé|key|f\nle téléphone|phone|m\nl\'ordinateur|computer|m\nla télévision|TV|f\nla photo|photo|f\nle film|movie|m\nla musique|music|f\nla chanson|song|f\nle jeu|game|m\n' +
    'la voiture|car|f\nle train|train|m\nle bus|bus|m\nle vélo|bicycle|m\nle billet|ticket|m\nl\'argent|money|m\nla maison|house, home|f\nla chambre|bedroom|f\nla porte|door|f\nla fenêtre|window|f\nla table|table|f\nla chaise|chair|f\nle lit|bed|m\n' +
    'l\'école|school|f\nle magasin|shop|m\nla gare|station|f\nla rue|street|f\nla ville|city, town|f\nle pays|country|m\nla montagne|mountain|f\nla mer|sea|f\nla rivière|river|f\nla fleur|flower|f\nl\'arbre|tree|m\nle ciel|sky|m\n' +
    'le nom|name|m\nle mot|word|m\nla langue|language|f\nle travail|work, job|m\nle problème|problem|m\nla question|question|f\nla réponse|answer|f\nl\'histoire|story, history|f\nle rêve|dream|m\nle temps|time, weather|m\nle jour|day|m\nla nuit|night|f\n' +
    'le matin|morning|m\nle soir|evening|m\nl\'épée|sword|f\nla magie|magic|f\nle médicament|medicine|m\nla carte|map, card|f\nle chapeau|hat|m\nla chaussure|shoe|f\nle vêtement|piece of clothing|m\nla montre|watch|f\nle parapluie|umbrella|m\nle journal|newspaper|m\n' +
    'le dictionnaire|dictionary|m\nla force|strength|f\nle cœur|heart|m\nla main|hand|f\nl\'œil|eye|m\nla tête|head|f\nle sel|salt|m\nle sucre|sugar|m\nl\'assiette|plate|f\nle couteau|knife|m\nle verre|glass|m\nla bouteille|bottle|f\n' +
    'le gâteau|cake|m\nla soupe|soup|f\nla salade|salad|f\nle déjeuner|lunch|m\nle dîner|dinner|m\nle sport|sport|m\nle jardin|garden|m\nla forêt|forest|f\nle château|castle|m\nle trésor|treasure|m\nle vin|wine|m').split('\n').map(function (l) { var a = l.split('|'); return { w: a[0], r: '', ro: '', en: a[1], g: a[2] }; });

  /* ----- helper words: word | meaning | example | example meaning ----- */
  var helpers = ('le|the (masculine)|Le chien dort.|The dog sleeps.\nla|the (feminine)|La maison est grande.|The house is big.\nles|the (plural)|Les enfants jouent.|The children play.\nun|a (masculine)|J\'ai un chat.|I have a cat.\nune|a (feminine)|Elle a une voiture.|She has a car.\n' +
    'des|some (plural)|J\'ai des amis.|I have some friends.\nde|of, from|Le livre de Marie.|Marie\'s book.\nà|to, at|Je vais à Paris.|I go to Paris.\net|and|Du pain et du fromage.|Bread and cheese.\nne … pas|not (wraps the verb)|Je ne sais pas.|I don\'t know.\n' +
    'que|that, what|Je pense que oui.|I think so.\ndans|in, inside|Il est dans la maison.|He is in the house.\nen|in, by (a vehicle)|Je vais en voiture.|I go by car.\npour|for, in order to|C\'est pour toi.|It is for you.\nsur|on|Le livre est sur la table.|The book is on the table.\n' +
    'avec|with|Je viens avec toi.|I come with you.\nsans|without|Un café sans sucre.|A coffee without sugar.\nsous|under|Le chat est sous la table.|The cat is under the table.\nchez|at the home of|Je suis chez Marie.|I am at Marie\'s.\n' +
    'du|of the (de + le)|Je bois du café.|I drink (some) coffee.\nau|to the (à + le)|Je vais au magasin.|I go to the shop.\nmon|my (masculine)|Mon père est ici.|My father is here.\n' +
    'ma|my (feminine)|Ma mère est ici.|My mother is here.\nton|your (masculine)|Ton livre est là.|Your book is there.\nta|your (feminine)|Ta clé est ici.|Your key is here.\nson|his, her (masculine)|Son chat dort.|His cat sleeps.\n' +
    'sa|his, her (feminine)|Sa mère travaille.|His mother works.\nnotre|our|Notre maison est petite.|Our house is small.\nvotre|your (polite or many)|Votre nom, s\'il vous plaît.|Your name, please.\nleur|their|Leur chien est grand.|Their dog is big.\nce|this, that (masculine)|Ce livre est bon.|This book is good.\n' +
    'cette|this, that (feminine)|Cette maison est grande.|This house is big.\nces|these, those|Ces livres sont bons.|These books are good.\nest|is|Il est ici.|He is here.\nsont|are (they)|Ils sont ici.|They are here.\nsuis|am|Je suis ici.|I am here.\n' +
    'es|are (you)|Tu es mon ami.|You are my friend.\nsommes|are (we)|Nous sommes amis.|We are friends.\nêtes|are (you, polite or many)|Vous êtes ici.|You are here.\nai|have (I)|J\'ai un chien.|I have a dog.\nas|have (you)|Tu as un livre.|You have a book.\n' +
    'a|has|Il a un chien.|He has a dog.\navez|have (you, polite or many)|Vous avez un stylo ?|Do you have a pen?\nont|have (they)|Ils ont une maison.|They have a house.\npeut|can (he, she)|Elle peut venir.|She can come.\n' +
    'peux|can (I, you)|Je peux venir.|I can come.\ndoit|must (he, she)|Il doit partir.|He must leave.\ndois|must (I, you)|Je dois partir.|I must leave.\nveut|wants|Il veut manger.|He wants to eat.\nveux|want (I, you)|Je veux de l\'eau.|I want some water.\n' +
    'va|goes, is going|Il va au magasin.|He goes to the shop.\nvais|go (I)|Je vais manger.|I am going to eat.\nil y a|there is, there are|Il y a un chat.|There is a cat.\nc\'est|it is, this is|C\'est bon.|It is good.\n' +
    'oui|yes|Oui, je veux.|Yes, I want to.\nnon|no|Non, merci.|No, thank you.\ns\'il vous plaît|please|De l\'eau, s\'il vous plaît.|Some water, please.\nmerci|thank you|Merci beaucoup.|Thank you very much.\npardon|sorry, excuse me|Pardon, madame.|Excuse me, madam.\n' +
    'bonjour|hello, good day|Bonjour, Marie.|Hello, Marie.\nau revoir|goodbye|Au revoir, à demain.|Goodbye, see you tomorrow.\nmais|but|Je veux, mais je ne peux pas.|I want to, but I can\'t.\nou|or|Du thé ou du café ?|Tea or coffee?\n' +
    'donc|so, therefore|Je pense, donc je suis.|I think, so I am.\nparce que|because|Je reste parce que je dors.|I stay because I sleep.\nsi|if|Si tu veux.|If you want.\nquand|when|Quand tu viens ?|When do you come?\n' +
    'puis|then|Je mange, puis je dors.|I eat, then I sleep.\nalors|so, then|Alors, on y va.|So, let\'s go.\naussi|also, too|Moi aussi.|Me too.\ntrès|very|Très bien.|Very well.\ntrop|too much|C\'est trop.|It is too much.\n' +
    'beaucoup|a lot|Je mange beaucoup.|I eat a lot.\npeu|little, few|Je dors peu.|I sleep little.\nplus|more|Plus de pain.|More bread.\n' +
    'toujours|always|Je mange toujours ici.|I always eat here.\njamais|never|Je ne vais jamais là.|I never go there.\nsouvent|often|Il vient souvent.|He comes often.\ndéjà|already|J\'ai déjà mangé.|I already ate.\n' +
    'maintenant|now|Je pars maintenant.|I leave now.\ndemain|tomorrow|Je pars demain.|I leave tomorrow.\nhier|yesterday|Elle est partie hier.|She left yesterday.\naujourd\'hui|today|Aujourd\'hui, je travaille.|Today I work.\n' +
    'ici|here|Je suis ici.|I am here.\nlà|there|Il est là.|He is there.\noù|where|Où est la gare ?|Where is the station?\ncomment|how|Comment tu vas ?|How are you?\npourquoi|why|Pourquoi tu pleures ?|Why are you crying?\n' +
    'combien|how much, how many|Combien ça coûte ?|How much is it?\nquoi|what|Tu veux quoi ?|What do you want?\nquel|which, what (before a noun)|Quel livre ?|Which book?\nest-ce que|question starter|Est-ce que tu viens ?|Are you coming?\nbien|well, good|Je vais bien.|I am well.\n' +
    'mal|badly|Il dort mal.|He sleeps badly.\nensemble|together|Nous partons ensemble.|We leave together.\ntout|all, everything|Tout est ici.|Everything is here.\nrien|nothing|Je ne vois rien.|I see nothing.\nbon|good|Le pain est bon.|The bread is good.\n' +
    'grand|big, tall|Le chien est grand.|The dog is big.\npetit|small|Le chat est petit.|The cat is small.').split('\n').map(function (l) { var a = l.split('|'); return { w: a[0], r: '', ro: '', en: a[1], ex: [a[2], '', a[3]] }; });

  /* ----- letters ----- */
  var letters = [
    { name: 'Accents', rows: [
      [['é', 'ay'], ['è', 'eh'], ['ê', 'eh'], ['ë', 'eh (apart)'], ['à', 'ah']],
      [['â', 'ah'], ['ù', 'oo'], ['û', 'oo'], ['ü', 'oo (apart)'], ['ô', 'oh']],
      [['î', 'ee'], ['ï', 'ee (apart)'], ['ç', 's'], ['œ', 'uh']]
    ] },
    { name: 'Sounds', rows: [
      [['ou', 'oo'], ['oi', 'wa'], ['on', 'nasal ong'], ['an', 'nasal ahng'], ['in', 'nasal ang']],
      [['eu', 'uh'], ['gn', 'ny'], ['ch', 'sh'], ['qu', 'k'], ['r', 'throaty r']],
      [['au', 'oh'], ['eau', 'oh'], ['ai', 'eh'], ['ph', 'f'], ['j', 'zh']]
    ] }
  ];

  /* ----- lessons ----- */
  function B(s, r, g) { return [s, r || '', g || '']; }
  var lessons = [
    { t: 'The order of a sentence', intro: ['French builds a sentence like English: who, then the action, then the thing. Subject, verb, object.'],
      points: ['Je mange le pain = I eat the bread.', 'The verb changes its ending for who does it (je mange, nous mangeons).', 'Most words are said without the last letter. Listen to them in the app.'],
      ex: [{ s: [B('Je', '', 'I'), B('mange', '', 'eat'), B('le pain', '', 'the bread')], en: 'I eat the bread.', say: 'Je mange le pain.' }, { s: [B('Il', '', 'he'), B('lit', '', 'reads'), B('le livre', '', 'the book')], en: 'He reads the book.', say: 'Il lit le livre.' }] },
    { t: 'Gender and articles', intro: ['Every French noun is masculine or feminine. The little word before it (the article) tells you which. Learn each noun with its article.'],
      points: ['le = the (masculine). la = the (feminine). les = the (more than one).', 'Before a vowel, le and la become l\': l\'eau, l\'école.', 'un = a (masculine). une = a (feminine).', 'à + le = au. de + le = du. (à la, à l\' and de la stay as they are.)', 'The app writes each noun with its article, like le chien and la maison.'],
      ex: [{ s: [B('le chien', '', 'the dog (m)')], en: 'masculine: le, un', say: 'le chien' }, { s: [B('la maison', '', 'the house (f)')], en: 'feminine: la, une', say: 'la maison' }, { s: [B('Je vais', '', 'I go'), B('au', '', 'to the'), B('magasin', '', 'shop')], en: 'I go to the shop.', say: 'Je vais au magasin.' }] },
    { t: 'Être and avoir', intro: ['To be (être) and to have (avoir) are the two most used verbs. They do not follow rules, so learn them as they are.'],
      points: ['être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.', 'avoir: j\'ai, tu as, il a, nous avons, vous avez, ils ont.', 'je becomes j\' before a vowel: j\'ai, j\'aime.', 'tu is for a friend. vous is for one person you respect, or for many people.'],
      ex: [{ s: [B('Je', '', 'I'), B('suis', '', 'am'), B('ici', '', 'here')], en: 'I am here.', say: 'Je suis ici.' }, { s: [B('Elle', '', 'she'), B('a', '', 'has'), B('un chat', '', 'a cat')], en: 'She has a cat.', say: 'Elle a un chat.' }] },
    { t: 'Verbs ending in -er', intro: ['Most French verbs end in -er. Take off -er, then add an ending for who is doing it.'],
      points: ['je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent.', 'parler: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent.', 'The endings -e, -es and -ent sound the same, so you do not hear them.', 'Verbs ending in -ir and -re have other endings. Make your own shows them for you.', 'The list gives each verb in its dictionary form (the infinitive).'],
      ex: [{ s: [B('Nous', '', 'we'), B('parlons', '', 'speak')], en: 'We speak.', say: 'Nous parlons.' }, { s: [B('J\'', '', 'I'), B('aime', '', 'like'), B('la musique', '', 'the music')], en: 'I like music.', say: 'J\'aime la musique.' }] },
    { t: 'Saying not: ne ... pas', intro: ['To say not, wrap the verb: ne before it and pas after it.'],
      points: ['Je mange = I eat. Je ne mange pas = I do not eat.', 'Before a vowel, ne becomes n\': je n\'aime pas.', 'In fast speech people drop ne, but write and learn it with ne.', 'To say no, use non. To say yes, use oui.'],
      ex: [{ s: [B('Je', '', 'I'), B('ne mange', '', 'do not eat'), B('pas', '', 'not'), B('la viande', '', 'the meat')], en: 'I do not eat the meat.', say: 'Je ne mange pas la viande.' }, { s: [B('Il', '', 'he'), B('n\'aime', '', 'does not like'), B('pas', '', 'not'), B('le thé', '', 'the tea')], en: 'He does not like tea.', say: 'Il n\'aime pas le thé.' }] },
    { t: 'Asking questions', intro: ['Easy way: put Est-ce que in front of a sentence. Even easier: say the sentence and lift your voice at the end.'],
      points: ['Tu manges. = You eat. Est-ce que tu manges ? = Do you eat?', 'Question words: où (where), quand (when), pourquoi (why), comment (how), combien (how much), qui (who), quoi (what).', 'With vous, you can swap the order: Avez-vous un stylo ?', 'Question marks have a space before them in French.'],
      ex: [{ s: [B('Est-ce que', '', 'question'), B('tu', '', 'you'), B('manges', '', 'eat')], en: 'Do you eat?', say: 'Est-ce que tu manges ?' }, { s: [B('Où', '', 'where'), B('est', '', 'is'), B('la gare', '', 'the station')], en: 'Where is the station?', say: 'Où est la gare ?' }] },
    { t: 'The past: passé composé', intro: ['To talk about the past, use two words: a helper verb (usually avoir) and the past form of the verb (the participle).'],
      points: ['J\'ai mangé = I ate, I have eaten. (avoir + mangé)', 'Verbs in -er make the participle with -é: parler, parlé. Others vary: prendre, pris. The app knows them.', 'A few verbs of movement use être instead: aller, venir, arriver, partir, entrer, sortir, rester, tomber, monter, descendre.', 'With être, the participle matches the doer: il est allé, elle est allée, ils sont allés.', 'Not in the past: ne goes round the helper. Je n\'ai pas mangé.'],
      ex: [{ s: [B('J\'ai', '', 'I have'), B('mangé', '', 'eaten'), B('le gâteau', '', 'the cake')], en: 'I ate the cake.', say: 'J\'ai mangé le gâteau.' }, { s: [B('Elle', '', 'she'), B('est', '', 'is'), B('allée', '', 'gone')], en: 'She went.', say: 'Elle est allée.' }] },
    { t: 'Going to, wanting, joining', intro: ['Put a second verb in its dictionary form (infinitive) after aller, vouloir or pouvoir. This is the easiest way to talk about the future.'],
      points: ['aller + infinitive = going to: Je vais manger = I am going to eat.', 'vouloir + infinitive = want to: Je veux manger. pouvoir = can: Je peux manger.', 'Please: Pouvez-vous ouvrir la porte, s\'il vous plaît ?', 'Joining: et = and, mais = but, parce que = because, ou = or.'],
      ex: [{ s: [B('Je', '', 'I'), B('vais', '', 'am going'), B('manger', '', 'to eat')], en: 'I am going to eat.', say: 'Je vais manger.' }, { s: [B('Je', '', 'I'), B('veux', '', 'want'), B('dormir', '', 'to sleep')], en: 'I want to sleep.', say: 'Je veux dormir.' }, { s: [B('Je', '', 'I'), B('reste', '', 'stay'), B('parce que', '', 'because'), B('je', '', 'I'), B('dors', '', 'sleep')], en: 'I stay because I sleep.', say: 'Je reste parce que je dors.' }] }
  ];

  /* ----- practice sentences: pieces in the correct order, each piece is word|meaning ----- */
  function T(a) { return a.map(function (x) { var p = x.split('|'); return [p[0], '', p[1] || '']; }); }
  var sentences = [
    ['I drink the water.', ['Je|I', 'bois|drink', 'l\'eau|the water']],
    ['You have a cat.', ['Tu|you', 'as|have', 'un chat|a cat']],
    ['He reads the book.', ['Il|he', 'lit|reads', 'le livre|the book']],
    ['She is a doctor.', ['Elle|she', 'est|is', 'médecin|doctor']],
    ['We go to school.', ['Nous|we', 'allons|go', 'à|to', 'l\'école|the school']],
    ['The dog sleeps.', ['Le chien|the dog', 'dort|sleeps']],
    ['They eat some bread.', ['Ils|they', 'mangent|eat', 'du pain|some bread']],
    ['I do not eat the meat.', ['Je|I', 'ne|not', 'mange|eat', 'pas|not', 'la viande|the meat']],
    ['Do you want some water?', ['Tu|you', 'veux|want', 'de l\'eau|some water']],
    ['Do you like coffee?', ['Est-ce que|question', 'tu|you', 'aimes|like', 'le café|coffee']],
    ['I ate the cake.', ['J\'ai|I have', 'mangé|eaten', 'le gâteau|the cake']],
    ['She left yesterday.', ['Elle|she', 'est|is', 'partie|left', 'hier|yesterday']],
    ['We bought the car.', ['Nous|we', 'avons|have', 'acheté|bought', 'la voiture|the car']],
    ['I am going to eat the rice.', ['Je|I', 'vais|am going', 'manger|to eat', 'le riz|the rice']],
    ['Where is the station?', ['Où|where', 'est|is', 'la gare|the station']],
    ['I want to see the sea.', ['Je|I', 'veux|want', 'voir|to see', 'la mer|the sea']],
    ['The king lost the key.', ['Le roi|the king', 'a|has', 'perdu|lost', 'la clé|the key']],
    ['I did not go to school.', ['Je|I', 'ne|not', 'suis|am', 'pas|not', 'allé|gone', 'à l\'école|to school']],
    ['The hero fights the dragon.', ['Le héros|the hero', 'combat|fights', 'le dragon|the dragon']],
    ['Why are you crying?', ['Pourquoi|why', 'tu|you', 'pleures|cry']],
    ['She sings and he dances.', ['Elle|she', 'chante|sings', 'et|and', 'il|he', 'danse|dances']],
    ['Can you open the door, please?', ['Pouvez-vous|can you', 'ouvrir|open', 'la porte|the door', 's\'il vous plaît|please']],
    ['My friend lives in the house.', ['Mon ami|my friend', 'habite|lives', 'dans|in', 'la maison|the house']],
    ['I stay here because I sleep.', ['Je reste|I stay', 'ici|here', 'parce que|because', 'je|I', 'dors|sleep']]
  ].map(function (s) {
    var words = s[1].map(function (x) { return x.split('|')[0]; }), say = words.join(' ').replace(/' /g, '\'');
    if (/^(Est-ce que|Où|Pourquoi|Pouvez)/.test(say) || /^Tu veux/.test(say)) say += ' ?'; else say += '.';
    if (s[0] === 'Can you open the door, please?') say = 'Pouvez-vous ouvrir la porte, s\'il vous plaît ?';
    return { en: s[0], t: T(s[1]), say: say };
  });

  /* ----- builders ----- */
  var FORMS = ['Now', 'Not', 'Past', 'Past not', 'Want to', 'Going to', 'Please'];
  var FEN = [' ', ' (not)', ' (past)', ' (did not)', ' ', ' ', ' '];
  var PREP = { a: ['à', 'to, at'], e: ['de', 'of, from'], d: ['dans', 'in'] };

  function objParts(Vb, O) {
    if (Vb.tr === 'n') return [];
    if (Vb.tr === 'o') return [[O.w, '', O.en]];
    var pr = PREP[Vb.tr], m = /^(le|les) (.*)$/.exec(O.w);
    if (Vb.tr !== 'd' && m) {
      var c = Vb.tr === 'a' ? (m[1] === 'le' ? 'au' : 'aux') : (m[1] === 'le' ? 'du' : 'des');
      return [[c, '', pr[1] + ' the'], [m[2], '', O.en]];
    }
    return [[pr[0], '', pr[1]], [O.w, '', O.en]];
  }
  function join(ws) { var out = ''; ws.forEach(function (w) { out += (out && !/'$/.test(out) ? ' ' : '') + w; }); return out; }

  function make(S, O, Vb, f) {
    var p = S.p, sw = S.w, parts, objp = objParts(Vb, O), vg = Vb.en, v, a, tail = '.';
    function subj(next) { return p === 0 && VOW.test(next) ? ['j\'', '', S.en] : [sw, '', S.en]; }
    if (f === 0) { v = pres(Vb, p); parts = [subj(v), [v, '', vg]].concat(objp); }
    else if (f === 1) { v = pres(Vb, p); parts = [[sw, '', S.en], [neF(v), '', vg + ' (not)'], ['pas', '', 'not']].concat(objp); }
    else if (f === 2) { a = auxf(Vb, p); parts = [subj(a), [a, '', Vb.aux === 'e' ? 'am, is, are (helper)' : 'have (helper)'], [agree(Vb, S), '', vg + ' (past)']].concat(objp); }
    else if (f === 3) { a = auxf(Vb, p); parts = [[sw, '', S.en], [neF(a), '', Vb.aux === 'e' ? 'not am, is, are' : 'not have'], ['pas', '', 'not'], [agree(Vb, S), '', vg + ' (past)']].concat(objp); }
    else if (f === 4) { parts = [[sw, '', S.en], [IRR.vouloir[p], '', 'want'], [Vb.w, '', vg]].concat(objp); }
    else if (f === 5) { parts = [[sw, '', S.en], [IRR.aller[p], '', 'going'], [Vb.w, '', vg]].concat(objp); }
    else { parts = [['Pouvez-vous', '', 'can you'], [Vb.w, '', vg]].concat(objp, [['s\'il vous plaît', '', 'please']]); }
    var text;
    if (f === 6) { var ws = parts.map(function (x) { return x[0]; }); text = join(ws.slice(0, -1)) + ', ' + ws[ws.length - 1] + ' ?'; }
    else { if (sw === 'qui') tail = ' ?'; text = join(parts.map(function (x) { return x[0]; })) + tail; }
    text = cap(text); parts[0] = [cap(parts[0][0]), parts[0][1], parts[0][2]];
    return { parts: parts, rom: '', text: text, needsObj: Vb.tr !== 'n' };
  }

  function demo(set, w) {
    if (set === 'verbs') {
      var v = pres(w, 0), ps = [VOW.test(v) ? ['J\'', '', 'I'] : ['Je', '', 'I'], [v, '', w.en]], a = auxf(w, 0);
      if (w.tr === 'o') ps.push(['…', '', 'something']);
      else if (w.tr !== 'n') ps.push([PREP[w.tr][0], '', PREP[w.tr][1]], ['…', '', 'something']);
      var past = (VOW.test(a) ? 'j\'' : 'je ') + a + ' ' + w.pp;
      return { parts: ps, en: 'Dictionary form: ' + w.w + '. Past (I): ' + past + '.' };
    }
    if (set === 'objects') return { parts: [['C\'est', '', 'it is'], [w.w, '', w.en]], en: 'This is: ' + w.en + '.' };
    if (set === 'subjects') return { parts: [[cap(w.w), '', w.en], [IRR.être[w.p], '', 'is'], ['ici', '', 'here']], en: '(' + w.en + ') is here.' };
    if (w.ex && w.ex[0]) return { parts: [[w.ex[0], '', '']], en: w.ex[2] };
    return null;
  }

  V.course.add({
    id: 'fr', name: 'French', tts: 'fr-FR', noRead: true, letters: letters, lessons: lessons, sentences: sentences, forms: FORMS, make: make, demo: demo,
    sets: { verbs: verbs, objects: objects, subjects: subjects, helpers: helpers }
  });
})();
