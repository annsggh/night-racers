// ============================================================
//  НОЧНЫЕ ГОНКИ — ВЕСЬ КОНТЕНТ ИГРЫ
//  Чтобы выпустить обновление, обычно хватает изменить только этот файл:
//  добавить машину в CARS, трассу в TRACKS, главу в CHAPTERS,
//  поднять VERSION и написать, что нового, в NEWS.
//  Каждый текст пишется сразу на двух языках: {ru:'…', en:'…'}.
// ============================================================
window.GAME = {};

GAME.VERSION = '1.1.0';

// Что нового: показывается в меню. Новое сверху.
GAME.NEWS = [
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
];

// ---------- ТРАССЫ ----------
// plan: куски дороги [въезд, середина, выезд, поворот (−6…6), горка (− вниз, + вверх)]
// theme: цвета неба, земли, дороги, бортиков, тумана; signs: слова на вывесках.
GAME.TRACKS = [
  {id:'center', name:{ru:'Центр', en:'Downtown'},
   theme:{sky:['#05031a','#1d0c46','#5b1d6e'], ground:['#13112a','#17142f'], road:['#2b2940','#302d47'], rumble:['#ff2d6f','#ece8ff'], fog:'#120d2c', lane:'#d8d4ea'},
   signs:[['КАФЕ','CAFE','#ff2d6f'],['24/7','24/7','#19d3ff'],['ШИНЫ','TIRES','#ffd21f'],['ГАРАЖ','GARAGE','#2ee88a']],
   plan:[[50,50,50,0,15],[50,50,50,-4,0],[25,50,25,3,-15],[50,100,50,0,20],[25,25,25,-6,0],[25,25,25,6,0],[50,50,50,2,-20],[100,50,100,-3,15],[25,50,25,0,-15],[50,50,50,5,0],[25,25,25,-5,0],[50,80,50,0,0]]},
  {id:'port', name:{ru:'Порт', en:'Harbor'},
   theme:{sky:['#020d1a','#06304a','#0f6b7a'], ground:['#0b1a22','#0e2029'], road:['#22303a','#26353f'], rumble:['#ffb000','#1b1b1b'], fog:'#0a2230', lane:'#ffd36b'},
   signs:[['ПОРТ','PORT','#19d3ff'],['ДОК 7','DOCK 7','#ffb000'],['СКЛАД','DEPOT','#2ee88a'],['РЫБА','FISH','#ff8fd0']],
   plan:[[50,100,50,0,0],[25,50,25,5,0],[25,50,25,-5,0],[50,50,50,3,10],[25,25,25,-6,-10],[50,100,50,0,0],[25,50,25,6,0],[50,50,50,-3,0],[25,25,25,4,10],[50,50,50,-4,-10],[50,100,50,0,0]]},
  {id:'hills', name:{ru:'Холмы', en:'The Hills'},
   theme:{sky:['#0a0420','#3a0d4a','#a8326e'], ground:['#160f26','#1a122d'], road:['#2d2438','#33293f'], rumble:['#ff8a1f','#f4e9ff'], fog:'#2a0d33', lane:'#f4e9ff'},
   signs:[['МОТЕЛЬ','MOTEL','#b28cff'],['ТУРБО','TURBO','#ff8a1f'],['ВИД','VIEW','#ffd21f'],['КАФЕ','CAFE','#ff2d6f']],
   plan:[[25,50,25,0,40],[25,50,25,0,-40],[50,50,50,-4,30],[50,50,50,4,-30],[25,25,25,0,50],[25,25,25,0,-50],[50,100,50,-2,20],[25,50,25,5,-20],[25,50,25,-5,35],[50,50,50,0,-35],[50,80,50,0,0]]},
  {id:'finale', name:{ru:'Логово Шершней', en:'Hornets\' Nest'},
   theme:{sky:['#12020a','#3d0718','#8a1030'], ground:['#140810','#190a14'], road:['#2a1a22','#302028'], rumble:['#2ee88a','#0d0d0d'], fog:'#22060f', lane:'#2ee88a'},
   signs:[['ШЕРШНИ','HORNETS','#2ee88a'],['СТОП','STOP','#ff2d55'],['ЗОНА','ZONE','#ffd21f'],['24/7','24/7','#19d3ff']],
   plan:[[50,50,50,0,20],[25,25,25,-6,0],[25,25,25,6,-20],[50,100,50,0,30],[25,50,25,-5,-30],[25,50,25,5,0],[50,50,50,-3,25],[25,25,25,6,-25],[25,25,25,-6,0],[50,50,50,4,15],[50,100,50,0,-15],[50,80,50,0,0]]},
];

// ---------- ПЕРСОНАЖИ ----------
GAME.PEOPLE = {
  mira:  {name:{ru:'Мира', en:'Mira'},   role:{ru:'механик', en:'mechanic'},          color:'#19d3ff'},
  kobra: {name:{ru:'Кобра',en:'Cobra'},  role:{ru:'лидер «Шершней»', en:'Hornets leader'}, color:'#2ee88a'},
  dj:    {name:{ru:'Диджей Лис', en:'DJ Fox'}, role:{ru:'ночное радио', en:'night radio'}, color:'#ff8a1f'},
};

