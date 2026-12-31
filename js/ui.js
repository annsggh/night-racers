// ============================================================
//  ГОНКИ CURIOUS FOX — МЕНЮ, СЮЖЕТ, ГАРАЖ, СОХРАНЕНИЕ, ЯЗЫК
// ============================================================
(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TOUCH=matchMedia('(pointer:coarse)').matches;

// ---------- сохранение (только в этом браузере) ----------
const KEY='night-race-save-v1';
let save={lang:null,muted:false,car:'osa',stars:{},quiz:{},how:false,best:0,tr:true,voice:true,daily:{last:'',streak:0,max:0,best:0,bestDay:''},boost:false};
try{Object.assign(save,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function store(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}}
if(!save.lang||!GAME.LANGS.some(l=>l[0]===save.lang))save.lang=GAME.detectLang();
save.quiz=save.quiz||{};save.daily=Object.assign({last:'',streak:0,max:0,best:0,bestDay:''},save.daily||{});
window.LANG=save.lang;window.MUTED=save.muted;

const T=GAME.T;
const tr=GAME.tr;
const starsOf=id=>save.stars[id]||[0,0,0];
const totalStars=()=>Object.values(save.stars).reduce((a,s)=>a+s.reduce((x,y)=>x+y,0),0)+Object.values(save.quiz).filter(Boolean).length;
const unlocked=i=>{const c=GAME.CHAPTERS[i];return !!c&&(c.course?c.ready:(i===0||starsOf(GAME.CHAPTERS[i-1].id)[0]===1))};
const carById=id=>GAME.CARS.find(c=>c.id===id)||GAME.CARS[0];
const carOpen=c=>totalStars()>=c.stars&&(save.daily.max||0)>=(c.streak||0);
const curCar=()=>{const c=carById(save.car);return carOpen(c)?c:GAME.CARS[0]};
function dayKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayNum(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
const dailyTrack=()=>{const tracks=GAME.TRACKS.filter(t=>!t.course&&(t.id!=='dock9'||GAME.CHAPTERS.some((c,i)=>c.track===t.id&&unlocked(i))));return tracks[dayNum()%tracks.length]}
const phraseOfDay=()=>{const all=GAME.CHAPTERS.filter(c=>!c.course).flatMap(c=>c.words);return all[dayNum()%all.length]};
function curGlow(){let g=null;for(const r of GAME.STREAK_REWARDS)if(r.glow&&(save.daily.max||0)>=r.days)g=r.glow;return g}
function liveStreak(){const y=new Date();y.setDate(y.getDate()-1);return save.daily.last===dayKey()||save.daily.last===dayKey(y)?save.daily.streak:0}

// ---------- язык ----------
function applyLang(){
  if(GAME.Course&&(!cur||cur==='sMenu'||cur==='sSettings'||cur==='sStory'||cur==='sDictList')&&Race.state!=='race'&&Race.state!=='count')GAME.Course.apply(window.LANG);
  document.documentElement.lang=window.LANG;document.title=T('title');
  document.querySelectorAll('[data-t]').forEach(el=>{el.innerHTML=T(el.dataset.t)});
  $('muteBtn').innerHTML=T('sound')+'<br>'+(window.MUTED?T('off'):T('on'));
  $('news').innerHTML='<b>'+esc(T('news'))+'</b><br>'+GAME.NEWS.slice(0,2).map(n=>esc(n.v)+': '+esc(tr(n))).join('<br>');
  $('ver').textContent='v'+GAME.VERSION;$('bLang').value=window.LANG;
  $('bDaily').textContent=T('daily')+(liveStreak()?' · 🔥'+liveStreak():'')+' · '+tr(dailyTrack().city);
}
$('bLang').innerHTML=GAME.LANGS.map(l=>'<option value="'+l[0]+'">'+esc(l[1])+'</option>').join('');
$('bLang').addEventListener('change',()=>{window.LANG=save.lang=$('bLang').value;store();applyLang();renderRadio();Race.menu('center',curCar());refreshCourse()});
$('muteBtn').addEventListener('click',()=>{window.MUTED=save.muted=!window.MUTED;store();applyLang()});
addEventListener('keydown',e=>{if(e.code==='KeyM')$('muteBtn').click()});

// ---------- экраны ----------
const screens=['sChallenge','sSettings','sMenu','sStory','sTalk','sHow','sResult','sGarage','sQuick','sDict','sDictList'];
let cur='sMenu';
function show(id){hidePop();if(id!=='sTalk'&&id!=='sDict')stopSpeak();screens.forEach(s=>$(s).classList.toggle('show',s===id));cur=id;$('muteBtn').style.display=id?'':'';if(id==='sMenu')refreshCourse();
  if(id){const p=$(id).querySelector('[data-primary]:not([hidden])')||$(id).querySelector('button');setTimeout(()=>p&&p.focus({preventScroll:true}),30)}}
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>show('sMenu')));
addEventListener('keydown',e=>{
  if(e.code==='Enter'&&cur&&Race.state!=='race'&&Race.state!=='count'){const p=$(cur).querySelector('[data-primary]');if(p&&document.activeElement!==p&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){e.preventDefault();p.click()}}
});

// ---------- английский: речь, перевод слов ----------
const synth=window.speechSynthesis;let enVoice=null;
function pickVoice(){try{const vs=synth.getVoices().filter(v=>/^en/i.test(v.lang));enVoice=vs.find(v=>/en-US/i.test(v.lang)&&/Google|Samantha|Natural|Aria|Jenny/i.test(v.name))||vs.find(v=>/en-US/i.test(v.lang))||vs[0]||null}catch(e){}}
if(synth){pickVoice();synth.onvoiceschanged=pickVoice}
let synthReady=false;
function wakeSynth(){if(!synth||synthReady)return;synthReady=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}catch(e){}}
['pointerdown','touchend','keydown'].forEach(t=>addEventListener(t,wakeSynth,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){try{synth&&synth.cancel()}catch(e){}}});
function speak(text,v){if(!synth||window.MUTED)return;try{if(!enVoice)pickVoice();const busy=synth.speaking||synth.pending;synth.cancel();if(synth.paused)synth.resume();
  const go=()=>{try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';if(enVoice)u.voice=enVoice;u.pitch=v&&v.pitch||1;u.rate=v&&v.rate||1;synth.speak(u)}catch(e){}};
  // Android Chrome теряет фразу, если speak() идёт сразу за cancel(): даём паузу.
  if(busy)setTimeout(go,120);else go()}catch(e){}}
function stopSpeak(){try{synth&&synth.cancel()}catch(e){}}
function toolLabels(){$('tTr').textContent=T('translate')+': '+(save.tr?T('on'):T('off'));$('tVoice').textContent=T('voice')+': '+(save.voice?T('on'):T('off'))}
function renderLine(en){$('sayText').innerHTML=en.split(/(\s+)/).map(t=>{const w=t.toLowerCase().replace(/[^a-z']/g,'').replace(/^'+|'+$/g,'');return w?'<span class="w" data-w="'+esc(w)+'">'+esc(t)+'</span>':esc(t)}).join('');
  $('sayText').querySelectorAll('.w').forEach(el=>el.addEventListener('click',e=>{e.stopPropagation();wordPop(el)}))}
function wordPop(el){const w=el.dataset.w,pop=$('wpop');document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'));el.classList.add('on');
  const ru=GAME.gloss(w);pop.innerHTML='<b>'+esc(w)+'</b>'+(ru?esc(ru):'')+' <button class="sec sm" id="popSay" style="margin-left:6px">🔊</button>';pop.hidden=false;
  const r=el.getBoundingClientRect();pop.style.left=Math.max(8,Math.min(innerWidth-270,r.left))+'px';pop.style.top=(r.bottom+8)+'px';
  speak(w,{rate:.85});$('popSay').addEventListener('click',ev=>{ev.stopPropagation();speak(w,{rate:.7})})}
function hidePop(){const p=$('wpop');if(p)p.hidden=true;document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'))}
addEventListener('click',e=>{if(!e.target.closest('#wpop'))hidePop()});

// ---------- Словарь гонщика и квиз ----------
let dictIdx=-1,dictFromStory=false,quiz=null;
function openDict(i,fromStory){dictIdx=i;dictFromStory=!!fromStory;quiz=null;renderDict();show('sDict')}
const lessonLabel=n=>window.LANG==='zh'?'第 '+n+' 课 →':T('lessonW')+' '+n+' →';
function lessonsHTML(c){const ls=(c.lessons||[]).filter(n=>Number.isInteger(n)&&n>0);
  return '<div class="lessons"><p class="tip">🦊 '+esc(T('lessonTip'))+'</p>'+ls.map(n=>'<a class="sec sm" href="'+esc(GAME.lessonUrl(n,window.LANG))+'" target="_blank" rel="noopener">'+esc(lessonLabel(n))+'</a>').join('')
    +'<a class="sec sm" href="'+esc(GAME.courseUrl(window.LANG))+'" target="_blank" rel="noopener">'+esc(T('allLessons'))+'</a></div>'}
function renderDict(){const c=GAME.CHAPTERS[dictIdx];$('dTitle').textContent=(dictIdx+1)+'. '+tr(c.title);
  if(!quiz){$('dBody').innerHTML='<div>'+c.words.map((w,k)=>'<div class="phr"><b>'+esc(w[0])+'</b><span>'+esc(GAME.meaning(w))+'</span><button class="sec sm" data-say="'+k+'" aria-label="'+esc(T('listen'))+'">🔊</button>'+(SR?'<button class="sec sm" data-rep="'+k+'" aria-label="'+esc(T('repeat'))+'">🎤</button>':'')+'</div>').join('')+'</div><div class="rep" id="dRep"></div>'+lessonsHTML(c)+'<p class="tip" style="margin-top:12px">'+esc(save.quiz[c.id]?T('quizRepeat'):T('dictStar'))+': ★</p>';
    $('dBody').querySelectorAll('[data-say]').forEach(b=>b.addEventListener('click',()=>speak(c.words[+b.dataset.say][0],{rate:.85})));
    $('dBody').querySelectorAll('[data-rep]').forEach(b=>b.addEventListener('click',()=>repeatAfter(c.words[+b.dataset.rep][0],$('dRep'))));
    $('dBtns').innerHTML='<button class="big" id="dQuiz" data-primary>'+esc(T('quiz'))+'</button><button class="sec" id="dBack">'+esc(dictFromStory?T('next'):T('back'))+'</button>';
    $('dQuiz').addEventListener('click',startQuiz);$('dBack').addEventListener('click',dictExit);setTimeout(()=>$('dQuiz').focus(),30);return}
  const q=quiz.qs[quiz.i];
  const question=q.prompt?esc(q.prompt):esc(T('quizQ'))+' <b style="color:var(--c)">'+esc(q.en)+'</b> <button class="sec sm" id="qSay">🔊</button>';
  $('dBody').innerHTML='<p class="tip">'+esc(T('qOf'))+(quiz.i+1)+' / '+quiz.qs.length+'</p><p class="lead">'+question+'</p><div class="opts">'+q.opts.map((o,k)=>'<button class="opt" data-k="'+k+'">'+esc(o)+'</button>').join('')+'</div><p id="qMsg"></p>';
  if(!q.prompt){$('qSay').addEventListener('click',()=>speak(q.en,{rate:.85}));speak(q.en,{rate:.85})}
  $('dBody').querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>answer(+b.dataset.k,b)));
  $('dBtns').innerHTML='<button class="sec" id="dBack">'+esc(T('back'))+'</button>';$('dBack').addEventListener('click',()=>{quiz=null;renderDict()});
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function startQuiz(){const c=GAME.CHAPTERS[dictIdx];if(c.course){if(!c.ready||c.lessonQuiz.length<3)return;quiz={i:0,ok:0,qs:shuffle(c.lessonQuiz.slice()).slice(0,3).map(q=>({...q,opts:shuffle(q.opts.slice())}))};renderDict();return}
  const all=[...new Set(GAME.CHAPTERS.filter(x=>!x.course).flatMap(x=>x.words.map(w=>GAME.meaning(w))).filter(Boolean))];
  quiz={i:0,ok:0,qs:shuffle(c.words.slice()).slice(0,3).map(w=>{const m=GAME.meaning(w);return {en:w[0],right:m,opts:shuffle([m,...shuffle(all.filter(x=>x!==m)).slice(0,2)])}})};renderDict()}
function answer(k,btn){const q=quiz.qs[quiz.i];if(q.done)return;q.done=1;const ok=q.opts[k]===q.right;
  $('dBody').querySelectorAll('.opt').forEach((b,j)=>{if(q.opts[j]===q.right)b.classList.add('right')});if(!ok)btn.classList.add('wrong');if(ok)quiz.ok++;
  setTimeout(()=>{quiz.i++;if(quiz.i<quiz.qs.length)return renderDict();const c=GAME.CHAPTERS[dictIdx];const all=quiz.ok===quiz.qs.length;
    if(all){save.quiz[c.id]=1;store()}
    $('dBody').innerHTML='<p class="lead '+(all?'ok':'bad')+'">'+esc(all?T('quizDone'):T('quizWrong'))+'</p>';
    $('dBtns').innerHTML=(all?'':'<button class="big" id="dQuiz" data-primary>'+esc(T('again'))+'</button>')+'<button class="'+(all?'big':'sec')+'" id="dBack">'+esc(dictFromStory?T('next'):T('back'))+'</button>';
    if(!all)$('dQuiz').addEventListener('click',startQuiz);$('dBack').addEventListener('click',dictExit);quiz=null},900)}
function dictExit(){if(dictFromStory){renderStory();show('sStory')}else{renderDictList();show('sDictList')}}
function renderDictList(){if(GAME.Course)GAME.Course.apply(window.LANG);const done=GAME.CHAPTERS.map((c,i)=>[c,i]).filter(([c,i])=>unlocked(i));
  $('dlList').innerHTML=done.length?done.map(([c,i])=>'<button class="ch" data-i="'+i+'"><span class="n">'+(i+1)+'</span><span class="tt"><b>'+esc(tr(c.title))+'</b>'+esc(c.words.map(w=>w[0]).join(' · '))+'</span><span class="st">'+(save.quiz[c.id]?'★':'<span class="off">★</span>')+'</span></button>').join(''):'<p class="tip">'+esc(T('dictEmpty'))+'</p>';
  $('dlList').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>openDict(+b.dataset.i,false)))}

// ---------- ночное радио Curious Fox ----------
function renderRadio(){const all=GAME.CHAPTERS.flatMap(c=>c.words);const d=new Date();const day=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);const w=all[day%all.length];const fox=GAME.PEOPLE.dj;
  const url=GAME.courseUrl(window.LANG);
  $('radio').innerHTML='<div class="ava" style="background:'+fox.color+'">F</div><div style="flex:1"><small>'+esc(T('radio'))+' · Curious Fox</small><div>'+esc(T('phraseDay'))+': <b style="color:var(--c)">'+esc(w[0])+'</b>'+(window.LANG!=='en'?' — '+esc(GAME.meaning(w)):'')+'</div>'+(url?'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(T('course'))+'</a>':'<small>'+esc(T('courseSoon'))+'</small>')+(GAME.TIKTOK_URL?' · <a href="'+esc(GAME.TIKTOK_URL)+'" target="_blank" rel="noopener">TikTok</a>':'')+'</div><button class="sec sm" id="rSay" aria-label="'+esc(T('listen'))+'">🔊</button>';
  $('rSay').addEventListener('click',()=>speak(w[0],fox.voice))}

// ---------- клип для TikTok ----------
let clipBlob=null,clipUrl=null;
function showClip(p){const box=$('clipBox');clipBlob=null;if(clipUrl){URL.revokeObjectURL(clipUrl);clipUrl=null}$('clipVid').removeAttribute('src');
  if(!p){box.hidden=true;return}box.hidden=false;$('clipMsg').textContent=T('clipMaking');$('clipShare').hidden=true;$('clipSave').hidden=true;
  p.then(b=>{if(!b||b.size<5000){$('clipMsg').textContent=T('clipNone');return}clipBlob=b;clipUrl=URL.createObjectURL(b);$('clipVid').src=clipUrl;$('clipVid').play().catch(()=>{});
    $('clipMsg').textContent='#CuriousFoxRacing @curious_fox_al';$('clipShare').textContent=T('clipShare');$('clipSave').textContent=T('clipSave');
    const f=clipFile();$('clipShare').hidden=!(navigator.canShare&&f&&navigator.canShare({files:[f]}));$('clipSave').hidden=false}).catch(()=>{$('clipMsg').textContent=T('clipNone')})}
function clipFile(){if(!clipBlob)return null;const ext=/mp4/.test(clipBlob.type)?'mp4':'webm';try{return new File([clipBlob],'curious-fox-racing-'+dayKey()+'.'+ext,{type:clipBlob.type})}catch(e){return null}}
const SITE='https://annsggh.github.io/night-racers/';
$('clipShare').addEventListener('click',async()=>{const f=clipFile();try{await navigator.share({files:[f],title:'Curious Fox Racing',text:'Curious Fox Racing 🏁 '+SITE+' #CuriousFoxRacing @curious_fox_al'})}catch(e){if(e&&e.name!=='AbortError')$('clipMsg').textContent=T('clipFail')+SITE}});
$('clipSave').addEventListener('click',()=>{const f=clipFile();if(!f)return;try{const a=document.createElement('a');a.href=clipUrl;a.download=f.name;document.body.appendChild(a);a.click();a.remove();if(window.top!==window)$('clipMsg').textContent=T('clipFail')+SITE}catch(e){$('clipMsg').textContent=T('clipFail')+SITE}});

// ---------- «Повтори за Мирой» ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const norm=t=>t.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);
function repeatAfter(target,out){if(!SR){out.textContent=T('noMic');return}stopSpeak();let r;try{r=new SR()}catch(e){out.textContent=T('noMic');return}
  window.audioSession&&window.audioSession('play-and-record');r.lang='en-US';r.interimResults=false;r.maxAlternatives=3;out.textContent=T('listening');
  r.onend=()=>{window.audioSession&&window.audioSession('playback')};
  r.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript);const want=norm(target);let best=null,bs=-1;
    for(const a of alts){const got=norm(a);const pool=got.slice();let hit=0;const marks=want.map(w=>{const i=pool.indexOf(w);if(i>=0){pool.splice(i,1);hit++;return 1}return 0});const sc=hit/want.length;if(sc>bs){bs=sc;best={a,marks}}}
    const ok=bs>=.7;if(ok){save.boost=true;store()}
    const tw=target.split(/\s+/);out.innerHTML=esc(T('heard'))+'«'+esc(best.a)+'» — '+tw.map((w,i)=>'<span class="'+(best.marks[i]?'hit':'miss')+'">'+esc(w)+'</span>').join(' ')+'<br><b class="'+(ok?'ok':'bad')+'">'+esc(ok?T('great'):T('tryAgain'))+'</b>'};
  r.onerror=e=>{out.textContent=e.error==='no-speech'?T('tryAgain'):T('noMic')};
  try{r.start()}catch(e){window.audioSession&&window.audioSession('playback');out.textContent=T('noMic')}}
$('tRepeat').hidden=!SR;
$('tRepeat').addEventListener('click',()=>{if(talk&&talk.cur)repeatAfter(talk.cur[1],$('repRes'))});

// ---------- меню ----------
$('bStory').addEventListener('click',()=>{renderStory();show('sStory');refreshCourse()});
$('bCourseSync').addEventListener('click',()=>refreshCourse(true));
$('bGarage').addEventListener('click',()=>{renderGarage();show('sGarage')});
$('bSettings').addEventListener('click',()=>{renderSettings();show('sSettings')});
$('bDaily').addEventListener('click',()=>{chapterIdx=-2;beginRace()});
$('bDict').addEventListener('click',()=>{renderDictList();show('sDictList');refreshCourse()});
$('bQuick').addEventListener('click',()=>{renderQuick();show('sQuick')});

// ---------- сюжет ----------
function starHTML(s){return s.map(v=>v?'★':'<span class="off">★</span>').join('')}
function renderStory(){
  if(GAME.Course)GAME.Course.apply(window.LANG);renderCourseStatus();
  const season=[...GAME.SEASONS].reverse().find(s=>GAME.CHAPTERS.some((c,i)=>c.season===s.id&&unlocked(i)))||GAME.SEASONS[0];
  $('seasonName').textContent=tr(season.name);
  const max=GAME.CHAPTERS.length*4;renderRadio();$('starTotal').textContent=totalStars()+' / '+max;
  $('chList').innerHTML=GAME.CHAPTERS.map((c,i)=>{const tk=GAME.TRACKS.find(t=>t.id===c.track);const ok=unlocked(i);const detail=c.course&&!c.ready?T('coursePending'):tr(tk.city)+' · '+tr(tk.name)+(c.boss?' · '+T('boss'):'');
    const group=GAME.SEASONS.find(s=>s.id===c.season);const heading=group&&(i===0||GAME.CHAPTERS[i-1].season!==c.season)?'<h3 class="season-break">'+esc(tr(group.name))+'</h3>':'';
    return heading+'<button class="ch" data-i="'+i+'"'+(ok?'':' disabled')+'><span class="n">'+(ok?i+1:'🔒')+'</span><span class="tt"><b>'+esc(tr(c.title))+'</b>'+esc(detail)+'</span><span class="st">'+starHTML([...starsOf(c.id),save.quiz[c.id]?1:0])+'</span></button>'}).join('')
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
  renderLine(txt.en);$('repRes').textContent='';const tx=save.tr?(txt.courseLang?(txt.courseLang===window.LANG&&window.LANG!=='en'?txt.local:''):GAME.trans(txt.en,txt.ru)):'';$('sayRu').textContent=tx;$('sayRu').hidden=!tx;
  $('tTr').hidden=window.LANG==='en';toolLabels();talk.cur=[who,txt.en];if(save.voice)speak(txt.en,p.voice);
  const last=talk.i===talk.lines.length-1;
  $('talkGoals').innerHTML=last&&talk.goalsHTML?talk.goalsHTML:'';
  $('talkNext').textContent=last&&talk.goalsHTML?T('play'):T('next');
  $('talkNext').focus({preventScroll:true});
}
$('tSpeak').addEventListener('click',()=>{if(talk&&talk.cur)speak(talk.cur[1],GAME.PEOPLE[talk.cur[0]].voice)});
$('tTr').addEventListener('click',()=>{save.tr=!save.tr;store();stepTalk()});
$('tVoice').addEventListener('click',()=>{save.voice=!save.voice;store();if(!save.voice)stopSpeak();toolLabels()});
$('talkNext').addEventListener('click',()=>{if(talk.i<talk.lines.length-1){talk.i++;stepTalk()}else talk.onDone()});
$('talkBack').addEventListener('click',()=>{renderStory();show('sStory')});

let chapterIdx=-1,raceSerial=0;
function openChapter(i){const c=GAME.CHAPTERS[i];if(!c||(c.course&&!c.ready))return;chapterIdx=i;Race.menu(c.track,curCar());
  startTalk((i+1)+'. '+tr(c.title),c.before,goalsList(c),()=>beginRace())}
// ---------- вызов другу: «Побей моё время» ----------
// Ссылка ?vs=<трасса>~<время в десятых секунды>. Друг едет ту же трассу против этого времени. Ничего личного в ссылке нет.
let challenge=null,lastTrack='center';
const fmtSec=s=>window.LANG==='zh'?s.toFixed(1)+' 秒':s.toFixed(1)+' '+T('chSec');
function trackOK(id){if(GAME.Course)GAME.Course.apply(window.LANG);return GAME.TRACKS.find(t=>t.id===id)}
function parseVs(v){const m=/^([a-z0-9-]{1,40})~(\d{2,5})$/.exec(v||'');if(!m)return null;const time=+m[2]/10;if(time<10||time>1800||!trackOK(m[1]))return null;return {track:m[1],time}}
function openChallenge(ch){challenge=ch;const tk=trackOK(ch.track);Race.menu(ch.track,curCar());
  $('chInfo').innerHTML=esc(T('chFriend'))+': <b style="color:var(--y)">'+esc(fmtT(ch.time))+'</b><br>'+esc(tr(tk.city))+' · '+esc(tr(tk.name));show('sChallenge')}
$('chGo').addEventListener('click',()=>{if(!challenge)return;chapterIdx=-3;beginRace()});
$('rChallenge').addEventListener('click',async()=>{if(!lastRes)return;const tk=trackOK(lastTrack);if(!tk)return;
  const url=SITE+'?vs='+encodeURIComponent(lastTrack)+'~'+Math.round(lastRes.time*10);
  const text=T('chShareText')+' '+fmtT(lastRes.time)+' · '+tr(tk.city)+' · '+tr(tk.name)+' 🏁';const msg=$('chMsg'),box=$('chLink');
  try{if(navigator.share){await navigator.share({title:'Curious Fox Racing',text,url});msg.textContent=T('chSent');return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text+' '+url);msg.textContent=T('chCopied');box.hidden=true;return}catch(e){}
  msg.textContent=T('chCopyHand');box.value=url;box.hidden=false;box.focus();box.select()});
setInterval(()=>{const hud=$('chHud');const on=chapterIdx===-3&&challenge&&document.body.classList.contains('racing')&&(Race.state==='race'||Race.state==='count');
  hud.hidden=!on;if(!on)return;const t=Race.state==='race'?Race.elapsed:0;hud.textContent='🏁 '+fmtT(t)+' / '+fmtT(challenge.time);hud.className=t>challenge.time?'behind':''},200);

function beginRace(){
  if(!save.how){show('sHow');return}
  show(null);
  const c=chapterIdx>=0?GAME.CHAPTERS[chapterIdx]:null;
  const track=chapterIdx===-3&&challenge?challenge.track:chapterIdx===-2?dailyTrack().id:c?c.track:quickTrack;lastTrack=track;const tk=GAME.TRACKS.find(t=>t.id===track);const ph=phraseOfDay();
  const boost=!!save.boost;save.boost=false;store();
  raceSerial++;Race.start({track,car:curCar(),boss:c&&c.boss||null,glow:curGlow(),nitroFull:boost,onFinish:finished,rec:{city:tr(tk.city),phrase:ph[0],meaning:window.LANG==='ru'?ph[1]:'',tag:'@curious_fox_al'}});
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
  } else if(chapterIdx===-3&&challenge){const d=challenge.time-r.time;const won=d>0;
    $('rGoal').innerHTML=won?'<span class="ok">'+esc(T('chWin'))+' '+esc(fmtSec(d))+'!</span>':'<span class="bad">'+esc(T('chLose'))+' '+esc(fmtSec(-d||0.1))+'</span>';
    $('rGoals').innerHTML='';$('rTip').textContent=won?T('chReply'):T('chTry');
    $('rNext').textContent=won?T('chBtn'):T('again');$('rNext').dataset.act=won?'challenge':'again';
  } else if(chapterIdx===-2){const today=dayKey();let msg;
    if(save.daily.last!==today){save.daily.streak=liveStreak()+1;save.daily.last=today;save.daily.max=Math.max(save.daily.max||0,save.daily.streak);msg=T('dailyDone')+save.daily.streak+' 🔥'}else msg=T('dailyAgain');
    if(save.daily.bestDay!==today||r.score>save.daily.best){save.daily.best=r.score;save.daily.bestDay=today}
    const nx=GAME.STREAK_REWARDS.find(x=>x.days>(save.daily.max||0));
    $('rGoal').innerHTML='<span class="ok">'+esc(msg)+'</span>';$('rGoals').innerHTML='';
    $('rTip').textContent=T('todayBest')+save.daily.best+(nx?'. '+T('nextReward')+(nx.glow?T('rGlow'):T('rCar')+tr(carById(nx.car).name))+' ('+nx.days+' '+T('daysW')+')':'');
    $('rNext').textContent=T('menu');$('rNext').dataset.act='menu';
  } else {$('rGoal').innerHTML='';$('rGoals').innerHTML='';$('rTip').textContent=T('best')+save.best+'. '+T('scoreHelp');$('rNext').textContent=T('again');$('rNext').dataset.act='again'}
  showClip(r.clip);$('chMsg').textContent='';$('chLink').hidden=true;$('rChallenge').hidden=$('rNext').dataset.act==='challenge'||!trackOK(lastTrack);
  $('rAgain').hidden=$('rNext').dataset.act==='again';
  store();show('sResult');
}
function fmtT(s){const m=Math.floor(s/60),x=s-m*60;return m+':'+(x<10?'0':'')+x.toFixed(1)}
$('rNext').addEventListener('click',()=>{if($('rNext').dataset.act==='challenge')return $('rChallenge').click();if($('rNext').dataset.act==='again')return beginRace();if($('rNext').dataset.act==='menu'){Race.menu('center',curCar());applyLang();return show('sMenu')}
  const c=GAME.CHAPTERS[chapterIdx];startTalk((chapterIdx+1)+'. '+tr(c.title),c.after,null,()=>{Race.menu(c.track,curCar());openDict(chapterIdx,true)})});
