/* Offline, rotatable 3D teaching models. Geometry is projected from world-space meshes.
   Shading shows surfaces, not stress contours. No external assets or network calls. */
window.Engineering3D=(()=>{
const steel=[153,177,192],dark=[49,69,83],blue=[36,130,148],rubber=[48,59,62],concrete=[164,167,158],gold=[222,167,67];
const backgrounds={dark:['Dark studio','#111f2d','#263d4b'],light:['Light studio','#edf4f7','#d5e3ea'],white:['Plain white','#ffffff','#ffffff'],blueprint:['Blueprint','#123f68','#195680'],custom:['Custom colour','#c9dfdc','#c9dfdc']};
const preferenceKey='mech305-figure-appearance-v1';let appearance={background:'dark',customColor:'#c9dfdc',grid:true},viewerId=0;
function validateAppearance(p){return {background:Object.hasOwn(backgrounds,p?.background)?p.background:'dark',customColor:/^#[0-9a-f]{6}$/i.test(p?.customColor)?p.customColor:'#c9dfdc',grid:typeof p?.grid==='boolean'?p.grid:true};}
try{appearance=validateAppearance(JSON.parse(window.localStorage.getItem(preferenceKey)));}catch{}
function remember(opt){appearance=validateAppearance(opt);try{window.localStorage.setItem(preferenceKey,JSON.stringify(appearance));}catch{}}
function palette(opt){const p=validateAppearance(opt),b=backgrounds[p.background],top=p.background==='custom'?p.customColor:b[1],bottom=p.background==='custom'?p.customColor:b[2],rgb=bottom.slice(1).match(/../g).map(n=>parseInt(n,16)/255),light=rgb.reduce((v,c,i)=>v+c*[.2126,.7152,.0722][i],0)>.55;return {top,bottom,grid:light?'rgba(35,65,80,.15)':'rgba(192,218,230,.16)',arrow:light?'#934100':'#f7bd64',leader:light?'#476574':'#a9cdd5',dot:light?'#934100':'#f4d99a'};}
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const d=Math.hypot(...a)||1;return a.map(v=>v/d);};
function model(kind,x,opt={}){
 const faces=[],labels=[],arrows=[];let bound=400;
 const face=(p,c)=>faces.push({p,c});
 function box(cx,cy,cz,w,h,d,c,shear=0){const p=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([a,b,e])=>[cx+a*w/2+(b===1?shear:0),cy+b*h/2,cz+e*d/2]);[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[1,2,6,5],[0,4,7,3]].forEach(f=>face(f.map(i=>p[i]),c));}
 function cylinder(cx,cy,cz,r,len,c,axis='z',inner=0){const N=32,point=(rad,t,z)=>axis==='x'?[cx+z,cy+rad*Math.cos(t),cz+rad*Math.sin(t)]:[cx+rad*Math.cos(t),cy+rad*Math.sin(t),cz+z];
 for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N,lo=-len/2,hi=len/2;face([point(r,a,lo),point(r,b,lo),point(r,b,hi),point(r,a,hi)],c);for(const z of [lo,hi])face([point(inner,a,z),point(r,a,z),point(r,b,z),point(inner,b,z)],c);if(inner)face([point(inner,a,hi),point(inner,b,hi),point(inner,b,lo),point(inner,a,lo)],dark);}}
 const label=(p,t)=>labels.push({p,t});const arrow=(a,b,t)=>arrows.push({a,b,t});const gap=opt.exploded?1:0;
 if(kind==='axial'){
  const L=320,d=Math.max(5,Math.min(37,x.d*.7)),r=Physics.axial(x),strain=opt.deform&&r.valid?Math.max(-.12,Math.min(.12,r.e*120)):0,dl=L*strain;
  bound=540;box(0,-90,0,510,25,150,dark);box(-220,-20,0,45,130,115,blue);box(220+dl,-20,0,45,130,115,blue);
  for(const s of [-1,1]){const end=s===1?L/2+dl:-L/2;cylinder(end,5,0,d+10,48,steel,'x');cylinder(s*(230)+(s===1?dl:0),5,0,27,42,dark,'x');for(const z of [-38,38]){cylinder(s*220+(s===1?dl:0),38,z,7,10,gold,'x');}}
  cylinder(dl/2,5,0,d,L+dl,steel,'x');
  for(let i=0;i<8;i++)for(const s of [-1,1])cylinder(s*(150-i*2)+(s===1?dl:0),5,0,d+1,1,dark,'x');
  box(-40,-53,0,55,7,35,steel);box(40,-53,0,55,7,35,steel);box(0,-57,0,140,5,20,gold);
  label([0,5,d+5],`Steel tie rod · Ø ${x.d} mm`);label([0,-57,15],`Gauge length ${x.L} mm`);label([-220,48,0],'Anchored grip');label([220+dl,48,0],'Loaded grip');
  if(x.P!==0){const s=Math.sign(x.P);arrow([-175,85,0],[-175-s*70,85,0],`${Math.abs(x.P)} kN`);arrow([175+dl,85,0],[175+dl+s*70,85,0],`${Math.abs(x.P)} kN`);}
 }else if(kind==='shear'){
  const a=x.a,b=x.b,h=x.h,r=Physics.shear(x),valid=r.gamma<=.05,shift=opt.deform&&valid?Math.min(a*.25,r.delta*15):0;
  const top=h+gap*45;bound=Math.max(a*2.1,b*1.7,h*3+160);box(0,-70,0,a*1.7,100,b*1.5,concrete);box(0,-14,0,a+30,12,b+25,steel);box(0,h/2-8,0,a,h,b,rubber,shift);
  for(let i=1;i<4;i++)box(shift*i/4,h*i/4-8,0,a+1,1.3,b+1,[108,121,122]);
  box(shift,top,0,a+30,12,b+25,steel);box(shift,top+15,0,a*1.9,15,b+50,blue);box(shift,top+55,0,a*1.9,65,12,blue);box(shift,top+91,0,a*1.9,12,b+50,blue);
  label([0,-70,b*.75],'Concrete pier');label([shift,top+92,0],'Bridge girder');label([shift/2,h/2-8,b/2],`Elastomer · ${a} × ${b} × ${h} mm`);
  if(x.V>0)arrow([-a*.3,top+125,0],[a*.5,top+125,0],`Horizontal force ${x.V} kN`);
 }else{
  const b=x.b,d=x.d,t=x.t,R=b/2,z=t*1.1+gap*(t+15),rear=-z,front=z,span=b*2.4;bound=Math.max(span*2.4,b*3+z*3);
  box(-span*.82,0,0,b*.25,b*1.9,z*2+t*3,concrete);
  const lug=(cx,cz,color,side)=>{const N=48;const p=(angle,inside,z)=>{const co=Math.cos(angle),si=Math.sin(angle),rad=inside?d/2:co*side<=0?R:Math.min(2*R/Math.max(Math.abs(co),1e-9),R/Math.max(Math.abs(si),1e-9));return [cx+rad*co,rad*si,cz+z];};for(let i=0;i<N;i++){const a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;for(const z of [-t/2,t/2])face([p(a,true,z),p(a,false,z),p(b,false,z),p(b,true,z)],color);face([p(a,false,-t/2),p(b,false,-t/2),p(b,false,t/2),p(a,false,t/2)],color);face([p(a,true,t/2),p(b,true,t/2),p(b,true,-t/2),p(a,true,-t/2)],dark);}};
  lug(0,0,steel,1);lug(0,rear,blue,-1);if(x.n===2)lug(0,front,blue,-1);
  box(-R*2.3,0,0,R*.65,b*.85,z*2+t,blue);
  const pinz=gap*(2*z+t*3+b*.4);cylinder(0,0,pinz,d/2,z*2+t*3,steel);cylinder(0,0,pinz+z+t*1.7,d*.75,t*.45,gold);cylinder(0,0,pinz-z-t*1.7,d*.67,t*.5,dark);
  label([R*2,0,t/2],'Loaded central lug');label([-R*1.5,0,rear],x.n===2?'Clevis · two outer plates':'Single outer plate');label([0,0,pinz+z+t*2],`Pin Ø ${d} mm`);
  if(opt.exploded){for(const zz of x.n===2?[-t*.55,t*.55]:[-t*.55]){cylinder(0,0,zz,d*.53,.6,[225,93,66]);}label([0,-R,t*.55],`${x.n} shear plane${x.n===2?'s':''}`);}
  if(x.P>0){arrow([R*2.2,0,0],[R*3.2,0,0],`${x.P} kN`);arrow([-R*2.4,R*1.2,0],[-R*3.4,R*1.2,0],`${x.P} kN reaction`);}
 }
 return {faces,labels,arrows,bound};
}
function draw(canvas,kind,x,opt={}){
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,s=model(kind,x,opt),yaw=opt.yaw??-.55,pitch=opt.pitch??.35,zoom=opt.zoom??1;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const rotate=p=>{const a=p[0]*cy+p[2]*sy,z=-p[0]*sy+p[2]*cy;return [a,p[1]*cp-z*sp,p[1]*sp+z*cp];};
 const coords=s.faces.flatMap(f=>f.p).concat(s.arrows.flatMap(a=>[a.a,a.b])).map(rotate),xs=coords.map(p=>p[0]),ys=coords.map(p=>p[1]);
 const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys),centerX=(minX+maxX)/2,centerY=(minY+maxY)/2;
 const scale=Math.min(W*.8/(maxX-minX),H*.72/(maxY-minY))*zoom;
 const project=p=>{const q=rotate(p);return [W/2+(q[0]-centerX)*scale,H*.5-(q[1]-centerY)*scale,q[2]];};
 const colors=palette(opt),bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,colors.top);bg.addColorStop(1,colors.bottom);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 if(opt.grid!==false){ctx.strokeStyle=colors.grid;ctx.lineWidth=1;for(let i=-6;i<=6;i++){for(const p of [[[i*s.bound/10,-s.bound*.22,-s.bound/2],[i*s.bound/10,-s.bound*.22,s.bound/2]],[[-s.bound/2,-s.bound*.22,i*s.bound/10],[s.bound/2,-s.bound*.22,i*s.bound/10]]]){const a=project(p[0]),b=project(p[1]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}}}
 const light=norm([-.4,.8,1]);s.faces.map(f=>({...f,depth:f.p.reduce((v,p)=>v+rotate(p)[2],0)/f.p.length})).sort((a,b)=>a.depth-b.depth).forEach(f=>{
  const n=rotate(norm(cross(sub(f.p[1],f.p[0]),sub(f.p[2],f.p[0]))));const shade=.49+.51*Math.abs(n.reduce((v,t,i)=>v+t*light[i],0));ctx.fillStyle=`rgb(${f.c.map(v=>Math.round(v*shade)).join(',')})`;ctx.strokeStyle='rgba(9,23,31,.035)';ctx.lineWidth=.4;ctx.beginPath();f.p.forEach((p,i)=>{const q=project(p);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);});ctx.closePath();ctx.fill();ctx.stroke();
 });
 const font=Math.max(12,Math.min(17,W/52));ctx.font=`500 ${font}px sans-serif`;
 const occupied=[];
 function tag(px,py,t,color='#e1eff1'){const w=ctx.measureText(t).width+18;px=Math.max(8,Math.min(W-w-8,px));py=Math.max(24,Math.min(H-15,py));const y0=py;for(const offset of [0,34,-34,68,-68,102,-102]){const y=Math.max(24,Math.min(H-15,y0+offset));if(!occupied.some(r=>px<r.x+r.w+6&&px+w>r.x-6&&y-19<r.y+27&&y+8>r.y)){py=y;break;}}occupied.push({x:px,y:py-19,w});ctx.fillStyle='rgba(10,24,35,.88)';ctx.fillRect(px,py-19,w,27);ctx.fillStyle=color;ctx.fillText(t,px+9,py);return [px,py];}
 if(opt.loads!==false)s.arrows.forEach(({a,b,t})=>{a=project(a);b=project(b);const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.strokeStyle=colors.arrow;ctx.fillStyle=colors.arrow;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(b[0]-13*Math.cos(angle-.4),b[1]-13*Math.sin(angle-.4));ctx.lineTo(b[0]-13*Math.cos(angle+.4),b[1]-13*Math.sin(angle+.4));ctx.fill();tag((a[0]+b[0])/2-35,(a[1]+b[1])/2-15,t,'#f7bd64');});
 if(opt.labels!==false)s.labels.forEach(({p,t},i)=>{const q=project(p),offset=i%2?-42:42,tx=q[0]+offset,ty=q[1]+(i%2?-35:40);ctx.strokeStyle=colors.leader;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(tx,ty-8);ctx.stroke();ctx.fillStyle=colors.dot;ctx.beginPath();ctx.arc(q[0],q[1],3,0,Math.PI*2);ctx.fill();tag(tx-15,ty,t);});
 return s;
}
function mount(host,kind,x){if(!host)return null;const title={axial:'Industrial tie-rod test bench',shear:'Bridge girder on an elastomeric bearing',joint:'Pin connection in a lifting linkage'}[kind],radioName='scene-rotation-'+(++viewerId);
 host.innerHTML=`<div class="scene-heading"><span class="scene-live">LIVE 3D MODEL</span><span>${title}</span></div><div class="scene-appearance"><label>Background <select data-background aria-label="Figure background">${Object.entries(backgrounds).map(([key,b])=>`<option value="${key}">${b[0]}</option>`).join('')}</select></label><label>Custom colour <input data-custom-color type="color" aria-label="Custom figure background colour" value="#c9dfdc"></label><label class="grid-choice"><input data-grid type="checkbox" checked> Show ground grid</label><button type="button" data-reset-appearance>Reset background</button><small>Applies to all 3D figures; remembered in this browser when storage is available.</small></div><canvas class="model-canvas" tabindex="0" role="img" aria-label="Rotatable 3D model: ${title}. Drag to rotate, use arrow keys, or select a rotation angle below."></canvas><div class="scene-toolbar"><button type="button" data-action="iso">Isometric</button><button type="button" data-action="front">Front</button>${kind!=='axial'?'<button type="button" data-action="explode" aria-pressed="false">Exploded view</button>':''}<button type="button" data-action="loads" aria-pressed="true">Load arrows</button><button type="button" data-action="labels" aria-pressed="true">Labels</button>${kind!=='joint'?'<button type="button" data-action="deform" aria-pressed="false">Show deformation</button>':''}<label>Zoom <input data-zoom aria-label="Model zoom" type="range" min="0.65" max="1.5" step="0.05" value="1"></label></div><fieldset class="scene-rotation"><legend>Rotation angle · horizontal orbit</legend><div class="rotation-choices">${[0,30,45,60,90,180].map(angle=>`<label><input type="radio" name="${radioName}" data-angle="${angle}" value="${angle}"> ${angle}°</label>`).join('')}<span data-rotation-status role="status">Free rotation</span></div></fieldset><p class="scene-caption">Drag to orbit · ${kind==='axial'?'Rod length is normalized; diameter is enlarged for visibility. Elastic deformation ×120, capped at 12% visual strain.':kind==='shear'?'Bearing dimensions follow your inputs. Elastic shear movement ×15, capped at 25% of pad length.':'Pin, hole and plate dimensions follow your inputs. Explode the assembly to see the shear interfaces.'} Surface shading is not a stress plot.</p><p class="scene-status" role="status"></p>`;
 const canvas=host.querySelector('canvas'),opt={yaw:-.55,pitch:.35,zoom:1,loads:true,labels:true,deform:false,exploded:false,...appearance};let values=x;
 const backgroundSelect=host.querySelector('[data-background]'),colorInput=host.querySelector('[data-custom-color]'),gridInput=host.querySelector('[data-grid]'),zoomInput=host.querySelector('[data-zoom]'),radios=host.querySelectorAll('[data-angle]');
 function syncAppearance(){backgroundSelect.value=opt.background;colorInput.value=opt.customColor;gridInput.checked=opt.grid;}
 function render(){const w=Math.max(300,host.clientWidth||900);canvas.width=Math.round(w*Math.min(window.devicePixelRatio||1,2));canvas.height=Math.round(w*.56*Math.min(window.devicePixelRatio||1,2));draw(canvas,kind,values,opt);const degrees=((opt.yaw*180/Math.PI)%360+360)%360;let preset=null;radios.forEach(r=>{const angle=Number(r.dataset.angle),distance=Math.abs(degrees-angle);r.checked=Math.min(distance,360-distance)<.001;if(r.checked)preset=angle;});host.querySelector('[data-rotation-status]').textContent=preset===null?'Free rotation':`Selected: ${preset}°`;host.querySelector('.scene-status').textContent=opt.deform&&((kind==='axial'&&!Physics.axial(values).valid)||(kind==='shear'&&Physics.shear(values).gamma>.05))?'Deformation hidden: these inputs are outside the illustrated elastic model range.':'';}
 function updateAppearance(){remember(opt);syncAppearance();render();}
 backgroundSelect.onchange=()=>{opt.background=Object.hasOwn(backgrounds,backgroundSelect.value)?backgroundSelect.value:'dark';updateAppearance();};
 colorInput.oninput=()=>{if(!/^#[0-9a-f]{6}$/i.test(colorInput.value))return;opt.customColor=colorInput.value;opt.background='custom';updateAppearance();};
 gridInput.onchange=()=>{opt.grid=gridInput.checked;updateAppearance();};
 host.querySelector('[data-reset-appearance]').onclick=()=>{Object.assign(opt,{background:'dark',customColor:'#c9dfdc',grid:true});updateAppearance();};
 radios.forEach(r=>r.onchange=()=>{if(r.checked){opt.yaw=Number(r.dataset.angle)*Math.PI/180;render();}});
 host.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{const a=b.dataset.action;if(a==='iso'){opt.yaw=-.55;opt.pitch=.35;opt.zoom=1;zoomInput.value=1;}else if(a==='front'){opt.yaw=0;opt.pitch=0;}else{const k=a==='explode'?'exploded':a;opt[k]=!opt[k];b.setAttribute('aria-pressed',String(opt[k]));}render();});
 zoomInput.oninput=e=>{opt.zoom=Number(e.target.value);render();};let last=null;syncAppearance();
 canvas.onpointerdown=e=>{last=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);};canvas.onpointermove=e=>{if(!last)return;opt.yaw+=(e.clientX-last[0])*.008;opt.pitch=Math.max(-1.1,Math.min(1.1,opt.pitch+(e.clientY-last[1])*.008));last=[e.clientX,e.clientY];render();};canvas.onpointerup=canvas.onpointercancel=()=>last=null;
 canvas.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')opt.yaw-=.15;if(e.key==='ArrowRight')opt.yaw+=.15;if(e.key==='ArrowUp')opt.pitch=Math.min(1.1,opt.pitch+.1);if(e.key==='ArrowDown')opt.pitch=Math.max(-1.1,opt.pitch-.1);render();};
 const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(render):null;observer?.observe(host);render();return {update(v){values=v;render();},destroy(){observer?.disconnect();}};
}
return {mount,draw,model};
})();
