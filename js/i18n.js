// ============================================================
//  ЯЗЫКИ ИГРЫ. Учим всегда английский, а подсказки и меню на языке игрока.
//  ru и en живут прямо в content.js ({ru:'…', en:'…'}).
//  Остальные языки лежат в js/lang/<код>.js и подключаются через GAME.addLang:
//    text: все надписи меню (те же ключи, что в GAME.TEXT.en),
//    t:    перевод по английскому тексту (реплики, названия, фразы словаря, новости),
//    g:    перевод отдельных слов для подсказки по нажатию.
//  Чего нет в переводе, показывается по-английски.
// ============================================================
GAME.LANGS = [['en','English'],['ru','Русский'],['es','Español'],['fr','Français'],['de','Deutsch'],['it','Italiano'],['zh','中文']];
GAME.I18N = {};
GAME.addLang = function(code, pack){GAME.I18N[code]=pack; if(pack.text) GAME.TEXT[code]=pack.text};
// Надпись интерфейса
GAME.T = function(k){const L=window.LANG||'en';const t=GAME.TEXT[L];return t&&t[k]!==undefined?t[k]:GAME.TEXT.en[k]};
// Текст {ru, en} на языке игрока (для меню и названий)
GAME.tr = function(o){if(!o)return'';const L=window.LANG||'en';if(o[L]!==undefined)return o[L];const p=GAME.I18N[L];
  if(p&&p.t&&o.en!==undefined&&p.t[o.en]!==undefined)return p.t[o.en];return o.en!==undefined?o.en:(o.ru||'')};
// Перевод английской реплики/фразы для подсказки. '' — переводить не надо (английский) или нечем.
GAME.trans = function(en, ru){const L=window.LANG||'en';if(L==='en')return'';if(L==='ru')return ru||'';const p=GAME.I18N[L];return p&&p.t&&p.t[en]||''};
// Значение фразы из «Словаря гонщика» на языке игрока (для английского — простое объяснение)
GAME.meaning = function(w){const L=window.LANG||'en';if(L==='ru')return w[1];const p=GAME.I18N[L];return p&&p.t&&p.t[w[0]]||w[0]};
// Перевод слова по нажатию
GAME.gloss = function(word){const L=window.LANG||'en';if(L==='ru')return GAME.GLOSSARY[word]||'';const p=GAME.I18N[L];return p&&p.g&&p.g[word]||''};
// Язык телефона → язык игры
GAME.detectLang = function(){const codes=GAME.LANGS.map(x=>x[0]);let list=[];try{list=navigator.languages||[navigator.language]}catch(e){}
  for(const l of list){const c=String(l).slice(0,2).toLowerCase();if(codes.includes(c))return c}
  try{if(/^(Europe\/(Moscow|Samara|Kaliningrad|Volgograd|Kirov|Astrakhan|Saratov|Ulyanovsk|Simferopol)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Barnaul|Tomsk|Novokuznetsk|Krasnoyarsk|Irkutsk|Chita|Yakutsk|Khandyga|Vladivostok|Ust-Nera|Magadan|Sakhalin|Srednekolymsk|Kamchatka|Anadyr))$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone))return'ru'}catch(e){}
  return'en'};
