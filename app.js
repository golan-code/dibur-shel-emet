const V="https://www.gstatic.com/firebasejs/10.12.2/";
const firebaseConfig={apiKey:"AIzaSyDfGEdKmia3HPg10rbVi6MlbRx5P3oedsE",authDomain:"dibur-shel-emet.firebaseapp.com",projectId:"dibur-shel-emet",storageBucket:"dibur-shel-emet.firebasestorage.app",messagingSenderId:"415272968385",appId:"1:415272968385:web:c7b591082474fec3343440"};
const ADMIN="golangabrielf@gmail.com";
let A={},S={},U={},db=null,auth=null;
try{[A,S,U]=window.DEMO_FB||await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-firestore.js"),import(V+"firebase-auth.js")]);const fb=A.initializeApp(firebaseConfig);db=S.getFirestore(fb);auth=U.getAuth(fb)}catch(e){console.warn("firebase offline",e)}
const {collection,getDocs,getDoc,query,where,doc,writeBatch,serverTimestamp,updateDoc}=S;
const {GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut}=U;

const PAL=[
 {bg:["#ffd27a","#f39a3a"],c:["#b8262b","#1f6fb0","#fff4dc","#2f8f6a","#6f3a9a","#f7c84f"],g:"#ffe9a8"},
 {bg:["#f9e2c8","#ef9f7a"],c:["#c2384b","#1f7f86","#e8b23b","#463a8c","#fffaf0","#e86a3a"],g:"#fff3d6"},
 {bg:["#2bb0aa","#11666f"],c:["#f6c64a","#e2583e","#fff1d6","#9b2f5f","#7fd6c4","#f39a3a"],g:"#bff5e8"},
 {bg:["#c33a3a","#6e1a2a"],c:["#f6c64a","#fff0d8","#2a9a8a","#f08a3a","#6a4aa0","#ffd9a0"],g:"#ffc6a0"},
 {bg:["#3a3488","#15123a"],c:["#f3c14b","#e8564d","#5ec8c4","#fff0d8","#c07ae0","#f39a3a"],g:"#8f86ff"},
 {bg:["#e9efb0","#9cc060"],c:["#c8352b","#f2a93b","#2b5f9e","#fff6e0","#7a3a8a","#e8604a"],g:"#fffbd0"},
 {bg:["#ffb7a0","#e2587a"],c:["#7a1f4a","#ffe7a8","#1f7f86","#f6a33a","#3b3a8c","#fff6ea"],g:"#ffe4d6"},
 {bg:["#7ec8f0","#2d6fb8"],c:["#f6c64a","#fff4dc","#d8433a","#2a9a6a","#f39a3a","#1a2f6a"],g:"#e4f6ff"}
];
function rng(s){let a=s*9301+49297;return()=>{a=(a*1103515245+12345)%2147483648;return a/2147483648}}
const petal=(r0,r1,w)=>`M0 ${-r0}C${w} ${-(r0+(r1-r0)*.3)} ${w*.7} ${-(r1-(r1-r0)*.15)} 0 ${-r1}C${-w*.7} ${-(r1-(r1-r0)*.15)} ${-w} ${-(r0+(r1-r0)*.3)} 0 ${-r0}Z`;
function mandala(seed,uid){
  const R=rng(seed*7+3),p=PAL[seed%PAL.length],C=p.c,pick=()=>C[Math.floor(R()*C.length)];
  const n=[8,12,16,10,6][Math.floor(R()*5)],cx=180,cy=175;
  let g=`<defs><radialGradient id="b${uid}" cx="50%" cy="60%" r="75%"><stop offset="0" stop-color="${p.bg[0]}"/><stop offset="1" stop-color="${p.bg[1]}"/></radialGradient><radialGradient id="h${uid}"><stop offset="0" stop-color="${p.g}" stop-opacity=".85"/><stop offset="1" stop-color="${p.g}" stop-opacity="0"/></radialGradient>`+
  `<filter id="w${uid}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>`+
  `<filter id="p${uid}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="${seed+5}"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .2 0 0 0 0 .1 0 0 0 .22 0"/></filter></defs>`;
  g+=`<rect width="360" height="300" fill="url(#b${uid})"/><circle cx="${cx}" cy="${cy}" r="230" fill="url(#h${uid})"/>`;
  // outer sun rays
  let rays="";for(let i=0;i<n*2;i++)rays+=`<path d="M-3 -150L0 -${210+R()*20}L3 -150Z" transform="rotate(${i*180/n})" fill="#fff" opacity=".28"/>`;
  let m=`<g transform="translate(${cx} ${cy})">${rays}`;
  let r=168;const rings=5+Math.floor(R()*2);
  for(let k=0;k<rings;k++){
    const kind=Math.floor(R()*5),c1=pick(),c2=pick(),c3=pick(),cnt=k%2?n:n*2,step=360/cnt,rr=r-(k===0?0:6);
    let ring="";
    if(kind===0||k===0){const w=Math.PI*rr/cnt*1.05;ring=`<path d="${petal(rr-40,rr,w)}" fill="${c1}" stroke="#3a1a10" stroke-opacity=".35" stroke-width="1.2"/><path d="${petal(rr-32,rr-8,w*.55)}" fill="${c2}"/><circle cy="${-rr+18}" r="${Math.max(2,w*.18)}" fill="${c3}"/>`;r-=34}
    else if(kind===1){ring=`<circle cy="${-rr+7}" r="7" fill="${c1}" stroke="#3a1a10" stroke-opacity=".3"/><circle cy="${-rr+7}" r="3" fill="${c2}"/>`;r-=16}
    else if(kind===2){const w=Math.PI*rr/cnt*.9;ring=`<path d="M0 ${-rr}Q${w} ${-rr+14} 0 ${-rr+26}Q${-w} ${-rr+14} 0 ${-rr}Z" fill="${c1}"/><path d="M0 ${-rr+5}L0 ${-rr+22}" stroke="${c2}" stroke-width="1.6"/>`;r-=28}
    else if(kind===3){ring=`<g transform="translate(0 ${-rr+16})"><circle r="11" fill="${C[0]}" stroke="#3a1a10" stroke-opacity=".35"/><circle r="8" fill="${c2}" opacity=".5"/><path d="M-5 -10l2 -6 3 4 3 -4 2 6z" fill="${C[0]}"/><circle cx="-3" cy="-2" r="2.5" fill="#fff" opacity=".5"/></g>`;ring=ring;r-=32}
    else{const w=Math.min(16,Math.PI*rr/(n*2));ring=`<path d="M${-w} ${-rr+18}A${w} ${w} 0 0 1 ${w} ${-rr+18}" fill="${c1}" stroke="#3a1a10" stroke-opacity=".3"/>`;r-=22}
    const useCnt=kind===3?n:kind===4?n*2:cnt;let part="";for(let i=0;i<useCnt;i++)part+=`<g transform="rotate(${i*360/useCnt+(k%2?180/useCnt:0)})">${ring}</g>`;
    m+=part+`<circle r="${r+2}" fill="none" stroke="${pick()}" stroke-width="2.5" opacity=".9"/><circle r="${r-1}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 5"/>`;
    if(r<40)break;
  }
  const rc=Math.max(r,26),ca=pick(),cb=pick();
  m+=`<circle r="${rc}" fill="${ca}" stroke="#3a1a10" stroke-opacity=".35" stroke-width="1.2"/>`;
  const s=rc*.72;
  m+= seed%3===0
    ? `<g fill="none" stroke="${cb}" stroke-width="${Math.max(2,rc*.12)}" stroke-linejoin="round"><path d="M0 ${-s}L${s*.866} ${s/2}L${-s*.866} ${s/2}Z"/><path d="M0 ${s}L${s*.866} ${-s/2}L${-s*.866} ${-s/2}Z"/></g>`
    : Array.from({length:6},(_,i)=>`<path d="${petal(2,s,s*.42)}" fill="${cb}" transform="rotate(${i*60})"/>`).join("")+`<circle r="${s*.28}" fill="${p.g}"/>`;
  m+=`</g>`;
  g+=`<g filter="url(#w${uid})"><g class="spin">${m}</g></g><rect width="360" height="300" filter="url(#p${uid})"/>`;
  return `<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
}

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nk=x=>x.replace(/־/g," ").replace(/[֑-ׇ]/g,"").replace(/ {2,}/g," ");
const len=x=>nk(x).length;
const CAP=10;let CAL={};
// חיסכון בקריאות: רשומה אחת (config/live) עם ההקדשות המאושרות לימים הקרובים וגרסת הדיבורים
let LIVE=null;
function setCal(){CAL={};if(LIVE&&LIVE.ded)for(const k in LIVE.ded)CAL[k]=LIVE.ded[k].length}
async function getLive(force){
  let c=null;try{c=JSON.parse(localStorage.getItem("dibur-live"))}catch(e){}
  if(!force&&c&&c.day===dkey(new Date())&&Date.now()-c.at<2*3600e3){LIVE=c.d;setCal();return LIVE}
  if(!db){LIVE=c&&c.d;setCal();return LIVE}
  try{const d=await getDoc(doc(db,"config","live"));LIVE=d.exists()?d.data():null;if(LIVE)try{localStorage.setItem("dibur-live",JSON.stringify({day:dkey(new Date()),at:Date.now(),d:LIVE}))}catch(e){}}
  catch(e){LIVE=c&&c.d}
  setCal();return LIVE}
async function loadCal(){await getLive(true)}
// מנהל: בונה מחדש את config/live מההקדשות המאושרות
async function rebuildLive(){
  if(!isAdmin)return;
  const from=dkey(day(-7)),t0=dkey(day(-1)),t1=dkey(day(60));
  const s=await getDocs(query(collection(db,"dedications"),where("date",">=",from)));
  const ded={};
  s.docs.map(d=>d.data()).filter(r=>r.status==="approved").forEach(r=>{for(let i=0;i<(r.days||1);i++){const k=dkey(addD(dparse(r.date),i));if(k<t0||k>t1)continue;ded[k]=ded[k]||[];if(ded[k].some(x=>x.type===r.type&&norm(x.name)===norm(r.name)))continue;ded[k].push({type:r.type,name:r.name,days:r.days||1})}});
  let v=LIVE&&LIVE.v||0;try{const o=await getDoc(doc(db,"config","live"));if(o.exists())v=o.data().v||v}catch(e){}
  const b=writeBatch(db);b.set(doc(db,"config","live"),{v,ded,at:serverTimestamp()});await b.commit();
  LIVE={v,ded};setCal();try{localStorage.setItem("dibur-live",JSON.stringify({day:dkey(new Date()),at:Date.now(),d:LIVE}))}catch(e){}
}
const left=k=>CAP-(CAL[k]||0);
const leftR=(start,n)=>{let m=CAP;for(let i=0;i<n;i++)m=Math.min(m,left(dkey(addD(dparse(start),i))));return m};
const nextFree=(start,n)=>{for(let i=0;i<60;i++){const k=dkey(addD(dparse(start),i));if(leftR(k,n)>0)return k}return null};
const TYPES=["לעילוי נשמת","לרפואת","להצלחת","לזיווג הגון של","לזרעא חייא וקיימא ל"];
// "...וקיימא ל" מתחבר לשם בלי רווח (לשרה בת רחל), ובשם באנגלית עם מקף (ל-David)
const sep=r=>/ ל$/.test(r.type||"")?(/^[A-Za-z]/.test(r.name||"")?"-":""):" ";
const tLabel=t=>t.replace(/ ל$/,"");
const day=o=>{const d=new Date();d.setDate(d.getDate()+o);return d};
const dkey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dname=d=>d.toLocaleDateString("he-IL",{weekday:"long",day:"numeric",month:"long"});
const dparse=k=>new Date(k+"T12:00");
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dshort=d=>d.toLocaleDateString("he-IL",{day:"numeric",month:"long"});
const dEnd=r=>dkey(addD(dparse(r.date),(r.days||1)-1));
const dRange=r=>(r.days||1)>1?`${dshort(dparse(r.date))} – ${dshort(addD(dparse(r.date),r.days-1))} · שבוע`:`${dname(dparse(r.date))} · יום אחד`;
const NAME_OK=/^[א-תA-Za-z ׳״.-]+$/;
const fixQ=x=>x.replace(/"/g,"״").replace(/'/g,"׳").replace(/\s+/g," ").trim();
const norm=x=>String(x||"").replace(/[׳״"'.()-]/g,"").replace(/\s+/g," ").trim().toLowerCase();
let st={fav:[],big:true,freq:2,from:8,to:22,on:true,shabbat:true,dt:0,dd:0,bg:"mix",mine:[],theme:"auto"};
try{const s=JSON.parse(localStorage.getItem("dibur")||"null");if(s)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem("dibur",JSON.stringify(st))}catch(e){}};
// צבע הכרטיס לפי שעה ביום: בוקר זהב, צהריים ים, ערב ולילה שקיעה
function setTod(){const h=new Date().getHours();document.documentElement.dataset.tod=h>=5&&h<12?"gold":h>=12&&h<17?"sea":"sun"}
// מראה: בהיר / כהה / לפי הטלפון
const darkQ=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
function applyTheme(){const r=document.documentElement;if(st.theme==="light"||st.theme==="dark")r.dataset.theme=st.theme;else delete r.dataset.theme;
  const dk=st.theme==="dark"||(st.theme!=="light"&&darkQ&&darkQ.matches);const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=dk?"#1a1614":"#fbf3e6"}
setTod();setInterval(setTod,5*60e3);applyTheme();if(darkQ&&darkQ.addEventListener)darkQ.addEventListener("change",applyTheme);
// תפריט זכוכית: הטיפה גולשת אל הכפתור שנבחר
function movePill(anim){const t=document.querySelector(".tab.on"),p=$("pill");if(!t||!p)return;p.style.width=t.offsetWidth+"px";p.style.transform=`translateX(${t.offsetLeft}px)`;if(anim){p.classList.remove("mv");void p.offsetWidth;p.classList.add("mv")}}
addEventListener("resize",()=>movePill());
let MANDS=[],PACK=[],IMGS=[],Q=[],topic="הכל",cur=0,uid=0,todays=[],isAdmin=false,favMode=false,PENDING=0,MISSING=[];

function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2000)}
function dedHTML(list){if(!list||!list.length)return"";return list.map(r=>`<div class="ded"><svg viewBox="0 0 14 18"><path d="M7 1c1 1.6 2.4 2.6 2.4 4.3A2.4 2.4 0 014.6 5.3C4.6 3.6 6 2.6 7 1z" fill="#f39a3a"/><rect x="4.5" y="8" width="5" height="9" rx="1" fill="#e8c48a"/></svg>הדיבור מוקדש ${esc(r.type)}${sep(r)}<bdi>${esc(r.name)}</bdi></div>`).join("<br>")}
// מנדלות מצוירות: לפי נושא הדיבור, לסירוגין עם מנדלות של ציוני צדיקים
function mandFor(k){
  if(!MANDS.length)return null;const x=Q[k]||{},tz=MANDS.filter(m=>!m.t),tp=MANDS.filter(m=>m.t&&x.topic&&m.t.split("|").some(t=>x.topic.startsWith(t)));
  const i=Math.floor(Math.abs(k)/(st.bg==="mix"?2:1)),L=(i%2&&tz.length)||!tp.length?tz:tp;return L.length?L[Math.floor(i/2)%L.length]:MANDS[k%MANDS.length]}
function mandImg(k){const m=mandFor(k);if(!m)return"";return `<div class="mnd"><img src="${esc(m.f)}" alt="${esc(m.he)}">${m.c?`<img class="still" src="${esc(m.f)}" alt="" style="--c:${m.c*100}%">`:""}</div>`}
function mandSmall(k){const m=mandFor(k);return m?`<img class="ms" src="${esc(m.s)}" alt="">`:mandala(k,"m"+(uid++)).replace(/ class="spin"/,"").replace(/ filter="[^"]*"/g,"").replace(/<rect width="360" height="300"\/>/g,"")}
function artInfo(k){
  const usePhoto=IMGS.length&&(st.bg==="photo"||(st.bg==="mix"&&k%2===0));
  if(usePhoto){const im=IMGS[Math.floor(k/(st.bg==="mix"?2:1))%IMGS.length];return{kind:"photo",src:im.f,credit:`${im.he} · 📷 ${im.a} · ${im.lic}`}}
  const m=mandFor(k);return m?{kind:"mand",src:m.f}:null}
function art(k,id){
  const usePhoto=IMGS.length&&(st.bg==="photo"||(st.bg==="mix"&&k%2===0));
  if(!usePhoto)return MANDS.length?mandImg(k):mandala(k,id);
  const im=IMGS[Math.floor(k/(st.bg==="mix"?2:1))%IMGS.length];
  return `<img class="photo" src="${esc(im.f)}" alt="${esc(im.he)}" loading="lazy"><span class="credit">${esc(im.he)} · 📷 ${esc(im.a)}</span>`;
}
function dedFor(i){const n=todays.length;if(n<=3)return todays;const o=(Math.abs(i)*3)%n;return [0,1,2].map(j=>todays[(o+j)%n])}
function qClass(t){const l=len(t);return "q"+(l>150?" xl":l>85?" long":"")}
function show(i,anim){
  if(!Q.length)return;cur=(i+Q.length)%Q.length;const x=Q[cur];
  $("art").innerHTML=art(cur,"a"+(uid++));$("q").textContent="״"+x.t+"״";$("q").className=qClass(x.t);$("src").textContent="("+x.s+")";
  $("ded").innerHTML=dedHTML(dedFor(cur));
  $("favBtn").classList.toggle("fav",st.fav.includes(x.t));clearTimeout(window.__pc);window.__pc=setTimeout(prepCard,700);
  if(anim){const c=$("card");c.classList.remove("fade");void c.offsetWidth;c.classList.add("fade")}
}
function go(v){
  document.querySelectorAll(".views .view").forEach(x=>x.classList.toggle("on",x.id==="v-"+(v==="fav"?"lib":v)));
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x.dataset.v===v||(["admin","login"].includes(v)&&x.dataset.v==="set")));
  movePill(true);
  if(v==="fav")renderLib(true);if(v==="lib")renderLib(false);if(v==="set")renderSet();if(v==="ded"){renderDed();loadCal().then(renderDed);refreshMine()}if(v==="admin")renderAdmin();
}
function mini(list,empty){return list.length?list.map(x=>{const k=Q.indexOf(x);return `<div class="mini" data-k="${k}"><div class="dot">${mandSmall(k)}</div><div><p>${esc(len(x.t)>95?x.t.slice(0,110)+"…":x.t)}</p><div class="sub">#${x.n||k+1} · ${esc(x.s)}</div></div></div>`}).join(""):`<div class="empty">${empty}</div>`}
function renderLib(fav){
  favMode=fav;document.querySelector("#v-lib h2").textContent=fav?"המועדפים שלי":"כל הדיבורים";
  $("search").style.display=$("topics").style.display=fav?"none":"";
  const ts=["הכל",...new Set(Q.map(x=>x.topic))];$("topics").innerHTML=ts.map(t=>`<button class="chip${t===topic?" on":""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  const w=$("search").value.trim();
  const list=fav?Q.filter(x=>st.fav.includes(x.t)):Q.filter(x=>(topic==="הכל"||x.topic===topic)&&(!w||nk(x.t).includes(nk(w))||x.s.includes(w)));
  $("libList").innerHTML=mini(list,fav?"עוד אין מועדפים. לוחצים על הלב שליד הדיבור.":"לא נמצא דיבור");
}
function renderDed(){
  $("dedType").innerHTML=TYPES.map((t,i)=>`<button type="button" class="chip${st.dt===i?" on":""}" data-dt="${i}">${tLabel(t)}</button>`).join("");
  $("dDays").innerHTML=[["יום אחד",0],["שבוע",1]].map(([l,v])=>`<button type="button" class="chip${st.dd===v?" on":""}" data-dd="${v}">${l}</button>`).join("");
  $("dDateLbl").textContent=st.dd?"מאיזה יום? (7 ימים)":"באיזה יום?";
  const n=st.dd?7:1,cur=$("dDate").value;
  $("dDate").innerHTML=Array.from({length:30},(_,i)=>{const k=dkey(day(i)),l=leftR(k,n);return `<option value="${k}"${l<=0?" disabled":""}>${i===0?"היום – ":i===1?"מחר – ":""}${dname(day(i))}${l<=0?" · מלא":l<=3?` · נשארו ${l}`:""}</option>`}).join("");
  let pick=cur&&leftR(cur,n)>0?cur:nextFree(cur&&cur>dkey(day(0))?cur:dkey(day(0)),n);if(pick)$("dDate").value=pick;
  $("dCap").innerHTML=cur&&pick!==cur&&leftR(cur,n)<=0?`<b>${dname(dparse(cur))} מלא${n>1?" (באחד מימי השבוע)":""}.</b> בחרנו לכם את היום הפנוי הבא: ${dname(dparse(pick))}`:`בכל יום עד ${CAP} הקדשות. ימים מלאים מסומנים "מלא".`;
  $("dPrev").innerHTML=dedHTML([{type:TYPES[st.dt],name:$("dName").value.trim()||"פלוני בן פלונית"}]);
  const today=dkey(new Date());
  const tag=r=>r.status==="approved"?(dEnd(r)<today?`<span class="tag gone">הסתיים</span>`:`<span class="tag">אושר ✓</span>`):dEnd(r)<today?`<span class="tag gone">לא פורסם</span>`:`<span class="tag wait">ממתין לאישור</span>`;
  $("myDed").innerHTML=st.mine.length?st.mine.slice().reverse().map(r=>`<div class="req"><b>${esc(r.type)}${sep(r)}${esc(r.name)}</b>${tag(r)}<div class="sub">${esc(dRange(r))}</div></div>`).join(""):`<div class="sub" style="padding:6px 0">עדיין לא שלחתם הקדשה</div>`;
}
async function refreshMine(){
  if(!st.mine.length)return;let ch=false;await getLive(false);if(!LIVE||!LIVE.ded)return;
  for(const r of st.mine){if(r.status==="approved")continue;const l=LIVE.ded[r.date]||[];if(l.some(x=>x.type===r.type&&x.name===r.name)){r.status="approved";ch=true}}
  if(ch){save();if(document.querySelector("#v-ded.on"))renderDed()}
}
function hrs(){const r=[];for(let h=st.from;h<=st.to;h+=st.freq)r.push(h);return r}
function renderSet(){
  $("theme").innerHTML=[["light","בהיר"],["dark","כהה"],["auto","לפי הטלפון"]].map(([v,l])=>`<button class="chip${st.theme===v?" on":""}" data-th="${v}">${l}</button>`).join("");
  $("size").innerHTML=[[0,"רגיל"],[1,"גדול"]].map(([v,l])=>`<button class="chip${+st.big===v?" on":""}" data-z="${v}">${l}</button>`).join("");
  $("bgBox").style.display=IMGS.length?"":"none";$("credNote").style.display=IMGS.length?"":"none";
  $("bgSel").innerHTML=[["mix","מתחלף"],["photo","תמונות"],["mandala","מנדלות"]].map(([v,l])=>`<button class="chip${st.bg===v?" on":""}" data-bg="${v}">${l}</button>`).join("");
  $("credits").innerHTML=IMGS.map(im=>`<div class="sub" style="padding:3px 0">${esc(im.he)} – ${esc(im.a)} · ${esc(im.lic)} · <a href="${esc(im.src)}" target="_blank" rel="noopener">מקור</a></div>`).join("")+(MANDS.length?`<div class="sub" style="padding:3px 0">המנדלות המצוירות נוצרו בעזרת בינה מלאכותית (Gemini)</div>`:"");
  $("freq").innerHTML=[[1,"כל שעה"],[2,"כל שעתיים"],[3,"כל 3 שעות"],[4,"כל 4 שעות"],[24,"פעם ביום"]].map(([v,l])=>`<button class="chip${st.freq===v?" on":""}" data-f="${v}">${l}</button>`).join("");
  const opt=sel=>Array.from({length:24},(_,h)=>`<option value="${h}"${h===sel?" selected":""}>${String(h).padStart(2,"0")}:00</option>`).join("");
  $("fromBtn").textContent=String(st.from).padStart(2,"0")+":00";$("toBtn").textContent=String(st.to).padStart(2,"0")+":00";$("from").innerHTML=opt(st.from);$("to").innerHTML=opt(st.to);$("on").checked=st.on;$("shabbat").checked=st.shabbat;
  $("times").innerHTML=st.on?hrs().map(h=>`<b>${String(h).padStart(2,"0")}:00</b>`).join(""):`<span class="sub">ההתראות כבויות</span>`;
  $("adminBtn").innerHTML=isAdmin?`ניהול הקדשות${PENDING?` <span class="badge">${PENDING} ממתינות</span>`:""}`:"כניסת מנהל";
}
async function countPending(){if(!isAdmin)return;try{const s=await getDocs(query(collection(db,"dedications"),where("status","==","pending")));PENDING=s.docs.filter(d=>dEnd(d.data())>=dkey(new Date())).length}catch(e){}if(document.querySelector("#v-set.on"))renderSet()}
// עדכון למבקש בוואטסאפ (חינם: נפתח וואטסאפ עם הודעה מוכנה, גולן לוחץ "שלח")
function waNum(p){let d=String(p||"").replace(/[^0-9+]/g,"");if(d.startsWith("+"))return d.slice(1);d=d.replace(/\D/g,"");if(d.startsWith("00"))return d.slice(2);if(d.startsWith("0"))return "972"+d.slice(1);return d}
function waLink(r){const t=`שלום! 🙏\nההקדשה "${r.type}${sep(r)}${r.name}" אושרה ועלתה באפליקציה "דיבור של אמת" – ${dRange(r)}.\nתודה שאתם מרבים דיבור של אמת בעולם.\nhttps://golan-code.github.io/dibur-shel-emet/`;return `https://wa.me/${waNum(r.phone)}?text=${encodeURIComponent(t)}`}
const waSent=()=>{try{return JSON.parse(localStorage.getItem("dibur-wa"))||[]}catch(e){return[]}};
async function renderAdmin(){
  if(!isAdmin){go("login");return}
  $("adminWho").textContent="מחובר כ-"+auth.currentUser.email+" · רק אתה רואה את המסך הזה";
  $("admin").innerHTML=`<div class="load">טוען…</div>`;
  try{
    const pk=await getDoc(doc(db,"config","pack"));PACK=pk.exists()?(pk.data().list||[]):[];const pm=new Map(PACK.map(x=>[x.n,x]));MISSING=BUNDLE.filter(x=>{const o=pm.get(x.n);return !o||o.t!==x.t||o.s!==x.s||o.topic!==x.topic});
    $("sayCount").textContent=`${PACK.length} דיבורים בשרת`+(MISSING.length?` · ${MISSING.length} חדשים/מעודכנים מחכים`:" · הכל מעודכן");
    $("seedBtn").textContent=MISSING.length?`עדכון (${MISSING.length})`:"מעודכן ✓";$("seedBtn").disabled=!MISSING.length;
    const snap=await getDocs(query(collection(db,"dedications"),where("date",">=",dkey(day(-7)))));
    const rows=[];for(const d of snap.docs){const r={id:d.id,...d.data()};if(r.status!=="approved"||dEnd(r)>=dkey(new Date())){try{const c=await getDoc(doc(db,"dedicationContacts",d.id));if(c.exists())r.phone=c.data().phone}catch(e){}}rows.push(r)}
    const today=dkey(new Date()),live=rows.filter(r=>dEnd(r)>=today),old=rows.length-live.length;
    const byDate=(a,b)=>a.date.localeCompare(b.date);
    const pend=live.filter(r=>r.status!=="approved").sort(byDate),appr=live.filter(r=>r.status==="approved").sort(byDate);
    const over=(a,b)=>a.date<=dEnd(b)&&b.date<=dEnd(a);
    const dup=r=>live.some(o=>o.id!==r.id&&o.type===r.type&&norm(o.name)===norm(r.name)&&over(o,r));
    const onToday=appr.filter(r=>r.date<=today).length;
    PENDING=pend.length;CAL={};appr.forEach(r=>{for(let i=0;i<(r.days||1);i++){const k=dkey(addD(dparse(r.date),i));CAL[k]=(CAL[k]||0)+1}});
    if(!LIVE||LIVE.ded===undefined){await getLive(true);if(!LIVE)await rebuildLive()}
    const full=r=>leftR(r.date,r.days||1)<=0;
    const load7=Array.from({length:7},(_,i)=>{const k=dkey(day(i)),c=CAL[k]||0;return `<div class="${c>=CAP?"full":c>=CAP-2?"near":""}">${i===0?"היום":i===1?"מחר":dshort(day(i)).split(" ")[0]+"/"+(day(i).getMonth()+1)}<b>${c}/${CAP}</b></div>`}).join("");
    const card=(r,p)=>`<div class="req" data-id="${esc(r.id)}"><div class="nmrow"><b>${esc(r.type)}${sep(r)}<span class="nm">${esc(r.name)}</span></b>${p?`<button class="edit" data-edit="${esc(r.id)}" aria-label="תיקון שם">✎ תיקון</button>`:""}</div>
      ${p&&full(r)?`<span class="tag warn">📅 ${(r.days||1)>1?"יש יום מלא בשבוע הזה":"היום הזה מלא"} (${CAP}/${CAP})</span><button class="chip sm2" data-move="${esc(r.id)}" data-to="${nextFree(r.date,r.days||1)}">העבר ל${dname(dparse(nextFree(r.date,r.days||1)))}</button>`:""}${dup(r)?`<span class="tag warn">כפילות? יש כבר הקדשה זהה</span>`:""}${p&&/[A-Za-z]/.test(r.name)?`<span class="tag">אנגלית</span>`:""}
      <div class="sub">${esc(dRange(r))}${r.from?" · מאת "+esc(r.from):""}${r.phone?` · <span dir="ltr" style="white-space:nowrap">${esc(r.phone)}</span>`:""}</div>
      <div class="acts2">${p?`<button class="btn main sm" data-ok="${esc(r.id)}">אישור</button><button class="chip" data-del="${esc(r.id)}">דחייה</button>`:`<span class="tag">${r.date<=today?"באוויר עכשיו":"מתוכנן"}</span>${r.phone?(waSent().includes(r.id)?`<span class="tag">📲 עודכן ✓</span>`:`<a class="btn wa sm" data-wa="${esc(r.id)}" href="${esc(waLink(r))}" target="_blank" rel="noopener">📲 עדכון בוואטסאפ</a>`):""}<button class="chip sm2" data-del="${esc(r.id)}">מחיקה</button>`}</div></div>`;
    $("admin").innerHTML=`<div class="stats"><div><b>${pend.length}</b><span>ממתינות</span></div><div><b>${onToday}</b><span>באוויר היום</span></div><div><b>${appr.length-onToday}</b><span>מתוכננות</span></div></div><span class="lbl">עומס בשבוע הקרוב (מאושרות)</span><div class="load7">${load7}</div>`+
      (pend.length?`<button class="btn main" id="okAll" style="width:100%;margin:4px 0 10px">אישור הכל (${pend.length})</button><div class="box"><span class="lbl">ממתינות לאישור</span>${pend.map(r=>card(r,1)).join("")}</div>`:`<div class="box empty" style="padding:18px">אין בקשות שממתינות 🙏</div>`)+
      (appr.length?`<div class="box"><span class="lbl">באוויר ומתוכננות</span>${appr.map(r=>card(r,0)).join("")}</div>`:"")+
      (old?`<div class="sub" style="text-align:center">${old} הקדשות מהשבוע האחרון שזמנן עבר הוסתרו</div>`:"");
    $("okAll")&&($("okAll").onclick=async()=>{try{const b=writeBatch(db);const go2=pend.filter(r=>!full(r));go2.forEach(r=>b.update(doc(db,"dedications",r.id),{status:"approved"}));await b.commit();await rebuildLive();toast(`${go2.length} הקדשות אושרו`+(pend.length>go2.length?` · ${pend.length-go2.length} על ימים מלאים נשארו`:""));await loadToday();renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}});
  }catch(e){$("admin").innerHTML=`<div class="sub">שגיאה בטעינה: ${esc(e.code||e.message)}</div>`}
}
function showBig(k){const x=Q[k];$("bigArt").innerHTML=art(k,"b"+(uid++));$("bigQ").textContent="״"+x.t+"״";$("bigQ").className=qClass(x.t);$("bigSrc").textContent="("+x.s+")";$("bigDed").innerHTML=dedHTML(dedFor(k));$("bigFav").classList.toggle("fav",st.fav.includes(x.t));$("big").dataset.k=k;$("big").classList.add("on")}
function pop(){
  if(!Q.length)return;const k=Math.floor(Math.random()*Q.length),x=Q[k];
  if(st.big){showBig(k);return}
  $("noteIcon").innerHTML=mandSmall(k);
  const n=$("note");n.dataset.k=k;n.classList.add("on");
  $("noteMore").hidden=!fitNote(nk(x.t));
  n.ms=Math.min(15000,Math.max(6000,2500+len(x.t)*55));noteTimer();
}
function fitNote(txt){ // מציג עד 5 שורות; אם ארוך יותר — חותך במילה שלמה ומוסיף "…" (בלי line-clamp, שנשבר בספארי)
  const p=$("noteTxt");p.textContent=txt;if(p.scrollHeight<=p.clientHeight+1)return false;
  const w=txt.split(" ");let lo=1,hi=w.length;
  while(lo<hi){const m=(lo+hi+1)>>1;p.textContent=w.slice(0,m).join(" ")+"…";if(p.scrollHeight<=p.clientHeight+1)lo=m;else hi=m-1}
  p.textContent=w.slice(0,lo).join(" ")+"…";return true}
function noteTimer(){const n=$("note");clearTimeout(pop.t);if(n.held)return;pop.t=setTimeout(()=>n.classList.remove("on"),n.ms||6000)}
["pointerenter","touchstart"].forEach(ev=>$("note").addEventListener(ev,()=>{$("note").held=true;clearTimeout(pop.t)},{passive:true}));
["pointerleave","touchend","touchcancel"].forEach(ev=>$("note").addEventListener(ev,()=>{$("note").held=false;noteTimer()},{passive:true}));
const toggleFav=t=>{const i=st.fav.indexOf(t);i<0?st.fav.push(t):st.fav.splice(i,1);save();toast(i<0?"נשמר במועדפים":"הוסר מהמועדפים");return i<0};

$("nextBtn").onclick=()=>{let n;do{n=Math.floor(Math.random()*Q.length)}while(n===cur&&Q.length>1);show(n,true)};
$("favBtn").onclick=()=>{toggleFav(Q[cur].t);show(cur)};
$("bigFav").onclick=()=>$("bigFav").classList.toggle("fav",toggleFav(Q[+$("big").dataset.k].t));
const SITE="https://golan-code.github.io/dibur-shel-emet/";
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
function wrapLines(ctx,text,w){const words=text.split(" ");const L=[];let line="";for(const wd of words){const t=line?line+" "+wd:wd;if(ctx.measureText(t).width>w&&line){L.push(line);line=wd}else line=t}if(line)L.push(line);return L}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
// כרטיס שיתוף: תמונה מעוצבת של החיזוק (נוצרת בטלפון, בלי שרת)
async function makeCard(k){
  const x=Q[k],W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  try{await Promise.all(['900 40px "Frank Ruhl Libre"','700 40px "Frank Ruhl Libre"','500 40px "Frank Ruhl Libre"','500 30px Rubik','700 30px Rubik'].map(f=>document.fonts.load(f,"אבג")))}catch(e){}
  g.direction="rtl";g.textAlign="center";g.textBaseline="alphabetic";
  const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,"#ffd98f");bg.addColorStop(1,"#f4a27f");g.fillStyle=bg;g.fillRect(0,0,W,H);
  const M=44,CW=W-2*M,CH=H-2*M;g.save();g.shadowColor="rgba(120,50,10,.28)";g.shadowBlur=40;g.shadowOffsetY=12;rr(g,M,M,CW,CH,46);g.fillStyle="#fff8ec";g.fill();g.restore();
  const AH=560,a=artInfo(k);g.save();rr(g,M,M,CW,CH,46);g.clip();g.beginPath();g.rect(M,M,CW,AH);g.clip();g.fillStyle="#fbf3e2";g.fillRect(M,M,CW,AH);
  if(a){try{const im=await loadImg(a.src);
    if(a.kind==="mand"){const s2=AH-36;g.save();g.beginPath();g.arc(W/2,M+18+s2/2,s2/2-2,0,7);g.clip();g.drawImage(im,W/2-s2/2,M+18,s2,s2);g.restore()}
    else{const r=Math.max(CW/im.width,AH/im.height),iw=im.width*r,ih=im.height*r;g.drawImage(im,M+(CW-iw)/2,M+(AH-ih)/2,iw,ih)}}catch(e){}}
  const fade=g.createLinearGradient(0,M+AH-120,0,M+AH);fade.addColorStop(0,"rgba(255,248,236,0)");fade.addColorStop(1,"rgba(255,248,236,1)");g.fillStyle=fade;g.fillRect(M,M+AH-120,CW,120);g.restore();
  if(a&&a.credit){g.font='500 19px Rubik';g.textAlign="left";g.direction="rtl";g.fillStyle="rgba(60,40,20,.7)";g.fillText(a.credit,M+24,M+AH-16);g.textAlign="center"}
  rr(g,W-M-96,M+14,74,38,19);g.fillStyle="rgba(255,248,236,.85)";g.fill();g.font='700 24px "Frank Ruhl Libre"';g.fillStyle="#7a5a3a";g.textAlign="center";g.fillText("בס״ד",W-M-59,M+41);g.textAlign="center";
  const ded=dedFor(k).slice(0,3),dedH=ded.length?ded.length*58+14:0,top=M+AH+36,bottom=H-M-150-dedH;
  const q="״"+x.t+"״";let fs=60,L;for(;fs>=30;fs-=2){g.font=`700 ${fs}px "Frank Ruhl Libre"`;L=wrapLines(g,q,CW-130);if(L.length*fs*1.55+fs*1.6<=bottom-top)break}
  const lh=fs*1.55,blockH=L.length*lh+fs*1.4;let y=top+Math.max(0,(bottom-top-blockH)/2)+fs;
  g.fillStyle="#2a1d14";for(const l of L){g.fillText(l,W/2,y);y+=lh}
  g.font=`500 ${Math.round(Math.max(24,fs*.5))}px "Frank Ruhl Libre"`;g.fillStyle="#7a5a3a";g.fillText("("+x.s+")",W/2,y+fs*.15);
  let dy=H-M-140-dedH+10;g.font='500 27px Rubik';
  for(const r of ded){const t="הדיבור מוקדש "+r.type+sep(r)+r.name,tw=Math.min(g.measureText(t).width,CW-140)+80;rr(g,W/2-tw/2,dy,tw,46,23);g.fillStyle="#fbe6c6";g.fill();
    g.fillStyle="#f39a3a";g.beginPath();g.ellipse(W/2+tw/2-30,dy+15,5,8,0,0,7);g.fill();g.fillStyle="#e8c48a";g.fillRect(W/2+tw/2-34,dy+22,8,15);
    g.fillStyle="#6a4a2a";g.fillText(t,W/2-10,dy+32,CW-160);dy+=58}
  g.strokeStyle="#e9cfa3";g.lineWidth=2;g.beginPath();g.moveTo(M+90,H-M-112);g.lineTo(W-M-90,H-M-112);g.stroke();
  g.fillStyle="#c9962f";g.font='26px serif';g.fillText("✦",W/2,H-M-103);
  g.font='900 44px "Frank Ruhl Libre"';g.fillStyle="#a3261d";g.fillText("דיבור של אמת",W/2,H-M-50);
  g.font='500 22px Rubik';g.fillStyle="#7a5a3a";g.fillText("חיזוקים מדברי רבי נחמן מברסלב לאורך היום",W/2,H-M-18);
  return await new Promise(ok=>c.toBlob(ok,"image/jpeg",.9))}
let CARD={k:-1,blob:null};
async function prepCard(){const k=cur;try{const b=await makeCard(k);if(k===cur)CARD={k,blob:b}}catch(e){}}
async function shareCard(){
  const x=Q[cur];const txt=`מתוך "דיבור של אמת" – חיזוקים מדברי רבי נחמן\n${SITE}`;
  let b=CARD.k===cur&&CARD.blob;
  if(b){const f=new File([b],"dibur-shel-emet.jpg",{type:"image/jpeg"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:txt});return}catch(e){if(e.name==="AbortError")return}}}
  else{toast("מכין תמונה…");await prepCard();b=CARD.blob}
  if(!b){const t=`״${nk(x.t)}״\n(${x.s})\n\n${txt}`;if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==="AbortError")return}}navigator.clipboard?.writeText(t).then(()=>toast("הועתק"));return}
  const u=URL.createObjectURL(b);$("shareImg").src=u;$("shareDl").href=u;$("shareBox").classList.add("on")}
