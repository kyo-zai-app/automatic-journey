function startMode(a,i=0){if(cfg.round)prepare(0);pulse11=spin11=level11=0;stopFX();silence();autoMode=a;paused=false;reset(i);$('demo').setAttribute('aria-pressed',a);$('manual').setAttribute('aria-pressed',!a);draw()}
$('demo').onclick=()=>startMode(true)
$('manual').onclick=()=>startMode(false)
$('retry').onclick=()=>startMode(autoMode,idx)
$('skip').onclick=()=>{stopFX();silence();advance9();draw()}
const U=150,key='p310-press-play09';let B=0
function readSetup(vals){
 $('bb').value=vals[0];$('guide').checked=!!vals[1];applySetup()
}
function applySetup(){
 B=+$('bb').value;$('bo').textContent=B
 if(v.height!==1086+B)v.height=1086+B
 fit()
 try{localStorage.setItem(key,JSON.stringify([B,$('guide').checked]))}catch{}
 if(ready)draw()
}
$('bb').oninput=$('guide').oninput=applySetup
$('settings').onclick=()=>{if(held)drop(true);paused=true;$('panel').showModal()}
$('panel').onclose=()=>{paused=false;document.body.classList.remove('menu');fit()}
$('done').onclick=()=>$('panel').close()
$('defaults').onclick=()=>{readSetup([0,false]);setRates(cfg.rates)}
window.addEventListener('blur',()=>{if(held&&!autoMode)drop(true)})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&held&&!autoMode)drop(true)})
function pose(a){
 let lift=ease(-a.dy,5,62),follow=ease(-a.dy,5,35)
 return [pos(a.i)+a.dx*follow,936+a.dy*follow-65*lift,1+.065*lift,1+.065*lift,false]
}
function drop(cancel){
 let a=held,p=pose(a);held=null
 if(!autoMode)$('log').textContent='直前の上方向の移動量　'+Math.trunc(Math.max(0,-a.dy))+' ／ '+(cancel?'中断':a.dy<=-U?'回答判定':'確認のみ')
 if(!cancel&&a.dy<=-U)add(a.i,p)
 else back={i:a.i,p,at:clock}
}
function demoStep(){
 if(accepted<word.length&&clock>=650+accepted*510){let k=tray.findIndex((x,j)=>x===word[accepted]&&!busy(j));if(k>=0&&!busy(k)){speak(k);add(k)}}
}
function feed(x,k,age){
 if(age>=360){tile(x,936,k);return}
 if(age<=0)return
 c.save();clip(c,x-116,823,232,227,29)
 let t=ease(age,0,360)
 tile(x,936+224*(1-t),k);c.restore()
}
function xy(e){let r=v.getBoundingClientRect();return [(e.clientX-r.left)*1564/r.width,(e.clientY-r.top)*v.height/r.height]}
v.onpointerdown=e=>{
 if(loading10||autoMode||paused||returning()||held||printed||accepted===word.length)return
 let [x,y]=xy(e),i=tray.findIndex((k,j)=>Math.abs(pos(j)-x)<113)
 if(i<0||!tray[i]||y<800||y>1055){
 selected=-1;if(cfg.pic&&x>370&&x<1194&&y>105&&y<530)say(word.join(''));return}
 if(busy(i))return
 if(cfg.tap){if(e.isPrimary===false)return;
 if(selected===i){selected=-1;add(i,[pos(i),916,1,1])}
 else{selected=i;speak(i)}
 return
 }
 back=null;speak(i);held={i,at:clock,id:e.pointerId,y,x,dx:0,dy:0};v.setPointerCapture(e.pointerId)
}
v.onpointermove=e=>{if(e.pointerId===held?.id){let [x,y]=xy(e);held.dx=x-held.x;held.dy=y-held.y;draw()}}
v.onpointerup=e=>{if(e.pointerId===held?.id){v.onpointermove(e);drop(false);draw()}}
v.onpointercancel=v.onlostpointercapture=e=>{if(held&&held.id===e.pointerId){drop(true);draw()}}
function glyph(x,y,k,size){
 if(k.length===1)return letter(x,y,k,size)
 letter(x-.255*size,y-2,k[0],.71*size);letter(x+.31*size,y+.08*size,k[1],.61*size)
}
function tile(x,y,k){piece(x,y,'');glyph(x,y,k,156)}
function path(d,fill,stroke='#562811',width=8){
 let a=new Path2D(d);c.fillStyle=fill;c.fill(a);if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(a)}
}
const pics10=words10.map(()=>[null,null])
async function load10(name){
 for(let n=0;n<2;n++){
 try{
 const img=new Image()
 await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=name})
 if(img.decode)await img.decode()
 if(img.naturalWidth)return img
 }catch{}
 }
 return null
}
function place10(g,img,x,y,w,h){
 if(!img)return
 let f=Math.min(w/img.naturalWidth,h/img.naturalHeight),a=img.naturalWidth*f,b=img.naturalHeight*f
 g.drawImage(img,x-a/2,y-b/2,a,b)
}
function picture(type=plans[idx].artId){
 const d=words10[q];place10(c,pics10[q][type],782,320,d.maxWidth,d.maxHeight)
}
function box(x,y,w,h,r,colors){
 c.save();clip(c,x,y,w,h,r);grad(c,x,y,w,h,colors,true);c.restore()
}
function ascent(u){
 const a=u-.34,r=(x,d)=>E((a-x)/d)
 return 1.065*r(0,.64)-.078*r(.64,.175)+.013*r(.815,.125)
}

