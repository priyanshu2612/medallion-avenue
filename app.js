{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HAS=!!(window.gsap&&window.ScrollTrigger)&&!RM;

/* ---------- content ---------- */
const FLOORS=[
 {k:'Ground',n:'G',items:['Shops on every wing','Central court and fountains','7.5 m driveway']},
 {k:'First',n:'01',items:['Court and road shopfronts','Lifts in every wing']},
 {k:'Second',n:'02',items:['Views over the gardens','Court-facing shops']},
 {k:'Third',n:'03',items:['Banquet, spa and gym','Multiplex and family zone','Restaurants and food court']}];
/* Amenities tiles: [image file in img/, label]. Edit this list to change the section; 3 tiles per page (2 on phones). */
const AMEN=[
 ['am-banquet.webp','Banquet hall'],
 ['am-multiplex.webp','Multiplex'],
 ['am-foodcourt.webp','Food court'],
 ['am-family.webp','Family entertainment'],
 ['am-spa.webp','Spa'],
 ['hotel.webp','Hotel reception'],
 ['../frames/f150.webp','Central court with fountains'],
 ['am-gym.webp','Gym']];
const GAL=[['aerial.webp','The project from above, at dusk',0],['../frames/f120.webp','The entrance and fountain by day',0],['lounge.webp','A terrace lounge at night',1],['../frames/f060.webp','Among the trees, from above',0],['atrium.webp','The atrium, illustrative',0],['cafe.webp','Dining above the court, illustrative',0],['boutique.webp','A ground-floor boutique, illustrative',0],['hotel.webp','Hotel reception, illustrative',0]];
const FAQ=[
 ['What is the registered project category?','Medallion Avenue is registered with HRERA Panchkula as a commercial colony (registration no. HRERA-PKL-PKL-1018-2026). The development brings together retail, food and entertainment, and hospitality spaces.'],
 ['Where is Medallion Avenue?','The recorded location is Village Chandi Mandir, Sector-1, PKUC, Panchkula, Haryana. The team can share the exact site pin and directions.'],
 ['What is currently available?','Availability changes often, so we share it directly rather than list it here. Request project details and the team will send current options, sizes and plans.'],
 ['How can I get the price list?','Use the enquiry form and choose the type of space you are interested in. The team will share the current price list, payment plans and any applicable charges.'],
 ['Can I visit the site?','Yes. Mention it in your enquiry and the team will arrange a visit at a time that suits you.'],
 ['Where can I view the RERA documents?','The project record and registration certificate are on the Haryana RERA website, linked in the Promoter & approvals section above.'],
 ['What happens after I submit an enquiry?','A member of the Medallion Avenue sales team calls you at your preferred time to understand your requirement and share details. Your information is used only for this purpose.']];

$('#tabs').innerHTML=FLOORS.map((f,i)=>`<button role="tab" id="tab${i}" aria-selected="${i===0}" data-i="${i}">${esc(f.k)} floor<span>${esc(f.n)}</span></button>`).join('');
const setFloor=i=>{$$('#tabs button').forEach((b,j)=>b.setAttribute('aria-selected',i===j));$$('#plan img').forEach((im,j)=>im.classList.toggle('on',j===i));$('#flist').innerHTML=FLOORS[i].items.map(t=>`<li>${esc(t)}</li>`).join('')};
{const acc=document.createElement('div');acc.className='fl-acc';acc.id='flacc';acc.append($('#flist'));const dl=document.querySelector('.fl-dl');if(dl)acc.append(dl);
 const place=i=>{const b=$('#tab'+i);b.after(acc);$$('#tabs button').forEach((x,k)=>x.setAttribute('aria-expanded',k===i));if(window.gsap){gsap.fromTo(acc,{height:0,opacity:0},{height:'auto',opacity:1,duration:.55,ease:'power2.out',clearProps:'height'})}};
 const sf=setFloor;window.__setFloor=i=>{place(i);sf(i)};}
__setFloor(0);
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)__setFloor(+b.dataset.i)});
$('#tabs').addEventListener('keydown',e=>{const c=$$('#tabs button').findIndex(b=>b.getAttribute('aria-selected')==='true');if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=(c+(e.key==='ArrowDown'?1:3))%4;__setFloor(n);$('#tab'+n).focus()}});
const plan=$('#plan'),lens=$('#lens');
plan.addEventListener('mousemove',e=>{const r=plan.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,z=2.6,im=plan.querySelector('img.on');lens.style.left=(x-115)+'px';lens.style.top=(y-115)+'px';lens.style.backgroundImage=`url(${im.getAttribute('src')})`;lens.style.backgroundSize=`${r.width*z}px ${r.height*z}px`;lens.style.backgroundPosition=`${-(x*z-115)}px ${-(y*z-115)}px`});
{const tr=$('#amtrack'),dots=$('#amdots'),pages=[];const PSZ=99;for(let i=0;i<AMEN.length;i+=PSZ)pages.push(AMEN.slice(i,i+PSZ));
 tr.innerHTML=pages.map(p=>`<div class="am-page">${p.map(([f,l])=>`<figure class="am-tile"><img src="img/${f}" alt="${esc(l)}" loading="lazy"><figcaption>${esc(l)}</figcaption></figure>`).join('')}</div>`).join('');
 dots.innerHTML=pages.map((_,i)=>`<button role="tab" aria-label="Page ${i+1}" aria-selected="${i===0}"></button>`).join('');
 const go=i=>tr.scrollTo({left:i*tr.clientWidth});
 dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...dots.children].indexOf(b))});
 tr.addEventListener('scroll',()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);[...dots.children].forEach((b,j)=>b.setAttribute('aria-selected',i===j))},{passive:true});
 tr.addEventListener('keydown',e=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);if(e.key==='ArrowRight'){e.preventDefault();go(Math.min(pages.length-1,i+1))}if(e.key==='ArrowLeft'){e.preventDefault();go(Math.max(0,i-1))}});
 let auto=setInterval(()=>{if(document.hidden||tr.matches(':hover'))return;const i=Math.round(tr.scrollLeft/tr.clientWidth);go((i+1)%pages.length)},6000);
 tr.addEventListener('pointerdown',()=>clearInterval(auto),{once:true});}
