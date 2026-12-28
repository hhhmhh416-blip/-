/* Quran: 114 surahs by many reciters (from the internet, or downloaded for driving without it) and the Quran radio stations of the Arab countries. */
(()=>{
"use strict";
const Q=window.DarbQ, N=window.DarbNet, J=(s,d)=>{try{return JSON.parse(s)}catch(e){return d}};
let D=null, tab='rec', rec=null, st={}, dl={}, mine=new Set(), had='', playing=null, dlSig='';
S.q=S.q||{};                                                   // what was heard last: {r:[id,…], n, pos} or {u:url}
const css=document.createElement('style'); css.textContent=`
#qHead{flex:none}
#qHead .bk{display:flex;align-items:center;margin-bottom:8px}
#qHead .bk b{flex:1;font-size:16px;margin:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#qHead .bk .btn+.btn{margin-inline-start:6px}
#qList h4{font-size:13px;color:var(--ac);margin:12px 4px 6px}
#qList h4:first-child{margin-top:0}
#qList .item .tx{flex:1;min-width:0}
#qList .dl{min-width:52px;height:44px;border-radius:12px;color:var(--mt);font-size:18px;display:grid;place-items:center;flex:none}
#quran .art{font-size:60px}
`; document.head.appendChild(css);
/* in a browser (no Android) the same things with <audio> */
const aud=document.createElement('audio'); let W={kind:''};
const A=Q||{ surah(r,b,n,ms){W={kind:'s',rec:r,base:b,num:n};aud.src=b+String(n).padStart(3,'0')+'.mp3';aud.play().catch(()=>{});if(ms)aud.currentTime=ms/1000}, radio(u){W={kind:'r',url:u};aud.src=u;aud.play().catch(()=>{})},
  toggle(){aud.paused?aud.play().catch(()=>{}):aud.pause()}, seek(ms){aud.currentTime=ms/1000}, repeat(v){W.rep=v;aud.loop=v}, volume(v){aud.volume=v}, stop(){aud.pause()},
  state(){return JSON.stringify({kind:W.kind,rec:W.rec,num:W.num,url:W.url,on:!aud.paused,wait:false,pos:aud.currentTime*1000,dur:(isFinite(aud.duration)?aud.duration:0)*1000,err:''})} };
if(!Q)aud.onended=()=>{ if(W.kind==='s'&&W.num<114)A.surah(W.rec,W.base,W.num+1,0) };
const nz=s=>s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const recOf=id=>D.rec.find(r=>String(r[0])===String(id)), stOf=u=>D.st.find(s=>s[1]===u), rn=r=>r[1]+(r[2]?' · '+r[2]:'');
const mode=()=>st.kind||(S.q.u?'r':S.q.r?'s':'');
const ERR={net:'ما فيه إنترنت',play:'ما قدرنا نشغّلها، جرّب غيرها',slow:'النت بطيء، ما وصل الصوت',cut:'انقطع البث'};

function playSurah(r,n,pos){ S.q={r:r[0],n}; save(); A.repeat(!!S.qRep); A.surah(String(r[0]),r[3],n,pos||0); soon() }
function playRadio(s){ S.q={u:s[1]}; save(); A.radio(s[1]); soon() }
function toggle(){ if(st.kind){A.toggle();soon();return} const l=S.q; if(!D)return; if(l.u&&stOf(l.u))playRadio(stOf(l.u)); else if(l.r&&recOf(l.r))playSurah(recOf(l.r),l.n||1,l.pos); else go('quran') }
function next(d){ if(!D)return; if(mode()==='r'){ const i=D.st.findIndex(s=>s[1]===(st.url||S.q.u)); playRadio(D.st[(i+d+D.st.length)%D.st.length]) }
  else { const r=recOf(st.rec||S.q.r); if(!r){go('quran');return} playSurah(r,((st.num||S.q.n||1)-1+d+114)%114+1) } }
document.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)b.dataset.m==='toggle'?toggle():next(b.dataset.m==='next'?1:-1)});
$('#mBarWrap').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(st.dur){A.seek(Math.round((1-(e.clientX-r.left)/r.width)*st.dur));soon()}};   // right to left
$('#repBtn').onclick=()=>{S.qRep=!S.qRep;save();A.repeat(S.qRep);repUI();toast(S.qRep?'يكرّر السورة':'يكمّل السور بالترتيب')};
const repUI=()=>{$('#repBtn').style.color=S.qRep?'var(--ac)':''}; repUI();
$('#hTitle').closest('.card').querySelector('.row').onclick=()=>go('quran');

