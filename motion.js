/* DigiPigi motion: click burst, button magnet and ripple, scroll reveals, card tilt,
   service accordion pop, hero float, services strip, confetti after the form sends.
   Plain JavaScript, no plugin. Turns itself off for people who ask their phone for reduced motion. */
/* Phone contact bar: always one tap from a free check or an Instagram chat. Hidden on wider screens
   and while the contact form is on screen. Runs even with reduced motion. */
(()=>{
const s=document.createElement('style');
s.textContent=`.dp-bar{display:none}
@media(max-width:760px){
body{padding-bottom:calc(76px + env(safe-area-inset-bottom))}
.dp-bar{display:flex;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:50;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(255,255,255,.96);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 -8px 24px -12px rgba(13,18,38,.35);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.dp-bar.dp-off{transform:translateY(110%)}
.dp-bar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;font:600 15px/1.2 Poppins,system-ui,sans-serif;text-decoration:none;text-align:center;padding:0 10px}
.dp-bar .dp-b1{background:#4739E8;color:#fff}
.dp-bar .dp-b2{border:2px solid #4739E8;color:#4739E8;background:#fff}
.dp-bar a:focus-visible{outline:3px solid #19D0F2;outline-offset:2px}}`;
document.head.appendChild(s);
const home=!!document.getElementById('contact');
const b=document.createElement('nav');b.className='dp-bar';b.setAttribute('aria-label','Contact DigiPigi');
b.innerHTML=`<a class="dp-b1" href="${home?'#contact':'/#contact'}" data-need="A free Instagram and Google check">Free check</a><a class="dp-b2" href="https://ig.me/m/digipigi.in" target="_blank" rel="noopener">Message us</a>`;
document.body.appendChild(b);
const hide=new Set();const upd=()=>b.classList.toggle('dp-off',hide.size>0);
const watch=el=>{if(!el)return;new IntersectionObserver(([e])=>{e.isIntersecting?hide.add(el):hide.delete(el);upd()}).observe(el)};
watch(document.getElementById('contact'));watch(document.querySelector('footer'));
document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea,select')){hide.add('k');upd()}});
document.addEventListener('focusout',()=>{hide.delete('k');upd()});
})();
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const C=['#19D0F2','#0E7CF4','#4739E8','#8A3FF2','#ED37D6'];
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;

/* styles */
const st=document.createElement('style');
st.textContent=`
.btn{position:relative;overflow:hidden;transition:translate .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s}
.btn:hover{box-shadow:0 14px 30px -12px rgba(71,57,232,.55)}
.dp-rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.4);transform:scale(0);pointer-events:none;transition:transform .6s ease,opacity .6s ease}
.dp-rv{opacity:0;translate:0 34px;transition:opacity .8s cubic-bezier(.2,.8,.2,1),translate .8s cubic-bezier(.2,.8,.2,1)}
.dp-rv.dp-in{opacity:1;translate:0 0}
.hero .stroke{animation:dpFloat 8s ease-in-out infinite}
@keyframes dpFloat{50%{translate:0 -18px;rotate:-1.5deg}}
.fan img{transition:translate .5s cubic-bezier(.2,.8,.2,1)}
details[open]>*:not(summary){animation:dpPop .55s cubic-bezier(.3,1.4,.5,1)}
@keyframes dpPop{from{opacity:0;transform:translateY(-10px) scale(.97)}}
details summary{transition:color .25s}
.ans.dp-swap>*{animation:dpPop .5s cubic-bezier(.3,1.4,.5,1) backwards}
.ans.dp-swap>*:nth-child(2){animation-delay:.06s}.ans.dp-swap>*:nth-child(3){animation-delay:.12s}
.pick button{transition:transform .25s,background .25s}.pick button:active{transform:scale(.97)}
.rail img{transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s}
.rail li:hover img{transform:translateY(-8px) rotate(-1deg);box-shadow:0 26px 40px -20px rgba(8,6,50,.6)}
.dp-tilt{transition:transform .2s ease-out;transform-style:preserve-3d}
.dp-strip{background:var(--indigo,#4739E8);color:#fff;overflow:hidden;white-space:nowrap;padding:16px 0}
.dp-strip div{display:inline-flex;gap:44px;animation:dpMq 30s linear infinite;font:600 clamp(17px,2vw,21px) Poppins,Arial,sans-serif}
.dp-strip span::after{content:"\\2726";margin-left:44px;color:#9FEFFF}
.dp-strip:hover div{animation-play-state:paused}
@keyframes dpMq{to{transform:translateX(-50%)}}
`;
document.head.appendChild(st);

