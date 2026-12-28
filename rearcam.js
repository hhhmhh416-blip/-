"use strict";
/* ================= rear camera (old phone over the tablet's own Wi-Fi, no internet) ================= */
(function(){
const HAS=!!window.DarbCam, NAT=HAS&&typeof DarbCam.view==='function';  // NAT: Android draws the picture behind this page
S.rc=Object.assign({mirror:true,rot:false,guides:true,hintDone:false},S.rc||{});
const css=document.createElement('style');
css.textContent=`
.rc{position:fixed;top:0;right:0;bottom:0;left:0;z-index:70;background:#000;color:#fff;display:none}
.rc.on{display:block}
html.rcv,html.rcv body{background:transparent!important;transition:none!important}
html.rcv body::before{display:none}
html.rcv .shell,html.rcv .drive{visibility:hidden!important}
html.rcv .rc{background:transparent}
html.rcv .rc img{display:none}
.rc img,.rc .rcg{position:absolute;top:0;left:0;width:100%;height:100%}
.rc img{object-fit:contain;visibility:hidden}
.rc.live img{visibility:visible}
.rc .rcg{pointer-events:none;display:none}
.rc.live.guides .rcg{display:block}
.rc .rcm{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px 24px;font-size:24px;font-weight:700;line-height:1.7}
.rc.live .rcm{display:none}
.rc .rcm small{font-size:16px;font-weight:500;color:#aeb4c0}
.rc .rcb{position:absolute;top:14px;right:14px;left:14px;display:flex}
.rc .rcb button{height:56px;min-width:56px;padding:0 18px;border-radius:16px;background:#10131ad9;border:1px solid #ffffff26;font-weight:700;font-size:16px;margin-left:10px}
.rc .rcb button.on{color:var(--ac)}
.rc .rcb .x{background:var(--ac);color:#1a1204;font-size:18px;padding:0 26px;margin:0 auto 0 0}
.rc .rcl{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);background:var(--red);border-radius:14px;padding:8px 18px;font-weight:700;font-size:17px;display:none}
.rc.live.slow .rcl{display:block}
#rcSet,#rcLib{z-index:80}
.rc .rcf{position:absolute;bottom:14px;right:14px;left:14px;display:flex;pointer-events:none}
.rc .rcf button{pointer-events:auto;height:60px;padding:0 18px;border-radius:16px;background:#10131ad9;border:1px solid #ffffff26;font-weight:700;font-size:16px;margin-left:10px}
.rc .rcf button.on{color:var(--ac)}
.rc .rcf #rcLibBtn{margin:0 auto 0 0}
.rc #rcRec{font-size:18px;padding:0 22px;margin-left:22px;direction:rtl}
.rc #rcRec i{display:inline-block;width:16px;height:16px;border-radius:50%;background:#ff3b41;margin-left:10px;vertical-align:-2px}
.rc #rcRec.on{background:#d3262c;color:#fff}
.rc #rcRec.on i{background:#fff;border-radius:3px}
.rc .rcl.rcl{bottom:88px}
html.rcv #toast{bottom:92px!important}
#rcLib .li{display:flex;align-items:center;background:var(--s2);border-radius:14px;padding:10px 14px;margin-bottom:8px}
#rcLib .li div{flex:1;min-width:0;font-weight:700}
#rcLib .li small{display:block;font-weight:500;color:var(--mu)}
#rcLib .li .btn{margin-right:8px}
#rcSet [hidden]{display:none}
#rcSet .steps{display:flex}
#rcSet .step{flex:1;min-width:0;background:var(--s2);border-radius:18px;padding:14px;margin-left:12px;text-align:center;font-size:14px;line-height:1.7}
#rcSet .step:last-child{margin-left:0}
#rcSet .step h4{font-size:16px;margin-bottom:8px}
#rcSet .qr{background:#fff;border-radius:12px;padding:8px;width:176px;height:176px;margin:0 auto 8px}
#rcSet .qr svg{width:100%;height:100%;display:block}
#rcSet .v{direction:ltr;font-family:Roboto,monospace;font-size:15px;color:var(--tx);user-select:text;-webkit-user-select:text;word-break:break-all;display:block}
#rcSet .st{display:flex;align-items:center;margin-bottom:12px;font-size:16px;font-weight:700}
#rcSet .st .dot{margin-left:10px;flex:none}
#rcSet .st span{flex:1}
#rcSet p.sub{line-height:1.8;margin-top:12px}
@media (max-height:640px){.nav.nav{padding:5px 0 4px;gap:2px}.rail .logo{width:38px;height:38px;font-size:18px;border-radius:12px}}
`;
document.head.appendChild(css);

const ICON='<svg class="i" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const nav=document.createElement('button'); nav.className='nav'; nav.id='rcBtn'; nav.innerHTML=ICON+'الكاميرا';
$('#driveBtn').after(nav);
const db=document.createElement('button'); db.className='btn'; db.id='rcDrive'; db.innerHTML=ICON+'ورا';
$('#hudBtn').before(db);

const v=document.createElement('div'); v.className='rc'; v.id='rc';
v.innerHTML=`<img alt="">
<svg class="rcg" viewBox="0 0 160 90" preserveAspectRatio="none" fill="none" stroke-width="3">
  <g stroke="#ff5a5f"><path vector-effect="non-scaling-stroke" d="M20 88 L30 74 M140 88 L130 74 M30 74 H44 M130 74 H116"/></g>
  <g stroke="#f5a524"><path vector-effect="non-scaling-stroke" d="M30 74 L42 57 M130 74 L118 57 M42 57 H52 M118 57 H108"/></g>
  <g stroke="#3ddc97"><path vector-effect="non-scaling-stroke" d="M42 57 L52 43 M118 57 L108 43 M52 43 H60 M108 43 H100"/></g>
</svg>
<div class="rcm"><div id="rcMsg"></div><small id="rcSub"></small></div>
<div class="rcl">الصورة متأخرة</div>
<div class="rcb"><button id="rcSetBtn">الربط</button><button id="rcMir">مراية</button><button id="rcRot">اقلب</button><button id="rcGd">خطوط</button><button id="rcFl">فلاش</button><button class="x" id="rcX">إغلاق</button></div>
<div class="rcf"><button id="rcRec"><i></i><span>تسجيل</span></button><button id="rcL0">خلفية</button><button id="rcL1">أمامية</button><button id="rcL2">الثنتين</button><button id="rcLibBtn">التسجيلات</button></div>`;
document.body.appendChild(v);
const img=v.querySelector('img');

const o=document.createElement('div'); o.className='ov'; o.id='rcSet';
o.innerHTML=`<div class="ovp"><div class="ovh"><h3>ربط الجوال ككاميرا</h3><button class="btn sm" id="rcOff">طفّ الشبكة</button><button class="btn sm" id="rcSetX">إغلاق</button></div>
<div class="ovb"><div class="st"><i class="dot" id="rcDot"></i><span id="rcSt"></span><button class="btn sm ac" id="rcFix" hidden></button></div>
<div class="steps">
 <div class="step"><h4>1 · ادخل على شبكة الشاشة</h4><div class="qr" id="rcQ1"></div><span id="rcNet"></span></div>
 <div class="step"><h4>2 · افتح صفحة الكاميرا</h4><div class="qr" id="rcQ2"></div><span id="rcUrl"></span></div>
</div>
<p class="sub">صوّر المربع الأول بالجوال، أو ادخل على الشبكة من إعدادات الواي فاي. لو قال لك «ما فيه إنترنت» اختر تظل متصل. بعدها افتح الرابط الثاني في Chrome: بيقول إن الاتصال غير خاص، وهذا طبيعي لأن الصفحة جاية من الجهاز نفسه، اضغط «إعدادات متقدمة» ثم «المتابعة». بعدها اضغط «شغّل الكاميرا».</p></div></div>`;
document.body.appendChild(o);

const lib=document.createElement('div'); lib.className='ov'; lib.id='rcLib';
lib.innerHTML='<div class="ovp"><div class="ovh"><h3>التسجيلات</h3><button class="btn sm" id="rcLibX">إغلاق</button></div><div class="ovb"><p class="sub" id="rcLibS" style="margin-bottom:10px"></p><div id="rcLibL"></div></div></div>';
document.body.appendChild(lib);

let lens=0, lensAt=0, wasRec=false, flash=false, open=false, run=0, no=0, lastPic=0, url='';
let info=[0,0,0,1,0,0,-1,-1];
const st=()=>{try{return HAS?JSON.parse(DarbCam.state()):null}catch(e){return null}};

function look(){
  img.style.transform=(S.rc.rot?'rotate(180deg) ':'')+(S.rc.mirror?'scaleX(-1)':'');
  if(NAT)DarbCam.look(S.rc.mirror,S.rc.rot);
  v.classList.toggle('guides',S.rc.guides&&lens===0);
  $('#rcMir').classList.toggle('on',S.rc.mirror);$('#rcRot').classList.toggle('on',S.rc.rot);$('#rcGd').classList.toggle('on',S.rc.guides);
}
function setFlash(on){ flash=on; $('#rcFl').classList.toggle('on',on); if(NAT)DarbCam.flash(on) }
function lost(){ v.classList.remove('live'); }
function message(){
  if(!open||v.classList.contains('live'))return;
  const s=st();
  $('#rcMsg').textContent=!s?'الكاميرا تشتغل من تطبيق ممشاك على الجهاز بس':Date.now()-lensAt<6000?'يبدّل الكاميرا…':lastPic?'الصورة انقطعت':s.phone?'يفتح الكاميرا…':'الجوال مو متصل';
  $('#rcSub').textContent=!s?'':s.phone?'':'تأكد إن الجوال شغّال وتطبيق الكاميرا مفتوح فيه، أو اضغط «الربط»';
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function pump(id){
  while(open&&id===run){
    if(PAUSED||document.hidden){lost();await sleep(300);continue}
    try{
      const r=await fetch('/cam/frame?n='+no,{cache:'no-store'}), b=await r.blob();
      if(id!==run)return;
      if(b.size>3){
        no=+r.headers.get('X-N'); const lag=+r.headers.get('X-Lag');
        const u=URL.createObjectURL(b);
        await new Promise(ok=>{img.onload=img.onerror=ok;img.src=u});
        if(url)URL.revokeObjectURL(url); url=u;
        if(id!==run)return;
        lastPic=Date.now(); v.classList.add('live'); v.classList.toggle('slow',lag>700);
      } else await sleep(20);
    }catch(e){await sleep(300)}
  }
}
// a frozen picture is dangerous: hide it as soon as nothing new arrives

setInterval(()=>{ if(!open)return;
  if(NAT){ if(PAUSED||document.hidden){lost();return}
    info=JSON.parse(DarbCam.live()); if(info[0])lastPic=Date.now(); v.classList.toggle('live',!!info[0]); v.classList.toggle('slow',info[1]>500); recDraw() }
  else if(Date.now()-lastPic>1000)lost();
  message() },250);

function show(){
  if(open)return;
  const s=st(); if(s&&!s.on)DarbCam.enable(true);
  open=true; lastPic=0; lost(); look(); v.classList.add('on'); message();
  if(NAT){document.documentElement.classList.add('rcv');DarbCam.view(true);look()} else pump(++run);
  lens=0; lensAt=0; wasRec=false; look(); lensDraw(); recDraw(); setFlash(false); window.CAMON=true;
  if(s&&!S.rc.hintDone&&!s.phone)setup();
}
function hide(){ if(open){ if(NEW&&info[6]>=0)toast('انحفظ التسجيل'); info[6]=-1; setFlash(false); if(NAT){DarbCam.view(false);document.documentElement.classList.remove('rcv')}} open=false; window.CAMON=false; run++; v.classList.remove('on'); lost(); }

/* ---------- which camera, recording ---------- */
const NEW=NAT&&typeof DarbCam.record==='function';
const lensDraw=()=>[0,1,2].forEach(i=>$('#rcL'+i).classList.toggle('on',i===lens));
function setLens(l){
  const k=info[7]; if(l===lens)return;
  if(l&&info[0]&&k<0){toast('ثبّت كاميرا ممشاك الجديدة على الجوال أول');return}
  if(l&&info[0]&&!(k&4)){toast('هالجوال ما فيه كاميرا أمامية');return}
  if(l===2&&info[0]&&!(k&8)){toast('هالجوال ما يقدر يشغّل الثنتين مع بعض');return}
  lens=l; lensAt=Date.now(); setFlash(false); DarbCam.lens(l); lensDraw(); look();
}
function recDraw(){
  if(!NEW)return; const a=info[6], on=a>=0, s=Math.max(0,Math.floor(a/1000)), k=info[7];
  $('#rcRec').classList.toggle('on',on); $('#rcRec span').textContent=on?'إيقاف '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'تسجيل';
  if(wasRec&&!on)toast(JSON.parse(DarbCam.recs()).err==='full'?'المساحة خلصت، التسجيل وقف وانحفظ':'التسجيل وقف وانحفظ'); wasRec=on;
  // the phone tried both cameras and could not: say so and go back to the rear one
  if(lens===2&&k>=0&&!(k&8)&&Date.now()-lensAt>1500){lens=0;DarbCam.lens(0);lensDraw();look();toast('هالجوال ما يقدر يشغّل الثنتين مع بعض')}
}
function rec(){
  if(info[6]>=0){DarbCam.recordStop();info[6]=-1;wasRec=false;recDraw();toast('انحفظ التسجيل');return}
  if(!info[0]){toast('انتظر الصورة تطلع أول');return}
  const r=DarbCam.record(); if(!/^\d+$/.test(r)){toast(r==='full'?'ما فيه مساحة كافية على الجهاز':'التسجيل ما رضى يبدأ ('+r+')');return}
  info[6]=0; recDraw(); const p=Math.round(r/1000); toast(p>0?'يسجّل، ومعه آخر '+(p===1?'ثانية':p===2?'ثانيتين':p+(p<11?' ثواني':' ثانية')):'يسجّل');
}
let libKey='', sure='';
function libDraw(){
  if(!lib.classList.contains('on'))return; const r=JSON.parse(DarbCam.recs()), k=JSON.stringify(r)+sure+open; if(k===libKey)return; libKey=k;
  $('#rcLibS').textContent=(r.wait?(open?r.wait+' تسجيل بيجهز بعد ما تسكّر الكاميرا. ':r.now>=0?'يجهّز الفيديو… '+r.now+'%. ':r.wait+' تسجيل للحين ما جهز. '):'')+(r.err&&r.err!=='full'?'('+r.err+') ':'')+(r.done.length?'':r.wait?'':'ما فيه تسجيلات للحين.');
  const L=$('#rcLibL'); L.innerHTML='';
  r.done.forEach(f=>{ const m=/(\d+)-(\d+)-(\d+)_(\d+)-(\d+)/.exec(f[0])||[], e=document.createElement('div'); e.className='li';
    e.innerHTML='<div><span></span><small></small></div><button class="btn sm ac">شغّل</button><button class="btn sm"></button>';
    e.querySelector('span').textContent=(+m[3])+'/'+(+m[2])+'/'+m[1]+' · '+((+m[4])%12||12)+':'+m[5]+(+m[4]<12?' ص':' م'); e.querySelector('small').textContent=Math.max(1,Math.round(f[1]/1e6))+' ميجا';
    const b=e.querySelectorAll('button'); b[0].onclick=()=>{ if(open&&info[6]>=0){toast('وقّف التسجيل أول');return} DarbCam.play(f[0]) };
    b[1].textContent=sure===f[0]?'متأكد؟ امسح':'امسح'; b[1].onclick=()=>{ if(sure!==f[0])sure=f[0]; else{sure='';toast(DarbCam.erase(f[0])?'انمسح':'ما قدر يمسحه')} libDraw() };
    L.appendChild(e) }) }
setInterval(()=>{if(NEW)libDraw()},1000);
if(!NEW)v.querySelector('.rcf').style.display='none';

/* ---------- connection screen ---------- */
let qkey='';
function qr(el,text){ if(!text){el.innerHTML='';return} const q=qrcode(0,'M');q.addData(text);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true}) }
const esc=t=>t.replace(/([\\;,:"])/g,'\\$1');
const NET={
  ok:['الشبكة جاهزة، ننتظر الجوال'],
  starting:['يجهّز الشبكة…'],
  wifi_off:['شغّل الواي فاي على الجهاز (مو لازم يكون فيه نت)','شغّل الواي فاي',()=>DarbCam.openSettings('wifi')],
  loc_off:['أندرويد يحتاج الموقع (GPS) شغّال عشان يسوي الشبكة','شغّل الموقع',()=>DarbCam.openSettings('loc')],
  perm:['التطبيق يحتاج إذن عشان يسوي الشبكة','اسمح',()=>DarbCam.askPerm()],
  fail:['الجهاز ما قدر يسوي الشبكة من نفسه. شغّل «نقطة اتصال» من الجهاز ووصّل الجوال عليها','نقطة الاتصال',()=>DarbCam.openSettings('hotspot')],
  unsupported:['الجهاز ما يدعم الشبكة التلقائية. شغّل «نقطة اتصال» من الجهاز ووصّل الجوال عليها','نقطة الاتصال',()=>DarbCam.openSettings('hotspot')]
};
function drawSetup(){
  if(!o.classList.contains('on'))return;
  const s=st(); if(!s){$('#rcSt').textContent='الربط يشتغل من التطبيق على الجهاز بس';return}
  const n=NET[s.net]||NET.starting, f=$('#rcFix');
  if(s.phone&&!S.rc.hintDone){S.rc.hintDone=true;save()}
  $('#rcDot').className='dot '+(s.phone?'ok':s.net==='ok'||s.net==='starting'?'warn':'bad');
  $('#rcSt').textContent=s.phone?'الجوال متصل ✓'+(NAT&&open&&info[0]?' · '+info[2]+' صورة/ث · تأخير '+info[1]+' · أطول وقفة '+(info[4]||0)+' · مقاس '+(info[5]||0):' سكّر هالشاشة وشوف الصورة'):n[0]+(s.err&&s.net!=='perm'?' ('+s.err+')':'');
  f.hidden=s.phone||!n[1]; f.textContent=n[1]||''; f.onclick=n[2]||null;
  const auto=s.net==='ok', link='https://'+(s.ips[0]||s.host)+':'+s.port, key=[auto,s.ssid,s.pass,link,s.ips].join('|');
  if(key===qkey)return; qkey=key;
  qr($('#rcQ1'),auto?'WIFI:T:WPA;S:'+esc(s.ssid)+';P:'+esc(s.pass)+';;':'');
  $('#rcNet').innerHTML=auto?'الشبكة <b class="v"></b>كلمة السر <b class="v"></b>':'وصّل الجوال على نقطة اتصال الجهاز';
  if(auto){const b=$('#rcNet').querySelectorAll('.v');b[0].textContent=s.ssid;b[1].textContent=s.pass}
  qr($('#rcQ2'),link);
  $('#rcUrl').innerHTML='<b class="v"></b>'+(s.ips.length?'لو ما فتحت جرّب:<b class="v"></b>':'');
  const u=$('#rcUrl').querySelectorAll('.v'); u[0].textContent=link; if(u[1])u[1].textContent=s.ips.slice(1).concat(s.host).map(i=>'https://'+i+':'+s.port).join('  ');
}
function setup(){ const s=st(); if(s&&!s.on)DarbCam.enable(true); qkey=''; o.classList.add('on'); drawSetup() }
setInterval(drawSetup,1000);

nav.onclick=show; db.onclick=e=>{e.stopPropagation();show()};
$('#rcX').onclick=hide; [0,1,2].forEach(i=>$('#rcL'+i).onclick=()=>setLens(i)); $('#rcRec').onclick=rec;
$('#rcLibBtn').onclick=()=>{libKey=sure='';lib.classList.add('on');libDraw()}; $('#rcLibX').onclick=()=>lib.classList.remove('on'); $('#rcSetBtn').onclick=setup; $('#rcSetX').onclick=()=>o.classList.remove('on');
$('#rcOff').onclick=()=>{if(HAS)DarbCam.enable(false);o.classList.remove('on');hide();toast('انقفلت الكاميرا الخلفية')};
$('#rcFl').hidden=!NAT; $('#rcFl').onclick=()=>{ if(!flash&&!info[3]){toast(lens===1?'الفلاش يشتغل مع الكاميرا الخلفية':'هالجوال ما فيه فلاش');return} setFlash(!flash) };
[['#rcMir','mirror'],['#rcRot','rot'],['#rcGd','guides']].forEach(([b,k])=>$(b).onclick=()=>{S.rc[k]=!S.rc[k];save();look()});

const back=window.onAndroidBack, home=window.onAndroidHome;
window.onAndroidBack=()=>{ if(lib.classList.contains('on')){lib.classList.remove('on');return true} if(o.classList.contains('on')){o.classList.remove('on');return true} if(open){hide();return true} return back() };
window.onAndroidHome=()=>{lib.classList.remove('on');hide();home()};
})();
