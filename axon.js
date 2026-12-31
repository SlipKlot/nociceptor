window.fly20=function(canvas,route,cb){
 const T=THREE,R=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance'}),C=new T.PerspectiveCamera(63,.56,.08,340),S=new T.Scene(),pi=Math.PI;
 let seed=425+route*104,rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 let tex=[],keys={},dead=false,paused=false,last=performance.now(),t=0,x=0,target=0,score=0,frame,stage=-1,hit=false,held,wide,height,range;
 const group=(parent)=>{let g=new T.Group;parent.add(g);return g},ship=group(S),terrain=[group(S),group(S),group(S)],gate=group(S);
 function paint(w,h,f){let c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);let a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;tex.push(a);return a}
 function add(p,geom,mat,x,y,z){let o=new T.Mesh(geom,mat);o.position.set(x,y,z);p.add(o);return o}
 const basic=color=>new T.MeshBasicMaterial({color}),lit=color=>new T.MeshPhongMaterial({color,shininess:32,specular:0x7991a5}),cube=new T.BoxGeometry,ball=new T.SphereGeometry(1,20,16);
 function box(p,m,a,b,c,u,v,w){let o=add(p,cube,m,a,b,c);o.scale.set(u,v,w);return o}

 // Prebaked fractal cloud banks and high-altitude haze; no per-frame noise shaders.
 const mistTex=paint(256,256,(q,w,h)=>{let d=q.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){let k=255*rand();d.data.set([k,k,k,255],i)}q.putImageData(d,0,0)});
 let sky=[0,1,2].map(i=>paint(512,896,(q,w,h)=>{
  let f=q.createLinearGradient(0,0,0,h);
  let colors=i===1?['#010411','#171635','#292146','#040719']:i?['#190f38','#864362','#ffb478','#56303b']:['#071926','#1c4254','#ffb97c','#203552'];
  [0,.24,.47,.9].forEach((v,j)=>f.addColorStop(v,colors[j]));q.fillStyle=f;q.fillRect(0,0,w,h);
  q.save();q.globalCompositeOperation='overlay';
  for(let d=8;d<=256;d*=2){q.globalAlpha=.74*Math.pow(8/d,.35);q.drawImage(mistTex.image,0,0,d,d,0,0,w,h*.7)}q.restore();
  if(i===1){for(let j=0;j<1300;j++){q.fillStyle='rgba(204,241,255,'+rand()+')';q.fillRect(w*rand(),h*rand(),1,1)}return}
  let b=i?154:348;
  q.globalCompositeOperation='lighter';
  for(let a=0;a<13;a++){q.fillStyle='rgba(255,190,110,'+rand()*.045+')';let z=rand()*w*2-w;q.beginPath();q.moveTo(b,285);q.lineTo(z,0);q.lineTo(z+rand()*180,0);q.fill()}
  let sun=q.createRadialGradient(b,285,0,b,285,286);
  for(let [k,col] of [[0,'#ffffe7'],[.059,'#fff2cf'],[.062,'#ffdd8de0'],[.19,'#ffbb6185'],[1,'#f04f1800']])sun.addColorStop(k,col);
  q.fillStyle=sun;q.fillRect(0,0,w,h);
 }));
 const pane=paint(256,512,(q,w,h)=>{
 let f=q.createLinearGradient(0,0,0,h);['#183e57','#5a6066','#1e3c50','#081925'].forEach((v,i)=>f.addColorStop(i/3,v));q.fillStyle=f;q.fillRect(0,0,w,h);
 for(let j=0;j<56;j++)for(let i=0;i<16;i++){let x=i*16,y=j*9;q.fillStyle=rand()<.15?'#ffbe7e':rand()<.45?'#88ceef44':'#02102677';q.fillRect(x,y,14,6);q.fillStyle='#000a18aa';q.fillRect(x,y+6,16,2)}
 for(let i=0;i<5;i++){q.fillStyle='#142334';q.fillRect(64*i-6,0,12,h);q.fillStyle='#a69782';q.fillRect(64*i-1,0,2,h)}
 for(let i=0;i<4;i++){q.fillStyle='#070c1d';q.fillRect(0,126*i,256,9);q.fillStyle='#ffd495';q.fillRect(0,126*i,256,2)}
 });
 let glass=new T.MeshBasicMaterial({map:pane}),trim=basic('#ffbc6b');
 const bloom=paint(128,128,q=>{let g=q.createRadialGradient(64,64,0,64,64,64);for(let [p,v] of [[0,1],[.13,.68],[.37,.22],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+v+')');q.fillStyle=g;q.fillRect(0,0,128,128)});
 function glow(p,x,y,z,w,h,col,alpha=1){
  let o=new T.Sprite(new T.SpriteMaterial({map:bloom,color:col,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:alpha}));o.scale.set(w,h,1);o.position.set(x,y,z);p.add(o);return o
 }
  for(let s of [-1,1]){
 for(let i=0;i<40;i++){let h=5+rand()*34,w=4+rand()*7,z=7-i*9,a=s*(7+w/2+rand()*5);
 box(terrain[0],glass,a,h/2-4,z,w,h,8);
 if(i%2===0){box(terrain[0],trim,a,h-3,z,.055,2,.055);glow(terrain[0],a,h-1.9,z,.75,.75,'#ff5430')}
 box(terrain[0],trim,a-s*w/2,h/2-4,z+4,.095,h,.095)}
 let vertices=[],colors=[],prev;
 for(let i=0;i<=88;i++){
 let row=[],a=6+Math.sin(i*.32)*1.55+rand()*1.3;
 for(let j=0;j<9;j++)row.push([s*(a+j*.87+rand()*1.7),j===0?-6:j*3.45-4+rand()*2.8,8-i*4+rand()]);
 if(prev)for(let j=0;j<8;j++){let color=new T.Color().setHSL(.023+rand()*.04,.48,.19+.035*j+.045*rand()+(s>0?.09:0));for(let v of [row[j],prev[j],row[j+1],prev[j+1],row[j+1],prev[j]]){vertices.push(...v);colors.push(color.r,color.g,color.b)}}
 prev=row}
 let rock=new T.BufferGeometry;rock.setAttribute('position',new T.Float32BufferAttribute(vertices,3));rock.setAttribute('color',new T.Float32BufferAttribute(colors,3));rock.computeVertexNormals();
 add(terrain[2],rock,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}),0,0,0)
 }
 for(let j of [0,2]){
 let water=paint(256,512,q=>{let f=q.createLinearGradient(0,0,256,0);f.addColorStop(0,'#07172f');f.addColorStop(.48,'#173d4f');f.addColorStop(.58,'#fec595');f.addColorStop(.75,'#154859');f.addColorStop(1,'#10182c');q.fillStyle=f;q.fillRect(0,0,256,512);for(let n=0;n<4000;n++){q.fillStyle=rand()<.5?'#ffe6bf44':'#12315266';q.fillRect(rand()*256,rand()*512,rand()*11,1);if(n<800){q.fillStyle='#ffe2b294';q.fillRect(138+(rand()-.5)*36,rand()*512,rand()*12,1)}}});water.wrapT=T.RepeatWrapping;water.repeat.y=22;
 add(terrain[j],new T.PlaneGeometry(32,390),new T.MeshPhongMaterial({map:water,bumpMap:water,bumpScale:.023,specular:0x775945}),0,-3.5,-180).rotation.x=-pi/2;
 
 // Arches are assembled as destructible segments after combat resources load.
 
 }
 const pigment40=[['#529879','#246088','#112954'],['#ba6938','#5c2928','#241c33'],['#b58adc','#6c4798','#321a50'],['#b4e4ff','#578fc1','#153759'],['#cc5942','#491939','#120b20'],['#77e7ff','#1a88b9','#021c4d'],['#ff9834','#ac3520','#310f18']][route];const planet=add(terrain[1],new T.SphereGeometry(51,64,48),new T.MeshPhongMaterial({map:paint(768,384,q=>{for(let i=0;i<768;i++)for(let j=0;j<384;j++){let u=i*.026,b=j*.05+Math.sin(u)+Math.cos(i*.009+j*.013)*4,k=Math.sin(b)+Math.cos(b*2+u)+Math.sin(u*2.7+b*1.2)+rand()*.5;q.fillStyle=k>2.1?'#cedbe7':k>.64?pigment40[0]:k>-.4?pigment40[1]:pigment40[2];q.fillRect(i,j,1,1)}})}),25,37,-184);
 let belt=add(terrain[1],new T.RingGeometry(62,71,96),new T.MeshBasicMaterial({side:T.DoubleSide,color:0xfce6ba,transparent:true,opacity:.24}),25,37,-184);belt.rotation.set(1.27,0,.3,'ZXY');
 let pts=[];for(let i=0;i<2600;i++)pts.push(rand()*140-70,rand()*140-70,-rand()*320);
 terrain[1].add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),new T.PointsMaterial({color:'#ecffff',size:.11})));
 const sun=new T.DirectionalLight(0xffedda,2.6);sun.position.set(-14,18,-9);S.add(sun,new T.HemisphereLight(0xeefaff,0x614d69,1.28));
 const rim=new T.DirectionalLight(0x83c8ff,1.3);rim.position.set(4,2,5);S.add(rim);
 const white=lit('#dce9f0'),dark=lit('#243451'),mint=basic('#68ffef'),amber=basic('#ff8e30');