function titles(){ const l=st.kind?st:S.q.u?{kind:'r',url:S.q.u}:S.q.r?{kind:'s',rec:S.q.r,num:S.q.n}:{}; if(!D||!l.kind)return['القرآن الكريم','اختر القارئ والسورة'];
  if(l.kind==='r'){const s=stOf(l.url);return s?[s[0],s[2]]:['إذاعة','']} const r=recOf(l.rec); return['سورة '+D.suar[l.num-1],r?rn(r):''] }
function poll(){
  if(PAUSED)return; st=J(A.state(),{}); const t=titles(), sub=st.err?ERR[st.err]||'صار خطأ':st.wait?'يحمّل…':t[1], sig=t[0]+sub;
  if(sig!==had){had=sig; $('#hTitle').textContent=$('#mTitle').textContent=$('#dvSong').textContent=t[0]; $('#hArtist').textContent=$('#mArtist').textContent=sub; mark()}
  if(!!st.on!==playing){playing=!!st.on;$$('svg.pp').forEach(s=>s.innerHTML=playing?'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>')}
  if(st.kind==='s'){ if(st.num!==S.q.n||Math.abs((S.q.pos||0)-st.pos)>10000){S.q.n=st.num;S.q.pos=st.pos;save()} }
  if(S.screen==='quran'){ $('#mPos').textContent=st.kind==='s'?fmtMs(st.pos):''; $('#mDur').textContent=st.kind==='s'?fmtMs(st.dur):st.kind==='r'?'مباشر':''; $('#mBar').style.width=(st.dur?Math.min(100,st.pos/st.dur*100):0)+'%'; if(rec&&tab==='rec')dlUI() } }
const soon=()=>{setTimeout(poll,150);setTimeout(poll,600)};
setInterval(poll,1000);

/* ---------- lists ---------- */
function mark(){ if(!D)return; $$('#qList .item').forEach(b=>{const d=b.dataset; b.classList.toggle('on',d.u!=null?st.kind==='r'&&D.st[+d.u][1]===st.url:d.n!=null?st.kind==='s'&&rec&&String(rec[0])===String(st.rec)&&+d.n===st.num:st.kind==='s'&&D.rec[+d.r][0]==st.rec)}) }
async function render(){
  const L=$('#qList'),H=$('#qHead'); if(!D){ try{D=await (await fetch('quran.json')).json()}catch(e){L.innerHTML='<div class="empty">ما انفتحت القائمة</div>';return} had='' }
  const q=nz($('#qQ').value.trim()); H.innerHTML='';
  $('#qQ').placeholder=tab==='radio'?'ابحث عن إذاعة أو دولة…':rec?'ابحث عن سورة…':'ابحث عن قارئ…';
  if(tab==='radio'){ let c=''; L.innerHTML=(N&&!N.online()?'<div class="empty" style="padding:10px">الإذاعات تحتاج إنترنت</div>':'')+(D.st.map((s,i)=>{ if(q&&nz(s[0]+' '+s[2]).indexOf(q)<0)return''; const h=s[2]!==c?`<h4>${esc(s[2])}</h4>`:''; c=s[2];
      return h+`<button class="item" data-u="${i}"><span class="ic">📻</span><span class="tx"><b>${esc(s[0])}</b><small>${esc(s[2])}</small></span></button>`}).join('')||'<div class="empty">ما فيه نتايج</div>'); mark(); return }
  if(!rec){ const off=N?J(N.recs(),[]):[], row=(r,i)=>`<button class="item" data-r="${i}"><span class="ic">${off.indexOf(String(r[0]))>=0?'⬇️':esc(r[1].charAt(0))}</span><span class="tx"><b>${esc(r[1])}</b><small>${esc(r[2]||'حفص عن عاصم')}${off.indexOf(String(r[0]))>=0?' · منزّل منه':''}</small></span></button>`;
    const all=D.rec.map((r,i)=>[r,i]).filter(([r])=>!q||nz(r[1]+' '+r[2]).indexOf(q)>=0); if(!q)all.sort((a,b)=>(off.indexOf(String(b[0][0]))>=0)-(off.indexOf(String(a[0][0]))>=0)||a[1]-b[1]);
    L.innerHTML=all.map(([r,i])=>row(r,i)).join('')||'<div class="empty">ما فيه نتايج</div>'; mark(); return }
  mine=new Set(N?J(N.surahs(String(rec[0])),[]):[]); dlSig='';
  H.innerHTML='<div class="bk"><button class="btn sm" data-h="back">رجوع</button><b></b>'+(N?'<button class="btn sm" data-h="all"></button>':'')+'</div>'; H.querySelector('b').textContent=rn(rec);
  L.innerHTML=D.suar.map((s,i)=>q&&nz(s).indexOf(q)<0&&String(i+1)!==q?'':`<div class="item" data-n="${i+1}"><span class="ic num">${i+1}</span><span class="tx"><b>${esc(s)}</b></span>${N?`<button class="dl" data-d="${i+1}"></button>`:''}</div>`).join('')||'<div class="empty">ما فيه نتايج</div>'; mark(); dlUI() }
