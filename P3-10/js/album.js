const album11=(()=>{
const v=$('album11'),btn=[],foot={};let words=[],imgs=[],c=v.getContext('2d'),part=new Image()
part.src='assets/book.webp';
c.scale(1.5,1.5);c.translate(0,32)
let mode=3,start=null,born=0,ptr=null,pull=0,page=0,ac,voice,last=0,high=0
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),tau=2*Math.PI
function box(x,y,w,h,r,f,s='#422618',l=4){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(l){c.lineWidth=l;c.strokeStyle=s;c.stroke()}}
function disc(x,y,r,f,s='#462819',l=4){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=f;c.fill();if(l){c.lineWidth=l;c.strokeStyle=s;c.stroke()}}
function grad(y,h,...a){let g=c.createLinearGradient(0,y,0,y+h);a.forEach((k,i)=>g.addColorStop(i/(a.length-1),k));return g}
function label(s,x,y,n,f='#472819'){c.fillStyle=f;c.font='bold '+n+'px "Hiragino Sans","Noto Sans CJK JP",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
const gold=(y,h)=>grad(y,h,'#fff0a3','#eaa84a','#a95b22','#efb950'),wood=(y,h)=>grad(y,h,'#d48a45','#975026','#632e1a')
function sheet(i,x,y,z=1,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);box(-88,-81,181,173,9,'#170e0955','',0);box(-90,-85,180,170,8,'#fff6de','#a76a35',3);let im=imgs[i],k=Math.min(154/im.width,109/im.height);if(im.width)c.drawImage(im,-im.width*k/2,-21-im.height*k/2,im.width*k,im.height*k);label(words[i].word,0,54,32);c.restore()}
function gear(x,y,a){c.save();c.translate(x,y);c.rotate(a);for(let i=0;i<12;i++){c.rotate(tau/12);box(-9,-69,18,25,3,'#d18a35')}disc(0,0,56,gold(-56,112));disc(0,0,40,'#253941');for(let i=0;i<3;i++){c.rotate(tau/6);box(-6,-42,12,84,4,'#d6933c','',0)}disc(0,0,17,'#ffe09a');c.restore()}
function title17(t){
 const f=ease(t/.23),scale=.76+.24*f+.095*Math.sin(Math.PI*f)
 c.save();c.translate(550,77+21*(1-f));c.scale(scale,scale)
 c.globalAlpha=ease(t/.115);c.font='900 64px "Hiragino Maru Gothic ProN","Yu Gothic","Noto Sans CJK JP",sans-serif'
 c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'
 const letters=[...'かんせい！']
 for(const [w,color,y] of [[16,'#4f240e',5],[14,'#642908',0],[9,'#fff4cb',0],[2,'#dc7010',0],[0,grad(-35,64,'#fff396','#ffc344','#ed8318'),0]]){
 letters.forEach((ch,i)=>{
 c.save();c.translate((i-2)*68,1.8*(i-2)**2+y);c.rotate(.045*(i-2))
 if(w){c.strokeStyle=color;c.lineWidth=w;c.strokeText(ch,0,0)}
 else{c.fillStyle=color;c.fillText(ch,0,0)}c.restore()})}
 c.restore()
}
function book(t){
 const u=ease(t/p[13]),k=clamp((t-p[13]-p[14])/p[15]),o=ease(k),a=Math.PI*o
 const settle=ease((t-p[13]-p[14]-p[15])/p[16])
 c.save()
 box(0,-32,1100,764,0,'rgba(9,25,32,'+((mode%2?.22:.58)*u)+')','',0)
 if(mode>=2){c.save();c.translate(550,77-41*o);c.scale(1-.24*o,1-.24*o);c.translate(-550,-77);title17(t);c.restore()}else {c.save();c.globalAlpha=ease(t/.16);c.shadowColor="#341c06";c.shadowBlur=14;label('かんせい！',550,73+10*(1-u),51,'#ffdc89');c.restore()}
 if(k>0){c.restore();if(showing)opening(t,k,o,settle);return}
 const zoom=mode>=2?.17+.91*(1-(1-clamp(t/.265))**2.4)-.08*ease((t-.265)/.125):.18+.82*u+.115*Math.sin(Math.PI*u)
 c.globalAlpha=ease(t/.125);c.translate(550-158*zoom*(1-o),323+23*u+4*Math.sin(Math.PI*settle));c.scale(zoom,zoom)
 const w=316,h=182
 function pageSide(sign){
 c.save();c.scale(sign,1)
 c.shadowBlur=21;c.shadowColor='#0009';c.shadowOffsetY=14
 box(-3,-186,w+4,386,14,'#852218','#46110c',4);c.shadowBlur=c.shadowOffsetY=0
 box(0,-185,w-1,376,11,'#ae2c1b','#e99a43',3)
 for(let j=4;j>=0;j--)box(1,-176+j*2,299+j*1.4,353,7,j?'#f0d49b':'#fff3d5','#b8874a',1.4)
 let g=c.createLinearGradient(0,0,59,0);g.addColorStop(0,'#76401666');g.addColorStop(1,'#aa6e2600')
 box(0,-175,59,350,1,g,'',0)
 c.restore()}
 if(k>0){
 pageSide(1)
 c.save();c.globalAlpha=ease(k/.45);label(words[page].word,154,0,Math.min(59,263/words[page].word.length));label((page+1)+' / '+words.length,154,126,22,'#98652c');c.restore()
 const z=Math.cos(a),lift=Math.sin(a)
 c.save();c.transform(z,-.19*lift,0,1,0,0)
 if(z>0.002){cover(158,0,316);box(0,-179,314,365,8,'rgba(52,14,0,'+(.36*lift)+')','',0)}
 else if(z<-.002){c.scale(-1,1);pageSide(-1)}
 c.restore()
 if(z<0){
 const fl=clamp((k-.5)*2*.72+settle*.28)
 for(let i=0;i<3;i++){
 const b=Math.PI/2+Math.PI/2*ease((fl-.065*i)/(1-.065*i))
 c.save();c.transform(-Math.cos(b),.16*Math.sin(b),0,1,0,0)
 box(-299,-176,298,352,8,grad(-176,352,'#fff9e8','#ffefcc','#fce6ba'),'#caa263',1.6)
 if(i===2){
 let im=imgs[page],f=Math.min(246/im.width,254/im.height)
 c.drawImage(im,-152-im.width*f/2,-im.height*f/2,im.width*f,im.height*f)
 let g=c.createLinearGradient(-49,0,0,0);g.addColorStop(0,'#9b622000');g.addColorStop(1,'#6f42143a');box(-49,-175,49,350,0,g,'',0)
 }c.restore()}
 }
 }else{
 c.shadowColor='#080a0aaa';c.shadowBlur=20*u;c.shadowOffsetY=13*u;cover(158,0,316)
 if(mode>=2&&t>.37&&t<.74){
 let f=(t-.37)/.37
 c.save();c.translate(107+112*f,-1-40*f);c.shadowColor='#ffcf49';c.shadowBlur=12
 c.globalAlpha=Math.sin(f*Math.PI);c.rotate(.32*f);c.fillStyle='#fffde2'
 c.beginPath();for(let j=0;j<8;j++){let r=j%2?3:19;c.lineTo(Math.cos(j*tau/8)*r,Math.sin(j*tau/8)*r*1.28)}c.closePath();c.fill();c.restore()}
 }
 if(settle>0){c.globalAlpha=settle;for(let d of [-1,1])if(words[page+d]){disc(d*424,0,48,gold(-48,96));label(d<0?'‹':'›',d*424,-5,68)}}
 c.restore()
}
function cut(points){
 c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.closePath();c.clip();c.drawImage(part,0,0)
}
function cover(x,y,w){
 c.save();c.translate(x,y);c.scale(w/627,w/627);c.translate(-1126,-490)
 cut([[816,159],[829,130],[852,119],[880,119],[884,116],[1431,116],[1437,125],[1437,778],[1431,782],[1431,842],[1415,862],[978,862],[978,927],[946,901],[914,927],[914,865],[848,865],[817,839]])
 c.restore()
}

const p={13:.39,14:.38,15:.67,16:.19}
const programs=Array(4).fill([[.16,.42,.68,.94],1.36,.16])
let rate=1,done=false,ready=false,busy=false
const feed=.83
function halo(x,y,r,power){
 if(power<=0)return
 c.save();c.globalAlpha=clamp(power)
 const g=c.createRadialGradient(x,y,0,x,y,r)
 ;['#fffce4','#ffe491dd','#ffc14677','#f0a12a00'].forEach((s,i)=>g.addColorStop([0,.26,.58,1][i],s))
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
function machine(t){
 let [beats,fire,delay]=programs[mode],b=t-fire
 let step=0,kick=0
 for(const time of beats){
 let a=t-time;step+=ease(a/.124);kick+=Math.sin(Math.PI*clamp(a/.155))**2}
 const shine=0
 if(t<1.4){
 pulse11=kick;spin11=step*30;level11=step*.17+kick*.11;draw()
 }
 c.drawImage(work,0,-32,1100,764)
 if(mode%2){
 const dim=ease((b+.265)/.21)
 c.save();c.globalAlpha=dim
 let g=c.createRadialGradient(550,328,0,550,328,640)
 g.addColorStop(0,'rgba(12,28,40,.56)');g.addColorStop(1,'rgba(6,19,30,.72)')
 c.fillStyle=g;c.fillRect(0,-32,1100,764);c.restore()}
 const wave=ease(b/.24),fade=1-ease((b-.28)/.65)
 if(b>=0||shine>0){
 let energy=(shine*.64+ease(b/.11))*fade
 halo(550,328,94+235*shine+312*wave,energy)
 c.save();c.translate(550,328);c.rotate(.15*wave)
 for(let j=0;j<18;j++){
 c.rotate(tau/18);let r=(.23*shine+wave)*(j%2?389:543)
 c.globalAlpha=.5*clamp(energy)
 const g=c.createLinearGradient(0,0,0,-Math.max(1,r));g.addColorStop(0,'#fffce2');g.addColorStop(1,'#ffe68800')
 c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(-r*.11,-r);c.lineTo(r*.11,-r);c.fill()}
 c.restore()}
 const age=b-delay
 if(age>=0){
 book(age)
 let q=clamp(age/.8)
 if(q<1){c.save();c.globalAlpha=Math.sin(q*Math.PI)
 for(let i=0;i<12;i++){
 let a=i*tau/12+.15,r=145+q*(i%2?280:182)
 c.save();c.translate(550+Math.cos(a)*r,330+Math.sin(a)*r*.75);c.rotate(q*1.3)
 for(let j=0;j<2;j++){c.rotate(Math.PI/2);box(-2,-10,4,20,2,'#fff1a1','',0)}c.restore()}
 c.restore()}
 }
}
let design=4,detail=true
const names=['FIN17-D','厚い表紙と紙束','やわらかな絵本','金具と箔押し','赤い上製本と生成りの紙']
function surface(fill,stroke,width){
 c.fillStyle=fill;c.fill();if(width){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function paperShape(w,y,bend,r){
 c.beginPath();c.moveTo(0,-161+y)
 c.bezierCurveTo(40,-169-bend+y,135,-172-bend*.44+y,w-r,-171+y)
 c.quadraticCurveTo(w,-171+y,w,-171+y+r)
 c.lineTo(w,169+y-r);c.quadraticCurveTo(w,169+y,w-r,169+y)
 c.bezierCurveTo(145,169-bend*.54+y,69,163-bend+y,0,182+y);c.closePath()
}
function spread(){
 const hard=design===1,soft=design===2,fancy=design===3,mix=design===4
 const deep=hard?30:soft?9:fancy?16:21,bend=soft?38:hard?10:mix?26:18
 const r=soft?22:hard?3:8
 let seed=98712
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 c.save();c.translate(550,346)
 c.shadowBlur=35;c.shadowColor='#000b';c.shadowOffsetY=22
 box(-325,-178,650,379+deep*.5,22,'#441710');c.shadowColor='transparent'
 box(-36,-186,72,391+deep*.5,17,grad(-186,402,'#e46c38','#6c120c','#300d09','#962917'))
 for(let side of [-1,1]){
 c.save();c.scale(side,1)
 const rail=fancy?337:soft?315:326,H=soft?189:194+deep*.34
 for(let j=hard?12:7;j>=0;j--){
 const tone=j?'#5a170e':soft?grad(-185,390,'#df6b4b','#c44928','#9d2c18'):grad(-190,400,'#ff8352','#b82e1d','#76160d','#ab2012','#6f150e')
 box(0,-193+j,rail,H+193,soft?27:14,tone,j?'#3b0f09':'#551207',2)
 }
 c.save();c.beginPath();c.roundRect(1,-192,rail-2,H+191,14);c.clip()
 for(let i=0;i<8500;i++){c.fillStyle=i%2?'#ffd69e28':'#37060738';c.fillRect(rand()*rail,rand()*410-193,1.5,1)}
 c.restore()
 c.beginPath();c.roundRect(4,-189,rail-9,H+184,soft?23:10);c.lineWidth=2;c.strokeStyle=soft?'#ffb088':'#f89655';c.stroke()
 if(fancy||mix){
 c.beginPath();c.roundRect(9,-185,rail-19,H+175,9);c.strokeStyle='#f5bd55';c.lineWidth=1.6;c.stroke()
 for(let j of [-1,1]){
 c.save();c.translate(rail,j===1?H:-193);c.scale(-1,-j)
 let n=fancy?63:39
 c.beginPath();c.moveTo(0,n);c.lineTo(0,13);c.quadraticCurveTo(0,0,13,0);c.lineTo(n,0);c.lineTo(n-5,10);c.quadraticCurveTo(16,14,10,n-5);c.closePath()
 surface(grad(0,n,'#fff7ac','#d28227','#ffd36b','#9d561a'),'#683010',2)
 disc(10,10,4,gold(6,8),'#814418',1);c.restore()}
 if(fancy)for(let y of [-112,0,112]){
 c.save();c.translate(321,y);c.rotate(Math.PI/4);box(-8,-8,16,16,2,gold(-8,16),'#64300f',2);box(-4,-4,8,8,1,'#9b210e','',0);c.restore()}
 }
 c.save();c.shadowBlur=10;c.shadowColor='#270d04cb';c.shadowOffsetY=7
 paperShape(307,deep*.72,0,r);surface('#814222','#532213',2);c.restore()
 for(let i=deep;i>0;i--){
 let v=i/deep,w=298+10*v+rand()*1.3
 paperShape(w,v*deep*.75,bend*(1-v),r)
 surface(i%4===0?'#ddb372':'#f6da9d',rand()>.5?'#c28a48':'#9b602a',.42+rand()*.53)
 }
 let g=c.createLinearGradient(0,0,300,0)
 const colors=soft?['#a66d38','#e5ba80','#fff0c8','#fff6dd','#fff2cd','#edc991']:hard?['#8d5f37','#d2b588','#ffefc9','#fff9ea','#fff9ea','#e2c490']:['#825030','#d6ae78','#f9e6bb','#fff6de','#fff2d2','#e6c690']
 ;[0,.034,.11,.28,.94,1].forEach((x,i)=>g.addColorStop(x,colors[i]))
 paperShape(298,0,bend,r);surface(g,'#ac743a',1.1)
 c.save();c.clip()
 for(let i=0;i<(soft?16000:8500);i++){
 c.fillStyle=i%3?'#98632a13':'#ffffff80'
 c.fillRect(rand()*300,rand()*390-195,rand()*(soft?4:2),.7)}
 if(fancy){
 c.save();c.translate(150,0);c.scale(.87,.88);c.translate(-150,0);paperShape(298,0,bend,r);c.strokeStyle='#bd8438';c.lineWidth=1.6;c.stroke();c.restore()
 for(let y of [-148,141]){c.save();c.translate(150,y);c.rotate(.7854);box(-5,-5,10,10,1,'#be8530','#fff2cf',1);c.restore()}}
 c.restore();c.restore()
 }
 if(!soft){
 c.beginPath();c.moveTo(-66,174);c.lineTo(-41,175);c.lineTo(-45,229);c.lineTo(-57,218);c.lineTo(-71,228);c.closePath()
 surface(grad(174,50,'#49200f','#cc721b','#ffcd57','#dc881b'),'#68300f',1.5)}
 let im=imgs[page],f=Math.min(246/im.width,254/im.height)
 c.drawImage(im,-152-im.width*f/2,-im.height*f/2,im.width*f,im.height*f)
 label(words[page].word,154,0,Math.min(59,263/words[page].word.length));label((page+1)+' / '+words.length,154,126,22,'#98652c')
 if(!detail)for(let d of [-1,1])if(words[page+d]){disc(d*424,0,48,gold(-48,96));label(d<0?'‹':'›',d*424,-5,68)}
 c.restore()
}
let size=2,home=false,showing=false,layer,zoom20=1.2
function control(x,y,right,text){
 c.save();c.translate(x,y)
 box(-170,-31,340,67,27,'#421f0a','#20180f',3)
 box(-170,-34,340,65,26,gold(-34,66),'#552b10',2)
 box(-165,-30,330,56,22,grad(-30,56,...(right?['#ffbe49','#ed8020','#ba440b']:['#47999a','#21666c','#144149'])),'#72390e',2)
 c.save();c.translate(-127,-2);c.lineJoin='round';c.lineCap='round';c.lineWidth=5;c.strokeStyle='#fff7cd'
 c.beginPath()
 if(right){c.arc(0,0,14,-2.6,2.42);c.moveTo(-13,-17);c.lineTo(-13,-6);c.lineTo(-3,-6)}
 else{c.moveTo(-16,-1);c.lineTo(0,-15);c.lineTo(16,-1);c.moveTo(-12,-3);c.lineTo(-12,12);c.lineTo(-3,12);c.lineTo(-3,3);c.lineTo(3,3);c.lineTo(3,12);c.lineTo(12,12);c.lineTo(12,-3)}
 c.stroke();c.restore()
 c.shadowColor='#411909';c.shadowOffsetY=2;label(text,22,-3,32,'#fffad8');c.restore()
}
function controls(alpha){
 c.save();c.globalAlpha=alpha
 for(let d of [-1,1])if(words[page+d]){
 const x=550+d*(326*zoom20+65)
 disc(x,326,43,gold(283,86));label(d<0?'‹':'›',x,321,63)}
 control(314,655,false,'ホームにもどる');control(786,655,true,'もういちど')
 c.restore()
}
function background(){
 if(!layer){
 machine(6)
 layer=document.createElement('canvas');layer.width=v.width;layer.height=v.height
 layer.getContext('2d').putImageData(c.getImageData(0,0,v.width,v.height),0,0)
 }
 c.drawImage(layer,0,-32,1100,764)
}
function layout20(){
 c.translate(550,326);c.scale(zoom20,zoom20);c.translate(-550,-346)
}
function paint(){
 if(!ready)return
 btn.forEach((b,i)=>b.classList.toggle('on',i===size))
 background()
 if(home){
 box(0,-32,1100,764,0,'#0b222bf2','',0)
 label('ことばの印刷機',550,245,69,'#ffd481')
 label('P3-10　・　'+cfg.round+'もん',550,324,26,'#ffefcd')
 control(550,450,true,'はじめる');foot.textContent='試遊用ホーム　・　はじめる';return}
 c.save();layout20();c.drawImage(snapshot(page),0,0,1100,700);c.restore()
 controls(1);foot.textContent='左右にスワイプ　・　絵や文字をタップで読み上げ'
}
function opening(t,k,o,settle){
 const scale=1+(zoom20-1)*o,leaf=snapshot(page)
 c.save();c.translate(550-158*(1-o),346-20*o);c.scale(scale,scale)
 c.drawImage(leaf,825,150,550,750,0,-246,1100/3,500)
 const f=Math.cos(Math.PI*o),lift=Math.sin(Math.PI*o)
 c.save();c.transform(f,-.15*lift,0,1,0,0)
 if(f>.001)cover(158,0,316)
 else if(f<-.001){c.scale(-1,1);c.drawImage(leaf,275,150,550,750,-1100/3,-246,1100/3,500);if(settle<1){c.scale(-1,1);paperShape(298,0,26,8);c.fillStyle="#f9e5bc";c.fill()}}
 c.restore()
 if(o>.5&&settle<1){
 const r=ease((o-.5)*1.7+.15*settle)
 c.save();c.transform(Math.sin(r*Math.PI/2),.2*(1-r),0,1,0,0)
 c.scale(-1,1);paperShape(298,0,26,8);c.clip();c.scale(-1,1)
 c.drawImage(leaf,-550,-346,1100,700);c.restore()}
 c.restore()
 if(settle>0)controls(settle)
}
function newRound(){
 ticket++;gesture=null;animation=null;silence()
 stopFX()
 cache.clear();layer=null;ready=showing=home=false
 v.style.display='none';document.body.classList.remove('reading11')
 fresh9();startMode(false);fit()
}
function show(items){
 words=items.map(x=>words10[x.id]);imgs=items.map(x=>pics10[x.id][x.artId])
 home=false;ready=showing=true;page=last=0;cache.clear();layer=null
 document.body.classList.add('reading11');align11()
 v.style.display='block';ac=ctx
 snapshot(0)
 const id=++ticket
 let begin
 function step11(n){
 if(id!==ticket)return
 if(!part.complete){requestAnimationFrame(step11);return}
 if(begin==null){begin=n;finalSound12()}
 let t=(n-begin)/1000
 if(t>=3.15){showing=false;paint();return}
 machine(t);requestAnimationFrame(step11)
 }
 requestAnimationFrame(step11)
}
const guide=['指を離すと自動でめくれます','指に合わせてめくれます','指に合わせて紙がしなります','少し引くと自動でめくれます']
let style19=2,gesture=null,animation=null,cache=new Map(),ticket=0
function snapshot(i){
 if(!cache.has(i)){
 const old=page,ctx=c;page=i
 const cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height
 c=cv.getContext('2d');c.scale(1.5,1.5);spread();c=ctx;page=old
 cache.set(i,cv)
 if(cache.size>3)for(const key of cache.keys())if(Math.abs(key-page)>1)cache.delete(key)
 }
 return cache.get(i)
}
function flip(d,q){
 if(!words[page+d]||q<=0){paint();return}
 const old=snapshot(page),next=snapshot(page+d)
 background();controls(1);c.save();layout20();if(q>=1){c.drawImage(next,0,0,1100,700);c.restore();return}
 c.drawImage(old,0,0,1100,700)
 c.save();c.translate(550,346);c.scale(d,1)
 c.save();paperShape(298,0,26,8);c.clip();c.scale(d,1);c.drawImage(next,-550,-346,1100,700);c.restore()
 const sine=Math.sin(Math.PI*q),curve=[.04,0,1.04,.64][style19]*sine
 const angle=Math.PI*q
 const side=q<.5?1:-1
 c.save();c.scale(side,1);paperShape(298,0,26,8);c.clip()
 let shadow=c.createLinearGradient(0,0,Math.max(10,295*Math.abs(Math.cos(angle))+40*sine),0)
 shadow.addColorStop(0,'rgba(65,32,6,'+(.29*sine)+')');shadow.addColorStop(.77,'rgba(65,32,6,'+(.16*sine)+')');shadow.addColorStop(1,'#49240600')
 c.fillStyle=shadow;c.fillRect(0,-200,310,400);c.restore()
 let x=0,z=0
 const count=100,w=298/count
 for(let j=0;j<count;j++){
 const u=(j+.5)/count,a=angle+curve*(.5-u)
 const dx=Math.cos(a)*w,dz=Math.sin(a)*w
 const face=dx>0?d:-d,src=dx>0?old:next
 const xx=550+face*(j*w),y=-(.119-.24*(zoom20-1))*z,stretch=1+z*.00018
 const sw=Math.max(.05,Math.abs(dx))+.5
 c.save();c.translate(x,y);c.scale(dx>=0?1:-1,stretch)
 c.beginPath()
 const tt=1-u
 const top=-161*tt**3-3*195*tt*tt*u-3*183*tt*u*u-171*u**3
 const bot=182*tt**3+3*137*tt*tt*u+3*155*tt*u*u+169*u**3
 c.rect(-.25,top,sw,bot-top);c.clip()
 c.fillStyle='#f9e8c6';c.fillRect(-.25,-200,sw,400)
 c.save();if(face<0){c.translate(sw-.5,0);c.scale(-1,1)}
 c.drawImage(src,(xx-(face<0?w:0))*1.5,146*1.5,w*1.5,600,-.25,-200,sw,400);c.restore()
 c.fillStyle='rgba(74,37,6,'+(.19*Math.sin(a)**4)+')';c.fillRect(-.25,-200,sw,400)
 c.restore();x+=dx;z+=dz
 }
 c.restore();c.restore()
}
function settle19(d,from,commit){
 if(!words[page+d]){paint();return}
 let id=++ticket,begin=performance.now(),dur=commit?[445,400,530,335][style19]*(1-from*.7):130+from*180
 animation=id;if(commit)effect(11)
 function frame(n){
 if(id!==ticket)return
 let t=clamp((n-begin)/dur)
 if(t>=1){if(commit)page+=d;animation=null;paint();return}
 flip(d,from+((commit?1:0)-from)*(style19===3?1-(1-t)**2:ease(t)))
 requestAnimationFrame(frame)}
 requestAnimationFrame(frame)
}
function clear19(){
 gesture=null;animation=null;ticket++;showing=false;if(typeof speechSynthesis!=="undefined")speechSynthesis.cancel();silence();paint()
}
btn.forEach((b,i)=>b.onclick=()=>{if(i===4)return replay();home=false;size=i;zoom20=1+i/10;clear19()})
function point19(e){
 let r=v.getBoundingClientRect()
 return [(e.clientX-r.left)*1100/r.width,(e.clientY-r.top)*764/r.height-32]
}
v.onpointerdown=e=>{
 if(!ready||showing||gesture||animation||e.isPrimary===false||e.button>0)return
 const [x,y]=point19(e)
 if(home||y>=613){
 let action=home?(Math.abs(x-550)<180&&Math.abs(y-450)<45?'back':null):Math.abs(x-314)<178?'home':Math.abs(x-786)<178?'again':null
 if(action){gesture={id:e.pointerId,x,y,action};v.setPointerCapture(e.pointerId)}return}
 if(y<326-202*zoom20||y>326+219*zoom20)return
 silence()
 gesture={id:e.pointerId,x,y,start:performance.now(),drag:false,far:0,d:0,q:0}
 v.setPointerCapture(e.pointerId)
}
function move19(e){
 let g=gesture;if(!g||g.action||e.pointerId!==g.id)return
 const [x,y]=point19(e),dx=g.x-x,dy=y-g.y,h=Math.abs(dx)
 g.far=Math.max(g.far,Math.hypot(dx,dy))
 if(!g.drag&&h>=20&&h>Math.abs(dy)*.7)g.drag=true
 if(!g.drag)return
 g.d=Math.sign(dx);g.h=h
 g.q=clamp((h-15)/(style19===3?245:378))
 if(!g.d||!words[page+g.d]){paint();return}
 if(style19===3&&h>=54){gesture=null;settle19(g.d,Math.min(g.q,.16),true);return}
 if(style19)flip(g.d,g.q)
}
v.onpointermove=move19
v.onpointerup=e=>{
 move19(e)
 let g=gesture;if(!g||e.pointerId!==g.id)return
 gesture=null
 if(g.action){const [x,y]=point19(e);if(Math.hypot(x-g.x,y-g.y)>30)return
 if(g.action==='home'){home=true;clear19()}else newRound();return}
 if(g.drag){
 if(!g.d||!words[page+g.d]){paint();return}
 const fast=performance.now()-g.start<310&&g.h>=58
 settle19(g.d,style19?g.q:0,style19===0?g.h>=48:style19===3?false:g.h>=115||fast)
 }else if(g.far<=24){
 if(Math.abs(g.x-550)>333*zoom20){if(Math.abs(g.y-326)<90)settle19(g.x<550?-1:1,0,true);return}
 if(Math.abs(g.y-326)<192*zoom20){
 say(words[page].word)}
 }
}
v.onlostpointercapture=v.onpointercancel=e=>{if(gesture?.id===e.pointerId)clear19()}
return {show}
})()

art.src='assets/printer.png';