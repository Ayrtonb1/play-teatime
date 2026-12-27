import {seeded,shuffle} from './engine.mjs'

export const range=n=>Array.from({length:n},(_,i)=>i)
export const sum=a=>a.reduce((x,y)=>x+y,0)
export const unique=a=>[...new Set(a)]
export const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export const reverse=s=>[...s].reverse().join('')
export const mod=(n,m)=>(n%m+m)%m
export const words=s=>s.split(' ')
export const people=words('Asha Kit Rhys Beth Idris Sam Tom Mo Eve Ali Nia Jo Pat Dan Flo Jay Finn Liz Rob Lou Ben Mia Toby Grace Anya Alfie Rose Hugo Max')
export const abc=n=>letters[mod(n,26)]
export const join=a=>a.join('  ')
export const grid=rows=>rows.map(join).join('\n')
export const levels=[90,70,50,30,10,1]
export const editions=16
export const shelf=()=>levels.map(()=>[])
export function family(book,level,name,generate){
 book[levels.indexOf(level)].push({name,generate})
}

// The same input always gives the same four options, answer and explanation.
export function tools(seed,v){
 const r=seeded(seed)
 const int=(a,b)=>a+Math.floor(r()*(b-a+1))
 const pick=a=>a[int(0,a.length-1)]
 const mix=a=>shuffle([...a],r)
 const take=(a,k=4)=>mix(a).slice(0,k)
 const ask=(prompt,value,why,others,clue='')=>{
  const answer=String(value)
  const wrong=unique([...others].map(String)).filter(x=>x!==answer)
  if(wrong.length<3)throw Error(seed+' needs distractors for '+prompt+' '+wrong)
  return {prompt,clue,answer,why,wrong:take(wrong,3)}
 }
 const num=(prompt,n,why,clue='',wrong=[])=>{
  const others=unique([...wrong,...[1,-1,2,-2,3,-3,4].map(d=>n+d)]).filter(x=>x>=0&&x!==n)
  return ask(prompt,n,why,others.slice(0,4),clue)
 }
 return {v,int,pick,mix,take,ask,num,names:take(people,6)}
}
const bank=new Map()
export function pack(f){
 if(bank.has(f.name))return bank.get(f.name)
 const seen=new Set(),cards=[]
 for(let k=0;cards.length<editions;k++){
  if(k>500)throw Error('Insufficient distinct examples for '+f.name+' ('+cards.length+')')
  const t=tools(f.name+'#'+k,cards.length)
  const q=f.generate(t)
  const identity=q.prompt+'|'+q.clue
  if(seen.has(identity))continue
  seen.add(identity)
  cards.push(q)
 }
 bank.set(f.name,cards)
 return cards
}