$('rAgain').addEventListener('click',()=>beginRace());
$('rMenu').addEventListener('click',()=>{Race.menu('center',curCar());applyLang();show('sMenu')});
$('pMenu').addEventListener('click',()=>{Race.quit();Race.menu('center',curCar());show('sMenu')});

// ---------- гараж ----------
function renderGarage(){const ts=totalStars();$('gStars').textContent=ts;
  const mx=Math.max(...GAME.CARS.map(c=>c.nitro)),ma=Math.max(...GAME.CARS.map(c=>c.acc));
  $('carList').innerHTML=GAME.CARS.map(c=>{const open=carOpen(c),sel=curCar().id===c.id;
    return '<div class="car'+(sel?' sel':'')+'"><canvas data-car="'+c.id+'" width="240" height="140"></canvas><b>'+esc(tr(c.name))+'</b><p>'+esc(tr(c.about))+'</p>'
    +'<div class="bars"><div>'+esc(T('spd'))+'<i style="width:'+Math.round(c.nitro/mx*100)+'%"></i></div><div>'+esc(T('accel'))+'<i style="width:'+Math.round(c.acc/ma*100)+'%"></i></div></div>'
    +(open?'<button class="'+(sel?'sec':'big')+'" data-pick="'+c.id+'"'+(sel?' disabled':'')+'>'+esc(sel?T('chosen'):T('choose'))+'</button>':'<button class="sec" disabled>🔒 '+esc(c.streak?T('needStreak')+c.streak+' 🔥':T('needStars')+c.stars)+'</button>')+'</div>'}).join('');
  $('carList').querySelectorAll('canvas').forEach(cv=>{const c=carById(cv.dataset.car);const g=cv.getContext('2d');g.drawImage(Race.carImg(c.body,c.dark,c.stripe),0,0);if(!carOpen(c)){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(10,8,24,.75)';g.fillRect(0,0,240,140)}});
  $('carList').querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>{save.car=b.dataset.pick;store();Race.menu('center',curCar());renderGarage()}));
}

// ---------- свободный заезд ----------
let quickTrack='center';
function renderQuick(){
  const open=new Set(GAME.CHAPTERS.filter((c,i)=>unlocked(i)).map(c=>c.track));
  $('trList').innerHTML=GAME.TRACKS.filter(t=>!t.course).map(t=>{const ok=open.has(t.id);return '<button class="ch" data-t2="'+t.id+'"'+(ok?'':' disabled')+'><span class="n">'+(ok?'▶':'🔒')+'</span><span class="tt"><b>'+esc(tr(t.name))+'</b></span><span class="st" style="width:60px;height:18px;border-radius:6px;background:linear-gradient(90deg,'+t.theme.sky[1]+','+t.theme.rumble[0]+')"></span></button>'}).join('');
  $('trList').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{quickTrack=b.dataset.t2;chapterIdx=-1;beginRace()}));
}

