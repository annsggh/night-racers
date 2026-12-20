// ============================================================
//  НОЧНЫЕ ГОНКИ — МЕНЮ, СЮЖЕТ, ГАРАЖ, СОХРАНЕНИЕ, ЯЗЫК
// ============================================================
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TOUCH=matchMedia('(pointer:coarse)').matches;

// ---------- сохранение (только в этом браузере) ----------
const KEY='night-race-save-v1';
let save={lang:null,muted:false,car:'osa',stars:{},how:false,best:0};
try{Object.assign(save,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function store(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}}
if(!save.lang)save.lang='en';
window.LANG=save.lang;window.MUTED=save.muted;

const T=k=>GAME.TEXT[window.LANG][k];
const tr=o=>o?(o[window.LANG]??o.ru):'';
const starsOf=id=>save.stars[id]||[0,0,0];
const totalStars=()=>Object.values(save.stars).reduce((a,s)=>a+s.reduce((x,y)=>x+y,0),0);
const unlocked=i=>i===0||starsOf(GAME.CHAPTERS[i-1].id)[0]===1;
const carById=id=>GAME.CARS.find(c=>c.id===id)||GAME.CARS[0];
const curCar=()=>{const c=carById(save.car);return totalStars()>=c.stars?c:GAME.CARS[0]};

// ---------- язык ----------
function applyLang(){
  document.documentElement.lang=window.LANG;document.title=T('title');
  document.querySelectorAll('[data-t]').forEach(el=>{el.innerHTML=T(el.dataset.t)});
  $('muteBtn').innerHTML=T('sound')+'<br>'+(window.MUTED?T('off'):T('on'));
  $('news').innerHTML='<b>'+esc(T('news'))+'</b><br>'+GAME.NEWS.slice(0,2).map(n=>esc(n.v)+': '+esc(tr(n))).join('<br>');
  $('ver').textContent='v'+GAME.VERSION;
}
$('bLang').addEventListener('click',()=>{window.LANG=save.lang=window.LANG==='ru'?'en':'ru';store();applyLang();Race.menu('center',curCar())});
$('muteBtn').addEventListener('click',()=>{window.MUTED=save.muted=!window.MUTED;store();applyLang()});
addEventListener('keydown',e=>{if(e.code==='KeyM')$('muteBtn').click()});

// ---------- экраны ----------
const screens=['sMenu','sStory','sTalk','sHow','sResult','sGarage','sQuick'];
let cur='sMenu';
function show(id){screens.forEach(s=>$(s).classList.toggle('show',s===id));cur=id;$('muteBtn').style.display=id?'':'';
  if(id){const p=$(id).querySelector('[data-primary]:not([hidden])')||$(id).querySelector('button');setTimeout(()=>p&&p.focus({preventScroll:true}),30)}}
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>show('sMenu')));
addEventListener('keydown',e=>{
  if(e.code==='Enter'&&cur&&Race.state!=='race'&&Race.state!=='count'){const p=$(cur).querySelector('[data-primary]');if(p&&document.activeElement!==p&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){e.preventDefault();p.click()}}
});

// ---------- меню ----------
$('bStory').addEventListener('click',()=>{renderStory();show('sStory')});
$('bGarage').addEventListener('click',()=>{renderGarage();show('sGarage')});
$('bQuick').addEventListener('click',()=>{renderQuick();show('sQuick')});