$("shareBtn").onclick=shareCard;
$("shareBox").onclick=e=>{if(e.target.id==="shareBox"||e.target.id==="shareClose")$("shareBox").classList.remove("on")};
$("shareGo").onclick=async()=>{const f=new File([CARD.blob],"dibur-shel-emet.jpg",{type:"image/jpeg"});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:`מתוך "דיבור של אמת"\n${SITE}`})}catch(e){}}else{$("shareDl").click()}};
$("tabs").onclick=e=>{if($("tabs").dataset.skip)return;const b=e.target.closest(".tab");if(b)go(b.dataset.v)};
// גרירת טיפת הזכוכית באצבע: הטיפה הולכת עם האצבע, ובשחרור נבחר הכפתור שמתחתיה
{const T=$("tabs");let dr=null;
  const tabAt=x=>{let best=null,bd=1e9;T.querySelectorAll(".tab").forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(x-(r.left+r.width/2));if(d<bd){bd=d;best=b}});return best};
  T.addEventListener("pointerdown",e=>{dr={x0:e.clientX,id:e.pointerId,on:false}});
  T.addEventListener("pointermove",e=>{if(!dr)return;
    if(!dr.on){if(Math.abs(e.clientX-dr.x0)<8)return;dr.on=true;try{T.setPointerCapture(dr.id)}catch(er){}$("pill").classList.add("drag")}
    const r=T.getBoundingClientRect(),p=$("pill"),w=p.offsetWidth;const x=Math.max(4,Math.min(r.width-6-w,e.clientX-r.left-w/2));p.style.transform=`translateX(${x}px)`;
    const t=tabAt(e.clientX);T.querySelectorAll(".tab").forEach(b=>b.classList.toggle("hov",b===t))});
  const end=e=>{if(!dr)return;const was=dr.on;dr=null;$("pill").classList.remove("drag");T.querySelectorAll(".tab.hov").forEach(b=>b.classList.remove("hov"));if(!was)return;
    T.dataset.skip="1";setTimeout(()=>{delete T.dataset.skip},60);const t=tabAt(e.clientX);if(t)go(t.dataset.v);else movePill(true)};
  T.addEventListener("pointerup",end);T.addEventListener("pointercancel",end)}
