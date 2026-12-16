const $=s=>document.querySelector(s),app=$("#app"),KEY="sbs-progress",COL=["#e8664c","#f2b632","#8ba888","#8cc5d8","#c0cfb2"],NOTES=[261.63,293.66,329.63,349.23,392,440,493.88,523.25],KIND={text:"read",video:"watch",craft:"hands-on",write:"write it",quiz:"quiz"};
let courses=null,settings={},done={},store=false,who="",whoEm="",ac;
try{localStorage.setItem(KEY+"-t","1");localStorage.removeItem(KEY+"-t");store=true;done=JSON.parse(localStorage.getItem(KEY)||"{}").done||{}}catch(e){}
const save=()=>{if(store)try{localStorage.setItem(KEY,JSON.stringify({done}))}catch(e){}};
const tone=(f,len=.35)=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.18,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+len);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+len)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=t=>esc(t).split(/\n\n+/).map(b=>/^## /.test(b)?`<h3>${b.slice(3)}</h3>`:/^- /m.test(b)?`<ul>${b.split("\n").map(l=>`<li>${l.replace(/^- /,"")}</li>`).join("")}</ul>`:`<p>${b.replace(/\n/g,"<br>")}</p>`).join("").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const say=t=>`<div class="say">${esc(t)}</div>`;
function burst(x,y,n=12){for(let i=0;i<n;i++){const e=document.createElement("span");e.className="pc";e.textContent=["\u266A","\u266B","\u2669"][i%3];e.style.cssText=`left:${x}px;top:${y}px;color:${COL[i%5]};-webkit-text-stroke:1px #000`;document.body.appendChild(e);const a=Math.random()*6.28,d=60+Math.random()*90;e.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-40}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:900,easing:"ease-out"}).onfinish=()=>e.remove()}}
const find=id=>{for(const c of courses){const l=c.lessons.find(x=>x.id===id);if(l)return[c,l]}};
const nextOf=id=>{const[c,l]=find(id),i=c.lessons.indexOf(l);if(c.lessons[i+1])return[c.id,c.lessons[i+1].id];const n=courses[courses.indexOf(c)+1];return n?[n.id,n.lessons[0].id]:null};
const nextBtn=(id,msg)=>{const n=nextOf(id);return say(msg)+(n?`<a class="btn" href="#/l/${n[0]}/${n[1]}">Next lesson</a>`:'<a class="btn" href="#/">Back to all courses</a>')};
const tag=()=>{const t=$("#tag");if(t&&courses){const a=courses.flatMap(c=>c.lessons);t.textContent=store?`${a.filter(l=>done[l.id]).length} of ${a.length} done`:"progress is not saved in this browser"}};
function vid(l){const u=l.url||"",y=u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/),v=u.match(/vimeo\.com\/(\d+)/),ok=!/^[a-z][a-z0-9+.-]*:/i.test(u)||/^https:/i.test(u);
 if(!u||!ok)return "";const link=`<p class="fine"><a href="${esc(u)}" target="_blank" rel="noopener">Video not playing? Open it in a new tab</a></p>`;
 if(y)return `<div class="vf"><iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" allowfullscreen loading="lazy" title="${esc(l.title)}"></iframe></div>`+link;
 if(v)return `<div class="vf"><iframe src="https://player.vimeo.com/video/${v[1]}" allowfullscreen loading="lazy" title="${esc(l.title)}"></iframe></div>`+link;
 return /\.(mp4|webm|mov)(\?|$)/i.test(u)?`<video controls preload="metadata" src="${esc(u)}"></video>`:link}
function home(){const all=courses.flatMap(c=>c.lessons),go=all.find(l=>!done[l.id])||all[0],gc=find(go.id)[0],started=all.some(l=>done[l.id]);
 const cs=courses.map((c,i)=>{const d=c.lessons.filter(l=>done[l.id]).length,f=c.lessons.find(l=>!done[l.id])||c.lessons[0];return `<a class="card" style="--r:${[-1.6,1.2,-.8,1.5][i%4]}deg" href="#/l/${c.id}/${f.id}"><div class="top" style="background:${COL[(i+2)%5]}">${esc(c.title)}</div><div class="in"><p>${esc(c.desc)}</p><small>${d} of ${c.lessons.length} lessons done</small></div></a>`}).join("");
 app.innerHTML=`<section class="hero"><div><h1>Pick a path. <span>Play along.</span></h1><p>Short lessons, quick quizzes and things to make with your hands. Free lessons from Side by Side Arts, at your own speed.</p><a class="btn" href="#/l/${gc.id}/${go.id}">${started?"Keep going":"Start the first lesson"}</a></div>
 <div class="mwrap"><p class="bubble">Hi! Tap me and I\u2019ll play a note.</p><svg id="mascot" viewBox="0 0 200 220" role="img" aria-label="A friendly music note. Tap it."><path d="M128 20v118" stroke="#000" stroke-width="12"/><path d="M128 20c30 8 46 26 40 62-8-16-22-22-40-24z" fill="#f2b632" stroke="#000" stroke-width="7" stroke-linejoin="round"/><ellipse cx="90" cy="150" rx="62" ry="50" fill="#8ba888" stroke="#000" stroke-width="8"/><g id="eyes"><circle cx="70" cy="140" r="16" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="110" cy="140" r="16" fill="#fff" stroke="#000" stroke-width="4"/><circle class="pu" cx="70" cy="140" r="6"/><circle class="pu" cx="110" cy="140" r="6"/></g><path d="M72 168q18 16 36 0" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/></svg></div><aside class="facts"><b class="bw">Inside every course</b><ul><li>Short reading and video lessons</li><li>Quizzes and things to make</li><li>Writing prompts our teachers read</li></ul></aside></section>
 <h2>Play a scale</h2><div class="keys">${NOTES.map((f,i)=>`<button class="key" data-n="${i}" style="background:${COL[i%5]}">${"CDEFGABC"[i]}</button>`).join("")}</div><p class="fine">Tap the keys, or tap them left to right to hear a C major scale.</p>
 <h2>Courses</h2><div class="cards">${cs}</div>`}
