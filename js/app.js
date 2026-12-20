(function(){
const D=window.PORTFOLIO,$=s=>document.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e};
$('#year').textContent='© '+new Date().getFullYear();
// About
const sm=$('#summary');D.summary.forEach(t=>sm.append(el('p','',t)));
[['Experience',D.yearsTotal,'years in IT',1],['Business analysis',D.yearsBA,'years',0],['Projects',D.projects.length,'delivered and in progress',0],['Qualification',D.qualification,'',1],['Location',D.location,'',0]].forEach(([k,v,u,w],i)=>{
 const d=el('dl','fact glass tilt'+(i===3?' w':''));d.append(el('dt','',k));const dd=el('dd');dd.append(el('b','',v));if(u)dd.append(' '+u);d.append(dd);$('#facts').append(d)});
// Skills
[['Skills',D.skills,'var(--acc2)'],['Tools',D.tools,'var(--acc)'],['Technology',D.tech,'var(--acc-ink)']].forEach(([h,list,c])=>{const g=el('div','sg glass tilt');g.style.setProperty('--c',c);g.append(el('h3','',h));const u=el('ul','chips');list.forEach(s=>u.append(el('li','',s)));g.append(u);$('#skillgrid').append(g)});
// Projects
const list=$('#plist'),doms=[...new Set(D.projects.map(p=>p.domain).filter(Boolean))].sort();
doms.forEach(d=>{const o=el('option','',d);o.value=d;$('#dom').append(o)});
const rows=D.projects.map((p,i)=>{
 const w=el('div','proj glass'),b=el('button');b.type='button';b.setAttribute('aria-expanded','false');b.id='pb'+i;
 const wrap=el('div','pwrap'),body=el('div','pbody');wrap.append(body);wrap.id='pp'+i;wrap.setAttribute('role','region');wrap.setAttribute('aria-labelledby',b.id);b.setAttribute('aria-controls',wrap.id);
 b.append(el('span','pn',p.name),el('span','pm',p.domain||'Domain to be added'),el('span','pm',p.role||'Role to be added'),el('span','pm',p.duration||''),el('span','pl'));
 p.desc.split('\n').forEach(t=>body.append(el('p','',t)));
 if(p.tech.length){const u=el('ul','chips');u.style.setProperty('--c','var(--acc)');p.tech.forEach(t=>u.append(el('li','',t)));body.append(u)}
 b.addEventListener('click',()=>{const o=w.classList.toggle('open');b.setAttribute('aria-expanded',o)});
 w.append(b,wrap);list.append(w);
 return {w,hay:(p.name+' '+p.domain+' '+(p.subdomain||'')+' '+p.role+' '+p.tech.join(' ')+' '+p.desc).toLowerCase(),dom:p.domain};
});
function filter(){const q=$('#q').value.trim().toLowerCase(),d=$('#dom').value;let n=0;
 rows.forEach(r=>{const show=(!q||r.hay.includes(q))&&(!d||r.dom===d);r.w.hidden=!show;if(show)n++});
 $('#pcount').textContent=n===rows.length?n+' projects':n+' of '+rows.length;$('#pempty').hidden=n>0}
$('#q').addEventListener('input',filter);$('#dom').addEventListener('change',filter);filter();
// Experience
D.experience.forEach(j=>{const li=el('li','job glass tilt');li.append(el('h3','',j.role));const m=el('div','meta');m.append(el('b','',j.company),el('span','',j.period));li.append(m);const u=el('ul');j.points.forEach(p=>u.append(el('li','',p)));li.append(u);$('#timeline').append(li)});
// Contact
const cl=$('#contactlinks');
D.emails.forEach(e=>{const a=el('a','glass tilt');a.href='mailto:'+e;const s=el('span','',e);s.append(el('small','','Email'));a.append(s,el('span','arrow','→'));cl.append(a)});
const li=el('a','glass tilt in');li.href=D.linkedin;li.target='_blank';li.rel='noopener noreferrer';const ls=el('span','','LinkedIn');ls.append(el('small','','linkedin.com/in/ameya-p-2a6971345'));li.append(ls,el('span','arrow','↗'));cl.append(li);
// Nav
const burger=$('#burger'),nav=$('#nav');
const menu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
addEventListener('resize',()=>{if(innerWidth>900)menu(false)});
const links=[...nav.querySelectorAll('a')],io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});
document.querySelectorAll('main section').forEach(s=>io.observe(s));
})();
