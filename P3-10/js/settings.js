const units3=text=>text.match(/[きぎしじちぢにひびぴみり][ゃゅょ]|./gu)
const list=words10.map(d=>units3(d.word))
let q,count,word,tray,held,design=2,printed=false,hist=[],offset=0,raf
const ids=words10.map(x=>x.id), copy9=a=>JSON.parse(JSON.stringify(a))
function read9(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function store9(k,x){try{localStorage.setItem(k,JSON.stringify(x));return true}catch{return false}}
let cfg=read9('p310-learn09',{ids:ids.slice(0,42),round:5,seq:0,print:'B',dummy:true,arts:[0,1],tap:0,hint:0,pic:true,kana:true,rates:[180,110,120,120]}),draft,records=read9('p310-records09',null)
if(!Array.isArray(records)){
 const legacy=read9('records09',[]), keys=['inu','ringo','neko','kuruma','himawari']
 records=(Array.isArray(legacy)?legacy:[]).filter(r=>r?.data?.ids?.length&&r.data.ids.every(i=>keys[i])&&r.data.rates?.length===4).map(r=>({...r,data:{...r.data,print:'B',ids:r.data.ids.map(i=>words10.findIndex(w=>w.key===keys[i]))}}))
 store9('p310-records09',records)
}
function migrate10(obj){
 if(!obj||typeof obj!=='object')return false
 const keep=[0,1].filter(i=>Array.isArray(obj.arts)&&obj.arts.includes(i))
 const a=keep.length?keep:[0,1]
 if(JSON.stringify(obj.arts)===JSON.stringify(a))return false
 obj.arts=a;return true
}
if(migrate10(cfg))store9('p310-learn09',cfg)
if(Array.isArray(records)&&records.map(p=>migrate10(p?.data)).some(Boolean))store9('p310-records09',records)
let selected=-1,plans=[],bag=[],lastArt={},recent=[],history9=[],order=[],next9,finished=false
const center9=(i,n)=>782+360*(i-(n-1)/2),pos=i=>center9(i,tray.length)
function shuffle9(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function cycle9(a,last){let b=shuffle9(a);if(b.length>1&&b[0]===last)b.push(b.shift());return b}
function layout9(w,dummy){
 const pool=shuffle9([...new Set(list.flat())].filter(x=>!w.includes(x))).sort((a,b)=>recent.includes(a)-recent.includes(b))
 function take(){let x=pool.shift();recent=[x,...recent.slice(0,3)];return x}
 let orig=w.slice(0,4)
 if(dummy)while(orig.length<4)orig.push(take())
 let best,low=Infinity
 for(let k=0;k<48;k++){
 let a=shuffle9(orig)
 if((dummy||w.length>2)&&a.filter(x=>w.includes(x)).join('')===w.slice(0,4).join('')&&new Set(w.slice(0,4)).size>1)continue
 let path=w.slice(0,4).map(x=>a.indexOf(x)).join('')
 let score=Math.random()+history9.reduce((n,h)=>n+(h[0]===path[0]?0.35:0)+(h===path?1:0),0)
 if(score<low){low=score;best=a}
 }
 best??=orig.slice().reverse()
 history9.unshift(w.slice(0,4).map(x=>best.indexOf(x)).join(''));history9.length=Math.min(5,history9.length)
 return {tiles:best,fill:w.map((_,i)=>w[i+4]??(dummy&&i<w.length-1?take():''))}
}
function plan9(i){
 if(plans[i])return plans[i]
 if(!bag.length){
 const usable=cfg.ids.slice()
 bag=cfg.seq?usable:cycle9(usable,order[i-1])
 }
 let id=bag.shift();order[i]=id
 let artId=cycle9(cfg.arts,lastArt[id])[0];lastArt[id]=artId
 return plans[i]={id,artId,...layout9(list[id],cfg.dummy)}
}
let pages11=[],pulse11=0,spin11=0,level11=0
function fresh9(){pages11=[];plans=[];order=[];bag=[];finished=false}
function advance9(printed11=false){
 if(printed11&&cfg.round)pages11[idx]={...plans[idx]}
 if(cfg.round&&idx+1>=cfg.round&&pages11.some(Boolean)){
 paused=finished=true;held=null;album11.show(pages11.filter(Boolean));return
 }
 if(cfg.round&&idx+1>=cfg.round){
 finished=paused=true;$('result9').textContent='印刷したことばはありません';$('end9').showModal();return}
 reset(idx+1)
}
const teach9=$('learn'), labels9=id=>list[id].join('')
function estimate9(){
 const [p,f,r,t]=draft.rates.map(x=>x/100)
 const base=750+2290/p+1010/f+Math.max(910/t,480/t+940/r)
 const a=draft.ids.map(i=>base+(sound?msByWord[labels9(i)]:0)),sec=n=>(n/1000).toFixed(2)+'秒'
 $('time9').textContent=a.length?'次の入力まで 平均 '+sec(a.reduce((a,b)=>a+b)/a.length)+'（'+sec(Math.min(...a))+'〜'+sec(Math.max(...a))+'）':''
}
function cardState(){estimate9()
 $('total9').textContent=draft.ids.length+' / 82語'
 $('go9').disabled=!draft.ids.length
 $('info9').textContent=!draft.ids.length?'ことばを選んでください':$('seq9').selectedIndex?draft.ids.slice(0,4).map(labels9).join(' → ')+(draft.ids.length>4?' …':''):'ランダムに出題'
 for(let i of ids){
 let el=$('card'+i),on=draft.ids.includes(i);el.hidden=$('only9').checked&&!on;el.setAttribute('aria-pressed',on)
 }
 for(let n of [0,1,2,3,4,5,6]){
 let subset=ids.filter(i=>!n||list[i].length===n),k=subset.filter(i=>draft.ids.includes(i)).length,b=$('bulk'+n)
 b.disabled=!subset.length;b.setAttribute('aria-pressed',!k?'false':k===subset.length?'true':'mixed')
 b.textContent=(n?n+'枚':'すべて')+(k?' '+k+'/'+subset.length:'')
 }
}
function fill9(a){
 draft=copy9(a);$('print10').value=a.print||'B';$('only9').checked=false
 $('round9').value=a.round
 for(let k of ['seq','tap','hint'])$(k+'9').selectedIndex=a[k]
 for(let k of ['dummy','pic','kana'])$(k+'9').checked=a[k]
 for(let i=0;i<2;i++)$('art'+i).checked=a.arts.includes(i)
 a.rates.forEach((v,i)=>{$('rate9'+i).value=v;$('rate9'+i).oninput()})
 cardState()
}
function grab9(){
 draft.print=$('print10').value
 draft.round=+$('round9').value
 for(let k of ['seq','tap','hint'])draft[k]=$(k+'9').selectedIndex
 for(let k of ['dummy','pic','kana'])draft[k]=$(k+'9').checked
 draft.arts=[0,1].filter(i=>$('art'+i).checked)
 return copy9(draft)
}
function presets9(i=0){
 let el=$('records9');el.replaceChildren()
 records.forEach((a,j)=>el.add(new Option(a.name,j)))
 if(!records.length)el.add(new Option('未登録',''))
 el.selectedIndex=Math.max(0,i);el.onchange()
 for(let k of ['load','write','rename','delete'])$(k+'9').disabled=!records.length
}
function open9(){
 paused=true;held=null;selected=-1;stopFX();$('msg9').textContent=''
 fill9(cfg);presets9();teach9.showModal()
}
function setup9(){
 for(let v of [1,2,0])$('vol'+v).onclick=()=>{
 draft.ids=ids.filter(i=>!v||words10[i].vol===v);$('only9').checked=!!v;cardState();$('deck9').scrollTop=0
 }

 for(let n of [0,1,2,3,4,5,6,-1]){
 let b=document.createElement('button');b.id='bulk'+n;b.textContent='全解除';$('groups9').append(b)
 b.onclick=()=>{let sub=ids.filter(i=>!n||list[i].length===n)
 if(n===-1)draft.ids=[]
 else if(n&&sub.every(i=>draft.ids.includes(i)))draft.ids=draft.ids.filter(i=>!sub.includes(i))
 else draft.ids=[...new Set([...draft.ids,...sub])]
 cardState()}
 }
 const old=q
 for(let i of ids){
 let b=document.createElement('button');b.id='card'+i;let icon=buffer(180,130)
 icon.getContext('2d').drawImage(thumbs,180*(i%10),130*Math.floor(i/10),180,130,0,0,180,130)
 b.title='第'+words10[i].vol+'集'
 b.append(icon,labels9(i));$('deck9').append(b)
 b.onclick=()=>{draft.ids=draft.ids.includes(i)?draft.ids.filter(x=>x!==i):[...draft.ids,i];cardState()}
 }
 q=old
 ;['押印','下降','上昇','紙送り'].forEach((t,i)=>{
 let l=document.createElement('label');l.style.display='flex';l.innerHTML=t+'<input type="range" min="70" max="200" step="5" id="rate9'+i+'"><b></b>';$('speeds9').append(l)
 let el=$('rate9'+i);el.oninput=()=>{draft.rates[i]=+el.value;l.lastChild.textContent=el.value+'%';estimate9()}
 })
 for(let i=0;i<2;i++)$('art'+i).onchange=e=>{if(![0,1].some(j=>$('art'+j).checked))e.target.checked=true}
 $('only9').onchange=$('seq9').onchange=cardState
 $('records9').onchange=()=>{$('title9').value=records[$('records9').selectedIndex]?.name||''}
 for(let action of ['save','load','write','rename','delete'])$(action+'9').onclick=()=>{
 let i=$('records9').selectedIndex,name=$('title9').value.trim(),m=$('msg9'),r=copy9(records)
 if(action==='load'){fill9(r[i].data);m.textContent='呼び出しました';return}
 if(action==='save'&&r.length>=10){m.textContent='登録は10件までです';return}
 if(['save','rename'].includes(action)&&(!name||r.some((a,j)=>a.name===name&&(action==='save'||j!==i)))){m.textContent='別の登録名を入力してください';return}
 if(['write','save'].includes(action)&&!draft.ids.length){m.textContent='ことばを選んでください';return}
 if(action==='save')i=r.push({name,data:grab9()})-1
 if(action==='rename')r[i].name=name
 if(action==='write'){if(!confirm(r[i].name+' を上書きしますか？'))return;r[i].data=grab9()}
 if(action==='delete'){if(!confirm(r[i].name+' を削除しますか？'))return;r.splice(i,1);i=0}
 if(!store9('p310-records09',r)){m.textContent='保存できませんでした';return}
 records=r;presets9(i);m.textContent='登録内容を更新しました'
 }
 $('hundred9').onclick=()=>{for(let i=0;i<4;i++){let e=$('rate9'+i);e.value=100;e.oninput()}}
 $('teach').onclick=open9
 $('cancel9').onclick=()=>teach9.close()
 teach9.onclose=()=>{if(finished){$('end9').showModal();return}paused=false;document.body.classList.remove('menu');fit()}
 $('go9').onclick=()=>{cfg=grab9();ready=true;controls10.forEach(b=>b.disabled=false);store9('p310-learn09',cfg);setRates(cfg.rates);fresh9();teach9.close();startMode(false)}
 $('again9').onclick=()=>{$('end9').close();fresh9();startMode(autoMode)}
 $('edit9').onclick=()=>{$('end9').close();open9()}
 $('end9').oncancel=e=>e.preventDefault()
}

