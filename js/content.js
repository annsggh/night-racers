// ============================================================
//  ГОНКИ CURIOUS FOX — ВЕСЬ КОНТЕНТ ИГРЫ
//  Чтобы выпустить обновление, обычно хватает изменить только этот файл:
//  добавить машину в CARS, трассу в TRACKS, главу в CHAPTERS,
//  поднять VERSION и написать, что нового, в NEWS.
//  Каждый текст пишется сразу на двух языках: {ru:'…', en:'…'}.
// ============================================================
window.GAME = {};

GAME.VERSION = '1.13.0';

// Что нового: показывается в меню. Новое сверху.
GAME.NEWS = [
  {"v": "1.13.0", "ru": "Вызов другу: после гонки отправь ссылку «Побей моё время», и друг поедет ту же трассу против твоего времени.", "en": "Challenge a friend: after a race send a “Beat my time” link, and your friend drives the same track against your time.", "es": "Reta a un amigo: después de una carrera envía un enlace «Supera mi tiempo» y tu amigo correrá el mismo circuito contra tu tiempo.", "fr": "Défie un ami : après une course, envoie un lien « Bats mon temps » et ton ami fera le même circuit contre ton temps.", "de": "Fordere einen Freund heraus: Schick nach dem Rennen einen Link „Schlag meine Zeit“, und dein Freund fährt dieselbe Strecke gegen deine Zeit.", "it": "Sfida un amico: dopo una gara invia un link «Batti il mio tempo» e il tuo amico correrà lo stesso circuito contro il tuo tempo.", "zh": "挑战好友：比赛后发送“打破我的纪录”链接，好友就能在同一条赛道上挑战你的用时。"},
  {"v":"1.12.0","ru":"Десять новых гонок по урокам 15–24 на семи языках. Новые опубликованные уроки добавляются автоматически; сохранённые уровни доступны офлайн.","en":"Ten new course races for lessons 15–24 in seven languages. New published lessons appear automatically; saved levels work offline.","es":"Diez carreras nuevas de las lecciones 15–24 en siete idiomas. Las nuevas lecciones publicadas aparecen automáticamente; los niveles guardados funcionan sin conexión.","fr":"Dix nouvelles courses des leçons 15–24 en sept langues. Les nouvelles leçons publiées apparaissent automatiquement ; les niveaux enregistrés fonctionnent hors ligne.","de":"Zehn neue Rennen zu den Lektionen 15–24 in sieben Sprachen. Neue veröffentlichte Lektionen erscheinen automatisch; gespeicherte Level funktionieren offline.","it":"Dieci nuove gare per le lezioni 15–24 in sette lingue. Le nuove lezioni pubblicate vengono aggiunte automaticamente; i livelli salvati funzionano offline.","zh":"新增第15–24课的十个赛车关卡，支持七种语言。新发布的课程会自动添加，已保存关卡可离线游玩。"},
  {v:'1.11.1', ru:'Второй сезон переведён на все языки игры.', en:'Season 2 is now translated into all game languages.'},
  {v:'1.11.0', ru:'Сезон «Порт в огнях» начался. Новая трасса «Причал № 9», соперница Вега свой трек Harbor Frequency и разговор по рации прямо в заезде.', en:'Harbor Lights begins with a new track, Dock Nine, an original track called Harbor Frequency, and a rival named Vega who talks to you mid-race.'},
  {v:'1.10.1', ru:'На трассе «Центр» звучит новый оригинальный трек Neon Overdrive.', en:'Downtown now has its own original track: Neon Overdrive.'},
  {v:'1.10.0', ru:'В гонке Curious Fox теперь говорит и ключевые фразы из уроков курса, связанных с главой, а на экране перевод.', en:'During a race Curious Fox now also says key phrases from the course lessons linked to the chapter, with the translation on screen.'},
  {v:'1.9.2', ru:'Игра сама проверяет новую версию и обновляется, даже если телефон держал старую копию.', en:'The game now checks for a new version by itself and updates even if the phone kept an old copy.'},
  {v:'1.9.1', ru:'В «Настройках» видна версия игры и есть кнопка «Проверить звук», которая показывает, что работает. Мотор лучше слышно в динамике телефона.', en:'Settings now show the game version and have a Test sound button that tells you what works. The engine is easier to hear on phone speakers.'},
  {v:'1.9.0', ru:'Английский на ходу: во время гонки Curious Fox говорит короткие фразы по-английски (таран, нитро, обгон, финиш), а на экране перевод.', en:'English on the go: during a race Curious Fox says short English phrases out loud (takedown, nitro, overtake, finish), and you see the translation on screen.'},
  {v:'1.8.1', ru:'Починили звук на телефонах: в установленной игре снова работают звук и голоса, даже в беззвучном режиме iPhone.', en:'Sound fix for phones: sound and voices now work in the installed app, even in silent mode on iPhone.'},
  {v:'1.8.0', ru:'В «Словаре гонщика» у каждой главы есть урок Curious Fox по теме, а из уроков можно сразу открыть главу.', en:'Every chapter now links to a free Curious Fox lesson on the same topic, and lessons can open a chapter right away.'},
  {v:'1.7.0', ru:'Настройки: можно выключить фразы во время гонки и перенести прогресс на новый телефон по коду.', en:'Settings: turn off phrases during races and move your progress to a new phone with a code.'},
  {v:'1.6.0', ru:'Клип заезда для TikTok, «Заезд дня» с серией и наградами, «Повтори за Мирой» с микрофоном.', en:'Race clips for TikTok, the Daily Race with streak rewards, and Repeat after Mira with your microphone.'},
  {v:'1.5.0', ru:'Новые языки подсказок и меню: испанский, французский, немецкий, итальянский и китайский. Выбери язык внизу меню.', en:'New languages for menus and hints: Spanish, French, German, Italian and Chinese. Pick yours at the bottom of the menu.', es:'Nuevos idiomas para menús y pistas: español, francés, alemán, italiano y chino. Elige el tuyo abajo en el menú.', fr:'Nouvelles langues pour les menus et les aides : espagnol, français, allemand, italien et chinois. Choisis la tienne en bas du menu.', de:'Neue Sprachen für Menüs und Hilfen: Spanisch, Französisch, Deutsch, Italienisch und Chinesisch. Wähle deine unten im Menü.', it:'Nuove lingue per menu e aiuti: spagnolo, francese, tedesco, italiano e cinese. Scegli la tua in fondo al menu.', zh:'菜单和提示新增语言：西班牙语、法语、德语、意大利语和中文。在菜单底部选择你的语言。'},
  {v:'1.4.0', ru:'Во время гонки Curious Fox подкидывает повседневные фразы на английском. Нажми на карточку, чтобы услышать.', en:'During races Curious Fox shows everyday English phrases. Tap the card to hear one.'},
  {v:'1.3.1', ru:'Новое имя: «Гонки Curious Fox»! «Словарь гонщика» открыт сразу, а обновления приходят сами, прогресс сохраняется.', en:'New name: Curious Fox Racing! The Racer\'s Dictionary is open from the start, and updates arrive on their own with your progress kept.'},
  {v:'1.3.0', ru:'Учим английский: реплики вслух, перевод по нажатию на слово, «Словарь гонщика» с квизом и радио Curious Fox.', en:'Learn English: spoken lines, tap-to-hear words, the Racer\'s Dictionary quiz and Curious Fox radio.'},
  {v:'1.2.0', ru:'Пять разных городов: Мираж в пустыне, дождливая Гавань Бэй, снежные Морозные холмы и дымный Ржавый округ.', en:'Five different cities: desert Mirage, rainy Harbor Bay, snowy Frost Hills and smoky Rust District.'},
  {v:'1.1.0', ru:'Сюжет «Неоновый город»: 5 глав, гараж с тремя машинами, английский язык.', en:'Story "Neon City": 5 chapters, a garage with three cars, English language.'},
  {v:'1.0.1', ru:'Таран! Разбивай соперников на нитро и получай очки.', en:'Takedowns! Smash rivals with nitro to score points.'},
];

