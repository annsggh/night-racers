// ============================================================
//  НОЧНЫЕ ГОНКИ — ДВИЖОК ГОНКИ (псевдо-3D на canvas, без библиотек)
//  Контент (машины, трассы, главы) — в content.js, меню — в ui.js.
// ============================================================
window.Race = (function(){
const $=id=>document.getElementById(id);
const T=GAME.T;
const tr=GAME.tr;
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0;
function resize(){const r=Math.min(devicePixelRatio||1,2);const w=innerWidth*r,h=innerHeight*r;const k=Math.min(1,1500/w);W=cv.width=Math.max(320,Math.round(w*k));H=cv.height=Math.max(240,Math.round(h*k));}
addEventListener('resize',resize);resize();

// ---------- постоянные ----------
const SEG=200,ROAD=2000,RUMBLE=3,DRAW=250,CAMH=1000,DEPTH=1/Math.tan(50*Math.PI/180),PZ=CAMH*DEPTH;
const BRK=-12000,DEC=-2600,OFFDEC=-9000,OFFLIM=3600,CENT=0.3,CARW=640;
let MAXS=11000,NITROS=16500,ACC=2600,RAM=false,GLOW=null;
const TOUCH=matchMedia('(pointer:coarse)').matches;
const lerp=(a,b,p)=>a+(b-a)*p, rnd=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const easeIn=(a,b,p)=>a+(b-a)*p*p, easeIO=(a,b,p)=>a+(b-a)*(-Math.cos(p*Math.PI)/2+.5);

// ---------- картинки, нарисованные кодом ----------
function mk(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function carImg(body,dark,stripe){return mk(240,140,g=>{
  g.fillStyle='rgba(0,0,0,.5)';g.beginPath();g.ellipse(120,131,116,9,0,0,7);g.fill();
  g.fillStyle='#08080c';rr(g,12,90,42,42,8);rr(g,186,90,42,42,8);
  g.fillStyle=dark;g.beginPath();g.moveTo(46,66);g.lineTo(70,20);g.lineTo(170,20);g.lineTo(194,66);g.fill();
  g.fillStyle='#16203d';g.beginPath();g.moveTo(60,62);g.lineTo(78,28);g.lineTo(162,28);g.lineTo(180,62);g.fill();
  g.fillStyle='rgba(140,180,255,.25)';g.beginPath();g.moveTo(84,30);g.lineTo(104,30);g.lineTo(84,60);g.lineTo(66,60);g.fill();
  g.fillStyle=body;rr(g,6,60,228,62,18);
  g.fillStyle=dark;rr(g,6,104,228,18,10);
  if(stripe){g.fillStyle=stripe;g.fillRect(104,60,12,44);g.fillRect(124,60,12,44);g.fillRect(104,22,12,40);g.fillRect(124,22,12,40)}
  g.fillStyle=dark;rr(g,2,50,236,9,3);g.fillRect(40,56,8,8);g.fillRect(192,56,8,8);
  g.shadowColor='#ff1744';g.shadowBlur=14;g.fillStyle='#ff2d55';rr(g,16,72,58,13,6);rr(g,166,72,58,13,6);
  g.shadowBlur=0;g.fillStyle='#ffb3c1';rr(g,22,75,22,5,2);rr(g,196,75,22,5,2);
  g.fillStyle='#e8e6f0';rr(g,94,88,52,18,3);g.fillStyle='#1a1530';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('Н 777',120,102);
  g.fillStyle='#3a3a44';g.beginPath();g.arc(70,114,7,0,7);g.arc(170,114,7,0,7);g.fill();
  g.fillStyle='#111';g.beginPath();g.arc(70,114,4,0,7);g.arc(170,114,4,0,7);g.fill();
})}
function wreckImg(src){return mk(240,140,g=>{g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(20,10,10,.55)';g.fillRect(0,0,240,140);g.globalCompositeOperation='source-over';g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.moveTo(90,32);g.lineTo(110,48);g.lineTo(100,58);g.moveTo(110,48);g.lineTo(140,40);g.stroke();const f=g.createRadialGradient(120,64,4,120,64,50);f.addColorStop(0,'rgba(255,240,150,.95)');f.addColorStop(.4,'rgba(255,120,20,.8)');f.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=f;g.beginPath();g.ellipse(120,62,60,40,0,0,7);g.fill();})}
let PLAYER=carImg('#ffd21f','#a8860b','#151020');
const RIVALC=[['#ff2d6f','#a3123f'],['#7c5cff','#4428b8'],['#2ee88a','#139656'],['#ff8a1f','#a8520a'],['#e8e8f0','#8d8da0']];
function _unused(){}
function building(bld,wins,snow,hmin=320,hmax=620){bld=bld||['#1a1632','#201a3a','#161428','#231c38'];wins=wins||['#ffd56b','#ffe9a8','#6fe3ff','#ff8fd0'];const w=200,h=Math.round(rnd(hmin,hmax));const base=bld[Math.floor(rnd(0,bld.length))];
  return mk(w,h,(g)=>{g.fillStyle=base;g.fillRect(0,20,w,h-20);g.fillStyle='rgba(255,255,255,.04)';g.fillRect(0,20,16,h);
    g.fillStyle='#0f0c20';g.fillRect(70,4,8,20);g.fillStyle='#ff3355';g.beginPath();g.arc(74,4,4,0,7);g.fill();
    const cols=wins;
    for(let y=40;y<h-30;y+=26)for(let x=22;x<w-20;x+=26){if(Math.random()<.42){g.fillStyle=cols[Math.floor(rnd(0,cols.length))];g.globalAlpha=rnd(.55,1);g.fillRect(x,y,14,16)}else{g.fillStyle='#0d0b1c';g.globalAlpha=1;g.fillRect(x,y,14,16)}}
    g.globalAlpha=1;g.fillStyle='#0b0918';g.fillRect(70,h-46,60,46);g.fillStyle='rgba(255,213,107,.55)';g.fillRect(76,h-40,48,34);
    if(snow){g.fillStyle='#eef4ff';g.fillRect(0,14,w,12);for(let x=0;x<w;x+=18){g.beginPath();g.arc(x+9,26,7,0,Math.PI);g.fill()}}
  })}
// --- декорации разных городов ---
function palm(){return mk(300,620,g=>{g.strokeStyle='#1c0c22';g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(150,620);g.quadraticCurveTo(120,350,170,110);g.stroke();
  g.lineWidth=14;for(let i=0;i<8;i++){const a=-Math.PI/2+(i-3.5)*.42;g.beginPath();g.moveTo(170,110);g.quadraticCurveTo(170+Math.cos(a)*90,110+Math.sin(a)*60-30,170+Math.cos(a)*140,110+Math.sin(a)*40+60);g.stroke()}
  g.strokeStyle='rgba(255,90,160,.55)';g.lineWidth=3;g.beginPath();g.moveTo(158,620);g.quadraticCurveTo(128,350,178,112);g.stroke()})}
function motel(word,col,bld){return mk(420,300,g=>{g.fillStyle=bld;g.fillRect(0,150,420,150);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,150,420,14);
  for(let x=20;x<400;x+=60){g.fillStyle=Math.random()<.6?'#ffd56b':'#1a0f1c';g.fillRect(x,190,36,40);g.fillStyle='#120a14';g.fillRect(x+8,245,20,55)}
  g.fillStyle='#2a1a2a';g.fillRect(200,60,12,90);g.fillStyle='rgba(10,6,18,.95)';rr(g,40,10,340,70,12);g.shadowColor=col;g.shadowBlur=20;g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.roundRect(44,14,332,62,10);g.stroke();
  let fs=44;g.font='bold '+fs+'px "Russo One",sans-serif';while(g.measureText(word).width>300&&fs>18){fs-=4;g.font='bold '+fs+'px "Russo One",sans-serif'}g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(word,210,46);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.8)';g.fillText(word,210,46)})}
function containers(){const cs=['#c23b3b','#2b6cb0','#d98a1f','#2f8f5b','#7a4fbf'];return mk(420,280,g=>{for(let r=0;r<3;r++)for(let c=0;c<2;c++){if(r===2&&Math.random()<.5)continue;const x=c*210,y=280-(r+1)*90;g.fillStyle=cs[Math.floor(rnd(0,cs.length))];g.fillRect(x+2,y,206,88);g.fillStyle='rgba(0,0,0,.25)';for(let k=x+10;k<x+206;k+=14)g.fillRect(k,y+6,4,76);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+2,y+82,206,6)}})}
function crane(){return mk(500,800,g=>{g.strokeStyle='#d9a21b';g.lineWidth=10;g.strokeRect(200,120,60,680);g.lineWidth=4;for(let y=120;y<800;y+=40){g.beginPath();g.moveTo(200,y);g.lineTo(260,y+40);g.moveTo(260,y);g.lineTo(200,y+40);g.stroke()}
  g.lineWidth=10;g.beginPath();g.moveTo(0,130);g.lineTo(500,130);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(40,130);g.lineTo(230,40);g.lineTo(480,130);g.stroke();g.beginPath();g.moveTo(80,130);g.lineTo(80,330);g.stroke();
  g.fillStyle='#d9a21b';g.fillRect(60,330,40,30);g.fillStyle='#ff2d55';g.shadowColor='#ff2d55';g.shadowBlur=20;g.beginPath();g.arc(230,36,9,0,7);g.fill()})}
function pine(){return mk(260,520,g=>{g.fillStyle='#2a1a14';g.fillRect(118,430,24,90);for(let i=0;i<4;i++){const y=60+i*95,w=60+i*35;g.fillStyle='#123326';g.beginPath();g.moveTo(130,y-60);g.lineTo(130+w,y+70);g.lineTo(130-w,y+70);g.fill();
  g.fillStyle='#f2f7ff';g.beginPath();g.moveTo(130,y-60);g.lineTo(130+w*.45,y+5);g.lineTo(130-w*.45,y+5);g.fill();g.fillRect(130-w,y+62,w*2,8)}})}
function chimney(){return mk(260,820,g=>{g.fillStyle='#3a1a1c';g.beginPath();g.moveTo(90,820);g.lineTo(110,140);g.lineTo(150,140);g.lineTo(170,820);g.fill();g.fillStyle='#e8e0e0';for(let y=200;y<800;y+=120)g.fillRect(100,y,60,16);
  g.fillStyle='#ff2d55';g.shadowColor='#ff2d55';g.shadowBlur=16;g.beginPath();g.arc(130,140,7,0,7);g.fill();g.shadowBlur=0;
  for(let i=0;i<6;i++){g.fillStyle='rgba(150,130,140,'+(.35-i*.05)+')';g.beginPath();g.arc(130+i*14,110-i*22,26+i*7,0,7);g.fill()}})}
function skyline(th,sc){return mk(1600,320,g=>{
  if(sc==='snow'||sc==='desert'){g.fillStyle=th.sky2[0];g.beginPath();g.moveTo(0,320);let x=0;while(x<1700){const pk=rnd(60,sc==='snow'?230:120);g.lineTo(x+rnd(80,160),320-pk);if(sc==='snow'){}x+=rnd(160,300);g.lineTo(x,320-rnd(10,50))}g.lineTo(1600,320);g.fill();
    if(sc==='snow'){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(235,245,255,.75)';g.fillRect(0,90,1600,60);g.globalCompositeOperation='source-over'}}
  for(let layer=0;layer<2;layer++){let x=0;while(x<1600){const tall=sc==='desert'?.6:sc==='snow'?.45:1;const w=rnd(40,110),h=(layer?rnd(60,200):rnd(110,300))*tall;g.fillStyle=th.sky2[layer];g.globalAlpha=layer?.95:.85;g.fillRect(x,320-h,w,h);g.globalAlpha=1;
      for(let yy=320-h+10;yy<315;yy+=12)for(let xx=x+6;xx<x+w-6;xx+=10)if(Math.random()<(layer?.16:.08)){g.fillStyle=th.win[Math.floor(rnd(0,th.win.length))];g.globalAlpha=layer?.8:.45;g.fillRect(xx,yy,4,5);g.globalAlpha=1}
      x+=w+rnd(0,sc==='city'?8:60)}}
  if(sc==='port'){g.strokeStyle=th.sky2[1];g.lineWidth=6;for(const cx of[300,820,1300]){g.beginPath();g.moveTo(cx,320);g.lineTo(cx,90);g.moveTo(cx-120,95);g.lineTo(cx+160,95);g.stroke();g.fillStyle='#ff2d55';g.fillRect(cx-3,84,6,6)}}
  if(sc==='industry'){for(const cx of[200,560,980,1400]){g.fillStyle=th.sky2[1];g.fillRect(cx,120,30,200);for(let i=0;i<4;i++){g.fillStyle='rgba(120,100,110,'+(.3-i*.06)+')';g.beginPath();g.arc(cx+15+i*16,100-i*24,20+i*8,0,7);g.fill()}}}
})}
let SCN={id:null};
function scenery(track){if(SCN.id===track.id)return SCN;const th=track.theme,sc=track.scenery||'city',snow=sc==='snow';
  SCN={id:track.id,sc,sky:skyline(th,sc),b:[0,1,2,3,4,5].map(()=>building(th.bld,th.win,snow,sc==='desert'?220:320,sc==='desert'?420:sc==='snow'?480:620))};
  if(sc==='desert'){SCN.palm=palm();SCN.motels=track.signs.map(x=>motel(x[window.LANG==='ru'?0:1],x[2],th.bld[0]))}
  if(sc==='port'){SCN.cont=[0,1,2,3].map(containers);SCN.crane=crane()}
  if(snow)SCN.pine=pine();
  if(sc==='industry')SCN.chim=chimney();
  return SCN}
const BUILD=[0,1,2,3,4,5,6].map(()=>building());
function lamp(flip){return mk(220,520,g=>{if(flip){g.translate(220,0);g.scale(-1,1)}
  const gr=g.createRadialGradient(160,60,4,160,60,60);gr.addColorStop(0,'rgba(255,230,160,.95)');gr.addColorStop(.3,'rgba(255,190,90,.35)');gr.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=gr;g.fillRect(90,0,130,130);
  g.fillStyle='#3b3850';g.fillRect(36,50,10,470);g.fillRect(36,50,124,8);g.fillStyle='#55516e';rr(g,140,50,44,12,4);
  g.fillStyle='#fff4d0';rr(g,146,60,32,6,3);g.fillStyle='#2a2740';g.fillRect(28,500,26,20);})}
const LAMPL=lamp(false),LAMPR=lamp(true);
function sign(word,col){return mk(280,300,g=>{g.fillStyle='#2a2740';g.fillRect(132,120,16,180);
  g.fillStyle='rgba(10,8,24,.92)';rr(g,6,6,268,116,14);g.strokeStyle=col;g.lineWidth=6;g.shadowColor=col;g.shadowBlur=18;g.beginPath();g.roundRect(10,10,260,108,12);g.stroke();
  let fs=54;g.font='bold '+fs+'px "Russo One",sans-serif';while(g.measureText(word).width>236&&fs>20){fs-=4;g.font='bold '+fs+'px "Russo One",sans-serif'}
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(word,140,66);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.85)';g.fillText(word,140,66);g.fillStyle=col;g.globalAlpha=.6;g.fillText(word,140,66);})}
let SIGNS=[];
const CAN=mk(90,130,g=>{const gr=g.createRadialGradient(45,70,5,45,70,45);gr.addColorStop(0,'rgba(25,211,255,.7)');gr.addColorStop(1,'rgba(25,211,255,0)');g.fillStyle=gr;g.fillRect(0,20,90,110);
  g.fillStyle='#0e6fd8';rr(g,24,34,42,80,12);g.fillStyle='#19d3ff';rr(g,28,38,12,72,6);g.fillStyle='#cfd8e6';rr(g,36,22,18,14,4);
  g.fillStyle='#fff';g.beginPath();g.moveTo(50,48);g.lineTo(36,76);g.lineTo(46,76);g.lineTo(40,100);g.lineTo(56,68);g.lineTo(46,68);g.fill();});
function archImg(word){return mk(900,320,g=>{g.fillStyle='#2a2740';g.fillRect(20,60,34,260);g.fillRect(846,60,34,260);
  g.fillStyle='#0d0b1c';g.fillRect(0,40,900,100);const s=25;for(let y=0;y<4;y++)for(let x=0;x<36;x++){g.fillStyle=(x+y)%2?'#fff':'#111';g.fillRect(x*s,40+y*s,s,s)}
  g.fillStyle='rgba(10,8,24,.95)';rr(g,280,30,340,120,14);g.fillStyle='#ffd21f';g.shadowColor='#ffd21f';g.shadowBlur=20;g.font='bold 66px "Russo One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(word,450,92);})}
let ARCH=null;
const SKY_OLD=mk(1,1,g=>{if(0)
  for(let layer=0;layer<2;layer++){let x=0;while(x<1600){const w=rnd(40,110),h=layer?rnd(60,200):rnd(110,300);g.fillStyle=layer?'rgba(8,6,20,.92)':'rgba(30,24,64,.85)';g.fillRect(x,320-h,w,h);
      for(let yy=320-h+10;yy<315;yy+=12)for(let xx=x+6;xx<x+w-6;xx+=10)if(Math.random()<(layer?.16:.08)){g.fillStyle=['#ffd56b','#6fe3ff','#ff8fd0'][Math.floor(rnd(0,3))];g.globalAlpha=layer?.8:.45;g.fillRect(xx,yy,4,5);g.globalAlpha=1}
      x+=w+rnd(0,8)}}});
const STARS=Array.from({length:90},()=>[Math.random(),Math.random()*.5,Math.random()*1.6+.4]);

// ---------- трасса ----------
let segs=[],FIN=0,FINZ=0,TH=GAME.TRACKS[0].theme;
function lastY(){return segs.length?segs[segs.length-1].p2.world.y:0}
function addSeg(curve,y){const n=segs.length;segs.push({index:n,p1:{world:{y:lastY(),z:n*SEG},camera:{},screen:{}},p2:{world:{y,z:(n+1)*SEG},camera:{},screen:{}},curve,sprites:[],cars:[],dark:Math.floor(n/RUMBLE)%2});}
function addRoad(e,h,l,curve,hill){const sy=lastY(),ey=sy+hill*SEG,t=e+h+l;
  for(let n=0;n<e;n++)addSeg(easeIn(0,curve,n/e),easeIO(sy,ey,n/t));
  for(let n=0;n<h;n++)addSeg(curve,easeIO(sy,ey,(e+n)/t));
  for(let n=0;n<l;n++)addSeg(easeIO(curve,0,n/l),easeIO(sy,ey,(e+h+n)/t));}
let builtTrack=null,builtLang=null;
function build(track){
  TH=track.theme;builtTrack=track.id;builtLang=window.LANG;if(SCN.id===track.id&&SCN.lang!==window.LANG)SCN.id=null;scenery(track);SCN.lang=window.LANG;WEATHER=track.weather||'clear';initWeather();
  const li=window.LANG==='ru'?0:1;
  SIGNS=track.signs.map(s=>sign(s[li],s[2]));ARCH=archImg(T('finish'));
  segs=[];addRoad(0,70,0,0,0);track.plan.forEach(a=>addRoad(...a));track.plan.forEach(a=>addRoad(a[0],a[1],a[2],-a[3],-a[4]));
  addRoad(0,90,0,0,0);FIN=segs.length;addRoad(0,DRAW+120,0,0,0);FINZ=FIN*SEG;
  for(const s of segs){const n=s.index;
    if(n%6===0){s.sprites.push({img:LAMPL,w:760,off:-1.32});s.sprites.push({img:LAMPR,w:760,off:1.32})}
    if(n%4===2)for(const side of[-1,1]){const B=()=>({img:SCN.b[Math.floor(rnd(0,SCN.b.length))],w:rnd(1700,2300),off:side*rnd(2.3,2.9)});const sc=SCN.sc;
      if(sc==='city')s.sprites.push(B());
      else if(sc==='desert'){if((n/4+side)%3===0)s.sprites.push({img:SCN.motels[Math.floor(rnd(0,SCN.motels.length))],w:2600,off:side*2.7});else s.sprites.push(B());if(n%8===2)s.sprites.push({img:SCN.palm,w:900,off:side*1.85})}
      else if(sc==='port'){if(n%24===2)s.sprites.push({img:SCN.crane,w:2600,off:side*3.1});else s.sprites.push({img:SCN.cont[Math.floor(rnd(0,4))],w:2200,off:side*rnd(2.2,2.6)})}
      else if(sc==='snow'){if(Math.random()<.5)s.sprites.push(B());s.sprites.push({img:SCN.pine,w:rnd(700,1000),off:side*rnd(1.8,2.1)})}
      else if(sc==='industry'){if(n%16===2)s.sprites.push({img:SCN.chim,w:1100,off:side*2.6});else s.sprites.push(B())}}
    if(n%37===19&&n<FIN)s.sprites.push({sig:Math.floor(rnd(0,SIGNS.length)),w:900,off:(Math.random()<.5?-1:1)*1.7});
    if(n>150&&n<FIN-40&&n%150===0)s.sprites.push({img:CAN,w:300,off:rnd(-.65,.65),can:1});
  }
  segs[FIN].sprites.push({img:ARCH,w:ROAD*2.5,off:0});
}
const findSeg=z=>segs[clamp(Math.floor(z/SEG),0,segs.length-1)];

// ---------- погода ----------
let WEATHER='clear',wx=[],bolt=0;
function initWeather(){wx=[];const n=WEATHER==='rain'?170:WEATHER==='snow'?150:WEATHER==='smoke'?10:0;for(let i=0;i<n;i++)wx.push({x:Math.random(),y:Math.random(),v:rnd(.6,1.4),r:Math.random()})}
function drawWeather(dt){if(WEATHER==='clear')return;const sp=speed/MAXS;
  if(WEATHER==='rain'){ctx.strokeStyle='rgba(170,210,255,.45)';ctx.lineWidth=Math.max(1,W/900);ctx.beginPath();for(const d of wx){d.y+=dt*(1.6+sp)*d.v;d.x-=dt*(.15+sp*.25)*(d.x-.5);if(d.y>1){d.y=-.05;d.x=Math.random()}const x=d.x*W,y=d.y*H,l=H*(.03+.04*sp)*d.v;ctx.moveTo(x,y);ctx.lineTo(x-l*.25,y+l)}ctx.stroke();
    if(bolt>0){ctx.fillStyle='rgba(200,220,255,'+(bolt*.5)+')';ctx.fillRect(0,0,W,H);bolt-=dt*3}else if(Math.random()<dt*.06)bolt=1}
  else if(WEATHER==='snow'){ctx.fillStyle='rgba(255,255,255,.85)';for(const d of wx){d.y+=dt*(.12+sp*.5)*d.v;d.x+=dt*(Math.sin(performance.now()/900+d.r*9)*.03+(d.x-.5)*sp*.6);if(d.y>1||d.x<0||d.x>1){d.y=-.02;d.x=Math.random()}ctx.beginPath();ctx.arc(d.x*W,d.y*H,Math.max(1.2,W/500)*d.v,0,7);ctx.fill()}}
  else if(WEATHER==='smoke'){for(const d of wx){d.x-=dt*.02*d.v;if(d.x<-.3)d.x=1.3;const x=d.x*W,y=H*(.35+d.y*.3),r=W*.25;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(120,70,80,.18)');g.addColorStop(1,'rgba(120,70,80,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}}}

// ---------- состояние ----------
const K={left:0,right:0,brake:0,nitro:0};
let state='menu',pos=0,px=0,speed=0,nitro=.5,t=0,count=0,place=6,shake=0,tilt=0,skyOff=0,finT=0,rivals=[],offHinted=0,doneAt=0;
let kos=0,score=0,combo=0,maxCombo=0,lastKo=-99,flashT=0,parts=[],ramHinted=0,onFinish=null,paused=false,lastCount=4;
function reset(opts){
  for(const s of segs)for(const sp of s.sprites)sp.taken=0;
  kos=0;score=0;combo=0;maxCombo=0;lastKo=-99;parts=[];ramHinted=0;wasNitro=false;wasOff=false;finalSaid=false;pos=0;px=0;speed=0;nitro=.5;t=0;place=6;shake=0;tilt=0;offHinted=0;
  const bases=[9500,9900,10250,10550,10800].sort(()=>Math.random()-.5);
  rivals=RIVALC.map((c,i)=>{let im=carImg(c[0],c[1]),name=null,base=bases[i],boss=false;
    if(opts&&opts.boss&&i===4){im=carImg(opts.boss.body,opts.boss.dark,opts.boss.stripe);name=opts.boss.name;base=opts.boss.speed;boss=true}
    return{img:im,wimg:wreckImg(im),wreck:0,ang:0,dir:1,col:boss?'#2ee88a':c[0],name,boss,z:PZ+700*(i+1),off:i%2?.45:-.45,speed:0,base,tg:i%2?.45:-.45,tt:rnd(2,4),done:0,seg:null}});
  buildDots();
}
const prog=$('prog');let dots=[];
function buildDots(){prog.querySelectorAll('.dot').forEach(d=>d.remove());dots=rivals.map(r=>{const d=document.createElement('span');d.className='dot'+(r.boss?' boss':'');d.style.background=r.col;prog.appendChild(d);return d});const me=document.createElement('span');me.className='dot me';prog.appendChild(me);dots.push(me)}

// ---------- сообщения ----------
const msg=$('msg'),hint=$('hint');let msgT=0,hintT=0;
const word=k=>{try{window.onRaceWord&&window.onRaceWord(k)}catch(e){}};let wasNitro=false,wasOff=false,finalSaid=false;
function say(text,d=1.2){msg.textContent=text;msg.classList.add('on');msgT=d}
function tell(text,d=4){hint.textContent=text;hint.classList.add('on');hintT=d}

// ---------- звук ----------
let AC=null,eng=null,engG=null,OUT=null,OUTS=null,eng2=null;
const muted=()=>!!window.MUTED;
const soundtracks={
  center:{key:'neon-overdrive',player:window.createRaceMusic('audio/neon-overdrive-v1.mp3')},
  dock9:{key:'harbor-frequency',player:window.createRaceMusic('audio/harbor-frequency-v1.mp3')},
};
let activeMusic=null,musicPlaying=false;
function syncMusic(){
  const track=soundtracks[builtTrack]||null,inRace=state==='race',inRaceFlow=inRace||state==='count';
  if(activeMusic!==track){
    if(activeMusic)activeMusic.player.update(AC,OUT,false,true,false);
    activeMusic=track;
    if(track)cv.dataset.musicTrack=track.key;else delete cv.dataset.musicTrack;
  }
  if(track&&inRaceFlow&&!muted())track.player.prepare(AC);
  const on=track?track.player.update(AC,OUT,inRace&&!paused&&!document.hidden&&!muted(),
    !inRaceFlow,!!window.speechSynthesis?.speaking):false;
  if(on!==musicPlaying){musicPlaying=on;cv.dataset.music=on?'playing':'paused'}
}
// Телефоны: iOS глушит Web Audio беззвучным режимом и после сворачивания оставляет звук в состоянии
// 'interrupted'. Просим режим «воспроизведение» и будим звук на каждом касании.
function audioSession(type){try{if(navigator.audioSession&&navigator.audioSession.type!==type)navigator.audioSession.type=type}catch(e){}}
audioSession('playback');
window.audioSession=audioSession;
function audio(){audioSession('playback');if(AC){if(AC.state!=='running'&&AC.state!=='closed')AC.resume().catch(()=>{});return}try{AC=new (window.AudioContext||window.webkitAudioContext)();
  try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}if(AC.state!=='running')AC.resume().catch(()=>{});eng=AC.createOscillator();eng.type='sawtooth';const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=700;engG=AC.createGain();engG.gain.value=0;OUT=AC.createGain();OUT.connect(AC.destination);try{OUTS=AC.createMediaStreamDestination();OUT.connect(OUTS)}catch(e){}eng.connect(f);f.connect(engG);try{eng2=AC.createOscillator();eng2.type='square';const f2=AC.createBiquadFilter();f2.type='bandpass';f2.frequency.value=900;f2.Q.value=.8;const g2=AC.createGain();g2.gain.value=.35;eng2.connect(f2);f2.connect(g2);g2.connect(engG);eng2.start()}catch(e){}engG.connect(OUT);eng.start()}catch(e){AC=null}}
function beep(fr,d,type='square',v=.12,delay=0){if(!AC||muted())return;const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+delay;o.type=type;o.frequency.value=fr;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(OUT||AC.destination);o.start(s);o.stop(s+d+.02)}

// ---------- управление ----------
const KEYMAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'brake',KeyS:'brake',Space:'nitro',ShiftLeft:'nitro',ShiftRight:'nitro'};
addEventListener('keydown',e=>{
  if(KEYMAP[e.code]&&state!=='menu'){K[KEYMAP[e.code]]=1;e.preventDefault()}
  if(e.code==='ArrowUp'&&state!=='menu')e.preventDefault();
  if(e.code==='Escape'||e.code==='KeyP')togglePause();
});
addEventListener('keyup',e=>{if(KEYMAP[e.code])K[KEYMAP[e.code]]=0});
['pointerdown','touchend','keydown'].forEach(t=>addEventListener(t,()=>audio(),{capture:true,passive:true}));
addEventListener('blur',()=>{for(const k in K)K[k]=0;if(state==='race'||state==='count')togglePause(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(state==='race'||state==='count'))togglePause(true)});
document.querySelectorAll('#touch button').forEach(b=>{const k=b.dataset.k;
  const on=e=>{e.preventDefault();K[k]=1;audio()},off=e=>{e.preventDefault();K[k]=0};
  b.addEventListener('pointerdown',on);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,off));});
function togglePause(force){if(state!=='race'&&state!=='count'&&!paused)return;if(force===true&&paused)return;paused=!paused;$('pause').classList.toggle('show',paused);try{if(rec){paused?rec.pause():rec.resume()}}catch(e){}if(paused&&engG)engG.gain.value=0;syncMusic()}
$('resume').addEventListener('click',()=>togglePause());
$('pauseBtn').addEventListener('click',()=>togglePause());

// ---------- клип заезда (вертикальное видео 720x1280) ----------
let rec=null,recChunks=[],recCv=null,recCtx=null,recInfo=null,recBanner='',recBannerT=0;
function recStart(info){rec=null;if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return;
  try{recCv=recCv||document.createElement('canvas');recCv.width=720;recCv.height=1280;recCtx=recCv.getContext('2d');recInfo=info||{};
    const tracks=[...recCv.captureStream(30).getVideoTracks()];if(OUTS)tracks.push(...OUTS.stream.getAudioTracks());
    const types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
    const mt=types.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';
    rec=new MediaRecorder(new MediaStream(tracks),mt?{mimeType:mt,videoBitsPerSecond:3000000}:{});recChunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)recChunks.push(e.data)};rec.start(1000)}catch(e){rec=null}}
function recStop(){return new Promise(res=>{const r=rec;rec=null;if(!r||r.state==='inactive')return res(null);r.onstop=()=>{const type=(r.mimeType||'video/webm').split(';')[0];res(recChunks.length?new Blob(recChunks,{type}):null)};try{r.stop()}catch(e){res(null)}})}
function recFrame(){if(!rec||rec.state!=='recording')return;const g=recCtx,info=recInfo;
  const bg=g.createLinearGradient(0,0,0,1280);bg.addColorStop(0,'#07051a');bg.addColorStop(1,'#1d0c46');g.fillStyle=bg;g.fillRect(0,0,720,1280);
  const cw=Math.min(W,H*.8),sx=(W-cw)/2,dh=Math.min(740,720*H/cw);g.drawImage(cv,sx,0,cw,H*(dh/(720*H/cw)),0,190,720,dh);
  g.textAlign='center';g.fillStyle='#ffd21f';g.font='58px "Russo One",sans-serif';g.fillText('CURIOUS FOX RACING',360,90);
  g.fillStyle='#f4f1ff';g.font='30px Rubik,sans-serif';g.fillText(info.city||'',360,145);
  g.textAlign='left';g.fillStyle='rgba(8,6,26,.7)';g.fillRect(20,210,250,110);g.fillStyle='#ffd21f';g.font='64px "Russo One",sans-serif';g.fillText(place+'/6',36,290);
  g.fillStyle='rgba(8,6,26,.7)';g.fillRect(450,210,250,110);g.fillStyle='#ff8a1f';g.font='26px "Russo One",sans-serif';g.fillText('TAKEDOWNS',466,252);g.font='50px "Russo One",sans-serif';g.fillText(String(kos),466,305);
  g.textAlign='center';
  if(msgT>0&&msg.textContent){g.font='86px "Russo One",sans-serif';g.lineWidth=10;g.strokeStyle='#140f30';g.strokeText(msg.textContent,360,640);g.fillStyle='#fff';g.fillText(msg.textContent,360,640)}
  const y0=190+dh+20;g.fillStyle='rgba(255,138,31,.16)';g.fillRect(30,y0,660,1280-y0-90);g.strokeStyle='#ff8a1f';g.lineWidth=4;g.strokeRect(30,y0,660,1280-y0-90);
  g.fillStyle='#ffb36b';g.font='28px Rubik,sans-serif';g.fillText('Phrase of the day',360,y0+46);
  g.fillStyle='#19d3ff';let fs=64;g.font=fs+'px "Russo One",sans-serif';while(g.measureText(info.phrase||'').width>620&&fs>30){fs-=4;g.font=fs+'px "Russo One",sans-serif'}g.fillText(info.phrase||'',360,y0+46+fs+10);
  if(info.meaning){g.fillStyle='#f4f1ff';g.font='30px Rubik,sans-serif';g.fillText(info.meaning,360,y0+46+fs+60)}
  g.fillStyle='#f4f1ff';g.font='34px "Russo One",sans-serif';g.fillText(info.tag||'@curious_fox_al',360,1240);
  if(recBannerT>0){g.fillStyle='rgba(8,6,26,.85)';g.fillRect(0,520,720,240);g.fillStyle='#ffd21f';g.font='72px "Russo One",sans-serif';g.fillText(recBanner,360,630);g.fillStyle='#fff';g.font='36px Rubik,sans-serif';g.fillText(kos+' takedowns · '+fmt(doneAt),360,700)}
}

// ---------- логика ----------
function fmt(s){const m=Math.floor(s/60),r=s-m*60;return m+':'+(r<10?'0':'')+r.toFixed(1)}
function takedown(r){
  r.wreck=3.2;r.dir=r.off>=px?1:-1;r.speed=speed*.9;
  combo=t-lastKo<8?combo+1:1;lastKo=t;kos++;maxCombo=Math.max(maxCombo,combo);const pts=100*combo;score+=pts;
  nitro=1;speed*=.94;shake=.45;flashT=.18;
  say(combo>1?T('wrecked')+' ×'+combo:T('wrecked'),1.1);word(combo>1?'combo':'takedown');tell('+'+pts+T('ptsNitro'),1.8);
  beep(60,.5,'sawtooth',.28);beep(140,.25,'square',.15,.05);beep(1200,.2,'square',.08,.12);
  if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
  const x=r.sx??W/2,y=r.sy??H*.6,sz=r.sw??W*.15;
  for(let i=0;i<46;i++){const a=rnd(0,Math.PI*2),v=rnd(.3,1.2)*sz*3;parts.push({x,y:y-sz*.25,vx:Math.cos(a)*v,vy:Math.sin(a)*v-sz*1.5,life:rnd(.5,1.1),col:['#ffd21f','#ff8a1f','#ff2d55','#fff'][i%4],s:rnd(.015,.035)*sz})}
}
function update(dt){
  const pseg=findSeg(pos+PZ),sp=speed/MAXS;
  const nitroOn=state==='race'&&K.nitro&&nitro>.01;
  if(state==='count'){count-=dt;const c=Math.ceil(count-.6);if(c!==lastCount&&c>0){say(String(c),.8);beep(440,.18)}lastCount=c;
    if(count<=.6){state='race';say(T('count'),.9);word('go');beep(880,.45);tell(T(TOUCH?'hintNitroTouch':'hintNitroKey'),5);lastCount=4}}
  if(state==='race'){
    t+=dt;
    const dx=dt*2.3*Math.min(1,sp+.25);
    if(K.left)px-=dx;if(K.right)px+=dx;
    px-=dx*sp*pseg.curve*CENT*(WEATHER==='snow'?1.35:1);
    const top=nitroOn?NITROS:MAXS;
    if(K.brake)speed+=BRK*dt;
    else if(speed<top)speed+=(nitroOn?ACC*2.4:ACC)*dt;
    else speed+=DEC*dt;
    if(nitroOn)nitro=Math.max(0,nitro-dt*.3);else nitro=Math.min(1,nitro+dt*.035);
    if(!ramHinted&&t>9){ramHinted=1;tell(T('hintRam'),4.5)}
    {const off=Math.abs(px)>1.02&&speed>OFFLIM;if(off&&!wasOff)word('offroad');wasOff=off}
    if(state==='race'&&nitroOn&&!wasNitro)word('nitro');wasNitro=nitroOn;
    if(state==='race'&&!finalSaid&&pos+PZ>=FINZ*.88){finalSaid=true;word('final')}
    if(Math.abs(px)>1.02&&speed>OFFLIM){speed+=OFFDEC*dt;if(!offHinted){offHinted=1;tell(T('hintOff'),3.5)}}
    for(const s of [pseg,segs[pseg.index+1]])if(s)for(const it of s.sprites)if(it.can&&!it.taken&&Math.abs(it.off-px)<.42){it.taken=1;nitro=Math.min(1,nitro+.4);say(T('nitroPlus'),.8);beep(990,.1,'square',.1);beep(1480,.15,'square',.1,.08)}
    for(const r of rivals){const d=r.z-(pos+PZ);
      if(r.wreck>0)continue;
      const hit=d>0&&d<SEG*1.4&&Math.abs(r.off-px)<.5&&speed>r.speed;
      if(hit&&(nitroOn||RAM||speed>r.speed+1800)){takedown(r);continue}
      if(hit){speed=r.speed*.72;px+=px<r.off?-.18:.18;shake=.35;beep(70,.25,"sawtooth",.2);if(t>4)tell(T(TOUCH?'hintBumpTouch':'hintBumpKey'),2.5);word('bump')}
      if(d<0&&d>-SEG*1.2&&Math.abs(r.off-px)<.5&&r.speed>speed){r.speed=speed*.95}}
    if(pos+PZ>=FINZ){state='done';word(place===1?'win':'finish');doneAt=t;finT=1.4;score+=[500,300,200,100,50,0][place-1];say(place===1?T('win'):T('fin'),1.6);recBanner=place===1?'1ST PLACE!':'#'+place+' FINISH';recBannerT=9;beep(660,.15);beep(880,.15,'square',.12,.15);beep(1320,.4,'square',.12,.3)}
  } else if(state==='done'||state==='over'){speed=Math.max(0,speed+BRK*.35*dt);px+=(clamp(px,-.6,.6)-px)*dt;finT-=dt;
    if(state==='done'&&finT<=0){state='over';const clip=recStop();onFinish&&onFinish({place,time:doneAt,kos,score,maxCombo,clip})}}
  px=clamp(px,-1.7,1.7);speed=clamp(speed,0,NITROS);
  pos+=speed*dt;
  const progP=(pos+PZ)/FINZ,live=state==='race'||state==='done'||state==='over';
  for(const r of rivals){if(!live)break;
    if(r.wreck>0){r.wreck-=dt;r.ang+=r.dir*dt*(4+r.speed/2000);r.speed=Math.max(0,r.speed-9000*dt);r.z+=r.speed*dt;r.off=clamp(r.off+r.dir*dt*1.4,-1.8,1.8);
      if(r.wreck<=0){r.ang=0;r.off=rnd(-.6,.6);r.tg=r.off;r.z=Math.max(r.z,pos+PZ-rnd(2600,3800));r.speed=Math.max(speed*.85,6000)}continue}
    const gap=r.z-(pos+PZ);let tgt=r.base;
    if(state==='race'){if(gap>2600&&progP<.82&&!r.boss)tgt*=.86;else if(gap>2600&&r.boss&&progP<.5)tgt*=.95;else if(gap<-3200)tgt*=1.3}
    if(r.speed<tgt)r.speed=Math.min(tgt,r.speed+ACC*.85*dt);else r.speed=Math.max(tgt,r.speed-ACC*dt);
    r.z+=r.speed*dt;if(r.z>(segs.length-DRAW)*SEG){r.z=(segs.length-DRAW)*SEG;r.speed=0}
    r.tt-=dt;if(r.tt<0){r.tt=rnd(2,4.5);r.tg=rnd(-.7,.7)}
    if(gap<0&&gap>-SEG*7&&Math.abs(r.off-px)<.45)r.tg=clamp(px>0?px-.75:px+.75,-.8,.8);
    r.off+=clamp(r.tg-r.off,-dt*.45,dt*.45);
  }
  if(state==='race'){const ahead=rivals.filter(r=>r.z>pos+PZ).length+1;if(ahead<place&&t>1){say(ahead===1?T('first'):T('overtake')+ahead+T('placeN'),1);word(ahead===1?'lead':'overtake')}else if(ahead>place&&t>3)word('passed');place=ahead}
  if(state==='menu'){speed=MAXS*.45;if(pos>FINZ-SEG*60)pos=0;px=Math.sin(performance.now()/2500)*.3}
  skyOff=(skyOff+.0014*pseg.curve*speed*dt/SEG+10)%1;
  const want=state==='race'?(K.left?-1:0)+(K.right?1:0):0;tilt+=(want-tilt)*Math.min(1,dt*8);
  shake=Math.max(0,shake-dt);if(recBannerT>0&&state!=='race')recBannerT-=dt;
  if(msgT>0){msgT-=dt;if(msgT<=0)msg.classList.remove('on')}
  if(hintT>0){hintT-=dt;if(hintT<=0)hint.classList.remove('on')}
  if(AC&&eng){const on=!muted()&&!paused&&(state==='race'||state==='done'||state==='count');const ef=45+speed/MAXS*110+(nitroOn?35:0);eng.frequency.setTargetAtTime(ef,AC.currentTime,.06);if(eng2)eng2.frequency.setTargetAtTime(ef*4,AC.currentTime,.06);engG.gain.setTargetAtTime(on?.05:0,AC.currentTime,.1)}
  return nitroOn;
}

// ---------- рисование ----------
function project(p,cx,cy,cz){const c=p.camera,s=p.screen;c.x=-cx;c.y=p.world.y-cy;c.z=p.world.z-cz;s.scale=DEPTH/c.z;s.x=Math.round(W/2+s.scale*c.x*W/2);s.y=Math.round(H/2-s.scale*c.y*H/2);s.w=Math.round(s.scale*ROAD*W/2)}
function poly(x1,y1,x2,y2,x3,y3,x4,y4,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.lineTo(x3,y3);ctx.lineTo(x4,y4);ctx.closePath();ctx.fill()}
function drawSeg(s,fog){
  const a=s.p1.screen,b=s.p2.screen,x1=a.x,y1=a.y,w1=a.w,x2=b.x,y2=b.y,w2=b.w,r1=w1/6,r2=w2/6,d=s.dark;
  ctx.fillStyle=TH.ground[d];ctx.fillRect(0,y2,W,y1-y2+1);
  poly(x1-w1-r1,y1,x1-w1,y1,x2-w2,y2,x2-w2-r2,y2,TH.rumble[d?0:1]);
  poly(x1+w1+r1,y1,x1+w1,y1,x2+w2,y2,x2+w2+r2,y2,TH.rumble[d?0:1]);
  poly(x1-w1,y1,x1+w1,y1,x2+w2,y2,x2-w2,y2,TH.road[d]);
  const chk=(s.index>=FIN&&s.index<FIN+3)||(s.index>=6&&s.index<8);
  if(chk){const n=10;for(let k=0;k<n;k++)if((k+s.index)%2)poly(x1-w1+2*w1*k/n,y1,x1-w1+2*w1*(k+1)/n,y1,x2-w2+2*w2*(k+1)/n,y2,x2-w2+2*w2*k/n,y2,'#f4f1ff')}
  else if(!d){const l1=w1/30,l2=w2/30;for(let k=1;k<3;k++){const lx1=x1-w1+2*w1*k/3,lx2=x2-w2+2*w2*k/3;poly(lx1-l1,y1,lx1+l1,y1,lx2+l2,y2,lx2-l2,y2,TH.lane)}}
  if(fog<1){ctx.globalAlpha=1-fog;ctx.fillStyle=TH.fog;ctx.fillRect(0,y2,W,y1-y2+1);ctx.globalAlpha=1}
}
function drawSprite(img,ww,sc,x,y,clip){
  const dw=ww*sc*W/2,dh=dw*img.height/img.width,dx=x-dw/2,dy=y-dh;
  if(dw<1||dx>W||dx+dw<0||dw>W*4)return;
  const ch=Math.max(0,dy+dh-clip);if(ch>=dh)return;
  ctx.drawImage(img,0,0,img.width,img.height*(1-ch/dh),dx,dy,dw,dh-ch);
}
function drawWreck(r,sc,x,y,clip){const dw=CARW*sc*W/2,dh=dw*r.wimg.height/r.wimg.width;if(dw<1||dw>W*4||x+dw<0||x-dw>W)return;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,clip);ctx.clip();ctx.translate(x,y-dh/2);ctx.rotate(r.ang);ctx.drawImage(r.wimg,-dw/2,-dh/2,dw,dh);ctx.restore();
  ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#8a8399';for(let i=0;i<4;i++){const k=(performance.now()/600+i/4)%1;ctx.beginPath();ctx.arc(x+Math.sin(i*2.3+k*3)*dw*.12,y-dh*(.6+k*1.6),dw*(.08+k*.18),0,7);ctx.fill()}ctx.restore()}
function drawTag(r,x,y,dw){if(!r.name||dw<18)return;const fs=Math.max(12,Math.min(30,dw*.16));ctx.font=fs+'px "Russo One",sans-serif';ctx.textAlign='center';const txt=T('boss')+': '+tr(r.name);const tw=ctx.measureText(txt).width;
  ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-tw/2-8,y-dw*.62-fs*1.2,tw+16,fs*1.4);ctx.fillStyle='#2ee88a';ctx.fillText(txt,x,y-dw*.62-fs*.1)}
function drawBG(){
  const g=ctx.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,TH.sky[0]);g.addColorStop(.6,TH.sky[1]);g.addColorStop(1,TH.sky[2]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#fff';for(const s of STARS){ctx.globalAlpha=.4+.6*Math.abs(Math.sin(performance.now()/900+s[0]*40));ctx.fillRect(((s[0]-skyOff*.3+1)%1)*W,s[1]*H,s[2],s[2])}ctx.globalAlpha=1;
  const mx=((.78-skyOff*.5+1)%1)*W,my=H*.14,mr=Math.max(18,H*.05);const mg=ctx.createRadialGradient(mx,my,mr*.5,mx,my,mr*3);mg.addColorStop(0,'rgba(255,240,220,.35)');mg.addColorStop(1,'rgba(255,240,220,0)');ctx.fillStyle=mg;ctx.fillRect(mx-mr*3,my-mr*3,mr*6,mr*6);
  ctx.fillStyle='#fff2dc';ctx.beginPath();ctx.arc(mx,my,mr,0,7);ctx.fill();
  const SKY=SCN.sky;const dw=Math.max(W,H*2.6),dh=dw*SKY.height/SKY.width,base=H*.56;let x0=-skyOff*dw;
  for(let x=x0;x<W;x+=dw)ctx.drawImage(SKY,x,base-dh,dw,dh);
  if(x0>0)ctx.drawImage(SKY,x0-dw,base-dh,dw,dh);
  ctx.fillStyle=TH.fog;ctx.fillRect(0,base,W,H-base);
}
function drawPlayer(pseg,pp,nitroOn){
  const sc=DEPTH/PZ,dw=Math.max(CARW*sc*W/2,Math.min(W*.42,H*.2)),dh=dw*PLAYER.height/PLAYER.width;
  const camY=lerp(pseg.p1.camera.y,pseg.p2.camera.y,pp);
  let y=H/2-sc*camY*H/2-H*.025-(TOUCH&&state!=='menu'?110*H/innerHeight:0);if(speed>100)y+=(Math.random()-.5)*dh*.02*(speed/MAXS);
  const x=W/2+tilt*dw*.04;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const lg=ctx.createRadialGradient(x,y-dh*1.6,10,x,y-dh*1.6,dw*.9);lg.addColorStop(0,'rgba(255,240,200,.16)');lg.addColorStop(1,'rgba(255,240,200,0)');ctx.fillStyle=lg;ctx.fillRect(x-dw,y-dh*2.6,dw*2,dh*2);
  ctx.restore();
  ctx.save();ctx.translate(x,y);ctx.rotate(tilt*.05);
  if(nitroOn){ctx.globalCompositeOperation='lighter';for(const ex of[-50,50]){const fx=ex/240*dw,fy=-24/140*dh,r=dw*rnd(.06,.11);const fg=ctx.createRadialGradient(fx,fy,1,fx,fy,r);fg.addColorStop(0,'rgba(255,255,255,1)');fg.addColorStop(.35,'rgba(25,211,255,.9)');fg.addColorStop(1,'rgba(120,60,255,0)');ctx.fillStyle=fg;ctx.fillRect(fx-r,fy-r,r*2,r*2)}ctx.globalCompositeOperation='source-over'}
  if(GLOW){ctx.save();ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(0,-dh*.04,2,0,-dh*.04,dw*.62);gg.addColorStop(0,GLOW);gg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg;ctx.scale(1,.22);ctx.fillRect(-dw*.7,-dh*.04/.22-dw*.62,dw*1.4,dw*1.24);ctx.restore()}
  ctx.drawImage(PLAYER,-dw/2,-dh,dw,dh);
  if(nitroOn){ctx.globalCompositeOperation='lighter';for(const ex of[-50,50]){const fx=ex/240*dw,fy=-24/140*dh,r=dw*rnd(.03,.05);ctx.fillStyle='rgba(180,240,255,.9)';ctx.beginPath();ctx.arc(fx,fy,r,0,7);ctx.fill()}}
  ctx.restore();
}
function render(nitroOn){
  const base=findSeg(pos),bp=(pos%SEG)/SEG,pseg=findSeg(pos+PZ),pp=((pos+PZ)%SEG)/SEG;
  const py=lerp(pseg.p1.world.y,pseg.p2.world.y,pp);
  drawBG();
  for(const r of rivals)if(r.seg)r.seg.cars.length=0;
  if(state!=='menu')for(const r of rivals){r.seg=findSeg(r.z);r.seg.cars.push(r)}
  const cx=px*ROAD+(shake>0?rnd(-1,1)*shake*260:0);
  let maxy=H,x=0,dx=-(base.curve*bp);
  for(let n=0;n<DRAW;n++){const s=segs[base.index+n];if(!s)break;
    s.fog=1/Math.exp((n/DRAW)**2*4);s.clip=maxy;
    project(s.p1,cx-x,py+CAMH,pos);project(s.p2,cx-x-dx,py+CAMH,pos);
    x+=dx;dx+=s.curve;
    if(s.p1.camera.z<=DEPTH||s.p2.screen.y>=s.p1.screen.y||s.p2.screen.y>=maxy)continue;
    drawSeg(s,s.fog);maxy=s.p1.screen.y;
  }
  for(let n=DRAW-1;n>0;n--){const s=segs[base.index+n];if(!s)continue;
    if(s.p1.camera.z>PZ*.45){
      for(const it of s.sprites){if(it.taken)continue;const sc=s.p1.screen.scale;drawSprite(it.sig!=null?SIGNS[it.sig]:it.img,it.w,sc,s.p1.screen.x+sc*it.off*ROAD*W/2,s.p1.screen.y,s.clip)}
      for(const r of s.cars){const pc=(r.z%SEG)/SEG,sc=lerp(s.p1.screen.scale,s.p2.screen.scale,pc),rx=lerp(s.p1.screen.x,s.p2.screen.x,pc)+sc*r.off*ROAD*W/2,ry=lerp(s.p1.screen.y,s.p2.screen.y,pc);r.sx=rx;r.sy=ry;r.sw=CARW*sc*W/2;
        if(r.wreck>0)drawWreck(r,sc,rx,ry,s.clip);else{drawSprite(r.img,CARW,sc,rx,ry,s.clip);if(ry<=s.clip)drawTag(r,rx,ry,r.sw)}}
    }
    if(s===pseg)drawPlayer(pseg,pp,nitroOn);
  }
  if(nitroOn){ctx.strokeStyle='rgba(200,240,255,.35)';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<18;i++){const a=rnd(0,Math.PI*2),r1=Math.max(W,H)*rnd(.35,.5),r2=r1+rnd(40,140);ctx.moveTo(W/2+Math.cos(a)*r1,H*.55+Math.sin(a)*r1);ctx.lineTo(W/2+Math.cos(a)*r2,H*.55+Math.sin(a)*r2)}ctx.stroke()}
}
let lastR=performance.now();
function fx(){const now=performance.now(),dt=Math.min(.05,(now-lastR)/1000);lastR=now;
  if(parts.length){ctx.save();ctx.globalCompositeOperation='lighter';for(const p of parts){if(!paused){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=H*1.6*dt}if(p.life>0){ctx.globalAlpha=Math.min(1,p.life*2);ctx.fillStyle=p.col;ctx.fillRect(p.x,p.y,p.s*2,p.s*2)}}ctx.restore();parts=parts.filter(p=>p.life>0)}
  if(flashT>0&&!paused)flashT-=dt;$('flash').style.opacity=Math.max(0,flashT*3).toFixed(2)}
function hud(){
  if(state==='menu')return;
  $('pl').textContent=place;$('kn').textContent=kos;$('sc').textContent=score;$('sp').textContent=Math.round(speed/50);$('time').textContent=fmt(state==='done'||state==='over'?doneAt:t);
  $('nb').style.width=(nitro*100).toFixed(0)+'%';$('nitro').classList.toggle('full',nitro>.99);
  rivals.forEach((r,i)=>dots[i].style.left=clamp(r.z/FINZ*100,0,100)+'%');dots[dots.length-1].style.left=clamp((pos+PZ)/FINZ*100,0,100)+'%';
}

// ---------- цикл ----------
let last=performance.now(),acc=0,nOn=false;const STEP=1/60;
function frame(now){
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(!paused){acc+=dt;while(acc>=STEP){nOn=update(STEP);acc-=STEP}}
  syncMusic();render(nOn&&!paused);drawWeather(paused?0:dt);fx();hud();if(!paused)recFrame();
  requestAnimationFrame(frame);
}
function trackById(id){return GAME.TRACKS.find(x=>x.id===id)||GAME.TRACKS[0]}
function setCar(car){MAXS=car.speed;NITROS=car.nitro;ACC=car.acc;RAM=!!car.ram;PLAYER=carImg(car.body,car.dark,car.stripe)}
const api={
  // показать трассу за меню (машина едет сама)
  menu(trackId,car){state='menu';paused=false;$('pause').classList.remove('show');document.body.classList.remove('racing');rivals=[];if(car)setCar(car);
    const tk=trackById(trackId);if(builtTrack!==tk.id||builtLang!==window.LANG)build(tk);pos=0;msg.classList.remove('on');hint.classList.remove('on')},
  // начать гонку: {track, car, boss, onFinish}
  soundTest(){audio();const was=window.MUTED;window.MUTED=false;beep(660,.18,'square',.2);beep(880,.18,'square',.2,.22);beep(1320,.3,'square',.2,.44);window.MUTED=was;return AC?AC.state:'none'},
  get audioState(){return AC?AC.state:'none'},
  start(o){audio();setCar(o.car);GLOW=o.glow||null;build(trackById(o.track));reset(o);if(o.nitroFull)nitro=1;onFinish=o.onFinish;state='count';count=3.6;paused=false;lastCount=4;recBannerT=0;recStop();if(o.clip!==false)recStart(o.rec);syncMusic();
    document.body.classList.add('racing');msg.classList.remove('on');{const tk=trackById(o.track);tell(tr(tk.city)+' · '+T('w_'+(tk.weather||'clear')),3.2)}document.activeElement?.blur?.()},
  get state(){return state},get elapsed(){return t},get pos(){return pos},get place(){return place},get speed(){return speed},get px(){return px},get kos(){return kos},get score(){return score},get rivals(){return rivals},K,
  audio,carImg,
  quit(){recStop();paused=false;$('pause').classList.remove('show');state='menu'}
};
build(GAME.TRACKS[0]);
requestAnimationFrame(frame);
return api;
})();