/* particle canvas: burst on every click, confetti on success */
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');
cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999';
document.body.appendChild(cv);
const g=cv.getContext('2d');let P=[],run=false,dpr=1;
const fit=()=>{dpr=Math.min(2,devicePixelRatio||1);cv.width=innerWidth*dpr;cv.height=innerHeight*dpr};fit();addEventListener('resize',fit);
const star=(x,y,r,a)=>{g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.35:r,t=a+i*Math.PI/4;g.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q)}g.closePath();g.fill()};
const loop=()=>{g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,innerWidth,innerHeight);
 P=P.filter(p=>p.l>0);
 for(const p of P){p.l-=p.k;p.vy+=p.gr;p.vx*=.97;p.vy*=.97;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;g.globalAlpha=Math.max(0,p.l);g.fillStyle=g.strokeStyle=p.c;
  if(p.t=='ring'){g.lineWidth=2.5*p.l;g.beginPath();g.arc(p.x,p.y,p.r*(1.4-p.l)*2.2,0,7);g.stroke()}
  else if(p.t=='star')star(p.x,p.y,p.r,p.a);
  else if(p.t=='rect'){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillRect(-p.r,-p.r/2,p.r*2,p.r);g.restore()}
  else{g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}}
 g.globalAlpha=1;if(P.length)requestAnimationFrame(loop);else{run=false;g.clearRect(0,0,innerWidth,innerHeight)}};
const go=()=>{if(!run){run=true;requestAnimationFrame(loop)}};
window.dpBurst=(x,y,n=16)=>{P.push({t:'ring',x,y,vx:0,vy:0,gr:0,r:22,l:1,k:.035,a:0,s:0,c:C[2]});
 for(let i=0;i<n;i++){const a=Math.PI*2*i/n+Math.random()*.4,v=3+Math.random()*4;
  P.push({t:i%3?'dot':'star',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gr:.06,r:i%3?2+Math.random()*2.5:6+Math.random()*4,l:1,k:.02+Math.random()*.015,a:Math.random()*6,s:.1,c:C[i%5]})}go()};
window.dpConfetti=()=>{for(let i=0;i<140;i++){const L=i%2,x=L?0:innerWidth,a=(L?-60:-120)*Math.PI/180+(Math.random()-.5)*.8,v=9+Math.random()*9;
 P.push({t:i%4?'rect':'star',x,y:innerHeight*.75,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gr:.22,r:4+Math.random()*5,l:1,k:.006+Math.random()*.006,a:Math.random()*6,s:(Math.random()-.5)*.4,c:C[i%5]})}go()};
addEventListener('pointerdown',e=>{if(e.target.closest('input,select,textarea,[contenteditable]'))return;dpBurst(e.clientX,e.clientY)},{passive:true});

/* buttons: magnet (mouse only) and ripple */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');
 s.className='dp-rip';s.style.cssText=`left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px;width:${d}px;height:${d}px`;b.appendChild(s);
 requestAnimationFrame(()=>{s.style.transform='scale(1)';s.style.opacity='0'});setTimeout(()=>s.remove(),650)},{passive:true});
if(fine){document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.22}px ${(e.clientY-r.top-r.height/2)*.3}px`});
 b.addEventListener('pointerleave',()=>b.style.translate='')})}

/* hero posts follow the mouse a little */
const fan=document.querySelector('.fan');
if(fan&&fine){const hero=fan.closest('section')||fan;hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 [...fan.children].forEach((im,i)=>im.style.translate=`${x*(10+i*8)}px ${y*(8+i*6)}px`)});hero.addEventListener('pointerleave',()=>[...fan.children].forEach(im=>im.style.translate=''))}

/* tilt on promise and step cards (mouse only) */
if(fine){document.querySelectorAll('.vows>div,.how ol li').forEach(c=>{c.classList.add('dp-tilt');
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(800px) rotateX(${(.5-y)*10}deg) rotateY(${(x-.5)*12}deg) translateY(-4px)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')})}

/* "where to start" answer pops when a problem is picked */
const ans=document.getElementById('ans');
if(ans)new MutationObserver(()=>{ans.classList.remove('dp-swap');void ans.offsetWidth;ans.classList.add('dp-swap')}).observe(ans,{childList:true});

/* moving services strip above the services list (home page) */
const svcs=document.getElementById('svcs');
if(svcs){const sec=svcs.closest('section'),names=[...svcs.querySelectorAll('summary h3')].map(h=>h.textContent.trim());
 if(sec&&names.length){const s=document.createElement('div');s.className='dp-strip';s.setAttribute('aria-hidden','true');
  const row=document.createElement('div');[...names,...names].forEach(n=>{const sp=document.createElement('span');sp.textContent=n;row.appendChild(sp)});
  s.appendChild(row);sec.before(s)}}

/* scroll reveal: only things below the first screen, so nothing at the top waits */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;
 const sib=[...el.parentElement.children].filter(x=>x.classList.contains('dp-rv'));el.style.transitionDelay=(Math.max(0,sib.indexOf(el))%6)*80+'ms';
 el.classList.add('dp-in');io.unobserve(el);setTimeout(()=>el.style.transitionDelay='',1500)}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
const sel='main h2,main .lead,main section>.wrap>p,main details,main .how li,main .vows>div,main form,main .grid>*,main article,main figure,main .cards>*,main section ol>li,main section ul:not(.rail)>li';
document.querySelectorAll(sel).forEach(el=>{if(el.closest('.hero,header,nav,footer,form .two'))return;if(el.parentElement.closest('.dp-rv'))return;
 if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add('dp-rv');io.observe(el)});

/* confetti when the contact form says it was sent */
const said=document.getElementById('said');
if(said)new MutationObserver(()=>{if(/thank you/i.test(said.textContent)&&!said.classList.contains('bad'))dpConfetti()}).observe(said,{childList:true,characterData:true,subtree:true});
})();