$('#faq').innerHTML=FAQ.map(([q,a])=>`<details><summary>${esc(q)}<i></i></summary><div class="a">${esc(a)}</div></details>`).join('');
let dn=false;
$('#form').addEventListener('submit',e=>{e.preventDefault();const name=$('#f-name').value.trim(),mob=$('#f-mob').value.replace(/\D/g,'');let m='';
 if(!name)m='Please add your name.';else if(mob.length<10)m='Please add a valid 10-digit mobile number.';else if(!$('#f-ok').checked)m='Please tick the consent box so the team can contact you.';
 $('#err').textContent=m;if(m)return;$('#okh').textContent='Thank you, '+name.split(' ')[0]+'.';$('#formbox').classList.add('sent')});

/* ---------- hero variations ---------- */
const hero=$('#hero'),VN=5;let hv=1;try{hv=Math.min(VN,Math.max(1,+localStorage.getItem('ma-hero')||1))}catch(e){}
const setV=v=>{v=5;hero.dataset.v=v;$('#vtag').textContent=`Style ${v} of ${VN} · click the name for the next`};setV(hv);
const nextV=()=>{const b=$('.b1');b.classList.add('swap');setTimeout(()=>{hv=hv%VN+1;setV(hv);try{localStorage.setItem('ma-hero',hv)}catch(e){};b.classList.remove('swap');window.__hdrCheck&&window.__hdrCheck()},450)};


/* ---------- cursor ---------- */
const cur=$('#cur');let cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy,mvx=0,mvy=0,lmx=0,lmy=0;
addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;const g=e.target.closest('#gal'),a=e.target.closest('a,button,summary,select,input,label');cur.classList.toggle('big',!!g);cur.classList.toggle('lnk',!g&&!!a);cur.textContent=g?'DRAG':''});
const curLoop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(curLoop)};curLoop();

