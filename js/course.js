/* Course races. Source of truth: the published Curious Fox English course.
   A lesson number is a permanent mission ID; no code from the course is executed. */
(function(GAME){
'use strict';
const LANGS=['ru','en','es','fr','de','it','zh'];
const FIRST=15, KEY='cfr-course-cache-v1', TTL=5*60*1000;
const baseChapters=GAME.CHAPTERS.slice(), baseTracks=GAME.TRACKS.slice(), originalMeaning=GAME.meaning;
const covered=new Set(baseChapters.flatMap(c=>c.lessons||[]));
const strings={
 ru:['Гонки по урокам','Проверить новые уроки','Проверяем курс…','Проверка завершена','Нет сети или курс недоступен. Сохранённые уровни доступны.','Локализация пока недоступна','Урок','Гонки по опубликованным урокам.'],
 en:['Course races','Check for new lessons','Checking the course…','Course checked','The course is unavailable. Saved levels still work.','Translation not available yet','Lesson','Races based on published lessons.'],
 es:['Carreras por lecciones','Buscar nuevas lecciones','Comprobando el curso…','Curso comprobado','El curso no está disponible. Los niveles guardados siguen funcionando.','Traducción aún no disponible','Lección','Carreras basadas en las lecciones publicadas.'],
 fr:['Courses par leçon','Rechercher de nouvelles leçons','Vérification du cours…','Cours vérifié','Le cours est indisponible. Les niveaux enregistrés restent accessibles.','Traduction pas encore disponible','Leçon','Courses basées sur les leçons publiées.'],
 de:['Rennen nach Lektionen','Neue Lektionen suchen','Kurs wird geprüft…','Kurs geprüft','Der Kurs ist nicht erreichbar. Gespeicherte Level bleiben spielbar.','Übersetzung noch nicht verfügbar','Lektion','Rennen zu veröffentlichten Lektionen.'],
 it:['Gare per lezione','Cerca nuove lezioni','Verifica del corso…','Corso verificato','Il corso non è disponibile. I livelli salvati funzionano ancora.','Traduzione non ancora disponibile','Lezione','Gare basate sulle lezioni pubblicate.'],
 zh:['课程赛车','检查新课程','正在检查课程…','课程已检查','课程暂时无法访问，已保存的关卡仍可游玩。','暂未提供翻译','第','根据已发布的英语课程设计的赛车关卡。']
};
const labels=['courseSeason','courseSync','courseChecking','courseChecked','courseOffline','coursePending','courseLesson','courseHint'];
for(const l of LANGS)for(let i=0;i<labels.length;i++)GAME.TEXT[l][labels[i]]=strings[l][i];
const seasonName={};for(const l of LANGS)seasonName[l]=strings[l][0];
GAME.SEASONS.push({id:'course',name:seasonName});
function lessonName(n,lang){return lang==='zh'?'第 '+n+' 课':strings[lang][6]+' '+n}
function label(n,lang,title){return lessonName(n,lang)+(title?' · '+title:'')}
function idOK(n){return Number.isSafeInteger(n)&&n>=FIRST&&n<=99999&&!covered.has(n)}
function str(v,max=500){return typeof v==='string'&&v.trim()&&v.length<=max?v.trim().replace(/\s+/g,' '):''}
const same=(a,b)=>a.toLowerCase()===b.toLowerCase();
function validate(r,lang){
 if(!r||!str(r.title,300)||!Array.isArray(r.phr)||r.phr.length<3||r.phr.length>6||!Array.isArray(r.dialog)||r.dialog.length!==3||!Array.isArray(r.quiz)||r.quiz.length<3||r.quiz.length>50)return false;
 return r.phr.every(x=>Array.isArray(x)&&str(x[0],500)&&str(x[1],500)&&!same(x[0],x[1]))&&new Set(r.phr.map(x=>x[0])).size===r.phr.length
  &&r.dialog.every(x=>Array.isArray(x)&&['a','b'].includes(x[0])&&str(x[1],500)&&(lang==='en'?x[2]==='':str(x[2],500)&&!same(x[1],x[2])))
  &&r.quiz.every(q=>Array.isArray(q)&&str(q[0],600)&&Array.isArray(q[1])&&q[1].length>=2&&q[1].length<=8&&q[1].every(x=>str(x,500))&&new Set(q[1]).size===q[1].length&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<q[1].length);
}
// Parse only a bounded, balanced JSON literal. Never run/eval scripts from a lesson.
function literal(html){
 const match=/(?:^|\n)\s*const\s+D\s*=\s*(\{)/.exec(html);if(!match)return null;
 const begin=match.index+match[0].length-1;let depth=0,quote=false,escaped=false;
 for(let i=begin;i<html.length&&i-begin<500000;i++){
  const ch=html[i];
  if(quote){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quote=false;continue}
  if(ch==='"'){quote=true;continue}
  if(ch==='{')depth++;else if(ch==='}'&&--depth===0){try{return JSON.parse(html.slice(begin,i+1))}catch(e){return null}}
 }
 return null
}
function pageLang(html){
 const m=/<html\b[^>]*\blang\s*=\s*["']([^"']+)["']/i.exec(html);return m?m[1].toLowerCase().split('-')[0]:'';
}
function parseLesson(html,n,lang){
 if(!idOK(n)||!LANGS.includes(lang)||typeof html!=='string'||html.length>2000000||pageLang(html)!==lang)return null;
 const D=literal(html);if(!D||D.n!==n||!Array.isArray(D.route)||!Array.isArray(D.phr)||!Array.isArray(D.dlg)||!Array.isArray(D.qz))return null;
 const title=str(D.route.find(x=>Array.isArray(x)&&x[0]===n)?.[1],300);
 const phr=[];
 for(const group of D.phr){
  if(!Array.isArray(group)||!Array.isArray(group[1]))continue;
  for(const x of group[1]){
   if(!Array.isArray(x))continue;const en=str(x[0]),meaning=str(x[2]);
   if(en&&meaning&&!same(en,meaning)&&!phr.some(w=>w[0]===en))phr.push([en,meaning]);
  }
 }
 const dlg=D.dlg.filter(Array.isArray).map(x=>[x[0]==='b'?'b':'a',str(x[2]),lang==='en'?'':str(x[3])])
   .filter(x=>x[1]&&(lang==='en'||x[2]&&!same(x[1],x[2])));
 const quiz=[];
 for(const q of D.qz){
  if(!Array.isArray(q)||!Array.isArray(q[1]))continue;
  const question=str(q[0],600),opts=q[1].map(x=>str(x)),index=q[2];
  if(question&&opts.length>=2&&opts.length<=8&&opts.every(Boolean)&&new Set(opts).size===opts.length&&Number.isInteger(index)&&index>=0&&index<opts.length)quiz.push([question,opts,index]);
 }
 const data={title,phr:phr.slice(0,6),dialog:[dlg[0],dlg[1],dlg[dlg.length-1]],quiz};
 return validate(data,lang)?data:null
}
function indexIds(html,lang){
 if(typeof html!=='string'||html.length>2000000||pageLang(html)!==lang)return null;
 const ids=new Set();
 for(const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["'](?:\.\/)?lesson-(\d{2,5})\.html(?:#[^"']*)?["']/gi)){const n=Number(m[1]);if(idOK(n))ids.add(n)}
 // A blank or error page is not evidence that the publisher removed lessons.
 return ids.size?ids:null
}
const records={};
function put(n,lang,r){
 if(!idOK(n)||!LANGS.includes(lang)||!validate(r,lang))return false;
 if(records[n]?.[lang])return false;
 if(!records[n])records[n]={};
 records[n][lang]=r;return true
}
for(const [n,langs] of Object.entries(GAME.COURSE_SEED||{})){const id=Number(n);if(langs&&validate(langs.en,'en'))for(const l of LANGS)put(id,l,langs[l])}
try{
 const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
 for(const [n,langs] of Object.entries(saved)){const id=Number(n);if(langs&&validate(langs.en,'en'))for(const l of LANGS)put(id,l,langs[l])}
}catch(e){}
function saveCache(){
 try{
  const cache={};for(const [n,entry] of Object.entries(records)){if(!(n in (GAME.COURSE_SEED||{})))cache[n]=entry}
  localStorage.setItem(KEY,JSON.stringify(cache));
 }catch(e){/* Existing game progress and bundled levels are unaffected by quota/private mode. */}
}
let revision=0,applied='',last={},status={},flight={};
function ids(){return Object.keys(records).map(Number).filter(n=>idOK(n)&&records[n].en).sort((a,b)=>a-b)}
function trackFor(n){
 const base=baseTracks[(n-FIRST)%baseTracks.length];
 // New route geometry within the existing cities, no new art or undefined track dependencies.
 const variation=(n%5)*5;
 const plan=base.plan.map(([a,b,c,curve,hill],i)=>[a,Math.max(20,b+(i%2===0?variation:0)),c,n%2===0?-curve:curve,hill]);
 return {...base,id:'course-track-'+n,course:true,plan}
}
function courseLine(x,lang){return [x[0]==='b'?'mira':'dj',{en:x[1],courseLang:lang,local:x[2]}]}
function getChapters(lang){
 if(!LANGS.includes(lang))lang='en';
 return ids().map(n=>{
  const r=records[n][lang];
  const title={};for(const l of LANGS)title[l]=label(n,l,records[n][l]?.title);
  return {id:'course-'+n,season:'course',course:true,lesson:n,track:'course-track-'+n,title,ready:!!r,
   goal:{type:'place',n:3},bonus:[{type:'place',n:1},{type:'kos',n:1}],lessons:[n],
   words:r?r.phr.map(([en,meaning])=>[en,meaning,lang]):[],
   before:r?r.dialog.slice(0,2).map(x=>courseLine(x,lang)):[],
   after:r?[courseLine(r.dialog[2],lang)]:[],
   lessonQuiz:r?r.quiz.map(q=>({prompt:q[0],opts:q[1].slice(),right:q[1][q[2]]})):[]
  };
 })
}
function apply(lang){
 if(!LANGS.includes(lang))lang='en';
 if(applied===lang+':'+revision)return;
 applied=lang+':'+revision;
 const ns=ids(),chapters=getChapters(lang);
 GAME.CHAPTERS=[...baseChapters,...chapters];GAME.TRACKS=[...baseTracks,...ns.map(trackFor)];
 for(const n of ns){const r=records[n][lang];if(r)GAME.LESSON_PHRASES[n]=r.phr.map(([en,meaning])=>({en,courseLang:lang,local:lang==='en'?'':meaning,note:lang==='en'?meaning:''}));else delete GAME.LESSON_PHRASES[n]}
}
GAME.meaning=function(w){return w&&w[2]?(w[2]===(window.LANG||'en')?w[1]:''):originalMeaning(w)};
function path(lang,n){return GAME.courseUrl(lang)+(n==null?'index.html':'lesson-'+String(n).padStart(2,'0')+'.html')}
async function get(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
 try{
  const response=await fetch(url,{cache:'no-store',credentials:'omit',signal:controller.signal});
  if(!response.ok)return null;
  const html=await response.text();return html.length<=2000000?html:null
 }catch(e){return null}finally{clearTimeout(timer)}
}
async function batches(ns,fn){
 for(let i=0;i<ns.length;i+=4)await Promise.all(ns.slice(i,i+4).map(fn));
}
async function sync(lang,force=false){
 if(!LANGS.includes(lang))return;
 if(flight[lang])return flight[lang];
 if(!force&&last[lang]&&Date.now()-last[lang]<TTL)return;
 last[lang]=Date.now();status[lang]='checking';
 flight[lang]=(async()=>{
  let changed=false,unavailable=false;
  try{
   const english=indexIds(await get(path('en')),'en');
   if(!english){status[lang]='offline';return}
   // A level is published only after the actual English lesson JSON passes validation.
   await batches([...english].filter(n=>!records[n]?.en),async n=>{const r=parseLesson(await get(path('en',n)),n,'en');if(r)changed=put(n,'en',r)||changed;else unavailable=true});
   if(lang!=='en'){
    const local=indexIds(await get(path(lang)),lang);
    if(!local)unavailable=true;
    else await batches(ids().filter(n=>local.has(n)&&!records[n]?.[lang]),async n=>{const r=parseLesson(await get(path(lang,n)),n,lang);if(r)changed=put(n,lang,r)||changed;else unavailable=true});
   }
   status[lang]=unavailable?'offline':'checked';
  }catch(e){status[lang]='offline'}
  finally{if(changed){revision++;saveCache()}delete flight[lang]}
 })();
 return flight[lang]
}
function state(lang){const all=ids();return {status:status[lang]||'offline',total:all.length,ready:all.filter(n=>!!records[n][lang]).length}}
GAME.Course={apply,sync,state,parseLesson,indexIds,lessonName};
})(window.GAME);
