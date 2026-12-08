/* Medallion Avenue: masterplan explorer on the scroll-scrubbed orbit film (orbit/f000-f144.webp).
   Between stops the film turns; at each stop it holds, the scene goes black and white and a
   colour spotlight opens on that part. To go back to the still-render version, load explore-stills.js instead.
   Spot positions are % of the film frame at that stop's frame. */
(function(){
if(!window.gsap||!window.ScrollTrigger)return;
const sec=document.getElementById('explore');if(!sec)return;
const N=145,src=i=>`orbit/f${String(i).padStart(3,'0')}.webp`;
const STOPS=[
 {f:0,spot:null,step:'Overview',title:'Medallion Avenue',items:['4.573 acres','One green central court'],ph:['frames/f000.webp','img/aerial.webp']},
 {f:24,spot:[[20,50,10,18],[36,26,14,17],[47,68,20,9],[76,62,8,19]],step:'Ground to second floor',title:'Shop the floors',items:['Three floors of shopfronts','Court and road facing'],ph:['img/w-retail.webp','img/boutique.webp']},
 {f:48,spot:[76,63,9,22],step:'Third floor · east wing',title:'Dine above the court',items:['Tables above the court','Food court buzz'],ph:['img/w-dining.webp','img/am-foodcourt.webp']},
 {f:72,spot:[42,67,20,15],step:'Third floor · south wing',title:'Evenings at the movies',items:['Multiplex screens','Family entertainment zone'],ph:['img/am-multiplex.webp','img/am-family.webp']},
 {f:96,spot:[30,33,14,13],step:'Third floor · west wing',title:'Arrive, unwind',items:['Reception, spa and gym','A quiet arrival'],ph:['img/hotel.webp','img/am-spa.webp']},
 {f:118,spot:[59,13,8,12],step:'Third floor · north-west',title:'Celebrate',items:['Banquet hall','Room to celebrate'],ph:['img/am-banquet.webp','img/w-celebrations.webp']},
 {f:144,spot:[51,50,11,21],step:'At the heart',title:'The central court',items:['Water and gardens','Shops all around'],ph:['frames/f150.webp','img/atrium.webp']}];

const stage=document.getElementById('exstage'),wrap=document.getElementById('exwrap'),pin=document.getElementById('expin');
wrap.remove();stage.insertAdjacentHTML('afterbegin','<canvas class="ov-c ov-bw" id="ovbw"></canvas><canvas class="ov-c ov-col" id="ovcol"></canvas>');stage.appendChild(pin);
const cb=document.getElementById('ovbw'),cc=document.getElementById('ovcol'),xb=cb.getContext('2d'),xc=cc.getContext('2d');
const frames=new Array(N);let loaded=0;
for(let i=0;i<N;i++){const im=new Image();im.decoding='async';im.onload=()=>{loaded++;if(Math.abs(i-curF)<2)draw(curF)};im.src=src(i);frames[i]=im}
const near=i=>{for(let k=0;k<N;k++){const a=frames[i-k],b=frames[i+k];if(a&&a.complete&&a.naturalWidth)return a;if(b&&b.complete&&b.naturalWidth)return b}return null};
let curF=0,G={x:0,y:0,w:1,h:1};
function fit(){const d=Math.min(devicePixelRatio||1,2),W=sec.clientWidth,H=sec.clientHeight;[cb,cc].forEach(c=>{c.width=W*d;c.height=H*d});
 const narrow=W<800,fw=narrow?W*1.25:Math.min(W*.62,H*.74*16/9),fh=fw*9/16;G={x:narrow?(W-fw)/2:Math.max(W*.01,(W*.62-fw)/2),y:narrow?H*.2:H*.22+(H*.74-fh)/2,w:fw,h:fh,d};draw(curF)}
function draw(i){curF=i;const im=near(Math.round(i));if(!im)return;[xb,xc].forEach(x=>{x.setTransform(G.d,0,0,G.d,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,x.canvas.width,x.canvas.height);x.drawImage(im,G.x,G.y,G.w,G.h);x.globalCompositeOperation='destination-in';const e=.09;let g=x.createLinearGradient(G.x,0,G.x+G.w,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(e,'#000');g.addColorStop(1-e,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(G.x,G.y,G.w,G.h);g=x.createLinearGradient(0,G.y,0,G.y+G.h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(e*1.4,'#000');g.addColorStop(1-e*1.4,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(G.x,G.y,G.w,G.h);x.globalCompositeOperation='source-over'})}
addEventListener('resize',fit);fit();

/* spotlight: colour canvas masked to an ellipse around the stop's zone */
const rings=[0,1,2,3].map(()=>{const r=document.createElement('div');r.className='ex-ring';stage.appendChild(r);return r});
function spot(s,str){const sp=s&&s.spot;if(!sp||str<=0){cc.style.webkitMaskImage=cc.style.maskImage='none';pin.style.opacity=0;sec.classList.remove('bw');rings.forEach(r=>r.style.opacity=0);return}
 sec.classList.add('bw');const L=Array.isArray(sp[0])?sp:[sp],big=Math.max(sec.clientWidth,sec.clientHeight)*1.4,ms=[];let px=0,py=0;
 L.forEach((e,i)=>{const cx=G.x+e[0]/100*G.w,cy=G.y+e[1]/100*G.h,tx=e[2]/100*G.w,ty=e[3]/100*G.h,rx=big+(tx-big)*str,ry=big+(ty-big)*str;
  ms.push(`radial-gradient(${rx.toFixed(0)}px ${ry.toFixed(0)}px at ${cx.toFixed(0)}px ${cy.toFixed(0)}px,#000 74%,rgba(0,0,0,0) 100%)`);
  const r=rings[i];if(r){r.style.left=(cx-tx*.92)+'px';r.style.top=(cy-ty*.92)+'px';r.style.width=(tx*1.84)+'px';r.style.height=(ty*1.84)+'px';r.style.opacity=str}
  if(i===0){px=cx;py=cy}});
 rings.forEach((r,i)=>{if(i>=L.length)r.style.opacity=0});
 const m=ms.join(',');cc.style.webkitMaskImage=cc.style.maskImage=m;
 pin.style.left=(L.length>1?G.x+L[1][0]/100*G.w:px)+'px';pin.style.top=(L.length>1?G.y+L[1][1]/100*G.h:py)+'px';pin.style.opacity=str}

const card=document.getElementById('exbody'),steps=document.getElementById('exsteps');
const TAB=['Overview','Shops','Dining','Cinema','Hotel','Banquet','Court'];steps.innerHTML=STOPS.map((s,i)=>`<button role="tab" data-i="${i}">${TAB[i]}</button>`).join('');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let cur=-1,ST;
function show(i){if(i===cur)return;cur=i;const s=STOPS[i];
 gsap.to(card,{opacity:0,y:14,duration:.22,onComplete:()=>{card.innerHTML=`<div class="ex-step">${String(i+1).padStart(2,'0')} · ${esc(s.step)}</div><h3>${esc(s.title)}</h3><ul>${s.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><div class="ex-ph">${s.ph.map(p=>`<img src="${p}" alt="" loading="lazy">`).join('')}</div>`;gsap.to(card,{opacity:1,y:0,duration:.5,ease:'power2.out'})}});
 [...steps.querySelectorAll('button')].forEach((b,j)=>b.classList.toggle('on',j===i))}
steps.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ST)return;const i=+b.dataset.i,y=ST.start+(ST.end-ST.start)*((i+.7)/STOPS.length);window.__lenis?__lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:'smooth'})});

const sm=t=>t*t*(3-2*t),cl=v=>Math.max(0,Math.min(1,v));
function update(p){const n=STOPS.length,seg=Math.min(n-1,Math.floor(p*n)),loc=p*n-seg,s=STOPS[seg];
 const from=seg?STOPS[seg-1].f:s.f,t=seg?sm(cl(loc/.4)):1;draw(from+(s.f-from)*t);
 show(seg);spot(s,sm(cl((loc-.42)/.18)));const b=sec.querySelector('.ex-bar i');if(b)b.style.transform=`scaleX(${p})`}
ST=ScrollTrigger.create({trigger:sec,start:'top top',end:'+='+(STOPS.length*90)+'%',pin:true,scrub:true,onUpdate:s=>update(s.progress)});
ScrollTrigger.sort((a,b)=>{const x=a.trigger,y=b.trigger;if(!x||!y||x===y||!x.compareDocumentPosition)return 0;return x.compareDocumentPosition(y)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1});ScrollTrigger.refresh();update(0);
})();