// ---------- английский во время гонки ----------
// Голос говорит фразу по-английски, на карточке крупно перевод и мелко английский.
// Фразы к событиям гонки (GAME.RACE_WORDS) + повседневная фраза каждые ~20 с. Выключается в настройках.
(function(){const box=$('phrase'),hint=$('hint'),pause=$('pause');let order=null,cur=null,next=8,shown=0,lastWord=-99,clock=0,radioIndex=0,radioSerial=-1,radioHold=0;const keyT={};
  const PRIO={go:1,takedown:1,combo:1,win:1,finish:1};
  const on=()=>document.body.classList.contains('racing')&&!pause.classList.contains('show')&&save.cards!==false;
  // Фразы уроков: в главе — из уроков этой главы, в свободном заезде и заезде дня — из всех связанных уроков.
  let lessonTurn=false;const lpIdx={};
  function lessonPick(){const LP=GAME.LESSON_PHRASES||{};const c=chapterIdx>=0?GAME.CHAPTERS[chapterIdx]:null;
    let ns=(c&&c.lessons||Object.keys(LP).map(Number)).filter(n=>LP[n]&&LP[n].length);if(!ns.length)return null;
    const n=ns[Math.floor(Math.random()*ns.length)];const i=lpIdx[n]=((lpIdx[n]??-1)+1)%LP[n].length;return {n,item:LP[n][i]}}
  function pick(){const L=GAME.EVERYDAY||[];if(!L.length)return null;
    if(!order||order.length!==L.length){order=shuffle(L.map((x,i)=>i))}save.ph=((save.ph|0)+1)%L.length;store();return L[order[save.ph]]}
  function card(item,label,dur,who='dj'){cur={...item,who};const tx=window.LANG==='en'?'':(item.courseLang?(item.courseLang===window.LANG?item.local:''):GAME.trans(item.en,item.ru));
    box.innerHTML='<small>'+(who==='dj'?'🦊 ':'📻 ')+esc(label)+'</small>'+(tx?'<b>'+esc(tx)+'</b><span>🔊 '+esc(item.en)+'</span>':'<b>'+esc(item.en)+'</b>'+(item.note?'<span>'+esc(item.note)+'</span>':''));
    box.classList.add('on');shown=dur;if(save.voice!==false)speak(item.en,GAME.PEOPLE[who].voice)}
  window.onRaceWord=k=>{const L=GAME.RACE_WORDS&&GAME.RACE_WORDS[k];if(!L||!L.length||save.cards===false||radioHold>0)return;
    if(!PRIO[k]&&(clock-lastWord<3.5||clock-(keyT[k]||-99)<12))return;
    lastWord=clock;keyT[k]=clock;card(L[Math.floor(Math.random()*L.length)],'Curious Fox',3.2);if(next<6)next=6};
  box.addEventListener('click',()=>{if(cur)speak(cur.en,GAME.PEOPLE[cur.who].voice)});
  let last=performance.now();
  setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;clock+=dt;
    if(radioSerial!==raceSerial){radioSerial=raceSerial;radioIndex=0;radioHold=0;shown=0;next=8}
    if(!on()){if(document.body.classList.contains('racing')&&save.cards!==false&&/^(over|done)$/.test(Race.state)&&shown>0){shown-=dt;return}
      box.classList.remove('on');shown=0;if(!document.body.classList.contains('racing'))next=8;return}
    radioHold=Math.max(0,radioHold-dt);
    const radio=chapterIdx>=0&&GAME.CHAPTERS[chapterIdx]?.radio?.[radioIndex];
    if(Race.state==='race'&&radio&&Race.elapsed>=radio.at&&radioHold===0){
      radioIndex++;radioHold=4;next=Math.max(next,6);card(radio,tr(GAME.PEOPLE[radio.who].name),4,radio.who);return
    }
    if(shown>0){shown-=dt;if(shown<=0)box.classList.remove('on');return}
    next-=dt;if(next<=0){if(hint.classList.contains('on')){next=1.5;return}const lp=lessonPick();lessonTurn=!lessonTurn;
      if(lp&&lessonTurn)card(lp.item,lessonLabel(lp.n).replace(' →',''),7);else card(pick(),T('everyday'),7);next=16}},250)})();

