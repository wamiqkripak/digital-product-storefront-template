/* Original procedural cinematic storm. No audio, external video or dependencies. */
(() => {
 const canvas=document.getElementById('atmosphere'), light=document.querySelector('.weather-light'), toggle=document.getElementById('weatherToggle');
 const ctx=canvas.getContext('2d',{alpha:true});
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!ctx){toggle.hidden=true;return;}
 let intervalSum=0,intervalCount=0,quality=1,lastX="",lastY="",lastGlow="",enabled=!reduce.matches,w=0,h=0,dpr=1,points=[],last=0,clock=0,nextStorm=5,storm=0,bolt=[],pointer={x:0,y:0,tx:0,ty:0},pulses=[],raf=0,scene=0;
 const r=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const depth=p=>.32+1.46*p.z*p.z;
 function reset(p,initial=false){p.x=r(-.25,1.25);p.y=initial?r(-.14,1.12):r(-.3,-.02);p.z=r(.04,1);p.speed=r(.3,1);p.phase=r(0,Math.PI*2);return p;}
 function resize(){
   w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,w<760?1:1.25);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
   const total=w<760?105:210;points=Array.from({length:total},(_,i)=>reset({type:i%5===0?'snow':i%13===0?'bokeh':'rain'},true));
 }
 function state(active){
   enabled=active;toggle.setAttribute('aria-pressed',String(active));toggle.textContent=active?'Atmosphere on':'Atmosphere off';document.body.classList.toggle('storm-enabled',active);
   canvas.dataset.weather=active?'active':'paused';if(!active){ctx.clearRect(0,0,w,h);pulses=[];storm=0;document.documentElement.style.setProperty('--storm-light','0');}
   if(active&&!raf){last=0;raf=requestAnimationFrame(frame);}
 }
 function makeBolt(){
   bolt=[];let x=w*r(.16,.87),y=-20;const end=h*r(.22,.5);
   while(y<end){bolt.push([x,y]);y+=r(17,42);x+=r(-35,35);}bolt.push([x,end]);storm=1;
 }
 function tap(e){
   if(!enabled||e.button!==0||e.target.closest('#weatherToggle'))return;
   pulses.push({x:e.clientX,y:e.clientY,age:0});if(pulses.length>5)pulses.shift();canvas.dataset.lastInteraction='tap';
 }
 function frame(now){
   raf=0;if(!enabled)return;raf=requestAnimationFrame(frame);
   if(document.hidden){last=now;return;}
   if(last&&now-last<12)return;
   if(last&&now-last<250){intervalSum+=now-last;intervalCount++;if(intervalCount>=45){const fps=1000*intervalCount/intervalSum;canvas.dataset.renderFps=fps.toFixed(1);if(fps<47)quality=Math.max(.5,quality-.12);else if(fps>55)quality=Math.min(1,quality+.04);canvas.dataset.quality=quality.toFixed(2);intervalSum=intervalCount=0;}}
   const dt=last?Math.min(.06,(now-last)/1000):.016;last=now;clock+=dt;
   pointer.x+=(pointer.tx-pointer.x)*.065;pointer.y+=(pointer.ty-pointer.y)*.065;
   scene=scrollY/Math.max(1,document.documentElement.scrollHeight-h);
   const root=document.documentElement.style;
   const vx=pointer.x.toFixed(3),vy=pointer.y.toFixed(3);if(vx!==lastX){root.setProperty('--weather-x',vx);lastX=vx;}if(vy!==lastY){root.setProperty('--weather-y',vy);lastY=vy;}
   if(clock>nextStorm){makeBolt();nextStorm=clock+r(12,19);}
   // A quiet, gradual moonlight surge, not a high-contrast strobe.
   storm=Math.max(0,storm-dt*.88);const glow=Math.sin(storm*Math.PI)*.25;
   const sg=glow.toFixed(3);if(sg!==lastGlow){root.setProperty('--storm-light',sg);lastGlow=sg;}
   ctx.clearRect(0,0,w,h);ctx.lineCap='round';
   pulses=pulses.filter(p=>(p.age+=dt)<1.1);
   const budget=Math.round(points.length*quality);for(let n=0;n<budget;n++){const p=points[n];
     const d=depth(p), isRain=p.type==='rain';
     p.y+=dt*(isRain?.52:p.type==='snow'?.072:.029)*d*p.speed;
     p.x+=dt*(isRain?-.087:.017*Math.sin(clock*.9+p.phase))*d;
     if(p.y>1.18||p.x<-.3)reset(p);
     let x=p.x*w+pointer.x*32*d,y=p.y*h+pointer.y*18*d;
     let thrust=0;
     for(const pulse of pulses){const dx=x-pulse.x,dy=y-pulse.y,dist=Math.hypot(dx,dy);const q=Math.exp(-Math.pow((dist-pulse.age*340)/100,2))*(1-pulse.age/1.1);x+=dx/(dist+1)*q*64;y+=dy/(dist+1)*q*64;thrust=Math.max(thrust,q);}
     if(isRain){
       const len=(9+25*d)*p.speed;ctx.strokeStyle='rgba(173,193,212,'+clamp(.10+d*.18+thrust*.33,0,.65)+')';ctx.lineWidth=.35+.66*d;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+len*.19,y-len);ctx.stroke();
     }else{
       const radius=p.type==='snow'?.55+1.6*d:1.3+4.3*d;
       ctx.fillStyle=p.type==='snow'?'rgba(220,222,222,'+(.18+.26*d+thrust*.19)+')':'rgba(201,169,115,'+(.07+.08*d)+')';ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
     }
   }
   if(storm>0&&bolt.length){ctx.strokeStyle='rgba(178,197,233,'+(glow*.72)+')';ctx.lineWidth=1.2;ctx.beginPath();bolt.forEach(([x,y],i)=>i?ctx.lineTo(x+pointer.x*12,y):ctx.moveTo(x+pointer.x*12,y));ctx.stroke();}
   for(const p of pulses){ctx.beginPath();ctx.strokeStyle='rgba(201,183,146,'+(.23*Math.pow(1-p.age/1.1,2))+')';ctx.lineWidth=1.1;ctx.ellipse(p.x,p.y,8+p.age*240,8+p.age*190,0,0,Math.PI*2);ctx.stroke();}
 }
 addEventListener('pointermove',e=>{pointer.tx=(e.clientX/w-.5)*2;pointer.ty=(e.clientY/h-.5)*2;},{passive:true});
 addEventListener('pointerdown',tap,{passive:true});
 addEventListener('resize',resize,{passive:true});
 toggle.addEventListener('click',()=>state(!enabled));
 reduce.addEventListener('change',e=>state(!e.matches));
 resize();state(enabled);
 canvas.dataset.renderer='projected-depth-weather';
})();
