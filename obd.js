/* The car's computer, through an OBD2 plug: live readings, fault codes in plain words, clearing them. Works without internet. */
(()=>{
"use strict";
const J=(s,d)=>{try{return JSON.parse(s)}catch(e){return d}};
let demo=false, tab='live', st={}, finding=false, foundSig='', tileSig='', seenNo=-1, wait='', rep=null, confirm=0, watchT=0;
S.obd=S.obd||{};                                               // {reps:[last reports], warn:{…}}
const css=document.createElement('style'); css.textContent=`
#obd{grid-template-rows:auto 1fr;gap:12px}
#obd .ob1{display:flex;align-items:center;padding:10px 12px}
#obd .ob1 .tabs{margin:0;flex:1;max-width:430px}
#obd .ob1 .who{margin-inline-start:auto;text-align:left;font-size:13px;color:var(--mt);padding:0 12px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#obd .ob1 .who b{color:var(--tx);display:block;font-size:14px}
#obBody{min-height:0;overflow:auto;position:relative}
#obd .obm{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100%;text-align:center}
#obd .obm h2{font-size:24px;margin:8px 0}
#obd .obm p{color:var(--mt);font-size:16px;line-height:1.8;max-width:680px;margin-bottom:14px}
#obd .obm .btn{margin:5px}
#obd .em{font-size:54px;line-height:1.1}
.obg{display:grid;grid-template-columns:repeat(4,1fr);grid-gap:10px}
.obt{background:var(--s1);border:1px solid var(--line);border-radius:16px;padding:12px 14px;min-width:0}
.obt b{display:block;font-size:26px;font-weight:500;direction:ltr;text-align:right;white-space:nowrap}
.obt b i{font-style:normal;font-size:13px;color:var(--mt);margin-left:5px}
.obt span{display:block;font-size:12.5px;color:var(--mt);line-height:1.4}
.obt.big{padding:16px}.obt.big b{font-size:44px;font-weight:300}
.obt.bad{border-color:var(--red)}.obt.bad b{color:var(--red)}.obt.warn{border-color:var(--ac)}.obt.warn b{color:var(--ac)}
.obt .br{height:5px;border-radius:3px;background:var(--s3);margin-top:8px;overflow:hidden}.obt .br u{display:block;height:100%;background:var(--ac);border-radius:3px}
.obh{font-size:13px;color:var(--ac);font-weight:700;margin:16px 4px 8px}
.obr{border-radius:18px;padding:16px;display:flex;align-items:center;margin-bottom:10px;background:var(--s1);border:1px solid var(--line)}
.obr .em{font-size:38px!important;margin-left:14px}.obr h3{margin:0;font-size:20px}.obr p{margin:2px 0 0;color:var(--mt);font-size:14px;line-height:1.6}
.obr>div:nth-child(2){flex:1;min-width:0}
.obr.s3{border-color:var(--red)}.obr.s2{border-color:var(--ac)}.obr.s0{border-color:var(--grn)}
.obc{background:var(--s1);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:8px}
.obc .hd{display:flex;align-items:center}.obc .hd b{flex:1;font-size:17px}
.obc .cd{direction:ltr;font-weight:700;color:var(--ac);background:var(--acs);border-radius:8px;padding:3px 10px;margin-left:10px}
.obc .sv{font-size:12px;border-radius:10px;padding:3px 10px;background:var(--s3);margin-right:8px;white-space:nowrap}
.obc .sv.s3{background:var(--red);color:#fff}.obc .sv.s2{background:var(--ac);color:#1a1204}
.obc p{font-size:14.5px;line-height:1.7;margin:8px 0 0}.obc small{display:block;direction:ltr;text-align:left;color:var(--mt);margin-top:6px}
.obl{display:flex;align-items:center;padding:10px 4px;border-bottom:1px solid var(--line);font-size:15px}.obl b{flex:1;font-weight:500}.obl span{color:var(--mt);font-size:13.5px;text-align:left}
#obBody .item .tx{flex:1;min-width:0}
#obBody .bar{height:12px;border-radius:6px;background:var(--s2);overflow:hidden;width:460px;max-width:80%;margin:12px 0}#obBody .bar i{display:block;height:100%;background:var(--ac)}
#dvObd{margin-top:4px;font-size:18px;line-height:1.3}#obPill{cursor:pointer}#obPill[hidden],#dvObd[hidden]{display:none}
`; document.head.appendChild(css);

/* ---------- what the numbers mean ---------- */
const b=(h,i)=>parseInt(h.substr(i*2,2),16), w=(h,i)=>b(h,i)*256+b(h,i+1), pct=h=>b(h,0)*100/255, trim=h=>b(h,0)/1.28-100, tmp=h=>b(h,0)-40;
const P={                                                       // number: [name, unit, formula, digits]
 '0C':['دورات المكينة','RPM',h=>w(h,0)/4,0],'0D':['السرعة','كم/س',h=>b(h,0),0],'05':['حرارة المكينة','°C',tmp,0],'04':['الحمل على المكينة','%',pct,0],'11':['فتحة بوابة الهوا','%',pct,0],
 '2F':['مستوى البنزين','%',pct,0],'5E':['صرف البنزين','لتر/ساعة',h=>w(h,0)/20,1],'5C':['حرارة زيت المكينة','°C',tmp,0],'0F':['حرارة الهوا الداخل','°C',tmp,0],'46':['حرارة الجو','°C',tmp,0],
 '42':['كهرباء الكمبيوتر','V',h=>w(h,0)/1000,1],'06':['تعديل البنزين السريع (جهة 1)','%',trim,1],'07':['تعديل البنزين الطويل (جهة 1)','%',trim,1],'08':['تعديل البنزين السريع (جهة 2)','%',trim,1],'09':['تعديل البنزين الطويل (جهة 2)','%',trim,1],
 '10':['كمية الهوا (MAF)','جم/ث',h=>w(h,0)/100,1],'0B':['ضغط الثلاجة (MAP)','kPa',h=>b(h,0),0],'33':['ضغط الجو','kPa',h=>b(h,0),0],'0A':['ضغط البنزين','kPa',h=>b(h,0)*3,0],'23':['ضغط مسطرة البنزين','bar',h=>w(h,0)/10,0],'59':['ضغط مسطرة البنزين','bar',h=>w(h,0)/10,0],
 '0E':['توقيت الاحتراق','°',h=>b(h,0)/2-64,1],'43':['الحمل الفعلي','%',h=>w(h,0)*100/255,0],'49':['دعسة البنزين','%',pct,0],'45':['بوابة الهوا (نسبي)','%',pct,0],'3C':['حرارة دبة التلوث (جهة 1)','°C',h=>w(h,0)/10-40,0],'3D':['حرارة دبة التلوث (جهة 2)','°C',h=>w(h,0)/10-40,0],
 '14':['حساس الأكسجين 1','V',h=>b(h,0)/200,2],'15':['حساس الأكسجين 2','V',h=>b(h,0)/200,2],'44':['نسبة الخليط المطلوبة (λ)','',h=>w(h,0)*2/65536,2],'2C':['أمر بلف EGR','%',pct,0],'2E':['سحب بخار البنزين','%',pct,0],
 '1F':['من أول ما اشتغلت','دقيقة',h=>w(h,0)/60,0],'21':['مشيت ولمبة المكينة شغّالة','كم',h=>w(h,0),0],'31':['مشيت من آخر مسح أعطال','كم',h=>w(h,0),0],'30':['مرات التسخين من آخر مسح','مرة',h=>b(h,0),0],'4E':['من آخر مسح أعطال','ساعة',h=>w(h,0)/60,0]};
const ORDER=['04','11','2F','5E','10','5C','0F','46','42','06','07','08','09','0B','0A','23','59','0E','43','49','45','3C','3D','14','15','44','2C','2E','33','1F','31','21','30','4E'];
const val=(k,v)=>{const h=(v||st.vals||{})[k]; if(h==null||!P[k])return null; const n=P[k][2](h); return isFinite(n)?n:null};
const LTR=s=>'\u2066'+s+'\u2069';                              // keeps the minus on the right side of the number
const fx=(n,d)=>n==null?'—':(Math.abs(n)<.05?0:n).toFixed(d);
function litres(v){ let n=val('5E',v); if(n!=null)return n; const type=(v||st.vals||{})['51']; if(type?['01','09'].indexOf(type)<0:!v&&(st.have||[]).indexOf('51')>=0)return null; const m=(v||st.vals||{})['01']; if(!m||b(m,1)&8)return null; n=val('10',v); return n==null?null:n*3600/(14.7*745) }   // from the air, right for petrol engines only

/* ---------- pretend plug, for looking around before buying one ---------- */
const FAKE=(()=>{ let t0=0,job='',jt=0,no=0,res='',clr=false; const H=n=>Math.max(0,Math.round(n)).toString(16).toUpperCase(), B=n=>H(Math.min(255,n)).padStart(2,'0'), W=n=>H(Math.min(65535,n)).padStart(4,'0');
  const V=()=>{const t=(Date.now()-t0)/1000,k=Math.max(0,Math.sin(t/9))*85,r=k?1300+k*14+Math.sin(t*2)*60:760+Math.sin(t*3)*12; return{'0C':W(r*4),'0D':B(k),'05':B(130+Math.sin(t/40)*4),'04':B(60+k),'11':B(35+k),'2F':B(140),'10':W((3+k/4)*100),'0F':B(78),'06':B(131),'07':B(150),'0B':B(35+k/2),'0E':B(150),'42':W(14100),'46':B(74),'01':clr?'00076500':'81076500','31':W(clr?0:420),'1F':W(t),'51':'01'}};
  const rp=()=>JSON.stringify({at:Date.now(),stored:clr?[]:['P0171'],pending:clr?[]:['P0420'],perm:[],frozen:clr?{}:{'02':'0171','05':'7D','0C':'0C80','0D':'00','04':'48'},vals:V(),volt:14.1,vin:'',proto:6});
  return{start(){t0=Date.now();clr=false},find:()=>'',found:()=>'{"busy":false,"list":[]}',connect(){},again(){},off(){},forget(){},bluetooth(){},focus(){},scan(){job='s';jt=Date.now();return true},clear(){job='c';jt=Date.now();return true},result:()=>res,
   state(){let p=-1;if(job){p=Math.min(99,(Date.now()-jt)/30);if(p>=99){if(job==='c')clr=true;res=rp();no++;job='';p=-1}} const v=V();return JSON.stringify({st:'on',err:'',name:'تجربة',kind:'',volt:14.1,vals:v,have:Object.keys(v),pct:p,no})}} })();
const REAL=window.DarbObd, O=()=>demo?FAKE:REAL;

/* ---------- the page ---------- */
const nav=document.createElement('button'); nav.className='nav'; nav.dataset.go='obd';
nav.innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="M3 12h4l2-5 4 11 3-8 1 2h4"/></svg>الفحص'; $('.nav[data-go="car"]').after(nav);
const sec=document.createElement('section'); sec.className='screen'; sec.id='obd';
sec.innerHTML='<div class="card ob1"><div class="tabs" id="obTabs"><button data-ob="live">القراءات</button><button data-ob="scan">فحص الأعطال</button><button data-ob="plug">القطعة</button></div><div class="who"></div></div><div id="obBody"></div>';
$('#car').after(sec);
const body=$('#obBody'), who=sec.querySelector('.who');
const pill=document.createElement('div'); pill.className='pill'; pill.id='obPill'; pill.hidden=true; pill.innerHTML='<i class="dot"></i><span></span>'; $('#netPill').before(pill); pill.onclick=()=>go('obd');
const on=()=>st.st==='on', known=()=>demo||!!st.name;
const WHAT={off:'مو متصلة',connect:'يتصل بالقطعة…',hello:'يتعرّف على القطعة…',search:'يكلّم كمبيوتر السيارة…',on:'متصلة ✓',nocar:'القطعة متصلة، والسيارة ما ترد',sleep:'السيارة طافية',wait:'يعيد المحاولة…'};
const WHY={btoff:'البلوتوث طافي، شغّله من الإعدادات.',perm:'ممشاك يحتاج إذن البلوتوث.',far:'ما قدرنا نتصل بالقطعة. تأكد إنها مركّبة ولمبتها شغّالة، وما فيه جوال ثاني متصل عليها.',lost:'انقطع الاتصال بالقطعة.',silent:'القطعة ما ترد. افصلها من السيارة ورجّعها.',notelm:'هالجهاز مو قطعة OBD من نوع ELM327.',nowifi:'ما لقينا القطعة على الواي فاي. ادخل على شبكتها أول (غالباً اسمها WiFi_OBDII).'};
const empty=(em,h,p,btn)=>`<div class="obm"><div class="em">${em}</div><h2>${h}</h2><p>${p}</p><div>${btn||''}</div></div>`;
const B=(a,t,c)=>`<button class="btn ${c||''}" data-oa="${a}">${t}</button>`;

function draw(full){
  if(S.screen!=='obd')return; if(full){tileSig='';body.scrollTop=0}
  $$('#obTabs button').forEach(x=>x.classList.toggle('on',x.dataset.ob===tab));
  who.innerHTML=demo?'<b>تجربة</b>أرقام وهمية، مو سيارتك':`<b>${esc(st.name||'ما فيه قطعة')}</b>${WHAT[st.st]||''}`;
  if(tab==='plug')return plug(full); if(tab==='scan')return scanPage(full); live() }

function hold(){                                                 // not reading: say why, and what to do
  if(!known()&&st.st!=='connect')return empty('🔌','اعرف وش تقول سيارتك','تركّب قطعة OBD صغيرة في فيش الفحص تحت الدركسون، وممشاك يعرض لك قراءات الكمبيوتر ويشرح لك الأعطال بالعربي.',B('find','ابحث عن القطعة','ac')+B('buy','وش أشتري؟')+B('demo','تجربة بدون قطعة'));
  if(st.st==='nocar'||st.st==='sleep')return empty('🔑','شغّل السويتش أو السيارة','القطعة متصلة'+(st.volt?' · البطارية '+st.volt.toFixed(1)+' فولت':'')+'، بس كمبيوتر السيارة ما يرد للحين. إذا السيارة شغّالة وما ردّت، ممكن موديلها ما يدعم OBD2 أو القطعة تقليد رديء.','');
  if(st.st==='off'||st.st==='wait')return empty('📡',st.st==='off'?'القطعة مو متصلة':'ما وصلنا للقطعة',WHY[st.err]||'تأكد إن القطعة مركّبة في السيارة.',(st.err==='btoff'?B('bt','إعدادات البلوتوث','ac'):B('again','حاول مرة ثانية','ac'))+B('plug','غيّر القطعة'));
  return empty('⏳',WHAT[st.st]||'…','أول مرة ممكن تاخذ نص دقيقة. إذا طلب منك رقم اكتب 1234 أو 0000.','') }

function live(){
  if(!on()){ const h=hold(); if(h!==tileSig){tileSig=h;body.innerHTML=h} return }
  const v=st.vals||{}, L=litres(), sp=val('0D'), have=st.have||[], list=ORDER.filter(k=>have.indexOf(k)>=0&&!(k==='59'&&have.indexOf('23')>=0));
  const sig='t'+list.join()+(L!=null);
  if(sig!==tileSig){ tileSig=sig; const big=(k,n)=>`<div class="obt big" data-k="${k}"><span>${n}</span><b class="num">—</b><div class="br"><u style="width:0"></u></div></div>`, t=(k,n)=>`<div class="obt" data-k="${k}"><span>${n}</span><b class="num">—</b></div>`;
    body.innerHTML='<div class="obg">'+big('0C','دورات المكينة')+big('0D','السرعة')+big('05','حرارة المكينة')+big('V','البطارية')+(L!=null?t('L','صرف البنزين الحين (تقريبي)'):'')+list.filter(k=>k!=='5E').map(k=>t(k,P[k][0])).join('')+'</div>'; focus() }
  const put=(k,x,u,d,cl,f)=>{const e=body.querySelector(`[data-k="${k}"]`);if(!e)return;const s=LTR(fx(x,d))+(x==null?'':'<i>'+u+'</i>'),q=e.querySelector('b');if(q._s!==s){q._s=s;q.innerHTML=s}e.classList.toggle('bad',cl===3);e.classList.toggle('warn',cl===2);if(f!=null){const b=e.querySelector('u');if(b)b.style.width=Math.max(0,Math.min(100,f)).toFixed(0)+'%'}};
  const r=val('0C'),c=val('05'); put('0C',r,'RPM',0,r>6000?2:0,r/70); put('0D',sp,'كم/س',0,0,sp/2.2); put('05',c,'°C',0,c>=115?3:c>=110?2:0,c/1.3); const vb=batt(st.volt,r); put('V',st.volt||null,'V',1,vb.s,(st.volt-10)/6*100);
  if(L!=null){ if(sp>8)put('L',L/sp*100,'لتر/100كم',1); else put('L',L,'لتر/ساعة',1) }
  list.forEach(k=>{const n=val(k);let cl=0;if((k==='07'||k==='09')&&n!=null)cl=Math.abs(n)>25?3:Math.abs(n)>12?2:0;if(k==='5C'&&n>=130)cl=3;put(k,n,P[k][1],P[k][3],cl)}) }
function focus(){ if(!O())return; O().focus(S.screen==='obd'&&tab==='live'?ORDER.concat('51').filter(k=>(st.have||[]).indexOf(k)>=0).join():'') }
function batt(v,rpm){ if(!v)return{s:0,t:'ما قدرنا نقيسها'}; if(rpm>400)return v<12.6?{s:2,t:'الشحن ضعيف، افحص الدينمو'}:v>15.2?{s:2,t:'الشحن عالي، افحص منظّم الدينمو'}:{s:0,t:'الدينمو يشحن زين'}; return v<11.8?{s:2,t:'البطارية ضعيفة'}:v<12.2?{s:1,t:'البطارية ناقصة شحن'}:{s:0,t:'البطارية زينة'} }

/* ---------- fault scan ---------- */
const SV={3:'خطير',2:'افحصها قريب',1:'بسيطة'};
function judge(r){                                               // everything that is said about the car comes from here
  const o={cards:[],checks:[],level:0,unknown:r.stored==null}; const seen={}; const add=(l,kind)=>(l||[]).forEach(c=>{if(seen[c]){if(kind==='perm')seen[c].perm=true;return}const d=darbDtc(c),x=seen[c]={c,d,kind};o.cards.push(x)});
  add(r.stored,'stored'); add(r.pending,'pending'); add(r.perm,'perm');
  o.cards.sort((a,b)=>(a.kind!=='stored')-(b.kind!=='stored')||b.d.s-a.d.s);
  o.cards.forEach(x=>{o.level=Math.max(o.level,x.kind==='stored'?x.d.s:1)});
  const v=r.vals||{}, m=v['01'], rpm=val('0C',v), t=val('05',v);
  if(m){ o.mil=b(m,0)>127; o.count=b(m,0)&127; if(o.mil)o.level=Math.max(o.level,2); if(o.count&&!(r.stored||[]).length)o.unknown=true;
    const diesel=b(m,1)&8, N=diesel?['دبة التلوث','مصفاة NOx','','ضغط التيربو','','حساس العادم','فلتر الدخان','EGR']:['دبة التلوث','سخّان الدبة','بخار البنزين','الهوا الإضافي','','حساس الأكسجين','سخّان حساس الأكسجين','EGR'];
    const left=[],all=[]; [[0,'التنتيع'],[1,'نظام البنزين'],[2,'أجزاء المكينة']].forEach(([i,n])=>{if(b(m,1)>>i&1){all.push(n);if(b(m,1)>>(i+4)&1)left.push(n)}}); N.forEach((n,i)=>{if(n&&b(m,2)>>i&1){all.push(n);if(b(m,3)>>i&1)left.push(n)}});
    if(all.length)o.checks.push([left.length?1:0,'الفحص الذاتي للسيارة',left.length?'باقي ما خلص: '+left.join('، ')+(left.length>=3?' — غالباً الأعطال انمسحت أو البطارية انفصلت قريب':''):'كامل ✓']) }
  const vb=batt(r.volt,rpm); if(r.volt){o.checks.push([vb.s,'البطارية والشحن',r.volt.toFixed(1)+' فولت · '+vb.t]); if(vb.s>1)o.level=Math.max(o.level,2)}
  if(t!=null){const s=t>=115?3:t>=110?2:0;o.checks.push([s,'حرارة المكينة',Math.round(t)+'° · '+(s===3?'عالية، وقّف وطفّ المكينة':s?'مرتفعة، راقبها':t<70?'للحين باردة':'طبيعية')]);o.level=Math.max(o.level,s)}
  ['07','09'].forEach((k,i)=>{const n=val(k,v);if(n==null||k==='09'&&v['08']==null)return;const s=Math.abs(n)>25?2:Math.abs(n)>12?1:0;o.checks.push([s,'خليط البنزين (جهة '+(i+1)+')',LTR((n>0?'+':'')+n.toFixed(0)+'%')+' · '+(!s?'طبيعي':n>0?'الكمبيوتر يزيد البنزين: ممكن تهريب هوا أو ضغط بنزين ضعيف':'الكمبيوتر ينقّص البنزين: ممكن بنزين زايد')]);if(s>1)o.level=Math.max(o.level,2)});
  const k=val('31',v); if(k!=null)o.checks.push([0,'من آخر مسح للأعطال',Math.round(k)+' كم'+(k<100?' — إذا تشتري السيارة، انتبه: انمسحت أعطالها قريب':'')]);
  return o }
function report(r){
  const o=judge(r), n=o.cards.length, s=o.level, when=new Date(r.at).toLocaleString(LOC,{weekday:'long',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
  const head=o.unknown&&!n?['❔','ما قدرنا نقرا الأعطال','كمبيوتر السيارة ما جاوب على سؤال الأعطال. شغّل المكينة وعيد الفحص.','2']:s>=3?['🛑','لا تمشي فيها كثير','فيه عطل خطير. اقرا الشرح تحت.','3']:s===2?['⚠️','تحتاج فحص قريب',n?'لقينا '+(n===1?'عطل واحد':n===2?'عطلين':n+' أعطال')+(o.mil?'، ولمبة المكينة شغّالة':''):'ما فيه أعطال مسجّلة، بس فيه قراءة مو طبيعية تحت.','2']:n?['🟡','ملاحظات بسيطة','مو مستعجلة، بس خلّها في بالك.','2']:['✅','ما فيه أعطال مسجّلة','كمبيوتر المكينة ما عنده أي عطل الحين.','0'];
  const K={stored:'',pending:'ملاحظة أولية، ما تأكد',perm:'ينمسح من نفسه بعد الإصلاح'}, f=r.frozen||{}, fz=f['02']&&[['0C','RPM'],['0D','كم/س'],['05','°']].filter(x=>f[x[0]]).map(x=>P[x[0]][0]+' '+fx(val(x[0],f),0)+' '+x[1]).join(' · ');
  return `<div class="obr s${head[3]}"><div class="em">${head[0]}</div><div><h3>${head[1]}</h3><p>${head[2]}</p><p>${when}</p></div>${on()?B('scan','افحص من جديد','ac'):''}</div>`+
   o.cards.map(x=>`<div class="obc"><div class="hd"><span class="cd">${x.c}</span><b>${esc(x.d.t)}</b>${K[x.kind]?`<span class="sv">${K[x.kind]}</span>`:''}<span class="sv s${x.d.s}">${SV[x.d.s]}</span></div><p>${esc(x.d.a)}</p>${x.d.e?`<small>${esc(x.d.e)}</small>`:''}</div>`).join('')+
   (fz?`<div class="obl"><b>وقت ما صار العطل</b><span>${fz}</span></div>`:'')+(o.checks.length?'<div class="obh">باقي الفحص</div>':'')+o.checks.map(c=>`<div class="obl"><b>${['✅','🟡','⚠️','🛑'][c[0]]} ${c[1]}</b><span>${c[2]}</span></div>`).join('')+(r.vin?`<div class="obl"><b>رقم الهيكل</b><span dir="ltr">${esc(r.vin)}</span></div>`:'')+
   `<div style="padding:14px 0">${n&&on()?B('clear','امسح الأعطال'):''}${!demo&&(S.obd.reps||[]).length>1?B('old','الفحوصات السابقة'):''}</div><p style="color:var(--mt);font-size:13px;line-height:1.7;padding-bottom:10px">الفحص يقرا كمبيوتر المكينة والقير حسب نظام OBD2. الفرامل (ABS) والإيرباق غالباً تحتاج جهاز الوكالة.</p>` }
function scanPage(full){
  if(on()&&st.pct>=0||wait){ if(!body.querySelector('.bar'))body.innerHTML=empty('🔍',wait==='clear'?'يمسح الأعطال…':'يفحص السيارة…','<span class="bar" style="display:block;margin:12px auto"><i></i></span>لا تفصل القطعة'); body.querySelector('.bar i').style.width=Math.max(3,st.pct)+'%'; tileSig=''; return }
  const h=rep==='list'?'<div class="obh">الفحوصات السابقة</div>'+(S.obd.reps||[]).map((r,i)=>{const o=judge(r);return `<button class="item" data-rep="${i}"><span class="ic">${o.unknown&&!o.cards.length?'❔':['✅','🟡','⚠️','🛑'][o.level]}</span><span class="tx"><b>${o.cards.length?o.cards.map(c=>c.c).join('، '):o.unknown?'ما انقرت الأعطال':'ما فيه أعطال'}</b><small>${new Date(r.at).toLocaleString(LOC,{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})}</small></span></button>`}).join('')
   :rep?report(rep):on()?empty('🔍','افحص سيارتك','يقرا الأعطال المسجّلة ويشرحها لك، ويشيّك على البطارية والحرارة والبنزين. ياخذ أقل من دقيقة.',B('scan','ابدأ الفحص','ac')+(!demo&&(S.obd.reps||[]).length?B('old','الفحوصات السابقة'):'')):null;
  const x=h===null?hold()+(!demo&&(S.obd.reps||[]).length?'<div style="text-align:center;margin-top:-60px;position:relative">'+B('old','الفحوصات السابقة')+'</div>':''):h; if(x!==tileSig){tileSig=x;body.innerHTML=x} }
function done(){                                                 // the plug side has finished a scan or a clear
  const was=wait; wait=''; const r=J(O().result(),null); if(!r)return;
  if(r.clear){ toast(r.clear==='engine'?'طفّ المكينة وخلّ السويتش شغّال، وبعدها امسح':'السيارة رفضت المسح. طفّ المكينة وخلّ السويتش شغّال وجرّب'); return }
  rep=r; if(!demo){S.obd.reps=[r].concat(S.obd.reps||[]).slice(0,10);save()} const o=judge(r); if(was==='clear')toast((r.stored||[]).length?'رجع العطل على طول، يعني لازم يتصلّح':'انمسحت الأعطال ✓'); else say(o.unknown&&!o.cards.length?'ما قدرنا نقرا الأعطال':o.level>=3?'انتبه، فيه عطل خطير':o.cards.length?'لقينا '+(o.cards.length===1?'عطل واحد':o.cards.length===2?'عطلين':o.cards.length+' أعطال'):'ما فيه أعطال مسجّلة') }

/* ---------- the plug ---------- */
const LIKE=/obd|elm|v-?link|vgate|icar|veepeak|konnwei|carista|scan|viecar|kw9/i;
const BUY=`<div class="obh">وش أشتري؟</div><div class="obc"><p><b>اطلب «OBD2 ELM327 بلوتوث» من ماركة معروفة</b> مثل Vgate iCar أو Veepeak. البلوتوث أفضل من الواي فاي، لأن الواي فاي يشغل شبكة الجهاز.</p><p>ابعد عن أرخص القطع اللي بدون ماركة: كثير منها تقليد وما ترد على كل السيارات.</p><p>السيارات من 2008 وطالع أغلبها تدعم OBD2. الفيش يكون تحت الدركسون، له 16 سن.</p><p>إذا بتوقّف السيارة أيام، افصل القطعة عشان ما تسحب من البطارية.</p></div>`;
function plug(full){
  const f=REAL?J(REAL.found(),{list:[]}):{list:[]}; if(!f.busy)finding=false; const l=(f.list||[]).slice().sort((a,b)=>LIKE.test(b.n||'')-LIKE.test(a.n||'')||(b.p?1:0)-(a.p?1:0)||(b.n?1:0)-(a.n?1:0)).filter(x=>x.n||x.p);
  const h=(known()&&!demo?`<div class="obr s${on()?0:2}"><div class="em">🔌</div><div><h3>${esc(st.name)}</h3><p>${WHAT[st.st]||''}${st.err&&!on()?' · '+(WHY[st.err]||''):''}${st.ver?' · <span dir="ltr">'+esc(st.ver)+'</span>':''}</p></div>${st.st==='off'?B('again','اتصل','ac'):B('off','افصل')}${B('forget','انسها')}</div>`:'')+
   `<div style="margin:4px 0 8px">${B('find',f.busy?'يبحث…':'ابحث بالبلوتوث','ac')} ${B('wifi','قطعة واي فاي')} ${demo?B('nodemo','اطلع من التجربة'):B('demo','تجربة بدون قطعة')}</div>`+
   (plug.msg?`<div class="obr s2"><div class="em">ℹ️</div><div><p>${plug.msg}</p></div>${plug.bt?B('bt','إعدادات البلوتوث'):''}</div>`:'')+
   l.map(x=>`<button class="item" data-dev="${esc(x.a)}" data-kind="${x.k}" data-name="${esc(x.n||x.a)}"><span class="ic">${LIKE.test(x.n||'')?'🔌':'📶'}</span><span class="tx"><b>${esc(x.n||x.a)}</b><small>${LIKE.test(x.n||'')?'غالباً هذي القطعة':x.p?'مقترن من قبل':'جهاز بلوتوث'}</small></span></button>`).join('')+BUY;
  if(h!==tileSig){tileSig=h;const y=body.scrollTop;body.innerHTML=h;body.scrollTop=y} }
function find(){ tab='plug'; plug.msg=''; plug.bt=false; if(!REAL){plug.msg='البحث يشتغل من التطبيق على الجهاز بس.';draw(true);return}
  const r=REAL.find(); finding=!r; const inCar=window.DarbAuto&&DarbAuto.car(); if(r==='perm')plug.msg=inCar?'افتح «ممشاك أوتو» من الجوال واسمح بالبلوتوث، وبعدها اضغط «ابحث» مرة ثانية.':'اسمح بالإذن اللي طلع لك، وبعدها اضغط «ابحث» مرة ثانية.'; else if(r==='btoff'){plug.msg=inCar?'شغّل بلوتوث الجوال، وبعدها اضغط «ابحث» مرة ثانية.':'شغّل البلوتوث، وبعدها اضغط «ابحث» مرة ثانية.';plug.bt=!inCar} else if(r==='nobt')plug.msg='هالجهاز ما فيه بلوتوث. جرّب قطعة واي فاي.'; else if(r)plug.msg='ما قدرنا نبحث. جرّب مرة ثانية.'; draw(true) }
const setDemo=v=>{demo=v;rep=null;wait='';seenNo=-1;if(v)FAKE.start();warned={}};
body.addEventListener('click',e=>{ const q=e.target.closest('[data-oa],[data-dev],[data-rep]'); if(!q)return; const d=q.dataset, a=d.oa;
  if(d.rep!=null){rep=S.obd.reps[+d.rep];draw(true)}
  else if(d.dev){ setDemo(false); REAL.connect(d.kind,d.dev,d.name); tab='live'; toast('يتصل بـ '+d.name); poll(); draw(true) }
  else if(a==='find'){ if(!finding){setDemo(false);find()} } else if(a==='buy'||a==='plug'){tab='plug';draw(true)}
  else if(a==='demo'){setDemo(true);tab='live';poll();draw(true)} else if(a==='nodemo'){setDemo(false);poll();draw(true)}
  else if(a==='wifi'){ if(!REAL){toast('من التطبيق على الجهاز بس');return} setDemo(false); REAL.connect('wifi','wifi','قطعة واي فاي'); plug.msg='ادخل على شبكة القطعة من إعدادات الواي فاي (غالباً WiFi_OBDII)، وممشاك يتصل من نفسه.'; poll(); draw(true) }
  else if(a==='bt')REAL.bluetooth(); else if(a==='again'){REAL.again();poll()} else if(a==='off')REAL.off(); else if(a==='forget'){REAL.forget();poll();draw(true)}
  else if(a==='old'){rep='list';draw(true)}
  else if(a==='scan'){ if(O().scan()){wait='scan';rep=null;draw(true)}else toast('السيارة مو متصلة') }
  else if(a==='clear'){ if(Date.now()-confirm>6000){confirm=Date.now();q.textContent='متأكد؟ اضغط مرة ثانية';q.classList.add('ac');toast('المسح يطفّي اللمبة وما يصلّح العطل. صوّر الكود أول');return} confirm=0; const r=val('0C'); if(!demo&&r>0){toast('طفّ المكينة وخلّ السويتش شغّال، وبعدها امسح');return} if(O().clear()){wait='clear';draw(true)}else toast('السيارة مو متصلة') } });
$('#obTabs').addEventListener('click',e=>{const x=e.target.closest('[data-ob]');if(x){tab=x.dataset.ob;if(rep==='list')rep=null;draw(true);focus()}});

/* ---------- always: warnings, small numbers on other screens ---------- */
let warned={}, touched=Date.now();                     // left open with the engine off: stop asking, the car must be able to sleep
document.addEventListener('click',()=>{touched=Date.now()},true);
function watch(){                                                // only from the real car, never from the pretend one
  if(demo||!on())return; const n=Date.now(), c=val('05'), r=val('0C'), m=(st.vals||{})['01'], once=(k,ms)=>{if(warned[k]&&n-warned[k]<ms)return false;warned[k]=n;return true};
  watch.hot=c>=115?(watch.hot||0)+1:0; if(watch.hot>=3&&once('hot',120000))alertMsg('انتبه، حرارة المكينة '+Math.round(c)+' درجة. وقّف في مكان آمن','🌡️',true);
  watch.low=st.volt>9&&st.volt<12.2&&r>900?(watch.low||0)+1:0; if(watch.low>=30&&once('low',1800000))alertMsg('الدينمو ما يشحن البطارية زين','🔋',true);
  if(m){ const mil=b(m,0)>127; if(mil&&S.obd.mil===false&&once('mil',600000))alertMsg('سجّلت السيارة عطل جديد. افتح «الفحص»','🔧'); if(S.obd.mil!==mil){S.obd.mil=mil;save()} } }
function poll(){
  const o=O(); if(!o){st={st:'off'};draw();return}
  st=J(o.state((S.screen==='obd'||driveOn)&&(val('0C')>0||Date.now()-touched<300000)),{st:'off'});
  if(seenNo<0)seenNo=st.no; else if(st.no!==seenNo){seenNo=st.no;done();tileSig=''} else if(wait&&(!on()||st.pct<0)){ if(++watchT>4){wait='';watchT=0;toast('ما كمل الفحص، جرّب مرة ثانية')} } else watchT=0;
  pill.hidden=demo||!st.name||st.st==='off'; if(!pill.hidden){pill.querySelector('.dot').className='dot '+(on()?'ok':st.st==='wait'?'bad':'warn');const c=val('05');pill.querySelector('span').textContent=on()?(c!=null?Math.round(c)+'°':'السيارة'):'OBD'}
  const D=$('#dvObd'); if(D){const x=!demo&&on();D.hidden=!x;if(x)D.textContent=fx(val('0C'),0)+' RPM · '+fx(val('05'),0)+'° · '+(st.volt?st.volt.toFixed(1)+' V':'')}
  watch(); draw() }
const dv=document.createElement('div'); dv.className='dunit num'; dv.id='dvObd'; dv.dir='ltr'; dv.hidden=true; $('.dmid .dunit').after(dv);
let n0=0; setInterval(()=>{ n0++; if(PAUSED||window.CAMON)return; if(S.screen==='obd'||wait||n0%3===0)poll() },500);
nav.addEventListener('click',()=>{ if(rep==='list')rep=null; setTimeout(()=>{poll();draw(true);focus()},30) });
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&g.dataset.go!=='obd'){focus();if(demo)setDemo(false)}});
const back=window.onAndroidBack; window.onAndroidBack=()=>{ if(S.screen==='obd'&&!$('.ov.on')&&!driveOn&&!$('#cityOv.on')&&!$('#rc.on')){ if(rep){rep=null;draw(true);return true} if(tab!=='live'){tab='live';draw(true);focus();return true} } return back() };
if(S.screen==='obd')go('obd'); poll();
window.darbObd={judge,report,get st(){return st},poll};
})();