document.addEventListener("click",async e=>{
  const m=e.target.closest(".mini");if(m){show(+m.dataset.k,true);go("home");return}
  const c=e.target.closest(".chip");
  if(c&&c.dataset.t!==undefined){topic=c.dataset.t;renderLib(false);return}
  if(c&&c.dataset.dt!==undefined){st.dt=+c.dataset.dt;save();renderDed();return}
  if(c&&c.dataset.th!==undefined){st.theme=c.dataset.th;save();applyTheme();renderSet();return}
  if(c&&c.dataset.z!==undefined){st.big=c.dataset.z==="1";save();renderSet();return}
  if(c&&c.dataset.bg!==undefined){st.bg=c.dataset.bg;save();renderSet();show(cur);return}
  if(c&&c.dataset.f!==undefined){st.freq=+c.dataset.f;save();renderSet();return}
  if(c&&c.dataset.dd!==undefined){st.dd=+c.dataset.dd;save();renderDed();return}
  const ed=e.target.closest("[data-edit]");if(ed){const box=ed.closest(".req"),sp=box.querySelector(".nm");if(box.querySelector(".nmEdit"))return;
    sp.outerHTML=`<span class="nmEdit"><input type="text" value="${esc(sp.textContent)}" maxlength="60"><button class="btn main sm" data-save="${esc(ed.dataset.edit)}">שמירה</button></span>`;ed.remove();box.querySelector("input").focus();return}
  const sv=e.target.closest("[data-save]");if(sv){const v=fixQ(sv.previousElementSibling.value);if(v.length<2||!NAME_OK.test(v)){toast("שם לא תקין");return}
    try{await updateDoc(doc(db,"dedications",sv.dataset.save),{name:v});await rebuildLive();toast("השם תוקן");renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}return}
  const wa=e.target.closest("[data-wa]");if(wa){const L=waSent();L.push(wa.dataset.wa);try{localStorage.setItem("dibur-wa",JSON.stringify(L.slice(-200)))}catch(er){}setTimeout(renderAdmin,800);return}
  const mv=e.target.closest("[data-move]");if(mv){try{await updateDoc(doc(db,"dedications",mv.dataset.move),{date:mv.dataset.to});await rebuildLive();toast("ההקדשה הועברה");renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}return}
  const ok=e.target.closest("[data-ok]");if(ok){const rr=(await getDoc(doc(db,"dedications",ok.dataset.ok))).data();if(rr&&leftR(rr.date,rr.days||1)<=0){toast("היום מלא – העבירו קודם ליום פנוי");return}try{await updateDoc(doc(db,"dedications",ok.dataset.ok),{status:"approved"});await rebuildLive();toast("ההקדשה אושרה ועלתה לאוויר");await loadToday();renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}return}
  const del=e.target.closest("[data-del]");if(del){try{const b=writeBatch(db);b.delete(doc(db,"dedications",del.dataset.del));b.delete(doc(db,"dedicationContacts",del.dataset.del));await b.commit();await rebuildLive();toast("נמחק");await loadToday();renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}}
});
$("dName").oninput=renderDed;
$("dDate").onchange=renderDed;
$("dedForm").onsubmit=async e=>{e.preventDefault();const name=fixQ($("dName").value);const fr=fixQ($("dFrom").value);if(name.length<2){toast("כתבו שם");return}if(!NAME_OK.test(name)||(fr&&!NAME_OK.test(fr))){toast("אפשר רק אותיות (עברית או אנגלית), בלי מספרים, סוגריים וקישורים");return}
  const td=dkey(new Date());st.sent=(st.sent||[]).filter(x=>x===td);if(st.sent.length>=3){toast("אפשר לשלוח עד 3 בקשות ביום מכל מכשיר");return}
  await loadCal();if(leftR($("dDate").value,st.dd?7:1)<=0){toast("היום הזה התמלא הרגע – בחרנו את הבא הפנוי");renderDed();return}
  const btn=e.submitter||$("dedForm").querySelector("button[type=submit]");btn.disabled=true;
  try{const b=writeBatch(db),ref=doc(collection(db,"dedications"));
    const r={type:TYPES[st.dt],name:name.slice(0,60),date:$("dDate").value,days:st.dd?7:1,from:fr.slice(0,60),status:"pending",createdAt:serverTimestamp()};
    b.set(ref,r);const ph=$("dPhone").value.trim().slice(0,20);if(ph)b.set(doc(db,"dedicationContacts",ref.id),{phone:ph});
    await b.commit();st.mine.push({id:ref.id,type:r.type,name:r.name,date:r.date,days:r.days});if(st.mine.length>20)st.mine=st.mine.slice(-20);st.sent.push(td);save();
    $("dName").value="";$("dFrom").value="";$("dPhone").value="";renderDed();toast("הבקשה נשלחה לאישור – תודה!");
  }catch(er){toast("השליחה נכשלה, נסו שוב");console.error(er)}finally{btn.disabled=false}};