// ---------- МАШИНЫ ----------
// stars: сколько звёзд нужно, чтобы открыть. speed: макс. скорость, nitro: скорость на нитро,
// acc: разгон, ram: true — разбивает соперников даже без нитро.
GAME.CARS = [
  {id:'osa',   name:{ru:'Оса',     en:'Wasp'},  body:'#ffd21f', dark:'#a8860b', stripe:'#151020', stars:0,  speed:11000, nitro:16500, acc:2600,
   about:{ru:'Надёжная и послушная. С неё всё начинается.', en:'Reliable and easy to drive. Where it all begins.'}},
  {id:'shkval',name:{ru:'Шквал',   en:'Squall'},body:'#19d3ff', dark:'#0b7a99', stripe:'#ffffff', stars:5,  speed:11800, nitro:17800, acc:2900,
   about:{ru:'Самая быстрая на прямых.', en:'The fastest on straights.'}},
  {id:'nosorog',name:{ru:'Носорог',en:'Rhino'}, body:'#ff3b3b', dark:'#8f1414', stripe:'#1a1a1a', stars:10, speed:11300, nitro:16800, acc:2500, ram:true,
   about:{ru:'Тяжёлая. Разбивает соперников даже без нитро!', en:'Heavy. Smashes rivals even without nitro!'}},
  // streak: сколько дней подряд нужно проехать «Заезд дня»
  {id:'fox',   name:{ru:'Лис',     en:'Fox'},   body:'#ff8a1f', dark:'#a34d00', stripe:'#ffffff', stars:0, streak:7, speed:11700, nitro:17600, acc:2850,
   about:{ru:'Машина Curious Fox. За 7 дней «Заезда дня» подряд.', en:'Curious Fox\'s own car. Race the Daily 7 days in a row.'}},
];

// Награды за серию «Заездов дня»: glow — цвет неоновой подсветки под машиной.
GAME.STREAK_REWARDS = [{days:3, glow:'rgba(25,211,255,.9)'},{days:5, glow:'rgba(255,45,111,.9)'},{days:7, car:'fox'}];

// ---------- ТРАССЫ ----------
// plan: куски дороги [въезд, середина, выезд, поворот (−6…6), горка (− вниз, + вверх)]
// theme: цвета неба, земли, дороги, бортиков, тумана; signs: слова на вывесках.
GAME.TRACKS = [
  // city: название города. scenery: city | desert | port | snow | industry (какие здания по краям).
  // weather: clear | rain | snow | smoke. bld: цвета домов, win: цвета окон, sky2: цвет силуэта города вдали.
  {id:'center', city:{ru:'Неоновый город', en:'Neon City'}, name:{ru:'Центр', en:'Downtown'}, scenery:'city', weather:'clear',
   theme:{sky:['#05031a','#1d0c46','#5b1d6e'], ground:['#13112a','#17142f'], road:['#2b2940','#302d47'], rumble:['#ff2d6f','#ece8ff'], fog:'#120d2c', lane:'#d8d4ea',
          bld:['#1a1632','#201a3a','#161428','#231c38'], win:['#ffd56b','#ffe9a8','#6fe3ff','#ff8fd0'], sky2:['#1e1842','#0e0b22']},
   signs:[['КАФЕ','CAFE','#ff2d6f'],['24/7','24/7','#19d3ff'],['ШИНЫ','TIRES','#ffd21f'],['ГАРАЖ','GARAGE','#2ee88a']],
   plan:[[50,50,50,0,15],[50,50,50,-4,0],[25,50,25,3,-15],[50,100,50,0,20],[25,25,25,-6,0],[25,25,25,6,0],[50,50,50,2,-20],[100,50,100,-3,15],[25,50,25,0,-15],[50,50,50,5,0],[25,25,25,-5,0],[50,80,50,0,0]]},
  {id:'desert', city:{ru:'Мираж', en:'Mirage'}, name:{ru:'Бульвар казино', en:'Casino Strip'}, scenery:'desert', weather:'clear',
   theme:{sky:['#140626','#5a1450','#ff7a4a'], ground:['#2a1424','#30172a'], road:['#3a2433','#412939'], rumble:['#ffd21f','#ff2d6f'], fog:'#4a1638', lane:'#ffe08a',
          bld:['#3a1838','#45203f','#2f1430'], win:['#ffd56b','#ff8fd0','#ffe9a8'], sky2:['#5c2448','#2c0f2a']},
   signs:[['КАЗИНО','CASINO','#ffd21f'],['МОТЕЛЬ','MOTEL','#ff2d6f'],['ЛАКИ 7','LUCKY 7','#2ee88a'],['ШОУ','SHOW','#19d3ff']],
   plan:[[50,100,50,0,0],[25,50,25,4,10],[25,50,25,-4,-10],[50,100,50,0,0],[25,25,25,6,0],[25,25,25,-6,0],[50,50,50,2,15],[50,50,50,-2,-15],[25,50,25,5,0],[50,80,50,0,0]]},
  {id:'port', city:{ru:'Гавань Бэй', en:'Harbor Bay'}, name:{ru:'Доки', en:'The Docks'}, scenery:'port', weather:'rain',
   theme:{sky:['#020d1a','#06304a','#0f6b7a'], ground:['#0b1a22','#0e2029'], road:['#1c2a33','#203039'], rumble:['#ffb000','#1b1b1b'], fog:'#0a2230', lane:'#ffd36b',
          bld:['#10232e','#132a36','#0d1e27'], win:['#ffd56b','#6fe3ff','#bfefff'], sky2:['#0f3446','#061722']},
   signs:[['ПОРТ','PORT','#19d3ff'],['ДОК 7','DOCK 7','#ffb000'],['СКЛАД','DEPOT','#2ee88a'],['РЫБА','FISH','#ff8fd0']],
   plan:[[50,100,50,0,0],[25,50,25,5,0],[25,50,25,-5,0],[50,50,50,3,10],[25,25,25,-6,-10],[50,100,50,0,0],[25,50,25,6,0],[50,50,50,-3,0],[25,25,25,4,10],[50,50,50,-4,-10],[50,100,50,0,0]]},
  {id:'hills', city:{ru:'Морозные холмы', en:'Frost Hills'}, name:{ru:'Горный серпантин', en:'Mountain Pass'}, scenery:'snow', weather:'snow',
   theme:{sky:['#060b1e','#1b2f5a','#4f7bb0'], ground:['#c9d6ea','#d8e3f3'], road:['#3a4256','#41495e'], rumble:['#ff2d55','#ffffff'], fog:'#2c4470', lane:'#ffffff',
          bld:['#2a3350','#323c5c','#252d48'], win:['#ffd56b','#ffe9a8','#bfefff'], sky2:['#2e4a78','#14223e']},
   signs:[['ЛЫЖИ','SKI','#19d3ff'],['ГОРЯЧИЙ ЧАЙ','HOT TEA','#ff8a1f'],['ОТЕЛЬ','HOTEL','#ffd21f'],['ПИК','PEAK','#b28cff']],
   plan:[[25,50,25,0,40],[25,50,25,0,-40],[50,50,50,-4,30],[50,50,50,4,-30],[25,25,25,0,50],[25,25,25,0,-50],[50,100,50,-2,20],[25,50,25,5,-20],[25,50,25,-5,35],[50,50,50,0,-35],[50,80,50,0,0]]},
  {id:'finale', city:{ru:'Ржавый округ', en:'Rust District'}, name:{ru:'Логово Шершней', en:'Hornets\' Nest'}, scenery:'industry', weather:'smoke',
   theme:{sky:['#12020a','#3d0718','#8a1030'], ground:['#140810','#190a14'], road:['#2a1a22','#302028'], rumble:['#2ee88a','#0d0d0d'], fog:'#22060f', lane:'#2ee88a',
          bld:['#2a1018','#33141d','#220c13'], win:['#ff8a1f','#ffd56b','#ff5040'], sky2:['#3a0a18','#1a040b']},
   signs:[['ШЕРШНИ','HORNETS','#2ee88a'],['СТОП','STOP','#ff2d55'],['ЗОНА','ZONE','#ffd21f'],['24/7','24/7','#19d3ff']],
   plan:[[50,50,50,0,20],[25,25,25,-6,0],[25,25,25,6,-20],[50,100,50,0,30],[25,50,25,-5,-30],[25,50,25,5,0],[50,50,50,-3,25],[25,25,25,6,-25],[25,25,25,-6,0],[50,50,50,4,15],[50,100,50,0,-15],[50,80,50,0,0]]},
  {id:'dock9', city:{ru:'Гавань Бэй', en:'Harbor Bay'}, name:{ru:'Причал № 9', en:'Dock Nine'}, scenery:'port', weather:'rain',
   theme:{sky:['#05091d','#1b3560','#b04b56'], ground:['#101637','#182046'], road:['#242840','#2b3050'], rumble:['#ffa63f','#152042'], fog:'#1a2749', lane:'#e7b49b',
          bld:['#17264a','#244069','#30204e'], win:['#ffbd67','#89d2ff','#ff89b7'], sky2:['#334369','#101d37']},
   signs:[['ПРИЧАЛ 9','DOCK 9','#ffb000'],['СИГНАЛ','SIGNAL','#fb78a4'],['МАЯК','LIGHTHOUSE','#19d3ff'],['ВЫХОД','EXIT','#2ee88a']],
   plan:[[34,55,34,0,0],[24,45,24,3,7],[20,35,20,-4,-7],[36,65,36,0,0],[20,32,20,-5,9],[24,45,24,6,-9],[40,58,40,-2,0],[18,33,18,4,0],[32,60,32,0,0]]},
];

