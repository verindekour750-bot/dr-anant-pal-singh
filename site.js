{
const CLINIC={wa:'',phone:''};// add the clinic's WhatsApp (e.g. 9198XXXXXXXX) and phone before launch
const reduce=false; // animate on every device, including phones with Reduce Motion on
const page=document.body.dataset.page||'';
const links=[['index.html','Home','home'],['about.html','About','about'],['services.html','Treatments','services'],['clinic.html','Clinic','clinic'],['guides.html','Dental guides','guides'],['reviews.html','Reviews','reviews'],['contact.html','Contact','contact']];
const svc=[['checkups-cleaning.html','Checkups, cleaning and fillings'],['root-canal.html','Root canal treatment'],['implants-dentures.html','Implants and dentures'],['smile-design.html','Crowns, whitening and smile design'],['oral-surgery.html','Extractions and oral surgery'],['treatments-a-z.html','All treatments, A to Z']];

document.body.insertAdjacentHTML('afterbegin',`
<div id="curtain" aria-hidden="true"><div class="ttl"></div></div><div id="prog"></div><div id="cur" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
<nav id="nav" class="${page==='home'?'oncover':''}" aria-label="Main"><div class="top">
<button class="mbtn" id="mb" aria-expanded="false" aria-controls="menu"><i aria-hidden="true"></i><span>Menu</span></button>
<a class="logo" href="index.html">Dr Anant Pal <em>Singh</em><small>Medicare Clinic <b>Juhu</b></small></a>
<div class="acts"><a class="btn red" href="book.html">Book a visit</a></div></div>
<ul>${links.map(l=>`<li><a href="${l[0]}"${l[2]===page?' aria-current="page"':''}>${l[1]}</a></li>`).join('')}</ul></nav>
<div id="menu" role="dialog" aria-label="Menu" hidden><button class="mbtn x" id="mx"><span>Close</span></button>
<div>${links.concat([['treatments-a-z.html','All treatments','az'],['book.html','Book a visit','book'],['faq.html','Questions','faq']]).map((l,i)=>`<a class="m" href="${l[0]}" style="transition-delay:${.15+i*.05}s"><small>${String(i+1).padStart(2,'0')}</small>${l[1]}</a>`).join('')}</div>
<div class="side"><p class="cap" style="color:#3ddc84">The Smile Issue<i class="sep"></i>Issue 34</p><p style="margin:0 0 6px;font-weight:600">General Physician and Surgeon<br>MBBS (Bom), FAGE</p><p style="margin:0 0 14px">Medicare Clinic, Creado Apartments, Juhu Gaothan #2, Juhu Church Road, Vile Parle (W), Mumbai 400049</p><p style="margin:0">Open daily till 11 PM</p><a class="btn red" href="book.html" style="margin-top:26px">Book a visit</a></div></div>`);

document.body.insertAdjacentHTML('beforeend',`
<footer class="ft"><div class="ft-top"><p class="big">Dr Anant Pal <em>Singh</em></p><div class="sig" role="img" aria-label="Signature of Dr Anant Pal Singh"><svg viewBox="0 0 560 170" aria-hidden="true"><text x="16" y="104">Anant Pal Singh</text><path d="M44 134 C160 118 310 110 530 124"/></svg></div></div>
<div class="cols">
<div><b>Medicare Clinic</b>Creado Apartments, Juhu Gaothan #2<br>Juhu Church Road, Vile Parle (W)<br>Mumbai 400049<br><br>Near ISKCON Temple and Juhu Bus Depot</div>
<div><b>Pages</b>${links.map(l=>`<a href="${l[0]}">${l[1]}</a>`).join('')}<a href="faq.html">Questions</a></div>
<div><b>Treatments</b>${svc.map(s=>`<a href="${s[0]}">${s[1]}</a>`).join('')}<a href="book.html">Book a consultation</a></div>
<div><b>Hours</b>Open daily, till 11 PM<br><br><span style="color:#a3a09a;font-size:14px">General information only, not a substitute for a consultation<br>In a medical emergency, call 112</span></div>
</div><p class="legal">© 2026 Dr Anant Pal Singh<i class="sep"></i>MBBS (Bom), FAGE<i class="sep"></i>Medicare Clinic Juhu<i class="sep"></i>The Smile Issue</p></footer>
<nav class="dock" aria-label="Quick actions"><a href="contact.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h3.2l1.6 4.3-2.2 1.4a11 11 0 0 0 7.2 7.2l1.4-2.2 4.3 1.6V19a1.6 1.6 0 0 1-1.7 1.6C10.6 20.1 3.9 13.4 3.4 5.2A1.6 1.6 0 0 1 5 3.5z"/></svg>Call</a><a href="book.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.5z"/></svg>WhatsApp</a><a class="r" href="book.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3.2c-2.6 0-4.5 1.9-4.5 4.6 0 2.5 1.1 3.8 1.7 6.5.6 2.6.9 6.5 2.6 6.5 1.6 0 1.6-4.6 4.2-4.6s2.6 4.6 4.2 4.6c1.7 0 2-3.9 2.6-6.5.6-2.7 1.7-4 1.7-6.5 0-2.7-1.9-4.6-4.5-4.6-1.6 0-2.4.8-4 .8s-2.4-.8-4-.8z"/></svg>Book</a></nav>`);

/* menu */
const menu=document.getElementById('menu'),mb=document.getElementById('mb');
const setMenu=o=>{if(o){menu.hidden=false;requestAnimationFrame(()=>menu.classList.add('on'))}else{menu.classList.remove('on');setTimeout(()=>menu.hidden=true,700)}mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>setMenu(true);document.getElementById('mx').onclick=()=>setMenu(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden)setMenu(false)});

