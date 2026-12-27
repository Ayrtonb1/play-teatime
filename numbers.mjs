import {shelf,family,range,sum,join,unique} from './question.mjs'
export const numbers=shelf()
const add=(l,id,fn)=>family(numbers,l,id,t=>{
 const {int,take}=t
 const a=int(3,12),b=int(2,9),c=int(2,6),n=int(10,48),k=int(3,7)
 return fn({...t,a,b,c,n,k,row:take(range(21).map(i=>i+1))})
})
add(90,'biggest',({row,ask})=>ask('Which number is largest?',Math.max(...row),'In order, they are '+row.sort((a,b)=>a-b).join(', ')+'.',row,join(row)))
add(90,'middle-number',({n,c,num})=>num('Which number sits halfway between '+(n-c)+' and '+(n+c)+'?',n,'Move '+c+' places in from either end.'))
add(90,'odd-one',({n,take,mix,ask})=>{
 const row=mix([2*n+1,...take(range(49).map(x=>2*x),3)])
 return ask('Which number cannot be split into two equal whole numbers?',2*n+1,'Only '+(2*n+1)+' is odd.',row,join(row))
})
add(90,'pairs',({n,b,num})=>num('How many complete pairs can you make from '+(2*n+b%2)+' identical buttons?',n,'Each pair needs two buttons. '+(b%2?'One is left over.':'They all pair up.')))
add(90,'sum-choice',({a,b,c,ask})=>{
 const x=a+b+c
 return ask('Which sum makes '+x+'?',a+' + '+(b+c),a+' plus '+(b+c)+' gives '+x+'.',[b+' + '+(a+c+1),c+' + '+(a+b-1),(a+1)+' + '+(b+c+1)])
})
add(90,'value',({n,b,num})=>num('What is the value of the '+b+' in the hundreds column here?',100*b,'That position is worth '+b+' hundreds.',String(b*100+n),[b,10*b,1000*b]))
add(70,'closest',({n,k,b,ask,mix})=>{
 const row=mix([n-1,n+k,n-b,n+k+2])
 return ask('Which is nearest to '+n+'?',n-1,'It is just one away.',row,join(row))
})
add(70,'fraction',({n,b,num})=>num('What is a quarter of '+4*n+'?',n,'Split into four equal groups.','',[2*n,n+4,n-4]))
add(70,'missing-sign',({a,b,ask,pick})=>{
 const x=a+7,y=b,op=pick(['+','−','×','÷'])
 const left=op==='÷'?x*y:x,answer={'+':x+y,'−':x-y,'×':x*y,'÷':x}[op]
 return ask('Which sign makes this true?',op,left+' '+op+' '+y+' gives '+answer+'.',['+','−','×','÷'],left+'  ?  '+y+'  =  '+answer)
})
add(70,'remainders',({n,k,num})=>num('Pack '+n+' eggs in boxes of '+k+'. How many eggs are in the part-filled box, or zero if there is none?',n%k,Math.floor(n/k)+' full boxes use '+(n-n%k)+' eggs.'))
add(70,'difference',({row,num})=>num('How far apart are the biggest and smallest numbers?',Math.max(...row)-Math.min(...row),'Take '+Math.min(...row)+' from '+Math.max(...row)+'.',join(row)))
add(70,'carry',({n,b,num})=>num('Add '+b+' to the number below. Which digit ends up in the tens place?',Math.floor((n+b)/10),'The sum is '+(n+b)+'.',String(n)))
add(50,'odd-sum',({n,a,num})=>num('How many odd numbers are there from '+n+' through '+(n+a)+'?',range(a+1).filter(i=>(n+i)%2).length,'The odd numbers are '+range(a+1).map(i=>i+n).filter(i=>i%2).join(', ')+'.'))
add(50,'total-gap',({a,b,num})=>num('Two badges cost £'+(2*a+b)+' together. One costs £'+b+' more. What is the cheaper price in pounds?',a,'Set aside the extra £'+b+' and split the remaining £'+2*a+' equally.'))
add(50,'digit-sum',({v,num})=>{
 const n=v+2
 return num('What is the smallest two-digit number with digits adding to '+n+'?',Math.max(1,n-9)*9+n,'Make the tens digit as small as possible while keeping the units digit at most nine.')
})
add(50,'scores',({n,b,num})=>num('A game awards 3 points for a win and 1 for a draw. With '+b+' draws and '+(3*n+b)+' points, how many wins?',n,'Remove the '+b+' draw points and divide the rest by three.'))
add(50,'plain-mean',({a,b,c,num})=>num('Three numbers average '+(a+b)+'. Two are '+(a+b-c)+' and '+(a+b+2)+'. What is the third?',a+b+c-2,'Their total must be '+3*(a+b)+'. Subtract the two known numbers.'))
add(50,'intervals',({a,b,num})=>num('A row of '+a+' fence posts has a gap of '+b+' metres between neighbours. How many metres from first to last?',(a-1)*b,'There are '+(a-1)+' gaps. Multiply by '+b+'.','',[a*b,a+b]))
add(30,'inclusion',({a,b,c,num})=>num('A club has '+(a+c)+' swimmers and '+(b+c)+' runners. Exactly '+c+' do both and everyone does at least one. How many members?',a+b+c,'Subtract the '+c+' counted twice from the two totals.'))
add(30,'digit-uses',({n,b,num})=>{
 const end=10*b+n%10,all=range(end).map(i=>String(i+1)).join('')
 return num('Number tickets 1 to '+end+'. How many times is the digit '+b+' printed?',all.split(String(b)).length-1,'There are '+Math.floor((end-b)/10+1)+' in the units column and '+(n%10+1)+' in the tens column.')
})
add(30,'spares',({a,b,num})=>num('There are plenty of beads in each of '+a+' colours. Picking blind, how many guarantee '+b+' of one colour?',a*(b-1)+1,'At worst you take '+(b-1)+' of every colour first. One more completes the set.','',[a*b,a+b,a*(b-1)]))
add(30,'opposite-ops',({a,b,c,num})=>num('A number is multiplied by '+b+' then reduced by '+c+'. The answer is '+(a*b-c)+'. What was the number?',a,'Add back '+c+' before dividing by '+b+'.'))
add(30,'pages',({n,num})=>num('A booklet is numbered from page 1 to '+n+'. How many individual digits does the printer use?',2*n-9,'Nine pages use one digit each and the remaining '+(n-9)+' use two.','',[n*2,n+9]))
add(30,'squares',({a,b,num})=>num('A rectangle is '+a+' squares wide and '+b+' high. How many unit lengths of tape go all the way round the outside once?',2*(a+b),'Add two widths and two heights.','',[a*b,a+b]))
add(10,'no-neighbours',({n,num})=>{
 const s=n-6
 return num('In a row of '+s+' seats, how many pairs of seats are not neighbours?',(s-1)*(s-2)/2,'Start with '+s*(s-1)/2+' pairs and subtract the '+(s-1)+' adjacent pairs.','',[s*(s-1)/2,s*(s-2),s*(s-1)/2-s])
})
add(10,'cube',({n,num})=>{
 const x=n-7
 return num('A cube painted all over is sliced into '+x+' equal parts along each edge. How many little cubes have exactly two painted faces?',12*(x-2),'Count only the edges, excluding both corners on each of 12 edges.','',[12*x,12*(x-1),8*(x-2)])
})
add(10,'sequences',({a,b,num})=>{
 const n=2*a+1
 return num('The sum of '+n+' consecutive whole numbers is '+n*(a+b)+'. What is the smallest?',b,'The centre is the average, '+(a+b)+'. Step back '+a+' to the first.')
})
add(10,'change-coins',({k,b,num})=>num('I have '+b+' more 5p coins than 10p coins and '+(15*k+5*b)+'p in total. How many coins?',2*k+b,'Remove the extra fives. The rest makes '+k+' pairs worth 15p each.'))
add(10,'multiples',({n,k,num})=>{
 const m=n+20
 k=k%2?k:k+1
 return num('How many multiples of '+k+' from 1 to '+m+' are odd?',Math.ceil(Math.floor(m/k)/2),'The odd multiples are '+range(Math.floor(m/k)).filter(i=>i%2===0).map(i=>(i+1)*k).join(', ')+'.')
})
add(10,'ribbon-frame',({a,b,num})=>num('A tiled floor measures '+(a+2)+' by '+(b+2)+' tiles. How many tiles touch the outer edge?',2*(a+b+2),'Remove the '+a+' by '+b+' inner rectangle from the full floor.','',[2*(a+b+4),2*(a+b)]))
add(1,'bulbs',({n,num})=>{
 const k=n+24
 return num(k+' bulbs start off. On pass 1 toggle every bulb, on pass 2 every second bulb, and so on to pass '+k+'. How many finish on?',Math.floor(Math.sqrt(k)),'Only perfect squares have an odd number of factors. Count squares up to '+k+'.')
})
add(1,'last-page',({n,num})=>{
 const k=n+15,answer=range(k).filter(i=>!String(i+1).includes('0')&&unique(String(i+1)).length===String(i+1).length).length
 return num('From 1 to '+k+', how many numbers have neither zero nor a repeated digit?',answer,'Exclude multiples of 10 and 11. That removes '+(k-answer)+' numbers.')
})
add(1,'jump',({a,b,num})=>{
 const n=a+b
 return num('Start at zero. You can jump forward '+n+' or back '+(n+1)+'. What is the fewest jumps to reach 1?',2*n-1,'Each backward jump cancels one forward jump plus one unit. One spare forward jump needs '+(n-1)+' such pairs.','',[n,n+1,2*n+1])
})
add(1,'coloured-blocks',({a,b,num})=>{
 const k=a+b+1
 return num('A tower has '+k+' layers. The top has one brick, the next three, then five and so on. Remove the top '+b+' layers. How many bricks remain?',k*k-b*b,'The first '+k+' odd numbers add to '+k+' squared. Subtract '+b+' squared.')
})
add(1,'diagonals',({n,num})=>{
 const k=n-5
 return num('A convex polygon has '+k+' corners. How many diagonals join non-neighbouring corners?',k*(k-3)/2,'Each corner can join '+(k-3)+' others. Multiply by '+k+' and halve to avoid counting twice.','',[k*(k-1)/2,k*(k-3),k*(k-2)/2|0])
})
add(1,'zeros',({n,num})=>{
 const k=n+13
 return num('Multiply all the whole numbers from 1 to '+k+'. How many zeros appear at the end?',Math.floor(k/5)+Math.floor(k/25),'Count factors of five. Multiples of 25 contribute a second five. There are plenty of twos.')
})