// ---------- ПЕРСОНАЖИ ----------
GAME.PEOPLE = {
  vega: {name:{ru:'Вега',en:'Vega'}, role:{ru:'гонщица из Гавани',en:'Harbor Bay racer'}, color:'#fb78a4', voice:{pitch:.9, rate:1.04}},
  // voice: как звучит голос браузера (pitch — высота, rate — скорость).
  mira:  {name:{ru:'Мира', en:'Mira'},   role:{ru:'механик', en:'mechanic'},             color:'#19d3ff', voice:{pitch:1.25, rate:.92}},
  kobra: {name:{ru:'Кобра',en:'Cobra'},  role:{ru:'лидер «Шершней»', en:'Hornets leader'}, color:'#2ee88a', voice:{pitch:.6, rate:.88}},
  dj:    {name:{ru:'Curious Fox', en:'Curious Fox'}, role:{ru:'диджей ночного радио', en:'night radio DJ'}, color:'#ff8a1f', voice:{pitch:1.05, rate:1}},
};

// Бесплатный курс Curious Fox. Пусто = в игре написано «ссылка скоро».
GAME.COURSE_URL = 'https://annsggh.github.io/english/en';
// Курс Curious Fox: один урок на 7 языках объяснений (ru — в корне, остальные — в папке языка).
GAME.COURSE_BASE = 'https://annsggh.github.io/english/';
GAME.COURSE_LANGS = ['ru','en','es','fr','de','it','zh'];
GAME.courseUrl = lang => GAME.COURSE_BASE + (lang === 'ru' ? '' : (GAME.COURSE_LANGS.includes(lang) ? lang : 'en') + '/');
GAME.lessonUrl = (n, lang) => GAME.courseUrl(lang) + 'lesson-' + String(n).padStart(2, '0') + '.html#phrases';
// TikTok Curious Fox
GAME.TIKTOK_URL = 'https://www.tiktok.com/@curious_fox_al';