/* ---------- film (scroll-scrubbed frame sequence) ---------- */
const N=193,film=$('#film'),fx=film.getContext('2d'),frames=new Array(N);let cur_f=0,loaded=0;
const src=i=>`frames/f${String(i).padStart(3,'0')}.webp`;
const fitFilm=()=>{const d=Math.min(devicePixelRatio||1,2);film.width=innerWidth*d;film.height=innerHeight*d;drawF(cur_f)};
const nearest=i=>{for(let k=0;k<N;k++){if(frames[i-k]?.complete&&frames[i-k].naturalWidth)return frames[i-k];if(frames[i+k]?.complete&&frames[i+k].naturalWidth)return frames[i+k]}return null};
function drawF(i){i=Math.max(0,Math.min(N-1,Math.round(i)));cur_f=i;const im=nearest(i);if(!im)return;const W=film.width,H=film.height,s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;fx.drawImage(im,(W-w)/2,(H-h)/2,w,h)}
const order=[];for(let i=0;i<N;i+=8)order.push(i);for(let i=0;i<N;i++)if(i%8)order.push(i);
let crit=0;const CRIT=order.indexOf(8)+Math.ceil(N/8);
const loadNext=k=>{if(k>=order.length)return;const i=order[k],im=new Image();im.decoding='async';im.onload=im.onerror=()=>{loaded++;if(k<Math.ceil(N/8)){crit++;$('#lbar').style.transform=`scaleX(${crit/Math.ceil(N/8)})`;if(crit===Math.ceil(N/8))boot()}if(i===cur_f||loaded<3)drawF(cur_f)};im.src=src(i);frames[i]=im};
for(let p=0;p<6;p++){let k=p;const chain=()=>{loadNext(k);const im=frames[order[k]];k+=6;if(im)im.addEventListener('load',chain,{once:true}),im.addEventListener('error',chain,{once:true})};chain()}
fitFilm();addEventListener('resize',fitFilm);
let booted=false;function boot(){if(booted)return;booted=true;drawF(0);setTimeout(()=>{$('#loader').classList.add('done');setTimeout(()=>$('#loader').remove(),1400);intro()},400)}
setTimeout(boot,9000);

