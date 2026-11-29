/* VELENTIS Word course: Mandarin Chinese pack (simplified characters, pinyin with tone marks).
   100 verbs, 100 objects, 100 subjects, 100 helper words, pinyin chart, 8 lessons, 24 practice sentences. Most used words first. */
(function () {
  'use strict';
  var V = window.Velentis; if (!V || !V.course) return;

  function split(line) { return line.split('|'); }
  function plain(a) { return { w: a[0], r: a[1], ro: '', en: a[2] }; }

  /* verbs: w|pinyin|meaning|code   code: o = takes an object, n = no object, os = object + state verb,
     S = 是 (be), H = 有 (have), Z = 在 (be at). State verbs use 以前 for the past, not 了. */
  var verbs = ('是|shì|be (is, am, are)|S\n有|yǒu|have, there is|H\n去|qù|go|o\n来|lái|come|o\n说|shuō|say, speak|o\n看|kàn|look, watch, read|o\n吃|chī|eat|o\n喝|hē|drink|o\n做|zuò|do, make|o\n知道|zhīdào|know|os\n喜欢|xǐhuan|like|os\n需要|xūyào|need|os\n买|mǎi|buy|o\n卖|mài|sell|o\n给|gěi|give|o\n拿|ná|take, hold|o\n用|yòng|use|o\n找|zhǎo|look for|o\n学|xué|learn, study|o\n读|dú|read aloud|o\n写|xiě|write|o\n听|tīng|listen to|o\n叫|jiào|call|o\n问|wèn|ask|o\n回答|huídá|answer|o\n等|děng|wait for|o\n走|zǒu|walk, leave|n\n跑|pǎo|run|n\n坐|zuò|sit|n\n站|zhàn|stand|n\n睡|shuì|sleep|n\n起床|qǐchuáng|get up|n\n工作|gōngzuò|work|n\n休息|xiūxi|rest|n\n玩|wán|play|o\n唱|chàng|sing|o\n跳舞|tiàowǔ|dance|n\n笑|xiào|laugh|n\n哭|kū|cry|n\n爱|ài|love|os\n帮助|bāngzhù|help|o\n开|kāi|open, drive|o\n关|guān|close|o\n住|zhù|live (stay)|n\n在|zài|be at|Z\n到|dào|arrive at|o\n回|huí|go back to|o\n进|jìn|enter|o\n出|chū|go out of|o\n带|dài|bring|o\n送|sòng|send, give as a gift|o\n借|jiè|borrow|o\n还|huán|give back|o\n洗|xǐ|wash|o\n煮|zhǔ|cook, boil|o\n打|dǎ|hit, play (a ball game)|o\n死|sǐ|die|n\n活|huó|live, be alive|n\n出生|chūshēng|be born|n\n变|biàn|change|n\n觉得|juéde|feel, think|os\n认识|rènshi|know (a person)|os\n懂|dǒng|understand|os\n记得|jìde|remember|os\n忘|wàng|forget|o\n开始|kāishǐ|start|o\n结束|jiéshù|end|n\n选|xuǎn|choose|o\n决定|juédìng|decide|o\n试|shì|try|o\n穿|chuān|wear|o\n脱|tuō|take off|o\n放|fàng|put, place|o\n发现|fāxiàn|discover|o\n遇到|yùdào|run into, meet|o\n见|jiàn|see, meet|o\n谈|tán|talk about|o\n告诉|gàosu|tell|o\n教|jiāo|teach|o\n游泳|yóuyǒng|swim|n\n飞|fēi|fly|n\n爬|pá|climb|o\n骑|qí|ride|o\n画|huà|draw, paint|o\n数|shǔ|count|o\n花|huā|spend|o\n赚|zhuàn|earn|o\n付|fù|pay|o\n想念|xiǎngniàn|miss (someone)|os\n相信|xiāngxìn|believe|os\n希望|xīwàng|hope|os\n害怕|hàipà|fear|os\n生气|shēngqì|get angry|n\n担心|dānxīn|worry about|o\n战斗|zhàndòu|fight|n\n保护|bǎohù|protect|o\n杀|shā|kill|o\n攻击|gōngjī|attack|o\n救|jiù|save, rescue|o\n召唤|zhàohuàn|summon|o').split('\n').map(function (l) { var a = split(l), w = plain(a), c = a[3]; w.code = c; return w; });

  var objects = ('水|shuǐ|water\n饭|fàn|meal, food\n米饭|mǐfàn|rice\n肉|ròu|meat\n鱼|yú|fish\n菜|cài|vegetables, dish\n水果|shuǐguǒ|fruit\n苹果|píngguǒ|apple\n面包|miànbāo|bread\n鸡蛋|jīdàn|egg\n茶|chá|tea\n牛奶|niúnǎi|milk\n咖啡|kāfēi|coffee\n酒|jiǔ|wine, alcohol\n书|shū|book\n手机|shǒujī|phone\n电脑|diànnǎo|computer\n钱|qián|money\n时间|shíjiān|time\n东西|dōngxi|thing\n名字|míngzi|name\n话|huà|words, speech\n字|zì|written character\n歌|gē|song\n电影|diànyǐng|movie\n游戏|yóuxì|game\n音乐|yīnyuè|music\n照片|zhàopiàn|photo\n信|xìn|letter\n纸|zhǐ|paper\n笔|bǐ|pen\n包|bāo|bag\n衣服|yīfu|clothes\n鞋|xié|shoes\n帽子|màozi|hat\n钥匙|yàoshi|key\n伞|sǎn|umbrella\n车|chē|car\n火车|huǒchē|train\n飞机|fēijī|plane\n船|chuán|boat\n路|lù|road\n桥|qiáo|bridge\n家|jiā|home\n房子|fángzi|house\n房间|fángjiān|room\n门|mén|door\n窗户|chuānghu|window\n桌子|zhuōzi|table\n椅子|yǐzi|chair\n床|chuáng|bed\n灯|dēng|lamp\n厨房|chúfáng|kitchen\n学校|xuéxiào|school\n商店|shāngdiàn|shop\n餐厅|cāntīng|restaurant\n医院|yīyuàn|hospital\n银行|yínháng|bank\n公园|gōngyuán|park\n城市|chéngshì|city\n村子|cūnzi|village\n国家|guójiā|country\n世界|shìjiè|world\n山|shān|mountain\n河|hé|river\n海|hǎi|sea\n树|shù|tree\n花|huā|flower\n草|cǎo|grass\n石头|shítou|stone\n火|huǒ|fire\n天气|tiānqì|weather\n地图|dìtú|map\n地方|dìfang|place\n事|shì|matter, thing to do\n问题|wèntí|question, problem\n故事|gùshi|story\n梦|mèng|dream\n力量|lìliàng|strength\n魔法|mófǎ|magic\n剑|jiàn|sword\n盾|dùn|shield\n弓|gōng|bow\n宝藏|bǎozàng|treasure\n城堡|chéngbǎo|castle\n药|yào|medicine\n礼物|lǐwù|gift\n票|piào|ticket\n手|shǒu|hand\n头|tóu|head\n眼睛|yǎnjing|eyes\n心|xīn|heart\n中文|Zhōngwén|Chinese language\n汤|tāng|soup\n电视|diànshì|TV\n工作|gōngzuò|work, job\n脸|liǎn|face\n脚|jiǎo|foot\n生日|shēngrì|birthday\n糖|táng|sugar').split('\n').map(function (l) { return plain(split(l)); });

  var subjects = ('我|wǒ|I, me\n你|nǐ|you\n他|tā|he\n她|tā|she\n它|tā|it\n我们|wǒmen|we\n你们|nǐmen|you (all)\n他们|tāmen|they\n她们|tāmen|they (women)\n谁|shéi|who\n这|zhè|this\n那|nà|that\n这个|zhège|this one\n那个|nàge|that one\n大家|dàjiā|everyone\n人|rén|person\n妈妈|māma|mother\n爸爸|bàba|father\n哥哥|gēge|older brother\n姐姐|jiějie|older sister\n弟弟|dìdi|younger brother\n妹妹|mèimei|younger sister\n儿子|érzi|son\n女儿|nǚ’ér|daughter\n丈夫|zhàngfu|husband\n妻子|qīzi|wife\n爷爷|yéye|grandfather\n奶奶|nǎinai|grandmother\n孩子|háizi|child\n男人|nánrén|man\n女人|nǚrén|woman\n男孩|nánhái|boy\n女孩|nǚhái|girl\n朋友|péngyou|friend\n老师|lǎoshī|teacher\n学生|xuésheng|student\n医生|yīshēng|doctor\n护士|hùshi|nurse\n警察|jǐngchá|police officer\n老板|lǎobǎn|boss\n工人|gōngrén|worker\n司机|sījī|driver\n厨师|chúshī|cook, chef\n农民|nóngmín|farmer\n商人|shāngrén|merchant\n歌手|gēshǒu|singer\n作家|zuòjiā|writer\n同学|tóngxué|classmate\n邻居|línjū|neighbour\n客人|kèrén|guest\n老人|lǎorén|old person\n村民|cūnmín|villager\n士兵|shìbīng|soldier\n战士|zhànshì|warrior\n国王|guówáng|king\n王后|wánghòu|queen\n王子|wángzǐ|prince\n公主|gōngzhǔ|princess\n英雄|yīngxióng|hero\n巫师|wūshī|wizard\n骑士|qíshì|knight\n小偷|xiǎotōu|thief\n龙|lóng|dragon\n精灵|jīnglíng|elf\n怪物|guàiwu|monster\n巨人|jùrén|giant\n鬼|guǐ|ghost\n天使|tiānshǐ|angel\n神|shén|god\n狗|gǒu|dog\n猫|māo|cat\n鸟|niǎo|bird\n马|mǎ|horse\n牛|niú|cow\n羊|yáng|sheep\n猪|zhū|pig\n鸡|jī|chicken\n老虎|lǎohǔ|tiger\n狼|láng|wolf\n熊|xióng|bear\n兔子|tùzi|rabbit\n猴子|hóuzi|monkey\n蛇|shé|snake\n雨|yǔ|rain\n太阳|tàiyáng|sun\n月亮|yuèliang|moon\n星星|xīngxing|star\n风|fēng|wind\n雪|xuě|snow\n云|yún|cloud\n天|tiān|sky\n大海|dàhǎi|the ocean\n森林|sēnlín|forest\n您|nín|you (polite)\n这些|zhèxiē|these\n那些|nàxiē|those\n自己|zìjǐ|oneself\n女巫|nǚwū|witch\n鸭子|yāzi|duck\n老鼠|lǎoshǔ|mouse').split('\n').map(function (l) { return plain(split(l)); });

  /* helpers: w|pinyin|meaning|example|example pinyin|example meaning */
  var helpers = ('不|bù|not|我不吃肉。|wǒ bù chī ròu.|I do not eat meat.\n的|de|of, ’s (joins words)|我的书|wǒ de shū|my book\n了|le|done, finished|我吃了饭。|wǒ chī le fàn.|I ate a meal.\n吗|ma|question sound|你是学生吗？|nǐ shì xuésheng ma?|Are you a student?\n是的|shì de|yes, that is so|是的，我是学生。|shì de, wǒ shì xuésheng.|Yes, I am a student.\n对|duì|right, correct|对，我去。|duì, wǒ qù.|Right, I will go.\n好|hǎo|good, OK|好，我们走。|hǎo, wǒmen zǒu.|OK, let’s go.\n没有|méiyǒu|do not have, there is none|我没有钱。|wǒ méiyǒu qián.|I have no money.\n没|méi|did not (before a verb)|我没去。|wǒ méi qù.|I did not go.\n不是|bú shì|is not, am not|我不是老师。|wǒ bú shì lǎoshī.|I am not a teacher.\n很|hěn|very|我很好。|wǒ hěn hǎo.|I am very well.\n也|yě|also, too|我也去。|wǒ yě qù.|I will go too.\n都|dōu|all, both|我们都去。|wǒmen dōu qù.|We all go.\n和|hé|and, with|我和你|wǒ hé nǐ|you and I\n想|xiǎng|want to, would like to|我想喝水。|wǒ xiǎng hē shuǐ.|I want to drink water.\n要|yào|want, will|我要茶。|wǒ yào chá.|I want tea.\n会|huì|can (a learned skill), will|我会说中文。|wǒ huì shuō Zhōngwén.|I can speak Chinese.\n能|néng|can (able to)|你能来吗？|nǐ néng lái ma?|Can you come?\n可以|kěyǐ|may, is allowed to|我可以坐吗？|wǒ kěyǐ zuò ma?|May I sit?\n应该|yīnggāi|should|你应该休息。|nǐ yīnggāi xiūxi.|You should rest.\n必须|bìxū|must|我必须走。|wǒ bìxū zǒu.|I must go.\n得|děi|have to|我得走了。|wǒ děi zǒu le.|I have to go now.\n请|qǐng|please|请坐。|qǐng zuò.|Please sit.\n谢谢|xièxie|thank you|谢谢你。|xièxie nǐ.|Thank you.\n不客气|bú kèqi|you are welcome|不客气！|bú kèqi!|You are welcome!\n对不起|duìbuqǐ|sorry|对不起！|duìbuqǐ!|Sorry!\n没关系|méi guānxi|it is OK, never mind|没关系。|méi guānxi.|It is OK.\n你好|nǐ hǎo|hello|你好！|nǐ hǎo!|Hello!\n再见|zàijiàn|goodbye|再见！|zàijiàn!|Goodbye!\n早上好|zǎoshang hǎo|good morning|早上好！|zǎoshang hǎo!|Good morning!\n晚安|wǎn’ān|good night|晚安！|wǎn’ān!|Good night!\n在|zài|at, in, on|我在家。|wǒ zài jiā.|I am at home.\n从|cóng|from|我从家来。|wǒ cóng jiā lái.|I come from home.\n往|wǎng|toward|往前走|wǎng qián zǒu|go forward\n跟|gēn|with|我跟朋友去。|wǒ gēn péngyou qù.|I go with a friend.\n里|lǐ|inside|房间里|fángjiān lǐ|in the room\n上|shàng|on, up|桌子上|zhuōzi shàng|on the table\n下|xià|under, down|桌子下|zhuōzi xià|under the table\n前面|qiánmiàn|in front|学校在前面。|xuéxiào zài qiánmiàn.|The school is in front.\n后面|hòumiàn|behind|车在后面。|chē zài hòumiàn.|The car is behind.\n这里|zhèlǐ|here|我在这里。|wǒ zài zhèlǐ.|I am here.\n那里|nàlǐ|there|他在那里。|tā zài nàlǐ.|He is there.\n现在|xiànzài|now|我现在走。|wǒ xiànzài zǒu.|I go now.\n今天|jīntiān|today|今天我工作。|jīntiān wǒ gōngzuò.|Today I work.\n明天|míngtiān|tomorrow|明天我去。|míngtiān wǒ qù.|Tomorrow I go.\n昨天|zuótiān|yesterday|昨天我去了。|zuótiān wǒ qù le.|Yesterday I went.\n每天|měitiān|every day|我每天跑。|wǒ měitiān pǎo.|I run every day.\n早上|zǎoshang|morning|早上我喝茶。|zǎoshang wǒ hē chá.|In the morning I drink tea.\n晚上|wǎnshang|evening, night|晚上我看书。|wǎnshang wǒ kàn shū.|In the evening I read.\n已经|yǐjīng|already|我已经吃了。|wǒ yǐjīng chī le.|I have already eaten.\n正在|zhèngzài|in the middle of doing|我正在吃饭。|wǒ zhèngzài chī fàn.|I am eating right now.\n还|hái|still, also|我还在家。|wǒ hái zài jiā.|I am still at home.\n马上|mǎshàng|right away|我马上来。|wǒ mǎshàng lái.|I will come right away.\n常常|chángcháng|often|我常常喝茶。|wǒ chángcháng hē chá.|I often drink tea.\n总是|zǒngshì|always|他总是笑。|tā zǒngshì xiào.|He always laughs.\n有时候|yǒushíhou|sometimes|我有时候游泳。|wǒ yǒushíhou yóuyǒng.|I sometimes swim.\n太|tài|too, so|太贵了！|tài guì le!|Too expensive!\n非常|fēicháng|extremely|非常好。|fēicháng hǎo.|Extremely good.\n最|zuì|most|我最喜欢茶。|wǒ zuì xǐhuan chá.|I like tea the most.\n更|gèng|even more|这个更好。|zhège gèng hǎo.|This one is even better.\n一点|yìdiǎn|a little|我会说一点。|wǒ huì shuō yìdiǎn.|I can speak a little.\n多|duō|many, much|水很多。|shuǐ hěn duō.|There is a lot of water.\n少|shǎo|few, little|钱很少。|qián hěn shǎo.|There is little money.\n大|dà|big|大狗|dà gǒu|big dog\n小|xiǎo|small|小猫|xiǎo māo|small cat\n新|xīn|new|新书|xīn shū|new book\n贵|guì|expensive|很贵|hěn guì|very expensive\n快|kuài|fast, quick|快走！|kuài zǒu!|Go quickly!\n什么|shénme|what|你吃什么？|nǐ chī shénme?|What do you eat?\n哪里|nǎlǐ|where|你去哪里？|nǐ qù nǎlǐ?|Where are you going?\n什么时候|shénme shíhou|when|你什么时候来？|nǐ shénme shíhou lái?|When do you come?\n为什么|wèishénme|why|你为什么哭？|nǐ wèishénme kū?|Why do you cry?\n怎么|zěnme|how|怎么去？|zěnme qù?|How do I get there?\n多少|duōshao|how many, how much|多少钱？|duōshao qián?|How much money?\n几|jǐ|how many (small number)|现在几点？|xiànzài jǐ diǎn?|What time is it now?\n哪个|nǎge|which one|你要哪个？|nǐ yào nǎge?|Which one do you want?\n呢|ne|and you? what about?|我很好，你呢？|wǒ hěn hǎo, nǐ ne?|I am well, and you?\n吧|ba|let’s (soft ending)|我们走吧。|wǒmen zǒu ba.|Let’s go.\n但是|dànshì|but|我想去，但是没有时间。|wǒ xiǎng qù, dànshì méiyǒu shíjiān.|I want to go, but I have no time.\n因为|yīnwèi|because|因为下雨，我不去。|yīnwèi xiàyǔ, wǒ bú qù.|Because it rains, I do not go.\n所以|suǒyǐ|so|所以我不去。|suǒyǐ wǒ bú qù.|So I do not go.\n如果|rúguǒ|if|如果下雨，我不去。|rúguǒ xiàyǔ, wǒ bú qù.|If it rains, I do not go.\n还是|háishi|or (in questions)|你喝茶还是咖啡？|nǐ hē chá háishi kāfēi?|Do you drink tea or coffee?\n然后|ránhòu|then, after that|我吃饭，然后睡觉。|wǒ chī fàn, ránhòu shuìjiào.|I eat, then I sleep.\n先|xiān|first|我先吃。|wǒ xiān chī.|I eat first.\n再|zài|again|请再说。|qǐng zài shuō.|Please say it again.\n一起|yìqǐ|together|我们一起去。|wǒmen yìqǐ qù.|We go together.\n个|gè|measure word (people, many things)|一个人|yí ge rén|one person\n本|běn|measure word for books|一本书|yì běn shū|one book\n杯|bēi|cup, glass (measure word)|一杯水|yì bēi shuǐ|a glass of water\n一|yī|one|我有一个朋友。|wǒ yǒu yí ge péngyou.|I have one friend.\n两|liǎng|two|两个人|liǎng ge rén|two people\n三|sān|three|三本书|sān běn shū|three books\n点|diǎn|o’clock|三点|sān diǎn|three o’clock\n别|bié|do not (a command)|别走！|bié zǒu!|Do not go!\n一下|yíxià|a little while, a bit|请等一下。|qǐng děng yíxià.|Please wait a moment.\n真|zhēn|really|这个真好。|zhège zhēn hǎo.|This one is really good.\n只|zhī|measure word for animals|一只猫|yì zhī māo|one cat\n辆|liàng|measure word for cars|一辆车|yí liàng chē|one car\n或者|huòzhě|or (in statements)|我喝茶或者咖啡。|wǒ hē chá huòzhě kāfēi.|I drink tea or coffee.').split('\n').map(function (l) { var a = split(l), w = plain(a); if (a[3]) w.ex = [a[3], a[4], a[5]]; return w; });

  /* ----- letters: Pinyin ----- */
  function row(a) { return a.map(function (x) { return x ? [x[0], x[1]] : null; }); }
  var letters = [
    { name: 'Initials', rows: [
      [['b', 'p (soft)'], ['p', 'p (puff)'], ['m', 'm'], ['f', 'f'], ['d', 't (soft)']],
      [['t', 't (puff)'], ['n', 'n'], ['l', 'l'], ['g', 'k (soft)'], ['k', 'k (puff)']],
      [['h', 'h (rough)'], ['j', 'j (as in jeep)'], ['q', 'ch (puff)'], ['x', 'sh (smile)'], ['zh', 'j (tongue back)']],
      [['ch', 'ch (tongue back)'], ['sh', 'sh (tongue back)'], ['r', 'r (like zh)'], ['z', 'dz'], ['c', 'ts']],
      [['s', 's'], null, null, null, null]
    ] },
    { name: 'Finals', rows: [
      [['a', 'ah'], ['o', 'aw'], ['e', 'uh'], ['i', 'ee'], ['u', 'oo']],
      [['ü', 'ee, lips round'], ['ai', 'eye'], ['ei', 'ay'], ['ao', 'ow'], ['ou', 'oh']],
      [['an', 'ahn'], ['en', 'un'], ['ang', 'ahng'], ['eng', 'ung'], ['ong', 'oong']],
      [['ia', 'yah'], ['ie', 'yeh'], ['iu', 'yo'], ['ua', 'wah'], ['uo', 'wo']],
      [['ui', 'way'], ['un', 'wen'], ['üe', 'yweh'], ['ian', 'yen'], ['in', 'een']],
      [['iang', 'yahng'], ['ing', 'ing'], ['uan', 'wahn'], ['uang', 'wahng'], ['er', 'are']]
    ] },
    { name: 'Tones', rows: [
      [['ā', '1: high, flat'], ['á', '2: rising'], ['ǎ', '3: dip, then up'], ['à', '4: falling'], ['a', 'light, short']],
      [['mā', 'mother'], ['má', 'hemp'], ['mǎ', 'horse'], ['mà', 'scold'], ['ma', 'question']]
    ] }
  ];

  /* ----- lessons ----- */
  function B(w, r, g) { return [w, r || '', g || '']; }
  var lessons = [
    { t: 'Sounds and tones', intro: ['Chinese is written in characters. Pinyin is the same words in English letters, so you can say them. The little marks over the letters are tones.'],
      points: ['There are 4 tones and a light one: ā (high, flat), á (going up), ǎ (down then up), à (falling). A light syllable has no mark.', 'The tone changes the word: mā is mother, mǎ is horse. Learn each word with its tone.', 'See the Pinyin chart in the Letters tab for the starting sounds and ending sounds.', 'Tip: say 好 (hǎo) as a low, dipping sound. Say 是 (shì) like a short, sharp “yes!”.'],
      ex: [{ s: [B('妈', 'mā', 'mother (high)'), B('麻', 'má', 'hemp (up)'), B('马', 'mǎ', 'horse (dip)'), B('骂', 'mà', 'scold (down)')], en: 'Same sound, four tones, four meanings.', say: '妈麻马骂' }] },
    { t: 'The order of a sentence', intro: ['Chinese order is like English: who, then the action, then the thing. Subject, verb, object.'],
      points: ['我 喝 水 = I drink water.', 'Time words come early, before the verb: 明天我去 = Tomorrow I go.', 'Place words come before the verb too: 我在家工作 = I at home work.', 'No small words like “a” or “the”. Just put the nouns in.'],
      ex: [{ s: [B('我', 'wǒ', 'I'), B('喝', 'hē', 'drink'), B('水', 'shuǐ', 'water')], en: 'I drink water.', say: '我喝水' }, { s: [B('明天', 'míngtiān', 'tomorrow'), B('我', 'wǒ', 'I'), B('去', 'qù', 'go'), B('学校', 'xuéxiào', 'school')], en: 'Tomorrow I go to school.', say: '明天我去学校' }] },
    { t: 'Verbs never change', intro: ['This is the good news. A Chinese verb is always the same. No “am, is, are”, no “eat, eats, ate”, and no plural endings.'],
      points: ['我吃, 你吃, 他吃, 我们吃: the verb 吃 stays 吃.', 'Past, now or future: the verb stays the same. You add a small word or a time word instead.', 'Three small verbs to know: 是 (shì) = am, is, are with a noun. 有 (yǒu) = have. 在 (zài) = be at a place.', '我是学生 = I am a student. 我有书 = I have a book. 我在家 = I am at home.'],
      ex: [{ s: [B('我', 'wǒ', 'I'), B('是', 'shì', 'am'), B('学生', 'xuésheng', 'student')], en: 'I am a student.', say: '我是学生' }, { s: [B('他', 'tā', 'he'), B('在', 'zài', 'is at'), B('家', 'jiā', 'home')], en: 'He is at home.', say: '他在家' }] },
    { t: 'Saying no: 不 and 没', intro: ['There are two ways to say “not”. Put either one right before the verb.'],
      points: ['不 (bù) = not, in general or now: 我不吃肉 = I do not eat meat.', '没 (méi) = did not: 我没去 = I did not go.', 'Only for 有, always use 没: 我没有钱 = I do not have money. Never say 不有.', '不是 = is not (我不是老师). Not 没是.', 'Sound rule: 不 turns into bú in front of a falling tone: 不去 is bú qù, 不是 is bú shì. The app writes this for you.'],
      ex: [{ s: [B('我', 'wǒ', 'I'), B('不', 'bù', 'not'), B('吃', 'chī', 'eat'), B('肉', 'ròu', 'meat')], en: 'I do not eat meat.', say: '我不吃肉' }, { s: [B('我', 'wǒ', 'I'), B('没有', 'méiyǒu', 'do not have'), B('钱', 'qián', 'money')], en: 'I have no money.', say: '我没有钱' }, { s: [B('我', 'wǒ', 'I'), B('不', 'bú', 'not'), B('是', 'shì', 'am'), B('老师', 'lǎoshī', 'teacher')], en: 'I am not a teacher.', say: '我不是老师' }] },
    { t: 'Done: the little word 了', intro: ['Because verbs never change, a small word 了 (le) shows that something is done. Put it right after the verb.'],
      points: ['我吃了饭 = I ate (the meal).', 'With no object, 了 goes at the end: 我睡了 = I slept.', '了 means “finished”. It is not exactly past tense, but for beginners think “did it”.', 'Not 了 with 是, 有 or 在. Say 以前 (yǐqián, before): 我以前是学生 = I was a student before. 我以前有书 = I had a book before.', 'For “did not”, use 没 and drop 了: 我没吃 = I did not eat.'],
      ex: [{ s: [B('我', 'wǒ', 'I'), B('吃', 'chī', 'eat'), B('了', 'le', 'done'), B('饭', 'fàn', 'meal')], en: 'I ate the meal.', say: '我吃了饭' }, { s: [B('我', 'wǒ', 'I'), B('以前', 'yǐqián', 'before'), B('是', 'shì', 'was'), B('学生', 'xuésheng', 'student')], en: 'I was a student before.', say: '我以前是学生' }] },
    { t: 'Questions', intro: ['No change in word order. Add 吗 (ma) to the end to turn a statement into a yes/no question.'],
      points: ['你是学生吗？ = Are you a student?', 'Question words stay where the answer would be: 你吃什么？ = You eat what?', '什么 = what, 哪里 = where, 谁 = who, 为什么 = why, 怎么 = how.', 'To answer yes, repeat the verb: 你去吗？ 去。 To say no: 不去。', '呢 (ne) asks “and you?”: 我很好，你呢？'],
      ex: [{ s: [B('你', 'nǐ', 'you'), B('喝', 'hē', 'drink'), B('茶', 'chá', 'tea'), B('吗', 'ma', '?')], en: 'Do you drink tea?', say: '你喝茶吗' }, { s: [B('你', 'nǐ', 'you'), B('去', 'qù', 'go'), B('哪里', 'nǎlǐ', 'where')], en: 'Where do you go?', say: '你去哪里' }] },
    { t: 'Want, can, please, let’s', intro: ['Small words go right in front of the verb. The verb itself stays the same.'],
      points: ['想 (xiǎng) = want to: 我想喝水 = I want to drink water.', '能 (néng) = can, be able to. 会 (huì) = can, know how to: 我会说中文 = I can speak Chinese.', '请 (qǐng) = please, at the start: 请坐 = Please sit.', '吧 (ba) at the end = let’s: 我们走吧 = Let’s go.', 'To say “don’t”, use 别 (bié): 别走 = Don’t go.'],
      ex: [{ s: [B('我', 'wǒ', 'I'), B('想', 'xiǎng', 'want to'), B('喝', 'hē', 'drink'), B('茶', 'chá', 'tea')], en: 'I want to drink tea.', say: '我想喝茶' }, { s: [B('我们', 'wǒmen', 'we'), B('走', 'zǒu', 'go'), B('吧', 'ba', 'let’s')], en: 'Let’s go.', say: '我们走吧' }] },
    { t: 'Counting words and joining sentences', intro: ['When you count things, Chinese puts a small measure word between the number and the thing. English does it too: “a glass of water”, “a pair of shoes”.'],
      points: ['个 (gè) is the all-round one: 一个人 (yí ge rén) = one person.', '本 (běn) for books: 一本书. 杯 (bēi) for cups: 一杯水. 辆 (liàng) for cars: 一辆车. 只 (zhī) for animals: 一只猫.', 'Without a number you can skip it: 我有书 = I have books.', 'Join sentences: 和 = and (with nouns), 但是 = but, 因为 = because, 所以 = so, 然后 = then.', '因为下雨，所以我不去 = Because it rains, I do not go.'],
      ex: [{ s: [B('一', 'yì', 'one'), B('本', 'běn', '(measure)'), B('书', 'shū', 'book')], en: 'one book', say: '一本书' }, { s: [B('因为', 'yīnwèi', 'because'), B('下雨', 'xiàyǔ', 'it rains'), B('所以', 'suǒyǐ', 'so'), B('我', 'wǒ', 'I'), B('不', 'bú', 'not'), B('去', 'qù', 'go')], en: 'Because it rains, I do not go.', say: '因为下雨所以我不去' }] }
  ];

  /* ----- practice sentences ----- */
  function T(a) { return a.map(function (x) { var p = x.split('|'); return [p[0], p[1] || '', p[2] || '']; }); }
  var sentences = [
    ['I go.', ['我|wǒ|I', '去|qù|go']],
    ['I drink water.', ['我|wǒ|I', '喝|hē|drink', '水|shuǐ|water']],
    ['She eats rice.', ['她|tā|she', '吃|chī|eat', '米饭|mǐfàn|rice']],
    ['I read a book.', ['我|wǒ|I', '看|kàn|read', '书|shū|book']],
    ['I am a student.', ['我|wǒ|I', '是|shì|am', '学生|xuésheng|student']],
    ['He does not eat meat.', ['他|tā|he', '不|bù|not', '吃|chī|eat', '肉|ròu|meat']],
    ['I do not have money.', ['我|wǒ|I', '没有|méiyǒu|do not have', '钱|qián|money']],
    ['My friend goes to school.', ['我|wǒ|I', '的|de|’s', '朋友|péngyou|friend', '去|qù|go', '学校|xuéxiào|school']],
    ['I ate the bread.', ['我|wǒ|I', '吃|chī|eat', '了|le|done', '面包|miànbāo|bread']],
    ['Do you drink tea?', ['你|nǐ|you', '喝|hē|drink', '茶|chá|tea', '吗|ma|?']],
    ['I want to drink coffee.', ['我|wǒ|I', '想|xiǎng|want to', '喝|hē|drink', '咖啡|kāfēi|coffee']],
    ['Let’s go home.', ['我们|wǒmen|we', '回|huí|go back to', '家|jiā|home', '吧|ba|let’s']],
    ['Please sit.', ['请|qǐng|please', '坐|zuò|sit']],
    ['What do you eat?', ['你|nǐ|you', '吃|chī|eat', '什么|shénme|what']],
    ['Where do you go?', ['你|nǐ|you', '去|qù|go', '哪里|nǎlǐ|where']],
    ['The dog is at home.', ['狗|gǒu|dog', '在|zài|is at', '家|jiā|home']],
    ['I can speak Chinese.', ['我|wǒ|I', '会|huì|can', '说|shuō|speak', '中文|Zhōngwén|Chinese']],
    ['The teacher bought a book.', ['老师|lǎoshī|teacher', '买|mǎi|buy', '了|le|done', '书|shū|book']],
    ['I did not go to school.', ['我|wǒ|I', '没|méi|did not', '去|qù|go', '学校|xuéxiào|school']],
    ['The hero protects the king.', ['英雄|yīngxióng|hero', '保护|bǎohù|protect', '国王|guówáng|king']],
    ['The weather is good today.', ['今天|jīntiān|today', '天气|tiānqì|weather', '很|hěn|very', '好|hǎo|good']],
    ['Tomorrow I go to the park with a friend.', ['明天|míngtiān|tomorrow', '我|wǒ|I', '和|hé|with', '朋友|péngyou|friend', '去|qù|go', '公园|gōngyuán|park']],
    ['He works in the kitchen now.', ['他|tā|he', '现在|xiànzài|now', '在|zài|in', '厨房|chúfáng|kitchen', '工作|gōngzuò|work']],
    ['Because it rains, I do not go.', ['因为|yīnwèi|because', '下雨|xiàyǔ|it rains', '所以|suǒyǐ|so', '我|wǒ|I', '不|bú|not', '去|qù|go']]
  ].map(function (s) { return { en: s[0], t: T(s[1]), say: s[1].map(function (x) { return x.split('|')[0]; }).join('') + (/\?$/.test(s[0]) ? '？' : '。') }; });

  /* ----- builders ----- */
  var FORMS = ['Now', 'Not', 'Past', 'Want to', 'Can', 'Please', "Let's"];
  function tone4(r) {
    var m = (r || '').match(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/);
    return !!m && 'àèìòùǜ'.indexOf(m[0]) >= 0;
  }
  function make(S, O, Vb, f) {
    var c = Vb.code, obj = c !== 'n', st = (c !== 'o' && c !== 'n'), parts = [], sb = [S.w, S.r, S.en], vb = [Vb.w, Vb.r, Vb.en], ob = [O.w, O.r, O.en];
    function add(a) { for (var i = 0; i < a.length; i++) parts.push(a[i]); }
    if (f === 0) { add([sb, vb]); if (obj) add([ob]); }
    else if (f === 1) {
      add([sb]);
      if (c === 'H') add([['没有', 'méiyǒu', 'do not have']]);
      else add([[ '不', tone4(Vb.r) ? 'bú' : 'bù', 'not' ], vb]);
      if (obj) add([ob]);
    }
    else if (f === 2) {
      add([sb]);
      if (st) add([['以前', 'yǐqián', 'before'], vb]);
      else add([vb, ['了', 'le', 'done']]);
      if (obj) add([ob]);
    }
    else if (f === 3) { add([sb, ['想', 'xiǎng', 'want to'], vb]); if (obj) add([ob]); }
    else if (f === 4) { add([sb, ['能', 'néng', 'can'], vb]); if (obj) add([ob]); }
    else if (f === 5) { add([['请', 'qǐng', 'please'], vb]); if (obj) add([ob]); }
    else { add([['我们', 'wǒmen', 'we'], vb]); if (obj) add([ob]); add([['吧', 'ba', 'let’s']]); }
    var text = ''; for (var i = 0; i < parts.length; i++) text += parts[i][0];
    return { parts: parts, rom: '', text: text, needsObj: obj };
  }
  function demo(set, w) {
    if (set === 'verbs') {
      var ps = [['我', 'wǒ', 'I'], [w.w, w.r, w.en]];
      if (w.code !== 'n') ps.push(['〜', '', 'something']);
      return { parts: ps, en: w.code === 'S' ? 'Never changes: I am, you are, he is, we are.' : 'The verb never changes for I, you, he or we: ' + w.en + '.' };
    }
    if (set === 'objects') return { parts: [['这', 'zhè', 'this'], ['是', 'shì', 'is'], [w.w, w.r, w.en]], en: 'This is ' + w.en + '.' };
    if (set === 'subjects') return { parts: [[w.w, w.r, w.en], ['在', 'zài', 'is at'], ['这里', 'zhèlǐ', 'here']], en: '(' + w.en + ') is here.' };
    if (w.ex && w.ex[0] && w.ex[0] !== w.w) return { parts: [[w.ex[0], w.ex[1], '']], en: w.ex[2] };
    return null;
  }

  V.course.add({
    id: 'zh', name: 'Chinese', tts: 'zh-CN', labels: { r: 'Pinyin', ro: null },
    sets: { verbs: verbs, objects: objects, subjects: subjects, helpers: helpers },
    letters: letters, lessons: lessons, sentences: sentences, forms: FORMS, make: make, demo: demo
  });
})();