// ---------- настройки: карточки фраз и перенос прогресса ----------
const CODE_PREFIX='CFR1-';
function renderSettings(){$('sndOut').textContent='';$('setVer').textContent=T('version')+' '+GAME.VERSION+(matchMedia('(display-mode: standalone)').matches?' · app':'');$('setCards').textContent=T('cardsToggle')+': '+(save.cards===false?T('off'):T('on'));$('setIn').placeholder=T('importPh');$('setMsg').textContent='';
  $('setCode').hidden=true;$('setCopy').hidden=true;importArmed=false;$('setImport').textContent=T('importBtn')}
$('setCards').addEventListener('click',()=>{save.cards=save.cards===false;store();renderSettings()});
function exportCode(){const data=Object.assign({},save);return CODE_PREFIX+btoa(unescape(encodeURIComponent(JSON.stringify(data))))}
$('setExport').addEventListener('click',()=>{const c=$('setCode');c.value=exportCode();c.hidden=false;$('setCopy').hidden=false;c.focus();c.select()});
$('setCopy').addEventListener('click',async()=>{const c=$('setCode');try{await navigator.clipboard.writeText(c.value);$('setMsg').textContent=T('copied')}catch(e){c.focus();c.select();$('setMsg').textContent=T('copyFail')}});
// Проверка звука: бип через игру + голос, и понятный итог, что работает, а что нет.
$('setSound').addEventListener('click',()=>{const out=$('sndOut');const lines=[];
  if(window.MUTED){window.MUTED=save.muted=false;store();applyLang();lines.push('✓ '+T('sndUnmuted'))}
  const st=Race.soundTest();lines.push((st==='running'?'✓ ':'✗ ')+T('sndBeep')+' ('+st+')');
  let vs=[];try{vs=synth?synth.getVoices():[]}catch(e){}const en=vs.filter(v=>/^en/i.test(v.lang)).length;
  lines.push((synth?'✓ ':'✗ ')+T('sndVoices')+': '+vs.length+' ('+T('sndEn')+': '+en+')');out.textContent=lines.join('\n')+'\n…';
  if(!synth){out.textContent=lines.join('\n')+'\n'+T('sndNoVoice')+'\n'+T('sndHint');return}
  let done=false;const fin=ok=>{if(done)return;done=true;lines.push((ok?'✓ ':'✗ ')+(ok?T('sndSpoke'):T('sndVoiceErr')));if(!ok||!en)lines.push(T('sndNoVoice'));lines.push(T('sndHint'));out.textContent=lines.join('\n')};
  try{synth.cancel();if(synth.paused)synth.resume();setTimeout(()=>{try{const u=new SpeechSynthesisUtterance('Hello! This is Curious Fox. Can you hear me?');u.lang='en-US';if(enVoice)u.voice=enVoice;
    u.onstart=()=>fin(true);u.onerror=()=>fin(false);synth.speak(u);setTimeout(()=>fin(synth.speaking),4000)}catch(e){fin(false)}},150)}catch(e){fin(false)}});