$("search").oninput=()=>renderLib(false);
$("from").onchange=e=>{st.from=+e.target.value;if(st.to<st.from)st.to=st.from;save();renderSet()};
$("to").onchange=e=>{st.to=+e.target.value;if(st.to<st.from)st.from=st.to;save();renderSet()};
$("on").onchange=e=>{st.on=e.target.checked;save();renderSet()};
$("shabbat").onchange=e=>{st.shabbat=e.target.checked;save()};
$("demoBtn").onclick=pop;
// גלגל שעות כמו בשעון של האייפון (מצויר בקוד, נראה אותו דבר גם באנדרואיד)
{const RH=40,hh=h=>String(h).padStart(2,"0")+":00",val=el=>Math.max(0,Math.min(23,Math.round(el.scrollTop/RH)));
  const paint=el=>{const t=el.scrollTop;el.querySelectorAll("div").forEach((d,h)=>{const x=Math.max(-3,Math.min(3,(h*RH-t)/RH));d.style.transform=`rotateX(${-x*22}deg) scale(${1-Math.abs(x)*.08})`;d.classList.toggle("sel",Math.abs(x)<.5)})};
  const sum=()=>{const f=val($("wFrom")),t=val($("wTo"));$("wSum").textContent=t<f?"שעת הסיום לפני שעת ההתחלה, נתקן לבד":`חיזוקים בין ${hh(f)} ל-${hh(t)}`};
  const build=(el,v)=>{el.innerHTML=Array.from({length:24},(_,h)=>`<div data-h="${h}">${hh(h)}</div>`).join("");el.scrollTop=v*RH;paint(el);
    el.onscroll=()=>{requestAnimationFrame(()=>paint(el));sum()};el.onclick=e=>{const d=e.target.closest("[data-h]");if(d)el.scrollTo({top:+d.dataset.h*RH,behavior:"smooth"})}};
  const open=()=>{$("wsheet").classList.add("on");build($("wFrom"),st.from);build($("wTo"),st.to);sum()};
  const close=()=>{if(!$("wsheet").classList.contains("on"))return;st.from=val($("wFrom"));st.to=val($("wTo"));if(st.to<st.from)st.to=st.from;save();$("wsheet").classList.remove("on");renderSet()};
  $("fromBtn").onclick=open;$("toBtn").onclick=open;$("wDone").onclick=close;$("wback").onclick=close}
