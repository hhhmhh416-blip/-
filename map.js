"use strict";
/* ================= offline map: An Nasim Al Gharbi + As Salam (Riyadh) and the streets around them =================
   Data: OpenStreetMap contributors (ODbL) and Overture Maps Foundation, stored in map.json. Nothing is downloaded. */
(function(){
const css=document.createElement('style');
css.textContent=`
#map{position:relative;min-height:0}
#map.on{display:block}
#mapBox{position:absolute;top:0;right:0;bottom:0;left:0;padding:0;overflow:hidden;touch-action:none}
#mapBox canvas{position:absolute;top:0;left:0;transform-origin:50% 50%;visibility:hidden;will-change:transform}
#mapBox canvas.on{visibility:visible}
.mpK{position:absolute;top:0;left:0;pointer-events:none;will-change:transform}
.mpK svg{display:block}
.mpN{display:none;align-items:center;background:var(--ac);color:#1a1204;border-radius:18px;padding:8px 18px 8px 14px;max-width:66%;pointer-events:none;box-shadow:0 2px 10px #0005}
.nv .mpN{display:flex} .nv .mpWhere,.nv #mpFind{display:none}
.mpN svg{width:62px;height:62px;flex:none;margin-left:14px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mpN div{min-width:0}
.mpN b{display:block;font-size:30px;line-height:1.15}
.mpN span{display:block;font-size:18px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpT{position:absolute;top:12px;right:12px;left:12px;display:flex;align-items:flex-start;pointer-events:none}
.mpT>*{pointer-events:auto}
.mpWhere{background:var(--s1);border:1px solid var(--line);border-radius:16px;padding:9px 16px;min-width:0;max-width:52%;pointer-events:none;box-shadow:0 2px 8px #0003}
.mpWhere b{display:block;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpWhere span{font-size:13px;color:var(--mt)}
.mpT .btn{margin-right:auto;height:52px;box-shadow:0 2px 8px #0003;background:var(--s1)}
.mpB{position:absolute;left:12px;bottom:30px;display:flex;flex-direction:column}
.mpB button{width:56px;height:56px;border-radius:16px;background:var(--s1);border:1px solid var(--line);font-size:26px;font-weight:600;margin-top:10px;display:grid;place-items:center;box-shadow:0 2px 8px #0003}
.mpB button.on{background:var(--ac);color:#1a1204}
.mpS{position:absolute;right:12px;bottom:30px;background:var(--s1);border:1px solid var(--line);border-radius:18px;padding:8px 16px;text-align:center;pointer-events:none;box-shadow:0 2px 8px #0003}
.mpS b{display:block;font-size:34px;font-weight:500;line-height:1}
.mpS span{font-size:11px;color:var(--mt)}
.mpD{position:absolute;bottom:30px;left:50%;transform:translateX(-50%);max-width:70%;background:var(--s1);border:1px solid var(--line);border-radius:18px;padding:10px 12px 10px 14px;display:flex;align-items:center;box-shadow:0 2px 8px #0003}
.mpD[hidden]{display:none}
.mpD div{min-width:0}
.mpD b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mpD span{font-size:13px;color:var(--mt)}
.mpD .btn{margin-right:8px;flex:none;height:46px;font-size:15px}
.mpD .btn[hidden]{display:none}
.nv #mpStar{display:none}
.mpC{position:absolute;bottom:4px;left:12px;font-size:10px;color:var(--mt);pointer-events:none;direction:ltr}
#mapOv{z-index:55}
#mapOv .cats{display:flex;flex-wrap:wrap;margin-bottom:6px}
#mapOv .cats button{height:42px;padding:0 14px;border-radius:12px;background:var(--s2);margin:0 0 8px 8px;font-size:14px;font-weight:600}
#mapOv .cats button.on{background:var(--ac);color:#1a1204}
#mapOv .item{margin-bottom:6px}
#mapOv .item .ic{font-size:18px;margin-left:12px}
.rail{overflow-y:auto;scrollbar-width:none}
.rail::-webkit-scrollbar{display:none}
.rail>*{flex:none}
@media (max-height:640px){.rail{padding:0;gap:0}.rail .nav{padding:4px 0 3px}}
`;
document.head.appendChild(css);

const nav=document.createElement('button'); nav.className='nav'; nav.dataset.go='map';
nav.innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7z"/><path d="M9 4v13M15 7v13"/></svg>الخريطة';
$('.nav[data-go="trail"]').before(nav);
const sec=document.createElement('section'); sec.className='screen'; sec.id='map';
sec.innerHTML=`<div class="card" id="mapBox"><canvas></canvas><canvas></canvas>
<div class="mpK" id="mpPin" hidden><svg width="34" height="44" viewBox="0 0 34 44"><path d="M17 43C8 30 3 24 3 16a14 14 0 0 1 28 0c0 8-5 14-14 27z" fill="#ff5a5f" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="5" fill="#fff"/></svg></div>
<div class="mpK" id="mpCar" hidden><svg width="44" height="44" viewBox="-22 -22 44 44"><path d="M0-18 13 14 0 7-13 14z" fill="#2f7dff" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/></svg></div>
<div class="mpT"><div class="mpN"><svg viewBox="0 0 24 24" id="mpNi"></svg><div><b class="num" id="mpNd"></b><span id="mpNt"></span></div></div><div class="mpWhere"><b id="mpSt">يفتح الخريطة…</b><span id="mpDs"></span></div><button class="btn" id="mpCity">🏙️ المدن</button><button class="btn" id="mpFind"><svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>بحث</button></div>
<div class="mpB"><button id="mpRot">🧭</button><button id="mpIn">+</button><button id="mpOut">−</button><button id="mpMe"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button></div>
<div class="mpS"><b class="num" id="mpSpd">0</b><span>كم/س</span></div>
<div class="mpD" id="mpDest" hidden><div><b></b><span></span></div><button class="btn sm ac" id="mpGo">ابدأ</button><button class="btn sm" id="mpStar">حفظ</button><button class="btn sm" id="mpNo">إلغاء</button></div>
<div class="mpC">© OpenStreetMap contributors · Overture Maps</div></div>`;
$('#trail').before(sec);
const ov=document.createElement('div'); ov.className='ov'; ov.id='mapOv';
ov.innerHTML=`<div class="ovp" style="height:100%"><div class="ovh"><div class="search" style="margin:0;flex:1"><input id="mpQ" placeholder="اسم شارع أو مسجد أو محل…"></div><button class="btn sm" id="mpX">إغلاق</button></div><div class="ovb"><div class="cats" id="mpCats"></div><div id="mpRes"></div></div></div>`;
document.body.appendChild(ov);
const nm=document.createElement('div'); nm.className='ov'; nm.id='mapNm'; nm.style.zIndex=56; nm.style.alignItems='flex-start';
nm.innerHTML='<div class="ovp" style="width:560px"><div class="ovh"><h3>اسم المكان</h3><button class="btn sm" id="mpNx">إلغاء</button></div><div class="ovb"><div class="search" style="margin:0"><input id="mpNn" maxlength="40" placeholder="البيت، الدوام…"></div><button class="btn ac" id="mpNs" style="width:100%;margin-top:12px">حفظ</button></div></div>';
document.body.appendChild(nm);

const CAT=[['🕌','مساجد'],['⛽','بنزين'],['🏥','مستشفيات'],['💊','صيدليات'],['🛒','تسوق'],['🍴','مطاعم'],['☕','كافيهات'],['🏧','بنوك'],['🏫','مدارس'],['🔧','سيارات'],['🏨','فنادق'],['🏛️','حكومي'],['🚇','مترو'],['🌳','حدائق'],['📍','أماكن']];
const KY=1.1132, CELL=1000;
let M=null, KX=1, TX_=2000, TY_=2000, grid=new Map(), tiles=new Map(), loading=false, use=0;
S.map=Object.assign({z:.55,up:true},S.map||{}); S.mine=S.mine||[];           // z = CSS pixels per metre
let follow=true, auto=false, cx=0, cy=0, dest=null, cost=0, worst=0;
const box=$('#mapBox'), cvs=[...box.querySelectorAll('canvas')];
const rest=()=>new Promise(r=>setTimeout(r,0));

/* world = metres from the south-west corner */
const wx=lon=>(lon*1e5-M.x0)*KX, wy=lat=>(lat*1e5-M.y0)*KY;
function poly(a,i0){ const n=(a.length-i0)/2, p=new Float32Array(n*2); let x=0,y=0,a0=1e9,b0=1e9,a1=-1e9,b1=-1e9;
  for(let i=0;i<n;i++){ x+=a[i0+i*2]; y+=a[i0+i*2+1]; const X=x*KX,Y=y*KY; p[i*2]=X;p[i*2+1]=Y; if(X<a0)a0=X;if(X>a1)a1=X;if(Y<b0)b0=Y;if(Y>b1)b1=Y }
  return {p,a0,b0,a1,b1} }
function put(g,o,a0,b0,a1,b1){ for(let i=Math.floor(a0/CELL);i<=Math.floor(a1/CELL);i++)for(let j=Math.floor(b0/CELL);j<=Math.floor(b1/CELL);j++){const k=i*1000+j;let c=g.get(k);if(!c)g.set(k,c=[]);c.push(o)} }
function near(g,a0,b0,a1,b1,id){ const s=new Set(); for(let i=Math.floor(a0/CELL);i<=Math.floor(a1/CELL);i++)for(let j=Math.floor(b0/CELL);j<=Math.floor(b1/CELL);j++){const c=g.get(i*1000+j);if(c)c.forEach(o=>s.add(o))} return s }

async function open(){
  if(M&&M.ready||loading)return; loading=true; const was=S.city;
  try{
    const id=S.city; if(!id){loading=false;return} unload(); const rs=await fetch('maps/'+id+'/meta.json'); if(!rs.ok)throw new Error('الخريطة مو موجودة، نزّلها من «المدن»'); const m=await rs.json(); if(id!==S.city){loading=false;return open()}
    KX=KY*Math.cos((m.y0+m.y1)/2e5*Math.PI/180);
    M=m; M.W=(m.x1-m.x0)*KX; M.H=(m.y1-m.y0)*KY;
    // turned into drawable shapes in small bites, so the screen never freezes
    const conv=async(a,f)=>{const o=[];let t=performance.now();for(let i=0;i<a.length;i++){o.push(f(a[i]));a[i]=0;if(!(i&63)&&performance.now()-t>9){await rest();t=performance.now()}}return o};
    // main streets and big areas are always there; everything else comes in squares, only where you look (a tablet with little memory holds a whole city this way)
    M.tiles=new Set(m.tiles); M.polys=[]; TX_=m.t*KX; TY_=m.t*KY;
    M.dist=await conv(m.dist,r=>{const o=poly(r,3);o.n=m.names[r[0]];o.cx=r[1]*KX;o.cy=r[2]*KY;return o});
    await conv(m.big,r=>{ if(r[0]<0){const o=poly(r,3);o.k=r[1];M.polys.push(o)} else {const o=mkRoad(r);put(grid,o,o.a0,o.b0,o.a1,o.b1)} return 0 }); m.big=null; M.conv=conv;
    M.ready=true;
    car.x=null; if(!center())home();
    dirty=true; where();
  }catch(e){ M=null; if(was===S.city) $('#mpSt').textContent='الخريطة ما فتحت'; $('#mpDs').textContent=String(e&&e.message||e) }
  loading=false; if(was!==S.city)return open();
}
const mkRoad=r=>{const o=poly(r,4);o.lv=r[0];o.link=r[1];o.one=r[2];o.n=M.names[r[3]];return o};
const home=()=>jump(S.lastPos&&inside(wx(S.lastPos[1]),wy(S.lastPos[0]))?S.lastPos:[(M.c[1]+M.y0)/1e5,(M.c[0]+M.x0)/1e5]);
function unload(){ stopWorker(); M=null; grid.clear(); tiles.clear(); shot=null; dest=null; road=null; nav2=null; had.clear(); box.classList.remove('nv'); cvs.forEach(c=>c.classList.remove('on')); found=[] }
/* ---------- squares ---------- */
function keys(a0,b0,a1,b1){ const r=[]; if(!M)return r; for(let i=Math.floor(a0/TX_);i<=Math.floor(a1/TX_);i++)for(let j=Math.floor(b0/TY_);j<=Math.floor(b1/TY_);j++){const k=i+'_'+j;if(M.tiles.has(k))r.push(k)} return r }
function tile(k){                                            // → promise; ready squares stay for a while
  let t=tiles.get(k); if(t){t.u=++use;return t.w}
  const mine=M; t={u:++use,ok:false,r:[],p:[],q:[]}; tiles.set(k,t);
  t.w=(async()=>{ try{ const j=await (await fetch('maps/'+mine.id+'/t/'+k+'.json')).json(); if(M!==mine)return; let i=0;
      t.r=await mine.conv(j.r,mkRoad); if(M!==mine)return; t.p=await mine.conv(j.p,r=>{const o=poly(r,2);o.k=r[0];return o});
      t.q=await mine.conv(j.q,r=>({c:r[0],n:r[1],x:r[2]*KX,y:r[3]*KY,i:((r[0]===14?2:0)+(r[4]?0:1))*1e6+i++})); t.ok=true }catch(e){ if(tiles.get(k)===t)tiles.delete(k) } })();
  return t.w }
function trim(keep){ if(tiles.size<=48)return; const a=[...tiles].filter(e=>e[1].ok&&keep.indexOf(e[0])<0).sort((x,y)=>x[1].u-y[1].u); for(let i=0;i<a.length&&tiles.size>48;i++)tiles.delete(a[i][0]) }
function inTiles(f,a0,b0,a1,b1,m){ const o=[]; keys(a0-m,b0-m,a1+m,b1+m).forEach(k=>{const t=tiles.get(k); if(t&&t.ok){const l=t[f];for(let i=0;i<l.length;i++)o.push(l[i])}}); return o }
const roads=(a0,b0,a1,b1)=>{const o=inTiles('r',a0,b0,a1,b1,300);near(grid,a0,b0,a1,b1).forEach(x=>o.push(x));return o};
const zMin=()=>M&&M.W?Math.min(.045,.92*Math.min((sizeW||900)/M.W,(sizeH||500)/M.H)):.045;
const inside=(x,y)=>x>=0&&y>=0&&x<=M.W&&y<=M.H;
function me(){ return M&&G.lat!=null?[wx(G.lon),wy(G.lat)]:null }
/* where the car is shown: on the route or on the street, not on the pavement next to it */
function shown2(){ const m=me(); if(!m)return null; if(nav2&&nav2.pos&&nav2.off<25)return nav2.pos; if(speed>5){const s=onRoad(m[0],m[1],G.hdg);if(s&&s.d<14)return[s.x,s.y]} return m }
function center(){ const p=me(); if(!p||!inside(p[0],p[1]))return false; const s=car.x!=null?[car.x,car.y]:p; cx=s[0];cy=s[1]; return true }
function jump(ll){ follow=false; auto=true;   // auto: start following as soon as GPS says we are inside the map
  cx=wx(ll[1]); cy=wy(ll[0]) }
const upNow=()=>S.map.up&&follow&&G.lat!=null;

/* ---------- drawing ---------- */
const RW=[[13,'hw'],[11,'mj'],[9,'mj'],[7,'mi'],[5,'st'],[3,'st']];   // road width in metres
const light=()=>document.documentElement.classList.contains('light');
const PAL={d:{bg:'#12161e',hw:'#d98a1f',mj:'#8a7440',mi:'#4b5568',st:'#343c4b',edge:'#0b0e14',tx:'#d5dae4',halo:'#12161e',poly:['#16302a','#1b1f29','#1f2333','#33212a','#26231c','#1c261f'],dl:'#f5a52499'},
  l:{bg:'#eef0f3',hw:'#f3a93c',mj:'#fbd98a',mi:'#ffffff',st:'#ffffff',edge:'#c3c9d3',tx:'#2a3140',halo:'#ffffff',poly:['#c9e8c5','#e0e1e8','#e3e2f3','#f7dadd','#f3ead6','#d5e2cf'],dl:'#d9780099'}};

/* The map is painted on a picture bigger than the screen, in small bites and off screen. Moving, turning and zooming only slides
   that picture (the graphics chip does it), so nothing stutters while the next picture is being painted. */
let dirty=true, job=null, shot=null, cur=0, sizeW=0, sizeH=0;
const car={x:null,y:null,h:0,tx:0,ty:0,th:0,sx:0,sy:0,sh:0,t:0};
let vrot=0;                                                // rotation on screen, eased
const size=()=>{sizeW=box.clientWidth;sizeH=box.clientHeight};
const view=()=>{if(!sizeW)size();const W=sizeW,H=sizeH;return{W,H,ox:W/2,oy:upNow()?H*.68:H/2,rot:vrot,z:S.map.z}};
const trig=r=>{const a=r*Math.PI/180;return[Math.cos(a),Math.sin(a)]};
function toScreen(X,Y,v){const[c,s]=trig(v.rot);return[v.ox+((X-cx)*c-(Y-cy)*s)*v.z,v.oy-((X-cx)*s+(Y-cy)*c)*v.z]}
function unproj(X,Y){const v=view(),[c,s]=trig(v.rot),a=(X-v.ox)/v.z,b=(v.oy-Y)/v.z;return[cx+a*c+b*s,cy-a*s+b*c]}
const ad=(a,b)=>((a-b)%360+540)%360-180;

const eCar=$('#mpCar'), ePin=$('#mpPin'), eMe=$('#mpMe'), eRot=$('#mpRot'), had=new Map();
const put1=(e,k,v)=>{const q=had.get(e)||{}; if(q[k]===v)return; q[k]=v;had.set(e,q); if(k==='t')e.style.transform=v;else if(k==='h')e.hidden=v;else e.classList.toggle('on',v)};   // touch the page only when something changed
const f1=n=>n.toFixed(1);
function place(v){                                          // slide the finished picture + markers to where they belong
  if(shot){const p=toScreen(shot.cx,shot.cy,v); put1(cvs[cur],'t','translate('+f1(p[0]-shot.w/2)+'px,'+f1(p[1]-shot.h/2)+'px) rotate('+(-ad(v.rot,shot.rot)).toFixed(2)+'deg) scale('+(v.z/shot.z).toFixed(4)+')')}
  put1(eCar,'h',car.x==null); if(car.x!=null){const p=toScreen(car.x,car.y,v);put1(eCar,'t','translate('+f1(p[0]-22)+'px,'+f1(p[1]-22)+'px) rotate('+ad(car.h,v.rot).toFixed(1)+'deg)')}
  put1(ePin,'h',!dest); if(dest){const p=toScreen(dest.x,dest.y,v);put1(ePin,'t','translate('+f1(p[0]-17)+'px,'+f1(p[1]-43)+'px)')} }
function covered(v){                                        // does the picture still cover the whole screen, sharply enough?
  if(!shot||shot.W!==v.W||shot.H!==v.H)return false; const k=v.z/shot.z; if(k>1.45||k<.72||Math.abs(ad(v.rot,shot.rot))>22)return false;
  const p=toScreen(shot.cx,shot.cy,v),[c,s]=trig(ad(v.rot,shot.rot)); const m=24;
  return [[0,0],[v.W,0],[0,v.H],[v.W,v.H]].every(q=>{const a=(q[0]-p[0])/k,b=(q[1]-p[1])/k,X=a*c-b*s,Y=a*s+b*c;return Math.abs(X)<shot.w/2-m&&Math.abs(Y)<shot.h/2-m}) }
function draw(now){ if(now)dirty=true; if(M&&M.ready&&S.screen==='map'&&!PAUSED)place(view()) }

async function paint(v){
  let slice=performance.now(), busy=0, ops=0;
  const breathe=async()=>{ if(++ops>=3||performance.now()-slice>5){ops=0;x.getImageData(0,0,1,1)}   // really paint now, instead of all at once at the end
    const n=performance.now(); if(n-slice>7){busy+=n-slice;if(n-slice>worst)worst=n-slice;await rest();slice=performance.now()}};
  const D=Math.min(DPR,1.25), lead=upNow()?v.H*.16/v.z:0, [lc,ls]=trig(v.rot);
  const g={cx:cx+ls*lead,cy:cy+lc*lead,rot:v.rot,z:v.z,W:v.W,H:v.H,w:Math.round(v.W*1.42),h:Math.round(v.H*1.7)};
  const c=cvs[1-cur], x=c.getContext('2d',{willReadFrequently:true,alpha:false}), W=g.w, H=g.h, z=g.z, P=light()?PAL.l:PAL.d, [ca,sa]=trig(g.rot), ox=W/2, oy=H/2;
  if(c.width!==Math.round(W*D)||c.height!==Math.round(H*D)){c.width=Math.round(W*D);c.height=Math.round(H*D);c.style.width=W+'px';c.style.height=H+'px'}
  const sx=(X,Y)=>ox+((X-g.cx)*ca-(Y-g.cy)*sa)*z, sy=(X,Y)=>oy-((X-g.cx)*sa+(Y-g.cy)*ca)*z;
  const ex=(Math.abs(ca)*W+Math.abs(sa)*H)/2/z, ey=(Math.abs(sa)*W+Math.abs(ca)*H)/2/z, v0=g.cx-ex,v1=g.cx+ex,u0=g.cy-ey,u1=g.cy+ey;
  const vis=o=>o.a1>v0&&o.a0<v1&&o.b1>u0&&o.b0<u1;
  const world=()=>x.setTransform(D*z*ca,-D*z*sa,-D*z*sa,-D*z*ca,D*(ox-(g.cx*ca-g.cy*sa)*z),D*(oy+(g.cx*sa+g.cy*ca)*z)), flat=()=>x.setTransform(D,0,0,D,0,0);
  const path=o=>{const p=o.p;x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1])};
  const max=z<.022?1:z<.07?2:z<.16?2:z<.42?4:5, mine=M; let ks=[]; if(z>=.16){ks=keys(v0,u0,v1,u1);trim(ks);await Promise.all(ks.map(tile));if(M!==mine)return;slice=performance.now()}
  flat(); x.fillStyle=P.bg; x.fillRect(0,0,W,H); x.lineJoin=x.lineCap='round';
  world();
  for(let k=0;k<P.poly.length;k++){x.beginPath();const pp=o=>{if(o.k===k&&vis(o)){path(o);x.closePath()}};M.polys.forEach(pp);ks.forEach(q=>{const t=tiles.get(q);if(t)t.p.forEach(pp)});x.fillStyle=P.poly[k];x.fill();await breathe()}
  const by=[[],[],[],[],[],[]]; (z>=.16?roads(v0,u0,v1,u1):near(grid,v0,u0,v1,u1)).forEach(o=>{if(o.lv<=max&&vis(o))by[o.lv].push(o)}); await breathe();
  const wd=l=>Math.max(RW[l][0],(l<1?3.2:l<3?2.4:l<4?1.6:.8)/z);
  const lines=async(l,col,w)=>{const a=by[l];for(let i=0;i<a.length;i+=40){x.beginPath();for(let k=i;k<a.length&&k<i+40;k++)path(a[k]);x.strokeStyle=col;x.lineWidth=w;x.stroke();await breathe()}};
  if(z>.2)for(let l=max;l>=0;l--)await lines(l,P.edge,wd(l)+2.2/z);
  for(let l=max;l>=0;l--)await lines(l,P[RW[l][1]],wd(l));
  if(T.pts.length>1&&!road){x.beginPath();T.pts.forEach((p,i)=>{const X=wx(p[1]),Y=wy(p[0]);i?x.lineTo(X,Y):x.moveTo(X,Y)});x.strokeStyle='#4da3ff70';x.lineWidth=4/z;x.stroke();await breathe()}
  if(road){const p=road.p;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);const w=Math.max(9,7/z);x.strokeStyle='#0b3f9e';x.lineWidth=w+3.5/z;x.stroke();x.strokeStyle='#3b8bff';x.lineWidth=w;x.stroke();await breathe()}
  flat();
  if(z>.75){arrows(x,[].concat.apply([],by),sx,sy,W,H,P);await breathe()}
  /* labels: nothing may overlap */
  const taken=[]; const room=(a0,b0,a1,b1)=>{ if(a0<0||b0<0||a1>W||b1>H)return false; for(const t of taken)if(a0<t[2]&&a1>t[0]&&b0<t[3]&&b1>t[1])return false; taken.push([a0,b0,a1,b1]);return true };
  x.textAlign='center';x.textBaseline='middle';
  const text=(t,px,py,size,col,an)=>{x.save();x.translate(px,py);if(an)x.rotate(an);x.font=size+'px sans-serif';x.strokeStyle=P.halo;x.lineWidth=4;x.strokeText(t,0,0);x.fillStyle=col;x.fillText(t,0,0);x.restore()};
  S.mine.forEach(o=>{const X=sx(wx(o.lon),wy(o.lat)),Y=sy(wx(o.lon),wy(o.lat));x.font='13px sans-serif';const w=Math.max(12,x.measureText(o.n).width/2+3);if(room(X-w,Y-13,X+w,Y+27)){icon(x,'⭐',X,Y);text(o.n,X,Y+19,'bold 13',P.tx)}});
  if(S.park){const X=sx(wx(S.park.lon),wy(S.park.lat)),Y=sy(wx(S.park.lon),wy(S.park.lat));if(room(X-13,Y-13,X+13,Y+13)){x.fillStyle='#4da3ff';x.beginPath();x.arc(X,Y,13,0,7);x.fill();x.fillStyle='#fff';x.font='bold 16px sans-serif';x.fillText('P',X,Y+1)}}
  if(z<.45)M.dist.forEach(o=>{const X=sx(o.cx,o.cy),Y=sy(o.cx,o.cy),s='bold 14';x.font=s+'px sans-serif';const w=x.measureText(o.n).width/2+4;if(room(X-w,Y-12,X+w,Y+12))text(o.n,X,Y,s,P.tx)});
  await breathe();
  /* names of the big streets come before the shops, small streets after them */
  const used={}; let cnt=0; const names=async(l0,l1,lim)=>{ for(let l=l0;l<=l1&&cnt<lim;l++)for(let q=0;q<by[l].length;q++){ const o=by[l][q]; if(!(q&15))await breathe(); if(cnt>=lim)break; if(!o.n||(used[o.n]||0)>=(l<3?3:1))continue;
    const p=o.p; if(Math.max(o.a1-o.a0,o.b1-o.b0)*z<o.n.length*5)continue; let best=0,bi=-1; x.font='bold '+(l<3?14:12)+'px sans-serif'; if(o.w==null)o.w=x.measureText(o.n).width;
    for(let i=0;i<p.length-2;i+=2){ const mx=sx((p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2),my=sy((p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2); if(mx<20||my<20||mx>W-20||my>H-20)continue; const d=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]); if(d>best){best=d;bi=i} }
    if(bi<0||Math.max(o.a1-o.a0,o.b1-o.b0)*z<o.w*.95||best*z<o.w*.3)continue;
    const X0=sx(p[bi],p[bi+1]),Y0=sy(p[bi],p[bi+1]),X1=sx(p[bi+2],p[bi+3]),Y1=sy(p[bi+2],p[bi+3]); let an=Math.atan2(Y1-Y0,X1-X0); if(an>Math.PI/2)an-=Math.PI; if(an<-Math.PI/2)an+=Math.PI;
    const X=(X0+X1)/2,Y=(Y0+Y1)/2,hw=Math.abs(Math.cos(an))*o.w/2+8,hh=Math.abs(Math.sin(an))*o.w/2+8;
    if(!room(X-hw,Y-hh,X+hw,Y+hh))continue; used[o.n]=(used[o.n]||0)+1; cnt++; text(o.n,X,Y,'bold '+(l<3?14:12),P.tx,an) } };
  await names(0,2,24);
  if(z>.22){ let n=0,q=0; const lim=z>.7?90:55, few=z<.4?[0,1,2,12]:null, all=inTiles('q',v0,u0,v1,u1,0).sort((a,b)=>a.i-b.i), lab=z>.72;
    for(const o of all){ if(!(++q&15))await breathe(); if(n>=lim)break; if(few&&few.indexOf(o.c)<0)continue; if(o.c===14&&z<1.05)continue;
      const X=sx(o.x,o.y),Y=sy(o.x,o.y); if(X<0||Y<0||X>W||Y>H)continue; const t=o.n.length>24?o.n.slice(0,23)+'…':o.n;
      if(lab&&o.w==null){x.font='12px sans-serif';o.w=x.measureText(t).width}
      const w=lab?Math.max(11,o.w/2+3):11; if(!room(X-w,Y-11,X+w,Y+(lab?25:11))){ if(!lab||!room(X-10,Y-10,X+10,Y+10))continue; icon(x,CAT[o.c][0],X,Y); n++; continue }
      n++; icon(x,CAT[o.c][0],X,Y); if(lab)text(t,X,Y+18,'12',P.tx) } }
  if(z>.16)await names(3,z<.36?3:5,60);
  x.getImageData(0,0,1,1); busy+=performance.now()-slice; cost=busy; await rest();
  shot=g; cvs[1-cur].classList.add('on'); cvs[cur].classList.remove('on'); cur=1-cur; place(view());
}
const icons={};
function icon(x,e,X,Y){ let c=icons[e]; if(!c){c=icons[e]=document.createElement('canvas');c.width=c.height=44;const k=c.getContext('2d');k.font='32px sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillStyle=light()?'#2a3140':'#d5dae4';k.fillText(e,22,24)} x.drawImage(c,X-11,Y-11,22,22) }

/* the only thing that runs all the time: move the car smoothly between two GPS readings */
let theme=null, lazy=0, asked=0;
function frame(){
  if(S.screen!=='map'||PAUSED||window.CAMON||!M||!M.ready){setTimeout(frame,300);return}
  const n=performance.now(), m=me(); if(asked)lazy=lazy*.85+Math.min(400,n-asked)*.15;   // how late the tablet delivers a frame
  if(auto&&m&&inside(m[0],m[1])){auto=false;follow=true}
  if(m&&inside(m[0],m[1])){ const p=shown2()||m, h=nav2&&nav2.pos&&nav2.off<25&&speed>4?nav2.hdg:G.hdg;
    if(car.x==null||Math.hypot(p[0]-car.x,p[1]-car.y)>400){car.x=car.tx=car.sx=p[0];car.y=car.ty=car.sy=p[1];car.h=car.th=car.sh=h;car.t=n}
    else if(Math.abs(p[0]-car.tx)+Math.abs(p[1]-car.ty)>.4||Math.abs(ad(h,car.th))>1.5){car.sx=car.x;car.sy=car.y;car.sh=car.h;car.tx=p[0];car.ty=p[1];car.th=h;car.t=n}
    const k=Math.min(1,(n-car.t)/1000); car.x=car.sx+(car.tx-car.sx)*k;car.y=car.sy+(car.ty-car.sy)*k; car.h=car.sh+ad(car.th,car.sh)*Math.min(1,k*1.6);
    if(follow){cx=car.x;cy=car.y} }
  else { car.x=null; if(follow&&m){follow=false;auto=true} }
  const want=upNow()?car.h:0, dr=ad(want,vrot); vrot=Math.abs(dr)<.3?want:vrot+dr*.35;
  const v=view(); if(v.W>20){ place(v); if(theme!==light()){theme=light();for(const k in icons)delete icons[k];dirty=true}
    if(!job&&(dirty||!covered(v))&&pt.size<2){dirty=false; job=paint(view()).catch(e=>console.error(e)).then(()=>{job=null})} }
  put1(eMe,'c',follow&&!!m); put1(eRot,'c',S.map.up);
  const calm=Math.abs(dr)<.3&&n-car.t>1050&&!pt.size; setTimeout(()=>{asked=performance.now();requestAnimationFrame(frame)},calm?120:pt.size?0:lazy>70?160:lazy>35?70:25);   // weak tablet: fewer, never frozen, frames
}
const css1=k=>css1c(k); function css1c(k){return getComputedStyle(document.documentElement).getPropertyValue(k).trim()}
function arrows(x,rs,sx,sy,W,H,P){ x.fillStyle=P.tx;x.globalAlpha=.55; let n=0;
  for(const o of rs){ if(!o.one||n>60)continue; const p=o.p; for(let i=0;i<p.length-2;i+=2){ const X0=sx(p[i],p[i+1]),Y0=sy(p[i],p[i+1]),X1=sx(p[i+2],p[i+3]),Y1=sy(p[i+2],p[i+3]); if(Math.hypot(X1-X0,Y1-Y0)<46)continue; const X=X0+(X1-X0)*.25,Y=Y0+(Y1-Y0)*.25; if(X<0||Y<0||X>W||Y>H)continue;
    x.save();x.translate(X,Y);x.rotate(Math.atan2(Y1-Y0,X1-X0));x.beginPath();x.moveTo(6,0);x.lineTo(-4,-4.5);x.lineTo(-4,4.5);x.fill();x.restore();n++ } }
  x.globalAlpha=1 }

/* ---------- "you are on …" ---------- */
function pip(o,X,Y){const p=o.p;let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>Y)!==(p[j+1]>Y)&&X<(p[j]-p[i])*(Y-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c}
function onRoad(X,Y,hdg){ let best=26,r=null; roads(X-30,Y-30,X+30,Y+30).forEach(o=>{ if(o.a0>X+30||o.a1<X-30||o.b0>Y+30||o.b1<Y-30)return; const p=o.p;
    for(let i=0;i<p.length-2;i+=2){ const dx=p[i+2]-p[i],dy=p[i+3]-p[i+1],l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((X-p[i])*dx+(Y-p[i+1])*dy)/l)),qx=p[i]+t*dx,qy=p[i+1]+t*dy; let d=Math.hypot(X-qx,Y-qy);
      if(d>30)continue; if(hdg!=null){let q=Math.abs(ad(Math.atan2(dx,dy)*180/Math.PI,hdg)); if(!o.one&&q>90)q=180-q; d+=q>35?14:0}   // a street we cross is not the street we are on
      if(o.lv===5)d+=5; if(d<best){best=d;r={d,x:qx,y:qy,n:o.n}} } }); return r }