// ---------- сюжет ----------
function starHTML(s){return s.map(v=>v?'★':'<span class="off">★</span>').join('')}
function renderStory(){
  const season=GAME.SEASONS[GAME.SEASONS.length-1];
  $('seasonName').textContent=tr(season.name);
  const max=GAME.CHAPTERS.length*3;$('starTotal').textContent=totalStars()+' / '+max;
  $('chList').innerHTML=GAME.CHAPTERS.map((c,i)=>{const tk=GAME.TRACKS.find(t=>t.id===c.track);const ok=unlocked(i);
    return '<button class="ch" data-i="'+i+'"'+(ok?'':' disabled')+'><span class="n">'+(ok?i+1:'🔒')+'</span><span class="tt"><b>'+esc(tr(c.title))+'</b>'+esc(tr(tk.name))+(c.boss?' · '+esc(T('boss')):'')+'</span><span class="st">'+starHTML(starsOf(c.id))+'</span></button>'}).join('')
    +'<div class="ch soon"><span class="n">?</span><span class="tt"><b>'+esc(tr(GAME.SOON))+'</b></span></div>';
  $('chList').querySelectorAll('button.ch').forEach(b=>b.addEventListener('click',()=>openChapter(+b.dataset.i)));
}
function goalText(g){return T('g_'+g.type)(g.n)}
function goalMet(g,r){return g.type==='place'?r.place<=g.n:g.type==='kos'?r.kos>=g.n:g.type==='combo'?r.maxCombo>=g.n:false}
function goalsList(c,res){const st=res?null:starsOf(c.id);
  return [[c.goal,T('goal')],[c.bonus[0],T('bonus')],[c.bonus[1],T('bonus')]].map(([g,tag],k)=>{const on=res?goalMet(g,res):st[k];
    return '<li><span class="s'+(on?'':' off')+'">★</span>'+esc(goalText(g))+'<span class="tag">'+esc(tag)+'</span></li>'}).join('')}

let talk=null; // {lines, i, done}
function startTalk(title,lines,goalsHTML,onDone){talk={lines,i:0,onDone,goalsHTML,title};stepTalk();show('sTalk')}
function stepTalk(){const [who,txt]=talk.lines[talk.i];const p=GAME.PEOPLE[who];
  $('talkTitle').textContent=talk.title;
  $('ava').style.background=p.color;$('ava').textContent=tr(p.name)[0];
  $('who').innerHTML='<span style="color:'+p.color+'">'+esc(tr(p.name))+'</span><small>'+esc(tr(p.role))+'</small>';
  $('sayText').textContent=tr(txt);
  const last=talk.i===talk.lines.length-1;
  $('talkGoals').innerHTML=last&&talk.goalsHTML?talk.goalsHTML:'';
  $('talkNext').textContent=last&&talk.goalsHTML?T('play'):T('next');
  $('talkNext').focus({preventScroll:true});
}
$('talkNext').addEventListener('click',()=>{if(talk.i<talk.lines.length-1){talk.i++;stepTalk()}else talk.onDone()});
$('talkBack').addEventListener('click',()=>{renderStory();show('sStory')});

let chapterIdx=-1;
function openChapter(i){chapterIdx=i;const c=GAME.CHAPTERS[i];Race.menu(c.track,curCar());
  startTalk((i+1)+'. '+tr(c.title),c.before,goalsList(c),()=>beginRace())}
function beginRace(){
  if(!save.how){show('sHow');return}
  show(null);
  const c=chapterIdx>=0?GAME.CHAPTERS[chapterIdx]:null;
  Race.start({track:c?c.track:quickTrack,car:curCar(),boss:c&&c.boss||null,onFinish:finished});
}
$('howGo').addEventListener('click',()=>{save.how=true;store();beginRace()});

// ---------- результат ----------
let lastRes=null,newCar=null;
function finished(r){lastRes=r;document.body.classList.remove('racing');const c=chapterIdx>=0?GAME.CHAPTERS[chapterIdx]:null;
  const before=totalStars();
  if(r.score>save.best)save.best=r.score;
  $('rTitle').textContent=r.place===1?T('win'):T('fin');
  $('rPlace').textContent=r.place;$('rTime').textContent=fmtT(r.time);$('rKos').textContent=r.kos;$('rScore').textContent=r.score;
  newCar=null;
  if(c){const got=[c.goal,c.bonus[0],c.bonus[1]].map(g=>goalMet(g,r)?1:0);const old=starsOf(c.id);save.stars[c.id]=old.map((v,k)=>v||got[k]);
    $('rGoal').innerHTML=got[0]?'<span class="ok">'+esc(T('goalDone'))+'</span>':'<span class="bad">'+esc(T('goalFail'))+'</span>';
    $('rGoals').innerHTML=goalsList(c,r);
    const after=totalStars();newCar=GAME.CARS.find(x=>x.stars>before&&x.stars<=after);
    $('rTip').textContent=newCar?T('unlockCar')+tr(newCar.name)+'!':T('scoreHelp');
    $('rNext').textContent=got[0]?T('next'):T('again');$('rNext').dataset.act=got[0]?'next':'again';
  } else {$('rGoal').innerHTML='';$('rGoals').innerHTML='';$('rTip').textContent=T('best')+save.best+'. '+T('scoreHelp');$('rNext').textContent=T('again');$('rNext').dataset.act='again'}
  $('rAgain').hidden=$('rNext').dataset.act==='again';
  store();show('sResult');
}
function fmtT(s){const m=Math.floor(s/60),x=s-m*60;return m+':'+(x<10?'0':'')+x.toFixed(1)}
$('rNext').addEventListener('click',()=>{if($('rNext').dataset.act==='again')return beginRace();
  const c=GAME.CHAPTERS[chapterIdx];startTalk((chapterIdx+1)+'. '+tr(c.title),c.after,null,()=>{Race.menu(c.track,curCar());renderStory();show('sStory')})});
