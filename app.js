
const $=s=>document.querySelector(s),E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rid=()=>Math.random().toString(36).slice(2,8),nq=()=>({q:"",o:["","","",""],a:0}),setP=(o,p,v)=>{const k=p.split("."),l=k.pop();k.reduce((x,y)=>x[y],o)[l]=v};
let store=false,courses=null,settings={},done={},quiz={},wr={},who="",whoEm="";const KEY="sbs-progress";
const SHELL=`<header><a class="brand" href="#home">Side by Side</a><span id="who"></span></header>
<main id="app"><p class="mut">Loading…</p></main>
<footer>Created by Side by Side Arts. <a href="https://sidebysidemusic.org" target="_blank" rel="noopener">sidebysidemusic.org</a></footer>
<div id="toast" hidden></div>`;
const A={},toast=t=>{const x=$("#toast");x.textContent=t;x.hidden=false;setTimeout(()=>x.hidden=true,3500)};
const bar=f=>`<div class="pb"><i style="width:${Math.round(f*100)}%"></i></div>`;
const fmt=s=>E(s).split(/\n{2,}/).map(b=>{b=b.trim();if(!b)return"";if(/^## /.test(b))return"<h3>"+b.slice(3)+"</h3>";if(/^- /m.test(b))return"<ul>"+b.split("\n").map(l=>"<li>"+l.replace(/^- /,"")+"</li>").join("")+"</ul>";return"<p>"+b.replace(/\n/g,"<br>")+"</p>"}).join("").replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const prog=c=>{const n=c.lessons.length,d=c.lessons.filter(l=>done[l.id]!=null).length;return{n,d,f:n?d/n:0}};

const NOTE=`<svg viewBox="0 0 160 204" aria-hidden="true"><g stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="118" y="20" width="13" height="100" fill="#44624a"/><path d="M131 20C160 30 160 58 142 80C146 60 138 50 131 46z" fill="#44624a"/><path d="M64 150L60 186M98 152L104 186M34 116Q12 104 18 76M128 132Q150 146 144 166" fill="none" stroke-width="7"/><ellipse cx="80" cy="120" rx="52" ry="42" fill="#8ba888"/><circle cx="18" cy="72" r="10" fill="#f1ebe1"/><circle cx="144" cy="168" r="10" fill="#f1ebe1"/><ellipse cx="54" cy="192" rx="16" ry="7" fill="#f1ebe1"/><ellipse cx="112" cy="192" rx="16" ry="7" fill="#f1ebe1"/></g><circle cx="66" cy="112" r="5"/><circle cx="96" cy="112" r="5"/><circle cx="54" cy="127" r="7" fill="#f1ebe1"/><circle cx="108" cy="127" r="7" fill="#f1ebe1"/><path d="M68 128Q81 144 94 128" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/></svg>`;
const CLOUD=`<svg class="cloud" viewBox="0 0 100 50" aria-hidden="true"><g fill="#fff"><circle cx="30" cy="32" r="14"/><circle cx="50" cy="24" r="18"/><circle cx="72" cy="32" r="13"/><rect x="30" y="32" width="42" height="14"/></g></svg>`;
const ICO={video:`<svg viewBox="0 0 32 32"><rect x="3" y="6" width="26" height="20" fill="#8ba888" stroke="#000" stroke-width="2.5"/><path d="M13 11l9 5-9 5z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>`,text:`<svg viewBox="0 0 32 32"><path d="M7 3h14l5 5v21H7z" fill="#f1ebe1" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/><path d="M11 14h10M11 19h10M11 24h7" stroke="#000" stroke-width="2.5"/></svg>`,craft:`<svg viewBox="0 0 32 32"><circle cx="9" cy="24" r="4" fill="#c0cfb2" stroke="#000" stroke-width="2.5"/><circle cx="23" cy="24" r="4" fill="#c0cfb2" stroke="#000" stroke-width="2.5"/><path d="M11 21L24 4M21 21L8 4" stroke="#000" stroke-width="2.5" stroke-linecap="round"/></svg>`,write:`<svg viewBox="0 0 32 32"><path d="M5 27l2-8L23 3l6 6L13 25z" fill="#f1ebe1" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 19l6 6" stroke="#000" stroke-width="2.5"/></svg>`,quiz:`<svg viewBox="0 0 32 32"><path d="M16 3l4 9 10 1-7.5 6.5L25 29l-9-5-9 5 2.5-9.5L2 13l10-1z" fill="#c0cfb2" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/></svg>`};
const LB={craft:"hands-on",write:"write it"};
function vid(l){
    const u=l.url||"";if(!u||(/^[a-z][a-z0-9+.-]*:/i.test(u)&&!/^https:/i.test(u)))return'<p class="mut">No video added yet.</p>';
  const y=u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/),v=u.match(/vimeo\.com\/(\d+)/);
  const link=`<p class="small"><a href="${E(u)}" target="_blank" rel="noopener">Video not loading? Open it in a new tab ↗</a></p>`;
  if(y)return`<div class="vf"><iframe src="https://www.youtube-nocookie.com/embed/${y[1]}" allowfullscreen loading="lazy"></iframe></div>`+link;
  if(v)return`<div class="vf"><iframe src="https://player.vimeo.com/video/${v[1]}" allowfullscreen loading="lazy"></iframe></div>`+link;
  if(/\.(mp4|webm|mov)(\?|$)/i.test(u))return`<video controls src="${E(u)}"></video>`+link;
  return`<p><a href="${E(u)}" target="_blank" rel="noopener">Open video ↗</a></p>`;
}
function homeV(){
  const cs=[...courses].sort((a,b)=>a.order-b.order);
  return`<section class="hero">${CLOUD}${CLOUD.replace('"cloud"','"cloud c2"')}<div class="ht"><h1>Self-paced music lessons</h1><p class="small">Created by Side by Side Arts. <a href="https://sidebysidemusic.org" target="_blank" rel="noopener">Check out our other initiatives!</a></p></div><div class="mascot">${NOTE}</div></section>`
  
  +(cs.length?'<div class="grid">'+cs.map(c=>{const p=prog(c);return`<a class="card" href="#c-${c.id}"><h2>${E(c.title)}</h2><p class="mut small">${E(c.desc)}</p>${bar(p.f)}<p class="mut small">${p.n} lessons · ${p.d?p.d+" complete":"Not started"}</p></a>`}).join("")+"</div>":`<div class="box win">${NOTE}<span>No courses yet.</span></div>`);
}
function courseV(c){
  const p=prog(c),cur=c.lessons.findIndex(l=>done[l.id]==null);
  return`<p class="crumb"><a href="#home">← All courses</a></p><h1>${E(c.title)}</h1><p class="mut">${E(c.desc)}</p>${bar(p.f)}<p class="mut small">${p.d} of ${p.n} lessons complete</p>`
  
  +'<ol class="tl">'+c.lessons.map((l,i)=>`<li class="${done[l.id]!=null?"d":i===cur?"c":""}"><a href="#l-${c.id}-${l.id}"><i class="ic">${ICO[l.type]||""}</i><span class="tx"><span class="tag">Step ${i+1} · ${LB[l.type]||l.type}</span><b>${E(l.title)}</b>${done[l.id]!=null?'<span class="ck">✓ Complete</span>':i===cur?'<span class="up">Up next</span>':""}</span></a></li>`).join("")+"</ol>"+(p.n?"":'<p class="mut">No lessons yet.</p>');
}
function quizV(c,l,i){
  const r=(quiz[l.id]||{}).res,qs=l.qs||[];if(!qs.length)return'<p class="mut">No questions yet.</p>';
  return qs.map((q,qi)=>`<fieldset class="q"><legend>${qi+1}. ${E(q.q)}</legend>`+q.o.map((o,oi)=>{const ch=r&&r.ans[qi]===oi;return`<label class="${r?(oi===q.a?"ok":ch?"bad":""):""}"><input type="radio" name="q${qi}" value="${oi}" ${ch?"checked":""} ${r?"disabled":""}> ${E(o)}</label>`}).join("")+"</fieldset>").join("")
  +(r?`<div class="box win">${r.score>=70?NOTE:""}<span><b>You scored ${r.score}%.</b> ${r.score>=70?"Nicely done! This lesson is complete.":"You need 70% to pass. Review and try again."}</span></div><button class="btn ghost" data-a="retry" data-l="${l.id}">Try again</button> `:`<button class="btn" data-a="grade" data-c="${c.id}" data-i="${i}">Check answers</button>`);
}
const mailTo=()=>settings.formKey||settings.email||"",mailOn=l=>!!mailTo()&&l.email!==false;
function writeV(c,l,i){
  const s=wr[l.id]||{},r=s.res,ok=done[l.id]!=null,min=l.minWords??10;
  const priv=`<p class="small mut">Please do not share your last name, address, phone number or other private information. ${mailOn(l)?"Your answer is only emailed to the Side by Side teachers for review and feedback if you enter your email.":"Your answer is checked on this device and is not saved."}</p>`;
  let res="";
  if(r&&r.pass){
    const body=encodeURIComponent(`Student: ${who||"(no name given)"}\nEmail: ${whoEm||"(none)"}\nCourse: ${c.title}\nLesson: ${l.title}\n\n${(s.text||"").slice(0,1500)}`),sub=encodeURIComponent(`Side by Side answer: ${c.title} / ${l.title}`);
    res=`<div class="box win">${NOTE}<span><b>Nice work!</b> This lesson is complete.${r.mail==="ok"?" Your answer was sent. Side by Side teachers will review it and give you feedback.":""}</span></div>`
      +(r.mail==="sending"?'<p class="small mut">Sending your answer…</p>':"")
      +(r.mail==="fail"?`<p class="small">We couldn’t send your answer automatically. ${settings.email?`<a class="btn ghost sm" href="mailto:${E(settings.email)}?subject=${sub}&body=${body}">Email it yourself</a>`:"Ask your teacher for help."}</p>`:"");
  }else if(r)res=`<div class="note">${E(r.why)}</div>`;
  const body=`<div class="txt">${fmt(l.body)}</div>`;
  if(ok&&!r)return body+'<div class="box win">'+NOTE+'<span><b>You already finished this lesson.</b> Answers are not saved on this device.</span></div>';
  return body+`<div class="wr"><label for="ans">Your answer</label><textarea id="ans" rows="7" maxlength="2000" ${r&&r.pass?"disabled":""}>${E(s.text||"")}</textarea>`
    +`<p class="small mut">Write at least ${min} words.</p>`
    +(mailOn(l)&&!(r&&r.pass)?`<label for="nm">Your first name (optional)</label><input id="nm" type="text" maxlength="40" value="${E(who)}" autocomplete="given-name"><label for="em">Your email, so teachers can reply with feedback (optional)</label><input id="em" type="email" maxlength="100" value="${E(whoEm)}" autocomplete="email"><p class="small mut">Not sure which email to use? Ask a parent or guardian.</p>`:"")
    +priv+res
    +(r&&r.pass?"":`<button class="btn" data-a="submit" data-c="${c.id}" data-i="${i}">Submit answer</button>`)+"</div>";
}
async function sendAnswer(c,l,text,hits){
  const to=mailTo();if(!/^[\w.+@-]+$/.test(to))return false;
  try{
    const r=await fetch("https://formsubmit.co/ajax/"+to,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({_subject:`Side by Side answer: ${c.title} / ${l.title}`,_template:"table",_captcha:"false",Student:who||"(no name given)",email:whoEm||undefined,Course:c.title,Lesson:l.title,Question:l.body,Answer:text,"Keywords matched":hits+" of "+(l.keywords||[]).length})});
    const j=await r.json();return r.ok&&String(j.success)==="true";
  }catch{return false}
}
function lessonV(c,i){
  const l=c.lessons[i],n=c.lessons[i+1],ok=done[l.id]!=null,pass=l.type==="quiz"||l.type==="write";
  const body=l.type==="video"?vid(l)+(l.body?`<div class="txt">${fmt(l.body)}</div>`:""):(l.type==="text"||l.type==="craft")?`<div class="txt">${fmt(l.body)}</div>`:l.type==="write"?writeV(c,l,i):quizV(c,l,i);
  const go=`<button class="btn" data-a="next" data-c="${c.id}" data-i="${i}">${n?"Continue to next lesson":"Finish course"}</button>`;
  return`<p class="crumb"><a href="#c-${c.id}">← ${E(c.title)}</a></p><p class="tag">Step ${i+1} of ${c.lessons.length} · ${LB[l.type]||l.type}</p><h1>${E(l.title)}</h1>${body}`
  +`<div class="row">${i?`<a class="btn ghost" href="#l-${c.id}-${c.lessons[i-1].id}">← Previous</a>`:""}${pass?(ok?go:""):`<button class="btn" data-a="next" data-c="${c.id}" data-i="${i}" data-m="1">${ok?(n?"Next lesson":"Finish course"):(l.type==="craft"?"I did it! Mark complete & continue":"Mark complete & continue")}</button>`}</div>`;
}
function render(){
  const app=$("#app");
  if(courses==null){app.innerHTML='<p class="mut">Loading…</p>';return}
  const[k,cid,lid]=(location.hash.slice(1)||"home").split("-"),c=courses.find(x=>x.id===cid);let out;
  if(k==="c"&&c)out=courseV(c);
  else if(k==="l"&&c&&c.lessons.some(l=>l.id===lid))out=lessonV(c,c.lessons.findIndex(l=>l.id===lid));
  else out=homeV();
  app.innerHTML=(!store?'<p class="note">Progress can’t be saved in this browser (private browsing?), but every lesson still works.</p>':"")+out;
}
function route(){render();scrollTo(0,0)}
function mark(id,s){if((done[id]??-1)>=s)return;done={...done,[id]:s};try{localStorage.setItem(KEY,JSON.stringify({done}))}catch{toast("Couldn’t save progress in this browser.")}}

A.next=d=>{const c=courses.find(x=>x.id===d.c),i=+d.i,n=c.lessons[i+1];if(d.m)mark(c.lessons[i].id,100);location.hash=n?`l-${c.id}-${n.id}`:`c-${c.id}`};
A.grade=d=>{const c=courses.find(x=>x.id===d.c),l=c.lessons[+d.i],ans=l.qs.map((q,qi)=>{const r=document.querySelector(`input[name=q${qi}]:checked`);return r?+r.value:-1});
  const score=Math.round(100*ans.filter((a,qi)=>a===l.qs[qi].a).length/l.qs.length);quiz[l.id]={res:{score,ans}};if(score>=70)mark(l.id,score);render()};
A.submit=d=>{
  const c=courses.find(x=>x.id===d.c),l=c.lessons[+d.i],ta=$("#ans"),nm=$("#nm");if(!ta)return;
  const text=ta.value.trim(),em=$("#em");if(nm)who=nm.value.trim().slice(0,40);if(em)whoEm=em.value.trim().slice(0,100);
  if(whoEm&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(whoEm)){wr[l.id]={text,res:{pass:false,why:"That email address doesn’t look right. Check it, or leave it blank."}};render();return}
  const words=text.split(/\s+/).filter(Boolean).length,min=l.minWords??10,low=text.toLowerCase();
  const kws=l.keywords||[],hits=kws.filter(k=>low.includes(String(k).toLowerCase())).length,need=Math.min(l.need??1,kws.length);
  let why="";
  if(words<min)why=`Write a little more, at least ${min} words. You have ${words} so far.`;
  else if(kws.length&&hits<need)why=l.hint||"Try adding more ideas from this lesson.";
  if(why){wr[l.id]={text,res:{pass:false,why}};render();return}
  mark(l.id,100);
  const st={text,res:{pass:true,mail:mailOn(l)&&whoEm?"sending":"off"}};wr[l.id]=st;render();
  if(mailOn(l)&&whoEm)sendAnswer(c,l,text,hits).then(ok=>{st.res.mail=ok?"ok":"fail";if(wr[l.id]===st)render()});
};
A.retry=d=>{delete quiz[d.l];render()};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset)});
addEventListener("hashchange",route);

(async()=>{
  $("#root").innerHTML=SHELL;
  try{localStorage.setItem(KEY+"-t","1");localStorage.removeItem(KEY+"-t");store=true;done=JSON.parse(localStorage.getItem(KEY)||"{}").done||{}}catch{}
  route();
  try{const r=await fetch("courses.json",{cache:"no-cache"});if(!r.ok)throw new Error(r.status);const j=await r.json();settings=j.settings||{};courses=(j.courses||[]).map(c=>({...c,lessons:c.lessons||[]}))}
  catch(e){courses=[];toast("Couldn’t load courses.json. Open the site through GitHub Pages or a local server, not by double-clicking the file.")}
  $("#who").textContent="Progress saves on this device";route();
})();