function street(X,Y,hdg){const r=onRoad(X,Y,hdg);return r&&r.n}
const hood=(X,Y)=>{const o=M.dist.find(o=>pip(o,X,Y));return o?o.n:''};
function where(){
  if(!M||!M.ready)return; const m=me(); $('#mpSpd').textContent=Math.round(speed);
  const s=$('#mpSt'),d=$('#mpDs');
  if(m&&inside(m[0],m[1]))keys(m[0]-60,m[1]-60,m[0]+60,m[1]+60).forEach(tile);     // the square under the car, wherever you look
  if(!m){s.textContent='ينتظر الـ GPS…';d.textContent='خريطة '+M.n}
  else if(!inside(m[0],m[1])){s.textContent='أنت برّا خريطة '+M.n;const o=window.darbCity&&darbCity.at(G.lat,G.lon);d.textContent=!o?'':o.have?'':'اضغط «المدن» ونزّل خريطة '+o.n;if(o&&o.have&&!nav2&&!dest)darbCity.use(o.id)}
  else if(!nav2){s.textContent=street(m[0],m[1],speed>8?G.hdg:null)||hood(m[0],m[1])||'شارع بدون اسم';d.textContent=hood(m[0],m[1])}
  const e=$('#mpDest'); e.hidden=!dest;
  if(dest){ e.querySelector('b').textContent=dest.n; let t;
    if(nav2)t=fmtDistance(nav2.left)+' · '+mins(nav2.secs)+' · توصل '+clock(nav2.secs);
    else if(road)t=fmtDistance(road.dist)+' بالسيارة · '+mins(road.time);
    else t=busyR?'يحسب الطريق…':rErr||dest.sub||'';
    e.querySelector('div span').textContent=t; $('#mpGo').hidden=!!nav2||!road; $('#mpStar').textContent=dest.mine?'امسح':'حفظ'; $('#mpNo').textContent=nav2?'إنهاء':'إلغاء' } }
