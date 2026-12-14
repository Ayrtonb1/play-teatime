// Pure puzzle logic, independent of the interface or storage.
export function seeded(key) {
  let a=2166136261
  for(const c of key) a=Math.imul(a^c.charCodeAt(0),16777619)
  return ()=>{
    let x=a=(a+0x6D2B79F5)|0
    x=Math.imul(x^x>>>15,x|1)
    x^=x+Math.imul(x^x>>>7,x|61)
    return ((x^x>>>14)>>>0)/4294967296
  }
}
export function shuffle(items,rand=Math.random){
  const out=Array.from(items)
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(rand()*(i+1))
    ;[out[i],out[j]]=[out[j],out[i]]
  }
  return out
}
const pick=(a,r)=>a[Math.floor(r()*a.length)]
const vowelCount=w=>(w.match(/[aeiou]/g)||[]).length
// Every draw hides at least one familiar six-letter or longer answer.
const seeds=`basket bridge market travel dinner silver golden listen forest orange spring garden button castle planet summer winter coffee church candle letter bottle pirate window rabbit bright lovely cheese kettle street pocket camera flower shower middle dragon settle gentle square school number cotton butter carbon marble pillow public pencil bubble writer butter family little palace banana ticket animal broken rescue magnet frozen course tennis rocket centre forest recent jacket danger signal wonder bakery secret cousin object picture country library plastic machine journey colours presents weather cabbage blanket achieve promise musical stadium history capital biscuit charity circuit crystal balance teacher kitchen station servant network captain harbour machine whistle dolphin freedom flowers express morning outside perfect diamond natural mystery chicken glasses flowers candles scratch costume fortune dancing tickets thunder strings blanket curious emperor weekend dentist drivers players vintage answers village pattern monitor uniform special hundred missing capture amazing stories charity channel concert rainbow bicycle bedroom postage ceiling railway factory harbour science present heating ability peanuts holiday changes candles popcorn silent triangle kindness building shopping calendar festival language mountain distance sunlight football laughter trousers carriage hospital children painting audience question surprise umbrella sandwich elephant treasure birthday upstairs shoulder cupboard triangle opposite daylight ordinary standard sandwich keyboard magazine document broccoli original learning medicine champion remember friendly lighting separate absolute announce combine creature swimming butterfly adventure favourite attention fantastic chocolate important education breakfast wonderful newspaper passenger furniture different direction beautiful astronaut dangerous signature yesterday rectangle brilliant afternoon community celebrate telephone detective orchestra pineapple discovery vegetable passports neighbour`.toLowerCase().split(/\s+/)
export function drawLetters(r){
  const total=pick([3,4,4,5],r)
  let word=pick(seeds.filter(w=>vowelCount(w)<=total&&w.length-vowelCount(w)<=9-total),r)
  while(word.length<9){
    const pool=vowelCount(word)<total?'aaaaeeeeeeiiiooou':'bccddffgghhjkllllmmnnnnppqrrrrssssttttvwwxyyz'
    const c=pick(pool,r)
    if(!word.includes(c+c)&&word.split(c).length<=2)word+=c
  }
  return shuffle(word.toUpperCase(),r)
}
export function fits(w,tiles){
  let rest=tiles.join('').toLowerCase()
  for(const c of w.toLowerCase()){
    const i=rest.indexOf(c)
    if(i<0)return false
    rest=rest.slice(0,i)+rest.slice(i+1)
  }
  return true
}
export function longest(tiles,words){
  const letters=tiles.join('').toLowerCase()
  let best=[]
  for(const w of words){
    if(w.length<(best[0]?.length||3)||!letters.includes(w[0])||!letters.includes(w[1]))continue
    if(!fits(w,tiles))continue
    if(w.length>best[0]?.length)best=[]
    if(best.length<4)best.push(w.toUpperCase())
  }
  return best
}
export function calculate(a,op,b){
  const x=({'+':a+b,'−':a-b,'×':a*b,'÷':a/b})[op]
  return x>0 && Number.isSafeInteger(x)?x:null
}
export const mixes={Small:[5,1,0],Mixed:[4,1,1],Big:[3,1,2]}
export function drawNumbers(r,mix=pick(['Small','Mixed','Mixed','Big'],r)){
  const pools=[[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5,6,7,8,9,10],[12,15,20,25,30,40],[50,75,100]]
  for(;;){
    const numbers=shuffle(pools.flatMap((pool,i)=>shuffle(pool,r).slice(0,mixes[mix][i])),r)
    // Enumerate reachable values by subsets. Keep a short proof for every answer.
    const solutions=new Map(), dp=[]
    for(let mask=1;mask<64;mask++){
      const d=dp[mask]=new Map()
      if(!(mask&(mask-1))){ d.set(numbers[Math.log2(mask)],[]);continue }
      if(mask.toString(2).replaceAll('0','').length>5)continue
      for(let sub=(mask-1)&mask;sub;sub=(sub-1)&mask){
        const other=mask^sub
        if(sub>other)continue
        for(const [x,px] of dp[sub])for(const [y,py] of dp[other]){
          const a=Math.max(x,y),b=Math.min(x,y)
          for(const op of ['+','−','×','÷']){
            const z=calculate(a,op,b)
            if(z===null || z>9999 || d.has(z))continue
            const path=[...px,...py,a+' '+op+' '+b+' = '+z]
            d.set(z,path)
            if(z>=101&&z<=999&&(!solutions.has(z)||solutions.get(z).length>path.length))solutions.set(z,path)
          }
        }
      }
    }
    const candidates=[...solutions.keys()].filter(z=>solutions.get(z).length===pickLength(mix,z))
    if(!candidates.length)continue
    const target=pick(candidates,r)
    return {numbers,target,proof:solutions.get(target),mix}
  }
}
function pickLength(mix,z){return mix==='Big'&&z%2?4:3}
export const wordScore=(w,max=9)=>w.length===max?10:w.length
export const numberScore=gap=>gap===0?10:gap<=5?7:gap<=10?4:0
export function ukDate(d=new Date()){
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(d)
  return p.split('/').reverse().join('-')
}
export function createGame(key,mix){
  return {key,letters:{tiles:drawLetters(seeded(key+'-letters')),used:[]},
    numbers:{...drawNumbers(seeded(key+'-123'),mix),steps:[],first:null,op:null}}
}
