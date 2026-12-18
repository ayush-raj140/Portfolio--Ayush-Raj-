const D=DATA;
document.getElementById('list').innerHTML=[['LinkedIn',D.links.LinkedIn],['GitHub',D.links.GitHub],['Fiverr',D.links.Fiverr],['Email',D.email]].map(([k,v])=>{
if(!v)return `<div class="card"><b>${icon(k)}${k}</b><span>Link coming soon</span></div>`;
const m=k=='Email';
return `<a class="card" href="${m?mailUrl(v):v}" target="_blank" rel="noopener"><b>${icon(k)}${k}</b><span>${v.replace('https://','')}</span></a>`}).join('');
