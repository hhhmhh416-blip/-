/* Maps: country → city → download from GitHub, a map from a file, the list of maps later on.
   Used by the tablet, by Mamshak Auto on the car's screen, and by the phone's own page of Mamshak Auto (setup.html), which has no darbMap. */
(()=>{
"use strict";
const N=window.DarbNet, J=(s,d)=>{try{return JSON.parse(s)}catch(e){return d}};
const IN_CAR=!!(window.DarbAuto&&DarbAuto.car&&DarbAuto.car()), FULL=!!window.darbMap;
let ix=null, stamp=0, ttl='', busy='', timer=0, first=false, step='', region='', cc='', sug='', again=0;
const css=document.createElement('style'); css.textContent=`
#cityOv{position:fixed;top:0;left:0;right:0;bottom:0;z-index:60;background:var(--bg);display:none;padding:14px}
#cityOv.on{display:flex;flex-direction:column}
#cityOv .hd{display:flex;align-items:center;margin-bottom:10px;flex:none}
#cityOv .hd h2{font-size:22px;margin:0;margin-inline-end:auto;white-space:nowrap}
#cityOv .hd .search{margin:0;width:260px;min-width:0;margin-inline-end:8px}
#cityOv .hd .btn{margin-inline-start:8px;white-space:nowrap;flex:none}
#cityOv .bd{flex:1;min-height:0;display:flex}
#cityOv .rg{width:170px;overflow:auto;flex:none;margin-inline-end:12px}
#cityOv .rg button{display:block;width:100%;text-align:right;padding:11px 14px;border-radius:14px;font-weight:600;color:var(--mt);margin-bottom:2px}
#cityOv .rg button.on{background:var(--acs);color:var(--ac)}
#cityOv .ls{flex:1;overflow:auto;min-width:0}
#cityOv .item{margin-bottom:6px}
#cityOv .item .ic{font-size:18px;margin-left:12px}
#cityOv .item .tx{flex:1;min-width:0}
#cityOv .item .go{color:var(--ac);font-weight:700;padding:0 8px;white-space:nowrap}
#cityOv .nt{display:flex;align-items:center;flex-wrap:wrap;background:var(--acs);border-radius:14px;padding:8px 14px;margin-bottom:8px;flex:none;font-size:14px}
#cityOv .nt[hidden]{display:none}
#cityOv .nt span{flex:1;min-width:180px}
#cityOv .nt .btn{margin-inline-start:8px}
#cityOv .cr{flex:none;font-size:11px;color:var(--mt);direction:ltr;text-align:center;padding-top:6px}
#cityOv .cg{flex:1;overflow:auto;min-height:0;display:flex;flex-wrap:wrap;align-content:flex-start;margin:0 -4px}
#cityOv .cg button{width:calc(25% - 8px);min-width:150px;margin:4px;padding:13px 14px;border-radius:16px;background:var(--s2);text-align:right;font-size:17px;font-weight:700;border:2px solid transparent}
#cityOv .cg button small{display:block;font-size:12px;font-weight:500;color:var(--mt)}
#cityOv .cg button.sg{border-color:var(--ac)}
#cityOv .cg button.no{opacity:.72}
#cityOv .wel{flex:none;display:flex;align-items:center;margin-bottom:12px}
#cityOv .wel .bl svg{width:190px;height:auto;display:block}
#cityOv .wel div:last-child{margin-inline-start:22px;min-width:0}
#cityOv .wel h2{font-size:22px;margin:0 0 2px}
#cityOv .wel p{color:var(--mt);font-size:15px;margin:0}
#cityOv .mid{margin:auto;text-align:center;max-width:620px;width:100%}
#cityOv .mid .em{font-size:64px;line-height:1.2}
#cityOv .mid h2{font-size:26px;margin:8px 0}
#cityOv .mid p{color:var(--mt);font-size:17px;line-height:1.7;margin-bottom:18px}
#cityOv .mid .btn{margin:0 6px 6px;font-size:17px;padding:0 26px;height:50px}
#cityOv .mid .pc{font-size:40px;font-weight:700;color:var(--ac)}
#cityOv .bar{height:14px;border-radius:8px;overflow:hidden;background:var(--s3);margin:12px 0 10px}
#cityOv .bar i{display:block;height:100%;background:var(--ac);width:0}
#cityOv [hidden]{display:none!important}
@media (max-width:640px){#cityOv .hd{flex-wrap:wrap}#cityOv .hd .search{order:5;width:100%;margin:8px 0 0}#cityOv .bd{flex-direction:column}#cityOv .rg{width:auto;display:flex;margin:0 0 8px}#cityOv .rg button{width:auto;flex:none;padding:8px 14px}#cityOv .cg button{width:calc(50% - 8px);min-width:0}#cityOv .wel .bl svg{width:120px}}
@media (max-height:450px){#cityOv{padding:8px 12px}#cityOv .mid .em{display:none}#cityOv .mid p{margin-bottom:8px}#cityOv .wel{margin-bottom:6px}#cityOv .wel .bl svg{width:130px}#cityOv .cg button{padding:8px 14px}}
`; document.head.appendChild(css);
const ov=document.createElement('div'); ov.id='cityOv'; document.body.appendChild(ov);
const mb=n=>n<1e6?Math.max(1,Math.round(n/1e3))+' ك.ب':(n/1e6).toFixed(1)+' ميجا';
const have=()=>N?J(N.maps(),[]):[];
const online=()=>N?N.online():navigator.onLine;
const nz=s=>String(s||'').toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'');
const km=(a,b,c,d)=>Math.hypot((a-c)*111.3,(b-d)*111.3*Math.cos(a*Math.PI/180));
/* countries.json → what this page needs. A line that makes no sense is left out; the rest still works. */
function read(o){
  const r={credit:o.credit||'© OpenStreetMap · Overture Maps',maps:{},cities:[],countries:[]};
  o.countries.forEach(c=>{ if(!c||!c.id||!c.name)return; const k={id:c.id,name:c.name,method:+c.method||0,center:Array.isArray(c.center)&&c.center.length===2?c.center:null,n:0}; r.countries.push(k);
    (c.maps||[]).forEach(m=>{ if(!m||!m.id||!m.name||!(m.size>0)||!Array.isArray(m.box)||m.box.length!==4)return; r.maps[m.id]={id:m.id,n:m.name,size:m.size,b:m.box,c:k}; k.n++ });
    const seen={}; (c.cities||[]).forEach(x=>{ const m=x&&r.maps[x.map]; if(!m||m.c!==k||!x.name)return; seen[x.map]=1; r.cities.push({n:x.name,e:x.en||'',r:x.region||'',m,x:+x.lon,y:+x.lat,k:nz(x.name)+' '+String(x.en||'').toLowerCase()+' '+nz(m.n)}) });
    (c.maps||[]).forEach(q=>{ const m=q&&r.maps[q.id]; if(m&&m.c===k&&!seen[m.id])r.cities.push({n:m.n,e:q.en||'',r:'',m,x:(m.b[0]+m.b[2])/2,y:(m.b[1]+m.b[3])/2,k:nz(m.n)+' '+String(q.en||'').toLowerCase()}) }) });
  return r }
async function index(){ if(!ix){ let o=N&&N.list?J(N.list(),null):null; if(!o||!o.countries)o=await (await fetch('countries.json')).json(); ix=read(o); if(N&&N.state)stamp=J(N.state(),{}).list||0 } return ix }
function fresh(){ if(!N||!N.state)return false; const s=J(N.state(),{}).list||0; if(!s||s===stamp)return false; const o=J(N.list(),null); stamp=s; if(o&&o.countries)ix=read(o); return true }
const pos=()=>G.lat!=null?[G.lat,G.lon]:S.lastPos;
const country=id=>ix.countries.find(c=>c.id===id);
/* the city whose map holds this point; the smallest one when two overlap, one that is already here first */
function at(la,lo){ if(!ix)return null; const h=have(); let r=null; for(const id in ix.maps){const m=ix.maps[id],b=m.b; if(lo<b[0]||lo>b[2]||la<b[1]||la>b[3])continue; const o={id,n:m.n,have:h.indexOf(id)>=0,a:(b[2]-b[0])*(b[3]-b[1])}; if(!r||o.have>r.have||o.have===r.have&&o.a<r.a)r=o} return r }
const TZ={Cairo:'eg',Riyadh:'sa',Dubai:'ae',Kuwait:'kw',Qatar:'qa',Bahrain:'bh',Muscat:'om',Aden:'ye',Amman:'jo',Gaza:'ps',Hebron:'ps',Beirut:'lb',Damascus:'sy',Baghdad:'iq',Khartoum:'sd',Tripoli:'ly',Tunis:'tn',Algiers:'dz',Casablanca:'ma',El_Aaiun:'ma',Nouakchott:'mr',Mogadishu:'so',Djibouti:'dj',Comoro:'km'};
/* where are we? satellites first, the clock's time zone until they answer */
function guess(){ const p=pos(); let best=null,d=1e9;
  if(p){ ix.cities.forEach(c=>{const q=km(p[0],p[1],c.y,c.x);if(q<d){d=q;best=c.m.c.id}}); ix.countries.forEach(c=>{if(c.center){const q=km(p[0],p[1],c.center[0],c.center[1]);if(q<d){d=q;best=c.id}}}); if(d<600)return best }
  let z=''; try{z=Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop()}catch(e){} return TZ[z]&&country(TZ[z])?TZ[z]:'' }

function draw(){
  clearTimeout(timer);
  if(step==='load')return load();
  if(step==='country')return countries();
  if(!ov.querySelector('.ls'))ov.innerHTML='<div class="hd"><h2></h2><div class="search"><input id="ctQ" placeholder="ابحث عن مدينتك…"></div><button class="btn sm" data-a="country"></button><button class="btn sm" data-a="file">أضف خريطة من ملف</button><button class="btn sm" data-a="later"></button></div><div class="nt" hidden></div><div class="bd"><div class="rg"></div><div class="ls"></div></div><div class="cr"></div>';
  ov.querySelector('h2').textContent=first?'اختر مدينتك':'خرائط المدن'; ov.querySelector('[data-a=later]').textContent=first?'بعدين':'إغلاق';
  ov.querySelector('[data-a=file]').hidden=IN_CAR; ov.querySelector('.cr').textContent=ix.credit;
  ov.querySelector('[data-a=country]').textContent='🌍 '+(country(cc)||{name:'الدولة'}).name;
  const R=[...new Set(ix.cities.filter(c=>c.m.c.id===cc&&c.r).map(c=>c.r))]; const rg=ov.querySelector('.rg'); rg.hidden=R.length<2; rg.innerHTML=['',...R].map(r=>`<button data-r="${esc(r)}" class="${r===region?'on':''}">${esc(r)||'كل المناطق'}</button>`).join('');
  $('#ctQ').oninput=list; list(); watch() }
/* while the list is open: the internet, a newer list from GitHub, the first fix from the satellites, a map added from a file */
let was='';
function watch(){ clearTimeout(timer); if(!ov.classList.contains('on')||step==='load')return;
  const st=N?J(N.state(),{}):{}, f=st.file||'';
  if(f&&f!=='run'){ N.fileSeen(); if(f.indexOf('ok:')===0){ const l=f.slice(3).split(','); if(first||!S.city||l.indexOf(S.city)>=0||!FULL){use(l[0]);hide();toast('انضافت الخريطة ✓ تشتغل بدون نت');if(FULL)go('map');return} toast('انضافت الخريطة ✓') } else toast(f==='full'?'المساحة ما تكفي. فضّ مساحة وجرّب مرة ثانية.':f==='none'?'ما لقينا برنامج ملفات في الجهاز':'هالملف مو خريطة من خرائط ممشاك، أو إنه خربان') }
  const p=pos(), key=[online(),p?p.map(v=>v.toFixed(1)).join():'',fresh()?stamp:'',f].join('|'), nt=ov.querySelector('.nt');
  if(nt){ const off=!online(); nt.hidden=!(off||f==='run'||IN_CAR); nt.innerHTML=f==='run'?'<span>نضيف الخريطة من الملف…</span>':IN_CAR?'<span>تنزيل الخرائط يكون من الجوال: افتح «ممشاك أوتو» على جوالك، وهنا تختار من اللي نزّلته.</span>':off?'<span>ما فيه إنترنت. شبّك النت عشان ننزّل خريطتك، أو أضفها من ملف.</span>'+(window.DarbCam?'<button class="btn sm ac" data-a="wifi">افتح الواي فاي</button>':''):'' }
  if(was!==key){ const w=was; was=key; if(w){ if(step==='country'){const s=sug;sug=guess();if(s!==sug||key.split('|')[2]!==w.split('|')[2])countries(true)} else if(!($('#ctQ')&&$('#ctQ').value)||key.split('|')[2]!==w.split('|')[2]||f!==w.split('|')[3])list() } }
  timer=setTimeout(watch,700) }
function countries(keep){
  sug=guess(); const L=ix.countries.slice().sort((a,b)=>(b.id===sug)-(a.id===sug)||(b.n>0)-(a.n>0)), top=keep&&ov.querySelector('.cg')?ov.querySelector('.cg').scrollTop:0;
  ov.innerHTML=(first?'<div class="wel"><div class="bl">'+BRAND.lockup()+'</div><div><h2>حيّاك الله! وش دولتك؟</h2><p>عليها نحسب مواقيت الصلاة ونعرض لك خرائط مدنها.</p></div></div>':'<div class="hd"><h2>اختر الدولة</h2><button class="btn sm" data-a="list">رجوع</button></div>')+
    '<div class="cg">'+L.map(c=>`<button data-c="${esc(c.id)}" class="${c.id===sug?'sg':''}${c.n?'':' no'}">${esc(c.name)}<small>${c.id===sug?'📍 الأقرب لك · ':''}${c.n?c.n+' خريطة':'خرائطها قريب'}</small></button>`).join('')+'</div>';
  ov.querySelector('.cg').scrollTop=top; if(!keep)watch() }
function list(){
  if(step!=='list'||!$('#ctQ'))return;
  const q=nz($('#ctQ').value.trim()), h=have(), p=pos(), C=ix.cities.filter(c=>c.m.c.id===cc); let a=(q?ix.cities:C).filter(c=>(q||!region||c.r===region)&&(!q||c.k.indexOf(q)>=0));
  if(q){const w=c=>(c.k===q||c.k.indexOf(q+' ')===0?0:c.k.indexOf(q)===0?1:2)+(c.m.c.id===cc?0:.5);a=a.map((c,i)=>[c,i]).sort((x,y)=>w(x[0])-w(y[0])||x[1]-y[1]).map(x=>x[0])}
  const mine=[], near=p&&!q&&!region?C.map(c=>[km(p[0],p[1],c.y,c.x),c]).sort((x,y)=>x[0]-y[0])[0]:null; let odd=[];
  if(!q&&!region){ h.forEach(id=>{const c=ix.cities.find(c=>c.m.id===id&&c.n===ix.maps[id].n)||ix.cities.find(c=>c.m.id===id);if(c)mine.push(c);else odd.push(id)}); if(near&&near[0]<80&&h.indexOf(near[1].m.id)<0)mine.unshift(near[1]); a=mine.concat(a.filter(c=>mine.indexOf(c)<0)) }
  if(IN_CAR)a=a.slice().sort((x,y)=>(h.indexOf(y.m.id)>=0)-(h.indexOf(x.m.id)>=0));
  const row=(id,n,sub,size,nr)=>{const on=h.indexOf(id)>=0,cur=on&&S.city===id; return `<div class="item" data-id="${esc(id)}" data-n="${esc(n)}"><span class="ic">${on?'✅':nr?'📍':'🏙️'}</span><span class="tx"><b>${esc(n)}</b><small>${esc(sub)}${nr&&!on?' · الأقرب لك':''}</small></span>${on?`<span class="go">${cur?'المفتوحة':'افتح'}</span><button class="btn sm" data-del="${esc(id)}">حذف</button>`:`<span class="go">${IN_CAR?'من الجوال':'نزّل · '+mb(size)}</span>`}</div>`};
  const L=ov.querySelector('.ls'); L.innerHTML=odd.map(id=>row(id,'خريطة '+id,'مضافة من ملف',0)).join('')+a.map(c=>row(c.m.id,c.n,[c.m.c.id===cc?'':c.m.c.name,c.r].filter(Boolean).join(' · ')+(c.m.n!==c.n?' · ضمن خريطة '+c.m.n:''),c.m.size,near&&c===near[1])).join('')+
    (!C.length&&!q?`<div class="empty">خرائط ${esc((country(cc)||{name:''}).name)} قريب إن شاء الله.<br>تقدر تستخدم ممشاك الحين بدون خريطة، ومواقيت الصلاة مضبوطة على دولتك.<br><br><button class="btn ac" data-a="later">تمام</button></div>`:a.length||odd.length?'':'<div class="empty">ما لقينا مدينة بهالاسم</div>') }
function get(id,name){ if(!N){toast('التنزيل يشتغل من التطبيق على الجهاز بس');return}
  const e=N.getMap(id); if(e){toast(e==='nohost'||e==='id'?'التنزيل مو متاح للحين':'ما قدرنا نبدأ التنزيل');return} busy=id; step='load'; ttl=name; ov.innerHTML=''; draw() }
function why(e,m){ return e==='net'?'انقطع الإنترنت. أول ما يرجع نكمّل من نفس المكان.':e==='full'?'المساحة ما تكفي: تحتاج '+mb(m.size+6e7)+(N.free?' والفاضي '+mb(N.free()):'')+'. فضّ مساحة وجرّب مرة ثانية.':
  e==='http 404'?'هالخريطة مو موجودة على السيرفر للحين. جرّب بعدين.':e==='bad file'?'الملف وصل خربان، فما ركّبناه. جرّب مرة ثانية.':'ما قدرنا ننزّلها. تأكد من النت وجرّب مرة ثانية.' }
function load(){
  const s=J(N.state(),{}), m=ix.maps[busy]||{n:ttl,size:1}, e=(s.err||{})[busy];
  if(!ov.querySelector('.bar'))ov.innerHTML='<div class="mid"><div class="em">🗺️</div><h2></h2><div class="pc num"></div><div class="bar"><i></i></div><p></p><button class="btn ac" data-a="again" hidden>كمّل</button><button class="btn" data-a="stop">إلغاء</button></div>';
  ov.querySelector('h2').textContent='ننزّل خريطة '+(ttl||m.n);
  const t=ov.querySelector('p'); ov.querySelector('[data-a=again]').hidden=!e;
  if(e){ t.textContent=why(e,m); if(e==='net'&&online()&&Date.now()-again>4000){again=Date.now();N.getMap(busy)} }
  else if(have().indexOf(busy)>=0&&s.now!==busy){ const id=busy; use(id); hide(); toast('خريطة '+m.n+' جاهزة ✓ تشتغل بدون نت'); if(FULL)go('map'); return }
  else { const g=s.now===busy?s.got:0, f=Math.min(100,g/m.size*100); ov.querySelector('.bar i').style.width=f.toFixed(1)+'%'; ov.querySelector('.pc').textContent=Math.floor(f)+'%'; t.textContent=f>=100?'نتأكد إن الملف سليم…':s.now===busy?mb(g)+' من '+mb(m.size):'ننتظر دورها…' }
  timer=setTimeout(draw,400) }
function use(id){ const m=ix&&ix.maps[id]; if(m&&m.c.id!==S.country)setCountry(m.c); if(m){const c=ix.cities.find(c=>c.m===m);if(c)S.home=[c.y,c.x]}
  if(!FULL){N.choose(id);S.city=id;return} if(S.city===id&&darbMap.view.ready){save();return} S.city=id; save(); darbMap.change() }
function show(f){ if(N&&N.refresh)N.refresh(); index().then(()=>{fresh(); first=!!f; cc=S.country&&country(S.country)?S.country:guess()||ix.countries[0].id; region=''; was=''; step=busy&&step==='load'?'load':f&&!S.country?'country':'list'; ov.innerHTML=''; ov.classList.add('on'); draw()}) }
function hide(){ clearTimeout(timer); if(step==='load')step='list'; busy=''; const f=first; first=false; ov.classList.remove('on'); if(window.onCityShut)onCityShut(f) }
const later=()=>{ if(!S.country){const c=country(cc);if(c)setCountry(c)} S.cityLater=true; save(); hide() };
const stop=()=>{ N.cancel(busy); busy=''; step='list'; ov.innerHTML=''; was=''; draw() };
ov.addEventListener('click',e=>{ const b=e.target.closest('[data-a],[data-r],[data-del],[data-c],[data-id]'); if(!b)return; const d=b.dataset;
  if(d.a==='wifi')DarbCam.openSettings('wifi');
  else if(d.a==='later')later();
  else if(d.a==='country'){ step='country'; draw() }
  else if(d.a==='list'){ step='list'; ov.innerHTML=''; draw() }
  else if(d.a==='file'){ if(N&&N.pickFile)N.pickFile();else toast('هذي تشتغل من التطبيق على الجهاز بس') }
  else if(d.a==='stop')stop();
  else if(d.a==='again'){again=Date.now();get(busy,ttl)}
  else if(d.c){ cc=d.c; region=''; if(first){const c=country(cc);if(c)setCountry(c)} step='list'; ov.innerHTML=''; draw() }
  else if(d.r!=null){ region=d.r; draw() }
  else if(d.del){ if(b.textContent!=='متأكد؟'){b.textContent='متأكد؟';return} N.dropMap(d.del); if(S.city===d.del){S.city=have()[0]||null;save();if(FULL)darbMap.change()} list() }
  else if(d.id){ if(have().indexOf(d.id)>=0){use(d.id);hide();if(FULL)go('map')} else if(IN_CAR)toast('نزّلها من جوالك: افتح «ممشاك أوتو» على الجوال'); else if(!online())toast('شبّك الإنترنت أول'); else get(d.id,d.n) } });
const back=window.onAndroidBack; window.onAndroidBack=()=>{ if(!ov.classList.contains('on'))return back?back():false; if(step==='load')stop(); else if(step==='country'&&!first){step='list';ov.innerHTML='';draw()} else later(); return true };
const home=window.onAndroidHome; window.onAndroidHome=()=>{ if(ov.classList.contains('on')&&step!=='load')hide(); if(home)home() };
window.darbCity={show,use,at,countries:()=>ix?ix.countries:[],pick:id=>{const c=ix&&country(id);if(c)setCountry(c)}};
if(FULL){
  $('#cityBtn').onclick=()=>show();
  index().then(()=>{ const h=have(); if(S.city&&N&&h.indexOf(S.city)<0){S.city=h[0]||null;save();darbMap.change()}
    if(!S.country&&S.city&&ix.maps[S.city])setCountry(ix.maps[S.city].c);              // came from an older version
    if(!S.city&&N&&!S.cityLater)show(true); else { if(N&&N.refresh)N.refresh(); if(window.onCityShut)onCityShut(false) } });
  if(N&&N.chosen)setInterval(()=>{ if(PAUSED)return; const id=N.chosen(); if(id&&have().indexOf(id)>=0){fresh();if(id!==S.city)use(id);if(ov.classList.contains('on')){hide();if(FULL)go('map')}} },3000);
}
})();