/* ---------- downloads of the open reciter ---------- */
function dlUI(){ if(!N||!rec||!D)return; dl=J(N.state(),{q:[],err:{}}); const id=String(rec[0]), sig=dl.now+'|'+dl.q.length+'|'+Object.keys(dl.err).length+'|'+(dl.now.indexOf(id+'_')===0?Math.floor(dl.got/(dl.total||1)*20):''); if(sig===dlSig)return; dlSig=sig;
  mine=new Set(J(N.surahs(id),[])); const w=new Set(dl.q); let busy=dl.now.indexOf(id+'_')===0;
  $$('#qList .dl').forEach(b=>{const n=+b.dataset.d,k=id+'_'+n; if(w.has(k))busy=true; b.textContent=mine.has(n)?'✅':dl.now===k?(dl.total?Math.floor(dl.got/dl.total*100)+'٪':'…'):w.has(k)?'⏳':dl.err[k]?'⚠️':'⬇️'});
  const a=$('#qHead [data-h=all]'); if(a)a.textContent=busy?'إيقاف التنزيل ('+mine.size+'/114)':mine.size===114?'حذف المصحف':'نزّل المصحف كامل'+(mine.size?' ('+mine.size+'/114)':'') }
const getList=a=>{ if(!N.online()){toast('شبّك الإنترنت أول');return} if(N.free()<3e8){toast('المساحة ما تكفي');return} N.getSurah(String(rec[0]),rec[3],a.join(',')); dlSig=''; dlUI() };
$('#qHead').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return; if(b.dataset.h==='back'){rec=null;$('#qQ').value='';render();return}
  const id=String(rec[0]), t=b.textContent; if(t.indexOf('إيقاف')===0){N.cancel('');dlSig='';setTimeout(dlUI,400)} else if(t.indexOf('حذف')===0){b.textContent='متأكد؟ احذف'} else if(t.indexOf('متأكد')===0){N.dropSurah(id,0);dlSig='';dlUI()}
  else { const a=[];for(let i=1;i<=114;i++)if(!mine.has(i))a.push(i);getList(a);toast('ينزّل سورة سورة، خلّ النت شابك') } });
$('#qList').addEventListener('click',e=>{ const d=e.target.closest('[data-d]'); if(d){const n=+d.dataset.d,k=rec[0]+'_'+n; if(mine.has(n)){ if(d.textContent!=='حذف؟'){d.textContent='حذف؟';return} N.dropSurah(String(rec[0]),n);dlSig='';dlUI() } else if(dl.now===k||dl.q.indexOf(k)>=0){N.cancel(k);dlSig='';setTimeout(dlUI,300)} else getList([n]); return}
  const b=e.target.closest('.item'); if(!b)return; const x=b.dataset; if(x.u!=null)playRadio(D.st[+x.u]); else if(x.n!=null)playSurah(rec,+x.n); else if(x.r!=null){rec=D.rec[+x.r];$('#qQ').value='';$('#qList').scrollTop=0;render()} });
let qt=0; $('#qQ').oninput=()=>{clearTimeout(qt);qt=setTimeout(render,200)};
$$('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$('#qQ').value='';$('#qList').scrollTop=0;render()});
const back=window.onAndroidBack; window.onAndroidBack=()=>{ if(S.screen==='quran'&&rec&&tab==='rec'&&!$('.ov.on')&&!driveOn&&!$('#cityOv.on')){rec=null;render();return true} return back() };
window.QURAN={render,toggle,next,duck(on){A.volume(on?.2:1)},get state(){return st}};
fetch('quran.json').then(r=>r.json()).then(d=>{D=d;had='';poll();if(S.screen==='quran')render()}).catch(()=>{});
})();