const mins=s=>{const m=Math.max(1,Math.round(s/60));return m<60?m+' دقيقة':Math.floor(m/60)+' س '+m%60+' د'};
const clock=s=>{const d=new Date(Date.now()+s*1000);return(d.getHours()%12||12)+':'+pad(d.getMinutes())};

/* ================= the way there: real streets, one-way streets respected (route.js, in a background worker) ================= */
let road=null, nav2=null, busyR=false, rErr='', wk=null, eng={}, seq=0, waitR={};
function stopWorker(){ if(wk)wk.terminate(); wk=null; eng={}; waitR={}; busyR=false; want2++ }
/* one background worker for the way (route.bin) and for searching the whole city (find.bin); each file is loaded at the first use */
function engine(k){ if(eng[k])return eng[k]; const id=M.id; return eng[k]=(async()=>{
    const get=async()=>{const r=await fetch('maps/'+id+'/'+k+'.bin');if(!r.ok)throw new Error(k);return r.arrayBuffer()}, buf=await get(); if(!M||M.id!==id)throw new Error('x');
    try{ if(!wk){ const src='var R=('+darbRouter.toString()+')(),F=('+darbFind.toString()+')();onmessage=function(e){var d=e.data,r;if(d.buf){(d.k==="find"?F:R).load(d.buf);return}try{r=d.k==="find"?F.find(d):R.route(d)}catch(x){r={err:String(x)}}r.id=d.id;postMessage(r)}';
        wk=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'}))); wk.onmessage=e=>{const f=waitR[e.data.id];delete waitR[e.data.id];if(f)f(e.data)} }
      const w=wk; w.postMessage({k,buf},[buf]); return q=>new Promise(ok=>{q.k=k;q.id=++seq;waitR[q.id]=ok;w.postMessage(q)}) }
    catch(e){ const R=k==='find'?darbFind():darbRouter(); R.load(buf.byteLength?buf:await get()); return async q=>k==='find'?R.find(q):R.route(q) } })().catch(e=>{delete eng[k];throw e}) }
function where0(){ if(M)return; const s=$('#mpSt'),d=$('#mpDs'); s.textContent=S.city?'يفتح الخريطة…':'ما اخترت مدينتك'; d.textContent=S.city?'':'اضغط «المدن» ونزّل خريطة مدينتك'; $('#mpDest').hidden=true }
let want2=0;
async function plan(){                                       // from here to dest
  const id=++want2, m=me(); road=null; rErr=''; dirty=true;
  if(!dest){busyR=false;where();return null}
  if(!m){rErr='ينتظر الـ GPS عشان يحسب الطريق';where();return null}
  if(!inside(m[0],m[1])){rErr='أنت برّا نطاق الخريطة، ما يقدر يحسب الطريق';where();return null}
  busyR=true; where(); let r;
  try{ r=await (await engine('route'))({x:m[0],y:m[1],tx:dest.x,ty:dest.y,h:speed>7?G.hdg:null}) }catch(e){ r={err:String(e)} }
  if(id!==want2)return null; busyR=false;
  if(r.err)rErr=r.err==='start'?'ما فيه شارع قريب منك':r.err==='end'?'ما فيه شارع يوصل لهالمكان':'ما لقيت طريق';
  else { const c=[0],p=r.p; for(let i=2;i<p.length;i+=2)c.push(c[c.length-1]+Math.hypot(p[i]-p[i-2],p[i+1]-p[i-1])); r.c=c; road=r }
  dirty=true; where(); return road }
function showRoute(r){                                            // whole route on the screen
  let a=1e9,b=1e9,c=-1e9,d=-1e9; for(let i=0;i<r.p.length;i+=2){a=Math.min(a,r.p[i]);c=Math.max(c,r.p[i]);b=Math.min(b,r.p[i+1]);d=Math.max(d,r.p[i+1])}
  follow=auto=false; cx=(a+c)/2; cy=(b+d)/2; S.map.z=Math.max(zMin(),Math.min(1.2,(box.clientWidth-200)/Math.max(c-a,50),(box.clientHeight-220)/Math.max(d-b,50))); dirty=true }

const TX={l:'لف يسار',r:'لف يمين',u:'لف وارجع',kl:'خلّك على اليسار',kr:'خلّك على اليمين'};
const PIC={l:'<path d="M17 21v-8a4 4 0 0 0-4-4H5M9 5 5 9l4 4"/>',r:'<path d="M7 21v-8a4 4 0 0 1 4-4h8M15 5l4 4-4 4"/>',u:'<path d="M18 21V9a5 5 0 0 0-10 0v7M4 12l4 4 4-4"/>',kl:'<path d="M14 21v-6L7 6M7 11V6h5"/>',kr:'<path d="M10 21v-6l7-9M17 11V6h-5"/>',s:'<path d="M12 21V4M7 9l5-5 5 5"/>',e:'<path d="M6 21V4h12l-3 4 3 4H6"/>'};
const say2=t=>{say(t)};
const far=d=>d>=950?(Math.round(d/500)/2)+' كيلو':Math.max(50,Math.round(d/50)*50)+' متر';
function start(){ if(!road||!dest)return; nav2={k:0,off:0,bad:0,said:{},left:road.dist,secs:road.time,pos:null,hdg:G.hdg,at:0}; follow=true;auto=false;S.map.z=Math.max(.7,Math.min(1.3,S.map.z<.7?.95:S.map.z)); box.classList.add('nv'); dirty=true;
  if(road.steps[0])nav2.said[Math.round(road.steps[0].d)]=1;
  say2('توكلنا على الله. '+(road.steps[0]?'بعد '+far(road.steps[0].d)+' '+phrase(road.steps[0]):'امش على طول')); step(true) }
function stop(){ nav2=null; road=null; box.classList.remove('nv'); dirty=true }
const phrase=s=>TX[s.t]+(s.n&&s.t!=='u'?' في '+M.names[s.n]:'');
function step(force){                                        // once per GPS reading
  if(!nav2||!road||!G.lat)return; if(G.t===nav2.at&&!force)return; const fresh=G.t!==nav2.at; nav2.at=G.t; const m=me(), p=road.p, c=road.c, n=c.length; let bd=1e9,bk=nav2.k,bx=0,by=0,bc=0;
  const scan=(a,lim)=>{ for(let i=a;i<n-1&&c[i]<lim;i++){ const x0=p[i*2],y0=p[i*2+1],dx=p[i*2+2]-x0,dy=p[i*2+3]-y0,l=dx*dx+dy*dy||1e-9,t=Math.max(0,Math.min(1,((m[0]-x0)*dx+(m[1]-y0)*dy)/l)),X=x0+t*dx,Y=y0+t*dy; let d=Math.hypot(m[0]-X,m[1]-Y);
      if(speed>8&&Math.abs(ad(Math.atan2(dx,dy)*180/Math.PI,G.hdg))>100)d+=18;   // the other side of the road
      if(d<bd-.01){bd=d;bk=i;bx=X;by=Y;bc=c[i]+t*Math.sqrt(l);nav2.h=Math.atan2(dx,dy)*180/Math.PI} } };
  scan(Math.max(0,nav2.k-2),c[nav2.k]+350); if(bd>45)scan(0,1e9);
  nav2.off=bd; const lim=Math.max(38,Math.min(60,(G.acc||10)*1.6));
  if(bd>lim){ if(fresh)nav2.bad++; if(nav2.bad>=3&&!busyR){ nav2.bad=0; const keep=nav2; $('#mpNt').textContent='يحسب طريق جديد…'; const old=road; plan().then(r=>{ if(nav2!==keep)return; if(!r){road=old;return} nav2.k=0;nav2.off=0;nav2.said={};nav2.at=0; say2('طريق جديد'); step(true) }) } return }
  nav2.bad=0; nav2.k=bk; nav2.pos=[bx,by]; nav2.hdg=nav2.h; nav2.left=road.dist-bc; nav2.secs=road.time*nav2.left/Math.max(road.dist,1);
  if(nav2.left<28){ say2('وصلت. الحمد لله على السلامة'); alertMsg('وصلت: '+dest.n,'🏁'); stop(); dest=null; where(); return }
  const s=road.steps.find(s=>s.d>bc+4), v=speed/3.6, d=s?s.d-bc:nav2.left;
  $('#mpNi').innerHTML=PIC[s?(d>1500?'s':s.t):nav2.left<200?'e':'s']; $('#mpNd').textContent=fmtDistance(Math.round(d/10)*10||10); $('#mpNt').textContent=s?phrase(s):'على طول لين توصل';
  if(s&&fresh){ const id=Math.round(s.d), q=nav2.said[id]||0;
    if(d<Math.max(45,v*5)){ if(q<2){nav2.said[id]=2;say2(phrase(s))} }
    else if(d<Math.max(230,v*18)&&q<1){ nav2.said[id]=1; if(d>90)say2('بعد '+far(d)+' '+phrase(s)) } } }

/* ---------- touch ---------- */
const pt=new Map(); let moved=0, base=null;
function zoom(k,X,Y){ const z=Math.max(zMin(),Math.min(4,S.map.z*k)); if(!follow&&X!=null){const w=unproj(X,Y),q=S.map.z/z;cx=w[0]+(cx-w[0])*q;cy=w[1]+(cy-w[1])*q} S.map.z=z }
box.addEventListener('pointerdown',e=>{ if(e.target.closest('button')||!M)return; const r=box.getBoundingClientRect(); pt.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]); if(pt.size===1)moved=0; base=null; try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener('pointermove',e=>{ if(!pt.has(e.pointerId)||!M||!M.ready)return; const r=box.getBoundingClientRect(),o=pt.get(e.pointerId),n=[e.clientX-r.left,e.clientY-r.top];
  if(pt.size===1){ const dx=n[0]-o[0],dy=n[1]-o[1]; moved+=Math.abs(dx)+Math.abs(dy); if(moved<8){pt.set(e.pointerId,n);return}
    auto=false; if(follow){follow=false; const c=unproj(box.clientWidth/2,box.clientHeight/2); cx=c[0];cy=c[1]}
    const q=trig(vrot); cx-=(dx*q[0]-dy*q[1])/S.map.z; cy+=(dx*q[1]+dy*q[0])/S.map.z; pt.set(e.pointerId,n) }
  else { pt.set(e.pointerId,n); moved=99; const a=[...pt.values()],l=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]); if(base&&l>20){const X=(a[0][0]+a[1][0])/2,Y=(a[0][1]+a[1][1])/2,k=l/base; zoom(k,X,Y); draw()} base=l; return }
  draw() });