function quiz(l){let q=0,bad=0;const box=document.createElement("div");
 const show=()=>{const x=l.qs[q];box.innerHTML=`<p class="bw" style="font-size:1.1rem">${q+1} of ${l.qs.length}</p><h3>${esc(x.q)}</h3>`+x.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")+'<p class="fine" id="fb"></p>'};
 box.onclick=e=>{const b=e.target.closest(".opt");if(!b)return;const r=b.getBoundingClientRect();
  if(+b.dataset.i===l.qs[q].a){b.classList.add("good");tone(NOTES[(q*2)%8+2]);burst(r.left+40,r.top,6);setTimeout(()=>{q++;q<l.qs.length?show():finish(l,box,`You got through all ${l.qs.length} questions with ${bad} stumble${bad===1?"":"s"}. Stumbling is how we learn.`)},700)}
  else{b.classList.add("bad");bad++;tone(150,.25);$("#fb").textContent="Not quite. Try another one.";setTimeout(()=>b.classList.remove("bad"),400)}};
 show();return box}
function finish(l,box,msg){done[l.id]=100;save();tone(523.25,.5);setTimeout(()=>tone(659.25,.5),140);burst(innerWidth/2,innerHeight/2,18);box.innerHTML=nextBtn(l.id,msg||"Nice work! Lesson complete.");trail();tag()}
function trail(){const p=location.hash.split("/"),C=courses.find(x=>x.id===p[2]),t=$("#trail");if(!C||!t)return;t.innerHTML=`<h3>${esc(C.title)}</h3>`+C.lessons.map((l,i)=>`<a class="step ${l.id===p[3]?"on":""} ${done[l.id]?"ok":""}" href="#/l/${C.id}/${l.id}"><i>${done[l.id]?"\u2713":i+1}</i>${esc(l.title.replace(/^(Hands-on|Write|Watch|Listen|Meet): /,""))}</a>`).join("")}
async function sendAnswer(c,l,text,hits){const to=settings.formKey||settings.email||"";if(!/^[\w.+@-]+$/.test(to))return false;
 try{const r=await fetch("https://formsubmit.co/ajax/"+to,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:`Side by Side answer: ${c.title} / ${l.title}`,_template:"table",_captcha:"false",Student:who||"(no name given)",email:whoEm||undefined,Course:c.title,Lesson:l.title,Question:l.body,Answer:text,"Keywords matched":hits+" of "+(l.keywords||[]).length})});const j=await r.json();return r.ok&&String(j.success)==="true"}catch(e){return false}}
