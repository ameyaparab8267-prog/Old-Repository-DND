(function(){
const R=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
let rgb='216,180,95';const readCols=()=>{rgb=getComputedStyle(R).getPropertyValue('--node').trim()||rgb};
// themes
document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;R.dataset.theme=b.dataset.t;try{localStorage.setItem('theme',b.dataset.t)}catch(x){}mark();readCols();
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(R).getPropertyValue('--bg').trim()});
function mark(){document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===R.dataset.theme))}mark();readCols();
// pointer parallax + glass spotlight + 3D tilt
let ticking=false;
addEventListener('pointermove',e=>{
 if(!ticking){ticking=true;requestAnimationFrame(()=>{ticking=false;if(!reduce){R.style.setProperty('--px',(e.clientX/innerWidth*2-1).toFixed(3));R.style.setProperty('--py',(e.clientY/innerHeight*2-1).toFixed(3))}})}
 const g=e.target.closest&&e.target.closest('.glass');if(g){const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')}
 mouse.x=e.clientX;mouse.y=e.clientY;
 const t=e.target.closest&&e.target.closest('.tilt');if(t&&fine&&!reduce){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg) translateZ(8px)`}
},{passive:true});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('.tilt');if(t&&!t.contains(e.relatedTarget))t.style.transform=''});
addEventListener('pointerleave',()=>{mouse.x=mouse.y=-999});
// AI-style typing line
const lines=['Analysing requirements and stakeholder needs','Drafting BRDs, FRDs and user stories','Wireframing the solution in Figma','Aligning Treasury, Finance and SAP integrations','Delivering AI/ML solutions teams actually adopt'],tp=document.getElementById('typed');
if(tp){if(reduce){tp.textContent=lines[0]}else{let i=0,c=0,del=false;(function tick(){const s=lines[i];tp.textContent=s.slice(0,c);if(!del&&c<s.length){c++;setTimeout(tick,38)}else if(!del){del=true;setTimeout(tick,1500)}else if(c>0){c--;setTimeout(tick,16)}else{del=false;i=(i+1)%lines.length;setTimeout(tick,300)}})()}}
// neural-network canvas
const cv=document.getElementById('bg'),cx=cv.getContext('2d'),mouse={x:-999,y:-999};let W,H,pts=[],raf;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
 const n=Math.round(Math.min(95,W*H/15000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.32,vy:(Math.random()-.5)*.32,r:Math.random()*1.5+.9,p:Math.random()*6.28}))}
function draw(t){cx.clearRect(0,0,W,H);const L=Math.max(95,Math.min(150,W/9));
 for(const p of pts){if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);if(d<170&&d>1){p.x+=dx/d*.45;p.y+=dy/d*.45}}}
 cx.lineWidth=1;
 for(let i=0;i<pts.length;i++){const a=pts[i];
  for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L){cx.strokeStyle=`rgba(${rgb},${(1-d/L)*.32})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
    if(!reduce&&(i+j)%11===0){const f=((t/1800+i*.13)%1),px=a.x+(b.x-a.x)*f,py=a.y+(b.y-a.y)*f;cx.fillStyle=`rgba(${rgb},${(1-d/L)*.9})`;cx.beginPath();cx.arc(px,py,1.7,0,6.28);cx.fill()}}}
  const dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);if(dm<190){cx.strokeStyle=`rgba(${rgb},${(1-dm/190)*.55})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(mouse.x,mouse.y);cx.stroke()}
  const tw=.55+.45*Math.sin(t/700+a.p),g=cx.createRadialGradient(a.x,a.y,0,a.x,a.y,a.r*6);g.addColorStop(0,`rgba(${rgb},${.9*tw})`);g.addColorStop(1,`rgba(${rgb},0)`);cx.fillStyle=g;cx.beginPath();cx.arc(a.x,a.y,a.r*6,0,6.28);cx.fill()}
 if(!reduce)raf=requestAnimationFrame(draw)}
size();draw(0);let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();if(reduce)draw(0)},150)});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&!reduce)raf=requestAnimationFrame(draw)});
})();