const up=e=>{ if(!pt.has(e.pointerId))return; const p=pt.get(e.pointerId); pt.delete(e.pointerId); base=null; if(!pt.size){ if(moved<8&&e.type==='pointerup')tap(p); else {draw();save()} } };
box.addEventListener('pointerup',up); box.addEventListener('pointercancel',up);
box.addEventListener('wheel',e=>{const r=box.getBoundingClientRect();zoom(e.deltaY<0?1.25:.8,e.clientX-r.left,e.clientY-r.top);draw()});
function tap(p){ if(nav2||!M||!M.ready)return; const w=unproj(p[0],p[1]),r=26/S.map.z; let b=r,hit=null; if(S.map.z>.28)inTiles('q',w[0]-r,w[1]-r,w[0]+r,w[1]+r,0).forEach(o=>{ if(o.c===14&&S.map.z<1.6)return; const d=Math.hypot(o.x-w[0],o.y-w[1]);if(d<b){b=d;hit=o}}); S.mine.forEach(o=>{const X=wx(o.lon),Y=wy(o.lat);if(Math.hypot(X-w[0],Y-w[1])<r)hit={x:X,y:Y,n:o.n,mine:o}});
  if(!hit){const n=street(w[0],w[1],null);hit={x:w[0],y:w[1],n:n||'مكان على الخريطة',sub:hood(w[0],w[1])}} setDest(hit,false) }