// ---------- ПОВСЕДНЕВНЫЕ ФРАЗЫ ----------
// Всплывают во время гонки (справа сверху), по одной. Нажми на карточку, чтобы услышать.
// en: фраза, ru: перевод, note: короткое пояснение для англоязычных ('' = не нужно).
// ---------- ФРАЗЫ ИЗ УРОКОВ КУРСА ----------
// Ключевые фразы уроков Curious Fox (номер урока → фразы). Звучат в гонке главы, к которой привязан урок (lessons в CHAPTERS).
// Переводы на другие языки — в js/lang/*.js (t).
GAME.LESSON_PHRASES = {
  12:[{en:'Can you hear me?',ru:'Ты меня слышишь?'},{en:"You're on mute.",ru:'У тебя микрофон выключен.'}],
  14:[{en:'Go straight ahead.',ru:'Езжай прямо.'},{en:'Turn left at the light.',ru:'Поверни налево у светофора.'},{en:'Could you drop me off here?',ru:'Можете высадить меня здесь?'}],

  1:[{en:"Hello!", ru:"Привет!"}, {en:"Good evening!", ru:"Добрый вечер!"}, {en:"How are you?", ru:"Как дела?"}, {en:"I'm fine, thank you. And you?", ru:"Хорошо, спасибо. А у тебя?"}, {en:"What's your name?", ru:"Как тебя зовут?"}, {en:"Nice to meet you!", ru:"Приятно познакомиться!"}],
  2:[{en:"How much is it?", ru:"Сколько это стоит?"}, {en:"It's fifteen dollars.", ru:"Это стоит пятнадцать долларов."}, {en:"twenty-five", ru:"двадцать пять"}, {en:"one hundred", ru:"сто"}],
  3:[{en:"I'm learning English.", ru:"Я учу английский."}, {en:"I live in Boston now.", ru:"Сейчас я живу в Бостоне."}, {en:"I study business.", ru:"Я изучаю бизнес."}, {en:"I work as a manager.", ru:"Я работаю менеджером."}, {en:"I work for an international company.", ru:"Я работаю в международной компании."}],
  4:[{en:"Where is the check-in?", ru:"Где регистрация?"}, {en:"Here is my passport.", ru:"Вот мой паспорт."}, {en:"A window seat, please.", ru:"Место у окна, пожалуйста."}, {en:"I'm here to study.", ru:"Я приехал учиться."}, {en:"I'm on vacation.", ru:"Я в отпуске."}, {en:"I'm staying for two weeks.", ru:"Я пробуду здесь две недели."}],
  7:[{en:"How's it going?", ru:"Как оно?"}, {en:"How was your weekend?", ru:"Как прошли выходные?"}, {en:"Is this seat taken?", ru:"Это место занято?"}, {en:"What a beautiful day!", ru:"Какой чудесный день!"}, {en:"That sounds great!", ru:"Звучит отлично!"}, {en:"Me too.", ru:"Я тоже."}],
  10:[{en:"Help!", ru:"Помогите!"}, {en:"Call an ambulance!", ru:"Вызовите скорую!"}, {en:"It's an emergency.", ru:"Это срочно."}, {en:"I don't feel well.", ru:"Мне нехорошо."}, {en:"I have a headache.", ru:"У меня болит голова."}, {en:"I need a doctor.", ru:"Мне нужен врач."}],
};
// ---------- АНГЛИЙСКИЙ ПО ХОДУ ГОНКИ ----------
// Событие гонки → фраза: голос говорит по-английски, на экране перевод. Переводы на другие языки — в js/lang/*.js (t).
GAME.RACE_WORDS = {
  go:[{en:"Let's go!", ru:'Поехали!'}, {en:'Go, go, go!', ru:'Вперёд, вперёд!'}],
  takedown:[{en:'Takedown!', ru:'Таран!'}, {en:'Nice hit!', ru:'Отличный удар!'}, {en:'Boom! Rival down!', ru:'Бум! Соперник выбит!'}],
  combo:[{en:'Combo! Keep it up!', ru:'Комбо! Так держать!'}],
  lead:[{en:"You're in the lead!", ru:'Ты лидируешь!'}, {en:'First place!', ru:'Первое место!'}],
  overtake:[{en:'Nice overtake!', ru:'Отличный обгон!'}, {en:'Keep pushing!', ru:'Дави дальше!'}],
  passed:[{en:'Watch out! They passed you.', ru:'Осторожно! Тебя обогнали.'}, {en:"Don't give up!", ru:'Не сдавайся!'}],
  nitro:[{en:'Hit the nitro!', ru:'Жми нитро!'}, {en:'Full speed!', ru:'Полный газ!'}],
  offroad:[{en:'Stay on the road!', ru:'Держись дороги!'}, {en:'Watch the curb!', ru:'Осторожно, обочина!'}],
  bump:[{en:'Ouch! Careful!', ru:'Ой! Осторожно!'}],
  final:[{en:'Almost there!', ru:'Почти у цели!'}, {en:'Final stretch!', ru:'Финишная прямая!'}],
  win:[{en:'You won!', ru:'Победа!'}, {en:'You nailed it!', ru:'Блестяще!'}],
  finish:[{en:'You finished!', ru:'Финиш!'}, {en:'Good race!', ru:'Хорошая гонка!'}],
};
GAME.EVERYDAY = [
  {en:"Hi! How's it going?", ru:"Привет! Как дела?", note:"a friendly hello"},
  {en:"Not bad, thanks. And you?", ru:"Неплохо, спасибо. А у тебя?", note:"an answer to \"How are you?\""},
  {en:"Nice to meet you.", ru:"Приятно познакомиться.", note:"say it when you meet someone new"},
  {en:"See you later!", ru:"Увидимся!", note:"goodbye to a friend"},
  {en:"Have a nice day!", ru:"Хорошего дня!", note:"a polite goodbye"},
  {en:"Thank you so much!", ru:"Огромное спасибо!", note:""},
  {en:"You're welcome.", ru:"Пожалуйста. (в ответ на спасибо)", note:"the answer to \"Thank you\""},
  {en:"Excuse me.", ru:"Извините. (привлечь внимание, пройти)", note:"to get attention or pass someone"},
  {en:"Sorry, I'm late.", ru:"Извини, я опоздала.", note:""},
  {en:"No problem.", ru:"Без проблем.", note:"it's OK"},
  {en:"Can you help me, please?", ru:"Можете мне помочь?", note:""},
  {en:"Could you say that again?", ru:"Можете повторить?", note:"when you didn't hear"},
  {en:"Can you speak more slowly?", ru:"Можете говорить помедленнее?", note:""},
  {en:"I don't understand.", ru:"Я не понимаю.", note:""},
  {en:"What does this mean?", ru:"Что это значит?", note:""},
  {en:"How do you say it in English?", ru:"Как это сказать по-английски?", note:""},
  {en:"Where is the bathroom?", ru:"Где туалет?", note:"the restroom, the toilet"},
  {en:"How much is it?", ru:"Сколько это стоит?", note:"asking the price"},
  {en:"Can I have the check, please?", ru:"Можно счёт, пожалуйста?", note:"in a cafe or restaurant"},
  {en:"I'd like a coffee, please.", ru:"Мне кофе, пожалуйста.", note:"ordering politely"},
  {en:"For here or to go?", ru:"Здесь или с собой?", note:"a cafe question"},
  {en:"Is this seat taken?", ru:"Это место занято?", note:""},
  {en:"What time is it?", ru:"Который час?", note:""},
  {en:"I'm on my way.", ru:"Я уже еду. / Уже иду.", note:"coming now"},
  {en:"Hold on a second.", ru:"Подожди секунду.", note:"wait a moment"},
  {en:"Let me think.", ru:"Дай подумать.", note:""},
  {en:"That sounds great!", ru:"Звучит отлично!", note:"I like the idea"},
  {en:"I'm not sure.", ru:"Я не уверена.", note:""},
  {en:"Good luck!", ru:"Удачи!", note:""},
  {en:"Take care!", ru:"Береги себя!", note:"a warm goodbye"},
  {en:"What do you do?", ru:"Кем ты работаешь?", note:"asking about someone's job"},
  {en:"Where are you from?", ru:"Откуда ты?", note:""},
  {en:"I'm from Russia.", ru:"Я из России.", note:"say your own country"},
  {en:"I'm just looking, thanks.", ru:"Я просто смотрю, спасибо.", note:"in a shop"},
  {en:"Can I pay by card?", ru:"Можно оплатить картой?", note:""},
  {en:"I'm lost. Can you help me?", ru:"Я заблудилась. Поможете?", note:""},
  {en:"How do I get to the station?", ru:"Как добраться до вокзала?", note:"asking the way"},
  {en:"It's on the left.", ru:"Это слева.", note:""},
  {en:"Go straight ahead.", ru:"Идите прямо.", note:""},
  {en:"I'm hungry.", ru:"Я голодная.", note:""},
  {en:"I'm tired.", ru:"Я устала.", note:""},
  {en:"Are you ready?", ru:"Ты готова? / Вы готовы?", note:""},
  {en:"Let's go!", ru:"Поехали! / Пошли!", note:""},
  {en:"Me too.", ru:"Я тоже.", note:""},
  {en:"Of course!", ru:"Конечно!", note:""},
  {en:"Never mind.", ru:"Неважно. / Забудь.", note:"it's not important"},
  {en:"What's up?", ru:"Как оно? / Что нового?", note:"a casual hello"},
  {en:"Good morning!", ru:"Доброе утро!", note:""},
  {en:"Good night!", ru:"Спокойной ночи!", note:"before sleep"},
  {en:"Cheers!", ru:"Будем! / Спасибо!", note:"a toast, or a casual thanks"},
];

