/* Medallion Avenue: enquiry invitation letter.
   A folded letter floats up from the bottom centre, unfolds into a handwritten invitation with the
   enquiry form, and folds away to the bottom-right corner when closed (click it to reopen).
   Submit is client-side only for now: hook INVITE_ENDPOINT up to a real inbox to receive enquiries. */
(function(){
const INVITE_ENDPOINT=null; // e.g. a form service URL; when null the form only shows a thank-you
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!document.getElementById('inv-fonts')){const l=document.createElement('link');l.id='inv-fonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Caveat:wght@500;600&display=swap';document.head.appendChild(l)}
const css=`
.inv{position:fixed;inset:0;z-index:120;pointer-events:none}
.inv:not(.shown) .inv-fly{visibility:hidden!important}
.inv-scrim{position:absolute;inset:0;background:rgba(20,12,14,.42);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .7s}
.inv.open .inv-scrim{opacity:1;pointer-events:auto}
.inv-fly{position:absolute;left:50%;top:50%;width:min(540px,92vw);height:min(710px,88vh);margin:calc(min(710px,88vh)/-2) 0 0 calc(min(540px,92vw)/-2);pointer-events:auto;transform-origin:50% 50%;will-change:transform}
.inv-paper{position:absolute;inset:0;perspective:2200px}
.inv-page{position:absolute;inset:0;background:#fbf8f2;background-image:repeating-linear-gradient(180deg,transparent 0 33px,rgba(125,29,63,.07) 33px 34px),radial-gradient(120% 90% at 30% 10%,#fffdf8 0%,#f6f0e4 100%);border-radius:3px;box-shadow:0 40px 90px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.04);overflow:hidden;clip-path:inset(33.3% 0 33.3% 0);color:#3b2a2e}
.inv-page::before{content:"";position:absolute;inset:10px;border:1px solid rgba(196,154,92,.55);pointer-events:none;border-radius:2px}
.inv-flap{position:absolute;left:0;right:0;height:33.4%;transform-style:preserve-3d;pointer-events:none}
.inv-flap.t{top:0;transform-origin:50% 100%;transform:rotateX(-180deg)}
.inv-flap.b{bottom:0;transform-origin:50% 0%;transform:rotateX(180deg)}
.inv-flap i{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateX(180deg);background:linear-gradient(180deg,#f3ece0,#ebe2d2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.05),0 6px 16px rgba(0,0,0,.12);border-radius:3px}
.inv-flap.b i{background:linear-gradient(0deg,#f3ece0,#e8dfce)}
.inv-seal{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#a8325a,var(--maroon,#7d1d3f) 55%,#4e0f25);box-shadow:0 6px 14px rgba(0,0,0,.35),inset 0 -3px 6px rgba(0,0,0,.3);display:grid;place-items:center;color:#f3d9a6;font:400 30px/1 'Pinyon Script',cursive;z-index:5;transition:opacity .4s,transform .4s;pointer-events:none}
.inv-pin{position:absolute;left:50%;top:-10px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3d6,#d5b072 45%,#8f6a33);box-shadow:0 4px 8px rgba(0,0,0,.35);z-index:6;opacity:0}
.inv-in{position:absolute;inset:0;padding:26px 38px 20px;display:flex;flex-direction:column;overflow:auto;scrollbar-width:none}
.inv-in::-webkit-scrollbar{display:none}
.inv-logo{width:78px;margin:0 auto 2px;display:block;opacity:.9}
.inv-orn{display:block;margin:2px auto 10px;width:180px;height:16px;color:#c49a5c}
.inv-hi{font:400 36px/1.1 'Pinyon Script',cursive;color:var(--maroon,#7d1d3f);margin:0 0 4px}
.inv-p{font:500 20px/1.25 'Caveat',cursive;margin:0 0 6px;color:#3b2a2e}
.inv-p .dc{float:left;font:400 64px/.82 'Pinyon Script',cursive;color:var(--copper,#b87333);margin:6px 8px 0 0;text-shadow:1px 1px 0 rgba(125,29,63,.15)}
.inv form{margin:4px 0 0!important;display:grid;gap:4px;padding:0!important;background:none!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:0!important}
.inv label{display:grid;grid-template-columns:auto 1fr;align-items:end;gap:10px;font:500 18px/1 'Caveat',cursive;color:#6b5357}
.inv input,.inv select{all:unset;box-sizing:border-box;width:100%;border-bottom:1.5px dashed rgba(125,29,63,.35);padding:2px 2px 2px;font:600 21px/1.15 'Caveat',cursive;color:#2b1d20;min-height:30px}
.inv select{cursor:pointer}
.inv input:focus,.inv select:focus{border-bottom-color:var(--copper,#b87333);border-bottom-style:solid}
.inv .chk{display:flex;gap:8px;align-items:flex-start;font:500 16px/1.2 'Caveat',cursive;margin-top:4px}
.inv .chk input{all:revert;margin-top:2px;accent-color:var(--maroon,#7d1d3f)}
.inv .err{min-height:18px;font:600 16px/1.1 'Caveat',cursive;color:#a12a3a}
.inv-send{all:unset;cursor:pointer;justify-self:start;margin-top:2px;padding:11px 22px;border-radius:99px;background:var(--maroon,#7d1d3f);color:#fff;font:500 14px/1 Manrope,Instrument Sans,system-ui,sans-serif;letter-spacing:.03em;box-shadow:0 8px 18px rgba(125,29,63,.25)}
.inv-send:hover{filter:brightness(1.1)}
.inv-acts{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:2px}
.inv-bro{font:600 19px/1 'Caveat',cursive;color:var(--copper,#b87333);text-decoration:underline;text-underline-offset:4px}
.inv-bro:hover{color:var(--maroon,#7d1d3f)}
.inv-sign{font:400 28px/1.1 'Pinyon Script',cursive;color:var(--maroon,#7d1d3f);margin:8px 0 0;text-align:left}
.inv-sign small{display:block;font:500 17px/1.2 'Caveat',cursive;color:#6b5357}
.inv-x{position:absolute;right:16px;top:14px;z-index:7;all:unset;cursor:pointer;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#6b5357;font:400 24px/1 system-ui;background:rgba(255,255,255,.7)}
.inv-x{position:absolute;right:16px;top:14px;z-index:7}
.inv-x:hover{background:#fff;color:#2b1d20}
.inv-thanks{display:none;text-align:center;padding-top:10vh}
.inv-thanks h3{font:400 52px/1.1 'Pinyon Script',cursive;color:var(--maroon,#7d1d3f);margin:0 0 10px}
.inv-thanks p{font:500 22px/1.3 'Caveat',cursive;margin:0}
.inv.sent .inv-form-wrap{display:none}.inv.sent .inv-thanks{display:block}
.inv-mini{cursor:pointer}
.inv.mini .inv-fly{pointer-events:auto}
.inv.mini .inv-x{display:none}
.inv-tip{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);white-space:nowrap;background:#2b1d20;color:#fff;font:500 12px/1 Manrope,system-ui,sans-serif;padding:7px 10px;border-radius:99px;opacity:0;transition:opacity .3s;pointer-events:none}
.inv.mini .inv-fly:hover .inv-tip{opacity:1}
.inv-fade{opacity:0}
.inv-fl{position:absolute;inset:0;pointer-events:none;z-index:8;opacity:0}
.inv-fl img{position:absolute;max-width:none;filter:drop-shadow(0 10px 16px rgba(60,10,30,.22));will-change:transform}
.inv-fl .fa{width:300px;right:-120px;bottom:-90px;transform-origin:85% 85%;animation:invsway 6s ease-in-out infinite}
.inv-fl .fb{width:170px;left:-78px;top:-58px;transform:rotate(200deg);transform-origin:20% 20%;animation:invsway2 7s ease-in-out infinite}
.inv-fl .fc{width:110px;right:-46px;top:34%;transform:rotate(-30deg);animation:invsway 5s ease-in-out infinite reverse}
.inv-fl .fd{width:92px;left:-40px;bottom:16%;transform:rotate(20deg);animation:invsway2 6.5s ease-in-out infinite}
.inv-fl .cl{position:absolute;animation:invsway 6.5s ease-in-out infinite}
.inv-fl .ctl{animation-duration:7.5s;animation-direction:reverse}
.inv-fl .cl img{position:absolute;transform:rotate(var(--r));animation:invbloom 4.5s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(60,10,30,.2))}
@keyframes invbloom{0%,100%{transform:rotate(var(--r)) scale(1)}50%{transform:rotate(calc(var(--r) + 6deg)) scale(1.04)}}
.inv-fl .pt{width:26px;opacity:0;animation:invpetal 7s linear infinite}
@keyframes invsway{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(3deg) translateY(-6px)}}
@keyframes invsway2{0%,100%{transform:rotate(198deg)}50%{transform:rotate(205deg) translateX(4px)}}
@keyframes invpetal{0%{opacity:0;transform:translate(0,0) rotate(0)}10%{opacity:.95}80%{opacity:.8}100%{opacity:0;transform:translate(var(--dx,-120px),var(--dy,260px)) rotate(var(--rot,320deg))}}
.inv-seal .sf{position:absolute;width:74px;left:-56px;top:-26px;max-width:none;transform:rotate(-20deg);filter:drop-shadow(0 4px 6px rgba(0,0,0,.2));animation:invsway 5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.inv-fl img,.inv-fl .cl,.inv-seal .sf{animation:none!important}.inv-fl .pt{display:none}}
@media(max-width:600px){.inv-fl .cl{transform:scale(.6)}}

.inv.mini .inv-paper{animation:invbob 3.2s ease-in-out infinite}
@keyframes invbob{50%{transform:translateY(-14px) rotate(2deg)}}
.inv label{margin:0!important}
@media(max-width:600px){.inv-in{padding:26px 22px 20px}.inv-hi{font-size:32px}.inv-p{font-size:19px}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const orn='<svg class="inv-orn" viewBox="0 0 180 16" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 8h60c8 0 10-6 18-6s10 6 10 6 2-6 10-6 10 6 18 6h60"/><circle cx="90" cy="8" r="2.2" fill="currentColor"/></svg>';
const logo=(document.querySelector('header .brand .dk')||{}).getAttribute?document.querySelector('header .brand .dk').getAttribute('src'):'img/logo.png';
const root=document.createElement('div');root.className='inv';root.id='inv';root.setAttribute('aria-hidden','true');
root.innerHTML=`<div class="inv-scrim"></div>
<div class="inv-fly" role="dialog" aria-modal="true" aria-label="Invitation to enquire">
 <span class="inv-tip">Open your invitation</span>
 <div class="inv-paper">
  <div class="inv-page">
   <button class="inv-x" type="button" aria-label="Close invitation">×</button>
   <div class="inv-in">
    <div class="inv-form-wrap">
     <img class="inv-logo inv-fade" src="${logo}" alt="Medallion Avenue">${orn}
     <div class="inv-hi inv-fade">Dear Guest,</div>
     <p class="inv-p inv-fade"><span class="dc">Y</span>ou're invited to Medallion Avenue, Chandi Mandir.</p>
     <p class="inv-p inv-fade">Leave your details. We'll call.</p>
     <form class="inv-fade" novalidate>
      <label>Name<input name="name" autocomplete="name" required></label>
      <label>Mobile<input name="mobile" type="tel" inputmode="tel" autocomplete="tel" required></label>
      <label>Email<input name="email" type="email" autocomplete="email" placeholder="optional"></label>
      <label>Interested in<select name="interest"><option>Retail space</option><option>Food &amp; beverage</option><option>Entertainment</option><option>Hospitality</option><option>Investment</option><option>Not sure yet</option></select></label>
      <label class="chk"><input type="checkbox" name="ok"><span>I agree to be contacted by the Medallion Avenue team by phone, WhatsApp or email.</span></label>
      <div class="err" role="alert"></div>
      <div class="inv-acts"><button class="inv-send" type="submit">Request project details</button><a class="inv-bro" href="Medallion-Avenue-Brochure.pdf" download>Download brochure ↓</a></div>
     </form>
     <div class="inv-sign inv-fade">With warm regards,<small>The Medallion Avenue team</small></div>
    </div>
    <div class="inv-thanks"><h3>Thank you</h3><p class="ty"></p></div>
   </div>
  </div>
  <div class="inv-flap t"><i></i></div><div class="inv-flap b"><i></i></div>
  <div class="inv-seal" aria-hidden="true"><img class="sf" src="sp/bougain.webp" alt="">M</div><div class="inv-fl" aria-hidden="true"><div class="cl ctl" style="left:-100px;top:-70px;width:200px;height:190px"><img src="sp/leaf1.webp" alt="" style="left:7px;top:59px;width:75px;--r:44deg;animation-delay:0.5s"><img src="sp/leaf1.webp" alt="" style="left:24px;top:57px;width:66px;--r:-32deg;animation-delay:3.0s"><img src="sp/leaf1.webp" alt="" style="left:53px;top:82px;width:62px;--r:-51deg;animation-delay:1.2s"><img src="sp/leaf1.webp" alt="" style="left:0px;top:34px;width:77px;--r:71deg;animation-delay:0.9s"><img src="sp/bougain.webp" alt="" style="left:113px;top:2px;width:61px;--r:-37deg;animation-delay:1.2s"><img src="sp/bougain.webp" alt="" style="left:109px;top:77px;width:54px;--r:-55deg;animation-delay:3.0s"><img src="sp/bougain.webp" alt="" style="left:27px;top:56px;width:64px;--r:-59deg;animation-delay:2.3s"><img src="sp/bougain.webp" alt="" style="left:42px;top:37px;width:72px;--r:-51deg;animation-delay:0.2s"><img src="sp/bougain.webp" alt="" style="left:26px;top:74px;width:63px;--r:-59deg;animation-delay:1.8s"><img src="sp/bougain.webp" alt="" style="left:47px;top:79px;width:77px;--r:-44deg;animation-delay:2.9s"></div><div class="cl cbr" style="right:-185px;bottom:-175px;width:300px;height:280px"><img src="sp/leaf1.webp" alt="" style="left:143px;top:129px;width:88px;--r:50deg;animation-delay:2.6s"><img src="sp/leaf1.webp" alt="" style="left:47px;top:141px;width:90px;--r:77deg;animation-delay:2.4s"><img src="sp/leaf1.webp" alt="" style="left:114px;top:87px;width:69px;--r:-57deg;animation-delay:1.6s"><img src="sp/leaf1.webp" alt="" style="left:162px;top:20px;width:85px;--r:35deg;animation-delay:2.0s"><img src="sp/leaf1.webp" alt="" style="left:166px;top:50px;width:60px;--r:55deg;animation-delay:0.2s"><img src="sp/leaf1.webp" alt="" style="left:48px;top:71px;width:61px;--r:38deg;animation-delay:1.0s"><img src="sp/bougain.webp" alt="" style="left:151px;top:50px;width:91px;--r:-31deg;animation-delay:1.9s"><img src="sp/bougain.webp" alt="" style="left:127px;top:1px;width:100px;--r:-50deg;animation-delay:1.4s"><img src="sp/bougain.webp" alt="" style="left:71px;top:104px;width:93px;--r:59deg;animation-delay:2.5s"><img src="sp/bougain.webp" alt="" style="left:181px;top:65px;width:78px;--r:37deg;animation-delay:0.7s"><img src="sp/bougain.webp" alt="" style="left:73px;top:7px;width:62px;--r:12deg;animation-delay:2.3s"><img src="sp/bougain.webp" alt="" style="left:102px;top:27px;width:76px;--r:-11deg;animation-delay:0.2s"><img src="sp/bougain.webp" alt="" style="left:4px;top:0px;width:71px;--r:-34deg;animation-delay:2.8s"><img src="sp/bougain.webp" alt="" style="left:13px;top:120px;width:82px;--r:30deg;animation-delay:1.2s"><img src="sp/bougain.webp" alt="" style="left:18px;top:144px;width:98px;--r:-35deg;animation-delay:2.3s"><img src="sp/bougain.webp" alt="" style="left:69px;top:86px;width:63px;--r:-21deg;animation-delay:1.0s"><img src="sp/bougain.webp" alt="" style="left:104px;top:30px;width:66px;--r:-29deg;animation-delay:2.1s"></div><img class="pt" src="sp/petal0.webp" alt="" style="right:40px;bottom:120px;--dx:-160px;--dy:240px;--rot:300deg;animation-delay:0s"><img class="pt" src="sp/petal1.webp" alt="" style="right:-20px;bottom:180px;--dx:-90px;--dy:300px;--rot:-260deg;animation-delay:1.6s"><img class="pt" src="sp/petal2.webp" alt="" style="right:90px;bottom:60px;--dx:-200px;--dy:180px;--rot:380deg;animation-delay:3.1s"><img class="pt" src="sp/petal3.webp" alt="" style="left:10px;top:60px;--dx:120px;--dy:260px;--rot:280deg;animation-delay:0.8s"><img class="pt" src="sp/petal0.webp" alt="" style="left:-20px;top:120px;--dx:80px;--dy:320px;--rot:-300deg;animation-delay:2.4s"><img class="pt" src="sp/petal1.webp" alt="" style="right:0;top:36%;--dx:-140px;--dy:280px;--rot:340deg;animation-delay:4.2s"><img class="pt" src="sp/petal2.webp" alt="" style="left:40%;top:-10px;--dx:-60px;--dy:360px;--rot:260deg;animation-delay:5.3s"></div><div class="inv-pin" aria-hidden="true"></div>
 </div>
</div>`;
document.body.appendChild(root);
const fly=root.querySelector('.inv-fly'),page=root.querySelector('.inv-page'),ft=root.querySelector('.inv-flap.t'),fb=root.querySelector('.inv-flap.b'),seal=root.querySelector('.inv-seal'),pin=root.querySelector('.inv-pin'),fades=root.querySelectorAll('.inv-fade'),form=root.querySelector('form');
let state='hidden',tl=null;
const lock=on=>{const l=window.__lenis;if(l){on?l.stop():l.start()}document.documentElement.style.overflow=on?'hidden':''};
const corner=()=>{const r=fly.getBoundingClientRect(),w=r.width,h=r.height,s=.22;return {x:innerWidth/2-28-(w*s)/2-(innerWidth<700?0:20),y:innerHeight/2-28-(h/3*s)/2-90,s}};
function unfold(){const g=gsap.timeline();
 g.to(seal,{opacity:0,scale:.6,duration:.35},0)
  .to(fb,{rotateX:0,duration:.75,ease:'power2.inOut'},.2).to(page,{clipPath:'inset(33.3% 0 0% 0)',duration:.01},.58)
  .to(ft,{rotateX:0,duration:.75,ease:'power2.inOut'},.75).to(page,{clipPath:'inset(0% 0 0% 0)',duration:.01},1.13)
  .set([ft,fb],{visibility:'hidden'},1.5)
  .to(pin,{opacity:1,y:4,duration:.4,ease:'back.out(3)'},1.35)
  .to(fades,{opacity:1,y:0,duration:.6,stagger:.12,ease:'power2.out'},1.3)
  .fromTo(root.querySelector('.inv-fl'),{opacity:0,scale:.85},{opacity:1,scale:1,duration:.9,ease:'back.out(1.6)'},1.2);return g}
function fold(){const g=gsap.timeline();
 g.to(fades,{opacity:0,duration:.25},0).to(pin,{opacity:0,duration:.2},0).to(root.querySelector('.inv-fl'),{opacity:0,scale:.85,duration:.35},0)
  .set([ft,fb],{visibility:'visible'},.2)
  .to(ft,{rotateX:-180,duration:.6,ease:'power2.inOut'},.2).to(page,{clipPath:'inset(33.3% 0 0% 0)',duration:.01},.5)
  .to(fb,{rotateX:180,duration:.6,ease:'power2.inOut'},.65).to(page,{clipPath:'inset(33.3% 0 33.3% 0)',duration:.01},.95)
  .to(seal,{opacity:1,scale:1,duration:.3},1.1);return g}
function open(first){if(state==='open'||state==='busy')return;state='busy';root.classList.add('shown');root.classList.remove('mini');root.classList.add('open');root.setAttribute('aria-hidden','false');lock(true);tl&&tl.kill();
 tl=gsap.timeline({onComplete:()=>{state='open';const f=form.querySelector('input');f&&f.focus({preventScroll:true})}});
 if(first){gsap.set(fly,{x:0,y:innerHeight*1.1,rotation:16,scale:.55});gsap.set(fades,{opacity:0,y:10});
  tl.to(fly,{keyframes:[{x:-innerWidth*.14,y:innerHeight*.32,rotation:-9,scale:.7,duration:.8,ease:'sine.out'},{x:innerWidth*.05,y:innerHeight*.08,rotation:4,scale:.85,duration:.6,ease:'sine.inOut'},{x:0,y:0,rotation:0,scale:1,duration:.55,ease:'power2.out'}]})}
 else tl.to(fly,{x:0,y:0,rotation:0,scale:1,duration:1,ease:'power3.inOut'});
 tl.add(unfold(),'-=.1')}
function close(){if(state!=='open')return;state='busy';tl&&tl.kill();root.classList.remove('open');lock(false);
 const c=corner();tl=gsap.timeline({onComplete:()=>{state='mini';root.classList.add('mini');root.setAttribute('aria-hidden','false')}});
 tl.add(fold()).to(fly,{x:c.x,y:c.y,rotation:-8,scale:c.s,duration:.9,ease:'power3.inOut'},'-=.1')}
root.querySelector('.inv-x').addEventListener('click',e=>{e.stopPropagation();close()});
root.querySelector('.inv-scrim').addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
fly.addEventListener('click',()=>{if(state==='mini')open(false)});
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),name=String(d.get('name')||'').trim(),mob=String(d.get('mobile')||'').replace(/\D/g,'');let m='';
 if(!name)m='Please add your name.';else if(mob.length<10)m='Please add a valid 10-digit mobile number.';else if(!d.get('ok'))m='Please tick the box so the team can contact you.';
 root.querySelector('.err').textContent=m;if(m)return;
 if(INVITE_ENDPOINT){fetch(INVITE_ENDPOINT,{method:'POST',body:d}).catch(()=>{})}
 root.querySelector('.ty').textContent=`We're delighted, ${name.split(' ')[0]}. Our team will be in touch soon.`;root.classList.add('sent');setTimeout(close,3200)});
const go=()=>{root.classList.add('shown');if(RM){gsap.set(fades,{opacity:1});gsap.set([ft,fb],{rotateX:0,visibility:'hidden'});gsap.set(seal,{opacity:0});gsap.set(page,{clipPath:'inset(0 0 0 0)'});gsap.set(root.querySelector('.inv-fl'),{opacity:1});root.classList.add('open');lock(true);state='open';return}open(true)};
if(!window.gsap)return;
const wait=()=>{const L=document.getElementById('loader');if(L&&!L.classList.contains('done'))return setTimeout(wait,300);setTimeout(go,Math.max(600,3000-performance.now()))};
if(document.readyState==='complete')wait();else addEventListener('load',wait);
window.__invite={open:()=>open(state==='hidden'),close};
})();