function setDest(o,show){ dest=o; if(o&&show){follow=auto=false;cx=o.x;cy=o.y;S.map.z=Math.max(S.map.z,.9)} road=null; draw(true); where(); plan().then(r=>{if(r&&dest===o)showRoute(r)}) }

/* ---------- search ---------- */
const nz=s=>s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
let cat=-1, found=[], sq=0;
async function search(){ const my=++sq;
  const q=nz($('#mpQ').value.trim()).split(/\s+/).filter(Boolean), m=me(), c=m&&inside(m[0],m[1])?m:[cx,cy]; found=[]; if(!q.length&&cat<0)S.mine.forEach(o=>found.push({x:wx(o.lon),y:wy(o.lat),n:o.n,i:'⭐',d:0,mine:o}));
  if(q.length||cat>=0){ const ok=k=>q.every(w=>k.indexOf(w)>=0);
    S.mine.forEach(o=>{if(cat<0&&ok(nz(o.n)))found.push({x:wx(o.lon),y:wy(o.lat),n:o.n,i:'⭐',d:-2e5,mine:o})});
    if(!eng.find)$('#mpRes').innerHTML='<div class="empty">يبحث…</div>';
    let r; try{ r=await (await engine('find'))({q,cat,x:c[0]/KX,y:c[1]/KY,kx:KX,ky:KY}) }catch(e){ r={l:[]} } if(my!==sq||!M)return;
    (r.l||[]).forEach(o=>found.push({x:o[0]*KX,y:o[1]*KY,n:o[3],i:o[2]===20?'🛣️':o[2]===21?'🏘️':CAT[o[2]][0],d:o[4]}));
    found.sort((a,b)=>a.d-b.d); found=found.slice(0,40) }
  $('#mpCats').innerHTML=CAT.slice(0,14).map((k,i)=>`<button data-c="${i}" class="${i===cat?'on':''}">${k[0]} ${k[1]}</button>`).join('');
  const R=$('#mpRes'); R.innerHTML=''; if(!found.length){R.innerHTML='<div class="empty">'+(q.length?'ما فيه نتيجة في هالمدينة':'اكتب اسم، أو اختر نوع ويجيب لك الأقرب')+'</div>';return}
  found.forEach((o,i)=>{const b=document.createElement('button');b.className='item';b.dataset.i=i;b.innerHTML='<span class="ic"></span><span class="tx"><b></b><small></small></span>';b.querySelector('.ic').textContent=o.i;b.querySelector('b').textContent=o.n;b.querySelector('small').textContent=fmtDistance(Math.hypot(o.x-c[0],o.y-c[1]))+(hood(o.x,o.y)?' · '+hood(o.x,o.y):'');R.appendChild(b)});
}
let qt=0; $('#mpQ').addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(()=>{cat=-1;search()},250)});
$('#mpCats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=cat===+b.dataset.c?-1:+b.dataset.c;$('#mpQ').value='';search()});
$('#mpRes').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;ov.classList.remove('on');setDest(found[+b.dataset.i],true)});
$('#mpCity').onclick=()=>window.darbCity&&darbCity.show(); $('#mpFind').onclick=()=>{if(!M||!M.ready)return;ov.classList.add('on');search()}; $('#mpX').onclick=()=>ov.classList.remove('on');
$('#mpNo').onclick=()=>{ stop(); dest=null; want2++; busyR=false; follow=!!me(); where() };
$('#mpGo').onclick=async()=>{ if(await plan()){start();where()} };
$('#mpStar').onclick=()=>{ if(!dest)return; if(dest.mine){S.mine=S.mine.filter(o=>o!==dest.mine);save();toast('انمسح');$('#mpNo').onclick();dirty=true;return} $('#mpNn').value=dest.n==='مكان على الخريطة'?'':dest.n; nm.classList.add('on'); $('#mpNn').focus() };
$('#mpNx').onclick=()=>nm.classList.remove('on');
$('#mpNs').onclick=()=>{ const n=$('#mpNn').value.trim(); if(!n||!dest)return; const o={n,lon:(dest.x/KX+M.x0)/1e5,lat:(dest.y/KY+M.y0)/1e5}; S.mine.push(o);save();dest.n=n;dest.mine=o;nm.classList.remove('on');dirty=true;where();toast('انحفظ ⭐') };