let importArmed=false;
function parseCode(txt){txt=(txt||'').replace(/\s+/g,'');if(!txt.startsWith(CODE_PREFIX))return null;
  try{const d=JSON.parse(decodeURIComponent(escape(atob(txt.slice(CODE_PREFIX.length)))));if(!d||typeof d!=='object'||Array.isArray(d)||typeof d.stars!=='object'||!d.stars)return null;
    for(const k of Object.keys(d.stars)){const v=d.stars[k];if(!Array.isArray(v))return null;d.stars[k]=[0,1,2].map(i=>v[i]?1:0)}
    if(d.quiz&&typeof d.quiz!=='object')return null;if(d.daily&&typeof d.daily!=='object')return null;return d}catch(e){return null}}
$('setImport').addEventListener('click',()=>{const d=parseCode($('setIn').value);if(!d){importArmed=false;$('setImport').textContent=T('importBtn');$('setMsg').textContent=T('importBad');return}
  if(!importArmed){importArmed=true;$('setMsg').textContent='';$('setImport').textContent=T('importConfirm');return}
  const keep=['lang','muted','car','stars','quiz','how','best','tr','voice','daily','boost','cards','ph'];const nd={};for(const k of keep)if(k in d)nd[k]=d[k];
  for(const k of Object.keys(save))delete save[k];Object.assign(save,{lang:window.LANG,muted:false,car:'osa',stars:{},quiz:{},how:true,best:0,tr:true,voice:true,daily:{last:'',streak:0,max:0,best:0,bestDay:''},boost:false},nd);
  save.daily=Object.assign({last:'',streak:0,max:0,best:0,bestDay:''},save.daily||{});store();
  window.LANG=save.lang||window.LANG;window.MUTED=!!save.muted;applyLang();Race.menu('center',curCar());$('setIn').value='';importArmed=false;$('setImport').textContent=T('importBtn');$('setMsg').textContent=T('importOk')});
