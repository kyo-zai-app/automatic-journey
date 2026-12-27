const snap=buffer(1448,800),ease=(x,a,b)=>E(Math.max(0,Math.min(1,(x-a)/(b-a))))
let idx=0,clock=0,last=0,autoMode=true,paused=false,stamp=-1,move=-1,slot=-1,ready=false
let jobs=[],supplyAt=[],lockedAt=[],accepted=0,tried=false
let speed=[1,1,1,1],active=speed.slice(),phase=0,rest=0,after=0
let sound=true
const preset=[180,110,120,120]
const msByWord={"いぬ": 554, "ねこ": 706, "りんご": 719, "くるま": 688, "ひまわり": 916, "ぞう": 578, "うさぎ": 790, "みかん": 709, "いす": 611, "かさ": 595, "うし": 623, "かめ": 554, "いちご": 731, "ほん": 557, "めがね": 771, "うま": 559, "しか": 599, "きりん": 662, "ひつじ": 751, "すいか": 836, "さる": 630, "くま": 513, "とら": 521, "わに": 709, "へび": 636, "りす": 611, "ねずみ": 788, "たぬき": 738, "きつね": 754, "かえる": 674, "あり": 511, "はち": 636, "せみ": 653, "とんぼ": 674, "まど": 620, "もも": 637, "なし": 654, "め": 469, "はな": 597, "くち": 588, "て": 410, "あし": 600, "なす": 657, "にんじん": 837, "だいこん": 811, "たまねぎ": 823, "かたつむり": 936, "あひる": 683, "からす": 719, "すずめ": 800, "ひよこ": 756, "にわとり": 876, "くつ": 585, "ぼうし": 740, "くつした": 818, "てぶくろ": 839, "かばん": 642, "つくえ": 658, "とけい": 704, "はさみ": 764, "えんぴつ": 892, "ほうちょう": 874, "そうじき": 957, "せんぷうき": 1109, "れいぞうこ": 1045, "いえ": 533, "き": 464, "ふね": 586, "ひこうき": 896, "しんかんせん": 1154, "しょうぼうしゃ": 1126, "きゅうきゅうしゃ": 1058, "せんろ": 807, "しんごう": 914, "やま": 628, "うみ": 602, "にじ": 578, "くも": 586, "ほし": 645, "つき": 590, "あめ": 575, "ゆき": 661}
function showTime(){
 const [p,f,r,t]=speed
 const base=550+2290/p+1010/f+200+Math.max(910/t,480/t+940/r)
 const times=cfg.ids.map(id=>list[id]).map(w=>base+(sound?msByWord[w.join('')]:0))
 const fmt=x=>(x/1000).toFixed(2)+'秒'
 $('avg').textContent=(sound?'平均 約':'約')+fmt(times.reduce((a,b)=>a+b)/times.length)
 $('spanTime').textContent=sound?'読み上げ込み　最短 '+fmt(Math.min(...times))+' 〜 最長 '+fmt(Math.max(...times)):'音声オフ・全問共通'
}
function setRates(vals){
 speed=Array.from({length:4},(_,i)=>{
 let el=$('r'+i);el.value=vals[i]??100;$('o'+i).textContent=el.value+'%';return el.value/100
 })
 showTime()
 try{localStorage.setItem('p310-play09tempo',JSON.stringify(speed.map(x=>Math.round(x*100))))}catch{}
}
let saved;try{saved=JSON.parse(localStorage.getItem('p310-play09tempo'))}catch{}
setRates(cfg.rates)
$('normal').hidden=true; for(let i=0;i<4;i++)$('r'+i).disabled=true;for(let i=0;i<4;i++)$('r'+i).oninput=()=>setRates([0,1,2,3].map(j=>+$('r'+j).value))
$('normal').onclick=()=>setRates([])
function reset(i){
 if(!cfg.round)prepare(i)
pages11.length=i;jobs=[];supplyAt=Array(4).fill(-1000);lockedAt=[];accepted=0;tried=false;back=null;meterAt=-1000;phase=rest=after=0
 selected=-1;idx=i;let p=plan9(i);q=p.id;next9=cfg.round&&i+1>=cfg.round?null:plan9(i+1);$('progress').textContent=(i+1)+' / '+(cfg.round||'∞');read=false;waiting=false;word=list[q];count=0;tray=p.tiles.slice();held=null;stamp=move=-1;slot=-1;clock=0
}
function busy(i){return jobs.some(j=>j.slot===i)||clock-supplyAt[i]<360}
function returning(){return jobs.some(j=>j.miss&&clock-j.move<640)}
function add(i,from=null){
 if(i<0||busy(i)||returning()||accepted>=word.length||!tray[i])return
 const miss=tray[i]!==word[accepted]
 jobs.push({slot:i,move:clock,origin:from,miss,target:accepted})
 if(!miss)accepted++
}
function frame(dt){
 clock+=dt
 if(autoMode)demoStep()
 if(back&&clock-back.at>=170)back=null
 jobs=jobs.filter(j=>{
 if(clock-j.move<(j.miss?1080:550))return true
 if(!j.miss){
 tray[j.slot]=plans[idx].fill[j.target]||''
 effect(0);meterAt=j.move+550;supplyAt[j.slot]=meterAt;lockedAt[j.target]=meterAt;count++
 if(count===word.length){stamp=meterAt;active=speed.slice();dt=clock-stamp}
 }
 return false
 })
 if(stamp>=0){
 let [press,fall,rise,paper]=active
 let before=2290/press,end=before+1010/fall,age=clock-stamp
 const prevPhase=phase;phase=age<before?age*press:Math.min(3300,2290+(age-before)*fall)
 for(const [at,id] of [[120,3],[2285,4],[2630,5]])if(prevPhase<at&&phase>=at)effect(id)
 if(prevPhase<1080&&phase>=1080)effect(1)
 if(age>=end){
 if(!read){read=true;say(word.join(''),true)}
 else if(!waiting)rest+=dt
 if(rest>200){if(!after)effect(2);if(next9&&after<480/paper&&rest-200>=480/paper)effect(6);after=rest-200}
 if(after>=(next9?Math.max(910/paper,480/paper+940/rise):830/paper)){
 if(!next9){draw();advance9(true);return}
 advance9(true)}
 }
 }
 draw()
}
function run(now){
 if(!paused&&ready&&!loading10)frame(Math.min(70,now-last))
 last=now;requestAnimationFrame(run)
}
let style=1,back=null,read=false,waiting=false,serial=0
