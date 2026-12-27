let revision=0
const playing=new Set(),names=['文字の装着','押印','紙送り','スタンプの溜め','蒸気','下降','上昇','読み上げ','カタカタ','完成の光','本の着地','紙めくり','よくできました'],defaults=[100,100,100,60,70,50,50,120,100,100,100,100,100],mixKey='p310-m34-play12-audio'
let mix={on:names.map(()=>true),vol:defaults.slice(),steam:1,master:100}
try{
 const a=JSON.parse(localStorage.getItem(mixKey)||localStorage.getItem('p310-m34-play09-audio'))
 if([8,names.length].includes(a?.on?.length)&&a.vol?.length===a.on.length&&[0,1,2].includes(a.steam)){
 mix.steam=a.steam;mix.master=a.master
 a.on.forEach((enabled,i)=>{mix.on[i]=enabled;mix.vol[i]=a.vol[i]})
 if(a.on.length===8){
 mix.on[12]=a.on[7]
 if(!a.on.slice(3,7).some(Boolean))for(let i=8;i<=11;i++)mix.on[i]=false
 }
 }
}catch{}
function stopFX(){revision++;for(const n of playing)n.stop();playing.clear()}
function route(node,j,scale=1){
 const g=ctx.createGain();g.gain.value=scale*mix.vol[j]/100*(j===7||j===12?1:mix.master/100);node.connect(g);g.connect(guard9)
}
const gains12=[1,1,1,1,1,1,1,1,.85,.78,1,.77,.85]
async function effect(j,preview=false,at=0,scale=gains12[j]){
 if(!ctx||(!preview&&!mix.on[j]))return
 const r=revision,key=['se3','se4','se2','wind','steam'+mix.steam,'down','up','いぬ','eff3','eff1','eff2','eff4','yoku'][j]
 const buf=await decoded[key]
 if(!buf||r!==revision)return
 const n=ctx.createBufferSource();n.buffer=buf;route(n,j,scale)
 playing.add(n);n.onended=()=>{playing.delete(n);n.disconnect()};n.start(Math.max(at,ctx.currentTime))
}
function finalSound12(){
 if(!ctx)return
 const base=ctx.currentTime
 for(const t of [.146,.406,.666,.926])effect(8,false,base+t)
 effect(9,false,base+1.285)
 effect(10,false,base+1.688)
 effect(12,false,base+1.665)
 effect(11,false,base+2.42,mix.on[12]&&mix.vol[12]>0 ? .42 : .77)
}
function refreshMix(save=true){
 $('master9').value=mix.master;$('mp9').textContent=mix.master+'%';sound=mix.on[7];$('audio').setAttribute('aria-pressed',sound);showTime()
 names.forEach((name,i)=>{
 $('e'+i).checked=mix.on[i];$('l'+i).value=mix.vol[i];$('pct'+i).textContent=mix.vol[i]+'%'
 })
 $('steam').selectedIndex=mix.steam
 if(save)try{localStorage.setItem(mixKey,JSON.stringify(mix))}catch{}
}
function initMix(){
 $('master9').oninput=e=>{mix.master=+e.target.value;refreshMix()}
 $('hear9').onclick=()=>{unlock();stopFX();effect(1,true)}
 for(let i of [0,3,1,4,5,2,6,7,12,8,9,10,11]){
 let row=document.createElement('div');row.className='strip'
 row.innerHTML='<label><input type="checkbox" id="e'+i+'"> '+names[i]+'</label><input type="range" aria-label="'+names[i]+'の音量" id="l'+i+'" min="0" max="100" step="5"><b id="pct'+i+'"></b><button id="p'+i+'">試聴</button>'
 if(i===4)row.innerHTML+='<select id="steam" aria-label="蒸気音"><option>S01 圧縮空気</option><option>S02 蒸気機関</option><option>S03 柔らかい蒸気</option></select>'
 $(i===7||i===12?'main9':i>=8?'finish12':'strips').append(row)
 if(i>=7)$('l'+i).max=150
 $('e'+i).onchange=e=>{stopFX();mix.on[i]=e.target.checked;refreshMix()}
 $('l'+i).oninput=e=>{mix.vol[i]=+e.target.value;refreshMix()}
 $('p'+i).onclick=()=>{unlock();stopFX();effect(i,true)}
 }
 $('steam').onchange=e=>{stopFX();mix.steam=e.target.selectedIndex;refreshMix()}
 for(let id of ['allOn','allOff','baseOnly'])$(id).onclick=()=>{
 stopFX();for(let i=0;i<12;i++){if(i===7)continue;mix.on[i]=id==='allOn'||id==='baseOnly'&&i<3;if(id==='baseOnly')mix.vol[i]=defaults[i]}refreshMix()
 }
 $('mixReset12').onclick=()=>{stopFX();mix={on:names.map(()=>true),vol:defaults.slice(),steam:1,master:100};refreshMix()}
 $('mixOpen').onclick=()=>{silence();if(held)drop(true);paused=true;stopFX();$('mixer').showModal()}
 $('mixDone').onclick=()=>$('mixer').close()
 $('mixer').onclose=()=>{stopFX();paused=false;document.body.classList.remove('menu');fit()}
 refreshMix(false)
}
let ctx,source,guard9
const decoded={}
function unlock(){
 if(!ctx){
 ctx=new (window.AudioContext||window.webkitAudioContext)()
 guard9=ctx.createWaveShaper()
 guard9.curve=Float32Array.from({length:4097},(_,i)=>{let x=i/2048-1;return Math.abs(x)<.85?x:Math.sign(x)*(.85+.14*Math.tanh((Math.abs(x)-.85)/.14))})
 guard9.connect(ctx.destination)
 for(const [k,b] of Object.entries(clips))decoded[k]=ctx.decodeAudioData(Uint8Array.from(atob(b),ch=>ch.charCodeAt(0)).buffer).catch(()=>null)
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
}
document.addEventListener('pointerdown',unlock,true)
document.addEventListener('touchend',unlock,true)
document.addEventListener('click',unlock,true)
function silence(){serial++;waiting=false;if(source){source.stop();source=null}}
async function say(text,whole=false){
 silence()
 if(!sound)return
 const token=serial
 waiting=whole
 try{
 unlock()
 const buf=await decoded[text]
 if(token!==serial)return
 const node=ctx.createBufferSource()
 node.buffer=buf;route(node,7);source=node
 node.onended=()=>{node.disconnect();if(token===serial){source=null;waiting=false}}
 node.start()
 if(whole)setTimeout(()=>{if(token===serial&&waiting)silence()},buf.duration*1000+1500)
 }catch(err){if(token===serial)waiting=false;console.warn(err)}
}
function speak(i){if(cfg.kana)say('tile:'+tray[i])}
$('audio').onclick=()=>{silence();mix.on[7]=!sound;refreshMix()}
