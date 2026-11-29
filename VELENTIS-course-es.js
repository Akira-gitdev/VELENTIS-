/* VELENTIS Word course: Spanish pack (Latin American neutral).
   100 verbs, 100 objects, 100 subjects, 100 helper words, letters, grammar lessons and practice sentences.
   Most used words come first. Nouns carry their article (el / la / los / las). */
(function () {
  'use strict';
  var V = window.Velentis; if (!V || !V.course) return;

  function split(l) { return l.split('|'); }

  /* ----- verbs: infinitive | English | object type | present | past ----- */
  /* object type: o = direct object, n = none, a / en / de / con = small word before the object.
     present/past: empty = regular; "o>ue" style = stem change; or 5 explicit forms (yo, tú, él, nosotros, ellos). */
  var verbLines = [
    'ser|be|o|soy,eres,es,somos,son|fui,fuiste,fue,fuimos,fueron',
    'estar|be (place, mood)|en|estoy,estás,está,estamos,están|estuve,estuviste,estuvo,estuvimos,estuvieron',
    'tener|have|o|tengo,tienes,tiene,tenemos,tienen|tuve,tuviste,tuvo,tuvimos,tuvieron',
    'hacer|do, make|o|hago,haces,hace,hacemos,hacen|hice,hiciste,hizo,hicimos,hicieron',
    'ir|go|a|voy,vas,va,vamos,van|fui,fuiste,fue,fuimos,fueron',
    'decir|say, tell|o|digo,dices,dice,decimos,dicen|dije,dijiste,dijo,dijimos,dijeron',
    'poder|can, be able|n|o>ue|pude,pudiste,pudo,pudimos,pudieron',
    'querer|want|o|e>ie|quise,quisiste,quiso,quisimos,quisieron',
    'ver|see|o|veo,ves,ve,vemos,ven|vi,viste,vio,vimos,vieron',
    'dar|give|o|doy,das,da,damos,dan|di,diste,dio,dimos,dieron',
    'saber|know (a fact)|o|sé,sabes,sabe,sabemos,saben|supe,supiste,supo,supimos,supieron',
    'venir|come|a|vengo,vienes,viene,venimos,vienen|vine,viniste,vino,vinimos,vinieron',
    'poner|put|o|pongo,pones,pone,ponemos,ponen|puse,pusiste,puso,pusimos,pusieron',
    'salir|go out, leave|de|salgo,sales,sale,salimos,salen|',
    'comer|eat|o||',
    'beber|drink|o||',
    'hablar|speak, talk|de||',
    'llevar|carry, wear|o||',
    'pensar|think|en|e>ie|',
    'creer|believe|o||creí,creíste,creyó,creímos,creyeron',
    'encontrar|find|o|o>ue|',
    'vivir|live|en||',
    'mirar|look at|o||',
    'necesitar|need|o||',
    'usar|use|o||',
    'trabajar|work|n||',
    'comprar|buy|o||',
    'leer|read|o||leí,leíste,leyó,leímos,leyeron',
    'escribir|write|o||',
    'escuchar|listen to|o||',
    'pedir|ask for|o|e>i|e>i',
    'volver|come back|a|o>ue|',
    'dormir|sleep|n|o>ue|o>u',
    'jugar|play|a|u>ue|',
    'abrir|open|o||',
    'cerrar|close|o|e>ie|',
    'empezar|start|o|e>ie|',
    'terminar|finish|o||',
    'entender|understand|o|e>ie|',
    'conocer|know (a person, a place)|o|zc|',
    'llamar|call|o||',
    'esperar|wait for|o||',
    'seguir|follow|o|sigo,sigues,sigue,seguimos,siguen|e>i',
    'sentir|feel|o|e>ie|e>i',
    'dejar|leave, let|o||',
    'recordar|remember|o|o>ue|',
    'olvidar|forget|o||',
    'aprender|learn|o||',
    'enseñar|teach|o||',
    'estudiar|study|o||',
    'cocinar|cook|o||',
    'caminar|walk|n||',
    'correr|run|n||',
    'viajar|travel|a||',
    'conducir|drive|o|zc|conduje,condujiste,condujo,condujimos,condujeron',
    'pagar|pay|o||',
    'vender|sell|o||',
    'ayudar|help|o||',
    'buscar|look for|o||',
    'tomar|take|o||',
    'traer|bring|o|traigo,traes,trae,traemos,traen|traje,trajiste,trajo,trajimos,trajeron',
    'mandar|send|o||',
    'cantar|sing|o||',
    'bailar|dance|n||',
    'nadar|swim|n||',
    'amar|love|o||',
    'llorar|cry|n||',
    'morir|die|n|o>ue|o>u',
    'nacer|be born|n|zc|',
    'cambiar|change|o||',
    'escoger|choose|o||',
    'lavar|wash|o||',
    'limpiar|clean|o||',
    'cortar|cut|o||',
    'ganar|win|o||',
    'perder|lose|o|e>ie|',
    'luchar|fight|con||',
    'proteger|protect|o||',
    'volar|fly|n|o>ue|',
    'saltar|jump|n||',
    'tocar|touch|o||',
    'levantar|lift|o||',
    'vestir|dress|o|e>i|e>i',
    'preguntar|ask (a question)|o||',
    'responder|answer|o||',
    'contar|count, tell|o|o>ue|',
    'mostrar|show|o|o>ue|',
    'romper|break|o||',
    'construir|build|o|construyo,construyes,construye,construimos,construyen|construí,construiste,construyó,construimos,construyeron',
    'cruzar|cross|o||',
    'lanzar|throw|o||',
    'caer|fall|en|caigo,caes,cae,caemos,caen|caí,caíste,cayó,caímos,cayeron',
    'subir|go up|a||',
    'bajar|go down|de||',
    'entrar|enter|en||',
    'descansar|rest|n||',
    'visitar|visit|o||',
    'preparar|prepare|o||',
    'oír|hear|o|oigo,oyes,oye,oímos,oyen|oí,oíste,oyó,oímos,oyeron',
    'cuidar|take care of|o||'
  ];
  var verbs = verbLines.map(function (l) {
    var a = split(l);
    return { w: a[0], r: '', ro: '', en: a[1], ob: a[2], pr: a[3] || '', pa: a[4] || '' };
  });

  /* ----- conjugation ----- */
  function sc(stem, code) {
    var m = code.split('>'), i = stem.lastIndexOf(m[0]);
    return i < 0 ? stem : stem.slice(0, i) + m[1] + stem.slice(i + m[0].length);
  }
  var EP = { ar: ['o', 'as', 'a', 'amos', 'an'], er: ['o', 'es', 'e', 'emos', 'en'], ir: ['o', 'es', 'e', 'imos', 'en'] };
  var EA = ['é', 'aste', 'ó', 'amos', 'aron'], EE = ['í', 'iste', 'ió', 'imos', 'ieron'];
  function pres(v, p) {
    if (v.pr.indexOf(',') > 0) return v.pr.split(',')[p];
    var t = v.w.slice(-2), st = v.w.slice(0, -2), e = EP[t][p];
    if (v.pr === 'zc') { return p === 0 ? st.slice(0, -1) + 'zco' : st + e; }
    if (v.pr && p !== 3) st = sc(st, v.pr);
    if (p === 0 && t !== 'ar' && /g$/.test(st)) return st.slice(0, -1) + 'jo';
    return st + e;
  }
  function past(v, p) {
    if (v.pa.indexOf(',') > 0) return v.pa.split(',')[p];
    var t = v.w.slice(-2), st = v.w.slice(0, -2);
    if (t === 'ar') {
      if (p === 0) { if (/c$/.test(st)) st = st.slice(0, -1) + 'qu'; else if (/g$/.test(st)) st += 'u'; else if (/z$/.test(st)) st = st.slice(0, -1) + 'c'; }
      return st + EA[p];
    }
    if (v.pa && (p === 2 || p === 4)) st = sc(st, v.pa);
    return st + EE[p];
  }
  var WANT = ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'];
  var CAN = ['puedo', 'puedes', 'puede', 'podemos', 'pueden'];
  var SER = ['soy', 'eres', 'es', 'somos', 'son'];

  /* ----- subjects: word | English | person (0 yo, 1 tú, 2 él/ella/usted/it, 3 nosotros, 4 ellos/ustedes) | gender ----- */
  var subjectLines = [
    'yo|I|0|', 'tú|you|1|', 'él|he|2|m', 'ella|she|2|f', 'usted|you (formal)|2|', 'nosotros|we|3|m', 'ellos|they (men, mixed)|4|m', 'ellas|they (women)|4|f', 'ustedes|you all|4|',
    'quién|who|2|q', 'esto|this|2|', 'eso|that|2|', 'aquello|that over there|2|', 'alguien|someone|2|', 'la gente|people|2|f',
    'la persona|person|2|f', 'el hombre|man|2|m', 'la mujer|woman|2|f', 'el niño|boy, child|2|m', 'la niña|girl|2|f', 'el bebé|baby|2|m',
    'la madre|mother|2|f', 'el padre|father|2|m', 'el hermano|brother|2|m', 'la hermana|sister|2|f', 'el abuelo|grandfather|2|m', 'la abuela|grandmother|2|f',
    'el esposo|husband|2|m', 'la esposa|wife|2|f', 'la familia|family|2|f', 'el amigo|friend (male)|2|m', 'la amiga|friend (female)|2|f',
    'el maestro|teacher (male)|2|m', 'la maestra|teacher (female)|2|f', 'el estudiante|student|2|m', 'el médico|doctor|2|m', 'la enfermera|nurse|2|f',
    'el vendedor|seller, clerk|2|m', 'el cliente|customer|2|m', 'el jefe|boss|2|m', 'el policía|police officer|2|m', 'el conductor|driver|2|m',
    'el cocinero|cook, chef|2|m', 'el cantante|singer|2|m', 'el jugador|player|2|m', 'el vecino|neighbor|2|m', 'el extranjero|foreigner|2|m',
    'el rey|king|2|m', 'la reina|queen|2|f', 'el príncipe|prince|2|m', 'la princesa|princess|2|f', 'el héroe|hero|2|m', 'el guerrero|warrior|2|m',
    'el mago|wizard|2|m', 'la bruja|witch|2|f', 'el caballero|knight|2|m', 'el ladrón|thief|2|m', 'el enemigo|enemy|2|m', 'el aliado|ally|2|m', 'el dios|god|2|m',
    'el campesino|villager, farmer|2|m', 'el comerciante|merchant|2|m', 'el fantasma|ghost|2|m', 'el ogro|ogre|2|m', 'el monstruo|monster|2|m', 'el dragón|dragon|2|m',
    'el perro|dog|2|m', 'el gato|cat|2|m', 'el pájaro|bird|2|m', 'el caballo|horse|2|m', 'la vaca|cow|2|f', 'el cerdo|pig|2|m', 'la oveja|sheep|2|f',
    'el ratón|mouse|2|m', 'el lobo|wolf|2|m', 'el oso|bear|2|m', 'el conejo|rabbit|2|m', 'el mono|monkey|2|m', 'el elefante|elephant|2|m', 'el pez|fish|2|m', 'el animal|animal|2|m',
    'los niños|the children|4|m', 'los amigos|the friends|4|m',
    'la lluvia|rain|2|f', 'el viento|wind|2|m', 'la nieve|snow|2|f', 'el sol|sun|2|m', 'la luna|moon|2|f', 'la estrella|star|2|f', 'la nube|cloud|2|f', 'el fuego|fire|2|m',
    'la mamá|mom|2|f', 'el papá|dad|2|m', 'el tío|uncle|2|m', 'la tía|aunt|2|f', 'el pueblo|the town folk|2|m', 'el soldado|soldier|2|m', 'el pirata|pirate|2|m', 'el artista|artist|2|m', 'el elfo|elf|2|m'
  ];
  var subjects = subjectLines.map(function (l) {
    var a = split(l);
    return { w: a[0], r: '', ro: '', en: a[1], p: +a[2], g: a[3] === 'q' ? '' : a[3], q: a[3] === 'q' };
  });

  /* ----- objects: word | English | gender | number ----- */
  var objectLines = [
    'el agua|water|f|s', 'la comida|food|f|s', 'la bebida|drink|f|s', 'el pan|bread|m|s', 'la carne|meat|f|s', 'el pescado|fish (food)|m|s', 'la fruta|fruit|f|s', 'la manzana|apple|f|s',
    'el huevo|egg|m|s', 'la leche|milk|f|s', 'el café|coffee|m|s', 'el té|tea|m|s', 'la sopa|soup|f|s', 'el arroz|rice|m|s', 'la sal|salt|f|s', 'el queso|cheese|m|s',
    'el pollo|chicken|m|s', 'la verdura|vegetable|f|s', 'el libro|book|m|s', 'la carta|letter|f|s', 'el periódico|newspaper|m|s', 'el cuaderno|notebook|m|s', 'el lápiz|pencil|m|s',
    'el papel|paper|m|s', 'la bolsa|bag|f|s', 'la cartera|wallet|f|s', 'la llave|key|f|s', 'los zapatos|shoes|m|p', 'la ropa|clothes|f|s', 
    'el reloj|watch, clock|m|s', 'el teléfono|phone|m|s', 'la computadora|computer|f|s', 'la televisión|television|f|s', 'la foto|photo|f|s', 'la película|movie|f|s', 'la música|music|f|s',
    'la canción|song|f|s', 'el juego|game|m|s', 'el coche|car|m|s', 'el tren|train|m|s', 'el autobús|bus|m|s', 'la bicicleta|bicycle|f|s', 'el boleto|ticket|m|s',
    'el dinero|money|m|s', 'la casa|house|f|s', 'la habitación|room|f|s', 'la escuela|school|f|s', 'la tienda|shop|f|s', 'la estación|station|f|s', 'el camino|road, way|m|s',
    'la ciudad|city|f|s', 'el país|country|m|s', 'la montaña|mountain|f|s', 'el mar|sea|m|s', 'el río|river|m|s', 'la flor|flower|f|s', 'el árbol|tree|m|s', 'el cielo|sky|m|s',
    'el nombre|name|m|s', 'la palabra|word|f|s', 'el español|Spanish|m|s', 'el inglés|English|m|s', 'el trabajo|work, job|m|s', 'la tarea|homework|f|s', 'el examen|exam|m|s',
    'el problema|problem|m|s', 'la pregunta|question|f|s', 'la respuesta|answer|f|s', 'la historia|story|f|s', 'el sueño|dream|m|s', 'el tiempo|time|m|s', 'el día|day|m|s',
    'la mañana|morning|f|s', 'la noche|night|f|s', 'la espada|sword|f|s', 'la magia|magic|f|s', 'la medicina|medicine|f|s', 'el mapa|map|m|s', 'la puerta|door|f|s', 'la ventana|window|f|s',
    'la silla|chair|f|s', 'la mesa|table|f|s', 'la cama|bed|f|s', 'el baño|bathroom, bath|m|s', 'la fuerza|strength|f|s', 'el corazón|heart|m|s', 'la mano|hand|f|s',
    'el ojo|eye|m|s', 'la cabeza|head|f|s', 'el almuerzo|lunch|m|s', 'la cena|dinner|f|s', 'el desayuno|breakfast|m|s', 'el azúcar|sugar|m|s', 'el plato|plate|m|s', 'el vaso|glass|m|s',
    'el tesoro|treasure|m|s', 'el castillo|castle|m|s', 'el bosque|forest|m|s', 'el barco|boat|m|s', 'la luz|light|f|s'
  ];
  var objects = objectLines.map(function (l) {
    var a = split(l);
    return { w: a[0], r: '', ro: '', en: a[1], g: a[2], n: a[3] };
  });

  /* ----- helpers: word | English | example | example English ----- */
  var helperLines = [
    'el|the (masculine)|el perro|the dog', 'la|the (feminine)|la casa|the house', 'los|the (masculine, many)|los perros|the dogs', 'las|the (feminine, many)|las casas|the houses',
    'un|a (masculine)|un libro|a book', 'una|a (feminine)|una casa|a house',
    'y|and|pan y agua|bread and water', 'o|or|¿Café o té?|Coffee or tea?', 'pero|but|Quiero ir, pero no puedo.|I want to go, but I can’t.',
    'porque|because|No voy porque estoy en casa.|I don’t go because I am at home.', 'que|that, than|Creo que sí.|I think so.', 'si|if|Si quieres, vamos.|If you want, let’s go.',
    'cuando|when|Cuando como, bebo agua.|When I eat, I drink water.',
    'no|no, not|No quiero.|I don’t want to.', 'sí|yes|Sí, quiero.|Yes, I want to.', 'nunca|never|Nunca como carne.|I never eat meat.', 'siempre|always|Siempre bebo agua.|I always drink water.',
    'también|also, too|Yo también.|Me too.', 'tampoco|neither, either|Yo tampoco.|Me neither.',
    'muy|very|muy bien|very well', 'mucho|a lot|Como mucho.|I eat a lot.', 'poco|a little|Bebo poco.|I drink little.', 'más|more|más agua|more water', 'menos|less|menos pan|less bread',
    'ya|already|Ya voy.|I’m coming.', 'todavía|still, yet|Todavía no.|Not yet.', 'ahora|now|Ahora voy.|I go now.', 'hoy|today|Hoy trabajo.|Today I work.',
    'mañana|tomorrow|Mañana voy.|Tomorrow I go.', 'ayer|yesterday|Ayer comí pan.|Yesterday I ate bread.', 'aquí|here|Estoy aquí.|I am here.', 'allí|there|Está allí.|It is there.',
    'con|with|Voy con mi amigo.|I go with my friend.', 'sin|without|café sin azúcar|coffee without sugar', 'de|of, from|el libro de mi madre|my mother’s book', 'a|to, at|Voy a la casa.|I go to the house.',
    'en|in, on, at|Estoy en casa.|I am at home.', 'para|for, in order to|Esto es para ti.|This is for you.', 'por|for, through, because of|Gracias por el agua.|Thanks for the water.',
    'desde|since, from|desde ayer|since yesterday', 'hasta|until, up to|hasta mañana|until tomorrow', 'entre|between|entre tú y yo|between you and me', 'sobre|on top of, about|El libro está sobre la mesa.|The book is on the table.',
    'mi|my|mi casa|my house', 'tu|your|tu casa|your house', 'su|his, her, their, your (formal)|su casa|his, her or their house', 'nuestro|our|nuestro perro|our dog',
    'este|this|este libro|this book', 'ese|that|ese libro|that book',
    'qué|what|¿Qué es esto?|What is this?', 'quién|who|¿Quién es?|Who is it?', 'cuándo|when|¿Cuándo vas?|When do you go?', 'dónde|where|¿Dónde está?|Where is it?',
    'cómo|how|¿Cómo estás?|How are you?', 'por qué|why|¿Por qué no?|Why not?', 'cuánto|how much|¿Cuánto es?|How much is it?', 'cuál|which|¿Cuál quieres?|Which one do you want?',
    'es|is|Es mi amigo.|He is my friend.', 'está|is (place, mood)|Está en casa.|He is at home.', 'hay|there is, there are|Hay agua.|There is water.',
    'tengo|I have|Tengo un perro.|I have a dog.', 'tengo que|I have to|Tengo que ir.|I have to go.', 'puedo|I can|Puedo ayudar.|I can help.', 'quiero|I want|Quiero agua.|I want water.',
    'debo|I must, I should|Debo trabajar.|I must work.', 'voy a|I am going to|Voy a comer.|I am going to eat.', 'vamos a|let’s, we are going to|Vamos a correr.|Let’s run.',
    'gracias|thank you|Gracias, amigo.|Thank you, friend.', 'por favor|please|Agua, por favor.|Water, please.', 'perdón|sorry, excuse me|Perdón, señor.|Excuse me, sir.',
    'hola|hello|¡Hola, amigo!|Hello, friend!', 'adiós|goodbye|¡Adiós, amigo!|Goodbye, friend!', 'buenos días|good morning|¡Buenos días!|Good morning!', 'buenas noches|good night, good evening|¡Buenas noches!|Good night!',
    'de nada|you’re welcome|Gracias. De nada.|Thanks. You’re welcome.', 'lo siento|I’m sorry|Lo siento mucho.|I’m very sorry.',
    'bien|well, fine|Estoy bien.|I am fine.', 'mal|badly, bad|Estoy mal.|I am not well.', 'nada|nothing|No quiero nada.|I want nothing.', 'algo|something|Quiero algo.|I want something.',
    'todo|everything, all|Todo está bien.|Everything is fine.', 'otro|another, other|otro libro|another book', 'solo|only, alone|solo agua|only water', 'juntos|together|Vamos juntos.|Let’s go together.',
    'rápido|fast, quickly|Corro rápido.|I run fast.', 'otra vez|again|Otra vez, por favor.|Again, please.', 'después|after, later|Después como.|Later I eat.', 'antes|before|antes de comer|before eating',
    'entonces|then, so|Entonces vamos.|Then let’s go.', 'así que|so|No quiero, así que no voy.|I don’t want to, so I don’t go.', 'aunque|although|Aunque no quiero, voy.|Although I don’t want to, I go.',
    'mientras|while|Canto mientras camino.|I sing while I walk.', 'quizás|maybe|Quizás voy.|Maybe I will go.',
    'al|to the (a + el)|Voy al río.|I go to the river.', 'del|of the, from the (de + el)|el libro del niño|the boy’s book', 'me gusta|I like it|Me gusta el café.|I like coffee.',
    'soy|I am|Soy estudiante.|I am a student.', 'estoy|I am (place, mood)|Estoy en casa.|I am at home.', 'necesito|I need|Necesito agua.|I need water.', 'puedes|can you|¿Puedes ayudar?|Can you help?'
  ];
  var helpers = helperLines.map(function (l) {
    var a = split(l);
    return { w: a[0], r: '', ro: '', en: a[1], ex: [a[2], '', a[3]] };
  });

  /* ----- letters ----- */
  var letters = [
    { name: 'Special letters', rows: [
      [['á', 'a (stress)'], ['é', 'e (stress)'], ['í', 'ee (stress)'], ['ó', 'o (stress)'], ['ú', 'oo (stress)'], ['ü', 'w, in güe güi']],
      [['ñ', 'ny'], ['¿', 'question starts'], ['¡', 'shout starts'], null, null, null]
    ] },
    { name: 'Sounds', rows: [
      [['ll', 'y (yes)'], ['rr', 'rolled r'], ['ch', 'ch (chair)'], ['j', 'h (strong)'], ['h', 'silent'], ['z', 's (sun)']],
      [['gue', 'geh'], ['gui', 'gee'], ['que', 'keh'], ['qui', 'kee'], ['ce', 'seh'], ['ci', 'see']],
      [['ge', 'heh'], ['gi', 'hee'], ['ca', 'ka'], ['co', 'ko'], ['cu', 'koo'], ['ga', 'ga']]
    ] }
  ];

  /* ----- lessons ----- */
  function B(w, g) { return [w, '', g || '']; }
  var lessons = [
    { t: 'The order of a sentence', intro: ['Spanish builds a sentence the same way English does: who, then the action, then the thing. “Yo bebo agua” is “I drink water”.'],
      points: ['Order: subject, verb, object.', 'The verb changes for each person (yo bebo, tú bebes). Because of that, Spanish often drops the subject: “Bebo agua” is also right.', 'In this course we keep the subject so you can see how the verb matches it.', 'A question starts with ¿ and ends with ?. A shout starts with ¡ and ends with !.'],
      ex: [{ s: [B('Yo', 'I'), B('bebo', 'drink'), B('agua', 'water')], en: 'I drink water.', say: 'Yo bebo agua' }, { s: [B('Bebo', 'I drink'), B('agua', 'water')], en: 'Same thing, without “yo”.', say: 'Bebo agua' }] },
    { t: 'El and la: every noun has a gender', intro: ['Every Spanish noun is masculine or feminine. The little word before it (the article) shows which one. Learn the noun with its article.'],
      points: ['Masculine: el (the), un (a). Feminine: la (the), una (a).', 'Many (not all) nouns ending in -o are masculine and in -a are feminine. el libro, la casa. But el día, el mapa, la mano break the rule, so learn each with its article.', 'More than one: add -s and use los / las. los libros, las casas.', 'el agua is feminine, but it takes el because it sounds smoother. It is still “la” in meaning.', 'a + el becomes al. de + el becomes del. Voy al río. El libro del niño.'],
      ex: [{ s: [B('el perro', 'the dog'), B('la casa', 'the house')], en: 'el for masculine, la for feminine.' }, { s: [B('Voy', 'I go'), B('al río', 'to the river')], en: 'I go to the river. (a + el = al)', say: 'Voy al río' }] },
    { t: 'Present tense endings', intro: ['Spanish verbs end in -ar, -er or -ir. Cut that ending off and add a new one for each person.'],
      points: ['-ar (hablar): hablo, hablas, habla, hablamos, hablan.', '-er (comer): como, comes, come, comemos, comen.', '-ir (vivir): vivo, vives, vive, vivimos, viven.', 'él, ella and usted all use the same form (habla). ellos, ellas and ustedes all use the -n form (hablan).', 'In Spain there is also vosotros (habláis). Latin America uses ustedes instead, so we skip it.'],
      ex: [{ s: [B('Yo', 'I'), B('hablo', 'speak')], en: 'I speak.', say: 'Yo hablo' }, { s: [B('Tú', 'you'), B('comes', 'eat')], en: 'You eat.', say: 'Tú comes' }, { s: [B('Nosotros', 'we'), B('vivimos', 'live')], en: 'We live.', say: 'Nosotros vivimos' }, { s: [B('Ellos', 'they'), B('hablan', 'speak')], en: 'They speak.', say: 'Ellos hablan' }] },
    { t: 'Ser and estar: two ways to say “be”', intro: ['Spanish has two verbs for “to be”. Ser is for what something is. Estar is for where it is and how it is right now.'],
      points: ['ser: soy, eres, es, somos, son.', 'estar: estoy, estás, está, estamos, están.', 'Use ser for who or what: jobs, names, family. Yo soy estudiante.', 'Use estar for place and mood: El gato está en la casa. Estoy bien.', 'Quick tip: “where” uses estar. “What is it” uses ser.'],
      ex: [{ s: [B('Yo', 'I'), B('soy', 'am'), B('estudiante', 'student')], en: 'I am a student.', say: 'Yo soy estudiante' }, { s: [B('El gato', 'the cat'), B('está', 'is'), B('en', 'in'), B('la casa', 'the house')], en: 'The cat is in the house.', say: 'El gato está en la casa' }] },
    { t: 'Odd verbs: the “boot” and the yo-forms', intro: ['Some very common verbs change their middle vowel. They change for yo, tú, él and ellos, but not for nosotros. That shape looks like a boot.'],
      points: ['querer: quiero, quieres, quiere, queremos, quieren (e becomes ie).', 'poder: puedo, puedes, puede, podemos, pueden (o becomes ue).', 'tener: tengo, tienes, tiene, tenemos, tienen.', 'ir: voy, vas, va, vamos, van. Totally its own shape.', 'Some change only in yo: hago, pongo, salgo, veo, doy, sé.', 'Make your own knows all of these for you. Just watch how the verb changes.'],
      ex: [{ s: [B('Yo', 'I'), B('quiero', 'want'), B('agua', 'water')], en: 'I want water.', say: 'Yo quiero agua' }, { s: [B('Nosotros', 'we'), B('queremos', 'want'), B('agua', 'water')], en: 'We want water. (no change for nosotros)', say: 'Nosotros queremos agua' }] },
    { t: 'Going to, want to, can, please', intro: ['To say a bigger idea, use a helper verb and keep the second verb in its dictionary form (the infinitive).'],
      points: ['ir a + verb = going to do it. Voy a comer.', 'querer + verb = want to. Quiero beber agua.', 'poder + verb = can. Puedo ayudar.', 'Vamos a + verb = let’s. Vamos a correr.', '¿Puedes + verb, por favor? = Please do it. It is the safe polite way to ask.'],
      ex: [{ s: [B('Voy a', 'I am going to'), B('comer', 'eat')], en: 'I am going to eat.', say: 'Voy a comer' }, { s: [B('Quiero', 'I want'), B('beber', 'to drink'), B('agua', 'water')], en: 'I want to drink water.', say: 'Quiero beber agua' }, { s: [B('¿Puedes', 'can you'), B('abrir', 'open'), B('la puerta', 'the door'), B('por favor?', 'please')], en: 'Can you open the door, please?', say: '¿Puedes abrir la puerta, por favor?' }] },
    { t: 'No, nunca, and questions', intro: ['To say not, put no right before the verb. To say never, use nunca. Questions use ¿ and ? and special question words.'],
      points: ['No + verb: Yo no como carne.', 'nunca = never: Nunca como carne. Spanish also allows a double no: No como carne nunca.', 'A yes-or-no question is the same words, with ¿ ? and a rising voice: ¿Tú comes pan?', 'Question words have an accent: ¿Qué? what. ¿Dónde? where. ¿Quién? who. ¿Cuándo? when. ¿Cómo? how. ¿Por qué? why.', 'Question word first, then the verb: ¿Dónde está el gato?'],
      ex: [{ s: [B('Yo', 'I'), B('no', 'not'), B('como', 'eat'), B('carne', 'meat')], en: 'I do not eat meat.', say: 'Yo no como carne' }, { s: [B('¿Dónde', 'where'), B('está', 'is'), B('el gato?', 'the cat')], en: 'Where is the cat?', say: '¿Dónde está el gato?' }] },
    { t: 'The past, and joining sentences', intro: ['The simple past (pretérito) says what happened and is finished. The endings are new, and ser and ir share the same past.'],
      points: ['-ar (hablar): hablé, hablaste, habló, hablamos, hablaron.', '-er and -ir (comer): comí, comiste, comió, comimos, comieron.', 'ser and ir: fui, fuiste, fue, fuimos, fueron.', 'Link words: y = and. pero = but. porque = because. o = or. así que = so.', 'Put the link word between two short sentences: Como pan y bebo agua.'],
      ex: [{ s: [B('Yo', 'I'), B('comí', 'ate'), B('pan', 'bread')], en: 'I ate bread.', say: 'Yo comí pan' }, { s: [B('Yo no voy', 'I am not going'), B('porque', 'because'), B('estoy', 'I am'), B('en casa', 'at home')], en: 'I am not going because I am at home.', say: 'Yo no voy porque estoy en casa' }] }
  ];

  /* ----- practice sentences: piece|meaning ----- */
  function T(a) { return a.map(function (x) { var p = x.split('|'); return [p[0], '', p[1] || '']; }); }
  var sentences = [
    ['I drink water.', ['Yo|I', 'bebo|drink', 'agua|water']],
    ['She eats bread.', ['Ella|she', 'come|eats', 'pan|bread']],
    ['The dog sleeps.', ['El perro|the dog', 'duerme|sleeps']],
    ['I am a student.', ['Yo|I', 'soy|am', 'estudiante|student']],
    ['You have a book.', ['Tú|you', 'tienes|have', 'un libro|a book']],
    ['My mother cooks.', ['Mi madre|my mother', 'cocina|cooks']],
    ['We go to the school.', ['Nosotros|we', 'vamos|go', 'a la escuela|to the school']],
    ['I do not eat meat.', ['Yo|I', 'no|not', 'como|eat', 'carne|meat']],
    ['Where is the cat?', ['¿Dónde|where', 'está|is', 'el gato?|the cat']],
    ['The boy reads a book.', ['El niño|the boy', 'lee|reads', 'un libro|a book']],
    ['My friend bought a car.', ['Mi amigo|my friend', 'compró|bought', 'un coche|a car']],
    ['I want to drink coffee.', ['Quiero|I want', 'beber|to drink', 'café|coffee']],
    ['Let’s run together.', ['Vamos a|let’s', 'correr|run', 'juntos|together']],
    ['What do you want to eat?', ['¿Qué|what', 'quieres|you want', 'comer?|to eat']],
    ['They never sleep here.', ['Ellos|they', 'nunca|never', 'duermen|sleep', 'aquí|here']],
    ['Tomorrow I am going to work.', ['Mañana|tomorrow', 'voy a|I am going to', 'trabajar|work']],
    ['The teacher writes a letter.', ['La maestra|the teacher', 'escribe|writes', 'una carta|a letter']],
    ['Yesterday I saw the movie.', ['Ayer|yesterday', 'yo|I', 'vi|saw', 'la película|the movie']],
    ['The hero fights with the dragon.', ['El héroe|the hero', 'lucha|fights', 'con el dragón|with the dragon']],
    ['You all can open the door.', ['Ustedes|you all', 'pueden|can', 'abrir|open', 'la puerta|the door']],
    ['I am in the house.', ['Yo|I', 'estoy|am', 'en la casa|in the house']],
    ['Can you close the window, please?', ['¿Puedes|can you', 'cerrar|close', 'la ventana|the window', 'por favor?|please']],
    ['I eat bread and drink water.', ['Como pan|I eat bread', 'y|and', 'bebo agua|drink water']],
    ['The king has a sword and a horse.', ['El rey|the king', 'tiene|has', 'una espada|a sword', 'y|and', 'un caballo|a horse']]
  ].map(function (s) {
    var say = s[1].map(function (x) { return x.split('|')[0]; }).join(' ');
    return { en: s[0], t: T(s[1]), say: say + (/[?!]$/.test(say) ? '' : '.') };
  });

  /* ----- builders ----- */
  var FORMS = ['Now', 'Not', 'Past', 'Want to', "Let's", 'Please', 'Can'];
  var PREP = { a: 'to', en: 'in', de: 'of, about', con: 'with' };
  function cap(s) { return s.replace(/^([¿¡]?)([a-záéíóúñ])/, function (m, a, b) { return a + b.toUpperCase(); }); }
  function objItems(Vb, O) {
    var ob = Vb.ob;
    if (ob === 'n') return [];
    if (ob === 'o') return [[O.w, O.en]];
    if ((ob === 'a' || ob === 'de') && /^el /.test(O.w)) return [[(ob === 'a' ? 'al ' : 'del ') + O.w.slice(3), PREP[ob] + ' ' + O.en]];
    return [[ob, PREP[ob]], [O.w, O.en]];
  }
  function finish(items, q, needs) {
    var parts = items.map(function (x) { return [x[0], '', x[1]]; });
    if (q) { parts[0][0] = '¿' + parts[0][0]; parts[parts.length - 1][0] += '?'; }
    parts[0][0] = cap(parts[0][0]);
    var text = parts.map(function (p) { return p[0]; }).join(' ');
    return { parts: parts, rom: '', text: text, needsObj: needs };
  }
  function make(S, O, Vb, f) {
    var p = S.p, items = [], needs = Vb.ob !== 'n', obj = objItems(Vb, O), q = false;
    if (f === 4) {
      items = [['Vamos a', 'let’s'], [Vb.w, Vb.en]].concat(obj);
      return finish(items, false, needs);
    }
    if (f === 5) {
      items = [['puedes', 'can you'], [Vb.w, Vb.en]].concat(obj);
      items[items.length - 1] = [items[items.length - 1][0] + ',', items[items.length - 1][1]];
      items.push(['por favor', 'please']);
      return finish(items, true, needs);
    }
    items.push([S.w, S.en]); q = S.q;
    if (f === 0) items.push([pres(Vb, p), Vb.en]);
    else if (f === 1) items.push(['no', 'not'], [pres(Vb, p), Vb.en]);
    else if (f === 2) items.push([past(Vb, p), Vb.en + ' (past)']);
    else if (f === 3) items.push([WANT[p], 'want'], [Vb.w, Vb.en]);
    else items.push([CAN[p], 'can'], [Vb.w, Vb.en]);
    return finish(items.concat(obj), q, needs);
  }
  function demo(set, w) {
    var i;
    if (set === 'verbs') {
      var ps = [['Yo', '', 'I']];
      ps.push([pres(w, 0), '', w.en]);
      if (w.ob !== 'n') { if (w.ob !== 'o') ps.push([w.ob, '', PREP[w.ob]]); ps.push(['…', '', 'something']); }
      var all = []; for (i = 0; i < 5; i++) all.push(pres(w, i));
      return { parts: ps, en: w.w + ': ' + ['yo', 'tú', 'él', 'nosotros', 'ellos'].map(function (x, k) { return x + ' ' + all[k]; }).join(', ') + '.' };
    }
    if (set === 'objects') {
      if (w.n === 'p') return { parts: [['Estos', '', 'these'], ['son', '', 'are'], [w.w, '', w.en]], en: 'These are ' + w.en + '.' };
      return { parts: [['Esto', '', 'this'], ['es', '', 'is'], [w.w, '', w.en]], en: 'This is ' + w.en + '.' };
    }
    if (set === 'subjects') {
      if (w.q) return { parts: [['¿Quién', '', 'who'], ['es', '', 'is'], ['estudiante?', '', 'a student']], en: 'Who is a student?' };
      var pl = w.p === 4 || w.p === 3, be = w.p === 0 ? 'am' : (pl || w.p === 1 || /^you/.test(w.en)) ? 'are' : 'is';
      return { parts: [[cap(w.w), '', w.en], [SER[w.p], '', be], [pl ? 'estudiantes' : 'estudiante', '', pl ? 'students' : 'student']], en: w.en + ' ' + be + ' ' + (pl ? '' : 'a ') + (pl ? 'students' : 'student') + '. (ser matches the subject)' };
    }
    if (w.ex && w.ex[0] && w.ex[0] !== w.w) return { parts: [[w.ex[0], '', '']], en: w.ex[2] };
    return null;
  }

  V.course.add({
    id: 'es', name: 'Spanish', tts: 'es-ES', noRead: true, letters: letters, lessons: lessons, sentences: sentences, forms: FORMS, make: make, demo: demo,
    sets: { verbs: verbs, objects: objects, subjects: subjects, helpers: helpers }
  });
})();