/* ---------- buttons, life cycle ---------- */
$('#mpIn').onclick=()=>{zoom(1.5);draw();save()}; $('#mpOut').onclick=()=>{zoom(1/1.5);draw();save()};
$('#mpMe').onclick=()=>{ const m=me(); if(!m)toast('ينتظر إشارة الـ GPS'); else if(!inside(m[0],m[1])){toast('أنت برّا خريطة '+M.n);home()} else {follow=true;auto=false;if(S.map.z<.35)S.map.z=.7} draw() };
$('#mpRot').onclick=()=>{S.map.up=!S.map.up;save();draw();toast(S.map.up?'الخريطة تلف مع اتجاهك':'الشمال دايماً فوق')};
setInterval(()=>{ if(nav2&&M&&M.ready&&!document.hidden)step(); if(S.screen==='map'&&!PAUSED){ if(!M||!M.ready)open(); else {size();where()} } },500);   // guidance keeps talking on the other screens too
nav.addEventListener('click',()=>setTimeout(()=>{if(M&&M.ready)draw();else open()},30));
addEventListener('resize',()=>setTimeout(()=>{size();draw(true)},120));
const back0=window.onAndroidBack; window.onAndroidBack=()=>{ const o=$$('.ov.on').length; if(S.screen==='map'&&!o&&dest&&!nav2&&!driveOn&&!$('#rc.on')){$('#mpNo').onclick();return true} return back0() };
frame(); where0(); if(S.screen==='map')go('map');
window.darbMap={get cost(){return cost},get worst(){return worst},set worst(v){worst=v},get view(){return{cx,cy,follow,z:S.map.z,dest,rot:vrot,nav:nav2,road,painting:!!job,ready:!!(M&&M.ready)}},open,change(){if(M||loading){unload()} where0();if(S.screen==='map')open()},get tiles(){return tiles.size},get zMin(){return zMin()},engine,wx,wy,ll:(x,y)=>[(y/KY+M.y0)/1e5,(x/KX+M.x0)/1e5]};
})();