$("adminBtn").onclick=()=>isAdmin?go("admin"):go("login");
$("gLogin").onclick=async()=>{if(!auth){toast("אין חיבור לשרת");return}const p=new GoogleAuthProvider();try{await signInWithPopup(auth,p)}catch(er){if(er.code==="auth/popup-blocked"||er.code==="auth/operation-not-supported-in-this-environment")await signInWithRedirect(auth,p);else if(er.code!=="auth/popup-closed-by-user")toast("הכניסה נכשלה")}};
$("loginBack").onclick=()=>go("set");
$("logout").onclick=async()=>{await signOut(auth);go("set")};
$("seedBtn").onclick=async()=>{$("seedBtn").disabled=true;try{const b=writeBatch(db);const up=MISSING.slice(0,400);up.forEach(x=>b.set(doc(db,"sayings","s"+String(x.n).padStart(4,"0")),x));
    const bn=new Set(BUNDLE.map(x=>x.n)),list=[...PACK.filter(x=>!bn.has(x.n)),...BUNDLE].sort((a,c)=>a.n-c.n),v=Date.now();b.set(doc(db,"config","pack"),{v,list});await b.commit();
    LIVE=LIVE||{ded:{}};LIVE.v=v;await updateDoc(doc(db,"config","live"),{v}).catch(()=>rebuildLive());toast(`${up.length} דיבורים עודכנו בשרת`);renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}finally{}};