$('setIn').addEventListener('input',()=>{importArmed=false;$('setImport').textContent=T('importBtn')});

// ---------- установка как приложение ----------
let installEvt=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
// Кнопка «Установить» видна всегда вне установленной игры. Есть системное окно — показываем его, нет — подсказку под браузер.
if(!standalone()&&/^https?:$/.test(location.protocol))$('bInstall').hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('bInstall').hidden=false});
addEventListener('appinstalled',()=>{installEvt=null;$('bInstall').hidden=true;$('installHelp').hidden=true});
function installHelp(){const ua=navigator.userAgent;const L=[];
  if(/iPhone|iPad|iPod/.test(ua))L.push(T('instIos'));else if(/SamsungBrowser/.test(ua))L.push(T('instSamsung'));else if(/YaBrowser|YaApp/.test(ua))L.push(T('instYandex'));else L.push(T('instChrome'));
  if(/; wv\)|Telegram|Instagram|FBAN|FBAV|Line\/|VK|Claude/i.test(ua))L.unshift(T('instInApp')+' annsggh.github.io/night-racers');
  if(!/iPhone|iPad|iPod/.test(ua))L.push(T('instAlready'));return L.join('\n\n')}
$('bInstall').addEventListener('click',async()=>{const h=$('installHelp');
  if(installEvt){installEvt.prompt();try{const c=await installEvt.userChoice;if(c&&c.outcome==='accepted')$('bInstall').hidden=true}catch(e){}installEvt=null;return}
  h.textContent=installHelp();h.hidden=!h.hidden});