// ---------- ГЛАВЫ СЮЖЕТА ----------
// Реплики пишутся по-английски (en) с переводом (ru): игра учит английскому.
// goal — главное задание (нужно для следующей главы, 1 звезда), bonus — ещё 2 звезды, квиз словаря — 4-я звезда.
// Типы целей: place (место не хуже N), kos (разбить N), combo (серия N подряд).
// words — «Словарь гонщика»: 5 фраз из реплик главы.
GAME.SEASONS = [
  {id:1, name:{ru:'Сезон 1: Неоновый город', en:'Season 1: Neon City'}},
  {id:2, name:{ru:'Сезон 2: Порт в огнях', en:'Season 2: Harbor Lights'}},
];
GAME.CHAPTERS = [
  {id:'s1c1', season:1, track:'center', title:{ru:'Первая ночь', en:'First Night'},
   goal:{type:'place', n:3}, bonus:[{type:'place', n:1},{type:'kos', n:1}],
   before:[['mira',{en:'Hi! I\'m Mira. I fix cars in the garage on the corner. So you want to race the night city?', ru:'Привет! Я Мира. Чиню машины в гараже на углу. Значит, хочешь гонять по ночному городу?'}],
           ['mira',{en:'You\'re a rookie, so start easy: finish in the top three. Just floor it and hit the nitro!', ru:'Ты новичок, так что начнём с простого: финишируй в тройке. Просто дави газ в пол и жми нитро!'}]],
   after:[['mira',{en:'You\'ve got this! The Hornets are watching you now.', ru:'У тебя получается! Теперь за тобой следят «Шершни».'}]],
   lessons:[1, 3], // уроки курса Curious Fox по теме главы
   words:[['floor it','дави газ в пол'],['rookie','новичок'],['top three','первая тройка'],['hit the nitro','жми нитро'],['you\'ve got this','у тебя получится']]},
  {id:'s1c2', season:1, track:'desert', title:{ru:'Таран', en:'Takedown'},
   goal:{type:'kos', n:2}, bonus:[{type:'place', n:1},{type:'combo', n:2}],
   before:[['dj',{en:'Night radio, this is Curious Fox! Tonight we race in Mirage. Watch your back: the Hornets push rookies off the road.', ru:'Ночное радио, с вами Curious Fox! Сегодня гонка в Мираже. Берегись: «Шершни» сталкивают новичков с дороги.'}],
           ['mira',{en:'Push back! Turn on the nitro and hit a rival from behind. That\'s a takedown!', ru:'Дай отпор! Включи нитро и врежься в соперника сзади. Это и есть таран!'}]],
   after:[['kobra',{en:'Who\'s wrecking my crew? Pull over! No? Fine. See you in Harbor Bay.', ru:'Кто разбивает мою команду? Остановись у обочины! Нет? Ладно. Увидимся в Гавань Бэй.'}]],
   lessons:[4], // уроки курса Curious Fox по теме главы
   words:[['watch your back','берегись, смотри в оба'],['push back','дать отпор'],['takedown','таран (выбить соперника)'],['wreck','разбить'],['pull over','остановиться у обочины']]},
  {id:'s1c3', season:1, track:'port', title:{ru:'Ливень в гавани', en:'Harbor Rain'},
   goal:{type:'place', n:2}, bonus:[{type:'place', n:1},{type:'kos', n:3}],
   before:[['kobra',{en:'Keep up with my crew in Harbor Bay. Finish second at least, or you\'re toast.', ru:'Не отставай от моей команды в Гавань Бэй. Финишируй хотя бы вторым, иначе тебе конец.'}],
           ['dj',{en:'Heavy rain at the harbor tonight. Stay off the curb!', ru:'В гавани сегодня ливень. Держись подальше от обочины!'}]],
   after:[['mira',{en:'Cobra is mad. That\'s a good sign!', ru:'Кобра злится. Это хороший знак!'}]],
   lessons:[2], // уроки курса Curious Fox по теме главы
   words:[['keep up','не отставать'],['at least','хотя бы'],['you\'re toast','тебе конец'],['heavy rain','ливень'],['stay off the curb','держись подальше от обочины']]},
  {id:'s1c4', season:1, track:'hills', title:{ru:'Морозные холмы', en:'Frost Hills'},
   goal:{type:'kos', n:4}, bonus:[{type:'place', n:1},{type:'combo', n:3}],
   before:[['dj',{en:'Frost Hills: snow and a slippery road. A rival may wait behind every crest!', ru:'Морозные холмы: снег и скользкая дорога. За каждым гребнем может ждать соперник!'}],
           ['mira',{en:'Wreck four of them. Three in a row is even better.', ru:'Разбей четверых. Три подряд — ещё лучше.'}]],
   after:[['kobra',{en:'Enough! Come to the Rust District. One on one.', ru:'Хватит! Приезжай в Ржавый округ. Один на один.'}]],
   lessons:[10], // уроки курса Curious Fox по теме главы
   words:[['slippery','скользкий'],['behind every crest','за каждым гребнем холма'],['in a row','подряд'],['enough','хватит'],['one on one','один на один']]},
  {id:'s1c5', season:1, track:'finale', title:{ru:'Босс: Кобра', en:'Boss: Cobra'}, boss:{name:{ru:'Кобра',en:'Cobra'}, body:'#1b1b1b', dark:'#000000', stripe:'#2ee88a', speed:11700},
   goal:{type:'place', n:1}, bonus:[{type:'kos', n:3},{type:'combo', n:2}],
   before:[['kobra',{en:'One race. If you win, these streets are yours.', ru:'Одна гонка. Если победишь, эти улицы твои.'}],
           ['mira',{en:'Cobra is the boss, and she is fast. But a takedown can stop her too!', ru:'Кобра — босс, и она быстрая. Но таран остановит и её!'}]],
   after:[['kobra',{en:'Okay... You\'re faster. For now.', ru:'Ладно... Ты быстрее. Пока что.'}],
          ['mira',{en:'You nailed it! Season one is done. New chapters are coming soon.', ru:'Блестяще! Первый сезон пройден. Новые главы уже скоро.'}]],
   lessons:[7], // уроки курса Curious Fox по теме главы
   words:[['these streets are yours','эти улицы твои'],['boss','босс, главный'],['for now','пока что'],['you nailed it','блестяще, получилось!'],['coming soon','скоро']]},
  {id:'s2c1', season:2, track:'dock9', title:{ru:'Чужой сигнал', en:'Wrong Frequency'},
   boss:{name:{ru:'Вега',en:'Vega'},body:'#45305e',dark:'#1f1931',stripe:'#fb78a4',speed:10750},
   goal:{type:'place',n:3}, bonus:[{type:'place',n:1},{type:'kos',n:1}],
   before:[['vega',{en:"Can you hear me? Good. Meet me at Dock Nine.",ru:'Слышишь меня? Отлично. Встретимся на девятом причале.'}],
           ['mira',{en:"That's Vega. She took Cobra's old radio, not her team.",ru:'Это Вега. Она забрала у Кобры старую рацию, а не команду.'}],
           ['vega',{en:"Stay on this channel. Finish in the top three and I'll tell you why I called.",ru:'Не переключай канал. Финишируй в тройке, и я скажу, зачем позвала.'}]],
   radio:[{at:4,who:'vega',en:"You're on mute. Your engine isn't.",ru:'У тебя микрофон выключен. А двигатель нет.'},
          {at:11,who:'mira',en:'Keep your eyes on the road. I can handle the radio.',ru:'Смотри на дорогу. С рацией я разберусь.'},
          {at:19,who:'vega',en:"Stay on this channel. We're almost there.",ru:'Не переключай канал. Мы почти на месте.'}],
   after:[['vega',{en:"You made it. I didn't call you for a race. Listen.",ru:'Ты в тройке. Я позвала тебя не ради гонки. Слушай.'}],
          ['kobra',{en:"Vega? At last. I need your help.",ru:'Вега? Наконец-то. Мне нужна твоя помощь.'}],
          ['mira',{en:"Cobra asking for help? This night just got interesting.",ru:'Кобра просит помощи? А ночь становится всё интереснее.'}]],
   lessons:[12,14],
   words:[['can you hear me?','ты меня слышишь?'],['meet me at','встреть меня у'],['stay on this channel','не переключай канал'],
          ["you're on mute",'у тебя выключен микрофон'],['keep your eyes on the road','смотри на дорогу']]},
];

