(()=>{const v=document.getElementById('vid'),box=v.parentNode,label=v.getAttribute('aria-label');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=still,img=null,moved=false;
const swap=()=>{if(img||paused)return;img=new Image();img.alt=label;img.src='../Images/ClearClaim/walk30.webp';
 img.onload=()=>{if(v.isConnected)v.replaceWith(img)};};
v.muted=true;
v.addEventListener('timeupdate',()=>{if(v.currentTime>0)moved=true});
if(still){v.removeAttribute('autoplay');v.pause()}
else{const p=v.play();if(p)p.catch(swap);setTimeout(()=>{if(!moved)swap()},2500)}
box.addEventListener('click',()=>{paused=!paused;const el=box.firstElementChild;
 if(el.tagName==='IMG')el.src=paused?'../Images/ClearClaim/poster.jpg':'../Images/ClearClaim/walk30.webp';else paused?el.pause():el.play().catch(()=>{paused=false;swap()})});
})();;
(()=>{const h=document.getElementById('typed'),l=document.getElementById('lede'),c=document.getElementById('chat'),track=document.querySelector('.itrack');
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const a='The AI is 93% sure.',b='It still has to ask.',full=a+'\n'+b;
const mq=matchMedia('(min-width:961px) and (min-height:600px)');
h.setAttribute('aria-label',a+' '+b);
const el=(k)=>{const e=document.createElement('span');e.className=k;e.setAttribute('aria-hidden','true');return e};
const done=el('done'),caret=el('caret'),rest=el('rest');
h.style.whiteSpace='pre-wrap';h.replaceChildren(done,caret,rest);rest.textContent=full;l.classList.add('wait');c.classList.add('wait');
let n=0,timer,typed=false,scrolled=false,shown=false;
// the video needs the text first, and on large screens one more scroll while the block is held
function reveal(){if(shown||!typed||(mq.matches&&!scrolled))return;shown=true;c.classList.remove('wait');document.dispatchEvent(new Event('typed'))}
function finish(){if(typed)return;clearTimeout(timer);n=full.length;done.textContent=full;rest.textContent='';l.classList.remove('wait');setTimeout(()=>{typed=true;reveal()},500);setTimeout(()=>caret.remove(),1200)}
function step(){if(typed||n>=full.length)return;n++;done.textContent=full.slice(0,n);rest.textContent=full.slice(n);
 if(n<full.length)timer=setTimeout(step,full[n-1]==='.'?450:55);else finish()}
const io=new IntersectionObserver(([x])=>{if(x.isIntersecting){io.disconnect();timer=setTimeout(step,250)}},{threshold:1,rootMargin:'0px 0px -8% 0px'});io.observe(h);
function track_(){const r=track.getBoundingClientRect();
 document.body.classList.toggle('introOn',mq.matches&&r.top<innerHeight*.35&&r.bottom>innerHeight*.35);
 if(!mq.matches){reveal();return}const p=-r.top/(r.height-innerHeight);
 if(p>=.15){scrolled=true;finish();reveal()}}
function mode(){document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px');track.classList.toggle('held',mq.matches);track_()}
mq.addEventListener('change',mode);addEventListener('scroll',track_,{passive:true});addEventListener('resize',mode);mode()})();;
(()=>{const tabs=[...document.querySelectorAll('[role=tab]')],d=document.getElementById('viewer'),big=d.querySelector('img');
const sec=document.getElementById('product'),stack=sec.querySelector('.stack'),panels=tabs.map((t,j)=>document.getElementById('p'+j));
const mq=matchMedia('(min-width:761px) and (min-height:560px) and (prefers-reduced-motion:no-preference)'),DUR=8000,N=4;
let pos=0,cur=-1,off=0,last=0,seen=false,over=false,held=false,quiet=0;
function draw(){const i=Math.min(N-1,Math.floor(pos));
 if(i!==cur){cur=i;tabs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;panels[j].classList.toggle('on',i===j);panels[j].classList.toggle('past',j<i)})}
 tabs.forEach((b,j)=>b.querySelector('b').style.transform='scaleX('+(held&&j===i?1:Math.min(1,Math.max(0,pos-j)))+')')}
const range=()=>sec.offsetHeight-innerHeight;
const offset=()=>Math.min(range(),Math.max(0,-sec.getBoundingClientRect().top));
function scrolled(){if(!mq.matches)return;const r=sec.getBoundingClientRect();
 if(r.top>=innerHeight*.9){sec.style.height='';pos=0;off=0;held=false;draw();return}
 const o=offset(),dy=o-off;off=o;if(!dy)return;
 over=false;held=false;quiet=performance.now()+350;
 pos=Math.min(N,Math.max(0,pos+dy/(innerHeight*.4)));if(o<=0&&dy<0)pos=0;
 if(pos>=N&&dy>0&&o<range()-1)sec.style.height=(innerHeight+o)+'px';
 draw()}
function frame(now){const dt=Math.min(100,now-(last||now));last=now;
 if(mq.matches&&seen&&!over&&!held&&!d.open&&now>quiet&&pos<N){pos=Math.min(N,pos+dt/DUR);draw()}requestAnimationFrame(frame)}
function go(i){pos=i;held=true;draw()}
tabs.forEach((b,i)=>{b.onclick=()=>go(i);b.onkeydown=e=>{const k={ArrowRight:(i+1)%N,ArrowLeft:(i+N-1)%N,Home:0,End:N-1}[e.key];if(k!==undefined){e.preventDefault();go(k);tabs[k].focus({preventScroll:true})}}});
stack.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')over=true});stack.addEventListener('pointerleave',()=>over=false);
function mode(){sec.classList.toggle('player',mq.matches);sec.style.height='';pos=0;cur=-1;held=false;if(mq.matches){off=offset();draw()}}
mq.addEventListener('change',mode);mode();
new IntersectionObserver(([e])=>{seen=e.isIntersecting},{threshold:.5}).observe(stack);
addEventListener('scroll',scrolled,{passive:true});addEventListener('resize',scrolled);requestAnimationFrame(frame);
document.querySelectorAll('.zoom,.full').forEach(b=>b.onclick=()=>{const m=b.querySelector('img');big.src=m?m.src:b.dataset.src;big.alt=m?m.alt:b.dataset.alt;d.showModal()});
d.querySelector('button').onclick=big.onclick=()=>d.close();
const links=[...document.querySelectorAll('nav a')];
function spy(){let k=0;links.forEach((a,i)=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.5)k=i});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=links.length-1;
 links.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}