// Обновления: новая версия ставится сама, прогресс (localStorage) остаётся.
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){try{
  const hadSW=!!navigator.serviceWorker.controller;let reloading=false;
  navigator.serviceWorker.register('sw.js').then(reg=>{
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{})});
  }).catch(()=>{});
  // Новая версия взяла управление: перезагружаем, только если игрок в меню (гонку не прерываем).
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadSW||reloading)return;const go=()=>{if(reloading)return;reloading=true;location.reload()};
    if(cur==='sMenu')go();else{const t=setInterval(()=>{if(cur==='sMenu'){clearInterval(t);go()}},1000)}});
}catch(e){}}

function renderCourseStatus(){if(!GAME.Course)return;const state=GAME.Course.state(window.LANG),button=$('bCourseSync');button.textContent=T('courseSync');button.disabled=state.status==='checking';const note=$('courseStatus');note.textContent=T('courseHint')+' '+state.ready+'/'+state.total+' · '+T(state.status==='checking'?'courseChecking':state.status==='checked'?'courseChecked':'courseOffline')+(state.ready<state.total?' · '+T('coursePending'):'')}
async function refreshCourse(force=false){if(!GAME.Course)return;const lang=window.LANG;const p=GAME.Course.sync(lang,force);if(cur==='sStory')renderCourseStatus();await p;if(window.LANG!==lang||!['sMenu','sStory','sDictList'].includes(cur)||Race.state==='race'||Race.state==='count')return;GAME.Course.apply(lang);if(cur==='sStory')renderStory();else if(cur==='sDictList')renderDictList()}
addEventListener('online',()=>{if(cur==='sMenu'||cur==='sStory')refreshCourse(true)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&(cur==='sMenu'||cur==='sStory'))refreshCourse()});
setInterval(()=>{if(document.visibilityState==='visible'&&(cur==='sMenu'||cur==='sStory'))refreshCourse()},5*60*1000);
applyLang();
document.fonts&&document.fonts.ready.then(()=>{if(cur==='sMenu')Race.menu('center',curCar())});
Race.menu('center',curCar());
show('sMenu');
// Прямые ссылки из курса: ?chapter=3&lang=es или #chapter-3 открывают главу сразу.
function deepLink(){try{const q=new URLSearchParams(location.search);const h=/^#chapter-(\d+)$/.exec(location.hash);
  const lang=q.get('lang');if(lang&&GAME.LANGS.some(l=>l[0]===lang)&&lang!==window.LANG){window.LANG=save.lang=lang;store();applyLang();renderRadio()}
  const n=parseInt(q.get('chapter')||(h&&h[1])||'',10);
  const lesson=Number(q.get('lesson'));const vs=q.has('vs')?parseVs(q.get('vs')):null;if(q.has('chapter')||q.has('lesson')||q.has('lang')||q.has('r')||q.has('vs')||h)history.replaceState(null,'',location.pathname);
  if(vs&&Race.state!=='race'&&Race.state!=='count'){openChallenge(vs);return}
  if(q.has('lesson')&&Number.isSafeInteger(lesson)&&lesson>0&&Race.state!=='race'&&Race.state!=='count'){if(GAME.Course)GAME.Course.apply(window.LANG);const i=GAME.CHAPTERS.findIndex(c=>c.course&&c.lesson===lesson&&c.ready);if(i>=0)openChapter(i);else{renderStory();show('sStory');refreshCourse(true).then(()=>{if(cur==='sStory'){const j=GAME.CHAPTERS.findIndex(c=>c.course&&c.lesson===lesson&&c.ready);if(j>=0)openChapter(j)}})}return}
  if(n>=1&&n<=GAME.CHAPTERS.length&&Race.state!=='race'&&Race.state!=='count')openChapter(n-1)}catch(e){}}
deepLink();addEventListener('hashchange',deepLink);
// Самопроверка версии: браузер/телефон может держать старую страницу в кэше. Узнаём свежую версию
// на сервере и один раз перезагружаемся по новому адресу (?r=версия обходит кэш). Гонку не прерываем.
(function freshCheck(){if(!/^https?:$/.test(location.protocol)||!navigator.onLine)return;
  fetch('index.html?fresh='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(h=>{const m=/content\.js\?v=([\d.]+)/.exec(h);if(!m||m[1]===GAME.VERSION)return;
    let tried='';try{tried=sessionStorage.getItem('cfr-fresh')||''}catch(e){}if(tried===m[1])return;try{sessionStorage.setItem('cfr-fresh',m[1])}catch(e){}
    const go=()=>location.replace(location.pathname+'?r='+encodeURIComponent(m[1])+location.hash);
    if(cur==='sMenu'&&Race.state==='menu')go();else{const t=setInterval(()=>{if(cur==='sMenu'&&Race.state==='menu'){clearInterval(t);go()}},1000)}}).catch(()=>{})})();
window.__ui={save,show};
})();