// ---------- ПЕРЕВОД СЛОВ ПО НАЖАТИЮ ----------
// Каждое слово из английских реплик. Новое слово в новой главе — добавь сюда.
GAME.GLOSSARY = {
  "hear":"слышать","meet":"встретить","dock":"причал","vega":"Вега","took":"взяла","old":"старый","team":"команда",
  "channel":"канал","called":"позвал(а)","mute":"без звука","engine":"двигатель","isn't":"не работает / не такой",
  "eyes":"глаза; взгляд","handle":"справиться","almost":"почти","there":"там; на месте","made":"сделал(а); добрался",
  "didn't":"не","listen":"слушать","last":"последний; в at last — наконец","need":"нуждаться","help":"помощь; помочь",
  "asking":"просит","interesting":"интересный",

  "i":"я","hi":"привет","i'm":"я (есть)","mira":"Мира","fix":"чинить","cars":"машины","car":"машина","in":"в","the":"(артикль)","garage":"гараж","on":"на","corner":"угол","so":"значит; так","you":"ты, вы","want":"хотеть","to":"к; чтобы","race":"гонка; гонять","night":"ночь, ночной","city":"город",
  "you're":"ты (есть)","a":"(артикль)","rookie":"новичок","start":"начинать","easy":"легко","finish":"финишировать; финиш","top":"верх, лучший","three":"три","just":"просто","floor":"пол; давить в пол","it":"это, его","and":"и","hit":"ударить; нажать","nitro":"нитро",
  "you've":"ты (уже)","got":"получил","this":"это","hornets":"шершни","are":"(есть)","watching":"следят","now":"теперь, сейчас",
  "radio":"радио","is":"(есть)","curious":"любопытный","fox":"лис","tonight":"сегодня вечером","we":"мы","mirage":"Мираж","watch":"смотреть; следить","your":"твой","back":"спина; назад","push":"толкать","rookies":"новички","off":"с, прочь","road":"дорога",
  "turn":"включить; поворот","rival":"соперник","from":"из, от","behind":"сзади, позади","that's":"это (есть)","takedown":"таран",
  "who's":"кто","wrecking":"разбивает","my":"мой","crew":"команда","pull":"тянуть","over":"над; на обочину","no":"нет","fine":"ладно","see":"видеть","harbor":"гавань","bay":"залив",
  "keep":"держать(ся)","up":"вверх","with":"с","second":"второй","at":"в, на","least":"наименьший","or":"или","toast":"тост; «конец»","heavy":"тяжёлый, сильный","rain":"дождь","stay":"оставаться","curb":"обочина, бордюр",
  "cobra":"Кобра","mad":"злой","good":"хороший","sign":"знак",
  "frost":"мороз","hills":"холмы","snow":"снег","slippery":"скользкий","may":"может","wait":"ждать","every":"каждый","crest":"гребень, вершина","wreck":"разбить","four":"четыре","of":"из","them":"их","row":"ряд","even":"даже","better":"лучше",
  "enough":"хватит","come":"приезжай, приходи","rust":"ржавчина","district":"район, округ","one":"один",
  "if":"если","win":"победить","these":"эти","streets":"улицы","yours":"твои","boss":"босс","she":"она","fast":"быстрый","but":"но","can":"может","stop":"остановить","her":"её","too":"тоже",
  "okay":"ладно","faster":"быстрее","for":"для; пока","nailed":"«прибил», справился","season":"сезон","done":"сделано","new":"новый","chapters":"главы","coming":"приходят","soon":"скоро"
};

GAME.SOON = {ru:'Продолжение следует…', en:'To be continued…'};

