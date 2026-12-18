const $=i=>document.getElementById(i),D=DATA,esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
$('intro').textContent=D.intro;$('year').textContent=new Date().getFullYear();
$('stats').innerHTML=D.stats.map(([n,l])=>`<div><b data-n="${n}">${n}</b><p>${l}</p></div>`).join('');
const ilink=(u,t,k)=>u?`<a class="btn ib" href="${esc(u)}" target="_blank" rel="noopener">${icon(k)}${t}</a>`:'';
const link=(u,t)=>u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
function show(f){const l=D.projects.filter(p=>f=='All'||p.category==f).slice(0,3);
$('projects').innerHTML=l.map(p=>`<article class="card">${p.image?`<img loading="lazy" src="${esc(p.image)}" alt="">`:''}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><small>${esc(p.tech.join(', '))}</small><div class="row">${link(p.live,'Live demo')}${link(p.github,'GitHub')}</div></article>`).join('')||'<p>Projects in this category will appear here soon.</p>';
[...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent==f))}
['All',...new Set(D.projects.map(p=>p.category))].forEach(f=>{const b=document.createElement('button');b.className='btn';b.textContent=f;b.onclick=()=>show(f);$('filters').append(b)});show('All');
$('facts').innerHTML=D.about.map(([h,t])=>`<div class="card"><h3>${h}</h3><p>${t}</p></div>`).join('');
$('skillList').innerHTML=D.skills.map(s=>`<div class="card">‹/› &nbsp;${s}</div>`).join('');
$('time').innerHTML=D.timeline.map(([d,h,t])=>`<div class="item"><small>${d}</small><div><h3>${h}</h3><p>${t}</p></div></div>`).join('');
$('social').innerHTML=`<a class="btn ib" href="${mailUrl(D.email)}" target="_blank" rel="noopener">${icon('Email')}${D.email}</a>`+Object.entries(D.links).map(([k,u])=>ilink(u,k,k)).join('');
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=e=>{if(e.target.closest('a'))$('nav').classList.remove('open')};
$('form').onsubmit=async e=>{e.preventDefault();const s=$('status'),f=e.target,btn=f.querySelector('button');
if(!D.web3formsKey){s.textContent='The form is not set up yet, so nothing was sent. Please email '+D.email+'.';return}
btn.disabled=true;s.textContent='Sending…';
try{const fd=new FormData(f);fd.append('access_key',D.web3formsKey);const r=await(await fetch('https://api.web3forms.com/submit',{method:'POST',body:fd})).json();if(!r.success)throw 0;f.reset();s.textContent='Message sent. Thank you.'}
catch{s.textContent='Message not sent. Try again or email '+D.email+'.'}btn.disabled=false};
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){document.documentElement.classList.add('js');
const o=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;o.unobserve(x.target);x.target.classList.add('on');
x.target.querySelectorAll('[data-n]').forEach(b=>{let i=0;const t=setInterval(()=>{b.textContent=++i;if(i>=b.dataset.n)clearInterval(t)},150)})}),{threshold:.05});
document.querySelectorAll('.r').forEach(x=>o.observe(x))}
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,q=s=>[...document.querySelectorAll(s)];
const info=['We talk about your goals, users and content.','I map out pages, features and timeline.','Layout, colours and type take shape for your review.','I build it responsive and test it.','Launch, handover and final fixes.'],b=q('ol button');
const pick=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',i==j));$('step').textContent=info[i]};b.forEach((x,i)=>x.parentNode.onclick=()=>pick(i));pick(0);
const links=q('#nav a[href^="#"]:not(.btn)');
const scroll=()=>{const m=document.documentElement.scrollHeight-innerHeight;$('bar').style.transform=`scaleX(${m?scrollY/m:0})`;
let c='#home';links.forEach(a=>{const s=document.querySelector(a.hash);if(s.getBoundingClientRect().top<innerHeight*.4)c=a.hash});links.forEach(a=>a.classList.toggle('now',a.hash==c))};
addEventListener('scroll',scroll,{passive:true});scroll();
const roles=['React.js developer','Responsive web design','Open to freelance work'];
if(calm){$('role').textContent=roles[0];return}
let r=0,n=0,d=1;(function type(){const w=roles[r];n+=d;$('role').textContent=w.slice(0,n);let t=d>0?80:40;if(n==w.length){d=-1;t=1600}else if(!n){d=1;r=(r+1)%roles.length}setTimeout(type,t)})();
document.addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const o=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-o.left+'px');c.style.setProperty('--y',e.clientY-o.top+'px')});
const p=document.querySelector('.pic'),hero=$('home');
hero.onpointermove=e=>{if(e.pointerType!='mouse')return;p.style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*12}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`};
hero.onpointerleave=()=>p.style.transform='';p.style.transition='transform .2s';p.style.animationFillMode='backwards';
})();
$('serviceList').innerHTML=D.services.map(([t,p,l])=>`<article class="card"><h3>${t}</h3><p>${p}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>${D.links.Fiverr?link(D.links.Fiverr,'Order on Fiverr'):'<a class="btn" href="#contact">Ask about this</a>'}</article>`).join('');
$('faqList').innerHTML=D.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
document.getElementById('viewWork').onclick=e=>{e.preventDefault();const w=document.getElementById('work');w.classList.add('on');w.scrollIntoView({behavior:'smooth'})};
(()=>{const job=([d,h,t])=>`<div class="card"><small>${d}</small><h3>${h}</h3><p>${t}</p></div>`;
const ig=p=>`<a class="card igcard" href="${p.url}" target="_blank" rel="noopener noreferrer"><img src="${p.image}" alt="${p.title}" onerror="igFail(this,'${p.url}')"><h3>${p.title}</h3><p>${p.text}</p><span class="btn">View on Instagram →</span></a>`;
window.igFail=(img,u)=>{if(!img.dataset.t){img.dataset.t=1;img.src=u+'media/?size=l'}else img.outerHTML='<div class="igtile">Instagram post</div>'};
const pics=(list,name)=>list.map((src,i)=>`<div class="card"><img src="${src}" alt="${name} ${i+1}" onerror="this.outerHTML='<p>${name} ${i+1}: image coming soon</p>'"></div>`).join('');
const views=[['Internships',()=>D.timeline.filter(x=>/internship|Web Developer/i.test(x[1])).map(job).join('')],
['Certifications',()=>D.certificates.map((src,i)=>`<details class="cert"><summary>Certificate ${i+1}</summary><img src="${src}" alt="${D.certificateTitles[i]}" loading="lazy" style="margin-top:12px"></details>`).join('')],
['Ambassador role',()=>D.timeline.filter(x=>x[1]=='Google Student Ambassador').map(job).join('')+ig(D.ambassadorPost)]];
[...$('stats').children].forEach((c,i)=>{c.tabIndex=0;c.setAttribute('role','button');
c.onclick=()=>{$('infoTitle').textContent=views[i][0];$('infoBody').innerHTML=views[i][1]();$('info').showModal();$('info').scrollTop=0};
c.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();c.click()}}});
$('infoBody').addEventListener('toggle',e=>{if(e.target.classList.contains('cert')&&e.target.open)$('infoBody').querySelectorAll('details.cert[open]').forEach(d=>{if(d!==e.target)d.open=false})},true);
$('close').onclick=()=>$('info').close();$('info').onclick=e=>{if(e.target==$('info'))$('info').close()}})();
