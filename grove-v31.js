(async()=>{LTVocab31.init("grove");
const $=id=>document.getElementById(id),scene=new Zo,cam=new Vt(62,1,.08,620),renderer=new Qc({canvas:$('view'),antialias:true}),pi=Math.PI
scene.background=new Fe('#b5dcf3');scene.fog=new Dr('#d0e2ed',.005)
const sun=new Ws(0xffefd6,2.17);sun.position.set(-40,85,52);scene.add(sun,new ba(0xfffaff,0xb6a296,1.83))
renderer.shadowMap.enabled=true;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-66,right:66,top:66,bottom:-66,near:1,far:230});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.035
function size(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.45,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)}size();onresize=size
let seed=32;const rand=()=> (seed=seed*16807%2147483647)/2147483647
const box=new Gn,ball=new Gr(1,7,5),tube=new us(1,1,1,12),groups=new Map,tmp=new nn,walls=[],places=[],people=[]
function shape(x,y,z,w,h,d,c,g=box,rot=0,tilt=0){
 let key=g.id+c,group=groups.get(key)
 if(!group)groups.set(key,group={g,c,m:[]})
 tmp.position.set(x,y,z);tmp.rotation.set(0,rot,tilt);tmp.scale.set(w,h,d);tmp.updateMatrix();group.m.push(tmp.matrix.clone());LTVocab31.capture(x,y,z,w,h,d,g,tmp.matrix.clone())
}
function solid(x,y,z,w,h,d,c){shape(x,y,z,w,h,d,c);walls.push([x,z,w/2,d/2])}
function sign(x,y,z,w,h,text,bg,fg='#fff9e3',side=1){
 const b=document.createElement('canvas');b.width=1024;b.height=Math.round(1024*h/w)
 let a=b.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,b.width,b.height);a.fillStyle=fg;a.textAlign='center';a.textBaseline='middle';a.font='bold '+Math.floor(b.height*.64)+'px Georgia';a.fillText(text,512,b.height*.5,970)
 const tex=new na(b);tex.colorSpace='srgb';tex.anisotropy=4
 const m=new at(new Hi(w,h),new zt({map:tex}));m.position.set(x,y,z);m.rotation.y=side<0?pi:0;scene.add(m)
}
const ivory='#ebe3d0',coal='#364655',glass='#43687b',sage='#27695d',brick='#a85841',gold='#efb548',white='#fff9ee',road='#646d77'
shape(0,-.35,0,420,.56,340,road)
for(let s of [-1,1]){
 for(let [x,w] of [[-77,134],[78,136]]){
 shape(x,-.08,49*s,w,.16,75,ivory)
 for(let i=0;i<6;i++)shape(x,.005,(11.6+i*1.1)*s,w,.01,.029,'#adaba5')
 for(let l=x-w/2;l<x+w/2;l+=2)shape(l,.006,14.5*s,.025,.012,6,'#adaba5')
 shape(x,.005,11.55*s,w,.09,.25,'#f3ece2')
 shape(x,-.04,10.8*s,w,.035,.12,white)
 for(let l=x-w/2;l<x+w/2-2;l+=5)for(let j of [4.7,7.9])shape(l+1,-.04,j*s,2,.03,.1,white)
 }
 for(let i=0;i<12;i++){shape(13*s,-.04,i*1.72-9.5,3,.035,.77,white);shape(i*1.52-8.4,-.04,14*s,.7,.03,2.6,white)}
 for(let i=0;i<5;i++){
 let x=s*(26+i*26);shape(x,.03,0,22,.19,2.5,ivory);shape(x,.14,0,21.5,.08,2.1,'#a6af73')
 for(let k=-8;k<=8;k+=2)LTVocab31.register("planter",x+k,.35,0),shape(x+k,.37,0,.89,.32,.61,'#738b48',ball)
 }
 for(let z=-81;z<84;z+=5)if(Math.abs(z)>16)shape(4*s,-.035,z,.11,.02,2,white)
}
function tree(x,z,purple){LTVocab31.register("tree",x,1.7,z,2.55);
 let color=purple?['#a083c5','#c4a1db','#8469b0']:['#668749','#86a858','#456d49']
 solid(x,1.85,z,.32,3.7,.32,'#735443')
 for(let k=0;k<6;k++)shape(x+Math.sin(k)*.65,3.6,z+Math.cos(k)*.62,.083,2.35,.08,'#715540',tube, k,.68)
 for(let k=0;k<39;k++){let a=rand()*6.28,r=rand()*2.5;shape(x+r*Math.cos(a),5.9-r*.6+rand()*1.5,z+r*Math.sin(a),.74+rand()*.7,.73+rand()*.66,.93,color[k%3],ball,a)}
}
function lamp(x,z,s){LTVocab31.register("street-lamp",x,1.6,z,2.55);
 walls.push([x,z,.09,.09]);shape(x,3.1,z,.08,6.2,.08,coal,tube);shape(x,6.22,z-s,.11,.11,2.1,coal);shape(x,6.16,z-s*2,.45,.15,.94,white)
}
function car(x,z,c,taxi=false){LTVocab31.register(taxi?"taxi":"car",x,1,z,3.1);
 shape(x,.54,z,4.35,.8,1.86,c);shape(x,1.16,z,2.58,.65,1.73,coal);shape(x,1.52,z,2.66,.13,1.82,c)
 for(let s of [-1,1]){shape(x+.2,1.23,z+s*.87,.13,.59,.066,c);for(let f of [-1,1]){
 shape(x+f*1.4,.36,z+s*.91,.36,.36,.15,'#212932',ball);shape(x+f*1.4,.36,z+s*1.01,.2,.2,.07,'#a7abae',ball)
 shape(x+f*2.18,.6,z+s*.59,.04,.24,.44,f>0?white:'#e04738')}}
 if(taxi){shape(x,1.74,z,.94,.33,.45,gold);sign(x,1.74,z-.235,.92,.32,'TAXI',gold,coal,-1)}
 walls.push([x,z,2.2,.96])
}
for(let sx of [-1,1])for(let sz of [-1,1]){
 let x=sx*10.5,z=sz*12.5;LTVocab31.register("traffic-light",x,1.8,z,2.7);shape(x,2,z,.075,4,.075,coal,tube);shape(x,3.9,z,.54,1.48,.5,coal)
 for(let n=0;n<3;n++)shape(x,4.36-.46*n,z-sz*.26,.17,.17,.08,[sx===1?'#fa573f':'#703124','#76602c',sx===1?'#22554a':'#65f897'][n],ball)
 for(let j=0;j<8;j++){let xx=sx*(18+j*15);tree(xx,sz*12.4,j%3!==1);if(j%2===0)lamp(xx+sx*4,sz*12.1,sz)
 if(j%2===1)car(xx,sz*9.45,[white,brick,'#638893',coal][(j+sx+2)%4])
 }
 for(let j=0;j<5;j++)tree(sx*11,sz*(24+j*11),false)
}
const scripts=[
['June & Co.','Ivy · 咖啡师','What can I get you?','A flat white, please.|Could I get a latte?|Just a black coffee, thanks.','white|latte|coffee','Is that for here or to go?','For here, thanks.|To go, please.|I’ll have it here.','here|go|takeaway','I’ll have that ready in a minute.'],
['Petal Studio','Lily · 花艺师','Who are the flowers for?','They’re for my mum.|A friend is graduating.|It’s my sister’s birthday.','mum|mom|friend|sister|birthday','What’s your budget?','Around thirty dollars.|Under fifty, please.|I can spend twenty.','thirty|fifty|twenty|20|30|50','I can wrap a bouquet within that budget.'],
['North Dental','Dr Ellis · 牙医','What brings you in today?','My tooth hurts.|I need a checkup.|I’ve chipped a tooth.','tooth|checkup|check up|hurts','When was your last visit?','About a year ago.|Last month.|This is my first visit.','year|month|first','Let’s take a closer look.'],
['Laneway Books','Sam · 书店店员','What do you like to read?','I like mystery novels.|I’m looking for a travel guide.|I love poetry.','mystery|travel|poetry','Would you like a paperback or a hardback?','A paperback, please.|I prefer hardbacks.|Either is fine.','paperback|hardback|either','Let me check what we have in stock.'],
['Metro Optics','Noah · 眼镜店员','What kind of frames do you prefer?','Round ones, please.|Something square.|I prefer thin frames.','round|square|thin','How do these feel?','A little tight.|They fit perfectly.|They feel loose.','tight|fit|loose','Let’s check the fit in the mirror.'],
['Rice & Sea','Mei · 寿司店员','Which rolls would you like?','Two salmon rolls.|An avocado roll, please.|Do you have tuna rolls?','salmon|avocado|tuna','Would you like any extras?','Some soy sauce, please.|Just ginger.|No extras, thanks.','soy|ginger|no','I’ll pack your order now.'],
['Parcel House','Ali · 邮局职员','Where is your parcel going?','It’s going to Perth.|To London, please.|I’m sending it to Sydney.','perth|london|sydney','How soon does it need to arrive?','By Friday, please.|Next week is fine.|There’s no rush.','friday|week|rush','Here are the delivery options.'],
['Oak Hotel','Grace · 前台','How can I help you today?','I’d like to check in.|I need a room.|Can I make a booking?','check in|room|booking','How many nights are you staying?','Just one night.|Two nights, please.|We’re staying for three.','one|two|three|1|2|3','Let me check our rooms for those dates.'],
['Daily Loaf','Ben · 烘焙师','What would you like today?','A loaf of sourdough.|Two croissants, please.|A muffin, thanks.','loaf|sourdough|croissant|muffin','Would you like a bag?','Yes, please.|No, thanks.|I brought my own.','yes|no|own','Here you go!'],
['Cycle Works','Max · 修车师','What’s wrong with the bike?','I have a flat tyre.|The brakes squeak.|The chain came off.','flat|brake|chain','When can you collect it?','After work.|Tomorrow morning.|Around four.','work|tomorrow|four|4','I’ll have it ready by then.'],
['Market Hall','Rose · 果蔬店员','Which fruit would you like?','Some apples, please.|A bunch of bananas.|I’d like some pears.','apple|banana|pear','How much do you need?','Half a kilo.|A kilo, please.|Just a few.','half|kilo|few','I’ll weigh that for you.'],
['Studio Nine','Tom · 理发师','What are we doing today?','Just a trim.|I’d like a haircut.|Shorter on the sides.','trim|haircut|short','How much should I take off the top?','Just a little.|About an inch.|Leave it as it is.','little|inch|leave','I’ll show you the length before I cut.'],
['Taxi','Jay · 出租车司机','Where are you headed?','To the airport, please.|Take me to the station.|The hotel, please.','airport|station|hotel','Which route would you prefer?','The quickest way.|Avoid toll roads, please.|The scenic route.','quick|toll|scenic','All right, buckle up!'],
['Bench','Anna · 长椅上的居民','Would you like to sit down?','Is this seat free?|Yes, thanks.|I’d love to.','seat|yes|love','What brings you to town?','I’m here for work.|Just visiting.|I study here.','work|visit|study','I hope you enjoy your time here.'],
['Walk','Leo · 散步的邻居','Are you new around here?','Yes, I just moved in.|I’m visiting a friend.|No, I live nearby.','yes|friend|no|live','What do you enjoy doing on weekends?','I go hiking.|I play tennis.|I like reading.','hik|tennis|read','That sounds like a lovely weekend.']]
const models=[1,4,8,3,7,2,9,0,6,11,5,10,9,3,7]
function person(id,x,z,side){people.push({id,x,z,side,start:x,stage:0})}
function tower(x,z,w,d,h,c,s){
 shape(x,h/2+4.4,z,w,h,d,c)
 let floors=Math.floor(h/3.3)
 for(let j=0;j<floors;j++){
 let y=6.12+j*3.3
 for(let f of [-1,1]){
 shape(x,y,z+f*d*.501,w-.65,2.2,.11,j%4===2?'#51738b':glass)
 shape(x,y+.98,z+f*d*.508,w,.16,.21,ivory)
 shape(x+f*w*.501,y,z,.12,2.18,d-.6,glass)}
 }
 for(let n=-w/2+.32;n<w/2;n+=2.3)shape(x+n,h/2+4.4,z-s*(d/2+.11),.18,h,.34,ivory)
 for(let n=-d/2;n<d/2;n+=2.65)for(let f of [-1,1])shape(x+f*w/2,h/2+4.4,z+n,.34,h,.21,c)
 let roof=Math.abs(x+z)%7
 shape(x,h+4.5,z,w+.3,.38,d+.25,roof<2?'#90a8ba':roof<4?'#beb9ae':ivory)
 if(roof===0||h<10){
 for(let k of [-1,1])shape(x+k*w*.25,h+5.48,z,w*.52,.28,d+.3,h<10?'#ae5942':'#809fb3',box,0,-.17*k)
 shape(x-w*.32,h+6,z+4,1.4,4,1.4,brick)
 return
 }
 for(let k=0;k<4;k++){shape(x+w*.24,5+h,z-3+k*2.3,5,.75,1.85,'#c4c7bf');shape(x+w*.24,5.4+h,z-3+k*2.3,.65,.09,.65,coal,tube)}
 for(let k=0;k<(roof>4?5:2);k++)shape(x-w*.21,4.77+h,z-5+k*2.25,w*.39,.15,2,'#2c4b62')
}
const closed=['Muse','Union House','City Press','The Arcade','Aster','Gallery 45','Mason & Hill','East House']
let shop=0,empty=0
for(let s of [-1,1])for(let dir of [-1,1])for(let j=0;j<5;j++){
 let x=dir*(25+j*21),z=s*17,open=[0,1,3].includes(j),id=open?shop++:-1,name=open?scripts[id][0]:closed[empty++],c=[sage,'#883e4b','#356684','#955534',coal,'#23777a'][open?id%6:4],h=[7,14,8,24,37,10,8,33,7,12,27,8,19,10,36,8,17,12,30,7][places.length]
 places.push({x,z,id,name})
 tower(x,z+9*s,20.9,18,h,[ivory,'#cd9278','#d8c9ac','#92a9b7'][places.length%4],s)
 solid(x,2,z+17.8*s,21,4.6,.4,c)
 for(let f of [-1,1]){
 solid(x+f*10.24,2.15,z+9*s,.5,4.4,18,ivory)
 solid(x+f*5.92,1.54,z,8.39,3.12,.24,open?'#678591':coal)
 shape(x+f*5.92,.38,z-s*.19,8.45,.76,.26,c)
 for(let k=0;k<5;k++)shape(x+f*(1.76+k*2.06),1.9,z-s*.22,.11,2.52,.24,ivory)
 shape(x+f*5.9,.84,z-s*.31,8.3,.1,.58,ivory)
 for(let k=0;k<11;k++)shape(x+f*(2.14+k*.72),1.13,z-s*.38,.42,.23+rand()*.34,.23,[gold,brick,ivory,sage][k%4],id===1||id===10?ball:box)
 }
 sign(x,3.96,z-s*.37,14,.96,name,c,white,-s)
 shape(x,3.88,z,21,1.14,.57,c)
 for(let k=0;k<28;k++)shape(x-10.125+k*.75,3.2,z-s*.85,.75,.19,1.85,k%2?c:ivory)
 if(!open){solid(x,1.5,z,3.6,3,.31,c);continue}
 shape(x,.021,z+9*s,20.1,.04,17.7,'#caa786')
 for(let k=0;k<18;k++)shape(x,.045,z+s*(k+.4),20,.01,.024,'#94795e')
 solid(x,.56,z+s*7,7,1.13,1.25,c);shape(x,1.18,z+s*7,7.3,.12,1.49,ivory)
 sign(x,2.95,z+s*11,6,.87,['ORDER HERE','FRESH FLOWERS','RECEPTION','NEW FICTION','TRY ON','PICK UP','EXPRESS POST','CHECK IN','FRESH TODAY','REPAIRS','LOCAL FRUIT','HAIRCUTS'][id],c,white,-s)
 for(let f of [-1,1]){
 for(let k=0;k<4;k++){
 shape(x+6*f,.46+k*.69,z+s*10,4,.085,1,ivory)
 for(let a=0;a<9;a++)shape(x+6*f-1.7+a*.42,.75+k*.69,z+s*10,.36,.24+rand()*.3,.57,[gold,brick,white,sage][(a+k)%4],id%3===1?ball:box)
 }
 for(let a=0;a<3;a++){let xx=x+f*(4.4+a*1.6)
 shape(xx,3.9,z+s*4,.036,1,.036,coal,tube);shape(xx,3.34,z+s*4,.32,.27,.32,gold,ball)
 shape(xx,.45,z+s*3,.38,.8,.38,c,tube);shape(xx,.9,z+s*3,.49,.13,.49,ivory,tube)}
 }
 for(let j=-2;j<=2;j++){
 let xx=x+j*1.23;if(id===1)LTVocab31.register("bouquet",xx,1.5,z+s*7);if(id===3)LTVocab31.register("books",xx,1.36,z+s*7);if(id===6)LTVocab31.register("parcel",xx,1.36,z+s*7);
 if(id===0||id===8){shape(xx,1.33,z+s*7,.15,.26,.15,white,tube);shape(xx,1.473,z+s*7,.13,.015,.13,'#613f2b',tube)}
 if(id===1||id===10){shape(xx,1.38,z+s*7,.24,.44,.24,brick,tube);for(let f=-2;f<=2;f++)shape(xx+.12*f,1.74-.04*Math.abs(f),z+7*s,.14,.17,.16,[gold,'#d67884',white][(f+2)%3],ball)}
 if(id===3||id===6)shape(xx,1.34,z+s*7,.87,.26,.65,j%2?gold:brick)
 }
 if(id===2){shape(x+2,1.57,z+s*7,.22,.66,.1,sage);shape(x+2,1.57,z+s*7,.66,.22,.1,sage)}
 person(id,x,z+s*5.8,s)
}
for(let s of [-1,1])for(let j=-6;j<=6;j++)if(j){
 let x=j*22,h=5+Math.floor(rand()*12)*3;tower(x,s*57,19,26,h,j%2?ivory:brick,s);shape(x,2.25,s*57,19,4.5,26,coal)
 for(let k=0;k<3;k++){let xx=x-7+k*7;shape(xx,4,s*82,6.8,8,15,brick);shape(xx,8,s*82,3.5,2.6,7.5,'#ba694e',tube)}
}
for(let f of [-1,1])for(let j=-4;j<=4;j++){shape(f*158,13,j*20,19,26,20,coal);tower(f*158,j*20,20,20,28,glass,1)}
car(25,-9.4,gold,true);person(12,25,-7.7,-1)
LTVocab31.register("bench",-29,.58,-13,2.5);solid(-29,.46,-13,3,.14,.7,'#945937');shape(-29,.94,-13.32,3,.65,.1,'#945937')
for(let i of [-1,1])shape(-29+i,.23,-13,.13,.46,.63,coal)
person(13,-29,-12.87,-1);person(14,34,14.1,1)
// A continuous, visible perimeter and collidable street furniture mark the playable area.
for(let side of [-1,1]){solid(side*119,0.55,0,.24,1.1,84,'#546d62');solid(0,.55,side*42,238,1.1,.24,'#546d62');for(let z=-40;z<=40;z+=5)shape(side*119,1,z,.45,2,.45,'#e8dec6');for(let x=-115;x<=115;x+=5)shape(x,1,side*42,.45,2,.45,'#e8dec6');for(let i=0;i<5;i++)walls.push([side*(26+i*26),0,11,1.25])}
/* V32 real geometry, instanced with original groups. */
{const gs={box,tube,cone:new us(0,1,1,16),ball};LTVocab32.build({shape:(x,y,z,w,h,d,color,kind,rot,tilt)=>shape(x,y,z,w,h,d,color,gs[kind]||box,rot,tilt),block:(x,z,w,d)=>walls.push([x,z,w,d])},'grove',{places})}
for(let {g,c,m} of groups.values()){
 const inst=new ks(g,new yi({color:c,roughness:.81}),m.length)
 m.forEach((v,i)=>inst.setMatrixAt(i,v));inst.castShadow=true;inst.receiveShadow=true;scene.add(inst)
}
let ltv31Overlay=null,ltv31Material=null;LTVocab31.bindHighlight(parts=>{if(ltv31Overlay){scene.remove(ltv31Overlay);ltv31Material.dispose();ltv31Overlay=null}if(!parts.length)return;ltv31Overlay=new nn;ltv31Material=new zt({color:"#fff06a",transparent:true,opacity:.47,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3});for(const p of parts){let m=new at(p.geometry,ltv31Material);m.matrixAutoUpdate=false;m.matrix.copy(p.matrix);m.renderOrder=2;ltv31Overlay.add(m)}scene.add(ltv31Overlay)});let player={x:-25,z:-10.6,side:-1},keys={},yaw=0,pitch=.035,active=null,nearest,top=false,mute=false,step=0,option=0,rec,done=new Set(JSON.parse(localStorage.groveDone||'[]'))
const loaded=new Map,loader=new th
async function dress(p,id){
 if(!loaded.has(id))loaded.set(id,loader.loadAsync('residents/'+id+'.glb').then(g=>uM(g,id)))
 let g=await loaded.get(id)
 p.body=Lf(g.scene);scene.add(p.body);p.body.scale.multiplyScalar(.95)
 p.mix=new Xs(p.body);[p.idle,p.walk]=['Idle_Neutral','Walk'].map(n=>p.mix.clipAction(g.animations.find(a=>a.name===n)).play())
 p.walk.weight=0;p.body.rotation.y=p.side>0?pi:0
 p.body.traverse(m=>{if(m.isMesh)m.castShadow=true})
}
player.side=1;dress(player,10);people.forEach(p=>dress(p,models[p.id]))
const updateScore=()=>$('score').textContent=done.size+' / 15'
updateScore()
function speak(){
 LT29.stop()
 if(!mute&&active){if(step===2&&active.id>=13){let id=models[active.id];if(LT30.prebuilt)LT29.say('bye'+id);else{let u=new SpeechSynthesisUtterance(LT30.farewells[id]);u.lang='en-AU';window.speechSynthesis?.speak(u)}}else LT29.say('g'+active.id+'-'+step)}
}
LT29.wheel(()=>!!active&&step<2,()=>$('prev').click(),()=>$('next').click())
function renderTalk(read=true){
 let r=scripts[active.id];$('person').textContent=r[1];$('phrase').textContent=step===2&&active.id>=13?LT30.farewells[models[active.id]]:r[2+3*step]
 $('guidebox').hidden=step===2;$('guidebox').style.display=step===2?'none':'flex'
 if(step<2){$('sample').textContent=r[3+3*step].split('|')[option];$('idx').textContent='滚轮 '+(option+1)+'/3'}
 for(let k of ['entry','send','speak'])$(k).hidden=step===2
 if(read)speak()
}
function chat(p){LTVocab31.hide();LTVocab31.stop();
 let recent=p.id<12&&p.last&&performance.now()-p.last<3500;close(recent);active=p;keys={};document.exitPointerLock?.();$('panel').hidden=false;$('tip').hidden=true;step=option=0;$('entry').value='';$('status').textContent='';renderTalk(!recent)
}
function close(keep=false){if(keep!==true)LT29.stop();$("speak").disabled=false;$("speak").textContent="开口说 · V";active=null;rec?.abort();rec=null;window.speechSynthesis?.cancel();$('panel').hidden=true;$('tip').hidden=false}
function answer(v){
 if(!active||step===2)return
 let r=scripts[active.id],value=dd(v)
 if(!r[4+3*step].split('|').some(k=>value.includes(k))){$('status').textContent='试试引导里的关键词，再说一次';return}
 step++;option=0;$('entry').value='';$('status').textContent='✓ '+v
 if(step===2){done.add(active.id);localStorage.groveDone=JSON.stringify([...done]);updateScore()}
 renderTalk()
}
$('speak').onclick=()=>{
 if(rec){rec.stop();return} if(!active||step===2)return;
 LT29.stop();let person=active,btn=$('speak'),status=$('status'),SR=window.LingoSpeech;
 if(!SR){status.textContent='此浏览器不支持语音识别，可输入英文或换用支持的浏览器。';$('entry').focus();return}
 let cap=new SR(),finals=[],failed=false,timer;rec=cap;cap.lang='en-AU';cap.interimResults=true;cap.maxAlternatives=5;cap.continuous=false;btn.textContent='说完点此结束';status.textContent='请开口说英语…';
 cap.onresult=e=>{if(rec!==cap)return;for(let i=e.resultIndex;i<e.results.length;i++){let row=e.results[i];if(row.isFinal)finals.push(...Array.from(row).map(v=>v.transcript));else status.textContent='正在识别：'+row[0].transcript}};
 cap.onerror=e=>{failed=true;if(rec===cap)status.textContent=e.error==='loading'?'语音准备中，就绪后请重试':'未听清，请检查麦克风或重试'};
 cap.onend=()=>{clearTimeout(timer);if(rec!==cap)return;rec=null;btn.textContent='开口说 · V';btn.disabled=false;if(active!==person||failed)return;if(!finals.length){status.textContent='没听清，请再说一次。';return}let words=scripts[person.id][4+3*step].split('|');answer(finals.find(v=>words.some(k=>dd(v).includes(k)))||finals[0])};
 try{cap.start();timer=setTimeout(()=>{if(rec===cap)cap.stop()},20000)}catch(e){rec=null;btn.textContent='开口说 · V';status.textContent='无法启动语音，请检查浏览器权限。'}
};
$('prev').onclick=()=>{option=(option+2)%3;renderTalk(false)}
$('next').onclick=()=>{option=(option+1)%3;renderTalk(false)}
$('listen').onclick=speak;$('leave').onclick=close;$('send').onclick=()=>answer($('entry').value)
$('citySelect30').onclick=()=>{close();keys={};document.exitPointerLock?.();$('cityMenu30').showModal()};$('cityClose30').onclick=()=>$('cityMenu30').close();let music30=new Audio('evening.mp3');music30.loop=true;let musicOn30=localStorage.ltMusic!=='off';function syncMusic30(){$('music30').textContent=musicOn30?'音乐 开':'音乐 关';music30.volume=rec?0:active?.12:.55;if(musicOn30&&!document.hidden)music30.play().catch(()=>{});else music30.pause()}$('music30').onclick=()=>{musicOn30=!musicOn30;localStorage.ltMusic=musicOn30?'on':'off';syncMusic30()};document.addEventListener('click',syncMusic30,{once:true});document.addEventListener('visibilitychange',syncMusic30);setInterval(()=>{music30.volume=rec?0:active?.12:.55},120);$('music30').textContent=musicOn30?'音乐 开':'音乐 关';$('voice').onclick=()=>{mute=!mute;LT29.stop();$('voice').textContent=mute?'声音 关':'声音 开';window.speechSynthesis?.cancel()}
$('sky').onclick=$('map').onclick=()=>{top=!top;keys={};document.exitPointerLock?.()}
$('routes').onclick=()=>{$('list').hidden=!$('list').hidden};$('vocabNotebook31').onclick=()=>{close();keys={};document.exitPointerLock?.();$('list').hidden=true;LTVocab31.showNotebook()}
people.forEach(p=>{
 let b=document.createElement('button');b.textContent=scripts[p.id][1]
 b.onclick=()=>{close();top=false;player.x=p.x;player.z=p.z-2.55*p.side;nearest=p;yaw=p.side<0?0:pi;$('list').hidden=true}
 $('list').append(b)
})
onkeydown=e=>{if(LTVocab31.notebookOpen()){keys={};return}
 if($('cityMenu30').open){if(e.key==='Escape'||e.code==='KeyM')$('cityMenu30').close();return}if(e.key==='Escape'){close();$('list').hidden=true;return}
 if(active){if(e.code==='KeyR'&&e.target!==$('entry')&&!e.repeat){$('listen').click();return}if(e.code==='KeyV'&&step<2&&e.target!==$('entry')&&!e.repeat)$('speak').click();if(e.key==='Enter')$('send').click();return}
 keys[e.code]=true
 if(!e.repeat&&e.code==='KeyM')$('citySelect30').click();if(!e.repeat&&e.code==='KeyB')$('sky').click()
 if(!e.repeat&&e.code==='KeyE'&&!top){if(LTVocab31.activate()){e.preventDefault();return}if(nearest)chat(nearest)}
}
onkeyup=e=>keys[e.code]=false;onblur=()=>keys={}
$('view').onclick=()=>{if(!active&&!top)$('view').requestPointerLock?.()}
onmousemove=e=>{if(document.pointerLockElement&&!active&&!top&&Math.abs(e.movementX)<160&&Math.abs(e.movementY)<160){yaw+=e.movementX*.003;pitch=Math.min(.55,Math.max(-.36,pitch+e.movementY*.002))}}
function blocked(x,z){return Math.abs(x)>119||Math.abs(z)>42||walls.some(([a,b,w,d])=>Math.abs(x-a)<w+.29&&Math.abs(z-b)<d+.29)}
function mini(){
 let a=$('map').getContext('2d')
 a.fillStyle='#dce6dc';a.fillRect(0,0,198,118);a.fillStyle='#fff';a.fillRect(0,47,198,24);a.fillRect(91,0,16,118)
 for(let p of places){a.fillStyle=p.id<0?'#bfbbb3':'#51837a';a.fillRect(99+p.x*.8-7,p.z<0?15:79,14,24)}
 for(let p of [...people,player]){a.fillStyle=p===player?'#e45034':done.has(p.id)?'#24504a':'#ffc24c';a.beginPath();a.arc(99+p.x*.8,59+p.z*1.1,p===player?4:2.3,0,2*pi);a.fill()}
}
let greeted=null,last=performance.now(),time=0
function frame(now){
 let dt=Math.min(.06,(now-last)/1000);last=now;time+=dt
 let x=Math.sin(yaw),z=-Math.cos(yaw),v=Number(!!keys.KeyW)-Number(!!keys.KeyS),h=Number(!!keys.KeyD)-Number(!!keys.KeyA)
 let speed=(keys.ShiftLeft?6:3.65)*dt/Math.max(1,Math.hypot(v,h)),dx=(x*v-z*h)*speed,dz=(z*v+x*h)*speed
 if(!active&&!top){
 if(!blocked(player.x+dx,player.z))player.x+=dx
 if(!blocked(player.x,player.z+dz))player.z+=dz
 }
 nearest=null;let dist=3.6
 for(let p of [...people,player]){
 if(!p.body){if(p!==player){let d=Math.hypot(p.x-player.x,p.z-player.z);if(d<dist){nearest=p;dist=d}}continue}p.body.visible=!(active&&p===player)&&!top&&Math.hypot(p.x-player.x,p.z-player.z)<34;if(!p.body.visible)continue
 let walking=p===player&&!active&&!top&&(v||h)
 if(p.id===14&&active!==p){p.x=p.start+Math.sin(time*.27)*6;walking=true;p.body.rotation.y=Math.cos(time*.27)>0?pi/2:-pi/2}
 if(p===active){let a=Math.atan2(player.x-p.x,player.z-p.z)-p.body.rotation.y;p.body.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*10))}if(p===player&&walking)p.body.rotation.y=Math.atan2(dx,dz)
 p.walk.weight+=((walking?1:0)-p.walk.weight)*Math.min(1,dt*12);p.idle.weight=1-p.walk.weight;p.mix.update(dt)
 p.body.position.set(p.x,0,p.z)
 if(p.id===13){p.body.position.y=-.44;for(let l of ['L','R']){p.body.getObjectByName('UpperLeg'+l)?.rotateX(-1.5);p.body.getObjectByName('LowerLeg'+l)?.rotateX(1.48)}}
 let d=Math.hypot(p.x-player.x,p.z-player.z)
 if(p!==player&&d<dist){nearest=p;dist=d}
 }
 if(active){cam.position.set(player.x,1.62,player.z);cam.lookAt(active.x,1.49,active.z)}else if(top){cam.position.set(1,137,85);cam.lookAt(0,0,0)}
 else{
 if(player.body)player.body.visible=false
 cam.position.set(player.x,1.62,player.z);cam.lookAt(player.x+x*3,1.62-3*Math.tan(pitch),player.z+z*3)
 }
 if(!active&&!top&&!mute&&nearest!==greeted){
 greeted=nearest
 if(nearest&&nearest.id<12&&(!nearest.last||now-nearest.last>30000)){
 nearest.last=now;LT29.say('g'+nearest.id+'-0')
 }
}
$('tip').textContent=top?'B　返回街道':nearest?'E　与 '+scripts[nearest.id][1]+' 对话':'WASD 行走　·　点击街景转向　·　E 对话　·　M 地图选择　·　B 鸟瞰'
 LTVocab31.update({x:player.x,y:1.62,z:player.z,fx:x,fz:z,pitch:-pitch,rects:walls,region:(a,b)=>places.find(p=>p.id>=0&&Math.abs(a-p.x)<10&&Math.sign(p.z)*(b-p.z)>-.2&&Math.sign(p.z)*(b-p.z)<17.7),blocked:!!active||top||!!rec||$("cityMenu30").open||LTVocab31.notebookOpen()||!$("list").hidden});mini();renderer.render(scene,cam);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
})()