let wind=0;
/* ---------- motion ---------- */
let intro=()=>{gsap.from('.b1>div',{opacity:0,duration:1.4,ease:'power2.out'});};
if(HAS){
 gsap.registerPlugin(ScrollTrigger);
 let lenis=null;
 if(window.Lenis){lenis=new Lenis({lerp:.08,wheelMultiplier:.85});lenis.on('scroll',e=>{ScrollTrigger.update();wind+=e.velocity*.012;wind=Math.max(-4,Math.min(4,wind))});gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id==='#top'?0:$(id),{offset:-70,duration:1.8})}}))}
 window.__lenis=lenis;

 intro=()=>{gsap.from('.b1 .ln>span',{yPercent:115,duration:1.8,ease:'expo.out',stagger:.14});gsap.from('.b1 .cap,.b1 p,#cue',{opacity:0,y:24,duration:1.4,delay:.6,stagger:.1});gsap.fromTo(film,{scale:1.18},{scale:1,duration:3,ease:'expo.out'})};

 /* hero: the film, scrubbed */
 const fo={f:0};
 const ht=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',start:'top top',end:'+=320%',pin:true,scrub:.5,onUpdate:s=>gsap.set('#hpi',{scaleX:s.progress})}});
 window.__ht=ht;
 ht.fromTo(hero,{'--k':1},{'--k':0,duration:.08,ease:'power1.inOut'},0.005);
 ht.to(fo,{f:N-1,duration:.58,onUpdate:()=>drawF(fo.f)},0.03)
   .to('#cue',{opacity:0,duration:.02},0)
   .to('.b1 .ln>span',{yPercent:-115,duration:.06,stagger:.012,ease:'power2.in'},0.04)
   .to('.b1 .cap,.b1 p',{opacity:0,y:-30,duration:.04},0.04)
   .to('.b1>div',{opacity:0,duration:.05},0.06);
 const hc=$$('#hero .hcl');
 hc.forEach((c,i)=>{ht.fromTo(c,{yPercent:130+i*18,opacity:.5,scale:1.2},{yPercent:-8-i*4,opacity:1,scale:1.6+i*.05,duration:.09,ease:'power1.out'},0.62+i*.008);
   ht.to(c,{xPercent:i%2?35:-35,yPercent:'-=25',scale:'+=.5',opacity:0,duration:.12,ease:'power1.in'},0.8+i*.01)});
 ht.to('#hero .fog',{opacity:1,duration:.03},0.74)
   .fromTo('#hero .hwords .ln>span',{yPercent:110},{yPercent:0,duration:.07,stagger:.02,ease:'power3.out',immediateRender:true},0.8)
   .to({},{duration:.06},0.94);

 /* overview */
 const st=$('#state');const HL=/^(Shopfronts|cafés|multiplex|banquet|halls|hotel|spaces)/i;st.innerHTML=st.textContent.split(' ').map((w,i)=>`<span class="wd${HL.test(w)?' hl':''}${i<2?' sc':''}">${esc(w)}</span>`).join(' ');
 gsap.to('#state .wd',{opacity:1,stagger:.05,ease:'none',scrollTrigger:{trigger:'#state',start:'top 80%',end:'bottom 45%',scrub:true}});
 gsap.fromTo('#bleed1 .img',{yPercent:-10,scale:1.08},{yPercent:10,scale:1,ease:'none',scrollTrigger:{trigger:'#bleed1',start:'top bottom',end:'bottom top',scrub:true}});

 /* cloud gate: clouds rise and part as the masterplan arrives */
 gsap.utils.toArray('#cgate .cg').forEach((c,i)=>{const dir=i%2?1:-1;gsap.fromTo(c,{yPercent:40+i*8,xPercent:0,scale:1},{yPercent:-60-i*6,xPercent:dir*28,scale:1.25,ease:'none',scrollTrigger:{trigger:'#cgate',start:'top bottom',end:'bottom top',scrub:true}})});
 /* experience: from a dot */
 const obs=$$('#experience .ob'),ws=$$('#xw span');
 const xt=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#experience',start:'top top',end:'+=420%',pin:true,scrub:.8}});
 xt.fromTo('#xdot',{scale:0},{scale:1,duration:.03},0).to('#xdot',{scale:.6,duration:.9,ease:'sine.inOut'},.03);
 obs.forEach((el,i)=>{const X=+el.dataset.x*innerWidth/100,Y=+el.dataset.y*innerHeight/100,R=+el.dataset.r,s=.14+i*.1;
   xt.fromTo(el,{xPercent:-50,yPercent:-50,x:0,y:0,scale:0,opacity:0,rotation:R*2,filter:'blur(6px) drop-shadow(0 40px 50px rgba(0,0,0,.55))'},{x:X,y:Y,scale:1,opacity:1,rotation:R,filter:'blur(0px) drop-shadow(0 40px 50px rgba(0,0,0,.55))',duration:.16,ease:'power3.out'},s)
     .to(el,{x:X*3,y:Y*3,scale:3.2,rotation:-R,opacity:0,filter:'blur(14px) drop-shadow(0 40px 50px rgba(0,0,0,.55))',duration:.16,ease:'power2.in'},s+.24)});
 xt.fromTo('#experience .xt .cap',{opacity:1,y:0,filter:'blur(0px)'},{opacity:0,y:-60,filter:'blur(12px)',duration:.08,ease:'power2.in'},.03).fromTo('#experience .xt p',{opacity:0},{opacity:1,duration:.05},.14);ws.forEach((w,i)=>{const a=.14+i*.21;xt.fromTo(w,{opacity:0,yPercent:50,filter:'blur(14px)'},{opacity:1,yPercent:0,filter:'blur(0px)',duration:.06,ease:'power2.out'},a);if(i<ws.length-1)xt.to(w,{opacity:0,yPercent:-50,filter:'blur(14px)',duration:.06,ease:'power2.in'},a+.18)});
 /* photo cards fly in with their word, in the same way as the objects */
 $$('#experience .pc').forEach((el,k)=>{const w=+el.dataset.w,X=+el.dataset.x*innerWidth/100,Y=+el.dataset.y*innerHeight/100,R=+el.dataset.r,s=.14+w*.21+(k%2)*.015,last=w===3;
   xt.fromTo(el,{xPercent:-50,yPercent:-50,x:0,y:0,scale:0,opacity:0,rotation:R*3,filter:'blur(8px)'},{x:X,y:Y,scale:1,opacity:1,rotation:R,filter:'blur(0px)',duration:.07,ease:'power3.out'},s);
   if(!last)xt.to(el,{x:X*1.9,y:Y*1.9-60,scale:1.7,rotation:-R,opacity:0,filter:'blur(12px)',duration:.07,ease:'power2.in'},s+.12)});
 xt.to({},{duration:.06});
 const xin=$$('#experience .ob img').map(im=>({x:gsap.quickTo(im,'x',{duration:.8,ease:'power3'}),y:gsap.quickTo(im,'y',{duration:.8,ease:'power3'})}));
 $('#experience').addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;xin.forEach((q,i)=>{const d=(i%3+1)*14;q.x(-nx*d);q.y(-ny*d)})});

 /* facts */
 $$('.hd h2').forEach(h=>gsap.from(h,{opacity:0,y:70,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}));

 /* spaces: sideways */
 const track=$('#track'),pans=$$('.panel:not(.lead)');
 const hzT=gsap.to(track,{x:()=>-(track.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:'#hz',start:'top top',end:()=>'+='+(track.scrollWidth-innerWidth)*1.2,pin:true,scrub:.8,invalidateOnRefresh:true,onUpdate:s=>{gsap.set('#hzp',{scaleX:s.progress});window.__tabUpd&&__tabUpd(s.progress);{const N=pans.length,k=Math.min(N,Math.max(1,Math.round(s.progress*(N-1))+1));$('#hzc').textContent=`${String(k).padStart(2,'0')} / ${String(N).padStart(2,'0')}`}}}});
 /* tab row: each tab fills in copper as its card comes into view; click to jump */
 const htabs=$$('#hztabs button'),cardP=()=>{const max=track.scrollWidth-innerWidth;return pans.map(p=>Math.max(0,Math.min(1,(p.offsetLeft-(innerWidth-p.offsetWidth)/2)/max)))};
 let CP=cardP();addEventListener('resize',()=>{CP=cardP()});ScrollTrigger.addEventListener('refresh',()=>{CP=cardP()});
 const tabUpd=pr=>{let act=0;htabs.forEach((b,i)=>{const from=i?CP[i-1]:0,to=CP[i],f=to<=from?1:Math.max(0,Math.min(1,(pr-from)/(to-from)));b.style.setProperty('--f',f.toFixed(3));if(Math.abs(pr-CP[i])<Math.abs(pr-CP[act]))act=i});htabs.forEach((b,i)=>b.classList.toggle('on',i===act))};
 window.__tabUpd=tabUpd;tabUpd(0);
 htabs.forEach((b,i)=>b.addEventListener('click',()=>{const st=hzT.scrollTrigger,y=st.start+(st.end-st.start)*CP[i];window.__lenis?__lenis.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:'smooth'})}));
 pans.forEach(p=>{gsap.fromTo(p.querySelector('.bg'),{xPercent:7},{xPercent:-7,ease:'none',scrollTrigger:{trigger:p,containerAnimation:hzT,start:'left right',end:'right left',scrub:true}});
   gsap.from(p.querySelectorAll('.tx>*'),{opacity:0,y:50,stagger:.06,ease:'power2.out',scrollTrigger:{trigger:p,containerAnimation:hzT,start:'left 90%',end:'left 50%',scrub:true}})});

 /* location */
 gsap.fromTo('#loc .img',{yPercent:-7,scale:1.15},{yPercent:7,scale:1,ease:'none',scrollTrigger:{trigger:'#loc',start:'top bottom',end:'bottom top',scrub:true}});
 $$('#loc .cl').forEach((c,i)=>gsap.fromTo(c,{xPercent:0,yPercent:0,opacity:1},{xPercent:i%2?45:-45,yPercent:-30,opacity:0,ease:'none',scrollTrigger:{trigger:'#loc',start:'top 80%',end:'center 60%',scrub:true}}));
 gsap.from('#loc .big',{opacity:0,y:90,ease:'none',scrollTrigger:{trigger:'#loc',start:'top 45%',end:'top top',scrub:true}});
 gsap.from('#loc .card',{opacity:0,x:80,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#loc',start:'top 25%'}});
 gsap.fromTo('#enqbg',{yPercent:-9},{yPercent:9,ease:'none',scrollTrigger:{trigger:'#enquire',start:'top bottom',end:'bottom top',scrub:true}});
 gsap.from('.am-tile',{opacity:0,y:60,stagger:.08,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'#amtrack',start:'top 85%'}});

 /* chrome */
 const hdr=$('#hdr');let dk=0;const darkCheck=()=>{const st=document.elementsFromPoint(innerWidth*.5,40).find(e=>e!==hdr&&!hdr.contains(e)&&e.closest&&e.closest('main,footer'));const on=!!(st&&(st.closest('#experience,#amenities,#promoter,#enquire,footer')||st.closest('#spaces .panel:not(.lead)')));if(on!==dk){dk=on;hdr.classList.toggle('ondark',on)}const T=ht.scrollTrigger,sol=scrollY>T.start+(T.end-T.start)*.64||(hero.dataset.v==='4'&&scrollY<T.start+(T.end-T.start)*.06);if(sol!==hdr.classList.contains('solid'))hdr.classList.toggle('solid',sol)};
 gsap.ticker.add(()=>{if((gsap.ticker.frame&7)===0)darkCheck()});ScrollTrigger.create({start:0,end:'max',onUpdate:darkCheck});darkCheck();window.__hdrCheck=darkCheck;addEventListener('load',()=>setTimeout(darkCheck,300));
 ScrollTrigger.create({start:0,end:'max',onUpdate:s=>$('#railbar').style.setProperty('--p',s.progress)});
 ['overview','spaces','amenities','location','promoter','faqs'].forEach(id=>ScrollTrigger.create({trigger:'#'+id,start:'top 50%',end:'bottom 50%',onToggle:s=>{const a=$(`nav a[href="#${id}"]`);if(a)a.classList.toggle('on',s.isActive)}}));
 addEventListener('load',()=>ScrollTrigger.refresh());
}else{
 $$('.b4').forEach(e=>e.style.display='none');
 $('#hdr').classList.add('solid');
 $$('#experience .ob').forEach(el=>{el.style.opacity=1;el.style.transform=`translate(calc(-50% + ${el.dataset.x*.9}vw), calc(-50% + ${el.dataset.y*.9}vh)) scale(.7)`});
 $('#xw span').style.opacity=1;
}

