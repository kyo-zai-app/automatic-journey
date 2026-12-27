
const v=document.getElementById('v'),out=v.getContext('2d'),art=new Image(),E=x=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,x))))/2,pi=Math.PI
const $=s=>document.getElementById(s),buffer=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),work=buffer(1564,1086),c=work.getContext('2d')
let t=0,running=true,mode=0,prev=0,hand=false,drag=null,base=buffer(1448,1086),gear=buffer(168,168),rack=buffer(48,1500)
const clip=(g,x,y,w,h,r=0)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.clip()}
function grad(g,x,y,w,h,colors,vert=false){
 let a=g.createLinearGradient(x,y,x+(vert?0:w),y+(vert?h:0));colors.forEach((f,i)=>a.addColorStop(i/(colors.length-1),f));g.fillStyle=a;g.fillRect(x,y,w,h)
}
function circle(g,x,y,r,col){g.beginPath();g.arc(x,y,r,0,pi*2);g.fillStyle=col;g.fill()}
function letter(x,y,k,size=148){
 c.fillStyle='#162c35';c.font='bold '+size+'px "Hiragino Maru Gothic ProN","Noto Sans CJK JP","Yu Gothic",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(k,x,y-9)
}
function piece(x,y,k,s=1){
 c.save();c.translate(x,y);c.scale(s,s)
 clip(c,-111,-106,222,212,25)
 grad(c,-111,-106,222,212,['#b65d20','#f3ae54','#b36022'],true)
 clip(c,-105,-100,210,200,22)
 grad(c,-105,-100,210,200,['#fff6dc','#ffe6b2','#f9d693'],true)
 letter(0,0,k,156);c.restore()
}
function glow(x,y,w,h,color,a,blend='screen'){
 c.save();c.globalCompositeOperation=blend;c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=a;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function mechanism(h,right){
 c.save()
 let axis=right?1320:194
 c.translate(axis,0);if(right)c.scale(-1,1)
 c.save();clip(c,right?-128:-139,342,right?289:233,457)
 grad(c,-140,342,302,457,['#142831','#233943','#142732','#213541','#0d1f29'])
 grad(c,-51,342,78,457,['#0f1c24','#09141a','#1c2a30','#0e171e'])
 const pitch=22,r=12*pitch/(2*pi)
 c.save();clip(c,-50,342,26,457)
 c.translate(-35,626+h%pitch)
 c.beginPath()
 for(let n=-14;n<10;n++)for(let [x,k] of [[8,-.5],[8,-.26],[-6,-.18],[-6,.18],[8,.26],[8,.5]])c.lineTo(x,(n+k+.5)*pitch)
 c.lineTo(12,260);c.lineTo(12,-346);c.closePath();c.lineWidth=2;c.strokeStyle='#562606';c.stroke();c.clip()
 grad(c,-7,-351,20,700,['#fdda85','#cb781b','#a15b10']);c.restore()
 // Piston rod, sliding collar and crosshead
 grad(c,-15,342,30,286+h,['#341909','#c68e57','#ffeac4','#bb946f','#6e4828','#381e11'])
 for(let y of [370,514]){
 grad(c,-17,y+h,34,7,['#442c13','#dca255','#73481e'])
 }
 const y=626+h
 grad(c,-21,y-73,42,50,['#31190d','#ab5e22','#f0ac52','#7e421d'])
 grad(c,-24,y-73,48,12,['#ffda81','#b2712c','#693616'],true)
 grad(c,-36,y-19,220,38,['#64300c','#ffdb79','#e79e32','#924913','#49270e'],true)
 c.drawImage(art,168,597,54,59,-27,y-29,54,59)
 c.restore()
 c.save();c.translate(-35-r,626);c.rotate(h/r);c.scale(.84,.84)
 c.beginPath()
 for(let j=0;j<12;j++)for(let [a,R] of [[-.5,42],[-.24,42],[-.15,55],[.15,55],[.24,42],[.5,42]])c.lineTo(R*Math.cos((j+a)*2*pi/12),R*Math.sin((j+a)*2*pi/12))
 c.closePath();c.lineJoin='round';c.strokeStyle='#4f2509';c.lineWidth=4;c.stroke();c.fillStyle='#e49629';c.fill();c.lineWidth=1.8;c.strokeStyle='#ffd375';c.stroke()
 c.save();c.beginPath();c.arc(0,0,39,0,2*pi);c.clip();c.drawImage(art,-118,-626);c.restore()
 for(let i=0;i<3;i++){c.rotate(2*pi/3);circle(c,29,0,3,'#8f4615');circle(c,29,1,1.4,'#ffd68c')}
 c.restore();c.restore()
}
let meterAt=-1000
function progress(n,total){return n/total}
function gauge(u){
 c.save();c.translate(78,91);c.rotate(1.5*pi*u);c.shadowColor='#6d341578';c.shadowBlur=2;c.shadowOffsetY=1.7
 c.strokeStyle='#332415';c.lineCap='round';c.lineWidth=3.3;c.beginPath();c.moveTo(-27,28);c.lineTo(14,-14);c.stroke();circle(c,14,-14,5,'#4e3824')
 c.beginPath();c.moveTo(-35,36);c.lineTo(-25,26);c.lineWidth=1.5;c.stroke();circle(c,-27,28,3,'#412819');circle(c,-27,28,1.4,'#deaf56');circle(c,0,0,8,"#382215");circle(c,0,0,5,"#ae7232");circle(c,-2,-2,2,"#fff0ac");c.restore()
}
function puff(x,Y,t,d){
 if(t<=0||t>=1)return
 c.save();c.globalCompositeOperation='screen'
 for(let j=0;j<10;j++){let u=Math.max(0,(t-j*.032)/(1-j*.032)),r=4+u*24
 let a=x+d*(u*65+Math.sin(j*8)*u*20),b=Y-u*u*73+Math.cos(j*15)*u*31
 let g=c.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'#fff9dc');g.addColorStop(1,'#fff9dc00')
 c.fillStyle=g;c.globalAlpha=.26*Math.sin(pi*u)*(1-u);c.fillRect(a-r,b-r,r*2,r*2)}
 c.restore()
}
function lamp(f){c.save();c.translate(-39,1); glow(141,408,125,153,'#3e3024',.34*(1-f),'multiply')
 glow(140,381,57,22,'#704027',.24*(1-f),'multiply')
 glow(140,381,52,21,'#fff8cb',f)
 glow(140,383,97,71,'#ffc354',.59*f)
 glow(134,448,148,142,'#ffb13f',.79*f)
 glow(153,501,181,154,'#ed9033',.44*f)
 glow(154,546,88,78,'#ffc463',.55*f)
 glow(248,411,47,120,'#fda041',.35*f)
 glow(129,346,64,33,'#ffb638',.36*f)
c.restore()}
let uniform=true;