/* nav state, progress */
const nav=document.getElementById('nav'),prog=document.getElementById('prog');
const lightTop=document.body.dataset.top==='light';
const qbar=document.querySelector('.dock');
const onS=()=>{nav.classList.toggle('solid',lightTop||scrollY>80);if(qbar&&page==='home')qbar.classList.toggle('hide',scrollY<innerHeight*.55);const h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?scrollY/h*100:0)+'%'};
addEventListener('scroll',onS,{passive:true});onS();

/* page transition: a halftone iris opens from the click and names the next page, then closes on arrival */
const cur=document.getElementById('curtain'),ttl=cur.querySelector('.ttl');
const names={'index.html':'The Smile Issue','about.html':'Dr Anant Pal Singh','services.html':'Treatments','clinic.html':'The clinic','guides.html':'Dental guides','reviews.html':'The regulars','contact.html':'Where to find him','book.html':'Reservations','faq.html':'Questions','treatments-a-z.html':'A to Z'};
const setT=(t,k)=>{ttl.innerHTML='';const s=document.createElement('small');s.textContent=k||'Now opening';ttl.append(s,document.createTextNode(t))};
if(reduce){cur.remove()}else{
let arr=null;try{arr=JSON.parse(sessionStorage.getItem('apsTr')||'null');sessionStorage.removeItem('apsTr')}catch(e){}
if(arr&&Date.now()-arr.at<6000){setT(arr.t,'You are reading');cur.style.setProperty('--cx','50%');cur.style.setProperty('--cy','50%');cur.classList.add('instant','full');requestAnimationFrame(()=>requestAnimationFrame(()=>{cur.classList.remove('instant');setTimeout(()=>cur.classList.remove('full'),380)}))}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(!/^[\w-]+\.html(#.*)?$/.test(h)||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
const file=h.split('#')[0],t=names[file]||a.textContent.trim().replace(/\s+/g,' ').slice(0,36)||'Dr Anant Pal Singh';setT(t);
cur.classList.add('instant');cur.classList.remove('full');cur.style.setProperty('--cx',e.clientX+'px');cur.style.setProperty('--cy',e.clientY+'px');
requestAnimationFrame(()=>requestAnimationFrame(()=>{cur.classList.remove('instant');cur.classList.add('full');try{sessionStorage.setItem('apsTr',JSON.stringify({t,at:Date.now()}))}catch(err){}setTimeout(()=>location.href=h,900)}))});
addEventListener('pageshow',e=>{if(e.persisted)cur.classList.remove('full')})}

/* cinematic window: colour blocks open from an inset frame as they arrive */
const cine=[...document.querySelectorAll('[data-cine]')];
if(!reduce&&cine.length){const runC=()=>{for(const el of cine){const r=el.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)continue;const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.75)));const i=(1-p)*(innerWidth<700?2.5:6);el.style.clipPath=p>=1?'none':`inset(0 ${i}vw 0 ${i}vw)`}requestAnimationFrame(runC)};requestAnimationFrame(runC)}

