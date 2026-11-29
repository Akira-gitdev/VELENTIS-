/* VELENTIS Word course: Arabic (Modern Standard Arabic) pack.
   100 verbs (with full conjugation tables), 100 objects, 100 subjects, 100 helper words,
   the 28 letters and the short vowels, lessons and practice sentences. Most used words come first. */
(function () {
  'use strict';
  var V = window.Velentis; if (!V || !V.course) return;

  function lines(s) { return s.split('\n'); }

  /* ----- verbs: en|w|r|ro|present 3m|object|stem before ت/نا|past 3f|past 3p|present 1s|present 3p ----- */
  var VT = [
    'be|كان|كَانَ|kaana|يكون|n|كن',
    'own, have|ملك|مَلَكَ|malaka|يملك|o',
    'go|ذهب|ذَهَبَ|dhahaba|يذهب|إلى',
    'do|فعل|فَعَلَ|fa\'ala|يفعل|o',
    'say|قال|قَالَ|qaala|يقول|o|قل',
    'want|أراد|أَرَادَ|araada|يريد|o|أرد',
    'can, be able|استطاع|اسْتَطَاعَ|istataa\'a|يستطيع|o|استطع',
    'see|رأى|رَأَى|ra\'aa|يرى|o|رأي|رأت|رأوا',
    'eat|أكل|أَكَلَ|akala|يأكل|o||||آكل',
    'drink|شرب|شَرِبَ|shariba|يشرب|o',
    'come|جاء|جَاءَ|jaa\'a|يجيء|إلى|جئ|جاءت|جاؤوا||يجيئون',
    'know|عرف|عَرَفَ|\'arafa|يعرف|o',
    'give|أعطى|أَعْطَى|a\'taa|يعطي|o|أعطي|أعطت|أعطوا',
    'take|أخذ|أَخَذَ|akhadha|يأخذ|o||||آخذ',
    'put|وضع|وَضَعَ|wada\'a|يضع|o',
    'sit|جلس|جَلَسَ|jalasa|يجلس|n',
    'stand|وقف|وَقَفَ|waqafa|يقف|n',
    'walk|مشى|مَشَى|mashaa|يمشي|n|مشي|مشت|مشوا',
    'run|ركض|رَكَضَ|rakada|يركض|n',
    'read|قرأ|قَرَأَ|qara\'a|يقرأ|o||| قرؤوا||يقرؤون',
    'write|كتب|كَتَبَ|kataba|يكتب|o',
    'hear|سمع|سَمِعَ|sami\'a|يسمع|o',
    'speak|تكلم|تَكَلَّمَ|takallama|يتكلم|n',
    'understand|فهم|فَهِمَ|fahima|يفهم|o',
    'love, like|أحب|أَحَبَّ|ahabba|يحب|o|أحبب',
    'need|احتاج|احْتَاجَ|ihtaaja|يحتاج|إلى|احتج',
    'think|فكر|فَكَّرَ|fakkara|يفكر|في',
    'forget|نسي|نَسِيَ|nasiya|ينسى|o|نسي|نسيت|نسوا',
    'remember|تذكر|تَذَكَّرَ|tadhakkara|يتذكر|o',
    'open|فتح|فَتَحَ|fataha|يفتح|o',
    'close|أغلق|أَغْلَقَ|aghlaqa|يغلق|o',
    'start|بدأ|بَدَأَ|bada\'a|يبدأ|o|||بدؤوا||يبدؤون',
    'finish|انتهى|انْتَهَى|intahaa|ينتهي|n|انتهي|انتهت|انتهوا',
    'buy|اشترى|اشْتَرَى|ishtaraa|يشتري|o|اشتري|اشترت|اشتروا',
    'sell|باع|بَاعَ|baa\'a|يبيع|o|بع',
    'pay|دفع|دَفَعَ|dafa\'a|يدفع|o',
    'work|عمل|عَمِلَ|\'amila|يعمل|n',
    'study|درس|دَرَسَ|darasa|يدرس|o',
    'learn|تعلم|تَعَلَّمَ|ta\'allama|يتعلم|o',
    'sleep|نام|نَامَ|naama|ينام|n|نم',
    'wake up|استيقظ|اسْتَيْقَظَ|istayqaza|يستيقظ|n',
    'be alive, live|عاش|عَاشَ|\'aasha|يعيش|n|عش',
    'live in a place|سكن|سَكَنَ|sakana|يسكن|في',
    'die|مات|مَاتَ|maata|يموت|n|مت',
    'listen|استمع|اسْتَمَعَ|istama\'a|يستمع|إلى',
    'look|نظر|نَظَرَ|nazara|ينظر|إلى',
    'watch|شاهد|شَاهَدَ|shaahada|يشاهد|o',
    'ask|سأل|سَأَلَ|sa\'ala|يسأل|o',
    'answer|أجاب|أَجَابَ|ajaaba|يجيب|o|أجب',
    'enter|دخل|دَخَلَ|dakhala|يدخل|o',
    'go out|خرج|خَرَجَ|kharaja|يخرج|من',
    'return|رجع|رَجَعَ|raja\'a|يرجع|إلى',
    'arrive|وصل|وَصَلَ|wasala|يصل|إلى',
    'travel|سافر|سَافَرَ|saafara|يسافر|n',
    'ride|ركب|رَكِبَ|rakiba|يركب|o',
    'drive|قاد|قَادَ|qaada|يقود|o|قد',
    'fly|طار|طَارَ|taara|يطير|n|طر',
    'swim|سبح|سَبَحَ|sabaha|يسبح|n',
    'play|لعب|لَعِبَ|la\'iba|يلعب|o',
    'sing|غنى|غَنَّى|ghannaa|يغني|o|غني|غنت|غنوا',
    'dance|رقص|رَقَصَ|raqasa|يرقص|n',
    'laugh|ضحك|ضَحِكَ|dahika|يضحك|n',
    'cry|بكى|بَكَى|bakaa|يبكي|n|بكي|بكت|بكوا',
    'shout|صرخ|صَرَخَ|sarakha|يصرخ|n',
    'call|نادى|نَادَى|naadaa|ينادي|o|نادي|نادت|نادوا',
    'help|ساعد|سَاعَدَ|saa\'ada|يساعد|o',
    'send|أرسل|أَرْسَلَ|arsala|يرسل|o',
    'use|استخدم|اسْتَخْدَمَ|istakhdama|يستخدم|o',
    'make|صنع|صَنَعَ|sana\'a|يصنع|o',
    'build|بنى|بَنَى|banaa|يبني|o|بني|بنت|بنوا',
    'cook|طبخ|طَبَخَ|tabakha|يطبخ|o',
    'wash|غسل|غَسَلَ|ghasala|يغسل|o',
    'clean|نظف|نَظَّفَ|nazzafa|ينظف|o',
    'wear|لبس|لَبِسَ|labisa|يلبس|o',
    'cut|قطع|قَطَعَ|qata\'a|يقطع|o',
    'break|كسر|كَسَرَ|kasara|يكسر|o',
    'carry|حمل|حَمَلَ|hamala|يحمل|o',
    'throw|رمى|رَمَى|ramaa|يرمي|o|رمي|رمت|رموا',
    'touch|لمس|لَمَسَ|lamasa|يلمس|o',
    'find|وجد|وَجَدَ|wajada|يجد|o',
    'search|بحث|بَحَثَ|bahatha|يبحث|عن',
    'choose|اختار|اخْتَارَ|ikhtaara|يختار|o|اختر',
    'change|غير|غَيَّرَ|ghayyara|يغير|o',
    'wait for|انتظر|انْتَظَرَ|intazara|ينتظر|o',
    'meet|قابل|قَابَلَ|qaabala|يقابل|o',
    'visit|زار|زَارَ|zaara|يزور|o|زر',
    'bring|أحضر|أَحْضَرَ|ahdara|يحضر|o',
    'leave|ترك|تَرَكَ|taraka|يترك|o',
    'stay|بقي|بَقِيَ|baqiya|يبقى|n|بقي|بقيت|بقوا',
    'try|حاول|حَاوَلَ|haawala|يحاول|o',
    'tell|أخبر|أَخْبَرَ|akhbara|يخبر|o',
    'ask for|طلب|طَلَبَ|talaba|يطلب|o',
    'fight|حارب|حَارَبَ|haaraba|يحارب|o',
    'protect|حمى|حَمَى|hamaa|يحمي|o|حمي|حمت|حموا',
    'defeat|هزم|هَزَمَ|hazama|يهزم|o',
    'win|فاز|فَازَ|faaza|يفوز|n|فز',
    'lose|خسر|خَسِرَ|khasira|يخسر|o',
    'kill|قتل|قَتَلَ|qatala|يقتل|o',
    'rescue|أنقذ|أَنْقَذَ|anqadha|ينقذ|o',
    'jump|قفز|قَفَزَ|qafaza|يقفز|n'
  ];
  var verbs = VT.map(function (l) {
    var a = l.split('|'), t = function (i) { return (a[i] || '').replace(/^\s+/, ''); };
    return { w: a[1], r: a[2], ro: a[3], en: a[0], m: a[4], o: a[5], ps: t(6), pf: t(7), pp: t(8), m1: t(9), m3: t(10) };
  });

  /* ----- word tables: w|r|ro|en|extra ----- */
  function table(s) {
    return lines(s).map(function (l) { var a = l.split('|'); return { w: a[0], r: a[1] || '', ro: a[2] || '', en: a[3], x: a[4] || '' }; });
  }

  var objects = table(
    'ماء|مَاء|maa\'|water\nطعام|طَعَام|ta\'aam|food\nخبز|خُبْز|khubz|bread\nلحم|لَحْم|lahm|meat\nسمك|سَمَك|samak|fish (food)\nأرز||aruzz|rice\nفاكهة|فَاكِهَة|faakiha|fruit|f\nتفاحة|تُفَّاحَة|tuffaaha|apple|f\nحليب|حَلِيب|haliib|milk\nشاي|شَاي|shaay|tea\nقهوة|قَهْوَة|qahwa|coffee|f\nعصير|عَصِير|\'asiir|juice\nبيضة|بَيْضَة|bayda|egg|f\nسكر|سُكَّر|sukkar|sugar\n' +
    'كتاب|كِتَاب|kitaab|book\nقلم|قَلَم|qalam|pen\nورقة|وَرَقَة|waraqa|paper|f\nمدرسة|مَدْرَسَة|madrasa|school|f\nبيت|بَيْت|bayt|house\nغرفة|غُرْفَة|ghurfa|room|f\nباب|بَاب|baab|door\nنافذة|نَافِذَة|naafidha|window|f\nطاولة|طَاوِلَة|taawila|table|f\nكرسي|كُرْسِي|kursii|chair\nسرير|سَرِير|sariir|bed\nسيارة|سَيَّارَة|sayyaara|car|f\nمفتاح|مِفْتَاح|miftaah|key\nهاتف|هَاتِف|haatif|phone\nحاسوب|حَاسُوب|haasuub|computer\n' +
    'مال|مَال|maal|money\nوقت|وَقْت|waqt|time\nيوم|يَوْم|yawm|day\nليلة|لَيْلَة|layla|night|f\nكلمة|كَلِمَة|kalima|word|f\nاسم|اِسْم|ism|name\nرسالة|رِسَالَة|risaala|letter, message|f\nصورة|صُورَة|suura|picture|f\nفيلم|فِيلْم|film|film\nأغنية|أُغْنِيَة|ughniya|song|f\nلعبة|لُعْبَة|lu\'ba|game, toy|f\nكرة|كُرَة|kura|ball|f\nهدية|هَدِيَّة|hadiyya|gift|f\nحقيبة|حَقِيبَة|haqiiba|bag|f\nقميص|قَمِيص|qamiis|shirt\nحذاء|حِذَاء|hidhaa\'|shoe\nساعة|سَاعَة|saa\'a|hour, watch|f\nكوب|كُوب|kuub|cup\n' +
    'مدينة|مَدِينَة|madiina|city|f\nشارع|شَارِع|shaari\'|street\nطريق|طَرِيق|tariiq|road\nسوق|سُوق|suuq|market\nمطعم|مَطْعَم|mat\'am|restaurant\nمستشفى|مُسْتَشْفَى|mustashfaa|hospital\nحديقة|حَدِيقَة|hadiiqa|garden|f\nجبل|جَبَل|jabal|mountain\nنهر|نَهْر|nahr|river\nبحر|بَحْر|bahr|sea\nشجرة|شَجَرَة|shajara|tree|f\nزهرة|زَهْرَة|zahra|flower|f\nنار|نَار|naar|fire|f\nسماء|سَمَاء|samaa\'|sky|f\nأرض|أَرْض|ard|earth, land|f\n' +
    'عمل|عَمَل|\'amal|work, job\nسؤال|سُؤَال|su\'aal|question\nجواب|جَوَاب|jawaab|answer\nقصة|قِصَّة|qissa|story|f\nمشكلة|مُشْكِلَة|mushkila|problem|f\nفكرة|فِكْرَة|fikra|idea|f\nحلم|حُلْم|hulm|dream\nحياة|حَيَاة|hayaat|life|f\nحب|حُبّ|hubb|love\nصوت|صَوْت|sawt|voice, sound\nموسيقى|مُوسِيقَى|muusiiqaa|music|f\nلغة|لُغَة|lugha|language|f\nرقم|رَقْم|raqm|number\nعالم|عَالَم|\'aalam|world\nبلد|بَلَد|balad|country\nمكان|مَكَان|makaan|place\nشيء|شَيْء|shay\'|thing\nخبر|خَبَر|khabar|news\nدواء|دَوَاء|dawaa\'|medicine\n' +
    'يد|يَد|yad|hand|f\nرأس|رَأْس|ra\'s|head\nوجه|وَجْه|wajh|face\nقلب|قَلْب|qalb|heart\nعين|عَيْن|\'ayn|eye|f\nأذن|أُذُن|udhun|ear|f\nفم|فَم|fam|mouth\nسيف|سَيْف|sayf|sword\nدرع|دِرْع|dir\'|shield\nقوس|قَوْس|qaws|bow\nسهم|سَهْم|sahm|arrow\nكنز|كَنْز|kanz|treasure\nخريطة|خَرِيطَة|khariita|map|f\nسحر|سِحْر|sihr|magic\nقلعة|قَلْعَة|qal\'a|castle|f\nسفينة|سَفِينَة|safiina|ship|f\nسلاح|سِلَاح|silaah|weapon\nحرب|حَرْب|harb|war|f\nضوء|ضَوْء|daw\'|light');

  var subjects = table(
    'أنا|أَنَا|ana|I|1s\nأنت|أَنْتَ|anta|you (to a man)|2m\nهو|هُوَ|huwa|he|3m\nهي|هِيَ|hiya|she|3f\nنحن|نَحْنُ|nahnu|we|1p\nهم|هُمْ|hum|they|3p\nمن|مَنْ|man|who|3m\nهذا|هَذَا|haadha|this (m)|3m\nهذه|هَذِهِ|haadhihi|this (f)|3f\nذلك|ذَلِكَ|dhaalika|that (m)|3m\nتلك|تِلْكَ|tilka|that (f)|3f\nهؤلاء|هَؤُلَاءِ|haa\'ulaa\'i|these people|3p\n' +
    'ناس|نَاس|naas|people|3p\nرجل|رَجُل|rajul|man|3m\nامرأة|اِمْرَأَة|imra\'a|woman|3f\nولد|وَلَد|walad|boy|3m\nبنت|بِنْت|bint|girl|3f\nطفل|طِفْل|tifl|child|3m\nطفلة|طِفْلَة|tifla|little girl|3f\nرضيع|رَضِيع|radii\'|baby|3m\nأم|أُمّ|umm|mother|3f\nأب|أَب|ab|father|3m\nأخ|أَخ|akh|brother|3m\nأخت|أُخْت|ukht|sister|3f\nجد|جَدّ|jadd|grandfather|3m\nجدة|جَدَّة|jadda|grandmother|3f\nابن|اِبْن|ibn|son|3m\nابنة|اِبْنَة|ibna|daughter|3f\nزوج|زَوْج|zawj|husband|3m\nزوجة|زَوْجَة|zawja|wife|3f\nعائلة|عَائِلَة|\'aa\'ila|family|3f\n' +
    'صديق|صَدِيق|sadiiq|friend (m)|3m\nصديقة|صَدِيقَة|sadiiqa|friend (f)|3f\nأصدقاء|أَصْدِقَاء|asdiqaa\'|friends|3p\nأطفال|أَطْفَال|atfaal|children|3p\nمعلم|مُعَلِّم|mu\'allim|teacher (m)|3m\nمعلمة|مُعَلِّمَة|mu\'allima|teacher (f)|3f\nطالب|طَالِب|taalib|student (m)|3m\nطالبة|طَالِبَة|taaliba|student (f)|3f\nطبيب|طَبِيب|tabiib|doctor|3m\nممرضة|مُمَرِّضَة|mumarrida|nurse (f)|3f\nشرطي|شُرْطِيّ|shurtii|policeman|3m\nسائق|سَائِق|saa\'iq|driver|3m\nطباخ|طَبَّاخ|tabbaakh|cook, chef|3m\nلاعب|لَاعِب|laa\'ib|player|3m\nجار|جَار|jaar|neighbor|3m\nضيف|ضَيْف|dayf|guest|3m\nرئيس|رَئِيس|ra\'iis|boss, president|3m\nموظف|مُوَظَّف|muwazzaf|employee|3m\nعامل|عَامِل|\'aamil|worker|3m\nبائع|بَائِع|baa\'i\'|seller|3m\nزبون|زَبُون|zabuun|customer|3m\nمدير|مُدِير|mudiir|manager|3m\nمزارع|مُزَارِع|muzaari\'|farmer|3m\nمسافر|مُسَافِر|musaafir|traveler|3m\nكاتب|كَاتِب|kaatib|writer|3m\nتاجر|تَاجِر|taajir|merchant|3m\nحارس|حَارِس|haaris|guard|3m\nخباز|خَبَّاز|khabbaaz|baker|3m\nفنان|فَنَّان|fannaan|artist|3m\nبرق|بَرْق|barq|lightning|3m\n' +
    'جندي|جُنْدِيّ|jundii|soldier|3m\nملك|مَلِك|malik|king|3m\nملكة|مَلِكَة|malika|queen|3f\nأمير|أَمِير|amiir|prince|3m\nأميرة|أَمِيرَة|amiira|princess|3f\nبطل|بَطَل|batal|hero|3m\nمحارب|مُحَارِب|muhaarib|warrior|3m\nساحر|سَاحِر|saahir|wizard|3m\nساحرة|سَاحِرَة|saahira|witch|3f\nفارس|فَارِس|faaris|knight|3m\nلص|لِصّ|liss|thief|3m\nعدو|عَدُوّ|\'aduww|enemy|3m\nتنين|تِنِّين|tinniin|dragon|3m\nوحش|وَحْش|wahsh|monster|3m\nشبح|شَبَح|shabah|ghost|3m\n' +
    'كلب|كَلْب|kalb|dog|3m\nقطة|قِطَّة|qitta|cat|3f\nطائر|طَائِر|taa\'ir|bird|3m\nحصان|حِصَان|hisaan|horse|3m\nبقرة|بَقَرَة|baqara|cow|3f\nخروف|خَرُوف|kharuuf|sheep|3m\nفأر|فَأْر|fa\'r|mouse|3m\nأسد|أَسَد|asad|lion|3m\nذئب|ذِئْب|dhi\'b|wolf|3m\nدب|دُبّ|dubb|bear|3m\nأرنب|أَرْنَب|arnab|rabbit|3m\nقرد|قِرْد|qird|monkey|3m\nفيل|فِيل|fiil|elephant|3m\nسمكة|سَمَكَة|samaka|fish|3f\nحيوان|حَيَوَان|hayawaan|animal|3m\n' +
    'مطر|مَطَر|matar|rain|3m\nشمس|شَمْس|shams|sun|3f\nقمر|قَمَر|qamar|moon|3m\nريح|رِيح|riih|wind|3f\nثلج|ثَلْج|thalj|snow|3m\nنجمة|نَجْمَة|najma|star|3f\nسحابة|سَحَابَة|sahaaba|cloud|3f\nجنود|جُنُود|junuud|soldiers|3p\nأعداء|أَعْدَاء|a\'daa\'|enemies|3p');
  subjects.forEach(function (s, i) { s.p = s.x; s.pron = i < 12; s.d = s.pron ? s.w : (s.w === 'امرأة' ? 'المرأة' : 'ال' + s.w); });
  objects.forEach(function (o) { o.f = o.x === 'f'; o.d = 'ال' + o.w; });

  /* ----- helpers: w|r|ro|en|example|example (English) ----- */
  var hraw = lines(
    'في|فِي|fii|in, at|هو في البيت|He is in the house\nمن|مِنْ|min|from (also: who)|أنا من مصر|I am from Egypt\nإلى|إِلَى|ilaa|to|أذهب إلى المدرسة|I go to school\nعلى|عَلَى|\'alaa|on|الكتاب على الطاولة|The book is on the table\nو|وَ|wa|and|قلم وكتاب|A pen and a book\nلا|لَا|laa|no, not|لا أعرف|I do not know\nنعم|نَعَمْ|na\'am|yes|نعم، أنا هنا|Yes, I am here\nهل|هَلْ|hal|question word (yes or no)|هل أنت طالب؟|Are you a student?\nما|مَا|maa|what|ما هذا؟|What is this?\nماذا|مَاذَا|maadha|what (with a verb)|ماذا تريد؟|What do you want?\nأين|أَيْنَ|ayna|where|أين البيت؟|Where is the house?\nمتى|مَتَى|mataa|when|متى تأكل؟|When do you eat?\nكيف|كَيْفَ|kayfa|how|كيف حالك؟|How are you?\nلماذا|لِمَاذَا|limaadha|why|لماذا تبكي؟|Why do you cry?\nكم|كَمْ|kam|how many, how much|كم عمرك؟|How old are you?\nأي|أَيّ|ayy|which|أي كتاب؟|Which book?\nلكن|لَكِنْ|laakin|but|أنا هنا لكن هو هناك|I am here but he is there\nأو|أَوْ|aw|or|شاي أو قهوة|Tea or coffee\nأم|أَمْ|am|or (in a question)|شاي أم قهوة؟|Tea or coffee?\nلأن|لِأَنَّ|li\'anna|because|أنام لأني تعبان|I sleep because I am tired\nإذا|إِذَا|idhaa|if|إذا أردت، تعال|If you want, come\nثم|ثُمَّ|thumma|then|آكل ثم أنام|I eat, then I sleep\nبل|بَلْ|bal|rather, but instead|لا هذا بل ذاك|Not this, but that\n' +
    'مع|مَعَ|ma\'a|with|أذهب مع صديقي|I go with my friend\nعن|عَنْ|\'an|about, from|أتكلم عن الكتاب|I talk about the book\nبين|بَيْنَ|bayna|between|بين البيت والمدرسة|Between the house and the school\nتحت|تَحْتَ|tahta|under|القطة تحت الطاولة|The cat is under the table\nفوق|فَوْقَ|fawqa|above, over|الطائر فوق الشجرة|The bird is above the tree\nأمام|أَمَامَ|amaama|in front of|أمام الباب|In front of the door\nخلف|خَلْفَ|khalfa|behind|خلف البيت|Behind the house\nقبل|قَبْلَ|qabla|before|قبل النوم|Before sleep\nبعد|بَعْدَ|ba\'da|after|بعد الأكل|After the meal\nعند|عِنْدَ|\'inda|at, by (also: have)|عندي كتاب|I have a book\nلدي|لَدَيَّ|ladayya|I have|لدي سيارة|I have a car\nيوجد|يُوجَدُ|yuujad|there is|يوجد ماء هنا|There is water here\nليس|لَيْسَ|laysa|is not|هو ليس هنا|He is not here\nيجب|يَجِبُ|yajib|must|يجب أن أذهب|I must go\nيمكن|يُمْكِنُ|yumkin|it is possible|يمكن أن نذهب|We can go\nسوف|سَوْفَ|sawfa|will|سوف أذهب غدا|I will go tomorrow\nقد|قَدْ|qad|may, already|قد يأتي غدا|He may come tomorrow\nلم|لَمْ|lam|did not|لم أذهب|I did not go\nلن|لَنْ|lan|will not|لن أنسى|I will not forget\nأن|أَنْ|an|that, to|أريد أن أنام|I want to sleep\nالذي|الَّذِي|alladhii|who, which (m)|الرجل الذي يعمل هنا|The man who works here\nالتي|الَّتِي|allatii|who, which (f)|المرأة التي تعمل هنا|The woman who works here\nكان|كَانَ|kaana|was|كان البيت كبيرا|The house was big\nال|الـ|al-|the|الكتاب|The book\nب|بِـ|bi-|with, by, in|بالقلم|With the pen\nل|لِـ|li-|for, to|لي|For me\nمثل|مِثْلَ|mithla|like|قوي مثل الأسد|Strong like the lion\nحتى|حَتَّى|hattaa|until, even|أنتظر حتى الليل|I wait until night\nعندما|عِنْدَمَا|\'indamaa|when|عندما آكل أشرب الماء|When I eat I drink water\nمنذ|مُنْذُ|mundhu|since|منذ الصباح|Since the morning\nداخل|دَاخِلَ|daakhila|inside|داخل البيت|Inside the house\nخارج|خَارِجَ|khaarija|outside|خارج المدرسة|Outside the school\nحول|حَوْلَ|hawla|around|حول البيت|Around the house\nبدون|بِدُونِ|biduuni|without|قهوة بدون سكر|Coffee without sugar\n' +
    'هنا|هُنَا|hunaa|here|أنا هنا|I am here\nهناك|هُنَاكَ|hunaaka|there|الكتاب هناك|The book is there\nالآن|الْآنَ|al-aan|now|أنا آكل الآن|I am eating now\nاليوم|الْيَوْمَ|al-yawma|today|اليوم أعمل|Today I work\nغدا|غَدًا|ghadan|tomorrow|أراك غدا|See you tomorrow\nأمس|أَمْسِ|amsi|yesterday|ذهبت أمس|I went yesterday\nدائما|دَائِمًا|daa\'iman|always|أشرب الماء دائما|I always drink water\nأحيانا|أَحْيَانًا|ahyaanan|sometimes|آكل السمك أحيانا|I sometimes eat fish\nأبدا|أَبَدًا|abadan|never, ever|لا آكل اللحم أبدا|I never eat meat\nكثيرا|كَثِيرًا|kathiran|a lot|أحب القهوة كثيرا|I love coffee a lot\nجدا|جِدًّا|jiddan|very|الماء بارد جدا|The water is very cold\nقليلا|قَلِيلًا|qaliilan|a little|أتكلم قليلا|I speak a little\nأيضا|أَيْضًا|aydan|also|وأنا أيضا|Me too\nفقط|فَقَطْ|faqat|only|ماء فقط|Only water\nمعا|مَعًا|ma\'an|together|نذهب معا|We go together\nكل|كُلّ|kull|every, all|كل يوم|Every day\nبعض|بَعْض|ba\'d|some|بعض الناس|Some people\nمرة|مَرَّة|marra|once, a time|مرة واحدة|Once\nربما|رُبَّمَا|rubbamaa|maybe|ربما غدا|Maybe tomorrow\nطبعا|طَبْعًا|tab\'an|of course|طبعا، أنا أعرف|Of course, I know\nحسنا|حَسَنًا|hasanan|okay|حسنا، سأذهب|Okay, I will go\nجيد|جَيِّد|jayyid|good|هذا جيد|This is good\nكبير|كَبِير|kabiir|big|البيت كبير|The house is big\nصغير|صَغِير|saghiir|small|الكلب صغير|The dog is small\nجديد|جَدِيد|jadiid|new|الكتاب جديد|The book is new\nجميل|جَمِيل|jamiil|beautiful|القمر جميل|The moon is beautiful\n' +
    'شكرا|شُكْرًا|shukran|thank you|شكرا لك|Thank you\nمن فضلك|مِنْ فَضْلِكَ|min fadlika|please|ماء من فضلك|Water, please\nعفوا|عَفْوًا|\'afwan|you are welcome, excuse me|عفوا|You are welcome\nآسف|آسِف|aasif|sorry (said by a man)|أنا آسف|I am sorry\nمرحبا|مَرْحَبًا|marhaban|hello|مرحبا|Hello\nأهلا|أَهْلًا|ahlan|hi, welcome|أهلا وسهلا|Welcome\nالسلام عليكم|السَّلَامُ عَلَيْكُمْ|as-salaamu \'alaykum|peace be upon you (hello)|وعليكم السلام|And peace be upon you (the reply)\nصباح الخير|صَبَاحُ الْخَيْرِ|sabaahu l-khayr|good morning|صباح النور|Good morning (the reply)\nمساء الخير|مَسَاءُ الْخَيْرِ|masaa\'u l-khayr|good evening|مساء النور|Good evening (the reply)\nمع السلامة|مَعَ السَّلَامَةِ|ma\'a s-salaama|goodbye|مع السلامة|Goodbye\nإن شاء الله|إِنْ شَاءَ اللَّهُ|in shaa\'a llaah|God willing|نذهب غدا إن شاء الله|We go tomorrow, God willing\nالحمد لله|الْحَمْدُ لِلَّهِ|al-hamdu lillaah|thank God|أنا بخير والحمد لله|I am fine, thank God\nبخير|بِخَيْر|bi-khayr|fine, well|أنا بخير|I am fine\nتفضل|تَفَضَّلْ|tafaddal|here you are, please come in|تفضل، اجلس|Please, sit down\nممتاز|مُمْتَاز|mumtaaz|excellent|هذا ممتاز|This is excellent\nواحد|وَاحِد|waahid|one|كتاب واحد|One book\nاثنان|اِثْنَانِ|ithnaan|two|لدي كتابان|I have two books').map(function (l) { var a = l.split('|'); return { w: a[0], r: a[1], ro: a[2], en: a[3], ex: [a[4], '', a[5]] }; });
  var helpers = hraw;

  /* ----- verb forms ----- */
  var FORMS = ['Now', 'Not', 'Past', 'Will', 'Want to', 'Can'];
  var PREP = { 'إلى': 'to', 'في': 'in', 'على': 'on', 'من': 'from', 'عن': 'about' };
  var WANT = { m: 'يريد', m1: '', m3: '' }, CAN = { m: 'يستطيع', m1: '', m3: '' };

  function pres(v, p) {
    var m = v.m, l = m.slice(-1);
    if (p === '3m') return m;
    if (p === '3p') { if (v.m3) return v.m3; return (l === 'ي' || l === 'و' || l === 'ى' ? m.slice(0, -1) : m) + 'ون'; }
    if (p === '1s') return v.m1 || 'أ' + m.slice(1);
    if (p === '1p') return 'ن' + m.slice(1);
    return 'ت' + m.slice(1); /* 2m and 3f */
  }
  function subj(v, p) { var s = pres(v, p); return p === '3p' ? s.slice(0, -1) + 'ا' : s; }
  function past(v, p) {
    var base = v.ps || v.w;
    if (p === '3m') return v.w;
    if (p === '3f') return v.pf || v.w + 'ت';
    if (p === '3p') return v.pp || v.w + 'وا';
    if (p === '1p') return base.slice(-1) === 'ن' ? base + 'ا' : base + 'نا';
    return base + 'ت';
  }
  var WANTV = verbs[5], CANV = verbs[6];
  WANTV.ps = 'أرد'; CANV.ps = 'استطع';

  function make(S, O, Vb, f) {
    var p = S.p || '3m', parts = [], sw = S.pron ? S.w : S.d, vs, nos = !Vb.o || Vb.o === 'n';
    parts.push([sw, S.pron ? S.r : '', S.en]);
    if (f === 0) { vs = pres(Vb, p); parts.push([vs, '', Vb.en]); }
    else if (f === 1) { parts.push(['لا', 'لَا', 'not']); vs = pres(Vb, p); parts.push([vs, '', Vb.en]); }
    else if (f === 2) { vs = past(Vb, p); parts.push([vs, '', Vb.en + ' (past)']); }
    else if (f === 3) { vs = pres(Vb, p); parts.push(['س' + vs, '', Vb.en + ' (will)']); }
    else {
      var h = f === 4 ? WANTV : CANV;
      parts.push([pres(h, p), '', f === 4 ? 'want' : 'can'], ['أن', 'أَنْ', 'to']);
      vs = subj(Vb, p); parts.push([vs, '', Vb.en]);
    }
    if (Vb.o !== 'n' && Vb.o !== 'o') parts.push([Vb.o, '', PREP[Vb.o] || '']);
    if (!nos) parts.push([O.d, '', O.en]);
    var text = parts.map(function (x) { return x[0]; }).join(' ');
    return { parts: parts, rom: '', text: text, needsObj: !nos };
  }

  function demo(set, w) {
    if (set === 'verbs') {
      var ps = [['أنا', 'أَنَا', 'I'], [pres(w, '1s'), '', w.en]];
      if (w.o !== 'n') { if (w.o !== 'o') ps.push([w.o, '', PREP[w.o] || '']); ps.push(['…', '', 'something']); }
      return { parts: ps, en: 'The “I” form of this verb is ' + pres(w, '1s') + '. Past: ' + past(w, '1s') + '.' };
    }
    if (set === 'objects') return { parts: [[w.f ? 'هذه' : 'هذا', '', w.f ? 'this (f)' : 'this (m)'], [w.w, '', w.en]], en: 'This is ' + w.en + '.' };
    if (set === 'subjects') {
      var r = make(w, objects[0], verbs[9], 0);
      return { parts: r.parts, en: '(' + w.en + ') drinks the water.' };
    }
    if (w.ex && w.ex[0]) return { parts: [[w.ex[0], '', '']], en: w.ex[2] };
    return null;
  }

  /* ----- letters ----- */
  function L(s) { return s.split(' ').map(function (x) { if (x === '-') return null; var a = x.split(':'); return [a[0], a[1]]; }); }
  var letters = [
    { name: 'The 28 letters', rows: [
      L('ا:aa ب:b ت:t ث:th ج:j'), L('ح:h(deep) خ:kh د:d ذ:dh ر:r'), L('ز:z س:s ش:sh ص:s(heavy) ض:d(heavy)'),
      L('ط:t(heavy) ظ:z(heavy) ع:a(throat) غ:gh ف:f'), L('ق:q ك:k ل:l م:m ن:n'), L('ه:h و:w/oo ي:y/ee') ] },
    { name: 'Short vowels and marks', rows: [
      L('بَ:ba بِ:bi بُ:bu بْ:b(no-vowel) بّ:bb(double)'), L('بً:ban ة:a/at ء:(stop) ى:aa لا:laa'), L('با:baa بو:buu بي:bii') ] }
  ];

  /* ----- lessons ----- */
  function B(s, r, g) { return [s, r || '', g || '']; }
  var lessons = [
    { t: 'Letters join and run right to left', intro: ['Arabic is read from right to left. Letters in a word are joined together, like joined-up handwriting.'],
      points: ['Start on the right side of the page and move left.', 'Most letters join to the next letter. Six letters never join to the one after them: ا د ذ ر ز و.', 'A letter can look a little different at the start, middle or end of a word.', 'Dots matter: ب ت ث look the same except for their dots.', 'Numbers are the only thing read left to right.'],
      ex: [{ s: [B('كتاب', 'كِتَاب', 'book')], en: 'ك + ت + ا + ب = kitaab (book)', say: 'كتاب' }] },
    { t: 'Short vowels', intro: ['Arabic has three short vowels: a, i, u. In normal writing they are NOT written. You learn to guess them from the word.'],
      points: ['Fatha (a), kasra (i), damma (u) are small marks above or below a letter.', 'Sukun (a small circle) means no vowel. Shadda means the letter is doubled.', 'The long vowels are real letters: ا (aa), و (uu), ي (ii).', 'Books for learners, and this app, show the marks in the With vowels line.'],
      ex: [{ s: [B('كتب', 'كَتَبَ', 'wrote')], en: 'kataba: he wrote', say: 'كتب' }, { s: [B('كتب', 'كُتُب', 'books')], en: 'kutub: books. Same letters, different vowels.', say: 'كتب' }] },
    { t: 'Word order and no “is”', intro: ['The usual order is subject, verb, object. In the present there is no word for am, is, are. You just put two words side by side.'],
      points: ['I drink the water: أنا أشرب الماء.', 'I (am) a student: أنا طالب. No word for am.', 'Words can also start with the verb, but start with the subject to keep it easy.', 'In the past, use كان (was): كان البيت كبيرا.'],
      ex: [{ s: [B('أنا', 'أَنَا', 'I'), B('أشرب', '', 'drink'), B('الماء', '', 'the water')], en: 'I drink the water.', say: 'أنا أشرب الماء' }, { s: [B('هو', 'هُوَ', 'he'), B('طالب', 'طَالِب', 'student')], en: 'He is a student.', say: 'هو طالب' }] },
    { t: 'He and she: gender', intro: ['Every noun and verb in Arabic is male or female. You, he and she all use different forms.'],
      points: ['Most female words end in ة (a): معلمة (female teacher), مدرسة (school).', 'Add ة to a male word to make it female: طالب, طالبة.', 'هو means he, هي means she. هذا is this (male), هذه is this (female).', 'The verb follows the subject: he writes يكتب, she writes تكتب.'],
      ex: [{ s: [B('هو', 'هُوَ', 'he'), B('يكتب', '', 'writes')], en: 'He writes.', say: 'هو يكتب' }, { s: [B('هي', 'هِيَ', 'she'), B('تكتب', '', 'writes')], en: 'She writes.', say: 'هي تكتب' }] },
    { t: 'The verb changes: present and past', intro: ['The verb in the word list is the “he did it” form (past). The verb changes for who does it. In the present you add a letter in front: أ ت ي ن.'],
      points: ['Present of write: أكتب (I), تكتب (you), يكتب (he), تكتب (she), نكتب (we), يكتبون (they).', 'Past of write: كتبتُ (I), كتبتَ (you), كتبَ (he), كتبتْ (she), كتبنا (we), كتبوا (they).', 'The past “he” form is the dictionary form. Open any word card to see its table.', 'To say will, put سـ in front of the present: سأكتب, I will write.'],
      ex: [{ s: [B('أنا', 'أَنَا', 'I'), B('أكتب', '', 'write')], en: 'I write.', say: 'أنا أكتب' }, { s: [B('نحن', 'نَحْنُ', 'we'), B('كتبنا', '', 'wrote')], en: 'We wrote.', say: 'نحن كتبنا' }, { s: [B('هم', 'هُمْ', 'they'), B('سيكتبون', '', 'will write')], en: 'They will write.', say: 'هم سيكتبون' }] },
    { t: 'The word ال (the)', intro: ['Arabic has one word for the: ال. It is stuck to the front of the noun. There is no word for a or an.'],
      points: ['كتاب is a book. الكتاب is the book.', 'After a verb, the thing is usually with ال when you mean a known thing.', 'Before some letters the ل is not heard: الشمس is said ash-shams. The spelling stays the same.', 'In this app, Make your own sentence puts ال on the object for you.'],
      ex: [{ s: [B('الولد', '', 'the boy'), B('يقرأ', '', 'reads'), B('الكتاب', '', 'the book')], en: 'The boy reads the book.', say: 'الولد يقرأ الكتاب' }] },
    { t: 'Saying no and asking', intro: ['To say no to a present verb, put لا in front. To ask a yes or no question, start with هل.'],
      points: ['لا + present: أنا لا أعرف, I do not know.', 'ليس means is not: هو ليس هنا, he is not here.', 'هل + sentence = yes or no question: هل أنت طالب؟', 'Question words: ما (what), من (who), أين (where), متى (when), كيف (how), لماذا (why).'],
      ex: [{ s: [B('أنا', 'أَنَا', 'I'), B('لا', 'لَا', 'not'), B('أعرف', '', 'know')], en: 'I do not know.', say: 'أنا لا أعرف' }, { s: [B('هل', 'هَلْ', 'question'), B('أنت', 'أَنْتَ', 'you'), B('طالب', 'طَالِب', 'student')], en: 'Are you a student?', say: 'هل أنت طالب' }] },
    { t: 'Want, can, will, and joining', intro: ['After want and can, the next verb goes after أن (to) in its present form. To join sentences use و (and), لكن (but), لأن (because).'],
      points: ['I want to sleep: أنا أريد أن أنام.', 'I can read: أنا أستطيع أن أقرأ.', 'I must go: يجب أن أذهب.', 'و (and) is written stuck to the next word: الرجل والمرأة, the man and the woman.', 'لكن means but. لأن means because: أنام لأني تعبان.'],
      ex: [{ s: [B('أنا', 'أَنَا', 'I'), B('أريد', '', 'want'), B('أن', 'أَنْ', 'to'), B('أنام', '', 'sleep')], en: 'I want to sleep.', say: 'أنا أريد أن أنام' }, { s: [B('هي', 'هِيَ', 'she'), B('تستطيع', '', 'can'), B('أن', 'أَنْ', 'to'), B('تقرأ', '', 'read')], en: 'She can read.', say: 'هي تستطيع أن تقرأ' }] }
  ];

  /* ----- sentences ----- */
  function Sn(en, a) { return { en: en, t: a.map(function (x) { var q = x.split('|'); return [q[0], '', q[1] || '']; }), say: a.map(function (x) { return x.split('|')[0]; }).join(' ') }; }
  var sentences = [
    Sn('He drinks water.', ['هو|he', 'يشرب|drinks', 'الماء|the water']),
    Sn('I eat bread.', ['أنا|I', 'آكل|eat', 'الخبز|the bread']),
    Sn('The boy reads the book.', ['الولد|the boy', 'يقرأ|reads', 'الكتاب|the book']),
    Sn('She writes the letter.', ['هي|she', 'تكتب|writes', 'الرسالة|the letter']),
    Sn('I am a student.', ['أنا|I', 'طالب|student']),
    Sn('She is a teacher.', ['هي|she', 'معلمة|teacher']),
    Sn('The cat is under the table.', ['القطة|the cat', 'تحت|under', 'الطاولة|the table']),
    Sn('Where is the house?', ['أين|where', 'البيت|the house']),
    Sn('What do you want?', ['ماذا|what', 'تريد|you want']),
    Sn('Is this water?', ['هل|question', 'هذا|this', 'ماء|water']),
    Sn('I do not know.', ['أنا|I', 'لا|not', 'أعرف|know']),
    Sn('We go to school.', ['نحن|we', 'نذهب|go', 'إلى|to', 'المدرسة|the school']),
    Sn('The dog does not drink milk.', ['الكلب|the dog', 'لا|not', 'يشرب|drinks', 'الحليب|the milk']),
    Sn('The friend bought the car.', ['الصديق|the friend', 'اشترى|bought', 'السيارة|the car']),
    Sn('I went to the market yesterday.', ['أنا|I', 'ذهبت|went', 'إلى|to', 'السوق|the market', 'أمس|yesterday']),
    Sn('I want to sleep.', ['أنا|I', 'أريد|want', 'أن|to', 'أنام|sleep']),
    Sn('She can read the book.', ['هي|she', 'تستطيع|can', 'أن|to', 'تقرأ|read', 'الكتاب|the book']),
    Sn('They will go tomorrow.', ['هم|they', 'سيذهبون|will go', 'غدا|tomorrow']),
    Sn('The king lives in the castle.', ['الملك|the king', 'يسكن|lives', 'في|in', 'القلعة|the castle']),
    Sn('The hero fights the dragon.', ['البطل|the hero', 'يحارب|fights', 'التنين|the dragon']),
    Sn('I am hungry but I do not eat bread.', ['أنا|I', 'جائع|hungry', 'لكن|but', 'لا|not', 'آكل|eat', 'الخبز|the bread']),
    Sn('The man drinks tea and the woman drinks coffee.', ['الرجل|the man', 'يشرب|drinks', 'الشاي|the tea', 'والمرأة|and the woman', 'تشرب|drinks', 'القهوة|the coffee']),
    Sn('I read the book because I love the story.', ['أنا|I', 'أقرأ|read', 'الكتاب|the book', 'لأني|because I', 'أحب|love', 'القصة|the story']),
    Sn('Can I eat here?', ['هل|question', 'أستطيع|can I', 'أن|to', 'آكل|eat', 'هنا|here'])
  ];

  V.course.add({
    id: 'ar', name: 'Arabic', tts: 'ar-SA', rtl: true, labels: { r: 'With vowels', ro: 'Letters' },
    letters: letters, lessons: lessons, sentences: sentences, forms: FORMS, make: make, demo: demo,
    sets: { verbs: verbs, objects: objects, subjects: subjects, helpers: helpers }
  });
})();