// ---------- ТЕКСТЫ ИНТЕРФЕЙСА ----------
GAME.TEXT = {
  ru:{title:'Гонки Curious Fox', story:'Сюжет', quick:'Свободный заезд', garage:'Гараж', back:'Назад', play:'В гонку!', next:'Дальше', again:'Ещё раз', menu:'В меню',
      tagline:'Неоновый город. Нитро. Таран. Обгони всех до финиша!', news:'Что нового', locked:'Закрыто', needStars:'Нужно звёзд: ', stars:'Звёзды',
      chosen:'Выбрана', choose:'Выбрать', howTitle:'Как играть', howLead:'Машина едет сама. Обгони 5 соперников и первым доедь до финиша!',
      steer:'рулить', nitroKey:'нитро: супер-скорость', brake:'тормоз (почти не нужен)', space:'Пробел', nitroBtn:'НИТРО', brakeBtn:'Тормоз',
      ram:'<b>Таран!</b> Включи нитро и врежься в соперника сзади: он разобьётся, а тебе очки и полный бак нитро. Разбивай подряд, и очки удвоятся.',
      tip:'Синие баллоны пополняют нитро. Без нитро удар только тормозит тебя.', go:'Поехали!', orEnter:'или нажми Enter',
      place:'место', smashed:'Разбито', points:'Очки', time:'Время', finish:'ФИНИШ', sound:'Звук', on:'вкл', off:'выкл', pause:'Пауза', resume:'Дальше', pauseTip:'Нажми Esc или кнопку, чтобы ехать дальше.',
      count:'Газ!', first:'Ты первый!', overtake:'Обгон! ', placeN:'-е место', win:'Победа!', fin:'Финиш!', wrecked:'Разбит!', nitroPlus:'+ Нитро',
      ptsNitro:' очков и полное нитро', hintNitroKey:'Держи ПРОБЕЛ — включится нитро!', hintNitroTouch:'Жми кнопку НИТРО — супер-скорость!',
      hintRam:'Включи нитро и врежься в соперника — он разобьётся!', hintOff:'Вернись на дорогу: на обочине машина тормозит',
      hintBumpKey:'Без нитро удар тормозит. Держи ПРОБЕЛ и тарань!', hintBumpTouch:'Без нитро удар тормозит. Жми НИТРО и тарань!',
      resPlace:'Место', of:'из', resKos:'Разбито машин', resScore:'Очки', best:'Лучший счёт: ', record:' — рекорд!', scoreHelp:'За 1-е место +500 очков, за каждый таран +100 (подряд — ×2, ×3…).',
      goalDone:'Задание выполнено!', goalFail:'Задание не выполнено. Попробуй ещё раз!', g_place:n=>n===1?'Займи 1-е место':'Финишируй не ниже '+n+'-го места', g_kos:n=>'Разбей машин: '+n, g_combo:n=>'Разбей '+n+' подряд (за 8 секунд)',
      goal:'Задание', bonus:'Бонус', install:'Установить на телефон', chooseTrack:'Выбери трассу', lang:'English', kmh:'км/ч', w_rain:'дождь', settings:"Настройки", chBtn:'Вызов другу 🏁', chTitle:'Тебя вызвали на гонку!', chHelp:'Проедь ту же трассу быстрее друга. Потом отправь ему ответный вызов.', chAccept:'Принять вызов', chFriend:'Время друга', chShareText:'Побей моё время в Curious Fox Racing!', chSent:'Вызов отправлен!', chCopied:'Ссылка скопирована. Отправь её другу!', chCopyHand:'Скопируй ссылку и отправь другу:', chWin:'Вызов побеждён! Ты быстрее на', chLose:'Не хватило', chSec:'с', chReply:'Отправь другу ответный вызов!', chTry:'Попробуй ещё раз: жми нитро на прямых и тарань соперников.', instChrome:'Chrome: нажми ⋮ вверху справа → «Установить приложение» или «Добавить на главный экран».', instSamsung:'Samsung Internet: нажми ☰ внизу → «Добавить страницу на» → «Главный экран».', instYandex:'Яндекс Браузер: нажми ⋮ → «Добавить ярлык» или «Установить приложение».', instIos:'iPhone, Safari: кнопка «Поделиться» □↑ → «На экран „Домой“».', instInApp:'Игра открыта внутри другого приложения. Открой ссылку в Chrome:', instAlready:'Нет пункта «Установить»? Скорее всего, игра уже стоит на телефоне: удаление значка с экрана не удаляет саму игру. Найди «Fox Racing» в списке всех приложений и перетащи на экран, или удали её в Настройки → Приложения и установи заново.', sndTitle:'Звук', sndTest:'Проверить звук', version:'Версия', sndUnmuted:'Звук в игре был выключен — включила', sndBeep:'Звуки игры', sndVoices:'Голоса для озвучки', sndEn:'английских', sndSpoke:'Голос заговорил', sndVoiceErr:'Голос не запустился', sndNoVoice:'Если голоса нет: установи бесплатный «Синтезатор речи Google» (Speech Services by Google) из Google Play и выбери его в настройках Android: Специальные возможности → Синтез речи.', sndHint:'Не слышно бипов? Во время проверки нажми кнопку громкости и прибавь громкость медиа (не звонка).', lessonW:'Урок', lessonTip:'Разбери эти фразы глубже в бесплатном уроке Curious Fox:', allLessons:'Все уроки курса', cardsToggle:"Фразы во время гонки", transfer:"Перенос прогресса", transferHelp:"Скопируй код и отправь его себе. На новом телефоне открой игру, вставь код сюда и нажми «Загрузить».", exportBtn:"Показать мой код", copy:"Копировать", copied:"Код скопирован!", copyFail:"Выдели код и скопируй вручную", importBtn:"Загрузить", importPh:"Вставь код прогресса", importOk:"Прогресс загружен!", importBad:"Код не подходит. Проверь, что скопирован целиком.", importConfirm:"Нажми ещё раз: текущий прогресс на этом устройстве заменится", daily:'Заезд дня', streakW:'Серия', daysW:'дн. подряд', repeat:'Повтори', listening:'Слушаю… скажи фразу по-английски', heard:'Слышу: ', great:'Отлично! Следующая гонка начнётся с полным нитро', tryAgain:'Почти! Попробуй ещё раз', noMic:'Микрофон недоступен. На сайте игры в Chrome он работает.', boostReady:'Полное нитро на старте!', clipTitle:'Клип для TikTok', clipMaking:'Готовлю клип…', clipSave:'Сохранить клип', clipShare:'Поделиться', clipFail:'Здесь клип не сохранить. Открой игру на сайте: ', clipNone:'Клип не записался в этом браузере.', dailyDone:'Заезд дня пройден! Серия: ', dailyAgain:'Сегодня уже засчитано. Завтра — новый заезд!', nextReward:'Следующая награда: ', rGlow:'неоновая подсветка', rCar:'машина ', needStreak:'Дней подряд: ', todayBest:'Лучший счёт сегодня: ', translate:'Перевод', voice:'Голос', dict:'Словарь гонщика', quiz:'Пройти квиз', quizQ:'Что значит:', quizDone:'Все ответы верны! +1 звезда в гараж', quizRepeat:'Квиз уже пройден, звезда у тебя', quizWrong:'Не совсем. Попробуй ещё раз!', radio:'Ночное радио', phraseDay:'Фраза дня', course:'Бесплатный курс английского от Curious Fox', courseSoon:'Курс Curious Fox — ссылка скоро', tapHint:'Нажми на слово: перевод и произношение', spd:'Скорость', accel:'Разгон', everyday:'Английский на каждый день', listen:'Слушать', dictEmpty:'Пройди первую главу, и здесь появятся фразы.', qOf:'Вопрос ', dictStar:'Звезда за квиз',  w_snow:'снег, скользко!', w_smoke:'дым', w_clear:'ясно', unlockCar:'Новая машина в гараже: ', boss:'БОСС'},
  en:{title:'Curious Fox Racing', story:'Story', quick:'Quick race', garage:'Garage', back:'Back', play:'Race!', next:'Next', again:'Retry', menu:'Menu',
      tagline:'Neon city. Nitro. Takedowns. Beat everyone to the finish!', news:'What\'s new', locked:'Locked', needStars:'Stars needed: ', stars:'Stars',
      chosen:'Selected', choose:'Select', howTitle:'How to play', howLead:'The car drives itself. Beat 5 rivals and be first to the finish!',
      steer:'steer', nitroKey:'nitro: super speed', brake:'brake (rarely needed)', space:'Space', nitroBtn:'NITRO', brakeBtn:'Brake',
      ram:'<b>Takedown!</b> Turn on nitro and hit a rival from behind: they wreck, you get points and a full nitro tank. Chain them for double points.',
      tip:'Blue canisters refill nitro. Without nitro a hit only slows you down.', go:'Let\'s go!', orEnter:'or press Enter',
      place:'place', smashed:'Wrecked', points:'Score', time:'Time', finish:'FINISH', sound:'Sound', on:'on', off:'off', pause:'Paused', resume:'Resume', pauseTip:'Press Esc or the button to continue.',
      count:'Go!', first:'You\'re first!', overtake:'Overtake! ', placeN:' place', win:'Victory!', fin:'Finish!', wrecked:'Wrecked!', nitroPlus:'+ Nitro',
      ptsNitro:' points and full nitro', hintNitroKey:'Hold SPACE for nitro!', hintNitroTouch:'Press NITRO for super speed!',
      hintRam:'Turn on nitro and hit a rival — they\'ll wreck!', hintOff:'Get back on the road: the curb slows you down',
      hintBumpKey:'Without nitro a hit slows you. Hold SPACE and ram!', hintBumpTouch:'Without nitro a hit slows you. Press NITRO and ram!',
      resPlace:'Place', of:'of', resKos:'Cars wrecked', resScore:'Score', best:'Best score: ', record:' — new record!', scoreHelp:'1st place +500 points, each takedown +100 (in a row ×2, ×3…).',
      goalDone:'Goal complete!', goalFail:'Goal not met. Try again!', g_place:n=>n===1?'Finish 1st':'Finish in the top '+n, g_kos:n=>'Wreck '+n+(n===1?' car':' cars'), g_combo:n=>'Wreck '+n+' in a row (within 8 s)',
      goal:'Goal', bonus:'Bonus', install:'Install on phone', chooseTrack:'Choose a track', lang:'Русский', kmh:'km/h', w_rain:'rain', settings:"Settings", chBtn:'Challenge a friend 🏁', chTitle:'You got a race challenge!', chHelp:'Drive the same track faster than your friend. Then send a challenge back.', chAccept:'Accept the challenge', chFriend:"Friend's time", chShareText:'Beat my time in Curious Fox Racing!', chSent:'Challenge sent!', chCopied:'Link copied. Send it to a friend!', chCopyHand:'Copy the link and send it to a friend:', chWin:'Challenge beaten! You were faster by', chLose:'Too slow by', chSec:'s', chReply:'Send your friend a challenge back!', chTry:'Try again: use nitro on the straights and take down rivals.', instChrome:'Chrome: tap ⋮ at the top right → "Install app" or "Add to Home screen".', instSamsung:'Samsung Internet: tap ☰ at the bottom → "Add page to" → "Home screen".', instYandex:'Yandex Browser: tap ⋮ → "Add shortcut" or "Install app".', instIos:'iPhone, Safari: tap Share □↑ → "Add to Home Screen".', instInApp:'The game is open inside another app. Open the link in Chrome:', instAlready:'No "Install" option? The game is probably still installed: removing the icon does not remove the game. Find "Fox Racing" in your app list and drag it to the home screen, or uninstall it in Settings → Apps and install again.', sndTitle:'Sound', sndTest:'Test sound', version:'Version', sndUnmuted:'Game sound was off — turned it on', sndBeep:'Game sounds', sndVoices:'Voices for speech', sndEn:'English', sndSpoke:'The voice is speaking', sndVoiceErr:'The voice did not start', sndNoVoice:'No voice? Install the free Speech Services by Google from Google Play and choose it in Android settings: Accessibility → Text-to-speech.', sndHint:"Can't hear the beeps? Press the volume button during the test and turn up media volume (not ringtone).", lessonW:'Lesson', lessonTip:'Learn more phrases like these in a free Curious Fox lesson:', allLessons:'All course lessons', cardsToggle:"Phrases during races", transfer:"Move progress", transferHelp:"Copy the code and send it to yourself. On the new phone open the game, paste the code here and tap Load.", exportBtn:"Show my code", copy:"Copy", copied:"Code copied!", copyFail:"Select the code and copy it by hand", importBtn:"Load", importPh:"Paste your progress code", importOk:"Progress loaded!", importBad:"This code doesn't work. Make sure you copied all of it.", importConfirm:"Tap again: progress on this device will be replaced", daily:'Daily race', streakW:'Streak', daysW:'days in a row', repeat:'Repeat', listening:'Listening… say the phrase in English', heard:'I heard: ', great:'Great! Your next race starts with full nitro', tryAgain:'Almost! Try again', noMic:'Microphone not available. It works on the game site in Chrome.', boostReady:'Full nitro at the start!', clipTitle:'TikTok clip', clipMaking:'Making your clip…', clipSave:'Save clip', clipShare:'Share', clipFail:'Clips can\'t be saved here. Open the game site: ', clipNone:'This browser could not record a clip.', dailyDone:'Daily race done! Streak: ', dailyAgain:'Already counted today. New race tomorrow!', nextReward:'Next reward: ', rGlow:'neon underglow', rCar:'car ', needStreak:'Days in a row: ', todayBest:'Best score today: ', translate:'Translation', voice:'Voice', dict:'Racer\'s Dictionary', quiz:'Take the quiz', quizQ:'What does it mean:', quizDone:'All correct! +1 garage star', quizRepeat:'Quiz done, the star is yours', quizWrong:'Not quite. Try again!', radio:'Night radio', phraseDay:'Phrase of the day', course:'Free English course by Curious Fox', courseSoon:'Curious Fox course — link coming soon', tapHint:'Tap a word to hear it', spd:'Speed', accel:'Accel', everyday:'Everyday English', listen:'Listen', dictEmpty:'Finish the first chapter to see phrases here.', qOf:'Question ', dictStar:'Quiz star',  w_snow:'snow, slippery!', w_smoke:'smoke', w_clear:'clear night', unlockCar:'New car in the garage: ', boss:'BOSS'},
};
