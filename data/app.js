// דף נתונים פנימי. הקוד גלוי, הנתונים לא: הם מגיעים מהסקריפט בגוגל רק עם הקוד שבסוף הקישור (אחרי הסימן #).
"use strict";
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const svg=(p,f)=>`<svg viewBox="0 0 24 24" aria-hidden="true" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${p}</svg>`;
const P=on=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"${on?' class="on"':''}><circle cx="12" cy="7" r="4.6"/><path d="M3.5 22c0-5.2 3.7-8.6 8.5-8.6s8.5 3.4 8.5 8.6z"/></svg>`;
const I={eye:svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),pen:svg('<path d="M4 20l1-5L16 4l4 4L9 19z"/>'),man:P(),ok:svg('<circle cx="12" cy="12" r="9.5"/><path d="M7.5 12.5l3 3 6-7"/>')};
const N={instagram:['אינסטגרם',svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".6"/>')],
tiktok:['טיקטוק',svg('<path d="M16.6 3c.4 2.2 1.9 3.8 4.1 4v3.1a7.6 7.6 0 0 1-4-1.2v6.5a6.1 6.1 0 1 1-6.1-6.1c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 2 2.8V3h3Z"/>',1)],
youtube:['יוטיוב',svg('<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8ZM10 15V9l5.2 3L10 15Z"/>',1)],
facebook:['פייסבוק',svg('<path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"/>',1)],
whatsapp:['וואטסאפ',svg('<path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm5.6 13.7c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-3.8-1-3.2-1.4-5.2-4.6-5.4-4.8-.2-.2-1.3-1.7-1.3-3.3 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.8 1.1c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.3Z"/>',1)],
threads:['Threads',svg('<path d="M17.3 8.4C16.4 5.6 14.4 4 11.8 4 8 4 5.6 7 5.6 12s2.4 8 6.2 8c3 0 5.3-1.7 5.3-4.4 0-2.3-1.8-3.7-4.6-3.7-2.1 0-3.4 1-3.4 2.4 0 1.3 1.1 2.1 2.6 2.1 2.6 0 3.7-2 3.7-5"/>')],
ambassador:['חבר מביא חבר',svg('<circle cx="8" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2 20c0-4 2.5-6 6-6s6 2 6 6M15 14.5c4 0 6.500 2 6.500 5"/>')],
other:['לא ידוע',svg('<path d="M8.500 9a3.600 3.600 0 1 1 5.200 3.200c-1.200.7-1.700 1.300-1.700 2.800M12 19.200v.1"/>')]};
const nm=k=>(N[k]||N.other)[0],ic=k=>`<span class="ic">${(N[k]||N.other)[1]}</span>`;
const MO=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const WD=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'],WS=["א'","ב'","ג'","ד'","ה'","ו'","ש'"],wday=d=>new Date(d+'T12:00:00Z').getUTCDay(),dm=d=>+d.slice(8)+'.'+ +d.slice(5,7);
const SG=['','מוקדם לדעת','סימן ראשון','מוכח'],sg=n=>`<span class="sg" role="img" aria-label="${SG[n]}">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</span>`;
const tip=(n,t,a)=>`<details><summary>${sg(n)}${t}</summary><p>${a}</p></details>`;
const mx=a=>Math.max(1,...a),sum=a=>a.reduce((x,y)=>x+y,0);
// exact Fisher test, two sided: is one network really different, or is it luck?
const lf=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s},ch=(n,k)=>lf(n)-lf(k)-lf(n-k);
const fisher=(a,n,b,m)=>{const K=a+b,p=x=>Math.exp(ch(n,x)+ch(m,K-x)-ch(n+m,K)),o=p(a);let s=0;for(let x=Math.max(0,K-m);x<=Math.min(n,K);x++)if(p(x)<=o*1.000001)s+=p(x);return s};
const known=d=>d.src.filter(s=>s[0]!=='other');
function best(d){const c=known(d).filter(s=>s[1]>=15&&s[2]>1).sort((a,b)=>b[2]/b[1]-a[2]/a[1])[0];if(!c)return null;const rv=d.visits-c[1],rl=d.leads-c[2];if(rv<1||rl<0||c[2]/c[1]<=rl/rv)return null;const p=fisher(c[2],c[1],rl,rv);return{k:c[0],v:c[1],l:c[2],n:p<.05/known(d).length&&c[1]>=30?3:p<.2?2:1}}
function now(d){const mv=mx([d.visits]),b=best(d),dv=d.days.map(x=>x[1]),m=mx(dv),hot=[...d.days].sort((x,y)=>y[1]-x[1]).slice(0,Math.max(1,Math.round(d.days.length*.28))),hs=new Set(hot.map(x=>x[0])),sh=d.visits?Math.round(sum(hot.map(x=>x[1]))/d.visits*100):0;
const F=[['נכנסו',d.visits,I.eye,'#9cc4ff'],['התחילו טופס',d.starts,I.pen,'#cfe2ff'],['השאירו פרטים',d.leads,I.man,'#ffffff'],['הצטרפו',d.joined,I.ok,'#ff6b55']];
return`<div class="g"><section class="c s7"><h2>מכניסה ועד הצטרפות</h2><ol id="fun">${F.map(f=>f[1]==null?`<li class="q"><span class="num">בקרוב</span><div class="bar"></div>${f[2]}<small>${f[0]}</small></li>`:`<li style="--h:${Math.min(1,f[1]/mv)};--k:${f[3]}"><span class="num">${f[1]}</span><div class="bar"></div>${f[2]}<small>${f[0]}</small></li>`).join('')}</ol>
${d.starts>=20&&d.leads/d.starts<.5?tip(3,'רוב מי שמתחיל טופס לא שולח','מה עושים: ממלאים את הטופס מהטלפון ובודקים איפה נתקעים.'):''}</section>
<section class="c s5"><h2>הרשת הבולטת בלידים</h2>${b?`<div class="topn">${ic(b.k)}<div><div class="num">${b.l}</div><small>לידים מ-${b.v} כניסות</small></div></div>${b.v<=70?`<div class="dots">${Array.from({length:b.v},(_,i)=>P(i<b.l)).join('')}</div>`:''}${tip(b.n,nm(b.k)+' מביא יותר לידים לכניסה','מה עושים: מעלים שם עוד סרטון חזק השבוע.')}`:'<p class="none">עוד אין רשת שבולטת.</p>'}</section>
<section class="c"><h2>כניסות בכל יום <span class="key"><span><i></i>כניסות</span><span style="color:var(--tom)">${I.man}לידים</span></span></h2><ol id="days" class="${d.days.length>14?'m':''}">${d.days.map(x=>{const w=wday(x[0]);return`<li class="${hs.has(x[0])?'hot':''}${w===6?' sat':''}" style="--h:${x[1]/m}"><span class="ld" aria-label="${x[2]} לידים">${x[2]>4?`<b>${x[2]}</b>`+P():Array(x[2]).fill(P()).join('')}</span><span class="num">${x[1]}</span><div class="bar"></div>${d.days.length<=14?`<b class="lg">${WD[w]}</b>`:`<b class="lg">${WS[w]}</b>`}<b class="sh">${WS[w]}</b><small>${+x[0].slice(8)}${d.days.length<=14?`<span class="dm">.${+x[0].slice(5,7)}</span>`:''}</small></li>`}).join('')}</ol>
${d.visits>=50?tip(3,`${hot.length} ימים הביאו ${sh}% מהכניסות`,'מה עושים: בודקים מה פרסמתם בימים הלבנים וחוזרים על הסגנון.'):''}</section></div>`}
function net(d){const S=d.src,mv=mx(S.map(s=>s[1])),ml=mx(S.map(s=>s[2])),b=best(d),tr=sum(d.posts.map(p=>p[1])),mp=mx(d.posts.map(p=>p[1]));
return`<div class="g" style="align-items:start"><section class="c s7"><h2>מי מביא קהל, ומי מביא לידים</h2><div class="nh"><span>כניסות</span><span></span><span>לידים</span></div><ul id="net">${S.map(s=>`<li><div class="vis" style="--h:${s[1]/mv}"><i></i><span class="num">${s[1]}</span></div><div class="mid">${ic(s[0])}${nm(s[0])}</div><div class="lds" style="--h:${s[2]/ml}">${ml>10?'<i></i>':`<span class="r">${Array(s[2]).fill(P()).join('')}</span>`}<span class="num">${s[2]}</span></div></li>`).join('')}</ul>
${b?tip(b.n,nm(b.k)+' חזק בלידים','מה עושים: בודקים מה אומרים שם בסוף הסרטון, ואומרים אותו דבר גם בשאר הרשתות.'):''}</section>
<section class="c s5"><h2>הפוסטים שהביאו כניסות</h2>${d.posts.length?`<ul class="hb">${d.posts.slice(0,8).map(p=>`<li style="--h:${p[1]/mp}"><span><bdi>${esc(p[0])}</bdi></span><i></i><span class="num">${p[1]}</span></li>`).join('')}</ul>`:`<div class="post"><img src="flex.webp" alt="עגבניית השרירים"><div><div class="num">0</div><b>פוסטים מסומנים</b><br><a class="btn" target="_blank" rel="noopener" href="https://achya-ben-harush.com/postlink/">ליצור קישור</a></div></div>`}
${tip(3,`${tr} מתוך ${d.visits} כניסות הגיעו מפוסט מסומן`,'מה עושים: יוצרים קישור לכל פוסט לפני שמפרסמים.')}</section></div>`}
function time(){const t=D.timing,m=mx(t.wd),top=[0,1,2,3,4,5,6].sort((a,b)=>t.wd[b]-t.wd[a]),g=mx(t.grid.flat()),big=mx([t.sat,t.eve]),r=x=>Math.max(54,150*Math.sqrt(x/big)),st=t.satN>=4&&t.sat>t.eve*1.5?2:1;
return`<div class="g"><section class="c s7"><h2>כניסות ביום ממוצע</h2><ol class="wd">${t.wd.map((v,i)=>`<li class="${top.indexOf(i)<2?'hot':''}" style="--h:${v/m}"><span class="num">${Math.round(v)}</span><div class="bar"></div><b>${WD[i]}</b></li>`).join('')}</ol>${tip(1,`${WD[top[0]]} ו${WD[top[1]]} חזקים, ${WD[top[6]]} חלש`,'מה עושים: את הסרטון המרכזי של השבוע מפרסמים ביום חזק, ובודקים אם זה חוזר.')}</section>
<section class="c s5"><h2>ערב מוצ"ש מול ערב רגיל</h2><div class="cir"><div><i style="width:${r(t.sat)}px;height:${r(t.sat)}px;background:#fff">${Math.round(t.sat)}</i>מוצ"ש</div><div><i style="width:${r(t.eve)}px;height:${r(t.eve)}px;background:var(--sky)">${Math.round(t.eve)}</i>ערב רגיל</div></div>${tip(st,t.sat>t.eve*1.5?'מוצ"ש נראה חזק':'אין עדיין הבדל ברור',`כניסות מ-18:00 עד חצות, לפי ${t.satN} מוצ"שים: ${t.satV.join(', ')}. מה עושים: מפרסמים סרטון חזק במוצ"ש הקרוב ומשווים.`)}</section>
<section class="c"><h2>מתי נכנסים</h2><div id="pc"><span></span>${['0-4','4-8','8-12','12-16','16-20','20-24'].map(h=>`<small><bdi dir="ltr">${h}</bdi></small>`).join('')}${t.grid.map((row,i)=>`<b>${WD[i]}</b>`+row.map(v=>`<span class="o${v>=g*.7?' hot':''}" style="--h:${Math.sqrt(v/g)}" role="img" aria-label="${v.toFixed(1)} כניסות בממוצע"><i></i></span>`).join('')).join('')}</div>${tip(1,'עיגול גדול = יותר כניסות',`ממוצע לפי הנתונים מ-${dm(t.from)} עד ${dm(t.to)}.`)}</section></div>`}
function sale(d){const L=d.lost||[],J=d.joinedBy||[],S=d.stages||[],C=D.closings||[],mc=mx(C.map(x=>x[1])),ms=mx(S.map(x=>x[1])),ml=mx(L.map(x=>x[1]));
return`<div class="g">${D.demoSales?'<p class="demo">לדוגמה בלבד, עד שהדף יחובר לפיירברי</p>':''}${S.length?`<section class="c"><h2>איפה עומדים הלידים מהתקופה${d.fbLeads!=null?`<span class="key">${d.fbLeads} לידים בפיירברי</span>`:''}</h2><ol class="wd" style="grid-template-columns:repeat(${S.length},minmax(0,1fr))">${S.map(x=>`<li class="${x[0]==='שילם'?'paid':''}" style="--h:${x[1]/ms}"><span class="num">${x[1]}</span><div class="bar"></div><b>${esc(x[0])}</b></li>`).join('')}</ol></section>`:''}${C.length?`<section class="c"><h2>כמה איתן סגר בכל חודש<span class="key">${sum(C.map(x=>x[1]))} סגירות מאז ${MO[+C[0][0].slice(5)-1]}</span></h2><ol class="wd" style="grid-template-columns:repeat(${C.length},minmax(0,1fr))">${C.map((x,i)=>`<li class="${x[1]===mc?'hot':''}" style="--h:${x[1]/mc}"><span class="num">${x[1]}</span><div class="bar"></div><b>${MO[+x[0].slice(5)-1]}${i===C.length-1?'<br><span style="color:var(--mute)">עד היום</span>':''}</b></li>`).join('')}</ol></section>`:''}<section class="c s6"><h2>מאיפה הגיעו המצטרפים</h2>${J.length?`<ul id="pay">${J.map(j=>`<li>${ic(j[0])}<div class="r">${j[1]>5?`<span class="num" style="font-size:30px">${j[1]}</span>`:Array(j[1]).fill(P()).join('')}</div>${nm(j[0])}</li>`).join('')}</ul>`:'<p class="none">אין מצטרפים חדשים בתקופה הזאת.</p>'}</section>
<section class="c s6"><h2>למה לידים נסגרו</h2>${L.length?`<ul class="hb">${L.slice(0,6).map(x=>`<li style="--h:${x[1]/ml}"><span>${esc(x[0])}</span><i></i><span class="num">${x[1]}</span></li>`).join('')}</ul>`:'<p class="none">אין עדיין סיבות רשומות בתקופה הזאת.</p>'}</section></div>`}
const V={now,net,time,sale},ids=Object.keys(V);let D=null,ps=[],k='now',pr='';
function draw(){if(!D)return;const d=D.periods[pr];$('m').innerHTML=`<div id="p-${k}" role="tabpanel" aria-labelledby="t-${k}">${V[k](d)}</div>`;if($('days'))$('days').scrollLeft=9999;
for(const i of ids){const t=$('t-'+i);t.setAttribute('aria-selected',i===k);t.tabIndex=i===k?0:-1}
$('range').innerHTML=k==='time'?`${dm(D.timing.from)} עד ${dm(D.timing.to)}`:`${dm(d.from)} עד ${dm(d.to)}`;$('sw').hidden=k==='time'||ps.length<2;
$('sw').innerHTML=ps.map(p=>`<button data-p="${p}" aria-pressed="${p===pr}">${p} יום</button>`).join('')}
$('sw').onclick=e=>{const p=e.target.dataset.p;if(p){pr=p;draw()}};
const go=i=>{k=i;draw();scrollTo(0,0)};
for(const i of ids){const t=$('t-'+i);t.onclick=()=>go(i);t.onkeydown=e=>{const s={ArrowLeft:1,ArrowRight:3}[e.key];if(s){const n=ids[(ids.indexOf(i)+s)%4];go(n);$('t-'+n).focus()}}}

