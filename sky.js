/* The sky behind the home screen. Drawn here (no pictures), follows the prayer times of the user's own city, changes a little every minute.
   Also: screen brightness, dimming after Maghrib. */
(()=>{
"use strict";
const cv=document.createElement('canvas'); cv.id='sky'; document.body.insertBefore(cv,document.body.firstChild);
const x=cv.getContext('2d'), root=document.documentElement, N=['night','dawn','sunrise','day','sunset'];
/* top, a quarter down, middle, horizon · far hills, near hills · stars, sun, moon, clouds, line of light on the horizon */
const P={
 night:  {c:['#050811','#090f20','#101a33','#1a2747'],h:['#0d1426','#080c18'],s:.8,u:0,m:1,k:0,g:.05},
 dawn:   {c:['#0c1738','#1a2a5e','#38508f','#b98d8a'],h:['#1c2748','#101830'],s:.3,u:0,m:.25,k:.1,g:.75},
 sunrise:{c:['#3d4f8f','#8a6a9c','#e08f86','#ffc98a'],h:['#7a5270','#3e2c48'],s:0,u:1,m:0,k:.35,g:1},
 day:    {c:['#1b62b4','#2f80d2','#6fb1ea','#c9e4f7'],h:['#6f97a8','#3f6070'],s:0,u:1,m:0,k:.6,g:.15},
 sunset: {c:['#2a2558','#5f3778','#c9566a','#ffa552'],h:['#5a2f56','#2b1833'],s:.05,u:1,m:0,k:.35,g:1}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)), mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), css=(c,a)=>'rgba('+c.map(Math.round).join()+','+(a==null?1:a)+')';
for(const k in P){P[k].c=P[k].c.map(rgb);P[k].h=P[k].h.map(rgb)}
/* which two skies, and how far from the first to the second (0…1). Every change is slow: 20–30 minutes around its time. */
function when(m){
  if(!PR)return ['night','night',0];
  const near=(a,b)=>((a-b+2160)%1440)-720, L=[[PR.Fajr,12,'night','dawn'],[PR.Sunrise,10,'dawn','sunrise'],[PR.Sunrise+60,15,'sunrise','day'],[PR.Maghrib-30,15,'day','sunset'],[PR.Isha,15,'sunset','night']];
  for(const [b,h,p,q] of L){const d=near(m,b);if(Math.abs(d)<h){const t=(d+h)/(2*h);return [p,q,t*t*(3-2*t)]}}
  let r='night',best=1441; for(const [b,,,q] of L){const d=((m-b)%1440+1440)%1440;if(d<best){best=d;r=q}} return [r,r,0] }
const fixed={dawn:()=>PR.Sunrise-25,sunrise:()=>PR.Sunrise+20,day:()=>PR.Dhuhr+60,sunset:()=>PR.Maghrib-8,night:()=>PR.Isha+90};
function look(){
  const d=new Date(), one=P[S.sky]&&PR, now=one?fixed[S.sky]():d.getHours()*60+d.getMinutes()+d.getSeconds()/60, [a,b,t]=one?[S.sky,S.sky,0]:when(now), A=P[a],B=P[b], n=k=>A[k]+(B[k]-A[k])*t;
  return {now,a,b,t,c:A.c.map((q,i)=>mix(q,B.c[i],t)),h:A.h.map((q,i)=>mix(q,B.h[i],t)),s:n('s'),u:n('u'),m:n('m'),k:n('k'),g:n('g')} }
