// Run from the repository root: node --test tests/course-sync.test.cjs
// Test-only fixtures are derived from the bundled lesson 24; no fictional lesson is shipped.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const LANGS=['ru','en','es','fr','de','it','zh'];
const FILES=['js/content.js','js/i18n.js',...LANGS.filter(l=>l!=='ru').map(l=>'js/lang/'+l+'.js'),'js/course-data.js','js/course.js'];
function setup(storage={},fetch=async()=>{throw new Error('offline')}){
 const context=vm.createContext({localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},navigator:{languages:['en']},fetch,AbortController,setTimeout,clearTimeout,console});context.window=context;
 for(const f of FILES)vm.runInContext(fs.readFileSync(f,'utf8'),context,{filename:f});
 return context;
}
function index(lang,ns){return '<html lang="'+(lang==='zh'?'zh-Hans':lang)+'">'+ns.map(n=>'<a href="lesson-'+n+'.html">'+n+'</a>').join('')+'</html>'}
function fixture(seed,n,lang){
 const d=seed[24][lang];return '<html lang="'+(lang==='zh'?'zh-Hans':lang)+'"><script>\nconst D='+JSON.stringify({n,route:[[n,d.title]],phr:[['Source',d.phr.map(w=>[w[0],'',w[1]])]],dlg:d.dialog.map(w=>[w[0],'',w[1],w[2]]),qz:d.quiz})+',T=D.t;\n</script></html>';
}
function ids(GAME){return Array.from(GAME.CHAPTERS,c=>c.id)}
test('bundled 10 episodes, seven languages, stable IDs and original quiz answer',()=>{
 const c=setup(),G=c.GAME;
 const a=['s1c1','s1c2','s1c3','s1c4','s1c5','s2c1',...Array.from({length:10},(_,i)=>'course-'+(15+i))];
 for(const l of LANGS){c.LANG=l;G.Course.apply(l);assert.deepEqual(ids(G),a);assert.equal(new Set(G.TRACKS.map(t=>t.id)).size,16);
  for(const ep of G.CHAPTERS.slice(6)){assert.ok(ep.ready);assert.equal(ep.before.length,2);assert.equal(ep.after.length,1);assert.ok(ep.words.every(w=>G.meaning(w)===w[1]&&w[0]!==w[1]));assert.ok(ep.lessonQuiz.every(q=>q.opts.includes(q.right)));assert.equal(ep.lessonQuiz.length,8)}
  G.Course.apply(l);assert.deepEqual(ids(G),a);
 }
});
test('new publication validates actual English page, local translation waits, IDs remain stable, cached levels survive offline',async()=>{
 const saved={'night-race-save-v1':JSON.stringify({stars:{s1c1:[1,1,1]},quiz:{s1c1:1}})},original=saved['night-race-save-v1'];let phase=0,ctx;
 const fetch=async url=>{
  if(phase===3)throw new Error('offline');const [,lang,file]=new URL(url).pathname.replace('/english/','/').split('/');
  if(file==='index.html')return {ok:true,text:async()=>index(lang,lang==='fr'&&phase===0?[24]:[24,25,25,26])};
  if(file==='lesson-25.html')return {ok:true,text:async()=>fixture(ctx.GAME.COURSE_SEED,25,lang)};
  return {ok:false,text:async()=>''}
 };
 ctx=setup(saved,fetch);let G=ctx.GAME;
 ctx.LANG='fr';await G.Course.sync('fr',true);G.Course.apply('fr');
 assert.equal(ids(G).filter(x=>x==='course-25').length,1);assert.ok(!ids(G).includes('course-26'));assert.equal(G.CHAPTERS.at(-1).ready,false);
 phase=1;await G.Course.sync('fr',true);G.Course.apply('fr');assert.equal(G.CHAPTERS.at(-1).ready,true);assert.equal(G.Course.state('fr').ready,11);
 phase=3;await G.Course.sync('fr',true);G.Course.apply('fr');assert.equal(G.CHAPTERS.at(-1).ready,true);assert.equal(G.Course.state('fr').status,'offline');
 assert.equal(saved['night-race-save-v1'],original);assert.ok(saved['cfr-course-cache-v1']);
 ctx=setup(saved,fetch);G=ctx.GAME;ctx.LANG='fr';G.Course.apply('fr');assert.equal(G.CHAPTERS.at(-1).id,'course-25');assert.ok(G.CHAPTERS.at(-1).ready);
});
test('mismatched or missing locale never uses an English phrase as its meaning',()=>{
 const c=setup(),G=c.GAME;const en=fixture(G.COURSE_SEED,25,'en');
 assert.equal(G.Course.parseLesson(en,25,'fr'),null);assert.equal(G.Course.parseLesson(en,26,'en'),null);
 const bad=en.replace('const D=','const D=(()=>');assert.equal(G.Course.parseLesson(bad,25,'en'),null);
});
