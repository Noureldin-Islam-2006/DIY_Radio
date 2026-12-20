// Photo reconstruction. World units are centimetres on the dot boards.
// Case dimensions and hidden connections are illustrative.
(()=>{
const $=s=>document.querySelector(s), p=RADIO_CONTENT.project;
const dialog=$('#demo'), movie=dialog.querySelector('video');
$('#play-demo').onclick=()=>{dialog.showModal();movie.play().catch(()=>{})};
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.onclose=()=>movie.pause();
let active=0, change, spin, reset;
function choose(n,scroll=false){
 active=n;
 document.querySelectorAll('.views button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 $('.selector').style.setProperty('--step',(10+n*20)+'%');
 const [,title,copy]=p.views[n];
 $('.legend').innerHTML='<b>0'+(n+1)+' / '+title+' · '+(change?'3D study':'Photo')+'</b>'+copy;
 if(change)change(n);
 else {$('#model img').src='assets/final/'+['7','bench','bench','5','5'][n]+'.jpeg';$('#model img').alt=title;$('.legend').textContent=title+' · Photo reference'}
 if(scroll) $('.stage').scrollIntoView({block:'center'});
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>choose(+b.dataset.view,b.classList.contains('inspect')));
document.querySelectorAll('[data-spin]').forEach(b=>b.onclick=()=>spin?.(+b.dataset.spin));
$('#reset-view').onclick=()=>reset?.();
try{build(THREE)}catch(e){console.warn('Using photographs',e);$('.tools').hidden=true;$('.tools').style.display='none';change=null}
choose(0);
function build(T){
 const host=$('#model'),renderer=new T.WebGLRenderer({alpha:true,antialias:true}),canvas=renderer.domElement;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-20,20,14,-14,.1,300);
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 const world=group(scene),shell=group(world),bench=group(world);
 const materials=new Map();
 function mesh(parent,geo,col,x,y,z){
  if(!materials.has(col))materials.set(col,col.isMaterial?col:new T.MeshStandardMaterial({color:col,roughness:col===silver?.34:.69,metalness:col===silver?.62:.12}));
  const m=new T.Mesh(geo,materials.get(col));parent.add(m);m.position.set(x,y,z);return m;
 }
 const silver=0xc4c9cb,black=0x17191c,grey=0x697785,copper=0xb76435,cream=0xead8b5;
 const box=(g,c,x,y,z,w,h,d)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z);
 const cyl=(g,c,x,y,z,r,h,axis)=>{let m=mesh(g,new T.CylinderGeometry(r,r,h,32),c,x,y,z);if(axis)m.rotation[axis]=Math.PI/2;return m};
 function wire(g,c,r,...points){mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),32,r,8,false),c,0,0,0)}
 function paint(w,h,draw){
  const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;draw(sheet.getContext('2d'),w,h);
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return new T.MeshStandardMaterial({map,alphaTest:.45,side:T.DoubleSide});
 }
 function panel(parent,mat,x,y,z,w,h){return mesh(parent,new T.PlaneGeometry(w,h),mat,x,y,z)}
 // Diagonal bars cut to the chamfered perimeter.
 box(shell,0x101318,0,0,0,15.8,13.7,18.7);
 box(shell,grey,0,7,0,16,.2,19.8);box(shell,grey,0,-7,0,16,.2,19.8);
 box(shell,grey,7.95,0,0,.15,14,19.8);
 const side=paint(990,700,(ctx,w,h)=>{
  ctx.fillStyle='#697785';ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation='destination-out';
  for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){
   const u=x+.5*(y%2);if(u*u+y*y>29)continue;
   ctx.beginPath();ctx.arc(448+u*22,346+y*20,7,0,7);ctx.fill();
  }
  ctx.beginPath();ctx.roundRect(574,217,197,64,14);ctx.fill();
 });
 panel(shell,side,-8,0,0,19.8,14).rotation.y=-Math.PI/2;
 function face(back){
  const g=group(shell,0,0,back?-9.87:9.87);if(back)g.rotation.y=Math.PI;
  const outline=[[-8,-7],[8,-7],[8,7],[-8,7]],hole=[[-6.35,-4],[-4,-6.15],[6.65,-6.15],[6.65,6.15],[-5,6.15],[-6.35,4.65]];
  const vec=a=>a.map(v=>new T.Vector2(...v)),shape=new T.Shape(vec(outline));shape.holes.push(new T.Path(vec(hole)));
  mesh(g,new T.ExtrudeGeometry(shape,{depth:.27,bevelSize:.045,bevelThickness:.04,bevelSegments:2}),grey,0,0,0);
  for(let i=-12;i<13;i+=1.72){
   let hits=[];
   hole.forEach(([x,y],j)=>{const [u,v]=hole[(j+1)%hole.length],t=(i-x+y)/(u-x-v+y);if(t>=0&&t<=1)hits.push(x+t*(u-x))});
   if(hits.length<2)continue;
   const x=(hits[0]+hits[1])/2;
   box(g,grey,x,x-i,.07,Math.abs(hits[0]-hits[1])*Math.SQRT2+.32,.415,.43).rotation.z=Math.PI/4;
  }
  if(back){box(g,grey,0,1,.31,14,.9,.2);box(g,grey,0,-2.6,.31,1,7,.2);cyl(g,silver,0,1,.8,.55,1,'x')}
  for(const x of [-7.46,7.46])for(const y of x<0?[-6.38,-3.5,-1.8,4.12,6.38]:[-6.38,-3.5,6.38]){
   cyl(g,silver,x,y,.39,.32,.19,'x');for(const a of [.45,2.02])box(g,black,x,y,.49,.42,.08,.02).rotation.z=a;
  }
 }
 face(false);face(true);
 for(const i of [-1,1]){
  let mat=paint(384,240,(c,w,h)=>{c.fillStyle='#ece3cd';c.beginPath();c.roundRect(9,10,w-18,h-20,55);c.fill();c.fillStyle='#392e25';c.font='bold 70px Arial';c.textAlign='center';c.fillText(i===1?'◷':'فات',192,98);c.fillText(i===1?'هنا':'الميعاد',192,180)});
  const sticker=panel(shell,mat,5.5*i,7.112,-7.5*i,3.5,2.2);sticker.rotation.x=-Math.PI/2;sticker.rotateZ(.14*i)
 }
 // Perforated substrates and the parts visible in the chair test.
 function board(id,x,w,d){
  const g=group(bench,x,0,0);g.userData.view=id;
  const mat=paint(w*80,d*80,(c,W,H)=>{
   c.fillStyle=id===3?'#087565':'#a74a30';c.fillRect(0,0,W,H);
   c.strokeStyle='#f4ddbf';c.lineWidth=3;
   for(let j=40;j<W-20;j+=100)for(let k=40;k<H-20;k+=100)if(id!==3)c.strokeRect(j,k,100,100);
   for(let j=30;j<W-20;j+=20)for(let k=30;k<H-20;k+=20){c.fillStyle='#dbaf76';c.beginPath();c.arc(j,k,5,0,7);c.fill();c.fillStyle='#221813';c.beginPath();c.arc(j,k,3.5,0,7);c.fill()}
   c.fillStyle='#fdf1d5';c.font='bold 16px Arial';c.fillText(id===3?'7cm × 9cm':'9cm × 15cm',W/2-47,H-6);
  });
  box(g,id===3?0x075744:0x883621,0,-.1,0,w,.2,d);
  panel(g,mat,0,.008,0,w,d).rotation.x=-Math.PI/2;
  for(const a of [-1,1])for(const b of [-1,1])cyl(g,black,(w/2-.28)*a,0,(d/2-.28)*b,.13,.04);
  let z=d/2-1.8;
  cyl(g,silver,0,.85,z,.8,.63,'x');cyl(g,0x898985,0,.85,z+.45,.44,.48,'x');cyl(g,silver,0,.85,z+1.4,.29,1.55,'x');
  for(let i=-1;i<=1;i++)box(g,silver,i*.36,.38,z-.42,.09,.75,.09);
  for(let i=-2;i<=2;i++)box(g,black,i*.254,.19,d/2-.43,.23,.38,.24);
  return g;
 }
 const rf=board(2,9,9,15),audio=board(3,0,7,9),meter=board(4,-9,9,15);
 function chip(g,x,z,n,name){
  box(g,black,x,.32,z,1.04,.44,n*.27);
  for(let i=0;i<n;i++)for(const a of [-1,1])box(g,silver,x+a*.55,.19,z+(i-(n-1)/2)*.26,.09,.37,.11);
  cyl(g,0x777777,x-.34,.55,z-n*.11,.07,.02);
  panel(g,paint(256,96,c=>{c.fillStyle='#ccc';c.font='40px Arial';c.fillText(name,18,62)}),x,.56,z,.88,.34).rotation.x=-Math.PI/2;
 }
 function cap(g,x,z,r=.25){cyl(g,black,x,r*2,z,r,r*4);cyl(g,silver,x,r*4,z,r*.87,.03);box(g,black,x,4*r+.02,z,r*1.2,.015,.025)}
 function resistor(g,x,z){
  cyl(g,cream,x,.27,z,.13,.76,'z');[0x793019,0x181512,0xd73b12,0xb48941].forEach((c,i)=>cyl(g,c,x-.24+i*.16,.27,z,.138,.065,'z'));
  for(let a of [-1,1])wire(g,silver,.026,[x,.27,z],[x+a*.65,.25,z],[x+a*.73,0,z]);
 }
 function jumper(g,c,x,z,u,v,h=1){wire(g,c,.055,[x,0,z],[x,.65,z],[(x+u)/2,h,(z+v)/2],[u,.55,v],[u,0,v])}
 cap(rf,-2,-6);box(rf,0x24558b,-2,.4,-4.8,.66,.8,.36);
 for(const z of [-3,2.25]){
  const x=z<0?1:-.4;
  for(let j=-1;j<=1;j++)cyl(rf,silver,x+j*.19,.31,z,.018,.62);
  cyl(rf,black,x,.78,z,.27,.56);box(rf,black,x,.77,z+.14,.47,.55,.26);
  resistor(rf,x-2,z);resistor(rf,x,z+1);
  box(rf,0x3c7451,x-1.3,.42,z+1.5,.51,.83,.31);
 }
 resistor(rf,-.7,-5.9);resistor(rf,2,4);cyl(rf,0xcb4021,1.5,.27,3,.12,.57,'z');
 jumper(rf,0xe7c93a,0,5,1,-5);jumper(rf,0xeeeedd,-2,4,-2,-3);jumper(rf,black,-2,-6,-1,-4);
 chip(audio,-.9,0,4,'LM386');cap(audio,1,-3,.43);cap(audio,-1.7,-1.8);cap(audio,-2.3,.2);resistor(audio,-.8,1.15);resistor(audio,-.1,-1.56);
 cyl(audio,0x27664b,.6,.54,-1,.35,1);box(audio,0xc65f21,1.45,.35,.8,.4,.65,.2);jumper(audio,black,1,-3,2,-1);jumper(audio,0x285db4,-1,.7,-1,3);
 chip(meter,.1,-2.35,7,'LM339');chip(meter,.1,2,4,'LM358');cap(meter,1,1);
 const lamps=[];
 [0xff3025,0xffb000,0x26fa6d,0x218bff,0xff3025].forEach((c,i)=>{
  let z=i===4?5:-1-i*.73;
  const bulb=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.2});lamps.push(bulb);
  cyl(meter,silver,-1.55,.2,z,.045,.4);cyl(meter,bulb,-1.55,.56,z,.23,.46);mesh(meter,new T.SphereGeometry(.23,16,12),bulb,-1.55,.79,z);
  resistor(meter,i===4?2:2.35,z);
 });
 for(let i=0;i<5;i++)resistor(meter,-2.8+i*1.4,-5.7);
 jumper(meter,0xffffff,0,-4,2,-1);jumper(meter,0x3263bd,.6,1,.7,-2);jumper(meter,0xf1a52c,-1,6,-1,-4);
 // Link each exposed part to a close-up and its function.
 const targets=[
  [rf,1,-3,'Upper transistor','One of two 2N3904 stages that amplify the carrier before detection.'],
  [rf,-.4,2.25,'Lower transistor','The other common-emitter stage. TP2 is the second collector.'],
  [rf,0,5.9,'RF gain','Controls the fraction of the input signal reaching the first stage.'],
  [rf,1.5,3,'Detector','A 1N4148 charges the envelope capacitor near the carrier peaks.'],
  [audio,-.9,0,'LM386','The eight-pin power amplifier supplies the current the speaker needs.'],
  [audio,0,3,'Volume','Controls the recovered audio level going into the LM386.'],
  [audio,1,-3,'Electrolytic capacitor','The audio board uses polarised capacitors for coupling and bypassing.'],
  [meter,.1,-2.35,'LM339','Four comparators drive the four indicator LEDs.'],
  [meter,.1,2,'LM358','Buffers LEVEL and amplifies the difference from the reference.'],
  [meter,-1.55,-2,'Indicator bank','Four thresholds turn a voltage into a visible signal reading. The animation is illustrative.'],
  [meter,-1.55,5,'Reference LED','Supplies a reference voltage and indicates power.'],
  [meter,0,5.9,'Zero adjustment','Sets the meter baseline with no station tuned in.']
 ];
 const parts=document.createElement('div');parts.className='focus-parts';$('.legend').after(parts);
 let focus=null;
 function inspect(item){
  focus=item;goal=1.94;turn=0;from=performance.now();
  $('.legend').innerHTML='<b>'+item[3]+'</b>'+item[4];
  [...parts.children].forEach(b=>b.setAttribute('aria-pressed',b.title===item[4]));redraw();
 }
 const leads=group(bench);
 jumper(leads,0x13906f,-9,7,0,4,4);jumper(leads,0x274fc9,0,4,9,7,3);jumper(leads,0xeace35,-9,6,9,6,6);
 jumper(leads,black,-8,7,1,4,2.6);jumper(leads,black,1,4,10,7,2);
 cyl(leads,0xedeef1,6,0,9,.48,14,'z');
 for(const x of [3,6])cyl(leads,copper,x,0,9,.51,x===3?.45:2,'z');
 box(leads,silver,12,.4,9,1.9,1,1.8);cyl(leads,0xa4874f,12,1.12,9,.26,.46);
 cyl(leads,black,-6,.5,-8,2,1);cyl(leads,0x353637,-6,1,-8,1.78,.1);cyl(leads,black,-6,1.15,-8,.56,.28);
 for(const a of [-1,1])jumper(leads,a===1?black:0xf3e6d1,-6+a*.4,-7,-1+a*.3,-3,1.3);
 box(leads,black,1,0,-8,6.4,1.5,4.5);box(leads,black,17,-.4,-4,5.4,.6,6.5);
 for(let j=0;j<3;j++)cyl(leads,0x3276ad,15.45+j*1.55,.52,-4,.73,5.5,'x');
 jumper(leads,0xc62c28,1,-7,0,-3,2.2);jumper(leads,black,2,-7,1,-3,2.4);
 jumper(leads,0xca3020,16,-2,10,6,3);jumper(leads,black,17,-2,9,6,3);
 wire(leads,copper,.033,[3,.25,9],[5,1,8.7],[8,1,7],[8,0,6]);
 wire(leads,copper,.033,[3.3,.25,9],[5,.9,8.5],[8,.7,7],[8.3,0,6]);
 for(const j of [-1,1])wire(leads,copper,.033,[6+j,.3,9],[8,1,10+j*.3],[12+j*.65,.4,9]);
 for(const b of boardsForLighting())b.traverse(m=>{if(m.isMesh){m.castShadow=m.position.y>.05;m.receiveShadow=true}});
 function boardsForLighting(){return [rf,audio,meter,leads]}
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const key=new T.DirectionalLight(0xfff5df,1.95);key.position.set(-16,25,10);key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.1,far:75});key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.035;scene.add(key);
 scene.add(new T.HemisphereLight(0xf4f8ff,0x998274,1.27));
 for(const [x,y,z,c,k] of [[7,6,-8,0xc6dfff,3],[6,0,9,0xffd6c3,.9]]){
  const light=new T.DirectionalLight(c,k);light.position.set(x,y,z);scene.add(light);
 }
 host.replaceChildren(canvas);
 renderer.setPixelRatio(Math.min(2,devicePixelRatio));
 canvas.setAttribute('aria-label','Interactive radio model. Drag to orbit or use the rotation buttons. Scroll to zoom.');
 let yaw=-.62,pitch=.32,zoom=1,goal=1,frame=0,visible=true,from=0,turn=0,drag;
 const boards=[null,null,rf,audio,meter],reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function redraw(){if(visible&&!frame)frame=requestAnimationFrame(draw)}
 function draw(t){
  frame=0;
  const progress=reduce.matches?1:Math.min(1,Math.max(0,(t-from)/650)),ease=(1-progress)**3;
  const angle=yaw+turn*ease;
  zoom+=reduce.matches?goal-zoom:(goal-zoom)*.23;
  const ratio=host.clientWidth/host.clientHeight;
  const size=Math.max([28,24,18,12,18][active],[32,42,13,11,13][active]/ratio)/(zoom*(1-ease*.16));
  cam.left=-size*ratio/2;cam.right=-cam.left;cam.top=size/2;cam.bottom=-cam.top;cam.updateProjectionMatrix();
  cam.position.set(75*Math.sin(angle)*Math.cos(pitch),75*Math.sin(pitch),75*Math.cos(angle)*Math.cos(pitch));const tx=(focus?.[1]||0)*(1-ease),tz=(focus?.[2]||0)*(1-ease);
  cam.position.x+=tx;cam.position.z+=tz;cam.lookAt(tx,0,tz);
  for(const b of boards.slice(2))b.position.y=active===1?(b.userData.view-3)*ease*6:0;
  if(active===4||active===1)lamps.forEach((m,i)=>m.emissiveIntensity=reduce.matches||i===4||i<2.6+1.6*Math.sin(t*.003)?1.6:.07);
  renderer.render(scene,cam);
  if(progress<1||Math.abs(zoom-goal)>.001)redraw();
 }
 new ResizeObserver(()=>{renderer.setSize(host.clientWidth,host.clientHeight,false);redraw()}).observe(host);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;redraw()}).observe(host);
 setInterval(()=>{if(!reduce.matches&&(active===4||active===1))redraw()},200);
 change=n=>{
  focus=null;parts.replaceChildren();
  targets.filter(a=>a[0]===boards[n]).forEach(item=>{
   const b=document.createElement('button');b.title=item[4];b.textContent=item[3];b.onclick=()=>inspect(item);parts.append(b);
  });
  shell.visible=n===0;bench.visible=n!==0;leads.visible=n===1;
  boards.slice(2).forEach(b=>b.visible=n===1||b===boards[n]);
  bench.position.x=n===1?-2:-(boards[n]?.position.x||0);
  yaw=n===0?-.66:n===1?-.08:.35;pitch=n===0?.34:n===1?1.22:1.03;
  zoom=goal=1;from=performance.now();turn=-.42;redraw();
 };
 spin=d=>{yaw+=d*.45;turn=-d*.45;from=performance.now();redraw()};reset=()=>choose(active);
 canvas.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();goal=T.MathUtils.clamp(goal*Math.exp(-e.deltaY*.001),.62,3);redraw()};
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.009,-1.45,1.55);redraw()};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  if(!drag)return;
  const click=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6;drag=null;if(!click)return;
  const r=canvas.getBoundingClientRect(),ray=new T.Raycaster();
  ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},cam);
  if(active===1){const hit=ray.intersectObjects(boards.slice(2),true)[0];if(hit){let g=hit.object;while(!g.userData.view)g=g.parent;choose(g.userData.view)}}
  else if(active===0)choose(1);
  else{
   const hit=ray.intersectObject(boards[active],true)[0];
   if(hit){
    const near=targets.filter(a=>a[0]===boards[active]).map(a=>[a,Math.hypot(hit.point.x-a[1],hit.point.z-a[2])]).sort((a,b)=>a[1]-b[1])[0];
    if(near&&near[1]<1.4){inspect(near[0]);return}
   }
   choose(active);
  }
 };
}
})();

