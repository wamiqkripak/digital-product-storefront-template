/* Lightweight 3D ambient space, reversible scene typography and pointer-responsive chapter reveal. */
(function(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced)return;
 document.body.classList.add('motion-ready');
 const sel=['.guide-copy>.eyebrow','.guide-copy>h2','.guide-copy>p:not(.eyebrow)','.chapters details','.price','.guide-copy>.primary','.closing .eyebrow','.closing h2','.closing .secondary','footer span'];
 const animated=[...document.querySelectorAll(sel.join(','))];animated.forEach(e=>e.classList.add('scroll-in'));
 let scheduled=false;
 function reveal(){scheduled=false;const h=innerHeight;const hero=document.querySelector('.hero'), guide=document.querySelector('.guide'),orbit=document.querySelector('.orbit-wrap');
  hero.style.setProperty('--hero-scroll',Math.max(0,Math.min(1,(scrollY-40)/hero.offsetHeight)));
  orbit.style.setProperty('--orbit-reveal',Math.max(.6,Math.min(1,1-orbit.getBoundingClientRect().top/h*.7)));
  animated.forEach(e=>{const r=e.getBoundingClientRect();const v=Math.max(0,Math.min(1,(h-r.top)/(h*.26)));e.style.setProperty('--reveal',v);});
  const g=guide.getBoundingClientRect();const bookOpen=Math.max(0,Math.min(1,(h*.64-g.top)/(h*.7)));document.querySelector('#book').style.setProperty('--book-open',Math.sin(bookOpen*Math.PI*.84)*.8);
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(reveal)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reveal();
 const ripples=document.querySelector('#ripples');addEventListener('pointerdown',e=>{if(e.button!==0)return;for(let i=0;i<2;i++){const el=document.createElement('div');el.className='pulse-ring'+(i?' second':'');el.style.setProperty('--x',e.clientX+'px');el.style.setProperty('--y',e.clientY+'px');ripples.append(el);el.addEventListener('animationend',()=>el.remove(),{once:true});}},{passive:true});
})();