/* ---------- background music: on by default, toggle in the nav ---------- */
{const btn=document.getElementById('snd');if(btn){const au=new Audio('music.mp3');au.loop=true;au.preload='auto';au.volume=0;window.__music=au;
 let want=true;try{want=sessionStorage.getItem('ma-music')!=='off'}catch(e){}
 let fadeT=null;const fade=(to,ms,done)=>{clearInterval(fadeT);const from=au.volume,t0=performance.now();fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);au.volume=from+(to-from)*k;if(k>=1){clearInterval(fadeT);done&&done()}},40)};
 const ui=()=>{btn.setAttribute('aria-pressed',want);btn.setAttribute('aria-label',want?'Mute music':'Play music');btn.title=want?'Mute music':'Play music';btn.classList.toggle('idle',want&&au.paused)};
 const start=()=>{if(!want||document.hidden)return;au.play().then(()=>{fade(.4,1400);ui()}).catch(()=>ui())};
 const stop=(ms=600)=>fade(0,ms,()=>{au.pause();ui()});
 const gest=()=>{if(want&&au.paused)start()};['pointerdown','keydown','touchend'].forEach(e=>addEventListener(e,gest,{passive:true}));
 btn.addEventListener('click',e=>{e.stopPropagation();if(want&&au.paused){start();return}want=!want;try{sessionStorage.setItem('ma-music',want?'on':'off')}catch(_){}if(want)start();else stop();ui()});
 btn.addEventListener('pointerdown',e=>e.stopPropagation());
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(!au.paused)stop(250)}else start()});
 au.addEventListener('play',ui);au.addEventListener('pause',ui);ui();start()}}
}
