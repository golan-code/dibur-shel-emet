const V="https://www.gstatic.com/firebasejs/10.12.2/";
const firebaseConfig={apiKey:"AIzaSyDfGEdKmia3HPg10rbVi6MlbRx5P3oedsE",authDomain:"dibur-shel-emet.firebaseapp.com",projectId:"dibur-shel-emet",storageBucket:"dibur-shel-emet.firebasestorage.app",messagingSenderId:"415272968385",appId:"1:415272968385:web:c7b591082474fec3343440"};
const ADMIN="golangabrielf@gmail.com";
let A={},S={},U={},db=null,auth=null;
try{[A,S,U]=await Promise.all([import(V+"firebase-app.js"),import(V+"firebase-firestore.js"),import(V+"firebase-auth.js")]);const fb=A.initializeApp(firebaseConfig);db=S.getFirestore(fb);auth=U.getAuth(fb)}catch(e){console.warn("firebase offline",e)}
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
const nk=x=>x.replace(/[֑-ׇ]/g,"").replace(/־/g," ");
const len=x=>nk(x).length;
const TYPES=["לעילוי נשמת","לרפואת","להצלחת","לזיווג הגון של"];
const day=o=>{const d=new Date();d.setDate(d.getDate()+o);return d};
const dkey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const dname=d=>d.toLocaleDateString("he-IL",{weekday:"long",day:"numeric",month:"long"});
const dparse=k=>new Date(k+"T12:00");
let st={fav:[],big:true,freq:2,from:8,to:22,on:true,shabbat:true,dt:0,mine:[]};
try{const s=JSON.parse(localStorage.getItem("dibur")||"null");if(s)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem("dibur",JSON.stringify(st))}catch(e){}};
let Q=[],topic="הכל",cur=0,uid=0,todays=[],isAdmin=false,favMode=false;