const jets=[],panels=[],trail=basic('#83dcff'),metal=(color,m=.48,r=.35)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r,side:T.DoubleSide});
const hull=metal('#a9beca'),edge=metal('#f4f5e9',.28),navy=metal('#223143'),steel=metal('#647485',.65),copper=metal('#e56b23',.22),glass24=metal('#16435d',.4,.13);
ship.scale.setScalar(1.04);
function skin24(parent,rows,material){
 const a=[],idx=[],n=16;
 rows.forEach(([z,y,w,h],i)=>{for(let j=0;j<n;j++){
 let v=j*2*pi/n;a.push(Math.cos(v)*w,y+h*Math.sin(v),z);
 if(i){let l=n*(i-1)+j,b=n*(i-1)+(j+1)%n;idx.push(l,b,l+n,b,b+n,l+n)}
 }});
 const geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setIndex(idx);geo.computeVertexNormals();return add(parent,geo,material,0,0,0)
}
skin24(ship,[[-2.18,0,.012,.01],[-1.22,.03,.215,.19],[-.55,.04,.38,.24],[.3,.015,.5,.25],[1.23,.01,.23,.14],[1.48,0,.03,.03]],hull);
const pod=group(ship);
add(pod,ball,navy,0,.23,-.59).scale.set(.246,.225,.75);
add(pod,ball,glass24,0,.268,-.61).scale.set(.222,.211,.69);
for(let i of [-1,1])add(pod,new T.TorusGeometry(.202,.014,6,26),edge,0,.247,-.6+.28*i);
box(pod,mint,0,.475,-.59,.028,.017,.39);
const signal24=glow(pod,0,.26,.21,.88,.82,'#75eeff');signal24.visible=false;
add(pod,ball,steel,0,.16,-.58).scale.set(.242,.207,.67);
for(let j of [-1,1]){
 box(pod,copper,j*.211,.188,-.58,.047,.075,.76);
 box(pod,mint,j*.239,.19,-.54,.015,.025,.38);
 add(pod,new T.TorusGeometry(.19,.026,8,24),steel,0,.21,-.57+j*.43)
}
add(pod,ball,mint,0,.21,.124).scale.set(.129,.116,.064);
const flames=[];
function blade(g,pts,mat,y){
 let sh=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,z)));
 let p=add(g,new T.ExtrudeGeometry(sh,{depth:.028,bevelThickness:.009,bevelSize:.009,bevelSegments:1}),mat,0,y,0);p.rotation.x=pi/2;return p
}
const guns44=[],ion44=basic(0x74f9ff),aero44=metal(0x32658d,.58,.26),black44=metal(0x0b1627,.34),ceramic44=metal(0xf2ece1,.23);
const ring44=(p,x,y,z,r,w,m)=>add(p,new T.TorusGeometry(r,w,6,30),m,x,y,z);
const plate44=(p,m,x,y,z,rx,ry,rz)=>{const o=add(p,ball,m,x,y,z);o.scale.set(rx,ry,rz);return o};
for(let s of [-1,1]){
 const g=group(ship);g.scale.x=s;panels.push(g);
 // Split swept wings and raised counter-rotating vertical stabilizers
 blade(g,[[.19,-1.44],[1.85,.25],[2.02,1.21],[1.53,.95],[1.30,.51],[.89,.30],[.64,1.17],[.25,.89]],black44,.034);
 blade(g,[[.31,-1.08],[1.83,.28],[1.94,.94],[1.43,.52],[.77,-.08],[.55,.89]],aero44,.087);
 blade(g,[[.54,-.70],[1.73,.29],[1.83,.66],[1.10,.25],[.86,.21]],ceramic44,.11);
 blade(g,[[1.09,.09],[1.77,.51],[1.73,.60],[1.10,.18]],copper,.126);
 blade(g,[[.89,.23],[1.48,.53],[1.90,1.02],[1.48,.71]],ion44,.097);
 blade(g,[[1.78,.29],[1.90,.41],[2.04,1.23],[1.90,1.08]],steel,.132);
 const spar=group(g);spar.position.set(.57,.08,.17);spar.rotation.z=-.66;
 blade(spar,[[0,-.42],[.49,.18],[.76,1.23],[.43,1.04],[0,.78]],navy,.015);
 blade(spar,[[.07,-.14],[.42,.25],[.63,.97],[.49,.92],[.24,.48]],hull,.064);
 blade(spar,[[.11,.13],[.22,.22],[.48,.92],[.39,.86]],mint,.087);
 blade(spar,[[.44,.39],[.61,.56],[.72,1.15],[.62,1]],copper,.083);
 const gun=group(g);gun.position.set(1.09,.155,.1);guns44.push(gun);
 skin24(gun,[[-.97,0,.05,.055],[-.66,0,.108,.103],[.17,0,.12,.125],[.55,0,.082,.097],[.67,0,.035,.053]],navy);
 for(let i=0;i<3;i++)ring44(gun,0,0,-.67+.104*i,.10+i*.005,.014,i===1?ion44:steel);
 plate44(gun,ion44,0,0,.655,.045,.043,.05);glow(gun,0,0,.69,.42,.28,'#3aeaff');
 const nac=group(g);nac.position.x=.412;
 skin24(nac,[[-1.08,.012,.03,.02],[-.47,.04,.215,.17],[.34,.03,.298,.26],[.93,.015,.266,.253],[1.23,0,.228,.214]],hull);
 for(let i=0;i<6;i++)ring44(nac,0,0,.98+i*.066,.258-i*.008,.026,i===2?copper:navy);
 for(let i=0;i<5;i++)box(nac,navy,0,.279-i*.002,.28+.08*i,.158,.02,.048);
 ring44(nac,0,0,1.33,.181,.016,ion44);
 for(let i=0;i<10;i++){
  const a=i*pi*.2;
  box(nac,steel,.225*Math.cos(a),.225*Math.sin(a),1.22,.031,.082,.262).rotation.z=a;
 }
 plate44(nac,trail,0,0,1.31,.132,.132,.09);
 jets.push(glow(nac,0,0,1.43,.74,.74,'#39ccff'));glow(nac,0,0,1.45,1.48,.058,'#8cfaff');
 glow(g,2.01,.09,1.19,.39,.39,s>0?'#38ffbb':'#ff4530');
 for(let i=0;i<12;i++)flames.push([glow(nac,0,0,1.37,.28,.26,i<5?'#ffffff':'#60caff'),i]);
}
skin24(ship,[[.05,.20,.064,.05],[.44,.225,.167,.113],[.91,.218,.14,.099],[1.45,.114,.062,.046]],navy);
for(let j=0;j<7;j++)box(ship,j%3?steel:ion44,0,.328-.007*j,.44+.075*j,.19-j*.01,.024,.035);

