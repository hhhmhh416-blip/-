/* A quick look at the buttons, the first time; opened again from the settings. */
(()=>{
"use strict";
const css=document.createElement('style'); css.textContent=`
#tour{position:fixed;top:0;left:0;right:0;bottom:0;z-index:70;display:none}
#tour.on{display:block}
#tour .ho{position:absolute;border-radius:20px;box-shadow:0 0 0 3px var(--ac),0 0 0 4000px rgba(4,6,12,.78);transition:all .25s}
#tour .bx{position:absolute;width:330px;max-width:58vw;background:var(--s1);color:var(--tx);border-radius:20px;padding:16px 18px;box-shadow:0 8px 30px #0008}
#tour .bx b{display:block;font-size:20px;margin-bottom:4px}
#tour .bx p{font-size:15px;line-height:1.6;color:var(--mt);margin:0 0 12px}
#tour .bx .r{display:flex;align-items:center}
#tour .bx .r span{flex:1;color:var(--mt);font-size:13px}
#tour .bx .btn{margin-right:8px}
`; document.head.appendChild(css);
const T0=[['.nav[data-go=home]','الرئيسية','السرعة والساعة والصلاة الجاية والقرآن، كلها قدامك.'],
 ['.nav[data-go=map]','الخريطة','ابحث عن أي مكان ويوصّلك له، بدون نت. ومنها تنزّل خرائط مدن ثانية من «المدن».'],
 ['.nav[data-go=quran]','القرآن','اختر القارئ والسورة، أو إذاعات القرآن. وتقدر تنزّل السور وتسمعها بدون نت.'],
 ['.nav[data-go=pray]','الصلاة','مواقيت اليوم لمدينتك واتجاه القبلة.'],
 ['.nav[data-go=car]','سيارتي','احفظ مكان الموقف، وسجّل مواعيد الصيانة ونذكّرك فيها.'],
 ['.nav[data-go=obd]','الفحص','مع قطعة OBD بلوتوث: يقرا لك أعطال السيارة ويشرحها.'],
 ['#driveBtn','وضع السواقة','شاشة واضحة وإنت تسوق: السرعة والصلاة والقرآن بس.'],
 ['#rcBtn','الكاميرا الخلفية','جوالك القديم يصير كاميرا ورا، بدون نت.'],
 ['#dock','تطبيقاتك','اللي تستخدمه أكثر، بضغطة وحدة.'],
 ['.nav[data-go=set]','الإعدادات','الألوان والخلفية والسطوع، وهالشرح تلقاه هنا متى ما بغيته.']];
const el=document.createElement('div'); el.id='tour'; el.innerHTML='<div class="ho"></div><div class="bx"><b></b><p></p><div class="r"><span class="num"></span><button class="btn sm" data-t="end">تخطّي</button><button class="btn sm ac" data-t="next"></button></div></div>'; document.body.appendChild(el);
let L=[], i=0;
const shown=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0};
function draw(){
  const [q,t,p]=L[i], e=$(q); if(!shown(e))return next(); if(e.scrollIntoView&&e.closest('.rail'))e.scrollIntoView({block:'nearest'});
  const r=e.getBoundingClientRect(), h=el.querySelector('.ho').style, b=el.querySelector('.bx'), m=5;
  h.left=r.left-m+'px';h.top=r.top-m+'px';h.width=r.width+2*m+'px';h.height=r.height+2*m+'px';
  b.querySelector('b').textContent=t; b.querySelector('p').textContent=p; b.querySelector('span').textContent=(i+1)+' / '+L.length; el.querySelector('[data-t=next]').textContent=i===L.length-1?'تمام':'التالي';
  const w=b.offsetWidth,H=b.offsetHeight, wide=r.width>innerWidth/2; let x=wide?(innerWidth-w)/2:r.left-w-22, y=wide?r.top-H-18:r.top+r.height/2-H/2; if(x<10)x=Math.min(r.right+22,innerWidth-w-10);
  b.style.left=Math.max(10,x)+'px'; b.style.top=Math.max(10,Math.min(innerHeight-H-10,y))+'px' }
function next(){ if(++i>=L.length)return end(); draw() }
function end(){ el.classList.remove('on'); S.tour=true; save() }
function start(){ go('home'); if(driveOn)setDrive(false); L=T0.filter(s=>shown($(s[0]))); i=0; if(!L.length)return; el.classList.add('on'); draw(); setTimeout(()=>{if(el.classList.contains('on'))draw()},350) }
el.addEventListener('click',e=>{ const b=e.target.closest('[data-t]'); if(b&&b.dataset.t==='end')end(); else if(b||!e.target.closest('.bx'))next() });
addEventListener('resize',()=>{if(el.classList.contains('on'))setTimeout(draw,250)});
const back=window.onAndroidBack; window.onAndroidBack=()=>{ if(el.classList.contains('on')){end();return true} return back() };
$('#tourBtn').onclick=start;
window.TOUR={start,on:()=>el.classList.contains('on')};
const maybe=()=>{ if(window.DarbAuto&&DarbAuto.car())return;                  // never over the screen of a car that may be moving
  if(!S.tour&&!$('#cityOv.on')&&!TOUR.on()&&!driveOn&&!window.CAMON)setTimeout(()=>{if(!S.tour&&!$('#cityOv.on')&&!TOUR.on())start()},900) };
window.onCityShut=maybe; setTimeout(maybe,2500);
})();
