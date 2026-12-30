/* V32: actual scene models. Original V31 geometry and interaction rules retained. */
(function(g){
'use strict';
const defs={
'manhole-cover':['manhole cover','井盖','<circle cx="41" cy="41" r="27" fill="#747d7e" stroke="#454e50" stroke-width="4"/><circle cx="41" cy="41" r="22" fill="none" stroke="#a2a8a5" stroke-width="2"/><path d="M23 29h36M22 39h38M23 49h36M32 21v40m10-42v44m10-42v40" stroke="#50595b" stroke-width="2"/>'],
curb:['curb','路缘石（英式拼写 kerb）','<path d="M8 42l48-22 20 14-48 23z" fill="#bcb9af"/><path d="M8 42v16l20 14V57z" fill="#8a8a82"/><path d="M28 57l48-23v17L28 72z" fill="#a5a398"/><path d="M40 27l20 14v17" stroke="#74746c" fill="none"/>'],
'traffic-cone':['traffic cone','交通路锥','<path d="M16 66h50l-4 7H20z" fill="#404c4f"/><path d="M35 10h12l15 56H20z" fill="#f18a48"/><path d="M29 32h24l4 12H25zM23 51h36l3 10H20z" fill="#fff7dd"/>'],
'bus-stop':['bus stop','公共汽车站','<path d="M40 71V25" stroke="#596566" stroke-width="5"/><rect x="18" y="9" width="46" height="26" rx="4" fill="#3d746f"/><rect x="27" y="14" width="28" height="14" rx="2" fill="#e8efd8"/><path d="M31 19h20v6H31z" fill="#3d746f"/><circle cx="33" cy="28" r="3" fill="#3d746f"/><circle cx="49" cy="28" r="3" fill="#3d746f"/><path d="M33 43h15v16H33z" fill="#eee6c9" stroke="#596566"/>'],
bollard:['bollard','隔离柱；防撞柱','<ellipse cx="41" cy="69" rx="22" ry="5" fill="#86928a"/><rect x="30" y="16" width="22" height="52" rx="5" fill="#526464"/><path d="M30 23h22v7H30z" fill="#e7bd68"/><ellipse cx="41" cy="17" rx="11" ry="4" fill="#82908b"/>'],
drain:['drain','排水口','<path d="m10 29 59-9 4 34-59 9z" fill="#6c7473" stroke="#4c5657" stroke-width="3"/><path d="m20 33 3 22m6-24 3 22m6-24 3 22m6-24 3 22m6-24 3 22m6-24 3 22" stroke="#303c3b" stroke-width="4"/>'],
'shopping-basket':['shopping basket','购物篮','<path d="M13 34h56l-8 34H21z" fill="#9b6f54" stroke="#755240" stroke-width="2"/><path d="M23 36l4 26m9-26 1 26m10-26-1 26m12-26-4 26" stroke="#f2e3cb" stroke-width="3"/><path d="M21 32q0-23 20-23t20 23" stroke="#4d6560" stroke-width="5" fill="none"/>'],
trolley:['trolley','购物推车（美式常说 shopping cart）','<path d="M13 15h8l10 42h40" stroke="#546565" stroke-width="5" fill="none"/><path d="M24 25h46l-8 28H30z" fill="#cad6ce" stroke="#607572" stroke-width="2"/><path d="M31 27v23m10-23v23m10-23v23m10-23v23m-34-14h38m-36 8h33" stroke="#607572" stroke-width="1.5"/><circle cx="34" cy="65" r="5" fill="#405353"/><circle cx="62" cy="65" r="5" fill="#405353"/>'],
lid:['lid','盖子；杯盖','<ellipse cx="41" cy="45" rx="29" ry="12" fill="#d3c5ac" stroke="#8b887b" stroke-width="2"/><ellipse cx="41" cy="39" rx="27" ry="11" fill="#e8dcc1"/><ellipse cx="41" cy="35" rx="20" ry="6" fill="#f5ecd7"/><path d="M53 33h10" stroke="#696960" stroke-width="3"/>'],
straw:['straw','吸管','<path d="M25 65l21-44 18-10" stroke="#5e8d82" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M45 20l6-3m-8 8 7-3m-9 8 7-3" stroke="#d8e6d4" stroke-width="2"/>'],
napkin:['napkin','餐巾纸','<path d="m12 57 39-39 20 43-24 11z" fill="#f9f5e4" stroke="#a5aa9c" stroke-width="2"/><path d="m12 57 35-9 24 13M47 48l4-30" stroke="#bfc5b8" stroke-width="2" fill="none"/>'],
tray:['tray','托盘','<path d="M8 30h66l-4 30H12z" fill="#9d7757" stroke="#6d5747" stroke-width="3"/><rect x="15" y="35" width="52" height="18" rx="3" fill="#c8ab84"/><path d="M10 42h7m48 0h7" stroke="#f4e4c7" stroke-width="3"/>'],
fountain:['fountain','喷泉','<ellipse cx="41" cy="64" rx="34" ry="9" fill="#a3a296"/><ellipse cx="41" cy="60" rx="32" ry="9" fill="#6ca4b0"/><path d="M36 60V44l-13-4v-7h36v7l-13 4v16z" fill="#a6a59b"/><ellipse cx="41" cy="33" rx="19" ry="5" fill="#78b3bf"/><path d="M41 31q-8-21-21-9m21 9q8-21 21-9M41 31V12" fill="none" stroke="#7db8ca" stroke-width="3"/>'],
hedge:['hedge','树篱','<rect x="8" y="31" width="66" height="32" rx="8" fill="#52774d"/><path d="M8 36q12-23 23-8 12-20 24-4 12-7 19 12v10H8z" fill="#779a5f"/><path d="M16 55h52" stroke="#385944" stroke-width="3"/>'],
swing:['swing','秋千','<path d="M14 69L28 13m40 56L54 13M28 13h26" stroke="#896e54" stroke-width="5" fill="none"/><path d="M34 16v36m14-36v36" stroke="#52615c" stroke-width="2"/><rect x="29" y="51" width="24" height="7" rx="2" fill="#c99c64"/>'],
'picnic-table':['picnic table','野餐桌','<path d="M14 42h54v8H14z" fill="#bd8a58"/><path d="m22 70 30-20m8 20L30 50" stroke="#87664c" stroke-width="5"/><path d="M7 58h68v7H7z" fill="#a8784f"/><path d="m12 31 14-9h43l-1 20H14z" fill="#d0a071"/>']
};
function build(api,map,spots={}){
 const {shape,block,label}=api; let count=0;
 const put=(id,x,y,z,r,fn)=>{g.LTVocab31.exact(id,x,y,z,r,()=>fn((a,b,c,w,h,d,color,kind='box',rot=0,tilt=0)=>shape(x+a,y+b,z+c,w,h,d,color,kind,rot,tilt)));count++;};
 const dark='#455157',metal='#879397',stone='#aaa99d',white='#efeadd',red='#da7240',wood='#9e7350',green='#507649',leaf='#719754',blue='#5598b5';
 function cover(x,y,z){put('manhole-cover',x,y,z,2.45,p=>{p(0,0,0,.43,.035,.43,dark,'tube');p(0,.026,0,.39,.025,.39,metal,'tube');for(let a=-2;a<=2;a++){p(a*.12,.046,0,.024,.017,.60,dark);p(0,.046,a*.12,.60,.017,.024,dark)}})}
 function curb(x,y,z,angle=0){put('curb',x,y,z,2.6,p=>{for(let a=-1;a<=1;a++){let k=.49*a;p(angle?k:0,0,angle?0:k,angle?.47:.28,.13,angle?.28:.47,stone);p(angle?k:0,.073,angle?0:k,angle?.47:.26,.028,angle?.26:.47,white)}})}
 function drain(x,y,z,angle=0){put('drain',x,y,z,2.45,p=>{p(0,0,0,angle?.52:.34,.04,angle?.34:.52,dark);for(let a=-3;a<=3;a++)p(angle?0:a*.043,.031,angle?a*.043:0,angle?.47:.018,.025,angle?.018:.47,metal);p(0,.032,0,angle?.52:.07,.02,angle?.07:.52,metal)})}
 function cone(x,y,z){put('traffic-cone',x,y,z,2.45,p=>{p(0,.035,0,.44,.07,.44,dark);p(0,.285,0,.2,.49,.2,red,'cone');p(0,.31,0,.145,.075,.145,white,'tube');p(0,.42,0,.095,.055,.095,white,'tube')});block(x,z,.25,.25)}
 function bollard(x,y,z){put('bollard',x,y,z,2.5,p=>{p(0,.045,0,.23,.09,.23,stone,'tube');p(0,.48,0,.105,.87,.105,dark,'tube');p(0,.82,0,.109,.075,.109,'#e4bb59','tube');p(0,.92,0,.11,.09,.11,metal,'ball')});block(x,z,.18,.18)}
 function bus(x,y,z,side=1){put('bus-stop',x,y,z,2.65,p=>{p(0,.035,0,.22,.07,.22,stone,'tube');p(0,1.3,0,.055,2.6,.055,dark,'tube');p(0,2.48,0,.62,.46,.13,'#256e70');p(0,1.45,0,.29,.47,.085,white);for(let a=-2;a<=2;a++)p(0,1.45+a*.075,side*.049,.23,.012,.013,metal);p(0,2.48,side*.073,.35,.22,.018,white);p(0,2.49,side*.086,.27,.115,.018,blue);for(let a of[-1,1])p(a*.10,2.37,side*.085,.075,.075,.019,dark,'ball')});block(x,z,.18,.18)}
 function basket(x,y,z){put('shopping-basket',x,y,z,2.05,p=>{p(0,.055,0,.48,.10,.32,green);for(let s of[-1,1]){p(s*.24,.22,0,.045,.33,.34,green);p(0,.22,s*.17,.49,.045,.035,green);p(0,.37,s*.17,.5,.035,.04,green);for(let j=-2;j<=2;j++)p(j*.095,.23,s*.17,.027,.27,.032,green);p(s*.24,.38,0,.04,.04,.34,green);p(s*.21,.51,0,.028,.25,.028,dark)}p(0,.64,0,.45,.035,.035,dark)});if(y<.2)block(x,z,.29,.22)}
 function trolley(x,y,z){put('trolley',x,y,z,2.65,p=>{for(let s of[-1,1]){p(s*.27,.19,0,.038,.035,.78,metal);p(s*.27,.42,-.30,.035,.54,.035,metal);p(s*.27,.73,0,.033,.03,.79,metal);p(s*.27,1.02,0,.035,.04,.82,metal);for(let j=-4;j<=4;j++)p(s*.27,.88,j*.087,.022,.27,.022,metal);for(let j of[-1,1]){p(s*.27,.10,j*.31,.15,.15,.075,dark,'ball');p(s*.27,.19,j*.31,.04,.17,.04,metal)}}for(let s of[-1,1]){p(0,.75,s*.39,.54,.03,.035,metal);p(0,1.02,s*.41,.57,.04,.04,metal);for(let j=-3;j<=3;j++)p(j*.08,.88,s*.39,.02,.25,.025,metal)}for(let j=-3;j<=3;j++)p(j*.08,.75,0,.023,.025,.78,metal);p(0,1.13,-.52,.60,.065,.07,green);for(let s of[-1,1])p(s*.27,1.07,-.45,.037,.18,.037,metal)});block(x,z,.38,.64)}
 function lid(x,y,z){put('lid',x,y,z,1.95,p=>{p(0,.013,0,.105,.025,.105,white,'tube');p(0,.033,0,.091,.019,.091,white,'tube');p(.051,.044,0,.045,.008,.019,dark)})}
 function straw(x,y,z){put('straw',x,y,z,1.95,p=>{p(0,.018,0,.024,.024,.28,'#d89560');p(0,.020,.11,.029,.028,.045,white)})}
 function napkin(x,y,z){put('napkin',x,y,z,1.95,p=>{p(0,.012,0,.24,.022,.25,white);p(0,.026,-.035,.22,.012,.175,'#f7f2de');p(0,.034,-.086,.22,.005,.014,'#c9c6ae')})}
 function tray(x,y,z){put('tray',x,y,z,2.05,p=>{p(0,.022,0,.49,.046,.35,wood);for(let s of[-1,1]){p(s*.24,.055,0,.035,.05,.35,dark);p(0,.055,s*.17,.49,.05,.035,dark)}})}
 function fountain(x,y,z){put('fountain',x,y,z,3.05,p=>{p(0,.10,0,1.15,.20,1.15,stone,'tube');p(0,.22,0,1.05,.10,1.05,blue,'tube');for(let a=0;a<16;a++){const c=Math.cos(a*Math.PI/8),s=Math.sin(a*Math.PI/8);p(c*1.01,.29,s*1.01,.29,.26,.29,stone,'ball')}p(0,.55,0,.21,.64,.21,stone,'tube');p(0,.90,0,.59,.16,.59,stone,'tube');p(0,1.00,0,.51,.035,.51,blue,'tube');p(0,1.16,0,.10,.29,.10,stone,'tube');p(0,1.42,0,.038,.47,.038,'#8bc6d7','tube');for(let a=0;a<8;a++){let c=Math.cos(a*Math.PI/4),s=Math.sin(a*Math.PI/4);for(let j=1;j<6;j++)p(c*j*.085,1.47+Math.sin(j*Math.PI/6)*.12-j*.065,s*j*.085,.045,.065,.045,'#9bd0db','ball')}});block(x,z,1.2,1.2)}
 function hedge(x,y,z){put('hedge',x,y,z,2.9,p=>{p(0,.39,0,1.8,.75,.61,green);for(let a=-3;a<=3;a++)p(a*.25,.63,0,.36,.34,.37,a%2?green:leaf,'ball');for(let a=-3;a<=3;a++)for(let s of[-1,1])p(a*.25,.36,s*.22,.28,.34,.23,a%2?leaf:green,'ball')});block(x,z,.96,.38)}
 function swing(x,y,z){put('swing',x,y,z,3.2,p=>{for(let s of[-1,1]){for(let t of[-1,1])p(s*.93,1.03,t*.37,.105,2.2,.105,wood,'box',Math.PI/2,t*.31);p(s*.93,2.14,0,.19,.16,.18,wood)}p(0,2.15,0,2.15,.13,.14,wood);for(let s of[-1,1])p(s*.33,1.28,0,.027,1.64,.027,metal,'tube');p(0,.45,0,.79,.09,.27,wood);});block(x,z,1.15,.68)}
 function picnic(x,y,z){put('picnic-table',x,y,z,3.1,p=>{p(0,.78,0,1.63,.10,.78,wood);for(let a=-2;a<=2;a++)p(0,.84,a*.15,1.64,.025,.13,'#b58b62');for(let s of[-1,1]){p(0,.45,s*.66,1.66,.1,.33,wood);for(let a of[-1,1]){p(a*.58,.38,s*.23,.095,.81,.095,wood,'box',Math.PI/2,s*.42);p(a*.58,.25,0,.10,.11,1.55,wood)}}});block(x,z,.88,.86)}
 function cafe(x,z,y){lid(x,y,z-.46);straw(x,y,z-.13);napkin(x,y,z+.19);tray(x,y,z+.64)}
 if(map==='grove'){
  for(let x of[-18,18,52])cover(x,-.024,5);curb(-17,.075,-11.5,1);drain(-21,.01,-11.05,1);cone(-17,0,-9.8);bollard(15,.02,11.8);bus(-16,.02,-13.2,-1);
  // Cafe and market are built from the real generated place records.
  const c=spots.places.find(p=>p.id===0),m=spots.places.find(p=>p.id===10);
  if(c){const z=c.z+Math.sign(c.z)*6.54,y=1.244;lid(c.x-2.92,y,z);straw(c.x-2.39,y,z);napkin(c.x-1.83,y,z);tray(c.x-1.16,y,z)}
  if(m){basket(m.x+3.0,1.245,m.z+Math.sign(m.z)*6.55);trolley(m.x-2.75,.05,m.z-Math.sign(m.z)*1.2)}
  // Public pedestrian strip between shop blocks; no doors or NPC spawn blocked.
  fountain(7,.02,15);hedge(-7,.02,15);swing(7,.02,-15);picnic(-7,.02,-15);
 }else{
  const syd=map==='sydney',edge=syd?3.62:4.82;
  cover(syd?2.6:3.05,.052,2);cover(syd?-2.5:-3.2,.052,28);
  curb(edge,.089,4);drain(edge-.38,.058,6.2);cone(-edge-.68,.04,-5.4);
  bollard(edge+.65,.055,14.4);bus(-edge-1.25,.055,21.25,-1);
  if(syd){cafe(-14.64,10.2,1.17);basket(-9.7,.10,-13.0);trolley(-9.5,.035,-7.6);
   fountain(24,.075,74.8);hedge(24.4,.075,81.9);swing(27.8,.075,76.8);picnic(17.7,.075,80.4);
  }else{
   const c=spots.shops.find(p=>[3,5,1].includes(p.type));
   if(c)cafe(c.side*(c.front+4.45),c.z-.45,1.195);
   // Sidewalk seating additions on the city pedestrian pavement, not its carriageway.
   fountain(10.4,.036,-3.8);hedge(-11.4,.036,-17.5);picnic(10.7,.036,28.9);
  }
 }
 return count;
}
function install(){const w={},a={};for(const [id,v] of Object.entries(defs)){w[id]=[v[0],v[1],id];a[id]=v[2]}g.LTVocab31.extend(w,a)}
g.LTVocab32={defs,build};install();
})(globalThis);