const fog24=add(ship,new T.BoxGeometry(4.6,4.6,2.6),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{u:{value:0},alpha:{value:0}},vertexShader:`
varying vec3 pos,eye;
void main(){pos=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 pos,eye;uniform float u,alpha;
void main(){vec3 d=normalize(pos-eye);float a=0.;
for(int i=0;i<18;i++){vec3 p=pos+d*(float(i)*.162);float z=p.z+1.18;float r=length(p.xy)-z*.87+.045*sin(9.*p.x+16.*p.z-u*12.)*sin(12.*p.y+u*6.);
a+=exp(-r*r*30.)*smoothstep(.46,1.32,z)*(1.-smoothstep(1.35,2.32,z));}
gl_FragColor=vec4(.83,.94,1.,min(.52,a*.164)*alpha);}`}),0,0,.25);
let crash=-1,base=0;
const shards=[],plume=[];
for(let i=0;i<42;i++){
 let d=rand()*.1+.018;shards.push([box(S,i%3?steel:copper,0,0,0,d,d*.38,d*2.2),rand()*6-3,rand()*4-1,rand()*3-2]);
 shards[i][0].visible=false
}
const smokeTex=paint(128,128,(c)=>{for(let i=0;i<94;i++){let x=38+rand()*52,y=38+rand()*52,q=c.createRadialGradient(x,y,0,x,y,30);q.addColorStop(0,'#ffffff63');q.addColorStop(1,'#ffffff00');c.fillStyle=q;c.fillRect(0,0,128,128)}});
for(let i=0;i<58;i++){let o=glow(S,0,0,0,1,1,'#ff7321');o.visible=false;if(i%3===0){o.material.map=smokeTex;o.material.blending=T.NormalBlending}plume.push([o,rand(),rand()-.5,rand()-.5])}
const burst24=glow(S,0,0,0,1,1,'#ffbc59');burst24.visible=false;
function eject24(){
 if(crash>=0)return;enemyFx51.visible=false;canvas.parentNode.querySelectorAll('[data-go=skip],#exitAir47,[data-go=pause]').forEach(el=>el.hidden=true);crash=0;paused=false;base=ship.position.x;
 rocket.visible=false;alarm.style.opacity=0;warn.textContent='';leaks.visible=false;
 canvas.style.filter='';for(let o of [hunter,gate,bolt,halo,laser,sparks,fog24])o.visible=false;
 for(let id of ['fireIH','ejectIH','rocket48'])document.getElementById(id).style.visibility='hidden';
 document.getElementById('meterIH').textContent='AXON / SOS';
}
function motion24(dt){
 if(crash<0){
 fog24.visible=stage!==1;fog24.material.uniforms.u.value=t;fog24.material.uniforms.alpha.value=Math.min(1,Math.abs(x-target)*2+.95*Math.pow(Math.cos(t*pi/4),8));
 ship.rotation.x=.042*Math.sin(3*t)+(targetY-y48)*.22;ship.position.y=y48+.055*Math.sin(4*t);
 for(let [o,i] of flames){let f=(i/12+t*1.8)%1;o.position.z=1.36+f*1.68;o.position.y=.016*Math.sin(26*t+i);o.scale.setScalar(.12+.32*(1-f));o.material.opacity=(1-f)*.94}
 return
 }
 crash+=dt;const a=crash,b=Math.max(0,a-.68),v=Math.max(0,a-1.22);
 document.getElementById('place20').textContent=a<.68?'АВАРИЯ':a<1.22?'КАТАПУЛЬТА':'КАПСУЛА';
 document.getElementById('tip20').textContent=a<1.22?'Аварийное отделение кабины':'Спуск на поверхность';
 if(a>=.68&&pod.parent===ship)S.attach(pod);
 ship.rotation.z+=dt*(.47+v);ship.position.set(base,-.5*a*a,-a*.84);
 if(b>0){pod.position.set(base+.56*Math.sin(b*1.9),.2+3.8*b-1.14*b*b,-.55+b*.9);pod.rotation.set(-.45-.52*Math.sin(b*2),.7*b,.91*Math.sin(b*3));signal24.visible=true;signal24.material.opacity=.7+.3*Math.cos(a*24)}
 panels.forEach((g,i)=>{g.position.x=(i?1:-1)*v*2.46;g.rotation.y=v*(i?2:-2);g.rotation.x=v*3});
 const p=ship.position;
 for(let [o,l,m,n] of shards){o.visible=v>0;o.position.set(base+l*v,-.7+m*v-1.7*v*v,-1+n*v);o.rotation.set(v*12,l*v,v*7)}
 burst24.renderOrder=12;burst24.visible=v>0;burst24.position.copy(p);burst24.scale.set(11,6,1);burst24.material.opacity=Math.exp(-v*4);
 plume.forEach(([o,k,l,m],i)=>{let f=(a*1.21+k)%1,d=v>0?2.65:.79;o.visible=true;o.position.set(p.x+l*d*f,p.y+f*(2+m*d),p.z+1+f*2);o.material.color.set(i%3===0?'#463945':f<.35?'#ffdc78':'#ff4510');o.scale.setScalar((i%3===0?1.12:.68)*d*(.38+f));o.material.opacity=(1-f)*(i%3===0?.17:1);o.material.rotation=k*9+a});
 C.position.set(base+Math.sin(a*1.33)*3.4,2.35+b*.72,9-1.55*b);C.lookAt(base,.4+Math.min(1,b*.58)*pod.position.y,0)
}
 add(gate,new T.TorusGeometry(1.55,.074,9,60),mint,0,0,0);
 for(let i=0;i<8;i++)box(gate,white,1.72*Math.cos(i*pi/4),1.72*Math.sin(i*pi/4),0,.22,.07,.14).rotation.z=i*pi/4;
 let beacon=add(gate,new T.TorusGeometry(1.9,.023,6,54),mint,0,0,0);
 const clean=[];
 function on(o,n,f){o.addEventListener(n,f);clean.push(()=>o.removeEventListener(n,f))}
 canvas.style.touchAction='none';

 let queuedFire=false,targetY=0,y48=0,mouseFire=false,tapShot=false,launch48=false;
 const cursor=new T.Vector2(),ray=new T.Raycaster();
 function steer(e){
  let b=canvas.getBoundingClientRect(),a=(e.clientX-b.left)/b.width-.5,h=(e.clientY-b.top)/b.height;
  if(e.pointerType==='mouse'){cursor.set(2*a,1-2*h);return}
  target=T.MathUtils.clamp(a*3,-1,1);targetY=T.MathUtils.clamp((.65-h)*6,-1.78,1.92)
 }
 on(canvas,'contextmenu',e=>e.preventDefault());
 on(canvas,'pointerdown',e=>{
  if(paused||crash>=0)return;
  steer(e);
  if(e.pointerType==='mouse'){
   if(e.button===2){launch48=true;return}
   if(e.button!==0)return;
   mouseFire=true;tapShot=true;canvas.setPointerCapture(e.pointerId)
  }else{held=e.pointerId;canvas.setPointerCapture(held)}
 });
 on(canvas,'pointermove',e=>{if(e.pointerType==='mouse'&&mouseFire){if(e.button===2&&(e.buttons&2))launch48=true;if(!(e.buttons&1))mouseFire=false}if(held===e.pointerId||e.pointerType==='mouse')steer(e)});
 on(window,'mousedown',e=>{if(e.target===canvas&&e.button===2&&!paused&&crash<0)launch48=true});
 on(window,'mouseup',e=>{if(e.button===0)mouseFire=false});
 for(const evt of ['pointerup','lostpointercapture','pointercancel'])on(canvas,evt,e=>{
  if(e.pointerType==='mouse')mouseFire=false;
  if(held===e.pointerId)held=null
 });
 function stop48(){queuedFire=false;held=null;keys={};trigger=null;mouseFire=tapShot=launch48=false}
 on(window,'keydown',e=>{if(paused||crash>=0)return;
  if(['Space','ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyR'].includes(e.code))e.preventDefault();
  keys[e.code]=1;if(e.code==='KeyR'&&!e.repeat)launch48=true
 });
 on(window,'keyup',e=>{keys[e.code]=0});on(window,'blur',stop48);
  let dprIH=Math.min(1.45,devicePixelRatio||1),slowIH=0; function resize(){wide=canvas.clientWidth||360;height=canvas.clientHeight||640;R.setPixelRatio(dprIH);R.setSize(wide,height,false);C.aspect=wide/height;C.fov=Math.max(63,2*Math.atan(.31/C.aspect)*180/pi);C.updateProjectionMatrix();range=Math.min(3.7,Math.tan(C.fov*pi/360)*C.aspect*9*.72)}

