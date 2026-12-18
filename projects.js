const $=i=>document.getElementById(i),D=DATA,esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const MIN=6; // the page always shows at least this many cards
const link=(u,t,k)=>u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${icon(k)}${t}</a>`:'';
function show(f){
  const l=D.projects.filter(p=>f=='All'||p.category==f);
  let html=l.map((p,i)=>`<article class="card"><span class="tag">${esc(p.category)}</span>${p.image?`<img loading="lazy" src="${esc(p.image)}" alt="" style="width:100%;border-radius:8px">`:''}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><small>${esc(p.tech.join(' · '))}</small><div class="row">${link(p.live,'Live demo','Email')}${link(p.github,'GitHub','GitHub')}</div></article>`).join('');
  if(f=='All')for(let i=l.length;i<MIN;i++)html+='<article class="card soon"><h3>More coming soon</h3><p>A new project is on its way.</p></article>';
  $('projects').innerHTML=html||'<p>Projects in this category will appear here soon.</p>';
  [...$('filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent==f));
}
['All',...new Set(D.projects.map(p=>p.category))].forEach(f=>{const b=document.createElement('button');b.className='btn';b.textContent=f;b.onclick=()=>show(f);$('filters').append(b)});
show('All');