// ---------- ГЛАВЫ СЮЖЕТА ----------
// goal — главное задание (нужно для следующей главы, даёт 1 звезду).
// bonus — две дополнительные звезды. Типы целей: place (место не хуже N), kos (разбить N), combo (серия N подряд).
// boss — главный соперник гонки. before/after — разговор до и после.
GAME.SEASONS = [{id:1, name:{ru:'Сезон 1: Неоновый город', en:'Season 1: Neon City'}}];
GAME.CHAPTERS = [
  {id:'s1c1', season:1, track:'center', title:{ru:'Первая ночь', en:'First Night'},
   goal:{type:'place', n:3}, bonus:[{type:'place', n:1},{type:'kos', n:1}],
   before:[['mira',{ru:'Привет! Я Мира, у меня гараж на углу. Слышала, ты хочешь гонять по ночному городу?', en:'Hi! I\'m Mira, I run the garage on the corner. Heard you want to race the night city?'}],
           ['mira',{ru:'Для начала просто доедь в тройке. Машина газует сама: рули и жми нитро.', en:'Start simple: finish in the top 3. The car drives itself, you steer and hit nitro.'}]],
   after:[['mira',{ru:'Неплохо для первого раза! Кажется, тебя заметили «Шершни».', en:'Not bad for a first run! Looks like the Hornets noticed you.'}]]},
  {id:'s1c2', season:1, track:'center', title:{ru:'Таран', en:'Takedown'},
   goal:{type:'kos', n:2}, bonus:[{type:'place', n:1},{type:'combo', n:2}],
   before:[['dj',{ru:'Это ночное радио! Говорят, «Шершни» толкают всех новичков с дороги.', en:'Night radio here! Word is the Hornets push every rookie off the road.'}],
           ['mira',{ru:'Отвечай тем же. Включи нитро и врежься в соперника сзади — он разлетится!', en:'Push back. Turn on nitro and hit a rival from behind — they\'ll wreck!'}]],
   after:[['kobra',{ru:'Кто разбивает моих ребят? Ну-ну. Посмотрим, как ты в порту поедешь.', en:'Who\'s wrecking my crew? Fine. Let\'s see how you drive at the harbor.'}]]},
  {id:'s1c3', season:1, track:'port', title:{ru:'Порт', en:'Harbor'},
   goal:{type:'place', n:2}, bonus:[{type:'place', n:1},{type:'kos', n:3}],
   before:[['kobra',{ru:'Хочешь в нашу лигу? Обгони моих ребят в порту. Финиш вторым — минимум.', en:'Want into our league? Beat my crew at the harbor. Second place, at least.'}]],
   after:[['mira',{ru:'Кобра злится. Это хороший знак!', en:'Cobra is angry. That\'s a good sign!'}]]},
  {id:'s1c4', season:1, track:'hills', title:{ru:'Холмы', en:'The Hills'},
   goal:{type:'kos', n:4}, bonus:[{type:'place', n:1},{type:'combo', n:3}],
   before:[['dj',{ru:'На холмах дорога прыгает вверх-вниз. За гребнем может ждать соперник!', en:'The hill road jumps up and down. A rival may wait behind every crest!'}],
           ['mira',{ru:'Разбей четверых. Подряд — ещё лучше.', en:'Wreck four of them. In a row is even better.'}]],
   after:[['kobra',{ru:'Хватит. Приезжай в наше логово. Один на один.', en:'Enough. Come to our nest. One on one.'}]]},
  {id:'s1c5', season:1, track:'finale', title:{ru:'Босс: Кобра', en:'Boss: Cobra'}, boss:{name:{ru:'Кобра',en:'Cobra'}, body:'#1b1b1b', dark:'#000000', stripe:'#2ee88a', speed:11700},
   goal:{type:'place', n:1}, bonus:[{type:'kos', n:3},{type:'combo', n:2}],
   before:[['kobra',{ru:'Один заезд. Победишь — эти улицы твои.', en:'One race. Win, and these streets are yours.'}],
           ['mira',{ru:'Кобра очень быстрая. Подсказка: таран её тоже остановит!', en:'Cobra is very fast. Tip: a takedown stops her too!'}]],
   after:[['kobra',{ru:'…Ладно. Ты быстрее. Пока что.', en:'…Fine. You\'re faster. For now.'}],
          ['mira',{ru:'Сезон 1 пройден! Новые главы — уже скоро.', en:'Season 1 complete! New chapters are coming soon.'}]]},
];
GAME.SOON = {ru:'Сезон 2 «Порт в огнях» — скоро!', en:'Season 2 "Harbor Lights" — coming soon!'};

// ---------- ТЕКСТЫ ИНТЕРФЕЙСА ----------
GAME.TEXT = {
  ru:{title:'Ночные гонки', story:'Сюжет', quick:'Свободный заезд', garage:'Гараж', back:'Назад', play:'В гонку!', next:'Дальше', again:'Ещё раз', menu:'В меню',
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
      goal:'Задание', bonus:'Бонус', install:'Установить на телефон', chooseTrack:'Выбери трассу', lang:'English', kmh:'км/ч', unlockCar:'Новая машина в гараже: ', boss:'БОСС'},
  en:{title:'Night Racers', story:'Story', quick:'Quick race', garage:'Garage', back:'Back', play:'Race!', next:'Next', again:'Retry', menu:'Menu',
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
      goal:'Goal', bonus:'Bonus', install:'Install on phone', chooseTrack:'Choose a track', lang:'Русский', kmh:'km/h', unlockCar:'New car in the garage: ', boss:'BOSS'},
};