function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2000)}
function dedHTML(list){if(!list||!list.length)return"";return list.map(r=>`<div class="ded"><svg viewBox="0 0 14 18"><path d="M7 1c1 1.6 2.4 2.6 2.4 4.3A2.4 2.4 0 014.6 5.3C4.6 3.6 6 2.6 7 1z" fill="#f39a3a"/><rect x="4.5" y="8" width="5" height="9" rx="1" fill="#e8c48a"/></svg>הדיבור מוקדש ${esc(r.type)} ${esc(r.name)}</div>`).join("<br>")}
function qClass(t){const l=len(t);return "q"+(l>150?" xl":l>85?" long":"")}
function show(i,anim){
  if(!Q.length)return;cur=(i+Q.length)%Q.length;const x=Q[cur];
  $("art").innerHTML=mandala(cur,"a"+(uid++));$("q").textContent="״"+x.t+"״";$("q").className=qClass(x.t);$("src").textContent="("+x.s+")";
  $("ded").innerHTML=dedHTML(todays);
  $("favBtn").classList.toggle("fav",st.fav.includes(x.t));
  if(anim){const c=$("card");c.classList.remove("fade");void c.offsetWidth;c.classList.add("fade")}
}
function go(v){
  document.querySelectorAll(".views .view").forEach(x=>x.classList.toggle("on",x.id==="v-"+(v==="fav"?"lib":v)));
  document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x.dataset.v===v||(["admin","login"].includes(v)&&x.dataset.v==="set")));
  if(v==="fav")renderLib(true);if(v==="lib")renderLib(false);if(v==="set")renderSet();if(v==="ded")renderDed();if(v==="admin")renderAdmin();
}
function mini(list,empty){return list.length?list.map(x=>{const k=Q.indexOf(x);return `<div class="mini" data-k="${k}"><div class="dot">${mandala(k,"m"+(uid++)).replace(/ class="spin"/,"").replace(/ filter="[^"]*"/g,"")}</div><div><p>${esc(len(x.t)>95?x.t.slice(0,110)+"…":x.t)}</p><div class="sub">#${x.n||k+1} · ${esc(x.s)}</div></div></div>`}).join(""):`<div class="empty">${empty}</div>`}
function renderLib(fav){
  favMode=fav;document.querySelector("#v-lib h2").textContent=fav?"המועדפים שלי":"כל הדיבורים";
  $("search").style.display=$("topics").style.display=fav?"none":"";
  const ts=["הכל",...new Set(Q.map(x=>x.topic))];$("topics").innerHTML=ts.map(t=>`<button class="chip${t===topic?" on":""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  const w=$("search").value.trim();
  const list=fav?Q.filter(x=>st.fav.includes(x.t)):Q.filter(x=>(topic==="הכל"||x.topic===topic)&&(!w||nk(x.t).includes(nk(w))||x.s.includes(w)));
  $("libList").innerHTML=mini(list,fav?"עוד אין מועדפים. לוחצים על הלב שליד הדיבור.":"לא נמצא דיבור");
}
function renderDed(){
  $("dedType").innerHTML=TYPES.map((t,i)=>`<button type="button" class="chip${st.dt===i?" on":""}" data-dt="${i}">${t}</button>`).join("");
  if(!$("dDate").options.length)$("dDate").innerHTML=Array.from({length:30},(_,i)=>`<option value="${dkey(day(i))}">${i===0?"היום – ":i===1?"מחר – ":""}${dname(day(i))}</option>`).join("");
  $("dPrev").innerHTML=dedHTML([{type:TYPES[st.dt],name:$("dName").value.trim()||"פלוני בן פלונית"}]);
  $("myDed").innerHTML=st.mine.length?st.mine.slice().reverse().map(r=>`<div class="req"><b>${esc(r.type)} ${esc(r.name)}</b><span class="tag wait">נשלח לאישור</span><div class="sub">${esc(dname(dparse(r.date)))}</div></div>`).join(""):`<div class="sub" style="padding:6px 0">עדיין לא שלחתם הקדשה</div>`;
}
function hrs(){const r=[];for(let h=st.from;h<=st.to;h+=st.freq)r.push(h);return r}
function renderSet(){
  $("size").innerHTML=[[0,"רגיל"],[1,"גדול"]].map(([v,l])=>`<button class="chip${+st.big===v?" on":""}" data-z="${v}">${l}</button>`).join("");
  $("freq").innerHTML=[[1,"כל שעה"],[2,"כל שעתיים"],[3,"כל 3 שעות"],[4,"כל 4 שעות"],[24,"פעם ביום"]].map(([v,l])=>`<button class="chip${st.freq===v?" on":""}" data-f="${v}">${l}</button>`).join("");
  const opt=sel=>Array.from({length:24},(_,h)=>`<option value="${h}"${h===sel?" selected":""}>${String(h).padStart(2,"0")}:00</option>`).join("");
  $("from").innerHTML=opt(st.from);$("to").innerHTML=opt(st.to);$("on").checked=st.on;$("shabbat").checked=st.shabbat;
  $("times").innerHTML=st.on?hrs().map(h=>`<b>${String(h).padStart(2,"0")}:00</b>`).join(""):`<span class="sub">ההתראות כבויות</span>`;
  $("adminBtn").textContent=isAdmin?"ניהול הקדשות":"כניסת מנהל";
}
async function renderAdmin(){
  if(!isAdmin){go("login");return}
  $("adminWho").textContent="מחובר כ-"+auth.currentUser.email+" · רק אתה רואה את המסך הזה";
  $("admin").innerHTML=`<div class="load">טוען…</div>`;
  try{
    const ss=await getDocs(collection(db,"sayings"));$("sayCount").textContent=ss.size?`${ss.size} דיבורים בשרת`:"השרת ריק – לחצו ״העלאה לשרת״";
    $("seedBtn").style.display=ss.size?"none":"";
    const snap=await getDocs(collection(db,"dedications"));
    const rows=[];for(const d of snap.docs){const r={id:d.id,...d.data()};if(r.status!=="approved"){try{const c=await getDoc(doc(db,"dedicationContacts",d.id));if(c.exists())r.phone=c.data().phone}catch(e){}}rows.push(r)}
    rows.sort((a,b)=>(a.status==="approved")-(b.status==="approved")||a.date.localeCompare(b.date));
    $("admin").innerHTML=rows.map(r=>`<div class="req"><div class="row"><div><b>${esc(r.type)} ${esc(r.name)}</b><div class="sub">${esc(dname(dparse(r.date)))}${r.from?" · מאת "+esc(r.from):""}${r.phone?" · "+esc(r.phone):""}</div></div>${r.status==="approved"?`<span class="tag">באוויר</span>`:`<button class="btn main" style="flex:none;height:40px;padding:0 16px" data-ok="${esc(r.id)}">אישור</button>`}</div><button class="chip" style="height:34px;margin-top:6px" data-del="${esc(r.id)}">${r.status==="approved"?"מחיקה":"דחייה"}</button></div>`).join("")||`<div class="sub">אין בקשות כרגע</div>`;
  }catch(e){$("admin").innerHTML=`<div class="sub">שגיאה בטעינה: ${esc(e.code||e.message)}</div>`}
}
function pop(){
  if(!Q.length)return;const k=Math.floor(Math.random()*Q.length),x=Q[k];
  if(st.big){$("bigArt").innerHTML=mandala(k,"b"+(uid++));$("bigQ").textContent="״"+x.t+"״";$("bigQ").className=qClass(x.t);$("bigSrc").textContent="("+x.s+")";$("bigDed").innerHTML=dedHTML(todays);$("bigFav").classList.toggle("fav",st.fav.includes(x.t));$("big").dataset.k=k;$("big").classList.add("on");return}
  $("noteIcon").innerHTML=mandala(k,"n"+(uid++)).replace(/ class="spin"/,"").replace(/ filter="[^"]*"/g,"");
  $("noteTxt").textContent=nk(x.t);const n=$("note");n.dataset.k=k;n.classList.add("on");clearTimeout(pop.t);pop.t=setTimeout(()=>n.classList.remove("on"),6000);
}
const toggleFav=t=>{const i=st.fav.indexOf(t);i<0?st.fav.push(t):st.fav.splice(i,1);save();toast(i<0?"נשמר במועדפים":"הוסר מהמועדפים");return i<0};

$("nextBtn").onclick=()=>{let n;do{n=Math.floor(Math.random()*Q.length)}while(n===cur&&Q.length>1);show(n,true)};
$("favBtn").onclick=()=>{toggleFav(Q[cur].t);show(cur)};
$("bigFav").onclick=()=>$("bigFav").classList.toggle("fav",toggleFav(Q[+$("big").dataset.k].t));
$("shareBtn").onclick=async()=>{const x=Q[cur];const txt=`״${nk(x.t)}״\n(${x.s})${todays.length?`\n\nמוקדש ${todays.map(r=>r.type+" "+r.name).join(", ")}`:""}\n\nמתוך דיבור של אמת\n${location.origin+location.pathname}`;
  if(navigator.share){try{await navigator.share({text:txt});return}catch(e){if(e.name==="AbortError")return}}
  navigator.clipboard?.writeText(txt).then(()=>toast("הועתק – אפשר להדביק בוואטסאפ"),()=>toast("לא ניתן להעתיק"))};
$("tabs").onclick=e=>{const b=e.target.closest(".tab");if(b)go(b.dataset.v)};
document.addEventListener("click",async e=>{
  const m=e.target.closest(".mini");if(m){show(+m.dataset.k,true);go("home");return}
  const c=e.target.closest(".chip");
  if(c&&c.dataset.t!==undefined){topic=c.dataset.t;renderLib(false);return}
  if(c&&c.dataset.dt!==undefined){st.dt=+c.dataset.dt;save();renderDed();return}
  if(c&&c.dataset.z!==undefined){st.big=c.dataset.z==="1";save();renderSet();return}
  if(c&&c.dataset.f!==undefined){st.freq=+c.dataset.f;save();renderSet();return}
  const ok=e.target.closest("[data-ok]");if(ok){try{await updateDoc(doc(db,"dedications",ok.dataset.ok),{status:"approved"});toast("ההקדשה אושרה ועלתה לאוויר");await loadToday();renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}return}
  const del=e.target.closest("[data-del]");if(del){try{const b=writeBatch(db);b.delete(doc(db,"dedications",del.dataset.del));b.delete(doc(db,"dedicationContacts",del.dataset.del));await b.commit();toast("נמחק");await loadToday();renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}}
});
$("dName").oninput=renderDed;
$("dedForm").onsubmit=async e=>{e.preventDefault();const name=$("dName").value.trim();if(name.length<2){toast("כתבו שם");return}
  const btn=e.submitter||$("dedForm").querySelector("button[type=submit]");btn.disabled=true;
  try{const b=writeBatch(db),ref=doc(collection(db,"dedications"));
    const r={type:TYPES[st.dt],name:name.slice(0,60),date:$("dDate").value,from:$("dFrom").value.trim().slice(0,60),status:"pending",createdAt:serverTimestamp()};
    b.set(ref,r);const ph=$("dPhone").value.trim().slice(0,20);if(ph)b.set(doc(db,"dedicationContacts",ref.id),{phone:ph});
    await b.commit();st.mine.push({id:ref.id,type:r.type,name:r.name,date:r.date});save();
    $("dName").value="";$("dFrom").value="";$("dPhone").value="";renderDed();toast("הבקשה נשלחה לאישור – תודה!");
  }catch(er){toast("השליחה נכשלה, נסו שוב");console.error(er)}finally{btn.disabled=false}};
$("search").oninput=()=>renderLib(false);
$("from").onchange=e=>{st.from=+e.target.value;if(st.to<st.from)st.to=st.from;save();renderSet()};
$("to").onchange=e=>{st.to=+e.target.value;if(st.to<st.from)st.from=st.to;save();renderSet()};
$("on").onchange=e=>{st.on=e.target.checked;save();renderSet()};
$("shabbat").onchange=e=>{st.shabbat=e.target.checked;save()};
$("demoBtn").onclick=pop;
$("adminBtn").onclick=()=>isAdmin?go("admin"):go("login");
$("gLogin").onclick=async()=>{if(!auth){toast("אין חיבור לשרת");return}const p=new GoogleAuthProvider();try{await signInWithPopup(auth,p)}catch(er){if(er.code==="auth/popup-blocked"||er.code==="auth/operation-not-supported-in-this-environment")await signInWithRedirect(auth,p);else if(er.code!=="auth/popup-closed-by-user")toast("הכניסה נכשלה")}};
$("loginBack").onclick=()=>go("set");
$("logout").onclick=async()=>{await signOut(auth);go("set")};
$("seedBtn").onclick=async()=>{$("seedBtn").disabled=true;try{const b=writeBatch(db);BUNDLE.forEach(x=>b.set(doc(db,"sayings","s"+String(x.n).padStart(4,"0")),x));await b.commit();toast("הדיבורים הועלו לשרת");renderAdmin()}catch(er){toast("שגיאה: "+(er.code||""))}finally{$("seedBtn").disabled=false}};
$("bigClose").onclick=()=>$("big").classList.remove("on");
$("big").onclick=e=>{if(e.target.id==="big")$("big").classList.remove("on")};
const openNote=()=>{const n=$("note");n.classList.remove("on");show(+n.dataset.k,true);go("home")};
$("note").onclick=openNote;$("note").onkeydown=e=>{if(e.key==="Enter")openNote()};

if(auth)onAuthStateChanged(auth,u=>{
  isAdmin=!!(u&&u.email===ADMIN&&u.emailVerified);
  if(u&&!isAdmin){toast("אין הרשאת מנהל לחשבון הזה");signOut(auth);return}
  if(isAdmin&&document.querySelector("#v-login.on"))go("admin");
  if(document.querySelector("#v-set.on"))renderSet();
});
if(auth)getRedirectResult(auth).catch(()=>{});

async function loadToday(){
  if(!db){if(Q.length)show(cur);return}
  try{const s=await getDocs(query(collection(db,"dedications"),where("status","==","approved"),where("date","==",dkey(new Date()))));todays=s.docs.map(d=>d.data())}catch(e){todays=[]}
  if(Q.length)show(cur);
}
let BUNDLE=[];
(async()=>{
  try{BUNDLE=await (await fetch("sayings.json")).json()}catch(e){BUNDLE=[]}
  Q=BUNDLE.slice();cur=Math.floor(Math.random()*Math.max(1,Q.length));show(cur);
  try{const ss=await getDocs(collection(db,"sayings"));if(ss.size){Q=ss.docs.map(d=>d.data()).sort((a,b)=>a.n-b.n);cur=Math.min(cur,Q.length-1);show(cur)}}catch(e){}
  loadToday();
  if(st.on)setTimeout(pop,3000);
})();