const hunter=group(S),shell=new T.MeshPhysicalMaterial({color:0x482457,metalness:.37,roughness:.29,clearcoat:1}),pearl=metal(0xf2b986,.36,.28),flare=basic(0xff4220);
const wings=[],sacs=[],tendrils44=[],hot44=basic(0xff325d),gill44=metal(0x991c4a,.17),eye44=basic(0xffda66);
hunter.scale.setScalar(1.22);
plate44(hunter,shell,0,0,0,.66,.78,.87);
for(const side of [-1,1]){
 const wing=group(hunter);wings.push(wing);wing.scale.x=side;
 for(let n=0;n<5;n++){
  const fork=group(wing);fork.position.set(.32,.29-n*.144,-.28);fork.rotation.z=.3-n*.29;fork.scale.set(1-.082*n,1-.045*n,1);
  const hook=new T.Shape();hook.moveTo(0,0);hook.bezierCurveTo(.33,.54,1.6,.18,2.33,.87);hook.bezierCurveTo(1.39,-.31,.54,.18,0,-.25);hook.closePath();
  add(fork,new T.ExtrudeGeometry(hook,{depth:.08,bevelEnabled:true,bevelThickness:.034,bevelSize:.018,bevelSegments:2,curveSegments:14}),n%2?gill44:shell,0,0,0);
  const line=new T.CatmullRomCurve3([new T.Vector3(.16,.01,.17),new T.Vector3(.65,.19,.17),new T.Vector3(1.56,.37,.16),new T.Vector3(2.29,.84,.13)]);
  add(fork,new T.TubeGeometry(line,16,.021,5),n%2?hot44:pearl,0,0,0);
  plate44(fork,pearl,.51,.12,.19,.31,.104,.075).rotation.z=.18;
  plate44(fork,hot44,.59,.117,.259,.176,.036,.03).rotation.z=.18;
 }
 for(let n=0;n<4;n++){
  const spine=plate44(wing,n%2?pearl:gill44,.48+.085*n,.45-.23*n,.44,.155,.39,.19);
  spine.rotation.z=-.52;
 }
 const jaw=new T.CatmullRomCurve3([new T.Vector3(.48,.21,.38),new T.Vector3(.65,-.34,.52),new T.Vector3(.55,-.73,.81),new T.Vector3(.22,-.91,1.02)]);
 add(wing,new T.TubeGeometry(jaw,20,.057,6),pearl,0,0,0);
 for(let n=0;n<2;n++){
  let parent=hunter;
  for(let j=0;j<8;j++){
   const p=group(parent);p.position.set(j?0:side*(.16+.22*n),j?-.143:-.57,j?0:.24);
   plate44(p,j%2?gill44:shell,0,-.067,0,.076-.006*j,.105,.069-.006*j);
   if(j===7)plate44(p,hot44,0,-.14,0,.042,.081,.047);
   parent=p;tendrils44.push({p,j,n,side})
  }
 }
}
for(let j=0;j<3;j++){
 const a=2*pi*j/3,px=.328*Math.sin(a),py=.328*Math.cos(a);
 const sac=group(hunter);sac.position.set(px,py,.836);sacs.push(sac);
 plate44(sac,shell,0,0,0,.235,.218,.208);ring44(sac,0,0,.164,.131,.026,pearl);
 plate44(sac,eye44,0,0,.195,.107,.11,.116);plate44(sac,gill44,0,0,.303,.022,.078,.025);
 glow(sac,0,0,.33,.77,.78,'#ff6046',.65);
}
glow(hunter,0,0,1.29,2.53,.064,'#ff7554',.57);

 let sparks=group(S);
 for(let i=0;i<12;i++)add(sparks,ball,i%2?amber:mint,Math.cos(i*pi/6),Math.sin(i*pi/6),0).scale.setScalar(.065);
 let bolt=add(S,ball,flare,0,0,0);bolt.scale.set(.235,.235,.48);
 const halo=add(S,new T.TorusGeometry(.42,.04,6,32),flare,0,0,0);
