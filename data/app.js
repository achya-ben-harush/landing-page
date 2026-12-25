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

// ---------- סינון ----------
const LEADS0='2026-07-01'; // מכאן תאריכי הלידים רשומים ברצף
// לכל סוג לשוניות תקופה משלו: כניסות מתחילות מ-14 יום, ונתוני פיירברי (כמויות קטנות) מהכל
const grp=()=>k==='now'||k==='net'||k==='time'&&TM==='v'?0:1;
let D=null,X=null,k='now',F={ps:['14','all'],get p(){return this.ps[grp()]},set p(v){this.ps[grp()]=v},a:'',b:'',net:'',who:0},TM='v',open_={};
const add=(d,n)=>{const x=new Date(d+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const gap=(a,b)=>Math.round((new Date(b)-new Date(a))/864e5)+1;
const today=()=>D.timing.to?add(D.timing.to,1):D.periods[D.def].to;
const PR=[['7','7 ימים'],['14','14 יום'],['30','30 יום'],['m','החודש'],['pm','חודש שעבר'],['90','3 חודשים'],['all','הכל'],['x','תאריכים']];
function range(){const t=today(),m=t.slice(0,8)+'01',p=F.p;
if(p==='m')return[m,t];if(p==='pm'){const e=add(m,-1);return[e.slice(0,8)+'01',e]}
if(p==='all')return['2026-01-01',t];if(p==='x')return[F.a||m,F.b||t];return[add(t,1-p),t]}
const inn=(a,b)=>r=>r[0]>=a&&r[0]<=b;
const okN=i=>r=>!F.net||r[i]===F.net,okG=r=>!F.who||r[4]===F.who;
const joins=(a,b)=>X.joins.filter(inn(a,b)).filter(okN(2)).filter(okG),leads=(a,b)=>X.leads.filter(inn(a,b)).filter(okN(2)).filter(okG);
// עמודות לפי אורך התקופה: ימים, שבועות או חודשים
function buckets(a,b){const n=gap(a,b),o=[];
if(n<=31)for(let d=a;d<=b;d=add(d,1))o.push([d,d,WD[wday(d)],n>14?+d.slice(8):dm(d),WS[wday(d)]]);
else if(n<=100)for(let d=a;d<=b;){let e=add(d,6-wday(d));if(e>b)e=b;o.push([d,e,dm(d),'עד '+dm(e),dm(d)]);d=add(e,1)}
else for(let d=a;d<=b;){let e=add(add(d.slice(0,8)+'28',5).slice(0,8)+'01',-1);if(e>b)e=b;const m=MO[+d.slice(5,7)-1];o.push([d,e,m,d.slice(0,4),m.slice(0,3)]);d=add(e,1)}
return o}
const unit=(a,b)=>{const n=gap(a,b);return n<=31?'יום':n<=100?'שבוע':'חודש'};
// נתוני גוגל קיימים רק מתחילת המדידה
function gaView(a,b){const f=a<X.gaFrom?X.gaFrom:a;if(f>b)return null;const v=X.v.filter(inn(f,b)).filter(okN(1)),src={};
v.forEach(r=>{const s=src[r[1]]=src[r[1]]||[r[1],0,0];s[1]+=r[2];s[2]+=r[3]});
const o=Object.values(src).filter(s=>s[0]!=='other').sort((x,y)=>y[1]-x[1]);if(src.other)o.push(src.other);
const ps={};X.posts.filter(inn(f,b)).forEach(r=>{const p=ps[r[1]]=ps[r[1]]||[r[1],0,0];p[1]+=r[2];p[2]+=r[3]});
const dv={};X.dev.filter(inn(f,b)).forEach(r=>dv[r[1]]=(dv[r[1]]||0)+r[2]);
return{from:f,to:b,src:o,visits:sum(o.map(s=>s[1])),leads:sum(o.map(s=>s[2])),starts:F.net?null:sum(X.s.filter(inn(f,b)).map(r=>r[1])),
joined:X.joins.filter(inn(f,b)).filter(okN(2)).length,posts:Object.values(ps).sort((x,y)=>y[1]-x[1]).slice(0,8),dev:dv,
days:buckets(f,b).map(u=>{const r=v.filter(inn(u[0],u[1]));return[u,sum(r.map(x=>x[2])),sum(r.map(x=>x[3]))]})}}

// ---------- חלקים חוזרים ----------
const none=t=>`<p class="none">${t||'אין נתונים בסינון הזה.'}</p>`;
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'0%';
const card=(c,t,key,body)=>`<section class="c ${c}"><h2>${t}${key?`<span class="key">${key}</span>`:''}</h2>${body}</section>`;
const gKey=`<span><i></i>קטינים</span><span><i class="ad"></i>בגירים</span>`;
// עמודות: [כותרת, כמות, תת כותרת]
// ציר זמן ארוך נגלל הצידה בטלפון. לחודשים צריך עמודה רחבה יותר
const long=(r,i)=>r.length>7&&r[0][i]?' m'+(r[0][0].length>2?' mo':''):'';
const cols=(r,o={})=>{const m=mx(r.map(x=>x[1]));return`<ol class="wd${long(r,2)}" style="--n:${r.length}">${r.map(x=>`<li class="${(o.hot||(v=>v===m))(x[1])&&x[1]?'hot':''}" style="--h:${x[1]/m}"><span class="num">${x[1]}</span><div class="bar"></div><b>${x[0]}${x[2]?`<br><small>${x[2]}</small>`:''}</b></li>`).join('')}</ol>`};
// עמודות מחולקות לקטינים ובגירים: [כותרת, קטינים, בגירים, לא ידוע, תת כותרת]
const stack=r=>{const m=mx(r.map(x=>x[1]+x[2]+x[3]));return`<ol class="wd st${long(r,4)}" style="--n:${r.length}">${r.map(x=>{const t=x[1]+x[2]+x[3];return`<li title="קטינים ${x[1]}, בגירים ${x[2]}${x[3]?', גיל לא רשום '+x[3]:''}"><span class="num">${t}</span><div class="sb" style="--h:${t/m}">${x[3]?`<i class="un" style="flex:${x[3]}"></i>`:''}${x[2]?`<i class="ad" style="flex:${x[2]}"></i>`:''}${x[1]?`<i style="flex:${x[1]}"></i>`:''}</div><b>${x[0]}${x[4]?`<br><small>${x[4]}</small>`:''}</b></li>`}).join('')}</ol>`};
const bars=r=>{const m=mx(r.map(x=>x[1]));return`<ul class="hb">${r.map(x=>`<li style="--h:${x[1]/m}"><span>${esc(x[0])}</span><i></i><span class="num">${x[1]}</span></li>`).join('')}</ul>`};
const by3=(rows,f)=>[1,2,0].map(g=>rows.filter(r=>r[4]===g&&f(r)).length);
const tally=(rows,f)=>{const c={};rows.forEach(r=>{const x=f(r);if(x)c[x]=(c[x]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])};
// האם ההבדל בין העמודות אמיתי או מקרי (chi-square, קירוב Wilson-Hilferty)
function lvl(v){const n=sum(v),q=v.length;if(n<20)return 1;const e=n/q,c=sum(v.map(x=>(x-e)**2/e)),f=q-1,z=(Math.cbrt(c/f)-(1-2/(9*f)))/Math.sqrt(2/(9*f));return z>2.33&&n>=50?3:z>1.28?2:1}
// האם העמודה הכי גבוהה באמת גבוהה מהשנייה
const topl=v=>{const[a,b]=[...v].sort((x,y)=>y-x),z=(a-b)/Math.sqrt(a+b||1);return z>2.2?3:z>1.2?2:1};
const delta=(n,p)=>{if(p==null||!p&&!n)return'';const d=n-p;return`<span class="dl ${d>0?'up':d<0?'dn':''}">${d>0?'▲':d<0?'▼':'='} <small>${p} בתקופה הקודמת</small></span>`};
const PL={1:'3 חודשים',2:'6 חודשים',3:'10 חודשים'},ST={1:'פעיל',2:'הסתיים',3:'ביטל',4:'מוקפא',6:'עתידי'},LV={1:'מחיר',2:'זמן',3:'פציעה',4:'לא מרוצה',5:'אחר'},SN={1:'חדש',3:'קשר ראשוני',6:'בתהליך',9:'נשלח קישור',10:'הולד',11:'שילם',12:'לא רלוונטי'};
const who=r=>(r[4]===1?'קטין':r[4]===2?'בגיר':'גיל לא רשום')+(r[3]>=0?`, ${r[3]}`:'');
// רשימה שנפתחת. השם נמצא רק בפיירברי, אחרי כניסה עם סיסמה.
function people(id,t,rows,tag){if(!rows.length)return'';const o=open_[id],r=[...rows].sort((a,b)=>a[0]<b[0]?1:a[0]>b[0]?-1:b[1]-a[1]),n=o||0;
return`<section class="c"><button class="ppl" data-list="${id}" aria-expanded="${!!o}">${I.man}${t} <span class="num">${rows.length}</span></button>${o?`<ul class="pl">${r.slice(0,n).map(x=>`<li>${ic(x[2])}<div><b>${WD[wday(x[0])]} ${dm(x[0])}${x[1]>=0?`, בשעה ${String(x[1]).padStart(2,'0')}:00`:''}</b><small>${who(x)}</small></div><span class="tag t${x[6]===3||x[5]===12?0:1}">${esc(tag(x))}</span><a target="_blank" rel="noopener" href="https://app.fireberry.com/app/record/1/${encodeURIComponent(x[8].toLowerCase())}">מי זה?</a></li>`).join('')}</ul>${r.length>n?`<button class="more" data-more="${id}">להציג עוד</button>`:''}<p class="hint">"מי זה?" פותח את כרטיס הלקוח בפיירברי. השמות לא מופיעים כאן, כי הדף פתוח לכל מי שיש לו את הקישור.</p>`:''}</section>`}

// ---------- הלשוניות ----------
function kpi(a,b){const n=gap(a,b),pa=add(a,-n),pb=add(a,-1),has=s=>F.p!=='all'&&pa>=s;const J=joins(a,b),L=leads(a<LEADS0?LEADS0:a,b),g=gaView(a,b),pg=has(X.gaFrom)?gaView(pa,pb):null,mi=J.filter(r=>r[4]===1).length,kn=J.filter(r=>r[4]).length;
const T=[[I.eye,F.who?null:g?g.visits:null,'כניסות',pg&&pg.visits],[I.man,L.length,'לידים בפיירברי',has(LEADS0)?leads(pa,pb).length:null],[I.ok,J.length,'הצטרפו',has('2026-01-01')?joins(pa,pb).length:null],[P(),F.who?null:kn?pct(mi,kn):null,'מהמצטרפים קטינים',null]];
return`<ul class="kp">${T.filter(x=>x[1]!=null).map(x=>`<li>${x[0]}<div><span class="num">${x[1]}</span><b>${x[2]}</b>${delta(x[1],x[3])}</div></li>`).join('')}</ul>`}
function now(a,b){const d=gaView(a,b);if(!d)return kpi(a,b)+none('כניסות לאתר נמדדות מ-'+dm(X.gaFrom)+'.');
const mv=mx([d.visits]),B=best(d),m=mx(d.days.map(x=>x[1])),hot=[...d.days].sort((x,y)=>y[1]-x[1]).slice(0,Math.max(1,Math.round(d.days.length*.28))),hs=new Set(hot.map(x=>x[0][0])),sh=d.visits?Math.round(sum(hot.map(x=>x[1]))/d.visits*100):0,un=unit(d.from,b);
const S=[['נכנסו',d.visits,I.eye,'#9cc4ff'],['התחילו טופס',d.starts,I.pen,'#cfe2ff'],['השאירו פרטים',d.leads,I.man,'#ffffff'],['הצטרפו',d.joined,I.ok,'#ff6b55']].filter(f=>f[1]!=null);
return kpi(a,b)+`<div class="g">${card('s7','מכניסה ועד הצטרפות',d.from>a?'מ-'+dm(d.from):'',`<ol id="fun" style="--n:${S.length}">${S.map(f=>`<li style="--h:${Math.min(1,f[1]/mv)};--k:${f[3]}"><span class="num">${f[1]}</span><div class="bar"></div>${f[2]}<small>${f[0]}</small></li>`).join('')}</ol>${d.starts>=20&&d.leads/d.starts<.5?tip(3,'רוב מי שמתחיל טופס לא שולח','מה עושים: ממלאים את הטופס מהטלפון ובודקים איפה נתקעים.'):''}`)}
${card('s5','הרשת הבולטת בלידים','',B&&!F.net?`<div class="topn">${ic(B.k)}<div><div class="num">${B.l}</div><small>לידים מ-${B.v} כניסות</small></div></div>${B.v<=70?`<div class="dots">${Array.from({length:B.v},(_,i)=>P(i<B.l)).join('')}</div>`:''}${tip(B.n,nm(B.k)+' מביא יותר לידים לכניסה','מה עושים: מעלים שם עוד סרטון חזק השבוע.')}`:none(F.net?'כאן משווים בין כל הרשתות. בחרו "כל הרשתות" בסינון.':'עוד אין רשת שבולטת.'))}
${card('',`כניסות בכל ${un}`,`<span><i></i>כניסות</span><span style="color:var(--tom)">${I.man}לידים</span>`,`<ol id="days" class="${d.days.length>14?'m':''}">${d.days.map(x=>{const u=x[0],w=un==='יום'?wday(u[0]):-1;return`<li class="${hs.has(u[0])?'hot':''}${w===6?' sat':''}" style="--h:${x[1]/m}"><span class="ld" aria-label="${x[2]} לידים">${x[2]>4?`<b>${x[2]}</b>`+P():Array(x[2]).fill(P()).join('')}</span><span class="num">${x[1]}</span><div class="bar"></div><b class="lg">${d.days.length<=14?u[2]:u[4]}</b><b class="sh">${u[4]}</b><small>${w<0?u[3]:d.days.length<=14?`${+u[0].slice(8)}<span class="dm">.${+u[0].slice(5,7)}</span>`:+u[0].slice(8)}</small></li>`}).join('')}</ol>${un==='יום'&&d.visits>=50?tip(3,`${hot.length} ימים הביאו ${sh}% מהכניסות`,'מה עושים: בודקים מה פרסמתם בימים הלבנים וחוזרים על הסגנון.'):''}`)}</div>`}
function net(a,b){const d=gaView(a,b),J=tally(joins(a,b).filter(r=>r[2]!=='other'),r=>r[2]),un=joins(a,b).filter(r=>r[2]==='other').length;if(!d)return none('כניסות לאתר נמדדות מ-'+dm(X.gaFrom)+'.');
const S=d.src,mv=mx(S.map(s=>s[1])),ml=mx(S.map(s=>s[2])),B=best(d),tr=sum(d.posts.map(p=>p[1])),mp=mx(d.posts.map(p=>p[1])),R=S.filter(s=>s[1]>=5).map(s=>[s[0],s[2],s[1]]).sort((x,y)=>y[1]/y[2]-x[1]/x[2]),mr=Math.max(.01,...R.map(r=>r[1]/r[2])),dv=[['mobile','טלפון'],['desktop','מחשב'],['tablet','טאבלט']].map(x=>[x[1],d.dev[x[0]]||0]).filter(x=>x[1]);
return`<div class="g" style="align-items:start">${card('s7','מי מביא קהל, ומי מביא לידים','',`<div class="nh"><span>כניסות</span><span></span><span>לידים</span></div><ul id="net">${S.map(s=>`<li><div class="vis" style="--h:${s[1]/mv}"><i></i><span class="num">${s[1]}</span></div><div class="mid">${ic(s[0])}${nm(s[0])}</div><div class="lds" style="--h:${s[2]/ml}">${ml>10?'<i></i>':`<span class="r">${Array(s[2]).fill(P()).join('')}</span>`}<span class="num">${s[2]}</span></div></li>`).join('')}</ul>${B&&!F.net?tip(B.n,nm(B.k)+' חזק בלידים','מה עושים: בודקים מה אומרים שם בסוף הסרטון, ואומרים אותו דבר גם בשאר הרשתות.'):''}`)}
<div class="s5 sk">${card('','מתוך 100 כניסות, כמה משאירים פרטים','',R.length?`<ul class="hb ni">${R.map(r=>`<li style="--h:${r[1]/r[2]/mr}">${ic(r[0])}<i></i><span class="num">${Math.round(r[1]/r[2]*100)}</span></li>`).join('')}</ul>`:none())}
${card('','מאיזה מכשיר נכנסים','',dv.length?bars(dv):none())}</div>
${card('s7','הפוסטים שהביאו כניסות','',`${d.posts.length?`<ul class="hb">${d.posts.map(p=>`<li style="--h:${p[1]/mp}"><span><bdi>${esc(p[0])}</bdi></span><i></i><span class="num">${p[1]}</span></li>`).join('')}</ul>`:`<div class="post"><img src="flex.webp" alt="עגבניית השרירים"><div><div class="num">0</div><b>פוסטים מסומנים</b><br><a class="btn" target="_blank" rel="noopener" href="https://achya-ben-harush.com/postlink/">ליצור קישור</a></div></div>`}${tip(3,`${tr} מתוך ${d.visits} כניסות הגיעו מפוסט מסומן`,'מה עושים: יוצרים קישור לכל פוסט לפני שמפרסמים.')}`)}
${card('s5','מאיפה הגיעו המצטרפים',un?`${un} לא ידוע`:'',J.length?`<ul id="pay">${J.map(j=>`<li>${ic(j[0])}<div class="r">${j[1]>5?`<span class="num" style="font-size:30px">${j[1]}</span>`:Array(j[1]).fill(P()).join('')}</div>${nm(j[0])}</li>`).join('')}</ul>`:none('הרשת נרשמת אוטומטית רק מדצמבר 2026. עדיין אין מצטרפים עם רשת ידועה בסינון הזה.'))}</div>`}
const HB=['0-4','4-8','8-12','12-16','16-20','20-24'];
function time(a,b){const v=TM==='v',T={v:'כניסות',l:'לידים',j:'מצטרפים'},f=v&&a<X.gaFrom?X.gaFrom:a;let R=v?X.h.filter(inn(f,b)):TM==='l'?leads(f,b):joins(f,b);
const w=v?r=>r[2]:()=>1,hr=v?R:R.filter(r=>r[1]>=0),W=WD.map((_,i)=>sum(R.filter(r=>wday(r[0])===i).map(w))),H=HB.map((_,i)=>sum(hr.filter(r=>Math.floor(r[1]/4)===i).map(w))),G=WD.map((_,i)=>HB.map((_,j)=>sum(hr.filter(r=>wday(r[0])===i&&Math.floor(r[1]/4)===j).map(w)))),g=mx(G.flat()),t=[0,1,2,3,4,5,6].sort((x,y)=>W[y]-W[x]),h=[0,1,2,3,4,5].sort((x,y)=>H[y]-H[x]),n=sum(W);
const sw=`<div class="sw in" role="group" aria-label="מה להציג">${Object.keys(T).map(x=>`<button data-tm="${x}" aria-pressed="${x===TM}">${T[x]}</button>`).join('')}</div>`;
if(!n)return sw+none(v&&f>b?'כניסות לאתר נמדדות מ-'+dm(X.gaFrom)+'.':'');
const full=f===a&&gap(a,b)%7===0||gap(f,b)>56,note=full?'':' בתקופה קצרה חלק מהימים מופיעים יותר פעמים מאחרים.';
let cmp='';if(!v&&!F.who){const m=R.filter(r=>r[4]===1),o=R.filter(r=>r[4]===2),mh=m.filter(r=>r[1]>=0),oh=o.filter(r=>r[1]>=0),pr=(x,y,L,fn)=>{const A=L.map((_,i)=>x.length?x.filter(r=>fn(r)===i).length/x.length:0),B=L.map((_,i)=>y.length?y.filter(r=>fn(r)===i).length/y.length:0),q=Math.max(.01,...A,...B);return`<ol class="wd du" style="--n:${L.length}">${L.map((l,i)=>`<li><div class="pr"><span style="--h:${A[i]/q}"><em>${Math.round(A[i]*100)}</em><i></i></span><span style="--h:${B[i]/q}"><em>${Math.round(B[i]*100)}</em><i class="ad"></i></span></div><b>${l}</b></li>`).join('')}</ol>`};
const ev=x=>x.filter(r=>r[1]>=16).length,pv=mh.length&&oh.length?fisher(ev(mh),mh.length,ev(oh),oh.length):1;
if(m.length>4&&o.length>4)cmp=card('s6',`קטינים מול בגירים לפי יום`,gKey,pr(m,o,WD,r=>wday(r[0]))+`<p class="hint">באחוזים מתוך כל קבוצה: ${m.length} קטינים, ${o.length} בגירים.</p>`)+(mh.length>4&&oh.length>4?card('s6','קטינים מול בגירים לפי שעה',gKey,pr(mh,oh,HB.map(x=>`<bdi dir="ltr">${x}</bdi>`),r=>Math.floor(r[1]/4))+tip(pv<.05?3:pv<.2?2:1,pv<.2?(ev(mh)/mh.length>ev(oh)/oh.length?'קטינים פעילים יותר אחרי 16:00':'בגירים פעילים יותר אחרי 16:00'):'אין הבדל ברור בשעות',`אחרי 16:00: ${pct(ev(mh),mh.length)} מהקטינים, ${pct(ev(oh),oh.length)} מהבגירים.`)):'')}
return sw+`<div class="g">${card('s7',`${T[TM]} לפי יום`,`${n} ${T[TM]}`,cols(W.map((x,i)=>[WD[i],x]))+tip(lvl(W),`${WD[t[0]]} ו${WD[t[1]]} חזקים, ${WD[t[6]]} חלש`,(v?'מה עושים: את הסרטון המרכזי של השבוע מפרסמים ביום חזק.':'מה עושים: בימים החזקים מוודאים שיש מי שעונה מהר.')+note))}
${card('s5',`${T[TM]} לפי שעה`,hr.length<R.length&&!v?`${hr.length} עם שעה רשומה`:'',sum(H)?cols(H.map((x,i)=>[`<bdi dir="ltr">${HB[i]}</bdi>`,x]))+tip(topl(H),`הכי חזק בין <bdi dir="ltr">${HB[h[0]]}</bdi>`,v?'מה עושים: מפרסמים שעה לפני השעות החזקות.':'מה עושים: בשעות האלה כדאי שמישהו יהיה זמין לטלפון.'):none())}${cmp}
${sum(H)?card('',`${T[TM]}: יום ושעה ביחד`,'',`<div id="pc"><span></span>${HB.map(x=>`<small><bdi dir="ltr">${x}</bdi></small>`).join('')}${G.map((row,i)=>`<b>${WD[i]}</b>`+row.map(x=>`<span class="o${x>=g*.7?' hot':''}" style="--h:${Math.sqrt(x/g)}" title="${x}" role="img" aria-label="${x} ${T[TM]}">${x?'<i></i>':''}</span>`).join('')).join('')}</div>`):''}</div>`}
const AG=[...[11,12,13,14,15,16,17].map(x=>[x,x,String(x)]),[18,21,'18-21'],[22,29,'22-29'],[30,99,'30+']];
function join(a,b){const J=joins(a,b),n=J.length;if(!n)return kpi(a,b)+none('אין מצטרפים בסינון הזה.');const [mi,ad,un]=by3(J,()=>1),A=J.filter(r=>r[3]>=0),ages=AG.map((g,i)=>[`<bdi dir="ltr">${g[2]}</bdi>`,A.filter(r=>r[3]<=g[1]&&(i?r[3]>=g[0]:1)).length]),top=[...ages].sort((x,y)=>y[1]-x[1])[0],un2=unit(a,b);
const pl=[1,2,3].map(p=>[PL[p],...by3(J,r=>r[5]===p)]),st=[1,4,2,3].map(s=>[ST[s],...by3(J,r=>r[6]===s)]).filter(x=>x[1]+x[2]+x[3]),lv=tally(J.filter(r=>r[6]===3),r=>LV[r[7]]),L=X.leads.filter(r=>r[7]>=0).filter(okN(2)).filter(okG).filter(r=>{const d=add(r[0],r[7]);return d>=a&&d<=b}),wt=[[0,0,'באותו יום'],[1,3,'1-3 ימים'],[4,7,'4-7 ימים'],[8,14,'שבועיים'],[15,30,'עד חודש'],[31,999,'יותר']].map(w=>[w[2],L.filter(r=>r[7]>=w[0]&&r[7]<=w[1]).length]),wk=L.filter(r=>r[7]<=7).length;
return`<div class="g">${card('s5','קטינים ובגירים','',`<div class="big2"><div><span class="num">${mi}</span>${P()}<b>קטינים</b></div><div class="ad"><span class="num">${ad}</span>${P()}<b>בגירים</b></div></div><div class="sp" role="img" aria-label="${mi} קטינים, ${ad} בגירים"><i style="flex:${mi}"></i><i class="ad" style="flex:${ad}"></i>${un?`<i class="un" style="flex:${un}"></i>`:''}</div>${un?`<p class="hint">ל-${un} לא רשום גיל.</p>`:''}`)}
${card('s7','גיל ביום ההצטרפות',`${A.length} עם תאריך לידה`,A.length?cols(ages)+tip(A.length>=40&&top[1]>1.3*[...ages].sort((x,y)=>y[1]-x[1])[1][1]?2:1,`הגיל הכי נפוץ: ${top[0]}`,'מה עושים: מדברים בסרטונים גם אל הגיל הזה וגם אל ההורים.'):none())}
${card('',`מצטרפים בכל ${un2}`,gKey,stack(buckets(a,b).map(u=>[un2==='יום'&&gap(a,b)>7?u[4]:u[2],...by3(J,r=>r[0]>=u[0]&&r[0]<=u[1]),u[3]])))}
${people('j','מי הצטרף',J,x=>(PL[x[5]]||'מסלול לא רשום')+(x[6]>1?', '+(ST[x[6]]||''):''))}
${card('s6','איזה מסלול בוחרים',gKey,stack(pl))}${card('s6','מה המצב שלהם היום',gKey,stack(st))}
${card('s6','כמה זמן מליד להצטרפות',`${L.length} עם תאריך ליד`,L.length?cols(wt)+tip(L.length>=12?2:1,`${pct(wk,L.length)} מצטרפים תוך שבוע`,'מה עושים: את רוב המאמץ שמים בימים הראשונים אחרי שהליד נכנס.'):none())}
${card('s6','למה ביטלו',lv.length?`${sum(lv.map(x=>x[1]))} ביטולים`:'',lv.length?bars(lv):none('אין ביטולים עם סיבה בסינון הזה.'))}
${!F.net&&!F.who?card('','מאיפה בארץ',`כל המצטרפים, ${X.cityN} עם כתובת`,bars(X.cities)):''}</div>`}
function sale(a,b){const f=a<LEADS0?LEADS0:a,L=leads(f,b),old=a<LEADS0,lk=old?`מ-${dm(f)}`:`${L.length} לידים`,C=X.closed.filter(d=>d>=a&&d<=b),bu=buckets(C.length&&F.p==='all'?[...X.closed].sort()[0].slice(0,8)+'01':a,b),un=unit(bu[0][0],b),M=L.filter(r=>r[4]===1),A=L.filter(r=>r[4]===2),jd=x=>x.filter(r=>r[5]===11).length,pv=M.length&&A.length?fisher(jd(M),M.length,jd(A),A.length):1,S=Object.keys(SN).map(s=>[SN[s],...by3(L,r=>r[5]===+s)]),lo=tally(L.filter(r=>r[5]===12),r=>r[6]),cl=L.filter(r=>r[5]===12).length,ring=(x,t,c)=>`<div class="rg ${c}" style="--p:${x.length?jd(x)/x.length*100:0}"><div><span class="num">${pct(jd(x),x.length)}</span></div><b>${t}</b><small>${jd(x)} מתוך ${x.length}</small></div>`;
return`<div class="g">${L.length?card('','איפה עומדים הלידים',lk,stack(S)+`<div class="kl key">${gKey}</div>`)+card('s6','כמה לידים הופכים למצטרפים','',`<div class="rgs">${F.who?ring(L,F.who===1?'קטינים':'בגירים',F.who===2?'ad':''):ring(M,'קטינים','')+ring(A,'בגירים','ad')}</div>${F.who||M.length<8||A.length<8?'':tip(pv<.05?3:pv<.2?2:1,pv<.2?`${jd(M)/M.length>jd(A)/A.length?'קטינים':'בגירים'} מצטרפים יותר`:'אין הבדל ברור בין הקבוצות','לידים מהשבועות האחרונים עוד יכולים להצטרף, ולכן האחוז שלהם עוד יעלה.')}`)+card('s6','למה לידים נסגרו',cl?`${sum(lo.map(x=>x[1]))} מתוך ${cl} עם סיבה`:'',lo.length?bars(lo.slice(0,7)):none('אין סיבות רשומות בסינון הזה.'))+card('',`לידים בכל ${unit(f,b)}`,gKey,stack(buckets(f,b).map(u=>[unit(f,b)==='יום'&&gap(f,b)>7?u[4]:u[2],...by3(L,r=>r[0]>=u[0]&&r[0]<=u[1]),u[3]]))+(old&&!F.net&&!F.who?`<p class="hint">עוד ${X.undated} לידים ישנים נשמרו בלי תאריך, ולכן הם לא בגרף.</p>`:''))+people('l','מי השאיר פרטים',L,x=>SN[x[5]]||''):none(old&&f>b?'תאריכי הלידים רשומים ברצף מיולי 2026.':'אין לידים בסינון הזה.')}
${F.who||F.net?'':card('',`כמה איתן סגר בכל ${un}`,`${C.length} סגירות`,C.length?cols(bu.map(u=>[un==='יום'&&bu.length>7?u[4]:u[2],C.filter(d=>d>=u[0]&&d<=u[1]).length,u[3]])):none('אין סגירות בתקופה הזאת.'))}</div>`}

// ---------- ציור הדף ----------
const V={now,net,time,join,sale},ids=Object.keys(V),NW={now:0,net:0,time:1,join:1,sale:1};
function filt(){const nets=[...new Set([...X.v.map(r=>r[1]),...X.leads.map(r=>r[2]),...X.joins.map(r=>r[2])])].filter(n=>n!=='other').sort((x,y)=>nm(x)<nm(y)?-1:1),[a,b]=range(),w=k==='time'?TM!=='v':NW[k],nn=!(k==='time'&&TM==='v');
$('flt').innerHTML=`<div class="chips" role="group" aria-label="תקופה">${PR.map(p=>`<button data-p="${p[0]}" aria-pressed="${p[0]===F.p}">${p[1]}</button>`).join('')}</div>
${F.p==='x'?`<div class="dt"><label>מ-<input type="date" id="fa" min="2026-01-01" max="${today()}" value="${a}"></label><label>עד<input type="date" id="fb" min="2026-01-01" max="${today()}" value="${b}"></label></div>`:''}
${w?`<div class="chips" role="group" aria-label="גיל">${[[0,'כולם'],[1,'קטינים'],[2,'בגירים']].map(x=>`<button data-w="${x[0]}" aria-pressed="${x[0]===F.who}">${x[1]}</button>`).join('')}</div>`:''}
${nn?`<label class="sel"><span class="sr">רשת</span><select id="fn"><option value="">כל הרשתות</option>${nets.map(n=>`<option value="${n}"${n===F.net?' selected':''}>${nm(n)}</option>`).join('')}</select></label>`:''}<span class="rng">${dm(a)}${a.slice(0,4)!==b.slice(0,4)?'.'+a.slice(0,4):''} עד ${dm(b)}</span>`}
function draw(){if(!X)return;const [a,b]=range(),keep=F.who;if(!NW[k]||k==='time'&&TM==='v')F.who=0;const nk=F.net;if(k==='time'&&TM==='v')F.net='';
$('m').innerHTML=`<div id="p-${k}" role="tabpanel" aria-labelledby="t-${k}">${a>b?none('תאריך ההתחלה מאוחר מתאריך הסיום.'):V[k](a,b)}</div>`;F.who=keep;F.net=nk;filt();
document.querySelectorAll('#days,.wd.m').forEach(e=>e.scrollLeft=e.id==='days'?9999:-9999);
for(const i of ids){const t=$('t-'+i);t.setAttribute('aria-selected',i===k);t.tabIndex=i===k?0:-1}}
const save=()=>mem.set('data-filter',JSON.stringify({ps:F.ps,a:F.a,b:F.b}));
$('flt').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.p){if(t.dataset.p==='x'){const r=range();F.a=r[0];F.b=r[1]}F.p=t.dataset.p}else F.who=+t.dataset.w;open_={};const q=t.dataset.p?`[data-p="${t.dataset.p}"]`:`[data-w="${t.dataset.w}"]`;save();draw();$('flt').querySelector(q).focus({preventScroll:true})};
$('flt').onchange=e=>{const i=e.target.id,v=e.target.value;if(i==='fn')F.net=v;else if(!v)return;else F[i==='fa'?'a':'b']=v;open_={};save();draw();$(i).focus({preventScroll:true})};
$('m').onclick=e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;if(d.tm)TM=d.tm;else if(d.list)open_[d.list]=open_[d.list]?0:12;else if(d.more)open_[d.more]+=30;else return;const y=scrollY;draw();scrollTo(0,y);const q=d.tm?`[data-tm="${d.tm}"]`:d.list?`[data-list="${d.list}"]`:`[data-more="${d.more}"]`,n=$('m').querySelector(q);if(n)n.focus({preventScroll:true})};
const go=i=>{k=i;draw();scrollTo(0,0)};
for(const i of ids){const t=$('t-'+i);t.onclick=()=>go(i);t.onkeydown=e=>{const s={ArrowLeft:1,ArrowRight:ids.length-1}[e.key];if(s){const n=ids[(ids.indexOf(i)+s)%ids.length];go(n);$('t-'+n).focus()}}}
function show(data){D=data;X=D.x;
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
  try{const f=JSON.parse(mem.get('data-filter')||'{}');if(Array.isArray(f.ps)&&f.ps.length===2&&f.ps.every(v=>PR.some(p=>p[0]===v)))Object.assign(F,f)}catch(e){}
  try{const l=key===mem.get('data-key')&&JSON.parse(mem.get('data-last'));if(l&&l.x)show(l)}catch(e){}
  if(!D)say('טוען את הנתונים',true);
  load();setInterval(()=>{if(!document.hidden)load()},30*60*1000);
}