const extra=[2.36,2.36,2.36,2.36]
function motion(T){
const m=3,t=T-.4,hit=1.08,steam=true
const step=(a,b)=>E((t-a)/b),pulse=(a,b,d)=>step(a,b)-step(a+b,d)
const strike=(a,b)=>Math.min(1,Math.max(0,(t-a)/b))**2.7
let pressure=-1.05*step(.04,.77)+2.74*strike(.912,.168)+.042*Math.sin(t*64)*pulse(.28,.45,.28)
pressure-=1.69*step(1.56,.73)
const impact=pulse(hit-.017,.045,.104),lock=0
const fall=(start,duration,brake)=>{
 let x=Math.min(1,Math.max(0,(t-start)/duration))
 return x<brake?x*x/brake:1-(1-x)**2/(1-brake)
}
let down=step(2.29,.51)
if(m===1)down=fall(2.29,.68,.79)+.018*pulse(2.915,.06,.085)
if(m===2)down=.17*step(2.29,.48)+.83*step(2.5,.88)
if(m===3)down=.145*step(2.29,.135)+.855*fall(2.63,.46,.55)+.032*pulse(3.04,.072,.137)
const vent=[1.49,1.49,2.14,2.285][m]
const transfer=step(hit-.012,.085),lift=Math.max(0,-pressure),force=Math.max(0,pressure)
T-=Math.min(extra[m],Math.max(0,t-.4))

let u=T-1.48;T=Math.min(T,1.34)+Math.max(0,u);let e=(a,b)=>E((T-a)/b),d=678*E(u/.68),spin=spin11+d+15*E((u+.14)/.14),h=11*impact+5*lock-9*lift+267*(down-(next9?ascent(.34+Math.max(0,after-480/active[3])*active[2]/1000):0))-17*pulse11,l=e(.34,.22)-e(1.76,.36)

return {pressure,impact,lock,lift,force,h,d,spin,u,t,e,step,pulse,hit,transfer,vent,down}
}
function clampTile(x,f,ratio=1){c.save();c.translate(x,646);c.scale(ratio,ratio);c.translate(-x,-646)
 for(let sign of [-1,1]){
 c.save();c.translate(x+sign*(117-34*f),646);c.scale(sign,1)
 box(-6,-35,24,70,6,['#452314','#b16021'])
 box(-4,-32,19,64,4,['#b16c22','#ffda87','#be741e'])
c.restore()
 }
 c.restore()
}
function printWord(units,limit){
 c.save()
 const setFont=px=>c.font='bold '+px+'px "Hiragino Maru Gothic ProN","Noto Sans CJK JP","Yu Gothic",sans-serif'
 const text=units.join('')
 setFont(156)
 const natural=c.measureText(text).width
 const grouped=units.reduce((sum,x)=>sum+c.measureText(x).width,0)+20*(units.length-1)
 const ratio=Math.min(1,limit/Math.max(grouped,natural))
 setFont(Math.floor(156*ratio))
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='#162c35'
 if(cfg.print!=='C'&&!units.some(k=>k.length>1)){setFont(156);const widths=units.map(k=>c.measureText(k).width);let x=782-widths.reduce((a,b)=>a+b,0)/2;units.forEach((k,i)=>{c.fillText(k,x+widths[i]/2,637);x+=widths[i]})}
 else{
 const gap=20*ratio,widths=units.map(k=>c.measureText(k).width)
 let x=782-(widths.reduce((a,b)=>a+b,0)+gap*(units.length-1))/2
 units.forEach((k,i)=>{c.fillText(k,x+widths[i]/2,637);x+=widths[i]+gap})
 }
 c.restore()
}
function draw(){
 const {pressure,impact,lock,lift,force,h,d,spin,u,t,e,step,pulse,hit,transfer,vent,down}=motion(stamp<0?0:.4+(phase+after*active[3])/1000)
 c.drawImage(art,0,0)

 const n=word.length,paper=[986,1020,1060][design],side=(1564-paper)/2
 const spacing=m=>m===2?239:m===5?185:m===6?155:m===4?211:220
 const shrink=m=>Math.min(1,spacing(m)/211)
 const pitch=spacing(n),shown=u>=.28?list[next9?.id??q].length:n
 const size=138*shrink(n),scale=shrink(shown)
 const width=[0,364,752,800,924,1000,1020][shown],left=782-width/2
 c.save();clip(c,0,329,1448,470);mechanism(h,false);mechanism(h,true)
 c.save();clip(c,55,341,95,193);c.drawImage(art,0,0);c.restore();c.restore()
 let face=c.createRadialGradient(73,85,1,78,91,45);face.addColorStop(0,'#ffedc7');face.addColorStop(1,'#f5cc88')
 circle(c,78,91,41,face);let power=(count?count-1+E((clock-meterAt)/172):0)/n*(1-e(.84,.48))
 let tremor=.028*Math.sin(t*54)*pulse(.12,(hit-.12)*.75,(hit-.12)*.25)
 gauge(level11?level11:count===n?power*(1-step(vent+.01,.77))+tremor:power+tremor)
 lamp(Math.max(pulse11,e(.4,.25)-e(.87,.46)))
 snap.getContext('2d').drawImage(work,0,0)

 c.drawImage(snap,0,0,288,110,0,0,side,110)
 c.drawImage(snap,1158,0,290,110,1564-side,0,side,110)
 c.drawImage(snap,0,110,Math.min(288,side),690,0,110,side,690)
 c.drawImage(snap,1448-side,110,side,690,1564-side,110,side,690)
 c.drawImage(snap,0,0,146,146,0,0,146,146)
 c.drawImage(art,288,0,870,106,side,0,paper,106)
 c.drawImage(art,288,769,870,31,side,769,paper,31)
 grad(c,side,105,paper,664,['#ffe2a5','#ffefcc','#ffedc5','#ffe1a4'])
 c.save();clip(c,side,105,paper,664)
 c.translate(0,-d);picture()
 if(h>0&&transfer===1)printWord(word,Math.min(width-38,paper-90))
 if(d&&next9){let old=q;q=(next9?.id??q);c.translate(0,678);grad(c,side,89,paper,6,['#bd8647','#fff2cb'],true);picture(next9.artId);q=old}
 c.restore()
 c.save();c.translate(782,0);c.scale((paper+86)/940,1);c.translate(-724,0)
c.save();clip(c,254,33,940,70,7)
grad(c,254,33,940,70,['#10161b','#3c4449','#242d33','#0b1013'],true)
for(let j=0;j<6;j++){
let p=spin/36+j*pi/3
if(Math.cos(p)<0)continue
let y=68+36*Math.sin(p),w=8*Math.cos(p)
grad(c,254,y-w/2,940,w,['#101417','#11171a','#576065'],true)}
c.restore()
for(let x of [236,1208])c.drawImage(art,x-4,58,8,17,x-4,58+6*Math.sin(spin/36),8,17)

 c.restore()
 for(let side of [-1,1]){
 let x=side<0?155:1474
 puff(x,338,(t-vent)/.36,side)
 for(let k=0;k<3;k++)puff(x,338-k*4,(t-2.61-k*.055)/.54,side)
 }
 grad(c,side,105,paper,22,['#42231172','#42231100'],true)
 c.save();clip(c,0,0,1564,799);c.translate(0,h)
 grad(c,side-1,607,paper+2,38,['#64300c','#ffdb79','#e79e32','#924913','#49270e'],true)
 c.translate(782,646-6*lift+5*impact);c.scale(1-.038*pressure,1-.085*pressure);c.translate(-782,-646)
 const thick=Math.max(1,9+9*lift-5*force)
 c.save();c.shadowColor='#240f07b8';c.shadowBlur=thick*1.1;c.shadowOffsetY=thick*.8
 c.beginPath();c.roundRect(left,531+thick,width,232,28);c.fillStyle='#502610';c.fill();c.restore()
 box(left,531,width,243,29,['#422006','#572510'])
 box(left+4,533,width-8,229,26,['#ffcb62','#934110','#d6892b'])
 box(left+10,542,width-20,209,22,['#8b3817','#aa4b21','#7c2f17'])
 for(let x of [left+34,left+width-34])for(let y of [565,730]){circle(c,x,y,12,'#572007');circle(c,x,y-2,9,'#d88722');circle(c,x-3,y-5,3,'#ffe7aa')}
 c.save();clip(c,left+8,539,width-16,215,12)
 for(let j=0;j<(u>=.28?list[(next9?.id??q)].length:n);j++){
 let target=(next9?.id??q),x=u>=.28?782+(j-(list[target].length-1)/2)*spacing(list[target].length):782+(j-offset-(n-1)/2)*pitch
 c.save();c.translate(x,646);c.scale(scale,scale);c.translate(-x,-646)
 box(x-102,548,204,198,21,['#55230a','#ffc155'])
 box(x-100,552,200,189,20,['#401702','#9f5220'])
 if(u>=.28&&j===0)c.drawImage(art,738,553,203,184,x-99,554,198,184);else if(u>=.28){box(x-97,557,194,180,18,['#67300d','#ac6528']);}
 else if(j<count){
 let age=clock-lockedAt[j]
 let kick=ease(age,0,48)-ease(age,48,148)
 let k=(1+.013*kick)*(1-.09*pulse(hit+.008,.048,.15))
 c.translate(x,646);c.scale(k,k);c.translate(-x,-646)
 piece(x,646,'',.886);glyph(x,646,word[j],138);clampTile(x,1+.12*kick)
 }
  else if(j===accepted||j===count)c.drawImage(art,738,553,203,184,x-99,554,198,184)
 else box(x-97,557,194,180,18,['#67300d','#ac6528'])
 if(cfg.hint&&j>=count&&u<.28){c.save();c.shadowColor="#2f1500";c.shadowBlur=6;c.globalAlpha=cfg.hint===1?.48:.94;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff7d8';c.font='bold 138px sans-serif';c.font='bold '+(word[j].length>1?96:138)+'px sans-serif';c.fillText(word[j],x,646);c.restore()}
 c.restore()
 }
 c.restore()

 c.restore()
  c.drawImage(art,0,799,1448,287,0,799,1564,287);box(10,809,1544,255,40,['#69320e','#803813','#6c3012'])
 for(let i=0;i<tray.length;i++){
 let x=pos(i);c.drawImage(art,1104,823,232,227,x-116,823,232,227)
 if(tray[i]&&held?.i!==i&&back?.i!==i&&!jobs.some(j=>j.slot===i)){
 let y=1790*Math.max(0,u+.14)**2
 if(y<=275){c.save();if(y>0)clip(c,x-117,790,234,260,26);if(clock-supplyAt[i]<360)feed(x,tray[i],clock-supplyAt[i]);else if(i===selected){c.save();c.strokeStyle='#fff49c';c.shadowColor='#ffcf32';c.shadowBlur=24;c.lineWidth=10;c.beginPath();c.roundRect(x-114,807,228,218,25);c.stroke();tile(x,916,tray[i]);c.restore()}else tile(x,936+y,tray[i]);c.restore()}
 }
 }
 if(u>.43&&next9)next9.tiles.forEach((k,i)=>{let x=center9(i,next9.tiles.length);c.save();clip(c,x-116,823,232,227,29);tile(x,936+235*(1-E((u-.43)/.34)),k);c.restore()})
 for(const {move,slot,origin,miss,target} of jobs){
 const flight=ease(clock-move,0,320)
 let [x,y]=origin||[pos(slot),936],end=782+(target-(n-1)/2)*pitch
 if(miss){
 const dt=clock-move,a=style===0,b=style===1
 const push=ease(dt,465,620),ret=ease(dt,640,1080),contact=ease(dt,320,400)
 let cy=a?721:b?646+12*push:646+82*push
 let size=a?1.02:b?.886-.043*contact+.06*push:.886+.115*push
 let xx=x+(end-x)*flight,yy=y+(cy-y)*flight,scale=(origin?.[2]||1)*(1-flight)+size*flight*shrink(n)
 if(!a&&dt>230&&dt<800){
 c.save();c.globalAlpha=ease(dt,230,320)*(1-ease(dt,640,800))
 if(b)clampTile(end,.58*(ease(dt,395,485)-ease(dt,525,625)),shrink(n))
 else{
 let len=82*push
 for(let l of [-58,58])grad(c,end+l-6,554,14,len+4,['#703412','#ffe295','#935412'])
 box(end-78,546+len,156,16,6,['#ffd571','#98511a','#502410'])
 }
 c.restore()
 }
 c.save();c.translate(xx+(pos(slot)-xx)*ret,yy+(936-yy)*ret)
 let k=scale+(1-scale)*ret;c.scale(k,k)
 c.shadowColor='#32170588';c.shadowBlur=12;c.shadowOffsetY=9
 c.beginPath();c.roundRect(-110,-105,220,210,23);c.fillStyle='#804414';c.fill();c.shadowColor='transparent'
 tile(0,0,tray[slot]);c.restore()
 }else{
 let r=ease(clock-move,460,550)
let z=1-(1-.886*shrink(n))*flight+((origin?.[2]??1)-1)*(1-flight)
let cy=646
 c.save();c.translate(x+(end-x)*flight,y+(cy-y)*flight)
 c.scale(z,1-(1-.886*shrink(n))*flight+((origin?.[3]??1)-1)*(1-flight))
 c.shadowColor='#34180877';c.shadowBlur=16*flight*(1-r);c.shadowOffsetY=13*flight*(1-r)
 c.beginPath();c.roundRect(-110,-105,220,210,23);c.fillStyle='#804414';c.fill();c.shadowColor='transparent'
 piece(0,0,'');glyph(0,0,word[target],156);c.restore()
 if(clock-move>=230)clampTile(end,ease(clock-move,460,550)**2,shrink(n))
 }
 }
 if(held||back){
 let i=(held||back).i,[x,y,z,zy]=held?pose(held):back.p
 let a=held?0:ease(clock-back.at,0,170)
 c.save();c.translate(x+(pos(i)-x)*a,y+(936-y)*a);c.scale(z+(1-z)*a,zy+(1-zy)*a)
 c.shadowColor='#210e04a0';c.shadowBlur=16;c.shadowOffsetY=12;c.beginPath();c.roundRect(-110,-104,220,208,24);c.fillStyle='#5a2510';c.fill();c.shadowColor='transparent'
 tile(0,0,tray[i]);c.restore()
 if(held&&autoMode){circle(c,held.x,held.y+held.dy,26,'#fff9');c.strokeStyle='#34546e';c.lineWidth=5;c.stroke()}
 }
out.drawImage(work,0,0)
 if(B){out.fillStyle='#101f27';out.fillRect(0,1086,1564,B)}
 if(held&&$('guide').checked){
 out.save();out.setLineDash([18,10])
 for(let delta of [-U]){
 let yy=held.y+delta,ok=held.dy<=delta
 out.beginPath();out.moveTo(0,yy);out.lineTo(1564,yy);out.lineWidth=7;out.strokeStyle='#15232e';out.stroke();out.lineWidth=4;out.strokeStyle=ok?'#62ffbb':'#fff2b0';out.stroke()
 }
 out.restore()
 }
}
function align11(){
 const box11=v.getBoundingClientRect(),target=$('album11')
 Object.assign(target.style,{left:box11.left+'px',top:box11.top+'px',width:box11.width+'px',height:(box11.height*1086/v.height)+'px'})
}
const nav=document.querySelector('nav'),root=document.documentElement
function fit(){
 let h=document.body.clientHeight-(document.body.classList.contains('big')?0:nav.offsetHeight)
 v.style.width=Math.min(innerWidth,h*1564/v.height)+'px';align11()
}
function view(active){
 document.body.classList.toggle('big',active);document.body.classList.remove('menu')
 $('fs').textContent=active?'通常表示':'全画面';fit()
}
$('show').onclick=()=>document.body.classList.toggle('menu')
$('fs').onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(document.body.classList.contains('big'))return view(false)
 try{await root.requestFullscreen()}catch{view(true);$('fs').textContent='拡大を解除'}
}
document.addEventListener('fullscreenchange',()=>view(!!document.fullscreenElement))
window.addEventListener('resize',fit);new ResizeObserver(fit).observe(nav);fit()
let initial;try{initial=JSON.parse(localStorage.getItem(key));if(!initial){let old=JSON.parse(localStorage.getItem('p310-h06-ipad-01'));if(Array.isArray(old))initial=old.slice(2,4)}}catch{}
readSetup(Array.isArray(initial)?initial:[0,false])
initMix()
const controls10=[...document.querySelectorAll('nav button,#show')]
controls10.forEach(b=>b.disabled=true)
$('progress').textContent='準備中…'
art.onerror=()=>$('loadText').textContent='印刷機を読み込めません。再読み込みしてください。'
let thumbs,loading10=false,epoch10=0
const pending10=new Map()
function fetchPicture(p){
 const {id,artId:a}=p,path=words10[id].files[a]
 if(pics10[id][a])return Promise.resolve()
 if(!pending10.has(path))pending10.set(path,load10(path).then(img=>{
 pending10.delete(path)
 if(!img)throw Error(path)
 pics10[id][a]=img
 }))
 return pending10.get(path)
}
async function prepare(start){
 const token=++epoch10, batch=[]
 for(let i=start;i<(cfg.round||start+2);i++)batch.push(plan9(i))
 const keep=new Set(batch.map(p=>p.id+':'+p.artId))
 if(!cfg.round){const later=plan9(start+2);keep.add(later.id+':'+later.artId);fetchPicture(later).catch(()=>{});if(start>1)delete plans[start-2]}
 if(!cfg.round||start===0)pics10.forEach((pair,i)=>pair.forEach((img,a)=>{if(!keep.has(i+':'+a))pair[a]=null}))
 if(!batch.every(p=>pics10[p.id][p.artId])){
 loading10=true;$('loading10').hidden=false
 try{await Promise.all(batch.map(fetchPicture))}
 catch(e){if(token===epoch10){$('loadText').textContent='絵を読み込めませんでした';$('retry10').hidden=false;$('retry10').onclick=()=>{ $('retry10').hidden=true;$('loadText').textContent='準備中…';prepare(start)}}return}
 }
 if(token!==epoch10)return
 await Promise.resolve();if(token!==epoch10)return;loading10=false;$('loading10').hidden=true;draw()
}
art.onload=async()=>{
 thumbs=await load10('assets/thumbs.webp')
 if(!thumbs){$('loadText').textContent='一覧を読み込めません。再読み込みしてください。';return}
 setup9();ready=true;controls10.forEach(b=>b.disabled=false)
 if(cfg.ids.length)startMode(false)
 else{ready=false;controls10.forEach(b=>b.disabled=b.id!=='teach');$('progress').textContent='単語を選び直してください';open9()}
 last=performance.now();requestAnimationFrame(run)
};