const laser=group(S),pulses44=[],up=new T.Vector3(0,1,0),path44=new T.Vector3(),dest44=new T.Vector3();
let born44=-10,confirmed44=true;
const blast44=glow(laser,0,0,0,2.9,2.9,'#fffebe'),flare44=glow(laser,0,0,0,6,.18,'#ff9856');
const spark44=[];
for(let j=0;j<13;j++){
 let o=add(laser,new T.CylinderGeometry(.015,.03,.6,4),j%2?amber:eye44,0,0,0);o.rotation.z=j*2.4; spark44.push(o)
}
for(let i=0;i<2;i++){
 const head=group(laser),tube=group(laser),hot=glow(laser,0,0,0,.97,.9,'#56dcff'),star=glow(laser,0,0,0,1.4,.085,'#f9ffff');
 const vapor=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false});
 for(const [rad,mat] of [[.026,basic(0xffffff)],[.062,vapor(0x00ddff,.72)],[.125,vapor(0x1480ff,.26)]]){
  add(tube,new T.CylinderGeometry(rad,rad*.37,1,8),mat,0,0,0);
 }
 glow(head,0,0,0,.69,.69,'#51eeff',.88);
 const tail=add(laser,new T.CylinderGeometry(.025,.009,1,5),vapor(0x47cfff,.36),0,0,0);
 pulses44.push({head,tube,tail,hot,star,source:new T.Vector3()});
}
function salvo44(){
 const elapsed=t-born44;
 hunter.visible=shellHp>0;
 const live=elapsed<.33;
 laser.visible=live||pulse>0;
 for(const {p,j,n,side} of tendrils44)p.rotation.z=side*((j===0?.16+n*.28:0)+Math.sin(4.5*t-j*.57+n*1.44)*.19);
 shell.emissive.setHex(pulse>0?0x893112:0x12031b);
 if(!laser.visible)return;
 if(!miss48){dest44.copy(hunter.position);dest44.z+=.9}
 for(const [i,o] of pulses44.entries()){
  const age=elapsed-i*.046,f=T.MathUtils.clamp(age/.244,0,1);
  for(const v of [o.head,o.tube,o.tail])v.visible=f>0&&f<1;
  for(const v of [o.hot,o.star]){
   v.visible=age>=0&&age<.147;
   v.position.copy(o.source);v.material.opacity=Math.max(0,1-age/.147)
  }
  if(!o.head.visible)continue;
  path44.copy(dest44).sub(o.source);
  o.head.position.copy(o.source).addScaledVector(path44,f);
  const len=path44.length(),streak=Math.min(2.93,len*f);
  path44.normalize();
  for(const [v,h] of [[o.tube,streak],[o.tail,len*f]]){
   v.position.copy(o.head.position).addScaledVector(path44,-h*.5);
   v.scale.y=h;v.quaternion.setFromUnitVectors(up,path44);
  }
 }
 const scale=Math.max(0,pulse/.14);
 for(const o of [blast44,flare44]){o.position.copy(dest44);o.position.z+=.7;o.material.opacity=scale}
 for(let i=0;i<spark44.length;i++){
  const o=spark44[i],r=(2-scale)*.82;
  o.visible=scale>0;o.scale.y=scale;o.position.set(dest44.x-r*Math.sin(i*2.4),dest44.y+r*Math.cos(i*2.4),dest44.z+.8)
 }
}

 const [arm58,engine58,gun58,bay58]=cb.ship||[0,0,0,0],max58=3+arm58;
 let dmg58=0,money58=0,repair58=-10;
 let hp=max58,shellHp=6,nextBurst=2.5,launchAt=-10,lockX=0,lockY=0,lockStart=0,cool=0,pulse=0,flash=0,shatter=0,trigger=null;
 const motes=[];for(let i=0;i<320;i++)motes.push((rand()-.5)*32,(rand()-.5)*22,rand()*64-65);
 const dust=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(motes,3)),new T.PointsMaterial({color:'#ffdb9c',map:bloom,transparent:true,depthWrite:false,size:.25,blending:T.AdditiveBlending}));S.add(dust);
 glow(bolt,0,0,.45,1.9,1.9,'#ff4220');
 const fire=document.getElementById('fireIH'),meter=document.getElementById('meterIH');
 fire.hidden=false;
 fire.parentElement.classList.add('axonControls');
 fire.setAttribute('aria-label','Огонь');
 const hint=document.getElementById('tip20');
 if(cb.combat===false)hint.textContent='Мирный перелёт · огонь по курсу';
 else if(matchMedia('(pointer:coarse)').matches)hint.textContent='Ведите пальцем · удерживайте «Огонь»';
 on(fire,'pointerdown',e=>{
   if(paused||crash>=0||e.button!==0)return;
   e.preventDefault();trigger=e.pointerId;queuedFire=true;fire.setPointerCapture(trigger)
 });
 on(fire,'pointercancel',e=>{if(trigger===e.pointerId)queuedFire=false});
 for(const kind of ['lostpointercapture','pointerup','pointercancel'])on(fire,kind,e=>{if(trigger===e.pointerId)trigger=null});
 on(window,'blur',stop48);

 const alarm=document.getElementById('alarm48'),warn=document.getElementById('warn48'),btnRocket=document.getElementById('rocket48');
 on(btnRocket,'click',()=>{if(!paused&&crash<0)launch48=true});
 const names48=['СКАТ','КОРОНА','БАСТИОН'],capacity=[6,7,9],crown=group(hunter),claws=group(hunter);
 const teal=metal(0x136167),bronze=metal(0x904022),gold=basic(0xffc456);
 for(let i=0;i<10;i++){
  const g=group(crown);g.rotation.z=i*pi/5;
  add(g,new T.TorusGeometry(1.26,.11,7,8,.59),teal,0,0,0);
  add(g,new T.TorusGeometry(1.36,.035,6,8,.58),mint,0,0,0);
  plate44(g,teal,0,1.03,0,.21,.55,.27);
  add(g,new T.ConeGeometry(.105,.65,7),mint,0,1.72,.09);
 }
 for(let side of [-1,1]){
  const g=group(claws);g.scale.x=side;
  for(let i=0;i<5;i++){
   const a=plate44(g,bronze,.63+i*.16,.67-i*.3,0,.34,.76,.6);
   a.rotation.z=.52;
   plate44(g,gold,.62+i*.17,.68-i*.29,.59,.19,.048,.09).rotation.z=.3;
  }
  for(let j=0;j<2;j++){
   let path=new T.CatmullRomCurve3([new T.Vector3(1,-.3,.28),new T.Vector3(1.73,-.43,.27),new T.Vector3(1.91-j*.52,.29,.31),new T.Vector3(1.57,1.07-j*.48,.64)]);
   add(g,new T.TubeGeometry(path,14,.16-j*.05,7),pearl,0,0,0)
  }
 }
 const debris=Array.from({length:24},(_,i)=>{const o=add(S,new T.TetrahedronGeometry(.13),i%3===0?steel:i%3===1?gold:gill44,0,0,0);o.visible=false;return o});
 const burst=glow(S,0,0,0,4,4,'#ff7028');burst.visible=false;
 let lastBurst=-20,broken48=0;
 function crumble(v){
  lastBurst=t;burst.position.copy(v);
  for(const o of debris)o.position.copy(v)
 }
 const sets=[[],[],[]];
 for(let k=0;k<3;k++)for(let i=0;i<10;i++)for(const side of [-1,1]){
  const body=group(terrain[k]);body.position.set(side*(k===1?4:5.6),k===1?1+Math.sin(i*2.5)*4:0,-12-i*(k===1?6:25));
  if(k===0){
   box(body,steel,0,-1.56,0,.23,4,.25);box(body,navy,0,1,0,1.55,2.95,.66);
   for(let j=0;j<4;j++)box(body,j%2?mint:amber,0,.13+j*.56,.38,1.23,.16,.1)
  }else if(k===1){
   add(body,new T.DodecahedronGeometry(1.04,0),steel,0,0,0);
   ring44(body,0,0,.03,1.32,.05,mint).rotation.x=.9
  }else{
   for(let j=-1;j<=1;j++)add(body,new T.ConeGeometry(.64,4.9-Math.abs(j),5),j?bronze:copper,.46*j,-1,0).rotation.z=-j*.25
  }
  sets[k].push(body)
 }

 for(let k of [0,2]){
  const layer=lit(k===0?'#617898':'#844334'),band=new T.TorusGeometry(8,.42,8,5,pi/5),stripe=new T.TorusGeometry(7.54,.06,5,5,pi/5);
  for(let i=0;i<6;i++)for(let j=0;j<5;j++){
   const piece=group(terrain[k]);piece.rotation.z=j*pi/5;
   const mid=(j+.5)*pi/5;
   piece.position.set(8*Math.cos(mid),-1+8*Math.sin(mid),-26-i*48);
   add(piece,band,layer,-8*Math.cos(pi/10),-8*Math.sin(pi/10),0);
   add(piece,stripe,trim,-8*Math.cos(pi/10),-8*Math.sin(pi/10),.12);
   sets[k].push(piece);
  }
 }
 const leaks=group(ship);
 for(let i=0;i<10;i++){
  const o=glow(leaks,0,0,0,1,1,i%3?'#343741':'#ff4c0b');o.material.map=smokeTex;
  if(i%3)o.material.blending=T.NormalBlending
 }
 const rocket=group(S),origin=new T.Vector3(),track=new T.Vector3();
 rocket.visible=false;
 plate44(rocket,white,0,0,0,.105,.105,.61);
 add(rocket,new T.ConeGeometry(.11,.37,7),copper,0,0,-.5).rotation.x=-pi/2;
 for(let side of [-1,1])box(rocket,navy,side*.13,0,.28,.24,.04,.29);
 glow(rocket,0,0,.59,1.28,1.28,'#ffc579');
 plate44(rocket,gold,0,0,1.45,.081,.081,1.14);
 let ammo=3+bay58,shotTime=-10,miss48=false,prop48=null,aimY=0;
 btnRocket.textContent='Ракеты ×'+ammo;
 for(const [j,g] of panels.entries()){
  for(let n=0;n<arm58;n++)plate44(g,copper,.8+.19*n,.16,.4,.15,.052,.52);
  for(let n=0;n<bay58;n++)plate44(g,white,1.2+n*.22,-.16,.34,.13,.14,.75);
  for(let n=0;n<gun58;n++)plate44(g,mint,1.14+n*.12,.2,.44,.045,.037,.32)
 }
 const ring58=add(ship,new T.TorusGeometry(1.31,.021,6,40),mint,0,0,.2);
 ring58.visible=false;
 function hit48(d){
  if(shellHp<=0)return;
  let prev=shellHp;shellHp=Math.max(0,shellHp-d);pulse=.14;
  for(const a of [.67,.34,0]){
   if(prev>capacity[stage]*a&&shellHp<=capacity[stage]*a){
    const v=hunter.position.clone();v.x+=a===0?0:a>.4?-1.6:1.6;
    crumble(v)
   }
  }
  if(!shellHp){money58+=30;cb.reward?.(30);sparks.position.copy(hunter.position);shatter=.48}
 }
 function aim48(manual,k){
  miss48=false;prop48=null;
  if(!manual)return;
  hunter.updateMatrixWorld(true);
  ray.setFromCamera(cursor,C);
  const live=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
  if(ray.intersectObject(hunter,true).some(i=>live(i.object)))return;
  const p=ray.ray.at((hunter.position.z-C.position.z)/ray.ray.direction.z,new T.Vector3());
  if(p.distanceTo(hunter.position)<1.18)return;
  miss48=true;
  terrain[k].updateMatrixWorld(true);
  const impacted=ray.intersectObjects(sets[k].filter(o=>o.visible),true)[0];
  if(impacted){prop48=impacted.object.parent;dest44.copy(impacted.point)}
  else ray.ray.at(45,dest44)
 }
  const enemyFx51=group(S),shade51=['#ff8132','#c28aff','#ff465c'],type51=['ТРЕЗУБЕЦ','СПИРАЛЬ','ЛАНЦЕТ'];
 const cue51=add(enemyFx51,new T.RingGeometry(.95,1,48,1,0,pi*1.83),basic('#ffb85a'),0,0,.45);
 const bolts51=[-1,0,1].map(j=>{
  const g=group(enemyFx51),shell=basic('#ffd793');
  const tip=add(g,new T.OctahedronGeometry(.18),basic('#fffee1'),0,0,0);
  tip.scale.z=2.5;
  const corona=glow(g,0,0,.1,1.8,1.8,'#ffffff',.92);
  const tail=add(g,new T.ConeGeometry(.13,2,8),shell,0,0,-1);tail.rotation.x=-pi/2;
  const disc=add(g,new T.TorusGeometry(.285,.033,5,20),shell,0,0,-.16);
  const wake=Array.from({length:7},(_,i)=>glow(enemyFx51,0,0,0,.85-i*.08,.85-i*.08,'#ffffff',.72-i*.08));
  return {g,j,shell,corona,disc,tail,wake}
 });
 let startZ51=-8;
 function enemyFire51(k,u){
  const a=(t-launchAt)/1.28;
  const firing=launchAt>=0&&a<1;
  enemyFx51.visible=cb.combat!==false&&crash<0;
  const y=y48,c=shade51[k],d=nextBurst-u;
  cue51.visible=firing||shellHp>0&&d<.69;
  cue51.material.color.set(c);
  cue51.position.set(firing?lockX:ship.position.x,firing?aimY:y,.45);
  cue51.rotation.z=-t*4;cue51.scale.setScalar(firing?.89+.19*(1-a):1+Math.max(0,d));
  const point=(v,f,j)=>{
   const bend=Math.sin(pi*f),coil=j*bend*1.8;
   v.set(lockStart+(lockX-lockStart)*f+(k===0?j*1.68*f:k===1?coil*Math.cos(9*f):0),
     lockY+(aimY-lockY)*f+(k===0?.65*bend:k===1?coil*Math.sin(9*f):0),startZ51*(1-f))
  };
  for(const {g,j,shell,corona,disc,tail,wake} of bolts51){
   g.visible=firing&&(k===0||k===1&&j!==0||k===2&&j===0);
   for(const o of wake)o.visible=g.visible;
   if(!g.visible)continue;
   const f=k===2?a*a:a;
   point(g.position,f,j);point(path44,f+.015,j);g.lookAt(path44);
   shell.color.set(c);corona.material.color.set(c);disc.rotation.y=k===1?.95:.2;disc.rotation.z=t*10;
   disc.visible=k!==0;tail.scale.y=k===2?2.4:.95;tail.position.z=-tail.scale.y;
   wake.forEach((o,i)=>{point(o.position,Math.max(0,f-(i+1)*.034),j);o.material.color.set(c)})
  }
  if(launchAt>=0&&a>=1){
   const dx=x*range-lockX;
   if(Math.hypot(k===0?Math.min(Math.abs(dx),Math.abs(Math.abs(dx)-1.68)):dx,y-aimY)<(k===2?1.04:.78)){hp--;dmg58=max58-hp;flash=.84;crumble(ship.position)}
   launchAt=-10;
  }
  return enemyFx51.visible&&cue51.visible?type51[k]+'　 /　 СМЕНИТЕ КУРС':''
 }

 function duel(dt,k,u){
  let points=dust.geometry.attributes.position;
  for(let j=2;j<motes.length;j+=3){points.array[j]+=dt*(k===1?15:31);if(points.array[j]>8)points.array[j]-=69}points.needsUpdate=true;
  jets.forEach((o,i)=>{o.material.opacity=.88+.12*Math.sin(t*34+i);o.scale.y=1.44+.16*Math.sin(21*t+i)});
  const shooting=!paused&&(queuedFire||trigger!==null||keys.Space||mouseFire||tapShot);
  if(!paused){
   cool-=dt;flash-=dt;pulse-=dt;shatter-=dt;
   if(shellHp>0){
    hunter.position.set(Math.sin(u*[1.5,2.34,.96][k]+k)*range*.94,3.35+Math.cos(2*u)*[.4,1.28,.64][k],-9+Math.sin(u*1.32)*[2,1,3][k]);
    if(launch48&&ammo>0&&!rocket.visible){
     ammo--;shotTime=t;origin.copy(ship.position);origin.x+=ammo%2?.93:-.93;
     rocket.visible=true;btnRocket.textContent='Ракеты ×'+ammo;btnRocket.disabled=!ammo
    }
    if(rocket.visible){
     const f=Math.min(1,(t-shotTime)/.57);
     track.copy(hunter.position).sub(origin);
     rocket.position.copy(origin).addScaledVector(track,f);
     rocket.position.y+=Math.sin(f*pi)*1.39;
     track.y+=Math.cos(f*pi)*1.39*pi;
     rocket.quaternion.setFromUnitVectors(new T.Vector3(0,0,-1),track.normalize());
     if(f>=1){rocket.visible=false;hit48(3)}
    }
    hunter.rotation.z=.24*Math.sin(u*2.7);
    
    if(!confirmed44&&t-born44>=.256){
     confirmed44=true;
     if(!miss48)hit48(1);
     else if(prop48&&prop48.visible){
      prop48.visible=false;broken48++;pulse=.14;crumble(dest44);
     }
    }
    if(shellHp>0&&u>nextBurst){
     startZ51=hunter.position.z;launchAt=t;lockX=x*range;lockY=hunter.position.y;lockStart=hunter.position.x;aimY=y48;nextBurst=u+[2.45,1.89,2.1][k];
    }
   }
    if(shooting&&cool<=0&&(!shellHp||u>.28)){
     if(shellHp>0)aim48(mouseFire||tapShot,k);
     else{miss48=true;prop48=null;dest44.copy(ship.position);dest44.z-=38;dest44.y+=2}
     queuedFire=false;tapShot=false;
     cool=.38-.034*gun58+.06*Math.min(2,dmg58);born44=t;confirmed44=!shellHp;
     ship.updateMatrixWorld(true);
     pulses44.forEach((o,i)=>o.source.set(0,0,-.94).applyMatrix4(guns44[i].matrixWorld));
    }
  }
  launch48=false;
  if(!shellHp){rocket.visible=false;tapShot=false}
  if(prop48&&prop48.visible){terrain[k].updateMatrixWorld(true);prop48.getWorldPosition(dest44)}
  const life=shellHp/capacity[k];
  wings.forEach((w,i)=>{
   w.visible=k===0;w.rotation.z=(i?1:-1)*.17*Math.sin(6*u);
   w.children.slice(0,5).forEach((o,j)=>o.visible=life>(i?.34:.67)||j>2)
  });
  crown.rotation.z=u*1.3;
  crown.children.forEach((o,j)=>o.visible=j<4||life>(j<7?.34:.67));
  claws.children.forEach((o,i)=>{o.visible=life>(i?.34:.67);o.rotation.z=(i?1:-1)*Math.sin(t*4)*.13});
  const elapsed48=t-lastBurst;
  burst.visible=elapsed48<.46;burst.material.opacity=Math.max(0,1-elapsed48/.46);
  for(const [i,o] of debris.entries()){
   o.visible=elapsed48<.81;if(!o.visible)continue;
   const r=elapsed48*(2+i%6);
   o.position.set(burst.position.x+Math.cos(i*2.4)*r,burst.position.y+Math.sin(i*2.4)*r-elapsed48**2*3,burst.position.z+elapsed48*(i%4));
   o.rotation.set(i,t*7,t*14);o.scale.setScalar(1.65-elapsed48*2)
  }
  salvo44();
  hunter.visible=shellHp>0;
  sparks.visible=shatter>0;sparks.scale.setScalar(Math.max(0,(.48-shatter)*5));
  sacs.forEach((a,i)=>a.visible=life>i/3);
  bolt.visible=halo.visible=false;
  const warning51=enemyFire51(k,u);
  alarm.style.opacity=Math.max(0,flash/.84);
  warn.textContent=flash>0?'ПОПАДАНИЕ · КОРПУС '+hp+'/'+max58+(dmg58>1?' · ТЯГА ↓':' · ПУШКИ ↓'):t-repair58<1.2?'КОРПУС ВОССТАНОВЛЕН':t-lastBurst<.57&&miss48&&prop48&&!prop48.visible?'ОБЪЕКТ РАЗРУШЕН':warning51;
  ship.rotation.z+=Math.max(0,flash)*.23*Math.sin(t*38);
  hull.emissive.setHex(flash>.53?0xff4000:0x000000);
  leaks.visible=hp<max58;
  panels[0].rotation.z=-Math.min(2,dmg58)*.14;
  panels[1].rotation.z=Math.max(0,dmg58-1)*.11;
  ring58.visible=t-repair58<.65;ring58.scale.setScalar(.6+(t-repair58)*2);
  leaks.children.forEach((o,i)=>{
   const f=(t*1.35+i*.1)%1;
   o.position.set((hp===1&&i%2?-1:1)*(.84+.19*Math.sin(i+f*4)),.2+f*.45,.34+f*2);
   o.scale.setScalar((.57+f)*(hp===1?1.25:.69));o.material.opacity=(1-f)*.79
  });
  meter.textContent=cb.combat===false?'AXON · ТРАНЗИТ':'AXON '+ '◆'.repeat(hp)+'◇'.repeat(max58-hp)+'   '+(shellHp?names48[k]+' '+shellHp+'/'+capacity[k]:'ЧИСТО +30 ◈');
  fire.classList.toggle('ihActive',!!shooting);
  if(hp<=0)eject24()
  return true
 }
 function tick(ms){
 if(dead)return;
 if(paused&&wide&&wide===canvas.clientWidth&&height===canvas.clientHeight){last=ms;frame=requestAnimationFrame(tick);return}
 let dt=paused?0:Math.max(0,Math.min(.16,(ms-last)/1000));last=ms;t+=dt;if(dt>.045&&++slowIH>=5&&dprIH>.65){dprIH=Math.max(.65,dprIH*.72);slowIH=0;resize()}
 if(crash>=0){if(wide!==canvas.clientWidth||height!==canvas.clientHeight)resize();motion24(dt);R.render(S,C);if(crash>=3.7){cb.crash();return}frame=requestAnimationFrame(tick);return}
 if(t>=24){cb.end(score);return}
 if(!wide||wide!==canvas.clientWidth||height!==canvas.clientHeight)resize();
 let k=Math.floor(t/8),u=t%8;
 if(k!==stage){confirmed44=true;born44=-10;cool=0;pulse=0;shellHp=cb.combat===false?0:capacity[k];nextBurst=2.5;stage=k;miss48=false;prop48=null;
  if(rocket.visible){ammo++;btnRocket.textContent='Ракеты ×'+ammo;btnRocket.disabled=false}
  rocket.visible=false;launchAt=-10;
  crown.visible=k===1;claws.visible=k===2;shell.color.setHex([0x482457,0x0b3644,0x4b2525][k]);
  hunter.scale.setScalar([1.22,1.04,1.34][k]);hit=false;terrain.forEach((o,i)=>o.visible=i===k);S.background=sky[k];S.fog=k===1?null:new T.Fog(k?'#ec9c65':'#ffc896',14,111)}
 terrain[k].position.z=k===1?u*6:u*29;S.fog&&S.fog.color.set(k?'#f0a267':'#f0b275');
 planet.rotation.y=t*.08;
 target=T.MathUtils.clamp(target+dt*(1.85+.18*engine58)*((keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0)),-1,1);
 targetY=T.MathUtils.clamp(targetY+dt*(4.5+.46*engine58)*((keys.KeyW||keys.ArrowUp||0)-(keys.KeyS||keys.ArrowDown||0)),-1.78,1.92);
 const thrust58=1+.12*engine58-(dmg58>1?.25:0);y48+=(targetY-y48)*(1-Math.exp(-8*dt*thrust58));
 x+=(target-x)*(1-Math.exp(-9*dt*thrust58));ship.position.x=x*range;ship.rotation.z=(x-target)*.73;ship.rotation.y=(x-target)*.38;
 C.position.set(x*range*.18,2.35,9);C.rotation.x=-.046;C.updateMatrixWorld();
 const goal=[[-.8,.8,-.69],[.77,-.83,.68],[-.64,.72,.89],[.95,.14,-.86],[.68,-.95,.48],[-.84,.63,-.14],[.53,-.81,.82]][route][k];
 gate.position.set(goal*range,0,(u-6)*21);gate.rotation.z=u*.6;beacon.scale.setScalar(1+.04*Math.sin(t*6));gate.visible=u<6.18;
 if(!hit&&u>=6){hit=true;if(Math.hypot((goal-x)*range,y48)<=1.5){score++;if(hp>0&&hp<max58){hp++;dmg58=max58-hp;repair58=t}trail.color.set(score===3?'#ffad43':'#ccfbff')}}
 motion24(dt);if(!duel(dt,k,u))return;R.render(S,C);cb.hud(t/24,score,['Нейрополис','Орбита','Каньон'][k]);if(!dead)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick);
 return {eject24,pause(v){stop48();paused=v;last=performance.now()},destroy(){dead=true;cancelAnimationFrame(frame);clean.forEach(f=>f());S.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});tex.forEach(a=>a.dispose());R.dispose()}}
}