function show(data){D=data;ps=Object.keys(D.periods);if(!ps.includes(pr))pr=D.def||ps[0];
$('ft').innerHTML=`<span>${esc(D.note)}</span>`+[1,2,3].map(n=>`<span>${sg(n)}${SG[n]}</span>`).join('');draw()}
const API='https://script.google.com/macros/s/AKfycbwLfqgjC9EKRgi7fMjEz-H8tSo_4bJiiQk_euaijqk87WaQwKQXIBuUUFl9cqeYd3_4/exec';
const mem={get(n){try{return localStorage.getItem(n)}catch(e){return null}},set(n,v){try{localStorage.setItem(n,v)}catch(e){}},del(n){try{localStorage.removeItem(n)}catch(e){}}};
const say=(t,spin)=>{$('m').innerHTML=`<p class="wait" role="status">${spin?'<i></i>':''}<span>${t}</span></p>`};
const key=(location.hash.slice(1)||mem.get('data-key')||'').replace(/[^a-z0-9]/gi,'');
async function load(){
  try{
    const r=await fetch(API,{method:'POST',body:key,credentials:'omit',referrerPolicy:'no-referrer'}),j=await r.json();
    if(j.error){D=null;mem.del('data-key');mem.del('data-last');say('הקישור לא מלא. בקשו מאיתי את הקישור המלא לדף.');return}
    mem.set('data-key',key);mem.set('data-last',JSON.stringify(j));
    if(!D||D.note!==j.note)show(j);
  }catch(e){if(!D)say('הנתונים לא נטענו. בדקו את החיבור לאינטרנט ורעננו את הדף.')}
}
if(!key)say('הקישור לא מלא. בקשו מאיתי את הקישור המלא לדף.');
else{
  // מציגים מיד את הנתונים מהכניסה הקודמת, ומחליפים כשמגיעים חדשים
  try{const l=key===mem.get('data-key')&&JSON.parse(mem.get('data-last'));if(l)show(l)}catch(e){}
  if(!D)say('טוען את הנתונים',true);
  load();setInterval(()=>{if(!document.hidden)load()},30*60*1000);
}