$('rAgain').addEventListener('click',()=>beginRace());
$('rMenu').addEventListener('click',()=>{Race.menu('center',curCar());show('sMenu')});
$('pMenu').addEventListener('click',()=>{Race.quit();Race.menu('center',curCar());show('sMenu')});

// ---------- гараж ----------
function renderGarage(){const ts=totalStars();$('gStars').textContent=ts;
  const mx=Math.max(...GAME.CARS.map(c=>c.nitro)),ma=Math.max(...GAME.CARS.map(c=>c.acc));
  $('carList').innerHTML=GAME.CARS.map(c=>{const open=ts>=c.stars,sel=curCar().id===c.id;
    return '<div class="car'+(sel?' sel':'')+'"><canvas data-car="'+c.id+'" width="240" height="140"></canvas><b>'+esc(tr(c.name))+'</b><p>'+esc(tr(c.about))+'</p>'
    +'<div class="bars"><div>'+(window.LANG==='ru'?'Скорость':'Speed')+'<i style="width:'+Math.round(c.nitro/mx*100)+'%"></i></div><div>'+(window.LANG==='ru'?'Разгон':'Accel')+'<i style="width:'+Math.round(c.acc/ma*100)+'%"></i></div></div>'
    +(open?'<button class="'+(sel?'sec':'big')+'" data-pick="'+c.id+'"'+(sel?' disabled':'')+'>'+esc(sel?T('chosen'):T('choose'))+'</button>':'<button class="sec" disabled>🔒 '+esc(T('needStars'))+c.stars+'</button>')+'</div>'}).join('');
  $('carList').querySelectorAll('canvas').forEach(cv=>{const c=carById(cv.dataset.car);const g=cv.getContext('2d');g.drawImage(Race.carImg(c.body,c.dark,c.stripe),0,0);if(ts<c.stars){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(10,8,24,.75)';g.fillRect(0,0,240,140)}});
  $('carList').querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{save.car=b.dataset.pick;store();Race.menu('center',curCar());renderGarage()}));
}

// ---------- свободный заезд ----------
let quickTrack='center';
function renderQuick(){
  const open=new Set(GAME.CHAPTERS.filter((c,i)=>unlocked(i)).map(c=>c.track));
  $('trList').innerHTML=GAME.TRACKS.map(t=>{const ok=open.has(t.id);return '<button class="ch" data-t2="'+t.id+'"'+(ok?'':' disabled')+'><span class="n">'+(ok?'▶':'🔒')+'</span><span class="tt"><b>'+esc(tr(t.name))+'</b></span><span class="st" style="width:60px;height:18px;border-radius:6px;background:linear-gradient(90deg,'+t.theme.sky[1]+','+t.theme.rumble[0]+')"></span></button>'}).join('');
  $('trList').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{quickTrack=b.dataset.t2;chapterIdx=-1;beginRace()}));
}

// ---------- установка как приложение ----------
let installEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('bInstall').hidden=false});
$('bInstall').addEventListener('click',async()=>{if(!installEvt)return;installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;$('bInstall').hidden=true});
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}}

applyLang();
document.fonts&&document.fonts.ready.then(()=>Race.menu('center',curCar()));
Race.menu('center',curCar());
show('sMenu');
window.__ui={save,show};
})();