/* the same stars every time */
const ST=[]; {let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647; for(let i=0;i<90;i++)ST.push([R(),R()*R()*.75,.5+R()*.9,.35+R()*.65])}
function hill(W,H,y,a,f,p,col){ x.fillStyle=col; x.beginPath(); x.moveTo(0,H); for(let i=0;i<=40;i++){const u=i/40; x.lineTo(u*W,H*(y+a*Math.sin(u*f+p)+a*.45*Math.sin(u*f*2.3+p*2)))} x.lineTo(W,H); x.closePath(); x.fill() }
function paint(){
  const on=S.sky!=='none'&&!!PR; root.classList.toggle('skyon',on&&S.screen==='home'); if(!on||S.screen!=='home'||PAUSED||window.CAMON)return;
  const W=innerWidth,H=innerHeight; if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const L=look(), hz=.80; let g=x.createLinearGradient(0,0,0,H*hz);
  [0,.28,.62,1].forEach((p,i)=>g.addColorStop(p,css(L.c[i]))); x.fillStyle=g; x.fillRect(0,0,W,H);
  if(L.s>.01)for(const [a,b,r,o] of ST){x.fillStyle='rgba(255,255,255,'+(L.s*o).toFixed(3)+')';x.fillRect(a*W,b*H,r,r)}
  // the sun goes from the right edge to the left one; low and big near the horizon
  const f=Math.max(0,Math.min(1,PR?(L.now-PR.Sunrise)/(PR.Maghrib-PR.Sunrise):.5)), sx=W*(.86-.72*f), sy=H*(hz-.02-.49*Math.sin(Math.PI*f)), low=1-Math.sin(Math.PI*f);
  if(L.g>.02){g=x.createRadialGradient(sx,H*hz,0,sx,H*hz,W*.55);g.addColorStop(0,css([255,214,150],.55*L.g));g.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}
  if(L.u>.02){const r=H*(.045+.03*low); g=x.createRadialGradient(sx,sy,r*.6,sx,sy,r*4.5);g.addColorStop(0,'rgba(255,238,196,'+(.7*L.u)+')');g.addColorStop(1,'rgba(255,238,196,0)');x.fillStyle=g;x.fillRect(sx-r*5,sy-r*5,r*10,r*10);
    x.fillStyle='rgba(255,'+Math.round(244-50*low)+','+Math.round(214-90*low)+','+L.u+')';x.beginPath();x.arc(sx,sy,r,0,7);x.fill()}
  if(L.m>.02){const r=H*.034,mx=W*.40,my=H*.27;x.save();x.beginPath();x.rect(mx-r*2,my-r*2,r*4,r*4);x.moveTo(mx+r*.45+r,my-r*.2);x.arc(mx+r*.45,my-r*.2,r,0,7,false);x.clip('evenodd');x.fillStyle='rgba(226,230,244,'+(.75*L.m)+')';x.beginPath();x.arc(mx,my,r,0,7);x.fill();x.restore()}
  if(L.k>.02)[[.22,.20,.13],[.52,.12,.10],[.80,.30,.15],[.40,.42,.11]].forEach(([a,b,w])=>{for(let i=0;i<3;i++){const cx=W*(a+(i-1)*w*.55),cy=H*(b+(i===1?-.012:0)),rx=W*w*(i===1?.55:.4); x.save();x.translate(cx,cy);x.scale(1,.22);const q=x.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,'rgba(255,255,255,'+(.42*L.k)+')');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(-rx,-rx,rx*2,rx*2);x.restore()}});
  hill(W,H,hz,.022,7,1.2,css(L.h[0])); hill(W,H,.885,.028,5,4,css(L.h[1]));
}
/* ---------- brightness (Mamshak's own window only) ---------- */
const CAN=!!(window.DarbCam&&DarbCam.bright);
function bright(){ if(!CAN)return; const d=new Date(),m=d.getHours()*60+d.getMinutes(), dark=!!PR&&(m>=PR.Maghrib||m<PR.Sunrise); let v=+S.bright||0; if(S.dim&&dark)v=v?Math.max(4,Math.round(v*.5)):30; if(driveOn&&S.hud)v=100; if(v!==bright.v){bright.v=v;DarbCam.bright(v)} }
window.SKY={paint,look,when,bright,can:CAN,force(){bright.v=null;bright()}};
addEventListener('resize',()=>setTimeout(paint,150));
paint(); bright();
})();
