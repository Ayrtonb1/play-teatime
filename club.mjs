import {seeded,shuffle} from './engine.mjs'

export const levels=[90,70,50,30,10,1]
const words='TEATIME BISCUIT BROLLY PUDDING SCONES TRAM POSTBOX TUESDAY BRISTOL LONDON QUEUE TICKET RAILWAY PLUMBER CHEDDAR CRICKET SEASIDE STATION KETTLE'.split(' ')
const days='Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split(' ')
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const shape=['●','▲','■','◆']
const names='Jo Asha Nia Dan Mo Eve Max Tom Pat Rhys Ali Kit'.split(' ')

// A puzzle factory produces the answer and the explanation from the same
// parameters. Distractors and their order are deterministic for a UK date.
function makeQuestion(kind,r){
 const int=(min,max)=>min+Math.floor(r()*(max-min+1))
 const pick=list=>list[int(0,list.length-1)]
 const sample=list=>shuffle(list,r).slice(0,4)
 const [a,b,c,d]=sample(names)
 const word=pick(words)
 const ask=(prompt,answer,why,other,clue='')=>{
  const wrong=[...new Set(other.map(String))].filter(x=>x!==String(answer))
  const choices=shuffle([String(answer),...shuffle(wrong,r).slice(0,3)],r)
  return {prompt,clue,choices,right:choices.indexOf(String(answer)),why}
 }
 const num=(prompt,n,why,clue='',wrong=[])=>ask(prompt,n,why,[...new Set([...wrong,n+1,n-1,n+2,n-2,n+3,n-3])].filter(x=>x>=0&&x!==n).slice(0,4),clue)
 switch(kind){
 case 0:{
  const i=int(1,word.length-2)
  return ask('Which letter fills the gap in the second copy?',word[i],'Put '+word[i]+' back to spell '+word+'.',alphabet.split(''),word+'   '+word.slice(0,i)+'_'+word.slice(i+1))
 }
 case 1:{
  const [x,y]=sample(shape)
  return ask('Keep alternating. What comes next?',y,'The symbols come in pairs of '+x+' then '+y+'.',shape,[x,y,x,y,x,'?'].join('  '))
 }
 case 2:{
  const items=sample(words.filter(w=>w.length!==6))
  const unique=items.find(w=>items.filter(t=>t.length===w.length).length===1)
  if(!unique)return ask('Which word has five letters?','QUEUE','Q · U · E · U · E makes five.',['CHEESE','TEA','POST'])
  return ask('Which word has '+unique.length+' letters?',unique,unique.split('').join(' · ')+' makes '+unique.length+'.',items)
 }
 case 3:{
  const n=int(2,7),s=int(2,5)
  return num('Keep adding the same amount. What comes next?',n+4*s,'Add '+s+' each time.',[n,n+s,n+2*s,n+3*s,'?'].join('   '))
 }
 case 4:{
  const n=int(0,6)
  return ask('If yesterday was '+days[n]+', what day is it tomorrow?',days[(n+2)%7],'Today is '+days[(n+1)%7]+', so tomorrow is '+days[(n+2)%7]+'.',days)
 }
 case 5:{
  const n=int(2,6)
  return num('How many triangles are there?',n,'Count only the three-sided shapes.',shuffle([...Array(n).fill('▲'),'●','■','◆'],r).join(' '))
 }
 case 6:{
  const n=int(2,7)
  return num('You overtake the runner in position '+n+'. What position are you in now?',n,'You take their old place. There are still '+(n-1)+' runners ahead.')
 }
 case 7:{
  const i=int(0,12),s=int(2,3)
  return ask('Which letter keeps the same alphabet step?',alphabet[i+4*s],'Move forward '+s+' letters each time. '+alphabet[i+3*s]+' leads to '+alphabet[i+4*s]+'.',alphabet.slice(i+4*s-2,i+4*s+3).split(''),[0,1,2,3].map(x=>alphabet[i+x*s]).join('   ')+'   ?')
 }
 case 8:{
  const w=pick(words.filter(x=>new Set(x).size>=4))
  return ask('Read this backwards. Which letter is second?',w.at(-2),'Reversing it gives '+[...w].reverse().join('')+'.',[...w],w)
 }
 case 9:{
  const n=int(3,8),k=int(2,7)
  return num('A café has '+n+' tables. Each has '+k+' chairs. One chair per table is taken. How many chairs are free?',n*(k-1),'Each table has '+(k-1)+' spare chairs. Multiply by '+n+'.','',[n*k-1,n*k,n+k])
 }
 case 10:{
  return ask(a+' is taller than '+b+'. '+c+' is shorter than '+b+'. '+d+' is taller than '+a+'. Who is second tallest?',a,'From tallest to shortest, the order is '+[d,a,b,c].join(', ')+'.',[a,b,c,d])
 }
 case 11:{
  const n=int(2,5),k=int(1,n)
  return num('I have '+n+' pairs of socks. I lose '+k+' individual socks. How many socks are left?',n*2-k,'Start with '+n*2+' individual socks, then take away '+k+'.')
 }
 case 12:{
  const n=int(5,12),k=int(2,5)
  return num('A row of '+n+' fence posts has a gap of '+k+' metres between neighbours. How far apart are the first and last posts, in metres?',(n-1)*k,'There are '+(n-1)+' gaps between '+n+' posts. Each is '+k+' metres.','',[n*k,(n-2)*k,n*k-1])
 }
 case 13:{
  const i=int(0,6),n=int(15,40)
  return ask('Today is '+days[i]+'. Which day will it be in '+n+' days?',days[(i+n)%7],'Remove whole weeks. You only need to move forward '+n%7+' days from '+days[i]+'.',days)
 }
 case 14:{
  const n=int(4,10),k=int(3,9)
  return num(a+' is number '+n+' from the front of a queue and number '+k+' from the back. How many people are there?',n+k-1,'Add the positions and subtract one because both counts include '+a+'.')
 }
 case 15:{
  const n=int(3,9)
  return num('You cut a straight ribbon '+n+' times, one piece at a time. You then cut every piece in half once. How many pieces now?',2*(n+1),'The first cuts make '+(n+1)+' pieces. Halving each doubles that count.','',[n*2,n+2,n*2+1])
 }
 case 16:{
  const n=int(4,12),s=int(1,4)
  return num('Each jump grows by one. Fill the gap.',n+4*s+6,'The jumps are '+[s,s+1,s+2,s+3].join(', ')+'.',[n,n+s,n+2*s+1,n+3*s+3,'?'].join('   '))
 }
 case 17:{
  const n=int(3,9),delta=int(2,6)
  return num('Two tickets cost £'+(n*2+delta)+' together. One costs £'+delta+' more than the other. How much is the cheaper one, in pounds?',n,'Take away the extra £'+delta+', then split £'+n*2+' equally.','',[2*n,n+delta,delta])
 }
 case 18:{
  const n=int(4,9)
  return num(n+' friends each shake hands once with every other friend. How many handshakes take place?',n*(n-1)/2,'Each of the '+n+' people shakes '+(n-1)+' hands. Divide by two because a handshake involves two people.','',[n*(n-1),n*n,n*(n+1)/2])
 }
 case 19:{
  const n=int(3,8),s=int(2,4)
  return num('A bell takes '+n*s+' seconds from its first chime to its '+(n+1)+'th chime. At that steady pace, how many seconds from the first to the 12th?',11*s,'There are '+n+' gaps of '+s+' seconds. Twelve chimes have eleven gaps.','',[12*s,10*s,12*s-1])
 }
 case 20:{
  const w=pick(words.filter(x=>new Set(x).size>=4)),n=int(3,8)*w.length+int(1,w.length-1)
  return ask('Repeat this word without spaces. Which letter is in position '+n+', counting from 1?',w[n%w.length-1],'After '+Math.floor(n/w.length)+' full repeats, take letter '+n%w.length+' of '+w+'.',[...w],w)
 }
 case 21:{
  const n=int(2,7)
  return num('A drawer has plenty of socks in each of '+n+' colours. Picking blind, how many must you take to guarantee three of one colour?',2*n+1,'You could take two of each colour first. The next sock must make a trio.','',[n+2,n*3,n*2])
 }
 case 22:{
  const x=int(12,26),y=int(3,9)
  return num('In '+y+' years, '+a+' will be twice as old as '+b+' is today. '+b+' is '+x+'. How old was '+a+' '+y+' years ago?',2*x-2*y,'The future age is '+2*x+'. Go back '+(2*y)+' years to reach the date in the question.','',[2*x-y,2*x,2*(x+y)])
 }
 case 23:{
  const n=int(3,6),k=int(2,6)
  return num('A square floor is '+(n+2)+' tiles wide. Only the outer ring is blue. How many blue tiles would '+k+' identical floors need?',(4*n+4)*k,'One border has four corners plus four sides of '+n+' non-corner tiles. Multiply by '+k+'.','',[4*n*k,4*(n+2)*k,n*n*k])
 }
 case 24:{
  const n=int(3,8)
  return num('Write every whole number from 1 to '+n+'9. How many times do you write the digit '+n+'?',11+n,'It appears '+(n+1)+' times in the units column and ten times in the tens column. Count both digits in '+n+n+'.','',[n+10,n+9,n*2])
 }
 case 25:{
  const k=int(1,5),n=int(3,8)
  return num('I have '+n+' more 5p coins than 10p coins. They total '+(15*k+5*n)+'p. How many coins do I have?',2*k+n,'Remove the '+n+' extra coins. The remaining '+15*k+'p makes '+k+' pairs worth 15p each.','',[k+n,k,2*k])
 }
 case 26:{
  const n=int(4,8)
  return num('How many squares of all sizes have sides along the lines of a 2 by '+n+' grid of unit squares?',3*n-1,'There are '+2*n+' small squares and '+(n-1)+' squares of size 2 by 2.','',[n*2,n*3,n*4])
 }
 case 27:{
  const n=int(5,10)
  return num('A cube is painted all over, then cut into '+n+' equal parts along each edge. How many little cubes have exactly two painted faces?',12*(n-2),'Only edge pieces away from the corners qualify. There are 12 edges with '+(n-2)+' such cubes each.','',[12*n,12*(n-1),8*(n-2)])
 }
 case 28:{
  const step=pick([4,6,8,10]),stripe=step*3/2,n=int(3,7)
  return num('Seats numbered in multiples of '+step+' are gold. Multiples of '+stripe+' are striped. Counting from seat 1 to '+3*step*n+', how many are gold without stripes?',2*n,'There are '+3*n+' gold seats. Multiples of '+3*step+' have both markings, so subtract '+n+'.','',[n,n*3,n*4])
 }
 case 29:{
  const n=int(3,9),k=int(2,6)
  return num('A train passes a post in '+n+' seconds and clears a '+n*k+' metre platform in '+n*2+' seconds. How long is the train, in metres?',n*k,'It takes one train length to pass a post. In twice the time it covers the train and platform, so their lengths match.','',[n*k*2,k,n*n])
 }
 case 30:{
  const n=int(4,8)
  return num('How many two-digit numbers have digits that differ by exactly '+n+'?',19-2*n,'There are '+(10-n)+' pairs of digits '+n+' apart. Each works in both orders except the one starting with zero.','',[20-2*n,10-n,18-2*n])
 }
 case 31:{
  const n=int(3,7),m=n+1
  return num('A robot starts on square 1. Each jump goes forward '+n+' squares or back '+m+'. What is the fewest jumps to reach square 2? It may go beyond either end.',2*n-1,n+' forward jumps and '+(n-1)+' backwards give a net gain of one. Each backward jump cancels one forward jump plus one more square, so fewer cannot work.','',[2*n+1,n+1,n-1])
 }
 case 32:{
  const n=int(3,6),m=n*2
  return num('How many different ways can you choose two non-neighbouring seats from a single straight row of '+m+' seats?',(m-1)*(m-2)/2,'There are '+m*(m-1)/2+' pairs in all. Subtract the '+(m-1)+' neighbouring pairs.','',[m*(m-1)/2,m*(m-2)/2,(m-2)*(m-3)/2])
 }
 case 33:{
  const n=int(3,7)
  return num('Every number from 1 to '+n+'9 is printed on a ticket. How many tickets have no repeated digit and no zero?',9+8*n,'The nine single digits count. For each of '+n+' possible tens digits, eight non-zero units digits are different.','',[9*n,9+9*n,8*n])
 }
 case 34:{
  const i=int(0,3),list=[a,b,c,d]
  const order=[list[i],list[(i+1)%4],list[(i+2)%4],list[(i+3)%4]]
  const [p,q,s,t]=order
  return ask('Four people line up. '+p+' comes before '+s+' but is not next to '+s+'. '+q+' comes immediately before '+s+'. '+t+' is not at either end. Who is last?',s,t+' must be inside the line. '+q+' must be just before '+s+', and '+p+' must come earlier, leaving '+s+' last.',list)
 }
 case 35:{
  const n=int(4,8),k=n*n+int(0,n*2)
  return num(k+' lamps start off. On pass 1 you toggle every lamp, on pass 2 every second lamp, and so on up to pass '+k+'. How many finish on?',n,'A lamp changes once per divisor of its number. Only squares have an odd number of divisors. The last square here is '+n*n+'.')
 }
 }
}

export function newClub(key,avoid=[]){
 const day=Date.parse(key+'T00:00:00Z')/86400000
 const r=seeded('club:'+key)
 const puzzles=levels.map((level,i)=>{
  const kinds=Array.from({length:6},(_,n)=>6*i+n)
  // Reshuffle each six-day block, avoiding repeats across its boundary.
  const batch=Math.floor(day/6)
  const draw=b=>shuffle(kinds,seeded('rotation:'+i+':'+b))
  const order=draw(batch)
  if(order[0]===draw(batch-1)[5])[order[0],order[1]]=[order[1],order[0]]
  const kind=Number.isFinite(day)?order[((day%6)+6)%6]:shuffle(kinds.filter(k=>!avoid.includes(k)),r)[0]
  return {kind,level,...makeQuestion(kind,r)}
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