addEventListener('scroll',spy,{passive:true});spy()})();;
(()=>{const sec=document.getElementById('start'),beats=[...sec.querySelectorAll('.beat')],dots=[...sec.querySelectorAll('.dots i')];
const mq=matchMedia('(min-width:761px) and (min-height:600px) and (prefers-reduced-motion:no-preference)');
let cur=-1;
function show(i){if(i===cur)return;cur=i;beats.forEach((b,j)=>b.classList.toggle('on',i===j));dots.forEach((d,j)=>{d.classList.toggle('on',i===j);d.classList.toggle('past',j<i)});
 for(let k=2;k<=5;k++)sec.classList.toggle('r'+k,i>=k-1)}
function track(){if(!mq.matches)return;const r=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));show(Math.min(4,Math.floor(p*5+.001)))}
function mode(){sec.classList.toggle('story-on',mq.matches);cur=-1;if(mq.matches){show(0);track()}}
mq.addEventListener('change',mode);addEventListener('scroll',track,{passive:true});addEventListener('resize',track);mode()})();;
(()=>{const v=document.getElementById('rvid'),li=[...document.querySelectorAll('#rules .rsteps li')];let seen=false,fb=false;
const mark=k=>li.forEach((e,i)=>e.classList.toggle('on',i===k));
const all=()=>li.forEach(e=>e.classList.add('on'));
if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.controls=true;all();return}
v.addEventListener('timeupdate',()=>mark(v.currentTime<3.6?0:v.currentTime<7.4?1:2));mark(0);
v.muted=true;
new IntersectionObserver(([e])=>{if(fb)return;if(e.isIntersecting){if(!seen){seen=true;v.currentTime=0}v.play().catch(err=>{if(err.name==='AbortError')return;fb=true;const m=new Image();m.src='../Images/ClearClaim/v2r.webp';m.alt=v.getAttribute('aria-label');v.replaceWith(m);all()})}else v.pause()},{threshold:.4}).observe(v)})();;
(()=>{const v=document.getElementById('cvid'),li=[...document.querySelectorAll('#chat .csteps li')];let seen=false,fb=false;
const mark=k=>li.forEach((e,i)=>e.classList.toggle('on',i===k));
const all=()=>li.forEach(e=>e.classList.add('on'));
if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.controls=true;all();return}
v.addEventListener('timeupdate',()=>mark(v.currentTime<4.9?0:v.currentTime<16.2?1:2));mark(0);
v.muted=true;
const io=new IntersectionObserver(([e])=>{if(fb)return;if(e.isIntersecting&&!v.closest('#chat').classList.contains('wait')){if(!seen){seen=true;v.currentTime=0}v.play().catch(err=>{if(err.name==='AbortError')return;fb=true;const m=new Image();m.src='../Images/ClearClaim/v3r.webp';m.alt=v.getAttribute('aria-label');v.replaceWith(m);all()})}else v.pause()},{threshold:.4});io.observe(v);document.addEventListener('typed',()=>{if(!fb){io.unobserve(v);io.observe(v)}})})();;
(()=>{const D=window.AI_DEMOS,sec=document.getElementById('ai'),T=sec.querySelector('.atrack'),stage=sec.querySelector('.astage'),F=[...sec.querySelectorAll('.fit')],P=[...sec.querySelectorAll('.pane')],B=[...sec.querySelectorAll('.aside button')];
const mq=matchMedia('(min-width:901px) and (min-height:600px)');let cur=-1;
const pick={review:d=>/^Reviewed/.test(d.querySelector('#tlabel').textContent)?[...d.querySelectorAll('#list li')].find(l=>/Proposed findings/.test(l.textContent))?.querySelector('.who')||null:null,
suggestion:d=>{const f=d.querySelector('.slot iframe'),r=f?f.contentDocument:d.querySelector('.slot');return r&&[...r.querySelectorAll('button')].find(b=>/Add modifier 25/.test(b.textContent))},autonomy:d=>d.querySelector('.row.high .risk'),bulk:d=>d.querySelector('#asks button:nth-child(2)')};
function size(box){const f=box.firstChild;if(!f)return;const pinned=mq.matches,W=pinned?930:stage.clientWidth-(innerWidth>640?32:0);
 if(f._w!==W){f._w=W;f._max=0;f._h=0;f.style.width=W+'px'}const d=f.contentDocument,m=d&&d.querySelector('main'),n={review:636,suggestion:520,autonomy:530,bulk:475}[box.dataset.k];
 // Safari can measure a demo before its width is applied and report it several times too tall, so only trust plausible heights
 const h=m&&d.documentElement.clientWidth>=W-24?Math.ceil(m.getBoundingClientRect().height):0;
 if(pinned){if(h>=n*.8&&h<=n*1.25)f._max=Math.max(f._max,h)}else if(h>0&&h<n*4)f._h=h;
 const H=pinned?Math.max(n,f._max):f._h||n,s=pinned?Math.min(1,stage.clientWidth/W,(stage.clientHeight-80)/H):1;
 f.style.height=H+'px';f.style.transform='scale('+s+')';box.style.width=W*s+'px';box.style.height=H*s+'px'}
function load(box){if(box.firstChild)return;const f=document.createElement('iframe');f.title=box.dataset.k+' demo';let done=false;
 f.onload=()=>{const d=f.contentDocument;if(!d.querySelector('main'))return;new ResizeObserver(()=>size(box)).observe(d.querySelector('main'));
  d.addEventListener('pointerdown',()=>{done=true;d.querySelectorAll('.yt').forEach(e=>e.classList.remove('yt'));const t=box.closest('.pane').querySelector('.turn');if(t)t.hidden=true},true);
  setTimeout(()=>{const iv=setInterval(()=>{if(done)return clearInterval(iv);const e=pick[box.dataset.k](d);d.querySelectorAll('.yt').forEach(x=>x!==e&&x.classList.remove('yt'));const o=e&&e.ownerDocument;if(o&&o!==d&&!o.getElementById('ytc')){const c=o.createElement('style');c.id='ytc';c.textContent='.yt{cursor:pointer!important}';o.head.append(c);o.addEventListener('pointerdown',()=>{done=true;e.classList.remove('yt');box.closest('.pane').querySelector('.turn').hidden=true},true)}if(e){e.classList.add('yt');box.closest('.pane').querySelector('.turn').hidden=false}},600)},box.dataset.k==='autonomy'?10000:3500)};
 box.append(f);f.srcdoc=D[box.dataset.k]}
setInterval(()=>F.forEach(box=>{const f=box.firstChild;if(!f||f.tagName!=='IFRAME'||!f.contentDocument)return;let r=box.querySelector('.rip');if(!r){r=document.createElement('span');r.className='rip';r.setAttribute('aria-hidden','true');r.innerHTML='<i></i>';box.append(r)}
 const d=f.contentDocument;let e=d.querySelector('.yt'),ox=0,oy=0;if(!e)for(const n of d.querySelectorAll('iframe')){const x=n.contentDocument&&n.contentDocument.querySelector('.yt');if(x){e=x;const b=n.getBoundingClientRect();ox=b.left+n.clientLeft;oy=b.top+n.clientTop;break}}
 const b=e&&e.getBoundingClientRect();if(!b||!b.width){r.classList.remove('on');return}const s=parseFloat(box.style.width)/f._w;
 const c=e.ownerDocument.defaultView.getComputedStyle(e),m=/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(c.backgroundColor),dark=m&&m[4]!=='0'&&(+m[1]+ +m[2]+ +m[3])<360;
 Object.assign(r.style,{transform:'translate('+(ox+b.left)*s+'px,'+(oy+b.top)*s+'px)',width:b.width*s+'px',height:b.height*s+'px',borderRadius:(parseFloat(c.borderRadius)||4)*s+'px',color:dark?'#fff':'#5b2a86'});r.classList.add('on')}),150);
function show(i){if(i===cur)return;cur=i;P.forEach((p,j)=>p.classList.toggle('on',j===i));B.forEach((x,j)=>j===i?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current'));load(F[i]);size(F[i])}
function track(){if(!mq.matches){document.body.classList.remove('aiOn');F.forEach(b=>{const r=b.parentNode.getBoundingClientRect();if(r.top<innerHeight*.8&&r.bottom>0)load(b)});return}
 const r=T.getBoundingClientRect();document.body.classList.toggle('aiOn',r.top<innerHeight*.55&&r.bottom>innerHeight*.45);
 if(r.top>innerHeight*.5){if(cur<0){P[0].classList.add('on');B[0].setAttribute('aria-current','step')}return}
 show(Math.floor(Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight)))*4));size(F[cur])}
function mode(){document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px');sec.classList.toggle('pinned',mq.matches);F.forEach(size);track()}
B.forEach((x,i)=>x.onclick=()=>scrollTo({top:T.getBoundingClientRect().top+scrollY+(i+.3)/4*(T.offsetHeight-innerHeight),behavior:'smooth'}));
new ResizeObserver(()=>F.forEach(size)).observe(stage);
mq.addEventListener('change',()=>{cur=-1;mode()});addEventListener('resize',mode);addEventListener('scroll',track,{passive:true});mode()})();;
(()=>{const t=document.getElementById('testing');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;t.classList.add('wait');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();t.classList.remove('wait')}},{threshold:.5}).observe(t.querySelector('.tcard'))})();;