/* the edit: vertical scroll drives a horizontal gallery */
document.querySelectorAll('.edit').forEach(ed=>{const tr=ed.querySelector('.track'),bar=ed.querySelector('.bar2 i');if(!tr||reduce)return;
const pin=ed.querySelector('.pinbox');let maxX=0,lw=0;const fit=f=>{if(!f&&innerWidth===lw)return;lw=innerWidth;maxX=Math.max(0,tr.scrollWidth-innerWidth);ed.style.height=(maxX+(pin?pin.offsetHeight:innerHeight))+'px'};fit(1);addEventListener('resize',()=>fit());addEventListener('load',()=>fit(1));if(document.fonts)document.fonts.ready.then(()=>fit(1));
const imgs=[...tr.querySelectorAll('img')];
const runE=()=>{const r=ed.getBoundingClientRect(),tot=ed.offsetHeight-(pin?pin.offsetHeight:innerHeight);if(r.top<innerHeight&&r.bottom>0){const p=tot>0?Math.min(1,Math.max(0,-r.top/tot)):0;tr.style.transform=`translate3d(${-p*maxX}px,0,0)`;if(bar)bar.style.width=(p*100)+'%';
for(const im of imgs){const b=im.getBoundingClientRect();const d=(b.left+b.width/2-innerWidth/2)/innerWidth;im.style.objectPosition=`${50+d*18}% 50%`}}requestAnimationFrame(runE)};requestAnimationFrame(runE)});

/* split headings into words */
document.querySelectorAll('.sw').forEach(el=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className='w';const s=document.createElement('span');s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1&&!c.classList.contains('w'))walk(c)})};walk(el);el.querySelectorAll('.w>span').forEach((s,i)=>s.style.transitionDelay=(i*.06)+'s')});

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.sw,.wipe,.sig').forEach(el=>io.observe(el));
document.querySelectorAll('.ph .sw,.ph .rv').forEach(el=>setTimeout(()=>el.classList.add('in'),reduce?0:550));

/* count up */
const cio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;cio.unobserve(en.target);const b=en.target,to=+b.dataset.n,dec=+(b.dataset.d||0),from=+(b.dataset.from||0);if(reduce)return;const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/1700),e=1-Math.pow(1-k,3);b.textContent=(from+(to-from)*e).toFixed(dec);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.5});
document.querySelectorAll('[data-n]').forEach(b=>cio.observe(b));

/* parallax */
const px=[...document.querySelectorAll('[data-speed]')];
if(!reduce&&px.length){const run=()=>{px.forEach(el=>{const r=el.getBoundingClientRect(),c=r.top+r.height/2-innerHeight/2;el.style.transform=`translate3d(0,${(-c*(+el.dataset.speed)).toFixed(1)}px,0)`});requestAnimationFrame(run)};requestAnimationFrame(run)}

/* cursor and magnetic buttons */
const dot=document.getElementById('cur');
if(!reduce&&matchMedia('(hover:hover)').matches){let x=0,y=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;dot.style.opacity=1});
const mv=()=>{x+=(tx-x)*.2;y+=(ty-y)*.2;dot.style.transform=`translate(${x}px,${y}px)`;requestAnimationFrame(mv)};mv();
document.addEventListener('pointerover',e=>dot.classList.toggle('big',!!e.target.closest('a,button,summary,.card')));
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')})}

/* tilt cards */
if(!reduce)document.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${a*8}deg) rotateX(${-b*8}deg) translateY(-4px)`});c.addEventListener('pointerleave',()=>c.style.transform='')});

/* booking form */
const bk=document.getElementById('bk');
if(bk){const slots=['Morning','Afternoon','Evening','Late evening'];let slot='Evening';const sEl=document.getElementById('slots');
const draw=()=>{sEl.innerHTML=slots.map(s=>`<button type="button" aria-pressed="${s===slot}">${s}</button>`).join('');sEl.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{slot=slots[i];draw()})};draw();
const pre=new URLSearchParams(location.search);
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try{const d=JSON.parse(localStorage.getItem('apsBook')||'{}');['fn','fp','fw','fr'].forEach(k=>{if(d[k])document.getElementById(k).value=d[k]})}catch(e){}
bk.addEventListener('input',()=>{try{const d={};['fn','fp','fw','fr'].forEach(k=>d[k]=document.getElementById(k).value);localStorage.setItem('apsBook',JSON.stringify(d))}catch(e){}});
bk.addEventListener('submit',e=>{e.preventDefault();const g=k=>document.getElementById(k).value.trim();const out=document.getElementById('out');out.classList.add('on');
if(!g('fn')||!g('fp')){out.textContent='Please add your name and phone number.';return}
const msg=`Hello Dr Singh, I would like to book a consultation.\nName: ${g('fn')}\nPhone: ${g('fp')}\nRegarding: ${g('fw')}\nDay: ${g('fd')||'Any day'}\nTime: ${slot}${g('fr')?'\nAbout: '+g('fr'):''}`;
out.innerHTML=CLINIC.wa?`Your request is ready. <a href="https://wa.me/${CLINIC.wa}?text=${encodeURIComponent(msg)}">Open WhatsApp to send it</a>.`:`Your request is ready to send:<br><br>${esc(msg).replace(/\n/g,'<br>')}<br><br><span class="note">The clinic's WhatsApp number is added at launch.</span>`})}
}
