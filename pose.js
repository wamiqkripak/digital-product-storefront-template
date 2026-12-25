/* Procedural 3D teaching figures. Original geometry, not scanned people or model likenesses. */
(()=>{
const canvas=document.getElementById('poseCanvas'),ctx=canvas.getContext('2d'),shell=canvas.parentElement,hot=document.getElementById('modelHotspots'),switches=document.getElementById('featureSwitch');
if(!ctx)return;
const poses=[
  {
    "kind": "seated",
    "head": [
      0,
      0,
      0
    ],
    "arms": "glassesBoth",
    "clothes": "jacket",
    "look": "front",
    "light": "overcast",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "seated",
    "head": [
      -0.2,
      0.05,
      0.08
    ],
    "arms": "glassesOne",
    "clothes": "shirt",
    "look": "side",
    "light": "side",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      -0.5,
      -0.13,
      0.1
    ],
    "arms": "pockets",
    "clothes": "hood",
    "look": "down",
    "light": "rim",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      0.08,
      0,
      -0.13
    ],
    "arms": "relaxed",
    "clothes": "varsity",
    "look": "camera",
    "light": "side",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      0.18,
      -0.03,
      0.12
    ],
    "arms": "relaxed",
    "clothes": "overalls",
    "look": "side",
    "light": "day",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      0,
      0.04,
      0
    ],
    "arms": "relaxed",
    "clothes": "leather",
    "look": "camera",
    "light": "side",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "seated",
    "head": [
      0.04,
      0.01,
      0
    ],
    "arms": "reach",
    "clothes": "jacket",
    "look": "camera",
    "light": "side",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      0,
      0.19,
      0
    ],
    "arms": "relaxed",
    "clothes": "leather",
    "look": "up",
    "light": "red",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  },
  {
    "kind": "stand",
    "head": [
      -0.6,
      -0.1,
      0
    ],
    "arms": "pockets",
    "clothes": "coat",
    "look": "down",
    "light": "window",
    "notes": [
      "Head outline|The upper contour helps distinguish the sample model.|Drag the model and compare the silhouette in different views.",
      "Face orientation|The faceless geometry indicates a viewing direction.|Use the rotate or arrow-key controls to inspect the shape.",
      "Shoulder structure|The large shape provides a visual anchor.|Compare the shoulder line from the front and side.",
      "Hand position|The limb geometry illustrates depth and gesture.|Rotate slowly to inspect the relationship between hand and body.",
      "Material blocks|Simple color and geometry distinguish layers.|Use the focus rail to highlight this part of the example.",
      "Lighting study|The renderer shades the surface using procedural lights.|Compare the difference between front and side viewpoints."
    ]
  }
];
const col={skin:[132,119,102],hair:[51,45,37],dark:[47,51,54],jacket:[75,77,76],metal:[107,98,78],shirt:[177,172,160],pants:[68,70,72],sole:[40,42,43],accent:[161,136,91]};
let visible=false,cy=1,sy=0,cx=1,sx=0,projectionScale=1,idx=0,p=poses[0],yaw=0,pitch=.035,targetYaw=0,targetPitch=.035,selected=0,mix=0,w=0,h=0,dpi=1,faces=[],anchors=[],dirty=true,raf=0,drag=null,buttons=[],lines=[];
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/(Math.hypot(...a)||1));
function ell(center,r,color,basis=null,tag=-1,segments=12,bands=8,cap=1){
 const [u,v,k]=basis||[[1,0,0],[0,1,0],[0,0,1]], verts=[];
 for(let i=0;i<=bands;i++){const theta=Math.PI*i/bands*cap;const row=[];for(let j=0;j<segments;j++){let a=j*Math.PI*2/segments;const local=[Math.sin(theta)*Math.cos(a)*r[0],Math.cos(theta)*r[1],Math.sin(theta)*Math.sin(a)*r[2]];row.push(add(center,add(mul(u,local[0]),add(mul(v,local[1]),mul(k,local[2])))));}verts.push(row);}
 for(let i=0;i<bands;i++)for(let j=0;j<segments;j++){let n=(j+1)%segments;const q=[verts[i][j],verts[i+1][j],verts[i+1][n],verts[i][n]],normal=norm(cross(sub(q[2],q[0]),sub(q[1],q[0])));const centroid=mul(q.reduce(add,[0,0,0]),.25);faces.push({q,normal,centroid,color,tag});}
}
function seg(a,b,rx,rz,color,tag=-1){const axis=norm(sub(b,a)),u=norm(cross(axis,[0,0,1])),v=norm(cross(u,axis));ell(mul(add(a,b),.5),[rx,Math.hypot(...sub(b,a))*.55+rx*.35,rz],color,[u,axis,v],tag,10,7);}
function build(){
 faces=[];const seated=p.kind==='seated',lean=p.clothes==='coat'?.08:p.clothes==='hood'?-.08:.04,hip=[0,seated?-.18:-.19,0],neck=[lean, .93,.04],head=[lean,.93+.38,.065],shoL=[-.38,.82,.03],shoR=[.38,.82,.03];
 const jacket=p.clothes==='shirt'?col.shirt:p.clothes==='varsity'?col.jacket:p.clothes==='overalls'?col.shirt:col.dark;
 // A clothed, faceless sculptural figure in the approximate observed pose.
 ell([lean*.5,.32,.015],[.35,.61,.22],jacket,null,4,18,12);ell([0,-.15,0],[.30,.22,.21],col.pants,null,4);
 if(p.clothes==='coat')ell([0,-.34,.0],[.31,.51,.205],col.dark,null,4);
 const hipL=[-.18,-.21,0],hipR=[.18,-.21,0],kneeL=seated?[-.50,-.50,.67]:[-.22,-.89,.04],kneeR=seated?[.47,-.49,.65]:[.19,-.87,-.02],footL=seated?[-.57,-1.19,.63]:[-.24,-1.72,.08],footR=seated?[.58,-1.19,.57]:[.23,-1.72,-.04];
 [[hipL,kneeL,footL],[hipR,kneeR,footR]].forEach(([a,b,c])=>{seg(a,b,.145,.16,col.pants,2);seg(b,c,.114,.12,col.pants,2);ell(add(c,[0,-.025,.11]),[.123,.09,.24],col.sole,null,2)});
 if(seated){ell([0,-.47,-.13],[.49,.095,.49],[64,59,52]);seg([-.37,-.53,-.36],[-.37,-1.29,-.36],.055,.055,col.metal);seg([.37,-.53,-.36],[.37,-1.29,-.36],.055,.055,col.metal);}
 // Neck, head axis and a distinct generic hair/hood silhouette.
 seg(neck,head,.112,.11,col.skin,0);const hy=p.head[0],hp=p.head[1],hr=p.head[2];
 let ux=[Math.cos(hy),0,-Math.sin(hy)],front=[Math.sin(hy),Math.sin(hp),Math.cos(hy)*Math.cos(hp)],up=norm(cross(front,ux));front=norm(cross(ux,up));let baseU=ux,baseV=up;ux=add(mul(baseU,Math.cos(hr)),mul(baseV,Math.sin(hr)));up=add(mul(baseV,Math.cos(hr)),mul(baseU,-Math.sin(hr)));const hb=[ux,up,front];
 ell(head,[.205,.285,.19],col.skin,hb,0,18,12);
 ell(add(head,mul(front,.177)),[.048,.072,.042],col.skin,hb,1,10,6);
 if(p.clothes==='hood'){ell(add(head,mul(front,-.065)),[.277,.327,.255],col.dark,hb,0,18,12,.82);ell(add(head,mul(front,.115)),[.173,.227,.105],col.skin,hb,1,16,10);}
 else if(idx!==5){ell(add(head,mul(up,.095)),[.221,.224,.205],col.hair,hb,0,18,9,.63);if(idx===0||idx===4)ell(add(add(head,mul(up,.16)),mul(front,.085)),[.24,.061,.25],col.dark,hb,0);}
 if([0,1,4,7].includes(idx)){for(const side of [-1,1])ell(add(add(head,mul(ux,side*.09)),mul(front,.182)),[.085,.047,.027],[24,28,30],hb,1,12,7);seg(add(head,add(mul(ux,-.07),mul(front,.195))),add(head,add(mul(ux,.07),mul(front,.195))),.012,.012,col.dark,1);}
 const elbowL=p.arms==='glassesBoth'?[-.62,.79,.27]:p.arms==='glassesOne'?[-.58,.75,.15]:p.arms==='reach'?[-.47,.65,.65]:[-.43,.32,.015];
 const elbowR=p.arms==='glassesBoth'?[.62,.79,.27]:[.43,.32,.01];
 const handL=p.arms==='glassesBoth'||p.arms==='glassesOne'?[-.19,1.23,.27]:p.arms==='reach'?[-.22,1.03,1.17]:p.arms==='pockets'?[-.20,-.03,.13]:seated?[-.44,-.22,.63]:[-.41,-.18,.06];
 const handR=p.arms==='glassesBoth'?[.19,1.23,.27]:p.arms==='pockets'?[.20,-.03,.13]:seated?[.43,-.22,.60]:[.40,-.18,.04];
 [[shoL,elbowL,handL],[shoR,elbowR,handR]].forEach(([a,b,c],i)=>{const sleeve=p.clothes==='shirt'||p.clothes==='overalls'?col.shirt:jacket;seg(a,b,.122,.123,sleeve,2);seg(b,c,.097,.104,p.clothes==='shirt'||p.clothes==='overalls'?col.skin:sleeve,3);ell(c,[.087,.13,.064],col.skin,null,3,12,8)});
 if(p.arms==='reach'){const palm=handL;for(let n=0;n<4;n++)seg(add(palm,[(n-1.5)*.052,.075,.01]),add(palm,[(n-1.5)*.083,.24,.017]),.026,.029,col.skin,3);seg(add(palm,[-.06,-.02,0]),add(palm,[-.23,.07,.02]),.033,.033,col.skin,3);}
 if(p.clothes==='overalls'){seg([-.19,.78,.19],[-.16,.14,.24],.055,.04,col.dark,4);seg([.19,.78,.19],[.16,.14,.24],.055,.04,col.dark,4);ell([0,.03,.15],[.29,.38,.13],col.dark,null,4);}
 if(p.clothes==='leather'||p.clothes==='varsity'||p.clothes==='jacket'){seg([0,.77,.23],[0,-.05,.22],.017,.017,col.metal,4);seg([-.10,.77,.23],[-.25,.48,.20],.033,.025,col.metal,4);seg([.10,.77,.23],[.25,.48,.20],.033,.025,col.metal,4);}
 anchors=[add(head,mul(up,.25)),add(head,mul(front,.22)),shoR,handL,[.16,.36,.25],[.70,.82,.35]];
}
function transform(v){const x=v[0]*cy+v[2]*sy,z=-v[0]*sy+v[2]*cy;return [x,v[1]*cx-z*sx,v[1]*sx+z*cx];}
function project(v){let q=transform(v),s=projectionScale*(5.4/(5.4-q[2]));return [w*.50+q[0]*s,h*.51-q[1]*s,q[2]];}
function draw(){
 if(!w||!h)return;cy=Math.cos(yaw);sy=Math.sin(yaw);cx=Math.cos(pitch);sx=Math.sin(pitch);projectionScale=Math.min(w*.39,h*.235);ctx.clearRect(0,0,w,h);
 // Floor grid exists in the same world coordinate system.
 const planeY=p.kind==='seated'?-1.33:-1.84;
 ctx.lineWidth=.65;ctx.strokeStyle='rgba(168,149,114,.20)';
 for(let n=-5;n<=5;n++){[[[n*.5,planeY,-2.5],[n*.5,planeY,2.5]],[[-2.5,planeY,n*.5],[2.5,planeY,n*.5]]].forEach(([a,b])=>{a=project(a);b=project(b);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()})}
 const light=norm([-.5,.8,1]),side=norm([.8,.3,-.4]);
 let list=faces.map(f=>({f,z:transform(f.centroid)[2],n:transform(f.normal)})).filter(t=>t.n[2]>.001).sort((a,b)=>a.z-b.z);
 for(const {f,n} of list){const intensity=.68+Math.max(0,dot(n,light))*.64+Math.max(0,dot(n,side))*.18;let c=f.color.map((v,j)=>Math.min(255,Math.round(v*intensity+(f.tag===selected?14:0)+(p.light==='red'&&j===0?11:0))));ctx.fillStyle='rgb('+c.join(',')+')';const points=f.q.map(project);ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.55;ctx.stroke();}
 // Grounded arrows from six actual 3D anchors to a clean label rail.
 const left=[0,2,4],right=[1,3,5],positions=[.23,.47,.71];
 for(let i=0;i<6;i++){const a=project(anchors[i]),isL=left.includes(i),rail=isL?left:right,row=rail.indexOf(i),lx=isL?w*.14:w*.86,ly=h*positions[row];const endX=isL?lx+38:lx-38;ctx.strokeStyle=i===selected?'#e4c38f':'rgba(191,174,145,.46)';ctx.lineWidth=i===selected?1.6:.8;ctx.beginPath();ctx.moveTo(endX,ly);ctx.lineTo((endX+a[0])*.5,ly);ctx.lineTo(a[0],a[1]);ctx.stroke();ctx.fillStyle=i===selected?'#eccc99':'#aa9778';ctx.beginPath();ctx.arc(a[0],a[1],i===selected?4:2.5,0,Math.PI*2);ctx.fill();let dx=a[0]-(endX+a[0])*.5,dy=a[1]-ly,l=Math.hypot(dx,dy)||1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(a[0]-dx/l*8-dy/l*3,a[1]-dy/l*8+dx/l*3);ctx.lineTo(a[0]-dx/l*8+dy/l*3,a[1]-dy/l*8-dx/l*3);ctx.fill();buttons[i].style.left=lx+'px';buttons[i].style.top=ly+'px';}
 const a=((Math.round(yaw*180/Math.PI)%360)+360)%360;document.getElementById('modelAngle').textContent='VIEW '+a+'°';canvas.dataset.angle=String(a);canvas.dataset.pose=String(idx+1);canvas.dataset.faces=String(faces.length);
}
function frame(){raf=0;if(mix<.03||!visible||document.hidden)return;let dy=targetYaw-yaw,dp=targetPitch-pitch;yaw+=dy*.24;pitch+=dp*.24;draw();if(Math.abs(dy)+Math.abs(dp)>.002)raf=requestAnimationFrame(frame);}
function kick(){if(!raf&&visible&&!document.hidden&&mix>.02)raf=requestAnimationFrame(frame);}
function resize(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpi=Math.min(1.25,devicePixelRatio||1);if(w&&h){canvas.width=Math.round(w*dpi);canvas.height=Math.round(h*dpi);ctx.setTransform(dpi,0,0,dpi,0,0);kick();}}
const labels=['Hair / head','Gaze','Shoulders','Hands','Outfit','Camera / light'];
for(let i=0;i<6;i++){const b=document.createElement('button');b.type='button';b.className='model-node';b.textContent=labels[i];b.onclick=()=>focus(i);hot.appendChild(b);buttons.push(b);const c=document.createElement('button');c.type='button';c.textContent=labels[i];c.onclick=()=>focus(i);switches.appendChild(c);}
function focus(i){selected=i;const [title,why,how]=p.notes[i].split('|');document.getElementById('focusCategory').textContent=labels[i].toUpperCase();document.getElementById('focusTitle').textContent=title;document.getElementById('focusWhy').textContent=why;document.getElementById('focusHow').textContent=how;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));[...switches.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));kick();}
function load(i){idx=Number.isInteger(i)&&i>=0&&i<poses.length?i:0;p=poses[idx];targetYaw=p.clothes==='coat'?.58:0;targetPitch=.045;yaw=targetYaw;pitch=targetPitch;build();focus(0);resize();}
window.addEventListener('storefront-study',e=>load(e.detail.index));
window.addEventListener('storefront-progress',e=>{mix=e.detail.mix;if(mix>.02)kick();});
canvas.addEventListener('pointerdown',e=>{if(mix<.65)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging');});
canvas.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;targetYaw+=(e.clientX-drag.x)*.012;targetPitch=Math.min(.62,Math.max(-.42,targetPitch+(e.clientY-drag.y)*.006));drag.x=e.clientX;drag.y=e.clientY;kick();});
function release(){drag=null;canvas.classList.remove('dragging');}
canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
function turn(dir){targetYaw+=dir*Math.PI/6;kick();}
document.getElementById('turnLeft').onclick=()=>turn(-1);document.getElementById('turnRight').onclick=()=>turn(1);document.getElementById('resetPose').onclick=()=>{targetYaw=0;targetPitch=.035;kick();};
canvas.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')turn(-1);else if(e.key==='ArrowRight')turn(1);else{targetPitch=Math.min(.62,Math.max(-.42,targetPitch+(e.key==='ArrowUp'?-.12:.12)));kick();}}});
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)kick();},{threshold:.04}).observe(shell);document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick();});new ResizeObserver(resize).observe(shell);load(frames[0].poseIndex);if(matchMedia('(prefers-reduced-motion: reduce)').matches){mix=1;kick();}
})();
