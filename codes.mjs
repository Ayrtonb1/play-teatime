import {shelf,family,range,join,abc,letters,sum,unique,reverse,mod} from './question.mjs'
export const codes=shelf()
const add=(level,id,fn)=>family(codes,level,id,t=>{
 const {ask,num,int,take}=t
 const [a,b,c,d]=take(range(9).map(i=>i+1)),x=int(0,25),s=take(letters,5),k=int(2,6)
 const seq=(p,values,why)=>num(p,values.at(-1),why,join(values.slice(0,-1))+'  ?')
 const alpha=(p,n,why,clue)=>ask(p,abc(n),why,range(7).map(i=>abc(n+i-3)),clue)
 const card=fn({a,b,c,d,x,s,k,seq,alpha,...t})
 if(['display','keypad','binary'].includes(id))card.diagram=true
 return card
})
add(90,'alternate',({s:[a,b],ask})=>ask('What follows if the two letters keep taking turns?',b,'After '+a+' comes '+b+'.',letters,join([a,b,a,b,a,'?'])))
add(90,'lost-digit',({a,b,c,d,num})=>num('Which number disappeared from the copy?',c,'Compare the third place in each.',a+''+b+c+d+'   '+a+b+'?'+d))
add(90,'lift',({seq,a,b})=>seq('The lift goes down the same number of floors each time. Where next?',range(5).map(i=>a+b*(4-i)),'It drops '+b+' floors each time.'))
add(90,'alphabet-index',({alpha,x})=>alpha('If A is 1 and B is 2, which letter is '+(x+1)+'?',x,'Count from A to '+abc(x)+'.','A  B  C  …'))
add(90,'phone',({num,int})=>{
 const i=int(0,25),key='22233344455566677778889999'[i]
 return num('Which phone key would you use for '+abc(i)+'?',+key,'Find '+abc(i)+' in the group on key '+key+'.','2 ABC   3 DEF   4 GHI\n5 JKL   6 MNO   7 PQRS\n8 TUV   9 WXYZ')
})
add(90,'spell-code',({ask,a,b,c,d})=>{
 const n=['zero','one','two','three','four','five','six','seven','eight','nine']
 return ask('Which ticket matches the announcement?',''+a+b+c,'Read each digit separately.',[''+a+c+b,''+b+a+c,''+c+b+a,''+a+b+d],[a,b,c].map(i=>n[i]).join(' · '))
})
add(70,'skip-letters',({x,k,alpha})=>alpha('Follow the same alphabet step, wrapping after Z.',x+4*k,'Move forward '+k+' each time.',join(range(4).map(i=>abc(x+i*k)))+'  ?'))
add(70,'double',({a,b,seq})=>seq('Each number is multiplied by the same whole number. What comes next?',range(4).map(i=>(a+1)*(b%3+2)**i),'Multiply by '+(b%3+2)+' each time.'))
add(70,'shift-lock',({a,b,c,d,ask})=>{
 const key=[a,b,c,d],apply=k=>key.map(x=>(x+k)%10).join('')
 return ask('Click every wheel forward once. 9 rolls to 0. What will the lock read?',apply(1),'Each wheel moves independently.',[apply(-1),apply(2),reverse(apply(1))],apply(0))
})
add(70,'third-repeat',({s:[a,b,c],ask})=>ask('Which letter is missing in the repeated three-letter block?',b,'The block is '+a+b+c+'.',letters,a+b+c+' '+a+'?'+c+' '+a+b+c))
add(70,'stamp',({a,b,c,num})=>num('A ticket’s check digit is the last digit of the sum of the others. What goes in the box?',(a+b+c)%10,'The digits add up to '+(a+b+c)+'.',join([a,b,c,'□'])))
add(70,'reorder',({s:[a,b,c,d],ask})=>ask('Read these labels in the order 3, 1, 4, 2.',c+a+d+b,'Start with '+c+', then '+a+', then '+d+' and '+b+'.',[c+b+d+a,c+a+b+d,a+c+d+b],join([a,b,c,d])))
add(50,'two-rails',({a,b,c,seq})=>seq('One sequence uses the odd slots and one the even slots. Each adds a fixed amount. Fill slot seven.',[a,b+40,a+c,b+42,a+2*c,b+44,a+3*c],'Read every other term starting with '+a+' and add '+c+'.'))
add(50,'growing-gap',({a,k,seq})=>seq('Each jump is one bigger than the previous jump. What comes next?',range(5).map(i=>a+k*i+i*(i-1)/2),'The fourth jump is '+(k+3)+'.'))
add(50,'window',({x,alpha})=>alpha('These three-letter windows slide along the alphabet. Which letter starts the next window?',x+6,'The last letter of each group starts the next. Continue at A after Z.',join([0,2,4].map(i=>abc(x+i)+abc(x+i+1)+abc(x+i+2)))+'  ?'))
add(50,'symbol-sum',({a,b,c,s:[x,y],num})=>num('How much is the last line worth?',2*a+b,x+' is '+a+' and '+y+' is '+b+'.',x+' + '+x+' = '+2*a+'\n'+x+' + '+y+' = '+(a+b)+'\n'+y+' + '+x+' + '+x+' = ?'))
add(50,'train-carriages',({a,b,c,num})=>num('The machine joins two digits, then subtracts the smaller digit. What does it print for the last pair?',10*b+c-Math.min(b,c),'Join to get '+(10*b+c)+' and subtract '+Math.min(b,c)+'.',a+' : '+b+' → '+(10*a+b-Math.min(a,b))+'\n'+b+' : '+c+' → ?'))
add(50,'symbol-substitution',({a,b,c,d,s:[x,y,z],ask})=>ask('Each letter always stands for one digit. Read the bottom line.',''+c+a+b,z+' is '+c+', '+x+' is '+a+' and '+y+' is '+b+'.',[''+a+c+b,''+b+c+a,''+c+b+a],x+y+' = '+a+b+'     '+y+z+' = '+b+c+'\n'+z+x+y+' = ?'))
add(30,'fibonacci',({a,b,seq})=>seq('Each new term uses the same operation on the last two. What follows?',[a,b,a+b,a+2*b,2*a+3*b,3*a+5*b],'Add the last two terms.'))
add(30,'pair-swap',({s:[a,b,c,d],ask})=>ask('Apply the same rearrangement to the four different letters.',b+a+d+c,'Swap the letters in each pair.',[d+c+b+a,c+d+a+b,b+c+d+a],'1234 → 2143\n'+a+b+c+d+' → ?'))
add(30,'bidirectional',({alpha,x,k})=>alpha('The letters move alternately forward two and back one, wrapping at the ends. What follows?',x+4,'After the last move back one, move forward two.',join([0,2,1,3,2].map(i=>abc(x+i)))+'  ?'))
add(30,'display',({a,b,c,num})=>{
 const bars=[6,2,5,5,4,5,6,3,7,6]
 return num('A digital display uses the segment counts below. How many segments light up for '+a+b+c+'?',bars[a]+bars[b]+bars[c],[a,b,c].map(i=>bars[i]).join(' + ')+'.','Digit   0 1 2 3 4 5 6 7 8 9\nBars    6 2 5 5 4 5 6 3 7 6')
})
add(30,'suitcase',({a,b,c,num})=>{
 const n=[a,b,c].sort((x,y)=>x-y)
 return num('Use these digits once each. Subtract the smallest possible three-digit code from the largest.',99*(n[2]-n[0]),reverse(n.join(''))+' minus '+n.join('')+'.',join([a,b,c]),[100*(n[2]-n[0]),90*(n[2]-n[0])])
})
add(30,'machine',({a,b,c,num})=>num('A machine doubles its input and then adds '+b+'. What went in?',a*10+c,'Subtract '+b+' before halving.', ' ?  →  '+(20*a+2*c+b)))
add(10,'pair-reading',({a,b,c,ask})=>{
 const s=''+a+a+a+b+b+c,out='3'+a+'2'+b+'1'+c
 return ask('Write each run as its length followed by its digit. How is this string recorded?',out,'There are three '+a+'s, two '+b+'s and one '+c+'.',[a+'3'+b+'2'+c+'1','3'+a+'2'+b+c,'2'+a+'2'+b+'2'+c],s)
})
add(10,'loop-machine',({a,b,k,num})=>{
 const step=n=>n%2?n+k*2+1:n/2,x=[10*a+b]
 for(let i=0;i<4;i++)x.push(step(x.at(-1)))
 return num('An even number halves. An odd one gains '+(k*2+1)+'. What is shown after four moves?',x[4],x.join(' → ')+'.','Start on '+x[0],x.slice(0,4))
})
add(10,'go-back',({x,k,alpha})=>alpha('Letters were shifted forward by the number alongside them. What was the original middle letter?',x,'Step back '+k+' from '+abc(x+k)+', wrapping at A.',abc(x+2)+'2   '+abc(x+k)+k+'   '+abc(x+5)+'5'))
add(10,'binary',({int,num})=>{
 const n=int(7,31)
 return num('The lights are worth 16, 8, 4, 2 and 1 from the left. Only solid dots count. What total is lit?',n,'Add '+[16,8,4,2,1].filter(w=>n&w).join(' + ')+'.',join([...n.toString(2).padStart(5,'0')].map(c=>+c?'●':'○')))
})
add(10,'balance-symbols',({a,b,s:[x,y],num})=>num('What is the value of '+y+'?',b,'The second line adds one extra '+x+', worth '+a+'. Subtract that from the first total.',x+' + '+y+' = '+(a+b)+'\n'+x+' + '+x+' + '+y+' = '+(2*a+b)))
add(10,'keypad',({a,b,c,ask})=>{
 const n=[a,b,c],s=n.join(''),flip=x=>10-x
 return ask('Turn the keypad upside down, keeping the same three finger positions. What do you now enter?',n.map(flip).join(''),'Each old and new key sums to ten.',[s,reverse(s),reverse(n.map(flip).join(''))],'1 2 3\n4 5 6\n7 8 9\nOld code '+s)
})
add(1,'cyclic-difference',({a,b,c,d,num})=>{
 const n=[a,b,c,d],trail=[n]
 for(let i=0;i<3;i++){const p=trail.at(-1);trail.push(p.map((x,j)=>Math.abs(x-p[(j+1)%4])))}
 return num('Replace every digit simultaneously by its distance from its right neighbour, wrapping round. What is the first digit after three rounds?',trail[3][0],trail.map(a=>a.join('')).join(' → ')+'.',join(n))
})
add(1,'written-length',({a,b,c,num})=>{
 const l=[4,3,3,5,4,4,3,5,5,4],s=[a,b,c],n=sum(s.map(i=>l[i]))
 return num('Say the digits separately. Write down the letter count of each name, then say those new digits. How many letters this time?',sum(s.map(i=>l[l[i]])),'The counts are '+s.map(i=>l[i]).join(', ')+'. Their names have lengths '+s.map(i=>l[l[i]]).join(', ')+'.',s.join(''),[n])
})
add(1,'units-cycle',({int,pick,num})=>{
 const x=pick([2,3,7,8]),n=int(8,42),cycle=range(4).map(i=>x**(i+1)%10)
 return num('Multiply '+n+' copies of '+x+' together. What is the last digit?',cycle[(n-1)%4],'The last digits cycle through '+cycle.join(', ')+'. Count in fours.','',cycle)
})
add(1,'two-buttons',({a,b,c,num})=>{
 const n=a*10+b
 return num('Two buttons add '+c+' or double the display. Use each exactly once. How far apart are the two possible results?',c,'Doing the addition first doubles the extra '+c+' as well. That is the whole difference.','Start on '+n,[2*c,n,n+c])
})
add(1,'key-count',({a,b,c,num})=>{
 const x=[a,b,c].sort((a,b)=>a-b),n=222*sum(x)
 return num('Make all six possible three-digit numbers using each digit once per number. What is their sum?',n,'Every digit occurs twice in every position. Multiply '+sum(x)+' by 222.',join([a,b,c]),[111*sum(x),222*(sum(x)-1),222*(sum(x)+1),221*sum(x)])
})
add(1,'overlap-code',({a,b,c,d,ask,mix})=>{
 const s=''+a+b+c+d
 return ask('These are all the neighbouring pairs of a four-digit PIN, in a muddle. What is the PIN?',s,'Only '+a+' never ends a pair. Follow it through the linked pairs.',[reverse(s),''+a+c+b+d,''+a+b+d+c,''+b+c+d+a],join(mix([s.slice(0,2),s.slice(1,3),s.slice(2)])))
})