function writeBox(c,l,b){const mw=l.minWords||10,mail=!!(settings.formKey||settings.email)&&l.email!==false;
 if(done[l.id]){b.innerHTML=`<div>${fmt(l.body)}</div>`+nextBtn(l.id,"You already finished this lesson. Answers are not saved on this device.");return}
 b.innerHTML=`<div>${fmt(l.body)}</div><label for="ans">Your answer</label><textarea id="ans" maxlength="2000" placeholder="Type your answer here"></textarea><div class="meter" title="Words so far"><b id="m"></b></div><p class="fine">Write at least ${mw} words.</p>`
 +(mail?`<label for="nm">Your first name (optional)</label><input id="nm" type="text" maxlength="40" autocomplete="given-name" value="${esc(who)}"><label for="em">Your email, so teachers can reply with feedback (optional)</label><input id="em" type="email" maxlength="100" autocomplete="email" value="${esc(whoEm)}"><p class="fine">Not sure which email to use? Ask a parent or guardian.</p>`:"")
 +`<p class="fine">Please do not share your last name, address, phone number or other private information. ${mail?"When you finish, your answer is emailed to the Side by Side teachers, who will review it and give feedback.":"Your answer is checked on this device and is not saved."}</p><button class="btn" id="chk">Check my answer</button><div id="res"></div>`;
 const ta=$("#ans"),res=$("#res"),words=()=>ta.value.trim().split(/\s+/).filter(Boolean).length;
 ta.oninput=()=>{$("#m").style.width=Math.min(100,words()/mw*100)+"%"};
 $("#chk").onclick=async e=>{const t=ta.value.trim(),w=words(),low=t.toLowerCase(),kw=l.keywords||[],h=kw.filter(k=>low.includes(String(k).toLowerCase())).length;
  if(mail){who=$("#nm").value.trim().slice(0,40);whoEm=$("#em").value.trim().slice(0,100)}
  if(mail&&whoEm&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(whoEm)){res.innerHTML=say("That email address doesn\u2019t look right. Check it, or leave it blank.");return}
  if(w<mw){res.innerHTML=say(`A bit more, please: ${mw} words or more. You have ${w}.`);return}
  if(kw.length&&h<Math.min(l.need||1,kw.length)){res.innerHTML=say(l.hint||"Add a few more ideas from this lesson.");return}
  ta.disabled=true;e.target.remove();finish(l,res,"Lovely. Answer accepted!");
  if(!mail)return;res.insertAdjacentHTML("beforeend",'<p class="fine" id="st">Sending your answer\u2026</p>');
  const ok=await sendAnswer(c,l,t,h),st=$("#st");if(!st)return;
  const body=encodeURIComponent(`Student: ${who||"(no name given)"}\nEmail: ${whoEm||"(none)"}\nCourse: ${c.title}\nLesson: ${l.title}\n\n${t.slice(0,1500)}`),sub=encodeURIComponent(`Side by Side answer: ${c.title} / ${l.title}`);
  st.innerHTML=ok?"Your answer was sent. Side by Side teachers will review it and give you feedback.":`We couldn\u2019t send your answer automatically. ${settings.email?`<a href="mailto:${esc(settings.email)}?subject=${sub}&body=${body}">Email it yourself</a>`:"Ask your teacher for help."}`}}
function lesson(){const p=location.hash.split("/"),f=find(p[3]);if(!f||f[0].id!==p[2]){location.hash="#/";return}const[c,l]=f,i=c.lessons.indexOf(l),pv=c.lessons[i-1],nx=c.lessons[i+1];
 app.innerHTML=`<div class="lesson"><nav class="trail" id="trail"></nav><article class="sheet"><span class="kind">${KIND[l.type]||l.type}</span><h1>${esc(l.title)}</h1><div id="body"></div><p class="navl">${pv?`<a href="#/l/${c.id}/${pv.id}">\u2190 Back</a>`:"<span></span>"}${nx?`<a href="#/l/${c.id}/${nx.id}">Skip ahead \u2192</a>`:""}</p></article></div>`;trail();const b=$("#body");
 if(l.type==="quiz")b.appendChild(quiz(l));
 else if(l.type==="write")writeBox(c,l,b);
 else{b.innerHTML=(l.type==="video"?vid(l):"")+`<div class="${l.type==="craft"?"craft":""}">${fmt(l.body||"")}</div>`;const out=document.createElement("div");out.style.marginTop="1rem";b.appendChild(out);
  if(done[l.id])out.innerHTML=nextBtn(l.id,"You finished this lesson.");
  else{const btn=document.createElement("button");btn.className="btn";btn.textContent=l.type==="craft"?"I did it!":l.type==="video"?"I watched it":"Got it";btn.onclick=()=>finish(l,out);out.appendChild(btn)}}}
const route=()=>{if(!courses)return;location.hash.startsWith("#/l/")?lesson():home();scrollTo(0,0);tag()};
addEventListener("hashchange",route);
document.addEventListener("click",e=>{const k=e.target.closest(".key");if(k){tone(NOTES[+k.dataset.n]);const r=k.getBoundingClientRect();burst(r.left+20,r.top,4)}
 const m=e.target.closest("#mascot");if(m){tone(NOTES[Math.floor(Math.random()*8)],.5);m.classList.remove("hop");void m.offsetWidth;m.classList.add("hop");const r=m.getBoundingClientRect();burst(r.left+r.width/2,r.top,10)}
 const li=e.target.closest(".craft li");if(li){li.classList.toggle("ok");tone(li.classList.contains("ok")?587:392,.15)}});
document.addEventListener("pointermove",e=>{const svg=$("#mascot");if(!svg)return;const r=svg.getBoundingClientRect();svg.querySelectorAll(".pu").forEach(p=>{const ex=r.left+(+p.getAttribute("cx"))/200*r.width,ey=r.top+140/220*r.height,a=Math.atan2(e.clientY-ey,e.clientX-ex);p.setAttribute("transform",`translate(${Math.cos(a)*7} ${Math.sin(a)*7})`)})});
app.innerHTML='<p>Loading\u2026</p>';
(async()=>{try{const r=await fetch("courses.json",{cache:"no-cache"});if(!r.ok)throw new Error(r.status);const j=await r.json();settings=j.settings||{};courses=(j.courses||[]).map(c=>({...c,lessons:c.lessons||[]})).filter(c=>c.lessons.length)}
 catch(e){app.innerHTML=say("Couldn\u2019t load courses.json. Open the site through GitHub Pages or a local server (python3 -m http.server), not by double-clicking the file.");return}
 route()})();
