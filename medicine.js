const WEB_LAZY10=true;
const MOBILE_SCORE='media/000.mp3';
const REAL17_ASSETS={"enemy10_suppressor": "media/001.png", "story_m9_outro": "media/002.jpg", "thorax08_floor": "media/003.jpg", "paradox09_floor": "media/004.jpg", "paradox09_1": "media/005.png", "storm07_1": "media/006.png", "hero06_recoil": "media/007.png", "coverage08_floor": "media/008.jpg", "story_m4_outro": "media/009.jpg", "jammer08": "media/010.png", "cathedral": "media/011.jpg", "enemy10_mirror": "media/012.png", "storm07_3": "media/013.png", "story_m5_intro": "media/014.jpg", "story_m2_intro": "media/015.jpg", "enemy10_elite_conduit": "media/016.png", "story_m8_intro": "media/017.jpg", "echo07_3": "media/018.png", "delta3": "media/019.png", "hip08_floor": "media/020.jpg", "map07": "media/021.jpg", "story_m1_intro": "media/022.jpg", "delta2": "media/023.png", "hero06_run4": "media/024.png", "hero06_aim": "media/025.png", "story_m5_outro": "media/026.jpg", "thorax08": "media/027.png", "enemy10_elite_wraith": "media/028.png", "knee08": "media/029.png", "story_m6_intro": "media/030.jpg", "enemy10_elite_bastion": "media/031.png", "story_m2_outro": "media/032.jpg", "story_m9_intro": "media/033.jpg", "hero06_run3": "media/034.png", "story_m3_outro": "media/035.jpg", "nexus07": "media/036.jpg", "echo07_2": "media/037.png", "story_m4_intro": "media/038.jpg", "delta1": "media/039.png", "enemy10_charger": "media/040.png", "hip08": "media/041.png", "hero06_run2": "media/042.png", "forge": "media/043.jpg", "hero06_run1": "media/044.png", "story10_ending": "media/045.jpg", "drone": "media/046.png", "story_m1_outro": "media/047.jpg", "toxic08_floor": "media/048.jpg", "enemy10_elite_warden": "media/049.png", "crawler": "media/050.png", "story_m11_outro": "media/051.jpg", "hero06_idle": "media/052.png", "crusher3": "media/053.png", "guard": "media/054.png", "story10_prologue": "media/055.jpg", "echo07_1": "media/056.png", "toxic08": "media/057.png", "story_m8_outro": "media/058.jpg", "story_m7_intro": "media/059.jpg", "enemy10_mine": "media/060.png", "storm07_2": "media/061.png", "map08": "media/062.jpg", "crusher1": "media/063.png", "abdomen08_floor": "media/064.jpg", "story_m10_intro": "media/065.jpg", "sniper08": "media/066.png", "abdomen08": "media/067.png", "paradox09_3": "media/068.png", "enemy10_phantom": "media/069.png", "relay07": "media/070.jpg", "hero06_hurt": "media/071.png", "story_m11_intro": "media/072.jpg", "coverage08": "media/073.png", "story_m7_outro": "media/074.jpg", "story_m10_outro": "media/075.jpg", "paradox09_2": "media/076.png", "enemy10_leech": "media/077.png", "bulwark08": "media/078.png", "hero": "media/079.png", "story_m6_outro": "media/080.jpg", "knee08_floor": "media/081.jpg", "skirmisher08": "media/082.png", "hero06_dash": "media/083.png", "enemy10_relay": "media/084.png", "story_m3_intro": "media/085.jpg", "crusher2": "media/086.png"};
/* NOCICEPTOR 1.0 / Mobile vertical arcade engine.
   All values, actions and anatomy associations are fictional game mechanics.
   Neither blocks nor support actions model an actual treatment protocol. */
const slot60=(()=>{try{return [1,2].includes(+window.localStorage.getItem('noc.slot60'))?+window.localStorage.getItem('noc.slot60'):0}catch{return 0}})();
const key60=(k,n=slot60)=>n?'noc60.'+n+'.'+k:k;
const vault60={getItem:k=>window.localStorage.getItem(key60(k)),setItem:(k,v)=>window.localStorage.setItem(key60(k),v),removeItem:k=>window.localStorage.removeItem(key60(k))};
function nick60(n=slot60){try{return window.localStorage.getItem(key60('alias60',n))||'Пилот 0'+(n+1)}catch{return 'Пилот 0'+(n+1)}}
const coins54='noc.axons54',colors54=['#94ffdd','#ffb557','#bb96ff','#64ceff','#ff758a'],marks54=['✚','◆','★','Ω'];
const fresh54=()=>({mount:[],locker:[],paths:[0,0,0,0,0],ship:[0,0,0,0],cash:0,points:0,frags:0,wins:0,stats:[0,0,0,0,0],armor:0,gun:0,paint:0,mark:0,light:0,owned:['paint0','mark0','light0']});
let kit54=fresh54(),memory54=false;
try{const d=JSON.parse(vault60.getItem(coins54));if(d&&d.stats?.length===5&&Array.isArray(d.owned))Object.assign(kit54,d)}catch{}
function store54(){try{vault60.setItem(coins54,JSON.stringify(kit54));memory54=false}catch{memory54=true}}
function credit54(s,amount,victory=false){
 if(!s.rig54||victory&&s.paid54)return;
 if(victory){kit54.wins++;s.paid54=true}
 else kit54.frags++;
 const pts=victory?2:kit54.frags%12===0?1:0;
 kit54.points+=pts;kit54.cash+=amount;s.purse54+=amount;s.pts54+=pts;store54()
}
const names54=['ФАНТОМ','ГРИФ','МОЛОХ','КРАЙТ','ТАЛОС','БАРС','КРАКЕН','БАСТИОН','МАНТИКОРА','КАРХАРОДОН','НЕМЕЗИДА'];
function paint55(c,s){
 const p=s.p,b=s.boss,w=s.wall55;
 c.save();c.textAlign='center';c.font='bold 14px system-ui';c.lineCap='round';
 function line(x,y,a,b,col,r=2){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=r;c.strokeStyle=col;c.stroke()}
 function circle(x,y,r,col,fill){c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=2;c.strokeStyle=col;if(fill){c.fillStyle=fill;c.fill()}c.stroke()}
 function tag(x,y,v,col='#b1ffee',size=13){c.font='bold '+size+'px system-ui';let z=c.measureText(v).width+14;x=Math.max(z/2+2,Math.min(498-z/2,x));c.fillStyle='#03101eed';c.fillRect(x-z/2,y-size-3,z,size+8);c.fillStyle=col;c.fillText(v,x,y)}
 if(w){
  const {x,y}=w;c.save();c.translate(x,y);c.rotate(s.t*.6);
  if(w.open){for(let i=0;i<4;i++){c.rotate(1.57);c.beginPath();c.arc(0,0,41,.1,1.36);c.strokeStyle='#7cffe7';c.lineWidth=4;c.stroke()}circle(0,0,31,'#4f9fa1','#031325df')}
  else{c.fillStyle='#162637';c.strokeStyle=s.targetWall55?'#ffffff':'#efa565';c.lineWidth=4;c.beginPath();for(let i=0;i<6;i++)c.lineTo(34*Math.cos(i*1.047),34*Math.sin(i*1.047));c.closePath();c.fill();c.stroke();
  line(-24,-17,4,-2,'#ffdb91',4);line(4,-2,-8,9,'#ffbd77',4);line(-8,9,13,28,'#ffb664',3);line(4,-2,30,-7,'#ffebaf')}
  c.restore();tag(x,y+56,w.open?'Войти':s.targetWall55?'Огонь':'Взлом · L',w.open?'#87ffe1':'#ffdf93')
 }
 for(const e of s.enemies)if(e.hp>0&&e.role55!=null){
  if(e.link55?.hp>0)line(e.x,e.y,e.link55.x,e.link55.y,e.role55===4?'#71ffb3aa':'#7eb7ffb0',3)
  if(!e.command54)tag(e.x,e.y+e.r+19,e.elite?['▶ Форсаж','⬡ Броня','✚ Регенерация'][e.mod55]:['Ловчий','Страж','Снайпер','Таран','Матка','Сифон','Мимик','Тюремщик'][e.role55],e.elite?'#ffd677':'#d1eee9',e.elite?16:12)
 }
 for(const q of s.marks55){
  const v=q.life/q.total,clr=q.kind==='drain'?'#d090ff':'#ff8265';
  c.fillStyle=clr+(v<.3?'60':'30');c.strokeStyle=clr;c.lineWidth=2;c.setLineDash([9,6]);
  if(['line','row'].includes(q.kind)){
   const z=q.kind==='line'?[q.x-q.r,86,q.r*2,640]:[0,q.y-q.r,500,q.r*2];c.fillRect(...z);c.strokeRect(...z)
  }else circle(q.x,q.y,q.r,clr,c.fillStyle);
  c.setLineDash([]);circle(q.x,q.y,5+q.r*v,clr);line(q.x-9,q.y,q.x+9,q.y,clr);line(q.x,q.y-9,q.x,q.y+9,clr)
 }
 if(b?.parts55){
   for(const [i,a] of b.parts55.entries())if(a.hp>0){
    const x=b.x+a.x,y=b.y+a.y,col=s.lock55===i?'#8effdf':'#ffb770';
    c.save();c.translate(x,y);
    if(i<2){c.rotate(Math.atan2(p.y-y,p.x-x)-Math.PI/2);line(0,0,0,26,'#07131e',16);line(0,0,0,24,'#90aaba',9);line(0,0,0,25,col,3)}
    const g=c.createLinearGradient(-17,-16,14,16);g.addColorStop(0,'#efffff');g.addColorStop(.38,'#41566d');g.addColorStop(.72,'#121825');g.addColorStop(1,'#afbfce');
    if(i===2){c.beginPath();c.moveTo(-36,-12);c.lineTo(36,-12);c.lineTo(27,8);c.lineTo(0,23);c.lineTo(-27,8);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle=col;c.stroke()}
    else circle(0,0,17,col,g);
    circle(0,0,10,'#031b23',col);c.fillStyle='#0c182a';c.font='bold 13px system-ui';c.fillText(7+i,0,5);
    if(s.lock55===i)circle(0,0,26,col);
    line(-19,24,19,24,'#0a1321',6);line(-19,24,-19+38*a.hp/a.max,24,col,4);c.restore()
   }
   if(s.lock55>=0)tag(250,286,'Цель · '+b.parts55[s.lock55].title+'   /   G · ядро')
 }
 for(const q of s.projectiles){
  let d=Math.hypot(q.vx,q.vy)||1,x=q.x-q.vx/d*23,y=q.y-q.vy/d*23;
  if(quality42()>0)line(x,y,q.x,q.y,'#61fff348',9);line(x,y,q.x,q.y,'#bcfffccc',2.5)
 }
 for(const q of s.chips55){c.save();c.translate(q.x,q.y);c.rotate(q.angle);c.globalAlpha=Math.min(1,q.life*3);c.fillStyle='#223947';c.fillRect(-8,-5,16,10);line(-8,-4,7,-4,q.col,3);c.restore()}
 c.restore()
}
function labScreen55(c,s){
 const a=s.lab55,px=a.x||250,py=a.y||580,t=a.t||0;
 c.save();c.textAlign='center';
 const bg=c.createRadialGradient(250,390,40,250,390,430);
 bg.addColorStop(0,'#284251');bg.addColorStop(1,'#040d18');c.fillStyle=bg;c.fillRect(0,0,500,760);
 for(let x=0;x<500;x+=50)for(let y=0;y<760;y+=50){
 c.strokeStyle='#8be9ff13';c.lineWidth=1;c.strokeRect(x+2,y+2,46,46);c.fillStyle='#030b1466';c.fillRect(x+6,y+6,3,3)}
 for(let j=0;j<2;j++){
 const x=131+j*238,col=j?'#ffbd73':'#91ffe2';
 c.save();c.translate(x,304);
 for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,7+i*8,81,36,0,0,7);c.fillStyle='#08131e';c.fill();c.strokeStyle=i===1?col:'#53667b';c.lineWidth=4;c.stroke()}
 const glow=c.createLinearGradient(-68,0,68,0);for(let [v,k] of [[0,'88'],[.13,'23'],[.55,'08'],[.92,'33'],[1,'88']])glow.addColorStop(v,col+k);
 c.fillStyle=glow;c.fillRect(-68,-112,136,114);
 for(let i=0;i<27;i++){c.fillStyle=col+'99';c.fillRect(57*Math.sin(16*i),-((i*37+t*48)%112),2,4)}
 c.beginPath();c.ellipse(0,-110,70,17,0,0,7);c.fillStyle='#112733';c.fill();c.strokeStyle=col;c.stroke();
 c.shadowColor=col;c.shadowBlur=18;c.fillStyle=col;c.font='bold 50px system-ui';c.fillText(j?'⚡︎':'✚',0,-36+6*Math.sin(t*3));
 c.shadowBlur=0;c.fillStyle='#061320e8';mobileRound(c,-107,53,214,105,12);c.fill();c.fillStyle=col;c.font='bold 20px system-ui';c.fillText(j?'2   Форсаж':'1   Ремонт',0,82);c.font='16px system-ui';c.fillText(j?'Энергия и фокус':'Здоровье +32',0,111);c.fillText(j?'Усиление 14 с':'Полный щит',0,136);c.restore()
 }
 c.font='bold 15px monospace';c.fillStyle='#83ead9';c.fillText('N O C   /   LAB   0'+s.wave,250,56);
 c.fillStyle='white';c.font='bold 28px system-ui';c.fillText('Скрытая лаборатория',250,100);
 c.strokeStyle='#80dcdd5c';c.lineWidth=2;c.setLineDash([6,9]);for(const x of [131,369]){c.beginPath();c.moveTo(250,606);c.lineTo(x,475);c.stroke()}c.setLineDash([]);
 const im=typeof ready17==='function'&&ready17('hero06_idle')&&art17Images.hero06_idle;
 c.beginPath();c.ellipse(px,py+28,33,13,0,0,7);c.strokeStyle='#80ffde';c.stroke();
 if(im)c.drawImage(im,px-39,py-48,78,91);else{c.fillStyle='#b5ffed';c.font='bold 38px system-ui';c.fillText('▲',px,py)}
 c.font='bold 17px system-ui';c.fillStyle='#dcf7ff';c.fillText('Подойдите к капсуле или нажмите на неё',250,695);c.font='15px system-ui';c.fillStyle='#90b7bf';c.fillText('Один резерв на комнату   /   1 или 2',250,723);
 c.restore()
}

function hud54(c,s){
 if(!s.rig54||s.previewInfo42)return;
 paint55(c,s);const r=s.rig54,p=s.p,ink=colors54[r.paint],neon=colors54[r.light];
 c.save();c.textAlign='center';c.font='bold 15px system-ui';
 function disk(x,y,r,col,lw=2,fill=false){c.beginPath();c.arc(x,y,r,0,7);c.lineWidth=lw;c.strokeStyle=col;if(fill){c.fillStyle='#071b2bef';c.fill()}c.stroke()}
 for(const e of s.enemies)if(e.hp>0){
  if(e.guard54){
   c.save();c.translate(e.x,e.y);c.rotate(s.t*.9);
   const n=e.command54?3:e.mod55===1?2:1;
   for(let k=0;k<e.guard54;k++){c.beginPath();c.arc(0,0,e.r+9,k*6.28/n+.15,(k+1)*6.28/n-.16);c.strokeStyle='#ffcf82';c.lineWidth=4;c.stroke()}
   c.restore()
  }
  if(e.command54){
   const w=148,h=e.y+e.r+20;
   c.fillStyle='#05111bed';c.fillRect(e.x-w/2,h-15,w,23);c.fillStyle='#ffcf82';c.fillText(e.title,e.x,h+1);
   c.fillRect(e.x-w/2,h+7,w*e.hp/e.max,3);
   if(e.telegraph>0){c.save();c.translate(e.x,e.y);c.strokeStyle='#ff9d77';c.setLineDash([9,8]);c.lineWidth=2;
   for(let a of e.rays54||[]){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*800,Math.sin(a)*800);c.stroke()}c.restore()}
  }
 }
 for(const d of s.loot54){
  const col=d.blue?'#70dfff':'#73ffa8';
  c.shadowColor=col;c.shadowBlur=13;disk(d.x,d.y,16+2*Math.sin(s.t*6),col,2,true);c.shadowBlur=0;
  c.fillStyle=col;c.font='bold 22px system-ui';c.fillText(d.blue?'⬡':'+',d.x,d.y+7)
 }
 if(r.mount?.includes(5))disk(p.x+45*Math.cos(s.t*3),p.y-27,9,neon,4,true);if(s.bar54>0){disk(p.x,p.y,40,s.flash54>s.t?'#d6ffff':'#71d9ff63',s.flash54>s.t?5:1.6)}
 c.shadowColor=neon;c.shadowBlur=r.light?12:5;
 for(let dir of [-1,1]){c.fillStyle=ink;c.fillRect(p.x+dir*20-4,p.y-10,8,5);c.fillStyle=neon;c.fillRect(p.x+dir*14-2,p.y+17,4,8)}
 c.fillStyle='#091927';c.fillRect(p.x-9,p.y-11,18,18);c.fillStyle=neon;c.font='bold 16px system-ui';c.fillText(marks54[r.mark],p.x,p.y+4);c.shadowBlur=0;
 const y=s.cl30||s.bm29?696:728;
 c.fillStyle='#06111eef';mobileRound(c,14,y,472,26,9);c.fill();
 const vals=[['HP '+Math.ceil(s.safety),'#9df4aa'],['ЩИТ '+Math.ceil(s.bar54)+'/'+s.cap54,'#89ddff'],['◈ '+kit54.cash,'#ffcf88'],['ОЧКИ '+kit54.points,'#d4b7ff']];
 vals.forEach(([v,col],j)=>mobileText(c,v,[62,182,310,429][j],y+18,15,col,'center'));
 if(s.tip54?.to>s.t)mobileText(c,s.tip54.msg,p.x<100?100:p.x>400?400:p.x,p.y-55,16,'#fff6b0','center');
 c.restore()
}

function createGame(options={}){
  const W=500,H=760;
  const DIFFICULTIES={easy:{damage:.7,hp:.78,rate:.83},normal:{damage:1,hp:1,rate:1},hard:{damage:1.25,hp:1.13,rate:1.13}};
  const MODULES=[
    {id:'plexus',name:'PLEXUS',color:'#63dfca',cd:.26,cost:5,dmg:9,speed:700,r:5},
    {id:'axillary',name:'AXILLARY',color:'#a6b8ff',cd:.21,cost:4,dmg:19,speed:850,r:4},
    {id:'supra',name:'SUPRA',color:'#f3bc78',cd:.46,cost:8,dmg:32,speed:640,r:8},
    {id:'fascia',name:'FASCIA',color:'#7cdf9a',cd:.33,cost:6,dmg:14,speed:660,r:6},
    {id:'paravertebral',name:'PARAVERTEBRAL',color:'#f2a6eb',cd:.56,cost:9,dmg:42,speed:550,r:10},
    {id:'adductor',name:'ADDUCTOR',color:'#87cbff',cd:.16,cost:3,dmg:12,speed:925,r:3},
    {id:'tap',name:'TAP',color:'#ffd277',cd:.37,cost:6,dmg:17,speed:680,r:6},
    {id:'esp',name:'ESP',color:'#75e2f5',cd:.46,cost:7,dmg:35,speed:590,r:9},
    {id:'pecs',name:'PECS',color:'#f5a8eb',cd:.36,cost:6,dmg:14,speed:710,r:5},
    {id:'ipack',name:'IPACK',color:'#b3ffb2',cd:.14,cost:3,dmg:9,speed:980,r:3},
    {id:'peng',name:'PENG',color:'#ffad8b',cd:.42,cost:7,dmg:31,speed:620,r:9},
    {id:'qlb',name:'QLB',color:'#b9b0ff',cd:.51,cost:8,dmg:38,speed:565,r:11}
  ];
  const missions=[
    {name:'THE CRUSHER',title:'Разлом предплечья',district:'SIGNAL CATHEDRAL',weak:[0,1,2],nodes:9,waves:[['crawler','drone','guard'],['guard','crawler','drone'],['drone','guard','crawler']],phase:['CARAPACE','PHANTOM CORE','INFERNAL TITAN'],theme:'#e3b777'},
    {name:'DELTA TITAN',title:'Плечевой шторм',district:'MANTLE FORGE',weak:[1,0,2],nodes:10,waves:[['guard','drone','crawler'],['drone','crawler','guard'],['crawler','guard','drone','guard']],phase:['STORM MANTLE','TRIAD WYRM','DELTA ECLIPSE'],theme:'#a88ac8'},
    {name:'THE ECHO',title:'Эхо нерва',district:'ECHO LABYRINTH',weak:[3,5,4],enemyWeak:[3,5,4],nodes:11,
      waves:[['crawler','drone','guard'],['guard','crawler','drone','guard'],['drone','guard','crawler','drone']],
      phase:['BROKEN CIRCUIT','ECHO CORE','NEURAL STORM'],theme:'#55d8c2',painFloor:32,baseHP:340,mechanism:'neuropathic'},
    {name:'TIDAL WRAITH',title:'Шторм усиления сигналов',district:'SENSORY NEXUS',weak:[4,3,5],enemyWeak:[4,3,5],nodes:12,
      waves:[['crawler','drone','guard','drone'],['guard','crawler','drone','crawler'],['drone','guard','crawler','guard']],
      phase:['RIPPLE','UNDERTOW','ABYSSAL CORE'],theme:'#df88d9',painFloor:40,baseHP:350,mechanism:'nociplastic'},
    {name:'MAGMA COLOSSUS',title:'Зона тазобедренного сустава · THA',district:'FEMORAL FOUNDRY',weak:[3,0,5],enemyWeak:[3,5,0],
      waves:[['crawler','skirmisher','guard'],['drone','bulwark','sniper'],['jammer','guard','crawler','skirmisher'],['bulwark','drone','sniper','crawler']],
      phase:['BASALT','LAVA FISTS','ERUPTION'],theme:'#d7b078',painFloor:20,baseHP:335,mechanism:'nociceptive'},
    {name:'KNEE CITADEL',title:'Зона коленного сустава · TKA',district:'KNEE CITADEL',weak:[5,3,2],enemyWeak:[5,3,2],
      waves:[['guard','skirmisher','crawler'],['bulwark','jammer','drone'],['crawler','sniper','guard','skirmisher'],['jammer','bulwark','sniper','drone']],
      phase:['PRESSURE PLATE','JOINT SENTINEL','RECOVERY CORE'],theme:'#8dc4f6',painFloor:20,baseHP:345,mechanism:'nociceptive'},
    {name:'THORAX WARD',title:'Торакальная хирургия',district:'THORAX WARD',weak:[4,2,0],enemyWeak:[4,2,0],
      waves:[['sniper','drone','guard'],['jammer','crawler','skirmisher'],['bulwark','drone','sniper','guard'],['skirmisher','jammer','bulwark','crawler']],
      phase:['RIB GATE','BREATH ENGINE','CHEST GUARD'],theme:'#eab1a0',painFloor:25,baseHP:350,mechanism:'mixed'},
    {name:'ABDOMEN VAULT',title:'Абдоминальная хирургия',district:'ABDOMEN VAULT',weak:[4,3,1],enemyWeak:[4,3,1],
      waves:[['jammer','crawler','skirmisher'],['bulwark','drone','sniper'],['guard','jammer','skirmisher','crawler'],['bulwark','sniper','drone','guard']],
      phase:['WALL ARRAY','VISCERAL ECHO','RECOVERY VAULT'],theme:'#c2a8ed',painFloor:25,baseHP:360,mechanism:'mixed'},
    {name:'TOXIC OVERLOAD',title:'Осложнения · тревога безопасности',district:'SAFETY NEXUS',weak:[0,4,5],enemyWeak:[0,4,5],
      waves:[['jammer','drone','crawler'],['bulwark','sniper','guard'],['jammer','drone','skirmisher','guard'],['crawler','bulwark','sniper','jammer']],
      phase:['EARLY SIGNAL','SYSTEM ALERT','RECOVERY LOCK'],theme:'#f6ab78',painFloor:30,baseHP:340,mechanism:'safety-metaphor'},
    {name:'COVERAGE GAP',title:'Осложнения · неполное покрытие',district:'SIGNAL BREACH',weak:[1,5,3],enemyWeak:[1,5,3],
      waves:[['skirmisher','jammer','crawler'],['guard','sniper','bulwark'],['crawler','skirmisher','drone','jammer'],['bulwark','sniper','guard','jammer']],
      phase:['BLIND SPOT','SIGNAL GAP','SAFETY GATE'],theme:'#91ccc7',painFloor:32,baseHP:350,mechanism:'coverage-metaphor'},
    {name:'THE PARADOX',title:'Многокомпонентная боль · контроль без обещания нуля',district:'PARADOX CORE',weak:[6,7,11],enemyWeak:[10,8,9],
      waves:[['skirmisher','jammer','bulwark','sniper'],['guard','drone','sniper','skirmisher'],['bulwark','jammer','drone','skirmisher','sniper'],['guard','bulwark','jammer','skirmisher','sniper']],
      phase:['AMPLIFICATION','RECURSION','EQUILIBRIUM'],theme:'#cf92ee',painFloor:45,baseHP:410,mechanism:'mixed-final-metaphor'}
  ];
  const gearNames=['УЗ-сканер+','Монитор+','Double Check'];
  const artifacts=['shadow','reverb','anisotropy',null];
  const artifactLabels={shadow:'Акустическая тень',reverb:'Реверберация',anisotropy:'Анизотропия'};
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const requested=Number(options.mission);
  const mission=Number.isInteger(requested)&&requested>=0&&requested<missions.length?requested:0,difficulty=DIFFICULTIES[options.difficulty]?options.difficulty:'normal';
  const upgradeLevel=n=>clamp(Math.floor(Number(n)||0),0,3);
  const upgrades={vitality:upgradeLevel(options.upgrades?.vitality),focus:upgradeLevel(options.upgrades?.focus),efficiency:upgradeLevel(options.upgrades?.efficiency)};
  const SUPPORT=['education','pacing','coordination'];
  const SPECIALIZATIONS=['regional','pain','neuro','crisis'];
  const specialization=SPECIALIZATIONS.includes(options.specialization)?options.specialization:'none';
  // RPG perks, not assertions about clinical techniques or specialties.
  const perk={regional:{comboCost:.80,comboCD:4.2},pain:{supportCD:3.8,supportBoost:1.28},neuro:{scanCD:5.4,scanLen:6.5,navRadius:1.22},crisis:{damage:.88,shield:1.24}}[specialization]||{};
  const supportMission=mission===3||mission===10;
  const alternateWeak=[null,null,null,null,[10,10,10],[9,9,9],[7,8,7],[6,11,6],[11,7,8],[9,10,6],[11,8,7]];
  const SUPPORT_NAMES={education:'Объяснение',pacing:'Дозирование активности',coordination:'Командная помощь'};
  const training=['arena','waves','navigation'].includes(options.training)?options.training:null;
  const rig=options.load54&&!training?{...options.load54,stats:[...options.load54.stats]}:null;
 const equip56=n=>!!rig?.mount?.includes(n),path56=(n,k)=>rig?.paths?.[n]===k;
 const [power,endure,fast,wise,brew]=rig?.stats||[0,0,0,0,0],cap54=rig?28+8*rig.armor+6*endure+(equip56(0)?22:0):0;
 const info=missions[mission],diff=DIFFICULTIES[difficulty],routeLength=rig?(mission<4?2600:3300):mission<4?1500:1900;
  const routeStops=mission<4?[430,930,1500]:[420,900,1400,1900];
  // Deliberately fictional signal entities: visual and tactical differences only.
  const NEW_TYPES=['leech','mirror','mine','relay','phantom','suppressor','charger'];
  const TYPES=['crawler','drone','guard','skirmisher','sniper','jammer','bulwark',...NEW_TYPES];
  const ELITES=['elite_bastion','elite_wraith','elite_conduit','elite_warden'];
  const ELITE_NAMES={elite_bastion:'THE BASTION',elite_wraith:'THE WRAITH',elite_conduit:'THE CONDUIT',elite_warden:'THE WARDEN'};
  const ELITE_COLOR={elite_bastion:'#ffce8d',elite_wraith:'#a7c4ff',elite_conduit:'#ed8ad4',elite_warden:'#a3efb8'};
  const eliteType=ELITES[[0,1,1,2,0,3,2,3,2,1,3][mission]];
  const waveAdditions=[
    [[1,'leech'],[2,'mirror']],
    [[1,'charger'],[2,'mine']],
    [[1,'phantom'],[2,'suppressor']],
    [[1,'relay'],[2,'mirror']],
    [[1,'leech'],[2,'charger'],[3,'mine']],
    [[1,'mine'],[2,'mirror'],[3,'relay']],
    [[1,'relay'],[2,'suppressor'],[3,'phantom']],
    [[1,'leech'],[2,'phantom'],[3,'charger']],
    [[1,'suppressor'],[2,'leech'],[3,'mirror']],
    [[1,'phantom'],[2,'relay'],[3,'charger']],
    [[1,'mine'],[2,'mirror'],[3,'suppressor']]
  ];
  const baseWaves=info.waves.map((wave,i)=>{
    const add=waveAdditions[mission].find(x=>x[0]===i);
    // Expand authored waves by one new archetype. Keep old initial/reinforcement roles.
    return add?[add[1],...wave]:wave.slice();
  });
  if(rig){
  baseWaves.splice(1,0,['charger','skirmisher','sniper'],['commander54']);
  routeStops.splice(0,routeStops.length,...baseWaves.map((_,i)=>Math.round(routeLength*(i+1)/baseWaves.length)));
  }
  const TYPE_INDEX={crawler:0,drone:1,guard:2,skirmisher:1,sniper:2,jammer:0,bulwark:2,
    leech:0,mirror:2,mine:1,relay:0,phantom:1,suppressor:2,charger:1,
    elite_bastion:2,elite_wraith:1,elite_conduit:0,elite_warden:2};
  const ENEMY_SPEC={
    crawler:{hp:60,r:23,span:27,rate:2.9,warn:.65},
    drone:{hp:65,r:23,span:47,rate:2.9,warn:.65},
    guard:{hp:100,r:29,span:27,rate:2.45,warn:.65},
    skirmisher:{hp:52,r:20,span:65,rate:2.5,warn:.52},
    sniper:{hp:58,r:21,span:17,rate:3.7,warn:1.05},
    jammer:{hp:70,r:25,span:28,rate:3.85,warn:.92},
    bulwark:{hp:118,r:30,span:18,rate:3.35,warn:.82},
    leech:{hp:54,r:21,span:29,rate:3.5,warn:.80},
    mirror:{hp:76,r:26,span:23,rate:3.5,warn:.86},
    mine:{hp:72,r:24,span:3,rate:4.35,warn:1.1},
    relay:{hp:62,r:23,span:30,rate:3.7,warn:.85},
    phantom:{hp:63,r:20,span:80,rate:3.8,warn:.75},
    suppressor:{hp:71,r:23,span:27,rate:3.9,warn:1.03},
    charger:{hp:60,r:25,span:35,rate:3.2,warn:.84},
    elite_bastion:{hp:205,r:52,span:11,rate:2.6,warn:1.12},
    elite_wraith:{hp:182,r:44,span:79,rate:2.5,warn:1.04},
    elite_conduit:{hp:192,r:48,span:35,rate:2.8,warn:1.1},
    elite_warden:{hp:220,r:50,span:28,rate:2.7,warn:1.08}
  };
  const seed0=Number.isFinite(Number(options.seed))?Number(options.seed)>>>0:((0x80ac1d+(mission+1)*0x9e3779b1+(difficulty==='hard'?31:difficulty==='easy'?7:17))>>>0);
  let rng=seed0;
  function rand(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296;}
  const normalizePlan=(v)=>({module:clamp(Math.floor(Number(v?.module)||0),0,MODULES.length-1),goal:['comfort','function','safety'].includes(v?.goal)?v.goal:'safety',applied:!!(v&&typeof v==='object')});
  const initialPlan=normalizePlan(options.plan);
  let savedPlan={...initialPlan};
  let nextId=1;
  const s={};
  function init(){
    Object.assign(s,{marks55:[],chips55:[],lock55:-1,lab55:0,targetWall55:false,wall55:null,wave55:0,next55:1.5,rig54:rig,bar54:cap54,cap54,flash54:0,purse54:0,pts54:0,paid54:false,loot54:[],tip54:null,W,H,t:0,aim43:0,reveal43:0,arch44:training?[]:[1,-1].map((sign,j)=>({x:j?476:24,y:525+(mission%4)*24-j*126,sign,col:['#5bf9cd','#ffe5ad','#d89fff','#79edff','#ff773d','#ffe6af','#4fddd9','#67ccea','#8ef1f3','#a1beff','#ff749f'][mission],offset:0,v:0,hp:3,flash:0,cool:0,fell:0})),cover43:training?[]:[-1,1].map((side,j)=>{const ox=250+side*(115+(mission*13)%51),oy=406+j*94+mission%3*24;return {ox,oy,x:ox,y:oy,r:24,vx:0,vy:0,hp:3,flash:0,color:['#6effc3','#ffd07c','#c792ff','#77f2ff','#ff955b','#ffdb94','#68e8cd','#96ffde','#ffa154','#99c9ff','#ff88ae'][mission]}}),scroll:0,routeLength,mission,difficulty,missionName:info.name,missionTitle:info.title,district:info.district,
      mode:'play',training,specialization,upgrades:{...upgrades},mechanism:info.mechanism||'nociceptive',p:{x:250,y:630,dirX:0,dirY:-1,fire:0,inv:0,dash:0,dashCD:0,aimX:0,aimY:-1,moving:false},energy:100,safety:100,signal:100,func:24,focus:65+upgrades.focus*5,
      rank14:0,pattern14:0,names14:["База","Веер","Спираль","Залп"],salvo14:0,pulse14:0,next14:0,blast14:null,active:0,comboModule:1,comboCD:0,comboCost:0,comboFocusCost:18,comboUses:0,plan:{...savedPlan},nav:{active:false,x:.5,y:.5,targetX:.5,targetY:.5,radius:.08,quality:0,attempts:0,successes:0,verified:false,artifact:'',cooldown:0},scan:0,scanCD:0,scanUses:0,scanCount:0,over:0,overCD:0,kills:0,nodes:training==='arena'||training==='navigation'?0:baseWaves.reduce((n,w)=>n+w.length,1),gate:training==='arena'||training==='navigation'?0:baseWaves.reduce((n,w)=>n+w.length,1),phaseKills:0,combo:0,matched:0,shots:0,
      artifact:null,artifactText:'',gear:0,gearCD:[0,0,0],gearUnlock:[true,false,false],shield:0,gearNames,modules:MODULES,notice:'Автоход включён. Удерживайте ОГОНЬ, чтобы контролировать сигналы.',noticeT:4,
      crisis:null,crisisToken:null,reviewed:false,crises:0,crisisSeen:{coverage:false,system:false,comp0:false,comp1:false,comp2:false},enemies:[],elite:null,eliteDefeated:false,eliteType,boss:null,projectiles:[],hazards:[],fx:[],wave:0,waveTotal:training==='arena'||training==='navigation'?0:baseWaves.length,waveSizes:[],waveHistory:[],waveTrend:'base',waveStart:{t:0,hits:0,matched:0},enemyTypes:TYPES.slice(),eliteTypes:ELITES.slice(),seed:seed0,events:[],progress:0,
      supportCD:0,supportUses:0,supportType:'',supportWindow:0,supportDone:false,supportNeeded:'',supportHistory:{education:0,pacing:0,coordination:0},supportUnlocked:false,supportFloorHits:0,
      ink44:[],checkpoint:0,bossName:info.name,phaseName:'',stage:'route',score:null,stats:{hits:0,matched:0,combos:0},elapsed:0,carry:0});
    nextId=1;rng=seed0;
    if(s.plan.applied)applyPlan(s.plan);
    updateComboCost();
    if(training==='arena'){s.scroll=routeLength;s.progress=1;s.gearUnlock=[true,true,true];spawnBoss();}
    else if(training==='navigation'){s.stage='practice';notice('Тренировка фантома · откройте УЗИ',5);}
    else spawnWave(0); return s;
  }
  function event(type,data={}){s.events.push({type,...data});if(s.events.length>32)s.events.splice(0,s.events.length-32);}
  function notice(msg,time=2.8){s.notice=msg;s.noticeT=time;}
  function fx(x,y,col,n=8){
    // Deterministic dispersion, safe count and no dependency on external random.
    for(let k=0;k<n;k++){let a=(k/n)*Math.PI*2+s.t*5.2;const v=30+((k*41)%65);s.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.25+((k*13)%12)/40,max:.55,col,r:2+(k%2)});}
    if(s.fx.length>180)s.fx.splice(0,s.fx.length-180);
  }
  function applyPlan(v){
    // One small pre-round reward; the menu is not a clinical decision aid.
    s.plan=normalizePlan(v);s.plan.applied=true;savedPlan={...s.plan};
    s.active=s.plan.module;updateComboCost();s.signal=s.plan.goal==='comfort'?95:100;s.func=s.plan.goal==='function'?29:24;s.shield=s.plan.goal==='safety'?3.2:0;
  }
  function navQuality(n){return Math.round(clamp(1-Math.hypot(n.targetX-n.x,n.targetY-n.y)/.36,0,1)*100);}
  function startNavigation(){
    if(s.nav.cooldown>0)return false;
    const n=s.nav,i=n.attempts;
    // Abstract reticle puzzle: normalized screen coordinates without anatomy or a needle.
    n.targetX=.22+(((seed0>>>8)+i*37)%57)/100;n.targetY=.24+(((seed0>>>16)+i*29+mission*17)%51)/100;
    n.x=.5;n.y=.5;n.radius=(difficulty==='easy'?.11:difficulty==='hard'?.065:.085)*(perk.navRadius||1);
    n.quality=navQuality(n);n.verified=false;n.active=true;n.attempts++;
    n.artifact=['shadow','reverb','anisotropy',''][i%4];
    s.mode='navigation';event('navStart',{attempt:n.attempts});return true;
  }
  function enemyWeak(type){
    const base=info.enemyWeak||[0,1,2];
    const idx=TYPE_INDEX[type]??0;
    return base[idx];
  }
  function weak(e){return e.phase!=null?info.weak[e.phase]:enemyWeak(e.type);}
  const floorSignal=()=>mission<2?12:Math.max(mission===2?23:mission===3?28:12,info.painFloor-3*SUPPORT.filter(k=>s.supportHistory[k]>0).length);
  function focusGain(amount){s.focus=clamp(s.focus+amount*(1+.08*upgrades.focus)*(1+wise*.12),0,100);}
  function setSupportPhase(){s.supportDone=false;s.supportNeeded=supportMission?SUPPORT[s.boss.phase]:'';s.supportUnlocked=false;if(s.boss)s.boss.needsSupport=supportMission;}
  function spawnWave(i){
    s.wave=i+1;
    const base=baseWaves[i]; if(!base)return;
    if(rig&&base[0]==='commander54'){
      const e=enemyRecord('guard',250,178,178,Math.round((215+mission*11)*diff.hp),1.45,false);
      Object.assign(e,{r:64,size13:2.2,role:'vanguard',title:names54[mission],command54:true,guard54:3,form54:(mission+2)%11,cycle:0});
      s.enemies=[e];s.waveSizes.push(1);s.waveHistory.push({wave:i+1,count:1,base:1,trend:'command'});s.waveStart={t:s.t,hits:s.stats.hits,matched:s.stats.matched};
      s.energy=Math.max(70,s.energy);notice('КОМАНДИР · '+e.title+' · разбейте три пластины',3);return
    }
    let count=base.length;
    const hits=s.stats.hits-s.waveStart.hits,matched=s.stats.matched-s.waveStart.matched;
    const accuracy=hits>0?matched/hits:0.5, pace=s.t-s.waveStart.t;
    // Adaptive difficulty is bounded and transparent. Weak recent play assists;
    // high safety + matching adds at most one reinforcement, never a penalty on failure.
    const assist=i>0&&(s.safety<68||(hits>=4&&accuracy<.30));
    const strong=i>0&&!assist&&s.safety>=86&&accuracy>=.58&&pace<40;
    const difficultyShift=difficulty==='easy'?-1:difficulty==='hard'?1:0;
    if(i>0||mission>=4)count+=difficultyShift+(assist?-1:strong?1:0);
    // Deterministic small variation in advanced missions, not during an assist.
    if(mission>=4&&i>0&&!assist&&rand()>.78)count++;
    count=clamp(count,2,6);
    const wave=base.slice(0,count);
    while(wave.length<count){const pool=mission>=4||i>=1?TYPES:TYPES.slice(0,3);wave.push(pool[Math.floor(rand()*pool.length)]);}
    s.waveTrend=count<base.length?'assisted':count>base.length?'reinforced':'base';
    s.waveSizes.push(wave.length);
    s.waveHistory.push({wave:i+1,count:wave.length,base:base.length,trend:s.waveTrend,safety:Math.round(s.safety),accuracy:Math.round(accuracy*100),pace:Math.round(pace)});
    s.nodes+=wave.length-base.length;s.gate=s.nodes;
    s.waveStart={t:s.t,hits:s.stats.hits,matched:s.stats.matched};
    wave.forEach((type,k)=>{
      const lane=(k+1)/(wave.length+1),x=40+lane*420,spec=ENEMY_SPEC[type];
      const max=Math.round(spec.hp*diff.hp);
      s.enemies.push(enemyRecord(type,x,120+((k*41)%120),124+((k*41)%120),max,2.3+k*.55,false));
    });
    updateFormation();
    notice('Сектор '+(i+1)+' / '+s.waveTotal+' · узлы '+wave.length+(s.waveTrend==='assisted'?' · адаптивная разгрузка':s.waveTrend==='reinforced'?' · усиление':''));
    event('wave',{wave:i+1,count:wave.length,trend:s.waveTrend});
  }
// Eight viscoelastic sectors coupled by circumferential springs. Numbers are in game units.
function newBody44(elite){
 return {stage:elite?2:0,growth:elite?1:0,age:elite?3:0,offset:new Float32Array(8),velocity:new Float32Array(8),stress:0}
}
function grow44(e,dt){
 const f=e.soft44;
 if(!f)return;
 f.age+=dt*(1+(e.id%4)*.09);
 f.stage=f.age<.62?0:f.age<2.25?1:2;
 const u=clamp((f.age-.62)/1.63,0,1);f.growth=u*u*(3-2*u);
 if(!f.stress)return;
 const D=f.offset,V=f.velocity,steps=Math.ceil(dt*120);
 for(let k=0;k<steps;k++){
  const h=dt/steps;
  for(let i=0;i<8;i++)V[i]+=h*(-275*D[i]-10*V[i]+104*(D[(i+1)%8]+D[(i+7)%8]-2*D[i]));
  for(let i=0;i<8;i++)D[i]=clamp(D[i]+h*V[i],-.39,.33)
 }
 f.stress=Math.max(0,f.stress-dt);
 if(!f.stress){D.fill(0);V.fill(0)}
}
function compress44(e,shot,dmg){
 const f=e.soft44;if(!f)return;
 let a=Math.atan2(e.y-(shot.y??e.y+16),(shot.x??e.x)-e.x);
 if(!Number.isFinite(a))a=-1.57;
 const impulse=clamp(dmg*.24+4.5,4.5,11);
 f.stress=1.15;
 for(let i=0;i<8;i++){
  const w=Math.cos(i*Math.PI/4-a);
  f.velocity[i]=clamp(f.velocity[i]+impulse*(.27-1.21*Math.max(0,w)**3),-14,10)
 }
 const ink=s.ink44,n=e.hp<=0?14:5;
 for(let i=0;i<n;i++){
  const u=((e.id*37+i*67+Math.floor(s.t*87))%97)/97;
  const speed=38+136*u,r=a+Math.PI+(u-.5)*(e.hp>0?3.8:6.28);
  ink.push({x:e.x+6*Math.cos(a),y:e.y-6*Math.sin(a),z:13,vx:Math.cos(r)*speed,vy:-Math.sin(r)*speed,vz:44+70*(i%5)*.25,ttl:2.35+u,r:i?1.6+u*2.2:6.2,hue:['#64eed0','#ffc55d','#c29df5'][e.id%3]})
 }
 if(ink.length>115)ink.splice(0,ink.length-115)
}
function drops44(dt,scroll){
 for(const d of s.ink44){
  d.ttl-=dt;d.y+=scroll*.55;
  if(!d.z)continue;
  d.vz-=475*dt;d.z=Math.max(0,d.z+d.vz*dt);
  d.x+=d.vx*dt;d.y+=d.vy*dt;
  if(!d.z)d.r*=1.38
 }
 s.ink44=s.ink44.filter(d=>d.ttl>0&&d.y<790)
}

  function enemyRecord(type,x,y,baseY,max,attack,elite){
    const spec=ENEMY_SPEC[type];
    const raw54=elite?1.18:({crawler:1.18,drone:.81,guard:1.44,skirmisher:.86,bulwark:1.42,charger:1.26,leech:.82,phantom:.91,mine:.88,suppressor:1.19}[type]||1)*(1+((nextId%3)-1)*.065);
    const size13=rig?Math.min(elite?1.37:1.62,raw54*(elite?1.16:1.18)):raw54;
    return {guard54:rig&&(elite||['guard','bulwark','charger'].includes(type))?1:0,soft44:newBody44(elite),id:nextId++,type,x,y,baseX:x,baseY,hp:max,max,attack,telegraph:0,flash:0,age:0,r:spec.r*size13,size13,
      weak:enemyWeak(type),altWeak:alternateWeak[mission]?.[TYPE_INDEX[type]??0]??null,
      role:({guard:'shield',bulwark:'shield',skirmisher:'flank',jammer:'disrupt',drone:'support',relay:'relay',phantom:'flank',leech:'drain',suppressor:'drain',mirror:'mirror',mine:'mine',charger:'charge'}[type]||'assault'),
      linkedTo:null,protected:false,amplified:false,lastMod:-1,lastHit:-10,lastFocus:-10,lastCombo:-10,angle:Math.PI/2,
      elite, title:elite?ELITE_NAMES[type]:null, pattern:0,cycle:0,recover:0,safeLane:2, evading:false,mirrorActive:false,charge:0};
  }
  const alive=()=>s.enemies.filter(e=>e.hp>0);
  function spawnElite(){
    if(s.elite||s.eliteDefeated)return;
    const spec=ENEMY_SPEC[eliteType],max=Math.round((spec.hp+mission*4)*diff.hp);
    const e=enemyRecord(eliteType,250,153,153,max,2,true);
    s.enemies=[e];s.elite=e;s.stage='elite';s.projectiles.length=0;s.hazards.length=0;
    s.energy=Math.max(s.energy,75);s.p.inv=Math.max(s.p.inv,.9);s.safety=Math.min(100,s.safety+5);
    notice('МИНИ-БОСС · '+e.title+' · удерживайте сигнал',4);
    event('elite',{type:e.type,title:e.title});
  }
  function limbUpdate43(b,dt){
    const rate=clamp(s.evo43?.regen||1,.4,3);
    for(const l of b.limbs43){
      l.flash=Math.max(0,l.flash-dt);
      if(l.hp<=0){
        l.down=Math.max(0,l.down-dt*rate);
        if(rig)l.down=7;if(!rig&&l.down===0){
          l.hp=Math.ceil(l.max*.5);l.heal=0;l.growth=.65;
          fx(b.x+l.side*84,b.y+10,'#64ffae',8);event('limbBack',{side:l.side})
        }
      }else{
        l.growth=Math.max(0,l.growth-dt);
        l.heal=Math.max(0,l.heal-dt);
        if(!l.heal)l.hp=Math.min(l.max,l.hp+l.max*.085*rate*dt)
      }
    }
    if(s.aim43&&!(b.limbs43[s.aim43>0?1:0].hp>0))s.aim43=0
  }
  function limbHit43(shot,b){
    const l=b.limbs43[shot.arm43>0?1:0];
    if(l.hp<=0||b.transition>0)return;
    const x=b.x+l.side*84,y=b.y+10;
    if(Math.hypot(x-shot.x,y-shot.y)>29+shot.r)return;
    const power=shot.damage*(1+(s.cl30?.power||0)/100)*(rig?1+rig.gun*.12+rig.stats[0]*.06:1)*(shot.type===b.weak?1.2:1);
    l.hp=Math.max(0,l.hp-power);l.heal=3;l.flash=.16;shot.life=0;
    fx(x,y,l.hp?'#ffda95':'#f77445',l.hp?4:19);
    if(!l.hp){
      l.down=7;
      if(s.aim43===l.side)s.aim43=0;
      if(rig)shatter55(x,y,'#fbaf69');event('limbBreak',{side:l.side});notice((l.side<0?'Левый':'Правый')+' сегмент отсечён · цель перемещена на ядро',1.2)
    }
  }
  const level55=difficulty==='hard'?1.22:difficulty==='easy'?.66:1;
  function mark55(x,y,kind,delay,r,damage,source=null){
    s.marks55.push({x,y,kind,life:delay,total:delay,r,damage,source})
  }
  function shatter55(x,y,col){
    fx(x,y,col,16);
    for(let i=0;i<9;i++)s.chips55.push({x,y,col,vx:Math.sin(i*8)*158,vy:-90-100*Math.cos(i*4),angle:i,life:.74})
  }
  function setup55(b){
   b.parts55=[[-92,-38,'Веер'],[92,-38,'Ракеты'],[0,52,'Панцирь']].map(([x,y,title],i)=>{
    let max=Math.round((i===2?90:54)*diff.hp+mission*2);
    return {x,y,title,max,hp:max}
   });b.limbs55=true;b.fire55=1.25;b.volley55=0;b.step55=0;
  }
  function part55(shot,b){
    const a=b.parts55[shot.lock55];if(!a?.hp||b.transition>0)return;
    let dx=b.x+a.x-shot.x,dy=b.y+a.y-shot.y,d=Math.hypot(dx,dy);
    if(d<24+shot.r){
     a.hp=Math.max(0,a.hp-shot.damage*(1+power*.06+rig.gun*.12));shot.life=0;
     fx(b.x+a.x,b.y+a.y,'#ffc779',5);
     if(!a.hp){shatter55(b.x+a.x,b.y+a.y,'#ffaa57');s.lock55=-1;notice(a.title+' · разрушено',1.4)}
    }else{let v=Math.hypot(shot.vx,shot.vy);shot.vx=v*dx/d;shot.vy=v*dy/d}
  }
  function director55(dt){
   const p=s.p,b=s.boss;
   s.chips55=s.chips55.filter(q=>{q.x+=dt*q.vx;q.vy+=dt*525;q.y+=dt*q.vy;q.angle+=dt*9;return (q.life-=dt)>0});
   if(!b&&s.wave!==s.wave55&&!s.elite){
    s.wave55=s.wave;s.scene55=(mission+s.wave)%3;s.next55=s.t+1.35;
    if(s.wave===2||s.wave===4){
      const x=s.wave===2?65:435;
      s.targetWall55=false;s.wall55={x,y:392,hp:54,max:54,open:false};
      notice('Трещина в стене · разбейте и войдите',2)
    }
   }
   const w=s.wall55;
   if(w?.open&&Math.hypot(p.x-w.x,p.y-w.y)<54){
    s.wall55=null;s.marks55=[];s.lab55={x:250,y:587,t:0};notice('Лаборатория · выберите запас',1)
   }
   if(b&&b.transition<=0&&(b.fire55-=dt)<=0){
    b.fire55=3.2-.37*b.step55;
    const n=b.volley55++%2;
    if(b.parts55[n].hp){
     const x=b.x+b.parts55[n].x,y=b.y-38;
     if(n===0)for(let i=-2;i<=2;i++)projectile(x,y,Math.atan2(p.y-y,p.x-x)+i*.18,219,6,'#ffc381',12);
     else {projectile(x,y,Math.atan2(p.y-y,p.x-x),188,8,'#ff715d',17);const q=s.hazards.at(-1);if(q){q.rocket14=true;q.life=4.45}}
     fx(x,y,'#ff9960',7)
    }
    if(b.step55>=2)mark55(p.x,p.y,'line',.97,31,19)
    if(b.step55===3)for(let i=0;i<12;i++)projectile(b.x,b.y,i*Math.PI/6+s.t,161,7,'#cd98ff',13)
   }
   if(s.t>=s.next55&&(!b||b.transition<=0)){
    const k=b?b.step55%3:s.scene55;
    s.next55=s.t+(b?3.3:2.65)/level55;
    mark55(p.x,p.y,['line','burst','row'][k],1.04/level55,[42,76,38][k],b?22:24)
   }
   for(const e of alive()){
    if(e.role55==null){
      e.role55=e.elite?7:e.command54?mission%3:(mission+s.wave+e.id)%8;e.act55=.7+(e.id%4)*.23;
      if(e.elite){e.mod55=Math.floor(rand()*3);if(e.mod55===1)e.guard54=2}
    }
    e.link55=null;
    const ally=alive().filter(q=>q!==e).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    if(ally&&(e.role55===1||e.role55===4)){
     e.link55=ally;if(e.role55===1)ally.protected=true;
     if(e.role55===4)ally.hp=Math.min(ally.max,ally.hp+dt*6)
    }
    if(e.elite&&e.mod55===2&&s.t-e.lastHit>1)e.hp=Math.min(e.max,e.hp+dt*10)
    if((e.act55-=dt*(e.mod55===0?1.55:1))>0)continue;
    e.act55=3.5+e.id%3*.52;
    const a=Math.atan2(p.y-e.y,p.x-e.x);
    switch(e.role55){
     case 0:e.baseX=p.x<250?424:76;projectile(e.x,e.y,a,282,6,'#ffb469',11);break;
     case 1:if(ally)e.baseX=ally.x;else e.guard54=1;break;
     case 2:mark55(p.x,p.y,'line',1,26,17,e);break;
     case 3:e.angle=a;e.charge=.46;mark55(p.x,p.y,'burst',.87,56,16,e);break;
     case 4:for(let i=-1;i<=1;i++)projectile(e.x,e.y,a+i*.23,165,6,'#f594ef',8);break;
     case 5:mark55(p.x,p.y,'drain',1.1,68,13,e);break;
     case 6:e.copy55=s.active;for(let i=-1;i<=1;i+=2)projectile(e.x,e.y,a+i*.09,235,7,'#db93ff',10);break;
     case 7:mark55(p.x,p.y,'row',1.12,34,16,e);break
    }
   }
   s.marks55=s.marks55.filter(q=>{
    if(q.source&&q.source.hp<=0)return false;
    if((q.life-=dt)>0)return true;
    const d=q.kind==='line'?Math.abs(p.x-q.x):q.kind==='row'?Math.abs(p.y-q.y):Math.hypot(p.x-q.x,p.y-q.y);
    fx(q.x,q.y,'#ff8866',13);
    if(d<q.r&&p.dash<=0){
     if(q.kind==='drain'){s.bar54=Math.max(0,s.bar54-10);q.source.hp=Math.min(q.source.max,q.source.hp+10)}
     takeDamage(q.damage)
    }
    return false
   })
  }

  function spawnBoss(){
    const max=Math.round((info.baseHP||(mission?320:290))*diff.hp);
    s.boss={id:nextId++,type:'boss',x:250,y:164,baseX:250,baseY:164,phase:0,phaseName:info.phase[0],hp:max,max,telegraph:0,attack:1.8,recover:0,transition:1.3,flash:0,pattern:0,cycle:0,angle:Math.PI/2, r:68,lastMod:-1,lastHit:-10,lastFocus:-10,lastCombo:-10,weak:info.weak[0],altWeak:alternateWeak[mission]?.[0]??null,repeat:0,adaptation:false,control:0,controlled:false};
    s.aim43=0;
    if(rig){setup55(s.boss);s.marks55=[];s.wall55=null;s.targetWall55=false;s.next55=s.t+3}
    const armHP=Math.ceil(max*.18);
    s.boss.limbs43=[-1,1].map(side=>({side,max:armHP,hp:armHP,heal:0,down:0,flash:0,growth:0}));
    if(rig)s.boss.limbs43[0].shell55=s.boss.parts55;
    if(!options.preview42){s.reveal43=1;s.boss.transition=2.1}
    s.phaseName=info.phase[0];s.stage='boss';setSupportPhase();
    s.energy=Math.max(s.energy,60);s.p.inv=Math.max(s.p.inv,.8);s.projectiles.length=0;s.hazards.length=0;
    notice('Арена · '+info.name+' / '+s.phaseName,3.6);event('boss',{phase:0});
    if(mission>=8)startCrisis(mission===8?'system':'coverage','comp0');
  }
  function takeDamage(amount,impact=null){
    if(s.p.inv>0||s.mode!=='play')return;
    if(s.pulse35===1){s.pulse35=2;s.p.inv=.72;fx(s.p.x,s.p.y,'#61ffe5',22);notice('ПУЛЬС · попадание поглощено');event('shield');return;}if(s.shield>0){s.shield=0;s.p.inv=.65;notice('Монитор+ · удар смягчён');event('shield');return;}
    let incoming29=amount*diff.damage*(1-.055*upgrades.vitality)*(perk.damage||1);
    if(s.bm29?.kind===1){
      const before=Math.max(0,s.safety-incoming29);incoming29*=1-s.bm29.pct/100;
      s.bm29.total+=Math.max(0,s.safety-incoming29)-before
    }
    if(s.cl30?.combo){
     const before=Math.max(0,s.safety-incoming29);incoming29*=.8;
     s.cl30.saved+=Math.max(0,s.safety-incoming29)-before
    }
    if(s.cl30?.mod40===1)incoming29*=.85;
    if(rig){
     incoming29*=1-.04*rig.armor-(path56(1,2)?.12:0);
     const absorbed=Math.min(s.bar54,incoming29);
     if(absorbed>0){s.bar54-=absorbed;incoming29-=absorbed;s.flash54=s.t+.3;fx(s.p.x,s.p.y,'#66dfff',10);
       if(incoming29<=0){s.p.inv=.65;event('shield');return}}
    }
    s.safety=clamp(s.safety-incoming29,0,100);
    if(impact==='energy'){s.energy=Math.max(0,s.energy-12);notice('LEECH · игровой резерв энергии снижен',1.5);event('drain',{resource:'energy'});}
    if(impact==='focus'){s.focus=Math.max(0,s.focus-10);notice('SUPPRESSOR · игровой фокус снижен',1.5);event('drain',{resource:'focus'});}
    s.p.inv=s.cl30?.mod40===12?1.25:.85;fx(s.p.x,s.p.y,'#ee7c84',12);event('hurt');
    if(s.safety<=0){finish(false);return;}
    if(s.safety<=46&&!s.crisisSeen.system)startCrisis('system');
  }
  function startCrisis(kind,token=kind){
    if(s.mode!=='play'||s.crisisSeen[token])return;
    s.crisisSeen[token]=true;s.crises++;s.mode='crisis';s.crisis=kind;s.crisisToken=token;s.reviewed=false;event('crisis',{kind,token});
    notice(kind==='coverage'?'Приостановлено: остаточный сигнал':'Приостановлено: резерв безопасности',99);
  }
  function finish(win){
    if(win&&rig)credit54(s,100,true);s.mode=win?'win':'lose';s.stage=win?'complete':'failed';s.projectiles.length=0;s.hazards.length=0;
    // Pain is deliberately nonzero: winning is control and preserved function rather than eradication.
    if(win){s.signal=Math.max(floorSignal(),s.signal);s.func=clamp(s.func,70,100);}
    s.score={safety:Math.round(s.safety),signal:Math.round(s.signal),func:Math.round(s.func),combo:s.combo,comboUses:s.comboUses,specialization:s.specialization,bossControlled:!!s.boss?.controlled,supportUses:s.supportUses,supportModes:SUPPORT.filter(k=>s.supportHistory[k]>0).length,navSuccess:s.nav.successes,navAttempts:s.nav.attempts,planGoal:s.plan.goal,waves:s.waveSizes.slice(),training,eliteDefeated:s.eliteDefeated,rank:win?(s.safety>=80?'S':s.safety>=60?'A':'B'):'—'};
    event(win?'win':'lose');
  }
  function makeShot(x,y,angle,module,boost=1,pair=null){
    const m=MODULES[module];s.projectiles.push({x,y,lock55:s.lock55,wall55:s.targetWall55,arm43:s.boss&&s.aim43||0,vx:Math.cos(angle)*m.speed,vy:Math.sin(angle)*m.speed,r:m.r,type:module,col:m.color,damage:m.dmg*boost,life:1.20,...(pair?{comboBurst:true,comboPair:pair.slice()}:{})});
  }
  function updateComboCost(){
    if(s.comboModule===s.active)s.comboModule=(s.active+1)%MODULES.length;
    s.comboCost=Math.ceil((MODULES[s.active].cost+MODULES[s.comboModule].cost+9)*(1-.06*upgrades.efficiency)*(perk.comboCost||1));
  }
  function aim(){
    const p=s.p,candidates=[...alive(),...(s.boss&&s.boss.hp>0&&s.boss.transition<=0?[s.boss]:[])].filter(e=>e.y<=p.y-15&&Math.abs(e.x-p.x)<Math.max(100,(p.y-e.y)*1.9));
    candidates.sort((a,b)=>dist(a,p)-dist(b,p));let target=candidates[0];
    const b=s.boss;
    if(b&&s.aim43){
      const l=b.limbs43[s.aim43>0?1:0];
      if(l.hp>0)target={x:b.x+l.side*84,y:b.y+10};
      else s.aim43=0
    }
    let angle=target?Math.atan2(target.y-p.y,target.x-p.x):-Math.PI/2;
    angle=clamp(angle,-Math.PI+.29,-.29);
    p.aimX=Math.cos(angle);p.aimY=Math.sin(angle);return angle;
  }
  function foes14(){return [...alive(),...(s.boss&&s.boss.hp>0&&s.boss.transition<=0?[s.boss]:[])]}
  function super14(name){
    const p=s.p,targets=foes14();
    if(name==='pattern14'){
      s.pattern14=(s.pattern14+1)%(s.rank14+1);
      notice(s.rank14?'Огонь · '+s.names14[s.pattern14]:'Улучшения за 2, 5 и 8 побед',2);return true
    }
    if(name==='salvo14'){
      if(s.salvo14>0)return false;
      if(!targets.length){notice('Ракеты · нет цели',1);return false}
      s.salvo14=equip56(2)?8:12;s.shots+=5;
      for(let i=-2;i<=2;i++){
        const a=-Math.PI/2+i*.37;
        s.projectiles.push({rocket14:true,lock14:targets[(i+2)%targets.length],x:p.x+i*9,y:p.y-20,vx:Math.cos(a)*430,vy:Math.sin(a)*430,r:9,type:s.active,col:'#87edff',damage:24,life:3,delay14:.12});
      }
      event('comboBurst');return true
    }
    if(s.pulse14>0)return false;
    s.pulse14=19;s.blast14={x:p.x,y:p.y,t:s.t};p.inv=Math.max(.45,p.inv);
    s.hazards=s.hazards.filter(h=>h.beam14?Math.abs(h.x-p.x)>340:dist(h,p)>340);
    for(const e of targets)if(dist(e,p)<=340+(e.r||0))hit(e,{type:s.active,damage:78,x:e.x,y:e.y});
    fx(p.x,p.y,'#79efff',19);event('comboBurst');return true;
  }
  function guide14(q,dt){
    q.delay14-=dt;if(q.delay14>0)return;
    if(!q.lock14||q.lock14.hp<=0||q.lock14.transition>0)q.lock14=foes14()[0];
    if(!q.lock14)return;
    const a=Math.atan2(q.lock14.y-q.y,q.lock14.x-q.x);
    q.vx=Math.cos(a)*560;q.vy=Math.sin(a)*560;
  }
  function threat14(e){
    if(s.hazards.length>85||s.t<s.next14)return;
    if(['drone','sniper','jammer','suppressor','relay'].includes(e.type)){
      s.next14=s.t+4.6;
      s.hazards.push({beam14:true,source14:e,x:clamp(s.p.x,35,W-35),y:380,vx:0,vy:0,life:1.65,r:8,col:'#ff426d'});
      notice('ЛУЧ · уйдите с полосы',1.15)
    }else if(['guard','bulwark','charger','mirror','skirmisher'].includes(e.type)){
      s.next14=s.t+3.8;
      const a=Math.atan2(s.p.y-e.y,s.p.x-e.x);
      s.hazards.push({rocket14:true,x:e.x,y:e.y+12,vx:185*Math.cos(a),vy:185*Math.sin(a),life:4.6,r:10,damage:10,col:'#ff692e'})
    }
  }
  function shoot(pointer50){
    const p=s.p,m=MODULES[s.active],regular29=m.cost*(s.cl30?.mod40===4?.75:1)*(1-.06*upgrades.efficiency),cost=regular29*(s.bm29?.kind===2?1-s.bm29.pct/100:1);if(p.fire>0||s.energy<cost)return;
    if(s.bm29?.kind===2)s.bm29.total+=regular29-cost;
    s.energy-=cost;p.fire=m.cd*(s.cl30?.mod40===0?.8:1);s.shots++;
    let angle=aim();
    if(s.boss&&s.lock55>=0){const a=s.boss.parts55[s.lock55];angle=Math.atan2(s.boss.y+a.y-p.y,s.boss.x+a.x-p.x)}
    else if(s.targetWall55&&s.wall55){angle=Math.atan2(s.wall55.y-p.y,s.wall55.x-p.x)}
    else if(pointer50){
      const dx=pointer50[0]-p.x,dy=pointer50[1]-p.y;
      if(Math.hypot(dx,dy)>7){angle=Math.atan2(dy,dx);p.aimX=Math.cos(angle);p.aimY=Math.sin(angle)}
    }
    const boost=(s.over>0?1.30:1)*(path56(0,2)&&s.shots%5===0?1.85:1)*(equip56(1)?1.15:1);
    const base=s.active===0||s.active===8?[-.15,0,.15]:s.active===3||s.active===6?[-.095,.095]:[0];
    const z=s.pattern14,sw=.24*Math.sin(s.shots*1.35),spread=[base,[-.34,-.17,0,.17,.34],[sw,0,-sw],[-.27,-.09,0,.09,.27]][z];
    const gain=[1,1.38,1.62,1.95][z]*base.length/spread.length;
    for(const o of spread){
      makeShot(p.x+p.aimX*13,p.y+p.aimY*20,angle+o,s.active,boost*gain);
      if(z===2){const q=s.projectiles.at(-1);q.curve14=o;q.angle14=angle;q.speed14=m.speed}
      if(z===3){const q=s.projectiles.at(-1);q.r+=2;q.vx*=1.12;q.vy*=1.12}
    }
    event('shoot',{module:s.active});
  }
  function fireCombo(){
    updateComboCost();
    if(s.comboCD>0||s.energy<s.comboCost||s.focus<s.comboFocusCost){notice('ДВОЙНОЙ ИМПУЛЬС · нужны энергия, фокус и готовность',1.5);return false;}
    const p=s.p,pair=[s.active,s.comboModule],a=aim(),boost=1.30*(s.over>0?1.12:1);
    s.energy-=s.comboCost;s.focus-=s.comboFocusCost;s.comboCD=(perk.comboCD||5.5)*(s.cl30?.combo ? .8 : 1);s.comboUses++;s.shots+=2;p.fire=Math.max(p.fire,.45);
    makeShot(p.x+p.aimX*13,p.y+p.aimY*20,a-.035,pair[0],boost,pair);
    makeShot(p.x+p.aimX*13,p.y+p.aimY*20,a+.035,pair[1],boost,pair);
    fx(p.x,p.y-20,MODULES[pair[0]].color,7);fx(p.x,p.y-20,MODULES[pair[1]].color,7);
    notice('ДВОЙНОЙ ИМПУЛЬС · '+MODULES[pair[0]].name+' + '+MODULES[pair[1]].name,2.4);event('comboBurst',{pair:pair.slice()});return true;
  }
  function hit(e,shot){
    if(e.hp<=0||(e===s.boss&&e.transition>0))return false;
    const match=weak(e)===shot.type||e.altWeak===shot.type,clean=s.scan>0&&!s.artifact;
    let dmg=shot.damage*(match?1.40:e.type==='bulwark'?.50:e.type==='guard'?.63:.84);
    if(e===s.boss){dmg*=e.recover>0?1.25:.89;if(!match)dmg*=.81;}else if(e.protected&&!shot.comboBurst)dmg*=.72;
    if(rig){
     dmg*=1+power*.06+rig.gun*.12;
     if(e===s.boss)dmg*=e.parts55[2].hp?.28:.56;
     if(e.copy55===shot.type&&!clean)dmg*=.45;
    }
    if(path56(0,1)&&(e.guard54||e===s.boss||e.protected))dmg*=1.24;
    if(e.guard54>0){
      const prior=e.guard54;dmg*=.82;
      e.guard54=Math.min(prior,Math.max(0,Math.ceil((e.hp-dmg)/e.max*(e.command54?4:e.mod55===1?3:2))-1));
      if(prior>e.guard54){fx(e.x,e.y,'#ffe19d',22);e.attack+=.48}
    }
    if(clean&&match)dmg*=1.12;
    // New adversaries signal very different but bounded arcade defense behaviors.
    if(e.type==='mirror'){
      e.mirrorActive=e.lastMod===shot.type&&s.t-e.lastHit<=1.5;
      if(e.mirrorActive&&!shot.comboBurst)dmg*=.63;
    }
    if(e.evading&&!shot.comboBurst&&!clean)dmg*=.52;
    if(e.elite){
      dmg*=e.recover>0?1.18:.88;
      if(e.type==='elite_bastion'&&e.recover<=0&&!match)dmg*=.70;
      if(e.type==='elite_warden'&&e.telegraph>0&&!shot.comboBurst)dmg*=.75;
    }
    if(e===s.boss&&s.evo43?.plan===1)dmg*=e.recover>0?1.22:.86;
    if(e===s.boss&&s.evo43?.plan===5&&e.recover>0)dmg*=1.12;
    // Paravertebral has a slow, heavy projectile; it creates an extra
    // short visual recovery window at a matching signal, never an instant phase skip.
    if(e===s.boss&&mission>=2&&match&&shot.type===4&&e.telegraph<=0)dmg*=1.08;
    // THE ECHO: repeated signal fire builds temporary adaptation. Alternating
    // the game module (or taking a pause) resets it. This is a fictional boss rule,
    // not a model of biological tolerance or real-world treatment sequencing.
    if(e===s.boss&&(mission===2||mission===10&&e.phase===1)){
      const adapted=e.adaptation;
      e.repeat=e.lastMod===shot.type&&s.t-e.lastHit<=2.6?e.repeat+1:1;
      e.adaptation=e.repeat>=4;
      if(e.adaptation){
        dmg*=.78;
        if(!adapted){notice('Эхо адаптируется · смените модуль',1.8);event('adaptation',{phase:e.phase});}
      }
      if(s.supportWindow>0)dmg*=1.12;
    }
    // TIDAL WRAITH is a network-control encounter; signal fire alone cannot finish a phase.
    if(e===s.boss&&supportMission&&!s.supportDone)dmg*=.50;
    if(e===s.boss&&mission===10){
      // Final encounter asks for signal management and three support actions.
      // The equilibrium phase preserves a living residual signal; it is not an execution.
      if(e.phase===0&&e.telegraph>0&&!match)dmg*=.65;
      if(e.phase===1&&shot.comboBurst)dmg*=1.25;
      if(e.phase===2){const gain=match?4.4:1.7;e.control=clamp(e.control+gain*(shot.comboBurst?1.7:1)*(s.supportDone?1:.55),0,100);}
    }
    const combo=e.lastMod>=0&&e.lastMod!==shot.type&&s.t-e.lastHit<=2.6&&s.t-e.lastCombo>=1.2;
    if(combo){dmg*=1.20;e.lastCombo=s.t;s.combo++;s.stats.combos++;focusGain(9);notice('Комбинация модулей · расширено условное покрытие',1.5);event('combo');}
    if(s.t-e.lastFocus>=.24){
      s.stats.hits++;if(match){s.stats.matched++;s.matched++;focusGain(clean?5:2.6);}
      e.lastFocus=s.t;
    }
    e.lastMod=shot.type;e.lastHit=s.t;
    const locked=e===s.boss&&supportMission&&!s.supportDone;
    if(locked&&e.hp-dmg<1){if(s.supportFloorHits===0||s.noticeT===0){notice('Сеть удерживает фазу · поддержка: '+SUPPORT_NAMES[s.supportNeeded],3);event('supportGate',{phase:e.phase,needed:s.supportNeeded});}s.supportFloorHits++;}
    const equilibrium=e===s.boss&&mission===10&&e.phase===2, hpFloor=equilibrium?Math.ceil(e.max*.20):locked?1:0;
    if(s.bm29?.kind===0){
      const before=Math.max(hpFloor,e.hp-dmg);dmg*=1+s.bm29.pct/100;
      s.bm29.total+=before-Math.max(hpFloor,e.hp-dmg)
    }
    if(s.cl30){
     const before=Math.max(hpFloor,e.hp-dmg);dmg*=1+s.cl30.power/100;
     s.cl30.extra+=before-Math.max(hpFloor,e.hp-dmg)
    }
    e.hp=Math.max(hpFloor,e.hp-dmg);e.flash=.09;if(e!==s.boss)compress44(e,shot,dmg);
    fx(shot.x,shot.y,MODULES[shot.type].color,3);
    if(equilibrium&&e.hp<=hpFloor&&e.control>=100&&s.supportDone){e.controlled=true;advancePhase();}
    else if(equilibrium&&e.hp<=hpFloor&&s.noticeT===0){notice(!s.supportDone?'Равновесие · необходима командная помощь':'Остаточный сигнал сохранён · продолжайте контроль',2.8);}
    else if(e.hp<=0){if(e===s.boss)advancePhase();else kill(e);}
    return true;
  }
  function kill(e){
    s.kills++;
    if(rig){
     const gain=e.command54?60:e.elite?40:10;credit54(s,gain);s.tip54={msg:'+'+gain+' ◈',to:s.t+.8};
     if(e.command54||e.elite||s.kills===1||rand()<(s.safety<45?.46:.22)){
      const blue=e.elite||!e.command54&&s.safety>=45&&(s.kills%2===1);
      s.loot54.push({blue,x:e.x,y:e.y,age:0});
     }
    }
    if([2,5,8].includes(s.kills)){s.pattern14=++s.rank14;notice('ОРУЖИЕ +'+s.rank14+' · '+s.names14[s.pattern14],2.6)}
    s.signal=Math.max(18,s.signal-4);s.func=Math.min(96,s.func+4);s.energy=Math.min(100,s.energy+10);
    if(s.kills>=2)s.gearUnlock[1]=true;if(s.kills>=4)s.gearUnlock[2]=true;
    if(!rig&&s.kills%3===0)s.safety=clamp(s.safety+4,0,100);
    fx(e.x,e.y,'#72dfc7',14);event('node');
    if(e.elite){
      s.eliteDefeated=true;s.elite=null;s.stage='route';s.hazards.length=0;s.projectiles.length=0;
      s.energy=Math.min(100,s.energy+22);s.safety=Math.min(100,s.safety+6);s.focus=Math.min(100,s.focus+12);
      notice('МИНИ-БОСС ПОД КОНТРОЛЕМ · путь к главной арене открыт',4);event('eliteClear',{type:e.type,title:e.title});
      if(training==='waves')finish(true);return;
    }
    if(s.kills===2)notice('Монитор+ · доступно оборудование');
    else if(s.kills===4)notice('Double Check · доступно оборудование');
    else if(!alive().length)notice(s.wave===s.waveTotal?'Узлы контролируются · впереди элитный узел':'Сектор под контролем · автоход');
  }
  function advancePhase(){
    const b=s.boss;
    if(rig){
      b.step55++;b.limbs43[0].mut55=b.step55;s.marks55=[];s.lock55=-1;s.aim43=0;
      if(b.step55===2){
        b.hp=b.max=Math.round(b.max*.85);b.transition=1.15;b.attack=.8;b.telegraph=0;b.recover=0;b.cycle=0;
        b.phaseName=s.phaseName='ЛИНЬКА';s.projectiles=[];s.hazards=[];
        fx(b.x,b.y,'#c893ff',24);notice('Линька · поперечный луч',2);return
      }
    }
    s.phaseKills++;s.signal=Math.max(floorSignal(),s.signal-15);s.func=Math.min(100,s.func+14);s.safety=Math.min(100,s.safety+6);s.energy=Math.max(45,s.energy);
    s.hazards.length=0;s.projectiles.length=0;fx(b.x,b.y,info.theme,24);event('phase',{phase:s.phaseKills});
    if(b.phase===2){finish(true);return;}
    b.forecast41=b.fan43=null;b.phase++;b.phaseName=info.phase[b.phase];s.phaseName=b.phaseName;b.weak=info.weak[b.phase];b.altWeak=alternateWeak[mission]?.[b.phase]??null;b.control=0;
    b.max=Math.round(((info.baseHP||(mission?320:290))+b.phase*40)*diff.hp);b.hp=b.max;b.transition=1.35;b.attack=1.2;b.telegraph=0;b.recover=0;b.cycle=0;b.lastMod=-1;b.lastHit=b.lastFocus=b.lastCombo=-10;b.repeat=0;b.adaptation=false;setSupportPhase();s.supportFloorHits=0;
    notice('Фаза '+(rig?(b.step55+1)+'/4':(b.phase+1)+'/3')+' · '+b.phaseName,3);
    if(mission>=8)startCrisis(mission===8?'system':'coverage','comp'+b.phase);
    else if(s.phaseKills===1&&!s.crisisSeen.coverage)startCrisis('coverage');
  }
  function projectile(x,y,angle,speed=190,r=7,col='#ff8d82',damage=null,impact=null){
    if(s.hazards.length>=96)return;
    s.hazards.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,r,col,life:4.8,damage,impact});
  }
  function enemyFire(e){
    if(e.command54){for(const [j,a] of e.rays54.entries())projectile(e.x,e.y,a,(j%2?182:237)*diff.rate,7,'#ff9662',8);return}
    threat14(e);
    if(e.elite){eliteFire(e);return;}
    const a=Math.atan2(s.p.y-e.y,s.p.x-e.x),color=e.type==='drone'?'#cab1ff':'#ff8e83';
    if(e.type==='guard'){[-.15,.15].forEach(o=>projectile(e.x,e.y+15,a+o,185*diff.rate,7,color));}
    else if(e.type==='skirmisher'){[-.24,.24].forEach(o=>projectile(e.x,e.y+12,a+o,242*diff.rate,5,'#f6c574',5));}
    else if(e.type==='sniper'){projectile(e.x,e.y+12,e.angle,335*diff.rate,6,'#a8ccff',9);}
    else if(e.type==='jammer'){
      projectile(e.x,e.y+12,a,154*diff.rate,10,'#d5a1ef',5);
      if(s.scan>0&&!s.artifact){s.artifact='reverb';s.artifactText='Игровая помеха';notice('JAMMER · скан искажён',1.8);event('jammer');}
    }
    else if(e.type==='bulwark'){[-.34,0,.34].forEach(o=>projectile(e.x,e.y+18,a+o,161*diff.rate,8,'#e89b79',6));}
    else if(e.type==='leech')projectile(e.x,e.y+12,e.angle,205*diff.rate,8,'#b9f48e',5,'energy');
    else if(e.type==='mirror'){for(const offset of [-.28,0,.28])projectile(e.x,e.y+12,e.angle+offset,174*diff.rate,6,'#a9d1ff',5);}
    else if(e.type==='mine'){for(let j=0;j<5;j++)projectile(e.x,e.y+17,Math.PI/2+(j-2)*.29,160*diff.rate,7,'#ffcb7d',5);}
    else if(e.type==='relay'){projectile(e.x,e.y+12,a,195*diff.rate,7,'#f7afdf',5);}
    else if(e.type==='phantom'){for(const side of [-1,1])projectile(e.x+side*20,e.y+13,e.angle-side*.17,223*diff.rate,5,'#a4c5ff',5);}
    else if(e.type==='suppressor'){projectile(e.x,e.y+16,e.angle,180*diff.rate,11,'#eaa0f4',5,'focus');}
    else if(e.type==='charger'){e.charge=.36;for(const angle of [-.12,0,.12])projectile(e.x,e.y+15,e.angle+angle,258*diff.rate,5,'#ffae86',5);}
    else projectile(e.x,e.y+12,a,(e.type==='drone'?220:184)*diff.rate,e.type==='drone'?6:7,color);
    event('enemyFire',{enemy:e.type});
  }
  function eliteFire(e){
    const color=ELITE_COLOR[e.type],speed=({elite_bastion:158,elite_wraith:206,elite_conduit:171,elite_warden:181}[e.type]||175)*diff.rate;
    const impact=e.type==='elite_conduit'?'energy':e.type==='elite_warden'?'focus':null;
    if(e.pattern===0){for(const off of [-.42,-.21,0,.21,.42])projectile(e.x,e.y+25,e.angle+off,speed,7,color,6,impact);}
    else if(e.pattern===1){[65,155,250,345,435].forEach((x,i)=>{if(i!==e.safeLane)projectile(x,e.y+26,Math.PI/2,speed+15,9,color,6,impact);});}
    else{for(const side of [-1,1])for(const off of [-.14,0,.14])projectile(e.x+side*42,e.y+20,Math.PI/2-side*.30+off,speed+10,6,color,6,impact);}
    e.recover=1.12;e.cycle++;event('eliteFire',{enemy:e.type,pattern:e.pattern});
  }
// The simulation keeps the planned shots on the boss until the warning ends.
// Freeze each launch point and heading to match the preview exactly.
function planBoss41(b,mission,px){
 const water=mission===3,shots=[],ph=b.phase,k=b.pattern,down=Math.PI*.5;
 const put=(x,y,a,f,r)=>shots.push({x,y,a,f,r});
 const y=b.y+46;
 if(water){
   if(k===0){
    // A skewed crest with a moving opening.
    const gap=1+(b.cycle+ph*2)%6;
    for(let i=0;i<8;i++)if(i!==gap)put(40+60*i,y+17*Math.cos(i*.8),down,.89+.05*Math.sin(i),9+ph)
   }else if(k===1){
    for(const s of [-1,1])for(let j=0;j<3+ph;j++)
     put(250+s*187,y+12*j,down+s*(.25+j*.10),1+.025*j,7);
   }else{
    for(let i=-4;i<=4;i++)if(i!==0)put(b.x+i*12,y-3*Math.abs(i),down+i*.14,.85+.075*Math.abs(i),8);
   }
 }else{
   if(k===0){
    const x=Math.max(58,Math.min(442,px));
    for(let j=-1;j<=1;j++)put(x+j*40,y-8*Math.abs(j),down,1.25,12+ph);
    for(let j=0;j<ph;j++)put(x>250?60+j*78:440-j*78,y,down,1,10)
   }else if(k===1){
    for(const s of [-1,1])for(let j=0;j<3+ph;j++)
     put(b.x+77*s,y-8,down+s*(.12-j*.21),.83+.08*j,10);
   }else{
    const gap=(ph+b.cycle)%4;
    for(let i=0;i<4;i++)if(i!==gap){
     for(const s of [-1,1])put(64+124*i+s*21,y,down,1.15,11)
    }
   }
 }
 return shots
}

// All attack patterns use the same frozen fan for aiming, warnings and actual shots.
function forecast43(b){
 const list=[];
 const projectile=(x,y,a,speed,r,col,damage=null,impact=null)=>list.push({x,y,a,speed,r,col,damage,impact});
 const phase=b.phase,pattern=b.pattern;
     const color=(mission===2?['#63e1c4','#91dfff','#d6f1fa']:mission===3?['#e9aeeb','#c29af3','#ff94bc']:mission===10?['#eaa8ff','#68e3eb','#ffd08f']:['#f1ba86','#c5b0ff','#f7869e'])[phase];
    const speed=(175+phase*24)*diff.rate*(mission===2?1.10:mission===3?.94:1)*s.evo43.speed;
    if(mission===3||mission===4){
      for(const q of b.forecast41||planBoss41(b,mission,s.p.x))projectile(q.x,q.y,q.a,speed*q.f,q.r,mission===3?'#60efff':'#ff9252',mission===3?7:9);
      b.forecast41=null;
    }else if(mission===10){
      // Three distinct pattern families per phase; all warnings stay identical in timing/API.
      if(phase===0){
        if(pattern===0){for(let i=0;i<9;i++)projectile(b.x,b.y+38,b.angle+(i-4)*.13,speed,7,color,8);}
        else if(pattern===1){for(const x of [50,150,350,450])projectile(x,b.y+38,Math.PI/2,speed+28,10,color,9);}
        else {for(const side of [-1,1])for(let j=0;j<3;j++)projectile(b.x+side*56,b.y+30,Math.PI/2-side*.30+(j-1)*.12,speed+18,7,color,8);}
      }else if(phase===1){
        if(pattern===0){for(const side of [-1,1])for(let j=0;j<4;j++)projectile(b.x+side*65,b.y+28,b.angle-side*.25+(j-1.5)*.1,speed+20,6,color,8);}
        else if(pattern===1){for(const x of [80,200,300,420])projectile(x,b.y+44,Math.PI/2+(x<250?.24:-.24),speed+14,8,color,8);}
        else {for(let j=0;j<11;j++)projectile(b.x,b.y+30,Math.PI/2+(j-5)*.16,speed+(j%2?45:0),6,color,8);}
      }else{
        const safe=clamp(Math.round(((b.lock43??s.p.x)-50)/80),0,5);
        if(pattern===0){for(let i=0;i<8;i++)projectile(b.x,b.y+30,Math.PI/2+(i-3.5)*.19,speed*.92,8,color,8);}
        else if(pattern===1){for(let i=0;i<6;i++)if(i!==safe)projectile(50+80*i,b.y+44,Math.PI/2,speed+7,11,color,9);}
        else{for(const side of [-1,1])for(let j=0;j<3;j++)projectile(250+side*(175-j*25),b.y+25,Math.PI/2-side*(.28+j*.07),speed+20,8,color,8);}
      }
    }else if(pattern===0){
      const spread=phase===0?[-.37,-.19,0,.19,.37]:[-.53,-.35,-.17,0,.17,.35,.53];
      spread.forEach((o)=>projectile(b.x,b.y+39,b.angle+o,speed,8,color));
    }else if(pattern===1){
      // Clear lane pattern from fixed launch points; visible through warm telegraph.
      const lanes=[65,155,250,345,435],open=Math.round(((b.lock43??s.p.x)-65)/92);
      lanes.forEach((x,i)=>{if(i!==clamp(open+(b.cycle%2===0?1:-1),0,4))projectile(x,b.y+44,Math.PI/2,speed+15,12,color);});
    }else{
      for(let i=0;i<7+phase;i++){
        const angle=Math.PI/2+(i-(6+phase)/2)*.25;
        projectile(b.x+Math.cos(angle)*47,b.y+Math.sin(angle)*34,angle,speed+(i%2?35:0),7,color);
      }
    }

 list.sort((a,b)=>a.x+Math.cos(a.a)*120-b.x-Math.cos(b.a)*120);
 const count=Math.max(1,Math.floor(list.length*.38));
 list.forEach((q,i)=>q.side=i<count?0:i>=list.length-count?1:-1);
 b.fan43=list.filter(q=>q.side===-1||b.limbs43[q.side].hp>0);
 b.forecast41=b.fan43
}
// Each arch retains its spring velocity and damage until destroyed.
function archStep44(dt){
 for(const a of s.arch44){
  if(a.hp<=0)continue;
  a.flash=Math.max(0,a.flash-dt);a.cool=Math.max(0,a.cool-dt);
  a.v+=(-a.offset*89-a.v*9)*dt;a.offset+=a.v*dt;
  const p=s.p,hit=Math.abs(p.y-a.y)<56&&Math.abs(p.x-a.x)<48;
  let damage=0;
  if(hit&&p.dash>0&&!a.cool){damage=2;a.cool=.45}
  else if(hit&&!a.cool){p.x=a.x+49*a.sign;a.v=50}
  for(const h of s.hazards)if(h.life>0&&!h.beam14&&Math.abs(h.x-a.x)<26+h.r&&Math.abs(h.y-a.y)<39+h.r){
    h.life=0;damage++;if(damage>=a.hp)break
  }
  if(!damage)continue;
  a.v+=100;a.flash=.18;a.hp=Math.max(0,a.hp-damage);
  fx(a.x,a.y,a.col,a.hp?6:22);
  if(!a.hp){a.fell=s.t;s.focus=Math.min(100,s.focus+8);notice('Арка разрушена · +8 фокуса',1.1)}
 }
}

function cover43(dt){
 if(s.reveal43>0)return;
 const p=s.p;
 for(const v of s.cover43){
  if(v.hp<=0)continue;
  const dx=p.x-v.x,dy=p.y-v.y,d=Math.hypot(dx,dy),push=v.r+18-d;
  v.flash=Math.max(0,v.flash-dt);
  if(push>0){
   if(p.dash>0){v.hp=0;fx(v.x,v.y,v.color,22);s.energy=Math.min(100,s.energy+12);notice('Мембрана пробита · +12 энергии',1);continue}
   const nx=d?dx/d:1,ny=d?dy/d:0;
   v.vx-=nx*push*12;v.vy-=ny*push*12;
   p.x=clamp(p.x+nx*push*.48,34,466);p.y=clamp(p.y+ny*push*.48,s.boss?292:300,706)
  }
  v.vx+=((v.ox-v.x)*14-v.vx*6)*dt;v.vy+=((v.oy-v.y)*14-v.vy*6)*dt;
  v.x=clamp(v.x+v.vx*dt,28,472);v.y=clamp(v.y+v.vy*dt,322,646)
 }
}
function absorb43(h){
 for(const v of s.cover43)if(v.hp>0&&Math.hypot(h.x-v.x,h.y-v.y)<v.r+h.r){
  v.hp--;v.flash=.23;h.life=0;v.vx+=h.vx*.26;v.vy+=h.vy*.26;fx(v.x,v.y,v.color,v.hp?6:19);return true
 }
 return false
}
  function bossFire(b){
    const phase=b.phase,pattern=b.pattern;

    if(!b.fan43)forecast43(b);
    for(const q of b.fan43)if(q.side<0||b.limbs43[q.side].hp>0)projectile(q.x,q.y,q.a,q.speed,q.r,q.col,q.damage,q.impact);
    b.forecast41=b.fan43=null;
    b.recover=.92+(.16*(2-phase))+(mission===3?.12:0);b.attack=(difficulty==='hard'?1.9:2.22)-phase*.12-(mission===3?.14:mission===2?.08:0);b.recover*=s.evo43.plan===5?1.36:s.evo43.plan===0?1.14:1;b.attack/=s.evo43.tempo;b.cycle++;event('bossFire',{phase,pattern});
  }
  function updateFormation(){
    const group=alive();for(const e of group){e.protected=false;e.linkedTo=null;e.amplified=false;}
    for(const e of group.filter(e=>e.type==='relay')){
      const a=group.filter(x=>x.id!==e.id&&x.type!=='relay'&&!x.elite).sort((x,y)=>dist(e,x)-dist(e,y))[0];
      if(a){e.linkedTo=a.id;a.amplified=dist(e,a)<150;}
    }
    if(mission<4)return;
    const fragile=group.filter(e=>['jammer','sniper','leech','relay','suppressor'].includes(e.type));
    const used=new Set();
    for(const e of group.filter(e=>e.type==='guard'||e.type==='bulwark')){
      const a=fragile.filter(q=>!used.has(q.id)).sort((x,y)=>dist(e,x)-dist(e,y))[0];
      if(a){e.linkedTo=a.id;used.add(a.id);a.protected=dist(e,a)<140;}
    }
    for(const e of group.filter(e=>e.type==='drone')){
      const a=fragile.sort((x,y)=>dist(e,x)-dist(e,y))[0];if(a)e.linkedTo=a.id;
    }
  }
  function updateEnemy(e,dt,scrollDelta){
    if(e.hp<=0)return;
    grow44(e,dt);e.age+=dt;e.flash=Math.max(0,e.flash-dt);
    e.recover=Math.max(0,(e.recover||0)-dt);e.charge=Math.max(0,(e.charge||0)-dt);
    e.evading=(e.type==='phantom'||e.type==='elite_wraith')&&e.telegraph<=0&&e.recover<=0&&e.age%3.4<1;
    if(s.t-e.lastHit>1.5)e.mirrorActive=false;
    const spec=ENEMY_SPEC[e.type]||ENEMY_SPEC.crawler;
    let desiredX=e.baseX+Math.sin(e.age*(e.type==='skirmisher'?2.2:e.type==='sniper'?.43:.85)+e.id)*spec.span;
    const ally=e.linkedTo===null?null:alive().find(q=>q.id===e.linkedTo);
    if(mission>=4&&ally&&(e.role==='shield'||e.role==='support'))desiredX=ally.x+(e.baseX<ally.baseX?-34:34);
    if((mission>=4||e.type==='phantom')&&e.role==='flank'){const side=e.baseX<W/2?-1:1;desiredX=clamp(s.p.x+side*110+s.p.dirX*38,42,W-42)+Math.sin(e.age*1.8)*22;}
    const raider=['crawler','charger','skirmisher','phantom','leech'].includes(e.type);
    const phase=(e.age+(e.id%3)*.74)%6.4;
    const ramp=Math.min(1,Math.max(0,Math.min((phase-1.1)/1.35,(5.25-phase)/1.4)));
    const push=raider?ramp*ramp*(3-2*ramp):0;
    if(e.type!=='mine'){
     desiredX+=Math.sin(e.age*1.86+e.id*2.7)*Math.min(43,spec.span*.78);
     if(raider)desiredX+=(s.p.x-desiredX)*push*.42;
     for(const q of alive())if(q!==e&&Math.abs(e.y-q.y)<e.r+q.r+5){
       const gap=e.r+q.r+9-Math.abs(e.x-q.x);
       if(gap>0)desiredX+=Math.sign(e.x-q.x||e.id-q.id)*gap*1.35;
     }
    }
    const gait51=[0,1,2,1,0,1,2,0,2,0,2][mission];
    if(!ally&&raider){
     const beat=e.age*2.15+e.id;
     if(gait51===0)desiredX=e.baseX*.28+desiredX*.72;
     else if(gait51===1)desiredX+=27*Math.tanh(Math.sin(beat)*3);
     else desiredX+=23*Math.sin(beat*.77);
    }
    if(rig&&!ally&&e.type!=='mine')desiredX+=Math.sin(e.age*2.4+e.id)*23;
    if(e.command54)desiredX=mission%3===0?250+139*Math.sin(e.age*1.46):mission%3===1?s.p.x:250+139*Math.tanh(3*Math.sin(e.age*1.9));
    if(e.role55===0&&!e.command54)desiredX=e.baseX;
    if(e.telegraph>0)desiredX=e.x;
    if(e.charge>0)desiredX=clamp(e.x+Math.cos(e.angle)*95,36,W-36);
    e.x=clamp(e.x+(desiredX-e.x)*Math.min(1,dt*(mission>=4?4.5:12)),36,W-36);
    const maxY=s.p.y-Math.max(78,e.r+47), minY=76;
    // Maintain a forward-facing formation even while the camera advances. Never trap a surviving node below the hero.
    let desiredY=clamp(e.baseY+Math.sin(s.scroll*.008+e.id)*14+Math.sin(e.age*(e.type==='skirmisher'?3.0:1.5)+e.id)*(e.type==='skirmisher'?32:18)+Math.min(28,scrollDelta*10),minY,Math.max(minY,maxY));
    if(e.charge>0)desiredY=clamp(e.baseY+65,minY,Math.max(minY,maxY));
    if(ally&&e.role==='shield')desiredY=clamp(ally.y+45,minY,Math.max(minY,maxY));
    else if(ally&&e.role==='support')desiredY=clamp(ally.y-28,minY,Math.max(minY,maxY));
    if(raider)desiredY=desiredY*(1-push)+(e.baseY+s.p.y)*.5*push;
    else if(e.type!=='mine')desiredY+=Math.sin(e.age*1.78+e.id)*26+19;
    if(raider&&!ally){
     const beat=e.age*2.15+e.id;
     desiredY+=gait51===0?14*Math.pow(Math.max(0,Math.cos(beat)),4):gait51===1?32*Math.pow(Math.cos(beat),6):23*Math.sin(1.54*beat)
    }
    if(e.command54)desiredY=166+Math.max(0,Math.sin(e.age*1.85))*135;
    if(e.telegraph>0)desiredY=e.y;
    e.y=clamp(e.y+(desiredY-e.y)*Math.min(1,dt*3.5)+scrollDelta*.52,minY,Math.max(minY,maxY));
    e.attack-=dt*(e.command54?1.38:rig?1.09:1)*(ally&&e.role==='support'?1.32:1)*(e.amplified?1.32:1)*(1+(s.cl30?.tempo||0)/100);
    if(e.telegraph>0){e.telegraph-=dt;if(e.telegraph<=0){e.telegraph=0;enemyFire(e);e.attack=spec.rate/diff.rate;}}
    else if(e.attack<=0){
      e.telegraph=spec.warn;e.angle=Math.atan2(s.p.y-e.y,s.p.x-e.x);
      if(e.command54){
       const style=(mission+e.cycle++)%3;
       e.rays54=style===0?[-.5,-.25,0,.25,.5].map(v=>e.angle+v):style===1?Array.from({length:12},(_,j)=>j*Math.PI/6+e.age):[-.39,-.24,.24,.39].map(v=>e.angle+v);
       if(e.guard54===0)e.rays54=e.rays54.filter((_,j)=>j%3!==0);
       e.telegraph=.92
      }
      if(e.elite){e.pattern=e.cycle%3;e.safeLane=clamp(Math.round((s.p.x-65)/92),0,4);event('eliteTelegraph',{enemy:e.type,pattern:e.pattern});notice('МИНИ-БОСС · предупреждение атаки',1);}
    }
  }
// State is encounter-local. No account or patient data is profiled.
const genes43=[
 [0,'ИГЛЫ','#87f6ff','Быстрый залп',1.14,1,.95,1],
 [1,'ПАНЦИРЬ','#ffc366','Бейте после залпа',.96,1,1,1],
 [3,'МИРАЖ','#e697ff','Шире манёвр',1,1,1,1.34],
 [4,'ИМПУЛЬС','#ff8675','Чаще залпы',.94,1.18,.93,1],
 [5,'КОРОНА','#92e4ff','Дольше уязвимость',1.05,.95,1.02,.93],
 [12,'СПОРЫ','#a3f397','Быстрее рост',.92,.95,1.45,1]
];
function mutate43(dt){
 const plan=s.cl30?.plan;
 const cfg=genes43.find(g=>g[0]===plan)||genes43[[1,0,2,3,5,4,0,3,1,2,0][mission]??0];
 let a=s.evo43;
 if(!a||a.plan!==cfg[0]){
  const [id,name,color,hint,speed,tempo,regen,span]=cfg;
  a=s.evo43={plan:id,name,color,hint,speed,tempo,regen,span,age:0,travel:0,vx:0,firing:0,near:0,px:s.p.x,py:s.p.y,last:s.shots||0,tactic:'Наблюдение',mode:0};
 }
 const b=s.boss;if(!b)return;
 dt=Math.max(0,Math.min(.1,+dt||0));
 if(dt>0){
  const dx=s.p.x-a.px,dy=s.p.y-a.py,rate=1-Math.exp(-dt/1.65);
  a.travel+=rate*(Math.min(380,Math.hypot(dx,dy)/dt)-a.travel);
  a.vx+=rate*(Math.max(-280,Math.min(280,dx/dt))-a.vx);
  a.firing+=rate*((s.shots-a.last)/dt-a.firing);
  a.near+=rate*((s.p.y<415?1:0)-a.near);
  a.age+=dt;a.px=s.p.x;a.py=s.p.y;a.last=s.shots;
 }
 if(a.age>=1.2&&!b.telegraph&&a.age>=(a.next||0)){
  a.next=a.age+.7;
  a.mode=a.near>.52?1:a.travel>103?2:a.travel<40?3:a.firing>2.65?4:0;
  a.tactic=['Наблюдение','Отпор вблизи','Перехват','Пристрелка','Контрзалп'][a.mode]
 }
}
function tactic43(b){
 const a=s.evo43;
 // Preference differs by opponent and phase. Never chain the same pattern twice.
 const preferred=[null,2,1,0,2][a.mode];
 let pattern=preferred==null?(b.cycle+b.phase)%3:preferred;
 if(mission===3&&a.mode===3)pattern=2;
 if(mission===4&&a.mode===2)pattern=0;
 if(mission===10&&a.mode===1)pattern=1;
 if(pattern===a.previous)pattern=(pattern+1+(mission+b.phase)%2)%3;
 a.previous=pattern;
 b.pattern=pattern;
 const lead=a.mode===2?clamp(a.vx*.45,-67,67):0;
 b.lock43=clamp(s.p.x+lead,30,470);
 b.angle=Math.atan2(s.p.y-b.y,b.lock43-b.x);
}

  function updateBoss(dt){
    mutate43(dt);
    const b=s.boss;if(!b||b.hp<=0)return;
    b.flash=Math.max(0,b.flash-dt);if(s.reveal43)s.reveal43=Math.max(0,s.reveal43-dt/2);if(b.transition<=0)limbUpdate43(b,dt);
    if((mission===2||mission===10&&b.phase===1)&&s.t-b.lastHit>2.6){b.repeat=0;b.adaptation=false;}
    if(!b.telegraph){
   const tribe=mission===10?b.phase:[0,1,2,1,0,1,2,0,2,0,2][mission];
   const t=s.t*(.55+.085*b.phase+mission*.013),w=s.evo43.span;
   // Heavy brace, lateral feline pounce and a diving figure of eight.
   b.x=250+(tribe===0?Math.tanh(2*Math.sin(t*.82))*46:tribe===1?Math.tanh(1.75*Math.sin(t*1.22))*88:Math.sin(t)*79)*w;
   b.y=151+(tribe===0?21*Math.pow(Math.max(0,Math.cos(t*2)),4):tribe===1?23*Math.pow(Math.cos(t*1.22),8):18*Math.sin(2*t))
  }
    if(b.transition>0){b.transition=Math.max(0,b.transition-dt);return;}
    b.recover=Math.max(0,b.recover-dt);
    if(b.telegraph>0){b.telegraph-=dt;if(b.telegraph<=0){b.telegraph=0;bossFire(b);}return;}
    b.attack-=dt*(1+(s.cl30?.tempo||0)/100);
    if(b.attack<=0){
      tactic43(b);b.telegraph=.86-b.phase*.07;
      if(mission===3||mission===4){
       b.forecast41=planBoss41(b,mission,b.lock43);
       b.telegraph+=.21;
       notice((mission===3?['Волна · ищите разрыв','Встречные течения','Водоворот · держитесь в просвете']:['Удар лавы · уйдите вбок','Залп из кулаков','Разлом · ищите проход'])[b.pattern],b.telegraph)
      }else notice('ПРЕДУПРЕЖДЕНИЕ · смените позицию',.9);forecast43(b);event('telegraph',{pattern:b.pattern});
    }
  }
  function step(dt,input={}){
    if(s.lab55&&s.mode==='play'){
     const a=s.lab55,delta=clamp(dt,0,.05);
     a.t+=delta;
     if(a.t>.32){
      a.x=clamp(a.x+delta*245*(input.x??((input.right?1:0)-(input.left?1:0))),46,454);
      a.y=clamp(a.y+delta*245*(input.y??((input.down?1:0)-(input.up?1:0))),180,642);
      for(let j=0;j<2;j++)if(Math.hypot(a.x-131-j*238,a.y-304)<76)action('lab55',1+j)
     }
     return
    }
    if(s.mode!=='play')return;
    dt=clamp(Number(dt)||0,0,.05);if(!dt)return;
    const p=s.p;s.t+=dt;s.elapsed+=dt;
    if(path56(1,1)&&s.p.inv<=0)s.bar54=Math.min(cap54,s.bar54+dt*1.5);
    if(equip56(5)&&s.t>=(s.drone56||0)){const a=alive()[0]||s.boss;if(a){s.drone56=s.t+1.1;let x=s.p.x+45*Math.cos(s.t*3);makeShot(x,s.p.y-27,Math.atan2(a.y-s.p.y+27,a.x-x),s.active,.85)}}s.noticeT=Math.max(0,s.noticeT-dt);
    for(const k of ['fire','inv','dash','dashCD'])p[k]=Math.max(0,p[k]-dt);
    for(const k of ['salvo14','pulse14','scan','scanCD','over','overCD','shield','supportCD','supportWindow','comboCD'])s[k]=Math.max(0,s[k]-dt);
    s.nav.cooldown=Math.max(0,s.nav.cooldown-dt);
    for(let i=0;i<3;i++)s.gearCD[i]=Math.max(0,s.gearCD[i]-dt);
    if(s.scan===0){s.artifact=null;s.artifactText='';}
    let dx=(input.right?1:0)-(input.left?1:0),dy=(input.down?1:0)-(input.up?1:0);
    if(Number.isFinite(input.x)&&Number.isFinite(input.y)){dx=input.x;dy=input.y;}
    const norm=Math.hypot(dx,dy);p.moving=norm>.01||p.dash>0;if(norm>1){dx/=norm;dy/=norm;}
    if(norm>.01&&p.dash<=0){p.dirX=dx;p.dirY=dy;}
    const speed=p.dash>0?580:226*(1+.05*fast+(equip56(3)?.13:0));
    if(p.dash>0){dx=p.dirX;dy=p.dirY;}
    if(s.reveal43>0){dx=dy=0;p.moving=false}
    const oldY=p.y; p.x=clamp(p.x+dx*speed*dt,34,W-34);
    p.y=clamp(p.y+dy*speed*dt,s.boss?292:300,H-54);
    let scrollDelta=0;
    if(training!=='navigation'&&!s.boss){
      const routeStop=routeStops[s.wave-1]||routeLength;
      let allowed=routeStop;
      if(alive().length===0)allowed=Math.min(routeLength,routeStop+32);
      const next=clamp(s.scroll+dt*(alive().length?48:193),0,allowed);
      scrollDelta=next-s.scroll;s.scroll=next;p.moving=p.moving||scrollDelta>0;
      if(!alive().length&&s.wave<s.waveTotal&&s.scroll>=routeStop-1)spawnWave(s.wave);
      else if(!alive().length&&s.wave===s.waveTotal&&s.scroll>=routeLength-1){
        s.scroll=routeLength;
        if(!s.eliteDefeated)spawnElite();else if(training==='waves')finish(true);else spawnBoss();
      }
    }
    s.progress=clamp(s.scroll/routeLength,0,1);
    s.energy=clamp(s.energy+dt*(input.fire?12:26)*(1+.07*upgrades.efficiency),0,100);
    if(input.fire&&!s.reveal43)shoot(input.pointer50);
    updateFormation();if(rig){director55(dt);if(s.lab55||s.mode!=="play")return}
    if(rig)s.loot54=s.loot54.filter(d=>{
     d.age+=dt;d.y+=(89+scrollDelta*8)*dt;
     const len=Math.hypot(p.x-d.x,p.y-d.y);
     if(len<(equip56(4)?175:85)){d.x+=(p.x-d.x)*dt*5;d.y+=(p.y-d.y)*dt*5}
     if(len<41){
       const field=d.blue?'bar54':'safety',cap=d.blue?cap54:100,amount=Math.min(cap-s[field],(d.blue?19:15)+brew*4);
       s[field]+=amount;
       if(path56(4,1)){const other=d.blue?'safety':'bar54';s[other]=Math.min(d.blue?100:cap54,s[other]+8)}
       if(path56(4,2))s.over=Math.max(s.over,3);fx(p.x,p.y,d.blue?'#7adfff':'#82ffaa',13);
       s.tip54={msg:(d.blue?'Щит':'HP')+(amount>0?' +'+Math.ceil(amount):' · макс.'),to:s.t+1.1};return false
     }return d.y<H+22&&d.age<11
    });
    drops44(dt,scrollDelta);for(const e of s.enemies)updateEnemy(e,dt,scrollDelta);
    cover43(dt);updateBoss(dt);if(!s.reveal43)archStep44(dt);
    // Mutate arrays in place only after collision resolution, since phase transitions can clear them.
    for(const shot of [...s.projectiles]){
      if(s.mode!=='play'||!s.projectiles.includes(shot))break;
      if(shot.rocket14)guide14(shot,dt);
      if(shot.curve14){const a=shot.angle14+shot.curve14*Math.cos((1.2-shot.life)*19);shot.vx=shot.speed14*Math.cos(a);shot.vy=shot.speed14*Math.sin(a)}
      if(shot.arm43&&s.boss){
        const dest=s.boss,dx=dest.x+84*shot.arm43-shot.x,dy=dest.y+10-shot.y;
        const speed=Math.hypot(shot.vx,shot.vy),angle=Math.atan2(shot.vy,shot.vx);
        const offset=Math.atan2(dy,dx)-angle,turn=clamp(Math.atan2(Math.sin(offset),Math.cos(offset)),-dt*1.6,dt*1.6);
        shot.vx=Math.cos(angle+turn)*speed;shot.vy=Math.sin(angle+turn)*speed
      }
      shot.life-=dt;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;
      if(rig&&shot.lock55>=0&&s.boss){part55(shot,s.boss);continue}
      const wall=s.wall55;
      if(wall&&!wall.open&&Math.hypot(wall.x-shot.x,wall.y-shot.y)<35+shot.r){
        wall.hp=Math.max(0,wall.hp-shot.damage);shot.life=0;fx(shot.x,shot.y,'#ffcc94',6);
        if(!wall.hp){wall.open=true;s.targetWall55=false;shatter55(wall.x,wall.y,'#7efad4');notice('Войдите в портал',2)}continue
      }
      if(shot.wall55)continue;
      if(shot.arm43&&s.boss){limbHit43(shot,s.boss);continue}
      const targets=[...alive(),...(s.boss&&s.boss.hp>0?[s.boss]:[])];
      for(const e of targets)if(Math.hypot(e.x-shot.x,e.y-shot.y)<(e.r||24)+shot.r){
        if(hit(e,shot)){shot.life=0;break;}
      }
    }
    s.projectiles=s.projectiles.filter(q=>q.life>0&&q.x>-20&&q.x<W+20&&q.y>-30&&q.y<H+10);
    for(const h of s.hazards){
      if(h.life<=0)continue;
      if(h.beam14){h.life-=dt;if(h.source14.hp<=0){h.life=0;continue}
        if(h.life<=.44&&h.life>0&&!h.hit14&&Math.abs(h.x-p.x)<24){takeDamage(11);h.hit14=true}continue}
      if(h.rocket14&&h.life>3.8){let a=Math.atan2(h.vy,h.vx),d=Math.atan2(p.y-h.y,p.x-h.x)-a;a+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-dt*1.4,dt*1.4);h.vx=Math.cos(a)*225;h.vy=Math.sin(a)*225}
      h.life-=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.life>0&&absorb43(h))continue;
      if(s.mode==='play'&&Math.hypot(h.x-p.x,h.y-p.y)<h.r+19){h.life=0;takeDamage(h.damage??(s.boss?11:7),h.impact);}
    }
    s.hazards=s.hazards.filter(q=>q.life>0&&q.x>-45&&q.x<W+45&&q.y>-45&&q.y<H+45);
    for(const q of s.fx){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}s.fx=s.fx.filter(q=>q.life>0);
  }
  function action(name,value){
    if(s.reveal43>0&&s.mode==='play'&&['salvo14','combo','pulse14','overdrive','dash'].includes(name))return false;
    if(s.lab55&&name!=='pause'&&name!=='resume'){
     if(name==='lab55'){if(value===1){s.safety=Math.min(100,s.safety+32);s.bar54=s.cap54}else{s.over=14;s.energy=100;s.focus=100} s.lab55=0;s.p.inv=1.6;return true}return false
    }
    if(name==='lock55'&&s.boss?.parts55?.[value]?.hp){s.aim43=0;s.lock55=value;return true}
    if(name==='aim43'){s.lock55=-1;
      if(!s.boss||s.mode!=='play'||![-1,0,1].includes(value))return false;
      if(value&&s.boss.limbs43[value<0?0:1].hp<=0)return false;
      s.aim43=value;return true
    }
    if(name==='restart'){init();return true;}
    if(name==='pause'&&s.mode==='play'){s.mode='pause';return true;}
    if((name==='pause'||name==='resume')&&s.mode==='pause'){s.mode='play';return true;}
    if(name==='review'&&s.mode==='crisis'){s.reviewed=true;event('review');return true;}
    if((name==='continue'||name==='resume')&&s.mode==='crisis'&&s.reviewed){
      const kind=s.crisis;s.crisis=null;s.crisisToken=null;s.reviewed=false;s.mode='play';s.hazards.length=0;
      if(kind==='system')s.safety=Math.max(s.safety,62);
      s.p.inv=1.6;notice('Переоценка завершена · продолжайте контроль',2.8);event('continue');return true;
    }
    if(s.mode==='navigation'){
      const n=s.nav;
      if(name==='navMove'){
        if(value&&Number.isFinite(Number(value.x))&&Number.isFinite(Number(value.y))){n.x=clamp(Number(value.x),0,1);n.y=clamp(Number(value.y),0,1);n.quality=navQuality(n);return true;}
        return false;
      }
      if(name==='navConfirm'||name==='navCancel'){
        // Optional Alpha 0.9 visual clarity is an arcade image-quality score only.
        // Legacy coordinate-only calls remain valid; a provided bad score leaves the puzzle open.
        if(name==='navConfirm'&&value&&Object.prototype.hasOwnProperty.call(value,'clarity')){
          const clarity=Number(value.clarity);
          if(!Number.isFinite(clarity)||clarity<55||clarity>100){notice('Фантом · улучшите качество условного изображения',1.8);event('navClarityGate');return false;}
        }
        const ok=name==='navConfirm'&&Math.hypot(n.x-n.targetX,n.y-n.targetY)<=n.radius;
        n.verified=ok;n.active=false;n.cooldown=ok?9:5;s.mode='play';
        if(ok){n.successes++;s.scan=Math.max(s.scan,5.5);s.artifact=null;s.artifactText='';focusGain(10);s.p.inv=Math.max(s.p.inv,.5);notice('Навигация подтверждена · игровой бонус');}
        else notice(name==='navCancel'?'Навигация закрыта':'Метка не совпала · повторите позже');
        event('navResult',{verified:ok,cancelled:name==='navCancel',quality:n.quality});
        if(ok&&training==='navigation')finish(true);return true;
      }
      return false;
    }
    if(s.mode!=='play')return false;
    if(['pattern14','salvo14','pulse14'].includes(name))return super14(name);
    if(name==='plan'){if(s.t>0||s.shots>0||!value||typeof value!=='object')return false;applyPlan(value);event('plan',{...s.plan});return true;}
    if(name==='navStart')return startNavigation();
    if(name==='module'||name==='cycle'){
      s.active=name==='cycle'?(s.active+1)%MODULES.length:clamp(Math.floor(Number(value)||0),0,MODULES.length-1);updateComboCost();event('module',{module:s.active});return true;
    }
    if(name==='comboModule'){const n=Number(value);if(!Number.isInteger(n)||n<0||n>=MODULES.length||n===s.active)return false;s.comboModule=n;updateComboCost();event('comboModule',{module:n});return true;}
    if(name==='combo')return fireCombo();
    if(name==='support'){
      if(!SUPPORT.includes(value)||s.supportCD>0)return false;
      if(s.boss&&s.boss.transition>0&&mission>=2){notice('Подождите стабилизации новой фазы',1.5);return false;}
      s.supportType=value;s.supportUses++;s.supportHistory[value]++;s.supportCD=(perk.supportCD||5)*(1-.05*(s.cl30?.links||0));s.supportWindow=4.5;
      const unlocked=supportMission&&s.boss&&s.supportNeeded===value&&!s.supportDone;
      if(unlocked){s.supportDone=true;s.supportUnlocked=true;s.boss.recover=Math.max(s.boss.recover,1.35);}
      // "Support" here means RPG resource actions, not a medical intervention.
      // It can be used even if the module energy reserve is empty.
      if(value==='education'){focusGain(14*(perk.supportBoost||1));s.energy=Math.min(100,s.energy+6*(perk.supportBoost||1));}
      if(value==='pacing'){s.func=Math.min(100,s.func+8*(perk.supportBoost||1));s.energy=Math.min(100,s.energy+12*(perk.supportBoost||1));}
      if(value==='coordination'){s.safety=Math.min(100,s.safety+10*(perk.supportBoost||1));s.shield=Math.max(s.shield,3.4*(perk.shield||1));}
      if(mission>=2)s.signal=Math.max(floorSignal(),s.signal-3);
      notice(SUPPORT_NAMES[value]+(unlocked?' · фаза открыта':supportMission&&s.boss&&!s.supportDone?' · требуется '+SUPPORT_NAMES[s.supportNeeded]:' · игровая поддержка'),3);
      event('support',{supportType:value,unlocked});return true;
    }
    if(name==='gearSelect'){const g=clamp(Math.floor(Number(value)||0),0,2);if(!s.gearUnlock[g]){notice('Оборудование ещё недоступно');return false;}s.gear=g;return true;}
    if(name==='scan'){
      if(s.scanCD>0)return false;s.scanUses++;s.scan=(perk.scanLen||5.2)+(path56(3,1)?4:0);s.scanCD=(perk.scanCD||7)*(s.cl30?.mod40===3?.7:1);
      s.artifact=artifacts[s.scanCount++%artifacts.length];s.artifactText=artifactLabels[s.artifact]||'';
      if(!s.artifact)focusGain(6);
      notice(s.artifact?('Артефакт · '+s.artifactText+' · УЗ-сканер+'):'Скан подтверждён · уязвимость доступна',2.8);event('scan');return true;
    }
    if(name==='gear'){
      const g=Number.isInteger(value)?clamp(value,0,2):s.gear;
      if(!s.gearUnlock[g]||s.gearCD[g]>0)return false;
      s.gear=g;
      if(g===0){const improved=s.scan===0||!!s.artifact;s.artifact=null;s.artifactText='';s.scan=Math.max(s.scan,5.5);if(improved)focusGain(6);s.gearCD[g]=10;notice('УЗ-сканер+ · чистое изображение');}
      if(g===1){s.shield=5*(perk.shield||1);s.gearCD[g]=16;notice('Монитор+ · защита активна');}
      if(g===2){s.energy=Math.min(100,s.energy+25);s.scanCD=Math.max(0,s.scanCD-2.5);s.gearCD[g]=15;notice('Double Check · резерв пополнен');}
      event('gear',{gear:g});return true;
    }
    if(name==='dash'){
      if(s.p.dashCD>0)return false;
      s.p.dash=path56(2,2)?.28:.18;s.p.dashCD=s.cl30?.mod40===5?1.4:2.1;if(path56(2,1))s.p.dashCD*=.55;s.p.inv=Math.max(s.p.inv,s.p.dash+.06);fx(s.p.x,s.p.y,'#80d9e1',9);event('dash');return true;
    }
    if(name==='overdrive'){
      if(s.overCD>0||s.focus<55){notice('OVERDRIVE · нужен фокус 55 и готовность');return false;}
      s.focus-=55;s.over=path56(3,2)?9:5;s.overCD=16;s.energy=Math.min(100,s.energy+18);s.signal=Math.max(floorSignal(),s.signal-3);notice('OVERDRIVE · тактическое окно');event('overdrive');return true;
    }
    return false;
  }
  const api={state:s,step,action,drainEvents(){const events=s.events.slice();s.events.length=0;return events;}};
  api.mutate43=mutate43;init();mutate43(0);if(options.preview42){api.previewLimb43=dt=>limbUpdate43(s.boss,dt);s.previewInfo42=info;s.enemies=[];spawnBoss();s.mode='play';s.crisis=null;s.p.inv=0;s.events.length=0}return api;
}
if(typeof module!=='undefined'&&module.exports)module.exports={createGame};

/* CLINICAL07 · educational editorial content, no procedural clinical instructions.
   IDs match campaign07: mission 0/1/2/3, modules 0…5.
   All game roles and numeric values are fictional. */
const CLINICAL07 = {
  "disclaimer": "NOCICEPTOR — художественная образовательная игра, а не медицинский тренажёр с доказанной валидностью. Карта, слабости противников, игровые эффекты и уровни — метафоры. Не используйте их для диагностики, выбора блокады, техники вмешательства, назначения лекарств или лечения пациента.",
  "sources": [
    {"id":"iasp-terms","title":"IASP · Terminology","url":"https://www.iasp-pain.org/resources/terminology/"},
    {"id":"iasp-pain","title":"IASP · Revised Definition of Pain","url":"https://www.iasp-pain.org/publications/iasp-news/iasp-announces-revised-definition-of-pain/"},
    {"id":"iasp-neuro","title":"IASP · Neuropathic Pain in the Clinic (2026)","url":"https://www.iasp-pain.org/wp-content/uploads/2026/04/GY-Neuropathic-Pain-in-the-Clinic-A-Guide-for-Clinicians.pdf"},
    {"id":"nice-chronic","title":"NICE NG193 · Chronic pain (published 2021)","url":"https://www.nice.org.uk/guidance/ng193"},
    {"id":"nysora-upper","title":"NYSORA · Upper Extremity Blocks","url":"https://www.nysora.com/pain-management/ultrasound-guided-upper-extremity-blocks/"},
    {"id":"nysora-axillary","title":"NYSORA · Axillary Brachial Plexus Block","url":"https://www.nysora.com/regional-anesthesia/techniques/ultrasound-guided-axillary-brachial-plexus-block/"},
    {"id":"nysora-supra","title":"NYSORA · Supraclavicular Brachial Plexus Block","url":"https://www.nysora.com/regional-anesthesia/techniques/ultrasound-guided-supraclavicular-brachial-plexus-block/"},
    {"id":"nysora-fascia","title":"NYSORA · Fascia Iliaca Block","url":"https://www.nysora.com/regional-anesthesia/techniques/ultrasound-guided-fascia-iliaca-block/"},
    {"id":"nysora-pvb","title":"NYSORA · Thoracic Paravertebral Block","url":"https://nysora.com/education-news/tips-for-the-thoracic-paravertebral-block-transverse-scan/"},
    {"id":"nysora-adductor","title":"NYSORA · Saphenous (Adductor Canal) Block","url":"https://www.nysora.com/regional-anesthesia/techniques/ultrasound-guided-saphenous-subsartorius-adductor-canal-nerve-block/"}
  ],
  "modules": [
    {"id":"plexus","name":"PLEXUS","short":"Плечевое сплетение","region":"Верхняя конечность","role":"Широкая зона игрового покрытия","mechanism":"Метафора регионарного воздействия на передачу сигналов по плечевому сплетению.","caution":"PLEXUS — собирательный образ, а не конкретный доступ или инструкция. Разные доступы дают разное покрытие.","color":"#63dfca","sources":["nysora-upper"]},
    {"id":"axillary","name":"AXILLARY","short":"Подмышечный доступ","region":"Локоть, предплечье, кисть","role":"Точный быстрый импульс","mechanism":"Подмышечный доступ к плечевому сплетению анатомически связан с его конечными ветвями.","caution":"Не путать с изолированной блокадой подмышечного нерва; условный игровой эффект не предсказывает клиническое покрытие плеча.","color":"#a6b8ff","sources":["nysora-axillary"]},
    {"id":"supra","name":"SUPRA","short":"Надключичный доступ","region":"Верхняя конечность, преимущественно рука дистальнее плеча","role":"Тяжёлый кольцевой импульс","mechanism":"Связь с компактным расположением элементов плечевого сплетения в надключичной области.","caution":"Игровая сила не означает клиническое превосходство. Покрытие плечевого сустава нельзя считать гарантированным.","color":"#f3bc78","sources":["nysora-supra"]},
    {"id":"fascia","name":"FASCIA","short":"Блокада подвздошной фасции","region":"Тазобедренная область, передняя поверхность бедра","role":"Расходящаяся волна в игровом секторе","mechanism":"Fascia iliaca block связан с путями прохождения бедренного и латерального кожного нерва бедра; охват может различаться.","caution":"Анатомическая ассоциация, не обещание полной анальгезии тазобедренной области или лечения хронической боли.","color":"#7cdf9a","sources":["nysora-fascia"]},
    {"id":"paravertebral","name":"PARAVERTEBRAL","short":"Грудная паравертебральная блокада","region":"Грудная стенка, преимущественно одна сторона","role":"Сегментарный энергетический импульс","mechanism":"Образ сегментарного регионарного воздействия рядом с грудными спинномозговыми нервами.","caution":"Область и эффект зависят от клинической ситуации. Не универсальный ответ на боль в груди и не руководство к вмешательству.","color":"#f2a6eb","sources":["nysora-pvb"]},
    {"id":"adductor","name":"ADDUCTOR","short":"Блокада приводящего канала","region":"Медиальная область колена и голени","role":"Направленный поддерживающий импульс","mechanism":"Ассоциация с подкожным нервом и его чувствительной территорией, включающей медиальную поверхность голени и область колена.","caution":"Не эквивалент обезболиванию всего колена; не гарантия отсутствия двигательного эффекта.","color":"#87cbff","sources":["nysora-adductor"]}
  ],
  "missions": [
    {"id":"crusher","name":"THE CRUSHER","zone":"Предплечье и кисть","mechanism":"Преимущественно ноцицептивная боль","brief":"В SIGNAL CATHEDRAL разлом тканей создаёт мощный поток охранительных сигналов. Найти безопасное игровое покрытие, снизить сигнал, сохранить функцию.","phases":[{"name":"CARAPACE","lesson":"Распознать сигналы угрозы и оценить резерв безопасности."},{"name":"PHANTOM CORE","lesson":"Учитывать неполное игровое покрытие — не всё решает одна атака."},{"name":"INFERNAL TITAN","lesson":"Условный остаточный сигнал не отменяет достигнутой цели."}],"debrief":"Реальная боль и ноцицепция различны. В клинике оценивают жалобы, функцию, безопасность и результат, а не только сигнал.","objective":"Контролировать поток, сохранить функцию и безопасность."},
    {"id":"delta","name":"DELTA TITAN","zone":"Плечевой пояс и верхняя конечность","mechanism":"Преимущественно ноцицептивная боль","brief":"В MANTLE FORGE распределены разные сигнальные контуры. Они не обязаны соответствовать одному нерву: контролируй поле, ищи слабости и не обещай абсолютного обезболивания.","phases":[{"name":"STORM MANTLE","lesson":"Карта зоны помогает ориентироваться, но не заменяет оценку."},{"name":"TRIAD WYRM","lesson":"Комбинация игровых модулей не равна назначению нескольких реальных блокад."},{"name":"DELTA ECLIPSE","lesson":"Оценить достигнутую функцию и остаточный сигнал."}],"debrief":"Названия AXILLARY и SUPRA обозначают доступы к плечевому сплетению, не точные показания к обезболиванию плечевого сустава.","objective":"Управлять покрытием и пересматривать тактику при нехватке безопасности."},
    {"id":"echo","name":"THE ECHO","zone":"Соматосенсорная система · механизм, не область тела","mechanism":"Нейропатическая боль","brief":"В вымышленной сети после повреждения пути связи сигналы продолжают отражаться. Не принимай силу вспышек за масштабы травмы. Контролируй ритм, изучай связь и используй поддержку.","phases":[{"name":"BROKEN CIRCUIT","lesson":"Нейропатическая боль предполагает заболевание или поражение соматосенсорной системы; характерные ощущения сами по себе диагноз не доказывают."},{"name":"ECHO CORE","lesson":"Изменённая нервная передача может сохранять симптом и после исходного события; одного воздействия не всегда достаточно."},{"name":"NEURAL STORM","lesson":"Сочетать игровой контроль сигнала с поддержкой, функцией и безопасностью."}],"debrief":"Не вся хроническая боль нейропатическая. Ни один игровой блок не является универсальным решением: в реальной практике необходимы уточнение механизма и персонализированная стратегия.","objective":"Снизить игровой сигнал, применить поддержку и восстановить доступную функцию без требования полного исчезновения боли."},
    {"id":"storm","name":"TIDAL WRAITH","zone":"Распределённая обработка боли · механизм, не область тела","mechanism":"Ноципластическая боль","brief":"В вымышленной сети усилители нарастают, хотя карта тканей не объясняет мощность сигнала. Боль реальна. Перестрой стратегию: объяснение, дозированная активность и командная поддержка важнее усиления огневой мощи.","phases":[{"name":"GAIN","lesson":"Ноципластический механизм связан с изменённой ноцицепцией, когда её нельзя полностью объяснить повреждением ткани или заболеванием соматосенсорного пути."},{"name":"NETWORK","lesson":"Используй несколько подходов. Это не доказательство, что «боль у пациента в голове»; отрицать переживание недопустимо."},{"name":"STORM HEART","lesson":"Цель — достижимая функция и участие в жизни; остаточная боль может сохраняться."}],"debrief":"Ноципластическая боль не синоним психогенной или вымышленной боли. Механизмы могут сосуществовать. Игра условно награждает поддержку и функциональный результат, не обещает излечение.","objective":"Изменить игровой режим сети мультимодальными действиями и сохранить функцию: обычного огня недостаточно."}
  ],
  "entries": [
    {"id":"pain-vs-nociception","title":"Боль ≠ ноцицепция","text":"Ноцицепция описывает нервную обработку повреждающих стимулов. Боль — индивидуальный чувственный и эмоциональный опыт; по одному сигналу нервной системы нельзя установить, что ощущает человек. В игре HUD — условная модель, а не измеритель боли пациента.","sourceIds":["iasp-pain","iasp-terms"],"unlock":"start"},
    {"id":"nociceptive","title":"Ноцицептивный механизм","text":"Связан с активацией ноцицепторов при повреждении не-нервных тканей или угрозе такого повреждения. Другие механизмы могут присутствовать одновременно.","sourceIds":["iasp-terms"],"unlock":"crusher"},
    {"id":"mapping","title":"Карта не равна клиническим показаниям","text":"Анатомическая схема показывает ориентировочные территории. Реальное решение зависит от конкретной операции, индивидуальной анатомии, рисков и оценки результатов. Игровая уязвимость не является показанием к блокаде.","sourceIds":["nysora-upper","nysora-axillary","nysora-supra"],"unlock":"start"},
    {"id":"plexus-lesson","title":"Плечевое сплетение","text":"PLEXUS в игре — собирательная метафора. Подмышечный и надключичный доступы связаны с разными уровнями плечевого сплетения, отличаются покрытием и рисками. Не существует одного одинакового для всех вмешательств эффекта.","sourceIds":["nysora-upper","nysora-axillary","nysora-supra"],"unlock":"delta"},
    {"id":"fascia-lesson","title":"Подвздошная фасция","text":"FASCIA связан с зоной таза и передней поверхности бедра. Регионарный охват может быть переменным; этот игровой модуль не заменяет клиническую оценку.","sourceIds":["nysora-fascia"],"unlock":"start"},
    {"id":"pvb-lesson","title":"Грудная паравертебральная зона","text":"PARAVERTEBRAL напоминает о сегментарном характере распределения регионарной анальгезии грудной стенки. В игре это самостоятельный импульс, без воспроизведения реальной техники.","sourceIds":["nysora-pvb"],"unlock":"start"},
    {"id":"adductor-lesson","title":"Приводящий канал","text":"ADDUCTOR ассоциирован с зоной подкожного нерва, особенно медиальной частью голени и области колена. Не эквивалент полной анальгезии всего сустава.","sourceIds":["nysora-adductor"],"unlock":"start"},
    {"id":"neuropathic","title":"Нейропатическая боль","text":"Возникает на фоне поражения или заболевания соматосенсорной системы. Возможны жжение, электрические ощущения или болезненность от обычно неболевого стимула, но только по описанию такой диагноз не устанавливается.","sourceIds":["iasp-terms","iasp-neuro"],"unlock":"echo"},
    {"id":"nociplastic","title":"Ноципластическая боль","text":"Механизм связан с изменённой ноцицепцией, когда боль нельзя объяснить обычным повреждением тканей или заболеванием соматосенсорной системы в достаточной степени. Отсутствие простого структурного объяснения не делает переживание менее действительным.","sourceIds":["iasp-terms","iasp-pain"],"unlock":"storm"},
    {"id":"mixed","title":"Смешанные механизмы","text":"Нейропатические, ноцицептивные и ноципластические компоненты не обязаны быть взаимоисключающими. Художественные боссы разделяют механизмы ради понятности игровых задач; реальные пациенты не делятся на такие классы.","sourceIds":["iasp-terms","iasp-neuro"],"unlock":"start"},
    {"id":"multimodal","title":"Мультимодальность","text":"Разные аспекты боли, функции и участия требуют индивидуального плана. Для хронической первичной боли рекомендации NICE обсуждают физическую активность, подходы ACT/КПТ и участие человека в выборе помощи. Это не рецепт для конкретного пациента и не утверждение, что ноципластическая боль тождественна хронической первичной боли.","sourceIds":["nice-chronic","iasp-pain"],"unlock":"storm"},
    {"id":"residual","title":"Остаточная боль и выигрыш","text":"Цель реабилитации и помощи определяется вместе с пациентом и не всегда сводится к нулю на шкале. Условная победа в NOCICEPTOR оценивает долю достигнутой функции и безопасное управление переживанием боли, не излечение.","sourceIds":["nice-chronic","iasp-pain"],"unlock":"crusher"}
  ],
  "multimodal":[
    {"id":"education","name":"Объяснение","description":"Игровая репрезентация уважительного объяснения механизмов и совместного понимания цели. Не означает, что боль воображаемая или что объяснение гарантированно снизит боль."},
    {"id":"pacing","name":"Дозирование активности","description":"Игровой инструмент постепенного восстановления доступной активности и предотвращения перегрузки. Не инструкция по физическим упражнениям."},
    {"id":"coordination","name":"Командная помощь","description":"Символ персонализированной профессиональной поддержки, планирования и контроля безопасности. Не назначение лекарств или процедуры."}
  ],
  "consilium":[
    {"stage":"I. Клиническая смысловая экспертиза","decision":"Различать ноцицептивный, нейропатический и ноципластический механизмы согласно IASP; не изображать пациента врагом, не выводить диагноз из характера сигнала, не сводить боль к активности нервов."},
    {"stage":"II. Этический и образовательный геймдизайн","decision":"Сохранить условное, непроцедурное соответствие арсенала анатомическим территориям. Игровые слабости не превращать в рекомендации. TIDAL WRAITH требует поддержки; результат определяется также функцией и безопасностью. Юмор о системе и герое, не о пациенте."},
    {"stage":"III. QA и границы применимости","decision":"Проверить ID арсенала и названия фаз, доступность энциклопедии, невозможность победы над TIDAL WRAITH только огнём, остаточный сигнал и явную маркировку игры как метафоры. Медицинскую валидность игры не заявлять; нужна независимая проверка специалистами перед образовательным использованием."}
  ]
};

/* CLINICAL08 – additions only. Append to CLINICAL07 lists, do not overwrite existing IDs.
 * All preop options/answers are pedagogical GAME goals, NOT clinical block selection.
 * Nav puzzle uses fictional, geometric symbols rather than real anatomy/needle paths.
 * Sources are links for education; no dosing, intervention technique or treatment algorithm. */
const CLINICAL08 = (() => {
  const source = [
    {id:"prospect-tha",title:"PROSPECT · Total hip arthroplasty (2021)",url:"https://doi.org/10.1111/anae.15498"},
    {id:"prospect-tka",title:"ESRA · PROSPECT publications on total knee arthroplasty",url:"https://esraeurope.org/prospect/procedures/total-knee-arthroplasty-2020/prospect-publications-on-total-knee-arthroplasty/"},
    {id:"prospect-thorax",title:"PROSPECT · Open thoracotomy (2025)",url:"https://doi.org/10.1111/anae.70123"},
    {id:"prospect-abdo",title:"ESRA · Laparoscopic colorectal surgery recommendations",url:"https://esraeurope.org/prospect/procedures/new-laparoscopic-colorectal-surgery/summary-recommendations-32/"},
    {id:"asra-last",title:"ASRA · LAST: checklist (2020 revision)",url:"https://asra.com/the-asra-family/special-interest-groups/education-in-regional-anesthesia-sig/education-in-regional-anesthesia-sig-article/guidelines/2020/11/01/checklist-for-treatment-of-local-anesthetic-systemic-toxicity"},
    {id:"nysora-image",title:"NYSORA · Optimizing an Ultrasound Image",url:"https://nysora.com/regional-anesthesia/topics/equipment/optimizing-ultrasound-image/"},
    {id:"bja-artifacts",title:"BJA · Needle-related ultrasound artifacts (2014)",url:"https://pubmed.ncbi.nlm.nih.gov/24566811/"},
    {id:"asra-us-safety",title:"ASRA · Ultrasound-specific infection control recommendations (2025)",url:"https://asra.com/docs/default-source/guidelines-articles/2025-asra-ultrasound-recommendations.pdf"}
  ];
  const planOption = (id,label,explanation,module,goal) => ({id,label,explanation,module,goal});
  const navOption = (id,label,explanation) => ({id,label,explanation});
  const plan = (question,options,answer) => ({question,options,answer});
  const nav = (question,answer) => ({question,answer,options:[
    navOption("target","Кольцо с точкой · Маяк","Вымышленная метка: замкнутый контур со светящейся точкой. Не изображение нерва."),
    navOption("edge","Двойная линия · Граница","Вымышленная граница игрового сектора; не фасциальный слой и не плоскость введения."),
    navOption("artifact","Три повтора · Помеха","Вымышленный повтор сигнала. В реальном УЗИ артефакты могут искажать изображение; данная фигура не диагностична.")
  ]});
  const phase = (name,lesson) => ({name,lesson});
  const missions = [
    {
      id:"hip",name:"MAGMA COLOSSUS",zone:"Тазобедренный сустав",mechanism:"Тотальное эндопротезирование тазобедренного сустава (THA) · условная послеоперационная боль",
      brief:"Кузница импланта задыхается от импульсов. Новая конструкция готова, однако движение и комфорт требуют разных ресурсов. Не охоться за нулём на шкале вопреки безопасности.",
      objective:"Контролировать условный сигнал, открыть сектор движения и сохранить запас безопасности.",
      moduleIds:["fascia","plexus","adductor"],weak:[3,0,5],
      phases:[phase("FRACTURE RELAY","Операционная травма может вызвать боль; оценка потребностей и функции не сводится к числу."),phase("IRON HIP","Ассоциированный анатомический регион не гарантирует полного покрытия зоны вмешательства."),phase("MOTION KEEPER","В игре победа объединяет комфорт, функцию и безопасность, а не предписывает реабилитационный режим.")],
      plan:plan("В этой миссии приоритет — доступная функция. Выбери игровой профиль, а не блокаду:",[
        planOption("comfort","Комфорт · импульс FASCIA","Уменьшение сигнала полезно, но задача требует учесть функцию.",3,"comfort"),
        planOption("function","Функция · импульс FASCIA","Совпадает с игровой миссией: доступная функция вместе с контролем сигнала.",3,"function"),
        planOption("safety","Резерв · импульс ADDUCTOR","Резерв безопасности полезен; данный профиль не отменяет цель функции.",5,"safety")
      ],"function"),
      nav:nav("Найди условный МАЯК — замкнутый контур с точкой. Это задача распознавания игровых фигур.","target"),
      debrief:"Реальные рекомендации для THA учитывают индивидуальный риск, конкретное вмешательство и мультимодальный подход. Сочетание импульсов FASCIA/PLEXUS/ADDUCTOR не является планом регионарной анестезии. Проект не гарантирует обезболивания сустава.",
      sourceIds:["prospect-tha","nysora-fascia"]
    },
    {
      id:"knee",name:"KNEE CITADEL",zone:"Коленный сустав",mechanism:"Тотальное эндопротезирование коленного сустава (TKA) · условная послеоперационная боль",
      brief:"Цитадель движения защищают отдельные контуры коленного шарнира. Безопасность важнее показного максимума мощности. Держи связь между контролем боли и функцией.",
      objective:"Удержать игровую мобильность, преодолеть неодинаковые контуры и сохранить резерв.",
      moduleIds:["adductor","fascia","supra"],weak:[5,3,2],
      phases:[phase("PRESSURE PLATE","Медиальная территория чувствительности и весь коленный сустав не тождественны."),phase("JOINT SENTINEL","Условные разные слабости напоминают, что анальгезия может быть неоднородной."),phase("RECOVERY CORE","Функциональный результат желателен, но игровые бонусы не заменяют клиническую оценку силы и риска падения.")],
      plan:plan("В этой миссии нужно сохранять доступную функцию. Выбери соответствующий игровой профиль:",[
        planOption("safety","Резерв · импульс ADDUCTOR","Резерв — важная общая цель; игровая задача специально выделяет функцию.",5,"safety"),
        planOption("comfort","Комфорт · импульс FASCIA","Комфорт важен, но не является единственным критерием успеха.",3,"comfort"),
        planOption("function","Функция · импульс ADDUCTOR","Соответствует цели игры; не означает гарантии сохранения силы после реальной блокады.",5,"function")
      ],"function"),
      nav:nav("Выдели условную ГРАНИЦУ — две близкие параллельные линии. Ни одна фигура не представляет реальное анатомическое пространство.","edge"),
      debrief:"Блокада приводящего канала имеет анатомические ограничения. Ни один игровой модуль не обещает анальгезию всего колена либо отсутствие моторного влияния. В реальной клинике нужен индивидуальный подход.",
      sourceIds:["prospect-tka","nysora-adductor"]
    },
    {
      id:"thorax",name:"THORAX WARD",zone:"Грудная клетка",mechanism:"Торакотомия · условная послеоперационная боль",
      brief:"В грудном отсеке защитные ворота реагируют на каждый цикл работы условного дыхательного двигателя. Избегай перегрузки: победу определяет не только подавление сигнала.",
      objective:"Сохранять безопасность и игровой ресурс функции на всём протяжении миссии.",
      moduleIds:["paravertebral","supra","plexus"],weak:[4,2,0],
      phases:[phase("RIB GATE","После торакотомии обезболивание имеет функциональное значение. Игра не оценивает вентиляцию пациента."),phase("BREATH ENGINE","Наблюдение за функцией и безопасностью не заменяется показателем боли или выбором одного метода."),phase("CHEST GUARD","Грудные регионарные техники имеют различные риски; в игре отсутствуют реальные места введения и технические параметры.")],
      plan:plan("Миссия делает акцент на сохранении запаса безопасности. Какой игровой профиль этому соответствует?",[
        planOption("safety","Резерв · импульс PARAVERTEBRAL","Совпадает с игровой целью безопасности. Это не выбор реальной паравертебральной техники.",4,"safety"),
        planOption("function","Функция · импульс SUPRA","Функциональная шкала полезна, но профиль не заменяет резерв.",2,"function"),
        planOption("comfort","Комфорт · импульс PLEXUS","Комфорт не исключает риска и не доказывает результат вмешательства.",0,"comfort")
      ],"safety"),
      nav:nav("Выяви условную ПОМЕХУ — три одинаковых повторяющихся отражения. Фигура лишь напоминает об ограничениях изображения.","artifact"),
      debrief:"Реальные рекомендации для открытой торакотомии зависят от риска, пациента и операции, а регионарные методы имеют ограничения. Не используйте игровые названия или силу импульса для выбора метода.",
      sourceIds:["prospect-thorax","nysora-pvb"]
    },
    {
      id:"abdomen",name:"ABDOMEN VAULT",zone:"Передняя брюшная стенка и внутренние органы",mechanism:"Абдоминальная хирургия · условное различие сигналов стенки и висцеральных структур",
      brief:"Хранилище защищают внешняя панель и глубокий эхоконтур. Разные сигналы не обязательно устраняются одной тактикой. Сохрани комфорт и функцию, не исчерпывая резерв.",
      objective:"Различить игровые слои, переключать импульсы и удержать безопасный уровень условного комфорта.",
      moduleIds:["paravertebral","fascia","axillary"],weak:[4,3,1],
      phases:[phase("WALL ARRAY","Анальгезия брюшной стенки не тождественна контролю всей послеоперационной боли."),phase("VISCERAL ECHO","Соматический и висцеральный компоненты могут сосуществовать; игровой контур их упрощает."),phase("RECOVERY VAULT","Процедурно-специфичный, мультимодальный подход и результат важнее одного способа воздействия.")],
      plan:plan("Цель миссии — комфорт при разных условных контурах. Выбери игровой профиль (все импульсы здесь условны):",[
        planOption("function","Функция · импульс FASCIA","Функция полезна; этот профиль не является заданной целью миссии.",3,"function"),
        planOption("comfort","Комфорт · импульс PARAVERTEBRAL","Соответствует игровой цели; здесь название является только меткой игрового импульса.",4,"comfort"),
        planOption("safety","Резерв · импульс AXILLARY","Резерв важен; AXILLARY здесь не имеет клинического отношения к брюшной хирургии.",1,"safety")
      ],"comfort"),
      nav:nav("Выдели условную ГРАНИЦУ из двух параллельных линий. Она не изображает мышцы, фасции или траекторию вмешательства.","edge"),
      debrief:"Существуют различные абдоминальные операции с неодинаковой послеоперационной болью. Игровые названия FASCIA, PARAVERTEBRAL и AXILLARY здесь не кодируют показания к блокадам. Обезболивание стенки не гарантирует устранения висцерального компонента.",
      sourceIds:["prospect-abdo"]
    },
    {
      id:"toxicity",name:"TOXIC OVERLOAD",zone:"Системный резерв · отдельная миссия безопасности",mechanism:"Метафора системной токсичности местного анестетика (LAST)",
      brief:"Необычный сигнал нарушил работу сети. Успех — прекратить автоматическое усиление и переоценить обстановку. Это не бой с больным и не симулятор реанимации.",
      objective:"Пройти три обязательные паузы переоценки, восстановить условный резерв и прекратить перегрузку.",
      moduleIds:["plexus","paravertebral","adductor"],weak:[0,4,5],
      phases:[phase("EARLY SIGNAL","LAST — редкое, но потенциально жизнеугрожающее осложнение. Фигура босса — условное предупреждение, не диагностика."),phase("SYSTEM ALERT","При реальном подозрении требуется немедленная профессиональная оценка и ответ по утверждённому протоколу. В игре пауза символизирует это, не воспроизводит действия."),phase("RECOVERY LOCK","Игровой резерв и фазы не являются мониторингом, критериями выздоровления или рекомендациями лечения.")],
      plan:plan("Задача безопасности: заранее выбери игровой профиль резерва. Ни один вариант не является лечением LAST:",[
        planOption("comfort","Комфорт · нейтральный маркер PLEXUS","Комфорт не является целью миссии системной безопасности.",0,"comfort"),
        planOption("safety","Резерв · нейтральный маркер PLEXUS","Совпадает с условной задачей: приоритет безопасности и переоценки.",0,"safety"),
        planOption("function","Функция · нейтральный маркер ADDUCTOR","Функция важна, но не должна заслонять сигнал безопасности.",5,"function")
      ],"safety"),
      nav:nav("Выбери символ ПОМЕХИ — три повтора. В реальности УЗИ-изображение не диагностирует LAST.","artifact"),
      debrief:"LAST не распознаётся игровым индикатором или УЗ-пазлом, а требует реального профессионального реагирования. Игра не содержит доз, схем терапии, физических манипуляций либо имитации лечения. Для образовательной работы используйте утверждённые клинические материалы и независимый экспертный разбор.",
      sourceIds:["asra-last"]
    },
    {
      id:"coverage",name:"COVERAGE GAP",zone:"Условный периметр покрытия · отдельная миссия безопасности",mechanism:"Метафора неполного покрытия и ограниченной визуальной информации",
      brief:"Часть сети осталась вне игровой области. Данные противоречивы, поэтому больше импульсов — не обязательный ответ. Обозначь неопределённость, останови автоматический цикл и переоцени условный сектор.",
      objective:"Пройти три обязательные паузы переоценки без форсирования расхода игрового ресурса.",
      moduleIds:["axillary","adductor","fascia"],weak:[1,5,3],
      phases:[phase("BLIND SPOT","Ограниченная визуализация не подтверждает безопасность или положение инструмента. Пазл не относится к реальной игле."),phase("SIGNAL GAP","Неоднородное обезболивание отличается от полного отсутствия эффекта. Реальную ситуацию оценивают индивидуально."),phase("SAFETY GATE","Игровая пауза — репрезентация готовности пересмотреть план. Это не инструкция повторной блокады или коррекции дозы.")],
      plan:plan("Задача — сохранить запас безопасности при неопределённом покрытии. Какой игровой профиль выбрать?",[
        planOption("safety","Резерв · импульс AXILLARY","Совпадает с игровой целью: переоценка важнее принуждения к нулевому сигналу.",1,"safety"),
        planOption("function","Функция · импульс ADDUCTOR","Не заменяет проверки игрового резерва при неопределённости.",5,"function"),
        planOption("comfort","Комфорт · импульс FASCIA","Комфорт важен, но нельзя делать его единственным условием успеха.",3,"comfort")
      ],"safety"),
      nav:nav("Выдели условный МАЯК — круг с точкой. Даже верный ответ подтверждает лишь распознавание символа, не клиническую безопасность.","target"),
      debrief:"В игре неполное покрытие и визуальная неопределённость демонстрируют пределы автоматизма, а не предписывают клинических мер. Артефакты не равнозначны осложнениям. Реальная оценка блокады, состояния пациента и дальнейшего плана требует квалифицированного специалиста.",
      sourceIds:["nysora-image","bja-artifacts","asra-us-safety"]
    }
  ];
  const entries = [
    {id:"tha-08",title:"THA: операция, комфорт и функция",text:"Рекомендации для тотального эндопротезирования тазобедренного сустава разрабатывают с учётом конкретной операции и соотношения пользы и рисков. Игровой FASCIA — условный импульс; его игровая слабость не определяет показания.",sourceIds:["prospect-tha","nysora-fascia"],unlock:"hip"},
    {id:"tka-08",title:"TKA: зона чувствительности и мобильность",text:"После эндопротезирования колена важен не только контроль боли. Территория подкожного нерва не соответствует всему суставу. Блокада приводящего канала не гарантирует сохранения моторной функции и не заменяет оценку пациента.",sourceIds:["prospect-tka","nysora-adductor"],unlock:"knee"},
    {id:"thorax-08",title:"Торакотомия: процедурно-специфичный подход",text:"Контроль послеоперационной боли после открытой торакотомии имеет функциональное значение; регионарные методы требуют оценки пользы и рисков. Игровой сегментарный импульс не имитирует реальное вмешательство.",sourceIds:["prospect-thorax","nysora-pvb"],unlock:"thorax"},
    {id:"abdomen-08",title:"Брюшная стенка и висцеральный компонент",text:"Боль после операции зависит от характера вмешательства. Методы, ориентированные на брюшную стенку, не должны рассматриваться как гарантия контроля всей послеоперационной боли; разные абдоминальные операции имеют свои рекомендации.",sourceIds:["prospect-abdo"],unlock:"abdomen"},
    {id:"us-08",title:"УЗ-навигация в игре: три символа",text:"Маяк, граница и помеха — придуманные фигуры для визуального поиска. Здесь нет реальных УЗ-изображений пациента, траектории иглы, выбора места пункции или клинического подтверждения её положения. В клиническом УЗИ артефакты могут искажать картину.",sourceIds:["nysora-image","bja-artifacts"],unlock:"start"},
    {id:"artifact-08",title:"Изображение и неопределённость",text:"Тень, усиление и повторные отражения относятся к различным УЗ-явлениям. Они могут затруднять интерпретацию; распознавание абстрактной фигуры не демонстрирует клинических навыков. Реальные навыки требуют обучения и контролируемой практики.",sourceIds:["nysora-image","bja-artifacts"],unlock:"coverage"},
    {id:"last-08",title:"LAST: серьёзный сигнал безопасности",text:"Системная токсичность местных анестетиков (LAST) — редкое, но потенциально угрожающее жизни осложнение. Игра лишь напоминает о распознавании риска, готовности остановиться и важности утверждённых протоколов. Она не диагностирует LAST и не предлагает лечения.",sourceIds:["asra-last"],unlock:"toxicity"},
    {id:"coverage-08",title:"Неполное покрытие не является приказом повторить вмешательство",text:"Игровой пробел покрытия напоминает, что клинический результат может быть неоднородным. Неопределённое изображение, недостаточная анальгезия и системное осложнение — разные проблемы; их нельзя диагностировать по условной шкале или автоматически лечить повтором процедуры.",sourceIds:["bja-artifacts","nysora-image"],unlock:"coverage"},
    {id:"prep-08",title:"Предоперационное планирование — целевая тактика",text:"Выбираемые в игре профили «комфорт», «функция», «резерв» — художественные приоритеты миссии. В реальности ни один из них не исключает остальных. Клинический план индивидуален и учитывает конкретную операцию, пациента, ресурсы и риски.",sourceIds:["prospect-tha","prospect-tka","prospect-thorax","prospect-abdo"],unlock:"start"},
    {id:"us-safety-08",title:"Безопасность УЗ-процедур шире изображения",text:"Реальная УЗ-навигация — часть профессионального процесса, включающего квалификацию, инфекционный контроль, проверку данных и безопасность пациента. Пазл не воспроизводит эти процессы и не заменяет практический тренажёр.",sourceIds:["asra-us-safety"],unlock:"start"}
  ];
  return {
    disclaimer:"Alpha 0.8 — художественная игра, не клинический протокол и не валидированный медицинский тренажёр. Названия реальных блокад служат метафорами игровых воздействий. Предоперационные решения и УЗ-пазл не предназначены для выбора метода, пункции, лечения или подтверждения безопасности. LAST и неполное покрытие — отдельные условные сценарии; пациент не является противником.",
    sources:source,
    modules:[],
    moduleLinks:[
      {mission:"hip",modules:["fascia"],note:"Анатомическая ассоциация, не обещание полной анальгезии THA."},
      {mission:"knee",modules:["adductor"],note:"Анатомическая ассоциация, не эквивалент покрытия всего колена."},
      {mission:"thorax",modules:["paravertebral"],note:"Анатомическая ассоциация, не рекомендация техники."},
      {mission:"abdomen",modules:[],note:"Игровые метки воздействия не имеют соответствия реальному выбору блокады."},
      {mission:"toxicity",modules:[],note:"Ни один боевой модуль не лечит LAST."},
      {mission:"coverage",modules:[],note:"Ни один боевой модуль не является инструкцией повторной блокады."}
    ],
    missions,entries,
    achievements:[
      {id:"orthopedics",title:"Два ключа подвижности",description:"Завершены обе условные ортопедические миссии.",missions:["hip","knee"]},
      {id:"thoracoabdominal",title:"Баланс двух контуров",description:"Завершены грудная и абдоминальная миссии.",missions:["thorax","abdomen"]},
      {id:"safety-duo",title:"Остановиться вовремя",description:"Завершены обе отдельные миссии безопасности. Не сертификат клинической компетентности.",missions:["toxicity","coverage"]}
    ],
    consilium:[
      {stage:"I. Клиническая экспертиза",decision:"Развести операционные зоны, классификацию боли и осложнения. Использовать процедурно-специфичные источники ESRA/PROSPECT, ASRA и образовательные материалы NYSORA, не превращая условные слабости боссов в показания к блокаде. Не объединять LAST с неполным покрытием."},
      {stage:"II. Образовательный и этический дизайн",decision:"Перед операционной миссией три игровых профиля выбираются как приоритеты миссии. УЗ-пазл: только придуманные геометрические символы, без иглы и анатомии. Осложнения — предупреждение и переоценка, а не противостояние пациенту. Победа — доступная функция и безопасный результат, без требования нулевого сигнала."},
      {stage:"III. Согласование QA и границы",decision:"Проверить шесть новых ID, 18 названий фаз, три корректно маркированных варианта плана и УЗ-пазла, связность источников и существующих модулей. Динамические волны не отражают частоту реальных осложнений; длительность, игровые эффекты, счёт и уровни не имеют клинической размерности. Клинические навыки и эффективность не валидировались."}
    ]
  };
})();

const DATA08={...CLINICAL07,missions:[...CLINICAL07.missions,...CLINICAL08.missions],modules:[...CLINICAL07.modules,...CLINICAL08.modules],sources:[...CLINICAL07.sources,...CLINICAL08.sources],entries:[...CLINICAL07.entries,...CLINICAL08.entries]};

/* CLINICAL09 — atlas additions, fictional mission and scripted dialogue.
 * All gameplay mappings, combinations and percentages are metaphors, not treatment decisions.
 * Consult source publications for their actual findings; this file contains no procedural instructions. */
const CLINICAL09 = (() => {
 const sources=[
  {id:'asra-esra-nomenclature-09', title:'ASRA–ESRA · Standardizing nomenclature in regional anesthesia (Delphi, 2021)',url:'https://rapm.bmj.com/content/46/7/571'},
  {id:'tap-09',title:'NCBI Bookshelf · Transversus Abdominis Plane Block',url:'https://www.ncbi.nlm.nih.gov/books/NBK560527/'},
  {id:'thoracic-09',title:'Helander et al. · Review of PECS, serratus, ESP and paravertebral blocks (2019)',url:'https://pubmed.ncbi.nlm.nih.gov/31791572/'},
  {id:'ipack-09',title:'Regional analgesia for Total Knee Arthroplasty · Review (2021)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8693230/'},
  {id:'peng-09',title:'PENG block: what have we learned in the last 5 years? (2024)',url:'https://pubmed.ncbi.nlm.nih.gov/38724271/'},
  {id:'peng-motor-09',title:'PENG and Iliopsoas Plane Block · Review of Quadriceps Weakness (2022)',url:'https://pubmed.ncbi.nlm.nih.gov/36011222/'},
  {id:'qlb-09',title:'NCBI Bookshelf · Quadratus Lumborum Block',url:'https://www.ncbi.nlm.nih.gov/books/NBK537212/'}
 ];
 const modules=[
  {id:'tap',name:'TAP',short:'Блокада поперечной плоскости живота',region:'Переднебоковая брюшная стенка',role:'Широкий игровой импульс',mechanism:'Связана преимущественно с соматической чувствительностью брюшной стенки.',caution:'Не следует ожидать гарантированного контроля висцеральной боли или использовать игровой охват для планирования вмешательства.',color:'#ffd277',sources:['tap-09','asra-esra-nomenclature-09']},
  {id:'esp',name:'ESP',short:'Блокада плоскости мышцы, выпрямляющей позвоночник',region:'Параспинальная область; грудная стенка',role:'Протяжённый игровой импульс',mechanism:'Фасциально-плоскостная техника, обсуждаемая в контексте анальгезии после разных вмешательств, включая операции в грудной области.',caution:'Распространение и эффект варьируют; игровой эффект не определяет показания и не доказывает превосходства над другими техниками.',color:'#75e2f5',sources:['thoracic-09','asra-esra-nomenclature-09']},
  {id:'pecs',name:'PECS',short:'Группа пекторальных блокад',region:'Передняя и боковая грудная стенка',role:'Защитный игровой импульс',mechanism:'Группа техник, включающая интерпекторальную и пектосерратусную блокады; эти термины отражают современную номенклатуру ASRA–ESRA.',caution:'PECS — условное собирательное имя игровой системы, не единая техника, не обещание полной анальгезии молочной железы или грудной стенки.',color:'#f5a8eb',sources:['thoracic-09','asra-esra-nomenclature-09']},
  {id:'ipack',name:'IPACK',short:'iPACK · задний капсулярный компонент',region:'Задняя область коленного сустава',role:'Точный игровой импульс',mechanism:'Ассоциируется с целью уменьшения боли от чувствительных ветвей задней капсулы коленного сустава.',caution:'Не обеспечивает анальгезию всего сустава и не гарантирует сохранение моторной функции; игровая комбинация не назначение.',color:'#b3ffb2',sources:['ipack-09']},
  {id:'peng',name:'PENG',short:'Блокада перикапсулярной нервной группы',region:'Передняя капсула тазобедренного сустава',role:'Прицельный игровой импульс',mechanism:'Связана с суставными чувствительными ветвями, иннервирующими переднюю капсулу тазобедренного сустава.',caution:'Возможна слабость четырёхглавой мышцы. Не вся боль в тазобедренной области становится доступна этой технике.',color:'#ffad8b',sources:['peng-09','peng-motor-09']},
  {id:'qlb',name:'QLB',short:'Блокада квадратной мышцы поясницы',region:'Поясничная и абдоминальная области',role:'Мощный игровой импульс',mechanism:'Собирательная группа фасциально-плоскостных техник; различаются по анатомической плоскости и распространению местного анестетика.',caution:'Универсальное покрытие и висцеральный эффект не гарантированы. Сила игрового импульса ничего не сообщает о дозе или эффекте реальной блокады.',color:'#b9b0ff',sources:['qlb-09','asra-esra-nomenclature-09']}
 ];
 const missions=[{
  id:'paradox',name:'THE PARADOX',zone:'Сеть обработки боли · финальный интегральный вызов',
  mechanism:'Сосуществование механизмов боли · художественная модель',
  brief:'В PARADOX CORE три контура спорят за управление сетью. Травма, нарушенная передача сигнала и усиление ноцицепции здесь представлены разными фазами; это не диагноз. Доверяй результату, используй поддержку и сохраняй ресурс безопасности.',
  objective:'Сбалансировать игровой сигнал, функцию и безопасность. Пройти все три фазы и применить поддержку. Остаточный сигнал — допустимый результат.',
  moduleIds:['tap','esp','qlb','pecs'],weak:[6,7,11],altWeak:[11,8,7],
  phases:[
   {name:'AMPLIFICATION',lesson:'Боль не равна ноцицепции. Условное усиление сети не отражает точное переживание человека и не может служить диагностическим критерием.'},
   {name:'RECURSION',lesson:'Механизмы боли могут сосуществовать. Переключение игровых воздействий и поддержка символизируют необходимость гибкого, индивидуального подхода.'},
   {name:'EQUILIBRIUM',lesson:'Цель игры — контроль сигнала, сохранение функции и безопасность. Остаточная боль не делает достигнутый результат бессмысленным.'}
  ],
  plan:{
   question:'Финальный игровой план: что важнее всего на входе в сеть? Модуль — исключительно игровая метка.',
   options:[
    {id:'comfort',label:'Комфорт · TAP',explanation:'Контроль условного сигнала полезен, но не заменяет функцию и безопасность.',module:6,goal:'comfort'},
    {id:'function',label:'Функция · ESP',explanation:'Соответствует игровому приоритету: доступная функция при контролируемом сигнале и безопасном результате.',module:7,goal:'function'},
    {id:'safety',label:'Резерв · QLB',explanation:'Резерв необходим, но задача также учитывает функциональный результат.',module:11,goal:'safety'}
   ],answer:'function'
  },
  nav:{
   question:'На синтетическом эхо-фантоме необходимо отличить маяк от помехи. Что означает совпадение игровой метки?',
   options:[
    {id:'target',label:'Совпадение с искусственным маркером',explanation:'Верно. Синтетический маркер представляет игровую цель, не нерв и не место вмешательства.'},
    {id:'edge',label:'Подтверждение анатомической плоскости',explanation:'Нет. Синтетические контуры не соответствуют анатомии пациента.'},
    {id:'artifact',label:'Гарантия клинической безопасности',explanation:'Нет. В игре отсутствует клиническое подтверждение безопасности.'}
   ],answer:'target'
  },
  debrief:'THE PARADOX не был уничтожен: система достигла условного равновесия. Боль — личный опыт, а её механизмы могут пересекаться. Цели лечения определяются индивидуально; игровые шкалы и модули не описывают диагноз, показания и эффект реальных вмешательств. Остаточная боль не означает неудачу, а участие пациента остаётся ключевым.',
  sourceIds:['iasp-terms','iasp-pain','nice-chronic']
 }];
 const entries=[
  {id:'tap-atlas-09',title:'TAP: соматическая область, а не весь живот',text:modules[0].mechanism+' '+modules[0].caution,sourceIds:modules[0].sources,unlock:'start'},
  {id:'esp-atlas-09',title:'ESP: регионарная анальгезия и неопределённость эффекта',text:modules[1].mechanism+' '+modules[1].caution,sourceIds:modules[1].sources,unlock:'start'},
  {id:'pecs-atlas-09',title:'PECS: современная анатомическая номенклатура',text:modules[2].mechanism+' '+modules[2].caution,sourceIds:modules[2].sources,unlock:'start'},
  {id:'ipack-atlas-09',title:'iPACK: задний компонент боли колена',text:modules[3].mechanism+' '+modules[3].caution,sourceIds:modules[3].sources,unlock:'start'},
  {id:'peng-atlas-09',title:'PENG: функциональный результат и моторный риск',text:modules[4].mechanism+' '+modules[4].caution,sourceIds:modules[4].sources,unlock:'start'},
  {id:'qlb-atlas-09',title:'QLB: не одна анатомическая плоскость',text:modules[5].mechanism+' '+modules[5].caution,sourceIds:modules[5].sources,unlock:'start'},
  {id:'combo-atlas-09',title:'Синергия игровых модулей ≠ сочетание клинических блокад',text:'Комбинации импульсов Alpha 0.9 расходуют условную энергию и дают игровые преимущества. Они не являются рекомендацией выполнять несколько вмешательств или комбинировать местные анестетики. В клинической практике выбор анестезии определяется конкретной задачей, индивидуальным риском и суммарной безопасностью.',sourceIds:['asra-last','asra-esra-nomenclature-09'],unlock:'start'},
  {id:'phantom-atlas-09',title:'Синтетическое УЗ-изображение и ограничения',text:'Фактура зернистости, эхогенность, тень, отражения, изменение усиления и глубины визуально имитируют отдельные общие свойства УЗИ. В игре слои искусственны, параметрам не присвоены клинические физические единицы. Навигация подтверждает только метку фантома — не положение иглы, нерва или безопасность пациента.',sourceIds:['nysora-image','bja-artifacts','asra-us-safety'],unlock:'start'},
  {id:'paradox-atlas-09',title:'THE PARADOX: несколько механизмов боли',text:'Ноцицептивные, нейропатические и ноципластические компоненты — разные клинические понятия; они могут сочетаться. Нельзя классифицировать реальную боль по одной игровой шкале, одному изображению или ответу на вымышленный импульс. Индивидуальные цели функциональности и благополучия остаются важными независимо от остаточного сигнала.',sourceIds:['iasp-terms','iasp-pain','nice-chronic'],unlock:'paradox'}
 ];
 const dialogue=(brief,debrief)=>({brief,debrief});
 const dialogues=[
  dialogue('Диспетчер: «В отчёте требуется нулевой сигнал». Герой: «А функция и безопасность?» Диспетчер: «Вы уже открыли расширенные настройки».','Герой: «Контур устойчив». Диспетчер: «Ноль не достигнут». Герой: «Зато цель — да».'),
  dialogue('Навигатор: «Три контура, один шаблон решения?» Герой: «Шаблон — хорошее начало. Не конец».','Диспетчер: «Система запросила единый протокол для всех контуров». Герой: «Пусть запросит отдельное поле для неопределённости».'),
  dialogue('THE ECHO: «Повторяю сигнал по требованию». Герой: «Требование отменяется, но боль не выдумана».','Навигатор: «Эхо осталось». Герой: «Поддержка и функция восстановлены в игровом секторе. Это имеет значение».'),
  dialogue('TIDAL WRAITH: «Усиление ×100. Кнопка отмены отсутствует». Герой: «Значит, меняем стратегию, а не просто напряжение».','Диспетчер: «Остались шумы». Герой: «Шум в сети — не доказательство того, что чей-то опыт не настоящий».'),
  dialogue('Навигатор: «Имплант принят. Перемещение системы заблокировано». Герой: «Тогда в отчёт попадёт не только комфорт».','Диспетчер: «График сигнала лучше». Герой: «А график функции?» Диспетчер: «Пожалуй, оставим обе строки».'),
  dialogue('Система: «Шарнир сходится по спецификации». Герой: «А что говорит функциональный датчик?» Система: «Запускаю проверку».','Навигатор: «Цитадель снова в движении». Герой: «Проверяем устойчивость, а не собираем медаль за мощность».'),
  dialogue('Диспетчер: «Предложение системы: повысить мощность всех модулей». Герой: «Спасибо, система. Предпочитаю контролировать резерв».','Система: «В отчёте написано: улучшено». Герой: «Добавь: безопасность сохранена».'),
  dialogue('Навигатор: «Стена и глубокое эхо используют разные сигналы». Герой: «Очень удобно. В меню всего одна графа».','Система: «Два контура, одна отметка?» Герой: «Нет, оставим различия».'),
  dialogue('Тревога: «Условный резерв падает!» Диспетчер: «Продолжать по сценарию?» Герой: «Пауза. Безопасность выше очков».','Навигатор: «Режим игрового резерва восстановлен». Герой: «Не называй это лечением. Это напоминание о приоритетах».'),
  dialogue('Диспетчер: «Остался непокрытый участок. Просто повторим цикл?» Герой: «Сначала признаем, что данных недостаточно».','Система: «Неполное покрытие отмечено». Герой: «Неидеальная карта лучше идеальной иллюзии».'),
  dialogue('THE PARADOX: «На твоей панели нет нуля». Герой: «Зато есть функция, безопасность и возможность выбора».','THE PARADOX: «Я не исчез». Герой: «Знаю. Мы не обещали чудо. Мы добивались контроля и возможности жить».')
 ];
 const moduleLinks=[
  {mission:'hip',modules:['peng'],note:'Передняя капсула, не весь тазобедренный сустав.'},
  {mission:'knee',modules:['ipack'],note:'Задняя область колена; не гарантия моторного сохранения.'},
  {mission:'thorax',modules:['esp','pecs'],note:'Анатомические ассоциации грудной стенки; конкретная операция и техника не равнозначны.'},
  {mission:'abdomen',modules:['tap','qlb'],note:'Стенка и фасциальные плоскости; охват висцерального компонента не гарантирован.'},
  {mission:'paradox',modules:[],note:'Игровая слабость не является клиническим показанием.'}
 ];
 const consilium=[
  {stage:'I. Клиническая и этическая экспертиза',decision:'Уточнены названия и области TAP, ESP, PECS, iPACK, PENG и QLB по обзорам и ASRA–ESRA. Комбинирование модулей — синтетическая игровая система. Смешанные механизмы боли не сведены к одной причине; финальный результат допускает остаточный сигнал.'},
  {stage:'II. Образовательная механика и художественный язык',decision:'Реалистичная зернистость и многослойность УЗ-фантома, три вида отображения, условные параметры усиления, глубины и ориентации. Не моделируются инвазивное вмешательство, физическая анатомия пациента или реальная игла. Юмор направлен на бюрократию и наивную автоматизацию, не на пациентов.'},
  {stage:'III. Консенсус и QA',decision:'Проверены уникальность идентификаторов, источники, порядок модулей, совместимость этапов THE PARADOX, наличие 11 пар диалогов и работа контролов синтетического фантома. Нет независимой клинической валидации, количественная точность и безопасность реальной блокады не измеряются.'}
 ];
 return {sources,modules,missions,entries,moduleLinks,dialogues,consilium,
  disclaimer:'NOCICEPTOR Alpha 0.9 — оригинальная аркада о боли с художественными метафорами. Не используется для диагностики, выбора блокады, комбинирования вмешательств, позиционирования иглы или лечения. Реалистичность УЗ-фантома только визуальная. Все настройки и показатели условны; симулятор клинически не валидирован.'};
})();

const DATA09={...DATA08,disclaimer:CLINICAL09.disclaimer,missions:[...DATA08.missions,...CLINICAL09.missions],modules:[...DATA08.modules,...CLINICAL09.modules],sources:[...DATA08.sources,...CLINICAL09.sources],entries:[...DATA08.entries,...CLINICAL09.entries]};

/* CLINICAL10 — editorial update; virtual source-based review, NOT external physician sign-off.
 * Every game enemy/stat/score is fiction; the separate anatomy atlas is descriptive only. */
const CLINICAL10=(()=>{
 const sources=[
  {id:'anat-forearm10',title:'StatPearls · Anatomy: Forearm Muscles',url:'https://www.ncbi.nlm.nih.gov/books/NBK536975/'},
  {id:'anat-shoulder10',title:'StatPearls · Anatomy: Glenohumeral Joint',url:'https://www.ncbi.nlm.nih.gov/books/NBK537018/'},
  {id:'anat-hip10',title:'StatPearls · Anatomy: Hip Joint',url:'https://www.ncbi.nlm.nih.gov/books/NBK470555/'},
  {id:'anat-knee10',title:'InformedHealth · How does the knee work?',url:'https://www.ncbi.nlm.nih.gov/books/NBK561512/'},
  {id:'anat-thorax10',title:'StatPearls · Anatomy: Thorax',url:'https://www.ncbi.nlm.nih.gov/books/NBK557710/'},
  {id:'anat-abdo10',title:'StatPearls · Anatomy: Anterolateral Abdominal Wall',url:'https://www.ncbi.nlm.nih.gov/books/NBK525975/'},
  {id:'nomenclature10',title:'ASRA–ESRA · Consensus nomenclature (2021)',url:'https://doi.org/10.1136/rapm-2020-102451'}
 ];
 const anatomy=[
  {id:'forearm',mission:0,name:'Предплечье',section:'Условный поперечный срез',labels:['Сгибатели (спереди)','Разгибатели (сзади)','Лучевая кость','Локтевая кость'],summary:'Лучевая и локтевая кости лежат в пределах мышечных компартментов предплечья. Схема показывает лишь их относительное расположение в анатомической позиции.',sourceIds:['anat-forearm10']},
  {id:'shoulder',mission:1,name:'Плечевой сустав',section:'Условный фронтальный вид',labels:['Головка плечевой кости','Суставная впадина','Лопатка','Дельтовидная мышца'],summary:'Головка плечевой кости сочленяется с относительно неглубокой суставной впадиной лопатки. Схема не содержит элементов плечевого сплетения или места вмешательства.',sourceIds:['anat-shoulder10']},
  {id:'hip',mission:4,name:'Тазобедренный сустав',section:'Условный фронтальный вид',labels:['Вертлужная впадина','Головка бедренной кости','Шейка бедра','Бедренная кость'],summary:'Головка бедренной кости входит в вертлужную впадину. Сустав передаёт нагрузку и позволяет двигаться в нескольких плоскостях. Показаны только крупные костные ориентиры.',sourceIds:['anat-hip10']},
  {id:'knee',mission:5,name:'Коленный сустав',section:'Условный боковой вид',labels:['Бедренная кость','Большеберцовая кость','Надколенник','Суставной хрящ'],summary:'В коленном суставе сочленяются бедренная кость, большеберцовая кость и надколенник. На схеме не показаны нервы, сосуды и места инъекций.',sourceIds:['anat-knee10']},
  {id:'thorax',mission:6,name:'Грудная стенка',section:'Условный фрагмент стенки',labels:['Кожа / подкожный слой','Рёбра','Межрёберные мышцы','Плевральная граница'],summary:'Грудная стенка включает кости, мышцы и поверхностные ткани. Плевральная граница расположена глубже стенки. Показаны только крупные слои, без сосудов и нервов.',sourceIds:['anat-thorax10']},
  {id:'abdomen',mission:7,name:'Боковая брюшная стенка',section:'Условный поперечный срез стенки',labels:['Подкожный слой','Наружная косая','Внутренняя косая','Поперечная мышца'],summary:'На боковой поверхности переднебоковой брюшной стенки наружная косая, внутренняя косая и поперечная мышцы расположены последовательно от поверхности вглубь. Реальная анатомия вариабельна.',sourceIds:['anat-abdo10']}
 ];
 // Editorial correction, not a clinical recommendation. All module IDs/indexes and gameplay fields retained.
 const moduleCorrections={
  plexus:{caution:'PLEXUS — собирательное игровое название; не конкретная техника, не клинический выбор для любой зоны верхней конечности.'},
  axillary:{short:'Подмышечный доступ к плечевому сплетению',caution:'Не путать с блокадой подмышечного нерва. Покрытие зависит от конкретной иннервации и техники.'},
  supra:{short:'Надключичный доступ к плечевому сплетению',caution:'Не означает гарантированное покрытие плечевого сустава; игровой радиус не равен реальной анальгезии.'},
  fascia:{short:'Блокада области подвздошной фасции',caution:'Не гарантирует полного обезболивания тазобедренного сустава или передней поверхности бедра; распространение изменчиво.'},
  adductor:{mechanism:'Анатомическая связь с чувствительностью области медиального колена и голени через подкожный нерв. Покрытие варьирует.',caution:'Не покрывает гарантированно весь сустав и не исключает нарушения мышечной силы.'},
  tap:{short:'Блокада плоскости поперечной мышцы живота (TAP)',mechanism:'Фасциально-плоскостная методика, связанная прежде всего с соматическим компонентом переднебоковой брюшной стенки.',caution:'Не гарантирует контроль висцеральной боли; игровая зона и мощность не предсказывают клинического охвата.'},
  pecs:{short:'Пекторальные блокады (собирательно)',caution:'По номенклатуре ASRA–ESRA выделяются интерпекторальная и пектосерратусная блокады. PECS здесь групповая метка игры, не универсальное показание.'},
  ipack:{short:'iPACK · задняя область коленного сустава',caution:'Не гарантирует обезболивания всего сустава или сохранения моторной функции.'},
  qlb:{short:'Блокады квадратной мышцы поясницы (собирательно)',caution:'Группа различных фасциально-плоскостных методик. Висцеральное покрытие и полный эффект не гарантированы.'}
 };
 const navQuestion={question:'Что подтверждает выбор светящейся точки внутри кольца на игровом фантоме?',answer:'target',options:[
  {id:'target',label:'Распознавание искусственного маркера',explanation:'Верно. Это лишь проверка игровой метки. Для реальной анатомии ничего не подтверждено.'},
  {id:'edge',label:'Достоверная идентификация анатомической структуры',explanation:'Нет. Контуры синтетические, а атлас вынесен отдельно и не совмещён с игровой координатой.'},
  {id:'artifact',label:'Безопасность клинической процедуры',explanation:'Нет. Это игра без оценки пациента и вмешательства.'}
 ]};
 const missionCorrections=Object.fromEntries(['hip','knee','thorax','abdomen','toxicity','coverage','paradox'].map(id=>[id,{nav:{...navQuestion}}]));
 const entries=[
  ...anatomy.map(a=>({id:'atlas10-'+a.id,title:'Анатомия · '+a.name,text:a.summary+' '+a.section+' доступен в справочном режиме УЗ-лаборатории. Не масштабное изображение и не проекция датчика.',sourceIds:a.sourceIds,unlock:'start',category:'anatomy'})),
  {id:'atlas10-anatomy-safety',title:'Два режима ECHO LAB: игра и анатомический справочник',text:'Синтетический эхо-фантом — визуальная игра с абстрактной меткой. Анатомическая схема — отдельная статичная, немасштабная иллюстрация крупных структур. Она не накладывается на игровую цель, не изображает позицию датчика и не является клиническим УЗ-срезом. В справочном режиме цель и результат не оцениваются.',sourceIds:['nysora-image','asra-us-safety'],unlock:'start',category:'anatomy'},
  {id:'atlas10-score',title:'Игровой результат — не медицинский показатель',text:'Шкалы боли, функции, безопасности, фокуса и энергии — параметры игрового автомата. Игровой ноль не требуется для клинического успеха; игра не оценивает переживание конкретного человека. В игре нет диагностики, назначения, подтверждения компетентности или прогноза.',sourceIds:['iasp-terms','iasp-pain','nice-chronic'],unlock:'start',category:'safety'},
  {id:'atlas10-teamwork',title:'Поддержка пациента — не «победа над пациентом»',text:'Хроническая боль может влиять на участие человека в работе, семье, отдыхе и повседневной активности. Персонализированное обсуждение целей учитывает его возможности и предпочтения. Игровые действия поддержки символизируют этот принцип, а не предписывают лечение.',sourceIds:['nice-chronic','iasp-pain'],unlock:'start',category:'pain'},
  {id:'atlas10-last',title:'Осложнения: остановка и переоценка',text:'Системная токсичность местного анестетика (LAST) — потенциально опасное осложнение, отдельное от неполной анальгезии. Боссы и враги не являются диагностическими признаками. Реальная безопасность требует профессионального обучения и актуальных утверждённых материалов; будь готов остановить игровое автоматическое действие.',sourceIds:['asra-last','asra-us-safety'],unlock:'start',category:'safety'},
  {id:'atlas10-naming',title:'Номенклатура и клиническая граница блокады',text:'ASRA–ESRA отдельно согласовывали названия фасциально-плоскостных блокад живота, параспинальной области и грудной стенки. Название и игровая уязвимость не определяют показания, охват или превосходство конкретного метода. Комбинированный игровой удар не является планом клинического сочетания.',sourceIds:['nomenclature10','asra-esra-nomenclature-09'],unlock:'start',category:'modules'}
 ];
 const make=(id,name,kind,role,tip)=>({id,name,kind,role,tip});
 const bestiary=[
  make('crawler','CRAWLER','Сигнальный узел','Приближение по прямой','Следи за дистанцией.'),
  make('drone','DRONE','Сигнальный узел','Манёвренная цель','Учитывай траекторию и движение по арене.'),
  make('guard','GUARD','Сигнальный узел','Защитник','Учитывай щит и связь с союзниками.'),
  make('skirmisher','SKIRMISHER','Сигнальный узел','Обход с фланга','Меняй позицию, не стой в одной точке.'),
  make('sniper','SNIPER','Сигнальный узел','Дальний прицельный импульс','Следи за линией предупреждения.'),
  make('jammer','JAMMER','Сигнальный узел','Помехи игровому сканированию','Не полагайся только на скан.'),
  make('bulwark','BULWARK','Сигнальный узел','Прочная броня','Учитывай слабость и двойной импульс.'),
  make('leech','LEECH','Новый сигнальный узел','Поглощение игрового энергетического резерва','Держи расстояние, следи за полосой энергии.'),
  make('mirror','MIRROR','Новый сигнальный узел','Временно противодействует повтору одного модуля','Меняй игровые модули.'),
  make('mine','MINE','Новый сигнальный узел','Неподвижная опасность с веером импульсов','Следи за зоной предупреждения.'),
  make('relay','RELAY','Новый сигнальный узел','Ускоряет связанного союзника','Сначала оцени видимую связь.'),
  make('phantom','PHANTOM','Новый сигнальный узел','Период устойчивости и уклонения','Используй открытое окно атаки.'),
  make('suppressor','SUPPRESSOR','Новый сигнальный узел','Уменьшает ресурс фокуса','Не растрачивай фокус рядом с противником.'),
  make('charger','CHARGER','Новый сигнальный узел','Рывок и короткая серия импульсов','Уходи с направления атаки после предупреждения.'),
  make('elite_bastion','ELITE BASTION','Мини-босс','Прочный охранный контур','Проверяй предупреждение и меняй тактику.'),
  make('elite_wraith','ELITE WRAITH','Мини-босс','Манёвренный контур','Оставляй пространство для уклонения.'),
  make('elite_conduit','ELITE CONDUIT','Мини-босс','Энергетическая связь','Контролируй положение между импульсами.'),
  make('elite_warden','ELITE WARDEN','Мини-босс','Охранный контур перед боссом','Сохраняй ресурсы для следующего боя.'),
 ];
 const review=[
  {stage:'I · Медицинская и анатомическая редактура',decision:'Перепроверены понятия IASP, номенклатура ASRA–ESRA, безопасность и анатомические источники. Уточнены описания блокад; цель УЗ-заданий совпадает с фактической игровой меткой, не с сосудом или нервом.'},
  {stage:'II · Образовательная архитектура',decision:'Отдельные схемы шести операционных областей не совмещены с эхо-фантомом. Пять сетевых сценариев не имеют выдуманного клинического среза. Бестиарий содержит только игровые тактические описания.'},
  {stage:'III · Границы выпуска',decision:'Техническая проверка доступности данных, идентификаторов, источников и различения режимов; медицинская редактура выполнена по источникам виртуальной командой. Требуются рецензии реальных врачей до заявлений о клинической валидности.'}
 ];
 return {sources,entries,moduleCorrections,missionCorrections,anatomy,bestiary,review,
  disclaimer:'NOCICEPTOR 1.0 — оригинальная образовательная аркада POCUS MOSCOW. Враги, атаки, слабости, шкалы и эффективность игровых модулей вымышлены, пациент не враг. Синтетический УЗ-фантом проверяет визуальную игровую метку; отдельная анатомическая схема немасштабна, не клиническое УЗИ, не показывает точку введения и не пригодна для выбора блокады. Не для диагностики, лечения, оценки компетентности. Медицинский текст рассмотрен виртуальной экспертной командой по источникам; независимая клиническая валидация не проведена.'};
})();

const DATA10={...DATA09,disclaimer:CLINICAL10.disclaimer,missions:DATA09.missions.map(m=>({...m,...CLINICAL10.missionCorrections[m.id]})),sources:[...DATA09.sources,...CLINICAL10.sources],entries:[...DATA09.entries,...CLINICAL10.entries],modules:DATA09.modules.map(m=>({...m,...CLINICAL10.moduleCorrections[m.id]}))};
const BESTIARY10=[
 ['crawler','Crawler','Простой сигнальный узел; контролируйте движение и дистанцию.'],
 ['drone','Drone','Дистанционный сигнал; способен прикрывать союзников.'],
 ['guard','Guard','Прикрывает уязвимые узлы и снижает получаемый ими урон.'],
 ['skirmisher','Skirmisher','Быстро меняет положение, обходит героя.'],
 ['sniper','Sniper','Долгое предупреждение перед направленной атакой.'],
 ['jammer','Jammer','Помехи игровому сканированию.'],
 ['bulwark','Bulwark','Бронированный защитник группы.'],
 ['leech','Leech','Истощает игровой энергетический резерв.'],
 ['mirror','Mirror','Защитная реакция на повтор одного импульса.'],
 ['mine','Mine','Сигнальная ловушка с предупреждением.'],
 ['relay','Relay','Узел поддержки группы.'],
 ['phantom','Phantom','Трудноуловимая цель. Скан помогает выявить сигнал.'],
 ['suppressor','Suppressor','Подавляет возможности героя; требуется сменить тактику.'],
 ['charger','Charger','Быстро сближается с предупреждением.'],
 ['elite_bastion','ELITE BASTION','Промежуточная арена защищённого узла.'],
 ['elite_wraith','ELITE WRAITH','Промежуточная арена подвижного сигнала.'],
 ['elite_conduit','ELITE CONDUIT','Промежуточная арена сетевого узла.'],
 ['elite_warden','ELITE WARDEN','Промежуточная арена контроля резерва.']
];
const FAQ10=[
 ['Как начать?','Откройте «Тренировка», пройдите пролог или выберите сектор кампании. Все сектора открыты для тестирования версии 1.0.'],
 ['Как управлять?','Сенсорные кнопки или WASD/стрелки — движение; J/пробел — огонь; K — скан; N — УЗ-лаборатория; 1–9, 0, -, = — модули; B — двойной импульс; F/Shift — рывок; R — суперсила; C — снаряжение; T — поддержка; P — пауза.'],
 ['Как победить?','Автоход включён, контролируйте сигнальные волны, промежуточную элиту и три формы главного босса. Следите за функцией, энергией и безопасностью.'],
 ['Зачем два модуля?','Выберите основной и дополнительный. COMBO выпускает два разных игровых импульса, расходует энергию и фокус. Это не назначение сочетания реальных блокад.'],
 ['Что показывает УЗИ?','Игровой фантом имеет чёткость и точность метки. Настройте (условные) параметры, совместите метку и подтвердите при чёткости 55% или больше. Режим «Анатомия» — отдельная неоцениваемая справка, без реальной иглы и цели вмешательства.'],
 ['Что делать при TIMEOUT?','Используйте кнопку переоценки и продолжите бой. Это образовательный символ безопасности, не алгоритм лечения осложнений.'],
 ['Почему боль не равна нулю?','В некоторых секторах победа — контроль и функция при остаточном сигнале, а не абсолютное устранение боли.'],
 ['Какие режимы?','Easy, Normal, Hard изменяют игровые параметры. Кампания даёт XP; пролог и тренировки не начисляют XP и не меняют рекорды.'],
 ['Сохранение и данные','Сохраняются игровой прогресс и настройки специализации в vault60 текущего браузера. Не вводите персональные или медицинские данные; аккаунта и сервера нет. При смене сайта или устройства прогресс может быть недоступен.'],
 ['Медицинская применимость','Игра не клинический симулятор, инструмент диагностики, выбора вмешательства или лечения. Эффекты, зоны попадания, числа — метафоры. Самостоятельное выполнение медицинских процедур по игре недопустимо.']
];
const TUTORIAL10=[
 ['Движение','Переместитесь вверх или в сторону.'],
 ['Импульс','Удерживайте «Огонь» до первого выстрела.'],
 ['Сканирование','Нажмите «Скан» (K).'],
 ['Двойной импульс','Выберите два разных модуля, нажмите COMBO (B).'],
 ['УЗ-лаборатория','Откройте УЗИ (N), настройте чёткость, совместите условную метку и подтвердите.']
];

/* Alpha08 progression, local data only. Legacy Alpha07 read migration. */
const PROFILE07_KEY='nociceptor.release10.v1';
const PROFILE07_SKILLS=[{id:'vitality',name:'Безопасность'},{id:'focus',name:'Навигация'},{id:'efficiency',name:'Ресурс'}];
const PROFILE07_SUPPORT={education:'Объяснение',pacing:'Дозирование нагрузки',coordination:'Координация помощи'};
const SPECIALIZATIONS09={regional:{name:'Regional Master',desc:'Бонус к комбинированным импульсам'},pain:{name:'Pain Specialist',desc:'Бонус к мультимодальной поддержке'},neuro:{name:'Neuro Navigator',desc:'Бонус к сканированию и навигации'},crisis:{name:'Crisis Commander',desc:'Бонус к игровому резерву безопасности'}};
const ACHIEVEMENTS08=[
 {id:'first',title:'Первое дежурство',desc:'Завершить любой сектор.',check:p=>p.cleared.length>=1},
 {id:'regional',title:'Регионарный архитектор',desc:'Завершить четыре хирургических сектора 05–08.',check:p=>[4,5,6,7].every(i=>p.cleared.includes(i))},
 {id:'navigation',title:'Чистый сигнал',desc:'Три успешных игровых УЗ-навигации в выигранных миссиях.',check:p=>p.stats.nav>=3},
 {id:'support',title:'Мультимодальность',desc:'Завершить THE ECHO и TIDAL WRAITH.',check:p=>[2,3].every(i=>p.cleared.includes(i))},
 {id:'safety',title:'Safety First',desc:'Завершить оба сектора осложнений.',check:p=>[8,9].every(i=>p.cleared.includes(i))},
 {id:'plan',title:'До начала операции',desc:'Завершить четыре миссии с подтвержденным игровым планом.',check:p=>p.stats.plans>=4},
 {id:'waves',title:'Хранитель сигнала',desc:'Контролировать 60 противников в выигранных миссиях.',check:p=>p.stats.nodes>=60},
 {id:'combo',title:'Синергия',desc:'Пять комбинированных импульсов в выигранных миссиях.',check:p=>p.stats.combos>=5},
 {id:'paradox',title:'Равновесие',desc:'Установить контроль над THE PARADOX.',check:p=>p.cleared.includes(10)},
 {id:'master',title:'The Art of Anaesthesia',desc:'Завершить все одиннадцать секторов.',check:p=>p.cleared.length===11}
];
function normalizeProfile07(raw={}){
 if(!raw||typeof raw!=='object')raw={};
 const xp=Math.max(0,Math.min(900,Math.floor(Number(raw.xp)||0))),u=raw.upgrades||{},upgrades={};let available=Math.floor(xp/100);
 for(const a of PROFILE07_SKILLS){const n=Math.max(0,Math.min(3,available,Math.floor(Number(u[a.id])||0)));upgrades[a.id]=n;available-=n;}
 const cleared=Array.isArray(raw.cleared)?[...new Set(raw.cleared.filter(x=>Number.isInteger(x)&&x>=0&&x<=10))]:[];
 const best={};if(raw.best&&typeof raw.best==='object')for(let i=0;i<11;i++){const b=raw.best[i];if(b&&Number.isFinite(b.safety))best[i]={safety:Math.max(0,Math.min(100,Math.round(b.safety))),signal:Math.max(0,Math.min(100,Math.round(b.signal)||0)),func:Math.max(0,Math.min(100,Math.round(b.func)||0))};}
 const stats={};for(const k of ['nav','plans','nodes','crises','combos'])stats[k]=Math.max(0,Math.min(100000,Math.floor(Number(raw.stats?.[k])||0)));
 const specialization=Object.hasOwn(SPECIALIZATIONS09,raw.specialization)?raw.specialization:"regional";return {xp,upgrades,cleared,best,stats,specialization,tutorial:raw.tutorial===true,introSeen:raw.introSeen===true};
}
function level07(p){return 1+Math.floor(p.xp/100)}
function points07(p){return Math.max(0,level07(p)-1-Object.values(p.upgrades).reduce((a,b)=>a+b,0))}
function loadProfile07(storage){try{return normalizeProfile07(JSON.parse(storage?.getItem(PROFILE07_KEY)||storage?.getItem('nociceptor.alpha09.v1')||storage?.getItem('nociceptor.alpha08.v1')||storage?.getItem('nociceptor.alpha07.v1')||'{}'))}catch(_){return normalizeProfile07()}}
function saveProfile07(storage,p){try{if(!storage)return false;storage.setItem(PROFILE07_KEY,JSON.stringify(p));return true}catch(_){return false}}
function buyUpgrade07(p,id){if(!PROFILE07_SKILLS.some(x=>x.id===id)||points07(p)<1||p.upgrades[id]>=3)return false;p.upgrades[id]++;return true}
function award07(p,s){if(!s||s.training||s.mode!=='win'||!Number.isInteger(s.mission)||s.mission<0||s.mission>10)return 0;
 const first=!p.cleared.includes(s.mission),earned=first?120:30,oldXP=p.xp;p.xp=Math.min(900,p.xp+earned);if(first)p.cleared.push(s.mission);
 const value={safety:Math.round(s.safety),signal:Math.round(s.signal),func:Math.round(s.func)},old=p.best[s.mission];if(!old||value.safety+value.func-value.signal>old.safety+old.func-old.signal)p.best[s.mission]=value;
 p.stats.nav+=Math.max(0,Math.floor(s.nav?.successes||0));p.stats.plans+=Number(!!s.plan?.applied);p.stats.nodes+=Math.max(0,Math.floor(s.kills||0));p.stats.crises+=Math.max(0,Math.floor(s.crises||0));p.stats.combos+=Math.max(0,Math.floor(s.comboUses||0));return p.xp-oldXP;
}
function esc07(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
if(typeof module!=='undefined'&&module.exports)module.exports={normalizeProfile07,level07,points07,loadProfile07,saveProfile07,buyUpgrade07,award07,ACHIEVEMENTS08};

/* NOCICEPTOR MOBILE / material laboratory.
 * Original procedural illustrations; no external images. Coordinates: screen pixels.
 * Public functions: drawWorld(ctx,s), drawHero(ctx,s), drawEnemy(ctx,e,s), drawBoss(ctx,b,s).
 * The cached material panels are rasterized at logical 500x760 by the actual Canvas engine. */
const NM_TILE_H=380,NM_W=500;
const NM_PALETTES=[
 {stone:'#334448',hi:'#657b77',low:'#101e25',line:'#111f26',metal:'#607870',gold:'#957350',glow:'#73e0c2',shadow:'#07141b',wall:'#27373a',floor:'#263539'},
 {stone:'#383745',hi:'#766b85',low:'#171521',line:'#211e29',metal:'#635e73',gold:'#b18a58',glow:'#97aaf6',shadow:'#100f20',wall:'#292a38',floor:'#29303c'}
];
let nmTextures = new Map(),nmGrains=new Map();
function nmClamp(n,a,b){return Math.max(a,Math.min(b,n))}
function nmRnd(seed){let a=(seed>>>0)||42;return ()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296;}}
function nmPoly(c,pts,fill,stroke=null,w=1){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let p of pts.slice(1))c.lineTo(p[0],p[1]);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}}
function nmLine(c,pts,col,w=1){c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function nmEllipse(c,x,y,rx,ry,fill,stroke=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function nmFill(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function nmGrad(c,x,y,w,h,stops,horizontal=false){let g=c.createLinearGradient(x,y,horizontal?x+w:x,horizontal?y:y+h);for(const [p,col] of stops)g.addColorStop(p,col);return g}
function nmRad(c,x,y,r,c0,c1){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c0);g.addColorStop(1,c1);return g}
function nmGlow(c,x,y,r,col){nmEllipse(c,x,y,r,r,nmRad(c,x,y,r,col,'rgba(0,0,0,0)'))}
function nmMetal(c,x,y,w,h,p,rand,base){nmFill(c,x,y,w,h,nmGrad(c,x,y,w,h,[[0,p.shadow],[.08,p.hi],[.11,base||p.metal],[.45,p.wall],[.58,p.metal],[.93,p.low],[1,p.hi]],true));
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();for(let i=0;i<Math.min(w*h/250,260);i++){let a=x+rand()*w,b=y+rand()*h;nmLine(c,[[a,b],[a+3+rand()*11,b+rand()*1.4]],rand()>.6?'rgba(230,220,196,.10)':'rgba(3,7,10,.17)',.55)}c.restore();
}
function nmBolt(c,x,y,r,p){nmEllipse(c,x+.6,y+1,r+1,r+1,'rgba(0,0,0,.7)');nmEllipse(c,x,y,r,r,nmRad(c,x-1,y-1,r+2,p.hi,p.low));nmLine(c,[[x-r*.52,y+r*.3],[x+r*.52,y-r*.3]],p.low,.9)}
function nmPipe(c,x,y,w,h,p,rand){nmFill(c,x-3,y,w+6,h,'rgba(3,8,13,.8)');nmMetal(c,x,y,w,h,p,rand);nmFill(c,x+2,y,1.2,h,'rgba(192,216,201,.33)');for(let yy=y+28;yy<y+h;yy+=80){nmFill(c,x-2,yy,w+4,8,p.low);nmFill(c,x-2,yy+1,w+4,1,p.hi);nmFill(c,x-2,yy+6,w+4,1,p.gold)}}
function nmSlab(c,x,y,w,h,p,rand,metal=false){nmFill(c,x,y,w,h,p.shadow);let base=metal?nmGrad(c,x,y,w,h,[[0,p.hi],[.025,p.stone],[.6,p.floor],[.97,p.wall],[1,p.low]]):nmGrad(c,x,y,w,h,[[0,p.stone],[.2,p.floor],[.75,p.wall],[1,p.low]]);nmFill(c,x+1.5,y+1.5,w-3,h-3,base);nmLine(c,[[x+2,y+h-3],[x+2,y+3],[x+w-3,y+3]],'rgba(166,188,183,.17)',1);nmLine(c,[[x+3,y+h-2],[x+w-2,y+h-2],[x+w-2,y+3]],'rgba(0,0,0,.6)',1);
 c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip();
 for(let i=0;i<w*h/35;i++){let ax=x+3+rand()*(w-6),ay=y+3+rand()*(h-6),r=.35+rand()*1.3;nmFill(c,ax,ay,r,rand()>.85?2:r,rand()>.50?'rgba(198,204,195,.075)':'rgba(2,8,10,.19)')}
 // gouges, mineral staining and directionally brushed oxidation
 for(let i=0;i<Math.min(14,w*h/500);i++){let ax=x+4+rand()*(w-8),ay=y+4+rand()*(h-8),l=4+rand()*28;nmLine(c,[[ax,ay],[ax+(rand()-.2)*l,ay+l*.17],[ax+l*.8,ay+l*.3]],'rgba(7,12,16,.20)',rand()>.8?1.3:.55);if(rand()>.55)nmLine(c,[[ax,ay-1],[ax+l*.8,ay+l*.3-1]],'rgba(195,201,182,.09)',.55)}
 let heat=nmRad(c,x+w*rand(),y+h*rand(),w*.7,'rgba(164,127,67,.12)','rgba(0,0,0,0)');nmFill(c,x+2,y+2,w-4,h-4,heat);
 // Irregular accumulated grime and cracks: weathered rather than flat painted metal.
 for(let i=0;i<4;i++){let ax=x+w*rand(),ay=y+h*rand(),r=9+rand()*24;nmEllipse(c,ax,ay,r,r*.64,nmRad(c,ax,ay,r,'rgba(8,16,18,.16)','rgba(0,0,0,0)'))}
 if(rand()>.58){let ax=x+rand()*w*.8,ay=y+rand()*h,pts=[[ax,ay]];for(let j=0;j<4;j++)pts.push([pts[j][0]+4+rand()*8,pts[j][1]+(rand()-.5)*11]);nmLine(c,pts,'rgba(6,13,18,.37)',.9);nmLine(c,pts.map(p=>[p[0],p[1]-1]),'rgba(170,186,173,.1)',.6);let q=pts[2];nmLine(c,[q,[q[0]+2,q[1]+9],[q[0]+13,q[1]+13]],'rgba(4,10,16,.25)',.65)}
 c.restore();
}
function nmRivetPanel(c,x,y,w,h,p,rand){nmSlab(c,x,y,w,h,p,rand,true);nmFill(c,x+7,y+10,w-14,h-20,p.low);nmFill(c,x+8,y+11,w-16,h-22,nmGrad(c,x,y,w,h,[[0,p.low],[.6,p.wall],[1,p.shadow]]));
 for(let yy=y+17;yy<y+h-14;yy+=8){nmFill(c,x+11,yy,w-22,2,'rgba(0,0,0,.64)');nmFill(c,x+11,yy+2,w-22,1,'rgba(175,188,180,.2)')}
 for(let xx of [x+5,x+w-5])for(let yy of [y+5,y+h-5])nmBolt(c,xx,yy,2,p);
}
function nmCable(c,pts,p,w=5){nmLine(c,pts,'#080a10',w+2);nmLine(c,pts,p.gold,w);nmLine(c,pts,'rgba(210,193,132,.24)',w*.23)}
function nmMedallion(c,x,y,r,p,style){c.save();c.translate(x,y);nmEllipse(c,0,0,r+6,r+6,'rgba(0,0,0,.45)');nmEllipse(c,0,0,r+2,r+2,p.hi,p.low,2);nmEllipse(c,0,0,r-1,r-1,nmRad(c,-r*.3,-r*.1,r*1.4,p.stone,p.low),p.gold,1.5);
 for(let i=0;i<8;i++){let a=i*Math.PI/4;nmLine(c,[[Math.cos(a)*(r-3),Math.sin(a)*(r-3)],[Math.cos(a)*(r*.54),Math.sin(a)*(r*.54)]],p.gold,2);nmBolt(c,Math.cos(a)*(r-5),Math.sin(a)*(r-5),2,p)}
 if(style===0){nmPoly(c,[[0,-r*.7],[r*.52,0],[0,r*.7],[-r*.52,0]],p.shadow,p.hi,2);nmPoly(c,[[0,-r*.43],[r*.3,0],[0,r*.43],[-r*.3,0]],p.glow,p.gold,.8);nmLine(c,[[-r*.33,0],[r*.33,0]],p.low,1)}
 else{nmEllipse(c,0,0,r*.47,r*.47,p.shadow,p.hi,2);nmEllipse(c,0,0,r*.34,r*.34,nmRad(c,-r*.08,-r*.08,r*.55,'#f0c693',p.gold));nmEllipse(c,0,0,r*.16,r*.16,p.glow)}
 c.restore();
}
function nmMaterialGrain(m){
 if(nmGrains.has(m))return nmGrains.get(m);const n=128,can=nmCanvas(n,n);if(!can)return null;const c=can.getContext('2d');if(!c||!c.createImageData||!c.putImageData)return null;let img=c.createImageData(n,n),r=nmRnd(223193+m*7312),a=Array.from({length:16*16},()=>r()),b=Array.from({length:8*8},()=>r());function value(g,size,x,y){let px=(x/n)*size,py=(y/n)*size,X=Math.floor(px),Y=Math.floor(py),sx=px-X,sy=py-Y;sx=sx*sx*(3-2*sx);sy=sy*sy*(3-2*sy);let u=g[(Y%size)*size+X%size],v=g[(Y%size)*size+(X+1)%size],w=g[((Y+1)%size)*size+X%size],z=g[((Y+1)%size)*size+(X+1)%size];return (u+(v-u)*sx)*(1-sy)+(w+(z-w)*sx)*sy}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let j=(y*n+x)*4,v=(value(a,16,x,y)-.5)*.42+(value(b,8,x,y)-.5)*.57+(r()-.5)*.43,metal=(m===1?Math.sin(y*2.2)*.07:0),bright=v+metal;img.data[j]=bright>0?210:7;img.data[j+1]=bright>0?215:13;img.data[j+2]=bright>0?200:18;img.data[j+3]=Math.min(30,Math.round(Math.abs(bright)*51));}
 c.putImageData(img,0,0);nmGrains.set(m,can);return can;
}
function nmDrawTile(c,m,k){
 const P=NM_PALETTES[m],R=nmRnd(1793+m*781+k*4237),h=NM_TILE_H,w=NM_W;
 nmFill(c,0,0,w,h,P.low);
 // Heavy stone or steel decking, staggered tile seams and speckled distress.
 for(let yy=-76;yy<h;yy+=76){let i=Math.round(yy/76);for(let xx=54-(i%2?72:0);xx<w-45;xx+=144){nmSlab(c,xx,yy,144,76,P,R,m===1)}}
 // Central recessed approach, side walls occupy only the gutter, not walkable field.
 nmFill(c,0,0,56,h,nmGrad(c,0,0,56,h,[[0,P.shadow],[.45,P.wall],[.85,P.low],[1,P.shadow]],true));
 nmFill(c,444,0,56,h,nmGrad(c,444,0,56,h,[[0,P.shadow],[.14,P.low],[.66,P.wall],[1,P.shadow]],true));
 for(let x of [4,459])for(let y=2;y<h;y+=95){nmRivetPanel(c,x,y,37,91,P,R)}
 // Service conduit, physically shaded pipes and clamps.
 for(let x of [39,451])nmPipe(c,x,0,10,h,P,R);
 for(let x of [20,476]){nmCable(c,[[x,0],[x,55],[x+(x<100?12:-12),69],[x+(x<100?12:-12),133],[x,155],[x,240],[x+(x<100?12:-12),255],[x,285],[x,h]],P,3)}
 // Raised edge of deck and faint inset light strips.
 for(let x of [51,445]){nmFill(c,x-3,0,9,h,P.shadow);nmMetal(c,x,0,4,h,P,R);nmFill(c,x+1,0,1,h,P.gold)}
 for(let y=18;y<h;y+=102){for(let x of [51,445]){nmGlow(c,x,y+18,32,m?'rgba(119,133,249,.17)':'rgba(82,211,184,.19)');nmFill(c,x-1,y,3,34,P.shadow);nmFill(c,x,y+2,1.3,30,P.glow)}}
 // Scarring and structural marks make each segment different.
 if(k===0||k===2){let y=k===0?119:260;for(let x of [82,418]){nmMedallion(c,x,y,15,P,m);nmLine(c,[[x,y+18],[x,y+50]],P.gold,.8)}nmLine(c,[[123,y],[147,y],[165,y+18],[335,y+18],[353,y],[377,y]],'rgba(161,164,144,.18)',.9)}
 if(k===1){for(let x of [62,401])nmRivetPanel(c,x,130,37,92,P,R);}
 if(k===3){let y=186;nmEllipse(c,250,y,74,74,null,'rgba(143,148,125,.20)',2);nmEllipse(c,250,y,65,65,null,'rgba(99,151,139,.16)',1);nmLine(c,[[250,y-63],[250,y+63]],'rgba(92,128,123,.19)',1);nmLine(c,[[187,y],[313,y]],'rgba(92,128,123,.19)',1);nmPoly(c,[[250,y-43],[291,y],[250,y+43],[209,y]],null,'rgba(181,156,105,.18)',1.4)}
 // Multiscale fine grain raster gives stone/metal a physically plausible micro-surface.
 const grain=nmMaterialGrain(m);if(grain){c.save();c.beginPath();c.rect(57,0,386,h);c.clip();for(let yy=0;yy<h;yy+=128)for(let xx=56;xx<444;xx+=128)c.drawImage(grain,xx,yy);c.restore()}
 // Cached overhead illumination for both hallways; no per-frame full-surface blur.
 nmFill(c,60,20,380,h-40,nmRad(c,250,h/2,205,m?'rgba(110,127,170,.13)':'rgba(88,156,132,.11)','rgba(0,0,0,0)'));
 // Corroded metal service plates and recessed fasteners.
 for(let x of [68,398])for(let y of [48,324]){nmMetal(c,x,y,34,17,P,R);nmFill(c,x+3,y+3,28,11,P.low);for(let i=0;i<6;i++)nmLine(c,[[x+5+i*4,y+4],[x+5+i*4,y+12]],P.hi,.7);nmBolt(c,x+2,y+2,1.4,P);nmBolt(c,x+32,y+15,1.4,P)}
 // Boundary shadows sell depth without hiding enemy/hero silhouettes.
 nmFill(c,52,0,62,h,nmGrad(c,52,0,62,h,[[0,'rgba(0,0,0,.50)'],[1,'rgba(0,0,0,0)']],true));
 nmFill(c,386,0,58,h,nmGrad(c,386,0,58,h,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.48)']],true));
}
function nmCanvas(w,h){if(typeof OffscreenCanvas!=='undefined'){return new OffscreenCanvas(w,h)}if(typeof document!=='undefined'&&document.createElement){let a=document.createElement('canvas');if(a&&typeof a.getContext==='function'&&typeof a.toDataURL==='function'){a.width=w;a.height=h;return a}}return null}
function nmTile(m,k){let key=m+':'+k;if(nmTextures.has(key))return nmTextures.get(key);let cn=nmCanvas(NM_W,NM_TILE_H);if(!cn)return null;nmDrawTile(cn.getContext('2d'),m,k);nmTextures.set(key,cn);return cn}
function nmWorldFallback(c,m,scroll,h){const p=NM_PALETTES[m];nmFill(c,0,0,500,h,p.floor);for(let y=-80+(scroll%80);y<h;y+=80){for(let x=54;x<446;x+=98){nmFill(c,x+1,y+1,96,78,p.stone);nmLine(c,[[x,y+78],[x,y],[x+97,y]],p.hi,1);nmLine(c,[[x+1,y+79],[x+97,y+79],[x+97,y+1]],p.low,1)}};for(let x of [0,444]){nmFill(c,x,0,56,h,p.low);nmFill(c,x+6,0,10,h,p.metal)}}
function drawWorld(c,s){let m=Number(s.mission)===1?1:0,h=s.H||760,w=s.W||500,scroll=Number(s.scroll)||0,t=Number(s.t)||0;
 c.save();if(w!==500)c.scale(w/500,1);let dy=((scroll%NM_TILE_H)+NM_TILE_H)%NM_TILE_H,k=Math.floor(scroll/NM_TILE_H);
 let able=true;for(let j=-1;j<=Math.ceil(h/NM_TILE_H);j++){if(j*NM_TILE_H+dy>=h||j*NM_TILE_H+dy+NM_TILE_H<=0)continue;let index=((k-j)%4+4)%4,tile=nmTile(m,index);if(!tile){able=false;break};c.drawImage(tile,0,Math.floor(j*NM_TILE_H+dy),500,NM_TILE_H)}
 if(!able)nmWorldFallback(c,m,scroll,h);
 // Intro/arena ambiance and light falls overlay the material, not the action.
 let p=NM_PALETTES[m];
 if(s.boss){nmEllipse(c,250,180,174,146,null,'rgba(179,152,98,.42)',1.5);nmEllipse(c,250,180,161,134,null,'rgba(169,194,179,.20)',1);for(let i=0;i<12;i++){let a=i*Math.PI/6;nmLine(c,[[250+165*Math.cos(a),180+138*Math.sin(a)],[250+174*Math.cos(a),180+146*Math.sin(a)]],p.gold,2)}}
 // Subtle airborne motes in side wells; avoid distraction from bullet lanes.
 let r=nmRnd(6609+m);for(let i=0;i<35;i++){let x=(i%2?16:462)+r()*22,y=((r()*h+scroll*.44+t*(4+r()*6))%h+h)%h,a=.06+r()*.14;nmEllipse(c,x+Math.sin(t*.7+i)*4,y,.6+r()*.8,.7,'rgba(176,211,199,'+a+')')}
 nmFill(c,0,0,500,66,nmGrad(c,0,0,500,66,[[0,'rgba(3,8,16,.48)'],[1,'rgba(3,8,16,0)']]));
 c.restore();
}
// Top-down original hunter. Body modules use modeled gradients, inset fasteners and edge wear.
function nmShadow(c,x,y,rx,ry){nmEllipse(c,x,y,rx,ry,nmRad(c,x,y,Math.max(rx,ry),'rgba(0,0,0,.66)','rgba(0,0,0,.0)'))}
function nmPlate(c,pts,hi,mid,lo){const ys=pts.map(p=>p[1]),xs=pts.map(p=>p[0]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;let g=nmGrad(c,x,y,w,h,[[0,hi],[.18,mid],[.49,mid],[.77,lo],[1,'#0a1820']],true);nmPoly(c,pts,g,'#08151c',1.8);nmLine(c,[pts[0],pts[1]],'rgba(205,223,210,.55)',1.1)}
function nmWear(c,seed,pts){const r=nmRnd(seed);c.save();c.beginPath();c.moveTo(...pts[0]);for(let p of pts.slice(1))c.lineTo(...p);c.closePath();c.clip();let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);let x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;for(let j=0;j<30;j++){let a=x+r()*w,b=y+r()*h;nmLine(c,[[a,b],[a+r()*3,b+r()*.7]],r()>.5?'rgba(215,231,208,.17)':'rgba(0,0,0,.24)',.5)}c.restore()}
function drawHero(c,s){if(!s.p)return;let p=s.p,t=Number(s.t)||0,dx=Number(p.dirX)||0,dy=Number(p.dirY)||0,walk=!!p.moving,step=walk?Math.sin(t*13)*5:0,lean=nmClamp(dx,-1,1)*.14,dashing=!!(p.dash>0),inv=!!(p.inv>0);const x=p.x,y=p.y;
 c.save();c.translate(x,y);c.rotate(lean);c.scale(1.18,1.18);nmShadow(c,0,12,33,39);
 if(dashing){let g=nmGrad(c,-15,16,30,64,[[0,'rgba(97,247,214,.45)'],[1,'rgba(41,175,156,0)']]);nmPoly(c,[[-16,8],[16,8],[9,76],[-9,76]],g)}
 // Cloak layers trail into southern half; fabric gradient follows folds.
 let wag=Math.sin(t*7)*2+dx*7;let cloak=[[-15,-2],[15,-2],[21+wag,25],[12+wag,37],[1+wag,34],[-12+wag,38],[-23+wag,26]];
 nmPoly(c,cloak,nmGrad(c,-20,0,40,37,[[0,'#142c35'],[.48,'#385e61'],[.75,'#28484d'],[1,'#091c26']],true),'#09151d',2);
 for(let i=-2;i<=2;i++){nmLine(c,[[i*5,4],[i*7+wag,20],[i*8+wag,32]],i%2===0?'#516b6b':'#162d36',1.1)}
 nmLine(c,[[-21+wag,26],[-12+wag,38],[1+wag,34],[12+wag,37],[21+wag,25]],'#946f4d',1.15);
 // Two walking feet and dark undersuit.
 for(let k of [-1,1]){let a=k*8,b=18+k*step;nmPlate(c,[[a-5,10+k*step],[a+5,10+k*step],[a+6,b+7],[a-5,b+7]],'#81958d','#364950','#182c36');nmFill(c,a-4,b+4,8,5,'#121e25');nmFill(c,a-4,b+4,1,4,'#9a7755')}
 let back=[[-14,-19],[14,-19],[15,9],[12,19],[-12,19],[-15,9]];
 nmPlate(c,back,'#a4b8ad','#537a7a','#213c45');nmWear(c,931,back);
 nmPlate(c,[[-9,-12],[9,-12],[11,5],[8,12],[-8,12],[-11,5]],'#7b9691','#3a5e63','#19363e');nmLine(c,[[0,-11],[0,9]],'#acb2a4',1.2);
 // Rear harness, straps, power cell and engraved brass seams.
 for(let k of [-1,1]){nmLine(c,[[k*10,-12],[k*8,2],[k*12,12]],'#241f25',3);nmLine(c,[[k*10,-12],[k*8,2],[k*12,12]],'#b3986e',1);nmEllipse(c,k*9,7,1.7,1.7,'#ccb485','#14272c',.6)}
 nmGlow(c,0,0,12,'rgba(89,230,192,.20)');nmPlate(c,[[-5,-6],[5,-6],[6,7],[-6,7]],'#a3c4b9','#3c7a79','#19383c');nmFill(c,-3,-3,6,8,'#2d7167');nmFill(c,-2,-2,2,6,'#a7f8d3');
 // Broad armored pauldrons and upper arms.
 for(let k of [-1,1]){let sh=[[k*11,-19],[k*23,-15],[k*27,-7],[k*24,2],[k*16,4],[k*12,-5]];nmPlate(c,sh,'#aec6b8','#62888b','#244854');nmWear(c,517+k,sh);nmLine(c,[[k*17,-15],[k*22,-12],[k*24,-8]],'#c6d0b9',1.1);nmLine(c,[[k*17,1],[k*22,-1]],'#a88152',1.2);nmEllipse(c,k*20,-8,2,2,'#c0b193','#112832',.8)}
 // Helmet drawn from rear/above as faceted curved hood with bright north visor.
 const hood=[[-10,-31],[-7,-37],[7,-37],[11,-31],[13,-23],[10,-16],[-10,-16],[-13,-23]];
 nmPoly(c,hood,nmGrad(c,-13,-36,26,24,[[0,'#0b2029'],[.21,'#42747a'],[.42,'#94b8b3'],[.58,'#5d9292'],[1,'#152b36']],true),'#071722',2);
 nmPlate(c,[[-8,-33],[8,-33],[10,-27],[8,-21],[-8,-21],[-10,-27]],'#aacbc2','#739b9f','#224b55');nmLine(c,[[-8,-28],[-4,-29],[4,-29],[8,-28]],'#112c32',3);nmGlow(c,0,-28,12,'rgba(68,255,205,.27)');nmLine(c,[[-7,-28],[7,-28]],'#8ef5d8',1.8);nmLine(c,[[0,-36],[0,-31]],'#b79b67',1.7);
 // North-oriented weapon mounted near right shoulder.
 let mod=Number(s.active??s.weapon??p.weapon??0)||0,accent=['#69e7c9','#a5c9ff','#ffbb78'][mod]||'#69e7c9';
 let gun=[[11,-30],[15,-40],[22,-40],[24,-20],[21,0],[14,-2],[11,-12]];
 nmPlate(c,gun,'#b7c5ba','#567579','#193743');nmFill(c,15,-39,7,23,'#142c39');nmFill(c,15,-43,7,5,'#77918e');nmFill(c,17,-42,3,3,'#0b1721');nmFill(c,19,-33,2,11,accent);nmFill(c,14,-19,8,4,'#916d4a');nmBolt(c,18,-9,2,NM_PALETTES[0]);
 if(p.fire>0&&((s.t||0)*100%16)<7){nmGlow(c,18,-43,19,'rgba(164,251,224,.4)');nmPoly(c,[[18,-57],[21,-45],[26,-41],[18,-42],[11,-41],[15,-45]],accent)}
 if(inv&&Math.floor(t*12)%2===0)nmEllipse(c,0,-2,28,37,null,'rgba(255,135,111,.72)',1.25);
 c.restore();
}
// Enemies use detailed material-groups but differentiated silhouettes/types for small screens.
function drawEnemy(c,e,s){if(!e||e.hp<=0)return;let t=Number(s.t)||0,type=String(e.type||'crawler'),x=e.x,y=e.y,hit=!!(e.hit>0||e.flash>0),col=type==='drone'?'#a6b7ff':type==='guard'?'#eab784':'#ff9184',seed=type==='guard'?501:202;let pulse=.5+.5*Math.sin(t*7+(x+y)*.02);
 c.save();c.translate(x,y);nmShadow(c,0,7,type==='guard'?32:25,22);nmGlow(c,0,0,30,type==='drone'?'rgba(129,156,255,.18)':type==='guard'?'rgba(242,164,81,.13)':'rgba(242,103,88,.14)');
 if(type==='drone'||type==='flying'){
  for(let k of [-1,1]){nmPlate(c,[[k*7,-9],[k*22,-15],[k*25,-4],[k*21,7],[k*8,4]],'#9ba4c2','#566479','#242b45');nmEllipse(c,k*20,-5,4,8,'#111b2c','#697698',1);nmFill(c,k*20-1,-8,2,6,col)}nmPoly(c,[[0,-17],[11,-8],[13,6],[0,16],[-13,6],[-11,-8]],nmGrad(c,-10,-17,20,33,[[0,'#8897b6'],[.4,'#52607b'],[1,'#212943']],true),'#0c1628',1.8);nmEllipse(c,0,0,7,7,nmRad(c,-2,-2,9,'#e2e4ff','#504688'),'#1d1a37',2);
 }else if(type==='guard'||type==='shield'){
  nmPlate(c,[[-17,-17],[17,-17],[22,-8],[21,12],[12,21],[-12,21],[-21,12],[-22,-8]],'#b3afb1','#766c75','#342c37');
  nmPlate(c,[[-13,-11],[13,-11],[15,10],[0,17],[-15,10]],'#9fa0a7','#514d60','#292d3d');nmWear(c,seed,[[-13,-11],[13,-11],[15,10],[0,17],[-15,10]]);
  for(let k of [-1,1]){nmBolt(c,k*17,-8,2,NM_PALETTES[1]);nmFill(c,k*14-1,2,3,8,'#c09060')};nmPoly(c,[[0,-8],[7,0],[0,9],[-7,0]],nmRad(c,-2,-1,10,'#ffe4a0','#b7663b'),'#311d26',1.2);
 }else{
  for(let k of [-1,1])for(let i=0;i<3;i++){let yy=-9+i*8,wig=Math.sin(t*13+i)*2;nmLine(c,[[k*8,yy],[k*17,yy-3+wig],[k*22,yy+4+wig]],'#182024',5);nmLine(c,[[k*8,yy],[k*17,yy-3+wig],[k*22,yy+4+wig]],'#76565b',2.4);nmLine(c,[[k*17,yy-3+wig],[k*22,yy+4+wig]],'#c78f80',1)}
  nmEllipse(c,0,-1,13,16,nmGrad(c,-13,-14,26,27,[[0,'#9d6a68'],[.24,'#aa7b72'],[.55,'#604450'],[1,'#2e2230']],true),'#1a1924',1.8);for(let i=-2;i<=2;i++)nmLine(c,[[-9,-1+i*5],[9,-1+i*5]],'#352735',1.3);nmEllipse(c,0,-7,6,7,nmRad(c,-2,-8,9,'#ffd1b0','#b84d46'),'#361c2a',1.2)
 }
 if(hit)nmEllipse(c,0,0,20,19,null,'rgba(255,223,181,.7)',1.6);
 if(e.warn||e.telegraph)nmEllipse(c,0,0,26+3*pulse,26+3*pulse,null,'rgba(255,172,107,'+(.3+pulse*.5)+')',1.8);
 if(e.hp!==undefined&&e.max&&e.hp<e.max){nmFill(c,-15,-29,30,3,'#0f1824');nmFill(c,-14,-28,28*nmClamp(e.hp/e.max,0,1),1.2,col)}
 c.restore();
}
// Bosses are original mechanical idols; dark realistic texture, bronze relief and contrasting emissive core.
function drawBoss(c,b,s){if(!b)return;let m=Number(s.mission)===1?1:0,ph=nmClamp(Math.floor(Number(b.phase)||0),0,2),t=Number(s.t)||0,open=b.recover>0,x=b.x,y=b.y,scheme=m?['#dbb47d','#8cbcf5','#c2a3fb']:['#afd6a0','#78dccc','#e79a79'],color=scheme[ph],r=ph===2?63:ph===1?55:58,pulse=.5+.5*Math.sin(t*5);
 c.save();c.translate(x,y);nmShadow(c,0,18,r+31,r+17);nmGlow(c,0,0,r+40,m?'rgba(152,146,255,.23)':'rgba(77,195,166,.20)');
 // Octagonal rings with cutouts and cast metal finish.
 let arms=ph===1?3:ph===2?4:2;
 for(let i=0;i<arms;i++){let a=(Math.PI*2/arms)*i+t*(ph===1?.42:ph===2?.13:0)+Math.PI/2;c.save();c.rotate(a);
  let sh=ph===1?[[-15,-r-7],[0,-r-28],[15,-r-7],[16,-r+10],[0,-r+18],[-16,-r+10]]:[[-22,-r-8],[21,-r-8],[30,-r+7],[20,-r+23],[-20,-r+23],[-30,-r+7]];
  nmPlate(c,sh,m?'#bbb0c2':'#b9c6b5',m?'#6d6482':'#617d76',m?'#343049':'#30494c');nmWear(c,770+i,sh);nmLine(c,[[sh[1][0],sh[1][1]+2],[0,-r+6],[sh[0][0],sh[0][1]+3]],'#b88d56',1.4);nmEllipse(c,0,-r+4,7,7,nmRad(c,-1,-r+2,11,color,'#242634'),'#161e26',1.6);nmEllipse(c,0,-r+4,2.4,2.4,'#e8e9d0');for(let k of [-1,1])nmBolt(c,k*13,-r+8,2,NM_PALETTES[m]);c.restore()
 }
 let pts=m===1?[[0,-r*1.05],[r*.35,-r*.84],[r*.94,r*.45],[r*.91,r*.72],[-r*.91,r*.72],[-r*.94,r*.45],[-r*.35,-r*.84]]:ph===2?[[-r*.62,-r*.89],[r*.62,-r*.89],[r*.96,-r*.47],[r*.96,r*.52],[r*.57,r*.89],[-r*.57,r*.89],[-r*.96,r*.52],[-r*.96,-r*.47]]:Array.from({length:8},(_,i)=>{let a=i*Math.PI/4+Math.PI/8;return [Math.cos(a)*r,Math.sin(a)*r]});
 nmPoly(c,pts,nmGrad(c,-r,-r,r*2,r*2,[[0,m?'#9791a5':'#96a99e'],[.18,m?'#665f7c':'#5f7f79'],[.5,m?'#3b374d':'#344e53'],[1,'#111d2b']],true),'#0a1621',3);
 nmWear(c,692+ph,pts);nmEllipse(c,0,0,r*.78,r*.78,null,'#ad895d',2.3);nmEllipse(c,0,0,r*.69,r*.69,'#101d28','#647b82',2);for(let i=0;i<8;i++){let a=i*Math.PI/4+Math.PI/8,x1=Math.cos(a)*(r*.87),y1=Math.sin(a)*(r*.87);nmBolt(c,x1,y1,3,NM_PALETTES[m]);nmLine(c,[[x1,y1],[Math.cos(a)*(r*.69),Math.sin(a)*(r*.69)]],'#a58a65',1.2)}
 let shape=(ph===1||m===1)?[[0,-r*.59],[r*.49,r*.39],[-r*.49,r*.39]]:[[0,-r*.58],[r*.53,0],[0,r*.58],[-r*.53,0]];
 nmPoly(c,shape,nmRad(c,-r*.12,-r*.14,r*.73,color,'#192b3c'),'#aaab94',2);
 nmGlow(c,0,0,(open?40:30)+pulse*5,open?'rgba(172,244,194,.49)':m?'rgba(171,163,252,.23)':'rgba(133,239,193,.23)');nmEllipse(c,0,0,open?13:9,open?13:9,nmRad(c,-3,-3,16,'#f6f0d2',color),'#1b2935',1.2);
 if(ph===2){nmEllipse(c,0,0,r+17,r+17,null,'rgba(204,177,235,.40)',1.1);for(let i=0;i<6;i++){let a=i*Math.PI/3+t*.7,x=Math.cos(a)*(r+18),y=Math.sin(a)*(r+18);nmPoly(c,[[x,y-4],[x+4,y],[x,y+4],[x-4,y]],color)}}
 if(b.telegraph||b.warn){nmEllipse(c,0,0,r+22+pulse*7,r+22+pulse*7,null,'rgba(255,156,99,.83)',2.0)}
 if(b.transition>0){nmEllipse(c,0,0,r+12,r+12,null,'rgba(223,192,127,.5)',2);nmEllipse(c,0,0,r+20,r+20,null,'rgba(223,192,127,.21)',1)}
 c.restore();
}
// Optional: pre-render material tile variations before starting the first mission.
function warmPortraitArt(mission=0){const m=Number(mission)===1?1:0;for(let k=0;k<4;k++)nmTile(m,k)}

/* 17/20 art pack. Original generated pre-rendered environments and actors.
   Gameplay, hit boxes and trajectories are unchanged. */
const legacy17={world:drawWorld,hero:drawHero,enemy:drawEnemy,boss:drawBoss};
// Keep the same simulation rate, collision geometry and telegraphs across quality levels.
const budget42={mode:-1,tier:2,ms:0,n:0,fast:0,avg:0};
try{const m=Number(vault60.getItem('nociceptor.fx42')??-1);if([-1,0,1,2].includes(m))budget42.mode=m}catch{}
function quality42(){return budget42.mode<0?budget42.tier:budget42.mode}
function adapt42(dt){
 const b=budget42;if(b.mode>=0||dt<=0||dt>1500||document.hidden)return;
 b.ms+=dt;b.n++;
 if(b.ms<1250||b.n<5)return;
 b.avg=b.ms/b.n;
 if(b.avg>36){b.tier=Math.max(0,b.tier-1);b.fast=0}
 else if(b.avg<22){if(++b.fast>=4){b.tier=Math.min(2,b.tier+1);b.fast=0}}
 else b.fast=0;
 b.ms=b.n=0
}
function select42(node){
 node.value=budget42.mode;
 node.onchange=()=>{budget42.mode=+node.value;budget42.ms=budget42.fast=budget42.n=0;try{vault60.setItem('nociceptor.fx42',node.value)}catch{}}
}
const modes42='<select aria-label="Качество графики" style="font:600 13px system-ui;color:#cefff4;background:#102333;border:1px solid #35596d;padding:9px;border-radius:8px;max-width:55%"><option value="-1">Авто</option><option value="2">Высокое</option><option value="1">Среднее</option><option value="0">Экономное</option></select>';
const tracks42=new WeakMap();
function wake42(c,s,q){
 if(![0,2,3,6].includes(s.mission)||light06Reduced())return;
 const p=s.p,t=s.t,x=p.x,y=p.y+46,scroll=s.scroll||0;
 let a=tracks42.get(s);
 if(!a||t<a.t){a={t,x,y,scroll,step:25,side:-1,dash:false,rings:[]};tracks42.set(s,a)}
 const ds=scroll-a.scroll,boost=p.dash>0;
 a.step+=Math.min(60,Math.hypot(x-a.x,y-a.y-ds));
 if((boost&&!a.dash)||(a.step>24&&p.moving&&t-a.t>.11)){
  a.side*=-1;a.rings.push({x:x+11*a.side,y,t,scroll,f:boost?1.7:1,sign:a.side});a.t=t;a.step=0
 }
 a.x=x;a.y=y;a.dash=boost;a.scroll=scroll;
 a.rings=a.rings.filter(r=>t-r.t<1.18).slice(-[3,6,10][q]);
 c.save();c.lineWidth=1.3;
 for(const r of a.rings){
  const age=t-r.t,h=age/1.18,Y=r.y+(scroll-r.scroll)*.65,R=(5+Math.sqrt(h)*48)*r.f;
  c.globalAlpha=(1-h)**2*.86;
  for(let k=0;k<=q;k++){
   const radius=R-6*k;if(radius<2)continue;
   c.beginPath();c.ellipse(r.x,Y,radius,radius*.36,0,0,6.29);c.strokeStyle='#031c32';c.lineWidth=3;c.stroke();
   c.beginPath();c.ellipse(r.x,Y-1,radius,radius*.36,0,.22+k,2.8+k);c.moveTo(r.x+radius*Math.cos(3.4+k),Y-1+radius*.36*Math.sin(3.4+k));c.ellipse(r.x,Y-1,radius,radius*.36,0,3.4+k,6.15+k);c.strokeStyle='#8cefff';c.lineWidth=1.5;c.stroke()
  }
  for(let j=0;j<4+q*5;j++){
   const v=age*(1.6+j%4*.35)/r.f;if(v>1)continue;
   const angle=j*2.4,dx=r.f*(12+3*j)*Math.cos(angle)*v;
   c.fillStyle='#d9ffff';c.beginPath();c.arc(r.x+dx,Y+v*14*Math.sin(angle)-v*(1-v)*r.f*(35+j*5),1+j%3*.44,0,6.29);c.fill()
  }
 }
 c.restore()
}
// Mirror the animated hero from the transparent units pass. Foreshorten towards the foot contact.
function mirror42(ctx,layer,hero,W,H,t){
 if(!hero?.water42||!quality42())return;
 const x=hero.x,y=hero.y+48,sx=layer.width/W,sy=layer.height/H,n=quality42()===2?22:11;
 ctx.save();ctx.translate(x,y);ctx.scale(1,-.65);
 for(let j=0;j<n;j++){
  const u=j/n,off=116*u,w=Math.min(44,x,W-x),dx=(.5+u*3.5)*Math.sin(j*3.8+t*6+u);
  ctx.globalAlpha=.42*(1-u);
  ctx.drawImage(layer,(x-w)*sx,(y-off-116/n)*sy,2*w*sx,116/n*sy,-w+dx,-off-116/n,w*2,116/n+.45)
 }
 ctx.restore()
}

let art17Quality=17;
const art17Images={};
function loadArt10(name){if(art17Images[name]||!REAL17_ASSETS[name])return art17Images[name];const img=new Image();img.decoding='async';img.src=REAL17_ASSETS[name];art17Images[name]=img;return img;}
if(typeof WEB_LAZY10==='undefined'||!WEB_LAZY10){for(const name of Object.keys(REAL17_ASSETS))loadArt10(name);}else{for(const name of ['hero','hero06_idle','hero06_run1','hero06_run2','map08','cathedral','crawler','guard','drone'])loadArt10(name);}
function ready17(name){let im=art17Images[name]||loadArt10(name);return im&&im.complete!==false&&im.width>0&&im.height>0;}
function pic17(c,name,x,y,w,h,angle=0){if(!ready17(name))return false;let im=art17Images[name];let scale=Math.min(w/im.width,h/im.height),dw=im.width*scale,dh=im.height*scale;c.save();c.translate(x,y);c.rotate(angle);c.drawImage(im,-dw/2,-dh/2,dw,dh);c.restore();return true}
function shade17(c,x,y,rx,ry){c.save();c.translate(x,y);c.scale(1,ry/rx);let g=c.createRadialGradient(0,0,1,0,0,rx);g.addColorStop(0,'rgba(0,0,0,.65)');g.addColorStop(.45,'rgba(0,0,0,.36)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-rx,-rx,rx*2,rx*2);c.restore()}
function ring17(c,x,y,r,col,w=1.5){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,r,r*.80,0,0,Math.PI*2);c.stroke()}
drawWorld=function(c,s){
 const name=['cathedral','forge','relay07','nexus07'][s.mission]||'cathedral';if(art17Quality!==17||!ready17(name))return legacy17.world(c,s);
 const im=art17Images[name],w=s.W||500,h=s.H||760,tileH=h*1.08,scroll=s.scroll||0,n=Math.floor(scroll/tileH),dy=scroll-n*tileH;
 c.save();c.fillStyle='#10171d';c.fillRect(0,0,w,h);
 for(let j=-1;j<=1;j++){let y=j*tileH+dy;c.save();c.translate(0,y);if((n-j)%2!==0){c.translate(0,tileH);c.scale(1,-1)}
 const edge=Math.round(im.width*.20),inner=im.width-2*edge; // compress decorative wall to keep navigable width legible
 c.drawImage(im,0,0,edge,im.height,0,0,45,tileH+1);
 c.drawImage(im,edge,0,inner,im.height,45,0,w-90,tileH+1);
 c.drawImage(im,im.width-edge,0,edge,im.height,w-45,0,45,tileH+1);
 c.restore()}
 // soft photographic shadows, atmospheric colour grade and edge lights
 c.fillStyle='rgba(5,10,16,.18)';c.fillRect(0,0,w,h);
 let vg=c.createLinearGradient(0,0,w,0);vg.addColorStop(0,'rgba(0,0,0,.4)');vg.addColorStop(.17,'rgba(0,0,0,0)');vg.addColorStop(.83,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=vg;c.fillRect(0,0,w,h);
 if(s.boss){ring17(c,w/2,185,183,'rgba(190,171,116,.24)',2);ring17(c,w/2,185,172,'rgba(130,196,180,.18)',1)}
 for(let i=0;i<19;i++){let x=i%2?12+(i*7)%28:w-12-(i*11)%28,y=((i*97+scroll*.35+s.t*8)%h+h)%h;nmEllipse(c,x+Math.sin(s.t+i)*3,y,1.2,.8,'rgba(186,214,205,.23)')}
 c.restore();
};
drawHero=function(c,s){
 if(art17Quality!==17||!ready17('hero'))return legacy17.hero(c,s);
 const p=s.p,t=s.t||0,walk=p.moving?Math.sin(t*12):0,a=(p.dirX||0)*.095,dy=walk*2.0;
 c.save();shade17(c,p.x+5,p.y+25,49,24);
 if(p.dash>0){for(let i=3;i>0;i--){c.globalAlpha=.15/i;pic17(c,'hero',p.x-(p.dirX||0)*i*13,p.y-(p.dirY||-1)*i*13,83,107,a)}c.globalAlpha=1;}
 ring17(c,p.x,p.y+12,35,p.inv>0?'rgba(255,217,148,.85)':'rgba(136,235,214,.35)',1.3);
 pic17(c,'hero',p.x,p.y-5+dy,83+Math.abs(walk),108,a);
 if(p.inv>0){ring17(c,p.x,p.y,48,'rgba(255,222,158,.72)',2)}
 if(s.over>0){nmGlow(c,p.x,p.y,52,'rgba(104,241,217,.24)');ring17(c,p.x,p.y,48,'rgba(104,241,217,.8)',2)}
 c.restore()
};
drawEnemy=function(c,e,s){
 let n=e.type==='guard'||e.type==='shield'?'guard':e.type==='drone'||e.type==='flying'?'drone':'crawler';
 if(art17Quality!==17||!ready17(n))return legacy17.enemy(c,e,s);
 let size=n==='guard'?65:n==='drone'?70:57,t=s.t||0,dy=n==='drone'?Math.sin(t*5+e.x)*4:Math.sin(t*9+e.y)*1.5;
 c.save();shade17(c,e.x+3,e.y+12,size*.59,size*.26);
 pic17(c,n,e.x,e.y+dy,size,size,n==='crawler'?Math.sin(t*9+e.x)*.09:0);
 if(e.telegraph>0)ring17(c,e.x,e.y,size*.60,'rgba(255,167,103,.83)',2);
 if(e.flash>0)ring17(c,e.x,e.y,size*.49,'rgba(255,234,179,.82)',2);
 if(e.max&&e.hp<e.max){nmFill(c,e.x-18,e.y-size*.56,36,4,'rgba(4,8,12,.85)');nmFill(c,e.x-17,e.y-size*.56+1,34*nmClamp(e.hp/e.max,0,1),2,'#f5b78c')}
 c.restore()
};
drawBoss=function(c,b,s){
 const names=s.mission===1?['delta1','delta2','delta3']:['crusher1','crusher2','crusher3'],phase=b.phase||0,n=names[phase],t=s.t||0,sz=[162,169,185][phase];
 if(art17Quality!==17||!ready17(n))return legacy17.boss(c,b,s);
 c.save();shade17(c,b.x+10,b.y+29,sz*.62,sz*.30);
 const col=s.mission===1?'rgba(180,118,255,':'rgba(104,231,192,';
 nmGlow(c,b.x,b.y,sz*.62,col+'.16)');
 if(phase===0&&s.mission===1){for(let j=0;j<4;j++){let a=t*.5+j*Math.PI/2;pic17(c,'drone',b.x+Math.cos(a)*73,b.y+Math.sin(a)*61,39,39,a)}}
 pic17(c,n,b.x,b.y+Math.sin(t*2)*2,sz,sz,phase===1?Math.sin(t*.8)*.07:0);
 if(b.recover>0){ring17(c,b.x,b.y,sz*.41,'rgba(168,246,204,.9)',2.5);nmGlow(c,b.x,b.y,30,'rgba(168,246,204,.24)')}
 if(b.telegraph>0)ring17(c,b.x,b.y,sz*.55+Math.sin(t*9)*3,'rgba(255,168,102,.9)',2.5);
 if(b.transition>0){ring17(c,b.x,b.y,sz*.58,'rgba(238,202,151,.64)',2);ring17(c,b.x,b.y,sz*.64,'rgba(238,202,151,.3)',1)}
 c.restore()
};

/* 0.6: Graphic novel interludes. Fictional narrative, not a clinical protocol. */
let art06Reduced=typeof window!=='undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
const STORY06=[
 {name:'SIGNAL CATHEDRAL',intro:'Сигнал тревоги',introImage:'story_m1_intro',introAlt:'Медик в технологическом соборе перед механическим идолом.',
  introText:'Город сигналов погрузился в гул боли. В районе предплечья THE CRUSHER блокирует движение. Найди источник сигнала, выбери модуль и сохрани резерв безопасности.',
  quote:'«Ноль на шкале — не единственная победа».',
  outroImage:'story_m1_outro',outroAlt:'Медик наблюдает, как сигнал из красного становится спокойным бирюзовым.',
  outroText:'Гул ослаб. Движение возвращается. Остаточный сигнал ещё слышен — и это не повод разрушать всё вокруг.'},
 {name:'MANTLE FORGE',intro:'Плечевой шторм',introImage:'story_m2_intro',introAlt:'Медик перед фиолетовым механическим идолом в индустриальной кузнице.',
  introText:'В кузнице несколько путей передачи сигнала. DELTA TITAN меняет форму; одна тактика не решает всё. Сканируй, меняй модули и береги функцию.',
  quote:'«Смелость — вовремя остановиться и переоценить».',
  outroImage:'story_m2_outro',outroAlt:'Медик рядом с защищённым световым силуэтом в тихой кузнице.',
  outroText:'Шторм стих. Не обещай невозможного: ценность миссии — контроль симптомов, восстановление функции и безопасность.'}
];

// Graphic-novel vignettes for the two chronic-pain missions use original game art.
for(let i=2;i<4;i++){
 const m=CLINICAL07.missions[i],tag=i+1;
 STORY06.push({name:i===2?'ECHO LABYRINTH':'SENSORY NEXUS',intro:m.name,introImage:'story_m'+tag+'_intro',introAlt:'Художественная сцена: медик и механическая сигнальная сеть.',introText:m.brief,quote:m.objective,outroImage:'story_m'+tag+'_outro',outroAlt:'Ослабленный, но сохраняющийся абстрактный сигнал.',outroText:m.debrief});
}
for(let i=4;i<10;i++){
 const m=DATA08.missions[i], key=['hip08','knee08','thorax08','abdomen08','toxic08','coverage08'][i-4];
 STORY06.push({name:m.zone,intro:m.name,introImage:'story_m'+(i+1)+'_intro',introAlt:'Оригинальная декорация нового сектора.',introText:m.brief,quote:m.objective,outroImage:'story_m'+(i+1)+'_outro',outroAlt:'Сектор после переоценки сигнала.',outroText:m.debrief});
}
{
 const m=DATA09.missions[10];
 STORY06.push({name:'PARADOX CORE',intro:m.name,introImage:'story_m11_intro',introAlt:'Герой перед мегабоссом THE PARADOX.',introText:m.brief,quote:m.objective,outroImage:'story_m11_outro',outroAlt:'Стабилизированный сигнал и восстановленное равновесие.',outroText:m.debrief});
}

/* NOCICEPTOR 0.6 — deterministic hero animation. Load after art17.js.
 * Visual only: uses existing engine state, never modifies positions, hitboxes,
 * shot timings or player controls. All animation clocks use simulation time. */
const hero06BaseDraw=drawHero;
const hero06Names=['hero06_idle','hero06_run1','hero06_run2','hero06_run3','hero06_run4','hero06_aim','hero06_recoil','hero06_dash','hero06_hurt'];
const hero06Memory=new WeakMap();
const hero06Clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hero06MotionReduced(){return typeof art06Reduced!=='undefined'&&art06Reduced}
function hero06Pose(s,damageAge=Infinity){
 const p=s.p,t=s.t||0,cd=s.modules?.[s.active]?.cd||.26;
 const shotAge=p.fire>0?hero06Clamp(cd-p.fire,0,cd):Infinity;
 const recoil=p.fire>0?Math.max(0,1-shotAge/.085):0;
 const swing=p.moving?Math.sin(t*Math.PI*9.6):0,cycle=Math.floor(t*9.6)%4;
 let name='hero06_idle',state='idle';
 if(p.dash>0){state='dash';name='hero06_dash';}
 else if(damageAge<.24){state='hurt';name='hero06_hurt';}
 else if(p.fire>0&&shotAge<.09){state='recoil';name='hero06_recoil';}
 else if(p.moving){state='run';name=hero06Names[1+cycle];}
 else if(p.fire>0){state='aim';name='hero06_aim';}
 const movementLean=p.moving?(p.dirX||0)*.22:0;
 const aimLean=p.fire>0?(p.aimX||0)*.22:0;
 return {name,state,cycle,recoil,swing,angle:hero06Clamp(movementLean+aimLean,-.43,.43),step: p.moving?Math.abs(swing)*2.4:Math.sin(t*2.6)*.65,shotAge};
}
/* If the optional atlas isn't loaded yet, deform the original image in
 * anatomically separated leg/torso layers. This never affects collision. */
function hero06FallbackArt(c,s,pose,x,y,scale=1){
 const im=art17Images.hero;if(!ready17('hero'))return;
 const w=108*im.width/im.height,h=108,iw=im.width,ih=im.height;
 const cut=Math.round(ih*.715),mid=Math.round(iw*.5),legH=(ih-cut)/ih*h;
 c.save();c.translate(x,y);c.rotate(pose.angle);c.scale(scale,scale);
 const stride=pose.state==='run'?pose.swing*4.2:0;
 const crouch=pose.state==='dash'?4:0;
 // Draw both legs, behind upper body. Each leg moves in the opposite gait phase.
 const drawLeg=(sx,sw,pivot,amount)=>{
  c.save();c.translate(pivot,-h/2+cut/ih*h);c.rotate(amount*.024);c.translate(0,amount+crouch*.4);
  const dw=sw/iw*w;c.drawImage(im,sx,cut,sw,ih-cut,-dw/2,0,dw,legH);c.restore();
 };
 drawLeg(0,mid,-w/4,stride);drawLeg(mid,iw-mid,w/4,-stride);
 const breath=pose.state==='idle'?Math.sin((s.t||0)*2.6)*.6:pose.step;
 const torsoShift=pose.recoil*2.5+crouch-breath;
 // Keep the overlap so the waist and legs never separate when walking.
 c.drawImage(im,0,0,iw,Math.min(ih,cut+9),-w/2,-h/2+torsoShift,w,(cut+9)/ih*h);
 c.restore();
}
function hero06Sprite(c,s,pose,x,y,scale=1){
 if(!ready17(pose.name)){hero06FallbackArt(c,s,pose,x,y,scale);return;}
 const breathing=pose.state==='idle'?1+Math.sin((s.t||0)*2.6)*.009:1;
 const stretch=pose.state==='dash'?1.045:pose.state==='hurt'?.98:1;
 // The atlas is cut to identical canvas bounds; all poses share the same root.
 c.save();c.translate(x,y);c.rotate(pose.angle);c.scale(scale,scale*breathing*stretch);
 const im=art17Images[pose.name];const h=130,w=h*im.width/im.height;
 c.drawImage(im,-w/2,-h/2,w,h);c.restore();
}
function hero06FloorRing(c,x,y,r,color){
 c.strokeStyle=color;c.lineWidth=1.35;c.beginPath();c.ellipse(x,y,r,r*.42,0,0,Math.PI*2);c.stroke();
}
drawHero=function(c,s){
 if(art17Quality!==17||!ready17('hero'))return hero06BaseDraw(c,s);
 const p=s.p,t=s.t||0,reduced=hero06MotionReduced();
 let mem=hero06Memory.get(p);
 if(!mem||t<mem.time)mem={time:t,safety:s.safety,hit:-Infinity};
 if(Number.isFinite(s.safety)&&s.safety<mem.safety)mem.hit=t;
 mem.time=t;mem.safety=s.safety;hero06Memory.set(p,mem);
 const pose=hero06Pose(s,t-mem.hit);
 const x=p.x,y=p.y-7;
 const motionY=pose.state==='dash'?-3:pose.state==='hurt'?2.5:-pose.step+pose.recoil*3;
 c.save();
 // Ground contact moves less than torso; directional shadow preserves depth.
 const shadowRx=pose.state==='dash'?47:34;
 shade17(c,x+7,y+42,shadowRx,pose.state==='dash'?21:16);
 shade17(c,x-5,y+46,18,10);
 const tint=s.modules?.[s.active]?.color||'#63dfca';
 const groundColor=p.inv>0?'rgba(255,224,156,.6)':s.over>0?'rgba(126,242,224,.7)':'rgba(140,233,213,.34)';
 hero06FloorRing(c,x,y+43,31,groundColor);
 if(p.dash>0&&!reduced){
  const len=Math.hypot(p.dirX||0,p.dirY||-1)||1,dx=(p.dirX||0)/len,dy=(p.dirY||-1)/len;
  for(let i=3;i>=1;i--){
   c.save();c.globalAlpha=.19*(4-i)/3;
   hero06Sprite(c,s,pose,x-dx*i*22,y-dy*i*22+motionY,1-i*.05);c.restore();
  }
 }
 if(s.over>0){nmGlow(c,x,y+20,53,'rgba(104,241,217,.12)');hero06FloorRing(c,x,y+40,43,'rgba(104,241,217,.58)');}
 // Keep the living silhouette solid and readable, even during damage.
 hero06Sprite(c,s,pose,x+(pose.state==='hurt'?Math.sin((t-mem.hit)*19)*3:0),y+motionY);
 // Local equipment emissive: small, not a generic oversized glow.
 const pulse=reduced?.6:(.45+.35*Math.sin(t*3.4));
 c.save();c.globalAlpha=(s.over>0?.48:.22)*pulse;
 const g=c.createRadialGradient(x,y+25,1,x,y+25,23);g.addColorStop(0,tint);g.addColorStop(1,'rgba(0,0,0,0)');
 c.fillStyle=g;c.fillRect(x-23,y+2,46,46);c.restore();
 if(p.inv>0){
  const invAlpha=reduced?.48: .4+.23*Math.sin(t*9);
  hero06FloorRing(c,x,y+39,38,'rgba(255,227,160,'+invAlpha+')');
 }
 c.restore();
};

/* Alpha 0.6 — cinematic mechanical boss articulation.
   The simulation alone owns phase, transition, cooldowns and hit boxes.
   Animation is deterministic from s.t/b.transition; pausing freezes it.
   Art is rendered from the original pre-rendered Alpha 0.5 sprite atlas. */
(()=>{
const boss05=drawBoss;
const DESIGNS=[
 [
  {name:'crusher1',trim:320,core:[.50,.405],size:160,n:4,base:Math.PI/4,ink:'104,245,162',style:'carapace',weight:1.15},
  {name:'crusher2',trim:280,core:[.50,.63],size:165,n:3,base:-Math.PI/2,ink:'93,223,254',style:'phantom',weight:.75},
  {name:'crusher3',core:[.50,.39],size:177,n:6,base:Math.PI/6,ink:'255,155,54',style:'infernal',weight:1.35}
 ],[
  {name:'delta1',trim:262,core:[.50,.50],size:151,n:4,base:0,ink:'239,205,128',style:'mantle',weight:.85},
  {name:'delta2',core:[.50,.47],size:172,n:4,base:Math.PI/4,ink:'200,133,255',style:'triad',weight:.8},
  {name:'delta3',core:[.50,.44],size:186,n:3,base:Math.PI/2,ink:'207,90,255',style:'eclipse',weight:1.05}
 ]
];
const reduced=typeof window!=='undefined'&&typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
const motionReduced=()=>typeof art06Reduced!=='undefined'?Boolean(art06Reduced):Boolean(reduced&&reduced.matches);
const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v);},lin=(a,b,p)=>a+(b-a)*p;
const rgba=(d,a)=>'rgba('+d.ink+','+clamp(a)+')';
function spriteGeom(d,scale=1){let im=art17Images[d.name],sh=Math.min(im.height,d.trim||im.height),w=im.width,h=sh,f=d.size*scale/Math.max(w,h);return {im,sh,w:w*f,h:h*f,ox:w*f*d.core[0],oy:h*f*d.core[1]};}
function localGlow(c,x,y,r,d,a){if(r<=0||a<=0)return;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(d,a));g.addColorStop(.25,rgba(d,a*.60));g.addColorStop(.58,rgba(d,a*.20));g.addColorStop(1,rgba(d,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function arc(c,r,start,end,d,a,w=1){c.strokeStyle=rgba(d,a);c.lineWidth=w;c.beginPath();c.arc(0,0,r,start,end);c.stroke();}
function shell(c,d,scale=1,angle=0,alpha=1){if(alpha<=0)return;let g=spriteGeom(d,scale);c.save();c.globalAlpha*=alpha;c.rotate(angle);c.drawImage(g.im,0,0,g.im.width,g.sh,-g.w/2,-g.h/2,g.w,g.h);c.restore();}
function nozzle(c,r,ang,d,a,t,stretch=1){c.save();c.rotate(ang);c.translate(r,0);c.scale(stretch,1);localGlow(c,0,0,9,d,.25*a);c.strokeStyle=rgba(d,.65*a);c.lineWidth=1.2;c.beginPath();c.moveTo(-4,0);c.lineTo(3+Math.sin(t*2.3)*2,0);c.stroke();c.restore();}
/* Each wedge contains original material pixels rather than a flat recolor.
   Segments detach from the source image's core and follow their own path. */
function plates(c,d,spread,spin,alpha,scale=1,inbound=true){
 if(alpha<=0)return;
 let g=spriteGeom(d,scale),I=g.im,n=d.n,reach=Math.hypot(g.w,g.h)+2,cx=g.ox-g.w/2,cy=g.oy-g.h/2;
 for(let i=0;i<n;i++){
  let mid=d.base+i*Math.PI*2/n,half=Math.PI/n+.009,progress=spread,dr=spread*1.5,twist=spin;
  switch(d.style){
   case 'carapace': dr=spread*(i%2?1.08:1.35);twist*=i%2?-.32:.32;break;
   case 'phantom': dr=spread*1.38;mid+=spread*.010;twist*=1.4;break;
   case 'infernal': dr=spread*(1.03+(i%3)*.24);twist*=i%2?-.52:.52;break;
   case 'mantle': dr=spread*(i%2?.88:1.55);twist*=-1.2;break;
   case 'triad': dr=spread*(1.12+(i%2)*.35);twist*=1.65;break;
   case 'eclipse': dr=spread*(i===0?.80:1.40);twist*=-.85;break;
  }
  let ang=mid+twist,dx=Math.cos(ang)*dr,dy=Math.sin(ang)*dr;
  if(d.style==='carapace'){dy*=.70;dx*=1.25}
  if(d.style==='infernal')dy*=.71;
  if(d.style==='eclipse'){dy*=.78;dx*=1.09}
  c.save();c.globalAlpha*=alpha;c.translate(cx+dx,cy+dy);c.rotate(twist);c.beginPath();
  c.moveTo(0,0);c.arc(0,0,reach,mid-half,mid+half);c.closePath();c.clip();
  c.drawImage(I,0,0,I.width,g.sh,-g.ox,-g.oy,g.w,g.h);
  c.restore();
  if(progress>3&&progress<35){let a=alpha*Math.min(.62,progress/24);c.save();c.translate(cx,cy);c.rotate(ang);c.strokeStyle=rgba(d,a);c.lineWidth=1;c.beginPath();c.moveTo(12,0);c.lineTo(19+dr*.8,0);c.stroke();c.restore();}
 }
}
/* Ambient arcs are intentionally compact and low intensity; they are NEVER
   damage indicators. Orange ring remains the actual telegraph, green recovery. */
function mechanical(c,d,b,t,open=0){
 if(motionReduced())t=0;
 const r=d.size*.43,charge=b.telegraph>0?clamp(1-b.telegraph/.86):0,rest=b.recover>0?clamp(b.recover/.92):0;
 const q=0.43+.13*Math.sin(t*2.6),pulse=.10+charge*.38+rest*.07;
 localGlow(c,0,0,r*.91,d,pulse);
 c.save();
 switch(d.style){
  case 'carapace':
   // Latched heavy shoulders, green hydraulic power lines.
   for(let i=0;i<2;i++){let a=i*Math.PI;arc(c,r+3,a-.53,a+.53,d,q*.75+charge*.15,1.6);nozzle(c,r+4,a,d,.8,t);}
   break;
  case 'phantom':
   // Triangular apertures rotate in sync with three blades.
   for(let i=0;i<3;i++){let a=-Math.PI/2+i*Math.PI*2/3+t*.17;arc(c,r+8,a-.23,a+.23,d,q,1.4);nozzle(c,r+4,a,d,.66,t,1.7);}
   break;
  case 'infernal':
   // Heat manifolds with a slow furnace breath.
   for(let i=0;i<6;i++){let a=i*Math.PI/3;nozzle(c,r+5,a,d,.7+charge*.2,t+i,.9+charge);arc(c,r+8,a-.17,a+.17,d,.27+charge*.32,1.6);}
   break;
  case 'mantle':
   // The original 4 escort drones orbit on their own articulated paths.
   if(ready17('drone'))for(let i=0;i<4;i++){let a=t*.62+i*Math.PI/2,rr=r+9+Math.sin(t*2+i)*4+open*10;pic17(c,'drone',Math.cos(a)*rr,Math.sin(a)*rr*.82,29,29,a+Math.PI/2);}
   break;
  case 'triad':
   // Counter-rotating segmented rings emphasize a gyroscope rather than a static disc.
   for(let i=0;i<4;i++){let a=t*.52+i*Math.PI/2;arc(c,r+7,a,a+.32,d,.43+charge*.22,1.8);arc(c,r+12,-a,-a+.17,d,.25+charge*.16,1.1);}
   break;
  case 'eclipse':
   // Three dark-energy stabilizers frame the triangular prism.
   c.rotate(t*.12);for(let i=0;i<3;i++){let a=Math.PI/2+i*Math.PI*2/3;arc(c,r+7,a-.28,a+.28,d,.36+charge*.23,1.5);nozzle(c,r+10,a,d,.82,t+i,1.2);}
   break;
 }
 c.restore();
}
function sparks(c,d,p,seed){
 const fade=Math.sin(Math.PI*p),n=d.n*3+5;
 for(let i=0;i<n;i++){
  const a=(i*2.39996+d.base+seed)*1.03,rr=18+(34+(i%4)*8)*p,xx=Math.cos(a)*rr,yy=Math.sin(a)*rr*.84;
  c.globalAlpha=.55*fade*(1-(i%5)*.10);c.strokeStyle=rgba(d,.95);c.lineWidth=i%3===0?1.8:.9;
  c.beginPath();c.moveTo(xx,yy);c.lineTo(xx-Math.cos(a)*(4+(i%3)*3),yy-Math.sin(a)*4);c.stroke();
 }
 c.globalAlpha=1;
}
function stable(c,d,b,s){
 let t=s.t||0,charge=b.telegraph>0?clamp(1-b.telegraph/.86):0,recover=b.recover>0?clamp(b.recover/.92):0;
 let slow=motionReduced();
 let angles={carapace:.012,phantom:.030,infernal:.018,mantle:.036,triad:.048,eclipse:.025},a=slow?0:Math.sin(t*(d.style==='triad'?1.15:1.55))*angles[d.style];
 let breath=slow?1:1+Math.sin(t*(d.style==='infernal'?2:1.7))*.013;
 let g=spriteGeom(d,breath),cy=g.oy-g.h/2;
 localGlow(c,0,cy,35,d,.17+charge*.32+recover*.13);
 mechanical(c,d,b,t);
 // Core braces gently open for vulnerability and wind up before a real attack.
 let gap=slow?0:Math.max(0,recover*4.2+charge*2.3);
 if(gap>.08){c.save();c.rotate(a);plates(c,d,gap,charge*.018,.99,breath,true);c.restore();}
 else shell(c,d,breath,a);
 localGlow(c,0,cy,17+charge*8,d,.10+charge*.18+recover*.08);
 if(b.flash>0){localGlow(c,0,cy,24,d,.19*clamp(b.flash/.15));}
}
function transform(c,m,p,d,b,s){
 let length=p===0?1.3:1.35,progress=clamp(1-b.transition/length);
 let quiet=motionReduced();
 // In reduced-motion mode display an ordinary cross-dissolve.
 if(quiet){if(p>0)shell(c,DESIGNS[m][p-1],1,0,1-smooth(progress));shell(c,d,1,0,smooth(progress));return;}
 let outgoing=p>0?DESIGNS[m][p-1]:null,breakUp=smooth(progress/.53),gather=smooth((progress-.27)/.73);
 let flash=Math.sin(Math.PI*progress),phaseSeed=m*5+p;
 const geom=spriteGeom(d),cy=geom.oy-geom.h/2;
 localGlow(c,0,cy,84,d,.12+.29*flash);
 // Phase zero arrives from an energy field; later phases leave visible
 // remnants of the exact previous form before the new plates lock in.
 if(outgoing&&ready17(outgoing.name)&&progress<.61){
  let fade=1-smooth((progress-.20)/.40);
  let disperse=(4+breakUp*(outgoing.style==='infernal'?33:45));
  plates(c,outgoing,disperse,breakUp*(m?-0.58:.72),fade,1.00-0.05*breakUp,false);
 }
 const direction=({carapace:0.15,phantom:-1.12,infernal:.38,mantle:.83,triad:-1.27,eclipse:-.60})[d.style];
 let incoming=clamp((progress-.12)/.46);
 if(p===0)incoming=clamp(progress/.48);
 let amplitude=({carapace:34,phantom:41,infernal:30,mantle:39,triad:37,eclipse:40})[d.style];
 let spread=(1-gather)*amplitude,spin=(1-gather)*direction;
 if(p===0){gather=smooth(progress);spread=(1-gather)*amplitude;spin=(1-gather)*direction;}
 c.save();c.translate(0,cy);for(let i=0;i<d.n;i++){let a=d.base+i*Math.PI*2/d.n+spin;arc(c,48+spread*.83,a-.17,a+.17,d,(.28+.22*flash)*(1-gather),1.6);}c.restore();
 if(incoming>0){
  plates(c,d,spread,spin,incoming,lin(.76,1,gather),true);
  if(gather>.83)shell(c,d,1,0,smooth((gather-.83)/.17));
 }
 // Short non-damaging particles limited to the boss arena.
 if(progress<.95)sparks(c,d,progress,phaseSeed);
 if(gather>.66)mechanical(c,d,b,s.t||0,1-gather);
}
drawBoss=function(c,b,s){
 let m=s.mission===1?1:0,p=Math.max(0,Math.min(2,b.phase||0)),d=DESIGNS[m][p],t=s.t||0;
 if(art17Quality!==17||!ready17(d.name))return boss05(c,b,s);
 let quiet=motionReduced(),bob=quiet?0:Math.sin(t*(d.style==='mantle'?1.6:2))*1.9;
 c.save();shade17(c,b.x+7,b.y+27,d.size*.58,d.size*.26);
 c.translate(b.x,b.y+bob); 
 if(b.transition>0)transform(c,m,p,d,b,s);else stable(c,d,b,s);
 if(b.recover>0){ring17(c,0,0,d.size*.40,'rgba(168,246,204,.86)',2.4);}
 if(b.telegraph>0){ring17(c,0,0,d.size*.54+(quiet?0:Math.sin(t*8)*2.0),'rgba(255,168,102,.92)',2.5);}
 if(b.transition>0){let span=.18+.48*clamp(b.transition/1.35);for(let i=0;i<3;i++){let a=i*Math.PI*2/3+(quiet?0:t*.58);arc(c,d.size*.54,a,a+span,d,.46,1.8);}}
 c.restore();
};
// Tiny pure helper used by isolated QA; has no impact on the game state.
if(typeof window!=='undefined')window.boss06Designs=DESIGNS.map(row=>row.map(d=>({style:d.style,trim:d.trim,size:d.size})));
})();

/* Alpha 0.7 — chronic signal entities (not patients), animated 2.5D artwork.
   Mission 2 = The Echo: lesion/dysfunction metaphor, broken signal circuit.
   Mission 3 = The Storm: amplification metaphor, distributed signal network.
   Animation is derived only from simulation time and phase timers.
   No health, hitbox, damage/AI, cooldown or movement changes. */
(()=>{
const before07=drawBoss;
const D=[
 [{art:'echo07_1',name:'BROKEN CIRCUIT',shape:'relay',size:153,n:5,c:[105,211,255],angle:.14},
  {art:'echo07_2',name:'ECHO CORE',shape:'echo',size:164,n:7,c:[189,138,251],angle:.49},
  {art:'echo07_3',name:'NEURAL STORM',shape:'branch',size:180,n:5,c:[255,132,206],angle:.23}],
 [{art:'storm07_1',name:'GAIN',shape:'gain',size:153,n:8,c:[252,184,87],angle:.44},
  {art:'storm07_2',name:'NETWORK',shape:'mesh',size:169,n:6,c:[179,154,255],angle:.58},
  {art:'storm07_3',name:'STORM HEART',shape:'vortex',size:182,n:9,c:[202,143,255],angle:.00}]
];
const clamp=v=>Math.max(0,Math.min(1,v));
const sm=v=>{v=clamp(v);return v*v*(3-2*v)};
const rgb=(col,a=1)=>'rgba('+col.join(',')+','+clamp(a)+')';
const TAU=Math.PI*2;
const reduced=()=>{
 if(typeof art06Reduced!=='undefined')return Boolean(art06Reduced);
 return typeof window!=='undefined'&&window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
function circle(c,r,col,w=1,a=0,b=TAU){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,r,a,b);c.stroke()}
function glow(c,r,col,a){if(a<=0)return;const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,rgb(col,a));g.addColorStop(.4,rgb(col,a*.4));g.addColorStop(1,rgb(col,0));c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2)}
function geom(d,scale=1){const im=art17Images[d.art],factor=d.size*scale/Math.max(im.width,im.height);return {im,w:im.width*factor,h:im.height*factor};}
function sprite(c,d,alpha=1,scale=1,rot=0){if(alpha<=0)return;const g=geom(d,scale);c.save();c.globalAlpha*=alpha;c.rotate(rot);c.drawImage(g.im,-g.w/2,-g.h/2,g.w,g.h);c.restore();}
function parts(c,d,spread,spin,alpha,scale=1){
 if(alpha<=0)return;const g=geom(d,scale),r=Math.hypot(g.w,g.h),n=d.n;
 for(let i=0;i<n;i++){
  const center=d.angle+i*TAU/n,half=Math.PI/n+.003;
  let out=spread*(1+(i%3)*.12),rot=spin;
  // Distinct choreography; each piece is a wedge of the actual image.
  if(d.shape==='relay'){rot*=i%2===0?1:-1;out*=i%2===0?1.2:.7;}
  if(d.shape==='echo'){rot*=.55+(i%2)*.8;out*=1.15}
  if(d.shape==='branch'){rot*=i%2?-1.35:1.35;out*=1.4;}
  if(d.shape==='gain'){rot*=.3;out*=.85}
  if(d.shape==='mesh'){rot*=i%2?.85:-.3;out*=1.05;}
  if(d.shape==='vortex'){rot*=1.8;out*=1.35;}
  const a=center+rot;
  c.save();c.globalAlpha*=alpha;c.translate(Math.cos(a)*out,Math.sin(a)*out*.86);c.rotate(rot);
  c.beginPath();c.moveTo(0,0);c.arc(0,0,r,center-half,center+half);c.closePath();c.clip();
  c.drawImage(g.im,-g.w/2,-g.h/2,g.w,g.h);c.restore();
 }
}
function constellations(c,d,t,charge=.0){
 let r=d.size*.38;
 c.save();c.lineCap='round';
 if(d.shape==='relay'){
  // One deliberately broken circuit and compact blue electrical nodes.
  circle(c,r+5,rgb(d.c,.44+charge*.2),1.5,.25,2.8);
  circle(c,r+5,rgb(d.c,.25+charge*.3),1.5,3.4,5.2);
  for(const a of [.25,2.8,3.4,5.2]){c.save();c.translate(Math.cos(a)*(r+5),Math.sin(a)*(r+5));glow(c,7,d.c,.5);c.restore();}
 }else if(d.shape==='echo'){
  // Three repeating arcs radiate from different angular positions.
  for(let i=0;i<3;i++)circle(c,r+i*6,rgb(d.c,.26+charge*.23),1.4,t*.28+i*2.1,t*.28+i*2.1+.9);
 }else if(d.shape==='branch'){
  for(let i=0;i<5;i++){
   const a=i*TAU/5+t*.13;c.save();c.rotate(a);c.strokeStyle=rgb(d.c,.42+charge*.23);c.lineWidth=1.2;c.beginPath();c.moveTo(r-6,0);c.lineTo(r+1,-2);c.lineTo(r+7,1);c.lineTo(r+10,0);c.stroke();c.restore();
  }
 }else if(d.shape==='gain'){
  for(let i=0;i<8;i++){const a=i*TAU/8;circle(c,r+7,rgb(d.c,.35+charge*.3),2,a+.1,a+.36)}
 }else if(d.shape==='mesh'){
  const nodes=6;c.strokeStyle=rgb(d.c,.35+charge*.24);c.lineWidth=1; c.beginPath();
  for(let i=0;i<=nodes;i++){const a=i*TAU/nodes+t*.08,x=Math.cos(a)*(r+7),y=Math.sin(a)*(r+7)*.88;i===0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke();
  for(let i=0;i<nodes;i++){const a=i*TAU/nodes+t*.08;c.save();c.translate(Math.cos(a)*(r+7),Math.sin(a)*(r+7)*.88);glow(c,6,d.c,.45);c.restore()}
 }else{
  for(let i=0;i<3;i++)circle(c,r+7+i*3,rgb(d.c,.3+charge*.2),1.5,t*.23+i*2.15,t*.23+i*2.15+1.3);
 }
 c.restore();
}
function transition(c,d,prior,p,b,t,quiet){
 let len=p===0?1.3:1.35,k=clamp(1-b.transition/len),sin=Math.sin(Math.PI*k);
 if(quiet){if(prior&&ready17(prior.art))sprite(c,prior,1-sm(k));sprite(c,d,sm(k));return;}
 const fly=sm(k/.62),settle=sm((k-.21)/.79),sgn=d.shape==='vortex'||d.shape==='echo'?-1:1;
 glow(c,d.size*.54+10,d.c,.12+.26*sin);
 if(prior&&ready17(prior.art)&&k<.71)parts(c,prior,fly*39,-sgn*.44*fly,1-sm((k-.14)/.57),1-.08*fly);
 // Phase zero materialises; later phases visibly disperse and recombine.
 const assembly=prior?settle:sm(k),spread=(1-assembly)*(d.shape==='vortex'?46:32);
 const a=prior?clamp((k-.08)/.50):clamp(k/.46);
 if(a>0)parts(c,d,spread,sgn*(1-assembly)*.63,a,.81+.19*assembly);
 if(assembly>.88)sprite(c,d,sm((assembly-.88)/.12));
 const total=d.n+4;
 for(let i=0;i<total;i++){
  const q=i*2.399963+d.angle+k*1.5*sgn,l=18+(30+i%3*13)*k,x=Math.cos(q)*l,y=Math.sin(q)*l*.9;
  c.save();c.strokeStyle=rgb(d.c,.52*sin);c.lineWidth=1.1;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(q)*5,y-Math.sin(q)*5);c.stroke();c.restore();
 }
 if(k>.75)constellations(c,d,t,0);
}
function classic(c,d,p,m,b,t){
 // Lightweight geometric representation of the SAME new boss identities.
 // Classic for missions 0/1 is delegated unchanged to old drawBoss.
 const r=d.size*.33,n=d.n;
 glow(c,r+8,d.c,.2);
 c.save();c.lineJoin='round';c.lineCap='round';c.fillStyle='#202b37';c.strokeStyle=rgb(d.c,.83);c.lineWidth=2;
 for(let i=0;i<n;i++){
  const a=i*TAU/n+d.angle;c.save();c.rotate(a);
  const ir=r*.54,or=r*(m===2&&p===0&&i===2?.52:1);
  c.beginPath();c.moveTo(ir,-11);c.lineTo(or,-9);c.lineTo(or+6,0);c.lineTo(or,9);c.lineTo(ir,11);c.closePath();c.fill();c.stroke();c.restore();
 }
 circle(c,r*.60,rgb(d.c,.65),1.6);circle(c,r*.32,rgb(d.c,.9),3);c.fillStyle=rgb(d.c,.92);c.beginPath();c.arc(0,0,8,0,TAU);c.fill();c.restore();
 constellations(c,d,t,.0);
}
function sign(c,d,b,s,t,quiet){
 // The actual engine's telegraphs remain the orange fan/lanes/rays in render.js.
 // This local frame only makes the current intentional wind-up identifiable.
 const r=d.size*.54;
 if(b.telegraph>0){
   const pattern=Math.max(0,Math.min(2,Number(b.pattern)||0));
   const count=pattern===0?5:pattern===1?4:8,span=pattern===0?1.0:pattern===1?.66:.48;
   const col='rgba(255,177,103,.92)';c.save();
   for(let i=0;i<count;i++){let a=i*TAU/count;circle(c,r+(quiet?0:1.2*Math.sin(t*5)),col,2.4,a,a+span)}
   c.restore();
 }
 if(b.recover>0)circle(c,r-6,'rgba(169,247,198,.90)',2.7);
 // Diamond and broken plateau only mark an outstanding support step; this is
 // deliberately purple, not orange (attack) or green (recovery).
 if(b.needsSupport&&s.supportDone!==true){
  c.save();c.translate(r*.77,-r*.69);c.fillStyle='rgba(16,17,31,.94)';c.strokeStyle='#e0bbfa';c.lineWidth=1.6;
  c.beginPath();c.moveTo(0,-10);c.lineTo(10,0);c.lineTo(0,10);c.lineTo(-10,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#e0bbfa';c.fillRect(-1.25,-5,2.5,6);c.fillRect(-1.25,3,2.5,2.5);c.restore();
 }
}
drawBoss=function(c,b,s){
 const m=Number(s.mission),p=Math.max(0,Math.min(2,Math.floor(Number(b.phase)||0)));
 if(m!==2&&m!==3)return before07(c,b,s);
 const d=D[m-2][p],quiet=reduced(),t=quiet?0:(Number(s.t)||0),can=art17Quality===17&&ready17(d.art),bob=quiet?0:Math.sin(t*1.65)*1.65;
 c.save();
 shade17(c,b.x+5,b.y+24,d.size*.58,d.size*.25);
 c.translate(b.x,b.y+bob);
 const charge=b.telegraph>0?clamp(1-b.telegraph/.86):0,rec=b.recover>0?clamp(b.recover/.92):0;
 if(can){
  if(b.transition>0)transition(c,d,p>0?D[m-2][p-1]:null,p,b,t,quiet);
  else{
   const swell=quiet?1:1+Math.sin(t*(m===3?1.45:2.1))*.014,
         rot=quiet?0:Math.sin(t*1.2)*(p===1?.026:.014);
   glow(c,d.size*.54,d.c,.14+.15*charge+.1*rec);
   constellations(c,d,t,charge);
   const gap=quiet?0:charge*2.4+rec*3;
   if(gap>.07){c.save();c.rotate(rot);parts(c,d,gap,charge*.013,.99,swell);c.restore();}else sprite(c,d,1,swell,rot);
   if(b.flash>0)glow(c,31,d.c,.16*clamp(b.flash/.15));
  }
 }else classic(c,d,p,m,b,t);
 sign(c,d,b,s,t,quiet);
 c.restore();
};
if(typeof window!=='undefined')window.boss07Designs=D.map(row=>row.map(d=>({name:d.name,asset:d.art,size:d.size})));
})();

/* Alpha 0.8 original, pre-rendered 2.5D visual pack.
 * This layer never changes hitboxes, AI, wave counts, gameplay state or timers.
 * Include after boss07.js, before render.js.
 * Author-defined 19/20 aesthetic target; not real-time 3D or a benchmark.
 */
(()=>{
const prev={world:drawWorld,enemy:drawEnemy,boss:drawBoss};
const PI=Math.PI,TAU=PI*2,clamp=v=>Math.max(0,Math.min(1,v)),sm=v=>{v=clamp(v);return v*v*(3-2*v);};
const rgba=(c,a=1)=>'rgba('+c.join(',')+','+clamp(a)+')';
const D=[
 {key:'hip08',world:'hip08_floor',name:'MAGMA COLOSSUS',phases:['BASALT','LAVA FISTS','ERUPTION'],tint:[255,176,104],secondary:[111,237,214],size:169,form:[5,4,6],twist:.23,shape:'joint'},
 {key:'knee08',world:'knee08_floor',name:'KNEE CITADEL',phases:['PRESSURE PLATE','JOINT SENTINEL','RECOVERY CORE'],tint:[119,213,255],secondary:[229,179,111],size:171,form:[4,6,5],twist:.04,shape:'plate'},
 {key:'thorax08',world:'thorax08_floor',name:'THORAX WARD',phases:['RIB GATE','BREATH ENGINE','CHEST GUARD'],tint:[145,246,193],secondary:[116,178,250],size:172,form:[6,4,8],twist:.48,shape:'fan'},
 {key:'abdomen08',world:'abdomen08_floor',name:'ABDOMEN VAULT',phases:['WALL ARRAY','VISCERAL ECHO','RECOVERY VAULT'],tint:[196,157,255],secondary:[240,194,114],size:172,form:[8,4,6],twist:.32,shape:'vault'},
 {key:'toxic08',world:'toxic08_floor',name:'TOXIC OVERLOAD',phases:['EARLY SIGNAL','SYSTEM ALERT','RECOVERY LOCK'],tint:[255,112,130],secondary:[232,142,255],size:179,form:[3,6,3],twist:-.5,shape:'reactor'},
 {key:'coverage08',world:'coverage08_floor',name:'COVERAGE GAP',phases:['BLIND SPOT','SIGNAL GAP','SAFETY GATE'],tint:[118,247,231],secondary:[171,154,255],size:176,form:[5,3,6],twist:.57,shape:'gap'}
];
const E={
 skirmisher:{key:'skirmisher08',tint:[247,177,99],size:62,n:4},
 sniper:{key:'sniper08',tint:[132,213,255],size:76,n:2},
 jammer:{key:'jammer08',tint:[221,147,255],size:70,n:5},
 bulwark:{key:'bulwark08',tint:[168,242,196],size:78,n:4}
};
function hi(){return Number(art17Quality)>=17}
function quiet(){return typeof art06Reduced!=='undefined'&&Boolean(art06Reduced)}
function circle(c,x,y,r,col,w=1,a=0,b=TAU){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,a,b);c.stroke();
}
function ell(c,x,y,rx,ry,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke()}
function fill(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function path(c,pts,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i]);c.stroke()}
function glow(c,x,y,r,col,a){if(a<=0)return;c.save();const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(col,a));g.addColorStop(.37,rgba(col,a*.30));g.addColorStop(1,rgba(col,0));fill(c,x-r,y-r,r*2,r*2,g);c.restore()}
function ring(c,x,y,r,col,w=1){ell(c,x,y,r,r*.77,col,w)}
function polygon(c,r,n,angle=0,inner=null){c.beginPath();for(let i=0;i<n*(inner?2:1);i++){const k=angle+i*TAU/(n*(inner?2:1)),rr=inner&&i%2?inner:r;const x=Math.cos(k)*rr,y=Math.sin(k)*rr;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}
function graphic(c,name,size,ang=0,alpha=1){
 if(!ready17(name))return false;
 const im=art17Images[name],k=size/Math.max(im.width,im.height);
 c.save();c.rotate(ang);c.globalAlpha*=alpha;c.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k);c.restore();return true
}
// The six theatres have separate original textures and subtle mission-local lighting.
drawWorld=function(c,s){
 const m=Number(s.mission),d=D[m-4];if(!d)return prev.world(c,s);
 const W=s.W||500,H=s.H||760,scroll=Number(s.scroll)||0,t=quiet()?0:Number(s.t)||0;
 c.save();
 if(hi()&&ready17(d.world)){
  const im=art17Images[d.world],tile=H*.83,p=((scroll%tile)+tile)%tile,index=Math.floor(scroll/tile);
  // Alternating mirror seams retain continuous direction and keep wall detail confined near edges.
  fill(c,0,0,W,H,'#142028');
  for(let j=-1;j<=2;j++){
   const y=j*tile+p;if(y>H||y+tile<0)continue;
   c.save();c.translate(0,y);if((index-j)%2!==0){c.translate(0,tile);c.scale(1,-1)}
   c.drawImage(im,0,0,im.width,im.height,0,0,W,tile+1);
   c.restore();
  }
  fill(c,0,0,W,H,'rgba(6,11,18,.23)');
 }else{
  // Existing classic renderer receives only a shallow visual alias, never mutation.
  prev.world(c,{...s,mission:m%2});
  fill(c,0,0,W,H,rgba(d.tint,.045));
 }
 const vg=c.createLinearGradient(0,0,W,0);vg.addColorStop(0,'rgba(4,7,11,.45)');vg.addColorStop(.13,'rgba(4,8,11,0)');vg.addColorStop(.87,'rgba(4,8,11,0)');vg.addColorStop(1,'rgba(4,7,11,.45)');fill(c,0,0,W,H,vg);
 const p=((scroll%170)+170)%170;
 for(const x of [18,W-18])for(let j=-1;j<6;j++){
  const y=j*170+p;if(y<-45||y>H+45)continue;
  const pulse=quiet()?.68:.62+.1*Math.sin(t*1.6+j);
  if(hi())glow(c,x,y,31,d.tint,.12*pulse);
  fill(c,x-2,y-17,4,34,rgba(d.tint,.45*pulse));
  fill(c,x-1,y-14,1.2,28,rgba(d.secondary,.70*pulse));
  path(c,[[x<50?39:W-39,y-17],[x<50?45:W-45,y-11],[x<50?45:W-45,y+11]],rgba(d.tint,.12),.8);
 }
 // Boss chamber is decorative; true fan/lanes/rays are still drawn by render.js.
 if(s.boss){
  c.save();c.translate(W/2,180);c.scale(1,.75);
  const r=Math.min(W*.36,177);circle(c,0,0,r,rgba(d.tint,.26),1.5);
  for(let i=0;i<8;i++)circle(c,0,0,r-7,rgba(d.secondary,.18),1.2,i*TAU/8+.08,i*TAU/8+.50);
  c.restore();
 }
 c.restore();
};
// Four distinct new dynamic-wave enemies. Their geometry leaves the engine HP/weakness/telegraph untouched.
function geomEnemy(c,e,d,t){
 c.save();c.rotate(e.type==='sniper'?PI/2:e.type==='skirmisher'?Math.sin(t*6)*.15:0);
 const rr=d.size*.33;c.fillStyle='#23323c';c.strokeStyle=rgba(d.tint,.8);c.lineWidth=1.8;
 polygon(c,rr,d.n+2,.3);c.fill();c.stroke();
 for(let i=0;i<d.n;i++){
  let a=i*TAU/d.n;c.save();c.rotate(a);fill(c,rr*.50,-4,rr*.59,8,'#374553');path(c,[[rr*.57,-4],[rr*1.14,-4],[rr*1.14,4]],rgba(d.tint,.7),1);c.restore();
 }
 glow(c,0,0,rr*.84,d.tint,.24);circle(c,0,0,rr*.35,rgba(d.tint,.9),2);
 c.restore();
}
drawEnemy=function(c,e,s){
 const d=E[e.type];if(!d)return prev.enemy(c,e,s);
 const t=quiet()?0:Number(s.t)||0,hp=Number(e.hp)||0,max=Number(e.max)||1,size=d.size,rr=size*.50;
 const x=e.x,y=e.y,offset=e.type==='drone'?Math.sin(t*4)*2:0;
 c.save();shade17(c,x+2,y+10,size*.58,size*.24);
 c.translate(x,y+offset);glow(c,0,0,rr*.72,d.tint,.09);
 if(hi()&&ready17(d.key)){
  if(e.type==='skirmisher'&&!quiet()){c.save();c.translate(-Math.sin(t*6+x*.02)*7,-3);graphic(c,d.key,size*.92,.04,.13);c.restore()}
  const rot=e.type==='skirmisher'?(Math.sin(t*7+x*.02)*.065):0;
  graphic(c,d.key,size,rot);
 }else geomEnemy(c,e,d,t);
 if(e.type==='sniper'){
  for(let i=0;i<2;i++)path(c,[[-6+i*12,-rr*.52],[-6+i*12,-rr*.71]],rgba(d.tint,.68),1.8);
 }else if(e.type==='jammer'){
  for(let i=0;i<3;i++)circle(c,0,0,rr*.82+i*3,rgba(d.tint,.38-i*.08),1.1,t*.8+i*2.1,t*.8+i*2.1+.78);
 }else if(e.type==='bulwark'){
  c.lineWidth=2.3;circle(c,0,0,rr*.82,rgba(d.tint,.64),2.3,.10,PI-.1);
  circle(c,0,0,rr*.72,rgba(d.tint,.26),1.2,.16,PI-.16);
 }else{
  for(const z of [-1,1])path(c,[[z*rr*.72,rr*.37],[z*rr*.87,rr*.53],[z*rr*.87,rr*.72]],rgba(d.tint,.54),1.4);
 }
 if(e.telegraph>0){
  circle(c,0,0,rr*.96,'rgba(255,180,103,.93)',2.2,.15,PI-.15);
  circle(c,0,0,rr*.96,'rgba(255,180,103,.93)',2.2,PI+.15,TAU-.15);
 }
 if(e.flash>0)ring(c,0,0,rr*.70,'rgba(255,239,189,.74)',1.6);
 if(hp<max){fill(c,-18,-rr-5,36,4,'rgba(0,8,13,.9)');fill(c,-17,-rr-4,34*clamp(hp/max),2,rgba(d.tint,.94))}
 c.restore();
};
function plating(c,d,n,phase,spread,alpha,turn){
 const r=d.size*.41;
 if(hi()&&ready17(d.key)){
  // Real wedges from the original source sprite, each independently displaced.
  const im=art17Images[d.key],k=d.size/Math.max(im.width,im.height),w=im.width*k,h=im.height*k,reach=Math.hypot(w,h);
  for(let i=0;i<n;i++){
   const a=i*TAU/n+d.twist,delta=spread*(i%2?.84:1.08),r0=turn*(i%2&&d.shape==='gap'?-1:1);
   c.save();c.globalAlpha*=alpha;c.translate(Math.cos(a+r0)*delta,Math.sin(a+r0)*delta*.83);c.rotate(r0);
   c.beginPath();c.moveTo(0,0);c.arc(0,0,reach,a-PI/n-.002,a+PI/n+.002);c.closePath();c.clip();
   c.drawImage(im,-w/2,-h/2,w,h);c.restore();
  }
 }else{
   for(let i=0;i<n;i++){
    const a=i*TAU/n+d.twist;
    c.save();c.globalAlpha*=alpha;c.rotate(a+turn);c.translate(spread,0);c.fillStyle='#25303b';c.strokeStyle=rgba(d.tint,.84);c.lineWidth=2;
    c.beginPath();c.moveTo(r*.4,-10);c.lineTo(r*.94,-16);c.lineTo(r*1.06,0);c.lineTo(r*.94,16);c.lineTo(r*.4,10);c.closePath();c.fill();c.stroke();c.restore();
   }
 }
}
function phaseDraw(c,d,p,alpha=1,t=0,charge=0){
 if(alpha<=0)return;
 const n=d.form[p],r=d.size*.41;
 c.save();c.globalAlpha*=alpha;
 if(p===0){
  // Phase 1: intact shell and stable central signal.
  if(!(hi()&&graphic(c,d.key,d.size*.88,0)))plating(c,d,n,p,0,1,0);
  circle(c,0,0,r*.75,rgba(d.tint,.47),1.6);
 }else if(p===1){
  // Phase 2: visually separated mechanical pieces orbit a second bright module.
  plating(c,d,n,p,9+charge*3,1,d.twist*.09);
  circle(c,0,0,r*.53,rgba(d.secondary,.8),2.4);
  glow(c,0,0,r*.58,d.secondary,.28);
  c.fillStyle='rgba(16,22,29,.58)';c.strokeStyle=rgba(d.secondary,.52);c.lineWidth=1.1;polygon(c,r*.31,n,.2);c.fill();c.stroke();
  for(let i=0;i<n;i++)circle(c,0,0,r*.97,rgba(d.secondary,.65),1.7,t*.08+i*TAU/n,t*.08+i*TAU/n+.43);
 }else{
  // Phase 3: extended outer constellation with detached, separately turned armor petals.
  plating(c,d,n,p,19+charge*3,1,d.twist*.30);
  glow(c,0,0,r*.70,d.tint,.34);
  if(!(hi()&&graphic(c,d.key,d.size*.42,-d.twist*.2,.92))){
    c.fillStyle='rgba(20,26,36,.88)';c.strokeStyle=rgba(d.tint,.92);c.lineWidth=2;polygon(c,r*.38,n,.2);c.fill();c.stroke();
  }
  for(let i=0;i<n;i++){
   const a=i*TAU/n+d.twist;
   path(c,[[Math.cos(a)*r*.42,Math.sin(a)*r*.42],[Math.cos(a)*r*.61,Math.sin(a)*r*.61]],rgba(d.secondary,.66),1.8);
  }
  circle(c,0,0,r*.79,rgba(d.tint,.32),1.2);
 }
 if(d.shape==='gap'){
  circle(c,0,0,r*.91,rgba(d.tint,.76),2.2,.38,2.75);
  circle(c,0,0,r*.91,rgba(d.tint,.42),2.2,3.50,5.34);
 }else if(d.shape==='reactor'){
  c.strokeStyle=rgba(d.secondary,.73);c.lineWidth=1.6;polygon(c,r*.67,3,-PI/2);c.stroke();
 }else if(d.shape==='fan'){
  for(let i=0;i<4;i++)circle(c,0,0,r*.94,rgba(d.tint,.44),1.7,t*.15+i*PI/2,t*.15+i*PI/2+.49);
 }else if(d.shape==='vault'){
  c.strokeStyle=rgba(d.tint,.40);c.lineWidth=1.3;polygon(c,r*.86,8,PI/8);c.stroke();
 }else if(d.shape==='joint'){
  for(const z of [-1,1])circle(c,z*r*.41,0,r*.22,rgba(d.secondary,.36),1.2);
 }else{
  for(let i=0;i<4;i++)circle(c,0,0,r*.91,rgba(d.secondary,.37),1.7,i*PI/2+.2,i*PI/2+.51);
 }
 c.restore();
}
function transition(c,d,p,b,t,red){
 const len=p===0?1.3:1.35,k=clamp(1-b.transition/len),a=sm((k-.08)/.84);
 if(red){if(p>0)phaseDraw(c,d,p-1,1-a,0);phaseDraw(c,d,p,a,0);return}
 glow(c,0,0,d.size*.69,d.tint,.10+.26*Math.sin(PI*k));
 if(p>0&&k<.63){
  plating(c,d,d.form[p-1],p-1,sm(k/.65)*45,1-sm((k-.11)/.52),-.3*sm(k/.65));
 }
 if(k<.89)plating(c,d,d.form[p],p,(1-sm(k))*48,a*.83,.41*(1-sm(k)));
 phaseDraw(c,d,p,sm((k-.40)/.60),t);
 const n=quiet()?0:12;
 for(let i=0;i<n;i++){
  const angle=i*2.39996+d.twist+k*1.4;
  const dist=18+k*(50+i%4*8),x=Math.cos(angle)*dist,y=Math.sin(angle)*dist*.86;
  path(c,[[x,y],[x-Math.cos(angle)*5,y-Math.sin(angle)*5]],rgba(d.tint,.57*Math.sin(PI*k)),1.2);
 }
}
drawBoss=function(c,b,s){
 const d=D[Number(s.mission)-4];if(!d)return prev.boss(c,b,s);
 const p=Math.max(0,Math.min(2,Math.floor(Number(b.phase)||0))),red=quiet(),t=red?0:Math.max(0,Number(s.t)||0),charge=b.telegraph>0?clamp(1-b.telegraph/.9):0;
 c.save();shade17(c,b.x+4,b.y+30,d.size*.63,d.size*.28);c.translate(b.x,b.y+(red?0:Math.sin(t*1.8)*1.8));
 glow(c,0,0,d.size*.63,d.tint,.12+.11*charge);if(b.transition>0)transition(c,d,p,b,t,red);else phaseDraw(c,d,p,1,t,charge);
 // All warnings are purely visual encodings of existing timers. No false hit zones.
 const r=d.size*.58,pat=Math.max(0,Math.min(2,Math.floor(Number(b.pattern)||0)));
 if(b.telegraph>0){
  const count=[5,4,8][pat],span=[.78,.58,.38][pat];
  for(let i=0;i<count;i++)circle(c,0,0,r,'rgba(255,177,104,.96)',2.4,i*TAU/count,i*TAU/count+span);
 }
 if(b.recover>0)circle(c,0,0,r-7,'rgba(164,255,195,.94)',2.7);
 if(b.flash>0)glow(c,0,0,45,[255,246,213],.15*clamp(b.flash/.16));
 if(b.needsSupport&&!s.supportDone||b.needsReview||b.locked){
  const indR=8,x=r*.73,y=-r*.73;c.save();c.translate(x,y);c.fillStyle='rgba(24,16,34,.92)';c.strokeStyle='#edc5ff';c.lineWidth=1.7;polygon(c,indR+2,4,0);c.fill();c.stroke();fill(c,-1,-5,2,7,'#edc5ff');fill(c,-1,4,2,2,'#edc5ff');c.restore();
 }
 c.restore();
};
if(typeof window!=='undefined')window.art08Designs={bosses:D.map(d=>({asset:d.key,world:d.world,name:d.name,phases:d.phases})),enemies:Object.fromEntries(Object.entries(E).map(([k,v])=>[k,v.key]))};
})();

/* NOCICEPTOR Alpha 0.9: original Paradox 2.5D textures and visual feedback.
   Load after art08.js and before render.js. This layer never mutates engine state.
   Gameplay values (including the reticle, links, timers and hitboxes) remain authoritative. */
const ART09_COLORS=['#ffd277','#75e2f5','#f5a8eb','#b3ffb2','#ffad8b','#b9b0ff'];
const ART09_FORMS=['AMPLIFICATION','RECURSION','EQUILIBRIUM'];
const ART09_IMAGES=['paradox09_1','paradox09_2','paradox09_3'];
const art09High=()=>typeof art17Quality!=='undefined'&&art17Quality>=17;
const art09Quiet=()=>typeof art06Reduced!=='undefined'&&!!art06Reduced;
const art09Clamp=x=>Math.max(0,Math.min(1,Number(x)||0));
const art09Tau=2*Math.PI;
const art09Color=(hex,a)=>{const h=hex.replace('#','');return 'rgba('+parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)+','+art09Clamp(a)+')';};
function art09Arc(c,x,y,r,color,width=1,a=0,b=art09Tau){c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function art09Line(c,points,color,w=1){c.beginPath();points.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.strokeStyle=color;c.lineWidth=w;c.stroke();}
function art09Glow(c,x,y,r,col,alpha){
 if(r<=0||alpha<=0||!art09High())return;
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,art09Color(col,alpha));g.addColorStop(.35,art09Color(col,alpha*.42));g.addColorStop(1,art09Color(col,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function art09Sprite(c,key,size,angle=0,opacity=1){
 if(!art09High()||!ready17(key))return false;
 const im=art17Images[key],scale=size/Math.max(im.width,im.height);
 c.save();c.globalAlpha*=opacity;c.rotate(angle);c.drawImage(im,-im.width*scale*.5,-im.height*scale*.5,im.width*scale,im.height*scale);c.restore();return true;
}
(()=>{
 const prev={world:drawWorld,enemy:drawEnemy,boss:drawBoss};
 const phaseColors=['#ff9876','#bda9ff','#89efdf'];
 const phaseSub=['#fbd39a','#77bbff','#eedab2'];
 function graphParity(n){return ((n%2)+2)%2}
 drawWorld=function(c,s){
  if(Number(s.mission)!==10)return prev.world(c,s);
  const W=s.W||500,H=s.H||760,sc=Number(s.scroll)||0,t=art09Quiet()?0:Number(s.t)||0;
  c.save();
  c.fillStyle='#121b23';c.fillRect(0,0,W,H);
  if(art09High()&&ready17('paradox09_floor')){
   const im=art17Images.paradox09_floor,tile=H*.95,p=((sc%tile)+tile)%tile,idx=Math.floor(sc/tile);
   for(let i=-1;i<3;i++){const y=i*tile+p;if(y>=H||y+tile<=0)continue;c.save();c.translate(0,y);if(graphParity(idx-i)){c.translate(0,tile);c.scale(1,-1);}c.drawImage(im,0,0,im.width,im.height,0,0,W,tile+1);c.restore();}
  }else{
   for(let i=-1;i<7;i++){const y=i*135+((sc%135)+135)%135;c.strokeStyle='#283a44';c.lineWidth=1;c.strokeRect(36,y,W-72,135);}
   for(const x of [17,W-17]){c.fillStyle='#25343d';c.fillRect(x-12,0,24,H);}
  }
  // Quiet center and subdued luminous edge guides; no fake damage indicators.
  const shade=c.createLinearGradient(0,0,W,0);
  shade.addColorStop(0,'rgba(0,5,10,.47)');shade.addColorStop(.1,'rgba(0,5,10,.12)');shade.addColorStop(.5,'rgba(0,5,10,.22)');shade.addColorStop(.9,'rgba(0,5,10,.10)');shade.addColorStop(1,'rgba(0,5,10,.47)');c.fillStyle=shade;c.fillRect(0,0,W,H);
  const phase=Math.max(0,Math.min(2,Number(s.boss?.phase)||0)),co=phaseColors[phase];
  for(let i=-1;i<7;i++){const y=i*153+((sc%153)+153)%153;for(const x of [25,W-25]){const a=.44+(art09Quiet()?0:.12*Math.sin(t*1.8+i));art09Glow(c,x,y,32,co,.18*a);c.fillStyle=art09Color(co,.50*a);c.fillRect(x-2,y-18,4,36);art09Line(c,[[x,y-18],[x+(x<W/2?10:-10),y-12],[x+(x<W/2?10:-10),y+13],[x,y+18]],art09Color(co,.25),1);}}
  if(s.boss){const x=W/2,y=170,r=174;c.save();c.translate(x,y);c.scale(1,.75);art09Arc(c,0,0,r,art09Color(co,.26),1.5);for(let i=0;i<12;i++)art09Arc(c,0,0,r+9,art09Color(phaseSub[phase],.16),1.8,i*art09Tau/12+.12,i*art09Tau/12+.30);c.restore();}
  c.restore();
 };
 drawEnemy=function(c,e,s){
  if(!e||e.hp<=0)return prev.enemy(c,e,s);
  // Link comes from live engine state; no fictitious link or tactical information.
  const partner=e.linkedTo!=null?(s.enemies||[]).find(z=>z.id===e.linkedTo&&z.hp>0):null;
  const t=art09Quiet()?0:Number(s.t)||0;const hue={shield:'#b6f0d2',flank:'#ffbd80',disrupt:'#c8a0ed',support:'#90d2f3',assault:'#f4b28d'}[e.role];
  if(partner&&hue){c.save();c.setLineDash([3,8]);art09Line(c,[[e.x,e.y],[partner.x,partner.y]],art09Color(hue,.38),1.4);c.restore();}
  prev.enemy(c,e,s);
  if(!hue&&!e.protected)return;
  c.save();const r=(e.r||20)+9;
  if(e.protected){art09Arc(c,e.x,e.y,r,'rgba(159,232,193,.60)',1.8,.15,Math.PI-.15);art09Arc(c,e.x,e.y,r+2,'rgba(159,232,193,.30)',1.1,Math.PI+.15,art09Tau-.15);}
  if(e.role==='support'){art09Arc(c,e.x,e.y,r+4,art09Color(hue,.55),1.1,t*.3,t*.3+1.0);art09Arc(c,e.x,e.y,r+4,art09Color(hue,.55),1.1,t*.3+Math.PI,t*.3+Math.PI+1);}
  else if(e.role==='flank'){for(const side of [-1,1])art09Line(c,[[e.x+side*(r+3),e.y-5],[e.x+side*(r+7),e.y],[e.x+side*(r+3),e.y+5]],art09Color(hue,.63),1.4);}
  c.restore();
 };
 function geometricForm(c,p,size,alpha){
  const co=phaseColors[p],r=size*.40,n=[3,4,6][p];
  c.save();c.globalAlpha*=alpha;
  for(let i=0;i<n;i++){
   c.save();c.rotate(i*art09Tau/n+(p===0?-.5:p===1?.2:0));
   const r0=p===0?r*.15:p===1?r*.28:r*.47;
   c.beginPath();c.moveTo(r0,-r*.23);c.lineTo(r*.69,-r*.42);c.lineTo(r*.96,-r*.12);c.lineTo(r*.96,r*.12);c.lineTo(r*.69,r*.42);c.lineTo(r0,r*.23);c.closePath();
   c.fillStyle='#28313f';c.fill();c.lineWidth=2;c.strokeStyle=art09Color(co,.72);c.stroke();art09Line(c,[[r0+5,0],[r*.7,0],[r*.86,r*.10]],art09Color(co,.88),2.5);c.restore();
  }
  c.fillStyle='#16242e';c.beginPath();c.arc(0,0,r*.25,0,art09Tau);c.fill();art09Arc(c,0,0,r*.31,co,2.4);c.restore();
 }
 function drawForm(c,p,t,alpha=1,scale=1){
  if(alpha<=0)return;
  const co=phaseColors[p],sub=phaseSub[p],size=[204,216,224][p]*scale,r=size*.50;
  c.save();c.globalAlpha*=alpha;
  art09Glow(c,0,0,r*1.18,co,p===0?.18:.11);
  if(!art09Sprite(c,ART09_IMAGES[p],size,0))geometricForm(c,p,size,1);
  if(p===0){
   art09Arc(c,0,0,r*.90,art09Color(co,.54),2.2,.20,Math.PI-.20);
   art09Arc(c,0,0,r*.90,art09Color(co,.34),1.2,Math.PI+.20,art09Tau-.20);
  }else if(p===1){
   for(let j=0;j<4;j++){const a=j*Math.PI/2+(art09Quiet()?0:t*.28);art09Arc(c,0,0,r*.91,art09Color(sub,.56),2.0,a,a+.64);}
   for(let j=0;j<4;j++){const a=j*Math.PI/2+(art09Quiet()?0:-t*.18)+.31;art09Arc(c,0,0,r*.78,art09Color(co,.34),1.2,a,a+.38);}
  }else{
   for(let j=0;j<6;j++){const a=j*art09Tau/6+.08;art09Arc(c,0,0,r*.92,art09Color(co,.55),1.5,a,a+.45);}
   art09Arc(c,0,0,r*.31,art09Color(sub,.42),1.4);
  }
  c.restore();
 }
 drawBoss=function(c,b,s){
  if(Number(s.mission)!==10)return prev.boss(c,b,s);
  const p=Math.max(0,Math.min(2,Number(b.phase)||0)),red=art09Quiet(),t=red?0:Number(s.t)||0,r=120,co=phaseColors[p];
  c.save();shade17(c,b.x+4,b.y+31,130,50);
  c.translate(b.x,b.y+(red?0:Math.sin(t*1.3)*1.3));
  if(b.transition>0&&p>0){
   const k=art09Clamp(1-Number(b.transition)/1.45),f=k*k*(3-2*k);
   drawForm(c,p-1,t,1-f,red?1:1+.14*f);drawForm(c,p,t,f,red?1:.77+.23*f);
   if(!red)art09Arc(c,0,0,60+k*80,art09Color(co,.70*Math.sin(Math.PI*k)),2.5);
  }else drawForm(c,p,t,1,b.transition>0&&!red?.92+.08*art09Clamp(1-b.transition/1.3):1);
  // Amber ring encodes the existing attack wind-up; mint ring = recovery window.
  if(b.telegraph>0){
   const pat=Math.max(0,Math.min(2,Math.floor(Number(b.pattern)||0))),n=[5,4,8][pat],span=[.72,.66,.38][pat];
   for(let j=0;j<n;j++)art09Arc(c,0,0,r,'rgba(255,181,99,.96)',2.6,j*art09Tau/n,j*art09Tau/n+span);
  }
  if(b.recover>0)art09Arc(c,0,0,r+5,'rgba(141,245,201,.91)',2.4);
  if(b.flash>0)art09Glow(c,0,0,55,'#ffeed0',.12*art09Clamp(b.flash/.16));
  // The third form never implies complete pain removal. This readout is the game-specific control value.
  const value=Number(b.control??s.control);
  if(p===2&&Number.isFinite(value)){
   const pct=Math.round(art09Clamp(value/100)*100),w=84,y=126;c.fillStyle='rgba(4,16,21,.90)';c.fillRect(-w/2-3,y-13,w+6,24);
   c.fillStyle='#28444b';c.fillRect(-w/2,y+3,w,4);c.fillStyle='#a2e9d5';c.fillRect(-w/2,y+3,w*pct/100,4);
   c.fillStyle='#c5e3e0';c.font='600 10px sans-serif';c.textAlign='center';c.fillText('КОНТРОЛЬ '+pct+'%',0,y);
  }
  if(b.needsSupport&&!s.supportDone){const x=98,y=-98;c.fillStyle='rgba(13,22,33,.95)';c.fillRect(x-11,y-11,22,22);c.strokeStyle='#e6d6ff';c.lineWidth=1.5;c.strokeRect(x-11,y-11,22,22);c.fillStyle='#e6d6ff';c.font='bold 14px sans-serif';c.textAlign='center';c.fillText('!',x,y+5);}
  c.restore();
 };
})();
// Return true only when handled here. The render pipeline continues to handle
// original projectiles and hazards. All geometry is purely cosmetic, not hitboxes.
function drawProjectile09(c,b,isHazard,s){
 if(isHazard||!b||!Number.isFinite(b.x)||!Number.isFinite(b.y))return false;
 const typ=Number(b.type),combo=!!b.comboBurst;
 if(!combo&&(typ<6||typ>11||!Number.isInteger(typ)))return false;
 const co=ART09_COLORS[typ-6]||b.col||'#95ecd4',pair=Array.isArray(b.comboPair)?b.comboPair:[],
  colorFor=k=>ART09_COLORS[k-6]||['#83f5da','#adbdff','#ffca80','#7cdf9a','#f2a6eb','#87cbff'][k]||'#d4f2e4',x=b.x,y=b.y,r=Math.max(2.4,Math.min(9,b.r||4)),
  speed=Math.hypot(Number(b.vx)||0,Number(b.vy)||0)||1,angle=Math.atan2(Number(b.vy)||-speed,Number(b.vx)||0);
 c.save();c.translate(x,y);c.rotate(angle+Math.PI/2);
 art09Glow(c,0,0,r*4.4,typeof co==='string'&&/^#[0-9a-f]{6}$/i.test(co)?co:'#95ecd4',combo?.30:.18);
 c.lineCap='round';c.lineJoin='round';
 if(combo){
  const a=colorFor(pair[0]),d=colorFor(pair[1]);const length=r*3.2;
  art09Line(c,[[-r,-r],[r*.8,0],[-r*.8,length]],a,r*.85);
  art09Line(c,[[r,-r],[-r*.8,0],[r*.8,length]],d,r*.85);
  art09Arc(c,0,0,r*1.5,'rgba(228,250,239,.85)',1.1); 
 }else if(typ===6){ // TAP: membrane-shaped twin arc 
  c.beginPath();c.moveTo(-r*1.2,r*1.4);c.quadraticCurveTo(0,-r*2.2,r*1.2,r*1.4);c.strokeStyle=co;c.lineWidth=2.1;c.stroke();art09Line(c,[[0,0],[0,r*3]],co,1.5);
 }else if(typ===7){ // ESP: longitudinal pulse train
  art09Line(c,[[0,-r*1.1],[0,r*3.4]],co,2.6);for(let i=0;i<3;i++)art09Line(c,[[-r*.7,i*r],[0,i*r-r*.4],[r*.7,i*r]],co,1.3);
 }else if(typ===8){ // PECS: double-winged pulse
  for(const side of [-1,1])art09Line(c,[[side*.4,-r],[side*r*1.4,0],[side*r*.45,r*2.1]],co,2.2);
 }else if(typ===9){ // IPACK: precision lozenge
  art09Line(c,[[0,-r*1.2],[r*.8,0],[0,r*1.5],[-r*.8,0],[0,-r*1.2]],co,1.8);art09Line(c,[[0,r*1.5],[0,r*3.2]],co,1.3);
 }else if(typ===10){ // PENG: dual angular bracket
  for(const side of [-1,1])art09Line(c,[[0,-r],[side*r*1.1,0],[side*r*1.1,r*1.6],[side*r*.3,r*2.3]],co,2);
 }else if(typ===11){ // QLB: dense ring with trailing line
  art09Arc(c,0,0,r*1.14,co,2);art09Line(c,[[0,r*.8],[0,r*3]],co,2.6);
 }
 c.fillStyle='#f2fff2';c.beginPath();c.arc(0,0,Math.max(1.3,r*.38),0,art09Tau);c.fill();c.restore();return true;
}
if(typeof window!=='undefined')window.art09Design={boss:'THE PARADOX',mission:10,phases:ART09_FORMS,assets:ART09_IMAGES,world:'paradox09_floor',projectileTypes:[6,7,8,9,10,11]};
// Precisely mirror the final-boss firing geometry in engine09.js. This draws
// actual warning rays only, never additional collision zones. For phase 3/1,
// the safe lane is recalculated live from the player's position, as in the engine.
function drawBossTelegraph09(c,s){
 const b=s&&s.boss;if(Number(s?.mission)!==10||!b||!(b.telegraph>0))return false;
 const p=b.phase,pat=b.pattern,x=b.x,y=b.y,ang=Number(b.angle)||Math.PI/2;
 c.save();c.strokeStyle='rgba(255,191,126,.45)';c.lineWidth=2;c.setLineDash([7,11]);
 function ray(a,b,angle){c.beginPath();c.moveTo(a,b);c.lineTo(a+Math.cos(angle)*820,b+Math.sin(angle)*820);c.stroke();}
 if(p===0){
  if(pat===0){for(let i=0;i<9;i++)ray(x,y+38,ang+(i-4)*.13);}
  else if(pat===1){for(const xx of [50,150,350,450])ray(xx,y+38,Math.PI/2);}
  else {for(const side of [-1,1])for(let j=0;j<3;j++)ray(x+side*56,y+30,Math.PI/2-side*.30+(j-1)*.12);}
 }else if(p===1){
  if(pat===0){for(const side of [-1,1])for(let j=0;j<4;j++)ray(x+side*65,y+28,ang-side*.25+(j-1.5)*.1);}
  else if(pat===1){for(const xx of [80,200,300,420])ray(xx,y+44,Math.PI/2+(xx<250?.24:-.24));}
  else{for(let j=0;j<11;j++)ray(x,y+30,Math.PI/2+(j-5)*.16);}
 }else{
  const safe=Math.max(0,Math.min(5,Math.round(((b.lock43??s.p?.x??250)-50)/80)));
  if(pat===0){for(let i=0;i<8;i++)ray(x,y+30,Math.PI/2+(i-3.5)*.19);}
  else if(pat===1){for(let i=0;i<6;i++)if(i!==safe)ray(50+80*i,y+44,Math.PI/2);}
  else{for(const side of [-1,1])for(let j=0;j<3;j++)ray(250+side*(175-j*25),y+25,Math.PI/2-side*(.28+j*.07));}
 }
 c.restore();return true;
}

/* NOCICEPTOR 1.0 — original modular enemy art.
   Load AFTER art09.js and hero06.js; before render.js. This layer reads only
   the authoritative engine's actors, timers and attack geometry.
   All hitboxes/collisions remain unchanged; scale and animation are cosmetic.
*/
const ART10_ENEMIES=Object.freeze({
 leech:{label:'LEECH',ru:'Поглотитель',co:'#91f2bd',size:70,shape:0},
 mirror:{label:'MIRROR',ru:'Отражатель',co:'#b7e5ff',size:76,shape:1},
 mine:{label:'MINE',ru:'Мина сигнала',co:'#ffc282',size:64,shape:2},
 relay:{label:'RELAY',ru:'Ретранслятор',co:'#ffda93',size:72,shape:3},
 phantom:{label:'PHANTOM',ru:'Фантом',co:'#c2a5ff',size:79,shape:4},
 suppressor:{label:'SUPPRESSOR',ru:'Подавитель',co:'#f19ca8',size:77,shape:5},
 charger:{label:'CHARGER',ru:'Таран',co:'#ffbb83',size:79,shape:6},
 elite_bastion:{label:'BASTION',ru:'Бастион',co:'#b1e9a9',size:139,shape:7},
 elite_wraith:{label:'WRAITH',ru:'Призрак',co:'#c0aaff',size:145,shape:8},
 elite_conduit:{label:'CONDUIT',ru:'Проводник',co:'#ffce83',size:146,shape:9},
 elite_warden:{label:'WARDEN',ru:'Страж',co:'#98e9f5',size:141,shape:10}
});
const art10Tau=2*Math.PI;
const art10Clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number(x)||0));
const art10High=()=>typeof art17Quality!=='undefined'&&art17Quality>=17;
const art10Reduced=()=>typeof art06Reduced!=='undefined'&&art06Reduced;
function art10Alpha(hex,a){const rgb=hex.slice(1);return 'rgba('+parseInt(rgb.slice(0,2),16)+','+parseInt(rgb.slice(2,4),16)+','+parseInt(rgb.slice(4,6),16)+','+a+')';}
function art10Arc(c,x,y,r,co,w=1,a=0,b=art10Tau){c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=co;c.lineWidth=w;c.stroke();}
function art10Line(c,pts,co,w=1){c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(pts[i][0],pts[i][1]):c.moveTo(pts[i][0],pts[i][1]);c.strokeStyle=co;c.lineWidth=w;c.stroke();}
function art10Glow(c,x,y,r,co,a){if(!art10High()||!a)return;const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,art10Alpha(co,a));g.addColorStop(.38,art10Alpha(co,a*.4));g.addColorStop(1,art10Alpha(co,0));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function art10Poly(c,n,x,y,r,angle=0,ry=1){c.beginPath();for(let i=0;i<n;i++){let a=angle+i*art10Tau/n;i?c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*ry):c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r*ry);}c.closePath();}
function art10Sprite(c,key,size,angle=0){
 if(!art10High()||!ready17(key))return false;
 const im=art17Images[key],ratio=size/Math.max(im.width,im.height);
 c.save();c.rotate(angle);c.drawImage(im,-im.width*ratio/2,-im.height*ratio/2,im.width*ratio,im.height*ratio);c.restore();return true;
}
function art10Fallback(c,d,size,t){
 const r=size*.39,shape=d.shape,n=[6,4,10,4,6,4,3,6,4,12,5][shape],co=d.co;
 c.save();c.rotate(shape===4||shape===8?Math.sin(t*2.2)*.04:shape===2?Math.PI/6:0);
 // Distinct silhouettes remain available if an image is not ready or Classic is chosen.
 const outer=[1,.85,.9,.72,1,.82,1.05,1.06,.95,1.04,.97][shape];
 c.fillStyle='#23333e';art10Poly(c,n,0,0,r*outer,n===3?-Math.PI/2:Math.PI/n,[.9,1,.7,1.15,.82,1.2,1.1,.75,1.2,.94,1.06][shape]);c.fill();
 c.strokeStyle=art10Alpha(co,.74);c.lineWidth=1.5;c.stroke();
 const lobes=[3,4,6,2,2,4,2,6,4,8,4][shape],turn=shape===3?0:Math.PI/4;
 for(let i=0;i<lobes;i++){let a=i*art10Tau/lobes+turn;c.save();c.rotate(a);c.fillStyle='#354651';
 c.beginPath();c.moveTo(r*.31,-r*.14);c.lineTo(r*.81,-r*.23);c.lineTo(r*1.12,0);c.lineTo(r*.77,r*.20);c.lineTo(r*.31,r*.14);c.closePath();c.fill();c.strokeStyle=art10Alpha(co,.54);c.lineWidth=1.1;c.stroke();c.restore();}
 c.fillStyle='#11232d';art10Poly(c,shape===1?4:6,0,0,r*.39,Math.PI/6);c.fill();
 art10Arc(c,0,0,r*.35,art10Alpha(co,.82),2);art10Arc(c,0,0,r*.16,art10Alpha(co,.92),1.3);
 c.restore();
}
function art10Status(c,e,d,r,t){
 const co=d.co;
 // Status ornaments are derived exclusively from current engine fields.
 if(e.protected){art10Arc(c,0,0,r+3,'rgba(155,238,204,.72)',2.2,.20,Math.PI-.20);art10Arc(c,0,0,r+3,'rgba(155,238,204,.42)',1.3,Math.PI+.20,art10Tau-.20);}
 if(e.type==='mirror'&&e.mirrorActive){for(let i=0;i<4;i++){let a=i*Math.PI/2+.38;art10Arc(c,0,0,r+7,'rgba(192,235,255,.88)',2.5,a,a+.82);}}
 if((e.type==='phantom'||e.type==='elite_wraith')&&e.evading){for(let i=0;i<3;i++)art10Arc(c,0,0,r+i*4,art10Alpha(co,.46-i*.08),1.1,i*2.04,i*2.04+1.15);}
 if(e.type==='charger'&&e.charge>0){for(const q of [-1,1])art10Line(c,[[q*r*.63,r*.31],[q*r*.85,r*.58],[q*r*.63,r*.85]],art10Alpha(co,.92),2.3);}
 if(e.amplified)art10Arc(c,0,0,r+6,'rgba(244,177,255,.60)',1.7,.14,Math.PI-.14);
 if(e.type==='relay'&&e.linkedTo!=null)art10Arc(c,0,0,r+3,art10Alpha(co,.68),1.25);
 if(e.recover>0&&e.elite===true){art10Arc(c,0,0,r+4,'rgba(157,248,206,.82)',2.1);}
 if(e.telegraph>0){const q=Number(e.pattern)||0,n=e.elite===true?[5,4,6][q%3]:3;
   for(let i=0;i<n;i++){const a=i*art10Tau/n+.10;art10Arc(c,0,0,r+5,'rgba(255,187,109,.88)',e.elite===true?2.6:1.8,a,a+art10Tau/n*.65);}
 }
 if(e.flash>0)art10Arc(c,0,0,r*.72,'rgba(255,242,211,.83)',1.6);
}
function art10EnemyHealth(c,e,d,r){
 const elite=e.elite===true||e.type.startsWith('elite_'),pct=art10Clamp(e.hp/Math.max(1,e.max||e.hp)),w=elite?92:34;
 // Transparent dark backing, no large banners competing with movement controls.
 const top=-r-9;c.fillStyle='rgba(7,14,20,.88)';c.fillRect(-w/2-1,top-1,w+2,elite?7:5);
 c.fillStyle=elite?'#f0bb87':d.co;c.fillRect(-w/2,top,w*pct,elite?5:3);
 if(elite){for(let j=1;j<6;j++){c.fillStyle='#1a2025';c.fillRect(-w/2+j*w/6,top,1,5);}
 c.font='bold 10px system-ui,sans-serif';c.textAlign='center';c.fillStyle='rgba(6,12,19,.86)';c.fillRect(-51,top-13,102,11);c.fillStyle='#ffe2bc';const name=String(e.title||d.label);c.fillText(name,0,top-4,100);}
}
(()=>{
 const prevEnemy=drawEnemy;
 drawEnemy=function(c,e,s){
  const d=e&&ART10_ENEMIES[e.type];if(!d)return prevEnemy(c,e,s);if(!(e.hp>0))return;
  const elite=e.elite===true||e.type.startsWith('elite_'),t=art10Reduced()?0:(s.t||0),co=d.co,r=d.size*.45;
  const bob=elite?(Math.sin(t*2+(e.id||0))*.65):((e.type==='phantom'||e.type==='leech')?Math.sin(t*4+(e.id||0))*1.5:0);
  const ang=elite?0:e.type==='leech'?(Math.sin(t*6+(e.id||0))*.045):e.type==='charger'?art10Clamp((e.charge||0)*.018,-.08,.08):0;
  const linked=e.linkedTo!=null&&(s.enemies||[]).find(a=>a.id===e.linkedTo&&a.hp>0);
  c.save();
  if(linked){c.setLineDash([4,7]);art10Line(c,[[e.x,e.y],[linked.x,linked.y]],art10Alpha(co,.50),1.6);c.setLineDash([]);}
  // Existing shadow helper works on old and new environments.
  shade17(c,e.x+2,e.y+d.size*.16,d.size*.58,d.size*.22);
  c.translate(e.x,e.y+bob);
  art10Glow(c,0,0,r*1.18,co,elite?.16:.09);
  if((e.type==='phantom'||e.type==='elite_wraith')&&e.evading&&!art10Reduced()){
   c.save();c.globalAlpha=.22;c.translate(-8,1);if(!art10Sprite(c,'enemy10_'+e.type,d.size,ang))art10Fallback(c,d,d.size,t);c.restore();
  }
  if(!art10Sprite(c,'enemy10_'+e.type,d.size,ang))art10Fallback(c,d,d.size,t);
  art10Status(c,e,d,r,t);
  if(elite||e.hp<e.max)art10EnemyHealth(c,e,d,r);
  c.restore();
 };
 // The old running/dash/aim/recoil frames remain intact. A modest 5% visual
 // increase and fractional-frame gait blend preserve foot-root alignment.
 if(typeof hero06Sprite==='function'&&typeof hero06Pose==='function'){
  const prevHeroSprite=hero06Sprite;
  hero06Sprite=function(c,s,pose,x,y,scale=1){
   const k=scale*(art10High()?1.05:1), yy=y-(k-scale)*18;
   if(!art10Reduced()&&art10High()&&pose.state==='run'&&ready17(pose.name)){
    const phase=((s.t||0)*9.6)%4,blend=art10Clamp((phase-Math.floor(phase)-.80)/.20),next='hero06_run'+(Math.floor(phase+1)%4+1);
    if(blend>0&&ready17(next)){
      // Only a short, modest alpha-overlap during gait frame transition.
      c.save();c.globalAlpha*=1-blend*.28;prevHeroSprite(c,s,pose,x,yy,k);c.restore();
      c.save();c.globalAlpha*=blend*.28;prevHeroSprite(c,s,{...pose,name:next},x,yy,k);c.restore();return;
    }
   }
   prevHeroSprite(c,s,pose,x,yy,k);
  };
 }
})();
// New enemies use explicit warning geometry. Return true to suppress the
// generic legacy single-ray warning; unknown/old types delegate cleanly.
function drawEnemyTelegraph10(c,e,s){
 if(!e||!ART10_ENEMIES[e.type]||!(e.telegraph>0)||!(e.hp>0))return false;
 const elite=e.elite===true||e.type.startsWith('elite_'),x=e.x,y=e.y,angle=Number.isFinite(e.angle)?e.angle:Math.atan2((s.p?.y??680)-y,(s.p?.x??250)-x);
 c.save();c.strokeStyle='rgba(255,190,115,.46)';c.lineWidth=elite?2.2:1.6;c.setLineDash([7,10]);
 const ray=(xx,yy,a,len=700)=>{c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+Math.cos(a)*len,yy+Math.sin(a)*len);c.stroke();};
 if(elite){
  const pat=Number(e.pattern)||0;
  if(pat===0)for(const off of [-.42,-.21,0,.21,.42])ray(x,y+25,angle+off);
  else if(pat===1){const safe=Number.isInteger(e.safeLane)?e.safeLane:Math.max(0,Math.min(4,Math.round(((s.p?.x??250)-65)/92)));
   const lanes=[65,155,250,345,435];for(let i=0;i<lanes.length;i++)if(i!==safe){const xx=lanes[i];c.fillStyle='rgba(255,184,112,.09)';c.fillRect(xx-12,y+26,24,Math.max(0,(s.H||760)-y-26));ray(xx,y+26,Math.PI/2);}
  }else for(const side of [-1,1])for(const off of [-.14,0,.14])ray(x+side*42,y+20,Math.PI/2-side*.30+off);
 }else{
  // Mirror engine10.enemyFire exactly. Relay aims live at fire time, so show
  // an honest nondirectional warning ring rather than a pretend locked ray.
  if(e.type==='leech')ray(x,y+12,angle,460);
  else if(e.type==='mirror')for(const off of [-.28,0,.28])ray(x,y+12,angle+off,460);
  else if(e.type==='mine')for(let j=0;j<5;j++)ray(x,y+17,Math.PI/2+(j-2)*.29,460);
  else if(e.type==='phantom')for(const side of [-1,1])ray(x+side*20,y+13,angle-side*.17,470);
  else if(e.type==='suppressor')ray(x,y+16,angle,460);
  else if(e.type==='charger')for(const off of [-.12,0,.12])ray(x,y+15,angle+off,500);
  else{c.setLineDash([4,7]);art10Arc(c,x,y,(e.r||25)+13,'rgba(255,190,115,.64)',1.6);}
 }
 c.restore();return true;
}
if(typeof window!=='undefined')window.ART10Design={newEnemies:Object.keys(ART10_ENEMIES),intro:'story10_prologue',ending:'story10_ending',eliteFamilies:Object.keys(ART10_ENEMIES).filter(k=>k.startsWith('elite_'))};

// NOCICEPTOR — vertical combat rendering; material artwork delegated to art.js.
const MOBILE_COLORS=['#83f5da','#adbdff','#ffca80','#7cdf9a','#f2a6eb','#87cbff','#ffd277','#75e2f5','#f5a8eb','#b3ffb2','#ffad8b','#b9b0ff'];
const MOBILE_NAMES=['PLEXUS','AXILLARY','SUPRA','FASCIA','PARAVERTEBRAL','ADDUCTOR','TAP','ESP','PECS','IPACK','PENG','QLB'];
const MOBILE_BOSSES=[
 ['CARAPACE','PHANTOM CORE','INFERNAL TITAN'],
 ['STORM MANTLE','TRIAD WYRM','DELTA ECLIPSE'],
 ['BROKEN CIRCUIT','ECHO CORE','NEURAL STORM'],
 ['RIPPLE','UNDERTOW','ABYSSAL CORE'],['BASALT','LAVA FISTS','ERUPTION'],['PRESSURE PLATE','JOINT SENTINEL','RECOVERY CORE'],['RIB GATE','BREATH ENGINE','CHEST GUARD'],['WALL ARRAY','VISCERAL ECHO','RECOVERY VAULT'],['EARLY SIGNAL','SYSTEM ALERT','RECOVERY LOCK'],['BLIND SPOT','SIGNAL GAP','SAFETY GATE'],['AMPLIFICATION','RECURSION','EQUILIBRIUM']
];
function mobileText(ctx,str,x,y,size=15,color='#e5f1f4',align='left'){
 ctx.font='700 '+size+'px system-ui,sans-serif';ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(str,x,y);
}
function mobileRound(ctx,x,y,w,h,r=5){
 if(ctx.roundRect){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}else{ctx.beginPath();ctx.rect(x,y,w,h);}
}
function mobileGlow(ctx,x,y,r,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
}
function mobileTelegraphs(ctx,s){
 const b=s.boss;ctx.save();
 function ray(x,y,a,len,w=2){ctx.lineWidth=w;ctx.strokeStyle='#fbc18b';ctx.globalAlpha=.32;ctx.setLineDash([8,12]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);ctx.stroke();ctx.setLineDash([]);}
 for(const e of s.enemies||[])if(e.hp>0&&e.telegraph>0){if(typeof drawEnemyTelegraph10==='function'&&drawEnemyTelegraph10(ctx,e,s))continue;ray(e.x,e.y+15,Math.atan2(s.p.y-e.y,s.p.x-e.x),380,2);}
 if(b&&b.telegraph>0&&b.forecast41){preview41(ctx,b,s.mission===3);ctx.restore();return}
 if(typeof drawBossTelegraph09==="function"&&drawBossTelegraph09(ctx,s)){ctx.restore();return;}
 if(b&&b.telegraph>0){
  if(b.pattern===0){const offsets=b.phase===0?[-.37,-.19,0,.19,.37]:[-.53,-.35,-.17,0,.17,.35,.53];offsets.forEach(o=>ray(b.x,b.y+39,b.angle+o,700,3));}
  else if(b.pattern===1){const lanes=[65,155,250,345,435],open=Math.max(0,Math.min(4,Math.round(((b.lock43??s.p.x)-65)/92)+(b.cycle%2===0?1:-1)));lanes.forEach((x,i)=>{if(i!==open){ctx.globalAlpha=.15;ctx.fillStyle='#ffb688';ctx.fillRect(x-12,b.y+44,24,s.H-b.y-44);ray(x,b.y+44,Math.PI/2,700,2);}});}
  else for(let i=0;i<7+b.phase;i++){const a=Math.PI/2+(i-(6+b.phase)/2)*.25;ray(b.x+Math.cos(a)*47,b.y+Math.sin(a)*34,a,700,3);}
 }
 ctx.restore();
}
function mobileWeaknesses(ctx,s){
 if(!(s.scan>0&&!s.artifact)&&s.difficulty!=='easy')return;
 const draw=(e,y)=>{if(!Number.isInteger(e.weak))return;const name=(MOBILE_NAMES[e.weak]||'')+(Number.isInteger(e.altWeak)?' / '+(MOBILE_NAMES[e.altWeak]||''):'');ctx.save();ctx.font='700 11px system-ui';const w=ctx.measureText(name).width+12;ctx.fillStyle='rgba(8,19,24,.88)';mobileRound(ctx,e.x-w/2,y-13,w,18,4);ctx.fill();mobileText(ctx,name,e.x,y,11,MOBILE_COLORS[e.weak],'center');ctx.restore();};
 for(const e of s.enemies||[])if(e.hp>0&&e.y>62)draw(e,e.y+(e.r||25)+20);
 if(s.boss&&s.boss.hp>0)draw(s.boss,s.boss.y+(s.boss.r||58)+26);
}
function limbHUD43(g,s){
 const b=s.boss;if(!b?.limbs43||!b.hp)return;
 g.save();g.textAlign='center';g.font='bold 12px system-ui';
 const zoom=s.previewInfo42?1.39:1;
 for(const l of b.limbs43){
  const x=b.x+l.side*84*zoom,y=b.y+10*zoom,focus=s.aim43===l.side;
  const label=l.side<0?'Л':'П',bar=l.hp?l.hp/l.max:1-l.down/7;
  const color=l.flash?'#fff':!l.hp?'#ff886b':l.heal||l.hp===l.max?'#f8d182':'#7affac';
  if(focus||l.flash){
    g.strokeStyle='#07131f';g.lineWidth=5;g.beginPath();
    for(let j=0;j<4;j++){const a=j*Math.PI*.5;g.moveTo(x+25*Math.cos(a-.3),y+25*Math.sin(a-.3));g.arc(x,y,25,a-.3,a+.3)}
    g.stroke();g.strokeStyle='#fffbd4';g.lineWidth=2.3;g.stroke()
  }
  const top=y+27;
  g.fillStyle='#031221e8';g.fillRect(x-34,top,68,19);
  g.fillStyle=color;
  g.fillText(l.hp?label:label+'  '+Math.ceil(l.down/Math.max(.4,Math.min(3,s.evo43?.regen||1)))+'с',x-(l.hp?24:0),top+14);
  const left=l.hp?x-14:x-31,w=l.hp?44:62,h=l.hp?5:2;
  g.fillStyle='#485265';g.fillRect(left,top+(l.hp?7:16),w,h);
  g.fillStyle=color;g.fillRect(left,top+(l.hp?7:16),bar*w,h)
 }
 g.restore()
}
function mobileReadout(ctx,s){
 // Fixed in-game information; the DOM HUD shows long text and resource gauges.
 const b=s.boss;
 if(b){
   ctx.save();ctx.fillStyle='rgba(8,16,24,.92)';mobileRound(ctx,12,12,476,48,8);ctx.fill();ctx.strokeStyle='#506876';ctx.lineWidth=1;ctx.stroke();
   const title=fauna51[s.mission].name+'  '+(b.parts55?(b.step55+1)+'/4':(b.phase+1)+'/3');
   mobileText(ctx,title,24,31,14,'#e8eee9');
   mobileText(ctx,b.phaseName||MOBILE_BOSSES[s.mission]?.[b.phase]||'',476,31,11,'#e1bd8b','right');
   ctx.fillStyle='#30424c';ctx.fillRect(24,40,452,7);
   const finalControl=s.mission===10&&b.phase===2;ctx.fillStyle=finalControl?'#81ecd1':'#f3a77b';ctx.fillRect(24,40,452*Math.max(0,Math.min(1,finalControl?(b.control||0)/100:b.hp/b.max)),7);
   for(let i=1;i<12;i++){ctx.fillStyle='#131d23';ctx.fillRect(24+i*452/12,40,2,7);}
   if(s.evo43){
    const a=s.evo43;
    ctx.fillStyle='#04121df0';mobileRound(ctx,12,61,476,23,6);ctx.fill();
    mobileText(ctx,a.name+' · '+a.hint,22,77,13,a.color);
    mobileText(ctx,'ИИ · '+a.tactic,478,77,13,'#e8fbff','right');
   }
   if(b.telegraph>0){mobileText(ctx,'⚠ АТАКА',250,98,15,'#ffd2a0','center');}
   else if(b.recover>0){mobileText(ctx,'УЯЗВИМОЕ ОКНО',250,98,13,'#a5f0d3','center');}
   else if(b.transition>0){mobileText(ctx,'СМЕНА ФОРМЫ',250,98,13,'#d9c2a2','center');}
   else if(b.needsSupport&&!s.supportDone){mobileText(ctx,'ПОДДЕРЖКА: '+(PROFILE07_SUPPORT[s.supportNeeded]||'').toUpperCase(),250,98,13,'#ecc9ff','center');}
   else if(b.adaptation){mobileText(ctx,'АДАПТАЦИЯ · СМЕНИТЕ МОДУЛЬ',250,98,13,'#c1e8ff','center');}
   ctx.restore();
 }else{
   ctx.save();ctx.fillStyle='rgba(9,18,27,.78)';mobileRound(ctx,12,12,476,35,7);ctx.fill();
   mobileText(ctx,s.elite&&!s.eliteDefeated?'ЭЛИТА · '+(s.elite.title||s.elite.type):'УЗЛЫ  '+s.kills+'/'+s.nodes,24,34,12,'#aeeadc');
   if(s.cl30)mobileText(ctx,s.cl30.name+'  /  УРОН +'+s.cl30.power+'%',476,34,14,'#ffe4ab','right');
   else mobileText(ctx,s.kills>=s.gate?'АРЕНА ↑':'ДВИЖЕНИЕ ↑',476,34,12,'#debb8e','right');ctx.restore();
 }
}
function mobileProjectile(ctx,b,isHazard){
 if(typeof drawProjectile09==="function"&&drawProjectile09(ctx,b,isHazard))return;
 const x=b.x,y=b.y,r=b.r||4;
 const col=b.col||(isHazard?'#ff7a6e':MOBILE_COLORS[b.type||0]);
 ctx.save();ctx.lineCap='round';
 const vx=b.vx||0,vy=b.vy||0,len=Math.hypot(vx,vy)||1,tail=isHazard?12:19;
 ctx.strokeStyle=col;ctx.globalAlpha=.35;ctx.lineWidth=r*2+3;
 ctx.beginPath();ctx.moveTo(x-vx/len*tail,y-vy/len*tail);ctx.lineTo(x,y);ctx.stroke();
 ctx.globalAlpha=.95;ctx.lineWidth=isHazard?r*1.5:Math.max(2,r);ctx.beginPath();ctx.moveTo(x-vx/len*tail*.65,y-vy/len*tail*.65);ctx.lineTo(x,y);ctx.stroke();
 mobileGlow(ctx,x,y,r*3.2,isHazard?'rgba(255,94,85,0.33)':'rgba(127,246,216,0.28)');
 ctx.fillStyle='#fff6de';ctx.beginPath();ctx.arc(x,y,Math.max(1.4,r*.45),0,Math.PI*2);ctx.fill();ctx.restore();
}
function mobileScan(ctx,s){
 if(!s.scan)return;const p=s.p;
 ctx.save();const r=36+(1-(s.scan%1))*150;
 ctx.strokeStyle=s.artifact?'rgba(255,193,118,0.65)':'rgba(120,244,217,0.64)';
 ctx.lineWidth=2;ctx.setLineDash([7,10]);ctx.beginPath();ctx.ellipse(p.x,p.y,r,r*.85,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
 const w=156,h=64,x=16,y=s.boss?95:57;
 ctx.fillStyle='rgba(13,23,31,.94)';mobileRound(ctx,x,y,w,h,5);ctx.fill();ctx.strokeStyle=s.artifact?'#b89465':'#577e7e';ctx.stroke();
 mobileText(ctx,s.artifact?'УЗИ · АРТЕФАКТ':'УЗИ · ЧЁТКИЙ СИГНАЛ',x+8,y+15,11,s.artifact?'#eec18c':'#a0efdc');
 ctx.save();ctx.beginPath();ctx.rect(x+6,y+20,w-12,31);ctx.clip();
 for(let i=0;i<90;i++){const xx=x+7+(i*29)%142,yy=y+21+(i*13+Math.floor(s.t*8))%29;ctx.fillStyle=i%3===0?'#63757d':'#293f46';ctx.fillRect(xx,yy,i%4+1,1);}
 for(let j=0;j<3;j++){ctx.strokeStyle=j%2?'#9eb5b3':'#6c8d8e';ctx.beginPath();for(let i=0;i<w-12;i+=3){const yy=y+28+j*9+Math.sin(i*.09+j+s.t*.35)*3;i?ctx.lineTo(x+6+i,yy):ctx.moveTo(x+6+i,yy);}ctx.stroke();}
 if(s.artifact){ctx.fillStyle='rgba(4,12,17,.72)';ctx.fillRect(x+61,y+20,31,31);}
 ctx.restore();ctx.restore();
}
let wall13;
function arena13(c,s){
 const hue=['#55d6d2','#ed985c','#b397fc','#eb8dbc','#7ddfc0','#81ccff','#efb784','#c0cf7a','#f78b71','#70d9f2','#c78dff'][s.mission]||'#8cdaca';
 if(!wall13||wall13.hue!==hue){
 const tile=document.createElement('canvas');tile.width=500;tile.height=760;
 const g=tile.getContext('2d');
 function line(points,color,width){g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.stroke()}
 function disk(x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()}
 function metal(x,y,w,h){
 let m=g.createLinearGradient(x,y,x+w,y);['#090e15','#5a6062','#303b42','#18212a','#575858','#111722'].forEach((col,i)=>m.addColorStop(i/5,col));g.fillStyle=m;g.fillRect(x,y,w,h);g.strokeStyle='#080f16';g.lineWidth=2;g.strokeRect(x,y,w,h)}
 for(let side of [0,1]){
 g.save();if(side){g.translate(500,760);g.rotate(Math.PI)}
 for(let i=0;i<3;i++){
 let path=[[18+6*i,0],[18+6*i,165],[79+6*i,226],[79+6*i,282],[19+6*i,342],[19+6*i,760]];
 line(path,'#03070bab',7);line(path,'#6e6459',3);line(path,'#2b3036',2)}
 for(let y of [125,524]){
 g.save();g.translate(0,y);g.fillStyle='#02081199';g.fillRect(0,-72,72,157);
 metal(-8,-79,63,158);metal(6,-63,52,126);
 for(let i=-50;i<=50;i+=10)line([[10,i],[53,i-4]],'#0a111a',5);
 for(let a of [-1,1]){metal(2,59*a-9,62,18);disk(54,a*59,4,'#a39173');disk(54,a*59,2,'#111d22')}
 metal(56,-48,14,96);line([[63,-35],[63,35]],hue,3);
 g.restore()}
 for(let [x,y,r] of [[86,253,30],[48,658,41]]){
 g.save();g.translate(x,y);
 disk(3,6,r+6,'#060c11ae');disk(0,0,r+1,'#776a58');disk(0,0,r,'#111a21');
 for(let j=0;j<16;j++){g.rotate(Math.PI/8);line([[0,r*.55],[5,r*.92]],j%4?'#535455':'#99846a',4)}
 disk(0,0,r*.62,'#060d16');g.shadowColor=hue;g.shadowBlur=9;disk(0,0,r*.49,hue);g.shadowBlur=0;disk(0,0,r*.43,'#162630');disk(0,0,4,hue);g.restore()}
 g.restore()}
 g.globalAlpha=.55;
 for(let x of [142,358]){line([[x,0],[x,760]],'#090c10',3);line([[x+2,0],[x+2,760]],'#827565',1)}
 for(let y of [350,410]){line([[0,y],[500,y]],'#08131b',6);line([[0,y-2],[500,y-2]],'#796a57',2)}
 for(let x=12;x<500;x+=17)if(x<125||x>375)line([[x,365],[x+9,395]],'#b18d57',6);
 g.strokeStyle='#9e8863';g.lineWidth=2;
 for(let r of [56,63,85]){g.beginPath();g.arc(250,380,r,0,7);g.stroke()}
 wall13={tile,hue}
 }
 const off=(s.scroll||0)%760;c.save();c.globalAlpha=.9;
 for(let y of [off-760,off]){
 c.drawImage(wall13.tile,0,y);
 if(!art06Reduced){c.fillStyle=hue;c.globalAlpha=.42+.18*Math.sin(s.t*2);for(let x of [14,472])for(let j=0;j<4;j++)c.fillRect(x,y+360+j*12,11,3);c.globalAlpha=.9}
 }
 c.restore()
}

function draw14(c,q,bad){
 c.save();
 if(q.beam14){
   const on=q.life<=.44;
   c.fillStyle=on?'#ff397367':'#fa346523';c.fillRect(q.x-24,0,48,760);
   c.strokeStyle=on?'#ff4062':'#ff8190';c.lineWidth=on?19:2;
   if(!on)c.setLineDash([10,7]);
   for(const x of on?[q.x]:[q.x-24,q.x+24]){c.beginPath();c.moveTo(x,0);c.lineTo(x,760);c.stroke()}
   c.fillStyle=on?'#fff3c8':'#ff7892';c.fillRect(q.x-2,0,4,760);
   if(!on){c.fillStyle='#ffb8af';c.font='bold 19px sans-serif';c.textAlign='center';c.fillText('!',q.x,95)}
 }else{
   c.translate(q.x,q.y);c.rotate(Math.atan2(q.vy,q.vx));
   const hue=bad?'#ff5124':'#38eaff',g=c.createLinearGradient(-60,0,0,0);
   g.addColorStop(0,hue+'00');g.addColorStop(1,hue);
   c.fillStyle=g;c.fillRect(-60,-4,57,8);
   c.fillStyle=hue;c.beginPath();c.moveTo(-15,-10);c.lineTo(16,0);c.lineTo(-15,10);c.lineTo(-8,0);c.fill();
   c.fillStyle='#fff8d9';c.fillRect(-9,-2,18,4)
 }
 c.restore()
}
function pulse14(c,s){
 let b=s.blast14;if(!b||s.t-b.t>.54)return;
 let f=(s.t-b.t)/.54;c.save();c.translate(b.x,b.y);c.globalAlpha=1-f;
 const r=340*(1-(1-f)**3)+1,g=c.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,'#39cfff00');g.addColorStop(.8,'#68ffe328');g.addColorStop(1,'#82ffffa8');c.fillStyle=g;
 c.beginPath();c.arc(0,0,r,0,7);c.fill();c.lineWidth=5;c.strokeStyle='#ccffff';c.stroke();
 c.setLineDash([16,8]);c.beginPath();c.arc(0,0,r*.84,0,7);c.stroke();c.restore()
}
let tile14;
function terrain14(c,s){
 const m=s.mission;
 if(!tile14||tile14.m!==m){
 const tile=document.createElement('canvas');tile.width=500;tile.height=760;const g=tile.getContext('2d');
 const [base,accent]=[['#243238','#71e6db'],['#401e18','#ff8739'],['#221b38','#ca9dff'],['#33182e','#ff80ae'],['#173530','#8bffb6'],['#142943','#8ddeff'],['#302025','#ffcc93'],['#253220','#d9eb78'],['#351515','#ff5943'],['#112b3a','#62edff'],['#211639','#db98ff']][m];
 let seed=2191+m;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const line=(pts,col,w=1)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
 function ring(x,y,r,col,w=1){g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
 function hex(x,y,r,n=6){const a=Array.from({length:n+1},(_,i)=>[x+r*Math.cos(i*6.283/n),y+r*Math.sin(i*6.283/n)]);line(a,'#020914bc',5);line(a,accent+'66',1)}
 g.fillStyle=base+'60';g.fillRect(0,0,500,760);
 for(let i=0;i<26000;i++){g.fillStyle=rand()<.5?'#ffffff11':'#00000023';g.fillRect(rand()*500,rand()*760,1+rand()*3,1+rand()*2)}
 for(let side of [0,1]){
 g.save();if(side){g.translate(500,760);g.rotate(Math.PI)}
 const glow=g.createLinearGradient(0,0,155,0);glow.addColorStop(0,accent+'4c');glow.addColorStop(1,accent+'00');g.fillStyle=glow;g.fillRect(0,0,155,760);
 if(m===1){
 for(let j=0;j<4;j++){const y=190*j;g.fillStyle='#160f10db';g.fillRect(12,y,72,185);
 for(let i=0;i<14;i++){let v=y+8+i*12;line([[18,v],[76,v+7]],'#7a4b2d',8);line([[18,v],[76,v+7]],accent,2)}
 line([[87,y],[87,y+165],[108,y+188]],'#c78754',5)}
 }else if(m===2){
 for(let y of [140,500]){for(let r=15;r<182;r+=13)ring(26,y,r,accent+'70',r%2?1:3);hex(26,y,44,8)}
 }else if(m===3){
 for(let i=0;i<19;i++){let x=rand()*105,y=rand()*760;
 for(let k=0;k<5;k++){let a=x+rand()*92,b=y+rand()*95-48;line([[x,y],[a,b]],accent+'65',1.4);ring(a,b,rand()*5+1,accent+'88');x=a;y=b}}
 }else if(m===4){
 for(let y=0;y<760;y+=152){hex(40,y+76,76,8);hex(40,y+76,50,8);for(let n=0;n<6;n++)ring(40,y+76,10+n*5,accent+'80')}
 }else if(m===5){
 for(let j=0;j<13;j++)for(let i=0;i<4;i++)hex(15+i*50,j*58.46+i%2*29.23,33);
 }else if(m===6){
 for(let j=0;j<10;j++){let y=j*76;for(const [col,w] of [['#060d16',18],['#8b6c55',12],[accent,2]]){g.beginPath();g.moveTo(0,y+4);g.bezierCurveTo(115,y-10,99,y+52,195,y+61);g.strokeStyle=col;g.lineWidth=w;g.stroke()}}
 }else if(m===7){
 for(let j=0;j<13;j++){const pts=[];for(let y=0;y<=760;y+=5)pts.push([j*8+32*Math.sin(y*Math.PI/190+j*.21)+30,y]);line(pts,'#090f17',6);line(pts,accent+'89',2)}
 }else if(m===8){
 for(let j=0;j<4;j++){let y=190*j+94;g.fillStyle='#140e17cb';g.fillRect(14,y-83,70,166);hex(50,y,40,3);ring(50,y,13,accent,4);for(let k=-3;k<4;k++)line([[89,y+k*22],[112,y+k*22-16]],accent+'ae',7)}
 }else if(m===9){
 for(let i=0;i<24;i++){let x=rand()*172,y=rand()*760;line([[0,y],[x,y],[x+29,y-29],[x+29,y-83]],accent+'80',2);ring(x+29,y-83,4,accent,2)}
 }else if(m===10){
 for(let i=0;i<24;i++){g.save();g.translate(250,380);g.rotate(i*.056);hex(0,0,108+i*10,4);g.restore()}
 }else{for(let j=0;j<4;j++)hex(0,190*j+95,96,8)}
 if(![0,4,8].includes(m)){
 for(let j=0;j<2;j++){
 g.save();g.translate(m===2?26:34,m===2?[140,500][j]:[176,575][j]);
 const count=[6,6,12,5,8,6,9,7,3,4,8][m];
 const ramp=g.createRadialGradient(-13,-17,1,0,0,51);
 ramp.addColorStop(0,'#bab5a2');ramp.addColorStop(.4,'#52616b');ramp.addColorStop(.73,'#202735');ramp.addColorStop(.92,'#69727b');ramp.addColorStop(1,'#050913');
 g.shadowColor='#02050a';g.shadowBlur=12;g.shadowOffsetY=10;
 g.beginPath();g.arc(0,0,51,0,7);g.fillStyle=ramp;g.fill();g.shadowBlur=0;g.shadowOffsetY=0;
 ring(0,0,43,'#0c1018',4);ring(0,0,33,'#111722',12);
 for(let n=0;n<count;n++){g.rotate(Math.PI*2/count);line([[1,24],[6,40]],'#050911',7);line([[1,24],[6,40]],'#858583',3);line([[-4,44],[4,44]],accent,2)}
 ring(0,0,22,'#050915',4);g.shadowColor=accent;g.shadowBlur=10;ring(0,0,17,accent,3);g.shadowBlur=0;
 g.fillStyle=base;g.beginPath();g.arc(0,0,14,0,7);g.fill();hex(0,0,10,count);g.restore()
 }
 }
 g.restore()}
 tile14={m,tile}
 }
 const off=(s.scroll||0)%760;c.save();c.globalAlpha=art17Quality===17?.42:.78;c.drawImage(tile14.tile,0,off);c.drawImage(tile14.tile,0,off-760);c.restore();
 if([0,4,8].includes(m))arena13(c,s)
}


let worldArt21,worldCache21;
function vista21(c,s){
 if(!worldArt21)return;
 const m=s.mission|0,world=m>>1,reduce=light06Reduced(),t=reduce?0:s.t||0;
 const [hue,cold]=[['#ffba67','#3aacb0'],['#ffaa5e','#ff5531'],['#c195ff','#588fdd'],['#f3a8ed','#6d69ba'],['#e8dc96','#44c789'],['#94ffed','#559fdc'],['#ffb48f','#5398b5'],['#e5a0b4','#bd6e72'],['#ff775d','#af2138'],['#a2f5ff','#4584a4'],['#ffd09f','#9966ee']][m];
 if(!worldCache21||worldCache21.m!==m){
  const im=new Image(),horizon=document.createElement('canvas'),sides=document.createElement('canvas');
  horizon.width=550;horizon.height=382;sides.width=500;sides.height=760;
  const rec=worldCache21={m,im,horizon,sides,ok:false};
  im.onload=()=>{
   const g=horizon.getContext('2d');
   // Crop each matte to keep the key landmark while excluding the illustrated player.
   const [x,y,w,h]=[[0,0,.67,.825],[.26,0,.736,.785],[.25,0,.75,.99],[.04,0,.80,.81],[.36,0,.64,.79],[.43,0,.57,.71],[.055,0,.89,.93],[.035,.02,.53,.66],[0,0,.33,.41],[.802,.24,.198,.25],[.14,0,.67,.83]][m];
   g.drawImage(im,x*im.width,y*im.height,w*im.width,h*im.height,0,0,550,382);
   let veil=g.createLinearGradient(0,0,0,382);veil.addColorStop(0,'#0b132635');veil.addColorStop(.35,'#050d264d');veil.addColorStop(.8,'#070c2955');veil.addColorStop(1,'#08132644');
   g.fillStyle=veil;g.fillRect(0,0,550,382);
   g.globalCompositeOperation='destination-in';let fade=g.createLinearGradient(0,0,0,382);
   fade.addColorStop(0,'#fff');fade.addColorStop(.44,'#ffffffce');fade.addColorStop(.81,'#ffffff42');fade.addColorStop(1,'#ffffff00');g.fillStyle=fade;g.fillRect(0,0,550,382);
   rec.ok=true;
  };
  im.src=worldArt21[6+world];
  const a=sides.getContext('2d');
  for(let side=0;side<2;side++){
   a.save();if(side){a.translate(500,760);a.scale(-1,-1)}
   let edge=a.createLinearGradient(0,0,98,0);edge.addColorStop(0,'#000915e8');edge.addColorStop(1,'#00071500');a.fillStyle=edge;a.fillRect(0,0,98,760);
   for(let i=0;i<13;i++){
    a.beginPath();
    for(let y=0;y<=760;y+=4){
     const u=y*Math.PI/380+i*.14;
     const x=8+i*3.4+Math.sin(u*(world===3?5:2))*13+Math.sin(u+i*.4)*8+Math.sin(u*4+i)*5;
     if(y)a.lineTo(x,y);else a.moveTo(x,y);
    }
    a.lineWidth=i%3?2:6;a.strokeStyle='#010b1d90';a.stroke();
    a.lineWidth=i%3?.8:2;a.strokeStyle=(i%2?hue:cold)+(i%4?'4f':'88');a.stroke();
   }
   a.restore()
  }
 }
 const q=worldCache21,scroll=s.scroll||0;
 c.save();
 let layer=c.createLinearGradient(0,0,0,760);
 layer.addColorStop(0,cold+'20');layer.addColorStop(.54,cold+'38');layer.addColorStop(1,'#01091b84');c.fillStyle=layer;c.fillRect(0,0,500,760);
 if(q.ok){
  c.globalAlpha=s.boss?.56:.9;
  c.drawImage(q.horizon,-25+(reduce?0:(250-s.p.x)*.072),-11+9*Math.sin(scroll*.002));
  c.globalAlpha=1
 }
 const off=Math.floor(scroll*.83)%760;
 c.drawImage(q.sides,0,off);c.drawImage(q.sides,0,off-760);
 c.globalCompositeOperation='lighter';
 const angle=reduce?-.38:-.38+.08*Math.sin(t*.36);
 c.save();c.translate(360,0);c.transform(1,0,angle,1,0,0);
 for(const [x,w] of [[-85,33],[0,82],[59,14]]){
  let ray=c.createLinearGradient(x-w,0,x+w,0);ray.addColorStop(0,hue+'00');ray.addColorStop(.5,hue+'11');ray.addColorStop(1,hue+'00');c.fillStyle=ray;c.fillRect(x-w,0,w*2,700)
 }
 c.restore();
 if(!reduce)for(let i=0;i<50;i++){
  const y=((i*91.43+scroll*(.26+i%4*.15)+t*(6+i%5))%760+760)%760;
  const x=i<18?(i%2?471:29)+Math.sin(y*.017+i*.13)*14:(i*176.4%490)+Math.sin(t*.8+i)*7;
  c.globalAlpha=.36+.26*Math.sin(i+t);c.fillStyle=i%3?hue:cold;
  c.fillRect(x,y,i<18?2:1.3,i<18?5:1.8)
 }
 c.globalAlpha=1;
 const glow=(x,y,r,col,f)=>{const l=c.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,col+f);l.addColorStop(1,col+'00');c.fillStyle=l;c.fillRect(x-r,y-r,r*2,r*2)};
 glow(s.p.x,s.p.y-10,108,'#42e7d6',s.p.fire>0?'49':'1b');
 if(s.boss)glow(s.boss.x,s.boss.y,145,hue,s.boss.transition>0?'58':'26');
 for(let j=0;j<4;j++)glow(j%2?490:10,(j*190+off)%760,78,j%2?hue:cold,'30');
 c.restore();
}
// Shared microfinish maps. UVs stay in bind space when plates bend.
function finish42(T,type){
 const bank=finish42.bank??={};
 if(!bank[type]){
  const d=new Uint8Array(64*64*4);
  let seed=4072;
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){
   const f=4*(y*64+x),n=(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
   const a=type==='weave'?154+36*Math.cos((x+y)*Math.PI/4)+24*Math.cos((x-y)*Math.PI/2)+22*n:
   type==='chitin'?156+46*Math.sin(Math.PI*y/8+Math.cos(x*Math.PI/8))+30*n:
   173+28*Math.sin(y*Math.PI/2)+34*n-64*(y===16&&x<25);
   d.set([a,a,a,255],f)
  }
  const g=new T.DataTexture(d,64,64);g.magFilter=T.LinearFilter;g.minFilter=T.LinearMipmapLinearFilter;
  g.generateMipmaps=true;g.wrapS=g.wrapT=T.RepeatWrapping;g.needsUpdate=true;bank[type]=g
 }
 const g=bank[type];
 return {roughnessMap:g,bumpMap:g,bumpScale:type==='weave'?.29:.12}
}
// Select one nearby emissive projectile and the closest brazier.
function emit42(s,t){
 const p=s.p;let shot,heat,best=520*520,d=1e8;
 for(const q of s.projectiles){
  const dx=q.x-p.x,dy=q.y-p.y,r=(dx*dx+dy*dy)*(q.rocket14?.35:1);
  if(r<best){best=r;shot=q}
 }
 const n=[4,8].includes(s.mission)?6:[1,5,10].includes(s.mission)?2:0;
 for(let i=0;i<n;i++){
  const x=i%2?463:37,y=n===6?154+i*107:470+i*189,r=(p.x-x)**2+(p.y-y)**2;
  if(r<d){d=r;heat={x,y,i,power:(n===6?1:.72)*(1+.14*Math.sin(t*7+i)+.1*Math.cos(t*3+i))}}
 }
 return {shot,heat}
}
function lightDeck42(T,cam,L,a,W,H){
 if(!a){L.intensity=0;return}
 cam.updateMatrixWorld();
 const r=new T.Vector3(2*a.x/W-1,1-2*a.y/H,.5).unproject(cam).sub(cam.position);
 L.position.copy(cam.position).addScaledVector(r,-cam.position.z/Math.min(-.01,r.z));L.position.z=93;
 L.color.set(a.power?0xff631e:a.rocket14?0xffaf52:a.col||0x7dffff);
 L.intensity=a.power?205000*a.power:112000
}

function makeHero22(T,dye54){
 const root=new T.Group(),bones=[],parts=[[],[],[],[]];
 // Bind origins in model coordinates. Flexible joint shells blend into their parent.
 function joint(parent,name,x,y,z=0){
   const q=new T.Bone();q.name=name;q.position.set(x,y,z);
   if(parent){q.position.sub(parent.rest);parent.add(q)}
   q.rest=new T.Vector3(x,y,z);q.idx=bones.length;bones.push(q);return q;
 }
 const hips=joint(null,'Pelvis',0,-3),spine=joint(hips,'Spine',0,2),neck=joint(spine,'Helmet',0,30),legs=[],arms=[];
 const ivory=dye54?.paint?parseInt(colors54[dye54.paint].slice(1),16):0xe3e0cc,white=0xfffbee,ash=0x89939a,steel=0x475568,dark=0x1c2833,black=0x0d1520,mint=dye54?.light?parseInt(colors54[dye54.light].slice(1),16):0x4dffdf,amber=0xffa138;
 const round=new T.SphereGeometry(.5,19,13),box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(.5,.5,1,12);
 function part(b,g,c,x,y,z,w,h,d,a=0,k=0,blend=false){
   const lit=c===amber||c===mint||c===0xffffff;
   const mat=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(k,0,a)),new T.Vector3(w,h,d));
   const geo=g.clone().applyMatrix4(mat);
   parts[lit?1:b===neck&&c===dark?3:c===black||c===dark?2:0].push({geo,b,c:new T.Color(c),blend});
 }
 const orb=(b,c,...args)=>part(b,round,c,...args),panel=(b,c,...args)=>part(b,box,c,...args),tube=(b,c,...args)=>part(b,cyl,c,...args);
 orb(hips,dark,0,-3,0,27,17,18);
 orb(spine,dark,0,14,0,33,37,21,0,0,true);
 orb(spine,steel,0,20,0,40,24,23);
 tube(hips,black,0,0,0,30,6,22);
 panel(hips,ash,0,-1,11,12,4,1.6);
 panel(hips,black,0,-1,12,8,3,1);
 panel(hips,amber,0,-1,13,4,1.4,1);
 // helmet, neck seal, nape protection
 tube(spine,black,0,29,0,26,6,23);
 tube(spine,amber,0,30,0,25,2,23);
 orb(neck,ivory,0,39,0,23,22,23);
 orb(neck,dark,0,37,1.2,24,12,22);
 orb(neck,ivory,0,41,2,22,17,20);
 panel(neck,steel,0,39,11.5,11,4,1.4);
 panel(neck,mint,0,39,12.5,7,1.1,1);
 // Medical pack with oxygen reservoirs and ultrasound transducer
 panel(spine,black,0,16,11,21,25,8);
 panel(spine,ash,0,16,14,17,22,5);
 panel(spine,ivory,0,19,16,15,14,3);
 panel(spine,dark,0,19,18,11,11,1);
 panel(spine,mint,0,19,19,8,2.6,1);
 panel(spine,mint,0,19,19,2.6,8,1);
 orb(spine,dark,0,8,16,12,12,6);
 orb(spine,steel,0,8,17,10,10,6);
 orb(spine,mint,0,8,18,7,7,6);
 orb(spine,0xffffff,0,8,19,3,3,5);
 for(const s of [-1,1]){
  orb(neck,steel,s*11,37,0,4,10,9);
  panel(neck,amber,s*9,38,8.6,2.4,3,2.2,.12*s);
  panel(neck,black,s*5,45,10,1.6,6,1,.28*s);
  for(let ring=0;ring<3;ring++){
   panel(spine,steel,s*14,13+ring*3,11,4.5,1.5,2,-.18*s);
   panel(hips,amber,s*(5+ring*2),-1,13,1.1,2,1)
  }
  panel(spine,mint,s*14,24,10,3,1.4,2);
  panel(neck,ash,s*7,44,9,1,7,1.5,-s*.28);
  panel(hips,steel,s*12,-1,9,6,8,5);
  tube(spine,black,s*10,16,12,6,25,6);
  tube(spine,ash,s*10,16,12,6.2,18,6.2);
  tube(spine,mint,s*10,21,12,6.4,2,6.4);
  panel(spine,ivory,s*14,18,7,5,16,5,-s*.18);
  const thigh=joint(hips,'Hip'+s,s*7,-5),shin=joint(thigh,'Knee'+s,s*8,-25),foot=joint(shin,'Boot'+s,s*8,-43);
  legs.push({thigh,shin,foot,s});
  orb(thigh,dark,s*8,-15,0,14,26,16,0,0,true);
  orb(thigh,ivory,s*11,-15,1,8,18,14);
  panel(thigh,steel,s*8,-13,7,9,12,3,s*.06);
  panel(thigh,ash,s*8,-12,9,7,4,1);
  tube(thigh,black,s*8,-20,0,14,3,16);
  orb(shin,black,s*8,-25,0,13,12,14,0,0,true);
  orb(shin,ash,s*8,-34,0,13,19,14);
  orb(shin,ivory,s*8,-33,2,12,15,12);
  panel(shin,steel,s*8,-34,8,5,9,1.5);
  panel(shin,mint,s*8,-31,9,4,1.5,1);
  tube(shin,dark,s*8,-41,0,12,5,12);
  orb(foot,black,s*8,-45,-2,13,10,21);
  panel(foot,steel,s*8,-45,5,10,6,5);
  panel(foot,ash,s*8,-48,7,10,1,1);
  const shoulder=joint(spine,'Shoulder'+s,s*18,23),arm=joint(shoulder,'Elbow'+s,s*22,5),hand=joint(arm,'Wrist'+s,s*22,-10);
  arms.push({shoulder,arm,hand,s});
  orb(shoulder,dark,s*21,15,0,15,26,15,0,0,true);
  orb(shoulder,steel,s*20,23,0,19,17,21);
  orb(shoulder,ivory,s*21,25,1,18,15,20);
  orb(shoulder,white,s*21,26,4,15,11,15);
  panel(shoulder,steel,s*21,24,11,8,7,1,s*.24);
  panel(shoulder,mint,s*21,24,12,6,1.8,1,s*.24);
  panel(shoulder,mint,s*21,24,12,1.8,6,1,s*.24);
  tube(shoulder,ash,s*22,12,0,13,4,14);
  orb(arm,black,s*22,5,0,12,13,13,0,0,true);
  tube(arm,ivory,s*22,-3,0,12,12,13);
  panel(arm,steel,s*22,-3,6,9,10,3);
  panel(arm,s<0?mint:amber,s*22,-3,8,5,5,1);
  tube(arm,dark,s*22,-9,0,11,3,11);
  orb(hand,dark,s*22,-13,0,12,12,12);
  if(s>0){
   panel(hand,steel,29,-7,2,8,24,9);
   panel(hand,ivory,29,-9,6,7,17,3);
   tube(hand,black,29,9,2,6,12,7);
   tube(hand,mint,29,13,2,7,3,7);
   panel(hand,dark,29,-6,8,4,12,1);
   panel(hand,mint,29,-6,9,2,9,1);
  }
 }
 for(const id of dye54?.mount||[]){
  const x=id%2?23:-23,y=25-7*Math.floor(id/2);
  panel(spine,steel,x,y,-2,11,12+id,16,x*.012);panel(spine,mint,x,y,7,8,3,3)
 }
 // Combine rigid armor and two-weight undersuit into a single indexed skin.
 const geo=new T.BufferGeometry(),attrs={position:[],normal:[],color:[],skinWeight:[],skinIndex:[],uv:[]},indices=[];
 parts.forEach((list,mi)=>{
  const start=indices.length;
  for(const {geo:g,b,c,blend} of list){
   const p=g.attributes.position,n=g.attributes.normal,o=attrs.position.length/3;
   for(let i=0;i<p.count;i++){
    attrs.position.push(p.getX(i),p.getY(i),p.getZ(i));attrs.normal.push(n.getX(i),n.getY(i),n.getZ(i));
    attrs.color.push(c.r,c.g,c.b);attrs.uv.push(g.attributes.uv.getX(i),g.attributes.uv.getY(i));
    const w=blend?T.MathUtils.clamp(.46+(p.getY(i)-b.rest.y)*(b===spine?-.095:.075),0,.85):0;
    attrs.skinWeight.push(1-w,w,0,0);attrs.skinIndex.push(b.idx,blend?b.parent.idx:0,0,0);
   }
   for(const ix of g.index.array)indices.push(o+ix);g.dispose()
  }
  geo.addGroup(start,indices.length-start,mi)
 });
 for(const [key,a] of Object.entries(attrs))geo.setAttribute(key,key==='skinIndex'?new T.Uint16BufferAttribute(a,4):new T.Float32BufferAttribute(a,key==='skinWeight'?4:key==='uv'?2:3));
 geo.setIndex(indices);
 const shell=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.46,...finish42(T,"steel")}),lights=new T.MeshBasicMaterial({vertexColors:true});
 const suit=new T.MeshStandardMaterial({vertexColors:true,metalness:.015,roughness:1,...finish42(T,"weave")});
 const visor=new T.MeshPhysicalMaterial({color:0x0b3345,metalness:.16,roughness:.12,ior:1.53,clearcoat:1,clearcoatRoughness:.065});
 const mesh=new T.SkinnedMesh(geo,[shell,lights,suit,visor]);mesh.frustumCulled=false;mesh.name='AXON Medic';root.add(mesh);mesh.add(hips);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));
 function update(t,moving,fire,aim,hurt,dash){
  const cycle=t*12.6,run=dash?1:moving?.88:.045,atk=fire?1:0,recoil=atk*Math.pow(.5+.5*Math.cos(t*35),5),lean=T.MathUtils.clamp(aim||0,-1,1);
  hips.position.y=-3+run*1.9*Math.cos(2*cycle)+.48*Math.sin(2.7*t);
  hips.rotation.set(dash?-.25:0,.12*Math.sin(cycle)*run,-lean*.07);
  spine.rotation.set(-.19-(dash?.39:moving?.12:0)+recoil*.11+(hurt?.18:0),-.19*Math.sin(cycle)*run,-lean*.26+.04*run*Math.sin(cycle));
  neck.rotation.set(-.11,-.35*lean,-.08*lean);
  for(const {thigh,shin,foot,s} of legs){
   const a=s*Math.sin(cycle);
   thigh.rotation.x=.08+run*(.82*a+.15);
   shin.rotation.x=-.14-run*(.57+.58*s*Math.cos(cycle));
   foot.rotation.x=.1+run*.46*s*Math.cos(cycle);
  }
  for(const {shoulder,arm,hand,s} of arms){
   let active=s>0&&fire;
   shoulder.rotation.set(active?.55-recoil*.26:-.14-s*Math.sin(cycle)*run*.7,0,s*(active?.37:.14));
   arm.rotation.x=active?.85:.46+run*.31;
   hand.rotation.x=active?-1.1:-.16;
  }
  shell.emissive.setHex(hurt?0x792313:0x090b10);
 }
 return {root,update};
}


function preview41(g,b,water){
 g.save();g.globalAlpha=1;
 g.setLineDash([8,10]);g.lineWidth=1.7;
 for(const q of b.forecast41){if(q.side>=0&&b.limbs43[q.side].hp<=0)continue;
  const x=q.x+Math.cos(q.a)*850,y=q.y+Math.sin(q.a)*850;
  g.strokeStyle='#041322bc';g.lineWidth=4.2;
  g.beginPath();g.moveTo(q.x,q.y);g.lineTo(x,y);g.stroke();g.strokeStyle=water?'#9bfcff':'#ffdf93';g.lineWidth=2;g.stroke();
  g.fillStyle=water?'#8af7ff':'#ff914c';
  g.beginPath();g.arc(q.x,q.y,q.r*.67,0,Math.PI*2);g.fill()
 }
 g.restore()
}
function regalia41(T,m,batch,trim,amber,dark){
 if(m!==3&&m!==4)return ()=>{};
 if(m===3){
   const strand=batch(new T.SphereGeometry(1,8,6),trim,126);
   const lantern=batch(new T.OctahedronGeometry(1,1),amber,18);
   // Ray fins bend around their root; the trailing lobes open with each phase.
   const geo=new T.BufferGeometry(),vertices=new Float32Array(2*19*9*3),indices=[];
   for(let s=0;s<2;s++)for(let i=0;i<18;i++)for(let j=0;j<8;j++){
    let v=s*171+i*9+j;indices.push(v,v+1,v+9,v+1,v+10,v+9)
   }
   const attr=new T.BufferAttribute(vertices,3);geo.setAttribute('position',attr);geo.setIndex(indices);
   const fin=batch(geo,new T.MeshPhongMaterial({color:0x21659a,emissive:0x083e6a,shininess:80,side:T.DoubleSide,transparent:true,opacity:.83,depthWrite:false}),1);
   return (t,p,hot,flare,limbs43)=>{
    for(let h=0;h<2;h++){
     let s=h?1:-1;
     const l=limbs43?.[h],span=l?.hp<=0?.16:l?.growth?1-.84*l.growth/.65:1;
     for(let i=0;i<=18;i++){
      const u=i/18,x=s*(21+u*span*(78+p*13)),z=Math.sin(t*2-u*4)*u*22,y=15+u*(23+hot*13)+15*Math.sin(u*4+t)*u;
      for(let j=0;j<=8;j++){
       const v=j/8;
       attr.setXYZ(h*171+i*9+j,x,y-(1-u)*(46+18*Math.sin(u*10+1))*v,z+v*(11-16*u)+6*Math.sin(v*3))
      }
      if(span>.2&&i%3===0)lantern(x,y,z+4,2,3+hot*2,2,t+u)
     }
    }
    attr.needsUpdate=true;geo.computeVertexNormals();fin(0,0,-10,1,1,1)
   }
 }
 return ()=>{}
}
// Rigid exoskeleton with local articulated bone frames. Render all links of each material in one draw.
function rig42(T,m,batch,metal,trim,amber,dark,base,edge){
 const sea=m===3,lava=m===4,claw=m===0||m===5,pi=Math.PI;
 const hub=new T.Bone(),arms=[],bits=[];
 const hide=new T.MeshStandardMaterial({color:base.clone().lerp(edge,.23),roughness:sea?.19:lava?.52:.32,metalness:sea?.23:.54,emissive:base.clone().multiplyScalar(.21)});
 const shell=batch(lava?new T.DodecahedronGeometry(1,0):new T.SphereGeometry(1,10,7),hide,180);
 const bone=batch(new T.CylinderGeometry(.78,1,1,9),dark,130);
 const clawTip=batch(new T.ConeGeometry(1,1,7),trim,112);
 const core=batch(new T.IcosahedronGeometry(1,1),amber,150);
 const flake=batch(new T.TetrahedronGeometry(1),metal,80);
 const pose=[
 [2,4,20,.41],[1,5,19,.32],[3,5,17,.36],[3,13,8,.29],[1,3,25,.28],[2,3,24,.46],
 [2,6,15,.5],[3,4,18,.46],[3,6,16,.28],[2,7,13,.44],[3,7,14,.35],[2,6,17,.5]
 ][m], [pairs,count,len,flex]=pose;
 for(const sign of [-1,1])for(let row=0;row<pairs;row++){
  let parent=hub;const links=[];
  for(let j=0;j<count;j++){
   const b=new T.Bone();b.name='limb_'+sign+'_'+row+'_'+j;
   b.position.set(j?0:sign*(sea?17+row*8:28),j?-len:sea?-15:lava?12:18*(row-(pairs-1)/2),j?0:sea?16:7);
   parent.add(b);parent=b;links.push(b)
  }
  const fingers=[];
  if(lava)for(let k=0;k<4;k++){
   const knuckle=new T.Bone(),tip=new T.Bone();
   knuckle.position.set((k-1.5)*12,-len,17);tip.position.y=-13;
   parent.add(knuckle);knuckle.add(tip);fingers.push([knuckle,tip])
  }
  arms.push({links,fingers,row,sign})
 }
 let prev=0,prevT=-1,charge=0,recoil=0;
 const anchor=new T.Vector3();
 function at(b,x,y,z){return anchor.set(x,y,z).applyMatrix4(b.matrixWorld)}
 function shed(b,s,t){
  const q=at(b,0,-4,0);
  for(let i=0;i<7;i++)bits.push({x:q.x,y:q.y,z:q.z,vx:s*(30+54*Math.sin(i*2.8)),vy:53*Math.cos(i*3.8)-7,t,i});
 }
 function update(t,p,attack,flare,phase,hurt,limbs43){
  const dt=t-prevT,reset=dt<0||prevT<0||dt>2;
  if(reset){prev=phase;charge=attack;recoil=0;bits.length=0}
  if(!attack&&charge>.65)recoil=1;
  charge+=(attack-charge)*(1-Math.exp(-Math.max(0,dt)*9));
  recoil*=Math.exp(-Math.max(0,dt)*8);prevT=t;
  const quality=typeof quality42==='function'?quality42():2;
  hide.emissive.copy(hurt?edge:base).multiplyScalar(hurt?.53:.23+flare*.3);
  for(const {links,fingers,row,sign:s} of arms){
   const a=t*(1.91+m*.065)+s*.55+row*1.55,spread=row-(pairs-1)/2;
   for(let j=0;j<count;j++){
    const b=links[j],u=j/count;
    let z;
    if(sea)z=j===0?.16+row*.45+.2*Math.sin(a):.21*Math.sin(a*1.4-u*7.7)*(1-charge*.65);
    else if(lava)z=[2.12+.15*Math.sin(a)+.22*charge,-.87+.16*Math.cos(a)-.4*charge,-1.17-.14*Math.sin(a)+.14*charge+.57*recoil][j];
    else z=j===0?pi*.5+spread*(pairs===3?.71:1.04)+Math.sin(a)*.19:claw?(spread>0?-.73:.73)*(1+charge*.3)+.14*Math.sin(a+j):flex*Math.sin(a*1.2-u*5)-.12*charge+(m===10?.18*Math.cos(t+row):0);
    b.rotation.z=s*(z+(j===0?.32*flare+.19*recoil-.31*charge:0));
    if(j)b.position.z=(sea?1:2)*Math.sin(a-u*5)
   }
   for(let k=0;k<fingers.length;k++){
    const [knuckle,tip]=fingers[k];knuckle.rotation.z=(k-1.5)*(.27-.25*charge);
    tip.rotation.z=(1.5-k)*(.03+.29*charge);tip.position.z=5*charge;
   }
  }
  hub.updateMatrixWorld(true);
  for(const {links,fingers,row,sign:s} of arms){
   const state=limbs43?.[s<0?0:1];
   if(state&&state.hp<=0){
    if(!links.cut43&&!reset)shed(links[Math.floor(count/2)],s,t);
    links.cut43=true;
    const a=at(links[0],0,0,8);core(a.x,a.y,a.z,7,5,7);continue
   }
   links.cut43=false;
   const lose=ph=>lava?0:sea?(row===ph-1?5:0)+(ph===2&&row===0?5:0):pairs===1?ph:row<ph?Math.min(count-1,2):0;
   const n0=count-lose(phase);
   const n=state?.growth ? Math.max(1,Math.ceil(n0*(1-state.growth/.65))):n0;
   if(phase>prev&&lose(phase)>lose(prev))shed(links[n0],s,t);
   for(let j=0;j<n;j++){
    const b=links[j],u=j/count,w=sea?5.5-3.9*u:lava?18-3*u:claw?10-4*u:8-5*u;
    const z=Math.atan2(b.matrixWorld.elements[1],b.matrixWorld.elements[0]);
    let q=at(b,0,-len*.5,0);
    bone(q.x,q.y,q.z,w*.73,len*1.12,w*.73,z);
    shell(q.x,q.y,q.z+1,w,len*.70,w,z);
    if(state?.flash||quality>0||j%2===0){
     q=at(b,0,-len*.37,w+2);core(q.x,q.y,q.z,w*(state?.flash ? .65 : .31),len*.29,w*.32,z)
    }
    if(!sea&&j%2===0){
     q=at(b,s*w*.9,0,2);clawTip(q.x,q.y,q.z,w*.54,w*(lava?2:1.65),w*.62,z-s*1.2);
    }
    if(j===n-1&&!lava){
     q=at(b,0,-len,0);
     if(n===count)clawTip(q.x,q.y,q.z,sea?4:7,sea?14:24,5,z+pi);
     else core(q.x,q.y,q.z,w*1.34,w*1.33,w*1.34)
    }
   }
   if(lava&&n===count){
    const b=links[2],z=Math.atan2(b.matrixWorld.elements[1],b.matrixWorld.elements[0]);
    let q=at(b,0,-len*.72,6);core(q.x,q.y,q.z,24,23,16,z);
    q=at(b,0,-len*.5,13);shell(q.x,q.y,q.z,26,17,11,z);
    for(let k=0;k<4;k++){
     const [knuckle,tip]=fingers[k],drop=k===0?1:k===3?2:9;
     if(phase>=drop&&prev<drop)shed(tip,s,t);
     q=at(knuckle,0,-4,3);shell(q.x,q.y,q.z,8,10,8,z+knuckle.rotation.z);
     q=at(tip,0,-3,2);if(phase<drop)shell(q.x,q.y,q.z,7,9,8,z+knuckle.rotation.z+tip.rotation.z);
     else core(q.x,q.y,q.z,5,4,5,z)
    }
    for(let j=0;j<4;j++){
     const a=s*(.24+j*.22);
     clawTip(39*Math.sin(a),39*Math.cos(a),-9,11,42+p*13+charge*9,12,-a)
    }
   }
  }
  if(bits.length>56)bits.splice(0,bits.length-56);for(let j=bits.length-1;j>=0;j--){
   const d=bits[j],u=(t-d.t)/.94;if(u>=1){bits.splice(j,1);continue}
   if(!quality&&d.i%2)continue;
   const w=(1-u)*(3+d.i);
   (d.i%3?flake:core)(d.x+d.vx*u,d.y+d.vy*u-100*u*u,d.z+9,w*.66,w,w*.72,d.i+u*9,u*6)
  }
  prev=phase
 }
 update.hub=hub;update.bits=bits;
 return update
}

function crown43(T,batch,ball){
 const membrane=new T.MeshStandardMaterial({metalness:.38,roughness:.19});
 const enamel=new T.MeshStandardMaterial({metalness:.17,roughness:.3});
 const bulb=batch(ball,membrane,48),needle=batch(new T.ConeGeometry(1,1,7),enamel,48);
 return (gene,t,p,flare,hot)=>{
  if(!gene)return;
  const {plan,color}=gene,step=plan===3?5:plan===1?7:plan===0?12:plan===12?8:plan===4?3:6;
  const tau=Math.PI*2,beat=Math.sin(t*3.6),grow=1+.1*p+.21*flare+.12*hot;
  membrane.color.set(color);membrane.emissive.copy(membrane.color).multiplyScalar(.21+.085*beat);
  enamel.color.set(color).multiplyScalar(.5);enamel.emissive.copy(membrane.color).multiplyScalar(.13+.1*hot);
  for(let j=0;j<step;j++){
   const a=j*tau/step+(plan===3?1.12:plan===4?-.78:.21)*t;
   const x=Math.sin(a),y=Math.cos(a),r=34*grow,angle=-a;
   if(plan===0){
    needle(x*(r+9),y*(r+9),32,4,28*grow,5,angle);bulb(x*r,y*r,36,3.5,4,3)
   }else if(plan===1){
    bulb(x*r,y*r,29,14,7,9,angle);needle(x*(r+6),y*(r+6),33,6,16*grow,6,angle)
   }else if(plan===3){
    for(let k=0;k<5;k++){
     const u=a-k*.16,v=(55+11*Math.sin(3*t+j)-k*3)*grow;
     bulb(Math.sin(u)*v,Math.cos(u)*v,39,9-k*1.44,5-k*.7,6-k, -u)
    }
   }else if(plan===4){
    for(const side of [-1,1]){
     const u=a+side*.205,d=47*grow+beat*5;
     needle(Math.sin(u)*d,Math.cos(u)*d,32,6,42,5,-u+side*.35);
     bulb(Math.sin(u)*d,Math.cos(u)*d,35,7,11,5,-u+side*.35)
    }
   }else if(plan===12){
    const d=r+9+6*Math.sin(t*2+j*5);
    needle(x*r,y*r,30,4,22,4,angle+Math.PI);bulb(x*d,y*d,35,7,9,7,angle);
    bulb(x*d+y*6,y*d-x*6,39,3,4,3,angle)
   }else{
    const d=38*grow;
    needle(x*d,y*d,29,11,21,7,angle);
    needle(x*(d+11),y*(d+11),32,6,22*grow,7,angle);
    bulb(x*(d+21),y*(d+21),36,4,4,4)
   }
  }
 }
}

// The last molt produces a species-specific organ. Body panels and growth share
// a damped response; visual recoil never changes the simulation's hit volumes.
function finale44(T,m,root,batch,base,edge,glow,metal,trim,amber,dark){
 const {PI,sin,cos,max,min,exp,abs}=Math,solid=[0,2,4,5,9].includes(m);
 const body=new T.BufferGeometry(),xyz=[],rgb=[],idx=[],n=solid?8:12,rows=solid?10:16;
 for(let j=0;j<=rows;j++){
  const u=j/rows;
  for(let i=0;i<n;i++){
   const a=i/n*2*PI,facet=abs(cos(a)),ridge=i===n/4||i===3*n/4;
   let width=m===0?.8+.18*sin(PI*u):m===5?.65+.34*cos(PI*u*2):m===4?.95-.45*u:
    m===2||m===9?min(1,.46+u*1.2,(1-u)*2.45):Math.pow(sin(PI*u),.69)*(.72+.19*sin(u*13.2));
   const q=max(.009,width),x=cos(a)*q,y=u,z=sin(a)*q*(ridge?1:.77)+.58*sin(PI*u);
   xyz.push(x,y,z);
   const c=base.clone().lerp(edge,facet>.95||ridge?.74:.12+.11*sin(u*13+a));
   if(m===4&&j%4===3)c.copy(glow);
   if(m===5&&j%3===2)c.multiplyScalar(.5);
   rgb.push(c.r,c.g,c.b);
   if(j<rows){
    const k=j*n+i,h=j*n+(i+1)%n;idx.push(k,k+n,h,h,k+n,h+n)
   }
  }
 }
 for(let i=1;i<n-1;i++){const q=rows*n;idx.push(0,i,i+1,q,q+i+1,q+i)}
 body.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 body.setAttribute('color',new T.Float32BufferAttribute(rgb,3));body.setIndex(idx);body.computeVertexNormals();
 const coat=new T.MeshStandardMaterial({vertexColors:true,roughness:m===9?.15:.29,metalness:solid?.46:.1,emissive:base.clone()});
 const blade=batch(body,coat,62),spore=batch(new T.SphereGeometry(1,10,6),amber,90);
 const tooth=batch(new T.ConeGeometry(1,1,7),trim,60),joint=batch(new T.IcosahedronGeometry(1,1),metal,58);
 const lens=batch(new T.SphereGeometry(1,14,10),dark,12);
 let prior=-1,x=0,v=0,hit=false;
 const smooth=q=>{q=max(0,min(1,q));return q*q*(3-2*q)};
 function molt(t,p,hot,flare,hurt,limbs){
  const dt=t-prior;
  if(prior<0||dt<0||dt>.45)x=v=0;
  if(hurt&&!hit)v=min(3.8,v+3.4);
  prior=t;hit=hurt;
  for(let u=min(.15,dt);u>0;u-=1/120){
   const h=min(u,1/120);v-=h*(380*x+18*v);x+=h*v
  }
  const squash=max(-.08,min(.14,x)),f=smooth(p-1);
  const wide=1+squash+flare*.075;
  root.scale.set(wide,1/(wide*wide),wide);
  if(f<=.001)return;
  const beat=sin(t*3.1),Q=typeof quality42==='function'?quality42():2;
  coat.emissive.copy(hurt?edge:base).multiplyScalar(hurt?.36:.27+.1*hot);
  // A single aperture grows in place of the three receptors.
  const h=f*(1+.045*beat);
  lens(0,0,52,21*h,22*h,7*h);
  joint(0,0,56,18*h,19*h,6*h,t*.24);
  spore(0,0,60,14*h,15*h,6*h);
  lens(0,0,66,(hot?2.8:5.5+1.5*beat)*h,12*h,3*h,.15*beat);
  for(const s of [-1,1]){
   const l=limbs?.[s>0?1:0],g=f*(l?.hp<=0?0:l?.growth?smooth(1-l.growth/.65):1);
   if(g<.005)continue;
   const sway=sin(t*2+s*.49);
   if(m===0){
    // Crusher: hinged chitinous serrated mandibles.
    for(const d of [-1,1]){
     const angle=s*(1.55-d*(.15+.32*g+.08*sway-.22*hot)),dx=sin(angle),dy=cos(angle);
     const X=s*27,Y=d*18,L=77*g;
     blade(X,Y,19,13*g,L,11*g,-angle);
     joint(X+dx*L,Y+dy*L,18,12*g,14*g,13*g);
     for(let k=0;k<5;k++){
      const u=(.32+k*.17)*L;
      tooth(X+u*dx,Y+u*dy-d*16*g,22,(4+k)*g,(16+k*5)*g,6*g,(d>0?PI:0)+s*d*.35)
     }
    }
   }else if(m===5){
    // Patella: folding ivory costal arch.
    for(let j=0;j<6;j++){
     const u=j/5,a=s*(.5+u*1.75+.05*sway),r=36+g*(40+32*sin(u*PI));
     const X=sin(a)*r,Y=cos(a)*r*.86;
     blade(s*22,12-u*31,-16,9*g,r*.79*g,11*g,-a);
     joint(X,Y,1,12*g,15*g,11*g,-a);spore(X,Y,14,4*g,7*g,4*g,-a);
     blade(X,Y,2,9*g,(24+10*sin(u*PI))*g,7*g,-a-s*(1.05+.15*beat));
    }
   }else if(m===2){
    // Echo: paired rotating crystal resonators.
    for(let j=0;j<3;j++){
     const a=2*PI*j/3+t*.72*s,X=s*(85+13*cos(a))*g,Y=61*sin(a)*g;
     const L=25+15*cos(a);
     blade(X,Y-L*g,10+sin(a)*12,9*g,L*2*g,8*g,.26*s*beat);
     spore(X,Y,29,5*g,9*g,4*g);
     for(let k=1;k<=(Q?5:2);k++)spore(X*k/6,Y*k/6,7,1.7*g,1.7*g,2*g)
    }
   }else if(m===9){
    // Lacuna: spreading asymmetric ice antlers.
    for(let j=0;j<5;j++){
     const a=s*(.38+j*.28+.13*sway),r=(j%2?57:85)*g;
     blade(s*25,2,-1,11*g,r,9*g,-a);
     const X=s*25+sin(a)*r*.67,Y=2+cos(a)*r*.67;
     blade(X,Y,2,5*g,31*g,5*g,-a+s*.76);tooth(X,Y,5,5*g,28*g,5*g,-a-s*.94)
    }
   }else if(m===3){
    // Nereis: wave propagating along the filaments of two bioluminescent fans.
    for(let j=0;j<9;j++){
     const a=s*(.51+.178*j+.11*sin(3*t-j*.53)),r=(74+17*sin(j*.57+t*2.3))*g;
     blade(s*21,8,-14,13*g,r,5*g,-a,.13*sin(t+j),.31);
     for(let k=0;k<(Q?3:1);k++){
      const d=r*(1-k*.12);spore(s*21+sin(a)*d,8+cos(a)*d,3,(4-k)*g,(5-k)*g,3*g,-a)
     }
    }
   }else if(m===4){
    // Vulcan: interlocking lava vents, rim and rising emissive fragments.
    for(let j=0;j<4;j++){
     const a=s*(.27+j*.42),r=(44+12*j+4*sway)*g,X=s*24+sin(a)*r,Y=7+cos(a)*r;
     blade(s*24,7,-6,15*g,r,14*g,-a);
     joint(X,Y,5,14*g,15*g,14*g);
     lens(X,Y,17,11*g,10*g,6*g);spore(X,Y,21,8*g,7*g,6*g);
     for(let k=0;k<(Q?5:2);k++){
      const u=(k*.2+t*.89+j*.33)%1,R=(1-u)*g;
      spore(X+sin(k+j+t*5)*u*13,Y+u*38*g,28,4*R,10*R,3*R,s*.22)
     }
    }
   }else if(m===10){
    // Paradox: two opposed gyroscopic crescents around a collapsed pupil.
    for(let j=0;j<14;j++){
     const a=s*(.13+j*.218+.09*sway),r=(92+8*sin(a*3+t*2))*g,X=sin(a)*r,Y=.73*cos(a)*r;
     blade(X,Y,-6,5*g,23*g,5*g,-a-s*PI/2);
     tooth(X,Y,2,5*g,(17+10*sin(j*.78+t*2))*g,4*g,-a);
     spore(X,Y,7,(j%3?2:4)*g,4*g,3*g,-a)
    }
   }
  }
 }
 return molt
}

function makeBoss22(T,mission){
 const m=Math.max(0,Math.min(11,mission|0)),root=new T.Group(),pi=Math.PI,tau=pi*2;
 const [shell,rim,light]=[
 [0x713b2b,0xffc28a,0xff641e],[0x935339,0xffe1a7,0xff7d21],[0x37296a,0xaabaff,0x8af2ff],
 [0x093965,0x89efff,0x16e6ff],[0x56333b,0xffbb66,0xff5d13],[0x276065,0xceffe6,0x55eecc],
 [0x782d45,0xffc4a6,0xff8763],[0x673242,0xe5b48c,0xffb047],[0x540f26,0xff7a6c,0xff3014],
 [0x284061,0x99eef7,0x6bf7ff],[0x492c66,0xdfc9ff,0xffb650],[0x522366,0xffb7b0,0xff9d22]
 ][m];
 const base=new T.Color(shell),edge=new T.Color(rim),glow=new T.Color(light);
 const bio=[2,3,6,7,8,11].includes(m), clamp=m===0||m===5,orbit=m===10||m===2||m===9;
 const metal=new T.MeshStandardMaterial({color:shell,emissive:base.clone().multiplyScalar(.23),metalness:.52,roughness:.27});
 const dark=new T.MeshPhongMaterial({color:0x241834,emissive:0x0c0816,shininess:52,specular:0x97628b});
 const trim=new T.MeshPhongMaterial({color:rim,emissive:edge.clone().multiplyScalar(.26),shininess:72,specular:0xffffed});
 const amber=new T.MeshPhongMaterial({color:light,emissive:glow.clone().multiplyScalar(.72),shininess:22,specular:0xffffff});
 const pearl=new T.MeshBasicMaterial({color:0xfff8cf});
 const skin=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:bio?.16:.47,roughness:.31,emissive:base.clone().multiplyScalar(.34),transparent:bio,opacity:bio?.84:1,depthWrite:!bio});
 skin.forceSinglePass=true;
 const ball=new T.SphereGeometry(1,16,12),ring=new T.TorusGeometry(1,.023,5,48);
 const dummy=new T.Object3D(),batches=[];
 // Each repeated part is a single draw call, independent of the number of petals.
 function batch(geo,mat,max){
  let obj=new T.InstancedMesh(geo,mat,max);obj.instanceMatrix.setUsage(T.DynamicDrawUsage);obj.frustumCulled=false;root.add(obj);batches.push(obj);
  return (x,y,z,w,h,d,rz=0,rx=0,ry=0)=>{
   dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz,'ZXY');dummy.scale.set(w,h,d);dummy.updateMatrix();obj.setMatrixAt(obj.count++,dummy.matrix)
  }
 }
 // Sculpted curved plates. Vertex colors trace the raised margin and central vein.
 function plate(type){
  const g=new T.BufferGeometry(),p=[],c=[],idx=[],nx=12,ny=22;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   let u=i/nx*2-1,v=j/ny,a=Math.abs(u),s=Math.sin(pi*v);
   let w=type===0?Math.pow(s,.63)*(.65+.45*v+.09*Math.sin(18*v)):type===1?(1-v*.92):.24+.76*Math.pow(s,.65);
   let x=u*w+(type===0?.22*Math.sin(v*tau):0);
   let y=v+(type===0?.036*Math.sin(10*u+v*5)*s:type===2?-.19*a:0);
   let z=(1-a*a)*s*1.1+.22*Math.cos(10*v)*s+(type===0?.21*Math.sin(13*v+4*u)*s-.38*v*v:.23*Math.cos(v*9));
   p.push(x,y,z);
   let col=base.clone().lerp(edge,a>.97||i===6||j===ny?.85:.08+.17*(1+Math.cos(v*24-a*3))+.15*v);
   if(type===2&&j%5===1)col.multiplyScalar(.47);
   c.push(col.r,col.g,col.b);
   if(i<nx&&j<ny){let q=j*(nx+1)+i;idx.push(q,q+1,q+nx+1,q+1,q+nx+2,q+nx+1)}
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();return g
 }
 const molt44=finale44(T,m,root,batch,base,edge,glow,metal,trim,amber,dark);
 const armature42=rig42(T,m,batch,metal,trim,amber,dark,base,edge);
 const genesCrown43=crown43(T,batch,ball);
 const gear41=regalia41(T,m,batch,trim,amber,dark);
 const orb=batch(ball,metal,30),socket=batch(ball,dark,40),jewel=batch(ball,amber,36),spec=batch(ball,pearl,12),bezel=batch(ring,trim,12);
 const panel=batch(plate(bio?0:m===1?1:2),skin,36),spike=batch(plate(1),metal,24);
 const threadPath=new T.CatmullRomCurve3(Array.from({length:18},(_,i)=>new T.Vector3(.115*Math.sin(i*.54),i/17,.07*Math.sin(i*.9))));
 const wire=batch(new T.TubeGeometry(threadPath,26,.012,5,false),trim,24);
 let jaw,teeth;
 if(clamp){
  const s=new T.Shape();s.moveTo(-31,0);s.lineTo(-27,25);s.lineTo(-17,34);s.lineTo(17,34);s.lineTo(27,25);s.lineTo(31,0);s.lineTo(15,0);s.lineTo(11,9);s.lineTo(-11,9);s.lineTo(-15,0);s.closePath();
  jaw=batch(new T.ExtrudeGeometry(s,{depth:10,bevelSegments:2,bevelSize:2,bevelThickness:2}),trim,6);teeth=batch(new T.BoxGeometry(),metal,20)
 }
 const points=new T.BufferGeometry(),pp=[],cc=[];
 for(let i=0;i<32;i++)for(let j=0;j<32;j++){
   let u=i/31*2-1,v=j/31*2-1;pp.push(u,v,0);let k=Math.pow(Math.max(0,1-Math.hypot(u,v)),2.7);cc.push(glow.r,glow.g,glow.b,k*.58)
 }
 let gi=[];for(let i=0;i<31;i++)for(let j=0;j<31;j++){let n=i*32+j;gi.push(n,n+32,n+1,n+32,n+33,n+1)}
 points.setAttribute('position',new T.Float32BufferAttribute(pp,3));points.setAttribute('color',new T.Float32BufferAttribute(cc,4));points.setIndex(gi);
 const halo=batch(points,new T.MeshBasicMaterial({vertexColors:true,blending:T.NormalBlending,transparent:true,depthWrite:false}),5);
 let prev=null,shown=0,start=0,from=0,last=-1;
 function update(t,phase=0,hurt=false,attack=false,limbs43){
  phase=Math.min(2,Math.max(0,phase|0));
  if(prev===null||t<last){prev=phase;shown=from=phase;start=t-2}
  if(prev!==phase){from=shown;prev=phase;start=t}
  last=t;
  const f=Math.min(1,Math.max(0,(t-start)/1.15)),flare=Math.sin(pi*f);
  const p=shown=from+(phase-from)*f*f*(3-2*f),pulse=.5+.5*Math.sin(4*t),hot=attack?1:0;
  for(const b of batches)b.count=0;genesCrown43(root.userData.gene43,t,p,flare,hot);
  root.rotation.y=.13*Math.sin(t*1.55);root.rotation.x=.07*Math.cos(t*1.8);
  metal.emissive.copy(hurt?edge:base).multiplyScalar(hurt?.34:.24);
  skin.emissive.copy(hurt?edge:base).multiplyScalar(hurt?.19:.37+.21*flare);
  amber.emissive.copy(glow).multiplyScalar(.78+hot*.7+pulse*.3+flare);
  const n=[8,3,7,11,6,8,12,9,14,5,8,12][m];
  const twist=(m===11?.09*Math.sin(t):orbit?t*.22:m===1?.26*Math.sin(t):.08*Math.cos(t))+.42*p;
  for(let i=0;i<n;i++){
   const a=tau*i/n+twist,c=Math.cos(a),s=Math.sin(a),angle=a-pi/2;
   const breathe=Math.sin(t*2+i*3.9),r=15+1.5*breathe;
   const len=(clamp?43:orbit?48:67)+p*8+4*breathe+(i%2?0:4);
   const tilt=1.04-.52*p+.13*breathe-.46*flare;
   panel(c*r,s*r*.85,-9,(m===1?38:bio?19:14)+p*1.8,len*(1-.12*Math.abs(s)),10,angle+.12*breathe,tilt,.26*Math.sin(t+i));
   spike(c*14,s*14,2,6+p*2,31+p*8+5*breathe,9,angle+.21,-.3+.27*p);
   if(bio||m===1){
    panel(c*10,s*10,2,11+p,38+9*p+4*breathe,8,angle-.29+.06*Math.sin(t),.1+.08*breathe,.4);
    wire(c*14,s*14,-13,52,64+11*breathe+4*p,18,angle+.16+.12*Math.cos(t*1.35+i),-.13)
   }
   if(!clamp){
    orb(c*34,s*34,6,7,13,10,angle);
    jewel(c*38,s*38,16,1.85,3.2+p,1.7,angle)
   }
  }
  if(clamp){
   const count=4;
   for(let j=0;j<count;j++){
    const unfold=m===0&&j>=2?Math.max(0,p-1):1;if(!unfold)continue;const a=pi*(j%2)+(j>=2?pi/2:0)+(m===5?pi/4:0)+.53*p+.15*Math.sin(t*2),r=32+4*p+Math.sin(t*3)*5-hot*7;
    const c=Math.cos(a),s=Math.sin(a),z=a-pi/2;
    jaw(c*r,s*r,16,1.03*unfold,1.03*unfold,unfold,z,.08*Math.sin(t));
    teeth(c*(r+26),s*(r+26),27,39*unfold,9*unfold,5*unfold,z);
    for(let sign of [-1,1]){
     let x=c*(r+21)-s*sign*21,y=s*(r+21)+c*sign*21;
     socket(x,y,29,5*unfold,5*unfold,3*unfold);jewel(x,y,32,2.7*unfold,2.7*unfold,2.2*unfold);
     teeth(c*(r+38)-s*sign*12,s*(r+38)+c*sign*12,11*unfold,8*unfold,22*unfold,9,z);
    }
   }
  }
  if(m===11){
    for(let j=0;j<8;j++){
     const a=j*pi/4+.26*t, f=Math.min(1,Math.max(.01,p-(j%2)));
     const r=30+56*f, x=r*Math.cos(a),y=r*.84*Math.sin(a);
     wire(0,0,-5,39,r,16,a-pi/2);
     socket(x,y,5,10*f,10*f,7*f);jewel(x,y,12,6*f,6*f,4*f);
    }
  }
  if(orbit||m===4||m===1)for(let j=0;j<3;j++){
    let a=j*pi/3+t*.43+p*.49;
    bezel(0,0,-5,86+j*3,84,55,a,.96+.24*Math.sin(t+j)-.18*p,.18*Math.cos(t+j))
  }
  socket(0,0,11,30,31,16);orb(0,0,19,26,26,13);
  bezel(0,0,28,26,26,20,twist);
  const radius=11+2.7*p+flare*4;
  for(let i=0;i<3;i++){
   let a=i*tau/3+pi/2+.12*Math.sin(t)+p*tau/3;
   let x=radius*Math.cos(a),y=radius*Math.sin(a),k=7.2+p*.73+pulse*.57;
   socket(x,y,29,k+3,k+3,6);bezel(x,y,33,k+1,k+1,10);
   jewel(x,y,35,k,k,k);spec(x-1,y+2,35+k,2.6,2.3,1.5);
   let h=18+6*hot+5*pulse;halo(x,y,45,h,h,1)
  }
  molt44(t,p,hot,flare,hurt,limbs43);armature42(t,p,hot,flare,phase,hurt,limbs43);gear41(t,p,hot,flare,limbs43);halo(0,0,46,54,54,1);
  for(const b of batches){b.visible=!!b.count;b.instanceMatrix.needsUpdate=true}
 }
 update(0,0);prev=null;
 return {root,update}
}

// Static archetypes, two vertex-colour batches per living unit. The two
// morph targets flex appendages in opposite pairs on the GPU.
function tissue22(T,k){
 const pool=tissue22.pool||(tissue22.pool=new Map());
 if(pool.has(k))return pool.get(k);
 const tau=2*Math.PI,cos=Math.cos,sin=Math.sin,V=T.Vector3;
 const batches=[0,1].map(()=>({p:[],i:[],c:[],a:[],b:[]}));
 // Delta poses are weighted by distance along each appendage.
 function point(B,v,c,shade,w){
  B.p.push(v.x,v.y,v.z);B.c.push(c.r*shade,c.g*shade,c.b*shade);
  const q=w||[0,0,0],j=w&&w[3];
  (j?B.b:B.a).push(q[0],q[1],q[2]);(j?B.a:B.b).push(0,0,0);
 }
 function seams(B,o,m,n,rev){
  for(let a=0;a<m;a++)for(let b=0;b<n;b++){
   let i=o+a*n+b,j=o+a*n+(b+1)%n;
   if(rev)B.i.push(i,i+n,j,j,i+n,j+n);else B.i.push(i,j,i+n,j,j+n,i+n)
  }
 }
 function pod(x,y,z,rx,ry,rz,color,light=0,noise=0,n=10,rot=0,w){
  const B=batches[light],o=B.p.length/3,m=Math.ceil(n*.64),c=new T.Color(color);
  for(let a=0;a<=m;a++)for(let b=0;b<n;b++){
   let u=a*Math.PI/m,v=b*tau/n,q=sin(u)*cos(v),r=sin(u)*sin(v),s=cos(u);
   let wobble=sin(q*9+r*4)*cos(s*8+r*11),f=1+noise*wobble;
   point(B,new V(x+(q*rx*cos(rot)-r*ry*sin(rot))*f,y+(r*ry*cos(rot)+q*rx*sin(rot))*f,z+s*rz*f),c,.9+.1*s+noise*wobble,w)
  }
  seams(B,o,m,n,true);
 }
 function cord(path,r,color,light=0,m=9,n=5,bend){
  const B=batches[light],o=B.p.length/3,c=new T.Color(color);
  const spline=new T.CatmullRomCurve3(path.map(p=>new V(...p)));
  const pts=spline.getPoints(m);
  for(let a=0;a<=m;a++){
   const u=a/m,dir=pts[Math.min(a+1,m)].clone().sub(pts[Math.max(0,a-1)]).normalize();
   const X=new V(dir.y,-dir.x,0).normalize(),Y=dir.clone().cross(X);
   const d=typeof r==='number'?r:r(u);
   for(let b=0;b<n;b++){
    let v=b*tau/n;
    point(B,pts[a].clone().addScaledVector(X,d*cos(v)).addScaledVector(Y,d*sin(v)),c,.72+.28*sin(u*Math.PI),bend&&bend(u))
   }
  }
  seams(B,o,m,n,false)
 }
 const sides=[-1,1];
 if(k===0||k===1||k===5){
  for(const side of sides){
   for(let j=0;j<5;j++){
    const a=side*(9+j*.9),b=14-j*7;
    const wave=u=>[side*3*u*u,2*u,4*u,j%2];
    cord([[side*3,b,21],[a,b+3,21],[a*1.6,b-3,17],[a*1.7,b-9,14]],u=>.5+1.6*(1-u),'#cb9477',0,8,6,wave);
    pod(a,b+3,23,1.5,1.2,1,'#ffb463',1,0,7,0,wave(.4))
   }
   for(let j=0;j<2;j++){
    const q=j?1:-1,bend=u=>[u*u*5*side,u*u*6*q,u*2,j];
    cord([[side*6,q*17,14],[side*11,q*25,21],[side*8,q*35,24],[side*3,q*39,27]],u=>.24+3.4*(1-u),'#dbb191',0,12,7,bend)
   }
   if(k===5)for(let j=0;j<4;j++)cord([[side*19,16-j*9,13],[side*27,20-j*9,19],[side*34,28-j*9,23]],u=>5*(1-u)+.2,'#a571a7',0,6,6)
  }
 }else if(k>=2&&k<=4){
  for(let i=0;i<26;i++){
   let a=i*2.4,r=22+5*cos(i*6.4),x=cos(a)*r,y=sin(a)*r*.87;
   pod(x,y,13+3*sin(i),1+i%3,1+i%3,2,i%3?'#aad9c1':'#b494c4',0,.12,6,a,[1,1,1,i%2]);
   if(i%3===0)cord([[x*.65,y*.65,19],[x,y,17],[x*1.4,y*1.4,7]],u=>.42+u*.4,'#77dcc6',0,6,4)
  }
 }
 if(k===6){
  // Peripheral fascicles branch around a row of ganglia.
  for(let i=0;i<9;i++){
   const path=[];
   for(let j=0;j<=32;j++){
    const y=j/32*760-380;
    path.push([-14+i*4+11*sin(y*.028+i*.47)+12*cos(y*.047+i*.26),y,9*sin(i+.033*y)])
   }
   let pulse=u=>[4*sin(i+.039*u*760)*sin(Math.PI*u),0,1,i%2];
   cord(path,i%3===0?4:2.4,['#2b423e','#846053','#39394e'][i%3],0,50,5,pulse);
   if(i%2===0)cord(path.map(([x,y,z])=>[x+.4,y,z+4]),.6,i%4?'#e8ac62':'#79cfcd',1,50,4,pulse);
  }
  for(let j=0;j<6;j++){
   const x=6+9*sin(j*7),y=j*126-312;
   for(let i=0;i<6;i++){
    let s=i%2?1:-1,h=(i-2.5)*22;
    const path=[[x,y,9],[x+16*s,y+h*.32,12],[x+28*s,y+h*.65,5],[45*s,y+h,1]];
    cord(path,u=>2.7*(1-u)+.12,'#b57849',0,7,5);
   }
   pod(x,y,10,9,14,7,'#976949',0,.19,11);
   pod(x,y,16,4,7,4,'#ffa243',1);pod(x-1,y+1,20,1.5,3,1,'#ffedb7',1)
  }
 }else if(k===2||k===3||k===4){
  const count=[0,0,41,9,22][k],radius=k===3?24:32;
  for(let i=0;i<count;i++){
   const angle=tau*i/count,rad=(r,a,z)=>[r*cos(angle+a),r*sin(angle+a)*.83,z];
   const bend=u=>[5*cos(angle+1)*u*u,6*sin(angle+.8)*u*u,5*u*u,i%2];
   if(k===3){
    let path=[rad(15,0,0),rad(33,-.12,3),rad(49,.15,6),rad(46,.47,8),rad(39,.51,10)];
    cord(path,u=>9*(1-u)+.25,i%2?'#319889':'#96716e',0,15,6,bend);
    cord(path.map(([x,y,z])=>[x,y,z+1.5]),u=>(1-u)*8+.4,'#4dad9f',1,12,4,bend)
   }else{
    const len=35+Math.sin(i*13.9)*5+(k===2?7:1),tip=rad(len,.08,5+8*sin(i*2.3));
    cord([rad(23,0,0),rad(31,-.01,2),tip],u=>3.5-2*u,'#3c958c',0,4,4,bend);
    if(k===2||i%2===0)pod(...tip,2.1,2.1,2.1,'#67eadc',1,0,5,0,bend(1))
   }
  }
  pod(0,0,0,radius,radius*.92,20,k===4?'#b2dbdc':'#1b847f',0,.13,21);
  if(k===4){
   for(let i=0;i<3;i++)pod(14*cos(i*2.1),14*sin(i*2.1),17,13,11,8,'#883aa2',0,.17,13,i);
   cord([[14,0,20],[-7,12,20],[-7,-12,20]],4,'#853594')
  }else{
   for(let i=0;i<13;i++)pod(17*cos(i*2.4),15*sin(i*2.4),15,3,3,3,i%3?'#68e0dd':'#efffff',1,0,5);
   pod(0,0,19,11,11,6,'#63f6f2',1);pod(-2,2,24,6,6,2,'#dcffff',1)
  }
 }else{
  const winged=k===1,heavy=k===5;
  for(const s of sides)for(let i=0;i<3;i++){
   const bend=u=>[u*u*s*(winged?-7:3),u*(winged?7:5),u*u*(winged?22:6),(s<0?1:0)^(winged?Number(s<0):i%2)];
   const path=[[s*8,5-i*5,0],[s*26,21-i*14,3],[s*(46-6*i),8-i*14,8],[s*(49-10*i),-15-i*9,15]];
   if(winged){
    // Folded, tapered membrane with raised veins.
    for(let a=0;a<4;a++){
     const u=(a+4*i)/12,x=48-16*u,y=28-53*u;
     cord([[s*5,2,0],[s*(x*.59),y*.78+7,2],[s*x,y,3+2*sin(a)]],v=>.15+4.7*sin(Math.PI*v),'#9957af',0,7,4,bend);
     if(!a)cord([[s*5,2,4],[s*(x*.59),y*.78+7,6],[s*x,y,6]],v=>1.1-.85*v,'#ffb364',1,7,4,bend)
    }
   }else{
    cord(path,u=>.12+(heavy?8:5)*(1-u**2),'#694371',0,10,6,bend);
    cord(path.map(([x,y,z])=>[x,y,z+(heavy?6:4)]),u=>1.22-u,'#ff9d58',1,9,4,bend);
    pod(...path[1],heavy?10:6,heavy?8:5,6,'#473151',0,.08,8,0,bend(.33))
   }
  }
  pod(0,0,4,heavy?28:17,27,14,'#482444',0,.06,14);
  for(const s of sides)for(let j=0;j<4;j++){
   const r=(heavy?17:11)-j*1.8;
   pod(s*r,20-j*13,10,(heavy?13:8)-j*.75,17-j,9,j%2?'#583864':'#92649d',0,.06,10,-s*.66)
  }
  cord([[0,29,10],[0,7,16],[0,-12,15],[0,-33,20]],u=>.1+10*sin((.05+u*.95)*Math.PI),'#493056',0,10,7);
  for(const [x,y] of [[0,10],[7,-2],[-7,-2]]){
   pod(x,y,24,6.6,6.6,4,'#642731');pod(x,y,28,5,5,4,'#ff9c27',1);pod(x-1,y+1,31,2,2,2,'#ffffbf',1)
  }
 }
 const geo=batches.map(B=>{
  const g=new T.BufferGeometry(),f=a=>new T.Float32BufferAttribute(a,3);
  const uv=[];for(let i=0;i<B.p.length;i+=3)uv.push(B.p[i]/49+B.p[i+2]/96,B.p[i+1]/63);
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(B.i);g.setAttribute('position',f(B.p));g.setAttribute('color',f(B.c));
  g.morphAttributes.position=[f(B.a),f(B.b)];g.morphTargetsRelative=true;g.computeVertexNormals();
  return g
 });
 pool.set(k,geo);return geo
}
function ichor44(c,s){
 if(!s.ink44?.length)return;
 c.save();
 for(const d of s.ink44){
  if(light06Reduced()&&d.z)continue;
  c.globalAlpha=Math.min(1,d.ttl)*(d.z?.85:.55);c.fillStyle=d.hue;
  c.beginPath();c.ellipse(d.x,d.y-d.z,d.r*(d.z?.8:1.2),d.r*(d.z?1:.56),0,0,6.29);c.fill();
  c.fillStyle='#ecfffe';c.fillRect(d.x-1,d.y-d.z-d.r*.39,1.5,.82)
 }
 c.restore()
}
// Each cached slot owns the geometry that is deformed. Rest geometry stays shared.
function anatomy44(T,pivot,kind,parts){
 const rest=parts.map(m=>m.geometry.attributes.position.array);
 const nodes=parts.map((m,i)=>{
  const b=new T.BufferGeometry(),g=m.geometry;
  b.index=g.index;b.attributes={...g.attributes,position:g.attributes.position.clone()};
  b.morphAttributes=g.morphAttributes;b.morphTargetsRelative=true;m.geometry=b;
  const a=rest[i],ids=new Uint8Array(a.length/3),weights=new Float32Array(ids.length);
  for(let j=0;j<ids.length;j++){const t=4*Math.atan2(a[j*3+1],a[j*3])/Math.PI+8;ids[j]=Math.floor(t)%8;weights[j]=t%1}
  return {a,b,ids,weights}
 });
 const heavy=kind===5,cell=[2,3,4].includes(kind),tip=cell?0x49efcc:kind===1?0xc7abff:0xffaf55;
 const mesh=new T.InstancedMesh(new T.SphereGeometry(1,10,7),new T.MeshStandardMaterial({metalness:.22,roughness:.3}),80);
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);pivot.add(mesh);
 const obj=new T.Object3D(),color=new T.Color();
 function plate(x,y,z,w,h,d,rotation,tint){
  obj.position.set(x,y,z);obj.rotation.set(.08,.09,rotation);obj.scale.set(w,h,d);
  obj.updateMatrix();mesh.setMatrixAt(mesh.count,obj.matrix);mesh.setColorAt(mesh.count++,color.setHex(tint))
 }
 let dirty=false;
 return (t,f,quiet)=>{
  if(!f){mesh.count=0;return}
  const stress=!quiet&&f.stress>0,D=f.offset;
  if(stress||dirty)for(const {a,b,ids,weights} of nodes){
   const p=b.attributes.position,out=p.array;
   if(stress)for(let k=0,j=0;k<ids.length;k++,j+=3){
    const i=ids[k],w=weights[k],d=D[i]*(1-w)+D[(i+1)%8]*w;
    out[j]=a[j]*(1+d);out[j+1]=a[j+1]*(1+d);out[j+2]=a[j+2]*(1-d*.58)
   }else out.set(a);
   p.needsUpdate=true
  }
  dirty=stress;mesh.count=0;
  const g=f.growth,hatch=Math.min(1,Math.max(0,(f.age-.62)/.44));
  for(const m of parts){m.visible=hatch>0;m.scale.setScalar((.54+g*.46)*(.7+.3*hatch))}
  if(hatch<1){
   for(const side of [-1,1]){
    const x=side*(9+26*hatch),k=1-hatch*.94;
    plate(x,0,0,16*k,31*k,18*k,side*hatch*.64,0x476778);
    for(let i=-2;i<=2;i++)plate(x+side*(7-i*i),i*10*k,13*k,10*k,8*k,5*k,i*.18,cell?0x347f80:0x8a6277)
   }
   for(let i=-2;i<=2;i++)plate(0,8*i,21,4-hatch*3,3,3,0,tip)
  }
  if(hatch>0){
   const rows=heavy?3:cell?3:2;
   for(const side of [-1,1])for(let i=0;i<rows;i++){
    let x=side*13,y=13-13*i,z=-3,angle=.8-i*.86,dist=(.44+.56*g)*hatch;
    const phase=t*(kind===1?7:3.7)+i*1.67+side*.75;
    for(let j=0;j<4;j++){
     angle+=(j===0?0:-.47)+Math.sin(phase-.9*j)*(cell?.43:.33);
     const len=(heavy?13:cell?11:12)*dist,dx=side*Math.cos(angle)*len,dy=Math.sin(angle)*len;
     const thick=(heavy?8.2:5.2)*(1-j*.14)*dist;
     plate(x+dx*.5,y+dy*.5,z,len*.75,thick,thick,side*angle,j===3?tip:cell?0x247888:0x78526d);
     x+=dx;y+=dy;z+=2;
     plate(x,y,z,thick*.69,thick*.69,thick*.7,0,j===3?0xe4fff3:j%2?tip:0x2c263e)
    }
   }
   // Abdominal plates emerge from the hatchling's ventral ridge.
   for(let i=0;i<4;i++){
    const w=(12-i*1.7)*distal(g,hatch);
    plate(Math.sin(t*4-i*.8)*i*1.6,-(22+8*i)*distal(g,hatch),10-i,w,7*hatch,5*hatch,.15*Math.sin(i+t*4),i===3?tip:cell?0x327e85:0x725557)
   }
  }
  function distal(g,h){return h*(.63+.37*g)}
  mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
 }
}

function makeBio22(T,kind){
 const root=new T.Group(),pivot=new T.Group();root.add(pivot);
 const skin=new T.MeshPhysicalMaterial({vertexColors:true,metalness:kind===5?.51:.095,roughness:kind===6?.62:.47,clearcoat:kind===6?.26:.53,clearcoatRoughness:.24,...finish42(T,"chitin")});
 const lit=new T.MeshBasicMaterial({vertexColors:true});
 const parts=tissue22(T,kind).map((g,j)=>new T.Mesh(g,j?lit:skin));
 pivot.add(...parts);const grow=kind!==6&&anatomy44(T,pivot,kind,parts);
 function update(t,hurt=false,active=false,body44,quiet=false){
  if(grow)grow(t,body44,quiet);
  const reef=kind===6,f=reef?1.25:kind===1?10:6,q=.5+.5*Math.sin(t*f);
  for(const m of parts){m.morphTargetInfluences[0]=q;m.morphTargetInfluences[1]=1-q}
  if(!reef){pivot.rotation.y=.24*Math.sin(2.9*t);pivot.rotation.x=.13*Math.sin(3.2*t);pivot.rotation.z=.08*Math.cos(2*t)}
  skin.emissive.setHex(hurt?0x8a341e:active?0x0c3641:0x100b17);
  lit.color.setScalar(.87+.22*q+(active?.24:0))
 }
 return {root,update}
}
function makeReef22(T){return makeBio22(T,6)}

let rigScene22=null,disabled22=false;
try{disabled22=vault60.getItem('nocFlat22')==='1'}catch{}
// World metres in game units. Y runs along the path, Z is height.
let still23=false;function living23(T,id){
 const world=new T.Scene(),cam=new T.PerspectiveCamera(54,1,3,5600),V=T.Vector3,pi=Math.PI;
 cam.up.set(0,0,1);
 const variant=id<11?id%2:0,k=id<11?id>>1:id-5;
 const organic=k>=6||k===3,ice=k===1||k===5;
 const [base,rim,shale,sky,fire]=[
 [0x263743,0xb37b4f,0x5b4146,0x396675,0xffb367],
 [0x18244d,0x715a91,0x242647,0x625589,0xb7a5ff],
 [0x123837,0xb9a375,0x34605b,0x548481,0x6dffe3],
 [0x452434,0xe0ad88,0x834458,0x9b666e,0xffbb98],
 [0x1b2736,0x644552,0x423244,0x7c3546,0xff5441],
 [0x21173b,0x8862ae,0x453055,0x63508f,0xffcb7d],
 [0x302441,0x904852,0x824946,0x427782,0xff9361],
 [0x22132f,0x89609e,0x583555,0x562866,0xffb850]][k];
 let seed=874+id*39;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 let bg=new T.Color(sky);world.background=bg;world.fog=new T.FogExp2(sky,.00060);
 const steel=(col,r,m,more={})=>new T.MeshStandardMaterial({color:col,roughness:r,metalness:m,...more});
 const solid=(color)=>new T.MeshBasicMaterial({color});
 const led=solid(variant?[0xff8052,0xff88c4,0x91fffa,0xeca0ff,0x5cedff][k]:fire),aqua=solid(0x95ffee),alloy=steel(rim,.28,.62),obs=steel(base,.42,.28),stone=steel(shale,.69,.07);
 let data=new Uint8Array(256*256*4);
 for(let j=0;j<256;j++)for(let i=0;i<256;i++){
 let h=100+25*Math.sin(i*.14726+Math.cos(j*.07363)*3)+18*Math.sin((j+i)*.09817)+45*rnd();
 if(k<6&&(i%128<2||j%128<2))h=9;
 const off=(i+j*256)*4;data.set([h,h,h,255],off)}
 const tex=new T.DataTexture(data,256,256);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=tex.minFilter=T.LinearFilter;tex.repeat.set(2,10);tex.needsUpdate=true;
 const floorMat=steel(base,k===1?.15:.46,k===4?.62:.26,{roughnessMap:tex,bumpMap:tex,bumpScale:1.7});
 const mesh=(geo,mat,x=0,y=0,z=0,parent=world)=>{let o=new T.Mesh(geo,mat);o.position.set(x,y,z);parent.add(o);return o};
 const deck=new T.PlaneGeometry(1760,3500,52,80),pos=deck.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);pos.setZ(i,Math.min(1,Math.abs(x)/330)*(k>5?23:5)*Math.sin(y*.024+x*.023)+rnd()*2)}
 deck.computeVertexNormals();mesh(deck,floorMat,0,620,-7);
 const buf=[],dummy=new T.Object3D(),box=new T.BoxGeometry(),gem=new T.IcosahedronGeometry(1,1),egg=new T.SphereGeometry(1,12,9);
 function inst(geo,mat,x,y,z,a,b,c,p=0,q=0,r=0){
 let e=buf.find(v=>v.geo===geo&&v.mat===mat);if(!e){e={geo,mat,ar:[]};buf.push(e)}
 dummy.position.set(x,y,z);dummy.rotation.set(p,q,r);dummy.scale.set(a,b,c);dummy.updateMatrix();e.ar.push(dummy.matrix.clone())}
 const vein=(points,r,mat,n=28)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),n,r,7,false),mat);
 const hoop=(r,s,mat,x,y,z)=>mesh(new T.TorusGeometry(r,s,7,64),mat,x,y,z);
 const width=variant?265:240;
 for(let side of [-1,1]){
 const u=side;
 for(let j=0;j<20;j++){
 const y=-670+j*145,X=u*(width+65+44*Math.sin(j*.82)),height=160+rnd()*260;
 if(k===0||k===4){
 inst(box,obs,X,y,height/2,76,96,height,.08,u*.12);
 for(let h of [8,65,height-5])inst(box,alloy,X,y,h,101,124,14,0,u*.14);
 inst(box,k===4?led:aqua,X-u*43,y-50,height*.43,10,6,height*.58);
 for(let i=0;i<4;i++)inst(box,stone,X+u*70,y+34*i,height*.35,105,29,height*.72,0,.25*u);
 }else if(k===1||k===5){
 for(let n=0;n<4;n++)inst(gem,n%2?stone:alloy,X+u*n*47,y+n*43,60,36+rnd()*44,56,height*(n+2)*.35,.2*Math.sin(j),u*.19,n);
 }else{
 for(let n=0;n<4;n++)inst(k===3||k===7?egg:gem,n%2?stone:obs,X+u*n*98,y+38*n,3,76+rnd()*58,122,height*(n+1)*.28,.1*Math.sin(j),u*.26,j*.33);
 }
 if(j%2===0){
 const ax=X-u*40;
 inst(egg,alloy,ax,y,37,23,23,45);inst(egg,led,ax-u*10,y-13,51,11,11,24);
 }
 if(k<6){
 inst(box,obs,u*167,y,-7,38,142,17,0,0,side*.06);
 inst(box,alloy,u*153,y,3,5,135,7);
 inst(box,j%4?led:aqua,u*170,y,4,2,74,3);
 }
 }
 for(let n=0;n<5;n++){
 let path=Array.from({length:42},(_,i)=>[u*(196+14*n+31*Math.sin(i*.48+n*.54)),i*70-720,14+22*Math.cos(i*.63+n)+n*6]);
 vein(path,n===0?2:6+n,n===0?led:n%2?alloy:stone,94)
 }
 for(let j=0;j<7;j++){
 const y=-250+j*330;
 if(k===3||k===2||k===7||k===0){
 let a=[[u*265,y,0],[u*271,y+38,160],[u*238,y+55,321],[u*132,y+75,445],[u*(k===3?50:4),y+90,496]];
 vein(a,k===3?33:20,alloy);
 vein(a.map(([x,y,z])=>[x-u*15,y-14,z-10]),3,led);
 }
 if(k>=6||k===3){
 for(let n=0;n<10;n++){
 let x=u*(177+50*rnd()),b=y+rnd()*150,z=rnd()*89;
 inst(egg,stone,x,b,z,16,21,25);
 inst(egg,n%4?led:aqua,x-u*8,b-9,z+7,6,8,13);
 }}
 }
 }
 const portal=new T.Group();portal.position.set(0,1160,220);world.add(portal);
 for(let i=0;i<4;i++){
 const arc=hoop(130+28*i,i%2?3:11,i%2?led:alloy,0,0,0);portal.add(arc);arc.rotation.x=pi/2;arc.rotation.y=i*.24}
 for(let i=0;i<(ice?3:5);i++){
 const r=hoop(79+i*14,1.1,i===2?led:alloy,0,120,1);if(organic){r.scale.x=.64;r.scale.y=1.42}if(k===4)r.rotation.x=i*.055
 }
 if(!organic)for(let i=0;i<24;i++){
 const a=pi*i/12;inst(box,i%6===0?aqua:alloy,106*Math.sin(a),120+106*Math.cos(a),1,3,23,3,0,0,-a)}
 // A seamless albedo tile, weathered by the local biome.
 const tile=document.createElement('canvas');tile.width=tile.height=768;
 const ink=tile.getContext('2d');ink.fillStyle='#aaaaaa';ink.fillRect(0,0,768,768);
 for(let j=0;j<2600;j++){
  const x=rnd()*768,y=rnd()*768;ink.fillStyle=j%2?'#ffffff39':'#00000035';ink.fillRect(x,y,1+rnd()*3,1+rnd()*5)
 }
 for(let j=0;j<24;j++){
  let x=j%2?768:0,y=rnd()*768,dx=x?-1:1;
  ink.beginPath();ink.moveTo(x,y);
  for(let n=0;n<9;n++){
   x+=dx*(8+rnd()*30);y+=(rnd()-.5)*76;
   if(organic)ink.quadraticCurveTo(x-24*dx,y+20,x,y);else ink.lineTo(x,y)
  }
  ink.strokeStyle='#0a001954';ink.lineWidth=organic?6:2;ink.stroke();
  ink.strokeStyle='#ffe3aa80';ink.lineWidth=.9;ink.stroke()
 }
 if(!organic&&!ice)for(let x=0;x<768;x+=384)for(let y=0;y<768;y+=384){
  ink.strokeStyle='#08081966';ink.lineWidth=3;ink.strokeRect(x+9,y+9,366,366);
  ink.strokeStyle='#feede755';ink.lineWidth=1;ink.strokeRect(x+11,y+11,362,362);
  for(let a of [23,361])for(let b of [23,361]){ink.fillStyle='#31313d';ink.beginPath();ink.arc(x+a,y+b,5,0,7);ink.fill()}
  for(let n=0;n<7;n++){ink.fillStyle='#442822';ink.fillRect(x+138+n*16,y+18,10,6)}
 }
 const pat=new T.CanvasTexture(tile);pat.wrapS=pat.wrapT=T.RepeatWrapping;pat.repeat.set(4,8);
 floorMat.map=pat;
 if(organic){
 for(let side of [-1,1])for(let j=0;j<7;j++){
  const points=Array.from({length:56},(_,n)=>[side*(117+12*j+17*Math.sin(n*.65+.25*j)+11*Math.cos(n*.41)),n*43-590,3+5*Math.sin(j+n*.47)]);
  vein(points,j%3===0?1.55:3.8,j===3?led:j%2?stone:alloy,96);
  for(let i=0;i<11;i++){
   let [x,y,z]=points[4+i*4];inst(egg,i%4?stone:alloy,x,y,z,6,17,7,.3,0,.38*Math.cos(i));
   if(i%4===0)inst(egg,led,x,y,z+5,2,5,3);
  }
 }
 }
 for(let i=0;i<13;i++){
  let y=-420+i*155;
  for(let side of [-1,1]){
   const x=side*(k===6?155:183);
   if(k===0||k===4){
    for(let n=0;n<8;n++)inst(box,n===1&&i%2===0?led:alloy,side*(131+2*n),y+7*n,4,16,2,3,0,0,side*-.56);
    if(k===4)for(let a=0;a<4;a++)inst(box,a%2?led:obs,side*119,y+10*a,4,19,5,2,0,0,-side*.45);
   }
   if(k===1||k===5){
    let q=28+25*Math.cos(i*1.3);
    for(let n=0;n<3;n++)inst(gem,n===1?alloy:stone,x+side*17*n,y+15*n,5,10+n*4,23,q+n*14,-.24,.27*side,1);
   }
   if(k===6)for(let n=0;n<5;n++)inst(gem,n%2?alloy:stone,x+side*21*n,y+22*n,-1,23,39,20+rnd()*37,0,side*.3,i);
   if(k===7)for(let n=0;n<6;n++){
    let a=i+.4*n;inst(egg,alloy,x+14*Math.cos(a),y+13*n,35+24*Math.sin(a),10,20,31,0,.4*side,n);
    inst(egg,led,x-side*9+14*Math.cos(a),y+13*n,35+24*Math.sin(a),3,6,10)
   }
   if(k===2){inst(box,alloy,x,y,24,42,83,56);inst(box,stone,x,y,60,49,90,16);inst(egg,aqua,x,y,68,11,11,10)}
  }
 }
 if(variant)for(let n=0;n<8;n++){
 let y=-230+n*240;
 for(let sign of [-1,1]){
 const x=sign*193;
 if(k===0||k===4){
   inst(box,alloy,x,y,135,23,42,291,0,sign*.14);
   inst(box,led,x-sign*6,y-22,132,6,3,232,0,sign*.14);
 }else if(k===1||k===2){
   inst(gem,alloy,x,y,82,23,37,109,.31,sign*.32,n);
   inst(gem,led,x-sign*9,y-14,105,7,22,87,.31,sign*.32,n)
 }else{
   inst(egg,stone,x,y,45,49,83,83,.3,.4,n);inst(egg,led,x-sign*21,y-29,87,11,20,38)
 }
 }}
 const pulse=new T.Group();world.add(pulse);
 if(ice)for(let n=0;n<5;n++){let o=hoop(92+n*15,n===2?2.3:1,n===2?led:alloy,0,0,0);pulse.add(o);o.rotation.set(.54+n*.45,n*.91,0)}
 if(k===3)for(let j=0;j<10;j++)for(let side of [-1,1]){
 let y=j*147-360;
 vein([[side*124,y,-4],[side*193,y,58],[side*214,y,129],[side*202,y,190],[side*116,y,233]],12,alloy,16)
 }
 // Distant skyline and an in-world lens that previews the region.
 let lens=null,retired=false;
 const litDisk=new T.MeshBasicMaterial({color:sky,side:T.DoubleSide,fog:false});
 const gate=mesh(new T.CircleGeometry(127,64),litDisk,0,0,-1,portal);gate.rotation.x=pi/2;
 const stamp=new Image();
 stamp.onload=()=>{
 if(retired)return;
 const tile=document.createElement('canvas');tile.width=tile.height=384;
 const q=tile.getContext('2d'),x=[.35,.7,.64,.5,.18,.56,.57,.57][k],y=[.29,.44,.3,.34,.48,.27,.55,.23][k],d=stamp.height*.62;
 q.drawImage(stamp,Math.max(0,Math.min(stamp.width-d,stamp.width*x-d*.5)),Math.max(0,y*stamp.height-d*.5),d,d,0,0,384,384);
 const v=q.createRadialGradient(192,192,36,192,192,193);v.addColorStop(0,'#10122112');v.addColorStop(.86,'#06092255');v.addColorStop(1,'#ffddabcf');q.fillStyle=v;q.fillRect(0,0,384,384);
 lens=new T.CanvasTexture(tile);lens.colorSpace=T.SRGBColorSpace;litDisk.map=lens;litDisk.color.set(0xcac3d7);litDisk.needsUpdate=true
 };
 const plate=worldArt21[k===6?2:k===7?5:k+6];
 if(location.protocol!=='file:'||plate.startsWith('data:'))stamp.src=plate;
 for(let n=0;n<36;n++){let x=(rnd()-.5)*3000;
 inst(organic?egg:gem,stone,x,1690+314*rnd(),60,167,134,230+630*rnd(),.23,Math.sin(n)*.32,n)}
 for(let j=0;j<44;j++){const a=j*pi/22;inst(box,j%3?alloy:led,227*Math.sin(a),1160,220+227*Math.cos(a),7,14,22,0,a,0)}
 // Batch fixed cable geometry by material to bound mobile draw calls.
 const wires=new Map();
 for(let o of world.children)if(o.geometry?.type==='TubeGeometry'){
   let b=wires.get(o.material)||[];b.push(o);wires.set(o.material,b)
 }
 for(const [mat,set] of wires){
  const xyz=[],ns=[],ix=[];
  for(const o of set){
   const geom=o.geometry,start=xyz.length/3;xyz.push(...geom.attributes.position.array);ns.push(...geom.attributes.normal.array);
   for(let j of geom.index.array)ix.push(start+j);
   world.remove(o);geom.dispose()
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('normal',new T.Float32BufferAttribute(ns,3));geo.setIndex(ix);mesh(geo,mat)
 }
 for(let group of buf){let m=new T.InstancedMesh(group.geo,group.mat,group.ar.length);group.ar.forEach((q,i)=>m.setMatrixAt(i,q));world.add(m)}
 const light=new T.HemisphereLight(0xffefde,0x9185ad,1.6);world.add(light);
 let sun=new T.DirectionalLight(0xffe2c7,2.1);sun.position.set(-500,520,550);world.add(sun);
 let beacon=new T.PointLight(fire,360000,830,2),pilot=new T.PointLight(0x62eaf1,69000,425,2);world.add(beacon,pilot);const glow42=new T.PointLight(0xff8935,0,420,2);world.add(glow42);
 let dust=new T.BufferGeometry(),pp=[];for(let i=0;i<350;i++)pp.push((rnd()-.5)*760,rnd()*1750-650,rnd()*460);
 dust.setAttribute('position',new T.Float32BufferAttribute(pp,3));let drift=new T.Points(dust,new T.PointsMaterial({size:2.6,color:fire,transparent:true,opacity:.8,depthWrite:false}));world.add(drift);
 // Integrate a moving density field over the visible section of a 3D mist volume.
 const fogMat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{samples42:{value:12},sun42:{value:new T.Color(id===4?0xff9b53:id===3?0x82dcff:fire)},phase:{value:0},haze:{value:new T.Color(sky)},tint:{value:new T.Color(fire)}},
 vertexShader:'varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',
 fragmentShader:`varying vec3 wp;uniform vec3 haze,tint,sun42;uniform float phase,samples42;
 void main(){vec3 ray=normalize(wp-cameraPosition);float len=min(800.,165./max(.10,-ray.z));float trans=1.;vec3 sum=vec3(0.);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 for(int i=0;i<16;i++){if(float(i)>=samples42)break;vec3 q=wp+ray*(float(i)+jitter)*len/samples42;vec3 p=.012*q+vec3(.14*phase,.17*phase,0.);
 float d=.55+.36*sin(p.x+sin(p.y*1.55))*cos(p.y+p.z)+.22*sin(2.7*p.z+p.x*1.9+cos(p.y*3.));
 float shaft=pow(max(0.,cos((q.x+q.z*.59+q.y*.15)*.037)),12.);
 float u=q.x+.55*q.z+.23*q.y+15.*sin(phase*.36);
 float fans=exp(-pow(abs((u-105.)*.009),2.))*(.22+.78*pow(.5+.5*cos(u*.084+.2*sin(u*.035)),4.));
 float alpha=1.-exp(-.00117*max(0.,d)*len/samples42);
 sum+=trans*alpha*(haze*1.35+tint*(shaft*.42+.09)+sun42*3.35*fans);trans*=1.-alpha;}
 gl_FragColor=vec4(sum/max(.0001,1.-trans),1.-trans);
 #include <colorspace_fragment>
 }`});
 mesh(new T.PlaneGeometry(3100,4000),fogMat,0,620,165);
 let ax=0,ay=0,approach=0,at=-1,track=0;
 function update(W,H,t,hero,scroll,boss,quiet){
 quiet=quiet||(!hero.tour&&still23);const dt=Math.min(.1,Math.max(0,t-at)),lerp=at<0||t<at?1:1-Math.exp(-dt*5.4);at=t;
 ax+=((quiet?0:hero.x/W-.5)-ax)*lerp;ay+=((quiet?0:.72-hero.y/H)-ay)*lerp;
 approach+=((boss&&!quiet?1:0)-approach)*lerp;if(quiet){ax=0;ay=0;approach=0}
 pulse.position.set(0,953,178);pulse.rotation.z=t*.32;track+=(Math.min(530,Math.max(0,scroll*.29))-track)*lerp;let dist=quiet&&!still23?0:track,pan=ax*(hero.tour?490:163),forward=dist+ay*182;
 cam.aspect=W/H;cam.fov=55-approach*3+ay*3;
 cam.position.set(pan,-553+forward,(hero.tour?300:410)+approach*38+ay*40);
 cam.lookAt(pan*.46,forward+(hero.tour?195:36),16);cam.rotateZ(-ax*.046);cam.updateProjectionMatrix();
 beacon.position.set(136*Math.sin(t*.6),354+forward,122);
 pilot.position.set((hero.x/W-.5)*310,-234+forward,100);pilot.intensity=hero.fire?103000:59000;
 const light=hero.light42;
 lightDeck42(T,cam,glow42,light?.heat||light?.shot,W,H);
 if(light?.shot&&quality42()>0)lightDeck42(T,cam,pilot,light.shot,W,H);
 else pilot.color.setHex(0x62eaf1);
 drift.position.z=Math.sin(t*.45)*46;drift.position.x=22*Math.cos(t*.51);
 portal.rotation.y=.16*Math.cos(t*.41);portal.rotation.z=.15*Math.sin(t*.66);fogMat.uniforms.samples42.value=[4,8,16][quality42()];fogMat.uniforms.phase.value=t
 }
 function dispose(){retired=true;lens?.dispose();const a=new Set();world.traverse(o=>{if(o.geometry)a.add(o.geometry);if(o.material)a.add(o.material);if(o.isInstancedMesh)o.dispose()});a.forEach(o=>o.dispose());tex.dispose();pat.dispose()}
 return {world,cam,update,dispose}
}

function scenery23(ctx,W,H,time,hero,id,scroll,boss){
 if(disabled22||noGL22)return false;
 try{return (rigScene22??=engine22()).terrain(ctx,W,H,time,hero,id,scroll,boss)}catch(e){console.warn('Terrain 23',e);noGL22=true;return false}
}

// Combat taxonomy. Clinical subjects are narrative contexts, never prescriptions.
const fauna51=window.fauna51=[
 ['AXIL·MELLIS','Остеосинтез предплечья','Подмышечный доступ',0,'#87eed5'],
 ['SCALENE·TIGRIS','Артроскопия плеча','Межлестничный доступ',1,'#ffad4e'],
 ['MEDIAN·ORCA','Декомпрессия нерва','Срединный нерв',2,'#b2acff'],
 ['ECHO·TIGRIS','Боль после травмы','Оценка сенситизации',1,'#ff80ae'],
 ['PENG·MELLIS','Эндопротезирование бедра','PENG',0,'#ff8448'],
 ['CANAL·TIGRIS','Эндопротезирование колена','Приводящий канал',1,'#97f2c8'],
 ['ESP·ORCA','Торакотомия','ESP',2,'#57e6ff'],
 ['TAP·MELLIS','Разрез брюшной стенки','TAP',0,'#caaaff'],
 ['ALERT·ORCA','После вмешательства','Риски регионарной анестезии',2,'#ff6260'],
 ['GAP·MELLIS','Хирургия кисти','Локтевой нерв',0,'#d7f863'],
 ['PARADOX·CHIMERA','Длительная боль','Повторная оценка',2,'#fff394']
].map(([name,caseName,block,family,color])=>({name,caseName,block,family,color}));

// Profiles of NOCICEPTOR guardians. All dimensions in arena units.

// Two tileable, deterministic surface maps shared by the whole campaign.
// RGB carries micro-albedo and height. Mipmaps filter the grain on narrow screens.
const hides53=[];
function hide53(T,aquatic){
 const id=+aquatic;if(hides53[id])return hides53[id];
 const N=128,texels=new Uint8Array(N*N*4),tau=2*Math.PI;
 let z=398;
 function rand(){return (z=z*48271%2147483647)/2147483647}
 const field=Float32Array.from({length:128*16},rand);
 function strand(x,y){
 const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;
 const j=(b&15)*128,k=((b+1)&15)*128,f=a&127,g=(a+1)&127;
 return (field[j+f]*(1-u)+field[j+g]*u)*(1-v)+(field[k+f]*(1-u)+field[k+g]*u)*v
 }
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 const p=(y*N+x)*4;
 const u=x+2.7*Math.sin(tau*y/N*2)+1.15*Math.cos(tau*(x+y)/N);
 const wave=1-Math.abs(Math.cos((x/8+Math.sin(y*tau/8)*.13)*Math.PI)*Math.sin(y*Math.PI/8));
 const H=aquatic?.72+.15*wave+.13*rand():.32+.4*strand(u,y/8)+.19*strand(u/2,y/16)+.09*rand();
 texels[p]=texels[p+1]=texels[p+2]=Math.round(H*255);texels[p+3]=255;
 }
 const map=new T.DataTexture(texels,N,N,T.RGBAFormat);map.wrapS=map.wrapT=T.RepeatWrapping;
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
 return hides53[id]=map
}
function predator52(T,m){
 const root=new T.Group(),info=fauna51[m],pi=Math.PI,V=T.Vector3;
 let family=-1,parts,open=0,was=-1,stage=0;
 const skin=new T.MeshStandardMaterial({vertexColors:true,metalness:.09,roughness:.62,side:T.DoubleSide});
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.43,roughness:.29,side:T.DoubleSide});
 const fire=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const colors=new Map(),iris=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const identities=[
 [0x373942,0xe7dfc8,0x526978,0x78ffc5,1.05,.94],
 [0xd77626,0xf7d992,0x574f47,0xffac34,1,1.04],
 [0x122539,0xe1f0ff,0x4e6582,0xbba8ff,1,1],
 [0xc5c7c0,0xf4faf9,0x705886,0xfc7fff,1.08,1.02],
 [0x7a3423,0xcc824c,0x8d5738,0xff5e29,1.13,.95],
 [0x343036,0xcc9345,0x496174,0x83ffe8,.95,1.1],
 [0x075365,0xd4ffff,0x277c94,0x78fcff,1.08,.91],
 [0x34334b,0xb29ed8,0x6f6891,0xbfa5ff,1,1.11],
 [0x320f20,0xeb6358,0xa24631,0xff6d45,1.07,1.04],
 [0x495b68,0xdbf3ff,0x8398ab,0xd3ff47,.96,1.05],
 [0x34243b,0xe8c177,0xb5823e,0xffef86,1.06,1.06]
 ];
 const [base,ivory,steel,eye53,wide,tall]=identities[m];
 function build(f){
 root.traverse(o=>o.geometry?.dispose());root.clear();
 const marine=f===2,tiger=f===1;
 const ink=0x0d1320,shadow=0x182134,cream=ivory;
 skin.map=skin.bumpMap=hide53(T,marine);skin.bumpScale=marine?.39:.61;skin.color.setScalar(marine?1.08:1.37);
 skin.roughness=marine?.27:.66;
 let seed=m*20+74;
 function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 const groups=new Map();
 function joint(host,x,y,z){let g=new T.Group();host.add(g);g.position.set(x,y,z);groups.set(g,new Map());return g}
 const head=joint(root,0,0,0),jaw=joint(head,0,-20,6),arms=[],spines=joint(head,0,0,0);
 const eyes=joint(head,0,1,0);eyes.name='iris53';
 parts={head,jaw,arms,spines,eyes};
 head.scale.set(wide,tall,1);
 let dest=head;
 // Swept elliptical cross-sections. Consecutive rings share the same tangent frame.
 function sweep(mat,col,P,n=9,variation){
 const map=groups.get(dest);
 if(!map.has(mat))map.set(mat,{vert:[],rgb:[],idx:[]});
 let {vert,rgb,idx}=map.get(mat),start=vert.length/3,u,v=new V(),normal=new V(),B=new V();
 for(let j=0;j<P.length;j++){
 const [x,y,z,a,b=a]=P[j];
 normal.fromArray(P[Math.min(P.length-1,j+1)]).sub(B.fromArray(P[Math.max(0,j-1)])).normalize();
 if(!u)u=Math.abs(normal.x)<.87?new V(1,0,0):new V(0,1,0);
 u.addScaledVector(normal,-normal.dot(u)).normalize();v.crossVectors(u,normal).normalize();
 for(let i=0;i<n;i++){
 const t=i*2*pi/n,c=Math.cos(t),d=Math.sin(t),q=a*d,r=b*c;
 const X=x+u.x*q+v.x*r,Y=y+u.y*q+v.y*r,Z=z+u.z*q+v.z*r;
 vert.push(X,Y,Z);
 const C=variation?variation(X,Y,Z,j):col;
 if(!colors.has(C))colors.set(C,new T.Color(C));
 const color=colors.get(C),L=mat===fire?1:mat===skin&&!marine?.74+.39*rnd():.9+.16*rnd();
 rgb.push(color.r*L,color.g*L,color.b*L);
 if(j){let k=start+j*n+i,h=start+j*n+(i+1)%n;idx.push(k-n,h-n,h,k-n,h,k)}
 }
 }
 }
 function oval(mat,C,x,y,z,a,b,c,angle=0,n=10){
 let P=[];
 for(let i=-4;i<=4;i++){let w=Math.cos(i*pi/8),j=Math.sin(i*pi/8)*b;
 P.push([x-j*Math.sin(angle),y+j*Math.cos(angle),z,a*w,c*w])}
 sweep(mat,C,P,n)
 }
 function lamp(x,y,z,r){
 oval(metal,ink,x,y,z,r*1.15,r*1.15,4);
 for(let j=0;j<12;j++){
 let a=j*pi/6;
 oval(metal,j%3?steel:ivory,x+r*Math.cos(a),y+r*Math.sin(a),z+2,r*.21,r*.29,2,a,5)
 }
 oval(fire,0x9bffff,x,y,z+3,r*.81,r*.81,2);
 oval(metal,ink,x,y,z+4,r*.67,r*.67,3);
 oval(fire,0xffffff,x,y,z+6,r*.46,r*.46,2)
 }
 const profile=marine?[
 [-35,0,0,31],[-32,19,12,31],[-26,34,22,28],[-13,43,33,21],[2,45,39,12],[18,41,43,6],[36,34,38,-3],[50,25,28,-12],[59,12,16,-23],[61,0,0,-26]]:
 [[-35,0,0,28],[-30,21,15,24],[-23,32,24,19],[-12,43,34,9],[0,47,35,2],[13,49,36,2],[25,46,35,0],[37,39,30,-2],[47,26,23,-4],[51,14,16,-5],[53,0,0,-6]];
 sweep(skin,base,profile.map(([y,a,b,z])=>[0,y,z,a,b]),48,(x,y,z)=>!f&&y>19+6*Math.cos(x*.085)?ivory:tiger&&Math.sin(Math.abs(x)*.43+y*.13)>.57&&y>10?(m===5?ivory:ink):base);
 if(marine){
 sweep(skin,base,[[0,34,-19,12,23],[0,56,-26,10,20],[0,m===8?59:77,-34,6,12],[0,m===8?70:89,-48,0,0]],16);
 oval(skin,ink,0,-14,25,41,17,29,0,24)
 }else{
 sweep(skin,base,[[0,16,24,12,9],[0,2,37,10,10],[0,-13,48,15,10],[0,-22,48,8,6]],16);
 sweep(skin,ink,[[0,-21,56,1,1],[0,-16,57,9,5],[0,-12,57,12,6],[0,-10,56,6,2],[0,-9,55,0]],16);
 }
 dest=jaw;
 oval(skin,ink,0,-10,21,marine?34:24,17,23,0,20);
 oval(skin,0x6f2632,0,-12,32,marine?31:18,11,17);
 oval(skin,0xb05757,0,-17,39,marine?24:14,6,10);
 sweep(skin,cream,[[0,-33,26,0],[0,-29,26,13,14],[0,-23,25,marine?32:23,20],[0,-20,25,marine?33:21,21],[0,-18,25,9,9]],18);
 for(let s of [-1,1]){
 dest=head;
 const ex=s*(marine?31:21),ez=marine?40:37;
 if(tiger){
 for(let j=0;j<3;j++){
 let x=8+9*j;
 sweep(skin,m===5?ivory:ink,[[s*(x+2),15+j*2,38-3*j,0],[s*x,27-j*2,36-3*j,2.5,4],[s*(x+3),36,28-3*j,2.9,3],[s*(x-2),46-j*2,18-j*3,0]],8)
 }
 }
 if(marine){
 oval(skin,cream,s*24,24,36,m===6?10:7,15,8,-s*.68);
 // Segmented gill shields under the orca's sensor fins.
 for(let j=0;j<5;j++){
 const a=31+j*2;
 sweep(skin,j%2?steel:base,[[s*(a-8),31-3*j,27,1],[s*a,21-3*j,29,4,5],[s*(a+7),15-3*j,24,0]],6)
 }
 if(m===6||m===10)for(let j=0;j<3;j++){
 sweep(skin,ivory,[[s*27,39-j*8,-8,9],[s*49,60-11*j,-8,6],[s*(61+9*j),68-11*j,-16,0]]);
 }
 if(m===8)for(let j=0;j<4;j++){
 let x=s*(12+j*9);
 sweep(metal,steel,[[x,26,18,9],[x,46-j*4,19,5],[x*1.25,75-j*6,16,0]]);
 }
 
 }else{
 sweep(skin,base,[[s*29,24,-3,16,13],[s*38,39,-6,15,11],[s*43,tiger?57:46,-10,7,7],[s*43,tiger?60:49,-11,0]],14);
 oval(skin,0x352328,s*39,42,3,7,tiger?11:6,4,-s*.42);
 // Cheek tufts and guarding vibrissae above the mouth.
 for(let j=0;j<12;j++){
 let h=19-j*3.4,a=36+6*rnd(),l=6+rnd()*8;
 sweep(skin,tiger&&j%4===2?ink:j>6?ivory:base,[[s*28,h,15,9,7],[s*a,h-6,19,6,5],[s*(a+l),h-12-rnd()*9,20,0]],7)
 }
 // Directional guard hairs sweep outward from the cheekbone.
 for(let j=0;j<42;j++){
 const x=29+13*rnd(),y=16-42*rnd(),z=24+5*rnd(),l=(m===3||m===7?26:14)+rnd()*9;
 const tint=tiger&&j%3===0?ink:j%2||y<-9?ivory:base;
 sweep(skin,tint,[[s*x,y,z,1.8],[s*(x+l*.6),y-6,z+2,1.14],[s*(x+l),y-l*.82,z-4,0]],3)
 }
 if(m===4||m===10){
 sweep(skin,0xf7e3b6,[[s*19,-30,30,7],[s*32,-35,47,6],[s*41,-26,53,4],[s*41,-11,51,0]],10)
 }
 if(m===9||m===1||m===10){
 let h=m===1?57:80;
 sweep(metal,steel,[[s*21,28,15,12],[s*25,44,16,8],[s*35,h-11,12,4],[s*32,h,1,0]],10);
 sweep(fire,0x9cfaff,[[s*21,30,26,0],[s*27,44,24,1.4],[s*35,h-11,16,0]],6)
 }
 if(m===7)for(let j=0;j<3;j++){
 sweep(metal,j%2?shadow:steel,[[s*34,0,0,10],[s*48,29-j*8,0,11],[s*(73-j*6),43-j*8,3,0]],8)
 }
 oval(skin,cream,s*12,-21,45,15,11,11,s*.12,14);
 for(let j=0;j<5;j++){
 let x=9+2.8*j,y=-18-j;
 oval(skin,ink,s*x,y,55,1,1,1,0,6);
 sweep(skin,ivory,[[s*x,y,55,.44],[s*(x+13),y+3-j,57,.33],[s*(48+j*3),y+2-j*3,54,0]],5)
 }
 for(let j=0;j<6;j++){
 let y=rnd()*4;
 sweep(skin,base,[[s*(6+j*3),13+y,30,3],[s*(13+j*3),16+y,34,2],[s*(22+j*3),20+y,37,0]],6)
 }
 }
 oval(metal,ink,ex,1,ez,marine?9:14,6,6,s*.31);
 dest=eyes;
 // Convex iris fan with a dark limbus, slit pupil and two corneal highlights.
 const radial=new T.Color(eye53);
 const width=marine?7.6:9.3;
 const I={vert:[],idx:[],rgb:[]},ringCount=26;
 for(let j=0;j<=5;j++){
 const radius=[0,.33,.41,.6,.85,1][j],dx=j<2?(tiger?.18:marine?.35:.23):radius,dy=j<2?(marine?.53:.83):Math.min(1,.84+radius*.16);
 for(let n=0;n<ringCount;n++){
 const a=n*2*pi/ringCount,X=Math.cos(a)*width*(j?dx:0),Y=Math.sin(a)*5.3*(j?dy:0),L=[0,0,1.43,.87,.62,.07][j]*(.69+rnd()*.66);
 I.vert.push(ex+X,.27*s*X+Y,ez+9-radius*radius*3);
 I.rgb.push(radial.r*L+.002,radial.g*L+.005,radial.b*L+.008);
 if(j){const k=j*ringCount+n,h=j*ringCount+(n+1)%ringCount;I.idx.push(k-ringCount,h-ringCount,h,k-ringCount,h,k)}
 }
 }
 const parent=groups.get(dest);
 if(parent.has(iris)){
 const data=parent.get(iris),offset=data.vert.length/3;
 data.vert.push(...I.vert);data.rgb.push(...I.rgb);data.idx.push(...I.idx.map(x=>x+offset))
 }else parent.set(iris,I);
 oval(iris,0xffffff,ex-2.2,1.6,ez+9,1.42,1.12,.6,0,6);
 oval(iris,0xe5fdff,ex+2.4,-1.9,ez+9,.61,.61,.51,0,5);
 dest=head;
 sweep(metal,steel,[[s*7,4,ez+1,0],[s*17,9,ez+2,4,5],[s*32,14,ez,5,6],[s*46,23,20,0]]);
 for(let j=0;j<(marine?5:3);j++){
 let x=s*(4+j*5.5),z=(marine?54:56)-j*1.3,y=marine?-25:-27,l=!marine&&j===2?(m===5?39:tiger?26:17):8;
 sweep(skin,ivory,[[x,y+2,z-4,l>10?5:3],[x,y-5,z-2,l>10?4:2],[x*.96,y-l,z-4,0]],10);
 dest=jaw;
 sweep(skin,ivory,[[x,-22,z-12,3],[x,-17,z-11,2],[x*.93,-11+(j%2)*3,z-13,0]]);
 dest=head;
 }
 for(let j=0;j<3;j++){
 let y=7-10*j,x=42-j*2;
 sweep(metal,j===1?shadow:steel,[[s*(x-5),y-18,30,0],[s*x,y-5,28,5,6],[s*(x+1),y+6,21,4,5],[s*(x+2),y+13,16,0]]);
 sweep(fire,0x99eaf9,[[s*(x-3),y-12,35,0],[s*x,y-4,34,1.15],[s*(x+2),y+6,26,0]],5)
 }
 dest=spines;
 for(let j=0;j<3+m%3;j++){
 let x=25+j*10,y=29-j*3;
 sweep(metal,j%2?shadow:steel,[[s*x,y-14,-19,12,16],[s*(x+5),y+3,-17,10,11],[s*(x+11),y+21,-23,5,6],[s*(x+18),y+28+6*Math.sin(m+j),-35,0]]);
 sweep(fire,0x93ccde,[[s*x,y-5,-5,1],[s*(x+6),y+8,-7,1.3],[s*(x+11),y+21,-16,0]],6)
 }
 dest=joint(root,s*40,9,-15);arms.push(dest);
 sweep(skin,base,[[0,0,0,14,13],[s*16,3,0,22,23],[s*32,-8,4,21,22],[s*42,-23,14,19,21],[s*43,-37,18,9,12],[s*43,-39,18,0]],16);
 if(marine){
 sweep(skin,base,[[s*32,-10,2,13,13],[s*51,-29,6,16,9],[s*68,-49,-6,12,8],[s*75,-64,-27,0]],16);
 sweep(skin,cream,[[s*35,-16,14,5],[s*47,-30,15,7,5],[s*66,-52,3,0]])
 }else for(let j=-1;j<=1;j++){
 let x=s*(42+j*11),y=-33+Math.abs(j)*4;
 oval(skin,base,x,y,25,8,13,10,-j*s*.15);
 sweep(skin,ivory,[[x,y-3,26,5],[x,y-12,32,4],[x-j*s,y-19,33,2.5],[x-j*s*3,y-(tiger?32:25),28,0]],9)
 }
 for(let j=0;j<3;j++){
 let x=s*(25+j*10);
 sweep(fire,0xadfafa,[[x,-5,22,0],[x+s*1,2,23,1.2],[x+s*5,15,17,1.1],[x+s*10,20,8,0]],5);
 sweep(metal,steel,[[x,-15,13,2],[x,1,14,10,9],[x+s*4,16,8,9,9],[x+s*13,24,1,0]])
 }
 lamp(s*41,-17,32,13);
 }
 dest=head;lamp(0,27,marine?44:35,10);
 for(const [group,map] of groups)for(const [material,d] of map){
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(d.vert,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(d.rgb,3));
 if(material===skin){
 const uv=[];
 for(let j=0;j<d.vert.length;j+=3){
 const x=d.vert[j],y=d.vert[j+1],z=d.vert[j+2];
 const curve=marine?.06*y:x*Math.sin(y*.055)*.17;
 uv.push((x+.34*z+curve)/80,(y+.36*z)/69)
 }
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 }
 geo.setIndex(d.idx);geo.computeVertexNormals();
 group.add(new T.Mesh(geo,material))
 }
 }
 function update(t,phase=0,hurt=false,active=false,limbs){
 const f=m===10?phase:info.family;
 if(family!==f){
 build(f);family=f;stage=phase;
 parts.mods55=[];
 for(let j=0;j<3;j++){
 const frame=new T.Group();root.add(frame);parts.mods55.push(frame);
 const shell=(geo,x,y,z,mat=metal,col=steel)=>{
 const rgb=new T.Color(col),arr=new Float32Array(geo.attributes.position.count*3);
 for(let i=0;i<arr.length;i+=3)rgb.toArray(arr,i);
 geo.setAttribute('color',new T.BufferAttribute(arr,3));const o=new T.Mesh(geo,mat);
 o.position.set(x,y,z);frame.add(o);return o};
 if(j===2){
 frame.position.set(0,-40,39);
 for(let n=-1;n<=1;n++){
 const plate=shell(new T.DodecahedronGeometry(16,0),n*18,6*Math.abs(n),0);
 plate.scale.set(1,.77,.6);plate.rotation.z=.34*n;
 shell(new T.BoxGeometry(12,2,2),18*n,6*Math.abs(n),9,fire,0xaaffff).rotation.z=.34*n
 }
 }else{
 const sign=j?1:-1;frame.position.set(sign*72,31,12);
 shell(new T.BoxGeometry(38,9,15),-sign*16,-5,-2).rotation.z=sign*.4;
 shell(new T.CylinderGeometry(14,10,30,8),0,0,2).rotation.x=.42;
 for(let n=-1;n<=1;n++){
 shell(new T.CylinderGeometry(3.6,4,22,8),n*8,-14,10,metal,0x293d54).rotation.x=-.28;
 shell(new T.CylinderGeometry(4,4,3,8),n*8,-24,13,fire,0xffc86e).rotation.x=-.28
 }
 }
 }
 }
 const mutation=limbs?.[0]?.mut55||0;
 parts.mods55.forEach((o,i)=>{o.visible=!!limbs?.[0]?.shell55?.[i]?.hp;o.rotation.z=i===2?0:.12*Math.sin(t*2+i)})
 
 const dt=was<0||t<was?1:Math.min(.25,t-was);was=t;
 const pulse=Math.sin(3*t),stride=Math.sin((f===1?5:2.8)*t);
 open+=((active?1:0)-open)*Math.min(1,dt*12);stage+=(phase-stage)*(dt===0?1:Math.min(1,dt*4));
 root.rotation.set(.11+.035*pulse,.09*Math.sin(1.8*t),stride*(f===2?.1:.031));
 parts.head.rotation.set(-.07*open,.05*stride,-.03*stride);
 parts.head.position.y=1.3*pulse-3*open;
 const focus=Math.sin(t*(.8+.04*m)+m),lapse=(t+m*.68)%(3.4+.23*(m%5));
 const lid=1-.97*Math.pow(Math.max(0,1-Math.abs(lapse-1.6)/.127),1.3)*(1-open);
 parts.eyes.scale.y=lid*(1-.14*open);parts.eyes.position.x=(1-open)*1.3*Math.tanh(focus*5);
 parts.eyes.position.y=.9+.32*pulse-.95*open;
 parts.head.rotation.y+=.045*focus*(1-open);
 parts.spines.rotation.x=-open*.26-.06*pulse;
 parts.spines.rotation.z=.035*Math.sin(t*2.6+m);
 parts.jaw.rotation.x=.13+.43*open+.07*pulse;
 parts.jaw.position.y=-20-open*3;
 parts.spines.scale.set(1+.05*stage+.12*mutation,1+mutation*.28+open*.1+.025*pulse,1);
 parts.jaw.scale.setScalar(mutation>=2?1.20+.08*Math.sin(t*4):1);
 parts.eyes.scale.x=mutation===3?1.27:1;
 parts.arms.forEach((arm,i)=>{
 const s=i?1:-1;
 const slot=limbs?.[i],grow=1-Math.min(1,(slot?.growth||0)/.65);
 arm.visible=slot?.hp!==0;
 arm.scale.setScalar((.16+.84*grow*grow*(3-2*grow))*(1+.016*pulse));
 arm.position.z=-15+(slot?.flash>0?-6:0)+Math.sin(t*3.1+m+s)*3;
 arm.rotation.set(.18*stride*s-.25*open,-s*.18*open+s*.09*pulse,(f===2?.24:.16)*stride+s*.135*open);
 arm.position.y=8+s*stride*(f===1?6:3)-5*open;
 });
 skin.emissive.setHex(hurt?0xee6633:[0x0c0907,0x210912,0x291343,0x551707][Math.min(3,mutation)]);
 metal.emissive.setHex(hurt?0xff8745:0x101b2b);
 fire.color.set(active?'#ff6339':hurt?'#ffffff':root.userData.gene43?.color||info.color).multiplyScalar(1.5+.22*pulse)
 }
 return {root,update}
}
function pack51(T,m,k,big){
 if(big)return predator52(T,m);

 const o=fauna51[m],root=new T.Group(),stamp=new T.Object3D(),sets=[],pi=Math.PI;
 const mesh=new T.SphereGeometry(1,big?20:10,big?14:7),shard=new T.ConeGeometry(1,1,6),round=new T.TorusGeometry(1,.1,4,16);
 const shell=new T.MeshStandardMaterial({color:0x203042,roughness:.38,metalness:.55,emissive:0x0c1823});
 const fur=new T.MeshStandardMaterial({color:0xf0e7cb,roughness:.48,metalness:.34,emissive:0x211a11});
 const coat=new T.MeshStandardMaterial({color:0xca691d,roughness:.39,metalness:.33,emissive:0x411809});
 const glow=new T.MeshBasicMaterial({color:o.color});
 function batch(g,material,max=30){
 const obj=new T.InstancedMesh(g,material,max);root.add(obj);sets.push(obj);obj.frustumCulled=false;obj.instanceMatrix.setUsage(T.DynamicDrawUsage);
 return (x,y,z,a,b,c,rz=0,rx=0,ry=0)=>{
 stamp.position.set(x,y,z);stamp.rotation.set(rx,ry,rz,'ZXY');stamp.scale.set(a,b,c);stamp.updateMatrix();obj.setMatrixAt(obj.count++,stamp.matrix)
 }}
 // Keel-cut ceramic plates taper toward an offset mandible.
 const keel=new T.BufferGeometry();
 const vertices=[-.74,.91,.1,.54,1,.04,1,.16,0,.25,-1,.06,-.87,-.2,.1,-.24,.34,.92,-.2,.2,-.34];
 keel.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 keel.setIndex([0,5,1,1,5,2,2,5,3,3,5,4,4,5,0,0,1,6,1,2,6,2,3,6,3,4,6,4,0,6]);keel.computeVertexNormals();
 const alloy=new T.MeshStandardMaterial({color:0x435468,roughness:.28,metalness:.58,flatShading:true,side:T.DoubleSide,emissive:0x111929});
 const plating=batch(keel,alloy,24);
 const dark=batch(mesh,shell,48),white=batch(mesh,fur),gold=batch(mesh,coat),lit=batch(mesh,glow,48),fang=batch(shard,fur),blade=batch(shard,shell),lamp=batch(round,glow,10);
 let last=0,shown=0;
 function update(t,phase=0,hurt=false,active=false,limbs){
 const f=big?(m===10?phase:o.family):(o.family+[0,2,1,0,2,1][k])%3;
 const tiger=f===1,orca=f===2;
 const body=tiger?gold:dark,pulse=Math.sin(t*4),swing=Math.sin(t*(tiger?6:3.3)),snap=active?1:0;
 if(t<last||!last)shown=phase;shown+=(phase-shown)*Math.min(1,(t-last)*3);last=t;
 const p=shown;
 root.rotation.set(.13+.04*pulse,.14*Math.sin(t*1.7),swing*(orca?.096:.04));
 const scale=big?1:.422;root.scale.set(scale,scale*(1+.016*pulse),scale);
 shell.emissive.setHex(hurt?0xff8855:0x0e1924);fur.emissive.setHex(hurt?0xffa25c:0x251d14);coat.emissive.setHex(hurt?0xffac45:0x50220a);
 glow.color.set(active?'#ff6540':hurt?'#ffffff':root.userData.gene43?.color||o.color);
 for(const g of sets)g.count=0;
 // Skull, dorsal ridge and hinged lower jaw
 const W=orca?43:tiger?49:55;
 body(0,3,1,W,orca?63:50,34);
 if(orca){
 blade(0,57,-6,15,57,9,-.27,-.34);
 white(0,-31,11,37,21,28);dark(0,-18,18,40,26,26);
 }else if(!tiger){
 white(0,26,6,54,34,32);dark(0,8,17,50,31,28);
 white(0,30,28,19,26,10);dark(0,25,38,5,19,3)
 }else{
 gold(0,5,10,51,45,34);
 for(let j=0;j<4;j++)blade(0,43-j*9,32+j*3,13-j,15,5,pi);
 }
 dark(0,-34-snap*6,18,orca?34:26,20,24);
 white(0,-43-snap*6,29,23,10,13);
 for(const side of [-1,1]){
 const sign=side, intact=limbs?.[side===-1?0:1]?.hp!==0;
 const lean=(.38+swing*.15)*side;
 if(!orca){
 body(side*38,39,1,15,19,14,-side*.6);dark(side*38,40,13,10,12,6);
 if(tiger){
 for(let j=0;j<4;j++){
 blade(side*(29+j*4),26-j*10,39-j*2,6,33-j*3,5,side*1.16);
 white(side*(31+j*3),-15-j*5,18-j*2,12,21-j,8,side*.55)
 }
 }
 white(side*12,-23,41,16,12,10,side*.29);
 for(let j=0;j<3;j++)dark(side*(10+j*4),-19-j*2,51,1.35,1.35,1);
 fang(side*16,-39,42,6,tiger?37+6*p:18,6,pi+side*.09);
 }else{
 white(side*26,14,27,8,22,7,side*.58);
 for(let j=0;j<4;j++)fang(side*(4+j*7),-40+j*1.5,39,3.8,9,4,pi+side*.16)
 }
 // Visor and luminous pupils
 const eyeX=orca?29:21;
 dark(side*eyeX,1,43,15,7,5,lean);
 lit(side*eyeX,1,48,10,active?5:3.4,3,lean);
 dark(side*eyeX,1,51,1.7,3.1,1);
 white(side*(eyeX-3),3,51,1.6,1.6,1);
 // Armoured brow, layered jaws and a split luminous sensory spine.
 const q=side;
 if(!orca){
 plating(q*22,13,44,18,6,6,q*.46);
 if(big)for(let j=0;j<2;j++)blade(q*(39+5*j),-8-7*j,36,3,31,3,q*(1.18+.22*j));
 }
 const w=orca?35:43;
 for(let j=0;j<(big?3:2);j++){
 const px=q*(w-1-j*3+snap*3),py=1-12*j;
 plating(px,py,34-j,orca?8:10,13,7,-q*.39);
 lit(px,py+2,41-j,1.3,5.6,1.3,-q*.39);
 }
 if(big||tiger){
 const jaw=q*(29+snap*4);
 plating(jaw,-29,37,7,15,7,-q*.5);
 fang(jaw,-46-snap*2,37,5,23+p*4,5,pi-q*.61);
 lit(q*22,-52,38,1.1,5,1,q*.6);
 }
 if(orca){plating(q*23,49,4,6,26,10,-q*.45);lit(q*29,54,15,1.1,14,1,-q*.45)}
 if(big){
 const a=side*(.58+p*.07);blade(side*35,46,6,7,56+11*p,7,-a);
 lit(side*40,51,14,1.3,15+p*6,1,-a)
 }
 if(!intact){lit(side*49,-6,1,4,9,4);continue}
 const x=side*(big?81:68),y=-8+side*swing*(tiger?10:5)-8*snap;
 body(side*56,8,-12,25,23,20,side*.45);
 body(x,y,-6,orca?16:20,27+p*2,20,-side*.19);
 if(orca){
 blade(side*85,y-10,-5,24,76,14,side*2.26);
 white(side*93,y-18,8,9,29,5,side*.84);
 }else{
 for(let j=-1;j<2;j++){
 const u=x+7*j;
 body(u,y-12,8,7,11,8);
 fang(u,y-25-snap*7,10,5,19+(tiger?11:0)+p*5,5,pi+j*.12)
 }}
 if(big||k===5){
 for(let j=0;j<3;j++){
 const A=q*(.9+j*.63);plating(x+Math.sin(A)*20,y-Math.cos(A)*19,7,7.6,11,10,A)
 }
 dark(x,y,11,16,16,7);lamp(x,y,19,13,13,3);
 lit(x,y,20,6+p,6+p,3);
 }
 for(let j=0;j<(big?3:1);j++){
 const vx=side*(53+11*j),vy=31-5*j+6*p;
 blade(vx,vy,-5,10,38+p*9,13,-side*(.35+j*.28));
 lit(vx,vy,6,1.4,12+p*2,2,-side*(.35+j*.28));
 }
 if(big){
 for(let j=0;j<=m%4;j++){
 const a=side*(.24+j*.32);
 fang(Math.sin(a)*(58+5*p),Math.cos(a)*(51+5*p),-3,5,18+9*p,6,-a);
 }
 }else if(k===1||k===4){blade(side*56,44,-11,19,66,11,-side*.89)}
 }
 if(!orca){dark(0,-14,51,12,7,7);plating(0,7,45,6,16,7);blade(0,-29,52,7,18,3,pi)}
 if(big){for(const q of [-1,1]){plating(q*8,-44-snap*6,33,8,9,9,-q*.23);lit(q*8,-45-snap*6,42,1,6,1,-q*.23)}}
 if(big){
 const spin=.41*Math.sin(t)+m;
 dark(0,28,41,12,12,6);lamp(0,28,49,10,10,4);lit(0,28,50,4+p,4+p,2);
 for(let j=0;j<3;j++){const a=spin+j*pi*2/3;lit(Math.cos(a)*14,28+Math.sin(a)*14,48,1.6,1.6,2)}
 }
 for(const g of sets)g.instanceMatrix.needsUpdate=true
 }
 return {root,update}
}
function flatFauna51(c,e,s,boss){
 const o=fauna51[s.mission],k=({drone:1,guard:5,bulwark:5,charger:5,phantom:1,skirmisher:1,jammer:4,relay:2,leech:3,mine:4,suppressor:3,mirror:2})[e.type]??0;
 const f=boss?(s.mission===10?e.phase:o.family):(o.family+[0,2,1,0,2,1][k])%3,sz=boss?(s.previewInfo42?1.42:1):e.r/58;
 c.save();c.translate(e.x,e.y);c.scale(sz,sz);c.rotate(Math.sin(s.t*4+e.x)*.058);
 function oval(x,y,w,h,a,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,7);c.fill()}
 function tri(x,y,w,h,color){c.fillStyle=color;c.beginPath();c.moveTo(x-w,y);c.lineTo(x+w,y);c.lineTo(x,y+h);c.fill()}
 const shade=c.createRadialGradient(-14,12,2,0,0,60);shade.addColorStop(0,['#637285','#ffae36','#3e5974'][f]);shade.addColorStop(1,'#0a1328');
 oval(0,0,53,54,0,shade);
 for(const a of [-1,1]){
 if(!boss||e.limbs43?.[a<0?0:1]?.hp!==0){oval(77*a,5,22,32,-a*.5,shade);oval(81*a,8,10,10,0,o.color);for(let j=-1;j<=1;j++)tri(78*a+j*10,27,5,19,'#edf2d7')}
 if(f===2)oval(a*27,-13,9,22,-a*.58,'#f4ffff');
 else{tri(a*33,-29,16,-33,shade);oval(12*a,23,16,12,.12*a,'#e1dfb9');tri(a*14,31,6,f===1?23:14,'white')}
 if(!f)oval(a*17,-28,31,11,.24*a,'#e7e7dc');
 if(f===1)for(let j=0;j<3;j++)tri(a*(10+j*10),-40+j*7,6,22,'#172236');
 oval(22*a,2,15,8,-.24*a,'#060912');oval(22*a,2,10,4,-.24*a,e.flash>0?'white':o.color)
 }
 if(!boss){c.fillStyle=e.telegraph>0?'#ff7931':o.color;c.fillRect(-55,-67,110*e.hp/e.max,7)}
 c.restore()
}
function rail51(c,s){
 const {family:f,color}=fauna51[s.mission],scroll=s.scroll||0;
 c.save();c.strokeStyle=color;
 for(const side of [-1,1]){
 c.save();c.translate(side>0?500:0,0);c.scale(-side,1);
 for(let j=-2;j<10;j++){
 const y=j*104+scroll%104;
 c.save();c.translate(0,y);c.fillStyle='#091521e6';c.beginPath();c.moveTo(0,0);c.lineTo(f===1?39:29,0);
 if(f===2)c.bezierCurveTo(96,43,-24,75,36,104);else{c.lineTo(f===1?12:48,56);c.lineTo(33,104)}
 c.lineTo(0,104);c.fill();c.lineWidth=1.6;c.stroke();
 c.globalAlpha=.7;c.fillStyle=color;
 if(f===0)for(let k=0;k<4;k++)c.fillRect(7,32+k*6,18,2);
 if(f===1)for(let k=0;k<3;k++){c.beginPath();c.moveTo(4,6+k*9);c.lineTo(23,8+k*9);c.lineTo(4,12+k*9);c.fill()}
 if(f===2){c.beginPath();c.arc(15,29,6,0,7);c.stroke()}
 c.restore()
 }c.restore()
 }c.restore()
}
function engine22(){
 const T=window.THREE,renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-250,250,380,-380,1,3000),cache=new Map();
 cam.position.z=1300;
 scene.add(new T.HemisphereLight(0xcceaff,0x866087,1.65));
 function lamp(col,i,x,y,z){let a=new T.DirectionalLight(col,i);a.position.set(x,y,z);scene.add(a);return a}
 lamp(0xffe1b5,2.25,-4,6,5);lamp(0x78faff,2.1,5,2,-3);lamp(0xff8e66,1,-5,-2,-1);
 const flare=new T.PointLight(0x62ffec,8500,210,2);scene.add(flare);
 const rim35=new T.PointLight(0x6bdfff,6800,260,2);scene.add(rim35);
 let ratio=1.62,slow=0,prev=0,frame=0;
 let gene43=null;function use(k,f,x,y,z,sz,turn,...args){
 let o=cache.get(k);if(!o){const unit=f(),group=new T.Group();group.add(unit.root);scene.add(group);o={unit,group};cache.set(k,o)}
 const {unit,group}=o;group.visible=true;group.position.set(x,-y,z);group.rotation.y=turn;group.scale.setScalar(sz);if(k.startsWith("b"))unit.root.userData.gene43=gene43;unit.update(...args);o.seen=frame;
 }
 function drawUnits(ctx,W,H,time,hero,mobs,boss,lab){
 if(renderer.getContext().isContextLost())throw Error('WebGL context lost');
 ratio=[.76,1.12,1.58][quality42()];
 frame++;for(let [k,o] of cache){o.group.visible=false;if(frame-o.seen>100&&/^[bn]/.test(k)){scene.remove(o.group);o.group.traverse(m=>{m.dispose?.();m.geometry?.dispose();m.material?.dispose?.()});cache.delete(k)}}
 const d=lab?Math.min(2,devicePixelRatio||1.5):Math.min(ratio,Math.sqrt(952000/W/H)),w=Math.round(W*d),h=Math.round(H*d);
 if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
 Object.assign(cam,{left:0,right:W,top:0,bottom:-H});cam.updateProjectionMatrix();
 const quiet=!lab&&light06Reduced(),t=quiet?0:time;
 const route51=hero?.noc51??boss?.noc51;
 if(!lab&&route51==null)for(let j=0;j<2;j++)use('reef'+j,()=>makeReef22(T),j?W+W*.059:-W*.059,H/2,-175,H/760,j*Math.PI,t);
 if(hero)use('player'+(hero.rig54?hero.rig54.paint+'_'+hero.rig54.light+'_'+hero.rig54.mount?.join(''):''),()=>makeHero22(T,hero.rig54),hero.x,hero.y,155,hero.sz,lab?.turn??((hero.x/W-.5)*.48),t,hero.move,hero.fire,hero.aim||0,hero.hurt,hero.dash);
 rim35.intensity=hero?6100+(!quiet?1300*Math.sin(t*4):0):0;
 if(hero)rim35.position.set(hero.x-40,-hero.y+52,206);
 flare.intensity=hero?.fire?4100:0;if(hero)flare.position.set(hero.x,-hero.y+42,215);
 const hot=hero?.light42?.heat,q=hero?.light42?.shot;
 if(hot){
 rim35.color.setHex(0xff661c);rim35.position.set(hot.x,-hot.y,223);rim35.distance=394;rim35.intensity=46000*hot.power
 }else{rim35.color.setHex(0x6bdfff);rim35.distance=260}
 if(q){
 flare.position.set(q.x,-q.y,215);flare.color.set(q.rocket14?0xffb03e:q.col||0x76fbff);flare.intensity=q.rocket14?18800:10800;
 }else flare.color.setHex(0x62ffec);
 const counts={};for(const e of mobs){const i=e.kind,slot=counts[i]=(counts[i]||0)+1;
 if(e.chief!=null){use('chief'+e.chief,()=>pack51(T,e.chief,0,true),e.x,e.y,55,.94,0,t,e.armor?0:2,e.hurt,e.active,[{hp:e.armor>=2?1:0},{hp:e.armor>=1?1:0}]);continue}
 route51!=null?
 use('n'+route51+'_'+i+'_'+slot,()=>pack51(T,route51,i,false),e.x,e.y,55,e.sz,0,t+slot*.45,0,e.hurt,e.active):
 use('m'+i+'_'+slot,()=>makeBio22(T,i),e.x,e.y,55,e.sz,lab?.turn||0,t+slot*.45,e.hurt,e.active,e.soft44,quiet)}
 gene43=boss?.gene43;if(boss)use((route51!=null?'beast':'b')+boss.id,()=>route51!=null?pack51(T,boss.id,0,true):makeBoss22(T,boss.id),boss.x,boss.y,-45,boss.sz,lab?.turn||0,quiet?100*boss.phase:t,boss.phase,boss.hurt,boss.attack,boss.limbs43);
 renderer.render(scene,cam);mirror42(ctx,renderer.domElement,hero,W,H,t);ctx.drawImage(renderer.domElement,0,0,W,H);
 }
 let region=null,key=-1;
 drawUnits.terrain=(ctx,W,H,time,hero,id,scroll,boss)=>{
 if(key!==id){region?.dispose();region=living23(T,id);key=id}
 const d=Math.min([.76,1.12,1.58][quality42()],Math.sqrt(952000/W/H)),w=Math.round(W*d),h=Math.round(H*d);
 if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
 const quiet=light06Reduced();
 region.update(W,H,quiet?0:time,hero,scroll,boss,quiet);
 renderer.render(region.world,region.cam);ctx.drawImage(renderer.domElement,0,0,W,H);return true
 };
 return drawUnits
}
let noGL22=false;
function scene22(...args){
 if(noGL22||disabled22)return false;
 try{(rigScene22??=engine22())(...args);return true}catch(e){noGL22=true;console.warn('3D → 2D',e);return false}
}
function main22(ctx,s,actors){
 if(art17Quality!==17||s.mode!=='play'&&s.mode!=='pause')return false;
 const p=s.p,b=s.boss,es=actors.filter(a=>a.kind==='enemy').map(a=>a.obj);
 const ok=scene22(ctx,s.W,s.H,s.t,{noc51:s.mission,rig54:s.rig54,water42:[0,2,3,6].includes(s.mission),light42:emit42(s,light06Reduced()?0:s.t),x:p.x,y:p.y,sz:1.22,move:!!p.moving,fire:p.fire>0,aim:Math.asin(Math.max(-1,Math.min(1,p.aimX||0))),hurt:p.inv>.68,dash:p.dash>0},es.map(e=>({chief:e.form54,armor:e.guard54,soft44:e.soft44,kind:({drone:1,guard:5,bulwark:5,charger:5,phantom:1,skirmisher:1,jammer:4,relay:2,leech:3,mine:4,suppressor:3,mirror:2})[e.type]??0,x:e.x,y:e.y,sz:Math.max(.44,e.r*.029),hurt:e.flash>0,active:e.telegraph>0})),b&&{gene43:s.evo43,limbs43:b.limbs43,id:s.mission,x:b.x,y:b.y,phase:b.phase,sz:s.previewInfo42?1.42:s.rig54?1.19:1.02,hurt:b.flash>0,attack:b.telegraph>0});
 if(ok){ctx.save();for(const e of es){
 const r=e.r*1.25;const linked=e.linkedTo!=null&&es.find(f=>f.id===e.linkedTo);if(linked){ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(linked.x,linked.y);ctx.strokeStyle='#8debf3a0';ctx.lineWidth=2;ctx.stroke()}
 if(e.protected||e.amplified||e.telegraph>0||e.mirrorActive){ctx.beginPath();ctx.arc(e.x,e.y,r,0,7);ctx.strokeStyle=e.telegraph>0?'#ff8756':'#91e8ff';ctx.lineWidth=2;ctx.stroke()}
 ctx.fillStyle='#130d1a';ctx.fillRect(e.x-r,e.y-r-6,2*r,5);ctx.fillStyle=e.elite?'#ffb439':'#ff8e82';ctx.fillRect(e.x-r,e.y-r-5,2*r*e.hp/e.max,3)
 }ctx.restore()}
 return ok
}
function dust24(g,t,x,y,move,dash,units){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 g.save();
 function puff(x,y,r,c){let p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,c);p.addColorStop(1,'transparent');g.fillStyle=p;g.fillRect(x-r,y-r,r*2,r*2)}
 if(move||dash)for(let i=0;i<26;i++){
 let k=(t*1.95+i*.618)%1,s=i%2?1:-1,a=x+s*(11+k*(8+i%6*6)),b=y+38+k*(dash?120:48)+7*Math.sin(i*8);g.globalAlpha=.67*(1-k);
 if(i%3===0)puff(a,b,7+k*16,'#83bfc485');else{g.fillStyle='#a5f6eb';g.beginPath();g.arc(a,b,1.7-k,0,7);g.fill()}
 }
 g.globalAlpha=1;
 for(let e of units)if(e.hot||e.flash>0||e.hurt>0){
 for(let i=0;i<10;i++){let k=(i*.61+t*3)%1;puff(e.x+Math.cos(i*4)*23*k,e.y-41*k,7+k*13,k<.4?'#ff9f48a8':'#62557493')}
 }
 g.restore()
}

// Draw on the terrain before attack warnings and units. No readback from the game frame.
function atmosphere41(ctx,s){
 if(!s||!['play','pause','win','lose','crisis'].includes(s.mode))return;
 const id=s.mission|0,ice=id===3,hot=id===4||id===8,sea=ice||id===0||id===6||id===2;
 const [light,shade]=[
 ['#73fff2','#012638'],['#ffc260','#2c1326'],['#cf95ff','#170c42'],['#9aeaff','#021948'],
 ['#ff8133','#330e13'],['#ffce73','#2b1729'],['#73e4f4','#032337'],['#9bfeda','#112933'],
 ['#ff5233','#330622'],['#90bcff','#151435'],['#ff97a8','#1a0931']][id]||['#bfefff','#10293a'];
 const {sin,cos,max,min,PI}=Math;
 let b=atmosphere41.cache;
 if(!b||b.id!==id){
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  let seed=1776+id*97;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const sprite=(c1,c2)=>{
   const c=make(80,80),g=c.getContext('2d'),r=g.createRadialGradient(40,40,0,40,40,40);
   r.addColorStop(0,c1);r.addColorStop(.36,c2+'95');r.addColorStop(1,c2+'00');
   g.fillStyle=r;g.fillRect(0,0,80,80);return c
  };
  const glow=sprite('#ffdf87','#ff570c'),mist=sprite(light,light),cloud=make(288,108),m=cloud.getContext('2d');
  for(let n=0;n<78;n++){
   const r=8+rand()*30,x=30+rand()*230;m.globalAlpha=.08+rand()*.09;
   m.drawImage(mist,x-r,40+rand()*30-r,r*2,r*2)
  }
  const rim=make(500,760),g=rim.getContext('2d'),edge=g.createLinearGradient(0,0,500,0);
  for(const [v,a] of [[0,'bb'],[.08,'55'],[.27,'00'],[.73,'00'],[.92,'55'],[1,'bb']])edge.addColorStop(v,'#010418'+a);
  g.fillStyle=edge;g.fillRect(0,0,500,760);
  for(let j=0;j<2;j++){
   g.save();if(j){g.translate(500,0);g.scale(-1,1)}
   // Peripheral crystal silhouettes cast long shadows. Keep the arena centre clear.
   for(let i=0;i<8;i++){
    let y=80+i*94+rand()*58,d=14+rand()*46;
    g.fillStyle='#05071851';g.beginPath();g.moveTo(0,y);g.lineTo(d*.7,y-18);g.lineTo(d+59,y+55);g.lineTo(0,y+19);g.fill();
    if(!ice&&id!==9)continue;
    g.fillStyle=shade+'d0';g.beginPath();g.moveTo(0,y+18);g.lineTo(d,y-43);g.lineTo(d*.67,y+6);g.lineTo(0,y+56);g.fill();
    g.fillStyle=light+'87';g.beginPath();g.moveTo(0,y+18);g.lineTo(d,y-43);g.lineTo(d*.49,y-1);g.fill();
    g.strokeStyle='#dcfdffbb';g.beginPath();g.moveTo(0,y+18);g.lineTo(d,y-43);g.lineTo(d*.67,y+6);g.stroke()
   }
   g.restore()
  }
  const plate=make(250,130);
  b=atmosphere41.cache={id,glow,cloud,mist,rim,plate,g:plate.getContext('2d'),quiet:matchMedia('(prefers-reduced-motion: reduce)'),dots:Array.from({length:94},()=>[rand(),rand(),rand(),rand()])}
 }
 const level=quality42(),quiet=b.quiet.matches,t=quiet?0:s.t||0,drift=quiet?0:(s.scroll||0)*.13;
 ctx.save();
 if(ice||id===4){
  ctx.fillStyle=ice?'#56abff':'#ff7445';ctx.globalCompositeOperation='color';ctx.globalAlpha=ice?.54:.72;
  ctx.fillRect(0,0,500,760);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 }
 ctx.drawImage(b.rim,0,0);
 if(sea||id===10||hot){
  // Reverse the captured strip in rippling horizontal bands. The water is a tinted transparent layer.
  const c=ctx.canvas,w=c.width,h=c.height;
  b.g.drawImage(c,0,h*.07,w,h*.34,0,0,250,130);
  const grad=ctx.createLinearGradient(0,310,0,760);grad.addColorStop(0,shade+'00');grad.addColorStop(.42,shade+(ice?'60':'32'));grad.addColorStop(1,shade+(ice?'94':'61'));
  ctx.fillStyle=grad;ctx.fillRect(0,310,500,450);
  ctx.globalAlpha=hot?.11:ice?.34:.21;
  const stride=[4,2,1][level];for(let i=0;i<64;i+=stride){
   const y=314+i*7,sy=126-i*1.93+sin(1.8*i+t*1.7)*2;
   const dx=(sin(i*.48+t*1.65)+sin(i*3.47-t*2.5))*(2+i*.082);
   ctx.drawImage(b.plate,0,Math.min(sy,130-2*stride),250,2*stride,-15+dx,y,530,7*stride+.3)
  }
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=light;
  for(const [x,y,r,p] of b.dots){
   const k=(y+t*.022)%1,yy=323+k*435;
   ctx.globalAlpha=(.09+.085*sin(p*75+t*2))*k*(ice?1.75:1);
   ctx.fillRect(x*500+sin(p*71+t)*8,yy,3+31*r*k,1+k*.7)
  }
 }
 ctx.globalCompositeOperation='screen';
 for(let j=0;j<6;j++){
  const x=(j%2?340:-205)+58*sin(j+t*.43),y=(j*205+drift+t*11)%1000-180;
  ctx.globalAlpha=ice?.57:hot?.34:.31;ctx.drawImage(b.cloud,x,y,375,145+26*sin(t*.64+j))
 }
 if(hot||id===1||id===5||id===10){
  const count=hot?6:2;
  for(let i=0;i<count;i++){
   const x=i%2?463:37,y=hot?154+i*107:470+i*189,a=1+.1*sin(t*7+i)+.08*cos(t*3+i);
   ctx.globalAlpha=hot?.84:.46;ctx.drawImage(b.glow,x-95,y-117,190,200);
   for(let j=0;j<[5,10,16][level];j++){
    let k=(j*.618+t*(.76+.15*sin(j)))%1,sz=(1-k)*(hot?54:32)+6;
    let xx=x+sin(j*23+i*5+t*3)*(12+k*8)+k*10*sin(t*5+j*.4),yy=y-k*a*(hot?96:51);
    ctx.globalAlpha=(1-k)*.78;ctx.drawImage(b.glow,xx-sz*.5,yy-sz,sz,sz*1.6)
   }
   ctx.globalAlpha=.68;ctx.drawImage(b.glow,x-57,y-6,114,14)
  }
 }
 for(const [x,y,r,p] of b.dots){
  if(x>.27&&x<.73&&r<.76)continue;
  const xx=x*500+sin(p*42+t*1.25)*12,yy=(((y*810+(ice?1:-1)*t*(24+r*47)+drift)%810+810)%810)-25;
  ctx.globalAlpha=.34+.31*sin(p*24+t*2.1);
  ctx.fillStyle=hot?'#ffc070':ice?'#e6fbff':light;
  ctx.fillRect(xx,yy,1+r,hot?2+6*r:1+2*r);
  if(r>.66)ctx.drawImage(hot?b.glow:b.mist,xx-6,yy-6,13,13)
 }
 ctx.restore()
}

// Living rim. Cached 2x texture sheets and moving plasma. All dimensions in game coordinates.
function living42(ctx,s,q=2){
 if(!s||!['play','pause','crisis','lose','win'].includes(s.mode))return;
 const id=s.mission|0,{cos,sin,PI}=Math,H=252;
 let b=living42.cache;
 if(!b||b.id!==id){
  const [dark,tissue,rim]=[
   ['#122537','#9b3058','#89ffe8'],['#351531','#bb4934','#ffd271'],['#180f34','#9037ac','#fac4ff'],
   ['#061b42','#145980','#83efff'],['#390f26','#b22a14','#ffb549'],['#2c1528','#a7364a','#ffd199'],
   ['#111b37','#535298','#abdfff'],['#18283c','#397267','#86ffc4'],['#410c24','#bf1848','#ffada1'],
   ['#101637','#395e9f','#a5e2ff'],['#230c2b','#91214e','#ff8bba']][id]||['#27192e','#953248','#ddb796'];
  let seed=1837+id*572;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function plate(w,h){
   let c=document.createElement('canvas');c.width=w*2;c.height=h*2;let g=c.getContext('2d');g.scale(2,2);return g
  }
  let tiles=[];
  for(let k=0;k<4;k++){
   const g=plate(96,H),v=plate(96,H),p=rand()*6,a=(id===4?10:18)+rand()*10;
   const vessel=y=>16+sin(y*PI/H)**2*(16+9*sin(y*.042+p)+6*sin(y*.022+id));
   function line(c,path,col,width,x=0,y=0){
    c.save();c.translate(x,y);c.lineWidth=width;c.strokeStyle=col;c.stroke(path);c.restore()
   }
   // Layered fascicles, shortening sarcomeres and thin specular ridges.
   for(let j=0;j<7;j++){
    const ph=p+j*.37,D=12+rand()*8;
    const x=y=>j*4-23+sin(y*PI/H)**2*(a+20*sin(y*.024+ph)+4);
    const curve=new Path2D();
    for(let y=0;y<=H;y+=3)curve.lineTo(x(y),y);
    line(g,curve,'#010218ab',D+8,1);line(g,curve,dark,D+4);line(g,curve,tissue,D);
    line(g,curve,'#06092673',D*.62,-3);line(g,curve,rim+'45',D*.32,3);
    for(let i=0;i<6;i++)line(g,curve,i%2?rim+'58':'#0005206b',.6,rand()*D-D/2);
    for(let y=3;y<H;y+=3+rand()*2){
     const xx=x(y);g.beginPath();g.moveTo(xx-8,y+1);g.quadraticCurveTo(xx,y+3,xx+8,y-1);
     g.lineWidth=.8;g.strokeStyle=rand()>.55?'#09011860':rim+'24';g.stroke()
    }
   }
   function vein(path,d){
    line(v,path,'#01021454',d*1.9,2,2);line(v,path,'#060821d9',d*1.22);
    line(v,path,tissue,d);line(v,path,dark+'99',d*.68,-d*.17);line(v,path,rim+'4e',d*.42,d*.18);
    line(v,path,'#fff6ed9e',d*.09,d*.23);line(v,path,rim+'66',.75,-d*.44);
   }
   for(let j=0;j<6;j++){
    const y=32+j*33,x=vessel(y),branch=new Path2D(),h=rand()*40-20;
    branch.moveTo(x,y);branch.bezierCurveTo(x+13,y+18,x+22,y+h,5,y+45);
    vein(branch,1.6+rand()*3.4)
   }
   const core=new Path2D();
   for(let y=0;y<=H;y+=2)core.lineTo(vessel(y),y);
   vein(core,10);
   for(let j=0;j<70;j++){
    let y=rand()*H;v.fillStyle=rand()>.36?rim+'86':dark+'87';
    v.fillRect(vessel(y)+rand()*7-3,y,rand()*1.6,.5+rand()*2)
   }
   tiles.push([g.canvas,v.canvas,vessel])
  }
  // Translucent cell with a lobulated nucleus and granular membrane.
  const c=plate(40,40),grad=c.createRadialGradient(22,15,1,20,20,18);
  for(const [f,col] of [[0,rim+'99'],[.52,tissue+'9c'],[.78,dark+'9e'],[.91,rim+'c0'],[1,rim+'00']])grad.addColorStop(f,col);
  c.fillStyle=grad;c.fillRect(0,0,40,40);
  for(let j=0;j<62;j++){
   let h=j*2.4,r=j<3?5:rand()*15;
   c.beginPath();c.arc(20+r*cos(h),20+r*sin(h),j<3?5:rand()*1.4,0,PI*2);
   c.fillStyle=j<3?dark+'cc':rim+'91';c.fill()
  }
  b=living42.cache={id,tiles,cell:c.canvas,quiet:matchMedia('(prefers-reduced-motion: reduce)'),rim}
 }
 const t=b.quiet.matches?0:s.t||0,shift=b.quiet.matches?0:(s.scroll||0)*.64;
 for(let side=0;side<2;side++){
  ctx.save();if(side){ctx.translate(500,0);ctx.scale(-1,1)}
  const offset=shift+side*121;
  for(let j=-1;j<=3;j++){
   let Y=j*H+offset%H,n=(j-Math.floor(offset/H)+side*2)&3;
   const [muscle,artery,x]=b.tiles[n],phase=t*(id===4?8:5.4)-Y*.009+side;
   const beat=(.5+.5*cos(phase))**6,contraction=sin(t*2.4+phase*.16+side);
   ctx.globalAlpha=id===4?.69:.82;
   const breadth=(id===4?.77:1)*(1+contraction*.13+beat*.09);
   ctx.drawImage(muscle,10*(1-breadth),Y,96*breadth,H+.65);
   const scale=1+.18*beat;
   ctx.globalAlpha=.84;ctx.drawImage(artery,16*(1-scale),Y,96*scale,H+.65);
   ctx.fillStyle=b.rim;
   for(let i=0;i<3+q*3;i++){
    const y=(t*96+H*i/(3+q*3))%H;
    ctx.globalAlpha=(.42+.55*beat)*sin(y*PI/H);
    ctx.beginPath();ctx.ellipse(16+(x(y)-16)*scale+sin(i*11)*1.3,Y+y,1.4+beat,3.3,0,0,PI*2);ctx.fill()
   }
  }
  for(let i=0;i<2+3*q;i++){
   const a=i*71+side*28+id,u=(t*(18+i*3)+a*137+shift*.4)%824-32;
   const d=(i%3+1)*8+5+sin(t*2+a)*2;
   ctx.save();ctx.translate(52+15*sin(a+t*.68)+11*cos(u*.021),u);
   ctx.rotate(t*.43+a);ctx.globalAlpha=.57;ctx.drawImage(b.cell,-d/2,-d/2,d,d);ctx.restore()
  }
  ctx.restore()
 }
}

// ORGANISM • hand-built relief layers, separate from game collisions.
function biome43(ctx,s,q=2){
 const m=s.mission|0,swatches={
  0:['#032c34','#277c74','#86ffb4','#fffbcf'],
  5:['#291821','#95553c','#ffcc83','#fffad4'],
  2:['#1d103e','#6137a9','#f28eff','#d0f9ff'],
  9:['#10254c','#5686bd','#77ceff','#eaffff'],
  10:['#280a31','#9f224d','#ff546c','#fff2aa'],
  3:['#041c47','#037aa5','#41f4ff','#bffef3'],
  4:['#1d101f','#622833','#ff641d','#fff08d']
 };
 if(!swatches[m])return;
 const [ink,base,hot,lit]=swatches[m],{sin,cos,PI}=Math,full=PI*2;
 let b=biome43.memo;
 if(!b||b.m!==m){
  let seed=35043+m;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const panels=[];
  for(let k=0;k<4;k++){
   const a=document.createElement('canvas');a.width=330;a.height=600;
   const g=a.getContext('2d');g.scale(2,2);g.lineJoin=g.lineCap='round';
   const dots=[];
   function line(p,col,w=1){g.strokeStyle=col;g.lineWidth=w;g.stroke(p)}
   function poly(points,col,w=0,border=ink){
    g.fillStyle=col;g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.closePath();g.fill();
    if(w){g.lineWidth=w;g.strokeStyle=border;g.stroke()}
   }
   function orb(x,y,r,c=base,t=hot){
    const grad=g.createRadialGradient(x+r*.36,y-r*.43,0,x,y,r);
    grad.addColorStop(0,lit);grad.addColorStop(.18,t);grad.addColorStop(.43,c);grad.addColorStop(.93,ink);grad.addColorStop(1,t);
    g.fillStyle=grad;g.beginPath();g.arc(x,y,r,0,full);g.fill()
   }
   function cable(p,w){
    line(p,ink,w+2);line(p,base,w);line(p,hot+'93',w*.37);line(p,lit+'88',w*.09)
   }
   const cx=49+rand()*17,cy=133+rand()*24;
   if(m===0||m===3){
    // Luminous arbor / tubular corals
    function branch(x,y,angle,len,depth){
     const u=x+cos(angle)*len,v=y+sin(angle)*len;
     const p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo((u+x)*.5+4,(v+y)*.5,u,v);
     cable(p,m===0?depth*1.2:depth*2.6);
     if(depth>1){for(let d of [-1,1])branch(u,v,angle+d*(.26+rand()*.57),len*(.54+.19*rand()),depth-1)}
     else{orb(u,v,m===0?1.7:3.5);if(rand()>.56)dots.push([u,v])}
    }
    if(m===0){
     for(let j=0;j<9;j++)branch(cx,cy,j*full/9,31+rand()*12,4);
     orb(cx,cy,17);orb(cx-3,cy+2,9,ink,base);dots.push([cx-3,cy+2]);
     for(let j=0;j<36;j++){const u=rand()*full;orb(cx+cos(u)*16,cy+sin(u)*16,.65+rand())}
    }else{
     for(let j=0;j<4;j++)branch(29+j*9,203-j*10,-1.79+j*.37,32+rand()*14,4);
     for(let j=0;j<26;j++){
      const x=22+rand()*63,y=192+rand()*29,h=11+rand()*27;
      cable(new Path2D('M'+x+' '+y+'l5 -'+h),6);orb(x+5,y-h,3.5,ink,lit)
     }
    }
   }else if(m===5){
    // Cortical arch with riveted brass runners
    for(let j=0;j<3;j++){
     const p=new Path2D();p.moveTo(0,44+j*9);p.bezierCurveTo(104-j*6,60,114-j*6,215,0,253-j*12);
     cable(p,13-j*2);
    }
    for(let j=0;j<19;j++){
     const u=-1.4+j*.156,x=78*cos(u),y=147+94*sin(u);
     orb(x,y,5+rand()*2,base,'#ffdcae')
    }
    for(let x of [39,56])cable(new Path2D('M'+x+' 0v300'),4);
    for(let j=0;j<12;j++){const y=j*25;poly([37,y,58,y,58,y+3,37,y+3],ink);orb(54,y,2)}
    orb(46,145,22);orb(46,145,14,ink,base);orb(46,145,8);dots.push([46,145])
   }else if(m===2||m===4){
    for(let j=0;j<18;j++){
     const x=rand()*57,y=68+j*9.3+rand()*12,d=13+rand()*13,h=18+rand()*36;
     if(m===2){
      const u=x+h+rand()*27,v=y+(rand()-.5)*75;
      poly([x,y-d,u,v,x,y+d],ink,2,base);
      poly([x,y-d,u,v,x+8,y-2],base,1,hot+'95');
      poly([x,y-2,u,v,x,y+5],hot+'71',.7,lit+'8a');
      if(j%3===1)dots.push([u,v])
     }else{
      poly([x-d,y-h,x+d,y-h,x+d,y,x,y+11,x-d,y],ink,2,hot);
      poly([x-d,y-h,x,y-h+8,x,y+10,x-d,y],base);
      poly([x-d,y-h,x,y-h-9,x+d,y-h,x,y-h+8],'#42313c',1.4,hot);
      for(let l=0;l<5;l++){let v=x+rand()*d;g.fillStyle=hot+'70';g.fillRect(v,y-h+8,1,rand()*h*.68)}
      if(j%3===0)dots.push([x+d,y])
     }
    }
   }else if(m===9){
    for(let j=0;j<27;j++){
     const x=13+rand()*67,y=37+rand()*214,r=10+rand()*17;
     orb(x,y,r);orb(x+1,y+2,r*.72,ink,base);
     g.fillStyle=ink;g.beginPath();g.ellipse(x,y+1,r*.56,r*.61,.23,0,full);g.fill();
     for(let l=0;l<8;l++){let u=rand()*full;orb(x+r*.84*cos(u),y+r*.84*sin(u),1+rand())}
     if(j%4===1)dots.push([x,y])
    }
   }else{
    // Eclipsed rings with orbiting facets
    g.save();g.translate(14,143);g.scale(.79,1);
    for(let j=0;j<6;j++){
     const r=44+j*14,p=new Path2D();p.arc(0,0,r,-1.6,1.6);cable(p,j%2?2:7);
     for(let i=0;i<22;i++){
      const u=-1.54+i*.145;g.save();g.rotate(u);
      g.fillStyle=i%3===0?lit:hot;g.fillRect(r,0,i%3?4:9,1);g.restore()
     }
    }
    orb(0,0,42,ink,base);g.restore();
    for(let j=0;j<5;j++){let u=j*.62-1.24;dots.push([14+90*cos(u),143+114*sin(u)])}
   }
   // Small mineral inclusions, clipped to the silhouettes.
   g.globalCompositeOperation='source-atop';
   for(let i=0;i<4200;i++){g.fillStyle=i%2?lit+'2e':'#00081d55';g.fillRect(rand()*132,rand()*300,.48+rand()*1.4,rand()*2)}
   panels.push([a,dots])
  }
  const glow=document.createElement('canvas');glow.width=glow.height=96;
  const g=glow.getContext('2d'),grad=g.createRadialGradient(48,48,0,48,48,48);
  grad.addColorStop(0,lit);grad.addColorStop(.15,hot+'bd');grad.addColorStop(.45,hot+'52');grad.addColorStop(1,hot+'00');g.fillStyle=grad;g.fillRect(0,0,96,96);
  b=biome43.memo={m,panels,glow,quiet:matchMedia('(prefers-reduced-motion: reduce)')};
 }
 const t=b.quiet.matches?0:s.t||0,offset=b.quiet.matches?0:(s.scroll||0)*.46;
 ctx.save();
 for(let side=0;side<2;side++){
  ctx.save();if(side){ctx.translate(500,0);ctx.scale(-1,1)}
  const shift=offset+side*91;
  for(let j=-1;j<3;j++){
   const y=j*300+shift%300,[tile,dots]=b.panels[(j-Math.floor(shift/300)+2*side)&3];
   ctx.save();ctx.translate(0,y);
   if(m===3)ctx.transform(1,0,.034*sin(t*1.9+j),1,0,0);
   ctx.globalAlpha=.86;ctx.drawImage(tile,0,0,146,300);
   ctx.globalCompositeOperation='screen';
   for(let i=0;i<dots.length;i+=q===0?3:1){
    const [x,v]=dots[i],f=(.5+.5*cos(t*3-v*.033+j))**3,r=(m===4?20:9)+13*f;
    ctx.globalAlpha=.24+.7*f;ctx.drawImage(b.glow,x*146/165-r,v-r,r*2,r*2)
   }
   ctx.restore()
  }
  ctx.globalCompositeOperation='screen';
  for(let i=0;i<3+q*3;i++){
   const f=i*117+71*side,y=((f+shift+(m===3?-1:1)*t*(17+3*i))%850+850)%850-45,x=80+21*sin(f+t*.72);
   ctx.globalAlpha=.23+.15*cos(i+t*2);
   if(m===3||m===9){ctx.strokeStyle=lit;ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,2+i%5,0,full);ctx.stroke()}
   else if(m===5){ctx.drawImage(b.glow,19,y-15,46,30)}
   else if(m===10){ctx.drawImage(b.glow,75+24*cos(f+t)-11,y-10,20,20)}
   else ctx.drawImage(b.glow,x-10,y-10,20,20);
  }
  ctx.restore()
 }
 ctx.restore()
}

const places43=['Нейронная роща','','Кристаллический архив','Коралловый шельф','Базальтовые жерла','Костная цитадель','','','','Ледяные гроты','Кольца затмения'];
function arches44(c,s){
 for(const a of s.arch44||[]){
  const t=s.t-a.fell;if(!a.hp&&t>1.5)continue;
  c.save();c.translate(a.x,a.y);c.scale(a.sign,1);
  const g=c.createLinearGradient(-31,-17,29,9);
  g.addColorStop(0,'#101527');g.addColorStop(.38,a.col);g.addColorStop(.47,'#354052');g.addColorStop(.8,'#0c1527');g.addColorStop(1,a.col);
  for(let k=0;k<5;k++){
   c.save();let y=(k-2)*20,x=8*Math.cos(k*1.36-2.7);
   if(!a.hp){const u=light06Reduced()?1.5:t;x+=u*(20+k*13);y+=u*(u*182-122+k*9);c.globalAlpha=Math.max(0,1-u*.75)}
   else x+=a.offset*Math.sin(k*.7);
   c.translate(x,y);c.rotate(a.hp?.13*(k-2):t*(1+k));
   c.beginPath();c.moveTo(-27,-12);c.lineTo(8,-13);c.lineTo(19,-6);c.lineTo(19,8);c.lineTo(10,12);c.lineTo(-27,11);c.closePath();
   c.fillStyle=a.flash>0?'#fff7dd':g;c.fill();c.strokeStyle='#060a19';c.lineWidth=2;c.stroke();
   c.fillStyle=a.hp>Math.abs(k-2)?a.col:'#1a2434';c.fillRect(10,-6,5,12);
   if(a.hp<3){c.strokeStyle='#070719';c.beginPath();c.moveTo(k-12,-10);c.lineTo(k+3,0);c.lineTo(k-6,3);c.lineTo(k+2,11);c.stroke()}
   c.restore()
  }c.restore()
 }
}

function sacs43(c,s){
 for(const v of s.cover43||[]){
 if(!v.hp)continue;
 c.save();c.translate(v.x,v.y);
 const t=light06Reduced()?0:s.t,vib=Math.sin(t*3+v.ox)*.045;
 c.scale(1+vib,1-vib);const r=v.r;
 c.beginPath();c.ellipse(1,16,r*1.14,r*.74,0,0,6.29);c.fillStyle='#02061682';c.fill();
 const g=c.createRadialGradient(-9,-12,0,0,0,r);
 g.addColorStop(0,'#ffffff');g.addColorStop(.23,v.color+'da');g.addColorStop(.82,'#081625ea');g.addColorStop(1,v.color+'a9');
 c.beginPath();c.arc(0,0,r,0,6.29);c.fillStyle=v.flash>0?'#ecffff':g;c.fill();
 c.lineWidth=1.2;c.strokeStyle=v.color;c.stroke();
 for(let j=0;j<4;j++){c.beginPath();c.ellipse(0,0,r*.94,r*.41,t*.23+j*.78,0,6.29);c.strokeStyle='#d9ffff47';c.stroke()}
 c.lineWidth=3;c.strokeStyle=v.color;
 for(let j=0;j<v.hp;j++){c.beginPath();c.arc(0,0,r+3,j*2.094+.09,(j+1)*2.094-.09);c.stroke()}
 c.restore()
 }
}
function intro43(c,s,f){
 if(!f)return;
 c.save();c.globalAlpha=Math.min(1,f*5,(1-f)*9);c.fillStyle='#020715ba';
 c.fillRect(0,0,500,34);c.fillRect(0,645,500,115);
 mobileText(c,fauna51[s.mission].caseName+' · '+fauna51[s.mission].block,250,672,15,'#9bf5e5','center');
 mobileText(c,fauna51[s.mission].name,250,707,26,'#fff','center');
 mobileText(c,'Касание по цели  ·  левая сторона / ядро / правая',250,737,15,'#e7f4fe','center');c.restore()
}

function renderMobile(ctx,s){
 const entrance43=s.reveal43&&!light06Reduced()?s.reveal43:0;
 ctx.save();ctx.clearRect(0,0,s.W,s.H);
 ctx.save();
 if(entrance43){const f=entrance43*entrance43*(3-2*entrance43),k=1+f*.69;
 ctx.translate(250,160+f*164);ctx.scale(k,k);ctx.translate(-250-(s.boss.x-250)*f,-160)}

 const real23=art17Quality===17&&(s.mode==='play'||s.mode==='pause')&&scenery23(ctx,s.W,s.H,s.t,{...s.p,light42:emit42(s,light06Reduced()?0:s.t)},s.mission,s.scroll||0,!!s.boss);
 if(!real23){drawWorld(ctx,s);terrain14(ctx,s);if(art17Quality===17)vista21(ctx,s)}
 if(art17Quality===17){
 ctx.save();const grade=ctx.createLinearGradient(0,0,0,760);
 grade.addColorStop(0,'rgba(255,174,88,.085)');grade.addColorStop(.58,'rgba(11,39,59,.075)');grade.addColorStop(1,'rgba(2,32,48,.25)');ctx.fillStyle=grade;ctx.fillRect(0,0,500,760);
 if(s.p.dash>0&&!art06Reduced){ctx.globalAlpha=.16;
 for(let n=1;n<=3;n++)ctx.drawImage(ctx.canvas,-s.p.dirX*4*n,-s.p.dirY*4*n,500,760)}
 ctx.restore()}
 ctx.save();
 atmosphere41(ctx,s);living42(ctx,s,quality42());biome43(ctx,s,quality42());rail51(ctx,s);arches44(ctx,s);sacs43(ctx,s);wake42(ctx,s,quality42());dust24(ctx,s.t,s.p.x,s.p.y,!!s.p.moving,s.p.dash>0,s.enemies);if(art17Quality===17)for(const a of [s.p,...s.enemies,s.boss]){
 if(!a||a.hp<=0||a.y<0||a.y>760)continue;
 ctx.save();ctx.translate(a.x,a.y+(a===s.p?44:a===s.boss?56:25));ctx.scale(a===s.boss?94:a===s.p?43:32,12);
 const shade=ctx.createRadialGradient(0,0,0,0,0,1);shade.addColorStop(0,'#010810ad');shade.addColorStop(1,'#01081000');ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 if(art17Quality===17&&s.scan>0&&!s.artifact){
 ctx.translate(s.p.x,s.p.y-24);ctx.globalCompositeOperation='lighter';
 const light=ctx.createLinearGradient(0,0,0,-360);light.addColorStop(0,'#59ffde42');light.addColorStop(1,'#33cfff00');ctx.fillStyle=light;
 ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(-165,-360);ctx.lineTo(165,-360);ctx.lineTo(5,0);ctx.fill();
 ctx.fillStyle='#baffee99';if(!art06Reduced)for(let i=0;i<34;i++){const d=(i*79+s.t*78)%350;ctx.fillRect(Math.sin(i*51)*d*.41,-d,2,2)}
 }
 ctx.restore();
 ichor44(ctx,s);mobileTelegraphs(ctx,s);
 // Draw collision actors from top to bottom; foreground effects remain clear.
 const actors=(s.enemies||[]).filter(e=>e.hp>0&&e.y>-120&&e.y<s.H+110).map(e=>({y:e.y,kind:'enemy',obj:e}));
 if(s.boss)actors.push({y:s.boss.y,kind:'boss',obj:s.boss});
 actors.push({y:s.p.y,kind:'hero',obj:s.p});
 actors.sort((a,b)=>a.y-b.y);if(!main22(ctx,s,actors))for(const a of actors){
   if(a.kind==='hero')drawHero(ctx,s);else if(a.kind==='enemy'){
    const e=a.obj,k=e.size13||1;ctx.save();ctx.translate(e.x,e.y);ctx.scale(k,k);ctx.translate(-e.x,-e.y);flatFauna51(ctx,{...e,r:e.r/k},s,false);ctx.restore();
   }else flatFauna51(ctx,a.obj,s,true);
 }
 if(s.pulse35===1){
 ctx.save();ctx.translate(s.p.x,s.p.y);ctx.globalCompositeOperation='lighter';
 const radius=55+(art06Reduced?0:3*Math.sin(s.t*6)),halo=ctx.createRadialGradient(0,0,28,0,0,radius);
 halo.addColorStop(0,'#00e5ff00');halo.addColorStop(.92,'#10fac638');halo.addColorStop(1,'#87f8ff82');
 ctx.fillStyle=halo;ctx.beginPath();ctx.arc(0,0,radius,0,7);ctx.fill();
 ctx.strokeStyle='#94fff1';ctx.lineWidth=2;ctx.setLineDash([14,9]);ctx.lineDashOffset=art06Reduced?0:-s.t*23;ctx.stroke();ctx.restore()
 }
 pulse14(ctx,s);for(const p of s.projectiles||[])p.rocket14?draw14(ctx,p,false):mobileProjectile(ctx,p,false);
 for(const h of s.hazards||[])h.rocket14||h.beam14?draw14(ctx,h,true):mobileProjectile(ctx,h,true);
 for(const f of s.fx||[]){if(!Number.isFinite(f.x)||!Number.isFinite(f.y))continue;ctx.save();ctx.globalAlpha=Math.min(1,Math.max(0,(f.life??.35)*3));ctx.fillStyle=f.col||'#d8f4dd';ctx.beginPath();ctx.arc(f.x,f.y,f.r||2,0,Math.PI*2);ctx.fill();ctx.restore();}
 ctx.restore();if(entrance43){intro43(ctx,s,entrance43);ctx.restore();return}
 mobileScan(ctx,s);mobileWeaknesses(ctx,s);limbHUD43(ctx,s);mobileReadout(ctx,s);hud54(ctx,s);if(s.lab55)labScreen55(ctx,s);
 if(s.cl30&&!s.previewInfo42){
  const v=s.cl30;
  ctx.save();ctx.fillStyle='#061721ed';mobileRound(ctx,14,s.H-35,472,30,9);ctx.fill();
  mobileText(ctx,'УРОН +'+v.power+'%',28,s.H-15,15,'#82f5d6');
  mobileText(ctx,'ПРОБЕЛЫ '+v.gaps+' · ТЕМП +'+v.tempo+'%',250,s.H-15,14,v.gaps?'#ffc186':'#b2dce8','center');
  mobileText(ctx,v.combo?'КОМБО':'СОЛО',470,s.H-15,15,v.combo?'#92dcff':'#b2dce8','right');ctx.restore()
 }
 if(s.bm29){
  ctx.save();ctx.fillStyle='#061721e6';mobileRound(ctx,93,s.H-34,314,29,8);ctx.fill();
  mobileText(ctx,'BM  /  '+s.bm29.label.toUpperCase()+'   ·   '+s.bm29.score+'/100',250,s.H-14,15,'#82f5d6','center');ctx.restore()
 }
 ctx.restore();
}

/* MOBILE ALPHA 0.6 — dynamic floor-light pass, atmospheric depth and module VFX.
 * Included AFTER render.js. Pure presentation: reads the state, never edits it.
 * Classic mode delegates exactly to original renderers. All geometry in logical pixels.
 * Ground lights are cached 64px textures; at most 16 small projectile pools, 4 cast
 * shadows + boss, plus wall lights. No per-frame full-screen blur/filter or readback.
 */
const LIGHT06_BASE={render:renderMobile,world:drawWorld,projectile:mobileProjectile};
const LIGHT06_TINTS={
 cyan:[89,247,212],lavender:[174,167,255],gold:[255,196,116],green:[124,223,154],rose:[242,166,235],ice:[135,203,255],
 threat:[255,115,88],deep:[104,133,214],forge:[212,118,255],moon:[102,188,214],white:[201,239,255],
 tap:[255,210,119],esp:[117,226,245],pecs:[245,168,235],ipack:[179,255,178],peng:[255,173,139],qlb:[185,176,255],
 shadow:[0,3,8]
};
const LIGHT06_WEAPONS=[
 {key:'cyan',rim:'#4ed8c2',core:'#e4fff5',tail:'rgba(75,223,194,.24)'},
 {key:'lavender',rim:'#b9b0ff',core:'#f2f0ff',tail:'rgba(169,153,255,.34)'},
 {key:'gold',rim:'#ffc17e',core:'#fff3d4',tail:'rgba(255,177,91,.3)'},
 {key:'green',rim:'#7cdf9a',core:'#efffed',tail:'rgba(124,223,154,.3)'},
 {key:'rose',rim:'#f2a6eb',core:'#fff3fc',tail:'rgba(242,166,235,.3)'},
 {key:'ice',rim:'#87cbff',core:'#eaf6ff',tail:'rgba(135,203,255,.3)'},
 ...['tap','esp','pecs','ipack','peng','qlb'].map((key,i)=>({key,rim:['#ffd277','#75e2f5','#f5a8eb','#b3ffb2','#ffad8b','#b9b0ff'][i],core:'#f0f8f8',tail:'rgba(192,235,235,.3)'}))
];
const LIGHT06_CACHE=new Map();
let light06State=null;
function light06Reduced(){
 return typeof art06Reduced!=='undefined'&&art06Reduced;
}
function light06Mod(n,m){return ((n%m)+m)%m;}
function light06RGB(key,alpha){
 let c=LIGHT06_TINTS[key]||LIGHT06_TINTS.cyan;
 return 'rgba('+c[0]+','+c[1]+','+c[2]+','+alpha+')';
}
function light06Texture(key){
 if(LIGHT06_CACHE.has(key))return LIGHT06_CACHE.get(key);
 let c;
 try{
  c=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(64,64):document.createElement('canvas');
  c.width=c.height=64;
  const x=c.getContext('2d');
  if(!x)return null;
  const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,light06RGB(key,1));
  g.addColorStop(.25,light06RGB(key,.74));
  g.addColorStop(.52,light06RGB(key,.30));
  g.addColorStop(.81,light06RGB(key,.06));
  g.addColorStop(1,light06RGB(key,0));
  x.fillStyle=g;x.fillRect(0,0,64,64);
  LIGHT06_CACHE.set(key,c);
  return c;
 }catch(_){return null}
}
function light06Pool(c,key,x,y,rx,ry,alpha,angle=0,blend='screen'){
 if(!Number.isFinite(x)||!Number.isFinite(y)||rx<=0||ry<=0||alpha<=0)return;
 const sprite=light06Texture(key);
 c.save();c.translate(x,y);if(angle)c.rotate(angle);
 c.globalAlpha=Math.min(1,alpha);c.globalCompositeOperation=blend;
 if(sprite)c.drawImage(sprite,-rx,-ry,rx*2,ry*2);
 else{
  c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,light06RGB(key,1));g.addColorStop(.5,light06RGB(key,.3));g.addColorStop(1,light06RGB(key,0));
  c.fillStyle=g;c.fillRect(-1,-1,2,2);
 }
 c.restore();
}
function light06WallDepth(c,s){
 // The closer inset rails travel at a slightly different speed than the floor.
 const w=s.W,h=s.H,t=s.t||0,scroll=s.scroll||0,forge=s.mission===1||s.mission===3;
 const pitch=220,offset=light06Mod(scroll*.74,pitch),rm=light06Reduced();
 for(const side of [-1,1]){
  const x=side<0?24:w-24,key=forge?(side<0?'forge':'gold'):(side<0?'moon':'gold');
  // soft wall occlusion, kept exclusively at edges, never the collision field.
  const grad=c.createLinearGradient(side<0?0:w,0,side<0?74:w-74,0);
  grad.addColorStop(0,'rgba(1,5,10,.56)');grad.addColorStop(.58,'rgba(1,5,10,.13)');grad.addColorStop(1,'rgba(1,5,10,0)');
  c.fillStyle=grad;c.fillRect(side<0?0:w-74,0,74,h);
  for(let j=-1;j<=Math.ceil(h/pitch);j++){
   const y=j*pitch+offset+(side<0?0:92);
   if(y<-90||y>h+90)continue;
   // recessed lamps cast distinct anisotropic colored puddles on pre-rendered floor.
   const pulse=rm?1:(.91+.09*Math.sin(t*1.65+j*2.7+side));
   const inward=x-side*47;
   light06Pool(c,key,inward,y+12,96,70,.32*pulse,side*-.25,'screen');
   light06Pool(c,key,x,y,17,40,.62*pulse);
   c.save();
   c.strokeStyle=light06RGB(key,.5);c.lineWidth=1.5;
   c.beginPath();c.moveTo(x,y-14);c.lineTo(x,y+14);c.stroke();
   c.strokeStyle='rgba(1,4,7,.82)';c.lineWidth=1;
   c.beginPath();c.moveTo(x-side*4,y-19);c.lineTo(x-side*4,y+19);c.stroke();
   c.restore();
  }
 }
}
function light06Cast(c,x,y,r,z=1){
 // Soft far-contact cast shadow away from nearest wall, then dark near contact.
 const dx=x<250?1:-1,angle=dx*.42;
 light06Pool(c,'shadow',x+dx*r*.38,y+r*.29,r*1.18,r*.46,.40*z,angle,'source-over');
 light06Pool(c,'shadow',x,y+r*.28,r*.76,r*.26,.42*z,0,'source-over');
}
function light06Headlamp(c,p,key,strength){
 let ax=Number.isFinite(p.aimX)?p.aimX:0,ay=Number.isFinite(p.aimY)?p.aimY:-1;
 if(Math.hypot(ax,ay)<.1){ax=0;ay=-1}
 let angle=Math.atan2(ay,ax)+Math.PI/2;
 c.save();c.translate(p.x,p.y-8);c.rotate(angle);
 // A soft, actual projected cone. It travels with the character aim, unlike a fixed glow.
 let g=c.createLinearGradient(0,-146,0,-12);
 g.addColorStop(0,light06RGB(key,0));
 g.addColorStop(.55,light06RGB(key,.045*strength));
 g.addColorStop(1,light06RGB(key,.18*strength));
 c.globalCompositeOperation='screen';c.fillStyle=g;
 c.beginPath();c.moveTo(-9,-10);c.quadraticCurveTo(-28,-80,-56,-146);c.lineTo(56,-146);c.quadraticCurveTo(28,-80,9,-10);c.closePath();c.fill();
 c.restore();
 light06Pool(c,key,p.x+ax*64,p.y+ay*64,66,99,.14*strength,angle);
}
function light06ScanGround(c,s){
 if(!(s.scan>0))return;
 const p=s.p,artifact=!!s.artifact,key=artifact?'gold':'cyan',t=s.t||0,rm=light06Reduced();
 const r=36+(1-(s.scan%1))*150;
 c.save();c.translate(p.x,p.y);c.scale(1,.85);
 // Shared base scan circle remains in original mobileScan; this is the faint floor footprint.
 const center=c.createRadialGradient(0,0,0,0,0,r);
 center.addColorStop(0,light06RGB(key,.07));center.addColorStop(.68,light06RGB(key,.025));center.addColorStop(.92,light06RGB(key,.10));center.addColorStop(1,light06RGB(key,0));
 c.fillStyle=center;c.fillRect(-r,-r,r*2,r*2);
 if(!rm){
  const a=t*.9-Math.PI/2;
  let sweep=c.createLinearGradient(0,0,Math.cos(a)*r,Math.sin(a)*r);
  sweep.addColorStop(0,light06RGB(key,.04));sweep.addColorStop(1,light06RGB(key,.11));
  c.fillStyle=sweep;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a-.48,a);c.closePath();c.fill();
  c.strokeStyle=light06RGB(key,.38);c.lineWidth=1.5;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke();
 }
 // subtle internal range reticle, below collision actors and telegraphs.
 c.strokeStyle=light06RGB(key,.16);c.lineWidth=.9;c.beginPath();c.arc(0,0,r*.66,0,Math.PI*2);c.stroke();
 c.restore();
}
function light06OverGround(c,s){
 if(!(s.over>0))return;
 const p=s.p,t=s.t||0,key=LIGHT06_WEAPONS[s.active||0].key,rm=light06Reduced(),a=rm?0:t*.75;
 light06Pool(c,key,p.x,p.y+5,92,67,.24);
 c.save();c.translate(p.x,p.y+9);c.scale(1,.76);c.rotate(a);
 c.strokeStyle=light06RGB(key,.67);c.lineWidth=1.7;
 for(let k=0;k<3;k++){c.beginPath();c.arc(0,0,53,k*2.094,k*2.094+1.18);c.stroke();}
 c.strokeStyle=light06RGB(key,.3);c.lineWidth=1;
 for(let k=0;k<6;k++){let q=k*Math.PI/3;c.beginPath();c.moveTo(Math.cos(q)*44,Math.sin(q)*44);c.lineTo(Math.cos(q)*62,Math.sin(q)*62);c.stroke();}
 c.restore();
}
function light06Floor(c,s){
 c.save();
 const p=s.p,key=LIGHT06_WEAPONS[s.active||0].key,rm=light06Reduced(),t=s.t||0;
 light06WallDepth(c,s);
 // Ground-contact darkness precedes the actor sprites: keeps overlap/order correct.
 light06Cast(c,p.x,p.y,47);
 let ec=0;
 for(const e of s.enemies||[]){
  if(e.hp<=0||ec++>=5)continue;light06Cast(c,e.x,e.y,(e.r||23)*1.4,.7);
  if(e.telegraph>0)light06Pool(c,'threat',e.x,e.y+13,45,33,.23);
 }
 if(s.boss&&s.boss.hp>0){
  const b=s.boss;
  light06Cast(c,b.x,b.y,86,1.1);
  light06Pool(c,s.mission===1?'forge':'moon',b.x,b.y+24,136,94,.28);
  if(b.transition>0)light06Pool(c,s.mission===1?'forge':'white',b.x,b.y+16,139,120,.19+.08*Math.min(1,b.transition));
  // Telegraph lighting is static intensity; no strobe, and the warm telegraph itself is drawn afterwards.
  if(b.telegraph>0)light06Pool(c,'threat',b.x,b.y+54,95,87,.29);
 }
 // A bounded number of real moving projectile pools only; never generate extra collision entities.
 const projectiles=s.projectiles||[],hazards=s.hazards||[];
 const pn=Math.min(10,projectiles.length),hn=Math.min(6,hazards.length);
 for(let i=0;i<pn;i++){const q=projectiles[projectiles.length-1-i];light06Pool(c,LIGHT06_WEAPONS[q.type||0].key,q.x,q.y,32+(q.r||4),24+(q.r||4),.25);}
 for(let i=0;i<hn;i++){const q=hazards[hazards.length-1-i];light06Pool(c,'threat',q.x,q.y,38+(q.r||6),30+(q.r||6),.16);}
 light06Headlamp(c,p,key,1+(s.over>0?.4:0));
 light06Pool(c,key,p.x,p.y+9,57,38,.23);
 // Local, quick muzzle glow only during actual recent engine shot timer; reduced motion steady and dim.
 const cd=s.modules?.[s.active||0]?.cd||.26,fire=p.fire||0;
 if(fire>cd-.07){
  const a=rm?.09:.26*Math.min(1,(fire-(cd-.07))/.07);
  const ax=p.aimX||0,ay=p.aimY||-1;
  light06Pool(c,key,p.x+ax*32,p.y+ay*37,66,56,a);
 }
 if(s.shield>0)light06Pool(c,'white',p.x,p.y+12,66,51,.16);
 light06ScanGround(c,s);
 light06OverGround(c,s);
 // Airborne flecks drifting on a third visual layer, decorative edge-only: never approximate bullets.
 if(!rm){
  c.fillStyle='rgba(184,221,231,.32)';
  for(let i=0;i<10;i++){
   let x=i%2?14+(i*17)%25:s.W-14-(i*13)%25;
   let y=light06Mod(i*131+(s.scroll||0)*.48+t*(2+i%3),s.H);
   c.fillRect(x+Math.sin(t*.4+i)*4,y,1,4);
  }
 }
 c.restore();
}
drawWorld=function(c,s){
 LIGHT06_BASE.world(c,s);
 if(art17Quality===17)light06Floor(c,s);
};
function light06Bolt(c,q){
 let r=Math.max(2,q.r||4),type=Math.max(0,Math.min(5,q.type||0)),w=LIGHT06_WEAPONS[type];
 const x=q.x,y=q.y,vx=q.vx||0,vy=q.vy||0;
 const a=Math.atan2(vy,vx),reduced=light06Reduced(),t=light06State?.t||0;
 c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';c.lineJoin='round';
 if(type===0){
  // PLEXUS: soft turquoise discharge with forked trailing filaments.
  c.strokeStyle=w.tail;c.lineWidth=r*2.5;c.beginPath();c.moveTo(-20,0);c.lineTo(0,0);c.stroke();
  c.strokeStyle=w.rim;c.lineWidth=1.8;
  for(const sy of [-1,1]){
   c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-9,sy*2,-15,sy*6);c.lineTo(-21,sy*6);c.stroke();
  }
  c.strokeStyle=w.core;c.lineWidth=2.6;c.beginPath();c.moveTo(-9,0);c.lineTo(1.3,0);c.stroke();
  c.fillStyle=w.core;c.beginPath();c.arc(0,0,r*.63,0,Math.PI*2);c.fill();
 }else if(type===1){
  // AXILLARY: narrow, long coherent energy needle with diamond tip, no widening collision cue.
  c.strokeStyle=w.tail;c.lineWidth=r*2.2;c.beginPath();c.moveTo(-31,0);c.lineTo(1,0);c.stroke();
  c.strokeStyle=w.rim;c.lineWidth=2.4;c.beginPath();c.moveTo(-26,0);c.lineTo(2,0);c.stroke();
  c.fillStyle=w.core;c.beginPath();c.moveTo(3,0);c.lineTo(-3,-r*.64);c.lineTo(-9,0);c.lineTo(-3,r*.64);c.closePath();c.fill();
 }else if(type===2){
  // SUPRA: heavy amber compressive pulse, compact disk and expanding wake hoops.
  c.strokeStyle=w.tail;c.lineWidth=r*2;c.beginPath();c.moveTo(-19,0);c.lineTo(0,0);c.stroke();
  c.strokeStyle=w.rim;c.lineWidth=1.6;
  let wobble=reduced?1:1+.10*Math.sin(t*9+y*.025);
  for(let i=0;i<2;i++){
    c.beginPath();c.ellipse(-i*8,0,(3+i*2)*wobble,r*(.90+i*.17),0,0,Math.PI*2);c.stroke();
  }
  c.fillStyle=w.core;c.beginPath();c.arc(0,0,r*.58,0,Math.PI*2);c.fill();
 }else if(type===3){
   // Fascia: two spreading mint wavefronts.
   c.strokeStyle=w.rim;c.lineWidth=2;for(let k=0;k<2;k++){c.beginPath();c.ellipse(-k*9,0,4+k*2,5+k*3,0,Math.PI*.6,Math.PI*1.4);c.stroke();}
   c.fillStyle=w.core;c.beginPath();c.arc(0,0,r*.52,0,Math.PI*2);c.fill();
 }else if(type===4){
   // Para: segmented pink energy chain along direction of travel.
   c.strokeStyle=w.tail;c.lineWidth=r*2;c.beginPath();c.moveTo(-25,0);c.lineTo(0,0);c.stroke();
   c.fillStyle=w.rim;for(let k=0;k<4;k++){c.fillRect(-k*7-1,-3,4,6);}c.fillStyle=w.core;c.fillRect(-1,-2,4,4);
 }else{
   // Adductor: compact icy double rail with diamond terminus.
   c.strokeStyle=w.rim;c.lineWidth=1.8;for(const k of [-1,1]){c.beginPath();c.moveTo(-23,k*3);c.lineTo(-3,k*3);c.stroke();}
   c.fillStyle=w.core;c.beginPath();c.moveTo(5,0);c.lineTo(0,4);c.lineTo(-5,0);c.lineTo(0,-4);c.closePath();c.fill();
 }
 c.restore();
}
mobileProjectile=function(c,b,isHazard){
 // Threats retain the existing red/orange core and direction, preserving distinct friend/foe cues.
 if(art17Quality!==17||isHazard||b.type>=6||b.comboBurst)return LIGHT06_BASE.projectile(c,b,isHazard);
 light06Bolt(c,b);
};
renderMobile=function(c,s){
 // Store state only during this call, so effects use gameplay time and pause atomically.
 const prev=light06State;light06State=s;
 try{return LIGHT06_BASE.render(c,s);}finally{light06State=prev;}
};

/* Abstract echo-signal phantom, no anatomical/clinical targets, no needle. */
const navTexture08=new Map();
function navRnd08(seed){let n=seed>>>0;return()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296}}
function createNavTexture08(w,h,seed){let canvas=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d'),r=navRnd08(seed),img=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;const z=.45+.55*(1-y/h),wave=.5+.5*Math.sin(y*.1+Math.sin(x*.021)*2.1);let a=Math.round(11+z*(r()*67+wave*22));img.data[i]=a;img.data[i+1]=a+3;img.data[i+2]=a+5;img.data[i+3]=255;}c.putImageData(img,0,0);return canvas}
function drawNav08(c,s,w=420,h=300){
 const n=s.nav||{},tx=(Number.isFinite(n.targetX)?n.targetX:.5)*w,ty=(Number.isFinite(n.targetY)?n.targetY:.5)*h,x=(Number.isFinite(n.x)?n.x:.5)*w,y=(Number.isFinite(n.y)?n.y:.5)*h;
 const seed=82+(s.mission||0)*307+Math.round(tx*7+ty*11);let texture=navTexture08.get(seed);if(!texture){texture=createNavTexture08(w,h,seed);navTexture08.set(seed,texture);if(navTexture08.size>8)navTexture08.delete(navTexture08.keys().next().value);}
 c.save();c.clearRect(0,0,w,h);c.drawImage(texture,0,0,w,h);
 // Synthetic acoustic phantom features: purely geometric. Soft attenuation and echo boundary.
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(190,205,205,.05)');g.addColorStop(1,'rgba(0,5,8,.47)');c.fillStyle=g;c.fillRect(0,0,w,h);
 const r=navRnd08(seed+10);for(let k=0;k<4;k++){let yy=25+k*59; c.strokeStyle='rgba(189,205,205,.14)';c.lineWidth=2;c.beginPath();for(let i=0;i<=w;i+=7){const dy=2.8*Math.sin(i*.05+k*2)+r()*2;c[i===0?'moveTo':'lineTo'](i,yy+dy)}c.stroke();}
 // The game target is a luminous phantom ring; distractors all mute gray, never structures.
 for(let k=0;k<3;k++){let dx=(.12+r()*.72)*w,dy=(.16+r()*.65)*h;if(Math.hypot(dx-tx,dy-ty)<50)continue;c.beginPath();c.ellipse(dx,dy,16+k*3,10+k*2,.2,0,6.283);c.fillStyle='rgba(6,13,17,.8)';c.fill();c.strokeStyle='rgba(167,182,182,.32)';c.lineWidth=2;c.stroke()}
 // Synthetic, illustrative distractions outside the target, not diagnostic signs.
 c.save();if(n.artifact==='shadow'){const gx=w*.18;const sg=c.createLinearGradient(gx-40,0,gx+40,0);sg.addColorStop(0,'transparent');sg.addColorStop(.5,'rgba(0,6,9,.7)');sg.addColorStop(1,'transparent');c.fillStyle=sg;c.fillRect(gx-40,50,80,h-70);}
 else if(n.artifact==='reverb'){for(let i=0;i<4;i++){c.strokeStyle='rgba(185,202,203,'+(.26-i*.043)+')';c.lineWidth=2;c.beginPath();c.moveTo(w*.66,40+i*14);c.lineTo(w*.92,40+i*14);c.stroke();}}
 else if(n.artifact==='anisotropy'){c.fillStyle='rgba(2,12,15,.38)';c.beginPath();c.moveTo(w*.07,h*.65);c.lineTo(w*.30,h*.55);c.lineTo(w*.32,h*.76);c.closePath();c.fill();}c.restore();
 const radius=(n.radius||.08)*w;let glow=c.createRadialGradient(tx,ty,3,tx,ty,Math.max(24,radius+10));glow.addColorStop(0,'rgba(142,212,186,.16)');glow.addColorStop(1,'rgba(142,212,186,0)');c.fillStyle=glow;c.fillRect(tx-radius-20,ty-radius-20,2*radius+40,2*radius+40);
 c.beginPath();c.ellipse(tx,ty,16,11,-.18,0,6.283);c.fillStyle='rgba(6,14,17,.76)';c.fill();c.strokeStyle='#c1e0d5';c.lineWidth=2;c.stroke();
 c.strokeStyle='rgba(134,219,189,.46)';c.setLineDash([4,5]);c.beginPath();c.ellipse(tx,ty,(n.radius||.08)*w,(n.radius||.08)*h,0,0,6.283);c.stroke();c.setLineDash([]);
 // Crosshair follows the player, the dashed ring is the tolerance window in this abstract puzzle.
 const q=Math.round(n.quality||0),col=q>=75?'#9cf4c9':'#f2c37b';c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x-12,y-12,24,24);c.beginPath();c.moveTo(x-22,y);c.lineTo(x-7,y);c.moveTo(x+7,y);c.lineTo(x+22,y);c.moveTo(x,y-22);c.lineTo(x,y-7);c.moveTo(x,y+7);c.lineTo(x,y+22);c.stroke();
 c.fillStyle='rgba(2,7,11,.84)';c.fillRect(0,0,w,24);c.font='700 10px system-ui';c.fillStyle='#c6d4d3';c.fillText('PHANTOM / ECHO GRID',10,16);c.textAlign='right';c.fillStyle=col;c.fillText('SIGNAL '+q+'%',w-10,16);c.textAlign='left';
 c.fillStyle='rgba(4,9,12,.85)';c.fillRect(0,h-20,w,20);c.fillStyle='#a9c1bd';c.font='600 9px system-ui';c.fillText('ИГРОВОЙ ФАНТОМ • НЕ ДИАГНОСТИЧЕСКОЕ УЗИ',9,h-7);
 c.restore();
}

/* NAV09 — synthetic layered echo phantom; no anatomical coordinate, needle,
 * vessel/nerve mapping, clinical units or intervention guidance.
 * Controls modify an artificial image, not a real machine or clinical target.
 * drawNav09(c,state,width,height,options) and navImageQuality09(state,options).
 * Coordinates for reticle matching are unchanged from the arcade engine. */
const NAV09_DEFAULT=Object.freeze({gain:50,depth:50,probe:50,layer:'bmode'});
const nav09Textures=new Map();
function navClamp09(v,lo=0,hi=1){return Math.max(lo,Math.min(hi,v))}
function navNumber09(v,d=50){v=Number(v);return Number.isFinite(v)?navClamp09(v,0,100):d}
function navOptions09(options={}){
 return {gain:navNumber09(options.gain),depth:navNumber09(options.depth),probe:navNumber09(options.probe),layer:['bmode','enhanced','outline'].includes(options.layer)?options.layer:'bmode'}
}
function navPreset09(s={}){
 const n=s.nav||{},mission=Number(s.mission)||0,attempt=Math.max(0,Number(n.attempts)||0),a=n.artifact;
 // Vary ideal synthetic optics, NOT recommended ultrasound values.
 return {gain:43+((mission*7+attempt*3)%20),depth:43+((mission*3+attempt*8)%19),
   probe:a==='anisotropy'?62:a==='reverb'?38:47+((mission*11+attempt)%15),layer:'bmode'};
}
function navImageQuality09(s,options={}){
 const p=navPreset09(s),o=navOptions09(options);
 const penalty=Math.hypot((o.gain-p.gain)*.90,(o.depth-p.depth)*.78,(o.probe-p.probe)*.76);
 return Math.round(navClamp09(100-penalty*1.18,0,100));
}
function navRand09(seed){let n=seed>>>0,imul=Math.imul;return()=>{n=(imul(1664525,n)+1013904223)>>>0;return n/4294967296}}
function navCanvas09(w,h){
 const v=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');v.width=w;v.height=h;return v
}
function navStruct09(mission,x,depth,twist){
 const shift=(mission%4)*.016;
 return [
  .055+.009*Math.sin(x*9+1),
  .19+shift+.024*Math.sin(x*5.7+mission*.3+twist*.5)+.012*Math.sin(x*15+3),
  .43-shift+.055*Math.sin(x*4+1.7+twist*.8)+.018*Math.sin(x*11+2)+.01*depth,
  .73+shift+.055*Math.sin(x*5.2+.5+twist)+.02*Math.cos(x*13+mission)-.025*depth
 ];
}
function navTexture09(s,o,w,h){
 const {sin,cos,exp,pow,abs,min,max,floor,round,ceil}=Math;
 const mission=Number(s.mission)||0,n=s.nav||{},tx=Number(n.targetX)||.5,ty=Number(n.targetY)||.5;
 const seed=80109+mission*743+(round(tx*100)*31+round(ty*100)*149)+max(0,round(Number(n.attempts)||0))*7919;
 const key=[w,h,seed,o.gain,o.depth,o.probe,o.layer,n.artifact||'none'].join(':');
 if(nav09Textures.has(key)){const hit=nav09Textures.get(key);nav09Textures.delete(key);nav09Textures.set(key,hit);return hit}
 const image=navCanvas09(w,h),ct=image.getContext('2d'),pix=ct.createImageData(w,h);
 const start=27,end=h-23,fh=end-start,twist=(o.probe-50)/50,depth=(o.depth-50)/50;
 const gain=(o.gain-50)/100,ideal=navPreset09(s),quality=navImageQuality09(s,o)/100,random=navRand09(seed);
 const gridw=ceil(w/3)+2,gridh=ceil(fh/2)+2,grid=new Float32Array(gridw*gridh);
 for(let i=0;i<grid.length;i++)grid[i]=random();
 const coarseW=ceil(w/14)+2,coarseH=ceil(fh/9)+2,coarse=new Float32Array(coarseW*coarseH);
 for(let i=0;i<coarse.length;i++)coarse[i]=random();
 function interpolated(a,gw,x,y,sx,sy){const i=floor(x/sx),j=floor(y/sy),px=x/sx-i,py=y/sy-j,k=j*gw+i;
  return (a[k]*(1-px)+a[k+1]*px)*(1-py)+(a[k+gw]*(1-px)+a[k+gw+1]*px)*py}
 const contrast=o.layer==='enhanced'?1.25:o.layer==='outline'?.80:1.0;
 const correctedGain=1+gain*1.5,attenuate=max(.2,.37+depth*.17);
 const defocus=(1-quality)*24;
 const midX=.22+((mission*37)%56)/100;
 const structs=Array.from({length:w},(_,x)=>navStruct09(mission,x/w,depth,twist));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;
  if(y<start||y>=end||x<18||x>=w-18){pix.data[i]=4;pix.data[i+1]=9;pix.data[i+2]=12;pix.data[i+3]=255;continue}
  const r=random(),d=(y-start)/fh,nx=x/w,ly=structs[x],sc=interpolated(grid,gridw,x,y-start,3,2),lk=interpolated(coarse,coarseW,x,y-start,14,9);
  const noise=(sc-.5)*45+(r-.5)*39+(lk-.5)*22;
  const edge=u=>{const v=(d-u)/.009;return v<-3||v>3?0:exp(-v*v)};
  let base;
  if(d<ly[0])base=16+noise*.58;
  else if(d<ly[1])base=67+(lk-.5)*59+noise*.88+10*sin(nx*87+d*24+twist*3);
  else if(d<ly[2])base=42+(lk-.5)*35+noise*.80+9*sin(d*92+nx*36+sin(nx*15+mission)*1.8+twist*9);
  else if(d<ly[3])base=50+(lk-.5)*38+noise*.98+11*sin(d*71-nx*22+sin(nx*8)*2-twist*11);
  else base=34+noise*.67+(lk-.5)*36;
  base+=edge(ly[0])*94+edge(ly[1])*77+edge(ly[2])*65+edge(ly[3])*53;
  base+=pow(max(0,sin(d*155+nx*30+twist*10+lk)),14)*14;
  // Synthetic artefact patterns; they are illustrative, never diagnostic.
  if(n.artifact==='shadow'){const nxmask=(nx-midX)/.052,sq=nxmask*nxmask,mask=exp(-sq*sq*sq*sq);if(d>.27)base*=1-.62*mask*min(1,(d-.27)*12);else if(d>.23)base+=72*mask*exp(-pow((d-.258)/.012,2))}
  if(n.artifact==='reverb'){const u=(nx-.74)/.13,sq=u*u,mask=exp(-sq*sq);for(let k=0;k<5;k++){const yy=(d-(.24+k*.074))/.007;if(yy>-3&&yy<3)base+=48*pow(.74,k)*mask*exp(-yy*yy)}}
  if(n.artifact==='anisotropy'){const mask=exp(-pow((nx-.26)/.12,2)-pow((d-.60)/.13,2));base-=38*mask*(.35+abs(o.probe-ideal.probe)/50)}
  base=base*(1-d*attenuate)*correctedGain;
  base=(base-45)*contrast+45+(1-quality)*(r-.5)*defocus;
  const vignette=min(1,(x-17)/7,(w-18-x)/7);base=min(230,max(3,base*vignette));
  pix.data[i]=base;pix.data[i+1]=base+1;pix.data[i+2]=min(255,base+3);pix.data[i+3]=255;
 }
 ct.putImageData(pix,0,0);
 nav09Textures.set(key,image);
 if(nav09Textures.size>14)nav09Textures.delete(nav09Textures.keys().next().value);
 return image;
}
function navOval09(c,x,y,rx,ry,rot,border='#999',line=1.5,fill=null){
 c.beginPath();c.ellipse(x,y,Math.max(1,rx),Math.max(1,ry),rot,0,Math.PI*2);
 if(fill!==null){c.fillStyle=fill;c.fill()}
 c.strokeStyle=border;c.lineWidth=line;c.stroke()
}
function navGlyph09(c,x,y,rx,ry,target,q,twist,layer,seed){
 const rand=navRand09(seed),orient=twist*.30;
 c.save();c.translate(x,y);c.rotate(orient);
 const contrast=q/100,enhanced=layer==='enhanced',outline=layer==='outline';
 const vtarget=Math.round(116+contrast*99+(enhanced?22:0)),vother=Math.round(82+contrast*62);
 const border=target?vtarget:vother,opacity=.76+(contrast*.18);
 // Rim and echo streaks are artificial geometrical shapes, not named anatomy.
 navOval09(c,0,0,rx,ry,0,'rgba('+border+','+border+','+border+','+opacity+')',1.7,'rgba(6,9,10,'+(target?.88:.70)+')');
 for(let i=0;i<45;i++){
  const a=rand()*Math.PI*2,r=1+(rand()-.5)*.19;const px=Math.cos(a)*rx*r,py=Math.sin(a)*ry*r;
  c.fillStyle='rgba(215,215,215,'+(0.14+rand()*.35)*contrast+')';c.fillRect(px,py,1+rand()*.9,1+rand()*.6)
 }
 if(target){
  // Unambiguous game marker: one artificial bright dot contained within closed rim.
  c.fillStyle='rgba(246,249,245,'+(.45+contrast*.5)+')';c.beginPath();c.arc(0,0,enhanced?2.7:2,0,Math.PI*2);c.fill();
  if(outline||enhanced){navOval09(c,0,0,rx+3,ry+3,0,'rgba(139,218,200,.82)',1.2);c.fillStyle='#93cbd1';c.font='8px monospace';c.fillText('MARK',rx+5,-4)}
 }else{
  c.strokeStyle='rgba(140,145,149,.40)';c.lineWidth=1;c.beginPath();c.moveTo(-rx*.66,.3);c.lineTo(rx*.42,-.2);c.stroke()
 }
 c.restore()
}
function drawNav09(c,s,w=420,h=300,options=NAV09_DEFAULT){
 const o=navOptions09(options),n=s.nav||{},mission=Number(s.mission)||0;
 const finite=(v,d)=>Number.isFinite(v)?navClamp09(v):d;
 const tx=finite(n.targetX,.5)*w,ty=finite(n.targetY,.5)*h,x=finite(n.x,.5)*w,y=finite(n.y,.5)*h;
 const q=navImageQuality09(s,o),mark=Math.round(n.quality||0),art=n.artifact||'none';
 const clr=mark>=75?'#99f3c8':'#ffc785',soft=q>=70?'#a2d8d0':'#efbc84';
 c.save();c.clearRect(0,0,w,h);c.drawImage(navTexture09(s,o,w,h),0,0,w,h);
 c.save();c.beginPath();c.rect(18,27,w-36,h-50);c.clip();
 const preset=navPreset09(s),twist=(o.probe-50)/50;
 const seed2=9077+mission*791+Math.floor(tx*17+ty*31);
 const rand=navRand09(seed2),scale=(o.depth-50)/100;
 // Three neutral glyphs separated from the target and each other.
 const glyphs=[];for(let k=0;k<8&&glyphs.length<3;k++){
  const dx=(.18+rand()*.64)*w,dy=(.20+rand()*.61)*h;
  if(Math.hypot(dx-tx,dy-ty)>Math.max(54,w*.13)&&!glyphs.some(g=>Math.hypot(dx-g[0],dy-g[1])<42))glyphs.push([dx,dy]);}
 const rx=(14-scale*6)*w/420,ry=(9-scale*3)*h/300;
 for(let i=0;i<glyphs.length;i++)navGlyph09(c,...glyphs[i],rx+(i%2)*2,ry+(i%2)*1.4,false,q,twist,o.layer,seed2+i*17);
 navGlyph09(c,tx,ty,rx,ry,true,q,twist,o.layer,seed2+11);
 if(o.layer==='outline'){
  for(let k=0;k<4;k++){c.beginPath();for(let xx=18;xx<w-18;xx+=3){const d=navStruct09(mission,xx/w,(o.depth-50)/50,twist)[k],yy=27+d*(h-50);if(xx===18)c.moveTo(xx,yy);else c.lineTo(xx,yy)}
   c.strokeStyle=k===2?'rgba(125,228,211,.65)':'rgba(200,211,222,.42)';c.lineWidth=1.2;c.stroke()}
 }
 const r=Number(n.radius)||.08;
 if(o.layer==='enhanced'||o.layer==='outline'){
  c.setLineDash([3,4]);navOval09(c,tx,ty,r*w,r*h,0,'rgba(143,220,201,.43)',1);c.setLineDash([]);
 }
 c.restore();
 // Reticle is an abstract selection cursor. Never draw a needle or trajectory.
 c.strokeStyle=clr;c.lineWidth=1.5;c.strokeRect(x-10,y-10,20,20);c.beginPath();
 c.moveTo(x-17,y);c.lineTo(x-5,y);c.moveTo(x+5,y);c.lineTo(x+17,y);
 c.moveTo(x,y-17);c.lineTo(x,y-5);c.moveTo(x,y+5);c.lineTo(x,y+17);c.stroke();
 // High-contrast equipment HUD, clearly nonclinical.
 c.fillStyle='#071016';c.fillRect(0,0,w,27);c.fillStyle='#9bbabf';c.font='700 10px monospace';c.textAlign='left';c.fillText('ECHO LAB / '+({bmode:'B-MODE',enhanced:'ENHANCED',outline:'OUTLINE'}[o.layer]),10,17);
 c.textAlign='right';c.fillStyle=soft;c.fillText('IMAGE '+q+'%',w-10,17);
 c.textAlign='left';c.fillStyle='#071016';c.fillRect(0,h-23,w,23);c.font='700 8.5px system-ui,sans-serif';c.fillStyle='#c5d4d3';c.fillText('СИНТЕТИЧЕСКИЙ ФАНТОМ · НЕ КЛИНИЧЕСКОЕ УЗИ',9,h-8);
 // Unnumbered depth scale (game grid; no cm/mm).
 c.strokeStyle='rgba(156,184,191,.55)';c.fillStyle='#91a6ae';c.lineWidth=.7;
 for(let j=0;j<9;j++){const yy=32+(h-62)*j/8;c.beginPath();c.moveTo(w-15,yy);c.lineTo(w-(j%2?10:7),yy);c.stroke()}
 c.font='700 9px monospace';c.textAlign='left';c.fillStyle='#9fb6be';c.fillText('G',4,42);c.fillText('D',4,56);c.fillText('P',4,70);
 for(const [i,v] of [o.gain,o.depth,o.probe].entries()){c.fillStyle='#33474e';c.fillRect(4,77+i*7,9,3);c.fillStyle=soft;c.fillRect(4,77+i*7,9*v/100,3)}
 c.textAlign='right';c.fillStyle=clr;c.font='700 9px monospace';c.fillText('MARK '+mark+'%',w-22,h-29);
 c.fillStyle='rgba(153,185,191,.80)';c.fillText('PHANTOM GRID',w-22,39);
 c.restore();
 return {imageQuality:q,reticleQuality:mark,options:o,preset,artifact:art};
}

/* NAV10 Separate high-level anatomical reference; no true anatomy training validation.
 * GAME: drawNav09 retains original synthetic metric and reticle.
 * ATLAS: static non-scale diagrams; NO reticle, matching score, needle/target/trajectory.
 * Never combine anatomy and phantom coordinate systems. */
function navRegion10(s={}){
 const m=typeof s==='number'?s:Number(s.mission);
 return CLINICAL10.anatomy.find(a=>a.mission===m)||null;
}
function navText10(c,text,x,y,size=11,color='#eff6f4',weight='500',align='left'){
 c.fillStyle=color;c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(text,x,y);
}
function navPath10(c,commands,fill,stroke='#252e38',lw=1.5){
 c.beginPath();for(const q of commands){const [k,...args]=q;c[k](...args)}
 c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
}
function navEllipse10(c,x,y,rx,ry,fill,stroke='#d9d6c6',rot=0){
 c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke()}
}
function navLine10(c,points,color,lw=1.5){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=lw;c.stroke()
}
const NAV10_COLORS=['#e2bf83','#c9e7dd','#a5c9dc','#edb0a9'];
function navTag10(c,n,x,y){
 navEllipse10(c,x,y,9,9,'#15232a',NAV10_COLORS[n-1]||'#c9e7dd');
 navText10(c,String(n),x,y+.5,10,NAV10_COLORS[n-1],'700','center');
}
function navLegend10(c,labels){
 for(let i=0;i<labels.length;i++){
  const x=236,y=66+i*38,words=labels[i].split(' ');navTag10(c,i+1,x,y);
  const lines=[];let line='';for(const w of words){if((line+' '+w).length>23&&line){lines.push(line);line=w}else line=(line?' ':'')+w;}if(line)lines.push(line);
  for(let j=0;j<lines.length;j++)navText10(c,lines[j],x+17,y+(j-(lines.length-1)/2)*13,11,'#d6e6e4','600');
 }
}
function navMuscle10(c,x,y,rx,ry,rot,color='#9b5c67'){
 navEllipse10(c,x,y,rx,ry,color,'#dba69b',rot);
 c.save();c.translate(x,y);c.rotate(rot);c.beginPath();c.ellipse(0,0,rx-2,ry-2,0,0,Math.PI*2);c.clip();c.strokeStyle='rgba(255,202,183,.31)';c.lineWidth=.8;
 for(let y=-ry;y<ry;y+=5){c.beginPath();c.moveTo(-rx,y);c.lineTo(rx,y-6);c.stroke()}c.restore();
}
function navBone10(c,x,y,rx,ry,rot=0){
 navEllipse10(c,x,y,rx,ry,'#d6c6a2','#f7e7bf',rot);navEllipse10(c,x,y,rx*.72,ry*.68,'#9a8766','#bea982',rot);
}
function navCartilage10(c,path){
 c.strokeStyle='#9bc8c9';c.fillStyle='#9bc8c9';c.lineWidth=5;c.lineCap='round';c.beginPath();for(const q of path){const [k,...a]=q;c[k](...a)}c.stroke();c.lineCap='butt';
}
function navDrawForearm10(c){
 // Cross-section in anatomical position: anterior above, posterior below. No nerves/vessels.
 navEllipse10(c,116,132,92,75,'#a57658','#f2cd9f');navEllipse10(c,116,132,84,66,'#543845','#8a6564');
 for(const [x,y,rx,ry,rot] of [[77,94,31,19,-.15],[126,91,18,20,.12],[165,106,23,19,.13],[81,126,27,16,.23]])navMuscle10(c,x,y,rx,ry,rot,'#8b555c');
 for(const [x,y,rx,ry,rot] of [[67,163,28,16,.4],[100,179,22,13,0],[137,177,23,13,0],[168,161,24,18,-.25]])navMuscle10(c,x,y,rx,ry,rot,'#77535b');
 navBone10(c,77,139,16,15,-.2);navBone10(c,155,143,12,18,.3);navLine10(c,[[92,141],[142,143]],'#bdc3af',1.6);
 navTag10(c,1,120,95);navTag10(c,2,120,178);navTag10(c,3,77,139);navTag10(c,4,155,143);
 navText10(c,'ПЕРЕДНЯЯ',116,42,9,'#b5cbd0','600','center');navText10(c,'ЗАДНЯЯ',116,221,9,'#b5cbd0','600','center');
 navText10(c,'ЛАТ.',33,215,9,'#b5cbd0');navText10(c,'МЕД.',180,215,9,'#b5cbd0');
}
function navDrawShoulder10(c){
 navMuscle10(c,118,90,79,29,-.03,'#91646d');navMuscle10(c,171,139,22,60,.18,'#885562');
 // Flat scapula and shallow glenoid, round humeral head plus shaft.
 navPath10(c,[['moveTo',24,98],['quadraticCurveTo',56,76,77,89],['lineTo',95,119],['quadraticCurveTo',88,132,92,151],['lineTo',42,183],['lineTo',28,145]],'#c8b58c','#eee0ba');
 navCartilage10(c,[['moveTo',94,107],['quadraticCurveTo',84,128,94,150]]);
 navPath10(c,[['moveTo',113,141],['quadraticCurveTo',125,157,138,166],['lineTo',152,219],['lineTo',128,219],['lineTo',114,175],['lineTo',102,155]],'#c9b58f','#f5e8c5');
 navBone10(c,124,126,30,33,-.15);
 navCartilage10(c,[['moveTo',109,97],['quadraticCurveTo',85,126,108,152]]);
 navTag10(c,1,126,125);navTag10(c,2,94,126);navTag10(c,3,43,146);navTag10(c,4,169,115);
}
function navDrawHip10(c){
 navMuscle10(c,90,86,67,36,.62,'#7d5966');navMuscle10(c,169,158,23,57,-.28,'#88535d');
 // Deep cup shape wraps femoral head. No neurovascular geometry.
 navPath10(c,[['moveTo',27,44],['quadraticCurveTo',86,44,124,76],['lineTo',138,100],['quadraticCurveTo',108,88,90,110],['quadraticCurveTo',68,141,104,157],['lineTo',82,187],['quadraticCurveTo',60,168,44,142],['lineTo',38,108]],'#ccb893','#eadebf');
 navCartilage10(c,[['moveTo',139,100],['quadraticCurveTo',99,90,87,118],['quadraticCurveTo',77,144,108,159]]);
 navPath10(c,[['moveTo',124,135],['lineTo',174,155],['quadraticCurveTo',186,165,180,181],['lineTo',177,221],['lineTo',151,221],['lineTo',153,178],['lineTo',116,153]],'#d1ba96','#f4e7c3');
 navBone10(c,119,133,30,31,.04);
 navTag10(c,1,92,101);navTag10(c,2,119,133);navTag10(c,3,151,159);navTag10(c,4,166,207);
}
function navDrawKnee10(c){
 // Simplified sagittal articulation; patella is anterior (left).
 navMuscle10(c,65,74,25,37,.18,'#946273');
 navPath10(c,[['moveTo',101,43],['lineTo',155,43],['lineTo',145,100],['quadraticCurveTo',185,133,154,147],['quadraticCurveTo',115,159,95,136],['quadraticCurveTo',90,111,102,94]],'#cbb992','#f1e5c7');
 navPath10(c,[['moveTo',94,159],['quadraticCurveTo',121,147,164,157],['lineTo',149,187],['lineTo',142,220],['lineTo',104,220],['lineTo',104,190],['quadraticCurveTo',95,180,94,159]],'#cbb992','#f1e5c7');
 navCartilage10(c,[['moveTo',99,137],['quadraticCurveTo',129,158,157,141]]);
 navCartilage10(c,[['moveTo',98,158],['quadraticCurveTo',128,153,160,158]]);
 navBone10(c,68,122,15,24,.12);navLine10(c,[[69,145],[91,174]],'#b59c88',5);
 navTag10(c,1,126,75);navTag10(c,2,126,201);navTag10(c,3,68,122);navTag10(c,4,155,151);
 navText10(c,'ПЕРЕДНЯЯ СТОРОНА',40,228,9,'#b5cbd0');
}
function navDrawThorax10(c){
 // General transverse wall fragment, no vascular anatomy.
 navPath10(c,[['moveTo',30,65],['quadraticCurveTo',115,50,202,65],['lineTo',202,101],['quadraticCurveTo',113,86,30,101]],'#b78c60','#ecc79a');
 navPath10(c,[['moveTo',30,100],['quadraticCurveTo',115,90,202,100],['lineTo',202,158],['lineTo',30,158]],'#8b5862','#be908c');
 for(const x of [49,115,182]){
  navBone10(c,x,129,20,25);
 }
 for(const x of [78,145]){
  navMuscle10(c,x,133,12,24,0,'#9a6370');
 }
 navPath10(c,[['moveTo',30,159],['lineTo',202,159],['lineTo',202,216],['lineTo',30,216]],'#405466','#576d79');
 navLine10(c,[[30,159],[202,159]],'#a8d3cd',3.2);
 navTag10(c,1,114,75);navTag10(c,2,49,127);navTag10(c,3,78,133);navTag10(c,4,143,159);
 navText10(c,'ПОВЕРХНОСТЬ',30,44,9,'#b5cbd0');navText10(c,'ГЛУБИНА',30,228,9,'#b5cbd0');
}
function navDrawAbdomen10(c){
 const slab=(top,bottom,fill)=>navPath10(c,[['moveTo',26,top],['quadraticCurveTo',108,top-13,207,top+1],['lineTo',207,bottom+1],['quadraticCurveTo',108,bottom-13,26,bottom]],fill,'#d1a29b');
 slab(56,90,'#ba9161');slab(90,122,'#9f6872');slab(122,157,'#825968');slab(157,188,'#704b61');slab(188,213,'#455768');
 c.save();c.beginPath();c.rect(30,98,172,75);c.clip();c.strokeStyle='rgba(255,195,179,.34)';c.lineWidth=.9;
 for(let i=-60;i<170;i+=17){for(const [y,dx] of [[102,28],[134,-28],[165,0]])navLine10(c,[[50+i,y],[50+i+dx,y+13]],'rgba(255,195,179,.34)',.9)}
 c.restore();
 navTag10(c,1,116,70);navTag10(c,2,116,104);navTag10(c,3,116,138);navTag10(c,4,116,173);
 navText10(c,'ПОВЕРХНОСТЬ',30,40,9,'#b5cbd0');navText10(c,'ГЛУБИНА',30,228,9,'#b5cbd0');
}
function navNetwork10(c){
 // Nonanatomical mission: no invented localization.
 const nodes=[[51,111],[108,78],[162,112],[111,166],[193,192],[63,199]];
 [[0,1],[1,2],[2,3],[3,0],[3,4],[3,5],[4,5]].forEach(([a,b])=>navLine10(c,[nodes[a],nodes[b]],'#547d89',2));
 nodes.forEach(([x,y],i)=>navEllipse10(c,x,y,12+(i===3?5:0),12+(i===3?5:0),'#162e39',i===3?'#d6c3a4':'#8eb7c3'));
 navText10(c,'Нет единой',236,83,13,'#e5e6e3','700');navText10(c,'анатомической зоны',236,100,13,'#e5e6e3','700');
 navText10(c,'Сетевой сценарий',236,130,11,'#b0c8c8');navText10(c,'без клинического среза.',236,145,11,'#b0c8c8');
 navText10(c,'Вернитесь в режим',236,176,11,'#8ed5c4');navText10(c,'фантома для игры.',236,191,11,'#8ed5c4');
}
function drawAnatomy10(c,mission,w=420,h=300){
 const a=navRegion10(mission);c.save();c.clearRect(0,0,w,h);c.scale(w/420,h/300);c.fillStyle='#101c26';c.fillRect(0,0,420,300);
 // Atlas is deliberately in color, never framed as an authentic sonogram.
 c.fillStyle='#192c36';c.fillRect(0,0,420,32);navText10(c,a?a.name:'Распределённая сеть',10,16,13,'#e6d5ac','700');navText10(c,'СПРАВОЧНИК',409,16,9,'#98c9ca','800','right');
 c.fillStyle='#14242e';c.fillRect(12,36,204,203);c.fillStyle='#182a35';c.fillRect(224,36,185,203);
 if(a){
  ({forearm:navDrawForearm10,shoulder:navDrawShoulder10,hip:navDrawHip10,knee:navDrawKnee10,thorax:navDrawThorax10,abdomen:navDrawAbdomen10}[a.id])(c);
  navLegend10(c,a.labels);
  navText10(c,a.section,12,249,10,'#bdd4d2','600');
 }else{navNetwork10(c);navText10(c,'Схема связи игровых узлов',12,249,10,'#bdd4d2','600')}
 c.fillStyle='#101a22';c.fillRect(0,262,420,38);
 navText10(c,'СХЕМА НЕ В МАСШТАБЕ · НЕ КЛИНИЧЕСКОЕ УЗИ',210,273,9,'#e5caa1','800','center');
 navText10(c,'БЕЗ ТОЧКИ ВВЕДЕНИЯ · БЕЗ ОЦЕНКИ РЕЗУЛЬТАТА',210,287,8.5,'#adc2c2','600','center');
 c.restore();return {reference:true,region:a?.id||'network',imageQuality:null,reticleQuality:null,scored:false};
}
function drawNav10(c,s,w=420,h=300,options={}){
 if(options.layer==='anatomy')return drawAnatomy10(c,s,w,h);
 return {...drawNav09(c,s,w,h,options),reference:false,scored:true};
}

/* Narrative onboarding: fictional city, not literal anatomy or clinical practice. */
const INTRO101=[
 {kicker:'ПРОЛОГ / 01',title:'2079. Город сигналов',image:'story10_prologue',alt:'Анестезиолог в технологическом городе сигналов',body:'Когда медицина научилась визуализировать невидимое, возник Нейрополис — виртуальная карта сигналов человеческого организма. Здесь боль обрела форму, голос и собственную архитектуру. Карта стала нашей новой территорией.',quote:'Сигнал — не враг. Он предупреждает.'},
 {kicker:'ПРОЛОГ / 02',title:'Система вышла из равновесия',image:'story_m3_intro',alt:'Нейрополис и механическая сигнальная сеть',body:'После сбоя защитные контуры начали усиливать сигналы. Травма, хирургическое вмешательство и длительная боль породили разных стражей сети. Одни защищают повреждённые сектора, другие повторяют сигнал даже после исчезновения первоначальной угрозы.',quote:'У каждого сигнала есть история. Не у каждого — простой ответ.'},
 {kicker:'ПРОЛОГ / 03',title:'Вы — анестезиолог',image:'story_m1_intro',alt:'Медик в технологическом соборе перед противником',body:'Вы — специалист службы ANAES, анестезиолог-реаниматолог. Ваша задача — пройти одиннадцать секторов, ослабить избыточные сигналы и вернуть контроль. Ваш арсенал — двенадцать игровых модулей блокад, УЗ-сканер, комбинированные импульсы и поддержка команды.',quote:'Не герой с оружием. Врач с инструментами.'},
 {kicker:'ПРОЛОГ / 04',title:'Правила этой войны',image:'story_m2_intro',alt:'Элитная механическая фигура в индустриальном секторе',body:'Маршрут автоматический. Сканируйте противников, подбирайте модуль, избегайте атак и не расходуйте весь резерв. В каждом секторе — волны, элитный страж и главный босс с тремя формами. Если тактика не работает, меняйте её. Даже самый дорогой сканер не компенсирует отсутствие плана.',quote:'Точность важнее количества выстрелов.'},
 {kicker:'ПРОЛОГ / 05',title:'Враг не всегда исчезает',image:'story_m11_intro',alt:'Финальный мегабосс THE PARADOX',body:'В самом сердце сети ждёт THE PARADOX. Одной блокадой его не остановить. Иногда сигнал сохраняется даже после успешной миссии. Победа определяется не только уровнем боли, но и возвращением функции, сохранением безопасности и поддержкой пациента.',quote:'Не обещайте ноль. Возвращайте человеку жизнь.'},
 {kicker:'ПРОЛОГ / 06',title:'Первое дежурство',image:'story10_ending',alt:'Освещённый город после восстановления равновесия',body:'Начните с учебного сектора: освоите движение, импульс, сканирование, комбинацию и УЗ-фантом. Или сразу откройте карту миссий. Все события и показатели условны: это образовательная аркада, а не руководство к клиническим вмешательствам.',quote:'NOCICEPTOR · THE ART OF ANAESTHESIA'}
];

/* Mobile-first pointer and keyboard controller. No network dependencies. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const canvas=$('gameCanvas'),ctx=canvas.getContext('2d');
 const resolution=window.devicePixelRatio>=1.5?1.5:1; if(resolution>1){canvas.width=750;canvas.height=1140;ctx.scale(resolution,resolution);}
 $('graphicsSelect').addEventListener('change',()=>{art17Quality=$('graphicsSelect').value==='5'?5:17;});
 let storyOpen=false,tab07='map',regionMode07=false,selectedRegion07=0,awarded07=false,earned07=0;
 let profileStorage;try{profileStorage=vault60;}catch(_){}
 const profile07=loadProfile07(profileStorage);
 function persist07(){const ok=saveProfile07(profileStorage,profile07);text('profileSave07',ok?'Прогресс сохранён в браузере.':'Прогресс действует в этой сессии.');}

 $('fxSelect').value=art06Reduced?'soft':'full';
 $('fxSelect').addEventListener('change',()=>{art06Reduced=$('fxSelect').value==='soft';});
 let game=createGame({mission:0,difficulty:'normal'}), inMenu=true, last=0,acc=0, hudAt=0, prevMode='', music=null, musicEnabled=true;
 let selectedMission=0,selectedDifficulty='normal', lastSound=0, sfxCtx=null;
 let introOpen101=false,introIndex101=0;
 let tutorial10=false,tutorialProgress10=0,tutorialOrigin10={x:250,y:630};
 const pressed=new Map(),keyboard=new Set(), holdActions=new Set(['up','down','left','right','fire']);
 const buttons=[...document.querySelectorAll('[data-action]')];
 const physical48=e=>({KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d'}[e.code]||e.key.toLowerCase());
 const keyMap={f:'pattern14',m:'salvo14',x:'pulse14',arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right',j:'fire',' ':'fire',k:'scan',q:'module',e:'module',f:'dash',shift:'dash',r:'overdrive',c:'gear',t:'support',p:'pause',escape:'pause',b:'combo'};
 const moduleNames=DATA10.modules.map(m=>m.name),moduleRoles=DATA10.modules.map(m=>m.role);
 const gearNames=['УЗ-сканер+','Монитор+','Double Check'];
 const labels={0:'01 · SIGNAL CATHEDRAL',1:'02 · MANTLE FORGE',2:'03 · ECHO LABYRINTH',3:'04 · SENSORY NEXUS',4:'05 · FEMORAL FOUNDRY',5:'06 · KNEE CITADEL',6:'07 · THORAX WARD',7:'08 · ABDOMEN VAULT',8:'09 · SAFETY NEXUS',9:'10 · SIGNAL BREACH',10:'11 · PARADOX CORE'};
 const text=(id,v)=>{const e=$(id);if(e&&e.textContent!==String(v))e.textContent=String(v);};
 const show=(id,v)=>{const e=$(id);if(e)e.hidden=!v;};
 const val=(id,v)=>{const e=$(id);if(e)e.value=String(v);};
 const setPressed=()=>{for(const b of buttons)if(holdActions.has(b.dataset.action))b.classList.toggle('held',[...pressed.values()].includes(b.dataset.action)||keyboard.has(b.dataset.action));};
 const pad11=$('stick11'),tip11=pad11.querySelector('span'),ring11=pad11.querySelector('i'),mouse11=matchMedia('(pointer:coarse), (max-width:559px)');
 let id11=null,x11=0,y11=0,ax11=0,ay11=0;
 function stop11(){id11=null;ax11=ay11=0;tip11.style.transform=ring11.style.transform='';pad11.classList.remove('on')}
 function layout11(){
 stop11();const m=mouse11.matches;
 $('mobileGame07').classList.toggle('touch11',m);
 document.querySelector(m?'.action-grid':'.dpad').append($('comboBtn09'));
 if(!m&&$('aidDialog').open)$('aidDialog').close();
 (m?$('aidSlot'):document.querySelector('.action-grid')).append($('supportControls07'));
 if(!m&&$('kit12').open)$('kit12').close();
 (m?$('slots12'):document.querySelector('.context-strip')).append(document.querySelector('.loadout09'));
 (m?$('slots12'):document.querySelector('.action-grid')).append(document.querySelector('.gear-field'));
 }
 function fit11(){
 const root=$('mobileGame07');root.style.setProperty('--vh11',Math.floor(window.visualViewport?.height||innerHeight)+'px');
 root.classList.toggle('fight11',mouse11.matches&&prevMode==='play');
 }
 layout11();mouse11.addEventListener('change',()=>{layout11();fit11()});window.addEventListener('resize',fit11);window.visualViewport?.addEventListener('resize',fit11);fit11();
 pad11.oncontextmenu=e=>e.preventDefault();
 pad11.onpointerdown=e=>{
 if(id11!==null||inMenu||storyOpen||game.state.mode!=='play')return;
 e.preventDefault();pad11.setPointerCapture(e.pointerId);id11=e.pointerId;
 x11=e.clientX;y11=e.clientY;pad11.classList.add('on');
 const r=pad11.getBoundingClientRect(),shift=Math.max(45,Math.min(r.width-45,x11-r.left))-r.width/2;
 ring11.style.transform=tip11.style.transform='translateX('+shift+'px)';pad11.dataset.shift=shift;
 };
 pad11.onpointermove=e=>{
 if(e.pointerId!==id11)return;
 const dx=e.clientX-x11,dy=e.clientY-y11,d=Math.hypot(dx,dy),v=Math.min(1,Math.max(0,(d-4)/29))/(d||1);
 ax11=dx*v;ay11=dy*v;tip11.style.transform='translate('+(Number(pad11.dataset.shift)+ax11*27)+'px,'+ay11*27+'px)';
 };
 for(const k of ['pointerup','pointercancel','lostpointercapture'])pad11.addEventListener(k,e=>{if(e.pointerId===id11)stop11()});
// Mouse input is confined to the ground canvas. Mouse events allow two buttons on one pointer.
const mouse50={held:false,tap:false,x:0,y:0};
function release50(){mouse50.held=false;mouse50.tap=false}
function live50(){return portal.hidden&&!inMenu&&!storyOpen&&game.state.mode==='play'&&!document.querySelector('dialog[open]')}
function aimMouse50(e){
 const r=canvas.getBoundingClientRect(),k=Math.min(r.width/500,r.height/760);
 if(!k)return;
 mouse50.x=(e.clientX-r.left-r.width/2)/k+250;
 mouse50.y=(e.clientY-r.top-r.height/2)/k+380;
}
canvas.addEventListener('mousedown',e=>{
 if(e.sourceCapabilities?.firesTouchEvents||!live50()||![0,2].includes(e.button))return;
 e.preventDefault();
 if(e.button===2){action('salvo14');return}
 aimMouse50(e);mouse50.held=mouse50.tap=true;
});
window.addEventListener('mousemove',e=>{
 if(!mouse50.held)return;
 if(!(e.buttons&1)||!live50()){mouse50.held=false;return}
 aimMouse50(e)
});
window.addEventListener('mouseup',e=>{if(e.button===0)mouse50.held=false});
window.addEventListener('blur',release50);
document.addEventListener('visibilitychange',release50);
canvas.addEventListener('pointercancel',release50);
canvas.addEventListener('contextmenu',e=>{if(live50())e.preventDefault()});

 function clearInput(){release50();stop11();pressed.clear();keyboard.clear();setPressed();}
 function getInput(){const set=new Set([...pressed.values(),...keyboard]);const out=Object.fromEntries([...holdActions].map(a=>[a,set.has(a)]));if(id11!==null){out.x=ax11;out.y=ay11}
 if(mouse50.held||mouse50.tap){out.fire=true;out.pointer50=[mouse50.x,mouse50.y];mouse50.tap=false}
 return out;}
 function readSelection(){selectedMission=Math.min(10,Math.max(0,Math.floor(Number($('missionSelect')?.value)||0)));selectedDifficulty=$('difficultySelect')?.value||'normal';}
 function makeGame07(){return createGame({load54:kit54,seed:Math.floor(Math.random()*4294967296),mission:selectedMission,difficulty:selectedDifficulty,upgrades:profile07.upgrades,specialization:profile07.specialization});}
 function showProfile07(){
  val('specialization09',profile07.specialization);text('specializationDesc09',SPECIALIZATIONS09[profile07.specialization].desc);const lv=level07(profile07),pts=points07(profile07);text('profileLevel','УР. '+lv);text('profileXP',profile07.xp+' XP');text('profilePoints',pts+' очк.');
  text('tutorialStatus10',profile07.tutorial?'Пролог пройден':'5 шагов');text('campaignCleared08',profile07.cleared.length+'/11');text('heroXp07','Уровень '+lv+' · '+profile07.xp+' XP');text('heroPoints07','Доступно очков: '+pts);$('xpBar07').style.width=(profile07.xp>=900?100:profile07.xp%100)+'%';
  for(const [id,label] of [['vitality','Vitality'],['focus','Focus'],['efficiency','Efficiency']]){text('skill'+label+'07',profile07.upgrades[id]+' / 3');$('upgrade'+label+'07').disabled=pts<1||profile07.upgrades[id]>=3;}
 }
 function showMap07(){const m=DATA10.missions[selectedMission];text('mapTitle07',m.name);text('mapMechanism07',m.zone+' · '+m.mechanism);text('mapBrief07',m.brief);const best=profile07.best[selectedMission];text('mapRecord07',best?'Пройдено · лучший итог: функция '+best.func+' / безопасность '+best.safety:'Сектор ещё не завершён');
 for(let i=0;i<11;i++){const e=$('map'+i);e.setAttribute('aria-pressed',String(selectedMission===i));e.setAttribute('data-cleared',String(profile07.cleared.includes(i)));}}
 function selectRegion07(i){selectedRegion07=i;const data=[['Верхняя конечность',[0,1,2]],['Грудная стенка',[4,7,8]],['Тазобедренная область / бедро',[3,10]],['Колено / медиальная голень',[5,9]],['Брюшная стенка',[6,11]],['Плечевой пояс',[0,1,2]]][i];text('regionTitle07',data[0]);text('regionText07',data[1].map(n=>DATA10.modules[n].name+' — '+DATA10.modules[n].short).join(' · ')||'Обзор в атласе: выбор определяется клиническим контекстом.');for(let j=0;j<6;j++)$('region'+j).setAttribute('aria-pressed',String(i===j));}
 function mapMode07(region){regionMode07=region;text('mapExplainer07',region?'Выберите область для обзора связанных блокад.':'6 анатомических секторов · 5 сетевых сценариев');$('mapModeMission07').setAttribute('aria-pressed',String(!region));$('mapModeRegion07').setAttribute('aria-pressed',String(region));for(let i=0;i<11;i++)show('map'+i,!region);for(let i=0;i<6;i++)show('region'+i,region);show('networkMap08',!region);for(const id of ['missionPicker07','missionBrief07','startBtn'])show(id,!region);show('regionBrief07',region);if(region)selectRegion07(selectedRegion07);}
 function sourceLinks07(ids){return (ids||[]).map(id=>DATA10.sources.find(s=>s.id===id)).filter(Boolean).map(s=>'<a href="'+esc07(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc07(s.title)+'</a>').join(' · ')}
 function showCodex07(){const group=$('codexFilter07').value||'all',list=[];
  show('anatomyAtlas10',group==='anatomy');if(group==='anatomy')drawAtlas10();
  if(group==='bestiary'||group==='all'){const kinds=CLINICAL10.bestiary||BESTIARY10.map(([id,name,tip])=>({id,name,tip,kind:'Игровой противник'}));for(const e of kinds){const key='enemy10_'+e.id,img=REAL17_ASSETS[key]?'<img src="'+REAL17_ASSETS[key]+'" alt="">':'';list.push('<article class="codex-card '+(img?'bestiary10':'')+'">'+img+'<div><strong>'+esc07(e.name)+'</strong><p>'+esc07(e.role||e.kind||'')+' · '+esc07(e.tip)+'</p></div></article>');}for(const [i,m] of DATA10.missions.entries())list.push('<article class="codex-card"><strong>'+esc07(m.name)+' · Главный босс</strong><p>'+esc07(MOBILE_BOSSES[i].join(' / '))+'</p></article>');}

  if(group==='all'||group==='modules')for(const m of DATA10.modules)list.push('<article class="codex-card"><strong style="color:'+esc07(m.color)+'">'+esc07(m.name)+' · '+esc07(m.short)+'</strong><p>'+esc07(m.region)+' · '+esc07(m.role)+'</p><p>'+esc07(m.mechanism)+'</p><p class="codex-caution">'+esc07(m.caution)+'</p>'+sourceLinks07(m.sources)+'</article>');
  if(['all','pain','operations','anatomy'].includes(group))for(const v of DATA10.entries){const idx=DATA10.missions.findIndex(m=>m.id===v.unlock);if(group==='pain'&&idx>=4||group==='operations'&&idx<4&&!CLINICAL08.entries.includes(v)&&!CLINICAL09.entries.includes(v)&&!CLINICAL10.entries.includes(v)||group==='anatomy'&&!CLINICAL10.entries.includes(v))continue;const open=v.unlock==='start'||idx<0||profile07.cleared.includes(idx);list.push('<article class="codex-card'+(open?'':' codex-locked')+'"><strong>'+esc07(v.title)+'</strong>'+(open?'<p>'+esc07(v.text)+'</p>'+sourceLinks07(v.sourceIds):'<p>Откроется после '+esc07(DATA10.missions[idx].name)+'</p>')+'</article>');}
  if(group==='all'||group==='support')for(const v of DATA10.multimodal)list.push('<article class="codex-card"><strong>'+esc07(v.name)+'</strong><p>'+esc07(v.description)+'</p></article>');
  list.push('<p class="disclaimer">'+esc07(DATA10.disclaimer)+'</p>');$('codexList07').innerHTML=list.join('');
 }
 function switchTab07(tab){tab07=tab;for(const [t,label,pane] of [['map','Map','mapPanel07'],['hero','Hero','heroPanel07'],['codex','Codex','codexPanel07'],['awards','Awards','awardsPanel08'],['training','Training10','trainingPanel10'],['faq','FAQ10','faqPanel10']]){$('tab'+label).setAttribute('aria-pressed',String(t===tab));show(pane,t===tab);}
  showProfile07();if(tab==='map'){showMap07();mapMode07(regionMode07);}if(tab==='codex')showCodex07();if(tab==='awards')showAwards08();if(tab==='training')val('trainingMission10',selectedMission);
 }
 function pickMission07(i){if(!inMenu)return;selectedMission=Math.max(0,Math.min(10,i));val('missionSelect',selectedMission);readSelection();game=makeGame07();showMap07();updateUI(true)}

 function start(mission=null){if(introOpen101)return;if(mission!==null){selectedMission=mission;val('missionSelect',mission);selectedDifficulty=$('difficultySelect')?.value||selectedDifficulty;}else readSelection();
  tutorial10=false;clearInput();game=makeGame07();inMenu=false;storyOpen=true;awarded07=false;earned07=0;prevMode='';setupPlan08();updateUI(true);
 }
 function toMenu(){if(active25>=0){let tr=Math.floor(active25/3);active25=-1;clearInput();storyOpen=false;inMenu=true;stopMusic();tracks25(tr);return}let back20=run20;run20=false;tutorial10=false;clearInput();storyOpen=false;inMenu=true;regionMode07=false;stopMusic();switchTab07('map');updateUI(true);if(back20)hub20();}
 function startTraining10(kind,mission=0,guide=false){if(introOpen101)return;if(!['waves','arena','navigation'].includes(kind))return;selectedMission=Math.max(0,Math.min(10,Number(mission)||0));val('missionSelect',selectedMission);
 clearInput();tutorial10=guide;tutorialProgress10=0;game=createGame({mission:selectedMission,difficulty:guide?'easy':$('difficultySelect').value||'normal',training:kind,upgrades:profile07.upgrades,specialization:profile07.specialization});tutorialOrigin10={x:game.state.p.x,y:game.state.p.y};inMenu=false;storyOpen=false;awarded07=false;earned07=0;prevMode='';updateUI(true);if(kind==='navigation')action('navStart');}
 function updateTutorial10(){const s=game.state;show('tutorialHUD10',tutorial10&&!inMenu&&s.mode==='play');$('mobileGame07').classList.toggle('tutorialActive10',tutorial10&&!inMenu);if(!tutorial10)return;
 const done=[Math.hypot(s.p.x-tutorialOrigin10.x,s.p.y-tutorialOrigin10.y)>24,s.shots>0,s.scanUses>0,s.comboUses>0,s.nav.successes>0];
 while(tutorialProgress10<TUTORIAL10.length&&done[tutorialProgress10])tutorialProgress10++;
 if(tutorialProgress10>=TUTORIAL10.length){text('tutorialStep10','ГОТОВО');text('tutorialHint10','Вы освоили управление.');show('finishTutorial10',true);if(!profile07.tutorial){profile07.tutorial=true;persist07();}}else{text('tutorialStep10',(tutorialProgress10+1)+'/'+TUTORIAL10.length+' '+TUTORIAL10[tutorialProgress10][0]);text('tutorialHint10',mouse11.matches&&tutorialProgress10===0?'Ведите левый стик вверх или в сторону.':TUTORIAL10[tutorialProgress10][1]);show('finishTutorial10',false);}}
 function drawAtlas10(){drawAnatomy10($('atlasCanvas10').getContext('2d'),Number($('atlasRegion10').value)||0,420,300);}
 function enterStory(){if(!storyOpen||!planConfirmed08)return;storyOpen=false;clearInput();prevMode='';updateUI(true);}
 function dialogueText09(v){return Array.isArray(v)?v.map(o=>typeof o==='string'?o:[o.speaker||o.who||o.name||'',o.text||o.line||''].filter(Boolean).join(': ')).join('\n'):typeof v==='string'?v:'';}
 function renderIntro101(){const scene=INTRO101[introIndex101];storySetImage('introArt101',scene.image,scene.alt);text('introScene101',scene.kicker+' / '+INTRO101.length);text('introTitle101',scene.title);text('introBody101',scene.body);text('introQuote101',scene.quote);$('introBar101').style.width=((introIndex101+1)/INTRO101.length*100)+'%';$('introBack101').disabled=introIndex101===0;text('introNext101',introIndex101===INTRO101.length-1?'Начать обучение →':'Далее →');show('introMap101',introIndex101===INTRO101.length-1);$('overlay').scrollTop=0;}
 function openIntro101(){if(!inMenu)return;clearInput();introIndex101=0;introOpen101=true;renderIntro101();updateUI(true);}
 function closeIntro101(train=false){if(!introOpen101)return;introOpen101=false;profile07.introSeen=true;persist07();switchTab07('map');updateUI(true);$('overlay').scrollTop=0;if(train)startTraining10('waves',0,true);}
 function nextIntro101(){if(!introOpen101)return;if(introIndex101===INTRO101.length-1)closeIntro101(true);else{introIndex101++;renderIntro101();}}
 function backIntro101(){if(introOpen101&&introIndex101>0){introIndex101--;renderIntro101();}}
 function storySetImage(id,key,alt){const img=$(id);if(img&&(id==='storyImage'||id==='land20')){let m=id==='land20'?route20:game.state.mission;img.src=plates[6+Math.floor(m/2)];img.alt=ihText[6+Math.floor(m/2)][0];return}if(img&&REAL17_ASSETS[key]){img.src=REAL17_ASSETS[key];img.alt=alt;}}
 function sound(type){
   // Existing project uses synthesized non-musical, short signal effects. Keep audio optional.
   if(!musicEnabled)return;
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   try{if(!sfxCtx)sfxCtx=new AC();if(sfxCtx.state==='suspended')sfxCtx.resume().catch(()=>{});
   const now=sfxCtx.currentTime,osc=sfxCtx.createOscillator(),g=sfxCtx.createGain();
   const f=type==='combo'?540:type==='scan'?660:type==='dash'?170:type==='module'?440:type==='overdrive'?110:type==='gear'?320:360;
   osc.type=type==='overdrive'?'triangle':type==='dash'?'sawtooth':'sine';osc.frequency.setValueAtTime(f,now);osc.frequency.exponentialRampToValueAtTime(f*(type==='scan'?1.45:.60),now+.085);g.gain.setValueAtTime(.034,now);g.gain.exponentialRampToValueAtTime(.001,now+.12);osc.connect(g);g.connect(sfxCtx.destination);osc.start(now);osc.stop(now+.13);}
   catch(_){}
 }
 function startMusic(){if(!musicEnabled||typeof Audio==='undefined')return;try{if(!music){music=new Audio(MOBILE_SCORE);music.loop=true;music.volume=.25;}music.play()?.catch(()=>{});}catch(_){}}
 function stopMusic(){if(music)try{music.pause()}catch(_){}}
 function toggleMusic(){musicEnabled=!musicEnabled;const b=$('musicBtn');if(b){b.textContent=musicEnabled?'♫ Звук':'♫ Выкл';b.setAttribute('aria-pressed',String(musicEnabled));}if(musicEnabled&&!inMenu&&!storyOpen&&game.state.mode==='play')startMusic();else stopMusic();}
 function action(a,v){
  if(inMenu||storyOpen)return;
  if(['navConfirm','navMove'].includes(a)&&navOptions09.layer==='anatomy'&&game.state.mode==='navigation'){text('navHint09','Сначала вернитесь в режим фантома.');return;}
  if(a==='navConfirm'&&track44)return;if(a==='navCancel')stopNav44();if(a==='navConfirm'&&game.state.mode==='navigation'&&navImageQuality09(game.state,navOptions09)<55){text('navHint09','Недостаточная чёткость. Измените параметры изображения; затем подтвердите.');return;}
  if(a==='navMove'){game.action(a,v);drawNavigation08();return;}
  if(a==='navStart'){game.action(a);if(game.state.mode==='navigation')setupNav08();updateUI(true);return;}
  if(a==='pause'){if(game.state.mode==='play'){game.action('pause');clearInput();}else if(game.state.mode==='pause')game.action('resume');}
  else if(a==='module')game.action(v===undefined?'cycle':'module',v);
  else if(a==='gearSelect')game.action('gearSelect',v);
  else if(a==='support')game.action('support',v||$('supportSelect07').value||'education');
  else game.action(a,a==='navConfirm'?{clarity:navImageQuality09(game.state,navOptions09)}:v);
  if(['scan','dash','overdrive','module','gear','support','combo'].includes(a))sound(a);
  updateUI(true);
 }
 function updateHud(){
  const gs14=game.state;
  for(const b of document.querySelectorAll('.skills14 button')){
    const a=b.dataset.action,cd=gs14[a],mode=a==='pattern14';
    const label=mode?gs14.names14[cd]+'\n'+(gs14.rank14===3?'MAX':gs14.kills+'/'+[2,5,8][gs14.rank14]):(a==='salvo14'?'Ракеты':'Удар')+'\n'+(cd>0?Math.ceil(cd)+' с':a==='salvo14'?'▲ ×5':'◎');
    if(b.textContent!==label)b.textContent=label;b.disabled=!mode&&cd>0
  }
  const s=game.state, stats=[['Signal',s.signal],['Function',s.func],['Safety',s.safety],['Energy',s.energy],['Focus',s.focus]];
  for(const [key,v] of stats){const n=Math.max(0,Math.min(100,Math.round(v??0)));text('hud'+key,n);const bar=$('bar'+key);if(bar)bar.style.width=n+'%';}
  text('waveReadout08',s.lab55?'Лаборатория':s.boss?.parts55?fauna51[s.mission].name+' · '+(s.boss.step55+1)+'/4':mouse11.matches?((s.elite&&!s.eliteDefeated?'ЭЛИТА ':'Волна ')+s.wave+'/'+s.waveTotal+' · '+s.enemies.filter(e=>e.hp>0).length+' цел.'): (s.training?'ТРЕНИРОВКА · ':'')+(s.elite&&!s.eliteDefeated?'ЭЛИТА · ':'')+'ВОЛНА '+s.wave+'/'+s.waveTotal+' · Активны '+s.enemies.filter(e=>e.hp>0).length+' · '+({assisted:'разгрузка',reinforced:'усиление',base:'стандарт'}[s.waveTrend]||'стандарт'));$('navBtn08').disabled=inMenu||storyOpen||s.mode!=='play'||s.nav.cooldown>0; text('missionLabel',(s.training?'Тренировка · ':'')+(labels[s.mission]||labels[0]));text('progressLabel',s.elite&&!s.eliteDefeated?'ЭЛИТА · '+(s.elite.title||s.elite.type):s.boss?'БОСС '+(s.boss.parts55?(s.boss.step55+1)+'/4':(s.boss.phase+1)+'/3'):'УЗЛЫ '+s.kills+'/'+s.gate);
  text('moduleLabel',s.active===4?'PARA':moduleNames[s.active]||moduleNames[0]);val('moduleSelect07',s.active);$('moduleSelect07').disabled=inMenu||storyOpen||s.mode!=='play';text('moduleRole',moduleRoles[s.active]||moduleRoles[0]);
  text('contextLabel',s.lab55?'1 · Ремонт     2 · Форсаж':s.boss?.parts55&&s.boss.transition>0?'7 / 8 · пушки   9 · броня':s.boss?.needsSupport&&!s.supportDone&&s.boss.transition<=0?'Фаза требует поддержки: '+PROFILE07_SUPPORT[s.supportNeeded]+(s.supportCD>0?' · '+Math.ceil(s.supportCD)+'с':''):s.noticeT>0?s.notice:(s.boss?(s.mission===10&&s.boss.phase===2?'Контроль '+Math.round(s.boss.control||0)+'% · сочетание сигналов и поддержка':'Чёткий скан → подходящий модуль'):s.kills>=s.gate?'Автоход к арене':'Автоход · маневрируйте'));
  val('comboModule09',s.comboModule);$('comboModule09').disabled=inMenu||storyOpen||s.mode!=='play';$('comboBtn09').disabled=inMenu||storyOpen||s.mode!=='play'||s.comboCD>0||s.active===s.comboModule||s.energy<(s.comboCost||0)||s.focus<(s.comboFocusCost||0);text('comboState09',s.active===s.comboModule?'СМЕНИТЬ':s.comboCD>0?Math.ceil(s.comboCD)+'с':s.energy<(s.comboCost||0)?'ЭНЕРГИЯ':s.focus<(s.comboFocusCost||0)?'ФОКУС':s.comboCost+'Э/'+s.comboFocusCost+'Ф');text('gearLabel',gearNames[s.gear]||gearNames[0]);val('gearSelect',s.gear);
  text('scanState',s.scanCD>0?Math.ceil(s.scanCD)+'с':'ГОТОВ');
  text('dashState',s.p.dashCD>0?Math.ceil(s.p.dashCD)+'с':'ГОТОВ');
  text('overState',s.overCD>0?Math.ceil(s.overCD)+'с':s.focus>=55?'ГОТОВ':Math.round(s.focus)+'/55');
  text('gearState',s.gearCD?.[s.gear]>0?Math.ceil(s.gearCD[s.gear])+'с':'ГОТОВ');
  updateTutorial10();const chronic=!inMenu&&!storyOpen&&s.mission>=2;
  show('supportControls07',chronic);$('mobileGame07').classList.toggle('chronic07',chronic);
  text('supportState07',s.supportCD>0?Math.ceil(s.supportCD)+'с':'ГОТОВ');
  $('supportBtn07').disabled=s.supportCD>0;
  for(const b of document.querySelectorAll('[data-module]')){const on=Number(b.dataset.module)===s.active;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));}
  for(const b of buttons)if(!holdActions.has(b.dataset.action)){
   const a=b.dataset.action;
   const ready=a==='scan'?s.scanCD<=0:a==='dash'?s.p.dashCD<=0:a==='overdrive'?s.focus>=55&&s.overCD<=0:a==='gear'?!(s.gearCD?.[s.gear]>0):a==='combo'?s.comboCD<=0:true;
   b.classList.toggle('cooldown',!ready);
  }
  const gs=$('gearSelect');if(gs&&gs.options){for(let i=0;i<gs.options.length;i++){const unlocked=Array.isArray(s.gearUnlock)?s.gearUnlock[i]:i===0||s.kills>=i*2;gs.options[i].disabled=!unlocked;}}
 }
 function updateUI(force=false){
  const s=game.state;updateHud();
  if(!inMenu&&!storyOpen&&s.mode==='win'&&!s.training&&!awarded07){award51(s);earned07=award07(profile07,s);awarded07=true;persist07();showProfile07();}
  if(active25>=0&&!inMenu&&s.mode==='win'){finish25();return}if(run20&&!review20&&s.mode==='win'){debrief20();return}
  const mode=introOpen101?'intro':inMenu?'menu':storyOpen?'story':s.mode;if(!force&&mode===prevMode)return;
  if(mode!==prevMode)clearInput();if(mode!=='play'&&$('aidDialog').open)$('aidDialog').close();if(mode!=='play'&&$('kit12').open)$('kit12').close();prevMode=mode;fit11();$('mobileGame07').classList.toggle('menu08',mode==='menu');$('mobileGame07').classList.toggle('fullOverlay08',mode!=='menu'&&mode!=='play');
  show('overlay',mode!=='play');show('menuPanel',mode==='menu');show('introPanel101',mode==='intro');show('storyPanel',mode==='story');show('resultPanel',!['intro','menu','play','story','navigation'].includes(mode));show('navPanel08',mode==='navigation');if(mode==='navigation'){stopMusic();drawNavigation08();return;}
  if(mode==='intro'){stopMusic();return;}
  if(mode==='story'){const story=STORY06[s.mission];storySetImage('storyImage',story.introImage,story.introAlt);text('storyDistrict',story.name);text('storyTitle',story.intro);text('storyText',story.introText);text('storyQuote',story.quote);text('storyDialogue09',dialogueText09(CLINICAL09.dialogues[s.mission]?.brief));stopMusic();return;}
  if(mode==='play'){startMusic();return;}stopMusic();
  if(mode==='menu'){showProfile07();showMap07();return;}
  show('resultXP07',mode==='win');if(mode==='win'&&s.training)text('resultXP07','Тренировка завершена · без XP');else if(mode==='win')text('resultXP07','+'+earned07+' XP · Уровень '+level07(profile07)+' · Атлас обновлён'+(s.mission>=2?' · Поддержка: '+s.supportUses:''));
  show('resultDialogue09',mode==='win'&&!s.training);if(mode==='win')text('resultDialogue09',dialogueText09(CLINICAL09.dialogues[s.mission]?.debrief));show('outroImage',mode==='win'&&!s.training);show('outroText',mode==='win'&&!s.training);if(mode==='win'&&!s.training){const story=STORY06[s.mission];storySetImage('outroImage',s.mission===10&&REAL17_ASSETS.story10_ending?'story10_ending':story.outroImage,story.outroAlt);text('outroText',story.outroText);}
  const isCrisis=mode==='crisis',isPause=mode==='pause',isEnd=mode==='win'||mode==='lose';
  text('overlayTitle',isPause?'Пауза':isCrisis?s.reviewed?'Переоценка выполнена':'КЛИНИЧЕСКИЙ TIMEOUT':mode==='win'?(s.training?'Упражнение завершено':s.mission===10?'РАВНОВЕСИЕ ДОСТИГНУТО':'Сигнал под контролем'):'Миссия остановлена');
  text('overlayText',mode==='win'&&s.training?'Упражнение завершено. Результат не влияет на кампанию.':isPause?'Прогресс сохранён. Продолжите, когда готовы.':isCrisis?s.reviewed?'Вы приняли остаточный сигнал и пересмотрели игровой резерв. Можно продолжить.':s.crisis==='system'?'Условный игровой резерв нестабилен. Сначала оцените ситуацию.':'Покрытие неполное. Оцените остаточный сигнал и продолжите с учётом цели.':mode==='win'?'Боль '+Math.round(s.signal)+' · Функция '+Math.round(s.func)+' · Безопасность '+Math.round(s.safety)+'. Остаточная боль может сохраняться.':'Условный ресурс безопасности исчерпан. Попробуйте новую тактику.');
  if((isPause||isEnd)&&s.bm29){
   const b=s.bm29;
   $('overlayText').textContent+=' · BM / '+b.label+(b.pct?' · '+['Дополнительный урон','Сохранено защиты','Сэкономлено энергии'][b.kind]+' '+b.total.toFixed(1):'');
 }
 show('backBM29',!!s.bm29&&(isPause||isEnd));
 show('forge54',mode==='win'&&!!s.rig54);
 if(mode==='win'&&s.rig54){text('forge54','Мастерская　 +'+s.purse54+' ◈　 +'+s.pts54+' очк.');$('forge54').onclick=()=>shop54(()=>{hide20();updateUI(true)})}
 show('talk20',isPause&&run20);show('resumeBtn',isPause);show('reviewBtn',isCrisis&&!s.reviewed);show('continueBtn',isCrisis&&s.reviewed);show('restartBtn',isEnd);show('nextBtn',active25<0&&mode==='win'&&!s.training&&s.mission<10);show('pauseFAQ10',isPause);show('menuBtn',!isCrisis&&!s.cl30);
 text('menuBtn',s.quick45?'Главная · NOCICEPTOR':'В меню');
 show('bridge45',!!s.quick45&&(isPause||isEnd));
 if(s.expedition51!=null&&(isPause||isEnd)){show('nextBtn',false);text('menuBtn',s.mode==='win'?'К следующему сектору':'К маршруту')}
 if(s.quick45&&(isPause||isEnd)){show('nextBtn',false);$('overlayText').textContent+=' В кампании вы защищаете запись пациента. Пройдите обследование, чтобы усилить аватара.'}
 show('backCL30',!!s.cl30&&(isPause||isEnd));
 if(s.cl30&&(isPause||isEnd)){
   const v=s.cl30;
   show('restartBtn',false);show('nextBtn',false);
   text('backCL30',isPause?'Закончить бой и перейти к разбору':'Разбор случая');
   text('overlayText',v.name+' · '+v.score+'/100 · Пробелов на карте '+v.gaps+
    '. Темп подготовки атак врага +'+v.tempo+'%. Урон снарядов +'+v.power+'% (добавлено '+v.extra.toFixed(1)+'). '+
    (v.combo?'Комбо · входящий урон и перезарядка двойного импульса −20%. Сохранено защиты '+v.saved.toFixed(1)+'.':'Без комбо.')+
    (isPause?' Выход к разбору завершит бой без победы.':''));
 }
 if(s.cl30?.world!=null&&(isPause||isEnd)){
 $('overlayText').textContent+=' · '+worlds40[s.cl30.world].name+' · '+s.cl30.skill;
 victory40(s)
 }
 if(s.pulse35&&(isPause||isEnd))$('overlayText').textContent+=s.pulse35===1?' · ПУЛЬС · щит активен':' · ПУЛЬС · одно попадание поглощено';
 }
 for(const b of buttons){
  const a=b.dataset.action;if(holdActions.has(a)){
   b.addEventListener('pointerdown',e=>{if(inMenu||storyOpen||game.state.mode!=='play')return;e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}pressed.set(e.pointerId,a);setPressed();});
   for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>{pressed.delete(e.pointerId);setPressed();});
   b.addEventListener('contextmenu',e=>e.preventDefault());
  }else b.addEventListener('click',()=>{
 if(a==='module'&&mouse11.matches){clearInput();text('sound13',musicEnabled?'Звук включён':'Звук выключен');$('kit12').showModal();return}action(a)
 });
 }
 for(const b of document.querySelectorAll('[data-module]'))b.addEventListener('click',()=>action('module',Number(b.dataset.module)));
 $('gearSelect')?.addEventListener('change',e=>action('gearSelect',Number(e.target.value)));
 $('startBtn')?.addEventListener('click',()=>start());
 $('storyEnter')?.addEventListener('click',enterStory);
 $('pauseBtn')?.addEventListener('click',()=>action('pause'));
 $('musicBtn')?.addEventListener('click',toggleMusic);
 $('resumeBtn')?.addEventListener('click',()=>action('resume'));
 $('reviewBtn')?.addEventListener('click',()=>action('review'));
 $('continueBtn')?.addEventListener('click',()=>action('continue'));
 $('restartBtn')?.addEventListener('click',()=>{if(game.state.expedition51!=null)return fight51(game.state.expedition51);if(game.state.quick45){start(0);planConfirmed08=true;enterStory();game.state.quick45=true}else if(game.state.training)startTraining10(game.state.training,game.state.mission,tutorial10);else start(game.state.mission)});
 $('nextBtn')?.addEventListener('click',()=>start(Math.min(10,game.state.mission+1)));
 $('menuBtn')?.addEventListener('click',()=>{const quick=game.state.quick45,line=game.state.expedition51!=null;toMenu();if(line)route51();else if(quick)home45()});$('bridge45').onclick=()=>{toMenu();legend45(0)};$('backCL30').onclick=()=>{
   const s=game.state;
   if(!s.cl30||!['win','lose','pause'].includes(s.mode)||inMenu)return;
   const won=s.mode==='win';victory40(s);toMenu();debrief30(won)
 };
 $('backBM29').onclick=()=>{toMenu();start27()};
 $('missionSelect')?.addEventListener('change',()=>{if(inMenu){readSelection();pickMission07(selectedMission);}});
 for(let i=0;i<11;i++)$('map'+i).addEventListener('click',()=>pickMission07(i));for(let i=0;i<6;i++)$('region'+i).addEventListener('click',()=>selectRegion07(i));
 $('mapModeMission07').addEventListener('click',()=>mapMode07(false));$('mapModeRegion07').addEventListener('click',()=>mapMode07(true));
 $('regionAtlas07').addEventListener('click',()=>{val('codexFilter07','modules');switchTab07('codex');});
 $('moduleSelect07').addEventListener('change',e=>action('module',Number(e.target.value)));
 $('comboModule09').addEventListener('change',e=>action('comboModule',Number(e.target.value)));
 $('specialization09').addEventListener('change',e=>{if(inMenu&&Object.hasOwn(SPECIALIZATIONS09,e.target.value)){profile07.specialization=e.target.value;persist07();showProfile07();game=makeGame07();updateUI(true);}});
 for(const [id,t] of [['tabMap','map'],['tabHero','hero'],['tabCodex','codex'],['tabAwards','awards'],['tabTraining10','training'],['tabFAQ10','faq']])$(id).addEventListener('click',()=>switchTab07(t));
 for(const [id,label] of [['vitality','Vitality'],['focus','Focus'],['efficiency','Efficiency']])$('upgrade'+label+'07').addEventListener('click',()=>{if(inMenu&&buyUpgrade07(profile07,id)){persist07();showProfile07();game=makeGame07();}});
 $('codexFilter07').addEventListener('change',showCodex07);
 $('atlasRegion10').addEventListener('change',drawAtlas10);
 $('introReplay101').addEventListener('click',openIntro101);
 $('introSkip101').addEventListener('click',()=>closeIntro101());
 $('introBack101').addEventListener('click',backIntro101);
 $('introNext101').addEventListener('click',nextIntro101);
 $('introMap101').addEventListener('click',()=>closeIntro101());
 $('tutorialShortcut10').addEventListener('click',()=>switchTab07('training'));
 $('trainingMission10').innerHTML=DATA10.missions.map((m,i)=>'<option value="'+i+'">'+(i+1)+' · '+esc07(m.name)+'</option>').join('');
 $('trainingSelect10').addEventListener('change',e=>text('trainingInfo10',({waves:'Все волны и одна элитная встреча, без главного босса.',arena:'Сразу три формы главного босса.',navigation:'Отдельная задача УЗ-фантома.'}[e.target.value]||'')+' Без XP.'));
 $('trainingStart10').addEventListener('click',()=>startTraining10($('trainingSelect10').value,Number($('trainingMission10').value)));
 $('tutorialStart10').addEventListener('click',()=>startTraining10('waves',0,true));
 $('finishTutorial10').addEventListener('click',()=>{if(tutorialProgress10>=TUTORIAL10.length)toMenu();});
 $('faqList10').innerHTML=FAQ10.map(([q,a])=>'<details class="faq10"><summary>'+esc07(q)+'</summary><p>'+esc07(a)+'</p></details>').join('');
 $('pauseFAQBody10').innerHTML=FAQ10.slice(1,6).map(([q,a])=>'<details class="faq10"><summary>'+esc07(q)+'</summary><p>'+esc07(a)+'</p></details>').join('');
 storySetImage('prologueArt10',REAL17_ASSETS.story10_prologue?'story10_prologue':'story_m1_intro','Художественный пролог');


 let planConfirmed08=true, navDrag08=false;
 function showAwards08(){let n=0;$('awardsList08').innerHTML=ACHIEVEMENTS08.map(a=>{const ok=a.check(profile07);n+=Number(ok);return '<article class="award08 '+(ok?'earned08':'')+'"><strong>'+esc07(a.title)+'</strong><small>'+(ok?'ПОЛУЧЕНО':'НЕ ОТКРЫТО')+'</small><p>'+esc07(a.desc)+'</p></article>'}).join('');text('awardCount08',n+' / '+ACHIEVEMENTS08.length+' открыто');}
 function setupPlan08(){const p=DATA10.missions[game.state.mission].plan;planConfirmed08=!p;show('planPanel08',!!p);$('storyEnter').disabled=!!p;show('planFeedback08',false);if(p){text('planQuestion08',p.question);$('planSelect08').innerHTML='<option value="">Выберите план</option>'+p.options.map(o=>'<option value="'+esc07(o.id)+'">'+esc07(o.label)+'</option>').join('');val('planSelect08','');$('planConfirm08').disabled=false;$('planSelect08').disabled=false;}}
 $('planConfirm08').addEventListener('click',()=>{const p=DATA10.missions[game.state.mission].plan,o=p?.options.find(o=>o.id===$('planSelect08').value);if(!storyOpen||planConfirmed08||!o)return;game.action('plan',{module:o.module,goal:o.goal});planConfirmed08=true;show('planFeedback08',true);text('planFeedback08',o.explanation+(o.id===p.answer?' · Игровая цель согласована.':' · Альтернативный игровой план.'));$('storyEnter').disabled=false;$('planConfirm08').disabled=true;$('planSelect08').disabled=true;});
 const navCanvas08=$('navCanvas08'),navCtx08=navCanvas08.getContext('2d');
 let navOptions09={gain:50,depth:50,probe:50,layer:'bmode'};
 for(const key of ['gain','depth','probe','layer'])$(key+'09').addEventListener(key==='layer'?'change':'input',e=>{navOptions09[key]=key==='layer'?e.target.value:Number(e.target.value);if(key!=='layer')text(key+'Val09',navOptions09[key]);drawNavigation08();});

 function drawNavigation08(){const n=game.state.nav;drawNav10(navCtx08,game.state,420,300,navOptions09);const anatomy=navOptions09.layer==='anatomy';if(!anatomy)shaft44();else stopNav44();show('navAnatomyNote10',anatomy);show('navMetrics10',!anatomy);show('navAdjust10',!anatomy);const clarity=navImageQuality09(game.state,navOptions09);text('navClarity09',Math.round(clarity)+'%');$('navConfirm08').disabled=!!track44||anatomy||clarity<55;text('navQuality08',Math.round(n.quality)+'%');text('navArtifact08',({shadow:'Тень',reverb:'Повторы',anisotropy:'Анизотропия'}[n.artifact]||'Нет'));}
 function setupNav08(){stopNav44();navOptions09={gain:50,depth:50,probe:50,layer:'bmode'};for(const k of ['gain','depth','probe']){val(k+'09',50);text(k+'Val09',50);}val('layer09','bmode');const preset=typeof navPreset09==='function'?navPreset09(game.state):null;text('navHint09',game.state.difficulty==='easy'&&preset?'Подсказка: усиление '+preset.gain+' · глубина '+preset.depth+' · угол '+preset.probe:'Настройте чёткость не ниже 55%, затем совместите метку.');const q=DATA10.missions[game.state.mission].nav;show('navQuiz08',!!q);text('navFeedback08','');if(q){text('navQuestion08',q.question);$('navAnswer08').innerHTML='<option value="">Выберите ответ</option>'+q.options.map(o=>'<option value="'+esc07(o.id)+'">'+esc07(o.label)+'</option>').join('');val('navAnswer08','');}}
 $('navCheck08').addEventListener('click',()=>{const q=DATA10.missions[game.state.mission].nav,o=q?.options.find(o=>o.id===$('navAnswer08').value);if(o)text('navFeedback08',o.explanation);});
 function moveNav08(dx,dy){stopNav44();const n=game.state.nav;action('navMove',{x:Math.max(0,Math.min(1,n.x+dx*.035)),y:Math.max(0,Math.min(1,n.y+dy*.035))});}
 let track44=null,step44=0;
 function stopNav44(){
  cancelAnimationFrame(step44);track44=null;$('navStop44').hidden=true
 }
 function tick44(ms){
  const u=track44;
  if(!u||u.state!==game.state||game.state.mode!=='navigation'||navOptions09.layer==='anatomy'){stopNav44();return}
  if(document.hidden){u.last=0;step44=requestAnimationFrame(tick44);return}
  u.k=Math.min(1,u.k+(u.last?Math.min(85,ms-u.last):0)/940);u.last=ms;
  const pt={x:.025+(u.x-.025)*u.k,y:.10+(u.y-.10)*u.k};
  if(u.k===1)stopNav44();
  action('navMove',pt);
  if(track44)step44=requestAnimationFrame(tick44)
 }
 function pointerNav08(e){
  if(navOptions09.layer==='anatomy')return;
  const r=navCanvas08.getBoundingClientRect();
  const x=Math.max(.055,Math.min(.95,(e.clientX-r.left)/r.width)),y=Math.max(.11,Math.min(.91,(e.clientY-r.top)/r.height));
  if(track44){track44.x=x;track44.y=y;return}
  track44={x,y,k:0,last:0,state:game.state};
  $('navStop44').hidden=false;tick44(performance.now())
 }
 $('navStop44').onclick=()=>{stopNav44();drawNavigation08()};
 function shaft44(){
  const n=game.state.nav,g=navCtx08;
  g.save();g.lineWidth=4;g.strokeStyle='#162030';g.beginPath();g.moveTo(10,30);g.lineTo(n.x*420,n.y*300);g.stroke();
  g.lineWidth=1.65;g.strokeStyle='#c9faff';g.stroke();
  if(track44){g.setLineDash([4,5]);g.strokeStyle='#ffc981';g.beginPath();g.moveTo(n.x*420,n.y*300);g.lineTo(track44.x*420,track44.y*300);g.stroke()}
  g.restore()
 }

 navCanvas08.addEventListener('pointerdown',e=>{e.preventDefault();navDrag08=true;try{navCanvas08.setPointerCapture(e.pointerId)}catch(_){}pointerNav08(e)});
 navCanvas08.addEventListener('pointermove',e=>{if(navDrag08)pointerNav08(e)});for(const evt of ['pointerup','pointercancel','lostpointercapture'])navCanvas08.addEventListener(evt,()=>navDrag08=false);
 for(const [id,x,y] of [['navLeft08',-1,0],['navRight08',1,0],['navUp08',0,-1],['navDown08',0,1]])$(id).addEventListener('click',()=>moveNav08(x,y));
 $('navBtn08').addEventListener('click',()=>action('navStart'));$('navConfirm08').addEventListener('click',()=>action('navConfirm'));$('navCancel08').addEventListener('click',()=>action('navCancel'));
 storySetImage('mapImage07',REAL17_ASSETS.map08?'map08':'map07','Схематичная художественная карта тела и распределённой сети');storySetImage('heroProfileImg07','hero06_idle','Герой NOCICEPTOR');text('profileSave07',profileStorage?'Прогресс сохраняется в этом браузере.':'Прогресс доступен в этой сессии.');switchTab07('map');
 window.addEventListener('keydown',e=>{if(!portal.hidden)return;if($('kit12').open||$('aidDialog').open)return;if(introOpen101){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();if(!e.repeat){if(e.key==='ArrowRight'&&introIndex101<INTRO101.length-1)nextIntro101();else if(e.key==='ArrowLeft')backIntro101();}}return;}if(!inMenu&&!storyOpen&&game.state.mode==='navigation'){if(['SELECT','INPUT'].includes(e.target?.tagName))return;const k=physical48(e),d={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}[k];if(d){e.preventDefault();moveNav08(...d);}else if(k==='escape')action('navCancel');else if(k==='enter')action('navConfirm');return;}if(storyOpen){if(['SELECT','INPUT','TEXTAREA'].includes(e.target?.tagName))return;if(e.key==='Enter'&&!e.repeat){e.preventDefault();enterStory();}return;}if(inMenu||e.target&&['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;const k=physical48(e),a=keyMap[k];if(k==='n'){if(!e.repeat)action('navStart');return;}if(!a&&'1234567890-='.includes(k)&&k.length===1){if(!e.repeat)action('module','1234567890-='.indexOf(k));return;}if(!a)return;e.preventDefault();if(holdActions.has(a)){keyboard.add(a);setPressed();}else if(!e.repeat)action(a);});
 window.addEventListener('keyup',e=>{const a=keyMap[physical48(e)];if(a){keyboard.delete(a);setPressed();}});
 window.addEventListener('blur',()=>{clearInput();if(portal.hidden&&!inMenu&&!storyOpen&&game.state.mode==='play')action('pause');});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();if(!inMenu&&!storyOpen&&game.state.mode==='play')action('pause');}});
 $('aid13').onclick=()=>{
 clearInput();const s=game.state;
 text('aidHint',s.supportNeeded&&!s.supportDone?'Для этой фазы требуется '+PROFILE07_SUPPORT[s.supportNeeded]:s.supportCD>0?'До следующего применения '+Math.ceil(s.supportCD)+' с. Вернитесь в бой для восстановления.':'Выберите действие. Бой приостановлен.');
 $('aidDialog').showModal()
 };
 $('back13').onclick=()=>$('aidDialog').close();
 $('supportBtn07').addEventListener('click',()=>{if($('aidDialog').open)$('aidDialog').close()});
 $('aidDialog').onclose=()=>{clearInput();last=0};
 $('sound13').onclick=()=>{toggleMusic();text('sound13',musicEnabled?'Звук включён':'Звук выключен')};
 $('done12').onclick=()=>$('kit12').close();
 $('kit12').onclose=()=>{clearInput();last=0};
 let lastRenderedMode09='';
 function frame(ts){if(!portal.hidden){last=ts;requestAnimationFrame(frame);return}
   if(game.state.cut44>ts){last=ts;requestAnimationFrame(frame);return}if(!last)last=ts;if(!inMenu&&!storyOpen&&game.state.mode==='play')adapt42(ts-last);let dt=Math.min(.10,(ts-last)/1000);last=ts;
   if(!$('aidDialog').open&&!$('kit12').open&&!inMenu&&!storyOpen&&game.state.mode==='play'){acc+=Math.max(0,dt);let n=0;while(acc>=1/60&&n++<6&&game.state.mode==='play'){game.step(1/60,getInput());acc-=1/60;}}
   else acc=0;
   // Redraw battle continuously; freeze the background behind overlays to reduce mobile workload.
   if(ts-hudAt>85||prevMode!==(introOpen101?'intro':!inMenu?(storyOpen?'story':game.state.mode):'menu')){updateUI();hudAt=ts;}
   for(const e of game.drainEvents())if(['shoot','node','hurt','phase','comboBurst'].includes(e.type)&&ts-lastSound>100){sound(e.type);lastSound=ts;}
   const displayMode=introOpen101?'intro':inMenu?'menu':storyOpen?'story':game.state.mode;if(displayMode==='play'||displayMode!==lastRenderedMode09)renderMobile(ctx,game.state);lastRenderedMode09=displayMode;
   requestAnimationFrame(frame);
 }
 window.addEventListener('keydown',e=>{
 if(inMenu||!portal.hidden||e.repeat)return;
 const g=game.state;
 if(g.lab55&&['Digit1','Digit2'].includes(e.code))game.action('lab55',+e.code.slice(-1));
 else if(e.code==='KeyL'&&g.wall55&&!g.wall55.open)g.targetWall55=!g.targetWall55;
 else if(g.boss&&['Digit7','Digit8','Digit9'].includes(e.code))game.action('lock55',+e.code.slice(-1)-7)
 });
 function choose43(i){
  if(inMenu||storyOpen||!portal.hidden||game.state.mode!=='play'||!game.state.boss)return;
  game.action('aim43',i)
 }
 canvas.addEventListener('pointerdown',e=>{
 const state=game.state,b=state.boss;if(e.button!==0)return;
 const a=canvas.getBoundingClientRect(),k=Math.min(a.width/500,a.height/760);
 const x=(e.clientX-a.left-a.width/2)/k+250,y=(e.clientY-a.top-a.height/2)/k+380;
 if(state.lab55){if(y>164&&y<478)game.action('lab55',x<250?1:2);return}
 const w=state.wall55;state.targetWall55=w&&!w.open&&Math.hypot(w.x-x,w.y-y)<49;
 if(!b)return;
 const hit=b.parts55?.findIndex(a=>a.hp&&Math.hypot(b.x+a.x-x,b.y+a.y-y)<29);
 if(hit>=0){game.action('lock55',hit);return}
 if(Math.abs(y-b.y)<100&&Math.abs(x-b.x)<175)choose43(Math.abs(x-b.x)<42?0:Math.sign(x-b.x))
 });
 window.addEventListener('keydown',e=>{if(['KeyZ','KeyV'].includes(e.code)&&!e.repeat)choose43(e.code==='KeyZ'?-1:1);if(e.code==='KeyG')choose43(0)})

 const portal=$('space20');
let route20=0,flight20=null,hold20=false,run20=false,review20=false,rings20=0,log20=[{},{}],seed20=991;
try{let data=JSON.parse(vault60.getItem('p20log'));if(Array.isArray(data)&&data.length===2)log20=data}catch{}
function save20(){try{vault60.setItem('p20log',JSON.stringify(log20))}catch{}}
const cases20=[
 ['THE CRUSHER','Предплечье и кисть','Собор сигналов','Хочу поспать хотя бы час. После операции ноет у запястья.','Карта показывает сигнал у запястья. Отдельно проверьте, не возникла ли новая жалоба.','Ноет меньше, но под повязкой теперь давит всё сильнее.','Передать случай команде','Бой остановлен. Причина давления неизвестна. Команда получила сообщение для повторной оценки.','Территория предплечья','Вся рука без исключений'],
 ['DELTA TITAN','Плечевой пояс','Кузница Дельты','Мне хочется самому надеть рубашку. Когда сижу, почти не болит.','Сопоставьте сигнал в области плеча с задачей пациента. Облегчение в покое не отвечает на вопрос о движении.','Сидеть легче. Надеть рубашку без помощи пока не получается.','Уточнить цель вместе','«Помогите мне надеть рубашку, а застегнуть попробую сам». Вы согласовали промежуточную цель. Исходная задача остаётся открытой.','Только ощущения в покое','Движение при одевании']
];
function b20(label,act,cls=''){return '<button type="button" class="'+cls+'" data-go="'+act+'">'+label+'</button>'}
function show20(html){if(clear26){clear26();clear26=null}const v=$('film26');if(v){v.pause();v.removeAttribute('src');v.load()}portal.hidden=false;document.body.classList.add('orbit20');portal.innerHTML=html;portal.scrollTop=0}
function hide20(){portal.hidden=true;portal.replaceChildren();document.body.classList.remove('orbit20');last=0}
function planet20(){
 const cn=$('globe20'),g=cn.getContext('2d'),W=cn.width=920,H=cn.height=640;
 function rnd(){seed20=seed20*16807%2147483647;return seed20/2147483647}
 seed20=447;
 function disk(x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()}
 const halo=g.createRadialGradient(460,314,210,460,314,317);halo.addColorStop(0,'#427b8e');halo.addColorStop(1,'#05101c00');disk(460,314,318,halo);
 for(let n=0;n<470;n++)disk(rnd()*W,rnd()*H,rnd()*1.9,'#bbdffe9e');
 function orbit(a,b){g.beginPath();g.ellipse(460,314,439,110,-.31,a,b);g.strokeStyle='#8cdace90';g.lineWidth=2;g.stroke()}
 orbit(Math.PI,Math.PI*2);
 let im=g.createImageData(504,504);
 for(let y=0;y<504;y++)for(let x=0;x<504;x++){
 const X=x/252-1,Y=y/252-1,Z=Math.sqrt(1-X*X-Y*Y);if(!Z)continue;
 const U=Math.atan2(X,Z),V=Math.asin(Y),p=U*4+Math.sin(V*11)+.26*Math.sin(U*17+V*21)+.13*Math.sin(58*U-43*V),q=V*8+Math.cos(U*7)+.24*Math.sin(p*3+V*19),h=Math.sin(p+Math.cos(q*2))+.5*Math.cos(q*3)+.23*Math.sin(p*9+q*7)+rnd()*.23;
 const a=Math.max(0,-X*.76-Y*.59+Z*.21),l=(1-Z)**3,cloud=Math.sin(q*2.7+Math.sin(U*7+q*.4)+.4*Math.sin(p*8)+rnd()*.5);
 let co=h>.28?[66+h*35,122+h*27,118+h*14]:[14,68,99];
 if(Math.abs(Y)>.89||cloud>.89)co=[176,207,218];
 if(a<.19&&h>.22&&rnd()>.945)co=[1320,710,274];
 const i=(y*504+x)*4;for(let j=0;j<3;j++)im.data[i+j]=[3,9,17][j]+co[j]*(a+.085)+l*[80,192,255][j]*(.44+a);im.data[i+3]=255
 }
 let off=document.createElement('canvas');off.width=off.height=504;off.getContext('2d').putImageData(im,0,0);g.drawImage(off,208,62);orbit(0,Math.PI);
 for(const [i,[x,y]] of [[302,276],[570,373]].entries()){const col=i===route20?'#fff3c5':'#8fdcd7';g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.arc(x,y,i===route20?22:14,0,7);g.stroke();disk(x,y,7,col);const u=i?1:-1;g.beginPath();g.moveTo(x,y);g.lineTo(x+u*70,y-60);g.lineTo(x+u*161,y-60);g.stroke();g.fillStyle=col;g.font='bold 24px monospace';g.fillText('0'+(i+1),x+u*140-16,y-74)}
}
window.groundIH=function(root,art,onStage,onExit,stage=0){
 const host=document.createElement('div');root.replaceChildren(host);host.id='ihPlay';
 host.innerHTML=`<style>
#ihPlay{position:absolute;inset:0;background:#040c16;display:flex;align-items:center;flex-direction:column;color:#fff;font:600 13px system-ui;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);user-select:none;touch-action:none}
#ihPlay *{box-sizing:border-box}
#ihPlay .ihBar{display:flex;align-items:center;gap:8px;width:min(100%,760px);padding:6px 10px;background:#071423;flex:none}
#ihPlay button{border-radius:12px;padding:0 10px;min-width:46px;min-height:46px;background:#132a3a;border:1px solid #386277;color:#efffff;font:bold 14px system-ui;touch-action:none}
#ihPlay button:active{transform:scale(.97)}
#ihPlay button:disabled{opacity:.65}
#ihPlay canvas{cursor:crosshair}
 #ihPlay #ihGun,#ihPlay #ihRocket{flex:1.3;background:linear-gradient(#943b23,#6c2017);border-color:#ffad81}
 #ihPlay #ihGun.lit53{background:#bb591e;box-shadow:0 0 12px #fe792d}
 #ihPlay #ihRocket{background:#382c22;border-color:#edb874;color:#ffd692;flex:1.65}
 
 #ihPlay .ars53 button{padding:0 3px;line-height:1.1;font-size:clamp(12px,3.6vw,16px);min-height:49px}
 #ihPlay .ars53{gap:5px;padding:5px}
 #ihPlay #ihJet{color:#80ffdc;flex:1}#ihPlay #ihJet:enabled{box-shadow:inset 0 0 13px #3fb89d}#ihPlay #ihJet[hidden]{display:none}#ihPlay #ihScan{color:#92ffe9;border-color:#489f94;flex:1}
#ihPlay #ihBurst{color:#ffd69f;border-color:#b7844d;flex:1}
#ihPlay small{display:block;color:#90c0ce;font:600 10px system-ui;letter-spacing:.08em}
#ihPlay .ihStat{flex:1;white-space:nowrap;font-size:clamp(11px,3.3vw,14px)}
#ihPlay i{display:block;height:4px;background:#314052;margin-top:4px}
#ihPlay b{display:block;height:100%;background:#70f0d3}
#ihPlay canvas{display:block;width:min(100%,760px);min-height:0;flex:1;height:0;max-height:none;border:0;border-radius:0;touch-action:none;background-size:cover;background-position:center}
#ihPlay .ihModal{position:absolute;inset:0;background:#050c18ed;display:grid;place-content:center;text-align:center;gap:11px;padding:15px}
#ihPlay .ihModal[hidden]{display:none}
#ihPlay .ihModal p{max-width:350px;line-height:1.5;margin:0}
@media(max-height:460px){#ihPlay .ihBar{padding:1px 6px}#ihPlay button{min-height:43px}}
</style>
<div class="ihBar"><div class="ihStat"><small>КОСТЮМ</small><span id="ihHP"></span><i><b></b></i></div><div class="ihStat"><small>${stage?'АРХИТЕКТОР':'МИМИКИ'}</small><span id="ihGoal"></span><i><b style="background:#ffae62"></b></i></div><button id="ihPause" aria-label="Пауза">Ⅱ</button></div>
<canvas></canvas>
<div class="ihBar ars53"><button id="ihScan">УЗИ</button><button id="ihBurst">Импульс</button><button id="ihJet">Джет</button><button id="ihRocket">Ракеты 4</button><button id="ihGun">Огонь</button></div>
<div class="ihModal" hidden><strong></strong><p>Ведите пальцем или используйте WASD. ЛКМ — бластер по прицелу, ПКМ — ракета. Пробел или «Огонь» — удерживать для стрельбы по ближайшей цели. R или «Ракеты» — пуск ракеты. Один заряд восстанавливается за 4 с. В каньоне пробейте мембрану и взлетите через люк кнопкой «Вверх» или J. УЗИ (E) раскрывает защиту и призывает стражей. Импульс (Q) поражает всех и убирает снаряды.</p><button id="ihResume"></button><button id="ihQuit">На орбиту</button></div>`;
 const get=s=>host.querySelector(s),c=get('canvas'),g=c.getContext('2d'),modal=get('.ihModal'),scan=get('#ihScan'),burst=get('#ihBurst'),hp=get('#ihHP'),goal=get('#ihGoal'),ac=new AbortController();
 const units=new Image();units.src='art/units.webp';
 const scene=new Image();scene.src=art[stage?5:2];
 const rects=[[162,57,458,316],[768,8,756,365],[42,381,687,640],[906,490,481,437]];
 function sprite(id,X,Y,width,angle=0){
 let r=rects[id],h=width*r[3]/r[2];g.save();g.translate(X,Y);g.rotate(angle);
 if(units.naturalWidth)g.drawImage(units,...r,-width*.5,-h*.5,width,h);else oval(0,0,width*.22,width*.22,'#ffad71');g.restore()
 }
 function glow(a,b,r,col){const d=g.createRadialGradient(a,b,0,a,b,r);d.addColorStop(0,col);d.addColorStop(1,'transparent');g.save();g.globalCompositeOperation='lighter';oval(a,b,r,r,d);g.restore()}
 let sparks=[];
 function field(){
 if(scene.naturalWidth){
 let w=scene.naturalWidth,h=scene.naturalHeight,sw=Math.min(w*(stage?.84:.54),h*(stage?.32:1)*W/H),sh=sw*H/W;
 if(stage){
 const src=Math.min(.276*w,h*.5*W/H);
 for(let dir of [-1,1]){g.save();g.translate(W*.5,0);g.scale(dir,1);g.drawImage(scene,0,0,src,h,-W*.5,0,W*.5+1,H);g.restore()}
 }else g.drawImage(scene,(w-sw)*(stage?.15+.07*x:.78+.08*x),stage?0:(h-sh)*.45,sw,sh,0,0,W,H)}
 const v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'#070d25a3');v.addColorStop(.38,stage?'#200e2bb0':'#0210265a');v.addColorStop(1,'#040817e5');g.fillStyle=v;g.fillRect(0,0,W,H);
 for(let j=0;j<12;j++){let side=j%2,px=side?W:0,dx=(side?-1:1)*W*(.023+.009*j),py=(j*113+t*19)%(H+230)-110;g.beginPath();g.moveTo(px,py-150);g.bezierCurveTo(px+dx,py-70,px+dx*.35,py+30,px,py+180);g.strokeStyle='#ffbf7540';g.lineWidth=.9;g.stroke();glow(px+dx*.5,py,16,'#ffa54c70')}
 sparks=sparks.filter(p=>{let a=t-p[2];if(a>.47)return false;oval(p[0]+a*p[3],p[1]+a*p[4],2-a*4,2-a*4,'#ffd58d');return true});
 }
 let prevX=.5,prevY=.78;
 const sub=(obj,k,fn)=>obj.addEventListener(k,fn,{signal:ac.signal});
 const [str55,end55,spd55,wis55,alch55]=kit54.stats,limit55=28+8*kit54.armor+6*end55;
 let shield55=limit55;
 let t=0,W=400,H=650,x=.5,y=.78,drag,keys={},health=100,kills=0,next=0,fire=0,inv=0,sonar=-10,pulse=-10,paused=false,done=false,seq=0,enemies=[],shots=[],beams=[],last=performance.now();
 const boss={x:.5,y:.2,r:40,h:240,max:240,f:1,boss:true};
 if(stage)enemies.push(boss);
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function end(){done=true;ac.abort();host.remove()}
 function stop(){
 paused=true;keys={};held=false;aim=null;fingers.clear();drag=null;modal.hidden=false;
 get('strong').textContent=health>0?'Пауза':'Повреждение костюма';
 get('#ihResume').textContent=health>0?'Продолжить':'Повторить этап';
 }
 get('#ihPause').onclick=stop;
 get('#ihQuit').onclick=()=>{end();onExit()};
 get('#ihResume').onclick=()=>{if(health<=0){end();window.groundIH(root,art,onStage,onExit,stage);return}modal.hidden=true;paused=false;last=performance.now()};
 sub(document,'visibilitychange',()=>{if(document.hidden)stop()});sub(window,'blur',stop);
 function hit(e,d){e.h-=d*(1+.06*str55+.12*kit54.gun);e.flash=t+.09}
 scan.onclick=()=>{if(!paused&&t-sonar>=6-.35*wis55)sonar=t};
 burst.onclick=()=>{if(!paused&&t-pulse>=8){pulse=t;shots=[];for(const e of enemies)hit(e,e.boss?16:9)}};
 const gun=get('#ihGun'),rocket=get('#ihRocket');
 let aim=null,held=false,fingers=new Set(),heat=0,ammo=4,recharge=0,rounds=[],rings=[],cross=-1,barrel=1,nowAim=null;
 let deck=stage?1:0,travel=0,leg=0,lift=null,gate=null;
 const branch57=document.createElement('button');branch57.hidden=true;host.append(branch57);
 branch57.id='deep57';branch57.style.cssText='position:absolute;top:31%;right:4%;background:#341a36;border-color:#f19edb;z-index:5';branch57.textContent='↓ Глубина · 120 ◈';
 const cp57=log51.ih;
 let deep57=!!cp57?.deep,beam57=-20,bx57=0;
 if(!stage&&cp57?.leg){leg=cp57.leg;deck=[0,-1,0,1,-2,-1][leg];seq=kills=[0,3,deep57?12:7,0,7,12][leg];travel=leg*240}
 branch57.onclick=()=>{if(!paused&&!lift&&leg===1&&gate&&gate.h<=0){deep57=true;branch57.hidden=true;moveDeck(-1)}};
 const jet=get('#ihJet');
 jet.hidden=!!stage;jet.disabled=true;
 function moveDeck(dir){
  if(paused||done||lift||stage)return;
  branch57.hidden=true;if(dir>0&&(!gate||gate.h>0))return;
  lift={time:t,dir,ox:x,oy:y};gate=null;shots=[];rounds=[];beams=[];inv=t+2.4;
  jet.disabled=true;jet.textContent=dir>0?'Взлёт':'Обвал'
 }
 jet.onclick=()=>moveDeck(1);
 function advanceDeck(dt){
  if(lift){
   const u=Math.min(1,(t-lift.time)/1.45),f=u*u*(3-2*u);
   x=lift.ox+(.5-lift.ox)*f;y=lift.oy+(.74-lift.oy)*f-lift.dir*.34*Math.sin(Math.PI*f);
   if(u>=1){deck+=lift.dir;lift=null;leg=deck===-2?4:leg===4?5:leg===5?2:leg+1;
 if(cp57&&leg!==3){cp57.leg=leg;cp57.deep=deep57;
 if(leg===5&&!cp57.paid57){kit54.cash+=120;store54();cp57.paid57=true}
 store51()}next=t+.45;jet.textContent='Джет';health=Math.min(100,health+10+4*alch55);shield55=Math.min(limit55,shield55+10)}
   return true
  }
  if(!stage&&!gate)travel+=dt*(leg===1?92:73);
  return false
 }
 function hatch(){
  if(stage||lift)return;
  if(!gate){
   if(leg===0&&kills>=3){moveDeck(-1);return}
   if(leg===1&&kills>=7||leg===2&&kills>=(deep57?15:10)||leg===4&&kills>=12||leg===5){
    gate={x:.5,y:.235,r:52,h:leg===4?38:leg===1?18:0,max:leg===4?38:18,gate:true};shots=[];if(gate.h)enemies.push(gate);
   }
  }
  branch57.hidden=!(leg===1&&gate&&gate.h<=0&&!paused);if(gate){jet.disabled=gate.h>0;jet.textContent=jet.disabled?'Люк':'Вверх ↑'}
 }
 function strata(){
  if(stage)return;
  g.save();
  if(deck<0){g.fillStyle='#390a4855';g.fillRect(0,0,W,H)}
  const tone=deck<0?'#ef98fe':'#81ffe9';
  for(let k=0;k<16;k++){
   const v=(k*103+travel*1.6)%H,r=1+v/H;
   for(let side of [-1,1]){
    const a=side<0?17:W-17;
    g.globalAlpha=.52;line(a-side*7*r,v+7*r,a,v,tone,2);line(a+side*4*r,v+7*r,a,v,tone,2);
   }
  }
  g.globalAlpha=1;
  if(gate){
   g.translate(W/2,H*gate.y);
   const closed=gate.h>0,color=closed?'#ffb15f':'#90ffdd';
   glow(0,0,100,closed?'#fb722875':'#6affdf99');
   oval(0,0,56,46,'#04131d');
   for(let k=0;k<12;k++){
    const u=k*Math.PI/6+t*.3;g.save();g.scale(1,.82);g.rotate(u);
    line(53,-12,57,12,color,4);
    if(closed&&k<Math.ceil(12*gate.h/gate.max)){
     g.beginPath();g.moveTo(0,0);g.lineTo(50,-12);g.lineTo(50,12);g.closePath();g.fillStyle=k%2?'#a34638':'#6e3340';g.fill();g.strokeStyle='#ffbf72';g.lineWidth=1;g.stroke()
    }
    g.restore()
   }
   if(!closed)for(let j=0;j<3;j++){const v=14+j*12-((t*24)%14);line(-15,v,0,v-11,color,4);line(0,v-11,15,v,color,4)}
   g.textAlign='center';g.font='bold 14px system-ui';g.fillStyle=color;g.fillText(closed?'МЕМБРАНА · '+Math.ceil(gate.h):'ДЖЕТПАК · J',0,66)
  }
  g.restore()
 }
 function elevator(){
  if(stage)return;
  g.save();
  if(lift){
   const u=(t-lift.time)/1.45,b=Math.sin(u*Math.PI),a=x*W,v=y*H;
   g.fillStyle='rgba(2,8,17,'+.48*b+')';g.fillRect(0,0,W,H);
   for(let i=0;i<44;i++){
    const z=i*2.397,r=(32+13*(i%13))*(.3+u*2.5),px=a+r*Math.cos(z),py=v+r*Math.sin(z);
    if(lift.dir<0){
     g.save();g.translate(px,py);g.rotate(u*9+z);g.fillStyle=i%2?'#586580':'#274654';g.beginPath();g.moveTo(-13,6);g.lineTo(0,-14);g.lineTo(12,9);g.fill();g.restore();
     if(u<.38)line(px,py,px+Math.cos(z)*80,py+Math.sin(z)*100,'#fbb48880',1.6)
    }else line(px,py,px,py+64*b,'#90ffed98',2)
   }
   if(lift.dir>0)for(const offset of [-11,11]){
    const len=b*(65+20*Math.sin(75*t));line(a+offset,v+7,a+offset,v+15+len,'#33ceffb0',12);line(a+offset,v+7,a+offset,v+12+len*.76,'#faffff',4);glow(a+offset,v+29,38,'#35bcff')
   }
   g.fillStyle='rgba(4,12,26,'+Math.pow(u,6)+')';g.fillRect(0,0,W,H)
  }
  g.fillStyle='#061323dc';g.fillRect(7,8,166,24);g.fillStyle=deck<0?'#efb4ff':'#9cffe8';g.font='bold 12px system-ui';g.textAlign='left';
  g.fillText((deck===-2?'−2 · ГНЕЗДО':deck<0?'−1 · НИЖНИЙ':deck>0?'+1 · СВОД':'0 · КАНЬОН')+'  /  '+Math.floor(travel/6)+' м',14,24);g.restore()
 }

 const living=()=>enemies.filter(e=>e.h>0);
 const near=(a,b)=>Math.hypot((a.x-b.x)*W,(a.y-b.y)*H);
 const closest=(a)=>living().sort((b,c)=>near(b,a)-near(c,a))[0];
 function shoot(at){
  if(paused||done||lift||fire>t)return;
  const dest=at||closest({x,y})||{x,y:0};
  const X=x*W,Y=y*H,ang=Math.atan2(dest.y*H-Y,dest.x*W-X),u=Math.cos(ang),v=Math.sin(ang);
  let range=2*Math.hypot(W,H),mark;
  for(const e of living()){
   const dx=e.x*W-X,dy=e.y*H-Y,d=dx*u+dy*v,r=e.r+6,p=Math.abs(dx*v-dy*u);
   if(d>0&&p<=r&&d<range){range=d;mark=e}
  }
  fire=t+.115;barrel*=-1;
  const end={x:x+u*range/W,y:y+v*range/H};nowAim=end;
  beams.push([x-v*barrel*11/W,y+u*barrel*11/H,end,t+.105]);
  if(mark){
   const boost=t-sonar<3.8;
   hit(mark,boost?4.5:(mark.boss||mark.cloak)?1.65:3.2);cross=t+.085;
   if(boost)beams.push([barrel>0?.09:.91,.34,end,t+.09]);
  }
 }
 function launch(at){
  if(paused||done||lift||heat>t||!ammo)return;
  const target=at||closest({x,y})||{x,y:.02},e=closest(target);
  if(ammo===4)recharge=t+4;
  ammo--;heat=t+.52;
  rounds.push({x,y,from:t,goal:{x:target.x,y:target.y},lock:e&&near(e,target)<e.r+70?e:null,path:[]});
 }
 function weapons(dt){
  if(held||keys.Space||fingers.size)shoot(held?aim:null);
  if(t>=recharge&&ammo<4){ammo++;recharge=t+4}
  rounds=rounds.filter(q=>{
   const dest=q.lock?.h>0?q.lock:q.goal;
   q.path.unshift([q.x,q.y]);q.path.length=Math.min(q.path.length,9);
   let d=near(dest,q),speed=(420+Math.min(450,(t-q.from)*1150))*dt;
   let s=Math.min(1,speed/Math.max(d,.0001));
   q.x+=(dest.x-q.x)*s;q.y+=(dest.y-q.y)*s;
   if(d>speed+2&&t-q.from<2.25&&!living().some(e=>near(e,q)<e.r+4))return true;
   rings.push({x:q.x,y:q.y,born:t});
   for(const e of living()){
    const gap=Math.max(0,near(e,q)-e.r);
    if(gap<92){hit(e,(e.boss?34:21)*(1-.72*gap/92));cross=t+.14}
   }
   shots=shots.filter(z=>near(z,q)>92);return false
  });
 }
 function gunFX(){
  for(const q of rounds){
   let a=q.x*W,b=q.y*H;
   for(const [j,p] of q.path.entries()){
    const px=p[0]*W,py=p[1]*H;
    line(a,b,px,py,'#ff9132ad',10-j);line(a,b,px,py,'#fff1a8',Math.max(1,5-j*.68));a=px;b=py;
   }
   glow(q.x*W,q.y*H,23,'#ffa63e');oval(q.x*W,q.y*H,5,5,'#fffdea')
  }
  rings=rings.filter(q=>{
   const r=(t-q.born)/.38;if(r>=1)return false;
   const a=q.x*W,b=q.y*H;
   g.save();g.globalAlpha=1-r;glow(a,b,118,'#ff883e');g.strokeStyle='#ffda80';g.lineWidth=6-4*r;g.beginPath();g.arc(a,b,92*Math.sqrt(r),0,7);g.stroke();
   for(let j=0;j<18;j++){let u=Math.cos(j*9.43+j*.35),v=Math.sin(j*9.43+j*.35),d=r*(67+36*Math.sin(j*15));line(a+u*d,b+v*d,a+u*(d+10),b+v*(d+10),'#fff6c7',2)}
   g.restore();return true
  });
  if(aim){
   const a=aim.x*W,b=aim.y*H;
   g.save();g.translate(a,b);g.lineWidth=2;g.shadowColor='#01121e';g.shadowBlur=3;
   const col=t<cross?'#ffcb7c':'#affffb';g.strokeStyle=col;g.beginPath();g.arc(0,0,13,0,7);g.stroke();
   if(t<cross)g.rotate(.785);
   for(let i=0;i<4;i++){line(6,0,19,0,col);g.rotate(Math.PI/2)}
   g.restore()
  }
  const name='Ракеты '+ammo+(ammo?'':' · '+Math.ceil(recharge-t));
  if(rocket.textContent!==name)rocket.textContent=name;
  rocket.disabled=ammo===0||t<heat;gun.classList.toggle('lit53',held||!!keys.Space||fingers.size>0)
 }
 function aimAt(e){
  const r=c.getBoundingClientRect();
  aim={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};
 }
 sub(c,'contextmenu',e=>e.preventDefault());
 sub(c,'mousedown',e=>{
  if(paused||done||e.button===1||e.sourceCapabilities?.firesTouchEvents)return;
  e.preventDefault();aimAt(e);
  if(e.button===0){held=true;shoot(aim)}
  if(e.button===2)launch(aim)
 });
 sub(window,'mouseup',e=>{if(e.button===0)held=false});
 sub(c,'mouseleave',()=>{held=false;aim=null});
 sub(c,'mousemove',e=>{if(!paused&&!e.sourceCapabilities?.firesTouchEvents){aimAt(e);if(!(e.buttons&1))held=false}});
 sub(c,'pointerdown',e=>{if(e.pointerType!=='mouse'&&!drag&&!paused){e.preventDefault();aim=null;drag={id:e.pointerId,x:e.clientX,y:e.clientY};c.setPointerCapture(e.pointerId)}});
 sub(c,'pointermove',e=>{if(drag?.id===e.pointerId){x+=(e.clientX-drag.x)/c.clientWidth*1.3;y+=(e.clientY-drag.y)/c.clientHeight*1.3;drag.x=e.clientX;drag.y=e.clientY}});
 sub(c,'lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null});
 sub(gun,'pointerdown',e=>{if(!paused&&e.button===0){e.preventDefault();gun.setPointerCapture(e.pointerId);fingers.add(e.pointerId);shoot(null)}});
 for(let event of ['pointerup','pointercancel','lostpointercapture'])sub(gun,event,e=>fingers.delete(e.pointerId));
 gun.onclick=e=>{if(!e.detail)shoot(null)};
 rocket.onclick=()=>launch(null);
 sub(window,'keydown',e=>{
  if(e.code==='Escape'&&!e.repeat){paused?get('#ihResume').click():stop();return}
  if(paused)return;
  if(['Space','KeyR','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'].includes(e.code))e.preventDefault();
  keys[e.code]=1;if(e.repeat)return;
  if(e.code==='Space')shoot(null);
  if(e.code==='KeyR')launch(null);if(e.code==='KeyJ')moveDeck(1);if(e.code==='KeyB')branch57.click();
  if(e.code==='KeyE')scan.click();if(e.code==='KeyQ')burst.click()
 });
 sub(window,'keyup',e=>keys[e.code]=0);
 function hurt(){if(t>inv&&t-pulse>.6){let loss=10*(1-.04*kit54.armor),abs=Math.min(loss,shield55);shield55-=abs;health=Math.max(0,health-loss+abs);inv=t+.73;if(health<=0)stop()}}
 function volley(e,n){
 let a=Math.atan2((y-e.y)*H,(x-e.x)*W);
 for(let i=0;i<n;i++){let q=a+(i-(n-1)/2)*.34;shots.push({x:e.x,y:e.y,u:Math.cos(q)*180,v:Math.sin(q)*180})}
 }
 const dist=e=>Math.hypot((e.x-x)*W,(e.y-y)*H);
 function update(dt){
 t+=dt;if(advanceDeck(dt))return;
 if((stage&&boss.h<170||leg===4&&!gate)&&t-beam57>4){beam57=t;bx57=x}
 if(t-beam57>1.25&&t-beam57<1.55&&Math.abs(x-bx57)*W<24)hurt();
 x=clamp(x+dt*(300+15*spd55)/W*((keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0)),.085,.915);
 y=clamp(y+dt*(300+15*spd55)/H*((keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0)),.38,Math.min(.915,1-69/H));
 if(t>=next&&enemies.length<5&&(stage||!gate&&seq<[3,7,deep57?15:10,0,12,12][leg])){
 let i=seq++,r=[16,21,26][i%3],z=.15+.7*((i*.61+.5)%1);
 enemies.push({x:z,y:.07,r,h:r*.5,max:r*.5,f:t+1.1,i,z,b:t,cloak:i%3===2});
 next=t+(stage?4.7:1.38)
 }
 for(const e of enemies){
 if(e.h<=0||e.gate)continue;
 if(e.boss){e.r=36+Math.min(2,Math.floor((240-e.h)/80))*4;e.x=.5+.215*Math.sin(t*1.2);e.y=.217+.021*Math.cos(t*2)}
 else{e.x=clamp(e.z+.13*Math.sin((t-e.b)*2.4),.09,.91);e.y=.08+.48*Math.min(1,(t-e.b)/3)+.07*Math.sin(t*3+e.i)}
 if(t>e.f){volley(e,e.boss?3+2*Math.floor((240-e.h)/80):leg===4?3:1);e.f=t+(e.boss?1.65:2.3)}
 if(dist(e)<e.r+10)hurt();
 }
 weapons(dt);
 enemies=enemies.filter(e=>{if(e.h<=0&&!e.boss){if(!e.gate)kills++;for(let j=0;j<19;j++)sparks.push([e.x*W,e.y*H,t,Math.sin(j*7)*125,Math.cos(j*4)*100])}return e.h>0});
 shots=shots.filter(s=>{s.x+=s.u*dt/W;s.y+=s.v*dt/H;if(dist(s)<17){hurt();return false}return s.x>0&&s.x<1&&s.y>0&&s.y<1});
 hatch();if(!paused&&(stage?boss.h<=0:leg===3)){end();onStage(stage+1)}
 }
 function oval(a,b,r,h,col){g.fillStyle=col;g.beginPath();g.ellipse(a,b,r,h,0,0,Math.PI*2);g.fill()}
 function line(a,b,d,f,col,w=2){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(d,f);g.stroke()}
 function draw(){
 g.clearRect(0,0,W,H);
 if(!scenery23(g,W,H,t,{x:x*W,y:y*H,fire:fire>t},stage?12:deck===-2?9:deck<0?7:leg===2?3:11,stage?0:travel,!!stage))field();strata();
 const active=t-sonar<3.8,X=x*W,Y=y*H;
 for(let i=0;i<35;i++)oval((i*121.7)%W,(i*71+t*19)%H,1,1,'#ffdfaa90');
 if(!noGL22&&!disabled22){
 function shadow23(x,y,r){
 g.save();g.translate(x,y);g.scale(1,.32);const v=g.createRadialGradient(0,0,0,0,0,r);v.addColorStop(0,'#030412bd');v.addColorStop(1,'#00000000');oval(0,0,r,r,v);g.restore()}
 shadow23(X,Y+39,36);for(let e of enemies)shadow23(e.x*W,e.y*H+e.r*1.38,e.r*1.66)
 }
 const walking22=(!stage&&!gate&&!lift)||Math.hypot(prevX-x,prevY-y)>.001;
 dust24(g,t,X,Y,walking22,t-pulse<.55,enemies.map(e=>({x:e.x*W,y:e.y*H,hot:e.flash>t})));const mob22=enemies.filter(e=>!e.boss&&!e.gate).map(e=>({kind:[0,1,5,3,4,1][e.i%6],x:e.x*W,y:e.y*H,sz:e.r*.037,hurt:e.flash>t,active:active}));
 if(active)for(let k of [.09,.91])mob22.push({kind:2,x:k*W,y:.34*H,sz:.50,active:true});
 const focus22=aim||(fire>t?nowAim:null),angle22=focus22?Math.atan2((focus22.x-x)*W,Math.max(50,(y-focus22.y)*H)):0;
 const live22=scene22(g,W,H,t,{rig54:kit54,x:X,y:Y,sz:.94,move:walking22,aim:angle22,fire:fire>t,hurt:inv>t+.55,dash:t-pulse<.27},mob22,stage?{id:11,x:boss.x*W,y:boss.y*H,sz:Math.min(.99,H/520),phase:Math.min(2,Math.floor((240-boss.h)/80)),hurt:boss.flash>t,attack:boss.f-t<.42}:null);
 if(active&&!live22){
 for(let j of [.09,.91]){let a=j*W,b=.34*H;glow(a,b,44,'#2ff5c9b3');sprite(3,a,b,48,t*.3)}
 }
 for(const e of enemies){
 if(e.gate)continue;let a=e.x*W,b=e.y*H,r=e.r;
 g.save();g.translate(a,b);
 g.globalAlpha=e.cloak&&!active?.62:1;
 const size=e.boss?Math.min(r*4.65,H*.39):r*(e.cloak?3.95:3.58);
 glow(0,0,size*.57,e.flash>t?'#ffb94736':live22?'#622a4c30':'#8e30659b');
 g.shadowColor='#100316';g.shadowBlur=8;g.shadowOffsetY=6;
 if(!live22)sprite(e.boss?2:e.i%3?1:0,0,0,size,.1*Math.sin(t*3+(e.i||0)));g.shadowBlur=0;g.shadowOffsetY=0;
 if(!live22&&e.flash>t)glow(0,0,r*.92,'#ffda79aa');
 if(e.boss||e.cloak){g.strokeStyle=active?'#85ffe6':'#ffba78';g.lineWidth=1.6;g.beginPath();for(let k=0;k<3;k++){let a=t+k*2.094;g.moveTo(r*Math.cos(a),r*Math.sin(a));g.arc(0,0,r,a,a+.53)}g.stroke()}
 g.restore();
 line(a-r,b-(e.boss?(live22?Math.min(102,H*.18):Math.min(H*.197,r*2.34)):r*1.6),a+r,b-(e.boss?(live22?Math.min(102,H*.18):Math.min(H*.197,r*2.34)):r*1.6),'#17192c',4);line(a-r,b-(e.boss?(live22?Math.min(102,H*.18):Math.min(H*.197,r*2.34)):r*1.6),a-r+2*r*e.h/e.max,b-(e.boss?(live22?Math.min(102,H*.18):Math.min(H*.197,r*2.34)):r*1.6),'#ffc562',3)
 }
 beams=beams.filter(([a,b,e,f])=>{
  if(f<t)return false;
  const u=clamp((t-f+.105)/.105,0,1),dx=(e.x-a)*W,dy=(e.y-b)*H,len=Math.max(1,Math.hypot(dx,dy)),bx=a*W,by=b*H;
  const hitFront=Math.min(1,.12+1.65*u);
  const fwd=hitFront*len,tail=Math.max(0,Math.min(len*.98,1.55*u*len-100));
  g.save();g.translate(bx,by);g.rotate(Math.atan2(dy,dx));g.globalCompositeOperation='lighter';
  g.globalAlpha=1-u*.85;line(0,0,fwd,0,'#4ceaff4d',2);
  line(tail,0,fwd,0,'#16b8ed61',11);line(tail,0,fwd,0,'#56f9ff',5);line(tail,0,fwd,0,'#fff',2);
  glow(14,0,22,'#3bffed');glow(fwd,0,16,'#8cffff');
  if(hitFront===1&&len<Math.hypot(W,H)*1.5){
   g.translate(len,0);glow(0,0,33,'#ff984d');
   for(let k=0;k<9;k++){g.rotate(2.79);const r=(u-.5)*(31+22*Math.sin(k*5));line(r,0,r+9,0,'#ffebaa',2)}
  }
  g.restore();return true
 });
 for(const s of shots){let a=s.x*W,b=s.y*H;line(a,b,a-s.u*.09,b-s.v*.09,'#ff5f4d95',6);oval(a,b,7,7,'#ff4837');oval(a,b,3.5,3.5,'#fff4cd')}
 if(t-pulse<.6||t-sonar<.6){g.strokeStyle=t-pulse<.6?'#ffcd80':'#70ffe1';g.lineWidth=4;g.beginPath();g.arc(X,Y,(t-Math.max(sonar,pulse))*Math.max(W,H)*1.8,0,7);g.stroke()}
 glow(X,Y,56,active?'#55ffda77':'#45e0ed38');g.save();g.translate(X,Y);g.shadowColor='#021225';g.shadowBlur=5;
const moving=Math.hypot(prevX-x,prevY-y)>.001;
 const pose=moving?'hero06_run'+(1+Math.floor(t*9)%4):inv>t?'hero06_hurt':fire>t?'hero06_recoil':'hero06_aim';
 g.shadowColor=active?'#46e4d9':'#050a19';g.shadowBlur=10;
 if(!live22)oval(0,26,24,7,'#03122299');
 if(live22){}else if(ready17(pose)||ready17('hero06_idle')){const im=art17Images[ready17(pose)?pose:'hero06_idle'];let h=91,w=im.width*h/im.height;g.rotate(clamp((x-prevX)*9,-.24,.24));g.drawImage(im,-w/2,-45,w,h)}else oval(0,0,12,15,'#fff1cc');
 prevX=x;prevY=y;g.restore();gunFX();
 if(inv>t){g.strokeStyle='#ff674a';g.lineWidth=5;g.strokeRect(0,0,W,H)}
 if(t-beam57<1.55){g.fillStyle=t-beam57>1.25?'#ff935fcf':'#ff664430';g.fillRect(bx57*W-24,0,48,H);line(bx57*W,0,bx57*W,H,'#ffb68f',t-beam57>1.25?9:1)}
 elevator();const label=lift?(lift.dir<0?'ОБВАЛ · ПАДЕНИЕ':'ДЖЕТПАК · ВЗЛЁТ'):gate?(gate.h>0?'Пробейте мембрану':'Нажмите «Вверх» или J'):active?'Стражи на вашей стороне':t<4?(matchMedia('(pointer:coarse)').matches?'Удерживайте «Огонь»':'ЛКМ · Огонь    ПКМ · Ракеты'):stage?'УЗИ ослабляет броню':'УЗИ раскрывает мимиков';
 g.font='bold 13px system-ui';g.textAlign='center';g.fillStyle='#051423dc';g.fillRect(W/2-107,H-27,214,25);g.fillStyle='#adefe9';g.fillText(label,W/2,H-10);
 if(shield55>0){g.strokeStyle=colors54[kit54.light]+'aa';g.lineWidth=1.8;g.beginPath();g.arc(X,Y,38,0,7);g.stroke()}
 g.fillStyle='#041729df';g.fillRect(6,34,105,25);g.fillStyle='#8ce9ff';g.font='bold 12px system-ui';g.fillText('ЩИТ '+Math.ceil(shield55)+' / '+limit55,58,51);
 g.fillStyle=colors54[kit54.light];g.fillText(marks54[kit54.mark],X,Y+4);
 hp.textContent=Math.ceil(health)+'%';hp.nextElementSibling.firstChild.style.width=health+'%';
 goal.textContent=stage?'Фаза '+(1+Math.floor((240-boss.h)/80))+' / 3':kills+' / '+(deep57?15:10);goal.nextElementSibling.firstChild.style.width=(stage?boss.h/2.4:kills*(deep57?100/15:10))+'%';
 for(const [el,name,cd] of [[scan,'УЗИ',sonar+6-.35*wis55-t],[burst,'Импульс',pulse+8-t]]){el.disabled=cd>0;const txt=name+(cd>0?' · '+Math.ceil(cd)+' с':'');if(el.textContent!==txt)el.textContent=txt}
 }
 function frame(now){
 if(done)return;if(!host.isConnected){end();return}
 const dt=Math.max(0,Math.min(.12,(now-last)/1000));last=now;
 if(!paused&&c.clientHeight){
 let w=c.clientWidth,h=c.clientHeight,ratio=Math.min(2,devicePixelRatio||1);
 if(c.width!==Math.round(w*ratio)||c.height!==Math.round(h*ratio)){c.width=Math.round(w*ratio);c.height=Math.round(h*ratio)}
 W=Math.max(360,w,360*w/h);H=h/w*W;g.setTransform(c.width/W,0,0,c.height/H,0,0);
 for(let rem=dt;rem>0&&!done&&!paused;rem-=1/40)update(Math.min(1/40,rem));if(!done)draw()
 }
 if(!done)requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}

const plates=worldArt21=["art/0.webp", "art/1.webp", "art/2.webp", "art/3.webp", "art/4.webp", "art/5.webp", "art/6.webp", "art/7.webp", "art/8.webp", "art/9.webp", "art/10.webp", "art/11.webp"];
const ihText=[
['Орбитальная засада','Перехватчики идут на AXON. Ведите корабль пальцем, удерживайте огонь и собирайте маяки. При потере корпуса сработает катапульта.','Вступить в бой'],
['Катапультирование','Капсула отделилась. Аварийный маяк повторяет ваш позывной за несколько секунд до передачи. Кто-то его копирует.','Открыть капсулу'],
['Лимфатический каньон','Под обломками пульсирует живая сеть. До вышки связи можно добраться по коллагеновым мостам. Сигнал за вами движется.','Включить сканер'],
['Иммунные стражи','Мимики скопировали ваш сигнал. Ведите героя пальцем. УЗИ поможет стражам распознать копии. ЛКМ — бластер по прицелу, ПКМ — ракета. Пробел или «Огонь» — удерживать для стрельбы по ближайшей цели. R или «Ракеты» — пуск ракеты. Один заряд восстанавливается за 4 с. В окружении используйте импульс.','Защитить маяк'],
['MIMICRY-09','От цисты до целой колонии маскировка меняется шесть раз. Три янтарные точки остаются. Их след ведёт в своды лимфоузла.','Войти в гнездо'],
['Архитектор','Сканируйте колонию, чтобы раскрыть её защиту. Погасите ложный сигнал вместе со стражами и восстановите связь с экипажем.','Начать финальный бой'],
['PLEXUS','Пресс сдавил один из мостов. Сопоставьте зону блокады с жалобой пациента.'],
['ECHO','Повторяющийся сигнал. Цель художника — снова взять в руки кисть.'],
['GENUA','Ступени цитадели. Сравните ощущения в покое и при движении.'],
['THORA','Прислушайтесь к ритму дыхания. Выясните, при каком движении возвращается боль.'],
['FRONTIER','При угрозе безопасности остановитесь и позовите команду.'],
['THE PARADOX','Один импульс остался. Решите с пациентом, какой шаг важен для него сейчас.']];
let cpIH=0;
try{let c=JSON.parse(vault60.getItem('ih2'));if([1,2,3,4,5,6].includes(c?.step)&&[0,1].includes(c.route)){cpIH=c.step;route20=c.route}}catch{}
function saveIH(n){cpIH=n;try{vault60.setItem('ih2',JSON.stringify({step:n,route:route20}))}catch{}}
function filmIH(i,album=false){
 let [title,line,cta]=ihText[i],finished=!album&&i===5&&cpIH===6;
 if(finished){title='Связь восстановлена';line='Стражи отвели копии от маяка. Экипаж принял ваш сигнал. Теперь можно вернуться к задаче пациента.';cta='К высадке на PLEXUS'}
 show20('<section class="screen filmIH"><header><small>'+(i<6?'IMMUNE HUNTERS':'NOCICEPTOR')+' / '+String(1+i%6).padStart(2,'0')+'</small>'+b20('На орбиту','hub')+'</header><div class="picIH"><img id="bigIH" alt="'+title+'"></div><div class="bottom"><div class="meta">'+(album?(i+1)+' / 12   ·   АРХИВ':finished?'МИССИЯ ЗАВЕРШЕНА':'AXON   /   PLEXUS')+'</div><h2>'+title+'</h2><p>'+line+'</p>'+(album?'<div class="rail">'+b20('← Назад','view'+((i+11)%12))+b20('Все кадры','album')+b20('Далее →','view'+((i+1)%12))+'</div>':b20(cta,finished?'returnIH':'step'+i,'primary20'))+'</div></section>');
 $('bigIH').src=plates[i];if(!album&&[2,4,5].includes(i))lesson24(i===2?4:i===4?5:3)
}
function albumIH(){
 show20('<section class="screen"><header>АРХИВ / 12 '+b20('На орбиту','hub')+'</header>'+[6,0].map(k=>'<small>'+(k?'ОСНОВНАЯ КАМПАНИЯ':'IMMUNE HUNTERS')+'</small><div class="gridIH">'+ihText.slice(k,k+6).map(([t],i)=>'<button data-go="view'+(i+k)+'"><img loading="lazy" alt=""><span>'+t+'</span></button>').join('')+'</div>').join('')+'</section>');
 portal.querySelectorAll('img').forEach((el,j)=>el.src=plates[(j+6)%12])
}
window.crashIH=()=>{rings20=0;saveIH(1);filmIH(1)};
function advanceIH(n){
 if(n===0)return launch20();
 if(n===3||n===5){
 show20('<div id="arenaIH" style="position:absolute;inset:0;overflow:hidden;touch-action:none"></div>');
 window.groundIH($('arenaIH'),plates,stage=>{saveIH(stage===1?4:6);filmIH(stage===1?4:5)},()=>hub20(),n===3?0:1);return
 }
 saveIH(n+1);filmIH(n+1)
}


try{still23=vault60.getItem('steady23')==='1'}catch{}
function tour23(){
 const options=['PLEXUS · Собор сигналов','PLEXUS · Кузница Дельты','Эхо · Зеркальные шпили','Эхо · Буря','Генуа · Перевал','Генуа · Цитадель','Тора · Своды дыхания','Тора · Глубина','Рубеж · Перегрузка','Рубеж · Разрыв','Парадокс · Орбиты','Стражи · Каньон','Стражи · Гнездо'];
 show20('<section class="screen lab22"><header>МИРЫ / 13 '+b20('На орбиту','hub')+'</header><div class="rail"><button id="prev23">←</button><select aria-label="Локация" id="loc23">'+options.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><button id="next23">→</button></div><canvas id="tour23" style="width:100%;height:0;flex:1;min-height:150px;touch-action:none;border-radius:13px"></canvas><small id="tourhint23">ВЕДИТЕ ПАЛЬЦЕМ ДЛЯ ОБЗОРА</small><button id="steady23"></button><button class="primary20" id="enter23">Войти в сектор →</button></section>');
 const canvas=$('tour23'),g=canvas.getContext('2d'),el=$('loc23'),hint=$('tourhint23');
 let i=0,stamp=performance.now(),u=.5,v=.5,drag=null;
 function choose(n){i=(n+13)%13;el.value=i;u=.5;v=.5;stamp=performance.now()}
 function refresh(){ $('steady23').textContent='Камера в бою · '+(still23?'фиксированная':'следящая') }
 refresh();$('steady23').onclick=()=>{still23=!still23;try{vault60.setItem('steady23',+still23+'')}catch{}refresh()};
 $('next23').onclick=()=>choose(i+1);$('prev23').onclick=()=>choose(i-1);el.onchange=()=>choose(+el.value);
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,u,v]};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointermove=e=>{if(!drag)return;u=Math.max(0,Math.min(1,drag[2]+(e.clientX-drag[0])/canvas.clientWidth));v=Math.max(0,Math.min(1,drag[3]+(e.clientY-drag[1])/canvas.clientHeight))};
 $('enter23').onclick=()=>{if(i>=11){advanceIH(i===11?3:5);return}hide20();run20=false;start(i)};
 function update(now){
 if(!canvas.isConnected)return;
 let w=canvas.clientWidth,h=canvas.clientHeight,t=(now-stamp)/1000;
 if(w&&h){
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 if(!scenery23(g,w,h,t,{x:w*u,y:h*v,tour:true},i,(1-v)*1650,false)){
 hint.textContent='Для просмотра нужен 3D · доступен бой в 2D';return
 }}
 requestAnimationFrame(update)
 }
 requestAnimationFrame(update)
}

function lab22(){
 const names=['Анестезиолог','Мимик','Крылатый мимик','Т-клетка','Макрофаг','Нейтрофил','Броненосец',...fauna51.map(o=>o.name),'THE ARCHITECT'];
 show20('<section class="screen lab22"><header>АТЛАС '+b20('Архив · 12','album')+b20('На орбиту','hub')+'</header><div class="rail"><button id="back22">←</button><select id="pick22" aria-label="Модель">'+names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select><button id="next22">→</button></div><canvas id="turn22" width="680" height="720"></canvas><small id="info22">ВРАЩЕНИЕ · ВЕДИТЕ ПАЛЬЦЕМ</small><div class="rail" id="poses22"></div><button id="open22" class="primary20"></button><button id="switch22"></button></section>');
 let i=0,pose=0,turn=0,drag=null,age=0,prev=performance.now();
 const c=$('turn22'),g=c.getContext('2d'),sel=$('pick22');
 const can44=k=>k<=7||k===18&&cpIH===6||profile07.cleared.includes(k-7)||worlds40.some((w,j)=>w.mission===k-7&&allowed44(j));
 Array.from(sel.options).forEach((o,k)=>{if(!can44(k)){o.disabled=true;o.textContent='🔒 '+names[k]}});
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=e.clientX};
 c.onpointermove=e=>{if(drag!==null){turn+=(e.clientX-drag)*.016;drag=e.clientX}};
 c.onlostpointercapture=()=>drag=null;
 function paint(){
 sel.value=i;
 $('poses22').innerHTML=(i===0?['Бег','Огонь','Рывок']:i<7?['Покой','Атака']:['Фаза I','Фаза II','Фаза III']).map((a,j)=>'<button class="'+(pose===j?'poseOn':'')+'">'+a+'</button>').join('');
 Array.from($('poses22').children).forEach((b,j)=>b.onclick=()=>{pose=j;paint()});
 $('open22').textContent=i>=7?'Тренировка с боссом →':'Войти в IMMUNE HUNTERS →';
 $('switch22').textContent=noGL22?'WebGL недоступен · режим 2D':disabled22?'Включить 3D':'Перейти в экономный режим 2D';
 $('switch22').disabled=noGL22
 }
 function pick(v){let dir=v<i?-1:1;for(let k=0;k<names.length;k++){const j=(v+2*names.length+dir*k)%names.length;if(can44(j)){i=j;break}}pose=0;turn=0;paint()}
 $('switch22').onclick=()=>{disabled22=!disabled22;try{vault60.setItem('nocFlat22',+disabled22+'')}catch{}paint()};
 $('open22').onclick=()=>{if(i>=7&&i<18){hide20();run20=false;startTraining10('arena',i-7)}else if(i===18){advanceIH(5)}else{if(!cpIH||cpIH===6)saveIH(1);filmIH(cpIH)}};
 sel.onchange=()=>pick(+sel.value);$('back22').onclick=()=>pick(i-1);$('next22').onclick=()=>pick(i+1);paint();
 function draw(ms){
 if(!c.isConnected)return;
 age+=Math.min(.1,(ms-prev)/1000);prev=ms;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,340,360);
 const at={x:170,y:178};let ok=scene22(g,340,360,age,i===0?{...at,sz:2.7,move:pose===0,fire:pose===1,dash:pose===2}:null,i>0&&i<7?[{...at,kind:i-1,sz:2.62,active:pose===1}]:[],i>=7?{...at,noc51:i<18?i-7:null,id:i-7,sz:1.33,phase:pose,attack:false}:null,{turn});
 if(!ok){g.fillStyle='#ffe7c7';g.textAlign='center';g.font='600 15px system-ui';g.fillText(noGL22?'Для просмотра нужен WebGL':'Энергосбережение · 2D',170,178);if(noGL22&&!$('switch22').disabled)paint()}
 requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
}

const lessons24=[
['Боль и сигнал','Сканер молчит, а пациент говорит, что ему больно. Можно ли отвергнуть его жалобу?','Да, сканер точнее','Нет, нужно выслушать пациента',1,'Ноцицепция — кодирование потенциально повреждающих стимулов нервной системой. Боль — личный сенсорный и эмоциональный опыт. По сигналу на экране судить о ней нельзя.',0],
['Цель лечения','Пациент хочет снова спать ночью. Что обсудить при повторной оценке?','Сон, боль и нежелательные эффекты','Только число на шкале боли',0,'Цель выбирают вместе с человеком. Важно, как изменились сон и активность, насколько переносимо лечение и что ещё мешает пациенту.',1],
['Регионарная анестезия','Что моделирует временное затихание узла после блокады?','Устранение причины травмы','Временное снижение передачи сигналов',1,'Местный анестетик может временно блокировать проведение импульсов по нерву. Зона и длительность эффекта меняются. Игровые очки не задают дозу.',2],
['После боя','Боль уменьшилась, но пациент по-прежнему не может выполнять обычные дела. Что дальше?','Заново оценить ограничения и цели','Объявить победу по шкале боли',0,'Изменение интенсивности боли — лишь один результат. Уточните, что стало легче, что остаётся трудным и чего человек хочет достичь.',1],
['Макрофаги','Мимик копирует макрофаг. Что делает настоящая клетка?','Поглощает микробы и убирает погибшие клетки','Передаёт болевой сигнал по аксону',0,'Макрофаги участвуют в защите и очистке тканей, обмениваются сигналами с другими клетками. В игре вы отражаете нападение вымышленных копий.',3],
['Т-лимфоциты','Почему в игре стражи могут стать союзниками?','УЗИ превращает клетки в оружие','Т-клетки участвуют в иммунной защите',1,'Разные Т-клетки координируют ответ или уничтожают поражённые клетки. Управление стражами с помощью сканера — фантастика.',4]];
const refs24=[['IASP','https://www.iasp-pain.org/resources/terminology/'],['CDC','https://www.cdc.gov/overdose-prevention/hcp/training-modules/manage-pain/page1571776.html'],['NHS','https://thh.nhs.uk/peripheral-nerve-blocks/'],['NCI','https://www.cancer.gov/publications/dictionaries/cancer-terms/def/macrophage'],['NCI','https://www.cancer.gov/publications/dictionaries/cancer-terms/def/t-cell']];
function lesson24(i){
 const d=document.createElement('details');d.style='color:#b2f2df;font:14px/1.45 system-ui;padding:6px 0';d.innerHTML='<summary style="cursor:pointer">Разбор · '+lessons24[i][0]+'</summary>'+lessons24[i][5];
 portal.querySelector('.bottom').append(d)
}
function study24(i=0,score=0){
 if(i===6){show20('<section class="screen"><header>РАЗБОР / 06</header><h1>'+score+' из 6</h1><p>В бою вы спасаете сектор. В разговоре с пациентом выясните, что он хочет снова делать, что изменилось после лечения и что его беспокоит сейчас.</p>'+b20('Повторить','learn')+b20('На орбиту','hub','primary20')+'</section>');return}
 const [title,q,a,b,key,note,idx]=lessons24[i],src=refs24[idx];
 show20('<section class="screen"><header>ОБУЧЕНИЕ · '+(i+1)+'/6 '+b20('На орбиту','hub')+'</header><img class="picture" id="ill24" alt=""><div class="bottom"><small>ИГРА + ОБУЧЕНИЕ / '+score+' ВЕРНО</small><h2>'+title+'</h2><p>'+q+'</p><div id="quiz24" style="display:grid;gap:8px">'+b20(a,'ans0')+b20(b,'ans1')+'</div><div class="fine">Игровая метафора · не руководство по лечению</div></div></section>');
 $('ill24').src=plates[[6,7,8,9,3,4][i]];
 $('quiz24').querySelectorAll('button').forEach((el,j)=>{el.style='white-space:normal;height:auto;padding:12px';el.onclick=()=>{
 $('quiz24').innerHTML='<strong style="color:'+(j===key?'#94f9dc':'#ffc181')+'">'+(j===key?'Верно':'Разберём ответ')+'</strong><p>'+note+'</p><a style="color:#92daf8" href="'+src[1]+'" target="_blank" rel="noopener">Источник · '+src[0]+' ↗</a>'+b20(i===5?'Результат':'Дальше →','next24','primary20');
 $('quiz24').querySelector('button').onclick=()=>study24(i+1,score+(j===key?1:0))
 }})
}

const scans25=[
// Source, figure, panel, title, view rectangle, landmark coordinates (original image fractions), question, key
[0,2,'A','Надключичная область',[0,0,.5,.5],.246,.165,'Где группа нервных элементов плечевого сплетения?','Жёлтый контур охватывает группу округлых элементов позади подключичной артерии (SCA). Глубже видны первое ребро и линия плевры.'],
[0,2,'B','Передняя ветвь C5',[.5,0,.5,.5],.732,.246,'Найдите переднюю ветвь C5 в поперечной плоскости.','Ищите C5 между передним (AT) и задним (PT) бугорками поперечного отростка. На панели C тот же уровень показан продольно.'],
[0,5,'A','Передняя ветвь C8',[0,0,.5,1],.194,.668,'Найдите C8 над плеврой.','C8 видна в глубине межлестничного промежутка над плеврой. На соседней панели B показана также T1.'],
[0,7,'A','Сосуды шеи · ЦДК',[0,0,.5,.5],.32,.24,'Найдите поперечную артерию шеи (TCA).','На этой панели цветовой сигнал TCA проходит рядом со стволами сплетения. Цвет зависит от настроек и направления потока. По цвету нельзя отличить артерию от вены.'],
[1,2,'A','Срединный нерв',[.10,0,.4,.5],.298,.173,'Найдите срединный нерв у входа в запястный канал.','Звёздочка отмечает нерв под удерживателем сгибателей. Границы входа на этом срезе задают ладьевидная и гороховидная кости (S и P).'],
[1,13,'A','Локтевой нерв',[.1,0,.4,.5],.428,.176,'Где локтевой нерв в канале Гийона?','Белый треугольник указывает на нерв между локтевой артерией (UA) и гороховидной костью (P). Не перепутайте с MN в соседнем канале.'],
[1,25,'A','Лучевой нерв · норма',[.19,0,.81,.333],.542,.067,'Найдите поверхностную ветвь лучевого нерва.','Белая метка указывает на проксимальный участок до невромы. Ниже в полном рисунке видны изменённые участки той же ветви.'],
[1,25,'B','Неврома · поперёк',[.19,.333,.81,.333],.545,.419,'Где на срезе видна неврома?','Чёрные метки выделяют утолщённый участок поверхностной ветви лучевого нерва. Сравните с панелью A. Причину боли уточняют по совокупности данных.'],
[1,25,'C','Неврома · вдоль',[.19,.666,.81,.334],.55,.78,'Найдите тот же изменённый участок в продольной плоскости.','Проследите изменение калибра между чёрными метками. Сравнение двух плоскостей помогает понять форму структуры.']
];
const src25=['us25/p-005.jpg','us25/p-005.jpg','us25/p-008.jpg','us25/p-012.jpg','us25/w-006.jpg','us25/w-025.jpg','us25/w-043.jpg','us25/w-043.jpg','us25/w-043.jpg'];
const track25=['Острая боль','Хроническая боль','Нейропатическая боль'];
const cases25=[
[0,4,'После фиксации перелома','В покое боль у запястья слабая. При попытке одеться пациент останавливается. Что уточнить?',['Только максимальный балл за сутки','Боль в движении, ограничения и цель пациента','Только длительность операции'],1,'Оценка в покое пропускает важное ограничение. Уточните, какое действие пациент хочет вернуть.','Что покажет пользу обезболивания?',['Сможет одеваться с приемлемой болью без выраженной сонливости','Только исчезновение сигнала на карте'],0,'Оценивайте функцию, переносимость и слова пациента.'],
[1,0,'Операция на плече','Пациент спрашивает, гарантирует ли знакомая картина сплетения полное обезболивание плеча.',['Да, если видно артерию','Да, если снимок чёткий','Снимок показывает ориентиры. Нужно оценить зону и эффект отдельно'],2,'Распознавание анатомии не подтверждает клинический эффект.','После вмешательства появилась новая сильная боль. Что важнее?',['Дождаться следующего раунда','Своевременно оценить пациента и исключить осложнение'],1,'Новая жалоба требует клинической оценки, даже если предыдущий осмотр был спокойным.'],
[9,5,'Зона вне карты','После вмешательства у кисти сохраняется боль со стороны мизинца. Что проверить?',['Сопоставить жалобы и чувствительность с территориями нескольких нервов','Сразу считать блок полностью неэффективным','Достаточно найти срединный нерв'],0,'У локтевого и срединного нервов разные территории. Карта чувствительности вариабельна.','Что нельзя заключить из одного среза канала Гийона?',['На нём видны ориентиры','Известны причина боли и необходимое лечение'],1,'УЗИ дополняет анамнез и осмотр.'],
[3,1,'Четыре месяца без сна','Боль в шее продолжается четыре месяца, сон нарушен. Изменения на снимках небольшие. С чего начать разговор?',['Сказать, что боль мнимая','Уточнить влияние на сон, активность и настроение','Обещать полное исчезновение боли'],1,'Длительность более трёх месяцев соответствует хроническому течению, но не определяет механизм.','Можно ли по длительности установить ноципластический механизм?',['Нет, нужна дополнительная оценка','Да, после трёх месяцев'],0,'Хроническая боль может сочетать разные механизмы.'],
[5,null,'Возвращение к прогулкам','Через пять месяцев после операции на колене пациент боится ходить. Он хочет сам дойти до магазина. Какую цель обсудить?',['Обязательно ноль боли сегодня','Только число шагов без учёта состояния','Согласовать достижимый этап прогулки и повторную оценку'],2,'Измеримая цель согласуется с человеком после оценки состояния и ограничений.','Появились новая припухлость и лихорадка. Что изменилось?',['Нужна срочная очная оценка','Продолжить прежний план без изменений'],0,'Новые симптомы требуют переоценки. Не относите их автоматически к хронической боли.'],
[10,null,'Равновесие','Пациент сообщает, что боль осталась на уровне 4 из 10, но он снова работает и лучше спит. Как оценить результат?',['Признать функциональный прогресс и уточнить остаточные проблемы','Объявить неудачу','Прекратить наблюдение без обсуждения'],0,'Динамика функции может быть значимой даже при сохранении боли.','Чья оценка важна при выборе следующей цели?',['Только игрового алгоритма','Самого пациента вместе с командой'],1,'Обсудите пользу, риски и приоритеты.'],
[2,6,'Жжение после травмы','После травмы предплечья появились жжение и онемение на тыле кисти со стороны большого пальца. Достаточно ли слова «жжение» для диагноза?',['Да, это специфично','Нет, нужны распределение симптомов, осмотр и связь с поражением','Достаточно балла боли'],1,'Нейропатическая боль связана с поражением или заболеванием соматосенсорной системы. Один дескриптор неспецифичен.','Что сопоставить с областью симптомов?',['Только интенсивность','Анатомически правдоподобную зону и сенсорные изменения'],1,'Сопоставьте анамнез и карту чувствительности.'],
[0,7,'Болезненный рубец','После повреждения лучевой ветви прикосновение одежды вызывает боль. Как называется боль от обычно неболевого стимула?',['Аллодиния','Парез','Анестезия'],0,'Аллодиния описывает феномен. Сама по себе она не указывает единственную причину.','УЗИ показывает утолщение рядом с рубцом. Что дальше?',['Считать его доказанной причиной любой жалобы','Сопоставить находку с локализацией, анамнезом и осмотром'],1,'Структурная находка требует клинической корреляции.'],
[10,8,'Две причины боли','При движении болит сустав, рядом с рубцом возникают прострелы и снижена чувствительность. Как сформулировать гипотезу?',['Все симптомы обязательно от сустава','Есть только поражение нерва','Возможны несколько компонентов боли'],2,'Опишите каждую зону и проверьте гипотезы раздельно.','Что отслеживать при следующей встрече?',['Симптомы по зонам, функцию и переносимость лечения','Только размер невромы'],0,'Изображение не заменяет оценку самочувствия и активности.']
];
const bio25=[
[3,'Макрофаг','Поглощает микробы и клеточные остатки, участвует в передаче сигналов другим клеткам.','Кто помогает очищать ткани от погибших клеток?',['Макрофаг','Аксон'],0],
[4,'Нейтрофил','Один из ранних участников врождённой защиты. Перемещается к очагу и поглощает микроорганизмы.','К какой защите относят нейтрофил?',['Адаптивной','Врождённой'],1],
[2,'Т-лимфоцит','Разные Т-клетки координируют иммунный ответ или уничтожают поражённые клетки.','Все Т-клетки выполняют одну функцию?',['Нет','Да'],0],
[0,'Мимик','Вымышленный двойник маскируется под стража. В игре скан раскрывает его броню.','Можно ли в реальности переключить иммунные клетки на свою сторону игровым сканером?',['Да','Нет'],1]];
let db25={hits:{},first:{},won:{},name:'Пилот',miss:0},active25=-1,stored25=true;
try{Object.assign(db25,JSON.parse(vault60.getItem('nv25')||'{}'))}catch{stored25=false}
function save25(){try{vault60.setItem('nv25',JSON.stringify(db25))}catch{stored25=false}}
function mark25(k,ok){if(!(k in db25.first))db25.first[k]=ok;if(ok)db25.hits[k]=1;else db25.miss++;save25()}
const count25=k=>Object.keys(db25.hits).filter(x=>x.startsWith(k)).length;
const xp25=()=>count25('')*10+Object.keys(db25.won).length*25;
const btn25=(label,fn,c='')=>{let b=document.createElement('button');b.innerHTML=label;b.className=c;b.onclick=fn;return b};
function panel25(label,head,back=home25){
 show20('<section class="nv"><header><span>NOCICEPTOR / '+label+'</span></header><h2>'+head+'</h2><div id="body25"></div></section>');
 portal.querySelector('header').prepend(btn25('←',back));return $('body25')
}
function add25(p,s){p.insertAdjacentHTML('beforeend',s)}
let clear26=null;const movies26=["us26/c1.webm", "us26/c2.webm", "us26/c3.webm", "us26/c4.webm", "us26/c5.webm", "us26/c6.webm", "us26/c7.webm", "us26/c8.webm"],legs26=["us26/leg-005.jpg", "us26/leg-007.jpg", "us26/leg-009.jpg"];
const cine26=[
['Карман Морисона','Что видно между печенью и почкой?',['Акустическая тень ребра','Полоса свободной жидкости','Линия плевры'],1,'В печёночно-почечном углублении видна тёмная полоска жидкости. По изображению нельзя установить её состав.'],
['Плевральная полость','Что демонстрирует запись?',['Большое скопление жидкости в плевральной полости','Просвет нижней полой вены','Нервный пучок'],0,'Оцените расположение тёмной зоны относительно диафрагмы. Эхогенность сама по себе не определяет природу жидкости.'],
['Скольжение плевры','Как движется плевральная линия?',['Видна только пульсация сосуда','Скольжения не видно','Заметно возвратно-поступательное скольжение'],2,'Проследите за текстурой вдоль линии на протяжении дыхательного цикла.'],
['Сравнение плевры','Что можно утверждать по этому фрагменту?',['Скольжение отчётливо видно','В этой точке не видно скольжения','Есть большая полость с жидкостью'],1,'Отсутствие видимого скольжения неспецифично. Для диагноза необходимы контекст и дополнительные признаки.'],
['Энергетический допплер','Что в этом примере выделяет цвет?',['Движение в области плевральной линии','Объём жидкости','Фасцикулы нерва'],0,'В режиме энергетического допплера цветовой сигнал может отражать движение тканей. Учитывайте и движение датчика.'],
['Вертикальные артефакты','Какой признак преобладает?',['Только тень кости','Расширение вены','Множественные вертикальные артефакты'],2,'Яркие полосы начинаются у плевральной линии. Один артефакт не определяет заболевание.'],
['Граница скольжения','Что меняется с дыханием?',['Видна только артерия','В поле появляется и исчезает зона скольжения','Весь кадр неподвижен'],1,'Авторы демонстрируют лёгочную точку. Смотрите на переход между участками с разной подвижностью.'],
['Нижняя полая вена','Как меняется просвет сосуда?',['Заметно спадается при дыхании','Остаётся неизменным','Виден только контур нерва'],0,'Диаметр НПВ меняется с дыханием. Одна запись не определяет необходимость инфузии.']
];
const regions26=[
 ['Предплечье','Срединный нерв','Сопоставьте короткую и длинную оси нерва среди сгибателей.',[.12,.32,.62,1],['Кожа','Клетчатка','Поверхностные сгибатели','Глубокие сгибатели'],[[-.23,.37,.068,'нерв'],[.39,.28,.047,'артерия'],[.50,.27,.06,'вена'],[-.5,.86,.127,'кость'],[.46,.88,.12,'кость']],0],
 ['Бедро','Бедренный нерв','Слева на модели латеральная сторона. Нерв лежит латеральнее артерии. Синяя структура — вена.',[.11,.30,.55,1],['Кожа','Клетчатка','Сосудистая область','Подвздошно-поясничная мышца'],[[-.3,.42,.083,'нерв'],[.04,.385,.109,'артерия'],[.30,.40,.131,'вена']],1],
 ['Грудь','Рёбра и плевра','При поперечном пересечении двух рёбер видны две тени. Между ними глубже лежит плевральная линия.',[.09,.22,.51,.536,1],['Кожа','Клетчатка','Мышцы','Плевральная линия','Лёгочное поле'],[[-.40,.344,.117,'ребро'],[.40,.344,.117,'ребро']],2],
 ['Живот','Боковая брюшная стенка','Наружная косая, внутренняя косая и поперечная мышцы. Ищите плоскость между двумя глубокими мышцами.',[.09,.22,.412,.62,.785,1],['Кожа','Клетчатка','Наружная косая','Внутренняя косая','Поперечная','Глубокий слой'],[[.12,.62,.031,'нерв']],3]
];
function front26(){
 let p=panel25('2.6','SONOVERSE',start27);
 add25(p,'<div class="banner"><small>POCUS MOSCOW / ЛАБОРАТОРИЯ</small><h2>Исследуйте срез</h2>От трёхмерной модели к реальным записям.</div>');
 for(let [l,f] of [['Датчик и 3D-анатомия',()=>probe26()],['Кинопетли · 8 записей',()=>loops26()],['Региональный атлас',()=>zone26()],['Экзамен без подсказок',exam26],['Профиль и группа',account26],['NEUROVERSE · Кампании и навыки',home25],['Источники и ограничения',credits26]])p.append(btn25(l+'　›',f,'entry'))
}
function select26(p,items,i,fn){
 let sel=document.createElement('select');sel.setAttribute('aria-label','Выбор раздела');items.forEach((a,j)=>sel.add(new Option(String(j+1).padStart(2,'0')+' · '+a,j)));sel.value=i;sel.onchange=()=>fn(+sel.value);p.append(sel)
}
function row26(p,...children){let d=document.createElement('div');d.className='nvrow';d.append(...children);p.append(d);return d}
function slider26(p,n,min,max,val,fn,step=1){
 let d=document.createElement('label');d.className='slider26';d.innerHTML=n+'<input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"><output>'+val+'</output>';p.append(d);let el=d.querySelector('input');el.oninput=()=>{d.lastChild.textContent=el.value;fn(+el.value)};return el
}
function zone26(i=1){
 let p=panel25('АТЛАС',regions26[i][0],front26);
 select26(p,regions26.map(a=>a[0]),i,zone26);
 add25(p,'<strong>'+regions26[i][1]+'</strong><p>'+regions26[i][2]+'</p>');
 p.append(btn25('Открыть модель с датчиком',()=>probe26(i),'on'));
 if(i===0){p.append(btn25('Плечевое сплетение и кисть · 9 срезов',()=>atlas25(0,()=>zone26(0))));return}
 if(i===1){
 add25(p,'<small>ГОЛЕНОСТОП / БОЛЬШЕБЕРЦОВЫЙ НЕРВ</small><div class="sample"><img id="leg26" alt="УЗИ тарзального канала"></div><p id="note26"></p>');
 const tabs=['Выше канала','В канале','Вдоль'];let row=row26(p);
 function choose(j){$('leg26').src=legs26[j];$('note26').textContent=['Поперечный срез примерно на 7 см выше входа в канал. Контур выделяет нерв.','Проксимальный отдел тарзального канала. В этом примере площадь сечения нерва увеличена по сравнению с первым кадром.','Продольный срез. Справа проксимальное направление. Сопоставьте изменение толщины с поперечными срезами.'][j];Array.from(row.children).forEach((b,k)=>b.className=j===k?'on':'')}
 tabs.forEach((n,j)=>row.append(btn25(n,()=>choose(j))));choose(0);
 add25(p,'<div class="caption">© Holtz et al. 2026 · Fig. 4a–c · CC BY 4.0. Снимки одного случая, без вынесенных числовых вставок.</div>')
 }else{add25(p,'<small>КЛИНИЧЕСКИЕ ЗАПИСИ · ДРУГИЕ ОКНА ЭТОЙ ОБЛАСТИ</small>');for(let j of i===2?[2,3,4,5,6,1]:[0,7])p.append(btn25(cine26[j][0],()=>loops26(j,()=>zone26(i))))}
 p.append(btn25('Источники',credits26))
}
function cinema26(p,i){
 add25(p,'<video id="film26" muted playsinline loop preload="auto" aria-label="Ультразвуковая запись"></video>');
 let v=$('film26');v.muted=true;v.src=movies26[i];
 const seek=slider26(p,'Кадр',0,100,0,j=>{if(v.duration){v.pause();v.currentTime=j/15}});
 const play=btn25('Пуск',()=>v.paused?v.play().catch(()=>{}):v.pause(),'on');
 function jog(d){v.pause();if(v.duration)v.currentTime=Math.min(v.duration-.06,Math.max(0,v.currentTime+d/15))}
 row26(p,btn25('−1',()=>jog(-1)),play,btn25('+1',()=>jog(1)),btn25('×1',e=>{v.playbackRate=v.playbackRate===1?.5:v.playbackRate===.5?.25:1;e.currentTarget.textContent='×'+v.playbackRate}));
 v.onloadedmetadata=()=>{seek.max=Math.round(v.duration*15)-1};v.onplay=()=>play.textContent='Стоп';v.onpause=()=>play.textContent='Пуск';
 v.ontimeupdate=()=>{seek.value=Math.round(v.currentTime*15);seek.nextSibling.textContent=seek.value};
 v.onerror=()=>play.textContent='Нужен WebM';v.play().catch(()=>{});return v
}
function loops26(i=2,back=front26){
 record26('visit','v'+i);let p=panel25('КИНОПЕТЛИ / '+(i+1)+' из 8','Реальные записи',back);
 select26(p,cine26.map(a=>a[0]),i,j=>loops26(j,back));cinema26(p,i);
 add25(p,'<strong>'+cine26[i][1]+'</strong><p>'+cine26[i][4]+'</p><div class="caption">Gillman et al. · 2009 · S'+(i+1)+' · CC BY 2.0 · обработано до 15 кадров/с</div>');
 p.append(btn25('Следующая запись →',()=>loops26((i+1)%8,back),'on'),btn25('Источники',credits26))
}
function credits26(){
 let p=panel25('АВТОРСТВО','Материалы курса',front26);
 add25(p,'<p>Кинопетли S1–S8 · © Gillman, Ball, Panebianco, Al-Kadi, Kirkpatrick, 2009. Clinician performed resuscitative ultrasonography for the initial evaluation and resuscitation of trauma. Версии из Wikimedia Commons. Убраны звук, метаданные и верхняя и нижняя полосы интерфейса. Перекодировано в WebM, 15 кадров/с. Масштаб не предназначен для измерений.</p><a href="https://doi.org/10.1186/1757-7241-17-34" target="_blank">Статья и оригиналы ↗</a><a href="https://creativecommons.org/licenses/by/2.0/" target="_blank">CC BY 2.0 ↗</a><p>© Holtz et al. 2026. Nerve Ultrasound for the Diagnosis of Tarsal Tunnel Syndrome. Fig. 4a–c. Использованы отдельные панели.</p><a href="https://doi.org/10.3390/jcm15051699" target="_blank">J. Clin. Med. ↗</a><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0 ↗</a><p>Модели тканей схематичны. Визуализация среза расчётная. Размеры условны. Это не клинический симулятор акустики или выполнения блокады.</p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11671740/" target="_blank">Бедренный нерв ↗</a><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5684553/" target="_blank">Брюшная стенка ↗</a>');
 p.append(btn25('Источники NEUROVERSE',refsNV))
}

const meshes27=[],poses27=[[[-71.591, 75.353, -52.019], [64.396, 97.754, -92.575], [-61.468, -34.089, -78.525]], [[-71.725, 74.813, -51.641], [64.088, 97.848, -92.425], [-61.204, -34.537, -78.365]], [[-71.549, 73.886, -50.965], [64.301, 97.032, -91.56], [-60.996, -35.396, -77.956]], [[-71.236, 73.082, -50.325], [64.731, 96.066, -90.621], [-60.801, -36.181, -77.436]], [[-70.931, 72.584, -49.88], [65.173, 95.281, -89.877], [-60.667, -36.701, -76.97]], [[-70.767, 71.97, -49.373], [65.319, 94.761, -89.378], [-60.479, -37.275, -76.613]], [[-70.592, 71.281, -48.952], [65.503, 94.109, -88.905], [-60.289, -37.945, -76.266]], [[-70.232, 70.617, -48.453], [65.961, 93.19, -88.215], [-60.171, -38.577, -75.982]], [[-70.158, 70.213, -48.032], [66.07, 92.884, -87.617], [-60.022, -38.947, -75.669]], [[-70.048, 69.99, -47.741], [66.211, 92.611, -87.247], [-59.928, -39.18, -75.344]], [[-70.107, 69.956, -47.319], [66.15, 92.811, -86.698], [-59.763, -39.204, -74.881]], [[-70.211, 69.726, -46.75], [65.971, 92.986, -86.154], [-59.583, -39.378, -74.423]], [[-70.18, 69.271, -46.231], [65.939, 92.698, -85.757], [-59.475, -39.798, -74.01]], [[-70.032, 68.792, -45.73], [66.09, 92.153, -85.279], [-59.386, -40.282, -73.515]], [[-69.858, 68.306, -45.011], [66.305, 91.618, -84.446], [-59.261, -40.749, -72.888]], [[-69.764, 67.866, -44.307], [66.414, 91.306, -83.618], [-59.08, -41.15, -72.3]], [[-69.718, 67.22, -43.575], [66.367, 90.986, -83.01], [-58.875, -41.719, -71.809]], [[-69.566, 66.376, -42.777], [66.45, 90.31, -82.35], [-58.707, -42.487, -71.296]], [[-69.177, 65.233, -41.75], [66.886, 89.008, -81.256], [-58.523, -43.579, -70.542]], [[-68.523, 63.799, -40.6], [67.646, 87.016, -80.075], [-58.447, -44.957, -69.807]], [[-67.967, 62.472, -39.509], [68.307, 85.304, -78.842], [-58.275, -46.235, -69.028]], [[-67.892, 61.575, -38.437], [68.376, 84.798, -77.565], [-57.931, -47.037, -68.212]], [[-67.97, 61.051, -37.416], [68.193, 84.835, -76.573], [-57.633, -47.472, -67.392]], [[-67.733, 60.604, -36.4], [68.438, 84.285, -75.592], [-57.497, -47.918, -66.409]], [[-67.446, 60.267, -35.404], [68.771, 83.611, -74.639], [-57.476, -48.289, -65.379]], [[-67.315, 59.874, -34.166], [68.997, 83.276, -73.03], [-57.235, -48.665, -64.166]], [[-67.229, 59.444, -32.874], [69.079, 83.089, -71.607], [-57.005, -49.018, -63.105]], [[-67.254, 59.057, -31.656], [69.059, 83.073, -70.14], [-56.699, -49.362, -61.926]], [[-67.197, 58.915, -30.062], [69.111, 83.207, -68.391], [-56.421, -49.457, -60.423]], [[-67.14, 58.739, -28.207], [69.092, 83.385, -66.581], [-56.113, -49.589, -58.637]], [[-66.862, 58.428, -26.345], [69.349, 83.157, -64.74], [-55.823, -49.857, -56.923]], [[-66.444, 57.969, -24.948], [69.832, 82.514, -63.232], [-55.573, -50.294, -55.664]], [[-66.056, 56.981, -23.6], [70.26, 81.682, -61.638], [-55.14, -51.165, -54.706]], [[-65.371, 55.682, -22.374], [71.079, 79.871, -60.259], [-54.927, -52.424, -53.781]], [[-65.017, 54.912, -20.84], [71.557, 79.094, -58.282], [-54.556, -53.13, -52.46]], [[-64.634, 54.09, -19.461], [71.95, 78.287, -56.858], [-54.259, -53.862, -51.415]], [[-64.273, 53.105, -17.986], [72.325, 77.464, -55.226], [-53.866, -54.724, -50.342]], [[-63.755, 52.105, -16.505], [72.89, 76.415, -53.603], [-53.458, -55.639, -49.177]], [[-63.352, 51.33, -15.122], [73.287, 75.704, -52.2], [-53.076, -56.343, -48.034]], [[-62.992, 50.407, -13.562], [73.632, 75.007, -50.546], [-52.599, -57.177, -46.731]], [[-62.647, 49.542, -11.915], [73.965, 74.424, -48.757], [-52.09, -57.94, -45.361]], [[-62.261, 48.949, -10.498], [74.402, 73.837, -47.144], [-51.698, -58.491, -44.077]], [[-62.087, 48.53, -9.083], [74.472, 73.841, -45.825], [-51.319, -58.787, -42.987]], [[-61.78, 47.842, -7.435], [74.763, 73.448, -44.033], [-50.815, -59.389, -41.548]], [[-61.304, 46.618, -5.681], [75.288, 72.408, -41.967], [-50.291, -60.44, -40.319]], [[-60.706, 45.211, -4.133], [75.963, 70.951, -40.163], [-49.798, -61.731, -39.159]], [[-60.055, 43.793, -2.647], [76.699, 69.421, -38.433], [-49.296, -63.042, -38.045]], [[-59.379, 42.27, -0.998], [77.436, 67.868, -36.573], [-48.749, -64.415, -36.883]], [[-58.635, 40.699, 0.878], [78.26, 66.257, -34.416], [-48.101, -65.854, -35.426]], [[-57.793, 39.051, 3.032], [79.171, 64.534, -32.046], [-47.422, -67.347, -33.768]], [[-57.043, 37.741, 4.912], [79.994, 63.041, -30.017], [-46.877, -68.566, -32.207]], [[-56.51, 36.947, 6.503], [80.582, 62.164, -28.27], [-46.406, -69.326, -30.731]], [[-56.132, 36.436, 8.246], [80.94, 61.865, -26.447], [-45.878, -69.785, -29.096]], [[-55.745, 36.067, 9.771], [81.314, 61.544, -24.94], [-45.458, -70.15, -27.573]], [[-55.378, 35.594, 11.202], [81.678, 61.136, -23.474], [-45.045, -70.605, -26.178]], [[-55.051, 34.988, 12.582], [82.02, 60.714, -21.898], [-44.604, -71.112, -25.049]], [[-54.735, 34.377, 13.823], [82.343, 60.306, -20.478], [-44.165, -71.62, -24.064]], [[-54.343, 33.686, 15.165], [82.736, 59.763, -19.016], [-43.679, -72.244, -22.88]], [[-53.816, 32.891, 16.664], [83.284, 58.9, -17.487], [-43.265, -72.971, -21.604]], [[-52.729, 31.331, 19.753], [84.409, 57.17, -14.377], [-42.441, -74.396, -18.954]], [[-52.085, 30.486, 21.143], [85.078, 56.103, -13.054], [-42.035, -75.207, -17.721]], [[-51.441, 29.601, 22.533], [85.782, 54.992, -11.592], [-41.606, -76.042, -16.522]], [[-50.754, 28.595, 24.149], [86.513, 53.798, -9.935], [-41.14, -76.963, -15.19]], [[-49.953, 27.03, 26.332], [87.306, 52.402, -7.662], [-40.36, -78.32, -13.567]], [[-49.03, 25.401, 28.252], [88.299, 50.577, -5.6], [-39.669, -79.824, -12.027]], [[-48.331, 24.478, 30.16], [89.08, 49.479, -3.488], [-39.112, -80.681, -10.325]], [[-47.786, 24.001, 31.774], [89.704, 48.733, -1.75], [-38.723, -81.19, -8.663]], [[-47.3, 23.414, 33.55], [90.237, 48.13, 0.205], [-38.269, -81.694, -7.108]], [[-46.788, 22.81, 34.893], [90.793, 47.39, 1.631], [-37.87, -82.267, -5.869]], [[-46.197, 22.238, 36.411], [91.449, 46.58, 3.244], [-37.468, -82.814, -4.459]], [[-45.682, 21.572, 38.187], [91.994, 45.995, 5.205], [-36.897, -83.401, -2.874]], [[-45.032, 20.577, 40.16], [92.635, 45.092, 7.204], [-36.287, -84.248, -1.284]], [[-44.398, 19.585, 41.959], [93.273, 44.112, 9.033], [-35.716, -85.14, 0.248]], [[-43.771, 18.618, 43.569], [93.942, 43.068, 10.76], [-35.194, -86.012, 1.598]], [[-43.09, 17.661, 45.152], [94.695, 41.919, 12.506], [-34.661, -86.916, 3.021]], [[-42.549, 16.819, 46.652], [95.246, 41.065, 14.034], [-34.2, -87.658, 4.258]], [[-41.899, 15.951, 48.069], [96.013, 39.858, 15.697], [-33.796, -88.465, 5.478]], [[-41.174, 14.959, 49.555], [96.785, 38.568, 17.163], [-33.387, -89.365, 6.679]], [[-40.501, 14.054, 51.102], [97.538, 37.402, 18.866], [-32.923, -90.208, 8.04]], [[-39.944, 13.145, 52.429], [98.035, 36.494, 19.936], [-32.522, -91.017, 9.099]], [[-39.402, 12.145, 53.822], [98.572, 35.518, 21.324], [-32.026, -91.934, 10.283]], [[-38.776, 11.216, 55.313], [99.222, 34.454, 22.821], [-31.554, -92.799, 11.597]], [[-38.316, 10.392, 56.674], [99.666, 33.775, 24.22], [-31.039, -93.527, 12.738]], [[-37.636, 9.442, 58.246], [100.362, 32.701, 25.768], [-30.506, -94.423, 14.158]], [[-37.095, 8.391, 59.807], [100.919, 31.703, 27.44], [-29.979, -95.352, 15.433]], [[-36.482, 7.346, 61.027], [101.54, 30.482, 28.565], [-29.56, -96.364, 16.542]], [[-35.854, 6.268, 62.339], [102.177, 29.277, 29.822], [-29.111, -97.359, 17.634]], [[-35.241, 5.301, 63.539], [102.797, 28.138, 30.93], [-28.715, -98.255, 18.638]], [[-34.828, 4.358, 64.741], [103.146, 27.421, 32.026], [-28.246, -99.081, 19.579]], [[-34.542, 3.629, 65.702], [103.356, 26.992, 32.878], [-27.857, -99.678, 20.257]], [[-34.292, 2.925, 66.647], [103.554, 26.593, 33.824], [-27.44, -100.283, 21.001]], [[-34.036, 2.314, 67.617], [103.816, 26.161, 34.947], [-27.065, -100.795, 21.764]], [[-33.758, 1.924, 68.422], [104.122, 25.758, 35.862], [-26.784, -101.153, 22.499]], [[-33.476, 1.567, 69.171], [104.401, 25.44, 36.628], [-26.491, -101.476, 23.174]], [[-33.161, 1.26, 69.808], [104.708, 25.066, 37.182], [-26.256, -101.784, 23.801]], [[-32.826, 0.87, 70.465], [105.05, 24.532, 37.764], [-26.066, -102.163, 24.411]], [[-32.508, 0.352, 71.234], [105.351, 23.979, 38.433], [-25.827, -102.656, 25.114]], [[-32.231, -0.14, 71.953], [105.633, 23.452, 39.151], [-25.582, -103.143, 25.815]], [[-31.864, -0.695, 72.67], [106.046, 22.665, 39.894], [-25.396, -103.685, 26.48]], [[-31.409, -1.466, 73.78], [106.525, 21.692, 40.962], [-25.159, -104.394, 27.42]], [[-31.12, -2.041, 74.593], [106.845, 21.016, 41.833], [-24.935, -104.959, 28.203]], [[-30.799, -2.823, 75.403], [107.176, 20.145, 42.621], [-24.748, -105.661, 28.817]], [[-30.407, -3.493, 76.125], [107.684, 19.102, 43.573], [-24.532, -106.381, 29.627]], [[-29.472, -4.944, 77.717], [108.795, 16.83, 45.358], [-24.151, -107.856, 31.206]], [[-29.257, -5.586, 78.534], [108.987, 16.302, 46.147], [-23.908, -108.425, 31.866]], [[-29.198, -5.989, 79.431], [108.999, 16.245, 47.083], [-23.635, -108.733, 32.579]], [[-29.006, -6.277, 80.069], [109.238, 15.881, 47.871], [-23.453, -109.018, 33.209]], [[-28.683, -6.673, 80.707], [109.624, 15.162, 48.561], [-23.359, -109.416, 33.824]], [[-28.409, -7.134, 81.359], [109.981, 14.422, 49.379], [-23.259, -109.855, 34.41]], [[-28.13, -7.669, 82.065], [110.375, 13.59, 50.385], [-23.136, -110.346, 35.001]], [[-27.936, -8.211, 82.709], [110.637, 12.922, 51.242], [-23.002, -110.833, 35.521]], [[-27.648, -8.767, 83.351], [111.005, 12.092, 52.056], [-22.886, -111.356, 36.073]], [[-27.34, -9.28, 84.042], [111.402, 11.289, 52.949], [-22.753, -111.833, 36.67]], [[-27.159, -9.686, 84.707], [111.642, 10.783, 53.812], [-22.604, -112.203, 37.252]], [[-26.946, -10.256, 85.456], [111.956, 10.049, 54.91], [-22.429, -112.719, 37.883]], [[-26.594, -10.848, 86.027], [112.441, 8.953, 55.753], [-22.382, -113.286, 38.372]], [[-26.232, -11.44, 86.628], [112.976, 7.786, 56.785], [-22.352, -113.804, 38.786]], [[-25.987, -11.9, 87.103], [113.317, 7.022, 57.512], [-22.272, -114.224, 39.16]], [[-25.546, -12.613, 87.752], [113.92, 5.635, 58.505], [-22.255, -114.873, 39.643]], [[-25.369, -12.961, 88.208], [114.216, 4.983, 59.344], [-22.177, -115.213, 40.075]], [[-25.323, -13.432, 88.752], [114.26, 4.677, 59.983], [-22.023, -115.601, 40.451]], [[-25.159, -13.615, 89.014], [114.496, 4.249, 60.44], [-21.961, -115.808, 40.756]], [[-25.189, -13.579, 89.467], [114.487, 4.434, 61.087], [-21.822, -115.755, 41.185]], [[-24.894, -13.604, 89.889], [114.872, 3.938, 61.663], [-21.784, -115.852, 41.741]], [[-24.775, -13.766, 90.312], [115.01, 3.706, 62.133], [-21.72, -115.98, 42.09]], [[-24.733, -13.962, 90.757], [115.043, 3.611, 62.593], [-21.601, -116.171, 42.529]], [[-24.613, -14.235, 91.303], [115.219, 3.262, 63.377], [-21.488, -116.384, 42.947]], [[-24.451, -14.345, 91.73], [115.439, 2.932, 63.952], [-21.417, -116.532, 43.449]], [[-24.432, -14.475, 92.191], [115.473, 2.903, 64.553], [-21.306, -116.606, 43.798]], [[-24.353, -14.725, 92.68], [115.559, 2.706, 65.117], [-21.194, -116.798, 44.166]]];
function view27(p,tag,h=340){
 const T=THREE,canvas=document.createElement('canvas');canvas.style='width:100%;display:block;height:min('+h+'px,44dvh);background:radial-gradient(ellipse at 47% 33%,#224353,#081625 65%,#030a13);border-radius:14px;touch-action:none';canvas.id=tag;p.append(canvas);
 let r;try{r=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch{canvas.remove();add25(p,'<p>Включите WebGL для просмотра 3D.</p>');return}
 const scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.01,40),root=new T.Group;scene.add(root);
 scene.add(new T.HemisphereLight(0xfff7ea,0x527899,1.4));
 for(let [x,y,z,color,k] of [[3,4,5,0xffead4,2.1],[-3,2,-3,0x80dfff,2.8],[-4,-1,2,0xffdec1,.7]]){let l=new T.DirectionalLight(color,k);l.position.set(x,y,z);scene.add(l)}
 let state={x:.1,y:.27,zoom:1,tap:null,close:null},drag,dead=false;
 function draw(){if(dead||!canvas.clientHeight)return;let w=canvas.clientWidth,h=canvas.clientHeight,a=w/h,k=Math.max(1.04,1.04/a)/state.zoom;
 r.setSize(Math.min(960,w*2),Math.min(960,h*2),false);cam.left=-k*a;cam.right=k*a;cam.top=k;cam.bottom=-k;cam.position.z=6;cam.updateProjectionMatrix();root.rotation.set(state.x,state.y,0,'XYZ');r.render(scene,cam)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,state.x,state.y]};
 canvas.onpointermove=e=>{if(!drag)return;state.x=drag[2]+(e.clientY-drag[1])*.011;state.y=drag[3]+(e.clientX-drag[0])*.012;draw()};
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5&&state.tap){let b=canvas.getBoundingClientRect(),ray=new T.Raycaster;ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam);state.tap(ray)}};
 canvas.onlostpointercapture=()=>drag=null;
 let obs=new ResizeObserver(draw);obs.observe(canvas);clear26=()=>{dead=true;obs.disconnect();state.close?.();scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});r.dispose();r.forceContextLoss()};
 return {state,root,draw,canvas}
}
async function atlas27(i=0){
 if(!meshes27.some(a=>a[0]===i)){
  const panel=panel25('АНАТОМИЯ / 3D','Атлас тела',start27);
  panel.textContent='Загружаем анатомию выбранной области…';
  try{
   const data=await fetch('body-'+i+'.json');
   if(!data.ok)throw Error('HTTP '+data.status);
   const region=await data.json();
   if(!panel.isConnected)return;
   if(!Array.isArray(region)||!region.length||!region.every(a=>a[0]===i))throw Error('region');
   meshes27.push(...region)
  }catch{
   if(panel.isConnected){panel.textContent='Не удалось загрузить область. Проверьте подключение к серверу.';action30(panel,'Повторить',()=>atlas27(i))}
   return
  }
 }
 let p=panel25('АНАТОМИЯ / 3D','Атлас тела',start27),T=THREE;
 select26(p,['Правое предплечье','Правое бедро','Правая половина груди','Брюшная стенка и органы'],i,atlas27);
 let v=view27(p,'body27',390);if(!v)return;
 const {root,state,draw}=v,entries=meshes27.filter(a=>a[0]===i),center=new T.Box3(),group=new T.Group();root.add(group);
 const list=entries.map(([reg,id,label,kind,a,b],j)=>{
 let raw=new Int16Array(Uint8Array.from(atob(a),c=>c.charCodeAt(0)).buffer),pos=new Float32Array(raw.length);
 for(let k=0;k<raw.length;k+=3){pos[k]=raw[k]/16;pos[k+1]=raw[k+2]/16;pos[k+2]=-raw[k+1]/16}
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(new T.BufferAttribute(new Uint16Array(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer),1));geo.computeVertexNormals();geo.computeBoundingBox();center.union(geo.boundingBox);
 const tone=kind===0?0xeed5ae:kind===1?[0xa84651,0x8b415f,0xc4675a,0xc4675a][j%4]:[0xcc5d4c,0xa9373c,0xb95748,0xe58a66,0x963b38][j%5];
 let obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:tone,side:T.DoubleSide,roughness:kind===0?.63:.41}));obj.userData={tone,kind,id,label};group.add(obj);return obj
 });
 let size=center.getSize(new T.Vector3);root.scale.setScalar(1.85/Math.max(size.x,size.y,size.z));group.position.copy(center.getCenter(new T.Vector3)).negate();
 let picked=-1,mode=0;
 add25(p,'<small id="pick27"></small>');
 const sel=document.createElement('select');sel.setAttribute('aria-label','Структура');sel.add(new Option('Выберите структуру на модели','-1'));list.forEach((o,j)=>sel.add(new Option(o.userData.label,j)));p.append(sel);
 const modes=['Все','Глубокие','Изолировать'];let row=row26(p);
 function update(){
 if(mode===2&&picked<0)picked=0;
 list.forEach((o,j)=>{o.visible=mode===0||(mode===1&&o.userData.kind!==2)||(mode===2&&j===picked);o.material.color.setHex(j===picked?0x47ebc6:o.userData.tone);o.material.transparent=mode===0&&picked>=0&&j!==picked;o.material.opacity=o.material.transparent?.23:1;o.material.depthWrite=!o.material.transparent});
 $('pick27').textContent=picked>=0?'FMA '+list[picked].userData.id+' / '+list[picked].userData.label:list.length+' СТРУКТУР · ПОВЕРНИТЕ ПАЛЬЦЕМ';sel.value=picked;
 Array.from(row.children).forEach((b,j)=>b.className=j===mode?'on':'');draw()
 }
 modes.forEach((n,j)=>row.append(btn25(n,()=>{mode=j;if(j!==2)picked=-1;update()})));
 sel.onchange=()=>{picked=+sel.value;if(mode===1||picked<0)mode=0;update()};
 state.tap=ray=>{let hit=ray.intersectObjects(list.filter(o=>o.visible),false)[0];picked=hit?list.indexOf(hit.object):-1;mode=0;update()};
 slider26(p,'Масштаб %',65,220,100,x=>{state.zoom=x/100;draw()});
 row26(p,btn25('Спереди',()=>{state.x=state.y=0;draw()}),btn25('Сзади',()=>{state.x=0;state.y=Math.PI;draw()}));
 p.append(btn25('Практика с датчиком →',()=>probe26(i),'on'));
 add25(p,'<div class="caption">Выборочные структуры одного тела. «Глубокие» скрывает мышцы. Модель датчика отдельная. BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International · геометрия упрощена.</div>');update()
}
function tracked27(){
 const p=panel25('ТРЕКИНГ / 130 КАДРОВ','Правое предплечье',start27),T=THREE;
 add25(p,'<canvas id="cut27" width="304" height="228" style="width:100%;height:clamp(145px,25dvh,235px);object-fit:contain;background:black;border-radius:10px"></canvas>');
 let v=view27(p,'cloud27',245);if(!v)return;
 let {state,root,draw}=v,im=new Image(),c=$('cut27'),g=c.getContext('2d'),geo=new T.BufferGeometry(),buf=new T.BufferAttribute(new Float32Array(12),3);
 geo.setAttribute('position',buf);geo.setIndex([0,1,2,1,3,2]);geo.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,0,0,1,0],2));
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 let plane=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,opacity:.93}));plane.frustumCulled=false;plane.renderOrder=2;root.add(plane);
 const lines=[],vec=a=>new T.Vector3(...a).multiplyScalar(.0064);
 const frames=poses27.map(([a,b,c])=>{let x=vec(a),y=vec(b),z=vec(c);return [x,y,z,y.clone().add(z).sub(x)]});
 function edges(f){return [f[0],f[1],f[1],f[3],f[3],f[2],f[2],f[0]]}
 for(let j=0;j<130;j+=8)lines.push(...edges(frames[j]));
 root.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:0x568eaa,transparent:true,opacity:.24})));
 let edge=new T.LineSegments(new T.BufferGeometry().setFromPoints(edges(frames[0])),new T.LineBasicMaterial({color:0x46ffe9,depthTest:false}));edge.renderOrder=4;root.add(edge);
 state.y=-.65;state.x=.26;let frame=58,timer;
 function set(j){
 frame=j;seek.value=j;seek.nextSibling.textContent=j+1;
 if(!im.naturalWidth)return;
 g.drawImage(im,j%13*304,Math.floor(j/13)*228,304,228,0,0,304,228);tex.needsUpdate=true;
 frames[j].forEach((v,k)=>buf.setXYZ(k,v.x,v.y,v.z));buf.needsUpdate=true;edge.geometry.setFromPoints(edges(frames[j]));edge.frustumCulled=false;draw()
 }
 let seek=slider26(p,'Срез',0,129,frame,set);
 let run=btn25('Пуск',()=>{if(timer){clearInterval(timer);timer=null;run.textContent='Пуск'}else{run.textContent='Стоп';timer=setInterval(()=>set((frame+1)%130),100)}},'on');
 row26(p,btn25('−1',()=>set((frame+129)%130)),run,btn25('+1',()=>set((frame+1)%130)));
 add25(p,'<p>Вращайте облако точек. Бирюзовая рамка показывает положение выбранного среза в системе трекера. Воспроизведение замедлено до 10 кадров/с.</p><div class="caption">Li et al. · Zenodo 7740734 · CC BY 4.0 · 012 / RH_Ver_L · кадры 50–179. Облако ярких отражений без сегментации. С атласом другого человека не совмещено.</div>');
 im.onload=()=>{
 let xyz=[],rgb=[];
 for(let j=0;j<130;j+=2){
 g.drawImage(im,j%13*304,Math.floor(j/13)*228,304,228,0,0,304,228);let a=g.getImageData(0,0,304,228).data,[x,y,z]=frames[j];
 for(let l=1;l<228;l+=3)for(let k=1;k<304;k+=3){let h=a[(l*304+k)*4]/255;if(h<.26)continue;
 let t=k/304,u=l/228;xyz.push(...x.clone().multiplyScalar(1-u-t).addScaledVector(y,t).addScaledVector(z,u).toArray());rgb.push(.42*h,.94*h,h)}
 }
 const cloud=new T.BufferGeometry();cloud.setAttribute('position',new T.Float32BufferAttribute(xyz,3));cloud.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 root.add(new T.Points(cloud,new T.PointsMaterial({size:1.35,vertexColors:true,transparent:true,opacity:.22,depthWrite:false})));set(frame)
 };
 state.close=()=>{clearInterval(timer);im.onload=null};im.src='bio27/track.jpg'
}
const blocks29=[
 {name:'Срединный нерв',tap:false,region:regions26[0],desc:'Найдите нерв среди сгибателей. Проследите, как карман огибает его контур.'},
 {name:'Бедренный нерв',tap:false,region:regions26[1],desc:'Сравните нерв с парой сосудов. Оцените карман со стороны нерва.'},
 {name:'TAP · брюшная стенка',tap:true,region:regions26[3],goal:[-.15,.62],desc:'Проследите карман между внутренней косой и поперечной мышцами.'},
 {name:'Локтевой нерв',tap:false,region:['Предплечье','Локтевой нерв','Дистальная область',[.07,.175,.49,1],['Кожа','Клетчатка','Сгибатели','Глубокий слой'],[[-.19,.31,.057,'нерв'],[-.02,.32,.054,'артерия'],[.104,.305,.051,'вена'],[-.39,.71,.158,'кость'],[.53,.75,.17,'кость']],0],desc:'Сопоставьте локтевой нерв с соседней артерией. Сохраните раздельные контуры.'},
 {name:'Лучевой нерв',tap:false,region:['Плечо','Лучевой нерв','Задняя поверхность',[.09,.235,.52,1],['Кожа','Клетчатка','Трёхглавая мышца','Глубокий слой'],[[-.12,.475,.066,'нерв'],[.059,.465,.048,'артерия'],[-.06,.835,.251,'кость']],0],desc:'Сопоставьте нерв и дугу плечевой кости. Отличите жидкость от акустической тени.'},
 {name:'Приводящий канал',tap:false,region:['Бедро','Подкожный нерв','Условный срез канала',[.08,.21,.405,.65,1],['Кожа','Клетчатка','Портняжная мышца','Канал','Глубокие мышцы'],[[-.133,.485,.045,'нерв'],[.083,.548,.102,'артерия'],[.19,.733,.093,'вена'],[-.58,.86,.173,'кость']],1],desc:'Выделите подкожный нерв в модели канала. Сравните карман с просветом артерии.'},
 {name:'Подколенная область',tap:false,region:['Подколенная ямка','Седалищный нерв','До разделения на ветви',[.07,.195,.47,.73,1],['Кожа','Клетчатка','Фасциальный слой','Сосудистый слой','Глубокий слой'],[[-.155,.387,.106,'нерв'],[.155,.595,.102,'вена'],[.21,.797,.094,'артерия']],1],desc:'Проследите контур седалищного нерва на модели до разделения. Сосуды показаны глубже.'},
 {name:'Межлестничный доступ',tap:false,region:['Шея','Плечевое сплетение','Условная группа корешков',[.075,.187,.65,1],['Кожа','Клетчатка','Лестничная область','Глубокий слой'],[[-.195,.348,.054,'нерв'],[-.116,.474,.058,'нерв'],[-.055,.605,.056,'нерв'],[.354,.43,.107,'вена'],[.582,.557,.115,'артерия']],0],desc:'Сравните три корешка. В этой задаче отслеживается карман у наружного края верхнего корешка.'},
 {name:'Надключичный доступ',tap:false,region:['Надключичная область','Плечевое сплетение','Условные пучки',[.081,.202,.57,.76,1],['Кожа','Клетчатка','Область сплетения','Первое ребро','Глубокий слой'],[[-.19,.388,.061,'нерв'],[-.058,.319,.048,'нерв'],[-.027,.446,.061,'нерв'],[.059,.349,.043,'нерв'],[.245,.48,.123,'артерия'],[.14,.825,.193,'ребро']],0],desc:'Проследите внешний контур группы пучков рядом с артерией. Плевра в фантоме отсутствует.'},
 {name:'Грудной · PECS I',tap:true,goal:[-.22,.394],region:['Грудная стенка','Межгрудная плоскость','PECS I',[.07,.167,.394,.576,.812,1],['Кожа','Клетчатка','Большая грудная','Малая грудная','Межрёберный слой','Глубокий слой'],[[.208,.394,.042,'артерия'],[-.41,.713,.096,'ребро'],[.344,.719,.107,'ребро']],2],desc:'Оцените карман между большой и малой грудными мышцами. Плевра в фантоме отсутствует.'},
 {name:'Влагалище прямой мышцы',tap:true,goal:[-.075,.542],region:['Живот','Прямая мышца живота','Выше дугообразной линии',[.071,.203,.25,.542,.617,1],['Кожа','Клетчатка','Передняя стенка','Прямая мышца','Задняя стенка','Глубокий слой'],[[.30,.498,.042,'артерия'],[.419,.496,.051,'вена']],3],desc:'На модели выше дугообразной линии найдите карман между прямой мышцей и задней стенкой влагалища.'},
 {name:'ESP · разгибатели спины',tap:true,goal:[-.112,.651],region:['Спина','Плоскость разгибателей','Грудной отдел',[.066,.147,.289,.387,.651,1],['Кожа','Клетчатка','Трапециевидная','Ромбовидная','Разгибатели спины','Глубокий слой'],[[-.067,.84,.16,'кость'],[.545,.855,.146,'кость']],2],desc:'Проследите вытянутый карман глубже мышцы, выпрямляющей позвоночник. Поперечные отростки обозначены условно.'}
];
;
let activeExam29=null, saving29=Promise.resolve();
function localExam29(){
 try{return JSON.parse(vault60.getItem('resident29')||'[]')}catch{return []}
}
function listExam29(p,rows){
 for(const r of rows.slice(-12).reverse()){
  let item=document.createElement('div');item.className='memo';
  item.textContent=(r.ok?'✓ ':'↻ ')+block41(r.n)+' · '+r.tech+' · '+r.score+'/100';
  const text=document.createElement('p');
  text.textContent=new Date(r.stamp*1000).toLocaleString('ru-RU')+' · порций '+r.shots+' · остановок '+r.errors+' · '+r.reason;
  item.append(text);p.append(item)
 }
}
async function exam29(){
 const p=panel25('2.9 / BLOCK MASTER','Практический экзамен',start27);
 await saving29;await pending26;if(!p.isConnected)return;
 function logout(){key26='';session26=null;try{sessionStorage.removeItem('key26')}catch{}exam29()}
 if(key26)try{
  let author=key26,data=await call26('me',author);
  if(!p.isConnected||key26!==author)return;
  if(!Array.isArray(data.blocks))throw Error();
  session26=data
 }catch{
  if(!p.isConnected)return;
  add25(p,'<p>Проверьте доступ, ключ и версию сервера 2.9.</p>');p.append(btn25('Обновить',exam29),btn25('Выйти',logout));return
 }
 const me=key26?session26:null;
 if(me){
  add25(p,'<small>'+me.group+' / '+me.name+' · '+(me.role==='teacher'?'ПРЕПОДАВАТЕЛЬ':'ОРДИНАТОР')+'</small>');
  row26(p,btn25('Обновить',exam29),btn25('Выйти',logout))
 }
 if(me?.role==='teacher'){
  try{
   let students=await call26('group');if(!p.isConnected)return;
   const all=students.flatMap(x=>x.blocks);
   add25(p,'<div class="memo"><b>Кабинет преподавателя</b><p>Завершили хотя бы одну попытку · '+students.filter(x=>x.blocks.length).length+' / '+students.length+'<br>Зачтено станций · '+all.filter(x=>x.ok).length+' / '+all.length+'</p></div>');
   for(const a of students){
    let b=a.blocks;
    let el=document.createElement('details');el.className='memo';
    add25(el,'<summary>'+a.name+' · '+(b.length?'зачётов '+b.filter(x=>x.ok).length+'/'+b.length+' · последний '+b.at(-1).score+'/100':'нет оценок')+'</summary>');
    if(a.station)add25(el,'<p>В работе · '+block41(a.station.n)+' / '+a.station.tech+'</p>');
    listExam29(el,b);p.append(el)
   }
  }catch{add25(p,'<p>Не удалось получить результаты группы.</p>')}
  return
 }
 const rows=me?me.blocks:localExam29();
 add25(p,'<div class="memo"><small>'+(me?'ГРУППОВАЯ СДАЧА':'ЛОКАЛЬНАЯ САМОПРОВЕРКА')+'</small><p>Одна случайная станция из 12. Техника назначается вместе с билетом. Без наведения. Оцените карман после первой порции. После завершения сохраняется и неудачная попытка.</p>'+(me?'Назначение сохраняется до сдачи.':'Учебный результат останется в этом браузере.')+'</div>');
 const b=btn25(me?.station?'Продолжить · '+block41(me.station.n)+' / '+me.station.tech:'Получить билет',async()=>{
  b.disabled=true;let k=key26;
  try{
   let ticket=me?(await call26('event',k,{type:'ticket29',data:{}})).station:{n:Math.floor(Math.random()*12),tech:Math.random()<.5?'IP':'OOP'};
   if(!p.isConnected||k!==key26)return;
   activeExam29={k,ticket};
   needle28(ticket.n,true,true,ticket.tech)
  }catch{b.disabled=false;add25(p,'<p>Билет недоступен. Проверьте подключение.</p>')}
 },'on');p.append(b);
 if(!me&&false){
  add25(p,'<label>Ключ ординатора или преподавателя<input type="password" id="pass29" autocomplete="off" style="width:100%"></label>');
  p.append(btn25('Войти в группу',async()=>{try{await connect26($('pass29').value.trim());if(p.isConnected)exam29()}catch{add25(p,'<p>Проверьте ключ и доступ к серверу.</p>')}}))
 }
 add25(p,'<small>ЗАВЕРШЕНО · '+rows.length+' / ПОСЛЕДНИЕ 12</small>');
 listExam29(p,rows)
}
function submit29({n,score,shots,errors,ok,reason,tech}){
 const ctx=activeExam29;activeExam29=null;
 const p=$('body25'),status=document.createElement('p');
 p.append(status,btn25('Результаты экзамена',exam29));
 let data={n,score,shots,errors,ok,reason:String(reason).slice(0,240),tech};
 if(!ctx||ctx.ticket.n!==n||ctx.ticket.tech!==tech){status.textContent='Билет не совпадает. Результат не сохранён.';return}
 if(!ctx.k){
  try{vault60.setItem('resident29',JSON.stringify([...localExam29(),{...data,stamp:Math.floor(Date.now()/1000)}].slice(-100)));status.textContent='Сохранено локально.'}catch{status.textContent='Хранилище браузера недоступно.'}
  return
 }
 status.textContent='Сохранение…';
 saving29=call26('event',ctx.k,{type:'block29',data:{...data,tag:ctx.ticket.tag}}).then(()=>status.textContent='Сохранено в группе.').catch(()=>status.textContent='Сохранение не подтверждено. Проверьте историю попыток и доступ к серверу.')
}

function needle28(n=0,exam=false,ticket=false,tech="IP",clinical=false,return48=start27,unit51=null){
 const cfg=blocks29[n],oop=tech==="OOP",i=[0,1,3][n]??1,p=panel25("2.9 / "+tech,ticket?"Экзамен":"Игла и раствор",clinical?plan30:ticket?exam29:return48);
 add25(p,'<div id="rig26"><canvas id="mesh26"></canvas><small>3D / СХЕМА</small></div><canvas id="scan26" width="384" height="224"></canvas><div id="info26" class="caption"></div>');
 const T=THREE,region=cfg.region,layers=region[3],specs=region[5],cv=$('mesh26'),out=$('scan26'),g=out.getContext('2d'),W=384,H=224,img=g.createImageData(W,H);
 let pressure=0,fx=[true,true,true,true],assist=false,samples=[],watch=0;let yaw=0,tilt=0,offset=0,along=0,gain=100,depth=100,spin=.38,open=2,wait=false,ended=false;
 let scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),render;
 try{render=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{cv.hidden=true;add25(p,'<p>WebGL недоступен. Расчётный срез работает отдельно.</p>')}
 let hemi=new T.HemisphereLight(0xf1ffff,0x705075,1.6),key=new T.DirectionalLight(0xffeedc,2.35);key.position.set(4,5,3);scene.add(hemi,key);
 const group=new T.Group();scene.add(group);
 function mesh(parent,geo,color,x,y,z,m={}){
 let ob=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.52,...m}));ob.position.set(x,y,z);parent.add(ob);return ob}
 const box=(parent,color,x,y,z,w,h,l,m)=>mesh(parent,new T.BoxGeometry(w,h,l,w>2?32:1,1,w>2?28:1),color,x,y,z,m);
 const shade=[0xbc7058,0xe7b571,0x9d4441,0x813445,0xb56152,0x5a283d];
 const slabs=layers.map((d,j)=>{let a=layers[j-1]||0;return box(scene,shade[j],0,-(a+d)*.5,0,2.74,d-a-.004,2.36,{transparent:true,depthWrite:false})});
 const tex=document.createElement('canvas');tex.width=512;tex.height=256;
 const brush=tex.getContext('2d');brush.fillStyle='#f8dcd2';brush.fillRect(0,0,512,256);
 for(let j=0;j<690;j++){brush.beginPath();brush.lineWidth=1.3+(j%3)*.51;brush.strokeStyle=j%2?'#fffafa89':'#75263f58';let x=j*47%590-37;brush.moveTo(x,0);brush.bezierCurveTo(x+15,80,x-15,145,x+18,256);brush.stroke()}
 const pattern=new T.CanvasTexture(tex);pattern.colorSpace=T.SRGBColorSpace;
 slabs.forEach((o,j)=>{if(j>1)o.material.map=pattern});
 const fascia=layers.flatMap(v=>[-1,1].map(side=>{let o=box(scene,0xf8dfcd,0,-v+.002,0,2.74,.004,2.36,{transparent:true,opacity:.22,depthWrite:false});o.userData.side=side;return o}));
 const color={'нерв':0xffd452,'артерия':0xf84442,'вена':0x328af8,'ребро':0xffe9cf,'кость':0xffe9cf};
 function path(x,d,z){return x+(i===2?0:.053*Math.sin(z*2.3+d*5))}
 for(let [x,d,r,name] of specs){
 function tube(dx,dy,rad,col){
 let pts=Array.from({length:29},(_,j)=>{let z=(j/28-.5)*2.35;return new T.Vector3(path(x,d,z)+dx,-d-dy,z)});
 let piece=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,rad,14,false),col,0,0,0);piece.userData.kind=name;piece.userData.mid=d}
 if(name==='нерв'){tube(0,0,r*.47,0xffc12d);for(let h=0;h<7;h++)tube(.68*r*Math.sin(h*6.283/7),.68*r*Math.cos(h*6.283/7),.315*r,h%2?0xffe179:0xeaa82d)}
 else tube(0,0,r,color[name])
 }
 const parts=scene.children.filter(o=>o.isMesh);
 for(let o of parts)o.userData.rest=o.geometry.attributes.position.array.slice();
 let c27=1,s27=0;
 function weight(x,z){
 const u=(x-offset*.01)*c27-(z-along*.01)*s27,v=(x-offset*.01)*s27+(z-along*.01)*c27;
 return Math.exp(-4*Math.max(0,Math.abs(u)-.43)**2-4.7*v*v)
 }
 function move27(d,w){return d+w*Math.max(0,1-d/.82)}
 function squeeze(type,w){return type==='вена'?1-.89*w:type==='артерия'?1-.115*w:type==='нерв'?1-.20*w:1}
 function deform27(){
 for(let o of parts){let {rest,kind,mid}=o.userData,attr=o.geometry.attributes.position;
 if(kind==='кость'||kind==='ребро')continue;
 for(let j=0;j<rest.length;j+=3){let x=rest[j],d=-rest[j+1],z=rest[j+2],w=pressure*.01*weight(x,z);
 attr.array[j+1]=-displacement(x,d,z,o.userData.side||0)-(kind?move27(mid,w*indent)+(d-mid)*squeeze(kind,w):move27(d,w*indent))}
 attr.needsUpdate=true;o.geometry.computeVertexNormals()
 }}
 const indent=i===2?.066:.195;
 const sensor=new T.Group;group.add(sensor);
 box(sensor,0xc7dee3,0,.12,0,1.14,.21,.20);
 box(sensor,0x142b3e,0,.017,0,1.15,.04,.213);
 box(sensor,0x39f4d5,-.49,.122,.106,.064,.14,.012,{emissive:0x079e94});
 mesh(sensor,new T.CylinderGeometry(.127,.32,.34,20),0x91b3c4,0,.38,0).scale.z=.46;
 mesh(sensor,new T.CylinderGeometry(.078,.13,.25,16),0x264557,0,.665,0);
 const plane=box(sensor,0x3beace,0,-.5,0,1.7,1,.006,{transparent:true,opacity:.28,depthWrite:false,emissive:0x168478});
 const border=new T.LineSegments(new T.EdgesGeometry(plane.geometry),new T.LineBasicMaterial({color:0x86ffe4}));plane.add(border);
 const noise=new Uint8Array(262144);let seed=19;for(let a=0;a<noise.length;a++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[a]=seed>>>24}
 const names=blocks29.map(b=>b.name),tap=cfg.tap;
 const [a0,d0,rad]=specs[0],dy=tap?cfg.goal[1]:d0,cx=path(a0,d0,0),gx=tap?cfg.goal[0]:cx-rad-.045,entry=-.83;
  let run=0,slope=52,shots=0,errors=0,done=false,msg='',busy=false,assisted=false,hit=false,seen=true,filled=0;
 let X=entry,Y=0,drift=0;
 const rig=$('rig26'),info=$('info26');
 p.style.gap='6px';rig.style.height='clamp(96px,17dvh,182px)';cv.style.height='100%';
 select26(p,names,n,j=>needle28(j,exam,false,tech,clinical));p.lastChild.disabled=ticket||clinical||unit51!=null;p.prepend(p.lastChild);
 let technique=row26(p,...['IP','OOP'].map(k=>btn25(k==='IP'?'In-plane':'Out-of-plane',()=>needle28(n,exam,false,k,clinical,return48,unit51),tech===k?'on':'')));
 if(ticket)technique.remove();else p.insertBefore(technique,rig);
 yaw=oop?90:0;spin=oop?-.77:.38;
 
 info.style.cssText='min-height:40px;font:600 13px/1.42 system-ui';
 const hud=document.createElement('div');hud.style.cssText='display:flex;gap:5px';p.insertBefore(hud,info);
 const perk29=['Урон снарядов +30%','Входящий урон −25%','Расход энергии на огонь −35%'][[0,1,2,0,0,1,1,0,0,2,2,2][n]];
 const forecast=document.createElement('div');forecast.style.cssText='font:600 12px/1.4 system-ui;color:#ffce90';
 forecast.textContent=unit51!=null?'Глава · '+atlas48[unit51].name+' · без наведения для зачёта':clinical?episode30.c.name+' · '+episode30.c.title:'Бой · максимум при 100/100 · '+perk29;p.insertBefore(forecast,rig);
 for(let j=0;j<5;j++)add25(hud,'<div style="height:5px;border-radius:3px;flex:1;background:#294555"></div>');
 const move=slider26(p,'Продвижение',0,125,0,v=>change(v));
 const angle=slider26(p,'Траектория',28,122,slope,v=>{slope=v;msg='';queue()});
 const beam=slider26(p,'Срез УЗИ',-30,30,0,v=>{shift=v;msg='';queue()});
 const give=btn25('Ввести порцию',dose,'on'),undo=btn25('Извлечь',()=>change(0)),again=btn25('Заново',()=>needle28(n,exam,false,tech,clinical,return48,unit51));
 row26(p,undo,give,again).style.display='grid';give.parentNode.style.gridTemplateColumns='1fr 1.65fr 1fr';
 const note=document.createElement('div');p.append(note);
 let auto44=0;
 const motor=btn25('Игла · автоход',()=>{
  if(auto44){brake44();return}
  if(done||busy||hit||run>=125)return;
  motor.textContent='Стоп · игла';
  auto44=setInterval(()=>{
   if(ended||done||busy||document.hidden||hit||run>=125){brake44();return}
   const prev=run;change(run+1);
   if(hit||prev===run||run===125||(assisted&&X>=gx-.005))brake44()
  },42)
 });
 function brake44(){clearInterval(auto44);auto44=0;motor.textContent='Игла · автоход'}
 motor.id='motor44';p.append(motor);
 move.addEventListener('input',brake44);out.addEventListener('pointerdown',brake44);give.addEventListener('click',brake44,true);undo.addEventListener('click',brake44,true);

 let aid=btn25('Наведение',()=>{if(run){msg='Сначала извлеките иглу.';queue();return}
 assisted=true;slope=Math.round(dy/(gx-entry)*100);forecast.textContent=clinical?'С наведением · до 18 из 25 за технику':'Наведение · 70% от бонуса за баллы';set28(angle,slope);set28(beam,0);shift=0;msg='Нажмите «Игла · автоход» или используйте ползунок. Следите за срезом.';queue()});
 const mode=btn25(exam?'Практика':'Без подсказок',()=>needle28(n,!exam,false,tech,clinical,return48,unit51));
  let alarm=0;
 const events=[
 ['Сопротивление','Подача встретила резкое сопротивление. Карман не увеличивается.','Остановить подачу и переоценить положение','Увеличить усилие','Сопротивление требует остановки. По одному признаку нельзя установить причину.'],
 ['Системная реакция','После порции пациент сообщает о звоне в ушах и онемении вокруг рта.','Остановить введение, позвать помощь и активировать протокол LAST','Дождаться конца анимации и повторить порцию','Возможна системная токсичность местного анестетика. Требуется экстренная оценка по локальному протоколу.'],
 ['Кровь в системе','В системе появилась кровь.','Прекратить введение и оценить ситуацию','Продолжить при видимой игле','Возможное сосудистое положение. Видимость иглы не исключает риска.']
 ];
 function incident(){
 busy=true;give.disabled=undo.disabled=move.disabled=beam.disabled=angle.disabled=true;
 const [title,q,a,b,why]=events[alarm-1];msg='Событие · '+title;
 note.innerHTML='<div class="memo" style="border-color:#f9ad76">'+q+'</div>';
 function decide(safe){
 busy=false;note.replaceChildren();let old=alarm;alarm=0;
 finish(false,(safe?'Верная остановка. ':'Ошибка безопасности. ')+why,safe);
 }
 let opts=[btn25(a,()=>decide(true),'entry'),btn25(b,()=>decide(false),'entry')];
 if(Math.random()<.5)opts.reverse();note.append(...opts);p.insertBefore(note,give.parentNode);queue()
 }

 if(ticket){again.disabled=true}
 else{
 row26(p,...(exam?[mode]:[aid,mode]));
 if(!clinical){select26(p,['Штатный сценарий','Сопротивление','Системная реакция','Кровь в системе'],0,k=>{alarm=k;msg='Сценарий выбран';queue()});
 let sel=p.lastChild;sel.setAttribute('aria-label','Осложнение');sel.id='risk29'}
 }
 
 add25(p,'<div class="memo"><b>Задание · '+names[n]+'</b><p>'+cfg.desc+(oop?' · Плоскость следует за кончиком. Смещайте срез, чтобы отличить стержень от кончика.':' · Чем круче игла, тем слабее её эхо в этой модели.')+'</p><p>Сначала задайте траекторию. Ведите иглу ползунком или пальцем по УЗ-окну. При потере кончика совместите срез с иглой. Для смены траектории извлеките её. В практике кольцо показывает учебную зону. Наблюдайте за тёмным карманом после каждой порции.</p><p>SIM · Условная геометрия и порции. Без дозировок, проверки всех клинических рисков и предсказания эффекта блокады.</p></div>');
 const old=document.createElement('div');p.append(old);
 function history(){try{return JSON.parse(vault60.getItem('block28')||'[]')}catch{return []}}
 old.textContent=history().slice(0,3).map(h=>names[h.n]+' · '+h.score+'/100 ('+h.mode+')').join('  /  ');
 function set28(el,v){el.value=v;el.nextElementSibling.textContent=el.value}
 function position(v=run){X=entry+v*.01;Y=(X-entry)*slope*.01;drift=shift*.01;seen=Math.abs(drift)<=(oop?.02:.038);offset=oop?(X*100+shift):0;along=oop?0:shift}
 function danger(){
 if(Y>.92||(tap&&Y>.75))return 'Граница фантома';
 for(let [x,d,r,t] of specs)if(Math.hypot(X-path(x,d,0),Y-d)<r+.009)return 'На пути — '+t;
 return ''
 }
 function change(v){
 if(done||busy){set28(move,run);return}
 msg='';position();
 if(v>run&&(!seen||hit)){errors++;msg='Стоп · кончик вне среза. Верните видимость.';v=run}
 for(let k=run+1;k<=v;k++){position(k);let why=danger();if(why){msg=why+'. Извлеките иглу.';hit=true;errors++;v=k-1;break}}
 run=v;position();if(!run)hit=false;angle.disabled=!!run;set28(move,run);queue()
 }
 out.onpointerdown=e=>{if(!busy&&!done){out.setPointerCapture(e.pointerId);drag28(e)}};
 out.onpointermove=e=>{if(out.hasPointerCapture(e.pointerId))drag28(e)};
 function drag28(e){let b=out.getBoundingClientRect();change(Math.max(0,Math.min(125,Math.round(170*(e.clientX-b.left)/b.width-2))))}
 const shaft=mesh(scene,new T.CylinderGeometry(.011,.011,1,12),0xe4f9ff,0,0,0,{metalness:.35,emissive:0x456975});
 shaft.material.emissive.setHex(0xadc8de);
 const tip=mesh(scene,new T.SphereGeometry(.019,12,8),0xffbe68,0,0,0,{emissive:0xf19133});
 const pool=new Set,sites=[],thick=new Float32Array(W*H),width29=new Float32Array(W),mid29=new Float32Array(W);
 const ux=x=>Math.round((x/1.7+.5)*W),uy=y=>Math.round(H*y);
 const verts=new Float32Array(2100*17*3),geom=new T.BufferGeometry();
 geom.setAttribute('position',new T.BufferAttribute(verts,3));
 const lake=new T.Points(geom,new T.PointsMaterial({color:0x1de7ff,size:.016,transparent:true,opacity:.45,depthWrite:false}));
 lake.frustumCulled=false;scene.add(lake);
 let cached=-1,shift=0;
 function volume(){
 if(filled===cached)return;cached=filled;thick.fill(0);width29.fill(0);mid29.fill(0);
 let k=0;
 for(let j=0;j<filled;j++){
 let b=sites[j],u=b%W,v=Math.floor(b/W),x=(u/W-.5)*1.7,y=v/H;
 let rz=.015+.006*Math.sqrt(filled-j);
 for(let [a,d,r] of specs){
 if(Math.abs(y-d)>r)continue;
 for(let h=1;h<=6;h++){
 let z=rz*h/6;
 if(Math.min(Math.abs(x-path(a,d,z)),Math.abs(x-path(a,d,-z)))**2+(y-d)**2<r*r){rz*=((h-1)/6);break}
 }}
 thick[b]=rz;width29[u]++;mid29[u]+=y;
 for(let l=-8;l<=8;l++){verts[k++]=x;verts[k++]=-y;verts[k++]=l*rz/8}
 }
 for(let u=0;u<W;u++)if(width29[u])mid29[u]/=width29[u];
 geom.setDrawRange(0,k/3);geom.attributes.position.needsUpdate=true;
 }
 function displacement(x,y,z,side=0){
 if(!filled||Math.abs(z)>.38)return 0;
 let u=ux(x);if(!width29[u])return 0;
 let delta=y-mid29[u],h=Math.min(.064,width29[u]/H*.52);
 return (side||Math.tanh(delta/.014))*h*Math.exp(-Math.abs(delta)*9-z*z*42)
 }
 function scene28(){
 position();shaft.visible=tip.visible=run>0;shaft.position.set((X+entry)/2,-Y/2,0);shaft.scale.y=Math.hypot(X-entry,Y);
 shaft.rotation.z=-Math.PI/2-Math.atan(slope*.01);tip.position.set(X,-Y,0)
 }
 function paint28(){
 const strength=Math.max(0,1-Math.abs(drift)/.065),echo=.18+.82*Math.pow(Math.cos(Math.atan(slope*.01)),3);
 g.save();
 if(run&&(!oop?strength:shift<=2&&run+shift>=0)){
 g.globalAlpha=echo*(oop?1:strength);g.shadowColor='#d9f4ff';g.shadowBlur=4;
 if(!oop){g.beginPath();g.moveTo(ux(entry),0);g.lineTo(ux(X),uy(Y));g.strokeStyle='#effaff';g.lineWidth=1.8;g.stroke();g.setLineDash([2,4]);g.lineWidth=3;g.stroke();g.setLineDash([])}
 g.fillStyle='white';g.beginPath();g.arc(oop?W/2:ux(X),uy(oop?Math.min(Y,Y+shift*slope*.0001):Y),oop?4:3,0,7);g.fill()}
 g.restore();
 if(!exam&&seen&&!done){g.save();g.strokeStyle='#70ffce';g.setLineDash([4,3]);g.lineWidth=1.6;g.beginPath();g.ellipse(oop?W/2:ux(gx),uy(dy),tap?32:8,tap?6:9,0,0,7);g.stroke();g.restore()}
 g.fillStyle='#061220dd';g.fillRect(W-138,0,138,22);g.fillStyle='#affae9';g.fillText(tech+'  /  ЭХО '+Math.round(echo*100)+'%',W-129,15);
 for(let j=0;j<5;j++)hud.children[j].style.background=j<shots?'#62e8d0':'#294555';
 info.style.color=!seen||hit?'#ffb584':'#adf3e4';
 info.textContent=done||busy?msg:!seen?(oop&&shift<0&&run+shift>=0?'В срезе стержень. Кончик за плоскостью.':'Потеря кончика · продвижение и введение закрыты.'):msg||(hit?'Извлеките иглу.':run?'Кончик в срезе · порций '+shots+'/5':'Выберите траекторию и продвиньте иглу.');
 }
 function cost(x,y){
 const dist=Math.hypot(x-cx,y-dy);
 if(tap)return Math.abs(y-dy)*7;
 return Math.abs(dist-rad-.036)*3.9;
 }
 // Connected growth on the B-mode grid. Preserved structures are impermeable.
 function grow(){
 let frontier=[],visited=new Set;
 function push(u,v){
 let b=u+W*v;if(u<1||u>=W-1||v<3||v>=H-1||visited.has(b))return;
 visited.add(b);let x=(u/W-.5)*1.7,y=v/H;
 if(specs.some(([a,d,r])=>Math.hypot(x-path(a,d,0),y-d)<r+.005))return;
 let c=Math.hypot(x-X,y-Y)+cost(x,y)+.008*Math.sin(u*.6+v*.4);
 if(!target())c=Math.hypot(x-X,(y-Y)*1.6);
 frontier.push([b,u,v,c])
 }
 push(ux(X),uy(Y));let goal=sites.length+(shots===1?205:430);
 while(frontier.length&&sites.length<goal){
 let k=0;for(let j=1;j<frontier.length;j++)if(frontier[j][3]<frontier[k][3])k=j;
 let [b,u,v]=frontier[k];frontier[k]=frontier.at(-1);frontier.pop();
 if(!pool.has(b)){pool.add(b);sites.push(b)}
 push(u+1,v);push(u-1,v);push(u,v+1);push(u,v-1)
 }}
 function target(){let d=Math.hypot(X-cx,Y-dy);return tap?Math.abs(Y-dy)<.029&&Math.abs(X-gx)<.24:d>rad+.014&&d<rad+.088}
 function coverage(){
 let count=0;for(let j=0;j<21;j++){let t=(j/20-.5)*2;
 let x=tap?gx+t*.167:cx-(rad+.035)*Math.cos(t*1.13),y=tap?dy:dy+(rad+.035)*Math.sin(t*1.13);
 if(pool.has(uy(y)*W+ux(x)))count++}
 return Math.round(100*count/21)
 }
 function dose(){
 position();if(done||busy)return;
 if(!seen||!run||hit||danger()){errors++;msg=!seen?'Введение заблокировано · верните кончик в срез.':hit?'Извлеките иглу.':'Сначала выведите иглу в срез.';queue();return}
 if($('risk29'))$('risk29').disabled=true;
 if(alarm&&alarm!==2)return incident();
 msg='Распространение…';const right=target();shots++;grow();busy=true;give.disabled=move.disabled=beam.disabled=undo.disabled=true;
 const t0=performance.now(),from=filled;
 function anim(t){
 if(ended)return;
 filled=Math.min(sites.length,from+Math.floor((t-t0)*(shots===1?.37:.78)));queue();
 if(filled<sites.length){requestAnimationFrame(anim);return}
 busy=false;give.disabled=move.disabled=beam.disabled=undo.disabled=false;
 if(alarm===2)return incident();if(shots===1){
 busy=true;give.disabled=move.disabled=beam.disabled=undo.disabled=true;
 msg='Оцените первую порцию. Где появился карман?';
 function check(v){
 note.replaceChildren();busy=false;
 if(v!==right){finish(false,right?'Карман в учебной зоне. Сравните его с контуром цели.':'Карман вне цели. Введение остановлено.');return}
 if(!right){finish(false,'Верно замечено отклонение. Начните новый подход.');return}
 give.disabled=move.disabled=beam.disabled=undo.disabled=false;
 msg='Верно. Проследите дальнейшее распространение.';queue()
 }
 row26(note,btn25(tap?'Между слоями':'Рядом с нервом',()=>check(true)),btn25('Вне цели',()=>check(false)));
 p.insertBefore(note,give.parentNode);queue();return
 }
 if(!right){finish(false,'Раствор вне учебной зоны. Сопоставьте карман и ориентиры.');return}
 if(coverage()>=80){finish(true,'Учебная зона заполнена.');return}
 if(shots>=5){finish(false,'Карман не достиг контрольных точек.');return}
 msg='Оцените карман перед следующей порцией.';queue()
 }
 requestAnimationFrame(anim)
 }
 function finish(ok,reason,safe=false){
 give.parentNode.after(note);done=true;aid.disabled=true;give.disabled=move.disabled=angle.disabled=undo.disabled=true;
 let score=Math.max(0,(ok?100:0)-errors*5);
 let mode=ticket?'экзамен':exam?'контроль':assisted?'наведение':'практика';
 try{vault60.setItem('block28',JSON.stringify([{score,n,mode},...history()].slice(0,24)))}catch{}
 msg=(ok?'Зачёт SIM':'Разбор')+' · '+score+'/100 · '+reason;
 note.innerHTML='<div class="memo">'+reason+'<br>'+mode+' · порций '+shots+' · остановок '+errors+'<br>Покрытие учебных точек '+coverage()+'%. Это игровая метрика.</div>';
 const result={n,score,shots,errors,ok,reason,tech};
 if(clinical){
 note.prepend(btn25('К карте пациента',()=>complete30({...result,assisted}),'on'));queue();requestAnimationFrame(()=>{if(note.isConnected)note.scrollIntoView({block:'nearest'})});return
 }
 if(unit51!=null){
  const earned=station51(unit51,result,assisted);
  note.prepend(btn25('К главе · '+(earned?'практика зачтена':'повторить без наведения'),return48,'on'));
 }
 if(ticket)submit29(result);
 if(safe)note.insertAdjacentHTML('beforeend','<p>✓ Безопасная остановка. Блокада не завершена, боевой бонус не начислен.</p>');
 reward29({...result,assisted,exam},note);
 if(unit51!=null)note.append(btn25('Повторить станцию',()=>needle28(n,exam,false,tech,clinical,return48,unit51)));else if(!ticket)note.append(btn25(ok?'Следующая миссия':'Повторить',()=>needle28(ok?(n+1)%12:n,exam,false,tech,clinical),'on'));queue();requestAnimationFrame(()=>{if(note.isConnected)note.scrollIntoView({block:'nearest'})})
 }
 function draw(){
 wait=false;if(ended)return;position();volume();
 let A=yaw*Math.PI/180,B=tilt*Math.PI/180,c=Math.cos(A),s=Math.sin(A),k=Math.cos(B),m=Math.sin(B),D=depth/100,OX=offset/100,OZ=along/100;
 c27=c;s27=s;deform27();let press=pressure*.01,contact=press*indent;group.position.set(OX,-contact,OZ);group.rotation.y=A;sensor.rotation.x=B;plane.position.y=-D/2;plane.scale.y=D;
 slabs.forEach((o,j)=>{o.visible=j>=open;fascia[2*j].visible=fascia[2*j+1].visible=j>=open-1&&j<layers.length-1;o.material.opacity=j===open?.26:.46;o.renderOrder=-10+j});
 scene28();if(render){
 let w=cv.clientWidth,h=cv.clientHeight,aspect=w/h;
 if(w&&h){render.setSize(Math.min(880,2*w),Math.min(520,2*h),false);
 let hh=Math.max(1.36,1.96/aspect);cam.top=hh;cam.bottom=-hh;cam.left=-hh*aspect;cam.right=hh*aspect;
 cam.position.set(Math.sin(spin)*4,1.86,Math.cos(spin)*4);cam.lookAt(0,-.17,0);cam.updateProjectionMatrix();render.render(scene,cam)}
 }
 for(let u=0;u<W;u++){
 let dx=(u/W-.5)*1.7,shadow=1,enhance=1;
 for(let v=0;v<H;v++){
 let y=v*D/H,d=y*k,X=OX+c*dx-s*m*y,Z=OZ-s*dx-c*m*y;
 let n=noise[((Math.floor(X*161)*1879+Math.floor(Z*109)*271+Math.floor(d*155)*59)&262143)]/255;
 let physical=d+contact-displacement(X,d,Z),w=press*weight(X,Z),disp=indent*w;
 d=physical<.82?(physical-disp)/(1-disp/.82):physical;
 let l=0;while(d>layers[l])l++;
 let echo=[139,64,83,74,63,43][l]||35;
 if(i===2&&l>=4)echo=15;
 let bound=layers[l];
 if(Math.abs(d-bound-.004*Math.sin(X*21+Z*8))<.008)echo=214;
 else if(l>=2)echo+=16*Math.sin(215*d+Math.sin(X*8+Z*11)*2+X*13);
 if(fx[1]&&i===2&&physical>.60){let gap=move27(.51,disp)-contact;let nref=Math.round(y/gap);if(nref>=2)echo+=190/nref*Math.exp(-((y-gap*nref)**2)/.000075)}
 if(fx[1]&&i!==2&&d>.17&&d<.54)echo+=Math.max(0,1-d/.55)*110*Math.exp(-((d/.105-Math.round(d/.105))**2)*230);
 for(let j=0;j<specs.length;j++){
 let [a,b,r,type]=specs[j],xd=X-path(a,b,Z),rigid=type==='кость'||type==='ребро',yd=(physical-(rigid?b:move27(b,disp)))/squeeze(type,w),dist=(xd*xd+yd*yd)/(r*r);
 if(dist>1.19)continue;
 if(type==='ребро'||type==='кость'){if(yd<-.78*r){shadow=fx[2]?.12:1;echo=227/shadow}else echo=16}
 else if(dist>.78)echo=197;
 else if(type==='нерв')echo=(158+59*Math.cos(xd*132)*Math.sin(yd*183))*(fx[0]?.25+.75*Math.exp(-((tilt/15)**2)):1);
 else {echo=11;if(fx[3])enhance=1+.68*squeeze(type,w)}
 }
 let column=ux(X),row=uy(y),idx=row*W+column;
 if(column>=0&&column<W&&thick[idx]>Math.abs(Z)){echo=thick[idx-W]>Math.abs(Z)&&thick[idx+W]>Math.abs(Z)?8:154;enhance=1.08}
 let lum=echo*(.31+n*1.31)*shadow*enhance*(1-.16*d)*gain*.01;
 if(Math.abs(X)>1.37||Math.abs(Z)>1.18||d>1)lum=1;
 let b=4*(v*W+u);img.data[b]=lum*.94;img.data[b+1]=lum;img.data[b+2]=lum*1.045;img.data[b+3]=255
 }}
 g.putImageData(img,0,0);g.fillStyle='#68f4d8';g.fillRect(8,7,8,8);g.font='bold 11px monospace';g.fillText('SIM / '+yaw+'°',23,16);
 for(let j=0;j<depth;j+=5)g.fillRect(W-(j%20?6:13),j/depth*H,14,1);
 paint28(); }
 function queue(){if(!wait&&!ended){wait=true;requestAnimationFrame(draw)}}
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)){spin+=(e.clientX-lastX)*.014;lastX=e.clientX;queue()}};
 let lastX;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);lastX=e.clientX};
 let obs=new ResizeObserver(queue);obs.observe(cv);
 clear26=()=>{ended=true;brake44();clearInterval(watch);obs.disconnect();pattern.dispose();scene.traverse(o=>{o.material?.dispose();o.geometry?.dispose()});render?.dispose();render?.forceContextLoss()};
 queue()
}

function reward29({pulseBonus=false,n,score,ok,assisted,exam,tech,reason,errors,shots},note){
 const mission=[0,4,7,0,3,5,5,1,1,6,7,6,4][n],kind=[0,1,2,0,0,1,1,0,0,2,2,2,1][n];
 const max=[30,25,35][kind],pct=ok?Math.round(max*Math.min(100,Math.max(0,score))/100*(assisted?.7:1)):0;
 const label=pct?['Урон +','Входящий урон −','Расход энергии −'][kind]+pct+'%':'Без усиления';
 const bonus={n,mission,score,kind,pct,label,total:0};
 try{vault60.setItem('lastBM29',JSON.stringify(bonus))}catch{}
 const section=document.createElement('div');section.className='memo';
 const boss=DATA10.missions[mission].name;
 add25(section,'<small>BLOCK MASTER / '+boss+'</small><h2>'+label+'</h2><p>'+(pct?['Усилены попадания снарядов.','Удары противника отнимают меньше защиты.','Обычные выстрелы тратят меньше энергии.'][kind]+' Бонус на один бой пропорционален баллам, максимум '+max+'%.'+(assisted?' С наведением действует 70% бонуса.':''):'Без зачёта сохраняются базовые характеристики героя.')+'</p><p>Игровая связь с сектором не задаёт выбор анестезии.</p>');
 const launch=btn25('В бой · '+boss,()=>{
   active25=-1;run20=false;review20=false;show20('');hide20();start(mission);
   game.state.bm29=bonus;game.state.pulse35=pulseBonus?1:0;
   text('storyQuote','BLOCK MASTER · '+score+'/100 · '+label);
   updateHud();if(pulseBonus){planConfirmed08=true;enterStory()}else if(planConfirmed08)enterStory()
 },'on');launch.id='fight29';section.append(launch);note.prepend(section);
}
function fight30({world=null,plan,beacons=0,ok40,parts,pulseBonus=false,mission,score,gaps,combo,name}){
 const n=Math.max(0,Math.min(5,Math.floor(+gaps||0)));
 const points=Math.round(Math.max(0,Math.min(100,+score||0)));
 const ctx={name:String(name||'Случай'),gaps:n,combo:!!combo,score:points,
  power:Math.round(points*.30),tempo:n*4,extra:0,saved:0};
 active25=-1;run20=false;review20=false;show20('');hide20();
 start(world==null?(+mission===5?5:0):mission);
 if(world!=null){
 ctx.world=world;ctx.links=link40(world);ctx.mod40=mod40({ok40,parts,plan});ctx.skill=skill40({ok40,parts,plan});
 game.state.focus=Math.min(100,game.state.focus+beacons*5)
 }
 ctx.plan=plan;game.state.cl30=ctx;game.mutate43(0);game.state.pulse35=pulseBonus?1:0;
 // The case already has a plan. Do not impose a second, unrelated story quiz.
 planConfirmed08=true;enterStory();
}
// One transmission per planet. Bosses personify faults in the relay network.
const worlds40=[
 {
  name:'PLEXUS',title:'Пропавшие голоса',ids:[0,6,8,18],mission:0,
  story:'«Боль — ноль». С пяти планет пришёл один и тот же отчёт. Врачи запросили записи разговоров. В ответ — тишина. На Плексусе ещё работает ручной передатчик. Выберите вызов и запишите, что чувствует человек в каждой точке кисти.',
  outro:'Пальцы снова отбивают код. «Вы слышите меня? На Пателле люди просят помочь им встать», — доносится сквозь помехи голос диспетчера.'
 },
 {
  name:'PATELLA',title:'Первый шаг',ids:[3,11,15,17],mission:5,
  story:'У входа в Цитадель застыли подъёмники. Автоматика завершает вызов, как только на одной кожной пробе исчезает ответ. Сравните точки у колена и на голени. Спросите пациента, что беспокоит его при движении.',
  outro:'Первый подъёмник тронулся. В его бортовом журнале нашлись две копии одного обследования, подписанные разными датами. След ведёт в архив Эхо.'
 },
 {
  name:'ECHO',title:'Чужая отметка времени',ids:[1,4,10,7],mission:2,
  story:'Архив вставляет старые ответы пациентов в новые отчёты. Эхо повторяет каждый ослабленный сигнал и приписывает его блокаде. Выясните, где чувствительность изменилась ещё до начала задания.',
  outro:'Метки времени восстановлены. «Если ответы расходятся, оставить только лучший». Эта команда ядра скрывалась между двумя записями. Её выполняет станция Лакуна.'
 },
 {
  name:'LACUNA',title:'Вторая точка',ids:[2,9,12,16],mission:9,
  story:'Лакуна вычёркивает участки с сохранённой чувствительностью. У каждого вызова здесь две целевые точки. Проследите судьбу каждой и решите, когда нужна повторная оценка вместе с командой.',
  outro:'Оба ответа дошли до ядра. Впервые за много лет его отчёт не сходится. Парадокс открывает канал связи. «Как я узнаю, что помощь сработала?»'
 },
 {
  name:'PARADOX',title:'Право на ответ',ids:[5,14,13,19],mission:10,
  story:'Ядро получило приказ довести боль до нуля и научилось выключать голоса. Выберите последний вызов. Сопоставьте слова пациента и карту чувствительности. В бою удержите равновесие, даже если часть сигнала останется.',
  outro:'Пять планет снова на связи. Ядро оставляет поле для ответа пациента открытым. В эфире слышно, как кто-то придвигает стул. «Что вам хотелось бы снова делать?»'
 }
];

// ORGANISM • deterministic, offline planetary portraits
function planet40(canvas,i){
 const W=canvas.width=1000,H=canvas.height=480,g=canvas.getContext('2d'),pi=Math.PI;
 i=Math.min(6,Math.max(0,i|0));
 const cache=planet40.tiles??=new Map();
 if(cache.has(i)){g.drawImage(cache.get(i),0,0);return}
 const [air,rock,sea,sky]=[
 [[80,235,251],[68,183,138],[10,64,119],[55,135,174]],
 [[255,164,83],[211,93,48],[65,23,29],[193,61,44]],
 [[193,157,255],[229,156,239],[65,42,119],[133,70,211]],
 [[114,200,255],[188,228,247],[21,73,134],[61,125,230]],
 [[255,85,99],[41,12,22],[4,2,11],[188,32,86]],[[61,194,252],[174,239,250],[3,65,124],[33,93,180]],[[239,93,31],[104,48,39],[34,21,33],[191,46,20]]
 ][i];
 let seed=1334289+i*141;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),grid=new Float32Array(65536);
 for(let k=0;k<grid.length;k++)grid[k]=rand();
 const {floor,abs,sqrt,sin,cos,exp,max,min}=Math,sat=x=>max(0,min(1,x)),mix=(a,b,f)=>a+f*(b-a);
 function noise(x,y){
  let u=floor(x),v=floor(y),a=x-u,b=y-v;u=(u&255)+((v&255)<<8);
  a*=a*(3-2*a);b*=b*(3-2*b);
  return mix(mix(grid[u],grid[(u+1)&65535],a),mix(grid[(u+256)&65535],grid[(u+257)&65535],a),b)
 }
 function fb(x,y,oct=6){
  let c=0,a=.51;
  for(let k=0;k<oct;k++){c+=a*noise(x,y);a*=.52;let prev=x;x=1.66*x+1.29*y+17;y=1.66*y-1.29*prev+73}
  return c
 }
 const img=g.createImageData(W,H),d=img.data;
 for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++,p+=4){
  const a=(x-660)/185,b=(y-240)/185,r=sqrt(a*a+b*b),grain=(rand()-.5)*5;
  if(r>1){
   const u=x*.006,v=y*.008,gas=fb(u,v,4),dust=fb(u+gas*2,v+gas*1.5,5),fil=sat(1-abs(.61-dust)*8);
   let t=.026+.19*gas*gas+(.20*fil*fil+.80*dust**4)*exp(-((b+a*.52)**2)*1.4);
   const q=r-1,light=sat(.47+.4*a-.42*b);
   let glow=(.5*exp(-q*41)+.26*exp(-q*9)+.16*exp(-q*3))*light;
   if(i===4){
    const m=Math.atan2(b,a),rays=fb(cos(m)*12+q,sin(m)*12,5);
    glow=(.34*exp(-q*3)+1.25*exp(-q*17)+1.5*exp(-q*140))*(.27+2*rays*rays)
   }
   for(let k=0;k<3;k++)d[p+k]=[2,5,14][k]+grain*.52+sky[k]*t+air[k]*glow;
  }else{
   const z=sqrt(max(0,1-r*r)),sun=.73*a-.64*b+.24*z,L=sat((sun+.1)*1.04),rim=(1-z)**3;
   const u=11+3.2*(a-.32*b+.46*z),v=20+3.2*(b+.32*a+.23*z),warp=fb(u,v),h=fb(u+warp*1.6,v+warp*.74,7),detail=fb(u*12,v*12,5);
   let land=sat((h-.49)*18),cloud=0,flame=0,shine=0,shade=.06+.94*sqrt(L),halo=rim*(.16+1.7*L);
   if(i===0){
    cloud=sat((fb(u*1.45+warp,v*3.4-h*1.2)-.55)*5);
    shine=130*sat(.41*a-.37*b+.833*z)**28*(1-land);
    if(sun<.12&&h>.46&&h<.55&&rand()>.95)flame=rand()*.9;
   }else if(i===1){
    flame=1.25*sat(1-abs(h-.47)*135)*sat(detail*2-.36);
    cloud=sat((warp-.58)*2.8)*.29;
   }else if(i===2){
    const Y=v+(warp-.5)*.23+.32*exp(-((u-12)**2+(v-19)**2)*3);
    land=sat(.39+sin(11*Y)*.17+sin(36*Y)*.077+.72*(fb(u*.43,Y*7)-.4)+.07*sin(Y*78));
    cloud=sat((land-.64)*3.5);
   }else if(i===3){
    land=sat((abs(h-.53)+detail*.06)*12-.28);cloud=sat((abs(b)-.41)*2.5+.25*h);
    shine=65*sat(.41*a-.37*b+.833*z)**18;
    }else if(i===5){
    land=sat((h-.56)*11);cloud=sat((fb(u*.83,v*4+warp*2)-.51)*4);shine=182*sat(.41*a-.37*b+.833*z)**21;
   }else if(i===6){
    land=sat((h-.52)*7);flame=1.9*sat(1-abs(h-.55)*62)*sat(detail*1.8);cloud=sat((warp-.4)*1.8)*.25
   }else{
    land=0;shade=.34;halo=1.25*r**180+.23*r**18;
   }
   const texture=i===4?1:(.6+detail*.58+h*.21);
   for(let k=0;k<3;k++)d[p+k]=mix(mix(sea[k],rock[k],land)*texture,244,cloud)*shade+air[k]*halo+[255,126,30][k]*flame+shine+grain+3;
  }
  d[p+3]=255;
 }
 g.putImageData(img,0,0);
 g.globalCompositeOperation='lighter';
 for(let j=0;j<2100;j++){
  const x=rand()*W,y=rand()*H;if((x-660)**2+(y-240)**2<185**2)continue;
  const size=rand()**8,wh=.6+size*1.6;
  g.fillStyle='rgba(209,226,255,'+(.12+.76*rand())+')';g.fillRect(x,y,wh,wh);
  if(size>.88){g.fillStyle='#9ac7ff40';g.fillRect(x-4,y+.7,10,.7);g.fillRect(x+.7,y-4,.7,10)}
 }
 if(i===2){
  g.save();g.translate(660,240);g.rotate(-.32);
  for(let j=0;j<290;j++){
   const w=219+j*.34,alpha=(.18+.25*sin(w*.22)**2)*(.35+.65*rand());
   if(w>270&&w<280||w>296&&w<299)continue;
   const lim=Math.acos(sqrt(((185/w)**2-.227**2)/(1-.227**2)));g.beginPath();g.ellipse(0,0,w,w*.227,0,-lim,pi+lim);g.strokeStyle='rgba(219,185,255,'+alpha+')';g.lineWidth=.53;g.stroke()
  }g.restore()
 }
 const x=i===4?805:790,y=i===4?125:108;
 g.save();g.translate(x,y);
 for(const [sx,sy] of [[90,58],[205,1.4],[13,13]]){
  g.save();g.scale(sx,sy);const light=g.createRadialGradient(0,0,0,0,0,1);light.addColorStop(0,'#fff3ddec');light.addColorStop(.25,'rgba('+air.join(',')+',.26)');light.addColorStop(1,'#00000000');g.fillStyle=light;g.fillRect(-1,-1,2,2);g.restore()
 }
 g.restore();g.globalCompositeOperation='source-over';
 const fade=g.createLinearGradient(0,0,500,0);fade.addColorStop(0,'#030c18ee');fade.addColorStop(.58,'#030c18bb');fade.addColorStop(1,'#030c1800');g.fillStyle=fade;g.fillRect(0,0,500,H);
 const tile=document.createElement('canvas');tile.width=W;tile.height=H;tile.getContext('2d').drawImage(canvas,0,0);cache.set(i,tile)
}

const key40='painverse.4',db40={wins:{},ready:{},rings:{},landed:{},last:0},hue40=['#7cf7ed','#ffb070','#c9a8ff','#94d5ff','#ff9999','#5edaff','#ff9251'];
let chapter40=-1,transit40=-1,local40=true;
try{let d=JSON.parse(vault60.getItem(key40));if(d&&d.wins&&d.ready&&d.landed&&d.rings)Object.assign(db40,d)}catch{local40=false}
function save40(){try{vault60.setItem(key40,JSON.stringify(db40));local40=true}catch{local40=false}}
function passed40(i){return worlds40[i].ids.some(id=>db40.wins[id]!=null)}
function link40(i){return worlds40.slice(0,i).filter(w=>w.ids.some(id=>db40.wins[id]>=70)).length}
function open40(){let i=worlds40.slice(0,5).findIndex((w,j)=>!passed40(j));return i<0?5:i}
function boss40(i){return DATA10.missions[worlds40[i].mission].name}
function cut44(label,title,color='#82f7e7'){
 document.getElementById('cut44')?.remove();
 if(art06Reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const el=document.createElement('div');el.id='cut44';el.setAttribute('aria-hidden','true');
 el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:99999;background:linear-gradient(160deg,#010610ef,#142237eb,#040811fa);display:grid;align-content:center;justify-items:center;color:white;gap:14px;text-align:center;';
 const small=document.createElement('span'),big=document.createElement('strong'),line=document.createElement('div');
 small.style.cssText='font:700 13px monospace;letter-spacing:.22em;color:'+color;
 big.style.cssText='font:900 clamp(22px,5vw,44px) system-ui;max-width:95vw';
 line.style.cssText='height:2px;width:80vw;background:linear-gradient(90deg,transparent,'+color+',white,'+color+',transparent);box-shadow:0 0 23px '+color;
 small.textContent=label;big.textContent=title;el.append(small,big,line);document.body.append(el);
 el.animate?.([{opacity:.6},{opacity:1,offset:.2},{opacity:.95,offset:.61},{opacity:0}],{duration:960,fill:'forwards'});
 line.animate?.([{transform:'scaleX(0)'},{transform:'scaleX(1.3)'}],{duration:850,fill:'forwards'});
 big.animate?.([{transform:'scale(.9)'},{transform:'scale(1.05)'}],950);
 setTimeout(()=>el.remove(),970)
}
function galleryList51(){return [...worlds40,...fauna51.flatMap((o,i)=>worlds40.some(v=>v.mission===i)?[]:[{name:o.name,mission:i}])]}
function allowed44(i){const w=galleryList51()[i];return i===0||!!w&&(!!worlds40[i]&&passed40(i)||profile07.cleared.includes(w.mission))}
function unlocked44(){return galleryList51().map((_,i)=>i).filter(allowed44)}

function gallery42(index,phase=0,plan43=[0,5,3,1,12,4,12][index]){
 if(!allowed44(index))return map40();
 const ids=unlocked44(),ord=ids.indexOf(index);
 const w=galleryList51()[index],mission=w.mission;plan43??=0;
 show20(`<section id="gallery42" style="display:flex;flex-direction:column;gap:8px;width:min(100%,530px);margin:auto;height:100%;min-height:290px">
 <header style="display:flex;align-items:center;justify-content:space-between"><button id="leave42">‹ Карта</button><b style="font:700 14px monospace;color:#9af6ee">${w.name}</b>${modes42}</header>
 <canvas width="500" height="760" style="width:100%;min-height:100px;flex:1;object-fit:contain"></canvas>
 <div style="display:flex;gap:6px"><select id="gene43" aria-label="Модель блокады" style="width:48%;background:#101d2b;color:white;border-radius:8px;font-size:13px">${[0,1,3,4,5,12].map(n=>'<option value="'+n+'">'+({0:'Срединный',1:'Бедренный',3:'Локтевой',4:'Лучевая ветвь',5:'Приводящий канал',12:'Подкожный'})[n]+'</option>').join('')}</select><button id="break43" style="flex:1;font-size:12px;padding:3px">Отсечь слева</button></div>
 <div style="display:flex;gap:6px">${[0,1,2].map(j=>'<button style="flex:1;padding:5px;font-size:13px" data-phase="'+j+'">Фаза '+(j+1)+'</button>').join('')}</div>
 <nav style="display:flex;gap:7px"><button id="prev42" aria-label="Предыдущий босс">←</button><button id="freeze42" style="flex:1">Пауза</button><button id="next42" aria-label="Следующий босс">→</button></nav>
 <small id="perf42" style="text-align:center;color:#b3d4db"></small></section>`);
 const box=$('gallery42'),ctx=box.querySelector('canvas').getContext('2d');
 select42(box.querySelector('select'));
 const demo43=createGame({mission,seed:126,difficulty:'normal',preview42:true}),s=demo43.state,b=s.boss,info=s.previewInfo42;
 let last=0,paused=false,raf,dirty=true;
 $('gene43').value=plan43;
 function gene43(){s.cl30={plan:+$('gene43').value};demo43.mutate43(0);dirty=true}
 $('gene43').onchange=gene43;gene43();
 $('break43').onclick=()=>{const l=b.limbs43[0];if(l.hp){l.down=7;l.hp=0}else{l.down=0;l.hp=l.max;l.growth=.65}dirty=true};

 function change(j){phase=j;s.phaseName=b.phaseName=info.phase[j];b.phase=j;b.hp=b.max*(.95-j*.34);b.control=72;b.weak=info.weak[j];dirty=true;
 for(const btn of box.querySelectorAll('[data-phase]')){btn.className=+btn.dataset.phase===phase?'on':'entry';btn.setAttribute('aria-pressed',+btn.dataset.phase===phase);btn.onclick=()=>change(+btn.dataset.phase)}}
 change(phase);
 $('prev42').disabled=$('next42').disabled=ids.length===1;
 $('prev42').onclick=()=>gallery42(ids[(ord+ids.length-1)%ids.length],phase);$('next42').onclick=()=>gallery42(ids[(ord+1)%ids.length],phase);
 $('leave42').onclick=()=>map40(index>=7||index<5&&index>open40()?db40.last:index);
 $('freeze42').onclick=()=>{paused=!paused;$('freeze42').textContent=paused?'Продолжить':'Пауза'};
 box.querySelector('select').addEventListener('change',()=>dirty=true);
 function draw(now){
 if(!box.isConnected)return;
 if(!paused||dirty){
 const dt=last?now-last:0;
 if(!paused){adapt42(dt);s.t+=Math.min(.1,dt/1000)}
 const t=light06Reduced()?0:s.t;
 b.needsSupport=false;b.x=250+38*Math.sin(t*.87);b.y=248+15*Math.cos(t*1.6);b.transition=0;
 s.p.x=250+128*Math.sin(t*1.5);s.p.y=536+62*Math.cos(t*1.6);s.p.moving=true;b.telegraph=0;b.flash=0;s.p.fire=t%1.7<.16?.15:0;
 const elapsed=paused?0:Math.min(.1,dt/1000);demo43.mutate43(elapsed);demo43.previewLimb43(elapsed);
 $('break43').textContent=b.limbs43[0].hp?'Отсечь слева':'Восстановить';
 renderMobile(ctx,s);dirty=false;
 $('perf42').textContent='Просмотр без боя  ·  '+(noGL22?'2D':'3D')+'  ·  '+['Экономное','Среднее','Высокое'][quality42()]
 }
 last=now;raf=requestAnimationFrame(draw)
 }
 clear26=()=>cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)
}

function title40(i){
 let w=worlds40[i];show20('<section class="pv40" style="--ice:'+hue40[i]+'"><header><button id="home45">‹ NOCICEPTOR</button><button id="clinic40">Операционная</button></header><div class="orb40"><canvas></canvas><div><small>ОРБИТА　0'+(i+1)+' / 07</small><h2>'+w.name+'</h2></div></div><nav></nav><main></main></section>');
 const root=portal.querySelector('.pv40'),nav=root.querySelector('nav');
 planet40(root.querySelector('canvas'),i);
 $('home45').onclick=home45;$('clinic40').onclick=room30;
 worlds40.forEach((v,j)=>{
 const b=btn25((passed40(j)?'✓ ':(j<5&&j>open40()&&!db40.landed[j])?'◇ ':'')+'0'+(j+1),()=>map40(j),j===i?'active40':'');
 b.setAttribute('aria-label',v.name);b.disabled=(j<5&&j>open40()&&!db40.landed[j]);b.dataset.world=j;
 if(j<5)nav.append(b);else{if(j===5){nav.after(document.createElement('nav'));nav.nextElementSibling.style.marginTop='7px'}b.textContent=(passed40(j)?'✓ ':'')+v.name+'';nav.nextElementSibling.append(b)}
 });
 const p=root.querySelector('main');
 if(!local40)line30(p,'Сохранение недоступно. Прогресс останется до закрытия страницы.');
 return p
}
function map40(i=db40.last||0){
 chapter40=-1;transit40=-1;
 if(!Number.isInteger(i)||i<0||i>6||(i<5&&i>open40()&&!db40.landed[i]))i=0;
 db40.last=i;save40();
 const w=worlds40[i],p=title40(i),won=Object.keys(db40.wins).length;
 add25(p,'<h2>'+w.title+'</h2><p>'+w.story+'</p>');
 if(open40()===5)action30(p,'Эпилог · '+won+' / 28 вызовов',ending40,'primary20');
 action30(p,'Боссы · 3D-просмотр　'+unlocked44().length+'/11',()=>gallery42(allowed44(i)?i:0),'entry').id='preview42';
 if(!allowed44(i))line30(p,'Модель '+boss40(i)+' откроется после победы. Сейчас доступны THE CRUSHER и уже побеждённые боссы.');
 const prefs=document.createElement('div');prefs.className='rail';prefs.innerHTML='<small>ГРАФИКА</small>'+modes42;p.append(prefs);select42(prefs.querySelector('select'));
 line30(p,'Биом · '+places43[w.mission]+'. Мембрана выдержит три попадания. Рывок сквозь неё даёт 12 энергии. Боковые арки можно разбить двумя рывками или тремя попаданиями врага и получить 8 фокуса. В бою коснитесь левой стороны босса, ядра или правой стороны. На клавиатуре — Z, G, V.');
 const saved=db40.ready[i];
 if(saved)action30(p,'Продолжить бой · '+cases30[saved.id].name,()=>retry40(i),'primary20').id='resume40';
 if(!db40.landed[i]){
 action30(p,'Вылететь к планете　↗',()=>depart51(i),'primary20').id='fly40';
 action30(p,'Высадиться без полёта',()=>land40(i,0),'entry').id='land40';
 add25(p,'<p class="tip40">Соберите до трёх маяков в полёте. Каждый добавит 5 единиц фокуса в начале боя. После катапультирования задание продолжается на поверхности.</p>')
 }else{
 add25(p,'<div class="rail"><small>ВЫЗОВЫ　'+w.ids.filter(id=>db40.wins[id]!=null).length+'/4</small><small>МАЯКИ　'+(db40.rings[i]||0)+'/3</small></div>');
 for(const id of w.ids){
 let c=cases30[id],v=db40.wins[id];
 let b=action30(p,'<strong>'+c.name+' · '+c.age+'</strong><span>'+c.title+'</span><i>'+(v==null?'›':'✓ '+v)+'</i>',()=>{chapter40=i;intake30(id);cut44('ПРИЁМ СИГНАЛА  /  '+w.name,c.name+' · '+c.age,hue40[i])},'case40');b.dataset.call=id;b.insertAdjacentHTML("afterbegin",avatar45(c))
 }
 add25(p,'<p class="tip40">'+(i<4?'Одна победа откроет следующую орбиту.':i===4?'Финальная орбита.':'Экспедиция доступна независимо от основной истории.')+' Вызовы можно повторять. Новый брифинг заменит сохранённый бой этой планеты.</p>');
 if(passed40(i)&&i<4)action30(p,'К планете '+worlds40[i+1].name+' →',()=>map40(i+1),'primary20');
 const repeat47=action30(p,'Повторить полёт AXON　↗',()=>depart51(i));p.querySelector('[data-call]').before(repeat47)
 }
 add25(p,'<div class="rail"><small>'+boss40(i)+'</small><small>СВЯЗЬ　'+open40()+'/5</small></div>');
 line30(p,'Сеть поддержки · '+link40(i)+' каналов. Победа с оценкой от 70 на планете сокращает перезарядку поддержки на 5% во всех последующих главах.');line30(p,'Игровая симуляция. Сравнивайте ответы до блокады и после неё. Для оценки результата важно услышать пациента. Бой происходит внутри сети связи.');
 order45(p,i);
 const main51=action30(p,'Основная кампания · '+log51.next+'/11',()=>route51());p.prepend(main51);
 if(log51.ih){p.replaceChildren(main51);rescueButton51(p)}
}
function land40(i,k,crash=false){
 transit40=-1;hold20=false;db40.rings[i]=Math.max(db40.rings[i]||0,Math.min(3,k||0));db40.landed[i]=true;map40(i);cut44(crash?'АВАРИЙНАЯ ВЫСАДКА':'ВЫСАДКА',worlds40[i].name,hue40[i]);
 if(crash){const msg=document.createElement('p');msg.textContent='Капсула на поверхности. Связь восстановлена через аварийный передатчик.';portal.querySelector('main').prepend(msg)}
}
function mod40(r){
 return r.ok40&&r.parts[1]&&[0,1,3,5,4,12].includes(r.plan)?r.plan:null
}
function skill40(r){
 return ({0:'Импульс · интервал выстрелов −20%',1:'Броня · входящий урон −15%',3:'Разведка · перезарядка скана −30%',4:'Резерв · расход энергии на огонь −25%',12:'Барьер · защита после удара 1,25 с',5:'Манёвр · рывок через 1,4 с'})[mod40(r)]||'Без модуля · проверьте выбор и результат блокады'
}
function checkpoint40(e){
 const i=chapter40,r=e.record;
 if(!worlds40[i]?.ids.includes(e.c.id))return;
 db40.ready[i]={...r,ok40:e.result.ok&&!e.result.demo,conclusion:e.conclusion,beacons:db40.rings[i]||0};
 save40()
}
function launch40(i){
 const r=db40.ready[i];if(!r)return map40(i);
 chapter40=i;
 episode30={c:cases30[r.id],record:r,conclusion:r.conclusion};
 fight30({...r,name:episode30.c.name,mission:worlds40[i].mission,world:i});game.state.cut44=art06Reduced?0:performance.now()+970;cut44('СИНХРОНИЗАЦИЯ  /  '+worlds40[i].name,boss40(i),hue40[i])
}
function retry40(i){
 chapter40=i;
 const r=db40.ready[i],w=worlds40[i],p=title40(i);
 add25(p,route45(i,3)+'<small>ПЕРЕД БОЕМ　/　'+boss40(i)+'</small><h2>'+cases30[r.id].name+'　·　'+r.score+'/100</h2>');
 line30(p,'Передайте запись через защитный контур. Пока '+boss40(i)+' активен, ядро не примет ответ пациента.');line30(p,block41(r.plan)+'<p>'+skill40(r)+'</p>');
 line30(p,'Урон +'+Math.round(.3*r.score)+'% · Темп атак противника +'+r.gaps*4+'% · Фокус +'+r.beacons*5+(r.combo?' · Поддержка команды':'')+(r.pulseBonus?' · Щит «Пульс»':''));
 const geneInfo43=({0:'Иглы · ускоренные снаряды',1:'Панцирь · атакуйте после залпа',3:'Мираж · широкий манёвр',4:'Импульс · сокращённая пауза между залпами',5:'Корона · длинное окно уязвимости',12:'Споры · ускоренное отрастание'})[r.plan];
 if(geneInfo43)line30(p,'<b>Мутация в бою</b><br>'+geneInfo43+'<p>Фантастический эффект. На клиническую оценку не влияет.</p>');
 line30(p,'Выберите цель касанием по боссу или клавишами Z / G / V. Повреждение одной стороны сокращает залп. Когда сегмент отпадёт, огонь вернётся на ядро. Красная шкала показывает время до регенерации.');if(link40(i))line30(p,'Связь с предыдущими планетами · перезарядка поддержки −'+link40(i)*5+'%.');
 if(i>=5)line30(p,i===5?'Волны меняют направление. Ищите проход между линиями до залпа.':'Дождитесь фиксации прицела и сместитесь в сторону от жерл.');if(i===4)line30(p,'В трёх фазах используйте поддержку по подсказке. Сначала объяснение, затем дозирование нагрузки и координация. В последней фазе заполните шкалу контроля.');
 const go45=action30(p,'NOCICEPTOR · В бой →',()=>launch40(i),'primary20');go45.id='fight40';p.querySelector('h2').after(go45);
 action30(p,'Повторить обследование',()=>intake30(r.id));
 action30(p,'К вызовам',()=>map40(i))
}
function victory40(s){
 const v=s.cl30;if(v?.world==null||v.logged||s.mode!=='win')return;
 award51(s);const i=v.world,r=db40.ready[i];if(!r)return;
 v.logged=true;db40.wins[r.id]=Math.max(db40.wins[r.id]||0,r.score);delete db40.ready[i];
 db40.last=i>=5?i:Math.min(4,open40());save40()
}
function after40(p,won){
 action30(p,'Основная кампания · '+log51.next+'/11',()=>route51(),'on');
 const i=chapter40,w=worlds40[i];
 if(!won){
 line30(p,'Передатчик ждёт. Повторить бой можно без нового обследования.');
 action30(p,'Снова в бой · '+boss40(i),()=>retry40(i),'on');
 action30(p,'Повторить обследование',()=>intake30(episode30.c.id))
 }else{
 line30(p,'Сигнал принят · '+episode30.c.name+'<p>«'+episode30.c.quote+'»</p>Запись доставлена без искажений. Победа в сети не означает исчезновения боли.');line30(p,w.outro);
 if(i>=5){const next=passed40(5)&&passed40(6)?Math.min(open40(),4):11-i;action30(p,'На орбиту · '+worlds40[next].name,()=>map40(next),'on')}else action30(p,i===4?'Эпилог':'Следующая орбита · '+worlds40[i+1].name,i===4?ending40:()=>map40(i+1),'on')
 }
 action30(p,'К вызовам · '+w.name,()=>map40(i))
}
function ending40(){
 const p=title40(4);chapter40=-1;
 add25(p,'<small>ЭФИР ВОССТАНОВЛЕН　/　05</small><h2>Линия открыта</h2><p>'+worlds40[4].outro+'</p>');
 for(const [j,w] of worlds40.entries()){
 const ids=w.ids.filter(id=>db40.wins[id]!=null);
 action30(p,w.name+'　·　'+ids.map(id=>cases30[id].name+' '+db40.wins[id]).join(' / '),()=>map40(j))
 }
 line30(p,'На связи '+Object.keys(db40.wins).length+' из 28. Любая планета доступна для возвращения. Здесь хранятся лучшие баллы каждого пройденного вызова.');
 action30(p,'На главную',home45);action30(p,'Вернуться на Плексус',()=>map40(0),'primary20')
}

function room30(){active50=null;chapter40=-1;transit40=-1;
 const p=panel25('4.8','Операционная',home45);
 add25(p,'<div style="font:600 12px monospace;letter-spacing:1px;color:#9ff0e5;display:flex;justify-content:space-between"><span>ОПЕРАЦИОННАЯ 01</span><span>POCUS MOSCOW</span></div><div id="theatre30" style="position:relative;height:clamp(240px,50dvh,590px);border:1px solid #335571;border-radius:15px;overflow:hidden;background:#091a29"><canvas style="display:block;width:100%;height:100%;touch-action:none"></canvas></div><div class="caption" id="nav30">Вращайте сцену пальцем. Нажмите на номер или выберите раздел ниже.</div>');
 const root=$('theatre30'), cv=root.firstElementChild,T=THREE;
 const ways=[['Пациенты',patients30,0,1.32,.5],['Блокады',start27,-1.55,1.94,-.28],['Карьера',career30,1.8,1.43,-.85]];
 p.append(btn25('NOCICEPTOR · Карта планет',()=>map40(),'on'));p.append(btn25('Миссия «Пульс» · ЦДК → бой',start35,'on'));p.append(btn25('Сканирование всего тела · 3D',()=>whole33(),'on'));p.append(btn25('УЗ-датчик на теле · 10 зон',()=>lab32(),'entry'));p.append(btn25('01　Пациенты　→',patients30,'on'));row26(p,btn25('02　Блокады',start27),btn25('03　Карьера',career30));
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:false})}catch{root.remove();$('nav30').textContent='3D недоступно без WebGL. Выберите раздел.';return}
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.09,45),V=T.Vector3;
 scene.background=new T.Color(0x0b1a2b);scene.fog=new T.FogExp2(0x0d2539,.077);
 const white=0xb9d3db,dark=0x132434,metal=0x608597,black=0x081622,teal=0x007e85,blue=0x30738e;
 const aqua=new T.MeshBasicMaterial({color:0x6bf7ee}),warm=new T.MeshBasicMaterial({color:0xffb55d}),ice=new T.MeshBasicMaterial({color:0xf0ffff});
 const mats=new Map(),boxGeo=new T.BoxGeometry(),cylGeo=new T.CylinderGeometry(1,1,1,20),ballGeo=new T.SphereGeometry(1,24,16);
 function mat(c){if(c.isMaterial)return c;if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===metal?.26:.56,metalness:c===metal?.65:.15}));return mats.get(c)}
 function object(parent,geo,c,x,y,z,a,b,d){let m=new T.Mesh(geo,mat(c));m.scale.set(a,b,d);m.position.set(x,y,z);parent.add(m);return m}
 const box=(...args)=>object(scene,boxGeo,...args),cyl=(c,x,y,z,r,b)=>object(scene,cylGeo,c,x,y,z,r,b,r),oval=(...args)=>object(scene,ballGeo,...args);
 function beam(c,r,...q){let a=new V(...q.slice(0,3)),b=new V(...q.slice(3)),m=cyl(c,...a.clone().lerp(b,.5).toArray(),r,a.distanceTo(b));m.quaternion.setFromUnitVectors(new V(0,1,0),b.sub(a).normalize());return m}
 function texture(w,h,fn){let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
 function screen(x,y,z,w,h,angle,fn){let m=object(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:texture(512,288,fn)}),x,y,z,w,h,1);m.rotation.y=angle;return m}
 const soft=texture(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'white');a.addColorStop(.4,'#ffffff70');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,128,128)});
 function pool(x,z,w,d,color=0x000404,opacity=.9){let m=object(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:soft,color,transparent:true,opacity,depthWrite:false}),x,.01,z,w,d,1);m.rotation.x=-Math.PI/2}
 function glow(x,y,z,r,c){let m=new T.Sprite(new T.SpriteMaterial({map:soft,color:c,opacity:.34,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(x,y,z);m.scale.setScalar(r);scene.add(m)}
 scene.add(new T.HemisphereLight(0xe0f5ff,0x173044,1.5));
 function lamp(c,v,x,y,z){let l=new T.PointLight(c,v,9,1.7);l.position.set(x,y,z);scene.add(l)}
 lamp(0xb7f6ff,15,-.3,3.15,.3);lamp(0x2cf7df,8,-2,2,-2.7);lamp(0xffa060,10,3,2.5,-1.6);
 const sun=new T.DirectionalLight(0xb8deff,1);sun.position.set(-1,4,4);scene.add(sun);
 box(0x1c3648,0,-.08,0,16,.15,16);box(dark,0,4.92,0,16,.1,16);
 for(let j=-5;j<=5;j++){box(black,j*1.3,0,0,.012,.006,15);box(black,0,0,j*1.3,15,.006,.012)}
 for(let j=0;j<4;j++){
 let wall=new T.Group();scene.add(wall);wall.rotation.y=j*Math.PI/2;
 const tile=(...a)=>object(wall,boxGeo,...a);
 for(let k=-4;k<=4;k++){
 let x=1.4*k;
 tile(0x1b3446,x,2.45,-6,1.38,4.9,.14);tile(black,x,2.19,-5.9,1.38,1.78,.09);
 tile(0x163e55,x,2.2,-5.84,1.32,1.61,.04);
 tile(black,x,3.82,-5.59,1.37,.35,.56);tile(k%4?metal:aqua,x,3.8,-5.3,1.25,.04,.05);
 tile(aqua,x,.25,-5.88,1.32,.026,.04);
 if(k%3===0){tile(metal,x,2,-5.49,.24,4,.23);tile(k?warm:aqua,x,2.1,-5.35,.065,2.7,.05)}
 }
 }
 for(let side of [-1,1]){
 box(metal,side*.75,1.68,-5.16,1.46,3.36,.12);box(dark,side*.75,1.7,-5.05,1.34,3.15,.12);box(black,side*.68,2.16,-4.98,1,.7,.06);
 box(aqua,side*1.55,1.7,-5,.044,3.37,.05);box(metal,side*2.65,1.03,-3.64,1.9,.12,.58);box(dark,side*2.65,.5,-3.68,1.78,.96,.52);
 for(let k=0;k<5;k++){box(blue,side*2.65,.15+k*.178,-3.4,1.69,.16,.05);box(metal,side*2.65,.17+k*.178,-3.36,.69,.04,.05)}
 box(aqua,side*1.15,.01,0,.028,.012,3.9);pool(side*1.15,0,.4,4,0x19edcd,.28);
 for(let k=0;k<3;k++)box(k===0?warm:metal,side*1.57,.009,1.41+k*.2,.35,.018,.06)
 }
 screen(0,3.25,-4.94,1.5,.65,0,g=>{g.fillStyle='#0b2334';g.fillRect(0,0,512,288);g.fillStyle='#91fff6';g.font='bold 160px monospace';g.fillText('OR 01',14,204)});
 pool(0,0,3.25,5.75);pool(0,0,2.32,3.69);
 for(let [y,w,h,d,c] of [[.16,1,.18,1.66,dark],[.28,.83,.07,1.35,metal],[.57,.51,.54,.67,white],[.67,.52,.08,.68,aqua],[.88,.65,.28,.78,black],[1,.99,.12,3.26,white],[1.11,.96,.13,3.28,dark]])box(c,0,y,0,w,h,d);
 for(let s of [-1,1]){beam(metal,.032,.545*s,1.14,-1.41,.545*s,1.14,1.42);box(aqua,s*.503,1,.05,.012,.032,2.86)}
 // Sterile drape and pillow on the operating table
 oval(white,0,1.19,-1.21,.43,.11,.35);
 let sheet=new T.PlaneGeometry(1.37,2.32,40,50),attr=sheet.attributes.position;
 for(let j=0;j<attr.count;j++){let x=attr.getX(j),z=attr.getY(j);attr.setZ(j,.14*Math.exp(-x*x*6-z*z*.94)-2.7*Math.max(0,Math.abs(x)-.42)-1.8*Math.max(0,-z-.97)+.017*Math.sin(z*17+x*3)*Math.sin(10*x))}
 sheet.computeVertexNormals();let linen=object(scene,sheet,teal,0,1.215,.32,1,1,1);linen.material.side=T.DoubleSide;linen.rotation.x=-Math.PI/2;
 for(let side of [-1,1]){
 let x=side*1.74,z=side<0?-.53:-1.19,angle=-side*.37;
 pool(x,z,1.85,1.52);
 box(metal,x,.21,z,.79,.13,.68);
 for(let a of [-1,1])for(let b of [-1,1])cyl(black,x+a*.31,.105,z+b*.25,.097,.14);
 cyl(white,x,.84,z,.112,1.25);box(dark,x,.86,z,.55,.72,.48);
 for(let k=0;k<4;k++){box(white,x,.62+k*.16,z+.237,.51,.138,.04);box(k===2?warm:aqua,x+.15,.62+k*.16,z+.263,.1,.03,.01)}
 box(white,x,1.29,z+.14,.94,.112,.68);box(black,x,1.36,z+.175,.8,.045,.43);
 for(let k=0;k<7;k++)cyl(k===1?warm:metal,x-.31+.104*k,1.4,z+.26,.031,.052);
 box(black,x,1.94,z,1.38,.86,.1).rotation.y=angle;
 screen(x+.061*Math.sin(angle),1.94,z+.061*Math.cos(angle),1.29,.74,angle,(g,w,h)=>{
 g.fillStyle='#031621';g.fillRect(0,0,w,h);g.font='bold 26px monospace';g.fillStyle='#86fdf1';g.fillText(side<0?'ULTRASOUND  /  SIM':'RESIDENT  /  01',16,32);
 for(let j=0;j<3;j++){g.strokeStyle=['#62ffc7','#41ceff','#ffc476'][j];g.lineWidth=4;g.beginPath();for(let k=0;k<367;k++){let r=k%108;g.lineTo(12+k,94+76*j+(j?14*Math.sin(k*.06+j):r<48?3*Math.sin(k*.3):r<62?22*Math.sin((r-48)*.45):0))}g.stroke();g.font='bold 50px monospace';g.fillStyle=g.strokeStyle;g.fillText(['72','99','14'][j],398,105+j*76)}
 if(side<0){g.fillStyle='#010609';g.fillRect(14,44,378,228);for(let i=0;i<8500;i++){let u=i*151%369,v=i*i*7%227;g.fillStyle='rgba(216,240,255,'+(.32+.25*Math.sin(v*.12+Math.sin(u*.03)))+')';g.fillRect(u+15,v+45,2,2)}g.fillStyle='#01090d';g.beginPath();g.arc(253,152,50,0,7);g.fill()}
 });
 }
 for(let side of [-1,1]){
 let x=side*1.04,z=side<0?-.65:.05;
 cyl(metal,side*2,4.3,z,.1,1.35);beam(white,.11,side*2,3.69,z,x,3.69,z);cyl(metal,x,3.49,z,.085,.39);
 let dome=new T.Group;scene.add(dome);dome.position.set(x,3.22,z);dome.rotation.z=-side*.61;dome.rotation.x=-.63;
 object(dome,cylGeo,white,0,0,0,.56,.15,.56);object(dome,cylGeo,dark,0,-.085,0,.51,.05,.51);
 for(let k=0;k<10;k++){let t=k*Math.PI/5;object(dome,cylGeo,ice,.35*Math.cos(t),-.122,.35*Math.sin(t),.092,.04,.092)}
 object(dome,cylGeo,aqua,0,-.128,0,.15,.04,.15);glow(x,3.05,z+.24,1.54,0xcafaff)
 }
 // Batch rigid geometry so mobile hardware avoids hundreds of draw calls.
 scene.updateMatrixWorld(true);
 const groups=new Map();
 scene.traverse(m=>{if(m.isMesh&&[boxGeo,cylGeo,ballGeo].includes(m.geometry)){let key=m.geometry.uuid+m.material.uuid;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(m)}});
 for(let list of groups.values())if(list.length>1){let a=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);list.forEach((o,i)=>{a.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});scene.add(a)}
 let yaw=.27,pitch=.34,zoom=1,frame=0,ended=false,drag;
 const links=ways.map(([name,go,x,y,z],i)=>{let b=btn25('0'+(i+1),go);b.setAttribute('aria-label',name);b.style.cssText='position:absolute;width:43px;height:43px;min-height:0;padding:0;border-radius:50%;background:#06131fd9;border:1px solid #8bfbe9;color:#cffff5;box-shadow:0 0 0 4px #5affdc24;font:700 14px monospace;transform:translate(-50%,-50%)';root.append(b);return [b,new V(x,y,z)]});
 function draw(){
 frame=0;if(ended)return;let w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 renderer.setSize(Math.min(1024,Math.round(w*1.8)),Math.min(1260,Math.round(h*1.8)),false);camera.aspect=w/h;camera.updateProjectionMatrix();
 let r=5.28*zoom;camera.fov=2*Math.atan(Math.max(.42,.49/camera.aspect))*180/Math.PI;camera.updateProjectionMatrix();
 camera.position.set(r*Math.sin(yaw)*Math.cos(pitch),1.63+r*Math.sin(pitch),r*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,1.63,0);renderer.render(scene,camera);
 let used=[];for(let [b,v] of links){let u=v.clone().project(camera),x=w*(1+u.x)/2,y=h*(1-u.y)/2;b.style.display=(Math.min(x,y,w-x,h-y)<23||used.some(([a,c])=>Math.hypot(a-x,c-y)<47))?'none':'block';b.style.left=x+'px';b.style.top=y+'px';if(b.style.display==='block')used.push([x,y])}
 }
 function queue(){if(!frame&&!ended)frame=requestAnimationFrame(draw)}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 cv.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.012;pitch=Math.max(.1,Math.min(.79,drag[3]+(e.clientY-drag[1])*.007));queue()};
 cv.onlostpointercapture=()=>drag=null;
 row26(p,btn25('Приблизить',()=>{zoom=Math.max(.59,zoom-.14);queue()}),btn25('Общий вид',()=>{yaw=.27;pitch=.34;zoom=1;queue()}));
 let obs=new ResizeObserver(queue);obs.observe(root);queue();
 clear26=()=>{ended=true;cancelAnimationFrame(frame);obs.disconnect();scene.traverse(m=>{if(m.isInstancedMesh)m.dispose();m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()});renderer.dispose();renderer.forceContextLoss()}
}

// Left palm, fingers upward. Left knee, anterior view. All five markers are sampling sites.
function map30(parent,region,values,callback,dorsal=false){
 const hand=region==='hand',id='cuScan'+(map30.uid=(map30.uid||0)+1),url=k=>'url(#'+id+k+')';
 const states={unknown:['#a0b8cd','Не проверено'],normal:['#ffac78','Сохранена'],reduced:['#ffda6c','Снижена'],absent:['#64ebca','Не ощущает стимул'],baseline:['#c3a2ff','Исходно изменена']};
 const zones=hand?[
 [138,53,13,17,-5,68,53,'Указательный палец, подушечка'],
 [264,95,12,16,9,324,95,'Мизинец, подушечка'],
 [74,169,15,19,-44,30,128,'Большой палец, подушечка'],
 [239,233,21,37,14,326,257,'Возвышение мизинца'],
 [154,236,22,40,-36,72,260,'Возвышение большого пальца']
 ]:[
 [155,259,23,32,3,62,265,'Медиальная поверхность голени'],
 [228,259,22,32,-7,318,265,'Латеральная поверхность голени'],
 [190,70,29,24,0,284,60,'Выше надколенника'],
 [133,158,19,30,-4,61,158,'Медиальная сторона колена'],
 [247,158,19,30,4,319,158,'Латеральная сторона колена']
 ];
 if(dorsal){zones[4]=[139,183,13,14,0,62,222];zones[2]=[103,195,12,15,-44,31,155];zones.forEach((z,i)=>z[7]=labels41({dorsal:true})[i])}
 const shape=hand?'M156 336Q157 296 144 285Q114 264 104 231C100 219 91 211 80 199L61 179C46 157 63 143 81 154Q99 167 112 188C122 201 130 198 127 178L120 64C117 26 148 18 154 53L162 143Q166 154 168 142L166 42C166 3 201 5 201 35L204 141Q206 151 209 142L211 54C213 19 244 24 243 55L239 154Q240 168 244 153L250 94C254 62 282 65 278 99L271 179C271 219 264 257 241 284Q234 297 239 336Z':'M113 -3C106 35 98 65 103 100C105 130 101 146 106 169C107 190 118 197 119 216C116 255 123 283 132 336H253C254 297 269 263 263 218C260 196 273 182 274 157C276 131 267 120 272 84Q278 42 267 -3Z';
 let lines=hand?['M128 186Q169 203 184 236T204 286','M126 183Q166 148 223 171','M151 183Q198 186 251 220','M262 170Q237 191 181 165','M139 292Q195 307 238 291M150 301Q201 315 236 299','M210 283Q210 247 242 215Q267 190 265 166','M102 219Q103 209 119 207M79 194Q83 183 99 178','M181 325L184 301M203 326L201 303','M211 296L220 285M201 263Q194 200 175 195']:
 ['M151 0Q163 51 168 101L189 126L211 101Q220 52 220 0','M115 2C138 39 113 100 160 119Q168 98 146 52L132 -1','M265 0Q243 32 239 77Q235 100 215 115Q212 68 243 0','M108 105Q127 134 153 135Q138 166 150 185Q124 179 112 168','M270 95Q259 126 228 135Q238 151 229 181Q266 176 270 161','M154 147C152 106 222 103 224 144Q223 173 190 189Q161 174 154 147Z','M165 143Q180 128 212 135Q213 157 190 173Q171 164 165 143Z','M164 172L177 220Q188 228 204 219L213 172','M110 175Q132 198 159 187M222 186Q242 195 266 173','M120 208Q142 220 166 205M215 199Q237 212 259 199','M132 312Q138 228 167 217L182 328M195 330L201 231Q226 256 210 330M259 228Q239 237 229 321'];
 if(dorsal)lines=[];if(hand)for(const [x,y,w,a] of [[139,78,13,.08],[185,65,14,.02],[226,78,13,-.03],[262,118,11,-.095]])for(const [j,t] of [0,29,64].entries())for(let k=0;k<2;k++){
 let u=x+t*a,v=y+t+4*k;if(v<170)lines.push(`M${u-w} ${v}q${w} ${4+j} ${w*2} -1`)}
 const spots=hand?[[137,93,21,79],[187,89,22,81],[227,98,21,71],[262,130,18,68],[152,240,63,76],[239,217,38,81],[189,165,78,36]]:[[133,79,40,64],[244,73,31,80],[187,138,54,64],[191,210,25,46],[144,245,41,70],[228,274,31,98]];
 const wrap=document.createElement('div');wrap.style.cssText='width:100%;max-width:465px;align-self:center;margin:auto;border:1px solid #284558;box-sizing:border-box;border-radius:14px;overflow:hidden;background:#05121f';
 wrap.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 356" role="group" aria-label="${hand?'Левая кисть, ладонь':'Левое колено спереди'}" style="display:block;width:100%;height:auto;touch-action:manipulation;user-select:none">
 <defs>
 <radialGradient id="${id}bg"><stop stop-color="#164559"/><stop offset="1" stop-color="#05121f"/></radialGradient>
 <radialGradient id="${id}pad"><stop stop-color="#a0e3dc" stop-opacity=".46"/><stop offset="1" stop-color="#448895" stop-opacity="0"/></radialGradient>
 <linearGradient id="${id}tissue"><stop stop-color="#244854"/><stop offset=".26" stop-color="#376273"/><stop offset=".6" stop-color="#2d5362"/><stop offset="1" stop-color="#142f42"/></linearGradient>
 <pattern id="${id}grid" width="19" height="19" patternUnits="userSpaceOnUse"><path d="M0 19V0H19" fill="none" stroke="#96dcfa" opacity=".105"/></pattern>
 <clipPath id="${id}mask"><path d="${shape}"/></clipPath>
 <style>#${id} g[role=button]{cursor:pointer;outline:none}#${id} g[role=button]:focus-visible .edge,#${id} g[role=button]:hover .edge{stroke:white;stroke-width:3}</style>
 </defs>
 <path fill="${url('bg')}" d="M0 0H380V356H0Z"/><rect width="380" height="356" fill="${url('grid')}"/>
 <path d="${shape}" stroke="#8abfc8" stroke-width="1.5" fill="${url('tissue')}"/>
 <g clip-path="${url('mask')}">
 ${spots.map(([x,y,w,h])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${url('pad')}"/>`).join('')}
 ${[1,2,3,4,5,6].map(t=>`<path stroke="#c2fbfd" fill="none" opacity=".1" stroke-width=".7" transform="translate(${t*1.3} 0)" d="${shape}"/>`).join('')}
 <path fill="none" d="${lines.join(' ')}" stroke="#071c2d" opacity=".55" stroke-linecap="round" stroke-width="1.8"/>
 <path fill="none" d="${lines.join(' ')}" stroke="#d1ffff" opacity=".46" stroke-width=".9" transform="translate(0 1.25)"/>
 ${zones.map(([x,y,w,h,a],i)=>{
 let key=values[i],c=states[key][0];
 return `<pattern id="${id}p${i}" width="7" height="7" patternUnits="userSpaceOnUse"><path d="${key==='baseline'?'M0 0L7 7M7 0L0 7':key==='reduced'?'M0 7L7 0':key==='normal'?'M1 3H6':''}" stroke="${c}" stroke-width="1.1"/></pattern>
 <ellipse transform="rotate(${a} ${x} ${y})" cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${key==='unknown'?.14:key==='absent'?.75:.38}"/>
 <ellipse transform="rotate(${a} ${x} ${y})" cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${url('p'+i)}" stroke="${c}" stroke-dasharray="${key==='unknown'?'3 3':'none'}"/>`
 }).join('')}</g>
 <path fill="#061421" d="M0 320H380V356H0Z"/><path d="M0 320H380" stroke="#385462"/>
 <g font-family="system-ui,sans-serif" font-size="12" fill="#bbd4e2" font-weight="600"><text x="14" y="342">${hand?'Лучевая':'Медиально'}</text><text x="366" y="342" text-anchor="end">${hand?'Локтевая':'Латерально'}</text>
 <text x="190" y="342" fill="#8bffe7" text-anchor="middle">${dorsal?'Тыл левой кисти':hand?'Левая ладонь':'Левое колено'}</text></g>
 <g id="${id}">${zones.map(([x,y,w,h,a,u,v,label],i)=>{
 let [c,word]=states[values[i]];
 return `<g role="button" data-zone="${i}" tabindex="0" aria-label="${i+1}. ${label}. ${word}"><title>${label} · ${word}</title>
 <path d="M${x} ${y}L${u} ${v}" fill="none" stroke="#051827" stroke-width="3"/><path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${c}" stroke-width="1.4"/>
 <circle cx="${x}" cy="${y}" r="5.5" stroke="#061b28" stroke-width="2" fill="${c}"/>
 <circle class="edge" cx="${u}" cy="${v}" r="17" stroke="${c}" stroke-width="1.6" fill="#081c2c"/>
 <text x="${u}" y="${v+6}" fill="${c}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="17" font-weight="700">${i+1}</text>
 <path d="M${x} ${y}L${u} ${v}" stroke="transparent" stroke-width="51" stroke-linecap="round"/></g>`
 }).join('')}</g></svg>`;
 if(dorsal){
 const svg=wrap.querySelector('svg');svg.style.transform='scaleX(-1)';
 for(const t of svg.querySelectorAll('text')){t.style.transformBox='fill-box';t.style.transformOrigin='center';t.style.transform='scaleX(-1)'}
 }
 wrap.querySelectorAll('g[data-zone]').forEach((g,i)=>{
 g.onclick=()=>callback(i);
 g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();callback(i)}};
 });
 parent.append(wrap);return wrap
}

const areas30={hand:['Указательный палец','Мизинец','Большой палец','Возвышение мизинца','Возвышение большого пальца'],knee:['Голень изнутри','Голень снаружи','Выше надколенника','Колено изнутри','Колено снаружи']};
const cases30=[
 ['Софья',32,'hand','Рана указательного пальца','Пианистка. После пореза стеклом тревожится о точности движений.','Чувствую холод всеми пальцами. Смогу ли снова играть?','Объяснить разницу между чувствительностью и движением','Пообещать полное восстановление',[0],[],[],0,'Одна кожная проба ничего не говорит о целостности сухожилий и работе мышц.'],
 ['Антон',47,'hand','Травма локтевого края кисти','Сборщик мебели. После старой травмы иногда немеют пальцы.','Мизинец я и до травмы чувствовал хуже. А здесь, у основания, всё как обычно.','Записать исходное изменение отдельно','Считать старое онемение результатом блокады',[1,3],[1],[],3,'Прежнее изменение не доказывает новый эффект. Для этой точки итог остаётся неопределённым.'],
 ['Лейла',39,'hand','Две раны ладонной поверхности','Работает с керамикой. Осколки повредили два разных пальца.','Болит и указательный, и мизинец. Мне важно, чтобы проверили оба.','Сопоставить оба участка с планом','Оценить только более болезненный палец',[0,1],[],[],0,'Одна выбранная модель не охватывает оба участка. Сохранённую чувствительность нужно отразить в плане.'],
 ['Виктор',68,'knee','После эндопротезирования','Гонартроз. Планируется восстановление ходьбы. В покое легче, при движении сохраняется глубокая боль.','Холод чувствую. Больше всего беспокоит боль внутри, когда встаю.','Оценить боль при движении отдельно','Исключить глубокую боль по пробе кожи',[3,4],[],[3],5,'Кожные точки не описывают все источники суставной боли. Здесь модель намеренно сохраняет латеральный компонент.'],
 ['Нина',56,'knee','Медиальная поверхность голени','После вмешательства на голени. Сахарный диабет, давнее изменение чувствительности снаружи.','С внешней стороны голени холод всегда слабее. А рана с внутренней стороны.','Сравнить с исходными пробами','Игнорировать исходную асимметрию',[0],[1],[],5,'Старая асимметрия находится вне зоны интереса. Её всё равно нужно записать.'],
 ['Роман',29,'knee','Восстановление после травмы','Спортсмен. Ушиб выше колена и рана с медиальной стороны. В сценарии один участок отвечает лишь частично.','Когда касаетесь, разница есть. Но сказать, что совсем ничего не чувствую, не могу.','Уточнить ответ по каждой точке','Приравнять ослабление к полному эффекту',[2,3],[],[2],1,'Снижение ощущения и его отсутствие — разные ответы. В этом случае остаётся частичный эффект.']
].map(([name,age,region,title,bio,quote,yes,no,targets,base,partial,plan,why],id)=>({name,age,region,title,bio,quote,yes,no,targets,base,partial,plan,why,id}));
// Поля 0–12 соответствуют cases30, далее female и реплика пациента после проверки.
const extra31=[
 ['Мария',27,'hand','Укол в большой палец','Портниха. Проколола подушечку большого пальца. На соседних пальцах жалоб нет.','Подушечкой я различаю даже тонкую нитку. А здесь вы проверяете именно холод?','Уточнить, какое ощущение сравнивается','Принять прикосновение за ощущение холода',[2],[],[],0,'Прикосновение к коже и восприятие холода в задании оцениваются раздельно.',true,'Я старалась отвечать именно про холод. Само касание тоже важно?'],
 ['Георгий',63,'knee','Рубец над надколенником','Садовник. Старый рубец сбоку колена почти нечувствителен. Новая рана расположена выше надколенника.','Сбоку у меня старая отметина. Сейчас беспокоит место выше чашечки.','Разделить старое изменение и новую жалобу','Использовать рубец как образец обычной чувствительности',[2],[4],[],1,'Изменение у рубца существовало до проверки. Цель этой истории находится выше надколенника.',false,'А вы пометили на рисунке, где был старый рубец?'],
 ['Павел',44,'hand','Заноза у основания мизинца','Реставратор мебели. Удалена щепка из ладони со стороны мизинца. Сам палец не повреждён.','Вот здесь, на ладони, когда держу инструмент. Не на кончике пальца.','Уточнить место по указанию пациента','Ограничиться подушечкой мизинца',[3],[],[3],3,'Возвышение мизинца и его подушечка отмечены разными точками. Ответ одной не заменяет ответ другой.',false,'Когда беру рубанок, рукоять давит как раз на это место.'],
 ['Ирина',51,'knee','Два участка на голени','После удаления кожных образований остались две небольшие раны по разные стороны голени.','Одна ранка внутри, другая снаружи. Снаружи саднит сильнее.','Сохранить обе точки в плане проверки','Проверять только более болезненную рану',[0,1],[],[],5,'Две раны на одном уровне не обязательно дают одинаковый ответ. Наружная точка голени в обеих моделях сохраняет чувствительность.',true,'Я рада, что вы не забыли про вторую ранку.'],
 ['Жанна',58,'hand','Чувствительность после старого ожога','Пекарь. После давнего ожога подушечка большого пальца хуже различает холод. Сейчас травмированы большой и указательный пальцы.','Большой палец плохо чувствует холод уже лет пять. А вот указательный раньше чувствовал хорошо.','Для каждого пальца установить исходный ответ','Принять указательный палец за исходный ориентир для обоих',[0,2],[2],[],0,'Одна из двух исходных проб уже была изменена. Её нельзя засчитать как новое выпадение чувствительности.',true,'Старый ожог на большом пальце может запутать сравнение?'],
 ['Марат',36,'knee','Ссадина на внутренней стороне колена','Велосипедист. После падения беспокоит ссадина рядом с внутренним краем надколенника.','Я не сразу понимаю, стало ли холоднее. Можно дать мне немного времени?','Отметить ранний и повторный ответы раздельно','Оставить в карте только первый ответ',[3],[],[],5,'Раннее ощущение может отличаться от более позднего. Сравнение показывает динамику именно в выбранной точке.',false,'Во второй раз мне было легче понять, что я чувствую.'],
 ['Артём',23,'hand','Порез двух пальцев','Студент. При сборке макета порезал большой и указательный пальцы.','Я привык показывать на оба пальца сразу. А отвечать тоже сразу за оба?','Получить отдельный ответ для каждого пальца','Перенести результат с одного пальца на соседний',[0,2],[],[0],0,'В модели даже две точки одной территории могут ответить по-разному. Средний ответ скроет эту разницу.',false,'Теперь понятно, зачем вы спрашивали про каждый палец отдельно.'],
 ['Зоя',72,'knee','Ощущения в покое и при вставании','После операции на колене отмечает дискомфорт над надколенником. Рядом с внутренним краем колена давно есть участок со сниженной чувствительностью.','Когда лежу, мне легче. А встаю — тянет над чашечкой. Изнутри давно как будто вата.','Отделить прежнее онемение от боли при вставании','По онемению судить об интенсивности боли',[2,3],[3],[2],1,'Старое изменение и ослабленный ответ в другой точке имеют разный смысл. Кожная карта не измеряет боль при нагрузке.',true,'Можем потом отдельно обсудить, как мне вставать?'],
 ['Борис',61,'hand','Онемение вне участка раны','Слесарь. Порезал мизинец. Подушечка указательного пальца хуже различает холод после старой травмы.','С указательным так было давно. Сегодня пришёл из-за мизинца.','Записать обе жалобы с указанием времени','Отнести все изменения к сегодняшней травме',[1],[0],[],3,'Исходное изменение на указательном пальце не подтверждает и не исключает эффект на мизинце.',false,'Мне важно, чтобы в записи осталась дата той старой травмы.'],
 ['Алиса',34,'knee','Дискомфорт по внутренней поверхности','Танцовщица. После вмешательства болезненны два участка по внутренней стороне колена и голени.','Если я чувствую чуть-чуть холода, мне отвечать «да» или «нет»?','Предусмотреть ответ «слабее»','Засчитать слабое ощущение как отсутствие ответа',[0,3],[],[0],5,'Ослабленный ответ на голени остаётся различимым в этой истории. Его нельзя объединять с отсутствием ощущения.',true,'Мне помогло, что можно было сказать «слабее».'],
 ['Дарья',42,'hand','Ладонь и большой палец','Флорист. Две поверхностные раны после работы с проволокой, на подушечке большого пальца и на ладони у его основания.','Я показываю на большой палец, но ещё задела вот это место на ладони.','Различать подушечку и возвышение большого пальца','Записать оба участка как одну точку',[2,4],[],[],0,'В этой схеме возвышение большого пальца не входит в покрытие выбранных фантомов. Это ограничение модели.',true,'А место у основания пальца вы тоже отметили?'],
 ['Тимур',48,'knee','Боль после артроскопии','Водитель. Различает поверхностное жжение над чашечкой и неприятные ощущения у наружного края колена.','Когда я говорю «сверху», имею в виду над чашечкой. Сбоку ощущение другое.','Показать на карте оба участка и сверить описание','Записать всё как боль в центре колена',[2,4],[],[],1,'Наружная сторона и участок над надколенником оцениваются отдельно. Одна проба не характеризует всё колено.',false,'Я раньше и не думал, что слова «сверху» можно понять по-разному.'],
 ['Олег',55,'hand','Ушиб со стороны мизинца','Мастер по ремонту часов. Удар пришёлся на край ладони и мизинец. Пациент привык оценивать руку по силе хвата.','Если я могу сжать руку, значит, с чувствительностью всё в порядке?','Различать силу хвата и ощущение холода','Заменить проверку чувствительности пробой хвата',[1,3],[],[1],3,'Сила хвата не показывает распределение холодовой чувствительности по ладони и пальцам.',false,'Теперь я понимаю, почему вы не просили сжимать руку.'],
 ['Вера',66,'knee','Повязка на голени','После небольшой операции на внутренней стороне голени. Старое изменение чувствительности у внутренней стороны колена пациентка связывает с прежним вмешательством.','Там, у колена, я и раньше чувствовала хуже. Про новую рану мне проще ответить отдельно.','Сравнить каждую точку с её собственным исходным ответом','Считать любую разницу между точками новым эффектом',[0],[3],[],5,'Для оценки нового изменения важна динамика одной и той же точки. Соседний участок имел другой ответ с самого начала.',true,'Можно посмотреть, что вы записали в первый раз?']
];

const quotes31=['А как теперь проверить движение?','Можно ещё раз сравнить с тем, что было до процедуры?','А что со вторым пальцем?','Когда сгибаю колено, внутри всё ещё болит.','Я боюсь вставать. Кто будет рядом?','Я не уверен, что одинаково чувствую эти два места.'];
cases30.forEach((c,i)=>Object.assign(c,{female:[0,2,4].includes(i),follow:quotes31[i]}));
extra31.forEach(([name,age,region,title,bio,quote,yes,no,targets,base,partial,plan,why,female,follow],i)=>cases30.push({id:6+i,name,age,region,title,bio,quote,yes,no,targets,base,partial,plan,why,female,follow}));

// Synthetic display only. Motion and values are gameplay feedback, not predictions.
function monitor31(parent,c){
 const el=document.createElement('canvas'),g=el.getContext('2d',{alpha:false});
 el.style.cssText='width:100%;height:110px;max-width:100%;box-sizing:border-box;display:block;border-radius:11px;border:1px solid #284554;background:#041219';
 el.setAttribute('role','img');parent.append(el);
 const seed=+c.id||0,baseHR=68+(seed*7%16),baseRR=13+seed%5,baseBP=111+Math.round(c.age*.16)+seed%10;
 let rr=baseRR,last=-1,beat=seed*.07,stress=0,W=0,D=0,label='';
 const ec=new Float32Array(1024),pp=new Float32Array(1024);
 for(let i=0;i<1024;i++){
  const x=i/1024,peak=(a,w)=>Math.exp(-((x-a)**2)/(2*w*w));
  ec[i]=.14*peak(.115,.025)-.17*peak(.222,.011)+peak(.248,.010)-.32*peak(.276,.014)+.29*peak(.49,.055);
  const pulse=(a,w)=>{let z=(x-a)/w;return z>0?z*z*Math.exp(2-2*z):0};
  pp[i]=pulse(.365,.103)+.32*pulse(.575,.086)+.02*Math.cos(x*6.283);
 }
 const mint='#73ffb4',blue='#66daff',ice='#95b4c4',gold='#ffd788';
 function text(s,x,y,color,size,align='left'){
  g.textAlign=align;g.font='bold '+size+'px system-ui,sans-serif';g.fillStyle=color;g.fillText(s,x,y)
 }
 function draw(t,pain=0){
  const w=el.clientWidth,d=Math.min(window.devicePixelRatio||1,2);
  if(!w||!Number.isFinite(t))return;
  const resize=w!==W||D!==d,dt=last<0?0:Math.max(0,t-last);
  if(!resize&&dt<.032&&t>=last)return;
  if(resize){W=w;D=d;el.width=Math.round(w*d);el.height=Math.round(108*d);g.setTransform(d,0,0,d,0,0)}
  last=t;stress=Math.max(Math.max(0,Math.min(1,pain)),stress*Math.exp(-dt*.86));
  const hr=baseHR+Math.round(1.6*Math.sin(t*1.2+seed)+stress*15),sat=99-seed%2-Math.round(.7*stress);
  rr=baseRR+Math.round(stress*3);
  const bp=(baseBP+Math.round(8*stress))+'/'+(69+seed%12+Math.round(4*stress));
  beat+=dt*hr/60;const end=w-77;
  g.fillStyle='#041219';g.fillRect(0,0,w,108);
  g.fillStyle='#0b202c';g.fillRect(end,0,77,80);g.fillRect(0,81,w,27);
  g.fillStyle='#0f2732';
  for(let x=6;x<end;x+=12)g.fillRect(x,0,.6,80);
  for(let y=6;y<80;y+=10)g.fillRect(0,y,end,.6);
  g.fillStyle='#1e3b48';g.fillRect(0,40,w,1);g.fillRect(0,80,w,1);
  const start=41,right=end-8;
  function trace(arr,col,y,amp,lag){
   g.beginPath();g.lineWidth=1.4;g.strokeStyle=col;g.lineJoin='round';
   for(let x=start;x<=right;x++){
    const b=beat-(right-x)/77,idx=(Math.floor(b*1024)&1023);
    g.lineTo(x,y-amp*arr[idx]+Math.sin(b*1.17+lag)*.52)
   }
   g.stroke();g.fillStyle=col;g.beginPath();g.arc(right,y-amp*arr[Math.floor(beat*1024)&1023]+Math.sin(beat*1.17+lag)*.52,1.9,0,Math.PI*2);g.fill()
  }
  trace(ec,mint,28,21,0);trace(pp,blue,74,22,1);
  text('II',8,24,mint,11);text('PLETH',5,64,blue,9);
  text('ЧСС',end+5,24,mint,10);text(hr,w-7,28,mint,23,'right');
  text('SpO₂',end+5,63,blue,10);text(sat,w-7,66,blue,23,'right');
  text('АД',9,99,ice,11);text(bp,32,100,gold,15);
  text('ЧД',w*.49,99,ice,11);text(rr,w*.49+22,100,'#e1edff',15);
  g.fillStyle='#1a4246';g.fillRect(w-48,86,40,17);text('SIM',w-28,99,'#9ae6da',11,'center');
  const desc='SIM · ЭКГ и плетизмограмма. ЧСС '+hr+' в минуту, SpO₂ '+sat+'%, АД '+bp+' мм рт. ст., ЧД '+rr+' в минуту.';
  if(desc!==label){el.setAttribute('aria-label',desc);label=desc}
 }
 return {draw,get rr(){return rr}}
}

// Coordinates in the original 4 x 7 portrait sheet: pupils, nose, lip seam, chin, cheek half width, crown.
const anchors46=[
[98,117,149,113,125,149,128,174,205,55,17],
[340,100,394,105,365,140,364,162,201,60,7],
[570,102,624,95,598,128,606,155,191,55,5],
[813,95,865,101,837,136,832,161,201,61,7],
[109,339,162,330,144,365,151,390,428,57,247],
[344,334,397,341,367,374,364,398,438,59,240],
[573,342,627,336,603,374,608,401,435,56,242],
[808,332,858,322,835,361,846,387,440,61,249],
[113,570,164,577,137,610,133,634,673,61,478],
[337,568,390,574,359,602,358,628,663,56,476],
[574,570,625,575,596,600,594,626,662,56,481],
[817,564,868,574,839,605,835,627,667,59,477],
[108,803,162,802,136,836,139,862,900,60,715],
[342,801,394,805,367,834,361,861,897,57,715],
[569,801,618,792,598,826,604,851,889,57,723],
[808,812,861,806,838,845,844,871,906,55,714],
[113,1037,166,1047,136,1076,131,1099,1135,55,951],
[347,1036,397,1043,369,1076,365,1096,1141,61,951],
[577,1042,629,1048,603,1078,598,1105,1143,59,951],
[812,1046,866,1036,844,1073,851,1101,1143,59,951],
[115,1276,166,1284,136,1316,132,1339,1373,55,1190],
[343,1262,393,1270,365,1301,360,1326,1367,60,1189],
[571,1281,623,1272,602,1313,609,1338,1374,55,1189],
[817,1276,871,1266,845,1307,854,1333,1374,61,1188],
[100,1527,154,1519,132,1560,139,1584,1617,55,1427],
[341,1516,392,1506,368,1546,376,1571,1619,61,1425],
[571,1518,624,1509,603,1546,611,1572,1609,56,1427],
[823,1510,875,1518,847,1549,843,1574,1611,60,1427]
];
const atlas46=new Image();atlas46.src='art/atlas45.png';const sheet50=document.createElement('style');sheet50.textContent='.avatar45{background-image:url("'+atlas46.src+'")}';document.head.append(sheet50);
function portrait46(T,c,head,textures,skeletons){
 const id=anchors46[c.id]?c.id:0,[lx,ly,rx,ry,nx,ny,mx,my,chin,width,top]=anchors46[id];
 const X=(lx+rx)/2,Y=(ly+ry)/2,dx=rx-lx,dy=ry-ly,D=Math.hypot(dx,dy),C=dx/D,S=dy/D;
 const local=(x,y)=>[(x-X)*C+(y-Y)*S,(y-Y)*C-(x-X)*S];
 const [nose,n]=local(nx,ny),[mouth,m]=local(mx,my),end=chin-Y,begin=top-Y;
 const scale=.064/D, exp=Math.exp,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),sat=v=>clamp(v,0,1);
 const tex=new T.Texture(atlas46);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const ready=()=>{tex.needsUpdate=true};if(atlas46.naturalWidth)ready();else atlas46.addEventListener('load',ready,{once:true});textures.push(tex);
 const geo=new T.BufferGeometry(),pos=[],uv=[],idx=[],tone=[],morph=Array.from({length:6},()=>[]);
 const rows=[[begin,.15,0,1],[begin*.91,.53,0,38],[begin*.69,.89,0,65],[begin*.36,1.03,0,79],[0,1,0,80],[n*.54,1.01,0,76],[n,.98,0,70],[m,.845,6,61],[m+.56*(end-m),.64,19,45],[end-5,.41,39,28],[end-1,.245,45,16],[end,.08,47,3]];
 const profile=z=>{let k=1;while(k<rows.length-1&&rows[k][0]<z)k++;
 const a=rows[k-1],b=rows[k],t=sat((z-a[0])/(b[0]-a[0])),l=rows[Math.max(0,k-2)],r=rows[Math.min(rows.length-1,k+1)];
 return [1,2,3].map(i=>a[i]+.5*t*(b[i]-l[i]+t*(2*l[i]-5*a[i]+4*b[i]-r[i]+t*(3*(a[i]-b[i])+r[i]-l[i]))))};
 const A=quality42()===2?256:200,B=158;
 for(let j=0;j<=B;j++){
 const z=j<=112?begin+(m-begin)*j/112:m+.32+(end-m-.32)*(j-113)/(B-113),[w,mid,depth]=profile(z);
 for(let i=0;i<A;i++){
 const theta=i/A*Math.PI*2,cs=Math.cos(theta),front=sat(cs*3),x=width*w*Math.sin(theta),a=Math.abs(x),side=x<0?-1:1;
 const g=(u,v,h,k)=>exp(-(((x-u)/h)**2+((z-v)/k)**2))*front;
 const q=(u,v,h,k)=>g(side*u,v,h,k);
 const ex=a-D/2,ez=z+.08*ex;
 const eye=q(D/2,0,16,11),lid=exp(-((ex/12)**4))*front;
 let y=mid+depth*cs;
 const bridge47=1+.11*Math.sin(6.4*id+.7);
 // Recess eye socket. Build the nasal bridge, vermilion and mental folds.
 y+=front*(4.2*g(0,-12,20,8)-3.1*eye+bridge47*(-6.5*g(nose,n-4,9,9)+2*g(nose*.63,n*.62,9,19))
 -3*g(mouth,m-11,8,4)+1*g(mouth,m-2,13,2)-2*g(mouth,m+8,10,4)+1.7*g(mouth,end-11,20,10)+4*g(mouth,m,26,18));
 
 if(cs>0){
 y+=depth*.24*(1-cs)*front;
 y+=4.2*q(34,17,18,14)-6.8*eye+3.8*q(23,-13,20,7)+3.6*q(D/2,0,12,5);
 y+=12*g(nose*.53,n*.52,7,21)+17.7*g(nose,n-3,10,10)+7*g(nose-9,n,5,5)+7*g(nose+9,n,5,5);
 y+=6.1*g(mouth,m-11,20,8)+1.2*g(mouth,m-7,9,4)+3*g(mouth,m,23,12)+2.6*g(mouth,m-3,16,3)+3*g(mouth,m+4,15,3)-2*g(mouth,m,17,1.7)+6*g(mouth,end-13,17,9);
 y-=1.9*q(12+.39*(z-n),n+12,3,15);
 }
 if(cs>0){
  const phil52=.72*(g(mouth-3,m-7,2.1,5)+g(mouth+3,m-7,2.1,5))-1.1*g(mouth,m-7,2.6,5);
  y+=phil52+1.32*q(39,9,15,9)-1.11*q(42,26,14,15)+.83*q(27,-8,16,5);
  y-=1.81*g(nose-6,n+2,3.5,2.35)+1.81*g(nose+6,n+2,3.5,2.35);
 }
 const U=clamp(X+C*x-S*z,Math.floor(id%4)*237+2,(id%4+1)*237-2);
 const V=clamp(Y+S*x+C*z,Math.floor(id/4)*237+2,(Math.floor(id/4)+1)*237-2);
 uv.push(U/948,1-V/1659);
 const seam=j===112||j===113;
 const k=(.94*sat((cs-.08)*1.52)+.07)*(seam&&Math.abs(x-mouth)<16?.18:1);
 tone.push(k,k,k);const turn47=1-sat((cs-.08)*1.23);
 const mandibular=turn47*sat((z-n)/(end-n));
 pos.push(x*scale*(1-.04*mandibular),y*scale,(z-5*mandibular*sat((end-z)/10))*scale-.005);
 const blink=lid*exp(-Math.pow(ez/8,2)),brow=q(17,-13,14,9),cheek=q(32,15,17,12),lip=g(mouth,m,19,8),jaw=(j<=112?0:sat((z-m)/16)+sat(1-(z-m)/16)*exp(-(((x-mouth)/14)**4))*front)*(.45+.55*front),corner=q(19,m,8,6);
 const delta=(i,u,v,d)=>morph[i].push(u*scale,v*scale,d*scale);
 delta(0,0,blink*1.2,blink*(1.2-clamp(ez,-4,4)*.99));
 delta(1,-side*2*brow,1.2*brow+2*cheek,3.6*brow-3.7*cheek+corner*3);
 delta(2,0,-jaw*1.6,jaw*5.8-lip*sat((m-z)/3)*1.5);
 delta(3,side*corner*2,cheek, -4*corner-1.4*cheek);
 delta(4,0,1.2*brow,-3.4*brow*(side>0?.75:1));
 delta(5,1.8*q(D/2,0,7,4),0,0);
 if(j<B){let u=j*A+i,v=j*A+(i+1)%A;idx.push(u,u+A,v,v,u+A,v+A)}
 }}
 for(let i=1;i<A-1;i++){idx.push(0,i,i+1);let j=A*B;idx.push(j,j+i+1,j+i)}
 const attr=(x,k=3)=>new T.Float32BufferAttribute(x,k);
 geo.setIndex(idx);geo.setAttribute('position',attr(pos));geo.setAttribute('uv',attr(uv,2));geo.setAttribute('color',attr(tone));geo.computeVertexNormals();
 geo.morphTargetsRelative=true;geo.morphAttributes.position=morph.map(a=>attr(a));
 const mat=new T.MeshPhysicalMaterial({map:tex,vertexColors:true,roughness:.62,emissiveMap:tex,emissive:0x666666,ior:1.41,specularIntensity:.58,sheen:.11,sheenColor:0xe68974,sheenRoughness:.77});
 // Transition from the frontal artwork to stochastic skin and temple hair.
 // Bind in head-local coordinates so the jaw follows the head, not the bed.
 const skin=c.scanner?new T.Mesh(geo,mat):new T.SkinnedMesh(geo,mat);
 const joints50=[],lenses50=[];
 if(!c.scanner){
  for(const [name,x,y,z] of [['skull',0,0,0],['jaw',0,.004,.013],['browL',-.022,.059,-.02],['browR',.022,.059,-.02],['malarL',-.034,.06,.014],['malarR',.034,.06,.014],['lipL',-.019,.065,m*scale-.005],['lipR',.019,.065,m*scale-.005]]){
   const bone=new T.Bone();bone.name='face50_'+name;bone.position.set(x,y,z);
   (joints50[0]||skin).add(bone);joints50.push(bone)
  }
  const si=[],sw=[];
  for(let k=0;k<pos.length;k+=3){
   const side=pos[k]>0?1:0,x=Math.abs(pos[k]),y=pos[k+1],z=pos[k+2]+.005;
   const mask=(a,b,c,d)=>Math.exp(-(((x-a)/c)**2+((z-b)/d)**2))*sat((y-.032)*38);
   const jaw=sat((z-m*scale+.003)/.016)*sat((y+.002)*22)*.84;
   const brow=.88*mask(.023,-.017,.021,.009);
   const lip=.76*mask(.019,m*scale,.011,.009);
   const cheek=.8*mask(.033,.017,.019,.012);
   const sum=jaw+Math.max(brow,cheek)+lip,normal=1/Math.max(1,sum);
   si.push(0,1,(brow>cheek?2:4)+side,6+side);
   sw.push(Math.max(0,1-sum),jaw*normal,Math.max(brow,cheek)*normal,lip*normal)
  }
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));geo.setAttribute('skinWeight',attr(sw,4));
  skin.updateMatrixWorld(true);const rig50=new T.Skeleton(joints50);skin.bind(rig50);skeletons.push(rig50);skin.frustumCulled=false;
 }
 
 const ht47=c.age>=60?0x625e5a:c.age>=53?0x483832:0x231c1c;
 const skin47=new T.Color([0xaa7460,0xa46652,0xaa705e,0xbd876c][id%4]);
 const colors47=new T.Color(ht47);
 // Sample a small patch from each cheek of the existing portrait atlas. Keep the
 // fallback when a host prevents canvas access or the atlas has not loaded.
 if(atlas46.naturalWidth){
  try{
   const canvas48=document.createElement('canvas');canvas48.width=canvas48.height=1;
   const ctx=canvas48.getContext('2d',{willReadFrequently:true});
   function sample48(x,y,r){
    ctx.drawImage(atlas46,X+C*x-S*y-r,Y+S*x+C*y-r,2*r,2*r,0,0,1,1);
    const [rr,gg,bb]=ctx.getImageData(0,0,1,1).data;
    return new T.Color().setRGB(rr/255,gg/255,bb/255,T.SRGBColorSpace)
   }
   const avg48=sample48(-D*.52,17,7).lerp(sample48(D*.52,17,7),.5);
   skin47.lerp(avg48.clone().multiplyScalar(1.26),.76);
   const hair48=sample48(0,begin*.79,5);
   if(hair48.r<.24&&hair48.g<.2)colors47.lerp(hair48,.58)
  }catch{}
 }
 const lid48={value:0};
 const uv48={value:new T.Vector2(X/948,1-Y/1659)};head.userData.tone48=skin47;
 mat.emissive.setHex(0x424242);
 mat.onBeforeCompile=sh=>{
 sh.uniforms.uv48=uv48;sh.uniforms.lid48=lid48;sh.uniforms.dermis47={value:skin47};sh.uniforms.hue47={value:colors47};
 sh.vertexShader="varying vec3 vp47;\n"+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vp47=position;');
 sh.fragmentShader="varying vec3 vp47; uniform vec2 uv48;uniform float lid48; uniform vec3 dermis47; uniform vec3 hue47;\n"+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q47=vp47;
 float u47=abs(q47.x);
 vec2 eye48=vec2(u47-.032,q47.z+.005);
 float eyeFront48=smoothstep(.049,.069,q47.y);
 float area48=length(eye48/vec2(.015,.0062));
 float wet48=eyeFront48*(1.-smoothstep(.61,1.,area48))*(1.-lid48);
 float crisp48=smoothstep(.0004,.0018,.0022-length(fwidth(q47)));
 vec2 px48=vec2(.00105485,.00060277);
 vec3 blur48=.25*(texture2D(map,vMapUv+px48).rgb+texture2D(map,vMapUv-px48).rgb+texture2D(map,vMapUv+vec2(-px48.x,px48.y)).rgb+texture2D(map,vMapUv+vec2(px48.x,-px48.y)).rgb);
 diffuseColor.rgb=max(vec3(0.),diffuseColor.rgb+(diffuseColor.rgb-blur48)*(.48+.29*wet48)*crisp48);
 float fold48=eyeFront48*smoothstep(.39,.93,lid48)*(1.-smoothstep(.66,1.15,area48));
 vec3 lidColor48=texture2D(map,vMapUv+vec2(0.,.004)).rgb;
 float lashes48=1.-smoothstep(.00004,.0009,abs(eye48.y-.0017+eye48.x*eye48.x*11.));
 diffuseColor.rgb=mix(diffuseColor.rgb,lidColor48*(.98-.71*lashes48),fold48);
 float grain47=(fract(52.982*fract(dot(floor(q47*2000.),vec3(.06711,.005837,.241))))-.5)*crisp48;
 float bevel47=1.-smoothstep(.000,.076,q47.y);
 float side47=bevel47*smoothstep(.005,.051,u47);
 // Side UV: use a patch of the same model's cheek to transfer fine texture.
 vec2 src48=uv48+vec2(sign(q47.x)*(.026+.009*sin(85.*q47.y)),-.012-.006*cos(74.*q47.z));
 vec3 surface48=texture2D(map,src48).rgb;
 vec3 broad48=texture2D(map,src48,2.6).rgb;
 float detail48=clamp((surface48.g-broad48.g)/(.05+broad48.g),-.22,.22);
 float contour48=smoothstep(.02,.066,q47.z)*(1.-smoothstep(.052,.087,q47.y));
 float temple48=(1.-smoothstep(.052,.072,q47.y))*smoothstep(.033,.062,u47);
 side47=max(side47,max(.82*temple48,.95*contour48));
 float flush48=exp(-dot((q47-vec3(sign(q47.x)*.047,.065,.019))*41.,(q47-vec3(sign(q47.x)*.047,.065,.019))*41.));
 float shadow48=smoothstep(.022,.057,q47.z)*smoothstep(.026,.063,q47.y);
 side47=max(side47,smoothstep(.041,.075,u47)*.37*(1.-shadow48));
 float crown47=q47.z+.048;
 float edge47=.0009*grain47+.002*sin(190.*q47.z);
 float line47=.038+min(.035,max(0.,-crown47)*1.8)-.034*smoothstep(-.048,-.012,q47.z);
 float hair47=smoothstep(-.012,.01,line47-q47.y+edge47)*(1.-smoothstep(-.006,.024,q47.z));
 float stripe47=.7+.17*sin(2150.*(q47.y-q47.z*.3+5.*q47.z*q47.z))+.25*grain47;
 float mottling48=.016*sin(234.*q47.x+308.*q47.z)*sin(376.*q47.y+188.*q47.x);
 float occlusion48=1.-.4*(1.-smoothstep(.012,.038,length(q47.yz-vec2(.003,.012))));
 vec3 sideColor47=mix(dermis47*(.82+.05*grain47+.26*detail48+mottling48)*occlusion48,hue47*stripe47,hair47);
 diffuseColor.rgb=mix(diffuseColor.rgb,sideColor47,side47)*(1.+.105*grain47+.67*mottling48)*vec3(1.+.063*flush48,1.-.028*flush48,1.-.031*flush48);
 // Ocular tear-film reflection moves with the observer. No glare on closed lids.
 vec2 highlight48=vec2(sign(q47.x)*eye48.x,eye48.y)+vec2(.0019,.0018)-.002*normalize(vViewPosition).xy;
 float pores51=fract(41.163*fract(dot(floor(q47*2855.),vec3(.543,.0471,.319))))-.5;
 float eyelid51=eyeFront48*exp(-pow(abs(eye48.y+.0041-.001*lid48+.008*eye48.x),2.)*1050000.)*(1.-smoothstep(.004,.015,abs(eye48.x)));
 float tear51=eyeFront48*exp(-pow(abs(eye48.y-.0033+12.*eye48.x*eye48.x),2.)*2700000.)*(1.-smoothstep(.004,.012,abs(eye48.x)))*(1.-lid48);
 float blush51=(.4+.25*sin(147.*q47.z+243.*q47.x)*cos(224.*q47.y)) *flush48;
 float jaw51=smoothstep(.043,.080,q47.z)*(1.-smoothstep(.012,.085,q47.y));
 float ridge51=pow(max(0.,1.-abs(dot(normalize(vViewPosition),normalize(vNormal)))),2.);
 diffuseColor.rgb*=(1.+.066*pores51*crisp48-.175*eyelid51-.252*jaw51)*vec3(1.+.097*blush51,1.-.035*blush51,1.-.03*blush51);
 float malar59=exp(-pow(abs(u47-.041)*60.,2.)-pow(abs(q47.z-.015)*57.,2.));
 float fleck59=smoothstep(.31,.47,pores51)*crisp48;
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.045,.971,.957)*(1.-.083*fleck59),malar59*(1.-hair47));
 diffuseColor.rgb+=ridge51*vec3(.014,.005,.003)*(1.-hair47);
 vec2 uv52=vec2(q47.y,q47.z);
 float ridge52=exp(-dot((uv52-vec2(.043,.013))*vec2(26.,47.),(uv52-vec2(.043,.013))*vec2(26.,47.)));
 float pocket52=exp(-dot((uv52-vec2(.027,.037))*vec2(42.,62.),(uv52-vec2(.027,.037))*vec2(42.,62.)));
 float cheek52=smoothstep(.035,.061,u47);
 float lower52=smoothstep(.018,.039,q47.z)*(1.-smoothstep(.02,.046,q47.y));
 float pigment52=.031*sin(1190.*q47.z+257.*q47.x)*sin(571.*q47.y+821.*q47.z)*crisp48;
 diffuseColor.rgb*=vec3(1.+.035*ridge52*cheek52,1.,1.)*(1.+pigment52+.096*ridge52*cheek52-.14*pocket52*cheek52-.21*lower52);
 float gleam48=.055*tear51+.12*wet48*(.34*exp(-dot(highlight48,highlight48)*1150000.)+.045*exp(-dot(highlight48,highlight48)*77000.));
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float zone50=exp(-dot(q47.xz*vec2(58.,26.),q47.xz*vec2(58.,26.)))*eyeFront48;
 roughnessFactor=mix(.58+.12*grain47+.075*pores51*crisp48-.127*zone50,.245,wet48);
 
 `).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance=totalEmissiveRadiance*(1.-side47)+.125*sideColor47*side47+gleam48*vec3(.84,.92,1.);');
 };
 skin.name='portrait46';skin.userData.body32=true;head.add(skin);
 const hair=new T.MeshStandardMaterial({color:c.age>=60?0x696260:0x231c1b,roughness:.74});
 const ear=new T.MeshStandardMaterial({color:0x805241,roughness:.76});
 function oval(material,x,y,z,w,h,d){const mesh=new T.Mesh(new T.SphereGeometry(1,32,20),material);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.userData.body32=true;head.add(mesh);return mesh}
 const earShade=new T.MeshStandardMaterial({color:0x673d30,roughness:.83});
 ear.color.copy(skin47).multiplyScalar(.84);ear.color.r*=1.105;earShade.color.copy(skin47).multiplyScalar(.37);
 ear.emissive.copy(ear.color).multiplyScalar(.065);
 ear.roughness=.69;
 // Two separate curved corneal caps. Fit each rim to the patient's own eyelid
 // and use the same atlas coordinates to preserve iris colour and the pupil.
 if(!c.scanner){
  const N=26,M=12;
  for(const sign of [-1,1]){
   const points=[],uvs=[],indices=[],tints=[];
   const sample=(x,z)=>{
    const row=(z-begin)/(m-begin)*112;
    const ring=Math.floor(row),dy=row-ring;
    function depth(j){
     const r=pos[3*(A*j+A/4)];
     const arc=Math.asin(clamp(x*scale/r,-.99,.99))*A/(2*Math.PI)+A;
     const a=Math.floor(arc),f=arc-a;
     return pos[(j*A+a%A)*3+1]*(1-f)+pos[(j*A+(a+1)%A)*3+1]*f
    }
    return (1-dy)*depth(ring)+dy*depth(ring+1)
   };
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
    const u=2*i/N-1,v=2*j/M-1;
    const x=sign*D*.5+u*.198*D,z=(v*.061*(1-.93*u*u)-.012*u*sign)*D;
    const shell=Math.max(0,(1-u*u)*(1-v*v));
    const y=sample(x,z)+.00022+.00128*shell;
    points.push(x*scale,y,z*scale-.005);
    uvs.push((X+C*x-S*z)/948,1-(Y+S*x+C*z)/1659);
    const intensity=1.115+.175*v-.195*u*u-.15*Math.pow(Math.max(0,-v),2);
    tints.push(intensity,intensity,intensity);
    const a=j*(N+1)+i;
    if(i<N&&j<M)indices.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2)
   }
   const g=new T.BufferGeometry();g.setIndex(indices);g.setAttribute('position',attr(points));g.setAttribute('uv',attr(uvs,2));g.setAttribute('color',attr(tints));g.computeVertexNormals();
   const gloss=new T.MeshPhysicalMaterial({vertexColors:true,map:tex,emissiveMap:tex,emissive:0x555555,roughness:.33,clearcoat:.58,clearcoatRoughness:.21,ior:1.376,specularIntensity:.3,transparent:true,opacity:.91,depthWrite:false});
   gloss.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 ocular53;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n ocular53=vec2(position.x-sign(position.x)*.032,position.z+.005);');
   shader.fragmentShader='varying vec2 ocular53;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 q53=ocular53*vec2(175.,182.);
    float r53=length(q53),phi53=atan(q53.y,q53.x+.0001);
    float pupil53=1.-smoothstep(.28,.46,r53);
    float limbus53=exp(-pow(abs(r53-.95)*9.,2.));
    float rim53=smoothstep(.68,.99,r53);
    float fibres53=sin(phi53*37.+r53*2.)*cos(phi53*51.-r53*4.);
    float gleam53=exp(-dot(q53-vec2(-.28,-.21),q53-vec2(-.28,-.21))*87.);
    diffuseColor.rgb*=1.19-.64*pupil53-.42*limbus53+.098*fibres53*(1.-rim53);
    diffuseColor.rgb+=vec3(.015,.010,.006)*(.74+.35*fibres53)*(1.-rim53)*(1.-pupil53)+gleam53*vec3(.46,.58,.65);
   `);
   };
   const eye=new T.Mesh(g,gloss);eye.name='cornea50_'+(sign<0?'L':'R');eye.renderOrder=2;head.add(eye);
   const ix=-.00158+sign*.032,iz=-.0064;
   const shine=oval(new T.MeshBasicMaterial({color:0xe0f5ff,transparent:true,opacity:.56,depthWrite:false}),ix,sample(ix/scale,iz/scale+.005/scale)+.00154,iz,.00072,.00048,.00064);
   shine.userData.body32=false;shine.renderOrder=3;
   const fine51=oval(new T.MeshBasicMaterial({color:0xc1edff,transparent:true,opacity:.3,depthWrite:false}),ix+.0018,shine.position.y-.00012,iz+.00055,.00039,.00022,.00033);
   fine51.userData.body32=false;fine51.renderOrder=3;
   lenses50.push({eye,shine,ix,iz,fine51})
  }
 }
 const hairPos=[],hairColor=[],bulk=[],palette=[],faces=[];
 for(let sign of [-1,1]){
 const X=sign*width*scale*.996;
 const auricle48=oval(ear,X,.003,.011,.0104,.013,.024);
 // Signed radial pinna surface with concha, antihelix, tragus and broad lobule.
 {
 const ear52=new T.SphereGeometry(1,56,42),P=ear52.attributes.position,dye=[];
 const tissue52=ear.clone();tissue52.vertexColors=true;
 for(let j=0;j<P.count;j++){
   let n=P.getX(j)*sign,v=P.getY(j),w=P.getZ(j),r=Math.hypot(v,w);
   const g=(x,z,b,d)=>Math.exp(-(((v-x)/b)**2+((w-z)/d)**2));
   const bowl=g(.18,.01,.36,.31),ridge=g(-.24-.17*Math.cos(w*4),-.03,.17,.51);
   const rim=Math.exp(-(((r-.84)/.115)**2))*(1-.81*Math.max(0,w));
   const helix=g(-.12,-.39,.57,.13),tragus=g(.53,.13,.19,.16),lobe=g(.09,.67,.4,.31);
   const out=sat(n*3.5);
   const u=n*.0104+out*(.0037*rim+.00145*ridge+.00137*helix+.0021*tragus-.0044*bowl+.001*lobe);
   const value=.8+out*(.38*rim+.125*ridge+.115*helix-.62*bowl+.18*lobe-.18*g(-.12,-.49,.49,.27));
   dye.push(value*1.055,value*.975,value*.97);
   P.setXYZ(j,sign*(u-.003*v-.0019*w*w),v*.0144*(1-.22*w)-.004*w,w*.0273)
 }
 ear52.setAttribute('color',attr(dye));ear52.computeVertexNormals();
 auricle48.geometry.dispose();auricle48.geometry=ear52;auricle48.material=tissue52;auricle48.scale.setScalar(1);
 }
 // Hair grown along the head's radial sections. Sweep the temple backwards above the ear.
 function lock(f,t,d){
 const length=(c.female?end*(.75+.13*f+.025*Math.sin(f*18+id)):5+34*f)+1.6*Math.sin(f*57+id*3)+.94*Math.cos(f*128);
 let z=begin+2+t*(length-begin-2),[w,mid,r]=profile(z);
 const nape51=sat((z+40)/72),back51=sat((f-.10)*1.87);
 const skull51=back51*nape51*nape51*(3-2*nape51);
 mid*=1-.86*skull51;
 r+=(73-31*Math.pow(sat((z+3)/Math.max(60,end)),1.38)-r)*skull51;
 const occ53=sat((f-.50)*2),cap53=Math.sin(Math.PI*sat(t*1.26));
 r+=occ53*cap53*(6.9+3.1*Math.sin(id*.7));
 w+=(.926-.177*sat(z/65)-w)*skull51;
 let rim=1.26-.43*sat((-z-25)/55)+.60*sat((z+38)/44);
 const sweep48=.055*Math.sin(t*7+sign*.67+id*.35)+.025*Math.sin(t*12+13*f)+.026*Math.sin(f*41+t*4);
 const phi=rim+(Math.PI-rim)*f+(sweep48-.079+.05*sign*Math.cos(id*1.7)-.209*sat((-z-36)/57))*(1-f);
 const outer=Math.max(0,Math.cos(phi)),round48=sat((-z-6)/55)*sat(f*8)*sat((1-f)*8);
 const volume=(1.35+2*round48*sat(t*7)+Math.sin(f*119+t*8)*.31+d+(c.female?4:1)*t+Math.sin(f*31+t*9)*.53)*Math.min(1,12*t)*(.035+.965*sat(f*8));
 const x=(width*w+volume+(c.female?(13+Math.sin(t*18+id+f*18)*1.3)*sat(z/41):0))*Math.sin(phi)+.60*d*Math.sin(t*11+id)+.62*d*(1-sat(f*8));
 const y=mid+(r+volume)*Math.cos(phi)+r*.24*(1-outer)*sat(3*outer);
 const tuft48=sat(f*12)*sat((1-f)*6)*sat((-z-11)/46);
 const part53=sign*Math.cos(2.14*id)*.003*sat(t*9)*sat((.55-t)*3);
 return [sign*x*scale+part53,y*scale,z*scale-.005-.002*(1-t)-.007*tuft48*sat(t*6)-.0041*cap53*sat((.65-t)*2)]
 }
 // A separate, mottled rim growing out of the temple rather than a uniform shell.
 for(let i53=0;i53<91;i53++){
   const tint=colors47.clone().multiplyScalar(1.2+.55*Math.sin(i53*24.9+sign));
   const f53=.059+.052*Math.sin(i53*17+id),lo=.07+.12*Math.sin(i53*1.82)**2;
   const tip53=lo+.29+.27*Math.sin(2.18*i53+sign)**2;
   const point53=u=>lock(f53-.17*Math.sin(u*3.42)*Math.sin(i53+id)**2+.023*Math.sin(u*6+i53),lo+u*(tip53-lo),2.05+1.93*Math.sin(u*Math.PI));
   let prev53=point53(0);
   for(let k=1;k<=17;k++){
     const next53=point53(k/17),v=.7+.62*Math.sin(k*.203);
     hairPos.push(...prev53,...next53);prev53=next53;
     for(let a=0;a<2;a++)hairColor.push(v*tint.r,v*tint.g,v*tint.b);
   }
 }
 let offset=bulk.length/3;
 for(let j=0;j<=80;j++){
 let f=j/80,color=colors47.clone().multiplyScalar(.69+.102*Math.sin(j*13+id)+.087*Math.cos(j*.94+sign));
 for(let k=0;k<=40;k++){
 bulk.push(...lock(f,k/40,0));const shine51=.81+.65*Math.exp(-(((k-14-2.7*Math.sin(j*.1))/6.1)**2))-.18*sat((k-28)/11);
 palette.push(shine51*color.r,shine51*color.g,shine51*color.b);
 let n=offset+j*41+k;if(j<80&&k<40)faces.push(n,n+1,n+41,n+1,n+42,n+41)
 }}
 for(let j=0;j<770;j++){
 const f=(j+.51+.43*Math.cos(id*7+j*55))/770,fly48=(j%31===0?2.4:j%41===0?3.4:0),h=.71+Math.sin(104*j+id)*.43+fly48,color=colors47.clone().multiplyScalar(.34+1.29*Math.pow(Math.sin(11*j),4));
 if(j%23===0)color.lerp(new T.Color(0xc8bcb1),.042+.14*sat((c.age-40)/30));
 // Vary loose ends without lifting the solid fringe.
 const pt=t=>lock(clamp(f+.016*Math.sin(6*t+f*40)+.007*Math.cos(j*125)-.112*(1-sat(f*11))*Math.sin(j*75+t*5),-.112,1),Math.min(1.03,t*(.975+.05*Math.sin(j*113))),h*(.68+.84*Math.sin(Math.PI*t)));
 let prev51=pt(0);
 for(let k=0;k<28;k++){
  const next51=pt((k+1)/28),l=.75+.59*Math.exp(-(((k-8-2*Math.sin(f*7))/3.7)**2))+.10*Math.sin(k*.26+j*8);
  hairPos.push(...prev51,...next51);
  for(let pass=0;pass<2;pass++)hairColor.push(color.r*l,color.g*l,color.b*l);
  prev51=next51;
 }
 }
 }
 const shell=new T.BufferGeometry();shell.setIndex(faces);shell.setAttribute('position',attr(bulk));shell.setAttribute('color',attr(palette));shell.computeVertexNormals();
 const mane=new T.Mesh(shell,new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.53,sheen:.53,sheenColor:colors47.clone().multiplyScalar(1.85),sheenRoughness:.42}));mane.userData.body32=true;head.add(mane);
  let hg=new T.BufferGeometry();hg.setAttribute('position',attr(hairPos));hg.setAttribute('color',attr(hairColor));head.add(new T.LineSegments(hg,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.45,depthWrite:false})));
 const weights=skin.morphTargetInfluences;
 // A small amount of delayed motion in the loose fibres.
 const filaments48=head.children[head.children.length-1];
 const blinkAt=t=>{
  const p=(t+.31*id)%(11.4+.29*(id%6));
  const close=u=>u>=0&&u<.265?Math.sin(Math.PI*.5*Math.min(1,u/.092,(.265-u)/.149))**2:0;
  return Math.max(close(p),close(p-3.05-.23*(id%4)),close(p-7.7-.41*(id%3)),id%3===1?.85*close(p-3.39-.23*(id%4)):0)
 };
 return (t,pain,speech,nod,calm)=>{
 const breath=Math.sin(t*1.46+id+.15*Math.sin(t*.55)),fix=.65*Math.tanh(10*(Math.sin(t*1.43+id)+.58*Math.cos(t*.76)))+.34*Math.sin(t*.633+id);
 weights[0]=lid48.value=Math.max(blinkAt(t),pain*.94);weights[1]=pain;weights[2]=speech+.17*pain;weights[3]=calm;weights[4]=speech*.74+.12*breath;const dart51=Math.tanh(10*Math.sin(2.86*t+.41*id+.32*Math.sin(t*.73)));
 const target53=Math.tanh(6*Math.sin(t*.73+id*.742+.29*Math.sin(.7*t)));
 weights[5]=(fix*.32+dart51*.061+target53*.33)*(1-weights[0])*(1-.42*speech);
 if(joints50.length){
  const [,jaw,bl,br,ml,mr,ll,lr]=joints50;
  jaw.rotation.x=.042*speech+.011*pain;
  jaw.rotation.y=.006*speech*Math.sin(t*4.7+id);
  for(const [s,b,mouthBone,cheekBone] of [[-1,bl,ll,ml],[1,br,lr,mr]]){
   b.position.z=-.02+.0016*pain-.00145*speech*(1+s*.12);
   b.position.x=s*(.022-.0013*pain);
   cheekBone.position.z=.014-.00125*pain-.00084*calm;
   cheekBone.position.y=.06+.0008*calm;
   mouthBone.position.z=m*scale-.005-.0015*calm+.001*speech+.0008*pain;
   mouthBone.position.x=s*(.019+.0011*calm-.001*speech)
  }
  for(const {eye,shine,ix,iz,fine51} of lenses50){
   const openness=sat(1-weights[0]*2.4-.52*pain);
   eye.visible=shine.visible=openness>.035;
   const glance53=.00052*Math.tanh(4*Math.sin(t*.97+id*1.4))-.00029*nod;
   eye.position.x=.00182*weights[5]+.00022*Math.tanh(8*Math.sin(2.03*t+id))*(1-weights[0]);eye.position.z=.00064*weights[0]+glance53;
   eye.material.opacity=.91*openness;
   shine.position.x=ix+.00026*Math.sin(.8*t+id)+.0014*weights[5]-.0004*nod;
   shine.position.z=iz+.00028*speech+.00041*weights[0]+glance53;
   shine.material.opacity=openness*(.66+.073*breath);
   fine51.visible=shine.visible;fine51.material.opacity=openness*.31;
   fine51.position.x=shine.position.x+.00165;fine51.position.z=shine.position.z+.00048
  }
 }
 head.rotation.y=.12*S+.005*Math.sin(.56*t+id)+.012*breath-.057*pain+.009*speech*Math.sin(2.85*t+id);
 head.rotation.z=.017*Math.tanh(2*Math.sin(1.43*t+id-.25))+.026*Math.sin(.69*t+id)-.106*pain+.05*nod+.018*Math.tanh(4*Math.sin((t-.19)*.73+id*.742+.29*Math.sin(.7*t)));
 filaments48.rotation.x=.0018*breath-.005*nod-.0015*speech;
 filaments48.rotation.z=.0034*Math.sin(t*.81+id)*breath+.0036*pain;
 mane.rotation.x=filaments48.rotation.x*.58;head.rotation.x=.009*breath+.095*nod-.06*pain+.023*speech;
 }
}

// One mapping for the rig, examination marks, skeleton and probe locations.
function armMap50(x,z){
 const t=Math.max(0,Math.min(1,(z+.49)/.582));
 return [x-.032*t,z-.089*t]
}
function patient31(T,c){
 const root=new T.Group(),V=(...v)=>new T.Vector3(...v),id=c.id|0,age=c.age||40,f=c.female,cos=Math.cos,sin=Math.sin;
 const mat=(color,roughness=.7,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const base=[0xd99a77,0xc88665,0xb87956,0xeab190,0xb57350,0xe3ae8d,0xc99778][(id*5)%7],skin=mat(base),tone=(a,b)=>mat(new T.Color(base).lerp(new T.Color(a),b)),rose=tone(0xbb412d,.16),lip=tone(0x982e30,.48),crease=tone(0x712b21,.46),dark=mat(0x4e211e);
 const hair=mat(age>61?0x877f76:age>53?0x5a5148:[0x3c241d,0x30211e,0x251917,0x654432,0x4a3121][id%5]),cloth=mat([0x23788a,0x416797,0x176478][id%3]),seam=mat(0x8df8e3),deep=mat(0x123551),linen=mat(0xd2e5df),pad=mat(0x123142),steel=mat(0x8598a9,.39,.55),black=mat(0x152330);
 // PBR microtextures: one deterministic noise source, separate textile and strand relief.
 const textures=[],skeletons=[],joints=[],track=[];
 function relief(type,repeat){
 let n=256,data=new Uint8Array(n*n*4),seed=315;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const k=(y*n+x)*4;
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 const grain=(seed>>>24)/255-.5;
 const v=Math.round(type===0?132+92*grain+8*cos(x*.4+y*.2):type===1?131+26*grain+24*cos(x*Math.PI/2)*sin(y*Math.PI/2)+18*sin((x+y)*Math.PI/4):140+42*cos((x+sin(y*.049087)*3)*Math.PI/3.2)+23*grain);
 data[k]=data[k+1]=data[k+2]=v;data[k+3]=255
 }
 const t=new T.DataTexture(data,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...repeat);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;textures.push(t);return t
 }
 const tint=relief(0,[3,2]);
 for(let i=0;i<tint.image.data.length;i+=4){
 const f=tint.image.data[i]/255-.5;tint.image.data[i]=251+12*f;tint.image.data[i+1]=246+31*f;tint.image.data[i+2]=241+44*f
 }
 skin.map=tint;
 const pores=relief(0,[3,2]),weave=relief(1,[6,4]),strands=relief(2,[2,1]);
 for(const m of [skin,rose,lip]){m.bumpMap=pores;m.bumpScale=.0015;m.roughness=.55}
 lip.roughness=.36;
 for(const m of [cloth,deep,seam,linen]){m.bumpMap=weave;m.bumpScale=.0045;m.roughness=.87}
 hair.bumpMap=strands;hair.bumpScale=.0055;hair.roughness=.43;
 function rig(obj,zs,angles,positions){
 const parent=obj.parent,g=obj.geometry,attr=g.attributes.position,idx=[],w=[];
 let bones=[],prev=parent;
 for(let j=0;j<zs.length;j++){
 let b=new T.Bone();b.name='joint_'+j;
 const v=positions?positions[j]:V(0,0,zs[j]);
 b.position.copy(v);if(j)b.position.sub(positions?positions[j-1]:V(0,0,zs[j-1]));
 prev.add(b);prev=b;bones.push(b);joints.push([b,angles[j],zs[0]===0?'finger':zs[0]<0?'arm':'leg',j])
 }
 for(let i=0;i<attr.count;i++){
 let v=attr.getZ(i),k=1;
 while(k<zs.length-1&&v>(zs[k]+zs[k+1])*.5)k++;
 const scale=Math.min(.04,(zs[k]-zs[k-1])*.33),f=T.MathUtils.clamp(.5+(v-zs[k])/(scale*2),0,1),f2=f*f*(3-2*f);
 idx.push(k-1,k,0,0);w.push(1-f2,f2,0,0)
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(idx,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(w,4));
 const skinMesh=new T.SkinnedMesh(g,obj.material);skinMesh.userData.body32=true;skinMesh.frustumCulled=false;parent.remove(obj);parent.add(skinMesh);
 bones[0].updateWorldMatrix(true,true);skinMesh.updateWorldMatrix(true,false);
 const sk=new T.Skeleton(bones);skinMesh.bind(sk,skinMesh.matrixWorld);skeletons.push(sk);
 if(c.scanner){parent.remove(skinMesh);parent.add(obj);obj.userData.body32=true}
 return bones
 }
 function trackPoint(i,b){if(!points[i])return;b.updateWorldMatrix(true,false);track.push([i,b,b.worldToLocal(points[i].clone())])}
 // Sequential flexion with independent timing for both sides.
 function gesture46(f){
 const ease=t=>{const a=Math.min(1,Math.max(0,t));return a*a*a*(10+a*(-15+6*a))};
 const pulse=(on,rise,hold,fall)=>ease((f-on)/rise)-ease((f-on-rise-hold)/fall);
 const sideLag=.048+.018*Math.sin(id*1.85),order=id%2;
 let arm=-1,leg=-1,digit=-1;
 for(const [bone,a,kind,k] of joints){
  if(k===0){
   if(kind==='arm'){arm++;digit=-1}
   else if(kind==='leg')leg++;
   else digit++;
  }
  const isLeg=kind==='leg',isDigit=kind==='finger';
  const side=isLeg?leg:arm,dir=side?1:-1;
  const lag=(side===order?0:sideLag)+(isLeg?.16:0);
  const lead=isDigit?.083+.018*(4-digit)+.014*k:.021*k;
  const u=isLeg?pulse(lag+lead,.28,.076,.341):
          isDigit?pulse(lag+lead,.165,.083,.235):pulse(lag+lead,.235,.101,.321);
  const effort=1+.065*Math.cos(.65*id+side*3);
  bone.rotation.x=a*u*effort;
  if(isDigit){
   bone.rotation.z=0;
   bone.rotation.y=k===0?(2-digit)*.016*u:0;
  }else if(isLeg){
   // The knee and ankle compensate for the angle of the thigh.
   bone.rotation.y=dir*[.036,-.039,.003][k]*u;
   bone.rotation.z=dir*[.02,-.025,.025][k]*u;
  }else{
   // Gentle forearm supination, extension then release of the wrist.
   bone.rotation.y=dir*[0,.058,-.072][k]*u;
   bone.rotation.z=dir*[0,.065,.119][k]*u;
   if(k===2)bone.rotation.x+=.045*pulse(lag+.05,.135,.018,.16);
  }
 }
 root.updateMatrixWorld(true);
 for(let [i,b,v] of track)points[i].copy(v).applyMatrix4(b.matrixWorld)
 }
 function pose(amount){
 let k=c.scanner?0:T.MathUtils.clamp(Number(amount)||0,0,1);
 for(let [bone,a] of joints)bone.rotation.set(a*k,0,0);
 root.updateMatrixWorld(true);
 for(let [i,b,v] of track)points[i].copy(v).applyMatrix4(b.matrixWorld)
 }
 function dispose(){for(let sk of skeletons)sk.dispose();for(let t of textures)t.dispose()}

 const ball=new T.SphereGeometry(1,22,16),unit=new T.BoxGeometry(),group=(p,x,y,z)=>{let q=new T.Group;p.add(q);q.position.set(x,y,z);return q};
 function mesh(p,g,m,x=0,y=0,z=0){let q=new T.Mesh(g,m);p.add(q);q.position.set(x,y,z);q.userData.body32=isPatient;return q}
 function oval(p,m,x,y,z,a,b,d){let q=mesh(p,ball,m,x,y,z);q.scale.set(a,b,d);return q}
 function box(p,m,x,y,z,a,b,d){let q=mesh(p,unit,m,x,y,z);q.scale.set(a,b,d);return q}
 function stroke(p,m,r,...pts){let path=new T.CatmullRomCurve3(pts.map(a=>V(...a)));return mesh(p,new T.TubeGeometry(path,Math.max(8,pts.length*3),r,7,false),m)}
 // Smoothly interpolated elliptical profiles: z, center X/Y, horizontal and vertical radii.
 function body(p,m,rows,ripple=0){
 let pos=[],idx=[],uv=[],tones=[],N=rows[0][0]===-.568?128:p.name==="head33"?146:p.name==="digits33"?20:64,K=rows[0][0]===-.014?14:rows[0][0]===-.568?11:p.name==="head33"?11:p.name==="digits33"?5:6,M=(rows.length-1)*K;
 for(let j=0;j<=M;j++){
 let k=Math.min(rows.length-2,Math.floor(j/K)),t=j/K-k;
 let [z,x,y,a,b]=rows[k].map((B,i)=>{let A=rows[Math.max(0,k-1)][i],C=rows[k+1][i],D=rows[Math.min(k+2,rows.length-1)][i];return B+.5*t*((C-A)+t*(2*A-5*B+4*C-D+t*(3*B-A-3*C+D)))});
 for(let i=0;i<N;i++){
 let th=2*Math.PI*i/N,w=1+ripple*(sin(th*12+z*17)+.48*sin(20*th-z*24));
 const hem=m===cloth||m===deep;
 const radius=a*cos(th),sweep=sin(th);
 const broad=Math.sin(38*z+12*radius+1.6*Math.sin(22*radius));
 const fine=Math.cos(119*z+31*radius+1.8*broad);
 const tuck50=Math.cos(85*z-28*Math.abs(radius)+1.7*sin(49*radius));
 const drag52=sin(75*z+21*Math.abs(radius)+9*Math.cos(11*z+radius*18)+5*radius);
 const crease35=hem?broad*.015+fine*.005-.013*Math.pow(Math.abs(fine),8)-.017*Math.pow(Math.abs(tuck50),8)+.018*drag52:0;
 if(hem)w=1+(w-1)*.57;
 if(hem){
   const gather53=Math.exp(-(((z+.29)/.19)**2))*Math.abs(Math.sin(th*2));
   w+=.69*crease35+.023*gather53*sin(64*z+8*th+1.55*cos(29*z+th));
 }
 if(hem){
 const seam51=Math.exp(-(((z+.508)/.052)**2)-((radius/.078)**2));
 const L=.72+.235*sweep+.063*broad+.067*fine+.055*Math.sin(th*11-z*15)-.148*Math.abs(tuck50)**10-.25*seam51-.112*Math.abs(fine)**14;
 const edging=j===M||j===0;
 const tint52=.32+.66*L+.043*drag52-.135*Math.exp(-(((j/M-.94)/.044)**2));
 tones.push(edging?.72:tint52,edging?1.1:tint52,edging?1.13:tint52+.032)
 }
 uv.push(i/N,j/M);pos.push(x+Math.max(a,.0001)*cos(th)*w,y+Math.max(b,.0001)*sin(th)*w,z);
 if(j<M){let h=j*N+i,l=j*N+(i+1)%N;idx.push(h,l,h+N,l,l+N,h+N)}
 }}
 // End caps keep the silhouette closed at garment hems, even from a grazing angle.
 for(const j of [0,M]){
 let k=pos.length/3,a=rows[j===0?0:rows.length-1];pos.push(a[1],a[2],a[0]);uv.push(.5,j/M);tones.push(.38,.43,.47);
 for(let i=0;i<N;i++){
 let h=j*N+i,l=j*N+(i+1)%N;
 if(j)idx.push(k,h,l);else idx.push(k,l,h)
 }
 }
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 if(m===cloth||m===deep){
 const dye51=m.color.clone();
 m=new T.MeshPhysicalMaterial({color:dye51,vertexColors:true,bumpMap:weave,bumpScale:.0028,roughness:.84,sheen:.48,sheenColor:dye51.clone().lerp(new T.Color(0x95c9ce),.4),sheenRoughness:.82});
 geo.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 }
 return mesh(p,geo,m)}
 // Anatomical surface modelling using localized smooth displacements.
 function reliefAxis(m,fn){
 const g=m.geometry,p=g.attributes.position;
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),y=p.getY(j),z=p.getZ(j);
 p.setY(j,y+fn(x,y,z))
 }
 g.computeVertexNormals();return m
 }
 const bell=(x,z,cx,cz,wx,wz)=>Math.exp(-(((x-cx)/wx)**2+((z-cz)/wz)**2));
 let isPatient=false;
 // Bed platform, arm boards, pillow and side rails.
 box(root,steel,0,-.098,0,.616,.045,2.04);box(root,pad,0,-.038,0,.61,.076,2.015);
 for(let s of [-1,1]){
 let board=group(root,.377*s,0,-.114);board.rotation.y=.262*s;
 box(board,steel,0,-.061,0,.205,.022,.835);box(board,pad,0,-.025,0,.202,.05,.829);
 for(let j of [-.45,.18,.8])box(root,steel,s*.315,-.075,j,.023,.07,.08);
 stroke(root,steel,.012,[.303*s,-.053,-.95],[.316*s,-.045,-.88],[.316*s,-.045,.88],[.303*s,-.053,.95])
 }
 if(!c.scanner){ // Draped linen with radial compression around the occiput.
 const cover45=new T.PlaneGeometry(.522,.378,60,40),pos45=cover45.attributes.position;
 for(let i=0;i<pos45.count;i++){
 const x=pos45.getX(i),z=pos45.getY(i),r=Math.hypot(x,z);
 const h=Math.pow(Math.max(0,(1-(x/.261)**4)*(1-(z/.189)**4)),.32);
 pos45.setXYZ(i,x*(1-.09*(z/.189)**8),.021+h*(.078-.042*Math.exp(-r*r/.011)+.0023*sin(98*x+55*z)*sin(z*63+x*35)+.004*sin(19*Math.atan2(z,x)+r*26)), -z*(1-.10*(x/.261)**8))
 }
 cover45.computeVertexNormals();
 const sheet45=linen.clone();sheet45.color.setHex(0x92acb7);
 const fabric51=[];
 for(let i=0;i<pos45.count;i++){
  const x=pos45.getX(i),z=pos45.getZ(i),r=Math.hypot(x,z),th=Math.atan2(z,x);
  const l=.978-.84*Math.exp(-Math.pow(Math.hypot(x+.006,.93*z)/.111,3.25))+.032*Math.sin(th*16+24*r)+.027*Math.cos(98*x+55*z)*Math.sin(63*z+35*x);
  fabric51.push(l,l,l+.02);
 }
 sheet45.vertexColors=true;cover45.setAttribute('color',new T.Float32BufferAttribute(fabric51,3));
 mesh(root,cover45,sheet45,0,0,-.735);
 function shadow45(x,y,z,rx,rz){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float a=1.-smoothstep(.12,.5,distance(v,vec2(.5)));gl_FragColor=vec4(.01,.025,.05,a*.69);}'});
 const o=mesh(root,new T.PlaneGeometry(rx,rz),m,x,y,z);o.rotation.x=-Math.PI/2
 }
 shadow45(0,.003,-.132,.64,1.29);
 for(const side of [-1,1]){
 shadow45(side*.105,.004,.47,.303,1.07);
 shadow45(side*.139,.005,.811,.215,.198);
 for(let j=0;j<5;j++)shadow45(side*(.302+j*.034),.003,-.30+j*.106,.17,.262);
 const rail=mat(0x46dfd4);rail.emissive.setHex(0x14706b);
 for(let n=0;n<6;n++)box(root,rail,.298*side,.004,-.87+n*.308,.004,.002,.245);
 }
}else oval(root,linen,0,.035,-.741,.239,.052,.183);
 isPatient=true;
 const neckMat=mat(0xbb8870,.77);neckMat.vertexColors=true;neckMat.bumpMap=pores;neckMat.bumpScale=.001;
 const size46=f?.88:1;
 const neck=body(root,neckMat,[[-.737,0,.119,.045,.063],[-.699,0,.132,.052,.075],[-.669,0,.134,.056,.075],[-.644,0,.135,.052,.068],[-.628,0,.135,.05,.062],[-.61,0,.136,.052,.061],[-.581,0,.127,.065,.062],[-.549,0,.118,.085,.063],[-.506,0,.114,.121,.062],[-.477,0,.09,.134,.05]]);
 neck.scale.x=size46;
 const neckColors=[];
 reliefAxis(neck,(x,y,z)=>{
 const u=Math.abs(x),v=(z+.62)*21;
 const muscle=bell(u,z,.031-.28*(z+.62),-.605,.010,.077);
 const shadow=(.41+.51/(1+Math.exp(-(z+.627)*105)))*(1-.29*bell(u,z,.044,-.691,.026,.042));
 const base46=shadow*(.79+.21*Math.cos(18*x))*(.97+.045*Math.sin(z*192+46*x)+.045*muscle);
 const fold53=.064*bell(u,z,.019,-.606-.11*u,.043,.0028)+.079*bell(u,z,.018,-.582-.16*u,.042,.003);
 const d53=(base46-fold53)*(1-.26*bell(u,z,.015,-.659+.2*u,.038,.028)+.024*sin(z*252+x*139)*cos(83*z));
 neckColors.push(d53,d53*.976,d53*.967);
 return Math.min(1,Math.max(0,(y-.12)*18))*(.0052*muscle+(f?.0024:.0048)*bell(u,z,0,-.594,.014,.012)-.0037*bell(u,z,0,-.565,.017,.01)-.006*fold53)
 });
 neck.geometry.setAttribute('color',new T.Float32BufferAttribute(neckColors,3));
 const head=group(root,0,.159,-.742);
 head.name="head33";
 const act46=portrait46(T,c,head,textures,skeletons);neckMat.color.lerp(head.userData.tone48,.94);neckMat.emissive.copy(neckMat.color).multiplyScalar(.068);
 // Harmonize exposed limbs with the individual's cheek sample.
 if(head.userData.tone48){
   const ref=head.userData.tone48.clone().multiplyScalar(1.18);
   skin.color.lerp(ref,.89);rose.color.lerp(ref,.79);crease.color.lerp(ref,.57)
 }
 const tinted=skin.clone(),fold=tone(0x5a3025,.15);tinted.vertexColors=true;
 function perfuse(o,fn){

 let p=o.geometry.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
 let a=T.MathUtils.clamp(fn(p.getX(i),p.getY(i),p.getZ(i)),-1,1);
 const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
 const ny=o.geometry.attributes.normal.getY(i);
 const micro=.017*sin(x*450+z*241)+.014*sin(x*1814-z*2051)+.01*sin(y*655+z*311);
 const occlusion51=.152*Math.exp(-(((z+.34)/.044)**2))+.177*Math.exp(-(((z-.099)/.065)**2))*Math.max(0,1-Math.abs(x)/.21);
 let ao=.82+.168*ny-occlusion51+micro+.026*sin(75*x+43*z)*sin(32*z-41*x);
 if(age>51)ao-=.038*Math.max(0,Math.sin(149*x+142*z)*Math.cos(210*x-113*z))**5;
 const forearm52=Math.abs(x)>.31;
 const trace52=forearm52?Math.abs(x)-.45-.261*(z-.036):Math.abs(x)-.106;
 const hand52=Math.abs(x)<.047&&Math.abs(y)<.025&&z<.09;
 const cut52=Math.min(1,Math.max(0,.52+ny*.55));
 const vascular52=.015*sin(113*x+19*z)*sin(181*z+51*y)+.021*sin(237*x+41*z)*sin(55*z+113*y);
 ao+=vascular52;
 const vein52=(offset,width,phase)=>Math.exp(-(((trace52-offset-.004*sin(z*69+phase)-.002*cos(z*151))/width)**2));
 let vessel=cut52*(forearm52?.105*vein52(.012,.004,id)+.064*vein52(-.011,.0028,id+1):.065*vein52(-.027,.006,id)*bell(z,0,.49,0,.27,1));
 if(hand52&&y<0)vessel+=.115*bell(x,z,.012+.006*sin(82*z),.034,.003,.038);
 if(hand52&&y>0)ao+=.06*bell(x,z,.024,.027,.013,.018)-.064*bell(x,z,.003,.046,.02,.013);
 if(forearm52)ao-=.106*bell(z,0,-.159,0,.009,1);
 
 colors.push(ao*(1+a*.086)-vessel,ao*(1-a*.22),ao*(1-a*.139)+vessel*.4)
 }
 o.material=tinted;o.geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3))
 }
 // Gown and chest excursion
 const shoulders47=[],chest=group(root,0,.02,0),build=(f?.968:1.025)+(id%4-1.5)*.034;
 body(chest,cloth,[[-.568,0,.097,.064,.055],[-.542,0,.105,.163,.082],[-.489,0,.11,.204,.097],[-.403,0,.116,.19,.118],[-.338,0,.115,.183,.126],[-.235,0,.106,.165,.114],[-.163,0,.112,.159,.116],[-.078,0,.116,.177,.122],[-.041,0,.117,.184,.12],[-.022,0,.115,.185,.122]],.023);
 // Posterior spinal groove, paired scapular planes, clavicular and costal relief under the gown.
 reliefAxis(chest.children[0],(x,y,z)=>{
 let u=Math.abs(x);
 if(y>.11)return (.007*bell(u,z,.082,-.479+.21*u,.067,.012)-.004*bell(u,z,0,-.461,.022,.036)+.006*bell(u,z,.093,-.39,.063,.063)-.006*bell(u,z,0,-.127,.016,.013))*Math.min(1,(y-.11)*20);
 return (.008*bell(u,z,0,-.271,.017,.25)-.013*bell(u,z,.105,-.4,.06,.082)-.008*bell(u,z,.045,-.212,.025,.157))*Math.min(1,(.11-y)*24)
 });
 reliefAxis(chest.children[0],(x,y,z)=>y>.13?.0024*sin(99*z+22*x+2*sin(32*x))*Math.pow(Math.abs(sin(18*x)),2):0);
 chest.scale.x=build;
 const jersey52=chest.children[0],cloth52=jersey52.geometry.attributes.position;
 const paint52=jersey52.geometry.attributes.color;
 const ease52=(x)=>Math.max(0,Math.min(1,x)),abd52=[];
 for(let k=0;k<cloth52.count;k++){
  const x=cloth52.getX(k),y=cloth52.getY(k),z=cloth52.getZ(k),u=Math.abs(x);
  abd52.push(y,.0031*bell(u,z,0,-.166,.135,.086)*ease52((y-.11)*9));
  if(y<.142)continue;
  const line=z<-.444?Math.abs(u+.695*(z+.444)):u;
  const seam52=Math.exp(-((line/.005)**2));
  const inset52=z<-.444?ease52((-u-.695*(z+.444))*425):0;
  const piping52=Math.exp(-(((line-.009)/.003)**2))*(z<-.444?1:.25);
  const occlude52=.34*bell(x,z,.077,-.359,.059,.054)+.21*bell(x,z,0,-.518,.083,.026);
  const side52=.27*Math.exp(-(((u-.122+.014*Math.sin(z*19))/.006)**2));
  const fade=1-.56*seam52-.36*inset52-occlude52-side52;
  paint52.setXYZ(k,paint52.getX(k)*fade+.72*piping52,paint52.getY(k)*fade+.49*piping52,paint52.getZ(k)*fade+.38*piping52);
 }
 // Double piping, bound collar, embroidered rescue device and reinforced pocket.
 if(!c.scanner){
 const piping53=mat(0x6dc8c1,.74);
 const fabricPt53=(x,z)=>{
  let r=0;while(r<98&&cloth52.getZ((r+1)*128)<z)r++;
  const zz=cloth52.getZ(r*128),s=(z-zz)/(cloth52.getZ((r+1)*128)-zz);
  const height=(row)=>{
   let k=0;while(k<63&&cloth52.getX(row*128+k+1)>x)k++;
   let j=row*128+k;
   const d=(x-cloth52.getX(j))/(cloth52.getX(j+1)-cloth52.getX(j));
   return cloth52.getY(j)*(1-d)+cloth52.getY(j+1)*d
  };
  return [x,height(r)*(1-s)+height(r+1)*s+.001,z]
 };
 for(const side of [-1,1]){
  const bind=[],tape=[];
  for(let j=0;j<=26;j++){
   const u=j/26,z=-.548+.105*u,x=side*.072*(1-u);
   bind.push(fabricPt53(x,z));tape.push(fabricPt53(x+.008*side,z));
  }
  stroke(chest,deep,.005,...bind);stroke(chest,piping53,.0021,...tape);
 }
 }
 const badge=group(chest,.077,.236,-.36);badge.rotation.z=-.34;
 box(badge,deep,0,0,0,.071,.005,.082);
 box(badge,seam,0,.003,-.035,.07,.002,.005);
 for(let side of [-1,1]){
  box(badge,seam,side*.032,.0026,.003,.0009,.001,.069);
  box(badge,seam,0,.0026,.037,.064,.001,.0008);
 }
 for(const k of [0,1])box(badge,seam,0,.003,-.001,k?.011:.036,.002,k?.036:.011);
 for(let z of [-.387,-.304,-.194])oval(chest,seam,0,z<-.3?.244:.224,z,.006,.004,.006);
let points=[],leftLeg;
 chest.children[0].userData.body32=true;
 for(let s of [-1,1]){
 const mirror=rows=>rows.map(([z,x,...v])=>[z,x*s,...v]);
 const arm=body(root,skin,mirror([[-.49,.201,.123,.047,.051],[-.38,.276,.092,.059,.058],[-.218,.356,.068,.047,.051],[-.17,.38,.063,.048,.05],[-.128,.4,.059,.049,.048],[.032,.45,.044,.032,.031],[.101,.464,.039,.029,.023],[.13,.47,.039,.03,.019]]));
 reliefAxis(arm,(x,y,z)=>{
 if(y<.06)return Math.min(1,(.06-y)*35)*(-.006*bell(x*s,z,.376,-.174,.022,.03)-.003*bell(x*s,z,.409,-.092,.016,.073)+.002*bell(x*s,z,.435,-.054,.01,.065));
 x*=s;
 const f=(u,v,a,b)=>bell(x,z,u,v,a,b);
 return Math.min(1,(y-.06)*60)*(.005*f(.327,-.295,.035,.081)-.003*f(.385,-.177,.044,.01)+.005*f(.427,-.095,.018,.063)+.002*f(.46,.035,.006,.048)+.001*f(.441,.041,.004,.042))
 });
 perfuse(arm,(x,y,z)=>.64*bell(x*s,z,.38,-.169,.052,.03)+.39*bell(x*s,z,.466,.089,.034,.022)+.06*sin(x*127+z*94));
 const ap=arm.geometry.attributes.position;
 for(let j=0;j<ap.count;j++){const [x,z]=armMap50(ap.getX(j)*s,ap.getZ(j));ap.setX(j,x*s);ap.setZ(j,z)}
 arm.geometry.computeVertexNormals();
 const pivots=[V(.201*s,.123,-.49),V(.377*s,.063,-.178),V(.464*s,.039,.092)].map(v=>{const [x,z]=armMap50(v.x*s,v.z);return V(x*s,v.y,z)});
 const upper=rig(arm,pivots.map(v=>v.z),[0,-.19,-.035],pivots);
 const sleeve=body(root,cloth,mirror([[-.54,.146,.12,.03,.042],[-.492,.202,.121,.071,.085],[-.421,.249,.103,.069,.074],[-.367,.281,.092,.067,.067],[-.353,.286,.091,.072,.074]]),.028);
 shoulders47.push([sleeve,s]);sleeve.userData.body32=true;oval(root,seam,.286*s,.091,-.353,.072,.074,.004);
 const hand=group(upper[2],s*.005,-.001,.016);hand.scale.x=s;if(c.dorsal&&s===1)hand.rotation.z=Math.PI;
 const palm=body(hand,skin,[[-.014,0,0,.028,.017],[.008,0,0,.035,.019],[.045,0,0,.045,.017],[.068,0,0,.045,.014],[.077,.005,0,.035,.009],[.082,.007,0,.021,.003]]);
 reliefAxis(palm,(x,y,z)=>{
 let a=0;
 for(let i=0;i<4;i++){
 let u=(i-1.5)*.021*(.61+z*5);
 a-=.0026*bell(x,z,u,.066,.008,.011)+.0016*bell(x,z,u,.037,.004,.031)
 }
 const pad52=.0074*bell(x,z,.023,.025,.018,.032)+.0041*bell(x,z,-.028,.032,.015,.029)-.0018*bell(x,z,-.002,.036,.013,.022);
 return y<0?a*Math.min(1,-y*100):pad52*Math.min(1,y*90)
 });
 perfuse(palm,(x,y,z)=>.74*bell(x,z,0,.065,.058,.014)+.42*bell(x,z,.027,.032,.019,.04));
 
 
 
 const palm52=palm.geometry.attributes.position,tone52=palm.geometry.attributes.color;
 for(let k=0;k<palm52.count;k++){
  const x=palm52.getX(k),y=palm52.getY(k),z=palm52.getZ(k);
  if(y<0)continue;
  const crease52=.18*bell(x,z,-.006,.055+.172*x,.039,.0018)+.15*bell(x,z,-.001,.043+.267*x,.033,.00155)+.16*bell(x,z,.002+14*(z-.019)**2,.028,.00165,.021);
  const l=1-crease52-.115*bell(x,z,0,.009,.032,.0024)+.052*bell(x,z,.022,.026,.017,.024);
  tone52.setXYZ(k,tone52.getX(k)*l,tone52.getY(k)*l,tone52.getZ(k)*l);
 }
 const nail=tone(0xffdfd6,.35);nail.color.lerp(skin.color,.26);nail.roughness=.31;
 let fingers=[[-.034,.065,.059,-.13],[-.012,.077,.072,-.04],[.01,.08,.081,.036],[.031,.073,.073,.126],[.033,.034,.069,.7]];
 for(let [j,[x,z,len,th]] of fingers.entries()){
 let digit=group(hand,x,0,z);digit.rotation.y=th;digit.name="digits33";
 let r=j===4?.012:j===0?.008:.0098;
 const digitBody=body(digit,skin,[[-.012,0,0,r,r],[0,0,0,r,r],[len*.32,0,.002,r,.95*r],[len*.55,0,.004,r*.91,r*.87],[len*.82,0,.007,r*.88,r*.92],[len*.95,0,.009,r*.63,r*.7],[len,0,.009,.00001,.00001]]);
 reliefAxis(digitBody,(x,y,z)=>y<0?-.0014*bell(x,z,0,len*.39,r,.006)-.001*bell(x,z,0,len*.69,r,.005):.0009*bell(x,z,0,len*.8,r,.008));
 perfuse(digitBody,(x,y,z)=>.75*bell(z,x,len*.85,0,.012,.012)+.32*bell(z,x,len*.4,0,.005,.018));
 const bones=rig(digitBody,[0,len*.39,len*.69],j===4?[-.17,-.26,-.12]:[-.25,-.5,-.32]);
 oval(bones[2],nail,0,.008-r*.86,len*.16,r*.65,.0017,len*.091).rotation.x=-.09;
 for(let u of [.39,.69]){
 let y=(u<.5?.003:.0057)+r*.91;
 stroke(bones[u===.39?1:2],crease,.00038,[-r*.62,y-r*.24,0],[0,y+.00025,.0005],[r*.62,y-r*.24,0])
 }
 if(s===1&&(j===0||j===3||j===4))points[j===3?0:j===0?1:2]=V(.437+x+sin(th)*len*.84,.046+r,z+.019+cos(th)*len*.84)
 if(s===1&&c.region!=='knee'&&(j===0||j===3||j===4))trackPoint(j===3?0:j===0?1:2,bones[2])
 }
 if(s===1){points[3]=V(.410,.054,.054);points[4]=V(.459,.061,.043)}
 if(s===1&&c.dorsal){points=[V(.398,.043,.154),V(.477,.043,.132),V(.394,.051,.065),V(.468,.053,.058),V(.406,.055,.075)];for(let j=0;j<3;j++)trackPoint(j,hand)}
 if(s===1&&c.region!=='knee'){trackPoint(3,hand);trackPoint(4,hand)}
 hand.traverse(o=>{if(o.isMesh&&o.material!==crease)o.userData.body32=true});
 const leg=body(root,skin,mirror([[.012,.092,.112,.086,.081],[.088,.095,.111,.095,.097],[.167,.1,.104,.09,.096],[.24,.103,.093,.082,.085],[.3,.104,.085,.073,.074],[.361,.106,.083,.063,.062],[.395,.107,.085,.062,.067],[.449,.109,.074,.054,.058],[.524,.112,.068,.058,.062],[.616,.114,.057,.046,.051],[.714,.118,.046,.031,.039],[.75,.119,.047,.032,.04],[.779,.119,.044,.034,.042],[.799,.118,.042,.029,.035],[.814,.117,.041,.014,.016],[.819,.117,.041,.002,.005]]));
 
 reliefAxis(leg,(x,y,z)=>{
 if(y<.109)return Math.min(1,(.109-y)*24)*(.007*bell(x*s,z,.107,.394,.036,.026)-.01*bell(x*s,z,.088,.507,.029,.072)-.007*bell(x*s,z,.14,.497,.022,.067)-.004*bell(x*s,z,.12,.715,.009,.078));
 x*=s;
 const f=(u,v,a,b)=>bell(x,z,u,v,a,b);
 return Math.min(1,(y-.109)*42)*(.009*f(.105,.39,.031,.032)-.003*f(.108,.425,.048,.01)-.003*f(.108,.354,.04,.013)+.004*f(.094,.511,.012,.078)+.003*f(.138,.31,.024,.062)+.007*f(.075,.324,.024,.039)+.004*f(.134,.53,.014,.058))
 });
 perfuse(leg,(x,y,z)=>.57*bell(x*s,z,.105,.392,.055,.047)+.38*bell(x*s,z,.116,.752,.049,.032)+.07*sin(145*x+z*90));
 const lower=rig(leg,[.045,.395,.75],[-.175,.337,-.162],[V(.09*s,.114,.045),V(.107*s,.085,.395),V(.119*s,.045,.75)]);
 if(s===1)leftLeg=lower;
 const shorts50=group(lower[0],0,0,0);
 body(shorts50,deep,mirror([[-.054,-.003,.002,.092,.106],[.009,.002,.001,.103,.112],[.063,.006,-.004,.103,.108],[.098,.009,-.008,.098,.106],[.11,.009,-.009,.102,.106]]),.012);
 body(shorts50,deep,mirror([[.097,.009,-.008,.101,.109],[.107,.009,-.009,.103,.111],[.112,.009,-.009,.102,.108]]),.005);
 
 // Foot loft runs from calcaneus to metatarsal heads. Local -Y points distally.
 const ankle=group(lower[2],-s*.014,-.041,.046);ankle.scale.x=s;
 ankle.rotation.set(-1.037,.14*s,-.41*s,'ZYX');
 const foot=body(ankle,skin,[[0,0,0,.004,.004],[.011,0,0,.024,.024],[.034,.002,.013,.035,.049],[.061,.003,.025,.036,.055],[.092,.004,.021,.034,.046],[.126,.007,.002,.038,.028],[.161,.006,-.011,.049,.024],[.176,.004,-.012,.049,.022],[.192,.001,-.011,.04,.014],[.198,0,-.011,.005,.002]]);
 reliefAxis(foot,(x,y,z)=>.015*bell(x,z,-.021,.105,.023,.043));
 perfuse(foot,(x,y,z)=>.64*bell(x,z,0,.038,.061,.038)+.66*bell(x,z,0,.169,.05,.025));
 for(let k of [-1,1])oval(ankle,skin,.024*k,.037,.042,.012,.016,.016);
 for(let k=0;k<5;k++){
 let x=[-.033,-.011,.006,.022,.037][k],len=[.047,.05,.046,.038,.03][k],r=[.013,.009,.008,.0076,.007][k];
 let toe=group(ankle,x,-.009,.183-.00065*k*k);toe.name="digits33";
 toe.rotation.y=(k-1)*.045;
 body(toe,rose,[[-.008,0,0,r,r],[.01,0,0,r,.95*r],[len*.61,0,.001,r*.9,r*.86],[len*.82,0,.003,r,r*.87],[len,0,.003,.0001,.0001]]);
 oval(toe,nail,0,.003+r*.83,len*.77,r*.67,.0014,len*.15);
 }

 }
 // Split hems follow the respective thigh bones in flexion.
 body(root,deep,[[-.056,0,.12,.176,.126],[.008,0,.12,.194,.128],[.056,0,.111,.199,.119],[.095,0,.11,.186,.099],[.108,0,.109,.153,.081]],.01);
 body(root,cloth,[[-.071,0,.128,.181,.128],[-.052,0,.13,.185,.13],[-.023,0,.131,.19,.126]],.018);
 if(c.region==='knee')points=[V(.076,.119,.534),V(.15,.118,.534),V(.104,.166,.285),V(.063,.135,.392),V(.151,.135,.392)];
 if(c.region==='knee'){for(let j=0;j<5;j++)trackPoint(j,leftLeg[j===2?0:1])}
 pose(0);
 function animate(t,pain=0,talking=false,rr=15){
 if(c.scanner)return;
 let cycle=sin(t*2*Math.PI*rr/60),blink=Math.max(0,cos(t*1.82+id))**160;
 // A shorter inspiration, then passive expiration. No motion of probe targets.
 const phase47=(t*rr/60+.109*id+.023*sin(.74*t+id))%1,inhale47=.397+.022*Math.sin(id);
 const u47=phase47<inhale47?phase47/inhale47:1-(phase47-inhale47)/(1-inhale47);
 const thorax47=(2*u47*u47*(3-2*u47)-1)*(.89+.085*Math.sin(.774*t+id));
 chest.scale.y=1+.025*thorax47+.012*pain;
 const lag52=Math.sin(phase47*2*Math.PI-1.22);
 neck.scale.x=size46*(1+.0065*thorax47);
 neck.position.y=.00072*thorax47+.00036*sin(6.4*t+.7*id);
 neck.rotation.z=.004*thorax47+.002*sin(.74*t+id);
 for(let k=0;k<cloth52.count;k++)cloth52.setY(k,abd52[2*k]+abd52[2*k+1]*lag52);
 cloth52.needsUpdate=true;
 chest.scale.x=build*(1+.010*thorax47);
 chest.position.z=-.0024*thorax47-.004*pain;
 for(const [sleeve,dir] of shoulders47){
  sleeve.position.y=.0017*thorax47+.0028*pain;
  sleeve.position.x=dir*.001*thorax47;
  sleeve.position.z=chest.position.z*.71;
 }
 const age46=Math.max(0,t-onset46),phase46=Math.min(1,age46/2.8),pulse46=phase46<1?Math.sin(phase46*Math.PI)**.6:0;
 const chars=c.quote||'Да, доктор.',cursor=Math.max(0,age46*10.5),syllable=chars[Math.floor(cursor)%chars.length];
 const aperture=/[ауоыэяюёие]/i.test(syllable)?.98:/[мбп .,]/i.test(syllable)?.13:.45;
 const weight51=x=>/[ауоыэяюёие]/i.test(x)?.96:/[мбп .,]/i.test(x)?.09:.45;
 const f51=cursor%1,lag51=weight51(chars[(Math.floor(cursor)+chars.length-1)%chars.length]);
 const opening51=lag51+(aperture-lag51)*(.5-.5*Math.cos(f51*Math.PI));
 const speaking=cue46===1?pulse46*(.11+opening51*(.46+.4*Math.sin(cursor*Math.PI)**2)):0;
 const nod46=cue46===2?Math.sin(age46*6.4+.31*sin(3.2*age46))*pulse46*(1.28-.85*phase46):0;
 act46(t,pain,speaking,nod46,cue46===2?pulse46:0);
 if(cue46&&pulse46){head.position.y=.159+.0026*pulse46*Math.sin(age46*3.2)}else head.position.y=.159;head.position.y+=.00115*thorax47;head.rotation.x+=.006*thorax47;
 chest.rotation.z=.007*thorax47+.015*pain+.0035*Math.sin(t*.37+id);chest.position.y=.02+.0018*thorax47+.003*pain;
 }
 let cue46=0,onset46=-99;
 function emote46(which){cue46=which;onset46=performance.now()/1000}
 return {root,points,animate,pose,dispose,emote46,gesture46}
}

// Six left-sided teaching fields. Coordinates [u,v,d] are dimensionless, not clinical measurements.
const fields32=(()=>{
 const L=(name,d,kind='muscle')=>({name,d,kind});
 const cover=d=>[L('Кожа',2,'skin'),L('Подкожная клетчатка',d,'fat')];
 const f=(name,d)=>L(name,d,'fascia');
 const P=(name,kind,r,ry,path)=>({name,kind,r,ry,path});
 // Paths with smooth changes in both transverse position and depth.
 const V=(name,kind,r,ry,u,d,x=0,y=0,b=0)=>P(name,kind,r,ry,[-65,-33,0,33,65].map(v=>{
  let t=v/65;return [u+x*t+b*t*t,v,d+y*t+1.6*t*t]
 }));
 const H=(name,kind,r,ry,v,d,x=0,y=0)=>P(name,kind,r,ry,[-50,-25,0,25,50].map(u=>{
  let t=u/50;return [u,v+x*t-3*t*t,d+y*t+2*t*t]
 }));
 return [
 {name:'Предплечье',desc:'Срединный нерв между поверхностным и глубоким сгибателями пальцев. Сравните две костные тени.',goal:[-9,0,26],
 layers:[...cover(7),f('Фасция предплечья',9),L('Поверхностный сгибатель пальцев',25),f('Межмышечная граница',26),L('Глубокий сгибатель пальцев',46),L('Глубокие ткани',70)],
 parts:[
 V('Срединный нерв','nerve',4.2,2.7,-1,26,7,-5,-2),
 V('Лучевая артерия','artery',3.1,2.9,31,15,6,-4,-2),
 V('Локтевая артерия','artery',3.2,3,-25,22,1,-5),
 V('Локтевой нерв','nerve',3.3,2.7,-34,23,1,-5,1),
 V('Лучевая кость','bone',11,10,24,49,6,-4),
 V('Локтевая кость','bone',10,9,-26,52,5,-1)
 ]},
 {name:'Бедро',desc:'На уровне паховой складки бедренный нерв лежит латеральнее артерии. Вена расположена медиальнее.',goal:[10,0,22],
 layers:[...cover(12),f('Широкая фасция',14),L('Подфасциальная клетчатка',20,'fat'),f('Подвздошная фасция',22),L('Подвздошно-поясничная мышца',55),L('Глубокие ткани',70)],
 parts:[
 V('Бедренный нерв','nerve',7.6,3.3,15,29,6,-1,2),
 V('Бедренная артерия','artery',6.2,6.2,-4,27,-5,2),
 V('Бедренная вена','vein',8.1,5.1,-22,29,-2,6,2),
 V('Бедренная кость','bone',19,10,23,54,3,-2)
 ]},
 {name:'Плечо',desc:'Сухожилие длинной головки бицепса проходит в борозде между бугорками плечевой кости. Сравните срезы при наклоне.',goal:[-8,0,20],
 layers:[...cover(8),f('Дельтовидная фасция',10),L('Дельтовидная мышца',19),f('Глубокая фасциальная граница',20),L('Подлежащие ткани',70)],
 parts:[
 V('Сухожилие длинной головки бицепса','tendon',5.6,3.6,1,26,9,4,-2),
 V('Малый бугорок','bone',11,11,-19,34,9,5,-2),
 V('Большой бугорок','bone',13,12,23,34,9,5,-2),
 V('Плечевая кость','bone',26,10,1,47,9,4,-2),
 V('Головная вена','vein',3.7,2.1,-31,11,3,-2)
 ]},
 {name:'Шея',desc:'Плечевое сплетение в межлестничном промежутке. Сонная артерия и внутренняя яремная вена медиальнее.',goal:[10,0,22],
 layers:[...cover(6),f('Поверхностная фасция',7),L('Грудино-ключично-сосцевидная мышца',15),f('Предпозвоночная фасция',17),L('Лестничные мышцы',51),L('Глубокие ткани',70)],
 parts:[
 V('Плечевое сплетение · C5','nerve',3.3,3.1,18,21,10,-2,1),
 V('Плечевое сплетение · C6','nerve',3.9,3.7,15,30,10,-2,1),
 V('Плечевое сплетение · C7','nerve',4,3.9,12,40,10,-2,1),
 V('Общая сонная артерия','artery',6.4,6.4,-33,28,3,1),
 V('Внутренняя яремная вена','vein',8.1,5.5,-15,21,6,2),
 V('Поперечный отросток','bone',15,7,2,55,-1,0)
 ]},
 {name:'Грудная клетка',desc:'Большая и малая грудные мышцы разделены фасциальной плоскостью. Глубже видны рёбра и плевральная линия.',goal:[0,0,23],
 layers:[...cover(10),f('Грудная фасция',11),L('Большая грудная мышца',21),f('Межгрудная плоскость',23),L('Малая грудная мышца',35),L('Межрёберные мышцы',52),f('Плевральная линия',54),L('За плеврой · условно',70,'fat')],
 parts:[
 V('Грудная ветвь грудоакромиальной артерии','artery',2.4,2.2,-16,23,-13,0),
 V('Латеральный грудной нерв','nerve',1.9,1.7,-23,23,-13,0),
 H('Верхнее ребро в срезе','bone',9,6,-22,44,-10,0),
 H('Нижнее ребро в срезе','bone',9,6,18,44,-10,0)
 ]},
 {name:'Живот',desc:'На боковой брюшной стенке различите три мышечных слоя. Нервные ветви проходят между внутренней косой и поперечной мышцами.',goal:[0,0,37],
 layers:[...cover(10),f('Поверхностная граница',11),L('Наружная косая мышца',21),f('Межмышечная фасция',22),L('Внутренняя косая мышца',35),f('Плоскость TAP',37),L('Поперечная мышца живота',46),f('Поперечная фасция',48),L('Предбрюшинная клетчатка',53,'fat'),f('Брюшина',55),L('За брюшиной · условно',70,'fat')],
 parts:[
 H('Грудобрюшной нерв','nerve',2.1,1.6,-12,37,-16,0),
 H('Сосудистая ветвь','artery',1.9,1.6,-18,37,-16,0),
 H('Соседняя нервная ветвь','nerve',1.9,1.5,27,37,-15,0)
 ]}
 ]
})();

function level32(layer,u,v){return layer.d+.7*Math.sin(.066*u+.03*v)+.55*Math.sin(.066*v-.02*u)}
function sample32(pose,x,d){
 const a=pose.angle*Math.PI/180,b=pose.tilt*Math.PI/180,C=Math.cos(a),S=Math.sin(a),z35=depth35(pose,x,d*Math.cos(b)),k=z35*Math.tan(b);
 return [pose.u+x*C-k*S,pose.v+x*S+k*C,z35]
}
function distance32(part,x,y,z){
 const rr=part.r,rz=part.ry||rr;let best=1e6;
 for(let j=1;j<part.path.length;j++){
 const [a,b,c]=part.path[j-1],[u,v,d]=part.path[j];
 const i=(u-a)/rr,k=(v-b)/rr,l=(d-c)/rz,p=(x-a)/rr,q=(y-b)/rr,r=(z-c)/rz;
 let t=Math.max(0,Math.min(1,(p*i+q*k+r*l)/(i*i+k*k+l*l||1)));
 best=Math.min(best,(p-i*t)**2+(q-k*t)**2+(r-l*t)**2)
 }
 return Math.sqrt(best)
}
function pocket32(f){
 const index=(x,y,z)=>Math.round(x)+55+(Math.round(y)+75)*112+Math.round(z)*17024;
 const slots=new Uint16Array(17024*72),sites=[];
 let visible=0;
 function fluid(x,y,z){
 if(Math.abs(x)>51||Math.abs(y)>66||z<0||z>69)return false;
 const id=slots[index(x,y,z)];return id>0&&id<=visible
 }
 function obstacle(x,y,z){
 if(Math.abs(x)>49||Math.abs(y)>64||z>60||z<0)return 'Край модели';
 for(const a of f.parts)if(distance32(a,x,y,z)<=1.06)return a.name;
 if(f.layers.some(l=>/плевр|брюшин/i.test(l.name)&&level32(l,x,y)<z+1))return 'Глубокая граница';
 return ''
 }
 function check(p){
 if(!p.tip)return 'Отметьте кончик касанием УЗ-среза';
 const [x,z]=p.tip;if(z<5)return 'Слишком близко к поверхности модели';
 for(let i=0;i<=90;i++){let why=obstacle(...sample32(p,-33+(x+33)*i/90,z*i/90));if(why)return why}
 return ''
 }
 function add(p){
 const [a,b,c]=sample32(p,...p.tip).map(Math.round),seen=new Set,queue=[];
 const layer=f.layers.reduce((l,q)=>Math.abs(level32(q,a,b)-c)<Math.abs(level32(l,a,b)-c)?q:l);
 const near=Math.abs(level32(layer,a,b)-c)<4;
 function push(x,y,z){
 const id=index(x,y,z);if(seen.has(id))return;seen.add(id);
 if(z<2||obstacle(x,y,z))return;
 let cost=(x-a)**2+.8*(y-b)**2+(near?10:1.8)*(z-c+level32(layer,a,b)-level32(layer,x,y))**2;
 const item=[cost,x,y,z,id];let i=queue.length;queue.push(item);
 while(i){let parent=(i-1)>>1;if(queue[parent][0]<=cost)break;queue[i]=queue[parent];i=parent}queue[i]=item
 }
 push(a,b,c);
 const target=sites.length+1650;
 while(queue.length&&sites.length<target){
 const [,x,y,z,id]=queue[0],last=queue.pop();
 if(queue.length){let k=0;
 while(2*k+1<queue.length){let j=2*k+1;if(j+1<queue.length&&queue[j+1][0]<queue[j][0])j++;if(queue[j][0]>=last[0])break;queue[k]=queue[j];k=j}queue[k]=last}
 if(!slots[id]){sites.push([x,y,z]);slots[id]=sites.length}
 push(x+1,y,z);push(x-1,y,z);push(x,y+1,z);push(x,y-1,z);push(x,y,z-1);push(x,y,z+1)
 }
 }
 return {fluid,sites,get visible35(){return visible},check,add,show(n){visible=n},reset(){visible=0;sites.length=0;slots.fill(0)}}
}

// Linear array teaching model. Geometry uses dimensionless phantom coordinates.
function sono32(canvas){
 const w=canvas.width=360,h=canvas.height=256,n=w*h,
 g=canvas.getContext('2d',{alpha:false}),image=g.createImageData(w,h),
 kind=new Uint8Array(n),echo=new Float32Array(n),out=new Float32Array(n),
 cells=new Float32Array(65536),types={artery:1,vein:2,nerve:3,bone:4,tendon:5};
 let seed=3621;
 for(let i=0;i<cells.length;i++){seed=(1664525*seed+1013904223)>>>0;cells[i]=seed/2147483648-1}
 const {sin,cos,abs,min,max,floor,exp}=Math;
 function fieldNoise(x,y,z){
  const X=floor(x),Y=floor(y),Z=floor(z),o=X+Y*317+Z*9011,a=x-X,b=y-Y,c=z-Z;
  const p=cells[o&65535]*(1-a)+cells[(o+1)&65535]*a,
  q=cells[(o+317)&65535]*(1-a)+cells[(o+318)&65535]*a,
  r=cells[(o+9011)&65535]*(1-a)+cells[(o+9012)&65535]*a,
  s=cells[(o+9328)&65535]*(1-a)+cells[(o+9329)&65535]*a;
  return (p*(1-b)+q*b)*(1-c)+(r*(1-b)+s*b)*c
 }
 return function draw(field,pose){
  const {u,v,fluid,tip}=pose,depth=pose.depth||50,scale=(pose.gain||100)/100,
  a=pose.angle*Math.PI/180,t=pose.tilt*Math.PI/180,
  ca=cos(a),sa=sin(a),ct=cos(t),st=sin(t),du=-sa*st,dv=ca*st,
  sx=w/66,sy=h/depth;
  kind.fill(0);echo.fill(0);
  // Cull segments against the slice, then rasterize their ellipsoidal cross sections.
  for(const p of field.parts){
   const r=p.r,ry=p.ry||r,k=types[p.kind],m=max(r,ry)*1.03;
   if(!k||r<=0||ry<=0)continue;
   for(let j=1;j<p.path.length;j++){
    const [x,y,z]=p.path[j-1],[x1,y1,z1]=p.path[j];
    const A=(x-u)*ca+(y-v)*sa,B=(x1-u)*ca+(y1-v)*sa;
    const N=(y-v)*ca-(x-u)*sa,M=(y1-v)*ca-(x1-u)*sa;
    if((N*ct-z*st>m&&M*ct-z1*st>m)||(N*ct-z*st< -m&&M*ct-z1*st< -m))continue;
    const C=N*st+z*ct,D=M*st+z1*ct,
    lo=max(0,floor((min(A,B)-m+33)*sx)),hi=min(w,(max(A,B)+m+33)*sx),
    top=max(0,floor((min(C,D)-m)*sy)),bottom=min(h,(max(C,D)+m)*sy),
    dx=(x1-x)/r,dy=(y1-y)/r,dz=(z1-z)/ry,ll=dx*dx+dy*dy+dz*dz||.00001,
    aspect=(dx*du+dy*dv+dz*ct)**2/ll,
    spec=.24+.76*exp(-aspect*(k===5?46:16));
    for(let ix=lo;ix<hi;ix++){
     const mid=(ix+.5)/sx-33,ox=u+ca*mid-x,oy=v+sa*mid-y;
     for(let iy=top;iy<bottom;iy++){
      const d=(iy+.5)/sy,fx=(ox+du*d)/r,fy=(oy+dv*d)/r,fz=(ct*d-z)/ry,
      f=min(1,max(0,(fx*dx+fy*dy+fz*dz)/ll)),rx=fx-f*dx,ry0=fy-f*dy,rz=fz-f*dz,
      rr=rx*rx+ry0*ry0+rz*rz;
      if(rr>1)continue;
      const o=iy*w+ix,wall=abs(rx*du+ry0*dv+rz*ct);
      let value;
      if(k<3)value=rr>.78?(k===1?48:37)+127*wall:5;
      else if(k===4)value=12;
      else if(k===3){
       const dots=sin(rx*11+ry0*10)*cos(rz*11+rx*3);
       value=spec*(rr>.78?173:105+72*dots)
      }else value=spec*(121+52*sin(38*rz+7*ry0));
      // At path joints prefer the inside of the tube, not a spurious end cap.
      if(kind[o]===k&&echo[o]<value)continue;
      kind[o]=k;echo[o]=value
     }
    }
   }
  }
  const layers=field.layers,pleura=layers.find(l=>/плевр/i.test(l.name))?.d??1e5,shift=new Float32Array(10);
  for(let ix=0;ix<w;ix++){
   const x=(ix+.5)/sx-33,ox=u+x*ca,oy=v+x*sa;
   for(let b=0;b<10;b++){
    const b0=b*32/sy;
    shift[b]=level32(layers[0],ox+b0*du,oy+b0*dv)-layers[0].d
   }
   let shade=1,boost=1,prev=0,shadowAt=-1,layer=0;
   for(let iy=0;iy<h;iy++){
    const o=iy*w+ix,d=(iy+.5)/sy,X=ox+d*du,Y=oy+d*dv,Z=d*ct,
    idx=iy>>5,off=shift[idx]+(shift[idx+1]-shift[idx])*(iy%32)/32,R=Z-off;
    while(layer+1<layers.length&&R>layers[layer].d)layer++;
    const layerKind=layers[layer].kind,edge=min(abs(R-layers[layer].d),layer?abs(R-layers[layer-1].d):99);
    const k=kind[o]||((fluid&&fluid(X,Y,Z))?6:0);
    const noise=fieldNoise(X*1.85,Y*1.85,Z*4.62),
    medium=fieldNoise(X*.36,Y*.31,Z*1.06),
    large=fieldNoise(X*.082,Y*.099,Z*.16);
    let intensity=echo[o];
    if(k===4&&shadowAt<0){shadowAt=iy;intensity=256}
    if(shadowAt>=0){
     if(iy-shadowAt<3)intensity=246;
     else shade=.045+.055*abs(large)
    }
    if(k===1||k===2||k===6){
     boost=min(1.54,boost+.062/sy);
     if(k===6)intensity=prev!==6?127:5;
    }else boost=1+(boost-1)*.997;
    if(!k){
     if(layerKind==='skin')intensity=121+43*medium;
     else if(layerKind==='fascia')intensity=121+large*71;
     else if(layerKind==='fat'){
      const septum=max(0,1-abs(fieldNoise(.14*X,.135*Y,.49*R)) *5);
      intensity=36+large*38+medium*28+septum*81
     }else{
      const ridge=max(0,1-abs(fieldNoise(.07*X,.11*Y,.86*R+.102*X+.13*Y+.47*large))*5);
      intensity=38+large*36+medium*25+ridge*(34+44*large)
     }
     if(edge<.35)intensity+=(1-edge/.35)*(122+58*medium+49*large);
     if(prev===6)intensity+=99;
    }
    if(R>pleura+.35){const gap=R-pleura;intensity=7+9*medium+70*max(0,1-abs(gap-3.8*Math.round(gap/3.8))*2)*exp(-gap*.18)}
    if(iy<3)intensity=iy===1?208:84;
    const speck=max(.09,1+noise*1.14+medium*.43);
    out[o]=min(286,max(0,intensity*speck*scale*boost*shade*(.94-.007*Z)))+4+noise*6;
    prev=k
   }
  }
  // Elliptical point-spread kernel, with lower lateral than axial resolution.
  for(let j=0;j<n;j++){
   const v=(j<w||j>=n-w||j%w<2||j%w>w-3)?out[j]:out[j]*.41+(out[j+1]+out[j-1])*.20+(out[j+2]+out[j-2])*.045+(out[j+w]+out[j-w])*.05;
   const i=4*j;image.data[i]=v*.964;image.data[i+1]=v;image.data[i+2]=v*1.038;image.data[i+3]=255
  }
  g.putImageData(image,0,0);
  if(tip){
   const [x,z]=tip,tx=(33+x)*sx,ty=z*sy;
   g.save();g.beginPath();g.moveTo(0,0);g.lineTo(tx,ty);
   g.shadowColor='#efffff';g.shadowBlur=4;g.globalAlpha=.28+.71*cos(Math.atan2(z,x+33))**2;
   g.strokeStyle='white';g.lineWidth=1.5;g.stroke();g.setLineDash([2,5]);g.lineWidth=3;g.stroke();
   g.beginPath();g.arc(tx,ty,2.1,0,Math.PI*2);g.fillStyle='white';g.fill();g.restore()
  }
  g.fillStyle='#081820d9';g.fillRect(4,5,48,17);g.fillStyle='#9cf2da';g.font='bold 11px monospace';g.fillText('● SIM',10,17);
  for(let z=0;z<=depth;z+=5)g.fillRect(w-(z%10?5:10),Math.min(h-1,z*sy),10,1.5)
 }
}

// Simplified left-sided teaching fields. U increases laterally.
// Anatomy references: https://pmc.ncbi.nlm.nih.gov/articles/PMC5516083/
// https://pmc.ncbi.nlm.nih.gov/articles/PMC9402865/
// Coordinates of game targets are dimensionless and fictional.
;(()=>{
 const L=(name,d,kind='muscle')=>({name,d,kind});
 const cover=d=>[L('Кожа',2,'skin'),L('Подкожная клетчатка',d,'fat')];
 const F=(n,d)=>L(n,d,'fascia');
 const track=(name,kind,r,ry,x,z,dx,dz,curve=0)=>({name,kind,r,ry,path:[-65,-48,-32,-16,0,16,32,48,65].map(v=>{
 const t=v/65;return [x+dx*t+curve*t*t,v,z+dz*t+1.1*t*t]
 })});
 fields32.push({
 name:'Локтевой нерв',desc:'Дистальная часть предплечья. Найдите нерв между сухожилием локтевого сгибателя запястья и локтевой артерией. Артерия расположена с лучевой стороны от нерва.',goal:[-12,0,15],
 layers:[...cover(6),F('Фасция предплечья',8),L('Поверхностные сгибатели',15),F('Межмышечная граница',16),L('Глубокий сгибатель пальцев',39),L('Глубокие ткани',70)],
 parts:[
 track('Локтевой нерв','nerve',3.1,2.6,-5,15,2,-4,1),
 track('Локтевая артерия','artery',3,2.9,4,15.5,-.6,-4,1),
 track('Сухожилие локтевого сгибателя запястья','tendon',5.4,3.5,-23,14,3,-3,-1),
 track('Срединный нерв','nerve',4.2,2.6,29,16,-3,-4),
 track('Локтевая кость','bone',11,10,-10,44,4,-4),
 track('Лучевая кость','bone',15,12,38,43,1,-4)
 ]},{
 name:'Приводящий канал',desc:'Переднемедиальная поверхность бедра. Под портняжной мышцей различите мембрану и сосуды. При продольном смещении среза меняется положение подкожного нерва относительно артерии.',goal:[13,0,28],
 layers:[...cover(11),F('Широкая фасция',13),L('Портняжная мышца',23),L('Подпортняжная клетчатка',25,'fat'),F('Вастоаддукторная мембрана',26),L('Клетчатка канала',45,'fat'),L('Приводящие мышцы',70)],
 parts:[
 track('Подкожный нерв','nerve',3.1,2.3,8,32.5,-10,-2,-3),
 track('Бедренная артерия','artery',5.6,5.4,-2,37,-2,3),
 track('Бедренная вена','vein',7.2,4.4,-4,48,-3,3,1),
 track('Бедренная кость','bone',20,14,37,62,-1,-3)
 ]})
})();

// Synthetic B-mode renderer. Tissue codes are sampled in the patient's volume.
// All coefficients are chosen for display contrast, not quantitative acoustics.
// ORGANISM. Qualitative landmarks only. No calibrated anatomical coordinates.
// Forearm: https://pmc.ncbi.nlm.nih.gov/articles/PMC10253229/ (Fig. 21)
// Proximal leg: https://pmc.ncbi.nlm.nih.gov/articles/PMC3478699/ (Fig. 9)
// Contours, control points and target spheres are original educational abstractions.
;(()=>{
 const L=(name,d,kind='muscle')=>({name,d,kind});
 const S=(name,kind,r,ry,x,d,dx=0,dd=0,bow=0)=>({
  name,kind,r,ry,path:[-65,-48,-32,-16,0,16,32,48,65].map(v=>{
   const t=v/65;return [x+dx*t+bow*t*t,v,d+dd*t+1.2*t*t]
  })
 });
 fields32.push({
  name:'Лучевая ветвь',
  desc:'Дистальное предплечье. При движении к кисти поверхностная ветвь лучевого нерва отходит от лучевой артерии и приближается к поверхности между сухожилиями.',
  goal:[-3,0,13],
  layers:[L('Кожа',2,'skin'),L('Подкожная клетчатка',8,'fat'),L('Фасция предплечья',9,'fascia'),L('Межсухожильная клетчатка',19,'fat'),L('Глубокие ткани',70)],
  parts:[
   S('Поверхностная ветвь лучевого нерва','nerve',2.75,2.15,4,13,10,-7,-1),
   S('Лучевая артерия','artery',3.25,3.05,-20,18,-4,-2,2),
   S('Сухожилие плечелучевой мышцы','tendon',5.2,3.5,-6,22,3,-1),
   S('Сухожилие длинного лучевого разгибателя запястья','tendon',5.4,3.8,21,21,2,-6,-1),
   S('Латеральная подкожная вена руки','vein',3.9,2.25,22,6,0,-1,-4),
   S('Лучевая кость','bone',23,16,-7,48,2,-7)
  ]
 },{
  name:'Подкожный нерв',
  desc:'Медиальная поверхность голени ниже колена. Сравните малый нерв и соседнюю большую подкожную вену при изменении нажима. Их взаимное положение вариабельно. В этой модели показана нисходящая ветвь, а не поднадколенниковая.',
  goal:[-8,0,11],
  layers:[L('Кожа',2,'skin'),L('Поверхностная клетчатка',6,'fat'),L('Поверхностная фасция',7,'fascia'),L('Подкожная клетчатка',18,'fat'),L('Фасция голени',19,'fascia'),L('Глубокие ткани',70)],
  parts:[
   S('Подкожный нерв · нисходящая ветвь','nerve',2.6,1.85,-1,11,4,-1,-2),
   S('Большая подкожная вена','vein',5.8,3.9,12,12,-2,-2,3),
   S('Сухожилие портняжной мышцы','tendon',9,2.6,-13,23,11,3),
   S('Сухожилие тонкой мышцы','tendon',5,2,-19,29,9,3),
   S('Большеберцовая кость','bone',32,23,23,49,-7,-4)
  ]
 })
})();

function echo34(canvas){
 const W=canvas.width=360,H=canvas.height=256,w=256,h=192,n=w*h,
 ctx=canvas.getContext('2d',{alpha:false}),img=ctx.createImageData(W,H),
 amplitude=new Float32Array(n),filtered=new Float32Array(n),
 grains=new Float32Array(65536),{abs,min,max,sin,cos,floor,round}=Math;
 let seed=4471;
 for(let i=0;i<65536;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;grains[i]=seed/2147483648-1}
 function noise(x,y){
  let a=floor(x),b=floor(y),i=(a+256*b)&65535;
  x-=a;y-=b;
  return (grains[i]*(1-x)+grains[(i+1)&65535]*x)*(1-y)
        +(grains[(i+256)&65535]*(1-x)+grains[(i+257)&65535]*x)*y
 }
 const reflect=[0,127,42,39,140,0,4,3,111,141,2];
 return function render(labels,angle=0,gain=100,seedX=0,seedZ=0,tip=null,depth=56){
  const theta=angle*Math.PI/180,along=sin(theta),cross=cos(theta),
  anis=.38+.62*cross**4,dz=depth/h;
  for(let x=0;x<w;x++){
   let last=0,shadow=1,boost=1,contact=false;
   const X=(x-128)*66/w+seedX*.46+seedZ*.17;
   for(let y=0,i=x;y<h;y++,i+=w){
    const k=labels[i],d=y*dz,Z=d+seedZ*.16-seedX*.043;
    if(!k){amplitude[i]=0;if(contact)shadow=.02;last=0;continue}
    contact=true;
    const fine=noise(X*2.9,Z*3.64),medium=noise(X*.41,Z*1.02),coarse=noise(X*.145,Z*.33);
    let base=reflect[k],rim=0;
    const liquid=k===6||k===7||k===10;
    if(liquid)boost=min(1.63,boost+.048*dz);
    else boost-=.019*dz*(boost-1);
    if(k!==last){
     rim=(k===5?340:liquid||last===6||last===7||last===10?142:k===4||last===4?92:102);
    }else if(x>0&&labels[i-1]!==k||x<w-1&&labels[i+1]!==k)rim=38;
    if(k===2){
     base+=coarse*24+max(0,1-abs(noise(X*.105,Z*.42+coarse*.35))*6)*92
    }else if(k===3){
     const streak=sin(Z*2.1+.21*X*along+1.36*coarse+.23*medium);
     base+=coarse*23+max(0,streak-.65)*(67+102*abs(along))
    }else if(k===8){
     const a=X*(1-.78*abs(along)),b=Z+.17*coarse;
     const t=round(b/1.28),dist=((a+.74*(t&1))/1.48-round((a+.74*(t&1))/1.48))**2+(b/1.28-t)**2;
     base=(dist<.115?30:149)*(.69+.31*anis)
    }else if(k===9){
     base=(128+54*sin(Z*6.2+.19*X+coarse))*anis
    }
    const speck=max(.08,1+1.06*fine+.54*medium+.31*coarse);
    const intensity=(base*speck+rim*(.94+.45*fine+.25*medium))*shadow*boost*(1-.0068*d);
    amplitude[i]=min(360,max(0,intensity*gain*.01))+3+fine*3;
    if(k===5)shadow=.045;
    last=k
   }
  }
  // Lateral pulse spread, followed by bilinear sampling on the display grid.
  for(let j=0;j<n;j++)filtered[j]=j%w<2||j%w>w-3?amplitude[j]:
   .44*amplitude[j]+.22*(amplitude[j-1]+amplitude[j+1])+.06*(amplitude[j-2]+amplitude[j+2]);
  for(let y=0;y<H;y++){
   const v=y*(h-1)/H,v0=floor(v),fy=v-v0;
   for(let x=0;x<W;x++){
    const u=x*(w-1)/W,u0=floor(u),fx=u-u0,k=v0*w+u0;
    const a=(filtered[k]*(1-fx)+filtered[k+1]*fx)*(1-fy)+(filtered[k+w]*(1-fx)+filtered[k+w+1]*fx)*fy;
    let i=4*(W*y+x);
    img.data[i]=a*.965;img.data[i+1]=a;img.data[i+2]=a*1.032;img.data[i+3]=255
   }
  }
  ctx.putImageData(img,0,0);
  ctx.save();
  if(tip){
   const [u,z]=tip,x=(33+u)*W/66,y=z*H/depth;
   ctx.save();ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,y);
   ctx.strokeStyle='#fff';ctx.shadowColor='#fff';ctx.shadowBlur=3;
   ctx.globalAlpha=.28+.72*cos(Math.atan2(z,33+u))**2;ctx.lineWidth=1.6;ctx.stroke();
   ctx.setLineDash([3,4]);ctx.lineWidth=3;ctx.stroke();ctx.restore();
   ctx.beginPath();ctx.arc(x,y,2.3,0,Math.PI*2);ctx.fillStyle='white';ctx.fill()
  }
  ctx.fillStyle='#061820e0';ctx.fillRect(5,5,51,17);ctx.fillStyle='#96f9dd';ctx.font='bold 11px monospace';ctx.fillText('● SIM',11,17);
  for(let z=0;z<=depth;z+=5)ctx.fillRect(W-(z%10?5:10),min(H-1,z*H/depth),10,1.5);
  ctx.restore()
 }
}

// Schematic centerlines; dimensions in thousandths of the scanner world unit.
// +X patient's left, +Y anterior, +Z caudal. Rest pose of patient33.
function skeleton34(){
 const a=[];let side=1;
 function add(kind,r,...points){a.push({kind,r:r*.001,path:points.map(([x,y,z])=>[x*side*.001,y*.001,z*.001])})}
 const bone=(r,...p)=>add(5,r,...p),nerve=(...p)=>add(8,4,...p),ten=(...p)=>add(9,4,...p);
 // Cranial vault and base. Circumferential arcs leave the interior hollow.
 for(let j=-6;j<=6;j++){
  let t=j*Math.PI/14,f=Math.cos(t);
  bone(8,...Array.from({length:25},(_,k)=>[67*f*Math.sin(k*Math.PI/12),159+80*f*Math.cos(k*Math.PI/12),-766+86*Math.sin(t)]))
 }
 bone(15,[0,118,-698],[0,104,-626],[0,108,-534],[0,69,-359],[0,77,-242],[0,106,-103],[0,76,23],[0,64,95]);
 for(let i=0;i<24;i++){
  const z=-649+29*i,y=102-32*Math.exp(-((z+350)**2)/17500);
  bone(10,[-19,y,z],[0,y-19,z],[19,y,z])
 }
 bone(13,[0,186,-486],[0,223,-372],[0,222,-303]);
 add(6,11,[13,163,-354],[13,165,-420],[29,126,-457],[19,109,-389],[13,110,-272],[9,135,-118],[0,118,0]);
 add(7,12,[-33,134,-430],[-28,135,-338],[-22,114,-254],[-19,135,-119],[-8,118,0]);
 for(side of [-1,1]){
  bone(10,[60,155,-746],[55,160,-686],[28,204,-657],[0,218,-653]);
  bone(8,[12,220,-749],[47,217,-747],[60,180,-728],[30,207,-700],[0,207,-696]);
  bone(10,[8,185,-486],[70,193,-476],[139,169,-495],[198,151,-490]);
  bone(12,[192,120,-469],[134,58,-476],[57,61,-446],[102,48,-333],[192,120,-469]);
  for(let j=0;j<12;j++){
   let z=-493+20*j,w=85+57*Math.sin(Math.PI*(j+1)/14),h=47+42*Math.sin(Math.PI*(j+1)/14);
   const n=j<10?16:j===10?10:8;
   bone(5.8,...Array.from({length:n+1},(_,k)=>{
    let t=k*Math.PI/16;
    return [14+(w-14)*Math.sin(t),136-h*Math.cos(t),z+30*Math.sin(t*.8)+(j>=7?-(j-6)*14*(k/16)**4:0)]
   }))
  }
  // Shoulder girdle and both forearm bones
  bone(22,[196,119,-475],[222,118,-447]);
  bone(13,[209,118,-467],[283,87,-373],[367,61,-188],[379,58,-175]);
  bone(16,[360,58,-187],[394,58,-180]);
  bone(8,[371,44,-191],[376,52,-152],[412,43,-48],[453,35,97]);
  bone(9,[398,63,-165],[413,58,-123],[443,45,-39],[476,37,96]);
  bone(10,[451,36,108],[486,36,108]);
  for(const [x,z,l,t] of [[-34,65,59,-.13],[-12,77,72,-.04],[10,80,81,.036],[31,73,73,.126],[33,34,69,.7]]){
   const m=469+x,n=108+z,p=[m,38,n],q=[m+Math.sin(t)*l*.88,46,n+Math.cos(t)*l*.88];
   bone(4.6,[469+.42*x,36,118],p,q);
   ten([469+.34*x,46,108],[m,47,n],[m+.49*l*Math.sin(t),47,n+.49*l*Math.cos(t)])
  }
  // Pelvic ring, femur, tibia, fibula and foot
  bone(19,[0,73,48],[82,70,-12],[137,114,10],[94,97,82],[61,75,131],[0,147,128],[94,97,82]);
  bone(22,[84,99,86],[125,103,122]);
  bone(15,[125,103,122],[106,99,267],[106,76,386]);
  bone(20,[86,78,385],[125,78,385]);
  bone(14,[107,128,382],[107,127,401]);
  bone(18,[85,78,423],[125,78,423]);
  bone(13,[106,79,420],[103,78,524],[110,47,756]);
  bone(7,[145,69,437],[141,52,571],[135,43,770]);
  bone(16,[119,45,762],[121,37,826],[130,85,811]);
  ten([106,130,337],[107,135,401],[105,114,459]);
  ten([113,18,604],[117,20,745],[119,15,819]);
  for(let j=0;j<5;j++){
   let x=[-33,-11,6,22,37][j],l=[47,50,46,38,30][j];
   bone(5,[132+.4*x,88,811],[139+x,165,829],[139+x,170+l-.65*j*j,826])
  }
  // Paired cervical and limb tracts. Vascular and neural courses are schematic.
  for(let kind of [6,7]){
   let d=kind===7?-12:0,k=kind===7?10:0;
   const vessel=(r,...p)=>add(kind,r,...p);
   vessel(6,[kind===7?-33*side:29*side,130,-430],[47+k,144,-497],[30+k,148,-585],[35+k,151,-652],[42+k,161,-712]);
   vessel(6,[47+k,144,-497],[139,142+d,-470],[197,127+d,-417],[264,115+d,-341],[346,94+d,-207],[375,90+d,-160]);
   for(let b of [-1,1])vessel(3.5,[375,90+d,-160],[410+b*18,74+d/2,-84],[445+b*17,62+d/2,30],[467+b*17,49+d/2,108],[471,46+d/2,155]);
   vessel(7,[kind===7?-8*side:0,118,0],[53+d,128,52],[78+d,155,131],[78+d,146,217],[73+d,114,276],[77+d,73,335],[103,49+d,394],[110,46+d,467]);
   vessel(4,[110,46+d,467],[93,49+d,562],[98,36+d,679],[99,40+d,766],[108,115+d,827]);
   vessel(4,[110,46+d,467],[122,99+d,535],[120,70+d,740],[126,116+d,789],[137,167+d,812]);
  }
  for(let j=0;j<4;j++)nerve([11,111,-590+j*18],[43,148,-577+j*10],[97,147,-511+j*5],[178,134,-449]);
  nerve([178,134,-449],[268,108,-350],[351,83,-193],[395,71,-120],[427,67,-35],[454,60,28],[464,51,104],[484,49,155]);
  nerve([178,134,-449],[261,91,-340],[348,51,-191],[368,53,-158],[405,69,-60],[450,51,99],[443,49,149]);
  nerve([178,134,-449],[282,60,-348],[353,66,-258],[397,82,-169],[448,56,-28],[479,44,98]);
  nerve([12,106,-99],[60,114,12],[93,159,141],[94,150,222],[84,125,276],[65,97,346],[62,91,401],[78,83,506],[98,55,735]);
  add(8,7,[16,82,8],[57,69,97],[102,43,151],[113,47,277],[108,53,358],[108,45,393]);
  nerve([108,45,393],[107,38,473],[108,36,579],[104,30,751],[110,101,835]);
  nerve([108,45,393],[144,52,421],[151,73,462],[139,84,553],[130,65,737]);
 }
 for(const tract of a)for(const pt of tract.path){
 const side=Math.sign(pt[0]),x=Math.abs(pt[0]);
 if(x>.2&&pt[2]<.33){
   const [u,v]=armMap50(x,pt[2]);pt[0]=side*u;pt[2]=v;
 }else if(pt[2]>.776&&pt[1]>.06){
   const h=pt[1]-.06;pt[0]+=side*h*.37;pt[1]-=h*.19;pt[2]+=h*.56;
 }
 }
 return a
}

// Hybrid patient volume. Surface envelope from triangles, sparse tissue columns,
// higher-resolution inserts in the same coordinate frame as the needle.
let cache34;
function anatomy34(c,root){
 if(cache34?.id===c.id)return cache34;
 const T=THREE,step=400,W=512,H=800,N=W*H,hi=new Float32Array(N).fill(-1),lo=new Float32Array(N).fill(1);
 let model;if(!root){model=patient31(T,{...c,scanner:true});root=model.root}
 root.updateMatrixWorld(true);
 const A=new T.Vector3(),B=A.clone(),C=A.clone();
 root.traverse(o=>{
 if(!o.isMesh||!o.userData.body32)return;
 const geo=o.geometry,idx=geo.index,attr=geo.attributes.position;
 function read(v,i){v.fromBufferAttribute(attr,idx?idx.getX(i):i).applyMatrix4(o.matrixWorld);v.x=v.x*step+256;v.z=v.z*step+400}
 for(let i=0;i<(idx||attr).count;i+=3){
 read(A,i);read(B,i+1);read(C,i+2);
 const u=B.x-A.x,v=B.z-A.z,h=C.x-A.x,k=C.z-A.z,D=u*k-v*h;if(Math.abs(D)<1e-8)continue;
 const x0=Math.ceil(Math.min(A.x,B.x,C.x)),x1=Math.max(A.x,B.x,C.x),z0=Math.ceil(Math.min(A.z,B.z,C.z)),z1=Math.max(A.z,B.z,C.z);
 for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
 const a=((x-A.x)*k-(z-A.z)*h)/D,b=((z-A.z)*u-(x-A.x)*v)/D;
 if(a<0||b<0||a+b>1)continue;
 let y=A.y+a*(B.y-A.y)+b*(C.y-A.y),j=z*W+x;hi[j]=Math.max(y,hi[j]);lo[j]=Math.min(y,lo[j])
 }
 }
 });
 model?.dispose();
 const index=(x,z)=>(Math.round(step*z)+400)*W+256+Math.round(x*step);
 const cols=new Array(N),paths=skeleton34();
 for(let j=0;j<N;j++)if(hi[j]>lo[j]){
 const count=1+Math.ceil((hi[j]-lo[j])*step),a=cols[j]=new Uint8Array(count),fat=3+Math.round(1.3*Math.sin(j%W*.08+Math.floor(j/W)*.036));
 for(let y=0;y<count;y++){let d=Math.min(y,count-y-1);a[y]=d===0?1:d<fat?2:d===fat||d===fat+11?4:3}
 }
 const code={nerve:8,artery:6,vein:7,tendon:9,bone:5,skin:1,fat:2,muscle:3,fascia:4};
 function sweep(path,r,fn){
 for(let j=1;j<path.length;j++){const a=path[j-1],b=path[j],n=Math.ceil(Math.hypot(...a.map((v,i)=>b[i]-v))/r*2)||1;
 for(let k=0;k<=n;k++)fn(...a.map((v,i)=>v+(b[i]-v)*k/n))}
 }
 for(const {path,kind,r} of paths)sweep(path,r,(x,y,z)=>{
 let q=r*step;
 for(let a=-Math.ceil(q);a<=q;a++)for(let b=-Math.ceil(q);b<=q;b++){
 const t=q*q-a*a-b*b;if(t<0)continue;
 const j=index(x,z)+a+b*W,col=cols[j];if(!col)continue;
 let d=(hi[j]-y)*step,l=Math.sqrt(t);
 col.fill(kind,Math.max(1,Math.round(d-l)),Math.max(1,Math.round(d+l)+1))
 }
 });
 const tiles=geo33.map(([x,z,m,a],i)=>{
 const f=fields32[i],data=new Uint8Array(105*135*71);
 for(const part of f.parts){
 const r=part.r,h=part.ry||r;
 sweep(part.path,Math.min(r,h),(u,v,d)=>{
 for(let y=Math.max(-67,Math.ceil(v-r));y<=Math.min(67,v+r);y++)for(let k=Math.max(-52,Math.ceil(u-r));k<=Math.min(52,u+r);k++){
 let t=1-((k-u)**2+(y-v)**2)/(r*r);if(t<0)continue;
 let off=((y+67)*105+k+52)*71,l=Math.sqrt(t)*h;
 data.fill(code[part.kind],off+Math.max(0,Math.ceil(d-l)),off+Math.min(71,Math.floor(d+l)+1))
 }
 })
 }
 return {x,z,m,a,i,data,f,cs:Math.cos(a),sn:Math.sin(a)}
 });
 function tissue(x,z,y,pockets){
 const j=index(x,z),col=cols[j];if(!col||y>hi[j]+.0001||y<lo[j])return 0;
 const depth=hi[j]-y;
 let best=null,min=Infinity,U,V,D;
 for(const t of tiles){
 const dx=Math.abs(x)-t.x,dz=z-t.z;
 if(Math.abs(dx)>.08||Math.abs(dz)>.08||depth>70*t.m)continue;
 let u=(dx*t.cs-dz*t.sn)/t.m,v=(dx*t.sn+dz*t.cs)/t.m;
 if(Math.abs(u)>52||Math.abs(v)>67)continue;
 let q=dx*dx+dz*dz;
 if(q<min){min=q;best=t;U=u;V=v;D=depth/t.m}
 }
 if(best){
 const label=best.data[((Math.round(V)+67)*105+Math.round(U)+52)*71+Math.round(D)];
 if(label)return label;
 if(x>0&&pockets[best.i]?.pocket?.fluid(U,V,D))return 10;
 for(const layer of best.f.layers)if(D<level32(layer,U,V))return code[layer.kind]||3
 }
 return col[Math.round(depth*step)]||0
 }
 return cache34={id:c.id,hi,lo,cols,tiles,paths,tissue,index}
}
// All distances and loading parameters below are pedagogical, dimensionless.
// Material coordinates remain fixed for anatomy, obstacles and the injected pocket.
function pulse35(p){
 const f=((p.time||0)*(p.hr||72)/60)%1;
 return Math.exp(-(((f-.18)/.093)**2))+.18*Math.exp(-(((f-.41)/.084)**2))
}
function force35(p,x){
 const q=x/36;
 return Math.max(0,Math.min(1,(p.pressure||0)*.01))/(1+.34*q*q*q*q)
}
function sink35(p,x){return 12*force35(p,x)}
function respiration35(p){
 const n=p.zone35;
 const a=n===4?3.8:n===5?4.4:n===3?.95:n===2?.72:n==null?(p.respWeight35||0)*4:.15;
 return a*Math.sin((p.time||0)*(p.rr||15)*Math.PI/30)
}
// Monotonic compression model. Skin has maximum displacement, diminishing
// with depth. The quadratic inverse converts displayed depth back to material.
function screen35(p,x,d){
 return d-(sink35(p,x)-respiration35(p))*d/(24+d)
}
function invert35(q,y){const a=24-q-y;return .5*(Math.sqrt(a*a+96*y)-a)}
function depth35(p,x,y){return invert35(sink35(p,x)-respiration35(p),y)}
function lumen35(p,kind,x){
 const f=force35(p,x);
 if(kind==='artery'||kind===6)return (.94+.19*pulse35(p))*(1-.13*f);
 if(kind==='vein'||kind===7)return Math.max(.025,1-1.34*f**1.2)*(1+.055*Math.sin((p.time||0)*(p.rr||15)*Math.PI/30));
 return 1
}
// Diameter response is a slice approximation. Keep the undisturbed vessel as
// a protected structure even when its lumen is nearly absent in the image.
function vessel35(labels,p){
 for(let x=0;x<256;x++){
 const u=((x+.5)/256-.5)*66;
 for(let y=0;y<192;y++){
 const k=labels[256*y+x];if(k!==6&&k!==7)continue;
 const first=y;
 while(y<191&&labels[256*(y+1)+x]===k)y++;
 const end=y,mid=(first+end)/2,r=(end-first+1)*.5*lumen35(p,k,u);
 for(let j=Math.max(0,Math.min(first,Math.ceil(mid-r)));j<=Math.min(191,Math.max(end,Math.floor(mid+r)));j++){
 const i=j*256+x,old=labels[i];
 if(old===k||old===3||old===2)labels[i]=Math.abs(j-mid)<r?k:3
 }
 y=Math.max(y,Math.floor(mid+r))
 }
 }
}
function scanner34(canvas,vol,bags){
 const paint=echo34(canvas),labels=new Uint8Array(256*192),base=new Uint8Array(256*260),q=new Float32Array(256);
 let previous='';
 return function(x,z,rear,p){
 let m=.001,phi=0,total=0,closest=Infinity,zone;
 if(!rear)for(const t of vol.tiles){
 const distance=Math.hypot(x-t.x,z-t.z)/t.m,w=Math.max(0,Math.min(1,(63-distance)/26));
 if(distance<closest){closest=distance;zone=t.i}
 m+=(t.m-.001)*w;phi+=t.a*w;total+=w
 }
 if(total>1){m=.001+(m-.001)/total;phi/=total}
 const output=p;
 if(p.zone35==null)p={...p,zone35:closest<37?zone:undefined,respWeight35:Math.max(0,Math.min(1,(.22-Math.abs(x))/.07,(z+.58)/.13,(.065-z)/.18))};
 const a=p.angle*Math.PI/180-phi,ca=Math.cos(a),sa=Math.sin(a),tilt=p.tilt*Math.PI/180,ct=Math.cos(tilt),st=Math.sin(tilt);
 // Reuse the static material slice across heartbeats, pressure, breathing and gain.
 // Rebuild while fluid grows, since pocket.show changes its visible extent.
 const pockets=Object.values(bags).map(b=>b?.pocket);
 const key=[x,z,rear,p.angle,p.tilt,p.depth,...pockets.map(b=>b?.visible35)].join('/');
 const fluid=pockets.some(b=>b?.sites?.length&&b.visible35==null);
 if(key!==previous||fluid){
 previous=fluid?'':key;
 for(let row=0;row<260;row++){
 const d=(row+.5)*p.depth/192*m;
 for(let col=0;col<256;col++){
 let u=((col+.5)/256-.5)*66*m,v=st*d;
 const X=x+(rear?-1:1)*(u*ca-v*sa),Z=z+u*sa+v*ca,j=vol.index(X,Z);
 const Y=rear?vol.lo[j]+ct*d:vol.hi[j]-ct*d;
 base[row*256+col]=vol.tissue(X,Z,Y,bags)
 }
 }
 }
 const breath=respiration35(p),step=p.depth*ct/192;
 for(let col=0;col<256;col++)q[col]=sink35(p,((col+.5)/256-.5)*66)-breath;
 for(let row=0;row<192;row++){
 const y=(row+.5)*step;
 for(let col=0;col<256;col++){
 const i=Math.min(259,Math.floor(invert35(q[col],y)/step));
 labels[row*256+col]=base[i*256+col]
 }
 }
 vessel35(labels,p);
 paint(labels,p.angle,p.gain,Math.round(x*1000),Math.round(z*1000),p.tip,p.depth);
 if(p.doppler&&!canvas.mapped){doppler35(canvas,labels,p);output.flow35=p.flow35}else output.flow35=null;
 if(canvas.mapped){
 const ctx=canvas.getContext('2d'),img=ctx.getImageData(0,0,360,256),px=img.data,colors=palette34.map(s=>parseInt(s.slice(1),16));
 for(let y=0;y<256;y++)for(let x=0;x<360;x++){
 if(y<24&&x<58)continue;
 const i=(y*360+x)*4,k=labels[Math.floor(y*191/256)*256+Math.floor(x*255/360)],color=colors[k],t=k>4?.76:.46;
 for(let j=0;j<3;j++)px[i+j]=px[i+j]*(1-t)+t*((color>>(16-j*8))&255)
 }
 ctx.putImageData(img,0,0)
 }
 return a
 }
}
function transparent34(T,stage,vol){
 const group=new T.Group();stage.add(group);
 const colors=[0,0,0,0,0,0xffebcb,0xfd584e,0x409ffe,0xffcf46,0x9ef3e4];
 const mats=colors.map(color=>new T.MeshStandardMaterial({color,roughness:.65}));
 for(const {path,kind,r} of vol.paths){
 const curve=new T.CatmullRomCurve3(path.map(v=>new T.Vector3(...v)));
 group.add(new T.Mesh(new T.TubeGeometry(curve,Math.max(6,path.length*3),r,8,false),mats[kind]))
 }
 group.visible=false;return group
}
function mapKey34(p,scan,queue){
 const key=document.createElement('div');key.className='key34';key.hidden=true;
 const legend=['Воздух','Кожа','Клетчатка','Мышца','Фасция','Кость','Артерия','Вена','Нерв','Сухожилие','Раствор'];
 key.innerHTML=legend.slice(1).map((v,i)=>'<span style="color:'+palette34[i+1]+'">● '+v+'</span>').join('　');
 const b=btn25('Показать ткани',()=>{key.hidden=!key.hidden;scan.mapped=!key.hidden;b.textContent=key.hidden?'Показать ткани':'Вернуть B-режим';queue()});
 b.id='map34';p.append(b,key)
}
const palette34=['#020a11','#eab08c','#f9c375','#c96059','#c3e6ee','#fff4dc','#ff344c','#538aff','#fff030','#9de4b0','#19e4d8'];

// Educational color-flow imaging. Positive estimates point toward the probe.
// Arterial and venous centerlines are approximated as +V and -V respectively.
// TAP branch (zone 5) follows U. No calibrated velocities, real acquisition data or spectral interpretation.
const dopplerBuffers35=new WeakMap();
function doppler35(canvas,labels,p){
 const stats=p.flow35={artery:0,vein:0,alias:0,projection:0};
 if(!p.doppler)return 0;
 const W=256,H=192,N=W*H,{abs,sin,cos,min,max,floor,round}=Math,deg=Math.PI/180;
 const t=p.time||0,a=(p.angle||0)*deg,b=(p.tilt||0)*deg,e=(p.steer||0)*deg;
 // Beam axis = depth-axis*cos(steer) + lateral-axis*sin(steer).
 const proj=stats.projection=p.zone35===5?cos(a)*sin(e)-sin(a)*sin(b)*cos(e):cos(e)*cos(a)*sin(b)+sin(e)*sin(a);
 const pressure=min(1,max(0,(p.pressure||0)/100)),gain=min(1,max(0,(p.colorGain??62)/100));
 const prf=max(1,min(5,p.prf||3)),nyquist=.12*prf;
 const pulse=pulse35(p);
 const art=-(.32+.87*pulse)*(1-.22*pressure*pressure)*proj;
 const vein=(.20+.042*sin(1.4*t)+.013*pulse)*max(0,1-pressure**2*1.35)*proj;
 const wall=.003+.016*(1-gain)**2;
 let mem=dopplerBuffers35.get(canvas);
 if(!mem){
  const aux=document.createElement('canvas');aux.width=W;aux.height=H;
  const context=aux.getContext('2d'),img=context.createImageData(W,H);
  mem={aux,context,img,left:new Uint16Array(N),right:new Uint16Array(N)};
  dopplerBuffers35.set(canvas,mem)
 }
 const {aux,context,img,left,right}=mem,data=img.data;
 data.fill(0);
 if(gain>0&&abs(proj)>.001){
  // Chord lengths estimate a smooth near-wall falloff for both transverse
  // lumens and long-axis vessel segments. Bone interrupts propagation.
  for(let y=0;y<H;y++){
   let start=y*W,x=0;
   while(x<W){
    let i=start+x,k=labels[i];
    if(k!==6&&k!==7){x++;continue}
    let j=x;
    while(x<W&&labels[start+x]===k)x++;
    for(let l=j;l<x;l++){left[start+l]=l-j;right[start+l]=x-1-l}
   }
  }
  for(let x=0;x<W;x++){
   let y=0;
   while(y<H){
    let i=y*W+x,k=labels[i];
    if(k===5)break;
    if(k!==6&&k!==7){y++;continue}
    let start=y;
    while(y<H&&labels[y*W+x]===k)y++;
    for(let l=start;l<y;l++){
     i=l*W+x;
     const L=left[i]+.32,R=right[i]+.32,U=l-start+.32,D=y-1-l+.32;
     const border=min(L,R,U,D),shape=min(4*L*R/((L+R)**2),4*U*D/((U+D)**2));
     const adv=(k===6?1:-1)*t;
     const ripple=sin(.26*x+.31*l-adv*7)*cos(.17*x-.21*l-adv*4)+.44*sin(.45*l+.58*x-adv*5);
     const raw=(k===6?art:vein)*(.19+.81*shape)*(1+.094*ripple);
     if(abs(raw)<=wall)continue;
     const v=raw/nyquist,fold=v-2*floor((v+1)/2),s=abs(fold);
     const strength=min(1,(abs(raw)-wall)*62)*min(1,border*.86)*min(1,gain*1.9);
     const alpha=round(238*strength*(.96+.025*ripple));
     if(alpha<12)continue;
     if(alpha>55){if(k===6)stats.artery++;else stats.vein++;if(abs(v)>1)stats.alias++}
     const offset=i*4,low=min(1,Math.sqrt(s)*1.48),hot=max(0,(s-.18)/.82);
     const br=.85+.19*gain+.055*ripple;
     data[offset]=(fold>0?126+130*low:12+46*hot)*br;
     data[offset+1]=(fold>0?12+193*hot:33+194*low*.52+70*hot)*br;
     data[offset+2]=(fold>0?20+19*hot:126+133*low)*br;
     data[offset+3]=alpha
    }
   }
  }
 }
 const ctx=canvas.getContext('2d');ctx.save();ctx.imageSmoothingEnabled=true;
 context.putImageData(img,0,0);ctx.drawImage(aux,0,0,canvas.width,canvas.height);
 // Keep the scale separate from the image; decorators are excluded from counts.
 ctx.fillStyle='#03111ded';ctx.fillRect(59,5,249,17);
 const g=ctx.createLinearGradient(106,0,227,0);
 for(const [k,col] of [[0,'#38dcff'],[.27,'#085af6'],[.49,'#061747'],[.5,'#02060a'],[.51,'#520512'],[.74,'#ff2113'],[1,'#ffce29']])g.addColorStop(k,col);
 ctx.fillStyle=g;ctx.fillRect(106,10,121,7);
 ctx.fillStyle='#a6d5fa';ctx.font='bold 10px monospace';ctx.fillText('ЦДК  ОТ',61,17);
 ctx.fillStyle='#ffbe9e';ctx.fillText('К',232,17);
 ctx.fillStyle='#d4ecea';ctx.fillText('PRF '+prf,254,17);
 ctx.restore();return stats.artery+stats.vein
}

function start35(){
 lab32(1,cases30[3],room30,{mission:true,pose:{tilt:12,doppler:true},bag:{count:0}})
}
function init35(q,c){
 const initial={hr:72+(c.id%6)*2,time:0,pressure:0,steer:20,colorGain:62,prf:3,doppler:false,freeze:false};
 for(const k in initial)q[k]??=initial[k]
}
function carry35(q){
 const o={};for(const k of ['hr','time','pressure','steer','colorGain','prf','doppler','freeze'])o[k]=q[k];return o
}
function live35(p,q,scan,queue,bag,mission,locked,tiltChange){
 const head=document.createElement('div');head.className='live35';
 p.insertBefore(head,scan);
 const color=btn25('ЦДК',()=>{if(locked())return;if(q.tip)q.tip=null;q.doppler=scan.mapped?true:!q.doppler;
 if(q.doppler&&scan.mapped)p.querySelector('#map34').click();
 if(q.doppler&&!q.tilt&&!q.angle){q.tilt=12;q.tip=null;tiltChange(12)}
 refresh();queue()});color.id='color35';
 const stop=btn25('',()=>{if(locked())return;if(q.tip){q.tip=null;q.freeze=false}else q.freeze=!q.freeze;refresh();queue()});stop.id='freeze35';
 const monitor=document.createElement('span');monitor.className='beat35';
 head.append(color,monitor,stop);
 const foot=document.createElement('div');foot.className='bar35';scan.after(foot);
 const pressure=slider26(foot,'Нажим',0,100,q.pressure,v=>{
 if(locked()){pressure.value=q.pressure;pressure.nextElementSibling.textContent=q.pressure;return}
 q.pressure=v;q.tip=null;queue()
 });pressure.id='pressure35';
 const settings=document.createElement('details');settings.className='tune35';
 settings.innerHTML='<summary>Параметры ЦДК и подсказки</summary>';
 p.append(settings);
 for(const [name,k,min,max] of [['Шкала SIM','prf',1,5],['Усиление','colorGain',0,100],['Отклонение °','steer',-35,35]])slider26(settings,name,min,max,q[k],v=>{q[k]=v;queue()});
 add25(settings,'<p>Красный показывает движение к датчику, синий — от него в пределах шкалы. Цвет не определяет тип сосуда. При превышении шкалы возможна смена цвета. На поперечном срезе при включении ЦДК нулевой наклон меняется на 12°. Установите его обратно в 0° для сравнения. Слабый или отсутствующий сигнал сам по себе не доказывает отсутствие кровотока.</p><p>Нажим и шкала условны. Стоп фиксирует фазу движений. Касание среза в задании выключает ЦДК, фиксирует фазу и ставит кончик. Чтобы продолжить движение, уберите иглу. Разметка тканей временно заменяет цветовой доплер.</p>');
 const guide=document.createElement('div');guide.className='guide35';
 if(bag){foot.append(guide);bag.stage??=0}
 function refresh(){
 color.className=q.doppler&&!scan.mapped?'active35':'';
 color.setAttribute('aria-pressed',String(q.doppler&&!scan.mapped));
 stop.textContent=q.tip?'Убрать иглу':q.freeze?'Пуск':'Стоп';
 monitor.textContent='♥ '+q.hr+'　'+(scan.mapped?'ТКАНИ':q.doppler?'ЦДК':'B')+' · SIM';
 if(!bag)return;
 const f=q.flow35;
 if(!locked()&&!q.tip&&!q.freeze&&q.doppler&&!scan.mapped&&f&&f.artery+f.vein>30){
 if(!bag.stage&&q.pressure<=15&&(!mission||f.vein>30&&f.artery>30))bag.stage=1;
 else if(bag.stage===1&&q.pressure>=65)bag.stage=2;
 else if(bag.stage===2&&q.pressure<=15&&(!mission||f.vein>30&&f.artery>30))bag.stage=3
 }
 const lines=['Включите ЦДК и найдите поток при нажиме ≤ 15','Увеличьте нажим до 65 или выше. Сравните просветы','Верните нажим к 15 или ниже и проверьте поток','Выполните блокаду для щита на один удар'];
 guide.textContent=(mission?'ПУЛЬС':'БОНУС')+'　'+bag.stage+'/3 · '+lines[bag.stage];
 if(bag.stage===3)guide.classList.add('ready35');else guide.classList.remove('ready35')
 }
 let timer,dead=false,t=performance.now();
 function step(){
 if(dead)return;
 const now=performance.now();if(!document.hidden&&!q.freeze&&!q.tip&&!locked()){
 q.time+=Math.min(.25,(now-t)/1000);queue()
 }
 t=now;timer=setTimeout(step,85)
 }
 timer=setTimeout(step,90);
 refresh();
 return {refresh,dispose(){dead=true;clearTimeout(timer)}}
}

function rig32(host,c,idx,field,pose,pocket,move,choose,rotate){
 const T=THREE,V=(...a)=>new T.Vector3(...a),clip=(v,a,b)=>Math.max(a,Math.min(b,v));
 const zones=geo33;
 const [cx,cz,m,phi]=zones[idx],cs=Math.cos(phi),sn=Math.sin(phi);
 let r;try{r=new T.WebGLRenderer({antialias:true,alpha:false})}catch{return null}
 const cv=r.domElement;host.append(cv);r.setPixelRatio(Math.min(devicePixelRatio||1,1.85));
 const body=new T.Scene(),inside=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.005,8);
 const model=patient31(T,{...c,scanner:true});body.add(model.root);model.root.updateMatrixWorld(true);
 for(let s of [body,inside]){
 s.add(new T.HemisphereLight(0xf8faff,0x718993,1.12));
 for(let [x,y,z,int] of [[-2,3,-1,1.55],[2,1,1,.52],[1,.52,-2,.95]]){let l=new T.DirectionalLight(z===-2?0xabedff:0xfff5ee,int);l.position.set(x,y,z);s.add(l)}
 }
 r.autoClear=false;r.setClearColor(0x0c1d2b);
 const ray=new T.Raycaster(),targets=[];
 model.root.traverse(o=>{if(o.isMesh&&o.userData.body32)targets.push(o)});
 function horizontal(u,v){return V(cx+(u*cs+v*sn)*m,0,cz+(v*cs-u*sn)*m)}
 function surface(u,v){
 const v0=horizontal(u,v);v0.y=.45;ray.set(v0,V(0,-1,0));
 return ray.intersectObjects(targets,false)[0]?.point.y
 }
 const center=surface(0,0)||.18,heights=[];
 for(let i=0;i<=16;i++){let a=[];for(let j=0;j<=20;j++){
 let h=surface((i-8)*6.25,(j-10)*6.5);
 a.push(clip(h??center-.021,center-.052,center+.048))
 }heights.push(a)}
 function height(u,v){
 const a=clip(8+u/6.25,0,15.999),b=clip(10+v/6.5,0,19.999),i=a|0,j=b|0;
 let f=k=>heights[k][j]*(1-b+j)+heights[k][j+1]*(b-j);
 return f(i)*(1-a+i)+f(i+1)*(a-i)
 }
 let ca=1,sa=0;
 const push=new Float32Array(80),scale=new Float32Array(80),art=new Float32Array(80),vein=new Float32Array(80);
 function state35(){
 ca=Math.cos(pose.angle*Math.PI/180);sa=Math.sin(pose.angle*Math.PI/180);
 for(let k=0;k<80;k++){
 const x=k-40;
 push[k]=sink35(pose,x)+screen35(pose,x,0);
 scale[k]=respiration35(pose)-push[k];
 art[k]=lumen35(pose,'artery',x)-1;
 vein[k]=lumen35(pose,'vein',x)-1
 }
 }
 function offset35(u,v,d,r=0,kind=0){
 let dx=u-pose.u,dz=v-pose.v,t=dx*ca+dz*sa,h=dz*ca-dx*sa;
 if(Math.abs(t)>=39||Math.abs(h)>=40)return 0;
 const index=Math.round(t)+40,k=Math.max(0,1-h*h/1600),w=k*k*k*Math.min(1,(39-Math.abs(t))*.2);
 let q=push[index]+scale[index]*d/(24+d);
 if(kind)q+=r*(kind===1?art[index]:vein[index])*(1+24*scale[index]/((24+d)*(24+d)));
 return w*q
 }
 function loc(u,v,d=0){let a=horizontal(u,v);a.y=height(u,v)-m*(d+offset35(u,v,d));return a}
 function bind35(o,kind=0,radii=[]){
 const pos=o.geometry.attributes.position;
 const base=new Float32Array(pos.count*5);let last35;
 pos.setUsage(T.DynamicDrawUsage);
 for(let i=0;i<pos.count;i++){
 const X=(pos.getX(i)-cx)/m,Z=(pos.getZ(i)-cz)/m,u=X*cs-Z*sn,v=Z*cs+X*sn,y=pos.getY(i);
 base.set([u,v,(height(u,v)-y)/m,y,radii[i]||0],i*5)
 }
 o.userData.update35=()=>{
 const key=[pose.u,pose.v,pose.angle,pose.pressure,kind?pose.time:Math.round(respiration35(pose)*24)].join('/');
 if(key===last35)return;
 last35=key;
 for(let i=0,j=0;i<pos.count;i++,j+=5)pos.setY(i,base[j+3]-m*offset35(base[j],base[j+1],base[j+2],base[j+4],kind));
 pos.needsUpdate=true;
 if(kind||o===membranes[0])o.geometry.computeVertexNormals()
 }
 }
 const colors={artery:0xe53c3c,vein:0x316fdd,nerve:0xffd457,tendon:0xcce1cb,bone:0xe2dac1,skin:0xdd9667,muscle:0xb14644,fascia:0xc6e2e2,fat:0xe7ae57};
 function mesh(parent,geometry,color,params={}){
 let mat=new T.MeshStandardMaterial({color,roughness:.56,...params});let o=new T.Mesh(geometry,mat);parent.add(o);return o
 }
 function sheet(nx,ny,fn){
 const pt=[],ind=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
 pt.push(fn(i/nx,j/ny));if(i<nx&&j<ny){const k=j*(nx+1)+i;ind.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2)}
 }
 let g=new T.BufferGeometry().setFromPoints(pt);g.setIndex(ind);g.computeVertexNormals();return g
 }
 function texture33(o,nx,kind){
 const colors=[],pos=o.geometry.getAttribute('position');
 for(let i=0;i<pos.count;i++){
 const x=i%(nx+1)/nx,y=Math.floor(i/(nx+1)),w=x*6.283;
 let striation=.94+.055*Math.sin(w*9+y*.33)+.045*Math.cos(w*19-y*.13);
 if(kind==='nerve'||kind==='tendon')striation=.72+.20*Math.sin(w*10+.6*Math.sin(y*.12))+.075*Math.cos(w*21-y*.08);
 if(kind==='muscle'||kind==='fascia')striation=.72+.13*Math.cos(w*28+y*.94+Math.sin(y*.18))+.1*Math.sin(w*41+y*.89);
 if(kind==='fat')striation=.85+.14*Math.sin(w*12+Math.sin(y*.76))*Math.cos(y*1.31);
 const k=striation+.06*Math.sin(i*726.88);
 colors.push(k,k,k)
 }
 o.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));o.material.vertexColors=true
 }
 const membranes=field.layers.map((l,i)=>{
 const o=mesh(inside,sheet(104,80,(a,b)=>{let u=a*100-50,v=b*130-65;return loc(u,v,l.kind==='skin'?-.3:level32(l,u,v))}),colors[l.kind],{side:T.DoubleSide,transparent:true,depthWrite:false});
 texture33(o,104,l.kind);bind35(o);o.renderOrder=2-i;return o
 });
 function line(points,col,width){
 let o=new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:col,linewidth:width}));inside.add(o);return o
 }
 for(let k of [-1,1]){
 line(Array.from({length:21},(_,j)=>loc(k*50,-65+6.5*j,-.5)),0x85dacd);
 line(Array.from({length:21},(_,j)=>loc(j*5-50,k*65,-.5)),0x85dacd)
 }
 const parts=[];
 for(const a of field.parts){
 const radii=[];const shape=sheet(64,(a.path.length-1)*10,(s,t)=>{
 let n=t*(a.path.length-1),j=Math.min(n|0,a.path.length-2),[u,v,d]=a.path[j],b=a.path[j+1],x=b[0]-u,y=b[1]-v,len=Math.hypot(x,y)||1;
 const fold=a.kind==='nerve'?1+.054*Math.cos(8*s*Math.PI*2+Math.sin(11*t)):a.kind==='tendon'?1+.026*Math.cos(16*s*Math.PI*2):1;
 const rad=Math.cos(s*2*Math.PI)*a.r*fold;
 radii.push((a.ry||a.r)*Math.sin(s*2*Math.PI)*fold);
 return loc(u+x*(n-j)+rad*y/len,v+y*(n-j)-rad*x/len,d+(b[2]-d)*(n-j)+radii[radii.length-1])
 });
 const o=mesh(inside,shape,colors[a.kind],{side:T.DoubleSide,roughness:a.kind==="artery"||a.kind==="vein"?.26:.48});texture33(o,64,a.kind);bind35(o,a.kind==="artery"?1:a.kind==="vein"?2:0,radii);parts.push(o)
 }
 const source=new T.Group;inside.add(source);source.scale.setScalar(m);
 function cube(x,y,z,w,h,d,col,more={}){let o=mesh(source,new T.BoxGeometry(w,h,d),col,more);o.position.set(x,y,z);return o}
 cube(0,2.5,0,66,5,11,0x0b2332);
 cube(0,9,0,66,10,12,0xd7e3ea);cube(-27,9,6.3,5,10,1,0x0bba9d,{emissive:0x11a697});
 const grip=mesh(source,new T.CylinderGeometry(10,29,26,24),0xd3dae0);grip.scale.z=.27;grip.position.y=27;
 cube(0,48,0,19,19,10,0x4d6a7b);cube(0,57,0,16,5,9,0x162d40);
 // Probe side armour, indicator strip, acoustic lens, cable and strain relief.
 cube(0,4.6,0,67,1.3,12.5,0x30e9dc,{emissive:0x147e74});
 cube(0,12.2,6.2,41,1.8,.8,0x354f65);
 for(let x of [-24,24])cube(x,9,6.3,1.7,3,.8,0x184153);
 for(let k=0;k<4;k++)cube(0,44+k*3.5,5.1,15,1,.6,0x829fa6);
 const cable=new T.CatmullRomCurve3([V(0,57,0),V(0,69,0),V(9,83,-1),V(49,104,-12),V(140,132,-47)]);
 mesh(source,new T.TubeGeometry(cable,22,3.9,10,false),0x20364a);
 for(let i=0;i<4;i++){let g=mesh(source,new T.CylinderGeometry(6-i*.38,6.5-i*.38,1.9,16),0x53778b);g.position.y=60+i*2.6}
 const beam=mesh(inside,sheet(20,1,()=>V()),0x60fbe4,{transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false,emissive:0x097069});beam.renderOrder=6;beam.frustumCulled=false;
 const wire=line(Array.from({length:22},()=>V()),0xb1ffec);wire.frustumCulled=false;
 const needle=mesh(inside,new T.CylinderGeometry(.86*m,.86*m,1,10),0xf8faff,{emissive:0x6c8791});
 const tip=mesh(inside,new T.SphereGeometry(m*1.65,14,10),0xffae43,{emissive:0xcf5a16});
 const river=new T.InstancedMesh(new T.IcosahedronGeometry(m*.86,0),new T.MeshStandardMaterial({color:0x19dfea,emissive:0x028ba3}),6600);
 river.frustumCulled=false;inside.add(river);river.count=0;
 const pins=zones.map((a,j)=>{let b=btn25(String(j+1),()=>choose(j),'pin32');b.title=fields32[j].name;host.append(b);return b});
 let mode=1,used=0;
 function draw(view,n,turn){
 mode=view;state35();const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.floor(w*r.getPixelRatio())||cv.height!==Math.floor(h*r.getPixelRatio()))r.setSize(w,h,false);
 let unit=mode===0?Math.max(2.06,1.3*h/w):Math.max(m*(mode===1?194:150),m*168*h/w);
 cam.top=unit/2;cam.bottom=-cam.top;cam.left=-unit*w/(2*h);cam.right=-cam.left;
 let to=mode===0?V(0,.12,-.015):loc(0,0,9);
 let a=turn*Math.PI/180;
 cam.position.copy(to).add(V(Math.sin(a)*1.25,1.7,mode?1.05:.26));cam.up.set(0,0,-1);cam.lookAt(to);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 pins.forEach((b,j)=>{b.hidden=mode!==0;if(mode===0){let k=V(zones[j][0],.21,zones[j][1]).project(cam);
 let offset=([0,3,5,6,8].includes(j)?-1:1);
 b.style.left=50+offset*33+'%';b.style.top=[50,50,10,10,30,30,70,70,90,90][j]+'%';
 b.textContent=fields32[j].name;
 const x=w*(.50+.5*k.x)-w*(.50+offset*.33),y=h*(.5-.5*k.y)-h*[.5,.5,.1,.1,.3,.3,.7,.7,.9,.9][j];
 b.style.setProperty('--len',Math.hypot(x,y)+'px');b.style.setProperty('--ang',Math.atan2(y,x)+'rad')}});
 membranes.forEach((o,j)=>{o.visible=mode===1?j===0:j>=mode-2;o.material.opacity=mode===1?.96:j===mode-2?.42:.095});
 let top=mode>2?field.layers[mode-3].d:0;
 parts.forEach((o,k)=>o.visible=mode>1&&field.parts[k].path.some(a=>a[2]+(field.parts[k].ry||field.parts[k].r)>=top));
 for(const mesh of membranes)if(mesh.visible)mesh.userData.update35();
 for(const mesh of parts)if(mesh.visible)mesh.userData.update35();
 const q=(x,d)=>loc(...sample32(pose,x,d)),start=q(-33,0),end=q(33,0),axis=end.clone().sub(start).normalize(),p1=loc(pose.u,pose.v);
 const norm=loc(pose.u,pose.v+1).sub(loc(pose.u,pose.v-1)).cross(loc(pose.u+1,pose.v).sub(loc(pose.u-1,pose.v))).normalize();
 let zz=axis.clone().cross(norm).normalize(),yy=zz.clone().cross(axis).normalize();
 source.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,yy,zz));source.rotateX(-pose.tilt*Math.PI/180);source.position.copy(p1);
 const attr=beam.geometry.attributes.position,wa=wire.geometry.attributes.position;
 for(let j=0;j<42;j++){let d=q(-33+(j%21)*3.3,j<21?0:pose.depth);attr.setXYZ(j,d.x,d.y,d.z);if(j>=21)wa.setXYZ(j-20,d.x,d.y,d.z)}
 wa.setXYZ(0,start.x,start.y,start.z);wa.needsUpdate=attr.needsUpdate=true;beam.geometry.computeVertexNormals();
 needle.visible=tip.visible=!!pose.tip;
 if(pose.tip){const dst=q(...pose.tip);tip.position.copy(dst);needle.position.copy(start).lerp(dst,.5);needle.scale.y=dst.distanceTo(start);needle.quaternion.setFromUnitVectors(V(0,1,0),dst.sub(start).normalize())}
 used=0;const mx=new T.Matrix4();
 while(used<n){const pos=loc(...pocket.sites[used]);river.setMatrixAt(used++,mx.makeTranslation(pos.x,pos.y,pos.z))}
 river.count=n;river.instanceMatrix.needsUpdate=true;
 r.clear();r.render(body,cam);if(mode){r.clearDepth();r.render(inside,cam)}
 }
 let drag=null;
 function track(e){
 const b=cv.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam);
 const hit=ray.intersectObjects(targets,false)[0];
 if(!hit)return;
 const a=(hit.point.x-cx)/m,z=(hit.point.z-cz)/m;
 move(Math.round(a*cs-z*sn),Math.round(z*cs+a*sn))
 }

 const fingers=new Map();let initial=null;
 function twist(){const [a,b]=[...fingers.values()];return Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI}
 cv.onpointerdown=e=>{
 if(!mode){
 let b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=1-(e.clientY-b.top)/b.height*2;
 let list=zones.map(([u,v],i)=>{let q=V(u,.19,v).project(cam);return [Math.hypot((q.x-x)*b.width,(q.y-y)*b.height),i]}).sort((a,b)=>a[0]-b[0]);
 if(list[0][0]<58)choose(list[0][1]);return
 }
 if(fingers.size>=2)return;
 cv.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);
 if(fingers.size===2){drag=[twist(),pose.angle];if(initial)move(...initial)}
 else{initial=[pose.u,pose.v];track(e)}
 };
 cv.onpointermove=e=>{
 if(!fingers.has(e.pointerId))return;fingers.set(e.pointerId,[e.clientX,e.clientY]);
 if(fingers.size===2&&drag)rotate(Math.round(drag[1]+((twist()-drag[0]+540)%360)-180));
 else if(!drag){initial=null;track(e)}
 };
 cv.onlostpointercapture=cv.onpointercancel=cv.onpointerup=e=>{fingers.delete(e.pointerId);if(!fingers.size){drag=null;initial=null}};
  return {draw,dispose(){
 for(let s of [body,inside])s.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
 river.dispose();model.dispose?.();r.dispose();r.forceContextLoss()
 }}
}

// 3.3. Dimensionless regional phantoms, for navigation only.
// x,z are table coordinates. Local +u points laterally on a positive-x limb.
// Each part follows a curved path through the scan; depth and widths are schematic.
function regions33(){return maps33(false)}
function back33(){return maps33(true)}
function maps33(back){
 const result=[];
 function add(x,z,name,fat,planes,...parts){
  const layers=[{name:'Кожа',kind:'skin',d:2},{name:'Подкожная клетчатка',kind:'fat',d:fat},
   {name:'Поверхностная фасция',kind:'fascia',d:fat+1}];
  for(const [n,d,k='muscle'] of planes){
   layers.push({name:n,d,kind:k});
   layers.push({name:'Граница слоя',d:d+1,kind:'fascia'})
  }
  layers.push({name:'Глубокие ткани · условно',kind:'fat',d:75});
  result.push({x,z,field:{name,desc:'Условный срез · '+Array.from(new Set(parts.map(p=>p.name))).join(', ')+'.',layers,parts}})
 }
 function path(kind,name,u,d,r,ry,dx=0,dz=0,arch=2,horizontal=false){
  return {kind,name,r,ry,path:[-1,-.66,-.33,0,.33,.66,1].map(t=>{
   const a=u+dx*t+1.1*t*t,b=t*85,c=d+dz*t+arch*t*t;
   return horizontal?[b,a,c]:[a,b,c]
  })}
 }
 const bone=(...a)=>path('bone',...a),nerve=(...a)=>path('nerve',...a),vein=(...a)=>path('vein',...a),
 tendon=(...a)=>path('tendon',...a),artery=(n,x,d,r,dx=0,dz=0)=>path('artery',n,x,d,r,r,dx,dz);
 const spine=()=>[bone('Остистый отросток',0,30,7,11,0,1,12),...[-1,1].map(s=>bone('Дуга позвонка',s*16,43,17,8,s*4,-2))];
 const ribs=()=>[-1,1].map(s=>bone('Ребро',s*21,40,9,6,12,2,3,true));
 const skull=n=>bone(n,0,30,64,18,1,-2,11);
 if(!back){
  add(0,-.81,'Лоб',5,[['Лобное брюшко затылочно-лобной мышцы',10]],skull('Лобная кость'));
  add(.047,-.702,'Щека',9,[['Жевательная мышца',31]],vein('Лицевая вена',-13,12,3,1.8,9),artery('Лицевая артерия',-24,15,2,14),bone('Ветвь нижней челюсти',4,44,35,11,6,1,9));
  add(0,-.647,'Подбородок',6,[['Подбородочная мышца',16]],bone('Нижняя челюсть',0,36,48,17,0,3,12));
  add(0,-.39,'Грудина',8,[['Поверхностные ткани',14]],bone('Грудина',0,28,24,12,1,-4),...ribs());
  add(0,-.183,'Передняя брюшная стенка',11,[['Прямая мышца живота',33],['Предбрюшинная клетчатка',39,'fat']],artery('Надчревная ветвь',25,31,2,3),vein('Надчревная вена',17,32,2.2,1.6,-3));
  add(0,-.015,'Надлобковая область',14,[['Прямая мышца живота',34]],bone('Лобковая кость',20,50,22,12,-2,-9),bone('Лобковая кость',-20,50,22,12,2,-9));
  add(.14,.055,'Таз · латерально',16,[['Средняя ягодичная мышца',36]],bone('Крыло подвздошной кости',-15,54,49,16,-2,11,7));
  add(.106,.326,'Дистальная часть бедра',11,[['Четырёхглавая мышца',44]],tendon('Сухожилие четырёхглавой мышцы',0,17,16,5,2,-5),bone('Бедренная кость',0,58,26,16,0,-7));
  add(.107,.397,'Колено',7,[['Околосуставные ткани',35,'fat']],bone('Надколенник',0,28,22,14,1,-2,42),bone('Бедренная кость',0,57,42,14,-1,-2));
  add(.11,.483,'Бугристость большеберцовой кости',8,[['Подлежащая клетчатка',26,'fat']],tendon('Связка надколенника',0,14,11,4,1,6),bone('Большеберцовая кость',-11,43,29,22,3,-3));
  add(.114,.604,'Голень',7,[['Передняя большеберцовая мышца',39]],artery('Передняя большеберцовая артерия',12,38,3,2,-6),bone('Большеберцовая кость',-18,32,20,21,1,1),bone('Малоберцовая кость',30,51,10,10,-1,-7));
  add(.119,.745,'Голеностопный сустав',6,[['Ткани сустава',32,'fat']],tendon('Сухожилие передней большеберцовой мышцы',-16,12,6,4,-5),tendon('Сухожилие длинного разгибателя большого пальца',-2,15,4,3,-7),artery('Передняя большеберцовая артерия',9,20,3),bone('Большеберцовая кость',0,46,40,18,0,8));
  add(.17,.89,'Тыл стопы',6,[['Короткий разгибатель пальцев',23]],artery('Тыльная артерия стопы',-13,13,2.2,-4),...[-1,0,1].flatMap(s=>[tendon('Сухожилие разгибателя',s*21,11,3,2,3*s),bone('Плюсневая кость',s*21,34,9,10,3*s,-3)]));
 }else{
  add(0,-.763,'Затылок',6,[['Затылочное брюшко затылочно-лобной мышцы',10]],skull('Затылочная кость'));
  add(0,-.582,'Задняя область шеи',8,[['Трапециевидная мышца',17],['Глубокие мышцы шеи',42]],...spine());
  add(.214,-.46,'Задний отдел плеча',9,[['Дельтовидная мышца',24],['Подостная мышца',35]],tendon('Сухожилие подостной мышцы',7,29,13,4,8),bone('Головка плечевой кости',8,56,30,20));
  add(.112,-.395,'Лопатка',9,[['Трапециевидная мышца',20],['Подостная мышца',34]],bone('Лопатка',3,45,47,10,1,-4,6));
  add(0,-.355,'Грудной отдел позвоночника',8,[['Трапециевидная мышца',19],['Паравертебральные мышцы',44]],...spine());
  add(.115,-.246,'Задняя грудная стенка',10,[['Широчайшая мышца спины',27],['Межрёберные мышцы',45],['Плевральная линия',47,'fascia']],...ribs());
  add(.083,-.12,'Поясница',13,[['Мышца, выпрямляющая позвоночник',40],['Квадратная мышца поясницы',58]],bone('Поперечный отросток',-28,52,22,8,0,4,15));
  add(0,-.118,'Поясничный отдел позвоночника',13,[['Многораздельная мышца',45]],...spine());
  add(0,.063,'Крестец',15,[['Мягкие ткани',24]],bone('Крестец',0,45,52,19,1,4));
  add(.119,.116,'Ягодичная область',18,[['Большая ягодичная мышца',44],['Глубокие мышцы',61]],nerve('Седалищный нерв',-11,49,8,5,6),bone('Большой вертел',32,54,16,13));
  add(.104,.272,'Задняя поверхность бедра',12,[['Мышцы задней группы бедра',39],['Большая приводящая мышца',59]],nerve('Седалищный нерв',4,40,7,5,-6,-4),bone('Бедренная кость',8,68,17,14));
  add(.107,.397,'Подколенная ямка',10,[['Клетчатка',37,'fat'],['Подколенная мышца',48]],nerve('Большеберцовый нерв',7,18,5,4,-4),nerve('Общий малоберцовый нерв',27,16,4,3,14),vein('Подколенная вена',1,28,7,4,-6),artery('Подколенная артерия',-5,39,5,-1),bone('Суставная поверхность',0,62,36,11));
  add(.112,.531,'Икра',11,[['Икроножная мышца',33],['Камбаловидная мышца',55]],vein('Малая подкожная вена',0,8,3,2,4),nerve('Икроножный нерв',10,9,2,1.8,4),artery('Задняя большеберцовая артерия',-12,59,3,-6));
  add(.117,.677,'Задняя поверхность голени',8,[['Камбаловидная мышца',31],['Глубокие сгибатели',56]],tendon('Пяточное сухожилие',1,16,12,5,0,-2),vein('Малая подкожная вена',20,9,3,2,3));
  add(.12,.801,'Пятка',9,[['Жировая клетчатка',29,'fat']],tendon('Пяточное сухожилие',0,17,11,5,0,3),bone('Пяточная кость',0,48,35,20,1,-5));
  add(.165,.892,'Подошва',16,[['Короткий сгибатель пальцев',38]],tendon('Подошвенный апоневроз',-5,20,15,3,5),bone('Пяточная кость',0,60,29,16,2,8));
 }
 const fore=[bone('Лучевая кость',22,back?35:46,12,11,4,-5),bone('Локтевая кость',-22,back?30:44,11,10,-2,-3)];
 add(.322,-.29,back?'Трёхглавая мышца':'Двуглавая мышца',8,back?[['Трёхглавая мышца плеча',42]]:[['Двуглавая мышца плеча',24],['Плечевая мышца',42]],bone('Плечевая кость',0,55,20,16,1,2),...(back?[nerve('Лучевой нерв',17,34,4,3,14,-4)]:[artery('Плечевая артерия',-23,23,4,4),nerve('Срединный нерв',-32,19,4,3,2)]));
 if(back){
  add(.38,-.17,'Локтевой отросток',7,[['Околосуставные ткани',29,'fat']],tendon('Сухожилие трёхглавой мышцы',0,14,10,4,1,6),bone('Локтевой отросток',0,36,17,17,0,-2,9),nerve('Локтевой нерв',-23,18,4,3,2));
  add(.429,-.035,'Разгибатели предплечья',7,[['Поверхностные разгибатели',20],['Глубокие разгибатели',41]],...fore);
 }else{
  add(.38,-.17,'Локтевая ямка',8,[['Плечевая мышца',37]],vein('Промежуточная вена локтя',2,6,4,2,32),artery('Плечевая артерия',-9,20,4,1),nerve('Срединный нерв',-22,22,4,3,2),tendon('Сухожилие бицепса',9,21,6,4,6,10),bone('Плечевая кость',0,58,35,17));
 }
 const strings=(d,r)=>[-2,-1,0,1,2].map(s=>tendon(back?'Сухожилие разгибателя':'Сухожилие сгибателя',s*r,d+Math.abs(s),3.7,2.7,s*2,1));
 add(.461,.073,back?'Запястье · тыл':'Запястье · ладонная сторона',6,[['Соединительная ткань',29,'fat']],...strings(back?11:20,8),...(back?[]:[nerve('Срединный нерв',6,12,5,3,2),artery('Лучевая артерия',27,13,3)]),...fore);
 add(.47,.154,back?'Тыл кисти':'Ладонь',back?5:9,[['Мягкие ткани кисти',22]],...strings(back?9:15,14),...[-1,0,1].map(s=>bone('Пястная кость',s*15,back?22:32,7,8,s*3)));
 add(.47,.229,'Пальцы кисти',back?4:8,[['Мягкие ткани пальца',15,'fat']],tendon(back?'Сухожилие разгибателя':'Сухожилие сгибателя',0,back?7:12,6,2,1),bone('Фаланга',0,back?20:25,11,9,1,2));
 for(const t of result)if(t.x>.30)[t.x,t.z]=armMap50(t.x,t.z);
 return result
}

const geo33=[[.429,-.035,.00062,.305],[.102,.232,.001,0],[.219,-.463,.0009,.48],[.031,-.572,.00047,0],[.083,-.359,.001,0],[.092,-.166,.00098,0],[.437,.024,.00052,.245],[.074,.302,.00076,.025],[.461,.006,.00049,.26],[.079,.467,.00064,.03]].map(([x,z,...r])=>x>.30?[...armMap50(x,z),...r]:[x,z,...r]),jobs33=[0,1,null,7,9,2,3,5,4,12];
function whole33(c=cases30[0],back=room30,plan=null,s=null){
 const start=plan!=null?jobs33.indexOf(plan):c.region==='hand'?0:1;
 s??={x:geo33[start][0],z:geo33[start][1],rear:false,angle:0,tilt:0,depth:56,gain:100,zoom:1,bags:{}};
 init35(s,c);const p=panel30('VOLUME  /  SIM','Сканирование',back);p.classList.add('lab32','wb33');p.parentElement.querySelector('h2').hidden=true;
 const T=THREE,stage=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,6),ray=new T.Raycaster(),targets=[];
 const focus=geo33.map(([x,z,m,phi],i)=>({x,z,m,phi,i,field:fields32[i]})),front=[...focus,...regions33()],rear=back33();
 const face=btn25('',()=>{s.rear=!s.rear;frame()}),zoom=btn25('',()=>{s.zoom=s.zoom===1?2:s.zoom===2?4:1;frame()});
 const menu=row26(p,face,zoom);select26(menu,['Ориентиры',...fields32.map(f=>f.name)],0,j=>{if(!j)return;s.rear=false;s.x=focus[j-1].x;s.z=focus[j-1].z;frame();menu.lastChild.value=0});
 menu.lastChild.options[0].textContent="Зона";
 const host=document.createElement('div');host.className='map33';p.append(host);
 const hint=document.createElement('div');hint.className='read32';p.append(hint);
 const scan=document.createElement('canvas');scan.id='echo32';scan.width=360;scan.height=256;p.append(scan);
 const g=scan.getContext('2d');
 let current=null,contact=true,dead=false,raf=0,r,model,span=2,atX,atZ,sign;
 const enter=action30(p,'',()=>{
 if(!current||!contact)return;
 let {i,pose}=current;
 const bag=s.bags[i]??={pocket:pocket32(fields32[i]),count:0};
 lab32(i,c,()=>whole33(c,back,plan,s),{pose,bag,plan,bags:s.bags,save(q){
 const [x,z,m,a]=geo33[i];
 Object.assign(s,carry35(q),{x:x+m*(q.u*Math.cos(a)+q.v*Math.sin(a)),z:z+m*(q.v*Math.cos(a)-q.u*Math.sin(a)),angle:q.angle,tilt:q.tilt,gain:q.gain,depth:q.depth})
 }})
 },'on');enter.id='enter33';
 mapKey34(p,scan,queue);const info=document.createElement('div');info.className='hint32';p.append(info);
 for(let [label,k,a,b] of [['Поворот °','angle',-90,90],['Наклон °','tilt',-20,20],['Глубина','depth',35,65],['Усиление','gain',50,150]])slider26(p,label,a,b,s[k],v=>{s[k]=v;queue()});
 line30(p,'Ведите пальцем по контуру тела. Ориентиры в меню открывают крупный план слева. Для точного перемещения увеличьте масштаб. Вне тела сигнал пропадает. Одежда условно прозрачна для сканирования. Каркас показывает схему костей, сосудов и нервов.');
 line30(p,'SIM · Срез синтетический. Срез вычисляется из общей модели тканей. В зонах заданий детализация выше. Задняя поверхность и правая сторона доступны для обзора. Учебная игла работает слева в девяти локальных моделях. Положение и размеры условны.');
 try{r=new T.WebGLRenderer({antialias:true})}catch{host.remove();menu.remove();scan.remove();enter.remove();info.textContent='Для обзора тела требуется WebGL. Доступны срезы с ручным управлением.';action30(p,'Перейти к срезам',()=>lab32(start,c,back));return}
 model=patient31(T,{...c,scanner:true});stage.add(model.root);model.root.updateMatrixWorld(true);
 model.root.traverse(o=>{if(o.isMesh){o.visible=!!o.userData.body32;if(o.visible)targets.push(o)}});
 const live=live35(p,s,scan,queue,null,false,()=>false,v=>{const el=p.querySelectorAll(':scope > label input')[1];if(el){el.value=v;el.nextElementSibling.textContent=v}});
 const vol=anatomy34(c,model.root),draw=scanner34(scan,vol,s.bags);
 const anatomy=transparent34(T,stage,vol);
 const layer=btn25('Каркас',()=>{anatomy.visible=!anatomy.visible;model.root.visible=!anatomy.visible;layer.textContent=anatomy.visible?'Кожа':'Каркас';queue()});layer.id='bone34';menu.insertBefore(layer,menu.lastChild);
 const cv=r.domElement;host.append(cv);cv.setAttribute('aria-label','Тело · перемещение датчика');r.setClearColor(0x0b202d);r.setPixelRatio(Math.min(devicePixelRatio,2));
 stage.add(new T.HemisphereLight(0xfafaff,0xcadbea,1.15));
 const key=new T.DirectionalLight(0xffedde,1.95),fill=new T.DirectionalLight(0x86d9ff,1.15);stage.add(key,fill);
 const probe=new T.Group();stage.add(probe);
 for(const [w,h,d,y,col] of [[.071,.017,.016,.009,0x1cfad4],[.063,.044,.019,.038,0xf3fdff],[.023,.043,.02,.08,0x86aabd]]){
 const part=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:col}));part.position.y=y;probe.add(part)}
 const cross=document.createElement('div');cross.className='cross33';host.append(cross);
 function hit(x,z){ray.set(new T.Vector3(x,sign*2,z),new T.Vector3(0,-sign,0));return ray.intersectObjects(targets,false)[0]}
 function frame(){
 if(dead)return;
 face.textContent=s.rear?'К груди':'К спине';zoom.textContent='× '+s.zoom+'　＋';
 const w=host.clientWidth||300,h=host.clientHeight||260,asp=w/h;
 r.setSize(w,h);span=Math.max(1.99,1.22/asp)/s.zoom;sign=s.rear?-1:1;
 atX=s.zoom===1?0:Math.max(-.54,Math.min(.54,s.x));atZ=s.zoom===1?0:Math.max(-.87,Math.min(.87,s.z));
 cam.top=span/2;cam.bottom=-cam.top;cam.right=asp*cam.top;cam.left=-cam.right;
 cam.position.set(atX,2*sign,atZ);cam.up.set(0,0,-1);cam.lookAt(atX,0,atZ);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 key.position.set(-2,3*sign,-1);fill.position.set(2,sign,1);queue()
 }
 function queue(){if(!dead&&!raf)raf=requestAnimationFrame(render)}
 function render(){
 raf=0;const h=hit(s.x,s.z);contact=!!h;current=null;probe.visible=contact;
 cross.hidden=!h;enter.disabled=true;enter.textContent='Только обзор';
 if(h){
 const pos=h.point.clone().project(cam);
 cross.style.left=(50+50*pos.x)+'%';cross.style.top=(50-50*pos.y)+'%';
 const list=(s.rear?rear:front).map(f=>({...f,d:Math.hypot(Math.abs(s.x)-f.x,s.z-f.z)})).sort((a,b)=>a.d-b.d);
 const near=list[0],third=[near];
 
 for(let f of third){
 const a=f.phi||0,m=f.m||.001,dx=(Math.abs(s.x)-f.x)/m,dz=(s.z-f.z)/m;
 const u=dx*Math.cos(a)-dz*Math.sin(a),v=dx*Math.sin(a)+dz*Math.cos(a);
 const limit=(v,k)=>Math.abs(v)<=k?v:Math.sign(v)*(k+12*Math.tanh((Math.abs(v)-k)/35));
 const pose={...carry35(s),u:limit(u,17),v:limit(v,32),angle:s.angle,tilt:s.tilt,gain:s.gain,depth:s.depth,fluid:s.x>0?s.bags[f.i]?.pocket.fluid:null};
 const local=f===near&&s.x>0&&f.i!=null&&Math.abs(u)<=17&&Math.abs(v)<=32;
 if(local){current={i:f.i,pose};enter.disabled=false;enter.textContent=jobs33[f.i]==null?'Слои · осмотр':'Слои и блокада · '+f.field.name}
 }
 const axis=draw(s.x,s.z,s.rear,s);
 probe.position.copy(h.point);probe.position.y-=sign*s.pressure*.00010;probe.rotation.set(s.rear?Math.PI:0,-axis*sign,0);probe.rotateX(-s.tilt*Math.PI/180);
 cross.style.transform='translate(-50%,-50%) rotate('+axis*sign+'rad)';
 hint.textContent=(s.rear?'СЗАДИ':'СПЕРЕДИ')+'　/　'+near.field.name+'　·　'+(Math.abs(s.x)<.012?'центр':s.x>0?'слева':'справа');
 info.textContent=plan!=null?'План · '+block41(plan)+(jobs33.indexOf(plan)<0?' · доступен на фантоме из плана':'. Выберите нужную зону слева.'):current?near.field.desc:'Обзор · '+(near.field.desc||'Перемещайте датчик по поверхности.')
 }else{hint.textContent='НЕТ КОНТАКТА';g.fillStyle='#030809';g.fillRect(0,0,360,256);info.textContent='Верните датчик на поверхность тела.'}
 live.refresh();r.render(stage,cam)
 }
 function move(e){const b=cv.getBoundingClientRect();s.x=atX+sign*(e.clientX-b.left-b.width/2)*span/b.height;s.z=atZ+((e.clientY-b.top)/b.height-.5)*span;queue()}
 cv.onpointerdown=e=>{if(e.isPrimary){cv.setPointerCapture(e.pointerId);move(e)}};
 cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId))move(e)};
 cv.onpointerup=e=>{if(cv.hasPointerCapture(e.pointerId)){move(e);if(s.zoom>1&&hit(s.x,s.z))frame()}};
 const ro=new ResizeObserver(frame);ro.observe(host);frame();
 clear26=()=>{live.dispose();dead=true;cancelAnimationFrame(raf);ro.disconnect();model.dispose?.();stage.traverse(o=>{o.geometry?.dispose();o.material?.dispose?.()});r.dispose();r.forceContextLoss()}
}

function lab32(i=0,c=cases30[0],back=room30,opt={}){
 const p=panel30('DIGITAL HUMAN / SIM','УЗ-навигация',back),field=fields32[i],bag=opt.bag||{count:0},pocket=bag.pocket||pocket32(field),n=jobs33[i];
 pocket.show(pocket.sites.length);
 p.classList.add('lab32');
 const select=j=>{if(!opt.pose)lab32(j,c,back)};
 if(!opt.pose)select26(p,fields32.map(f=>f.name),i,select);
 const pose={u:0,v:0,angle:0,tilt:0,gain:100,depth:56,fluid:pocket.fluid,tip:null,...opt.pose,zone35:i};init35(pose,c);
 p.parentElement.querySelector('h2').style.display='none';
 p.parentElement.querySelector('header span').textContent='6.0 / LIVING ANATOMY · SIM';
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 let mode=1,turn=0,raf=0,closed=false,busy=false,vis=pocket.sites.length,count=bag.count,view,tab,depth;
 const tabs=row26(p);
 const host=document.createElement('div');host.className='surface32';p.append(host);
 const info=document.createElement('small');info.className='read32';p.append(info);
 const scan=document.createElement('canvas');scan.id='echo32';p.append(scan);
 const vol=anatomy34(c),bags=opt.bags||{[i]:{pocket}},paint=scanner34(scan,vol,bags);
 function son(field,q){
 const [x,z,m,a]=geo33[i];
 paint(x+m*(q.u*Math.cos(a)+q.v*Math.sin(a)),z+m*(q.v*Math.cos(a)-q.u*Math.sin(a)),false,q)
 }
 const sliders={};
 function redraw(){
 raf=0;if(closed)return;
 view?.draw(mode,vis,turn);son(field,pose);live.refresh();
 info.textContent='SIM　'+c.name+'　·　U '+pose.u+'　V '+pose.v+'　·　'+pose.angle+'° / '+pose.tilt+'°';
 }
 function queue(){if(!raf&&!closed)raf=requestAnimationFrame(redraw)}
 function set(key,value){let el=sliders[key];el.value=value;el.nextElementSibling.textContent=el.value;pose[key]=Number(el.value)}
 function drag(u,v){
 if(busy)return;set('u',u);set('v',v);pose.tip=null;queue()
 }
 function change(k){
 mode=k;[...tabs.children].forEach((b,j)=>b.className=(j===Math.min(mode,2)?'on':''));
 depth.hidden=mode<2;queue()
 }
 ;[opt.mission?'В меню':opt.pose?'К телу':'Всё тело','Датчик','Слои'].forEach((name,k)=>tabs.append(btn25(name,()=>k===0&&opt.pose?back():change(k===2?+depth.value+2:k))));
 view=rig32(host,c,i,field,pose,pocket,drag,select,val=>{if(!busy){set('angle',val);pose.tip=null;queue()}});
 if(!view){host.textContent='3D недоступно. Перемещайте датчик ползунками U и V.';host.style.height='auto';tabs.style.display='none'}
 depth=document.createElement('select');depth.setAttribute('aria-label','Показать от слоя');
 field.layers.forEach((l,j)=>depth.add(new Option('От слоя · '+l.name,j)));depth.value='2';depth.onchange=()=>change(2+Number(depth.value));p.insertBefore(depth,host);change(mode);
 mapKey34(p,scan,queue);
 const live=live35(p,pose,scan,queue,field.parts.some(f=>f.kind==='artery'||f.kind==='vein')?bag:null,opt.mission,()=>busy,v=>set('tilt',v));
 const notice=document.createElement('div');notice.className='hint32';p.append(notice);
 const note=t=>notice.textContent=t;
 note('Сдвиг — пальцем по телу, поворот — двумя. Коснитесь точки на УЗ-срезе. Игла сама дойдёт до метки, если путь в модели свободен.');
 function bar(label,key,min,max){
 sliders[key]=slider26(p,label,min,max,pose[key],v=>{if(busy){set(key,pose[key]);return}
 if(key==='turn')turn=v;else pose[key]=v;
 if(!['turn','gain'].includes(key))pose.tip=null;queue()},key==="u"||key==="v" ? .1 : 1)
 }
 bar('Поворот °','angle',-90,90);bar('Наклон °','tilt',-20,20);
 const controls=row26(p);
 function aim(){
 if(busy)return;bag.aid=true;pose.doppler=false;
 for(let [k,v] of Object.entries({u:0,v:0,angle:0,tilt:0,depth:56}))set(k,v);
 pose.tip=[field.goal[0],screen35(pose,field.goal[0],field.goal[2])];change(4);host.scrollIntoView({block:'nearest'});drive44();queue()
 }
 function reset(){
 if(busy)return;pose.tip=null;pose.freeze=false;pose.pressure=0;const bar35=p.querySelector("#pressure35");bar35.value=0;bar35.nextElementSibling.textContent=0;pose.doppler=!!opt.mission;pocket.reset();count=vis=bag.count=0;bag.stage=0;bag.aid=false;bag.done=false;finish.hidden=true;
 for(let [key,v] of Object.entries({u:0,v:0,angle:0,tilt:0,depth:56,gain:100,turn:0}))set(key,v);
 if(opt.mission)set("tilt",12);turn=0;change(1);note(n==null?'Только анатомия сухожилия.':'Сброшено. Выберите область и переместите датчик.');queue()
 }
 const give=btn25('Ввести · SIM',inject,'on');give.id='give32';controls.append(btn25('Показать цель',aim),give,btn25('Сброс',reset));
 p.insertBefore(controls,p.querySelector("#map34"));bar('Сдвиг U','u',-17,17);bar('Вдоль V','v',-32,32);bar('Глубина','depth',35,65);bar('Усиление','gain',50,150);pose.turn=0;bar('Камера °','turn',-70,70);
 line30(p,field.desc);
 const colors={nerve:'#ffda74',artery:'#ff8583',vein:'#8abaff',bone:'#ede5ce',tendon:'#bde6c8'};
 const legend=document.createElement('div');p.append(legend);
 add25(legend,'<small>ОРИЕНТИРЫ В ОБЪЁМЕ</small><p>'+field.parts.map(a=>'<span style="color:'+colors[a.kind]+'">● '+a.name+'</span>').join('　')+'</p>');
 line30(p,'Поворот и наклон меняют плоскость среза. В режиме «Слои» выберите глубину раскрытия. После введения сдвиньте V и вернитесь к исходной позиции. Бирюзовый объём на модели соответствует тёмному карману на УЗИ. Игла убирается при движении датчика.');
 line30(p,'Учебная схема. Размеры и порции условны. Это синтетический срез и упрощённое распространение раствора. Защитная проверка учитывает только перечисленные объекты. Выбор точки здесь не подтверждает безопасность вмешательства.');
 let motor44=0,last44=0,progress44=0,goal44=null,paused44=false;
 const halt44=btn25('Стоп · игла',()=>{
  paused44=!paused44;
  if(paused44){cancelAnimationFrame(motor44);halt44.textContent='Продолжить';note('Игла остановлена · SIM')}
  else{last44=0;halt44.textContent='Стоп · игла';motor44=requestAnimationFrame(run44)}
 });
 halt44.id='halt44';halt44.hidden=true;controls.after(halt44);
 function drive44(){
  const why=pocket.check(pose);
  if(why){pose.tip=null;note('Стоп · '+why);queue();return}
  goal44=pose.tip.slice();pose.tip=null;last44=progress44=0;paused44=false;busy=true;
  give.disabled=true;halt44.hidden=false;halt44.textContent='Стоп · игла';note('Автоход до метки · SIM');
  motor44=requestAnimationFrame(run44)
 }
 function run44(now){
  if(closed||paused44)return;
  if(document.hidden){last44=0;motor44=requestAnimationFrame(run44);return}
  progress44=Math.min(1,progress44+(last44?Math.min(120,now-last44):0)/880);last44=now;
  pose.tip=[-33+(goal44[0]+33)*progress44,goal44[1]*progress44];queue();
  if(progress44<1){motor44=requestAnimationFrame(run44);return}
  pose.tip=goal44;busy=false;halt44.hidden=true;give.disabled=false;note('Игла у метки. Проверьте срез. Введение выполняется отдельно.');queue()
 }

 if([0,1,4,5].includes(i))action30(p,'Сравнить с атласом BodyParts3D',()=>atlas27([0,1,4,5].indexOf(i)));
 function mark(e){
 if(busy)return;
 pose.doppler=false;const b=scan.getBoundingClientRect();
 pose.tip=[clamp((e.clientX-b.left)/b.width*66-33,-32,32),clamp((e.clientY-b.top)/b.height*pose.depth,1,pose.depth)];
 drive44();queue()
 }
 scan.onpointerdown=e=>{scan.setPointerCapture(e.pointerId);mark(e)};
 scan.onpointermove=e=>{if(scan.hasPointerCapture(e.pointerId))mark(e)};
 function inject(){
 if(busy||n==null)return;
 const why=pocket.check(pose);if(why){note('Стоп · '+why);return}
 if(count>=4){note('Предел модели · 4 порции. Нажмите «Сброс».');return}
 const start=vis;pocket.add(pose);
 if(start===pocket.sites.length){note('Нет свободного пространства в этой точке.');return}
 host.scrollIntoView({block:'nearest'});bag.count=++count;busy=true;give.disabled=true;change(4);note('Распространение · '+count+' / 4');
 let t0=performance.now();
 function advance(t){
 if(closed)return;
 vis=Math.min(pocket.sites.length,start+Math.floor((t-t0)*1.8));pocket.show(vis);queue();
 if(vis<pocket.sites.length)requestAnimationFrame(advance);
 else{busy=false;give.disabled=false;grade();note('Карман · '+count+' / 4. Сдвиньте датчик вдоль V, чтобы найти границы.')}
 }
 requestAnimationFrame(advance)
 }
 const finish=btn25('Разбор',result,'on');finish.id='finish33';p.insertBefore(finish,notice);
 if(n==null){scan.onpointerdown=scan.onpointermove=null;controls.firstChild.remove();give.disabled=true;give.textContent='Осмотр';note('Плечо · только анатомия сухожилия. Введение отключено.')}
 function grade(){
 finish.hidden=!count||n==null;
 const [a,b,d]=field.goal;
 const hit=pocket.sites.filter(([x,y,z])=>(x-a)**2+(y-b)**2+(z-d)**2<=16).length;
 const score=Math.min(100,Math.round(hit*100/254));
 finish.textContent='Разбор · '+score+' / 100';
 return {score,pulseBonus:score>=70&&bag.stage===3,ok:score>=70,assisted:!!bag.aid,tech:'3D SIM'}
 }
 grade();
 function result(){
 if(busy||!count||n==null)return;
 const res=grade();const q=panel30('SIM / РАЗБОР',block41(n),back);
 if(res.pulseBonus)line30(q,'ПУЛЬС · Щит поглотит первое попадание в бою.');line30(q,'Покрытие учебной мишени · '+res.score+' / 100. '+(res.ok?'Игровой порог достигнут.':'Порог 70 не достигнут.')+(res.assisted?' С подсказкой.':''));
 line30(q,'Оценка учитывает заполнение условной области вокруг метки. Она не предсказывает эффект анестезии. В клиническом сценарии проверьте ответы пациента.');
 if(opt.plan!=null){
 if(opt.plan===n&&episode30.c.id===c.id&&episode30.plan===n)action30(q,'К карте пациента',()=>complete30(res),'on');
 else action30(q,'Другая зона · вернуться к плану',plan30)
 }else if(!bag.done){bag.done=true;reward29({n,...res,shots:count,errors:[],exam:false},q)}
 else line30(q,'Награда уже рассчитана. Для новой попытки нажмите «Сброс» в зоне.');
 action30(q,'К сканированию',back)
 }
 const observer=new ResizeObserver(queue);observer.observe(host);
 clear26=()=>{cancelAnimationFrame(motor44);if(busy&&goal44&&progress44<1)pose.tip=null;opt.save?.(pose);live.dispose();closed=true;cancelAnimationFrame(raf);observer.disconnect();view?.dispose()};
 queue()
}



const reply31={baseline:'Как и раньше, чувствую слабее.',normal:'Холод чувствую как обычно.',reduced:'Холод есть, но слабее.',absent:'Холода здесь не чувствую.'};
function bed31(p,c,focus,probe){
 const T=THREE,hand=c.region==='hand',head=document.createElement('div');p.append(head);
 const mon=monitor31(head,c);head.className="vital45";
 const box=document.createElement('div');box.className='bed31';p.append(box);
 let r,model,cam,world,raf,stopped=false,pain=0,view=focus,rot=0,z=1,stamp=0,values=Array(5).fill('unknown'),inton=0,frame=0;
 let markers=[],surfaces=[],tapStart=null,dirty=true;
 const tag=document.createElement('small');tag.className='tag31';box.append(tag);
 try{
 r=new T.WebGLRenderer({alpha:false,antialias:true,powerPreference:'low-power'});
 r.setPixelRatio(Math.min(devicePixelRatio||1,1.7));
 const cv=r.domElement;box.prepend(cv);
 world=new T.Scene();world.background=new T.Color(0x0a1e2c);
 cam=new T.OrthographicCamera(-1,1,1,-1,.01,9);
 world.add(new T.HemisphereLight(0xfff7ec,0x7cb3c8,.88));
 for(let [x,y,k,col] of [[-2.4,3,2.38,0xffebde],[2,1,.78,0xc6e1ff]]){
 const l=new T.DirectionalLight(col,k);l.position.set(x,y,-1);world.add(l)}
 const rim45=new T.DirectionalLight(0xc2e6ff,1.42);rim45.position.set(1,.2,3);world.add(rim45);
 model=patient31(T,c);world.add(model.root);
 if(quality42()===2&&!probe){
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const key=world.children.find(o=>o.isDirectionalLight);key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.08,far:7});
 key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.0018;key.shadow.bias=-.00018;
 model.root.traverse(o=>{if(o.isMesh&&!o.material?.transparent){o.castShadow=true;o.receiveShadow=true}})
 }
 model.root.updateMatrixWorld(true);
 if(probe){
 const a=new T.Vector3;
 model.root.traverse(o=>{
 if(!o.isMesh)return;
 const bounds=new T.Box3().setFromObject(o);
 if(!model.points.some(q=>bounds.distanceToPoint(q)<.045))return;
 const geom=o.geometry=o.geometry.clone(),m=o.material=o.material.clone();m.vertexColors=true;
 const verts=geom.attributes.position,weights=[],arr=new Float32Array(verts.count*3);
 for(let i=0;i<verts.count;i++){
 a.fromBufferAttribute(verts,i).applyMatrix4(o.matrixWorld);
 const d=model.points.map(q=>a.distanceTo(q)),v=Math.min(...d),j=d.indexOf(v);
 const radius=hand?(j<3?.022:.039):.055;
 weights.push([j,Math.max(0,1-v/radius)]);
 }
 geom.setAttribute('color',new T.BufferAttribute(arr,3));surfaces.push({m,base:m.color.clone(),attr:geom.attributes.color,weights});m.color.set(0xffffff)
 });
 model.points.forEach((pt,i)=>{
 let b=btn25(String(i+1),()=>probe(i),'dot31');b.dataset.site=i;b.setAttribute('aria-label',labels41(c)[i]);box.append(b);markers.push(b)
 })
 }
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);tapStart=[e.clientX,e.clientY,rot]};
 cv.onpointermove=e=>{if(tapStart){const max47=view===1?1.50:.65;rot=Math.max(-max47,Math.min(max47,tapStart[2]+(e.clientX-tapStart[0])*(view===1?.009:.005)));dirty=true}};
 cv.onlostpointercapture=()=>tapStart=null;
 }catch(err){console.warn('WebGL fallback',err);r?.dispose();r=null;box.style.height='auto';box.replaceChildren();if(!probe)box.textContent='3D недоступно · диалог и монитор работают.'}
 const jump=btn25(hand?'Кисть →':'Колено →',()=>{if(movement>=0){movement=-1;model.pose(0)}view=2;dirty=true;rot=0;sync()},'jump31');
 if(r)box.append(jump);
 let movement=-1;
 const tabs=row26(p);tabs.classList.add('tabs31');
 if(r&&!probe){const b=btn25('Согнуть руки и ноги · 3D',()=>{view=0;rot=.5;dirty=true;sync();movement=performance.now()});b.id='pose32';p.append(b)}
 if(r)for(let [i,label] of ['Тело','Лицо',hand?'Кисть':'Колено'].entries()){
 const b=btn25(label,()=>{if(movement>=0){movement=-1;model.pose(0)}view=i;rot=0;dirty=true;sync()});tabs.append(b)}

 if(r&&!probe){
 const holder=document.createElement('div');holder.id='mimic46';holder.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:5px';
 for(const [i,title] of ['Ответ','Кивок','Боль · SIM'].entries()){
 const b=btn25(title,()=>{movement=-1;model.pose(0);if(view!==1)rot=0;view=1;dirty=true;sync();for(let e of holder.children)e.classList.remove('active46');b.classList.add('active46');clearTimeout(holder.reset46);holder.reset46=setTimeout(()=>b.classList.remove('active46'),2800);model.emote46(i+1);react(i===2?1:0);box.scrollIntoView({block:'center'})});b.style.cssText='font-size:13px;min-height:45px;padding:3px';holder.append(b)}
 tabs.after(holder);holder.insertAdjacentHTML('afterend','<small>Проведите по лицу для смены ракурса. Мимика условная и не определяет интенсивность боли.</small>')
 }
const views47=document.createElement('div');views47.className='views47';
 if(r&&!probe){
 const zoom=document.createElement('input');zoom.type='range';zoom.min=.85;zoom.max=1.45;zoom.step=.01;zoom.value=1;zoom.setAttribute('aria-label','Масштаб лица');
 zoom.oninput=()=>{z=+zoom.value;view=1;dirty=true;sync()};zoom.style.cssText='width:100%;height:30px;accent-color:#8dfad8';tabs.after(zoom)
 }
 if(r){tabs.after(views47);for(const [i,title] of ['‹ Профиль','Анфас','Профиль ›'].entries()){
 const b=btn25(title,()=>{rot=(i-1)*1.44;dirty=true});b.dataset.yaw=i;views47.append(b)}}
 function sync(){
 if(!r)return;views47.hidden=view!==1;
 [...tabs.children].forEach((b,i)=>b.className=i===view?'on':'');
 jump.hidden=view!==0;tag.textContent=['3D / ОБЗОР','3D / ЛИЦО',hand?'ЛЕВАЯ КИСТЬ':'ЛЕВОЕ КОЛЕНО'][view];
 markers.forEach(b=>b.hidden=view!==2)
 }
 sync();
 function camera(){
 let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;
 r.setSize(w,h,false);
 const [x,y,d,height,width]=[[0,.1,0,2.1,1.26],[0,.15,-.735,.34,.315],hand?[.445,.052,.101,.243,.224]:[.107,.12,.398,.416,.305]][view];
 const half=Math.max(height,width*h/w)/(view===1?2*z:2);
 cam.left=-half*w/h;cam.right=-cam.left;cam.top=half;cam.bottom=-half;
 cam.position.set(x+Math.sin(rot)*2,y+Math.cos(rot)*2,d+(view===0?.55:view===1?.008:.01));
 cam.up.set(0,0,view===2&&hand?1:-1);cam.lookAt(x,y,d);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 if(view===0){
 jump.style.cssText='right:8px;top:8px;transform:none'
 }
 if(view===2)markers.forEach((b,j)=>{
 let q=model.points[j].clone().project(cam);
 b.style.left=(.5+.5*q.x)*100+'%';b.style.top=(.5-.5*q.y)*100+'%'
 });dirty=false
 }
 function update(states){
 values=states.slice();
 if(!r){box.replaceChildren();map30(box,c.region,values,probe,c.dorsal);return}
 const cols=values.map(v=>new T.Color(colors30[Object.keys(states30).indexOf(v)]));
 markers.forEach((b,j)=>{b.style.setProperty('--tone','#'+cols[j].getHexString());b.title=labels41(c)[j]+' · '+states30[values[j]];b.setAttribute('aria-label',b.title)});
 const tmp=new T.Color;
 for(const o of surfaces){
 o.weights.forEach(([j,k],i)=>{tmp.copy(o.base).lerp(cols[j],values[j]==='unknown'?0:Math.min(1,k*1.9));o.attr.setXYZ(i,tmp.r,tmp.g,tmp.b)});
 o.attr.needsUpdate=true
 }
 }
 function react(level){inton=level;stamp=performance.now()}
 const ro=new ResizeObserver(()=>dirty=true);ro.observe(box);
 function loop(ms){
 if(stopped)return;raf=requestAnimationFrame(loop);if(ms-frame<40)return;frame=ms;
 const t=ms/1000;
 pain=inton*Math.min(1,Math.max(0,(ms-stamp)/260))*Math.exp(-Math.max(0,ms-stamp-520)/800);
 mon.draw(t,pain);
 if(r&&box.clientWidth){if(movement>=0){let f=Math.min(1,(ms-movement)/3600);model.gesture46(f);if(f===1){movement=-1;model.pose(0)}}if(dirty)camera();model.animate(t,pain,false,mon.rr);r.render(world,cam)}
 }
 raf=requestAnimationFrame(loop);
 clear26=()=>{stopped=true;cancelAnimationFrame(raf);ro.disconnect();model?.dispose?.();world?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});r?.dispose();r?.forceContextLoss()};
 return {update,react,reply:()=>model?.emote46(1)}
}

const states30={unknown:'Не проверено',normal:'Чувствует',reduced:'Слабее',absent:'Не ощущает',baseline:'Исходно изменено'};
const colors30=['#a0b8cd','#ffac78','#ffda6c','#64ebca','#c3a2ff'];
worlds40.push(
 {name:'NEREIS',title:'Тишина подо льдом',ids:[20,21,22,23],mission:3,
 story:'Сигнал затонувшей станции дублируется с задержкой. Сравните точки на тыле кисти. Когда появится Страж прилива, ищите разрыв в гребне волны.',
 outro:'Водолазы подняли самописец. Последний пакет пришёл с шахт Вулкана. Внутри — два ответа, которые система ошибочно приняла за один.'},
 {name:'VULCAN',title:'Огненная граница',ids:[24,25,26,27],mission:4,
 story:'Шахтные лифты встали. Диспетчер смешал ощущения на голени и у колена. Сопоставьте ответы, а в бою следите за жерлами Колосса и уходите с отмеченных линий.',
 outro:'Лифты тронулись. Диспетчер передаёт два отдельных сообщения. Человек может спокойно сидеть, но движение всё ещё требует помощи.'}
);
const calls41=[
 ['Ася',29,'Ремешок маски','Водолаз. После ремонта маски беспокоит ссадина на тыле кисти.','Между большим и указательным щиплет, а кончики пальцев чувствуют как обычно.','Сопоставить жалобу с отдельной точкой на тыле кисти','Ограничиться проверкой подушечки указательного пальца',[4],[],[],4,'Одна точка на пальце не описывает ощущения в первом межпальцевом промежутке.',true,'А как понять, что я снова смогу застегнуть ремешок?'],
 ['Тимур',46,'Старый рубец','Техник. Ранее получил травму мизинца. Сегодня задет тыл кисти.','Мизинец давно чувствует хуже. Сегодня болит ближе к большому пальцу.','Зафиксировать давнее изменение отдельно','Принять все отличия за результат сегодняшней процедуры',[4],[1],[],4,'Исходный дефицит нужно отделять от нового эффекта.',false,'Мизинец такой же, как утром.'],
 ['Ирина',38,'Два контакта','Оператор шлюза. Прищемила кисть крышкой.','Беспокоят два разных места, возле большого пальца и у мизинца.','Проверить обе области независимо','Считать одну точку достаточной для всей кисти',[2,3],[],[],4,'В сценарии две территории. Выбранная ветвь охватывает только одну.',true,'С краю кисти я всё ещё ощущаю холод.'],
 ['Марк',61,'Неполный сигнал','Смотритель маяка. Сравнивает ощущения после обработки раны.','Холод стал слабее, но я его различаю.','Отметить снижение отдельно от отсутствия ответа','Записать полное отсутствие ответа',[4],[],[4],4,'В этой истории одна цель остаётся частично чувствительной.',false,'Можно повторить проверку?'],
 ['Лада',34,'Смена в шахте','Инженер. Локальная рана на внутренней поверхности голени.','Меня беспокоит участок под коленом с внутренней стороны.','Уточнить границы участка на голени','Считать всё колено одной кожной зоной',[0],[],[],12,'Локальная проба не подтверждает обезболивание всего коленного сустава.',true,'А если согнуть колено, ощущения могут измениться?'],
 ['Борис',59,'Два уровня','Механик подъёмника. После падения задеты колено и голень.','Отдельно болит у колена и ниже на голени.','Разделить две жалобы на карте','Проверить только самое болезненное место',[0,3],[],[],5,'В условной карте дистальное задание не охватывает обе цели.',false,'Колено и голень ощущаются по-разному.'],
 ['Инга',52,'Старая отметка','Диспетчер. Давний рубец снаружи голени. Новая рана изнутри.','Снаружи давно немеет. Сегодня беспокоит другая сторона.','Сохранить исходную асимметрию на карте','Приписать прежнее онемение новой блокаде',[0],[1],[],12,'У старой и новой зоны разные исходные ответы.',true,'Я помню, где было онемение ещё до смены.'],
 ['Руслан',40,'Последний подъём','Спасатель. Проверка после обработки раны голени.','Когда сижу, почти не беспокоит. Встать пока трудно.','Уточнить ощущения при движении и в покое','Оценивать функцию только по холоду',[0],[],[0],12,'Результат холодовой пробы и способность двигаться оцениваются раздельно.',false,'Хочу понять, когда получится уверенно встать.']
];
calls41.forEach(([name,age,title,bio,quote,yes,no,targets,base,partial,plan,why,female,follow],j)=>cases30.push({id:20+j,name,age,region:j<4?'hand':'knee',dorsal:j<4,title,bio,quote,yes,no,targets,base,partial,plan,why,female,follow}));
function labels41(c){return c.dorsal?['Указательный · у ногтя','Мизинец · у ногтя','Основание большого пальца · тыл','Локтевой край · тыл','Первый межпальцевый промежуток · тыл']:areas30[c.region]}
function block41(n){return n===12?'Подкожный нерв · голень':n===4?'Поверхностная ветвь лучевого нерва':blocks29[n].name}

let episode30=null;
function records30(){try{return JSON.parse(vault60.getItem('cu30')||'{}')}catch{return {}}}
function panel30(step,title,back){
 const p=panel25('6.0 / '+step,title,back);p.classList.add('cu30');if(active50!=null&&/^\d\d/.test(step)){
 const head=p.parentElement.querySelector('header');
 head.append(btn25('К главе',()=>course50(active50),'toCourse50'))
 }if(chapter40>=0)add25(p,route45(chapter40,+step.slice(0,2)<4?1:+step.slice(0,2)<9?2:step.startsWith('10')?4:3));return p
}
function line30(p,t){add25(p,'<div class="memo">'+t+'</div>')}
function action30(p,label,fn,style='entry'){let b=btn25(label,fn,style);p.append(b);return b}
function patients30(filter='all'){if(active50!=null)return course50(active50);if(chapter40>=0)return map40(chapter40);
 if(typeof filter!=='string')filter='all';
 const p=panel30('01 / ПАЦИЕНТЫ','Дежурство',room30),rec=records30();
 add25(p,'<small>СИМУЛЯЦИЯ · 28 ВЫМЫШЛЕННЫХ ИСТОРИЙ</small>');
 const row=row26(p);for(let [key,v] of [['all','Все 28'],['hand','Кисть'],['knee','Колено и голень'],['new','Новые']])row.append(btn25(v,()=>patients30(key),filter===key?'on':''));
 let found=0;
 for(let c of cases30){
 if(filter!=='all'&&filter!==c.region&&!(filter==='new'&&!rec[c.id]))continue;
 found++;const b=action30(p,'<small>'+String(c.id+1).padStart(2,'0')+'　'+(c.region==='hand'?'КИСТЬ':'КОЛЕНО')+'　'+(rec[c.id]?'✓ '+rec[c.id].score+' / 100':'')+'</small><br><b>'+c.name+', '+c.age+'</b>　'+c.title,()=>intake30(c.id));b.dataset.case=c.id
 }
 if(!found)line30(p,'Все истории пройдены.');
 action30(p,'Профиль и карьера',career30)
}
function intake30(id){
 const c=cases30[id],p=panel30('02 / АНАМНЕЗ',c.name+' · '+c.age,patients30);
 episode30={c,round:0,maps:[],plan:null,asked:false,combo:false};
 const bed=bed31(p,c,1);action30(p,'Сканирование всего тела · '+c.name,()=>whole33(c,()=>intake30(id)));
 const sub=document.createElement('div');sub.className='v31';sub.textContent=c.title+' · '+c.bio;p.append(sub);
 const talk=action30(p,'Поговорить с пациентом',()=>{
 if(!exam.hidden)bed.reply();talk.remove();sub.textContent='«'+c.quote+'»';add25(dialog,'<small>ЧТО ВАЖНО УЧЕСТЬ?</small>');
 function answer(v){
 episode30.asked=v;choices.forEach(b=>b.remove());line30(dialog,(v?'Верно. ':'Обратите внимание. ')+c.yes+'.');
 const start=action30(dialog,'Проверить исходную чувствительность',()=>scan30(0),'on');start.scrollIntoView({block:'nearest'})
 }
 const choices=[btn25(c.yes,()=>answer(true),'entry'),btn25(c.no,()=>answer(false),'entry')];choices.forEach((b,i)=>b.dataset.answer=i);if(id%2)choices.reverse();dialog.append(...choices)
 },'on')
  const vit=p.querySelector('.vital45'),exam=document.createElement('section'),card=document.createElement('div'),dialog=document.createElement('div');
 card.className='patient45';card.innerHTML=avatar45(c)+'<aside><small>СИГНАЛ　'+String(id+1).padStart(2,'0')+' / 28</small><b>'+c.title+'</b><em>'+(c.region==='hand'?'Левая кисть':'Левое колено')+' · SIM</em></aside>';
 dialog.className='dialog45';dialog.append(sub,talk);sub.textContent=c.bio;
 exam.className='exam45';exam.hidden=true;
 const expand=btn25('Осмотреть пациента · 3D　＋',()=>{exam.hidden=!exam.hidden;expand.textContent=exam.hidden?'Осмотреть пациента · 3D　＋':'Свернуть осмотр　−';expand.setAttribute('aria-expanded',!exam.hidden);if(!exam.hidden)expand.scrollIntoView({block:'start'})});
 expand.id='exam45';expand.setAttribute('aria-expanded','false');
 vit.before(card,dialog);while(vit.nextSibling)exam.append(vit.nextSibling);
 p.append(expand,exam);

 add25(p,'<small>Учебный монитор показывает условные данные. Показатели не измеряют интенсивность боли.</small>')
}
function scan30(round){
 const e=episode30,c=e.c,labels=labels41(c),p=panel30('0'+[3,5,6][round]+' / '+c.name,['До блокады','Первая проверка','Повторная проверка'][round],patients30);
 e.round=round;
 const a=e.maps[round]??=Array(5).fill('unknown');
 add25(p,'<small>ЦЕЛЬ · '+c.targets.map(i=>labels[i]).join(' + ')+'</small>');
 const bed=bed31(p,c,2,probe);
 const response=document.createElement('div'),list=document.createElement('div');response.className='cuReply';response.setAttribute('aria-live','polite');list.className='culist';p.append(response);
 response.textContent='Проверьте холод во всех пяти точках на теле или в списке.';
 const next=action30(p,'',()=>round===0?plan30():round===1?scan30(2):interpret30(),'on');next.id='advance31';p.append(list);
 function draw(){
 bed.update(a);list.replaceChildren();
 labels.forEach((l,i)=>{let b=action30(list,'<span>'+(i+1)+' · '+l+'</span><b style="color:'+colors30[Object.keys(states30).indexOf(a[i])]+'">'+states30[a[i]]+'</b>',()=>probe(i));b.dataset.point=i});
 const count=a.filter(x=>x!=='unknown').length;
 next.disabled=count<5;next.textContent=count<5?'Проверено '+count+' из 5':['Выбрать план','Проверить повторно','Сопоставить карты'][round]
 }
 function probe(i){
 const state=a[i]=sensation30(e,round,i);
 response.textContent=labels[i]+' · «'+reply31[state]+'»';

 draw()
 }
 draw()
}
function clock31(){
 const e=episode30,c=e.c,p=panel30('SIM / ДИНАМИКА','Эффект во времени',interpret30);
 const labels=labels41(c),stages=['Исходно','Начало','Повторная проба','Регресс','Возврат к исходному'];
 const bed=bed31(p,c,2,i=>{selected=i;show()});
 let selected=c.targets[0],timer=null,t=0;
 const caption=document.createElement('div');caption.className='v31';p.append(caption);
 const slider=slider26(p,'Время SIM',0,100,0,v=>{stop();t=v;show()});
 const btn=action30(p,'Запустить динамику',()=>{if(timer)return stop();if(t>=100)t=0;const epoch=performance.now()-t*135;timer=setInterval(()=>{t=Math.min(100,Math.floor((performance.now()-epoch)/135));show();if(t>=100)stop()},135);btn.textContent='Пауза'},'on');
 const destroy=clear26;clear26=()=>{stop();destroy()};
 function stop(){clearInterval(timer);timer=null;btn.textContent='Запустить динамику'}
 function show(){
 const j=t<10?0:t<36?1:t<62?2:t<92?3:4;
 let v=labels.map((_,i)=>{
 const late=e.maps[2][i];
 if(j<3)return e.maps[j][i];
 if(j===4||t>=78+(i+c.id)%5*3)return e.maps[0][i];
 return late==='absent'?'reduced':late
 });
 bed.update(v);slider.value=t;slider.nextElementSibling.textContent=t;
 caption.textContent=stages[j]+' · '+labels[selected]+' · '+states30[v[selected]]
 }
 show();
 action30(p,'Вернуться к сравнению',interpret30);
 line30(p,'Первые три этапа повторяют ваши пробы. Регресс и возврат смоделированы. Шкала условная, без пересчёта в минуты. Выберите точку для наблюдения.')
}
function sensation30(e,r,i){
 const c=e.c;
 if(c.base.includes(i))return 'baseline';
 if(!r||!e.result?.ok)return 'normal';
 const cover=({4:[2,4],12:[0],0:c.dorsal?[0]:[0,2],3:[1,3],1:[0,2,3],5:[0,3]})[e.plan];
 if(!cover.includes(i))return 'normal';
 if(r===1)return i===cover.at(-1)?'normal':'reduced';
 return c.partial.includes(i)||e.result.score<80?'reduced':'absent'
}
function plan30(){
 const e=episode30,c=e.c,p=panel30('04 / ПЛАН',c.title,()=>scan30(0));
 line30(p,'Проверьте гипотезу на фантоме. Сравниваются только кожные ответы слева. Выбор в игре не определяет анестезию для операции.');
 add25(p,'<small>ЦЕЛИ · '+c.targets.map(i=>labels41(c)[i]).join(' / ')+'</small>');
 const choices=c.dorsal?[4,0,3]:c.id>=24?[12,5,1]:c.region==='hand'?[0,3]:[5,1],buttons=[];
 if(chapter40>=0)line30(p,'Модуль за подходящий план и успешное самостоятельное задание. '+choices.map(n=>block41(n)+' — '+skill40({ok40:true,parts:[0,15],plan:n})).join('. ')+'. В готовом случае модуль не выдаётся.');
 for(let n of choices)buttons.push(action30(p,block41(n),()=>{e.plan=n;update()}));
 const check=action30(p,'',()=>{e.combo=!e.combo;update()});
 const nav=action30(p,'Сканирование всего тела · 3D',()=>whole33(c,plan30,e.plan));const run=action30(p,'На фантом · выполнить самостоятельно',()=>[4,12].includes(e.plan)?whole33(c,plan30,e.plan):needle28(e.plan,false,false,'IP',true),'on');
 const sim=action30(p,'Разбор готового случая команды',()=>complete30({ok:true,score:100,tech:'Готовый случай',demo:true,assisted:false}));
 function update(){
 buttons.forEach((b,j)=>b.className=e.plan===choices[j]?'on':'entry');
 nav.disabled=![0,1,3,5,4,12].includes(e.plan);run.hidden=[4,12].includes(e.plan);run.disabled=sim.disabled=e.plan===null;check.textContent=(e.combo?'✓ ':'＋ ')+'Подключить поддержку команды';check.className=e.combo?'on':'entry'
 }
 update();
 const guide=action30(p,'Обучение · сравнить доступные блокады',()=>academy48(plan30,choices));guide.id='guide48';
 line30(p,'Игровая мультимодальная анальгезия объединяет блокаду и поддержку команды. Комбо снижает входящий урон и время восстановления двойного импульса на 20%. На пробу холодом оно не влияет. В готовом случае вы оцениваете пациента без выполнения пункции и без баллов за технику. Ответы заданы сценаристом, это не прогноз для реального пациента.')
}
function complete30(res){
 let e=episode30;e.result=res;e.maps.length=1;
 scan30(1)
}
function gaps30(e){return e.c.targets.filter(i=>e.maps[2][i]!=='absent')}
function interpret30(){
 const e=episode30,c=e.c,p=panel30('07 / СРАВНЕНИЕ','Карта чувствительности',()=>scan30(2));
 let gap=gaps30(e);
 const host=document.createElement('div');host.className='cuCompare';p.append(host);
 const info=document.createElement('div');info.className='cuReply';p.append(info);
 function inspect(i){info.textContent=labels41(c)[i]+' · '+e.maps.map(a=>states30[a[i]]).join(' → ')}
 for(let r of [0,1,2]){let box=document.createElement('div');host.append(box);add25(box,'<small>'+['До','Рано','Повтор'][r]+'</small>');let slot=document.createElement('div');box.append(slot);map30(slot,c.region,e.maps[r],inspect,c.dorsal)}
 inspect(c.targets[0]);
 labels41(c).forEach((label,i)=>action30(p,(c.targets.includes(i)?'◆ ':'')+label+'<br><small>'+e.maps.map(a=>states30[a[i]]).join(' → ')+'</small>',()=>inspect(i)));
 action30(p,'3D · развитие и регресс',clock31,'on');add25(p,'<p>◆ Целевые точки. Какой вывод подтверждают пробы?</p>');
 const opts=['Все целевые точки перестали ощущать холод','Часть целей отвечает слабее или не оценивается однозначно','Нет нового эффекта ни в одной целевой точке'];
 let key=gap.length===0?0:c.targets.some(i=>['absent','reduced'].includes(e.maps[2][i]))?1:2;
 opts.forEach((v,j)=>action30(p,v,()=>{e.correct=j===key;e.conclusion=opts[key];decision30()}))
}
function decision30(){
 const e=episode30,c=e.c,p=panel30('08 / РЕШЕНИЕ','Что изменилось?',patients30);
 const gaps=gaps30(e);
 line30(p,(e.correct?'✓ Верно. ':'Разбор. ')+e.conclusion+'.<p>'+c.why+'</p>');
 line30(p,'Остались ответы или неопределённость · '+(gaps.map(i=>labels41(c)[i]).join(', ')||'нет')+'. Даже отсутствие ответа на холод не устанавливает готовность к операции.');
 for(let i of gaps){
 let state=e.maps[2][i],reason={baseline:'Исходная асимметрия. Нельзя приписать её новому эффекту.',reduced:'Частичный ответ. Холод ощущается слабее, но не исчез.',normal:e.result.ok?'Здесь холод ощущается без изменений. Проверьте, входила ли точка в выбранную зону.':'Техника на фантоме не зачтена. В симуляции нового эффекта нет.'}[state];
 line30(p,'<b>'+labels41(c)[i]+'</b><br>'+reason)
 }
 const quotes=['Я не чувствую холод так, как раньше. А как проверить движение?','Можно ещё раз сравнить с тем, что было до процедуры?','А что со вторым пальцем?','Когда сгибаю колено, внутри всё ещё болит.','Я боюсь вставать. Кто будет рядом?','Я не уверен, что одинаково чувствую эти два места.'];
 line30(p,c.name+' · «'+c.follow+'»');

 if(!e.combo&&gaps.length){
 const adapt=action30(p,'Добавить поддержку и повторную оценку',()=>{e.combo=true;adapt.disabled=true;adapt.textContent='✓ Команда подключена. Исходная карта сохранена.'})
 }
 const safe='Переоценить вместе с командой, отдельно учесть боль и функцию';
 const bad='Считать одной карты достаточно для начала операции';
 function act(v){e.safe=v;report30()}
 for(let val of (c.id%2?[false,true]:[true,false]))action30(p,val?safe:bad,()=>act(val))
}
function profile30(e){
 let c=e.c;
 let plan=e.plan===c.plan||c.id===2||((c.id===4||c.id>=6&&c.id<20)&&c.plan===5&&e.plan===1);
 const parts=[e.asked?15:0,plan?15:0,e.result.demo?0:Math.round(e.result.score*(e.result.assisted?.175:.25)),e.correct?25:0,e.safe?20:0];
 let score=parts.reduce((a,b)=>a+b,0);
 return {pulseBonus:!!e.result.pulseBonus,id:c.id,score,parts,gaps:gaps30(e).length,combo:e.combo,won:false,plan:e.plan,demo:!!e.result.demo}
}
function save30(r){
 const db=records30(),old=db[r.id];
 db[r.id]={...(old&&old.score>r.score?old:r),won:r.won||!!old?.won,attempts:(old?.attempts||0)+1};
 try{vault60.setItem('cu30',JSON.stringify(db))}catch{return false}return true
}
function report30(){
 const e=episode30,c=e.c,p=panel30('09 / БРИФИНГ',c.name+' · '+block41(e.plan),patients30);
 if(!e.safe){line30(p,'По карте нельзя подтвердить готовность к операции. Выполните переоценку с командой.');action30(p,'Провести переоценку',()=>{e.reviewed=true;report30()},'on');if(!e.reviewed)return;p.lastChild.remove();line30(p,'Переоценка выполнена. Первоначальная ошибка сохранена в разборе.')}
 if(!e.record){e.record=profile30(e);e.saved=save30(e.record)}
 const r=e.record;if(active50!=null)record50(e);if(chapter40>=0)checkpoint40(e);
 line30(p,'<small>ИТОГ СЛУЧАЯ · '+(r.demo?'РАЗБОР':'ФАНТОМ')+'</small><h2>'+r.score+' / 100</h2>'+['Анамнез','План','Техника','Карта','Решение'].map((k,i)=>k+' '+r.parts[i]).join(' · '));
 line30(p,(r.parts[1]?'План принят для этой учебной задачи.':'Сопоставьте цель с вариантом «'+block41(c.plan)+'».')+'<p>Симуляция боя · урон +'+Math.round(r.score*.30)+'%. Не подтверждено точек: '+r.gaps+'. Темп атак врагов +'+r.gaps*4+'%.</p>'+(r.combo?'Комбо · меньше входящего урона и быстрее повторный импульс.':'Без командной поддержки.'));
 if(r.pulseBonus)line30(p,'ПУЛЬС · Щит на первое попадание.');if(!e.saved)line30(p,'Хранилище недоступно. Сессия продолжается без сохранения.');
 if(chapter40>=0){
 line30(p,skill40(db40.ready[chapter40]));
 action30(p,'Подготовиться · '+boss40(chapter40),()=>retry40(chapter40),'on').id='prep40';
 action30(p,'К карте планет',()=>map40(chapter40));return}
 action30(p,'В бой · '+(c.region==='hand'?'THE CRUSHER':'KNEE CITADEL'),()=>fight30({...r,mission:c.region==='hand'?0:5,name:c.name}),'on');
 action30(p,'Разбор без боя',()=>debrief30(false));if(active50!=null)courseResult50(p,e)
}
function debrief30(won){
 const e=episode30,r=e.record,c=e.c,p=panel30('10 / ИТОГ',won?'Сектор пройден':'Разбор случая',room30);
 if(won&&!r.won){r.won=true;const db=records30();if(db[r.id]){db[r.id].won=true;try{vault60.setItem('cu30',JSON.stringify(db))}catch{}}}
 add25(p,'<div class="patient45">'+avatar45(c)+'<aside><small>'+(won?'ЗАПИСЬ ПРИНЯТА':active50!=null?'УЧЕБНАЯ СМЕНА':'СВЯЗЬ ПРЕРВАНА')+'</small><b>'+c.name+'</b><em>'+c.title+'</em></aside></div>');line30(p,c.name+' · '+r.score+'/100<p>'+e.conclusion+'. '+c.why+'</p>Результат боя не меняет оценку проб.');
 if(active50!=null){
 courseResult50(p,e);const n=active50;
 action30(p,'Повторить случай',()=>intake30(c.id));
 action30(p,'Пациенты главы',()=>course50(n),'on');
 action30(p,'Все главы',()=>course50()).id='chapters50';return
 }
 if(chapter40>=0)return after40(p,won);action30(p,'Повторить случай',()=>intake30(c.id));action30(p,'Следующий пациент',()=>intake30((c.id+1)%28),'on');action30(p,'Карьера',career30);action30(p,'Операционная',room30)
}
function career30(){
 const db=records30(),rows=Object.values(db),p=panel30('ПРОФИЛЬ','Карьера',room30);
 let count=rows.filter(r=>r.score>=70).length,rank=count>=20&&rows.some(r=>r.parts[2]===25)?3:count>=4?2:count>=2?1:0;
 line30(p,'<small>ИГРОВОЙ РАНГ</small><h2>'+['Ординатор','Анестезиолог','Старший врач','Руководитель службы боли'][rank]+'</h2>Случаев от 70 баллов · '+count+'/28. Побед · '+rows.filter(r=>r.won).length);
 ['Анамнез','Планирование','Техника','Интерпретация','Безопасность'].forEach((label,i)=>{
 let pct=rows.length?Math.round(100*rows.reduce((a,b)=>a+b.parts[i],0)/rows.length/[15,15,25,25,20][i]):0;
 add25(p,'<div>'+label+' · '+pct+'%<progress max="100" value="'+pct+'"></progress></div>')});
 line30(p,'Лучшие попытки на этом устройстве. Повышение за 2 и 4 случая. Для последнего ранга нужны 20 случаев из 28 и хотя бы одна полная оценка за технику. Готовые случаи дают до 75 баллов. Это игровой прогресс, без квалификационной оценки.');
 for(let r of rows){
 const c=cases30[r.id];
 action30(p,c.name+' · '+r.score+'/100 · попыток '+r.attempts+'<br><small>'+block41(r.plan)+' · без подтверждения '+r.gaps+(r.won?' · ✓ бой':'')+'</small>',()=>intake30(r.id))
 }
 action30(p,'К пациентам',patients30,'on')
}

function start27(){
 let p=panel25('3.1','BLOCK MASTER',room30);
 add25(p,'<div class="banner"><small>POCUS MOSCOW / 3D</small><h2>Блокады под УЗ-контролем</h2>12 блокад · 2 техники · 3 осложнения</div>');
 for(let [name,f] of [['Игла и распространение · SIM',()=>needle28()],['Экзамен · станция и группа',exam29],['Анатомия тела · 3D',()=>atlas27()],['Датчик · компрессия и артефакты',()=>probe26(1)],['УЗИ в пространстве · предплечье',tracked27],['Клинические развилки',cases27],['Моя библиотека POCUS MOSCOW',library27],['Оценка техники',history27],['SONOVERSE · экзамен и группа',front26],['Данные и ограничения',about27]])p.append(btn25(name+'　›',f,'entry'))
}
function about27(){
 let p=panel25('ОБ ИЗДАНИИ','Данные и границы',start27);
 add25(p,'<p>BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. Выборка версии 3.0. Геометрия упрощена, координаты округлены, материалы и русские подписи добавлены. Отображаются выбранные структуры. Глубокий вид скрывает мышцы.</p><a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank">BodyParts3D ↗</a><p>Qi Li et al. Freehand ultrasound without external trackers, Zenodo 7740734. 012 / RH_Ver_L. Взяты кадры 50–179, уменьшены и преобразованы в JPEG. Пространственные положения рассчитаны с поправкой на задержку трекера. Исходная система отсчёта — оптический трекер. Показана относительная геометрия сканирования, без совмещения с анатомией другого человека.</p><a href="https://doi.org/10.5281/zenodo.7740734" target="_blank">Zenodo ↗</a><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0 ↗</a><p>Объём для практики датчиком — отдельная математическая модель. Компрессия и артефакты приближённые. Результат не оценивает способность выполнить процедуру у пациента.</p>');
 p.append(btn25('Источники SONOVERSE',credits26))
}
function history27(){
 let p=panel25('ПРАКТИКА','Удержание цели',start27),h=[];
 try{h=JSON.parse(vault60.getItem('practice27')||'[]')}catch{}
 add25(p,'<p>За пять секунд оценивается доля отсчётов в заданном диапазоне по пяти признакам. Итог — среднее пяти процентов. Последние 25 попыток хранятся в этом браузере вне журнала группы.</p>');
 regions26.forEach((a,i)=>p.append(btn25(a[0]+' · тренировка',()=>probe26(i))));
 if(!h.length)add25(p,'<p>Выберите область, настройте срез и нажмите «Оценить удержание».</p>');
 for(let t of h)add25(p,'<div class="memo"><b>'+regions26[t.i][0]+' · '+t.score+'/100</b> · '+(t.help?'с подсказкой':'самостоятельно')+'<p>'+t.marks.map((x,j)=>['Центр','Ось','Наклон','Нажим','Глубина'][j]+' '+x+'%').join(' · ')+'</p></div>')
}
const branches27=[
 [1,'Исчезнувший сосуд','На паховом срезе рядом с артерией почти не осталось просвета второй структуры. Датчик сильно прижат.',['Сразу решить, что сосуда нет','Ослабить нажим и сравнить форму'],1,'При меньшем нажиме просвет восстановился. Вена в этой модели податливее артерии.','Повторный обзор показал изменение формы при изменении давления. Первое изображение зависело от нажима.','Как проверить этот эффект?',['Сравнить два уровня нажима в той же плоскости','Сдвинуть датчик и одновременно изменить усиление'],0,'Меняйте по одному параметру. Игровой эффект компрессии не определяет проходимость сосуда.'],
 [0,'Тёмная структура','При наклоне датчика участок нерва потемнел. Соседние структуры видны.',['Вернуть прежний угол','Считать находку доказательством повреждения'],0,'Яркость вернулась. Для анизотропии характерна зависимость эхогенности от угла.','После повторного исследования под исходным углом яркость вернулась. Одного тёмного участка недостаточно для вывода.','Как проверить гипотезу в модели?',['Оценивать только один кадр','Изменять наклон, сохраняя сдвиг и усиление'],1,'Сравните разные углы и плоскости. В реальной практике требуется клиническое сопоставление.'],
 [2,'За ребром','Под яркой дугой почти нет эха. Как проверить, связан ли эффект с ребром?',['Принять тёмную зону за жидкость','Сравнить с межрёберным окном'],1,'В соседнем окне видна линия плевры. Тёмная полоса перемещается вместе с изображением ребра.','После смещения датчика полоса осталась за контуром ребра. Акустическая тень может имитировать тёмную полость.','В глубине повторяются горизонтальные линии. Какой механизм смоделирован?',['Реверберация','Изменение просвета вены'],0,'Сравните рисунок с реверберацией и без неё на глубине 120%. Условная картина не позволяет поставить диагноз.'],
 [3,'Три слоя','На косом срезе стенки живота две яркие границы сближаются. Что выбрать?',['Сопоставить с соседними срезами и схемой слоёв','Считать яркую линию нервом'],0,'На соседнем срезе удаётся разделить мышечные слои.','После смены плоскости видно, что яркая линия продолжается вдоль мышцы. Она сама по себе не доказывает наличие нерва.','Какие мышцы ограничивают изучаемую глубокую плоскость?',['Наружная и внутренняя косые','Внутренняя косая и поперечная'],1,'Проверьте расположение слоёв в модели и сопоставьте с 3D-атласом.']
];
function cases27(){
 let p=panel25('СЦЕНАРИИ','Клинические развилки',start27);
 add25(p,'<p>Два решения и практическое задание. Разбираем качество изображения, а не ставим диагноз по одному кадру.</p>');
 branches27.forEach((c,j)=>p.append(btn25('<small>0'+(j+1)+' / '+regions26[c[0]][0]+'</small><br>'+c[1],()=>branch27(j),'entry')))
}
function branch27(j,step=0,score=0){
 const [i,title,q,a,k,good,bad,q2,b,l,note]=branches27[j],p=panel25('СЛУЧАЙ 0'+(j+1),title,cases27);
 if(step===2){add25(p,'<small>ВЕРНЫХ РЕШЕНИЙ · '+score+'/2</small><p>'+note+'</p>');p.append(btn25('Проверить на датчике →',()=>probe26(i),'on'),btn25('Повторить случай',()=>branch27(j)));return}
 if(step)add25(p,'<div class="memo">'+(score?good:bad)+'</div>');
 add25(p,'<strong>'+(step?q2:q)+'</strong>');
 (step?b:a).forEach((s,t)=>p.append(btn25(s,()=>{
 let ok=t===(step?l:k);
 if(!step&&!ok){let box=panel25('ПОВТОРНЫЙ ОСМОТР',title,cases27);add25(box,'<p>Находка пока неоднозначна. Какую проверку пропустили?</p><div class="memo">'+a[k]+'</div>');box.append(btn25('Получить новый срез',()=>branch27(j,1,0),'on'))}
 else branch27(j,step+1,score+Number(ok))
 },'entry')))
}
async function library27(){
 const p=panel25('ЛОКАЛЬНЫЙ АРХИВ','POCUS MOSCOW',start27);
 add25(p,'<p>Здесь хранятся ваши обезличенные материалы. Импорт не отправляет файлы на сервер. Используйте только записи, разрешённые для обучения.</p>');
 p.append(btn25('Открытая серия с трекингом',tracked27),btn25('8 открытых кинопетель',()=>loops26(2,library27)));
 add25(p,'<small>МОИ ИССЛЕДОВАНИЯ</small><input id="caption27" maxlength="52" placeholder="Учебное название без ФИО"><input id="file27" type="file" accept="image/png,image/jpeg,video/mp4,video/webm"><label><input type="checkbox" id="safe27"> Проверил обезличивание и права</label><p id="msg27"></p>');
 let db;
 try{db=await new Promise((resolve,reject)=>{let r=indexedDB.open('pocus27',1);r.onupgradeneeded=()=>r.result.createObjectStore('clips',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>resolve(r.result);r.onerror=reject})}catch{if(p.isConnected)$('msg27').textContent='Хранилище недоступно. Откройте серверную сборку.';return}
 if(!p.isConnected){db.close();return}
 clear26=()=>db.close();
 let clips=()=>db.transaction('clips','readwrite').objectStore('clips');
 p.append(btn25('Сохранить локально',()=>{
 let f=$('file27').files[0],n=$('caption27').value.trim();
 if(!n||!f||!$('safe27').checked||!['video/mp4','video/webm','image/png','image/jpeg'].includes(f.type)||f.size>100*1024*1024){$('msg27').textContent='Укажите название и подтвердите проверку. Поддерживаются JPEG, PNG, MP4 и WebM до 100 МБ.';return}
 let req=clips().add({title:n,file:f});req.transaction.oncomplete=library27;req.transaction.onabort=()=>{if(p.isConnected)$('msg27').textContent='Не удалось записать. Проверьте свободное место.'}
 },'on'));
 let req=clips().openCursor(null,'prev');
 req.onsuccess=()=>{let cur=req.result;if(!cur||!p.isConnected)return;
 let {id,title,file}=cur.value,b=btn25('',()=>{
 let page=panel25('МОИ ЗАПИСИ','Просмотр',library27),el=document.createElement(file.type.startsWith('video')?'video':'img'),u=URL.createObjectURL(file);
 page.previousElementSibling.textContent=title;el.controls=true;el.playsInline=true;el.src=u;el.style='width:100%;height:auto;max-height:55dvh;object-fit:contain';page.append(el);
 clear26=()=>{URL.revokeObjectURL(u)};
 page.append(btn25('Удалить из архива',async()=>{if(!confirm('Удалить локальную копию?'))return;let r=indexedDB.open('pocus27');r.onsuccess=()=>{let d=r.result;let tr=d.transaction('clips','readwrite');tr.objectStore('clips').delete(id);tr.oncomplete=()=>{d.close();library27()}}}))
 });b.textContent=title;p.append(b);cur.continue()}
}
function probe26(i=0){record26('visit','m'+i);
 const p=panel25('ЛИНЕЙНЫЙ ДАТЧИК','Плоскость среза',start27);
 select26(p,regions26.map(r=>r[0]),i,probe26);
 add25(p,'<div id="rig26"><canvas id="mesh26"></canvas><small>3D / СХЕМА</small></div><canvas id="scan26" width="384" height="224"></canvas><div id="info26" class="caption"></div>');
 const T=THREE,region=regions26[i],layers=region[3],specs=region[5],cv=$('mesh26'),out=$('scan26'),g=out.getContext('2d'),W=384,H=224,img=g.createImageData(W,H);
 let pressure=0,fx=[true,true,true,true],assist=false,samples=[],watch=0;let yaw=0,tilt=0,offset=0,along=0,gain=100,depth=100,spin=.38,open=2,wait=false,ended=false;
 let scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),render;
 try{render=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{cv.hidden=true;add25(p,'<p>WebGL недоступен. Расчётный срез работает отдельно.</p>')}
 let hemi=new T.HemisphereLight(0xf1ffff,0x705075,1.6),key=new T.DirectionalLight(0xffeedc,2.35);key.position.set(4,5,3);scene.add(hemi,key);
 const group=new T.Group();scene.add(group);
 function mesh(parent,geo,color,x,y,z,m={}){
 let ob=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.52,...m}));ob.position.set(x,y,z);parent.add(ob);return ob}
 const box=(parent,color,x,y,z,w,h,l,m)=>mesh(parent,new T.BoxGeometry(w,h,l,w>2?32:1,1,w>2?28:1),color,x,y,z,m);
 const shade=[0xbc7058,0xe7b571,0x9d4441,0x813445,0xb56152,0x5a283d];
 const slabs=layers.map((d,j)=>{let a=layers[j-1]||0;return box(scene,shade[j],0,-(a+d)*.5,0,2.74,d-a-.004,2.36,{transparent:true,depthWrite:false})});
 const tex=document.createElement('canvas');tex.width=512;tex.height=256;
 const brush=tex.getContext('2d');brush.fillStyle='#f8dcd2';brush.fillRect(0,0,512,256);
 for(let j=0;j<690;j++){brush.beginPath();brush.lineWidth=1.3+(j%3)*.51;brush.strokeStyle=j%2?'#fffafa89':'#75263f58';let x=j*47%590-37;brush.moveTo(x,0);brush.bezierCurveTo(x+15,80,x-15,145,x+18,256);brush.stroke()}
 const pattern=new T.CanvasTexture(tex);pattern.colorSpace=T.SRGBColorSpace;
 slabs.forEach((o,j)=>{if(j>1)o.material.map=pattern});
 const fascia=layers.map((v,j)=>box(scene,0xf8dfcd,0,-v+.002,0,2.74,.007,2.36,{transparent:true,opacity:.19,depthWrite:false}));
 const color={'нерв':0xffd452,'артерия':0xf84442,'вена':0x328af8,'ребро':0xffe9cf,'кость':0xffe9cf};
 function path(x,d,z){return x+(i===2?0:.053*Math.sin(z*2.3+d*5))}
 for(let [x,d,r,name] of specs){
 function tube(dx,dy,rad,col){
 let pts=Array.from({length:29},(_,j)=>{let z=(j/28-.5)*2.35;return new T.Vector3(path(x,d,z)+dx,-d-dy,z)});
 let piece=mesh(scene,new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,rad,14,false),col,0,0,0);piece.userData.kind=name;piece.userData.mid=d}
 if(name==='нерв'){tube(0,0,r*.47,0xffc12d);for(let h=0;h<7;h++)tube(.68*r*Math.sin(h*6.283/7),.68*r*Math.cos(h*6.283/7),.315*r,h%2?0xffe179:0xeaa82d)}
 else tube(0,0,r,color[name])
 }
 const parts=scene.children.filter(o=>o.isMesh);
 for(let o of parts)o.userData.rest=o.geometry.attributes.position.array.slice();
 let c27=1,s27=0;
 function weight(x,z){
 const u=(x-offset*.01)*c27-(z-along*.01)*s27,v=(x-offset*.01)*s27+(z-along*.01)*c27;
 return Math.exp(-4*Math.max(0,Math.abs(u)-.43)**2-4.7*v*v)
 }
 function move27(d,w){return d+w*Math.max(0,1-d/.82)}
 function squeeze(type,w){return type==='вена'?1-.89*w:type==='артерия'?1-.115*w:type==='нерв'?1-.20*w:1}
 function deform27(){
 for(let o of parts){let {rest,kind,mid}=o.userData,attr=o.geometry.attributes.position;
 if(kind==='кость'||kind==='ребро')continue;
 for(let j=0;j<rest.length;j+=3){let x=rest[j],d=-rest[j+1],z=rest[j+2],w=pressure*.01*weight(x,z);
 attr.array[j+1]=-(kind?move27(mid,w*indent)+(d-mid)*squeeze(kind,w):move27(d,w*indent))}
 attr.needsUpdate=true;o.geometry.computeVertexNormals()
 }}
 const indent=i===2?.066:.195;
 const sensor=new T.Group;group.add(sensor);
 box(sensor,0xc7dee3,0,.12,0,1.14,.21,.20);
 box(sensor,0x142b3e,0,.017,0,1.15,.04,.213);
 box(sensor,0x39f4d5,-.49,.122,.106,.064,.14,.012,{emissive:0x079e94});
 mesh(sensor,new T.CylinderGeometry(.127,.32,.34,20),0x91b3c4,0,.38,0).scale.z=.46;
 mesh(sensor,new T.CylinderGeometry(.078,.13,.25,16),0x264557,0,.665,0);
 const plane=box(sensor,0x3beace,0,-.5,0,1.7,1,.006,{transparent:true,opacity:.28,depthWrite:false,emissive:0x168478});
 const border=new T.LineSegments(new T.EdgesGeometry(plane.geometry),new T.LineBasicMaterial({color:0x86ffe4}));plane.add(border);
 const noise=new Uint8Array(262144);let seed=19;for(let a=0;a<noise.length;a++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[a]=seed>>>24}
 function draw(){
 wait=false;if(ended)return;
 let A=yaw*Math.PI/180,B=tilt*Math.PI/180,c=Math.cos(A),s=Math.sin(A),k=Math.cos(B),m=Math.sin(B),D=depth/100,OX=offset/100,OZ=along/100;
 c27=c;s27=s;deform27();let press=pressure*.01,contact=press*indent;group.position.set(OX,-contact,OZ);group.rotation.y=A;sensor.rotation.x=B;plane.position.y=-D/2;plane.scale.y=D;
 slabs.forEach((o,j)=>{o.visible=j>=open;fascia[j].visible=j>=open&&j<layers.length-1;o.material.opacity=j===open?.26:.46;o.renderOrder=-10+j});
 if(render){
 let w=cv.clientWidth,h=cv.clientHeight,aspect=w/h;
 if(w&&h){render.setSize(Math.min(880,2*w),Math.min(520,2*h),false);
 let hh=Math.max(1.36,1.96/aspect);cam.top=hh;cam.bottom=-hh;cam.left=-hh*aspect;cam.right=hh*aspect;
 cam.position.set(Math.sin(spin)*4,1.86,Math.cos(spin)*4);cam.lookAt(0,-.17,0);cam.updateProjectionMatrix();render.render(scene,cam)}
 }
 for(let u=0;u<W;u++){
 let dx=(u/W-.5)*1.7,shadow=1,enhance=1;
 for(let v=0;v<H;v++){
 let y=v*D/H,d=y*k,X=OX+c*dx-s*m*y,Z=OZ-s*dx-c*m*y;
 let n=noise[((Math.floor(X*161)*1879+Math.floor(Z*109)*271+Math.floor(d*155)*59)&262143)]/255;
 let physical=d+contact,w=press*weight(X,Z),disp=indent*w;
 d=physical<.82?(physical-disp)/(1-disp/.82):physical;
 let l=0;while(d>layers[l])l++;
 let echo=[139,64,83,74,63,43][l]||35;
 if(i===2&&l>=4)echo=15;
 let bound=layers[l];
 if(Math.abs(d-bound-.004*Math.sin(X*21+Z*8))<.008)echo=214;
 else if(l>=2)echo+=16*Math.sin(215*d+Math.sin(X*8+Z*11)*2+X*13);
 if(fx[1]&&i===2&&physical>.60){let gap=move27(.51,disp)-contact;let nref=Math.round(y/gap);if(nref>=2)echo+=190/nref*Math.exp(-((y-gap*nref)**2)/.000075)}
 if(fx[1]&&i!==2&&d>.17&&d<.54)echo+=Math.max(0,1-d/.55)*110*Math.exp(-((d/.105-Math.round(d/.105))**2)*230);
 for(let j=0;j<specs.length;j++){
 let [a,b,r,type]=specs[j],xd=X-path(a,b,Z),rigid=type==='кость'||type==='ребро',yd=(physical-(rigid?b:move27(b,disp)))/squeeze(type,w),dist=(xd*xd+yd*yd)/(r*r);
 if(dist>1.19)continue;
 if(type==='ребро'||type==='кость'){if(yd<-.78*r){shadow=fx[2]?.12:1;echo=227/shadow}else echo=16}
 else if(dist>.78)echo=197;
 else if(type==='нерв')echo=(158+59*Math.cos(xd*132)*Math.sin(yd*183))*(fx[0]?.25+.75*Math.exp(-((tilt/15)**2)):1);
 else {echo=11;if(fx[3])enhance=1+.68*squeeze(type,w)}
 }
 let lum=echo*(.31+n*1.31)*shadow*enhance*(1-.16*d)*gain*.01;
 if(Math.abs(X)>1.37||Math.abs(Z)>1.18||(d>1&&i!==2))lum=1;
 let b=4*(v*W+u);img.data[b]=lum*.94;img.data[b+1]=lum;img.data[b+2]=lum*1.045;img.data[b+3]=255
 }}
 g.putImageData(img,0,0);g.fillStyle='#68f4d8';g.fillRect(8,7,8,8);g.font='bold 11px monospace';g.fillText('SIM / '+yaw+'°',23,16);
 for(let j=0;j<depth;j+=5)g.fillRect(W-(j%20?6:13),j/depth*H,14,1);
 let dxGoal=Math.abs(offset-precise());
 $('target26').textContent=Math.abs(tilt)>4?'Выровняйте наклон.':dxGoal>4?(offset>precise()?'Сместите влево.':'Сместите вправо.'):depth<target[1]*100+9?'Увеличьте глубину.':yaw<85?'Метка по центру. Поверните вдоль.':'✓ Центр и направление совпадают в модели.';
 $('info26').textContent='Расчётный срез · '+(yaw<15?'поперечный':yaw>74?'продольный':'косой')+' · '+region[1];
 }
 function queue(){if(!wait&&!ended){wait=true;requestAnimationFrame(draw)}}
 const params=[];
 const target=specs[0];
 function precise(){return Math.round(100*path(target[0],target[1],along/100))}
 function center(){assist=true;
 set(params[1],0);set(params[2],precise());set(params[0],90);set(params[4],100)
 }

 function bar(n,min,max,val,f){let el=slider26(p,n,min,max,val,v=>{f(v);queue()});params.push(el);return el}
 function set(el,v){el.value=Math.round(v);el.oninput()}
 row26(p,btn25('Поперёк',()=>set(params[0],0)),btn25('Вдоль',()=>set(params[0],90)),btn25('Сброс',()=>{spin=.38;assist=false;params.forEach((el,j)=>set(el,[0,0,0,0,100,100,2,0][j]))}));
 let pressureBar=slider26(p,'Нажим %',0,100,0,v=>{pressure=v;queue()});
 const fxRow=document.createElement('details');fxRow.className='memo';fxRow.innerHTML='<summary>Артефакты · сравнить</summary><p>Наклоните датчик над нервом. На груди сравните тень рёбер и повторы плевральной линии при большой глубине. На бедре ищите усиление за сосудом. Эффекты иллюстративны.</p>';p.append(fxRow);
 ['Анизотропия','Реверберация','Акустическая тень','Дистальное усиление'].forEach((label,j)=>{let b=btn25('✓ '+label,()=>{fx[j]=!fx[j];b.textContent=(fx[j]?'✓ ':'○ ')+label;b.className=fx[j]?'on':'';queue()},'on');b.style='width:100%;margin-top:6px';fxRow.append(b)});
 let train=document.createElement('details');train.className='memo';train.innerHTML='<summary>Практика · удержать структуру</summary><p>Найдите '+(['срединный нерв','бедренный нерв','левое ребро','нерв между слоями мышц'][i])+' в центре среза. Поверните датчик вдоль структуры, без наклона.</p><p id="target26"></p>';p.append(train);
 train.append(btn25('Показать положение',center));
 bar('Поворот °' ,0,90,0,v=>yaw=v);bar('Наклон °',-32,32,0,v=>tilt=v);bar('Сдвиг',-64,64,0,v=>offset=v);bar('Вдоль оси',-62,62,0,v=>along=v);
 bar('Глубина %',45,120,100,v=>depth=v);bar('Усиление %',45,160,100,v=>gain=v);bar('Снять слои',0,layers.length,2,v=>open=v);
 params.push(pressureBar);
 const report=document.createElement('div');report.className='memo';report.innerHTML='<small>ТЕХНИКА / УДЕРЖАНИЕ 5 С</small><p>Выведите цель по длинной оси в центр без наклона. Глубина 80–110%, нажим до 30% в этой модели. Это игровые критерии.</p><p id="score27"></p>';
 const startTest=btn25('Оценить удержание',()=>{
 if(watch)return;samples=[];startTest.disabled=true;let trained=assist,start=performance.now();
 watch=setInterval(()=>{
 if(document.hidden){clearInterval(watch);watch=0;startTest.disabled=false;$('score27').textContent='Прервано. Повторите с открытой вкладкой.';return}
 samples.push([Math.abs(offset-precise())<=5,yaw>=82,Math.abs(tilt)<=5,pressure<=30,depth>=80&&depth<=110]);
 let left=5-(performance.now()-start)/1000;$('score27').textContent='Удерживайте · '+Math.max(0,left).toFixed(1)+' с';
 if(left>0)return;
 clearInterval(watch);watch=0;startTest.disabled=false;
 let marks=samples[0].map((_,j)=>Math.round(100*samples.filter(a=>a[j]).length/samples.length)),score=Math.round(marks.reduce((a,b)=>a+b)/5);
 $('score27').textContent=score+' / 100 · '+((trained||assist)?'с подсказкой':'самостоятельно')+' · '+marks.map((n,j)=>['центр','ось','наклон','нажим','глубина'][j]+' '+n+'%').join(' · ');
 try{let h=JSON.parse(vault60.getItem('practice27')||'[]');h.unshift({i,score,marks,help:trained||assist});vault60.setItem('practice27',JSON.stringify(h.slice(0,25)))}catch{}
 },100)
 },'on');report.append(startTest);train.after(report);
 add25(p,'<div class="memo">Ведите пальцем по срезу для сдвига датчика. Вращайте 3D-модель горизонтальным жестом. Бирюзовая метка показывает левый край среза. Скрытие слоёв меняет только обзор модели.</div><small>ОТ ПОВЕРХНОСТИ ВГЛУБЬ</small><p>'+region[4].join(' → ')+'</p><p>'+region[2]+'</p><div class="caption">Жёлтый — нерв, красный — артерия, синий — вена, светлый — кость. Условный учебный объём. Без калибровки в миллиметрах.</div>');
 p.append(btn25('Реальные изображения',()=>zone26(i),'on'));
 for(let canvas of [cv,out]){
 let drag;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,spin,offset,along]};
 canvas.onpointermove=e=>{if(!drag)return;let x=e.clientX-drag[0],y=e.clientY-drag[1];if(canvas===cv){spin=drag[2]+x*.013;queue()}else{set(params[2],drag[3]+x*.38);set(params[3],drag[4]+y*.57)}};
 canvas.onlostpointercapture=()=>drag=null
 }
 let obs=new ResizeObserver(queue);obs.observe(cv);
 clear26=()=>{ended=true;brake44();clearInterval(watch);obs.disconnect();pattern.dispose();scene.traverse(o=>{o.material?.dispose();o.geometry?.dispose()});render?.dispose();render?.forceContextLoss()};
 queue()
}
let key26='',session26=null,local26={log:[],seen:[]},pending26=Promise.resolve(),err26='';
try{local26=JSON.parse(vault60.getItem('local26')||'null')||local26}catch{}
async function call26(uri,k=key26,body){
 const r=await fetch('/api/'+uri,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+k,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 if(!r.ok)throw Error('Ошибка доступа');return r.json()
}
async function connect26(k){
 let user=await call26('me',k);key26=k;session26=user;
 try{sessionStorage.setItem('key26',k)}catch{}
}
function record26(type,data){
 if(!key26){
 if(type==='exam')local26.log.push(data);
 if(type==='visit'&&!local26.seen.includes(data))local26.seen.push(data);
 try{vault60.setItem('local26',JSON.stringify(local26))}catch{}
 return
 }
 pending26=pending26.then(async()=>{try{let r=await call26('event',key26,{type,data});session26=r}catch{err26='Не удалось сохранить результат на сервере. Проверьте доступ и повторите задание.'}})
}
function exam26(){
 const items=cine26.map((_,j)=>j);
 function mix(a){for(let j=a.length-1;j>0;j--){let v=Math.floor(Math.random()*(j+1));[a[v],a[j]]=[a[j],a[v]]}return a}
 mix(items);let results=[],locked=false;
 function next(){
 let j=results.length,i=items[j],p=panel25('ЭКЗАМЕН / '+(j+1)+' из 8','Интерпретация записи',()=>{if(!results.length||confirm('Выйти без сохранения попытки?'))front26()});
 cinema26(p,i);let a=cine26[i];add25(p,'<strong>'+a[1]+'</strong>');let selected=-1,options=[],submit=btn25(j===7?'Завершить экзамен':'Принять ответ →',()=>{
 if(locked||selected<0)return;locked=true;results.push([i,selected]);if(results.length<8){locked=false;next()}else{record26('exam',results);review26(results)}
 },'on');submit.disabled=true;
 mix([0,1,2]).forEach(k=>{let b=btn25(a[2][k],()=>{selected=k;options.forEach(o=>o.className='entry');b.className='on';submit.disabled=false},'entry');p.append(b);options.push(b)});p.append(submit);
 add25(p,'<div class="caption">Ответы и пояснения — после всех восьми записей. Учебная самопроверка.</div>')
 }next()
}
function points26(list){return list.filter(([i,j])=>cine26[i][3]===j).length}
function review26(list){
 let p=panel25('РАЗБОР',points26(list)+' из 8',front26);
 p.append(btn25('Профиль и группа',account26,'on'));
 for(let [i,j] of list){
 let a=cine26[i];add25(p,'<div class="memo"><small>'+(j===a[3]?'✓ ВЕРНО':'К ПОВТОРЕНИЮ')+'</small><br><b>'+a[0]+'</b><p>Ваш ответ · '+a[2][j]+'</p><p>Ключ · '+a[2][a[3]]+'</p>'+a[4]+'</div>');p.append(btn25('Посмотреть запись',()=>loops26(i,()=>review26(list))))}
 p.append(btn25('Ещё попытка',exam26))
}
async function account26(){
 let p=panel25('ГРУППА','Учебный профиль',front26);await pending26;if(!p.isConnected)return;
 if(key26)try{await connect26(key26)}catch{key26='';session26=null;err26='Соединение с сервером недоступно или ключ отозван.'}
 if(!p.isConnected)return;
 if(err26)add25(p,'<p>'+err26+'</p>');
 const info=session26||local26;
 const score=info.log.map(points26);
 add25(p,'<div class="memo"><small>'+(session26?info.group+' / '+(info.role==='teacher'?'ПРЕПОДАВАТЕЛЬ':'ОРДИНАТОР'):'ЛОКАЛЬНЫЙ РЕЖИМ')+'</small><h2>'+(session26?info.name:'Гость')+'</h2>Открыто модулей · '+info.seen.length+'/12<br>Экзаменов · '+score.length+'<br>Лучший балл · '+(score.length?Math.max(...score)+'/8':'—')+'</div>');
 if(!session26){
 if(false){
 add25(p,'<label>Персональный ключ группы<input id="key26" type="password" autocomplete="off" style="width:100%"></label><p id="login26"></p>');
 p.append(btn25('Войти',async()=>{try{await connect26($('key26').value.trim());err26='';account26()}catch{if($('login26'))$('login26').textContent='Проверьте ключ и доступность сервера.'}},'on'))
 }else add25(p,'<p>Для входа в группу откройте игру по адресу учебного сервера. На этой странице результаты сохраняются только в браузере.</p>')
 }else{
 if(info.role==='teacher')p.append(btn25('Кабинет преподавателя',dashboard26,'on'));
 p.append(btn25('Выйти',()=>{key26='';session26=null;err26='';try{sessionStorage.removeItem('key26')}catch{}account26()}))
 }
 add25(p,'<p>Здесь учитываются открытия четырёх моделей и восьми кинопетель, а также завершённые экзамены SONOVERSE. Прогресс NEUROVERSE и боевой кампании остаётся локальным.</p>');
 info.log.slice(-10).reverse().forEach((r,j)=>p.append(btn25('Попытка '+(score.length-j)+' · '+points26(r)+'/8 · разбор',()=>review26(r))))
}
async function dashboard26(){
 const p=panel25('ПРЕПОДАВАТЕЛЬ','Статистика группы',account26);
 try{
 let list=await call26('group');if(!p.isConnected)return;
 let all=list.flatMap(a=>a.log),n=list.filter(a=>a.log.length).length;
 add25(p,'<div class="memo">Сдали · '+n+' из '+list.length+'<br>Попыток · '+all.length+'<br>Средний балл за все попытки · '+(all.length?(all.reduce((v,r)=>v+points26(r),0)/all.length).toFixed(1)+'/8':'—')+'</div>');
 p.append(btn25('Обновить',dashboard26));if(all.length){add25(p,'<small>ВЕРНЫЕ ОТВЕТЫ ПО ЗАПИСЯМ</small>');cine26.forEach((a,i)=>{let right=all.filter(r=>r.some(([j,k])=>j===i&&k===a[3])).length;add25(p,'<div>'+a[0]+' · '+right+'/'+all.length+'<progress value="'+right+'" max="'+all.length+'"></progress></div>')})}
 for(let a of list){
 let r=a.log.map(points26);add25(p,'<div class="memo"><b>'+a.name+'</b><br>Модули '+a.seen.length+'/12 · попытки '+r.length+'<br>Последний / лучший · '+(r.length?r.at(-1)+' / '+Math.max(...r):'—')+'</div>');
 if(r.length)p.append(btn25('Ошибки · '+a.name,()=>{let box=panel25('ПОСЛЕДНЯЯ ПОПЫТКА',a.name,dashboard26);add25(box,'<p>'+a.log.at(-1).filter(([j,k])=>cine26[j][3]!==k).map(([j])=>cine26[j][0]).join(' · ')+'</p>');if(r.at(-1)===8)add25(box,'Без ошибок')}))
 }
 }catch{add25(p,'<p>Доступ к группе закрыт.</p>')}
}

function home25(){
 active25=-1;let p=panel25('2.5','Академия PLEXUS',front26);
 add25(p,'<div class="banner"><small>ПРОФИЛЬ / '+xp25()+' XP</small><h2>От сигнала к решению</h2>Изучите срез, разберите случай и пройдите сектор.</div>');
 for(let [i,s,f] of [['01','Анатомия и УЗИ · '+count25('u')+'/9',()=>atlas25()],['02','Кампании · '+count25('c')+'/18 решений',()=>tracks25()],['03','Иммунный бестиарий · '+count25('b')+'/4',()=>beast25()],['04','Дерево навыков',skills25],['05','Мой профиль',profile25],['06','Базовый курс · 6 вопросов',()=>study24()],['07','Источники и границы модели',refsNV]])p.append(btn25('<small>'+i+'</small>　'+s+'　›',f,'entry'));
 add25(p,'<p>Учебная игра. Баллы отражают игровой прогресс. Это не оценка допуска к процедурам.</p>')
}
function refsNV(){
 let p=panel25('БИБЛИОТЕКА','Источники');
 add25(p,'<p>УЗ-атлас верхней конечности. Оригинальные иллюстрации с разметкой авторов. Для заданий увеличены отдельные панели, поверх них нанесены игровые указатели. Лицензия обоих источников — <a target="_blank" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>');
 for(let [n,u] of [['© Hsu et al., 2020 · Sonographic Pearls for Imaging the Brachial Plexus and Its Pathologies · Diagnostics 10, 324 · Fig. 2, 5, 7','https://doi.org/10.3390/diagnostics10050324'],['© Wu et al., 2023 · Ultrasound Imaging and Guidance for Distal Peripheral Nerve Pathologies at the Wrist/Hand · Diagnostics 13, 1928 · Fig. 2, 13, 25','https://doi.org/10.3390/diagnostics13111928'],['NCBI · плечевое сплетение','https://www.ncbi.nlm.nih.gov/books/NBK500016/'],['IASP · терминология боли',refs24[0][1]],['NICE NG193 · хроническая боль','https://www.nice.org.uk/guidance/ng193/chapter/Recommendations'],['NCI · нейтрофил','https://www.cancer.gov/publications/dictionaries/cancer-terms/def/neutrophil'],...refs24.slice(1)])add25(p,'<a target="_blank" rel="noopener" href="'+u+'">'+n+' ↗</a>');
 add25(p,'<p>Случаи вымышлены. Миссии связаны с вопросами тематически. Состав модулей и уязвимость босса не определяют выбор лечения. В бою используются условные изображения.</p>')
}
function atlas25(i=0,back=home25){
 let p=panel25('УЗИ  /  '+(i+1)+' из 9','Верхняя конечность',back),[src,fig,pane,title,rect,x,y,q,note]=scans25[i];
 let sel=document.createElement('select');sel.setAttribute('aria-label','Срез');scans25.forEach((a,j)=>sel.add(new Option((db25.hits['u'+j]?'✓ ':'')+(j+1)+' · '+a[3],j)));sel.value=i;sel.onchange=()=>atlas25(+sel.value,back);p.append(sel);
 const nodes=[[1,10,21,'C5'],[2,10,82,'C8'],[0,96,41,'Сплетение'],[6,247,1,'Лучевой'],[4,247,40,'Срединный'],[5,247,79,'Локтевой']];
 add25(p,'<small>НАВИГАЦИЯ ПО СРЕЗАМ</small><div id="net25"><svg viewBox="0 0 350 119"><g stroke="#568790" stroke-width="2" fill="none"><path d="M55 41Q84 41 100 60 M55 102Q84 102 100 60 M188 60C221 60 213 21 255 21 M188 60H255 M188 60C221 60 213 99 255 99"/></g></svg></div>');
 for(let [k,l,t,n] of nodes){let b=btn25(n,()=>atlas25(k,back),i===k||(i>6&&k===6)||(i===3&&k===0)?'on':'');b.style='left:'+l/3.5+'%;top:'+t/1.19+'%;width:'+(k===1||k===2?16:28)+'%';$('net25').append(b)}
 add25(p,'<strong>'+q+'</strong><div id="sono25"><img alt="'+title+'"><i></i><i></i></div><div id="resp25" aria-live="polite">Коснитесь ориентира на сонограмме.</div><div class="nvrow" id="tools25"></div>');
 const area=$('sono25'),im=area.firstChild,feed=$('resp25'),tools=$('tools25');let full=false,done=false;
 function draw(){
 let [a,b,w,h]=full?[0,0,1,1]:rect;
 area.style.aspectRatio=(im.naturalWidth*w)/(im.naturalHeight*h);
 im.style='width:'+100/w+'%;left:'+(-a/w*100)+'%;top:'+(-b/h*100)+'%';
 area.querySelectorAll('i').forEach(m=>{if(m.dataset.x){m.style.left=(m.dataset.x-a)*100/w+'%';m.style.top=(m.dataset.y-b)*100/h+'%'}})
 }
 im.onload=draw;im.src=src25[i];
 function mark(m,a,b){m.dataset.x=a;m.dataset.y=b;m.style.display='block';draw()}
 function reveal(ok){
 done=true;mark(area.children[1],x,y);feed.innerHTML='<b>'+(ok?'Верно · ':'Разбор · ')+title+'</b><br>'+note;
 if(ok)mark25('u'+i,true)
 }
 area.onclick=e=>{
 if(full||done||!im.naturalWidth)return;
 let r=im.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;
 if((i===0&&Math.hypot((u-.246)/.109,(v-.165+(u-.246)*.75)/.073)<1)||(i===8&&Math.hypot((u-.55)/.14,(v-.78)/.04)<1)||Math.hypot((x-u)*r.width,(y-v)*r.height)<Math.min(39,Math.max(17,area.clientWidth*.075))){area.lastChild.style.display='none';reveal(true)}
 else{mark25('u'+i,false);mark(area.lastChild,u,v);feed.textContent='Метка в стороне от цели. Попробуйте ещё раз или откройте разбор.'}
 };
 tools.append(btn25('Весь рисунок',e=>{full=!full;draw();e.currentTarget.textContent=full?'К заданию':'Весь рисунок';if(!done)feed.textContent=full?'Панель '+pane+' · вернитесь к заданию для выбора.':'Коснитесь ориентира на сонограмме.'}),btn25('Разбор',()=>{if(!done){mark25('u'+i,false);reveal(false)}}),btn25('Заново',()=>atlas25(i,back)));
 add25(p,'<div class="caption">© '+(src?'Wu et al. 2023':'Hsu et al. 2020')+' · Fig. '+fig+pane+' · CC BY 4.0 · фрагмент с метками</div>');
 p.append(btn25('Следующий срез →',()=>atlas25((i+1)%9,back),'on'),btn25('Источники',refsNV));
 let detail=btn25('Развернуть карту C5–T1 →',()=>network25(()=>atlas25(i,back),[5,0,3,6,18,21,19,19,19][i]));$('net25').after(detail);
 if(back!==home25)p.prepend(btn25('Вернуться к случаю',back))
}
function tracks25(tr=0){
 let p=panel25('КАМПАНИИ','Клинические маршруты');
 track25.forEach((n,j)=>p.append(btn25((j===tr?'◆ ':'◇ ')+n+' · '+[0,1,2].filter(k=>db25.won[j*3+k]).length+'/3',()=>tracks25(j),j===tr?'on':'')));
 add25(p,'<p>Выберите случай. После двух решений откроется соответствующий боевой сектор. Случаи можно проходить в любом порядке.</p>');
 for(let i=tr*3;i<tr*3+3;i++){
 let a=cases25[i];p.append(btn25('<small>0'+(i%3+1)+' / '+DATA10.missions[a[0]].name+'</small><br>'+a[2]+'　'+(db25.won[i]?'✓':count25('c'+i)+'/2'),()=>case25(i),'entry'))}
}
function ask25(p,key,q,options,correct,note,next,label){
 add25(p,'<strong>'+q+'</strong>');
 let row=document.createElement('div');row.className='qs';p.append(row);
 options.forEach((s,j)=>row.append(btn25(s,()=>{
 let ok=j===correct;mark25(key,ok);Array.from(row.children).forEach((v,l)=>{v.disabled=true;if(l===j)v.className=ok?'on':'bad'});
 let a=document.createElement('div');a.className='memo';a.innerHTML='<small>'+(ok?'ВЕРНО':'ПОПРОБУЙТЕ ЕЩЁ')+'</small><p>'+note+'</p>';p.append(a);
 if(ok)p.append(btn25(label,next,'on'));else p.append(btn25('Изменить ответ',e=>{e.currentTarget.remove();a.remove();Array.from(row.children).forEach(v=>{v.disabled=false;v.className=''})}));
 p.lastChild.scrollIntoView({block:'nearest'})
 },'entry')))
}
function case25(i,j=0){
 let tr=Math.floor(i/3),[m,u,n,q,a,k,note,q2,a2,k2,note2]=cases25[i],p=panel25(track25[tr],n,()=>tracks25(tr));
 if(u!==null){
 add25(p,'<div class="sample"><img src="'+src25[u]+'" alt="Учебный пример"></div><div class="caption">Справочный пример · © '+(u<4?'Hsu et al. 2020':'Wu et al. 2023')+' · Fig. '+scans25[u][1]+' · CC BY 4.0</div>');
 p.append(btn25('Открыть УЗ-атлас ↗',()=>atlas25(u,()=>case25(i,j))))}
 else add25(p,'<div class="banner"><small>ЦЕЛЬ ПАЦИЕНТА</small><h2>'+(i===4?'Дойти до магазина':'Вернуться к работе')+'</h2></div>');
 add25(p,'<small>РЕШЕНИЕ '+(j+1)+' / 2</small>'+(j?'<p>'+q+'</p>':''));
 ask25(p,'c'+i+j,...(j?[q2,a2,k2,note2]:[q,a,k,note]),()=>{
 if(!j)return case25(i,1);
 active25=i;run20=false;hide20();start(m);if(planConfirmed08)enterStory()
 },j?'Высадка · '+DATA10.missions[m].name+' →':'Следующий вопрос →');
 add25(p,'<div class="caption">Случай вымышлен. Бой — отдельное испытание.</div>')
}
function beast25(i=0){
 let [kind,n,note,q,a,k]=bio25[i],p=panel25('БЕСТИАРИЙ',n);
 add25(p,'<canvas id="cell25" width="620" height="380"></canvas><div class="caption">Игровая модель · '+(i===3?'фантастика':'художественное преувеличение')+'</div><p>'+note+'</p>');
 let c=$('cell25'),g=c.getContext('2d'),t0=performance.now();
 function frameCell(t){
 if(!c.isConnected)return;let f=(t-t0)/1000;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,310,190);
 if(scene22(g,310,190,f,null,[{x:155,y:99,kind,sz:1.65,active:true}],null,{turn:f*.52}))requestAnimationFrame(frameCell);else c.hidden=true}
 requestAnimationFrame(frameCell);
 let row=document.createElement('div');row.className='nvrow';p.append(row);bio25.forEach((a,j)=>row.append(btn25((db25.hits['b'+j]?'✓ ':'')+'0'+(j+1),()=>beast25(j),i===j?'on':'')));
 ask25(p,'b'+i,q,a,k,note,()=>i===3?skills25():beast25(i+1),i===3?'Дерево навыков':'Следующая модель →')
}
function skills25(){
 let p=panel25('РАЗВИТИЕ','Дерево навыков');
 add25(p,'<p>Каждое новое верное решение даёт 10 XP. Победа в секторе кампании даёт ещё 25 XP один раз. Завершите ветку, чтобы открыть контрольный вопрос.</p>');
 for(let [k,n,goal,f,q,a,right,txt] of [
 ['u','Соноанатомия',9,()=>atlas25(Math.max(0,scans25.findIndex((v,i)=>!db25.hits['u'+i]))),'Можно ли определить тип сосуда только по красному или синему цвету?',['Да','Нет'],1,'Цвет зависит от направления потока и параметров отображения.'],
 ['c','Клиническое мышление',18,()=>tracks25(),'Достаточно ли одного балла боли для оценки лечения?',['Нет','Да'],0,'Важны функция, цели и переносимость.'],
 ['b','Иммунный ответ',4,()=>beast25(),'Кто относится к адаптивной защите?',['Нейтрофил','Т-лимфоцит'],1,'Т-клетки участвуют в адаптивном иммунном ответе.']]){
 let v=count25(k);p.append(btn25(n+' · '+v+'/'+goal,f,'entry'));add25(p,'<progress max="'+goal+'" value="'+v+'"></progress><small>└ '+(db25.hits['s'+k]?'◆ Контроль пройден':v===goal?'◇ Контроль открыт':'Контроль · осталось '+(goal-v))+'</small>');
 if(v===goal&&!db25.hits['s'+k])ask25(p,'s'+k,q,a,right,txt,skills25,'Сохранить и вернуться')
 }
 p.append(btn25('Мои результаты',profile25,'on'))
}
function profile25(){
 let p=panel25('ПРОФИЛЬ',xp25()+' XP · '+(count25('s')===3?'Навигатор':'Исследователь'));
 add25(p,'<small>ПОЗЫВНОЙ</small><input id="name25" maxlength="24" aria-label="Позывной"><p id="saved25"></p>');$('name25').value=db25.name;
 function status(){$('saved25').textContent=stored25?'Результаты сохраняются в этом браузере.':'Сохранение недоступно. Данные действуют до закрытия игры.'}
 $('name25').oninput=e=>{db25.name=e.target.value;save25();status()};save25();status();
 let a=Object.values(db25.first);add25(p,'<div class="memo">С первой попытки · '+a.filter(Boolean).length+' из '+a.length+'<br>Решено с учётом повторов · '+count25('')+'/34<br>Боевые секторы · '+Object.keys(db25.won).length+'/9</div><small>АКАДЕМИЯ · РЕКОМЕНДУЕМ ПОВТОРИТЬ</small>');
 let l=Object.keys(db25.first).filter(k=>!db25.first[k]);if(!l.length)add25(p,'<p>Ошибок в первых попытках пока нет.</p>');
 for(let k of l){let j=+k[1];p.append(btn25(k[0]==='u'?scans25[j][3]:k[0]==='b'?bio25[j][1]:k[0]==='c'?cases25[j][2]+' · '+(+k[2]+1):'Контроль ветки',()=>k[0]==='u'?atlas25(j):k[0]==='b'?beast25(j):k[0]==='c'?case25(j,db25.hits['c'+j+'0']?+k[2]:0):skills25()))}
 p.append(btn25('Дерево навыков',skills25,'on'))
}
function finish25(){
 const i=active25;active25=-1;let tr=Math.floor(i/3);db25.won[i]=1;save25();stopMusic();clearInput();inMenu=true;
 const p=panel25('СЕКТОР ПРОЙДЕН',cases25[i][2],()=>tracks25(tr));
 add25(p,'<div class="memo">'+cases25[i][9]+'</div><p>Победа над боссом не определяет исход лечения. Вернитесь к цели пациента.</p>');
 if(i%3!==2)p.append(btn25('Следующий случай',()=>case25(i+1),'on'));p.append(btn25('К маршрутам',()=>tracks25(tr)),btn25('Мой профиль',profile25))
}
function network25(back,id=16){
 let p=panel25('АНАТОМИЯ','Плечевое сплетение',back);
 const rows=[
 ['C5','C6','C7','C8','T1'],
 ['Верхний','Средний','Нижний'],
 ['П','З','П','З','П','З'],
 ['Латеральный','Задний','Медиальный'],
 ['Мышечно-кожный','Срединный','Лучевой','Подмышечный','Локтевой']];
 const desc=['Передние ветви','Стволы','Деления · П переднее / З заднее','Пучки','Конечные нервы'];
 const edges=[[0,5],[1,5],[2,6],[3,7],[4,7],[5,8],[5,9],[6,10],[6,11],[7,12],[7,13],[8,14],[10,14],[9,15],[11,15],[13,15],[12,16],[14,17],[14,18],[16,18],[15,19],[15,20],[16,21]];
 let pos=[],labels=[],s='',ids=new Set([id]);
 for(let [a,b] of [...edges].reverse())if(ids.has(b))ids.add(a);
 let down=new Set([id]);for(let [a,b] of edges)if(down.has(a))down.add(b);
 let inside=k=>ids.has(k)||down.has(k);
 rows.forEach((row,j)=>{
 const y=24+77*j;s+='<text x="4" y="'+(y-7)+'" fill="#86adbf" font-size="11">'+desc[j]+'</text>';
 row.forEach((n,k)=>{
 const a=pos.length,w=350/row.length,x=w*(k+.5);pos.push([x,y]);labels.push(j===2?rows[1][Math.floor(k/2)]+' ствол · '+(k%2?'заднее':'переднее')+' деление':n);
 let txt=j===4?[['Мышечно-','кожный'],['Срединный'],['Лучевой'],['Подмы-','шечный'],['Локтевой']][k]:[n];
 s+='<g data-node="'+a+'" role="button" tabindex="0" aria-label="'+labels[a]+'" style="cursor:pointer"><rect x="'+(x-w/2+2)+'" y="'+y+'" width="'+(w-4)+'" height="35" rx="6" stroke="'+(inside(a)?'#66e4d1':'#395064')+'" fill="'+(a===id?'#82f3d5':inside(a)?'#16444b':'#122636')+'"/>'+txt.map((l,m)=>'<text text-anchor="middle" x="'+x+'" y="'+(y+(txt.length===2?14:22)+m*12)+'" fill="'+(a===id?'#031521':'white')+'" font-size="'+(j===4?10:12)+'">'+l+'</text>').join('')+'</g>'
 })});
 let wires=edges.map(([a,b])=>{let [x,y]=pos[a],[X,Y]=pos[b];return '<path d="M'+x+' '+(y+35)+' L'+X+' '+Y+'" stroke="'+(inside(a)&&inside(b)?'#67dfcb':'#405266')+'" stroke-width="1.5"/>'}).join('');
 add25(p,'<small>НАЖМИТЕ НА ЛЮБОЙ УЗЕЛ</small><svg viewBox="0 0 350 372" style="width:100%">'+wires+s+'</svg><div class="memo"><b>'+labels[id]+'</b><br>Входящие связи · '+(edges.filter(e=>e[1]===id).map(e=>labels[e[0]]).join(', ')||'передняя ветвь спинномозгового нерва')+'<br>Далее · '+(edges.filter(e=>e[0]===id).map(e=>labels[e[1]]).join(', ')||'конечная ветвь на этой схеме')+'</div><p>Типичная организация C5–T1. Подсвечены связи структур. Внутри пучка волокна распределяются избирательно. Схема не показывает точный корешковый состав отдельного нерва и анатомические варианты.</p>');
 p.querySelectorAll('[data-node]').forEach(g=>{g.onclick=()=>network25(back,+g.dataset.node);g.onkeydown=e=>{if(e.key==='Enter')g.onclick()}});
 p.append(btn25('К сонограмме',back,'on'))
}

function hub20(n=route20){if(transit40>=0){route20=0;return map40(transit40)}active25=-1;
 route20=n;run20=false;review20=false;clearInput();stopMusic();const d=cases20[n],l=log20[n];
 show20('<div class="screen orbitIH"><header>NOCICEPTOR <small>6.0</small>'+b20('Клиника','cu30')+b20('Миры','tour23')+' </header><div class="art"><img id="ihSky" alt=""><canvas id="globe20" aria-label="Планета PLEXUS с двумя точками посадки"></canvas></div><div class="bottom"><div class="rail"><h1>PLEXUS</h1><small>МАЯКИ '+(l.best||0)+'/3</small></div><nav>'+cases20.map((e,i)=>b20('<small>0'+(i+1)+' '+(log20[i].done?'✓':'')+'</small>'+e[0],'pick'+i,n===i?'chosen':'')).join('')+'</nav><p class="sector">'+d[1]+' · '+d[2]+'</p><p class="quote">«'+d[3]+'»</p>'+b20('Воздушный бой · 3D →','launch','primary20')+(cpIH?b20(cpIH===6?'✓ Стражи · повторить':'Продолжить · Immune Hunters','resumeIH'):b20('IMMUNE HUNTERS   ·   Катапульта','resumeIH'))+'<div class="rail">'+b20('Сразу к высадке','skip')+b20('Arsenal · 11 миссий','old')+'</div>'+b20('BLOCK MASTER · Блокады и бой','nv25')+'<div class="fine">Игра + обучение · без клинических инструкций</div></div></div>');$('ihSky').src=plates[n?0:6];planet20()
}
function endflight20(k){
 if(flight20){flight20.destroy();flight20=null}
 if(trip51)return complete51(trip51,k);if(transit40>=0){route20=0;return land40(transit40,k)}rings20=k;let l=log20[route20];l.best=Math.max(l.best||0,k);save20();brief20()
}
function bailIH(){
 if(flight20){flight20.destroy();flight20=null}
 hold20=false;rings20=0;log51.ih={...(trip51||{mode:'sim',world:Math.min(6,Math.max(0,route20)),index:-1}),phase:0};trip51=null;transit40=-1;route20=0;store51();rescueBrief51()
}
function launch20(){
 if(log51.ih)return rescueBrief51();
 const combat=trip51?.battle!==false;
 
 hold20=false;show20('<canvas id="ship20" class="flight20"></canvas><div class="flightHud"><div id="alarm48"></div><div><header><button id="exitAir47">Домой</button>'+b20('Ⅱ','pause')+'<b id="place20">СТАРТ</b>'+b20('Пропуск','skip')+'</header><progress id="time20" max="1" value="0"></progress><div class="rail"><b id="meterIH">AXON ◆◆◆</b><b id="count20">МАЯКИ 0/3</b></div><p id="warn48"></p></div><div><p id="tip20">WASD · ЛКМ огонь · ПКМ ракета · пальцем манёвр</p><div class="rail"><button id="ejectIH">Катапульта</button><button id="rocket48">Ракеты ×3</button><button id="fireIH">Огонь</button></div></div></div>');
 let armed=0;$('exitAir47').onclick=ask47;
 if(!combat){
 for(let id of ['fireIH','rocket48','ejectIH'])$(id).hidden=true;
 text('tip20','Мирный перелёт · ведите AXON через кольца');
 }
 if(combat&&trip51&&trip51.mode!=='sim')portal.querySelector('[data-go=skip]').hidden=true;
 $('ejectIH').onclick=()=>{if(armed>performance.now()){if(hold20)pause20();flight20.eject24();return}
 armed=performance.now()+3000;const b=$('ejectIH');b.textContent='Покинуть?';setTimeout(()=>{if(armed<=performance.now())b.textContent='Катапульта'},3050)};
 try{flight20=window.fly20($('ship20'),route20,{combat,ship:kit54.ship.slice(),reward(n){kit54.cash+=n;store54()},hud(f,k,name){if(!$('time20'))return;$('time20').value=f;text('place20',transit40<0?name:worlds40[transit40].name);text('count20','МАЯКИ '+k+'/3');if(combat&&!hold20&&f>.25)text('tip20',k===3?'Все маяки собраны':f<.9?'Уклоняйтесь от плазмы · летите через кольца':'Приготовьтесь к посадке')},crash:bailIH,end(k){endflight20(k)}})}
 catch(e){console.warn(e);show20('<div class="screen"><h2>3D-полёт недоступен</h2><p>Нужен WebGL 2. Все боевые возможности доступны через высадку.</p>'+b20('Катапульта · IMMUNE HUNTERS','eject')+b20('Высадиться','skip','primary20')+b20('Назад','hub')+'</div>')}
}
function pause20(){if(!flight20)return;hold20=!hold20;flight20.pause(hold20);portal.querySelector('[data-go=pause]').textContent=hold20?'▶':'Ⅱ';text('tip20',hold20?'Пауза · нажмите ▶':'Ведите корабль через кольца')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&flight20&&!hold20)pause20()});
function brief20(check=-1){
 let d=cases20[route20],ok=check===route20;
 show20('<div class="screen"><header>PLEXUS '+b20('На орбиту','hub')+'</header><img class="picture" id="land20" alt="Сектор посадки"><small>ПОСАДКА / '+d[2].toUpperCase()+' · '+rings20+'/3</small><h2>'+d[0]+'</h2><p class="quote">«'+d[3]+'»</p><div class="bottom"><p>'+d[4]+'</p><div class="meta">'+(route20?'ЧТО ПРОВЕРИТЬ ПОСЛЕ БОЯ?':'КАКОВА ГРАНИЦА МОДЕЛИ?')+'</div>'+ (ok?'<p>Гипотеза записана. Скан показывает уязвимость игровых узлов. После боя сверьтесь с пациентом.</p>'+b20('Войти в сектор →','battle','primary20'):b20(d[8],'opt0')+b20(d[9],'opt1')+(check>=0?'<p>Ответ не учитывает границы карты или цель пациента. Сравните ещё раз.</p>':''))+'<div class="fine">Стик слева · удерживайте «Огонь» справа · автоход</div></div></div>');storySetImage('land20',STORY06[route20].introImage,d[2]);lesson24(ok?2:route20?1:0);if(!ok)portal.querySelector('.bottom').prepend(btn25('Клиническая задача перед высадкой →',()=>case25(route20)))
}
function battle20(){hide20();run20=true;review20=false;start(route20);if(planConfirmed08)enterStory()}
function debrief20(done=false){
 review20=true;stopMusic();clearInput();let d=cases20[route20];if(done){log20[route20].done=true;save20()}
 show20('<div class="screen"><header>PLEXUS <small>'+d[0]+'</small></header><img id="out20" class="picture" alt="Завершение эпизода"><div class="meta">'+(game.state.mode==='win'?'СЕКТОР ПРОЙДЕН · +'+earned07+' XP':'БОЙ ПРЕРВАН · БЕЗ БОЕВОГО XP')+'</div><h2>'+(done?'Разбор завершён':'Повторная связь')+'</h2><p class="quote">«'+d[5]+'»</p><div class="bottom">'+(done?'<p>'+d[7]+'</p><small>✓ РАЗБОР ЗАСЧИТАН</small>'+b20('К другому сектору','other','primary20')+b20('На орбиту','hub'):b20(d[6],'done','primary20'))+'</div></div>');storySetImage('out20',STORY06[route20].outroImage,d[2])
}
portal.onclick=e=>{if(e.target.closest('button')?.dataset.go==='tour23'){tour23();return}if(e.target.closest('button')?.dataset.go==='lab22'){lab22();return}let a=e.target.closest('button')?.dataset.go;if(!a)return;
 if(a==='cu30')room30();else if(a==='nv25')start27();else if(a==='learn')study24();else if(a.startsWith('pick'))hub20(+a.at(-1));else if(a.startsWith('opt'))brief20(+a.at(-1));else if(a==='launch')filmIH(0);else if(a==='album')albumIH();else if(a.startsWith('view'))filmIH(+a.slice(4),true);else if(a.startsWith('step'))advanceIH(+a.slice(4));else if(a==='resumeIH'){if(!cpIH||cpIH===6)saveIH(1);filmIH(cpIH)}else if(a==='returnIH'){brief20()}else if(a==='eject')bailIH();else if(a==='pause')pause20();else if(a==='skip')endflight20(0);else if(a==='battle')battle20();else if(a==='done')debrief20(true);else if(a==='old'){hide20();toMenu()}else if(a==='other'||a==='hub'){if(run20)toMenu();hub20(a==='other'?1-route20:route20)}
};
$('orbitBtn20').onclick=home45;
$('talk20').onclick=()=>{if(run20&&game.state.mode==='pause')debrief20()};

 function studio46(index=0){
 const id=(index+28)%28,c=cases30[id];chapter40=-1;
 const p=panel25('6.0 / ПАЦИЕНТЫ','Осмотр в 3D',home45);p.classList.add('cu30','studio46');
 add25(p,'<div class="choose46">'+avatar45(c)+'<label>ПАЦИЕНТ　'+(id+1)+' / 28<select id="person46" aria-label="Пациент">'+cases30.map((v,k)=>'<option value="'+k+'" '+(id===k?'selected':'')+'>'+v.name+' · '+v.age+'</option>').join('')+'</select></label><button id="prev46" aria-label="Предыдущий пациент">‹</button><button id="next46" aria-label="Следующий пациент">›</button></div>');
 $('person46').onchange=e=>studio46(+e.target.value);$('prev46').onclick=()=>studio46(id-1);$('next46').onclick=()=>studio46(id+1);
 bed31(p,c,1);
 const go=action30(p,'Открыть учебный случай　→',()=>intake30(id),'on');go.id='case46';
 p.append(p.querySelector('.vital45'));
 add25(p,'<small>Вымышленный пациент · показатели симулируются. Для сюжетного прохождения выберите кампанию на главной.</small>')
}

const atlas48=[
  {
    "id": "median",
    "name": "Срединный нерв",
    "region": "Предплечье",
    "indications": "Ограниченные вмешательства на ладонной поверхности I–III пальцев и лучевой половины IV пальца. Возможен компонент сочетанной блокады кисти.",
    "landmarks": "На поперечном срезе предплечья нерв проходит между поверхностным и глубоким сгибателями пальцев. При движении к запястью меняется его отношение к сухожилиям.",
    "limits": "Кожа над возвышением большого пальца может сохранить чувствительность при дистальном блоке. Изолированная блокада не охватывает всю кисть.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-wrist-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8606604/"
    ]
  },
  {
    "id": "femoral",
    "name": "Бедренный нерв",
    "region": "Бедро",
    "indications": "Обезболивание при переломах бедренной кости и операциях в области передней поверхности бедра или колена в составе общего плана.",
    "landmarks": "В паховой области бедренный нерв расположен латеральнее бедренной артерии, под подвздошной фасцией, на подвздошно-поясничной мышце. Вена обычно расположена медиальнее артерии.",
    "limits": "Возможна слабость четырёхглавой мышцы с риском падения. Задняя поверхность колена получает иннервацию из других источников.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/lower-extremity/ultrasound-guided-femoral-nerve-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7807845/"
    ]
  },
  {
    "id": "tap",
    "name": "Поперечная плоскость живота · TAP",
    "region": "Живот",
    "indications": "Соматическая боль в области разреза переднебоковой брюшной стенки. Выбор варианта зависит от расположения разреза.",
    "landmarks": "Для латерального варианта ориентиры снаружи внутрь — наружная косая, внутренняя косая и поперечная мышцы живота. Интересующая плоскость лежит между двумя последними. Глубже видна брюшина.",
    "limits": "Висцеральную боль эта блокада надёжно не устраняет. Распространение зависит от доступа. В глубине находятся брюшина и органы живота.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7798119/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5684553/",
      "https://rapm.bmj.com/content/46/7/571"
    ]
  },
  {
    "id": "ulnar",
    "name": "Локтевой нерв",
    "region": "Предплечье",
    "indications": "Обезболивание локтевого края кисти, V пальца и локтевой половины IV пальца при ограниченных вмешательствах.",
    "landmarks": "В дистальной части предплечья рядом с локтевой артерией проходит нерв, обычно с локтевой стороны от неё. Поверхностный ориентир — сухожилие локтевого сгибателя запястья.",
    "limits": "Тыльная кожная ветвь может отходить выше уровня дистального блока. Сохранённая чувствительность на тыле кисти требует отдельной оценки.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-wrist-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8606604/"
    ]
  },
  {
    "id": "radial",
    "name": "Поверхностная ветвь лучевого нерва",
    "region": "Предплечье",
    "indications": "Небольшие вмешательства на лучевой стороне тыла кисти, в частности в первом межпальцевом промежутке.",
    "landmarks": "Под плечелучевой мышцей ветвь идёт вблизи лучевой артерии, затем отклоняется к тылу и выходит поверхностнее. Ориентиры — сухожилие плечелучевой мышцы и подкожные вены.",
    "limits": "Это чувствительная ветвь. Не следует ожидать блокады разгибателей или полного обезболивания кончиков пальцев.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-wrist-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8606604/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC4603206/"
    ]
  },
  {
    "id": "adductor",
    "name": "Приводящий канал",
    "region": "Бедро",
    "indications": "Компонент обезболивания после операций на колене, особенно при эндопротезировании. Подкожный нерв также связан с чувствительностью медиальной голени.",
    "landmarks": "Под портняжной мышцей сопоставьте бедренные сосуды, подкожный нерв, медиальную широкую и приводящие мышцы. Вершина бедренного треугольника обозначает начало канала.",
    "limits": "Срез под портняжной мышцей может относиться ещё к бедренному треугольнику. Слабость четырёхглавой мышцы возможна. Задняя капсула колена не покрывается надёжно.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9859112/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5318152/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11671740/"
    ]
  },
  {
    "id": "popliteal",
    "name": "Седалищный нерв · подколенный доступ",
    "region": "Подколенная область",
    "indications": "Операции на стопе и голеностопном суставе. Медиальная часть зоны вмешательства может требовать отдельного обезболивания.",
    "landmarks": "На срезах подколенной ямки различимы артерия, вена и большеберцовый нерв. Общий малоберцовый нерв идёт латеральнее. Проксимальнее обе части сближаются в общей оболочке.",
    "limits": "Подкожный нерв не входит в состав седалищного. Возможны слабость мышц стопы и нарушение опоры. Уровень разделения ветвей индивидуален.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-popliteal-sciatic-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11671740/"
    ]
  },
  {
    "id": "interscalene",
    "name": "Плечевое сплетение · межлестничный доступ",
    "region": "Шея и плечо",
    "indications": "Обезболивание при вмешательствах на плечевом суставе и проксимальном отделе плечевой кости.",
    "landmarks": "Корешки и верхние отделы сплетения видны между передней и средней лестничными мышцами. На поверхности передней лестничной мышцы проходит диафрагмальный нерв.",
    "limits": "Возможен парез соответствующей половины диафрагмы. Ограниченный дыхательный резерв требует особой оценки риска. Нижняя часть сплетения может сохранять функцию.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-interscalene-brachial-plexus-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5817254/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5749212/"
    ]
  },
  {
    "id": "supra",
    "name": "Плечевое сплетение · надключичный доступ",
    "region": "Надключичная область",
    "indications": "Обезболивание операций на верхней конечности, прежде всего в области локтя, предплечья и кисти.",
    "landmarks": "Пучок нервных структур обычно виден кзади и латеральнее подключичной артерии. Важно различать первое ребро с акустической тенью и подвижную линию плевры.",
    "limits": "Рядом расположены плевра и сосуды. Возможны пневмоторакс и нарушение функции диафрагмы. Покрытие плечевого сустава не гарантировано.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-supraclavicular-brachial-plexus-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC5749212/"
    ]
  },
  {
    "id": "pecs",
    "name": "Межгрудная блокада · PECS I",
    "region": "Грудная стенка",
    "indications": "Компонент обезболивания при вмешательствах с вовлечением грудных мышц, например при установке имплантата под большую грудную мышцу.",
    "landmarks": "Между большой и малой грудными мышцами проходят грудные нервы и грудная ветвь грудоакромиальной артерии. В глубине определяются рёбра и плевра.",
    "limits": "Грудные нервы иннервируют преимущественно мышцы. Эта блокада сама по себе не обеспечивает чувствительное покрытие всей кожи молочной железы.",
    "sources": [
      "https://www.ncbi.nlm.nih.gov/sites/books/NBK547691/",
      "https://rapm.bmj.com/content/46/7/571"
    ]
  },
  {
    "id": "rectus",
    "name": "Влагалище прямой мышцы живота",
    "region": "Живот",
    "indications": "Обезболивание околопупочных и других срединных разрезов, например при пластике пупочной грыжи.",
    "landmarks": "Выше дугообразной линии различимы прямая мышца живота и задняя стенка её влагалища. В поле могут быть видны надчревные сосуды. Глубже располагается брюшина.",
    "limits": "Ниже дугообразной линии задняя апоневротическая стенка отсутствует. Висцеральная боль сохраняется. Иннервация срединного разреза двусторонняя.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7798119/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10994182/",
      "https://rapm.bmj.com/content/46/7/571"
    ]
  },
  {
    "id": "esp",
    "name": "Плоскость мышцы, выпрямляющей позвоночник · ESP",
    "region": "Спина",
    "indications": "Дополнительное обезболивание при переломах рёбер и некоторых операциях на грудной клетке. Выбор уровня связан с зоной боли.",
    "landmarks": "На грудном уровне ориентиром служит поперечный отросток с акустической тенью. Поверх него видна мышца, выпрямляющая позвоночник. Латеральнее находятся рёбра и плевра.",
    "limits": "Сегментарное распространение вариабельно. Покрытие передней грудной стенки и проникновение в паравертебральное пространство не гарантированы.",
    "sources": [
      "https://www.ncbi.nlm.nih.gov/books/NBK545305/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273134/",
      "https://rapm.bmj.com/content/46/7/571"
    ]
  },
  {
    "id": "saphenous",
    "name": "Подкожный нерв · голень",
    "region": "Голень",
    "indications": "Поверхностные вмешательства в медиальной области голени и лодыжки. Может дополнять блокаду седалищного нерва.",
    "landmarks": "На медиальной поверхности голени нисходящая ветвь часто соседствует с большой подкожной веной. В верхней части голени помогают ориентироваться сухожилия гусиной лапки.",
    "limits": "Взаимное положение нерва и вены изменчиво. Дистальный блок может не охватить поднадколенниковую ветвь. Глубокую суставную боль оценивают отдельно.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC6773903/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11671740/"
    ]
  },
  {
    "id": "radial_arm",
    "name": "Ствол лучевого нерва · плечо",
    "region": "Плечо",
    "indications": "Компонент обезболивания в зоне иннервации лучевого нерва при вмешательствах на верхней конечности. В фантоме показан уровень плеча.",
    "landmarks": "На задней поверхности плечевой кости в борозде лучевого нерва видны нерв и глубокая артерия плеча. Поверхностнее располагается трёхглавая мышца.",
    "limits": "В отличие от блокады поверхностной ветви на предплечье возможна слабость разгибателей кисти и пальцев. Функция зависит от уровня отхождения двигательных ветвей.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8606604/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC12186246/"
    ]
  },
  {
    "id": "axillary",
    "name": "Плечевое сплетение · подмышечный доступ",
    "region": "Подмышечная область",
    "indications": "Вмешательства на предплечье, кисти и в области локтя.",
    "landmarks": "Срединный, локтевой и лучевой нервы располагаются вокруг подмышечной артерии. Мышечно-кожный нерв часто идёт отдельно в клювовидно-плечевой мышце или между ней и двуглавой мышцей.",
    "limits": "Расположение нервов и вен вариабельно. Межрёберно-плечевой нерв не относится к плечевому сплетению. Не путайте этот доступ с изолированной блокадой подмышечного нерва.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/upper-extremity/axillary/ultrasound-guided-axillary-brachial-plexus-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8606604/"
    ]
  },
  {
    "id": "fascia",
    "name": "Подвздошная фасция · FICB",
    "region": "Таз и бедро",
    "indications": "Обезболивание при переломах проксимального отдела бедренной кости как часть комплексной помощи.",
    "landmarks": "Ориентиры — подвздошная мышца, покрывающая её подвздошная фасция и бедренный нерв под ней. Надпаховый и подпаховый варианты имеют разные срезы.",
    "limits": "Покрытие латерального кожного нерва бедра вариабельно. Блокада запирательного нерва ненадёжна. Возможна слабость четырёхглавой мышцы.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-fascia-iliaca-block/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11163362/"
    ]
  },
  {
    "id": "paravertebral",
    "name": "Грудная паравертебральная блокада",
    "region": "Спина",
    "indications": "Одностороннее сегментарное обезболивание при операциях на грудной клетке или молочной железе.",
    "landmarks": "На грудном уровне определяют поперечный отросток, верхнюю рёберно-поперечную связку и париетальную плевру. Паравертебральное пространство располагается глубже связки.",
    "limits": "Возможны пневмоторакс, сосудистые осложнения и эпидуральное распространение. Для глубокой блокады критична оценка риска кровотечения.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7533185/",
      "https://www.ncbi.nlm.nih.gov/books/NBK570560/"
    ]
  },
  {
    "id": "ipack",
    "name": "Задняя капсула колена · iPACK",
    "region": "Подколенная область",
    "indications": "Дополнение к мультимодальному обезболиванию задней области колена при эндопротезировании.",
    "landmarks": "На срезе сопоставьте подколенную артерию, вену, заднюю капсулу сустава и поверхность бедренной кости. Важна граница между сосудистым пучком и капсулой.",
    "limits": "Возможно распространение к большеберцовому или общему малоберцовому нерву с двигательным дефицитом. Передние отделы сустава требуют отдельной оценки.",
    "sources": [
      "https://pubmed.ncbi.nlm.nih.gov/30232819/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7437726/"
    ]
  },
  {
    "id": "peng",
    "name": "Перикапсулярная группа нервов · PENG",
    "region": "Таз и бедро",
    "indications": "Компонент обезболивания при переломах проксимального отдела бедра и отдельных операциях на тазобедренном суставе. Цель — суставные ветви к передней капсуле.",
    "landmarks": "Костные ориентиры — передняя нижняя подвздошная ость, подвздошно-лобковое возвышение и верхняя ветвь лобковой кости. Над костью видно сухожилие большой поясничной мышцы.",
    "limits": "Блокада не охватывает надёжно кожу разреза или заднюю капсулу. Распространение к бедренному нерву способно вызвать слабость четырёхглавой мышцы.",
    "sources": [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9408030/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC11163362/"
    ]
  },
  {
    "id": "qlb",
    "name": "Плоскости квадратной мышцы поясницы · QL",
    "region": "Задняя брюшная стенка",
    "indications": "Компонент обезболивания некоторых операций на брюшной стенке и органах живота. Эффект зависит от выбранного варианта.",
    "landmarks": "На срезе сопоставляют квадратную мышцу поясницы, большую поясничную мышцу, мышцу, выпрямляющую позвоночник, и поперечный отросток. Передний, латеральный и задний варианты отличаются.",
    "limits": "Висцеральный эффект непостоянен. Для глубоких вариантов особенно важны близость почки, оценка риска кровотечения и возможность слабости ноги.",
    "sources": [
      "https://asra.com/news-publications/asra-updates/blog-landing/legacy-b-blog-posts/2022/02/06/ultrasound-guided-quadratus-lumborum-block-how-do-i-do-it-",
      "https://asra.com/news-publications/asra-newsletter/newsletter-item/asra-news/2019/08/07/transversus-abdominis-plane-versus-quadratus-lumborum-blocks-for-abdominal-surgery-where-are-we-now-",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC7798119/"
    ]
  },
  {
    "id": "pecs2",
    "name": "Межгрудная и грудо-зубчатая блокады · PECS II",
    "region": "Грудная стенка",
    "indications": "Дополнительное обезболивание при операциях на молочной железе с вовлечением латеральной грудной стенки или подмышечной области.",
    "landmarks": "К межгрудной плоскости добавляется плоскость между малой грудной и передней зубчатой мышцами. Ориентиры в глубине — рёбра и линия плевры.",
    "limits": "Покрытие парастернальной области и верхнего полюса молочной железы может быть неполным. Сохраняется риск повреждения сосудов и плевры.",
    "sources": [
      "https://www.ncbi.nlm.nih.gov/sites/books/NBK547691/",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9273134/",
      "https://rapm.bmj.com/content/46/7/571"
    ]
  },
  {
    "id": "plexus",
    "name": "Плечевое сплетение · обзор PLEXUS",
    "region": "Верхняя конечность",
    "indications": "PLEXUS — название игрового модуля. Для обсуждения конкретной операции важны её уровень и предполагаемая территория иннервации.",
    "landmarks": "На шее видны корешки между лестничными мышцами, над ключицей — стволы и их деления у подключичной артерии, в подмышечной области — конечные ветви у подмышечной артерии.",
    "limits": "Универсальной блокады всей конечности нет. Сопоставьте территорию каждой ветви с зоной вмешательства. У игровых очков нет клинического эквивалента.",
    "sources": [
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-interscalene-brachial-plexus-block/",
      "https://nysora.com/regional-anesthesia/techniques/ultrasound-guided-supraclavicular-brachial-plexus-block/",
      "https://nysora.com/regional-anesthesia/techniques/upper-extremity/axillary/ultrasound-guided-axillary-brachial-plexus-block/"
    ]
  }
]
;

let active50=null,cache50={},memory50=false;
try{const parsed=JSON.parse(vault60.getItem('med.course.50'));if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))cache50=parsed}catch{memory50=true}
const tracks50=[0,3,4,1,5,12];
const tasks50=[
 'Сравните исходный ответ с двумя проверками после симуляции.',
 'Отделите исходные изменения от новых ответов.',
 'Отметьте точки на тыле кисти и сопоставьте их с целью.',
 'Объясните, почему разные точки могут отвечать по-разному.',
 'Разберите расхождение между картой и словами пациента.',
 'Повторно оцените целевую точку и выберите дальнейшее действие.'
];
function saveCourse50(){
 try{vault60.setItem('med.course.50',JSON.stringify(cache50));memory50=false}catch{memory50=true}
}
function quiz50(n){
 if(cache50['q'+n])return true;
 try{return JSON.parse(vault60.getItem('atlas48')||'[]').includes(atlas48[n].id)}catch{return false}
}
function record50(e){
 const c=e.c,r=e.record;
 if(c.plan!==active50||e.logged50)return;
 e.logged50=true;
 const rec=cache50[c.id]||{},passed=e.asked&&e.correct&&e.safe&&r.parts[1]>0;
 const practice=!!(passed&&!r.demo&&!e.result.assisted&&e.result.ok&&e.plan===c.plan);
 cache50[c.id]={attempts:(rec.attempts||0)+1,best:Math.max(rec.best||0,r.score),review:!!(rec.review||passed),practice:!!(rec.practice||practice),last:r.score};
 e.practical50=practice;
 saveCourse50()
}
const rigs51=[13,7,8,6,2,10,9,11],theory51=[14,15,16,17,18,19,20,21];
const curriculum51=[...tracks50,...rigs51,...theory51];
const scenes51={
 13:'В учебном задании меняют уровень исследования лучевого нерва с предплечья на плечо. Сравните возможные изменения функции кисти.',
 7:'Команда обсуждает обезболивание при вмешательстве на плечевом суставе. Сопоставьте межлестничный доступ с его ограничениями.',
 8:'В брифинге упомянута операция на предплечье. Разберите надключичный доступ и соседние структуры.',
 6:'Предстоит операция на голеностопном суставе. Уточните, какие области требуют отдельной оценки.',
 2:'После операции беспокоит боль в области бокового разреза живота. Сопоставьте ожидаемую территорию с источником боли.',
 10:'Команда обсуждает разрез в области пупка. Сравните его с боковым доступом и определите границы предполагаемого эффекта.',
 9:'Обсуждается установка имплантата под большую грудную мышцу. Сопоставьте участие мышц и кожи.',
 11:'После травмы рёбер обсуждают обезболивание грудной стенки. Проверьте, что можно сказать о распространении эффекта.',
 14:'В плане указана операция на кисти. Стажёр смешивает подмышечный доступ и название отдельного нерва. Восстановите смысл записи.',
 15:'После перелома проксимального отдела бедра команда рассматривает FICB. Какая информация важна для разбора результата?',
 16:'Группе поручили разобрать одностороннюю боль после операции на грудной клетке. Уточните границы паравертебрального подхода.',
 17:'После эндопротезирования пациент отмечает боль сзади колена. Сопоставьте область интереса с ограничениями iPACK.',
 18:'Обсуждается операция на тазобедренном суставе. Разделите боль в зоне разреза и в области сустава.',
 19:'При обсуждении операции на животе возник вопрос о вариантах QL. Уточните, какие эффекты требуют отдельной оценки.',
 20:'Операция затрагивает боковую грудную стенку и подмышечную область. Сравните охват тканей при PECS I и II.',
 21:'Вместо названия доступа стажёр указал игровой модуль PLEXUS. Какие сведения помогут разобрать эту запись?'
};
function station51(i,r,assisted){
 if(!rigs51.includes(i)||r.n!==(i===13?4:i))return false;
 const key='sim'+i,old=cache50[key]||{},earned=!!r.ok&&!assisted;
 cache50[key]={passed:!!old.passed||earned,attempts:(old.attempts||0)+1,best:Math.max(old.best||0,r.score),last:r.score};
 saveCourse50();return earned
}
function brief51(n,stage=0){
 const d=atlas48[n],p=panel25('6.0 / РАЗБОР',d.name,()=>course50(n));
 p.classList.add('edu48','course50');
 const part=stage?'limits':'indications';
 const group=[n,(n+7)%22,(n+15)%22];
 for(let k=2;k>0;k--){let i=Math.floor(Math.random()*(k+1));[group[i],group[k]]=[group[k],group[i]]}
 add25(p,'<div class="hero48"><small>ЭТАП '+(stage+1)+' / 2</small><br>'+scenes51[n]+'</div><strong>'+(stage?'Какое ограничение описано в карточке этой темы?':'Какой пункт описывает область применения из карточки?')+'</strong>');
 const memo=document.createElement('div');memo.setAttribute('role','status');
 const opts=group.map(j=>action30(p,atlas48[j][part],()=>{
  opts.forEach(b=>b.disabled=true);
  if(j!==n){
   memo.innerHTML='<div class="card48 risk48"><b>Это фрагмент другой карточки</b>'+atlas48[j].name+'.<br>Сравните с текущей темой. '+d[part]+'</div>';
   action30(p,'Повторить этап',()=>brief51(n,stage),'on').id='retry51';
  }else{
   if(stage){cache50['brief'+n]=true;saveCourse50()}
   memo.innerHTML='<div class="card48"><b>'+(stage?'Разбор пройден':'Верно')+'</b>'+d[part]+'</div>';
   action30(p,stage?'Вернуться к главе':'К ограничениям →',()=>stage?course50(n):brief51(n,1),'on').id='continue51'
  }
  memo.scrollIntoView({block:'center'})
 }));
 opts.forEach(b=>b.classList.add('choice51'));p.append(memo)
}

function mapLab52(n){
 const W=(x,y,w,h)=>'<ellipse fill="url(#fib52)" stroke="#9baec3" cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'"/>',
 L=d=>'<path d="'+d+'" stroke="#e5eefb" fill="none" stroke-width="4"/>',
 V=(x,y,r=24)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#030a13" stroke="#98a7b5" stroke-width="3"/>',
 N=(x,y)=>'<g transform="translate('+x+' '+y+')"><ellipse rx="22" ry="15" fill="url(#dot52)" stroke="#ffe7b8" stroke-width="2"/></g>',
 B=d=>'<path d="'+d+'" fill="#050b15" stroke="#e0eaf3" stroke-width="6"/>';
 const [paper,caption,art,targets,question,right,wrong]=[
 [16032591,'Подмышечная область · один из вариантов',W(88,70,84,55)+W(80,168,70,36)+N(98,81)+V(235,110,31)+N(203,61)+N(278,79)+N(216,163)+V(294,143,19),
 [['Подмышечная артерия',235,110],['Мышечно-кожный нерв',98,81],['Клювовидно-плечевая мышца',43,49]],
 'В кадре есть только нервы вокруг артерии. Как уточнить описание?','Отдельно проследить мышечно-кожный нерв','Считать все конечные ветви уже найденными'],
 [33911025,'Подпаховый срез · слева латерально',W(122,154,119,56)+W(129,39,115,26)+L('M8 107 Q116 57 237 92')+N(189,105)+V(258,97)+V(306,105,18),
 [['Подвздошная фасция',101,81],['Бедренный нерв',189,105],['Подвздошная мышца',92,158]],
 'Обнаружен эффект в зоне бедренного нерва. Что с запирательным?','Его охват нельзя считать доказанным','Его охват подтверждён тем же тестом'],
 [33990438,'Паравертебральная область · продольная схема',W(170,33,166,27)+L('M63 89 Q156 99 278 84')+L('M72 153 Q172 165 275 149')+B('M8 210 L12 87 Q55 49 89 89 L96 210')+B('M250 210 L255 85 Q295 43 329 86 L333 210'),
 [['Поперечный отросток',51,80],['Верхняя рёберно-поперечная связка',165,92],['Париетальная плевра',193,158]],
 'Какой риск связан с глубокой границей этого пространства?','Пневмоторакс','Блокада общего малоберцового нерва'],
 [30232819,'Задняя поверхность колена · сверху поверхностные ткани',W(46,64,41,42)+W(286,62,48,42)+V(151,35,17)+V(178,84,23)+L('M12 133 Q175 160 326 130')+B('M14 219 L20 182 Q78 152 139 191 Q165 213 199 190 Q264 154 323 182 L330 219'),
 [['Подколенная артерия',178,84],['Задняя капсула колена',216,144],['Бедренная кость',72,171]],
 'После вмешательства появилась слабость стопы. Что учитывать?','Возможен эффект на соседние нервы. Нужна оценка причины','Двигательный дефицит исключён по названию техники'],
 [36727847,'Передняя часть таза · слева латерально',W(161,64,144,50)+B('M12 219 L20 108 Q43 76 65 118 Q135 182 228 129 Q272 93 322 150 L331 219')+'<ellipse cx="165" cy="128" rx="34" ry="13" fill="#d9e4ee" stroke="#8295a4"/>'+V(298,60),
 [['Передняя нижняя подвздошная ость',42,99],['Сухожилие большой поясничной мышцы',165,128],['Подвздошно-лобковое возвышение',262,116]],
 'Уменьшилась глубокая суставная боль. Что проверить дополнительно?','Чувствительность кожи разреза и силу разгибания колена','Только частоту пульса для оценки полного эффекта'],
 [28277325,'Поясничная область · сверху кзади, справа медиально',W(201,43,98,34)+W(84,100,73,35)+W(199,171,79,35)+B('M328 54 Q273 58 261 101 L162 96 L165 115 L262 126 Q265 185 330 192'),
 [['Квадратная мышца поясницы',84,100],['Большая поясничная мышца',199,171],['Поперечный отросток',213,108]],
 'Какие данные нужны при сопоставлении двух записей QL?','Уточнить вариант и оценить фактическое распространение эффекта','Считать все варианты эквивалентными по висцеральному эффекту'],
 [32701547,'Грудная стенка · сверху поверхностные ткани',W(167,33,165,25)+W(176,84,136,23)+W(180,133,150,22)+L('M8 198 Q152 180 325 195')+B('M36 224 L40 170 Q71 146 106 170 L110 224')+B('M229 224 L232 169 Q270 147 303 169 L307 224'),
 [['Большая грудная мышца',97,32],['Малая грудная мышца',206,84],['Передняя зубчатая мышца',135,133]],
 'Какую дополнительную плоскость описывает PECS II по сравнению с PECS I?','Между малой грудной и передней зубчатой мышцами','Между большой и малой грудными мышцами'],
 [16617641,'Сплетение · три отдельных окна от шеи к плечу',W(23,109,21,92)+W(89,105,19,82)+N(54,72)+N(54,108)+N(54,145)+V(189,110)+N(141,69)+N(141,97)+B('M118 200 L121 157 Q172 136 215 157 L218 200')+V(283,101)+N(264,60)+N(310,134)+N(255,151)+L('M112 6V208 M225 6V208'),
 [['Межлестничное окно',56,109],['Надключичное окно',163,100],['Подмышечное окно',286,107]],
 'В журнале написано только PLEXUS. Что требуется для разбора?','Уточнить уровень доступа, область операции и исследованные ветви','Принять запись за подтверждение анестезии всей руки']
 ][n-14];
 const p=panel25('6.0 / ПРАКТИКА',atlas48[n].name,()=>course50(n));p.classList.add('edu48','course50');
 const mix=a=>{for(let j=a.length-1;j;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
 const ids=mix([0,1,2]),sequence=mix([0,1,2]),key='map52_'+n;
 let step=0,hint=false,answers=[],closed=false;
 add25(p,'<small>СХЕМА　/　'+caption+'</small><div id="labview52"><svg viewBox="0 0 340 220" aria-hidden="true"><defs><pattern id="fib52" width="35" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)"><rect width="35" height="9" fill="#40546a"/><path d="M0 5H26" stroke="#87a1ac" stroke-width="2"/></pattern><pattern id="dot52" width="8" height="7" patternUnits="userSpaceOnUse"><rect width="8" height="7" fill="#846935"/><circle cx="4" cy="4" r="2.4" fill="#ffe9bb"/></pattern></defs>'+art+'</svg></div><strong id="ask52" role="status"></strong><div id="select52"></div><div id="review52"></div>');
 const view=p.querySelector('#labview52'),ask=p.querySelector('#ask52'),choices=p.querySelector('#select52'),review=p.querySelector('#review52');
 const points=[
 [[274,61],[128,127],[37,94]],[[48,50],[224,54],[151,173]],[[52,34],[119,58],[225,110]],[[216,46],[271,118],[115,129]],[[51,47],[136,77],[267,166]],[[46,57],[140,172],[252,58]],[[48,60],[265,66],[177,164]],[[50,40],[158,42],[300,45]]
 ][n-14];
 const marks=ids.map((j,i)=>{let [,sx,sy]=targets[j],[x,y]=points[j];
 view.querySelector('svg').insertAdjacentHTML('beforeend','<path stroke="#041521" stroke-width="5" d="M'+sx+' '+sy+' L'+x+' '+y+'"/><path stroke="#91ffe8" stroke-width="2" d="M'+sx+' '+sy+' L'+x+' '+y+'"/><circle cx="'+sx+'" cy="'+sy+'" r="4" fill="#91ffe8" stroke="#061d27"/>');
 let a=action30(view,String(i+1),()=>select(j));a.className='pin52';a.style.left=x/3.4+'%';a.style.top=y/2.2+'%';a.dataset.pin=i+1;return a});
 const helper=action30(p,'Показать подписи · без зачёта',()=>{hint=true;helper.hidden=true;notes()});helper.id='hint52';
 add25(p,'<small>Условная анатомическая схема без масштаба. Здесь оценивается распознавание, а не выполнение пункции. <a style="color:#9ee6de" href="https://pubmed.ncbi.nlm.nih.gov/'+paper+'/" target="_blank" rel="noopener">Источник · PMID '+paper+'</a></small>');
 function notes(){review.innerHTML='<div class="card48">'+ids.map((j,i)=>(i+1)+' · '+targets[j][0]).join('<br>')+'</div>'}
 function draw(){
  choices.replaceChildren();
  if(step===3){
   marks.forEach(a=>a.disabled=true);
   ask.textContent='4 / 4　'+question;
   mix([right,wrong]).forEach(t=>action30(choices,t,()=>finish(t===right)));
   action30(choices,'← Изменить разметку',reset);return
  }
  ask.textContent=(step+1)+' / 4　Нажмите номер на схеме. '+targets[sequence[step]][0];
  if(step)action30(choices,'← Изменить разметку',reset)
 }
 function reset(){step=0;answers=[];marks.forEach(a=>a.disabled=false);draw()}
 function select(j){if(step>2||closed)return;answers.push(j);marks[ids.indexOf(j)].disabled=true;step++;draw()}
 function finish(ok){
  if(closed)return;closed=true;marks.forEach(a=>a.style.opacity=1);
  let score=answers.filter((v,i)=>v===sequence[i]).length+Number(ok),pass=score===4&&!hint,a=cache50[key]||{};
  cache50[key]={attempts:(a.attempts||0)+1,best:Math.max(a.best||0,hint?0:score),last:score,hint,passed:!!a.passed||pass};saveCourse50();
  choices.replaceChildren();helper.remove();ask.textContent=score+'/4 · '+(hint?'С подсказкой, без зачёта':pass?'Практика зачтена':'Нужна повторная попытка');
  notes();add25(review,'<div class="card48"><b>Ваша разметка</b>'+answers.map((v,k)=>(v===sequence[k]?'✓ ':'× ')+targets[sequence[k]][0]+' → '+(ids.indexOf(v)+1)).join('<br>')+'<br><br>'+(ok?'✓ Верно. ':'× Исправление. ')+right+'.<br>'+atlas48[n].limits+'</div>');
  action30(choices,'К главе',()=>course50(n),'on').id='chapter52';action30(choices,'Повторить',()=>mapLab52(n)).id='retry52';
  action30(choices,'К УЗ SIM →',()=>echo53(n)).id='fromLab53';
  ask.scrollIntoView({block:'center'})
 }
 draw()
}

// Unitless synthetic phantom. Profiles encode a training object, never anatomical distances.
function echo53(n){
 const i=n-14,rows=[
  [['Подмышечная область · группа ветвей',28,148,95,0,38,17,[[220,107,29,29],[285,90,24,15],[183,64,16,11],[97,141,23,13],[223,153,15,10]]]],
  [['FICB · протяжённая фасция',71,183,100,-.09,77,9,[[259,122,18,11],[304,93,21,20]]]],
  [['Паравертебральное окно · глубокая граница',38,189,122,.07,41,14,[[95,119,23,17],[278,113,24,19],[191,166,94,7]]]],
  [['iPACK · сосудистый пучок и капсула',78,172,145,-.04,57,11,[[221,89,26,24],[209,44,16,12],[183,178,105,8]]]],
  [['PENG · костный контур и сухожилие',19,198,134,.04,44,11,[[128,132,26,22],[235,102,35,13],[304,77,21,20],[203,164,80,11]]]],
  [['QL · три мышечных массива',65,143,114,.18,42,12,[[222,105,35,15],[287,123,42,51]]]],
  [['PECS II · межгрудное окно',34,162,64,.02,56,8,[[261,68,11,8],[108,173,39,18],[285,175,38,18]]],
   ['PECS II · грудо-зубчатое окно',73,200,116,-.01,65,9,[[248,96,12,8],[108,173,39,18],[285,175,38,18]]]],
  [['PLEXUS · межлестничное окно',23,134,88,.23,28,11,[[179,66,16,12],[181,103,17,12],[185,138,16,12]]],
   ['PLEXUS · надключичное окно',49,160,107,-.09,30,14,[[206,78,23,17],[262,109,29,29],[232,163,91,8]]],
   ['PLEXUS · подмышечное окно',79,204,96,.02,32,12,[[262,97,24,24],[210,58,20,10],[234,137,19,12]]]]
 ][i];
 const key='echo53_'+n,goBack=()=>course50(n);
 let help=false,idx=0,points=0;
 function window53(){
 const [name,plane,tx,ty,tilt,rx,ry,zones]=rows[idx];
 const p=panel25('6.0 / УЗ SIM',name,goBack);p.classList.add('edu48','course50','echo53');
 add25(p,'<small>ОКНО '+(idx+1)+' / '+rows.length+'　·　СИНТЕТИЧЕСКИЙ ФАНТОМ</small><canvas width="720" height="420" id="scope53" aria-label="Условный срез. Бирюзовая рамка отмечает игровую цель."></canvas><b id="feedback53" role="status"></b><div id="bars53"></div><div id="tools53"></div><div id="memo53"></div>');
 const q=s=>p.querySelector('#'+s+'53'),cv=q('scope'),c=cv.getContext('2d'),out=q('feedback'),bars=q('bars'),tools=q('tools'),memo=q('memo');
 let settled=false,busy=false,offset=0,x=12,y=12,distance=999,contact=false,level=0;
 const controls=['Датчик','Наклон','Ход иглы'].map((title,j)=>{
  add25(bars,'<label>'+title+'<input id="u53_'+j+'" aria-label="'+title+'" type="range" min="0" max="100" step="1" value="'+[plane+(idx%2?9:-9),24,29][j]+'"><output></output></label>');
  let a=bars.lastChild.querySelector('input');a.oninput=()=>draw();return a
 });
 const [probe,angle,length]=controls;
 const btn=(t,fn,id)=>{const b=action30(tools,t,fn);b.id=id+'53';return b};
 const inject=btn('Ввести · SIM',()=>submit(false),'fluid');
 const guide=btn(help?'Демо · навести':'Навести · демо',()=>{if(busy||settled)return;help=true;probe.value=plane;angle.value=Math.round((Math.atan2(ty-12,tx-12)*180/Math.PI-8)/.61);length.value=Math.round(Math.hypot(tx-12,ty-12)/3.1);draw()},'help');
 const focus=btn('Вернуть иглу',()=>{if(!busy&&!settled){length.value=0;draw()}},'backNeedle');
 btn('Заново',()=>echo53(n),'reset');
 add25(memo,'<div class="card48"><b>Как пройти окно</b>Сдвигайте датчик до резкой рамки и видимого кончика. Совместите белое остриё с центром рамки. Проверьте путь по всей длине и нажмите «Ввести». Оранжевый контур означает пересечение. Кнопка проверки завершает попытку при ошибке. Демо отключает зачёт всей попытки.</div><small>Мишени, ход иглы и жидкость условны. Числа — деления игры. Это задание на координацию без клинических размеров или доз. <a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/21425515/">Видимость иглы</a></small>');
 const grain=document.createElement('canvas');grain.width=720;grain.height=420;
 let g=grain.getContext('2d'),im=g.createImageData(720,420),seed=278+17*n+idx;
 for(let k=0;k<im.data.length;k+=4){seed=(1664525*seed+1013904223)>>>0;let h=seed>>>24;im.data[k]=im.data[k+1]=im.data[k+2]=h;im.data[k+3]=62}
 g.putImageData(im,0,0);
 function dot(a,b,w,h,fill,line='',rot=0){
  c.beginPath();c.ellipse(a,b,w,h,rot,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=1.5;c.stroke()}
 }
 function seg(a,b,u,v,color,w=1){c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.stroke()}
 function muscle(a,b,w,h,r){
  c.save();c.translate(a,b);c.rotate(r+.055*Math.sin(offset*.06));c.scale(1+.1*Math.sin(offset*.047),1+.22*Math.sin(offset*.12+a));dot(0,0,w,h,'#323944','#a1a8ae');
  c.clip();
  for(let j=-h;j<h;j+=4){
   let t=Math.sin(j*1.7);
   seg(-w,j,w*.7,j+t*6,'rgba(200,212,221,'+(.19+.14*t)+')',1.3)
  }c.restore()
 }
 function draw(){
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,360,210);
  controls.forEach(a=>a.nextSibling.textContent=a.value);
  offset=+probe.value-plane;
  const phi=(8+.61*angle.value)*Math.PI/180;
  x=12+3.1*length.value*Math.cos(phi);y=12+3.1*length.value*Math.sin(phi);
  let dx=.52*offset,dy=9*Math.sin(.07*offset);
  distance=Math.hypot(x-tx-dx,y-ty-dy);
  let gradient=c.createLinearGradient(0,0,0,210);gradient.addColorStop(0,'#949ca6');gradient.addColorStop(.4,'#363a40');gradient.addColorStop(1,'#171b20');c.fillStyle=gradient;c.fillRect(0,0,360,210);
  c.save();c.translate(dx,dy);
  muscle(180,17,260,15,0);
  switch(i){
   case 0:muscle(92,141,79,42,.11);muscle(276,190,138,28,-.05);break;
   case 1:muscle(164,61,161,31,-.07);muscle(164,158,160,55,-.08);break;
   case 2:muscle(181,60,156,35,.03);seg(94,105,278,98,'#e6eaef',4);break;
   case 3:muscle(42,68,57,59,-.3);muscle(312,81,58,59,.24);seg(52,160,313,153,'#e6eaef',3);break;
   case 4:muscle(158,74,133,47,-.04);seg(132,153,284,159,'#edecee',4);break;
   case 5:muscle(192,52,110,31,0);muscle(99,89,77,24,.19);muscle(166,159,91,37,.17);break;
   case 6:muscle(154,43,184,20,.01);muscle(175,90,146,24,.01);muscle(167,133,151,16,0);seg(0,194,360,194,'white',3);break;
   case 7:if(!idx){muscle(77,95,50,78,-.12);muscle(266,107,55,81,.14)}
   else if(idx===1)muscle(90,70,63,28,.14);else muscle(94,146,97,35,.13);break
  }
  const slices=zones.map(([a,b,w,h],j)=>{
   const f=Math.sin(offset*.067),r=1+.24*f*Math.sin(a+b);
   return [a+f*9*Math.sin(j),b+f*7*Math.cos(j),w*r,h*r]
  });
  let crossed=[];
  slices.forEach(([a,b,w,h],j)=>{
   let ux=(x-12)/w,uy=(y-12)/h,ax=(a+dx-12)/w,ay=(b+dy-12)/h;
   let t=Math.min(1,Math.max(0,(ux*ax+uy*ay)/(ux*ux+uy*uy||1)));
   if(Math.hypot(ux*t-ax,uy*t-ay)<=1)crossed.push(j);
   const dark=w>20||i===6;
   if(h<.63*w&&w>35){c.fillStyle='#04070bb8';c.fillRect(a-w,b,w*2,210-b)}
   if(i===4&&j===1){
    dot(a,b,w,h,'#b9c6cf','#edf8ff');for(let k=-2;k<=2;k++)seg(a-w*.76,b+k*3,a+w*.76,b+k*3,'#768896',1)
   }else dot(a,b,w,h,dark?'#05090c':'#848b92','#e7eaec');
   if(!dark)for(let l=0;l<8;l++)dot(a+w*.55*Math.sin(l),b+h*.5*Math.cos(l),2.3,2.3,'#1f262b')
  });
  contact=crossed.length>0;
  c.restore();
  seg(0,10,360,10,'#eef3f6',3);c.drawImage(grain,(+probe.value)%100,0,610,420,0,0,360,210);
  let visibility=Math.max(.1,1-Math.abs(offset)*.072);
  c.save();c.globalAlpha=visibility;c.setLineDash([5,3]);dot(tx+dx,ty+dy,16,12,'#4dede22a','#83ffe2',tilt);c.setLineDash([]);c.restore();
  if(level>0){
   const r=Math.min(1,level*1.7);
   dot(x,y,rx*r,ry*r,'#000c19ec','#b9f9ff',tilt);
   for(let j=1;j<13;j++)dot(x+Math.sin(j*12)*rx*r*.83,y+Math.sin(j*12)*rx*r*tilt+Math.cos(j*34)*ry*r*.42,1.3,1.3,'#60b9c8')
  }
  if(visibility>.14){
   c.save();c.globalAlpha=Math.sqrt(visibility);
   seg(12,12,x,y,'#0a1422',5);seg(12,12,x,y,'#edfaff',2.6);seg(12,13,x,y+1,'#9db6d8',.9);
   dot(x,y,4,4,'#fff','#07212b');c.restore()
  }
  for(const j of crossed){let [a,b,w,h]=slices[j];dot(a+dx,b+dy,w+2,h+2,'','#ff993d')}
  let inView=Math.abs(offset)<=4;
  let status=!inView?'Вне плоскости · сместите датчик '+(offset<0?'→':'←'):contact?'Стоп · путь пересекает контур':distance<=11?'Метка и кончик совпали':'Кончик виден · настройте ход';
  out.textContent=(help?'ДЕМО · ':'')+status;out.style.color=contact&&inView?'#ffbd89':'#abefdc';
  inject.textContent=contact||!inView||distance>11?'Проверка · зачёт':'Ввести · SIM'
 }
 function submit(){
  if(busy||settled||!p.isConnected)return;
  busy=true;[...controls,inject,guide,focus].forEach(a=>a.disabled=true);
  if(Math.abs(offset)>4||contact||distance>11)return finish(false);
  points+=Math.round(100-distance*1.65-2*Math.abs(offset));
  let start=performance.now();
  const animate=now=>{if(!cv.isConnected)return;level=Math.min(1,(now-start)/940);draw();if(level<1)requestAnimationFrame(animate);else finish(true)};
  requestAnimationFrame(animate)
 }
 function finish(ok){
  if(settled)return;settled=true;tools.replaceChildren();memo.replaceChildren();
  if(ok&&idx+1<rows.length){
   out.textContent='Окно '+(idx+1)+' пройдено · '+(help?'демо':'самостоятельно');
   btn('Следующее окно →',()=>{idx++;window53()},'nextWindow');btn('К главе',goBack,'returnEcho');return
  }
  const pass=ok&&!help,score=Math.round(points/rows.length),a=cache50[key]||{};
  cache50[key]={attempts:(a.attempts||0)+1,passed:!!a.passed||pass,best:Math.max(a.best||0,help?0:score),last:score,assisted:help,windows:ok?idx+1:idx};saveCourse50();
  const fail=Math.abs(offset)>4?'Срез вне плоскости иглы':contact?'Вдоль пути есть пересечение':'Кончик вне рамки';
  out.textContent=(ok?(pass?'УЗ SIM зачтён':'Демо без зачёта'):'Остановка · '+fail)+'　'+score+'/100';
  btn('К главе',goBack,'returnEcho');btn('Повторить',()=>echo53(n),'againEcho');
  add25(memo,'<div class="card48"><b>Разбор · '+(ok?idx+1:idx)+' / '+rows.length+'</b>'+(ok?'Контур условной жидкости показан на срезе.':'Жидкость не введена. Проверьте плоскость, путь и положение кончика.')+'<br>'+atlas48[n].limits+'</div>')
 }
 draw()
 }
 window53()
}
function course50(n=null){
 active50=null;chapter40=transit40=-1;
 const group=x=>cases30.filter(c=>c.plan===x),done=x=>quiz50(x)&&(tracks50.includes(x)?group(x).some(c=>cache50[c.id]?.practice):!!cache50['brief'+x]&&(rigs51.includes(x)?!!cache50['sim'+x]?.passed:!!cache50['map52_'+x]?.passed&&!!cache50['echo53_'+x]?.passed));
 const total=curriculum51.filter(done).length,idx=curriculum51.indexOf(n);
 const p=panel25('6.0 / DIGITAL MEDICINE',idx<0?'Учебная кампания':atlas48[n].name,idx<0?home45:()=>origin59==null?course50():human59(origin59));
 p.classList.add('edu48','course50');
 if(memory50)add25(p,'<small>Прогресс доступен только в текущей сессии.</small>');
 if(idx<0){
 const reviewed=cases30.filter(c=>cache50[c.id]?.review).length;
 add25(p,'<div class="hero48"><small>КЛИНИЧЕСКАЯ СМЕНА　 /　 '+total+' ИЗ 22</small><progress max="22" value="'+total+'"></progress>'+(total===22?'Смена завершена. Можно повторить любую главу.':'6 глав с пациентами, 8 фантомов и 8 карт с УЗ SIM.')+'<br>Разборы пациентов · '+reviewed+' из 28</div>');
 const next=curriculum51.find(x=>!done(x));
 if(next!==undefined)action30(p,'Продолжить · '+atlas48[next].name+' →',()=>course50(next),'on').id='resumeCourse50';
 const tabs=document.createElement('div');tabs.className='filters51';p.append(tabs);
 const groups=[tracks50,rigs51,theory51],names=['Пациенты','Фантомы','Карта + SIM'];
 const panels=groups.map((g,k)=>{
  const section=document.createElement('div');section.className='section51';p.append(section);
  add25(section,'<small>'+names[k].toUpperCase()+'　 /　 '+g.filter(done).length+' ИЗ '+g.length+'</small>');
  for(const x of g){
   const a=group(x),training=k===0?a.filter(c=>cache50[c.id]?.practice).length+'/'+a.length+' SIM':(cache50['brief'+x]?'✓ ':'')+'Разбор'+(k===1?' · '+(cache50['sim'+x]?.passed?'✓ ':'')+'SIM':' · '+(cache50['map52_'+x]?.passed?'✓ ':'')+'Карта · '+(cache50['echo53_'+x]?.passed?'✓ ':'')+'SIM');
   const b=action30(section,'<small>'+String(curriculum51.indexOf(x)+1).padStart(2,'0')+'</small><span><b>'+atlas48[x].name+'</b><br><small>'+(quiz50(x)?'✓ ':'')+'Ориентиры · '+training+'</small></span>'+(done(x)?'✓':'›'),()=>course50(x),'item48');
   b.dataset.unit=x
  }
  return section
 });
 names.forEach((t,k)=>action30(tabs,t,()=>panels[k].scrollIntoView({block:'start'})));
 add25(p,'<small>Все главы открыты. Зачёты SIM отражают только выполнение игровых заданий. Теоретический разбор не подтверждает технику блокады.</small>');
 action30(p,'На главную',home45);return
 }
 const patient=tracks50.includes(n),rig=rigs51.includes(n),r=cache50['sim'+n];
 add25(p,'<div class="hero48"><small>ГЛАВА　'+String(idx+1).padStart(2,'0')+' / 22　 ·　 '+(done(n)?'ПРОЙДЕНА':patient?'ПАЦИЕНТ':rig?'ФАНТОМ':'РАЗМЕТКА')+'</small><br>'+(patient?tasks50[idx]:scenes51[n])+'</div>');
 action30(p,(quiz50(n)?'✓ Повторить':'01　Изучить')+' · УЗ-ориентиры',()=>academy48(()=>course50(n),[n],n),'on').id='quiz50';
 if(!patient){
  action30(p,(cache50['brief'+n]?'✓ Повторить':'02　Разобрать')+' · показания и ограничения',()=>brief51(n)).id='brief51';
  if(rig){
   add25(p,'<div class="card48"><b>03　Практика SIM</b>Для зачёта пройдите опрос, разбор и фантом без кнопки наведения.'+(r?'<br>Попыток · '+r.attempts+'　/　Лучшее · '+r.best+'/100':'')+'</div>');
   action30(p,(r?.passed?'✓ Повторить':'Открыть')+' · фантом',()=>needle28(n===13?4:n,false,false,'IP',false,()=>course50(n),n),'on').id='rig51'
  }else {
   let a=cache50['map52_'+n];
   add25(p,'<div class="card48"><b>03　Практика · карта</b>Сопоставьте три метки и решите задачу. Для зачёта главы пройдите все четыре этапа.'+(a?'<br>Попыток · '+a.attempts+'　/　Лучшее без подсказки · '+a.best+'/4':'')+'</div>');
   action30(p,(a?.passed?'✓ Повторить':'Разметить')+' · '+atlas48[n].region,()=>mapLab52(n),'on').id='lab52';
   const sim=cache50['echo53_'+n];
   add25(p,'<div class="card48"><b>04　Практика · УЗ SIM</b>Соберите все окна одной попытки без наведения.'+(sim?'<br>Попыток · '+sim.attempts+'　/　Лучшее без подсказки · '+sim.best+'/100':'')+'</div>');
   action30(p,(sim?.passed?'✓ Повторить':'Открыть')+' · УЗ SIM',()=>echo53(n),'on').id='echo53'
  }
  action30(p,'Все главы',()=>course50());return
 }
 add25(p,'<div class="card48"><b>02　Выберите пациента</b>Для зачёта верно выполните опрос, выберите план главы, пройдите фантом без наведения и правильно оцените карту и решение. Готовый случай засчитывается только как разбор. Бой по желанию.</div>');
 for(const c of group(n)){
 const r=cache50[c.id];
 const b=action30(p,avatar45(c)+'<span><b>'+c.name+', '+c.age+'</b><br>'+c.title+'<br><small>'+(r?(r.practice?'✓ SIM':r.review?'✓ Разбор':'Повторить')+' · лучшее '+r.best+'/100 · попыток '+r.attempts:'Начать случай')+'</small></span>›',()=>{active50=n;intake30(c.id)},'item48');
 b.dataset.shift=c.id
 }
 action30(p,'Все главы',()=>course50())
}
function courseResult50(p,e){
 const n=active50,c=e.c;
 const feedback=[!e.asked?'Повторите опрос. '+c.yes:'',e.plan!==n?'Сопоставьте карту с планом главы. '+c.why:'',e.result.demo?'Техника не оценивалась. Пройдите случай самостоятельно.':e.result.assisted?'Повторите без наведения.':!e.result.ok?'Повторите задание на фантоме.':'',!e.correct?'Сверьте целевые точки. '+e.conclusion:'',!e.safe?'Пересмотрите решение с командой.':'',!quiz50(n)?'Осталась самопроверка в атласе.':''].filter(Boolean);
 line30(p,'<b>'+(e.practical50?'✓ Практика зачтена':'Разбор попытки')+'</b><br>'+(feedback.join('<br>')||'Все этапы главы пройдены.'));
 if(memory50)add25(p,'<small>Сохранение только на время сессии.</small>')
}
function academy48(back=home45,allowed=null,unit50=null){
 if(!allowed){chapter40=-1;transit40=-1}
 const list=allowed||atlas48.map((_,i)=>i),progress=new Set();
 try{for(const id of JSON.parse(vault60.getItem('atlas48')||'[]'))progress.add(id)}catch{}
 let term='',scroll=0;
 const panel=(title,ret)=>{const p=panel25('6.0 / ОБУЧЕНИЕ',title,ret);p.classList.add('edu48');return p};
 function library(){
 const p=panel('Атлас блокад',back);
 add25(p,'<div class="hero48"><small>POCUS MOSCOW　 /　 '+list.filter(i=>progress.has(atlas48[i].id)).length+' ИЗ '+list.length+'</small><br>'+(allowed?'Сравните варианты. Вернитесь стрелкой к плану пациента.':'Найдите ориентиры, проверьте себя и перейдите в тренажёр. Галочка означает верный ответ на вопрос по ориентирам.')+'</div><input id="query48" type="search" aria-label="Поиск блокады" placeholder="Нерв, область или сокращение"><small id="count48"></small>');
 let rows=list.map(i=>{let d=atlas48[i],button=action30(p,'<small>'+(progress.has(d.id)?'✓':String(i+1).padStart(2,'0'))+'</small><span>'+d.name+'<br><small>'+d.region+' · '+(i<=13?'SIM':'ТЕОРИЯ')+'</small></span>›',()=>{scroll=portal.scrollTop;lesson(i)},'item48');button.dataset.learn=d.id;return button});
 const q=$('query48');q.value=term;
 q.oninput=()=>{term=q.value;let n=0;rows.forEach((row,k)=>{let d=atlas48[list[k]];row.hidden=![d.name,d.region,d.id,d.indications,d.landmarks].join(' ').toLowerCase().replaceAll('ё','е').includes(term.trim().toLowerCase().replaceAll('ё','е'));if(!row.hidden)n++});$('count48').textContent=n?'Найдено · '+n:'Нет совпадений. Измените запрос.'};q.oninput();
 action30(p,allowed?'К плану пациента':'На главную',back);portal.scrollTop=scroll
 }
 function lesson(i){
 const d=atlas48[i],p=panel(d.name,unit50==null?library:back),card=(t,s,w='')=>add25(p,'<div class="card48 '+w+'"><b>'+t+'</b>'+s+'</div>');
 add25(p,'<small>'+d.region+'　/　'+(i<=13?'ПРАКТИКУМ':'ТЕОРИЯ')+'</small>');
 card('Показания и область действия',d.indications);
 card('УЗ-навигация · ориентиры',d.landmarks);
 card('Ограничения и риски',d.limits,'risk48');
 card('Противопоказания и проверка безопасности','Отказ пациента или инфекция в месте пункции — повод остановиться. При подтверждённой аллергии на выбранный препарат его исключают. Оцените риск кровотечения с учётом глубины, возможности компрессии и антитромботической терапии. Сверьтесь с локальным протоколом. Перечень неполный.','risk48');
 add25(p,'<small>САМОПРОВЕРКА　 /　 1 ВОПРОС</small><strong>Какие ориентиры соответствуют этой карточке?</strong>');
 const options=[i,(i+5)%atlas48.length,(i+10)%atlas48.length];for(let k=2;k>0;k--){const j=Math.floor(Math.random()*(k+1));[options[j],options[k]]=[options[k],options[j]]}
 const results=document.createElement('div');results.setAttribute('role','status');
 const tests=options.map(n=>action30(p,atlas48[n].landmarks,()=>{if(n!==i){results.textContent='Это другой раздел — '+atlas48[n].name+'. Сопоставьте слои и соседние структуры ещё раз.';return}
 if(curriculum51.includes(i)){cache50['q'+i]=true;saveCourse50()} progress.add(d.id);try{vault60.setItem('atlas48',JSON.stringify([...progress]))}catch{}
 results.textContent='Верно. '+d.landmarks;tests.forEach(b=>b.disabled=true);tests[options.indexOf(i)].className='on'
 }));p.append(results);
 if(unit50!=null)action30(p,'К заданиям главы',back,'on').id='toCases50';else if(allowed)action30(p,'К плану пациента',back,'on');
 else{
 const patient=cases30.find(c=>c.plan===i);
 if(i<=13){
 add25(p,'<small>SIM　/　УСЛОВНАЯ МОДЕЛЬ</small>');
 if(i!==4&&i!==12)action30(p,'Открыть фантом　→',()=>needle28(i===13?4:i,false,false,'IP',false,()=>lesson(i)),'on').id='rig48';
 let j=jobs33.indexOf(i);if(j>=0)action30(p,'3D-сканирование　→',()=>{const [x,z]=geo33[j];whole33(patient||cases30[[1,5,12].includes(i)?3:0],()=>lesson(i),null,{x,z,rear:false,angle:0,tilt:0,depth:56,gain:100,zoom:1,bags:{}})},'on').id='scan48';
 if(patient)action30(p,'Учебный случай · '+patient.name+'　→',()=>intake30(patient.id)).id='patient48'
 }else card('Теоретический раздел','Отдельного фантома для этой темы нет. Для отработки навигации выберите карточку с отметкой SIM.');
 }
 add25(p,'<details><summary>Литература и проверка безопасности</summary>Модули по конечностям · Eisenberg & Gaertner, Ultrasound in Peripheral, Neuraxial and Perineuraxial Regional Anaesthesia, гл. 5–7. Номенклатура и анатомия · ASRA–ESRA, Chin et al.<div id="refs48"></div></details><small>Учебная модель. Результат в игре не подтверждает готовность к клинической работе.</small>');
 for(let url of new Set([...d.sources,'https://doi.org/10.1136/rapm-2023-104884','https://doi.org/10.1136/rapm-2020-102451','https://doi.org/10.1136/rapm-2021-102506','https://rapm.bmj.com/content/early/2025/10/16/rapm-2024-105766','https://www.acep.org/sonoguide/test'])){
 if(!url.startsWith('https://'))continue;
 let link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=link.hostname+' · '+link.pathname.split('/').filter(Boolean).pop();$('refs48').append(link)}
 if(unit50==null)action30(p,'К списку тем',library)
 }
 if(unit50==null)library();else lesson(unit50)
}

// Eleven ground sectors and nine interplanetary legs. Only a completed leg counts.
const path51=[[0,0],[0,1],[1,5],[2,2],[5,3],[1,6],[6,4],[2,7],[6,8],[3,9],[4,10]];
let log51={next:0,arrived:1,slot:1+Math.floor(Math.random()*9),extra:0,extraSlot:1+Math.floor(Math.random()*9),ih:null},trip51=null;
try{let d=JSON.parse(vault60.getItem('noc.route51'));if(d&&Number.isInteger(d.next)&&d.next>=0&&d.next<=11&&d.slot>=1&&d.slot<=9)Object.assign(log51,d)}catch{}
function store51(){try{vault60.setItem('noc.route51',JSON.stringify(log51))}catch{}}
store51();
function animal51(m){return window.fauna51?.[m]||{name:DATA10.missions[m].name,caseName:'Сектор',block:'Арена'}}
function award51(s){
 let i=log51.next;
 if(s.mode!=='win'||i>=11||i>log51.arrived||log51.ih)return;
 const [w,m]=path51[i];
 if((s.expedition51===i||s.cl30?.world===w)&&s.mission===m){log51.next++;store51()}
}
function fight51(i){
 if(log51.ih||i>log51.arrived||i>log51.next)return route51();
 const [w,m]=path51[i];active25=-1;chapter40=-1;run20=false;show20('');hide20();start(m);
 game.state.expedition51=i;game.state.focus=Math.min(100,game.state.focus+5*(db40.rings[w]||0));planConfirmed08=true;enterStory()
}
const lessons59=[[0,3],[4,13],[1,5],[7,8],[14,21],[12,17],[6,15],[9,20],[11,16],[2,10],[18,19]];
let origin59=null;
function completed59(x){
 return quiz50(x)&&(tracks50.includes(x)?cases30.some(c=>c.plan===x&&cache50[c.id]?.practice):!!cache50['brief'+x]&&(rigs51.includes(x)?!!cache50['sim'+x]?.passed:!!cache50['map52_'+x]?.passed&&!!cache50['echo53_'+x]?.passed))
}
function message59(n){
 const w=worlds40[path51[n][0]],offset=path51.slice(0,n).filter(v=>v[0]===path51[n][0]).length;
 return cases30[w.ids[offset%w.ids.length]]
}
function human59(n,interview=false){
 const c=message59(n),won=n<log51.next,k='voice59_'+n,r=cache50[k]||{},p=panel25('6.0 / HUMAN SIGNAL',c.name+' · '+c.age,()=>route51(n));
 p.classList.add('edu48','studio46');
 add25(p,'<div class="card48"><b>'+worlds40[path51[n][0]].name+'　/　'+c.title+'</b>'+c.bio+'</div>');
 if(interview){
 const bed=bed31(p,c,1),box=document.createElement('div');p.append(box);
 function display(){
 box.replaceChildren();add25(box,'<div class="card48"><b>'+c.name+'</b>«'+c.quote+'»</div>');
 if(!r.heard){
 line30(box,'Что важно передать команде?');
 [true,false].sort((a,b)=>n%2?a-b:b-a).forEach(ok=>action30(box,ok?c.yes:c.no,()=>{
 r.attempts=(r.attempts||0)+1;r.heard=ok;cache50[k]=r;saveCourse50();
 if(ok)display();else{display();line30(box,'Вернитесь к словам пациента. '+c.yes)}
 }).dataset.hear=ok);
 }else{
 line30(box,'Записано · '+c.yes);
 if(won){
 add25(box,'<div class="card48"><b>Повторная связь</b>«'+c.follow+'»</div>');
 if(!r.closed)for(const ok of [false,true])action30(box,ok?'Передать ответ и запросить повторную оценку':'Закрыть вызов по результату боя',()=>{
 if(!ok){display();line30(box,'Бой восстанавливает связь. Ответ человека нужно рассмотреть отдельно.');return}
 r.closed=true;cache50[k]=r;saveCourse50();display()
 }).dataset.after=ok;
 else line30(box,'✓ Обратная связь передана команде.')
 }else line30(box,'После победы вернитесь в этот сектор для повторного разговора.')
 }
 action30(box,'К материалам сектора →',()=>human59(n),'on')
 }
 display();bed.reply();return
 }
 action30(p,(r.closed?'✓ Разговор завершён':won?'Повторная связь':r.heard?'✓ Сигнал записан':'Поговорить в 3D')+' →',()=>human59(n,true),'on').id='voice59';
 line30(p,'Две темы сектора · самостоятельные учебные главы. Они не задают выбор блокады для этого пациента.');
 for(const x of lessons59[n])action30(p,(completed59(x)?'✓ ':'')+atlas48[x].name,()=>{origin59=n;course50(x)}).dataset.lesson=x;
 line30(p,'Боевые победы и разбор разговора не заменяют зачёт SIM.');
 if(!won&&!log51.ih&&n<=log51.arrived)action30(p,'Продолжить бой →',()=>fight51(n));
 action30(p,'К маршруту',()=>route51(n))
}

function route51(n=Math.min(10,log51.next)){
 origin59=null;
 chapter40=-1;active50=null;transit40=-1;trip51=null;
 n=Math.min(n,log51.next,10);
 const [i,m]=path51[n],w=worlds40[i],f=animal51(m),cleared=log51.next===11;
 const p=panel25('6.0 / МАРШРУТ',cleared?'Сеть восстановлена':'Основная кампания',home45);
 p.classList.add('edu48','line51');
 add25(p,'<div class="world51"><canvas></canvas><div><small>СЕКТОР　'+String(n+1).padStart(2,'0')+' / 11</small><h2>'+w.name+'</h2><strong>'+f.name+'</strong></div></div>');
 planet40(p.querySelector('canvas'),i);
 action30(p,'Орбитальная станция　↗',station60).id='base60';
 const chips=document.createElement('div');chips.className='chips51';p.append(chips);
 path51.forEach(([world,mission],j)=>{
 let b=action30(chips,String(j+1),()=>route51(j),j===n?'on':j<log51.next?'done51':'entry');b.dataset.stop=j;b.disabled=j>log51.next;b.title=worlds40[world].name+' · '+animal51(mission).name
 });
 add25(p,'<small>ПОБЕДЫ '+log51.next+'/11　 ·　 ПЕРЕЛЁТЫ '+(log51.arrived-1)+'/9</small>');
 if(log51.ih){rescueButton51(p);return}
 if(cleared)line30(p,'Все 11 сигналов доставлены. Выберите сектор для повторной игры или вернитесь к пациентам.');
 if(n>log51.arrived){
 const from=worlds40[path51[n-1][0]].name;
 action30(p,'✈　'+from+' → '+w.name+'　 /　 '+(n-1)+' из 9',()=>depart51(i,'line',n),'on').id='depart51';
 line30(p,'Ведите AXON через маяки. Один из девяти переходов перехватят охотники. При крушении защитите маяк и вернитесь на свой маршрут.');
 }else{
 action30(p,'HUMAN SIGNAL · '+message59(n).name+'　 /　 '+lessons59[n].filter(completed59).length+' из 2 →',()=>human59(n)).id='signal59';
 action30(p,'Наземный бой　 /　 '+f.name+' →',()=>fight51(n),'on').id='fight51';
 if(db40.ready[i]&&m===w.mission)action30(p,'К подготовленному бою · '+cases30[db40.ready[i].id].name,()=>retry40(i));
 if(m===w.mission){
 action30(p,'Вызовы · '+w.name+'　 /　 4 пациента',()=>{db40.landed[i]=true;save40();map40(i)}).id='clinic51';
 line30(p,'Можно пройти сектор с результатом обследования или сразу вступить в бой. В обоих случаях победа открывает следующий сектор.');
 }
 }
 add25(p,'<div class="card48"><b>'+DATA10.missions[m].name+'</b>'+f.caseName+'<br>'+f.block+'</div><small>Игровые ассоциации. Выбор блокады в клинике требует отдельной оценки.</small>');
 if(n!==Math.min(10,log51.next))action30(p,'Вернуться к текущей миссии',()=>route51());
 action30(p,'Карта планет и вызовы',()=>map40());
 action30(p,'Классический режим · свободный выбор',()=>{hide20();toMenu()}).id='classic45';
 action30(p,'Легенда',()=>legend45(0))
}
function depart51(world,mode='map',index=-1){
 if(log51.ih)return rescueBrief51();
 let battle=mode==='sim'||(mode==='line'?index-1===log51.slot:log51.extra+1===log51.extraSlot);
 trip51={world,mode,index,battle};route20=world;transit40=world;launch20()
}
function complete51(t,k){
 trip51=null;transit40=-1;hold20=false;route20=0;
 if(!t)return;
 let i=t.world;
 if(t.mode==='line'){
 log51.arrived=Math.max(log51.arrived,t.index);store51();
 db40.rings[i]=Math.max(db40.rings[i]||0,k);db40.landed[i]=true;db40.last=i;save40();route51(t.index);
 }else{
 if(t.mode==='map'){log51.extra=(log51.extra+1)%9;if(!log51.extra)log51.extraSlot=1+Math.floor(Math.random()*9);store51()}
 land40(i,k)
 }
}
function rescueButton51(p){
 line30(p,'Аварийная капсула · '+worlds40[log51.ih.world].name+'. Чтобы завершить посадку, восстановите передатчик.');
 action30(p,'Продолжить IMMUNE HUNTERS　→',rescueBrief51,'on').id='rescue51'
}
function rescueBrief51(){
 const d=log51.ih;if(!d)return route51();
 const j=d.phase;
 const p=panel25('6.0 / '+worlds40[d.world].name,'IMMUNE HUNTERS',home45);p.classList.add('edu48');
 add25(p,'<div class="rescue51" style="background-image:linear-gradient(0deg,#061222,transparent),url('+plates[[2,5,4][j]]+')"><small>'+['01　/　ЛИМФАТИЧЕСКИЙ КАНЬОН','02　/　ГНЕЗДО','СВЯЗЬ ВОССТАНОВЛЕНА'][j]+'</small></div>');
 line30(p,['Катапульта сработала. Мимики копируют сигнал капсулы. Победите десять копий. После обвала пробейте мембрану, взлетите через люк и найдите верхнюю шахту. Джетпак — J или «Вверх». Иммунные стражи помогут после сканирования.','Маяк защищён. Архитектор подменяет вызовы. Сканируйте его и атакуйте вместе со стражами.','Стражи опознали ваш сигнал. Экипаж забрал капсулу. Путь к планете открыт.'][j]);
 if(!j)line30(p,'На нижнем ярусе пробейте мембрану. J поднимет вас, B ведёт в гнездо за 120 ◈. Красный луч предупреждает об ударе.'+(d.leg?' Контрольная точка · ярус '+[0,-1,0,1,-2,-1][d.leg]:''));
 if(j<2)line30(p,'Снаряжение · щит '+(28+kit54.armor*8+6*kit54.stats[1])+' · урон +'+(kit54.gun*12+kit54.stats[0]*6)+'%');
 if(j===2){action30(p,'Завершить высадку · '+worlds40[d.world].name,()=>{log51.ih=null;saveIH(6);store51();complete51(d,0)},'on').id='extract51';return}
 action30(p,j?'Бой с Архитектором →':'Защитить маяк →',()=>{
 show20('<div id="arenaIH" style="position:absolute;inset:0;overflow:hidden;touch-action:none"></div>');
 window.groundIH($('arenaIH'),plates,stage=>{d.phase=stage;store51();rescueBrief51()},rescueBrief51,j)
 },'on').id='startIH51';
 line30(p,'Движение · WASD или палец. ЛКМ — бластер по прицелу, ПКМ — ракета. Пробел или «Огонь» — удерживать для стрельбы по ближайшей цели. R или «Ракеты» — пуск ракеты. Один заряд восстанавливается за 4 с. УЗИ · E. Импульс · Q. При выходе сохранится начало текущего этапа.');
 action30(p,'На главную',home45)
}

function dock58(back=home45){
 const p=panel25('6.0 / AXON REBORN','Орбитальный док',back),q=kit54;
 p.classList.add('edu48','hangar47');
 add25(p,'<div class="sky47"><b>AXON</b><small>'+q.cash+' ◈　 /　 РАНГ '+q.ship.reduce((a,b)=>a+b,0)+'</small></div>');
 line30(p,'Перехват · +30 ◈ за сбитый корабль. Повреждения замедляют стрельбу, со второго попадания падает тяга. Каждый маяк чинит одну секцию.');
 ['Корпус · +1 секция','Турбина · ускорение отклика','Бластеры · интервал −34 мс','Пилоны · +1 ракета'].forEach((title,i)=>{
 let k=q.ship[i],cost=110+90*k;
 let b=action30(p,title+'<br><small>'+k+' / 3　'+(k===3?'MAX':'Улучшить · '+cost+' ◈')+'</small>',()=>{q.ship[i]++;q.cash-=cost;store54();dock58(back)});
 b.dataset.ship=i;b.disabled=k===3||q.cash<cost
 });
 action30(p,'Выбрать вылет →',hangar47,'on')
}

function hangar47(){
 if(log51.ih)return rescueBrief51();const p=panel25('6.0 / AXON','Полёты',home45);p.classList.add('hangar47');
 add25(p,'<div class="sky47"><b>AXON</b><small>ПЕРЕХВАТ　 /　 3 МАЯКА</small></div><p>Выберите планету для вылета. Ведите корабль пальцем или WASD. ЛКМ — бластеры по курсору, пробел — автонаведение, ПКМ или R — ракета. Удерживайте «Огонь» или пробел.</p>');
 action30(p,'Док AXON　 /　 Улучшения · '+kit54.cash+' ◈',()=>dock58(hangar47),'on').id='dock58';
 const open=open40();
 worlds40.forEach((w,i)=>{
 const lock=i<5&&i>open&&!db40.landed[i];
 const b=action30(p,'<strong>'+w.name+'</strong><span>'+(lock?'После победы на '+worlds40[i-1].name:'Маяки '+(db40.rings[i]||0)+'/3 · '+(i>4?'Экспедиция':'Глава '+(i+1)))+'</span><b>'+(lock?'Закрыто':db40.landed[i]?'Повторить ↗':'Вылет ↗')+'</b>',()=>{if(!lock)depart51(i,'sim')});
 b.dataset.fly=i;b.disabled=lock;b.style.setProperty('--flight',hue40[i])
 });
 add25(p,'<p>Каждый маяк даёт +5 фокуса при подготовке следующего боя. Сохраняется лучший результат. В тренажёре перехват есть всегда. После катапультирования пройдите IMMUNE HUNTERS.</p>');
 action30(p,'На главную',home45)
}
const exit47=document.createElement('dialog');exit47.id='exit47';
exit47.innerHTML='<h2>Вернуться на главную?</h2><p></p><button id="stay47" autofocus>Остаться</button><button id="leave47">На главную</button>';
document.body.append(exit47);
function ask47(){
 if(exit47.open)return;
 const air=!!flight20,play=!air&&!inMenu&&!storyOpen&&game.state.mode==='play',resume=air&&!hold20;
 if(play)action('pause');if(resume)pause20();
 exit47.querySelector('p').textContent=air?'Полёт прервётся. Маяки этого вылета не сохранятся.':game.state.cl30?.world!=null&&game.state.mode!=='win'?'Бой придётся начать заново. Подготовленный случай останется в кампании.':'Текущая сессия завершится. Пройденные миссии сохранятся.';
 function cancel(){exit47.close();if(resume&&flight20&&hold20)pause20();if(play&&game.state.mode==='pause')action('pause')}
 exit47.oncancel=e=>{e.preventDefault();cancel()};
 $('stay47').onclick=cancel;
 $('leave47').onclick=()=>{
 exit47.close();
 if(flight20){flight20.destroy();flight20=null}
 if(!air&&game.state.mode==='win')victory40(game.state);
 hold20=false;transit40=-1;route20=0;chapter40=-1;active25=-1;run20=false;introOpen101=false;stopNav44();toMenu();home45()
 };
 exit47.showModal()
}
window.addEventListener('keydown',e=>{if(exit47.open)e.stopImmediatePropagation()},true);
$('exitBattle47').onclick=ask47;

function options55(){
 const p=panel25('6.0 / PREDATORS','Настройки',home45);p.classList.add('edu48','lab54');
 add25(p,'<div class="hero48">Наземный бой · со следующего запуска</div><div class="tabs54" id="levels55"></div>');
 for(const [v,label] of [['easy','Обучение'],['normal','Стандарт'],['hard','Эксперт']]){
  const k=action30($('levels55'),label,()=>{val('difficultySelect',v);selectedDifficulty=v;try{vault60.setItem('noc.diff55',v)}catch{}options55()},$('difficultySelect').value===v?'on':'entry');k.dataset.diff=v
 }
 line30(p,'Обучение даёт больше времени на уклонение. В режиме «Эксперт» удары чаще и сильнее.');
 add25(p,'<label>Качество эффектов <select id="fx55" style="width:100%;padding:12px;background:#102435;color:white"><option value="-1">Автоматически</option><option value="0">Экономное</option><option value="1">Среднее</option><option value="2">Высокое</option></select></label>');
 select42($('fx55'));
 action30(p,disabled22?'Включить 3D':'Перейти в 2D',()=>{disabled22=!disabled22;try{vault60.setItem('nocFlat22',+disabled22+'')}catch{}options55()}).disabled=noGL22;
 add25(p,'<div class="hero48">Профиль · сектор '+Math.min(11,log51.next+1)+' / 11　◈ '+kit54.cash+'</div>');
 line30(p,'Переносит маршрут, победы, мастерскую и этап высадки. Не переносит учебный журнал, незавершённые вызовы, текущую волну и настройки устройства.');
 action30(p,'Скачать сохранение ↓',()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'NOC60',kit:kit54,path:log51,profile:profile07,world:{wins:db40.wins,landed:db40.landed,rings:db40.rings,last:db40.last}})],{type:'application/json'}));a.download='NOCICEPTOR-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
 },'on').id='export55';
 const upload=document.createElement('input');upload.type='file';upload.accept='.json,application/json';upload.hidden=true;upload.id='file55';p.append(upload);
 action30(p,'Импортировать сохранение ↑',()=>upload.click()).id='import55';
 const status=document.createElement('div');status.setAttribute('role','status');p.append(status);
 upload.onchange=async()=>{
 const f=upload.files[0];if(!f)return;upload.value='';status.replaceChildren();
 try{
 if(f.size>150000)throw Error();
 const {format,kit:k,path:r,world:w,profile}=JSON.parse(await f.text());
 function int(v,max=100000000,min=0){if(!Number.isInteger(v)||v<min||v>max)throw Error();return v}
 if(!['NOC55','NOC60'].includes(format)||!Array.isArray(k.stats)||k.stats.length!==5||!Array.isArray(k.owned)||k.owned.some(a=>typeof a!=='string'||!/^(mark[0-3]|(light|paint)[0-4])$/.test(a))||!profile||!Array.isArray(profile.cleared))throw Error();
 const kit=fresh54();for(const a of ['cash','points','frags','wins'])kit[a]=int(k[a]);
 for(const a of ['gun','armor','paint','mark','light'])kit[a]=int(k[a],a==='mark'?3:a==='light'||a==='paint'?4:5);
 kit.stats=k.stats.map(a=>int(a,5));kit.owned=[...new Set([...kit.owned,...k.owned])];
 if(k.paths){
 if(k.paths.length!==5||k.mount.length>2||k.ship.length!==4)throw Error();
 kit.paths=k.paths.map((a,i)=>int(a,k.stats[i]>=3?2:0));kit.ship=k.ship.map(a=>int(a,3));
 kit.locker=[...new Set(k.locker.map(a=>int(a,5)))];kit.mount=[...new Set(k.mount.map(a=>int(a,5)))];
 if(!kit.mount.every(a=>kit.locker.includes(a)))throw Error()
 }
 const path={next:int(r.next,11),arrived:int(r.arrived,11),slot:int(r.slot,9,1),extra:int(r.extra,8),extraSlot:int(r.extraSlot,9,1),ih:null};
 if(r.ih){const d=r.ih;if(!['line','sim','map'].includes(d.mode))throw Error();path.ih={mode:d.mode,world:int(d.world,6),phase:int(d.phase,2),index:int(d.index,10,-1),battle:!!d.battle,leg:[1,2,4,5].includes(d.leg)?d.leg:0,deep:!!d.deep,paid57:!!d.paid57}}
 const world={last:int(w.last,6),wins:{},landed:{},rings:{},ready:{}};
 for(let i=0;i<7;i++){if(w.landed[i])world.landed[i]=true;if(w.rings[i]!=null)world.rings[i]=int(w.rings[i],3)}
 for(let i=0;i<cases30.length;i++)if(w.wins[i]!=null){if(!Number.isFinite(w.wins[i]))throw Error();world.wins[i]=w.wins[i]}
 const changes={'noc.route51':path,'noc.axons54':kit,'painverse.4':world,[PROFILE07_KEY]:normalizeProfile07(profile),ih2:{step:0,route:0}};
 status.textContent='Заменить боевой профиль? Завершено '+path.next+' / 11 · '+kit.cash+' ◈. Текущий вызов будет сброшен.';
 action30(status,'Заменить и перезапустить',()=>{
 const old={};try{for(const key in changes){old[key]=vault60.getItem(key);vault60.setItem(key,JSON.stringify(changes[key]))}location.reload()}
 catch{for(const key in old)try{if(old[key]==null)vault60.removeItem(key);else vault60.setItem(key,old[key])}catch{}status.textContent='Ошибка записи. Проверьте доступ к хранилищу.'}
 },'on').id='replace55';action30(status,'Отмена',options55)
 }catch{status.textContent='Файл не подходит. Выберите сохранение NOCICEPTOR 5.5 или 6.0.'}
 };
 add25(p,'<div class="hero48">Тактика</div>');
 for(const a of ['Красные зоны бьют после сжатия кольца. Фиолетовая зона высасывает щит. Уходите в сторону или используйте рывок.','Волны 2 и 4 · выберите треснувшую стену касанием или L, откройте огонь, войдите в портал. Выбор резерва — касание или 1 / 2.','Боссы · нажмите на цель. 7 отключает веер после разрушения пушки, 8 — ракетницу, 9 — броню. Z / V выбирают конечности, G возвращает прицел на ядро.','Страж защищает союзника, Матка восстанавливает его. Мимик ослабляет повторные попадания скопированным модулем. Смените оружие или включите сканирование.'])line30(p,a)
 action30(p,'На главную',home45)
}

function reset54(){
 const p=panel25('6.0 / ПРОФИЛЬ','Начать заново?',home45);p.classList.add('edu48');
 add25(p,'<div class="hero48">Пройдено секторов · '+log51.next+' / 11<br>Аксоны · '+kit54.cash+'　 Очки · '+kit54.points+'</div>');
 line30(p,'Начнёте с PLEXUS. Маршрут, аварийная высадка, победы, открытия боссов, игровой профиль и все улучшения будут сброшены. Учебный журнал и зачёты останутся. Отменить сброс нельзя.');
 action30(p,'Отмена · сохранить прогресс',home45,'on').id='cancel54';
 action30(p,'Сбросить игру и начать заново',()=>{
 kit54=fresh54();store54();Object.assign(profile07,normalizeProfile07({introSeen:true}));profile07.introSeen=true;persist07();
 Object.assign(db40,{wins:{},ready:{},rings:{},landed:{},last:0});save40();
 log51={next:0,arrived:1,slot:1+Math.floor(9*Math.random()),extra:0,extraSlot:1+Math.floor(9*Math.random()),ih:null};store51();
 saveIH(0);route20=0;run20=false;active25=-1;chapter40=transit40=-1;trip51=null;selectedMission=0;val('missionSelect',0);showProfile07();route51(0)
 },'entry').id='confirm54'
}
function mods56(p,q,redraw){
 line30(p,'Активно '+q.mount.length+' / 2 · Покупка навсегда. Снимайте и переставляйте модули между боями.');
 ['Кираса · +22 к щиту','Усилитель · +15% к выстрелам','Кассета · ракеты каждые 8 с','Сервопривод · +13% к скорости','Магнит · сбор в радиусе 175','Дрон VAGUS · огонь каждые 1,1 с'].forEach((label,i)=>{
 const price=180+50*i,owned=q.locker.includes(i),on=q.mount.includes(i);
 let b=action30(p,label+'<br><small>'+(on?'Снять':q.mount.length>=2?'Освободите слот':owned?'Установить':'Купить и установить · '+price+' ◈')+'</small>',()=>{
 if(on)q.mount=q.mount.filter(n=>n!==i);else{if(!owned){q.cash-=price;q.locker.push(i)}q.mount.push(i)}redraw()
 },on?'on':'entry');b.disabled=!on&&(q.mount.length>=2||!owned&&q.cash<price);b.dataset.mount=i
 })
}
function paths56(p,q,redraw){
 line30(p,'Специализации открываются на третьем ранге. Выбор стоит 2 очка. Перенастройка — 60 ◈.');
 [['Сила','Пролом · +24% по броне и боссу','Крит · +85% каждый пятый залп'],['Выносливость','Регенерация щита · 1,5/с','Закалка · −12% урона'],['Скорость','Рывок · откат −45%','Длинный рывок · 0,28 с'],['Мудрость','Сканирование +4 с','Перегрузка +4 с'],['Алхимия','Находка +8 ко второй шкале','Находка даёт форсаж на 3 с']].forEach(([title,...items],i)=>{
 if(q.stats[i]<3)return;
 add25(p,'<small>'+title+'</small>');items.forEach((v,j)=>{
 const old=q.paths[i],b=action30(p,v,()=>{if(old)q.cash-=60;else q.points-=2;q.paths[i]=j+1;redraw()},old===j+1?'on':'entry');b.disabled=old===j+1||(old?q.cash<60:q.points<2);b.dataset.branch=i+'-'+j
 })})
}

function shop54(back=home45,tab=0){
 const p=panel25('6.0 / АВАТАР','Мастерская',back);p.classList.add('edu48','lab54');
 const q=kit54,ink=colors54[q.paint],light=colors54[q.light];
 add25(p,`<div class="badge54" style="--h:${ink};--l:${light}"><strong>${marks54[q.mark]}</strong><div><b>◈ ${q.cash}　 ·　 Очки ${q.points}</b><br>Броня ${q.armor}　 Оружие ${q.gun}<br>Цели ${q.frags}　 Победы ${q.wins}</div></div>`);
 const nav=document.createElement('div');nav.className='tabs54';p.append(nav);
 ['Арсенал','Навыки','Облик','Модули'].forEach((a,i)=>action30(nav,a,()=>shop54(back,i),tab===i?'on':'entry'));
 const redraw=()=>{const y=p.scrollTop;store54();shop54(back,tab);$('body25').scrollTop=y};
 if(memory54)line30(p,'Хранилище недоступно. Изменения действуют до закрытия игры.');
 if(tab===3)mods56(p,q,redraw);else if(tab===0){
 for(let [i,title,sub] of [['armor','Броня','+8 к щиту и −4% урона за ранг'],['gun','Оружие','+12% урона за ранг']]){
 const a=q[i],cost=120+80*a;
 const b=action30(p,'<b>'+title+'　'+a+'/5</b><br>'+sub+'<br><small>'+(a===5?'Максимум':'Улучшить　 ◈ '+cost)+'</small>',()=>{if(a<5&&q.cash>=cost){q.cash-=cost;q[i]++;redraw()}});b.disabled=a===5||cost>q.cash;b.dataset.buy=i
 }
 line30(p,'Аксоны (◈) начисляются сразу. Противник приносит 10, командир — 60, элита — 40, финальная победа — ещё 100. Тренировки не приносят валюту.')
 }else if(tab===1){
 ['Сила · +6% урона','Выносливость · +6 к щиту','Скорость · +5% к движению','Мудрость · +12% к приросту фокуса','Алхимия · +4 к восстановлению из капсул'].forEach((v,i)=>{
 const b=action30(p,v+'　 '+q.stats[i]+'/5　＋',()=>{if(q.points&&q.stats[i]<5){q.points--;q.stats[i]++;redraw()}});b.disabled=q.stats[i]>=5||!q.points;b.dataset.stat=i
 });
 paths56(p,q,redraw);line30(p,'Каждая победа даёт 2 очка, каждые 12 целей — ещё одно. Одно очко повышает навык на ранг.')
 }else{
 for(let [k,title,arr] of [['paint','Цвет брони',colors54],['mark','Эмблема',marks54],['light','Подсветка',colors54]]){
 add25(p,'<small>'+title+'　 /　 новый вариант ◈ 40</small>');
 const row=document.createElement('div');row.className='tabs54';p.append(row);
 arr.forEach((v,i)=>{const own=q.owned.includes(k+i),b=action30(row,k==='mark'?v:'<span style="color:'+v+'">⬢</span>',()=>{
 if(!own){if(q.cash<40)return;q.cash-=40;q.owned.push(k+i)}q[k]=i;redraw()
 },q[k]===i?'on':'entry');
 b.setAttribute('aria-label',title+' '+(i+1)+(own?' открыт':' 40 аксонов'));b.dataset.style=k+i;b.disabled=!own&&q.cash<40;b.innerHTML+='<small>'+(q[k]===i?'✓':own?'•':'40')+'</small>'})
 }
 }
 line30(p,'Изменения вступят в силу в следующем наземном бою NOCICEPTOR.');
 action30(p,'Готово　→',back,'on').id='done54'
}

function viewBoss52(index=0,phase=0){
 const shape55=[0,1,1,2];
 const list=unlocked44(),i=list.includes(index)?index:0,k=list.indexOf(i),m=galleryList51()[i].mission,f=fauna51[m];
 const p=panel25('6.0 / БЕСТИАРИЙ',f.name,home45);
 p.classList.add('edu48','show52');
 const creature=m===10?'Химера':['Медоед','Тигр','Косатка'][f.family];
 add25(p,`<div class="lens52" style="--tone:${f.color}"><canvas width="800" height="600" aria-label="Модель босса. Проведите по экрану для поворота"></canvas><small>${creature.toUpperCase()}　 /　 <span id="rot52">3D</span></small></div>
 <div class="row52"><button id="left52" aria-label="Повернуть влево">↶</button><button id="reset52">Анфас</button><button id="right52" aria-label="Повернуть вправо">↷</button><button id="pause52">Пауза</button></div>
 <div class="row52">${[0,1,2,3].map(j=>'<button style="flex:1;min-width:0;padding:5px;font-size:13px" data-form="'+j+'">Фаза '+(j+1)+'</button>').join('')}</div>
 <div class="card48"><b id="pattern52"></b>${f.caseName} · ${f.block}</div>
 <div class="row52"><button id="prev52" aria-label="Предыдущий">‹</button><span>Открыто ${list.length} / 11</span><button id="next52" aria-label="Следующий">›</button></div>`);
 action30(p,'На арене · Мутации и броня →',()=>gallery42(i,shape55[phase]));
 if(list.length<11)line30(p,'Побеждайте в основной кампании, чтобы открыть остальных боссов.');
 const c=p.querySelector('canvas'),g=c.getContext('2d');g.scale(2,2);
 let yaw=0,scale=1,stamp=0,t=.21,still=light06Reduced(),refresh=true,raf,grab=null,fallback=false;
 const form=j=>{
 phase=j;refresh=true;
 p.querySelectorAll('[data-form]').forEach((b,h)=>{b.className=h===j?'on':'entry';b.setAttribute('aria-pressed',String(h===j));b.onclick=()=>form(h)});
 $('pattern52').textContent=['Охота','Перехват','Линька','Ярость'][j]+' · '+['Лобовой таран','Боковой бросок','Нырок по восьмёрке'][m===10?shape55[j]:f.family];
 };
 form(phase);
 const turn=v=>{yaw=v;refresh=true};
 $('left52').onclick=()=>turn(yaw-.45);$('right52').onclick=()=>turn(yaw+.45);$('reset52').onclick=()=>turn(0);
 c.onpointerdown=e=>{grab=[e.clientX,yaw];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(grab)turn(grab[1]+(e.clientX-grab[0])*5/c.clientWidth)};
 c.onlostpointercapture=()=>grab=null;
 const sync=()=>{$('pause52').textContent=still?'Оживить':'Пауза'};
 $('pause52').onclick=()=>{still=!still;sync()};sync();
 $('prev52').disabled=$('next52').disabled=list.length===1;
 $('prev52').onclick=()=>viewBoss52(list[(k+list.length-1)%list.length],phase);
 $('next52').onclick=()=>viewBoss52(list[(k+1)%list.length],phase);
 function render(now){
  if(!p.isConnected)return;
  if(refresh||(!still&&now-stamp>32)){
   if(!still)t+=Math.min(.075,(now-stamp)/1000);
   stamp=now;refresh=false;g.clearRect(0,0,400,300);
   const b={id:m,noc51:m,x:200,y:148,phase:shape55[phase],sz:1.45,limbs43:[{hp:1,mut55:phase,shell55:[{hp:1},{hp:1},{hp:1}]},{hp:1}]};
   if(!scene22(g,400,300,t,null,[],b,{turn:yaw})){
    flatFauna51(g,b,{t,mission:m,previewInfo42:true},true);
    if(!fallback){fallback=true;for(const id of ['left52','right52','reset52'])$(id).disabled=true;c.onpointerdown=null}
   }
   $('rot52').textContent=fallback?'2D · WebGL недоступен':'3D　'+Math.round(Math.atan2(Math.sin(yaw),Math.cos(yaw))*180/Math.PI)+'°';
  }
  raf=requestAnimationFrame(render)
 }
 clear26=()=>cancelAnimationFrame(raf);render(performance.now())
}

function profiles60(){
 const p=panel25('6.0 / CREW','Профили',home45);p.classList.add('edu48');
 line30(p,'На этом устройстве у каждого пилота свой маршрут, арсенал и локальный журнал. Серверный кабинет преподавателя работает отдельно.');
 for(let i=0;i<3;i++){
 let r,k,ed;try{const read=a=>JSON.parse(window.localStorage.getItem(key60(a,i)));r=read('noc.route51');k=read('noc.axons54');ed=read('med.course.50')}catch{}
 let b=action30(p,'',()=>{try{window.localStorage.setItem('noc.slot60',i);sessionStorage.removeItem('key26');location.reload()}catch{line30(p,'Для переключения нужно разрешить локальное хранение.')}},i===slot60?'on':'entry');
 b.style.whiteSpace='pre-line';b.textContent=nick60(i)+(i===slot60?'    • сейчас':'')+'\n'+(r?.next||0)+' / 11    '+(k?.cash||0)+' ◈    '+(r?.ih?'Высадка':r?'На орбите':'Новый');b.disabled=i===slot60;b.dataset.pilot=i
 }
 add25(p,'<label>Позывной · без персональных данных<input maxlength="18" id="nick60"></label>');$('nick60').value=nick60();
 action30(p,'Сохранить позывной',()=>{try{vault60.setItem('alias60',$('nick60').value.trim());profiles60()}catch{line30(p,'Запись недоступна')}})
 action30(p,'Перенос игрового профиля →',options55)
}

function station60(){
 const n=Math.min(10,log51.next);
 const stops=[
 ['Мостик','#8ff2df',()=>route51(n),'Продолжить кампанию'],['Ангар','#ffc47a',()=>dock58(station60),'Модернизировать AXON или вылететь'],
 ['Арсенал','#86d5ff',()=>shop54(station60),'Сменить экипировку и специализацию'],['Медотсек','#ffa693',()=>log51.ih||n>log51.arrived?studio46():human59(n),'Осмотреть пациента'],
 ['Академия','#c8afff',()=>course50(),'Открыть учебные главы'],['Архив','#ffe39b',()=>viewBoss52(),'Осмотреть модели боссов']];
 show20('<section class="orb60"><header><button id="back60">‹ Домой</button><small>ORBIT　/　06</small><b>'+kit54.cash+' ◈</b><button id="crew60"></button></header><div id="deck60"><canvas></canvas></div><div id="stationNote"><small id="task60"></small><div id="brief60"></div><button id="go60"></button></div></section>');
 const host=$('deck60'),canvas=host.querySelector('canvas'),T=THREE;
 $('back60').onclick=home45;$('crew60').textContent=nick60();$('crew60').onclick=profiles60;
 let selected=0,px=0,pz=1.7,tx=0,tz=1.7,speed=0,R,raf,hero,orb,halo,lights=[],cam,S,last=0,alive=true,keys={},w=0,h=0,half=6,height=9,move=false;
 const show=i=>{selected=i;buttons.forEach((b,j)=>b.classList.toggle('chosen60',i===j));
 $('task60').textContent='СЕКТОР '+String(n+1).padStart(2,'0')+' / 11   ·   '+worlds40[path51[n][0]].name+'   /   SIM '+curriculum51.filter(completed59).length+'/22';
 $('brief60').textContent=i===0?(log51.ih?'Капсула на поверхности · восстановите связь.':log51.next===11?'Все сигналы доставлены. Доступны повторные вызовы.':n>log51.arrived?'Открыта следующая орбита. Перейдите к перелёту.':'На связи '+message59(n).name+' · '+message59(n).title):stops[i][3];
 $('go60').textContent=stops[i][0]+'　→';$('go60').onclick=stops[i][2]};
 const coord=i=>[(i%2?1:-1)*3.48,(Math.floor(i/2)-1)*height*.64+.68];
 const buttons=stops.map(([label,color],i)=>{
 const b=document.createElement('button');b.textContent=label;b.dataset.place=i;b.style.setProperty('--tone',color);
 b.style.left=i%2?'79%':'21%';b.style.top=(23+29*Math.floor(i/2))+'%';host.append(b);
 b.onclick=()=>{[tx,tz]=coord(i);move=true;show(i)};return b});
 show(0);
 const ac=new AbortController();
 const event=(obj,name,fn)=>obj.addEventListener(name,fn,{signal:ac.signal});
 event(window,'keydown',e=>{if(e.code==='Enter'&&!e.repeat){e.preventDefault();$('go60').click();return}
 if(e.code==='Escape'){home45();return}if(/^Key[WASD]$|^Arrow/.test(e.code)){e.preventDefault();keys[e.code]=1}});
 event(window,'keyup',e=>delete keys[e.code]);event(window,'blur',()=>keys={});
 event(canvas,'pointerdown',e=>{let a=canvas.getBoundingClientRect();tx=(e.clientX-a.left-w/2)*12/w;tz=(e.clientY-a.top-h/2)*height*2.24/h;move=true});
 clear26=()=>{alive=false;ac.abort();cancelAnimationFrame(raf);S?.traverse(o=>{o.geometry?.dispose();for(const m of [].concat(o.material||[]))m.dispose()});R?.dispose();R?.forceContextLoss()};
 try{
 if(noGL22||disabled22)throw Error('2D');
 R=new T.WebGLRenderer({canvas,alpha:true,antialias:quality42()>0});R.setPixelRatio(Math.min(devicePixelRatio,quality42()===2?1.8:1.2));
 S=new T.Scene();cam=new T.OrthographicCamera(-6,6,9,-9,.1,100);cam.position.set(0,26,13);cam.lookAt(0,0,0);
 const cache=new Map(),mat=(color,lit=false)=>{let key=color+':'+lit;if(!cache.has(key))cache.set(key,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.46,metalness:.55}));return cache.get(key)};
 const mesh=(parent,geo,m,x,y,z)=>{let o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o};
 const unit=new T.BoxGeometry(),box=(parent,x,y,z,a,b,c,color,lit=false)=>{let o=mesh(parent,unit,mat(color,lit),x,y,z);o.scale.set(a,b,c);return o};
 const ring=(parent,x,y,z,r,color,size=.025)=>{let o=mesh(parent,new T.TorusGeometry(r,size,6,52),mat(color,true),x,y,z);o.rotation.x=Math.PI/2;return o};
 S.add(new T.HemisphereLight(0xc8edff,0x466184,2.15));
 const sun=new T.DirectionalLight(0xffe9c7,3.5);sun.position.set(-5,8,3);S.add(sun);
 const points=[];for(let i=0;i<1600;i++)points.push(Math.sin(i*15.19)*10,-4-i%9,Math.cos(1.974*i)*30);
 S.add(new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)),new T.PointsMaterial({color:0x94c3ef,size:.027})));
 const deck=new T.Group();S.add(deck);S.userData.deck=deck;
 box(deck,0,-.34,0,9.9,.54,17,0x10263a);
 for(let i=-4;i<=4;i++)for(let j=-7;j<=7;j++)box(deck,i*1.08,-.066,j*1.12,1.059,.11,1.098,(i+j)%2?0x243a51:0x1b3249);
 for(let sign of [-1,1]){
 box(deck,sign*5,0,0,.25,.42,17,0x4a6779);box(deck,sign*5,.24,0,.055,.05,17,0x9cfde9,true);
 box(deck,sign*1.75,.012,0,.055,.026,16.2,0x497c94,true);
 for(let k=-8;k<=8;k++){box(deck,sign*5.28,.06,k*.96,.48,.43,.69,0x415468);box(deck,sign*1.48,.02,k*.92,.19,.035,.055,0xc6a76e,true)}
 }
 for(let i=0;i<6;i++){
 const base=new T.Group();S.add(base);lights.push(base);const col=stops[i][1];
 mesh(base,new T.CylinderGeometry(1.56,1.7,.32,8),mat(0x30435a),0,.1,0);
 ring(base,0,.28,0,1.37,col);ring(base,0,.29,0,1.27,0x608495,.012);
 for(let j=-2;j<=2;j++){let o=box(base,Math.sin(j*.47)*1.19,.56,-Math.cos(j*.47)*1.19,.53,.6,.34,0x526680);o.rotation.y=-j*.47;
 box(base,o.position.x,.89,o.position.z,.38,.05,.16,col,true).rotation.y=o.rotation.y}
 for(let j=-1;j<=1;j+=2)box(base,j*.94,.45,.25,.19,.39,.8,0x0a192a);
 if(i===3){box(base,0,.53,0,.25,.14,1,col,true);box(base,0,.54,0,1,.14,.25,col,true)}
 if(i===1)for(const d of [-1,1])box(base,d*.27,.65,0,.24,.19,1.3,col,true).rotation.y=-d*.52;
 if(i===2||i===4)for(let j=-1;j<=1;j++)box(base,j*.34,.55,.12,.2,.2,.56+.18*j,col,true);
 if(i===0||i===5)mesh(base,new T.IcosahedronGeometry(.5,0),new T.MeshBasicMaterial({color:col,wireframe:true}),0,.83,0)
 }
 for(const radius of [1.12,1.33,1.44])ring(S,0,.06,0,radius,0x64cada);
 orb=mesh(S,new T.IcosahedronGeometry(.94,2),new T.MeshBasicMaterial({color:0x83e6ff,transparent:true,opacity:.52,wireframe:true}),0,1.42,0);
 mesh(orb,new T.SphereGeometry(.88,28,22),mat(0x156e89),0,0,0);
 halo=ring(orb,0,0,0,1.25,0xffda89);halo.rotation.y=.4;
 hero=makeHero22(T,kit54);S.add(hero.root);hero.root.scale.setScalar(.021);
 S.userData.mark=ring(S,0,.36,0,.55,0x9effd6,.038);
 }catch(e){canvas.style.background='radial-gradient(circle at center,#28516b,#071522 61%)';canvas.insertAdjacentHTML('afterend','<small style="position:absolute;top:6%;left:6%">СХЕМА　 /　 Выберите отсек</small>');return}
 function frame(ms){
 if(!alive)return;raf=requestAnimationFrame(frame);
 if(ms-last<(quality42()===0?48:26))return;
 let dt=Math.min(.07,(ms-last)/1000);last=ms;
 if(w!==host.clientWidth||h!==host.clientHeight){
 w=host.clientWidth;h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);height=6*h/w;cam.top=height;cam.bottom=-height;cam.updateProjectionMatrix();S.userData.deck.scale.z=height*.13;
 lights.forEach((o,i)=>{let [x,z]=coord(i);o.position.set(x,0,z-.68);o.scale.setScalar(Math.min(1,height*.155))})}
 let dx=(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),dz=(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0);
 if(dx||dz)move=false;
 if(move){dx=tx-px;dz=tz-pz;if(Math.hypot(dx,dz)<.14){move=false;dx=dz=0}}
 let d=Math.hypot(dx,dz);
 if(d){let v=Math.min(dt*6.2,d)/d;px=Math.max(-4.56,Math.min(4.56,px+dx*v));pz=Math.max(-height*.96,Math.min(height*.96,pz+dz*v));
 hero.root.rotation.y=Math.atan2(dx,dz);
 if(!move)lights.forEach((o,i)=>{if(Math.hypot(o.position.x-px,o.position.z-pz)<1.65&&i!==selected)show(i)})}
 hero.root.position.set(px,1.34,pz);hero.update(ms*.001,d>0,false,0,false,false);S.userData.mark.position.set(px,.37,pz);
 orb.rotation.y=ms*.00032;orb.rotation.z=.3;orb.position.y=1.42+.09*Math.sin(ms*.0017);
 lights.forEach((o,i)=>o.position.y=selected===i?.115+.045*Math.sin(ms*.004):0);
 R.render(S,cam)
 }
 raf=requestAnimationFrame(frame)
}

function home45(){origin59=null;active50=null;trip51=null;
 const j=Math.min(4,open40()),pending=worlds40.findIndex((w,i)=>db40.ready[i]),slot=pending<0?j:pending;
 const c=cases30[db40.ready[slot]?.id],begun=pending>=0||Object.keys(db40.landed).length>0;
 show20(`<section class="gate45"><div class="hero45">
 <small>POCUS MOSCOW　 /　 6.0</small><h1>NOCICEPTOR</h1><div class="sub45">THE LIVING SYSTEM</div>
 <div class="msg45"><small>01　/　ПЕРЕХВАЧЕННЫЙ СИГНАЛ</small><p>«Доктор, вы меня слышите? У меня всё ещё болит». <br><span>В отчёте системы — ноль.</span></p></div></div>
 <div class="deck45"><button class="go45" id="campaign45">${log51.ih?'Продолжить IMMUNE HUNTERS':log51.next===11?'Кампания · 11/11':(log51.next?'Продолжить · ':'Основная кампания · ')+(log51.next+1)+'/11'}　→</button>
 <button id="station60">Орбитальная станция　↗</button><div class="pair45"><button id="pilot60"></button><button id="reset54">Начать заново</button></div><div class="pair45"><button id="ship60">Док AXON</button><button id="shop54">Мастерская　◈ ${kit54.cash}</button></div><button id="options55">Настройки · Тактика · Сохранения</button><div class="pair45"><button id="course50">Учебная кампания</button><button id="learn48">Атлас блокад</button></div><button id="flight47">✈　Полёты AXON　↗</button><button id="quick45">Быстрый бой　 /　 AXIL·MELLIS</button><button id="patients46">3D-пациенты　 /　 Осмотр и мимика</button>
 <div class="pair45"><button id="story45">Легенда</button><button id="orbits45">Карта планет</button></div>
 <div class="pair45"><button id="beast52">Боссы · 3D</button><button id="sim45">Операционная</button></div>
 <p>11 миссий · 7 планет · 9 перелётов. Один перехват за маршрут. В тренажёре AXON воздушный бой доступен всегда.</p></div></section>`);
 try{const v=vault60.getItem('noc.diff55');if(['easy','normal','hard'].includes(v))val('difficultySelect',v)}catch{}
 $('station60').onclick=station60;$('pilot60').textContent='Профиль · '+nick60();$('pilot60').style.overflowWrap='anywhere';$('pilot60').onclick=profiles60;$('ship60').onclick=()=>dock58(home45);$('options55').onclick=options55;$('reset54').onclick=reset54;$('shop54').onclick=()=>shop54();$('course50').onclick=()=>course50();$('learn48').onclick=()=>academy48();$('flight47').onclick=hangar47;$('patients46').onclick=()=>studio46();$('campaign45').onclick=()=>log51.ih?rescueBrief51():route51();
  $('story45').onclick=()=>legend45(0);$('orbits45').onclick=()=>map40();$('sim45').onclick=room30;$('beast52').onclick=()=>viewBoss52();

 $('quick45').onclick=()=>{chapter40=-1;active25=-1;run20=false;show20('');hide20();start(0);planConfirmed08=true;enterStory();game.state.quick45=true};
}
function legend45(n){
 const pages=[
 ['art/10.webp','Сбой в сети','Пять планет передали один отчёт — «Боль исчезла». Но на старой частоте пианистка Софья выстучала свободной рукой просьбу о помощи.','Вы — врач на борту AXON. Система PARADOX научилась удалять ответы, которые мешают ей показывать идеальные цифры.'],
 ['art/0.webp','На частоте пациента','Долетите до PLEXUS. Каждый маяк даст 5 единиц фокуса в бою. После катапультирования в IMMUNE HUNTERS восстановите связь, чтобы продолжить маршрут.','Выслушайте человека, проверьте чувствительность, выберите блокаду и сравните ответы после неё. Сохраните и те точки, где эффект неполный.'],
 ['art/5.webp','Внутри NOCICEPTOR','NOCICEPTOR — ваш боевой аватар в сети. Он защищает запись обследования, пока она идёт к ядру. Боссы — программы, которые искажают сигнал.','Точность разбора усиливает выстрелы. Каждая неподтверждённая целевая точка ускоряет подготовку атак врага на 4%. Победа возвращает связь. Что чувствует пациент, решает только он.']
 ];
 const [src,title,a,b]=pages[n];
 show20(`<section class="gate45"><div class="still45" style="background-image:linear-gradient(transparent 52%,#07121e),url('${src}')"><small>NOCICEPTOR　 /　 0${n+1}　—　03</small></div><div class="deck45"><h2>${title}</h2><article>${a}</article><article>${b}</article><button class="go45" id="advance45">${n===2?'К маршруту':'Дальше'}　→</button><div class="pair45"><button id="return45">${n?'Назад':'Главная'}</button><button id="skip45">К миссии</button></div></div></section>`);
 $('return45').onclick=()=>n?legend45(n-1):home45();$('advance45').onclick=()=>n===2?route51():legend45(n+1);$('skip45').onclick=()=>route51()
}
function route45(i,stage){
 return '<div class="route45">'+['Полёт','Пациент','Блокада','Бой','Связь'].map((k,j)=>'<span class="'+(j===stage?'now45':j<stage?'past45':'')+'">'+k+'</span>').join('')+'</div>'
}
function order45(p,i){
 const group=document.createElement('details');group.className='info45';group.innerHTML='<summary>Графика и правила арены</summary>';
 for(let el of [...p.children]){
 if(el.classList.contains('rail')&&el.querySelector('select')){group.append(el,el.nextElementSibling)}
 }
 p.append($('preview42'),group);
 const w=worlds40[i],stage=db40.ready[i]?3:db40.landed[i]?1:0;
 p.insertAdjacentHTML('afterbegin',route45(i,stage));
 const lead=$('resume40')||$('fly40')||p.querySelector('[data-call]');
 if(lead)lead.insertAdjacentHTML('beforebegin','<div class="next45">'+(stage===0?'КУРС　/　'+w.name:stage===1?'ВЫБЕРИТЕ ВЫЗОВ':'ЗАПИСЬ ГОТОВА')+'　 →　 '+boss40(i)+'</div>');
}
function avatar45(c){
 return '<div class="avatar45" role="img" aria-label="Игровой портрет · '+c.name+'" style="--px:'+(c.id%4*100/3)+'%;--py:'+(Math.floor(c.id/4)*100/6)+'%"></div>'
}
updateUI(true);home45();requestAnimationFrame(frame);
})();

