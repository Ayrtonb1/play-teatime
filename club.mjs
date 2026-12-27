import {seeded,shuffle} from './engine.mjs'
import {levels,pack,range,editions,mod} from './question.mjs'
import {wordplay} from './wordplay.mjs'
import {pictures} from './pictures.mjs'
import {codes} from './codes.mjs'
import {logic} from './logic.mjs'
import {everyday} from './everyday.mjs'
import {numbers} from './numbers.mjs'

export {levels}
export const collection={wordplay,pictures,codes,logic,everyday,numbers}
const topics=Object.keys(collection)
const six=range(6)
const order=(list,key)=>shuffle(list,seeded('edition-1:'+key))
const epoch=Date.UTC(2026,11,27)
// Related tricks go in non-neighbouring six-day blocks, even across the
// wrap. Different names alone don't make two letter shifts feel different.
export const related=[
 'opposite quarter-turn keypad','reflection fold','stepper exit-map',
 'stack-front min-blocks unseen','overprint tile-xor checker-flips',
 'grid-routes largest-path','runs facing','outline squares ribbon-frame',
 'spot odd-count','diagonal line-wins','missing-type lost-digit',
 'odd-tickets alternating-read two-rails','reverse-alphabet go-back spelt-stair',
 'skip-letters bidirectional window','phone keyboard','word-clock word-wheel third-repeat',
 'alphabet-sandwich in-place inversions','scrabble-cancel paired-off palindrome',
 'ransom vowel-track letter-price','initials booking','length written-length',
 'anagram one-delete','paired-ends heart-letter','pair-swap reorder strand',
 'symbol-sum balance-symbols','machine opposite-ops','loop-machine cyclic-difference',
 'lift growing-gap fibonacci','stamp digit-sum','birthday-count sequences',
 'spare-ticket one-lie locked-room','three-siblings families','parcel owns',
 'spare-colour two-teams last-train','table circular','whisper relay bookends',
 'unnamed queue-ends','league knockout','race-last chase','paint hats',
 'late movie cross-midnight','relay-time clock-gain','forecast dates weekday-month',
 'clock-mirror clock-angle','tea-tray stops shopping','pages digit-uses last-page',
 'bookmarks intervals extra-slice','postage change-coins','return-ticket change',
 'tea-towels substitute counterpoints','no-neighbours diagonals','remainders biscuits',
 'odd-one odd-sum multiples','carry value','crossing late-starter round-trip'
].map(s=>s.split(' '))

function arrange(){
 const all=new Map(),decks={}
 for(const topic of topics){
  decks[topic]=collection[topic].map((pool,i)=>{
   const deck=Array(6).fill(null)
   for(const f of pool)all.set(f.name,{f,deck})
   return deck
  })
 }
 // Try each rotation of every group, undoing a placement if a later
 // group needs that same topic and difficulty in the same block.
 const groups=related.slice().sort((a,b)=>b.length-a.length)
 function place(i){
  if(i===groups.length)return true
  const group=groups[i],entries=group.map(k=>all.get(k))
  for(const start of order(six,group[0])){
   const positions=entries.map((_,j)=>(start+j*6/group.length)%6)
   if(entries.some(({deck},j)=>deck[positions[j]]))continue
   entries.forEach(({deck,f},j)=>{deck[positions[j]]=f})
   if(place(i+1))return true
   entries.forEach(({deck},j)=>{deck[positions[j]]=null})
  }
  return false
 }
 if(!place(0))throw Error('No valid quiz rotation')
 for(const topic of topics)decks[topic].forEach((deck,i)=>{
  const spare=order(collection[topic][i].filter(f=>!deck.includes(f)),topic+i)
  for(const slot of six)if(!deck[slot])deck[slot]=spare.pop()
 })
 return decks
}
const decks=arrange()
const draw=(stage,topic,block)=>{
 const deck=decks[topic][stage]
 const family=deck[mod(block,deck.length)]
 const slot=Math.floor(block/deck.length)
 const index=order(range(editions),family.name)[mod(slot,editions)]
 return {family,index}
}

// Every six-day block puts each topic at every difficulty exactly once.
// Shuffle the rows and columns of a Latin square, rejecting a boundary
// where a level would repeat yesterday’s topic. Close the cycle as well.
function calendar(){
 const rows=[]
 const cycle=editions*6
 const conflicts=(a,b)=>b&&a.some((topic,i)=>topic===b[i])
 for(let block=0;block<cycle;block++){
  const r=seeded('teatime-calendar:'+block)
  let group
  do{
   const labels=shuffle(topics,r),columns=shuffle(six,r)
   group=shuffle(six,r).map(shift=>columns.map(i=>labels[(i+shift)%6]))
  }while(conflicts(group[0],rows.at(-1))||
         (block===cycle-1&&conflicts(group.at(-1),rows[0])))
  rows.push(...group)
 }
 return rows
}
const schedule=calendar()
export function newClub(key,avoid=[]){
 const day=(Date.parse(key+'T00:00:00Z')-epoch)/86400000
 const daily=Number.isInteger(day),block=Math.floor(day/6)
 const r=seeded('practice:'+key)
 const list=daily?schedule[mod(day,schedule.length)]:shuffle(topics,r)
 const puzzles=levels.map((level,i)=>{
  const topic=list[i]
  const {family,index}=daily?draw(i,topic,block):{
   family:shuffle(collection[topic][i].filter(f=>!avoid.includes(f.name)),r)[0],
   index:Math.floor(r()*editions)
  }
  const {answer,wrong,...card}=pack(family)[index]
  const choices=order([answer,...wrong],key+family.name)
  return {kind:family.name,topic,level,...card,choices,right:choices.indexOf(answer)}
 })
 return {puzzles,index:-1,answers:[],deadline:null}
}
export const clubScore=g=>g.answers.filter(x=>x.correct).length
export function nextPuzzle(g,timed,now){
 if(g.index>=levels.length||g.index>=g.answers.length)return
 g.index++
 g.deadline=timed&&g.index<levels.length?now+30000:null
}
export function choose(g,i,now){
 const p=g.puzzles[g.index]
 if(!p||g.answers[g.index])return
 const expired=g.deadline!==null&&now>=g.deadline
 if(!expired&&!p.choices[i])return
 const a={choice:expired?null:i,correct:!expired&&i===p.right}
 g.answers.push(a)
 g.deadline=null
 return a
}