$("bigClose").onclick=()=>$("big").classList.remove("on");
$("big").onclick=e=>{if(e.target.id==="big")$("big").classList.remove("on")};
const openNote=()=>{const n=$("note");n.classList.remove("on");n.held=false;clearTimeout(pop.t);const k=+n.dataset.k;show(k);showBig(k)};
$("note").onclick=openNote;$("note").onkeydown=e=>{if(e.key==="Enter")openNote()};

if(auth)onAuthStateChanged(auth,u=>{
  isAdmin=!!(u&&u.email===ADMIN&&u.emailVerified);
  if(u&&!isAdmin){toast("אין הרשאת מנהל לחשבון הזה");signOut(auth);return}
  if(isAdmin){countPending();if(document.querySelector("#v-login.on"))go("admin")}
  if(document.querySelector("#v-set.on"))renderSet();
});
if(auth)getRedirectResult(auth).catch(()=>{});

async function loadToday(){
  await getLive(false);
  if(LIVE&&LIVE.ded)todays=(LIVE.ded[dkey(new Date())]||[]).slice().sort((a,b)=>(a.days||1)-(b.days||1));
  else if(db){try{const t=dkey(new Date()),keys=Array.from({length:7},(_,i)=>dkey(day(-i)));// גיבוי עד שהרשומה config/live תיווצר
    const s=await getDocs(query(collection(db,"dedications"),where("status","==","approved"),where("date","in",keys)));
    todays=s.docs.map(d=>d.data()).filter(r=>dEnd(r)>=t).sort((a,b)=>(a.days||1)-(b.days||1))}catch(e){todays=[]}}
  {const seen=new Set();todays=todays.filter(r=>{const k=r.type+"|"+norm(r.name);if(seen.has(k))return false;seen.add(k);return true})}
  if(LIVE&&LIVE.v&&LIVE.v!==st.packV&&db){try{const p=await getDoc(doc(db,"config","pack"));if(p.exists()&&p.data().list&&p.data().list.length){const L=p.data().list.slice().sort((a,b)=>a.n-b.n);try{localStorage.setItem("dibur-pack",JSON.stringify(L))}catch(e){}st.packV=LIVE.v;save();Q=L;cur=Math.min(cur,Q.length-1)}}catch(e){}}
  if(Q.length)show(cur);
}
let BUNDLE=[];
(async()=>{
  try{BUNDLE=await (await fetch("sayings.json")).json()}catch(e){BUNDLE=[]}
  try{IMGS=await (await fetch("images.json")).json()}catch(e){IMGS=[]}
  try{MANDS=await (await fetch("mandalas.json")).json()}catch(e){MANDS=[]}
  let pk=null;try{pk=JSON.parse(localStorage.getItem("dibur-pack"))}catch(e){}
  {const p=$("pill");p.style.transition="none";movePill();void p.offsetWidth;p.style.transition=""}
  Q=pk&&pk.length>=BUNDLE.length?pk:BUNDLE.slice();cur=Math.floor(Math.random()*Math.max(1,Q.length));show(cur);
  loadToday();
  if(st.on)setTimeout(pop,3000);
})();
