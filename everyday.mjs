import {shelf,family,words,mod,range} from './question.mjs'
export const everyday=shelf()
const days=words('Monday Tuesday Wednesday Thursday Friday Saturday Sunday')
const months=words('January February March April May June July August September October November December')
const facing=words('north east south west')
const time=n=>String(Math.floor(mod(n,1440)/60)).padStart(2,'0')+':'+String(mod(n,60)).padStart(2,'0')
const add=(l,id,fn)=>family(everyday,l,id,t=>{
 const {int,ask}=t,h=int(1,22),m=int(0,11)*5,start=60*h+m
 const clock=(p,end,why,clue='',unit=15)=>ask(p,time(end),why,[-2,-1,1,2].map(i=>time(end+i*unit)),clue)
 return fn({...t,h,m,start,clock,i:int(0,6),a:int(3,12),b:int(2,8),k:int(1,5),n:t.names.find(n=>n!=='Jo')})
})
add(90,'stops',({n,a,b,num})=>num(n+' is on bus '+a+b+'. At the next stop '+a+' people get off and '+b+' get on. What is the bus number?',10*a+b,'It is still the same bus. The passenger count is a distraction.','',[a+b,a*b,b*10+a]))
add(90,'late',({clock,start,b})=>clock('The train due at '+time(start)+' is '+b*5+' minutes late. When will it arrive?',start+b*5,'Add the delay to the advertised arrival.', '',5))
add(90,'shopping',({a,b,num})=>num('A dozen rolls cost £'+a+'. How many rolls are in '+b+' dozen?',12*b,'A dozen means twelve. The price makes no difference.'))
add(90,'birthday',({ask,i,a,n})=>ask(n+' has a birthday in '+months[a-1]+'. Which month follows it?',months[a%12],'Move on one calendar month.',months,'Party on '+(i+2)+' '+months[a-1]))
add(90,'tea-tray',({a,b,num})=>num('There are '+(a+b)+' cups on a tray. You take '+a+'. How many have you taken?',a,'The question asks what you took. '+b+' cups are left behind.','',[b,a+b]))
add(90,'clock-face',({h,m,num})=>num('A digital clock reads '+time(h*60+m)+'. How many minutes past the hour is that?',m,'Read the two digits after the colon.','',[h,60-m]))
add(70,'forecast',({ask,i,n})=>ask(n+' says “Yesterday was '+days[i]+'.” What day is tomorrow?',days[(i+2)%7],'Today is '+days[(i+1)%7]+'.',days))
add(70,'queue',({n,a,b,num})=>num('In a queue of '+(a+b)+' people, '+n+' has '+a+' people ahead. How many are behind?',b-1,'Remove '+a+' people and '+n+' too.'))
add(70,'change',({a,b,num})=>num('A café charges '+(10*a+b)+'p. You pay with a £2 coin. How many pence should you get back?',200-10*a-b,'£2 is 200p. Subtract the bill.'))
add(70,'turn',({ask,i,k,n})=>ask(n+' faces '+facing[i%4]+' and turns right '+(4+k)+' times through a right angle. Which way now?',facing[(i+k)%4],'Four turns make a full circle. Take '+k+' more right turns.',facing))
add(70,'tea-towels',({a,b,num})=>num('One towel takes '+a+' minutes to dry. How many minutes for '+b+' towels drying side by side at exactly that rate?',a,'They dry at the same time.','',[a*b,a+b]))
add(70,'bookmarks',({a,b,num})=>num('Read from page '+a+' to page '+(a+b)+' including both. How many pages is that?',b+1,'You read the starting page as well as the next '+b+'.'))
add(50,'cross-midnight',({num,a,b})=>num('The coach leaves at '+time(1440-a*5)+' and arrives at '+time(b*5)+' the next morning. How many minutes is the journey?',5*(a+b),'Allow '+a*5+' minutes to midnight and '+b*5+' afterwards.'))
add(50,'dates',({i,a,b,ask})=>ask('It’s '+days[i]+'. Which day will it be '+(7*a+b)+' days from now?',days[(i+b)%7],'Ignore '+a+' full weeks and move ahead '+b+' days.',days))
add(50,'both-ways',({num,int})=>{
 const n=int(5,42)
 return num('A street has '+n+' houses on each side. Odds on one side, evens on the other, starting at 1 with no gaps. What’s the last odd number?',2*n-1,'Count in twos from 1 for '+n+' houses.')
})
add(50,'movie',({clock,start,a,b})=>clock('A film lasts '+(60+5*a)+' minutes, including the credits. It ends at '+time(start)+'. When did it start?',start-60-5*a,'Go back one hour and another '+5*a+' minutes.','',10))
// Standalone lateral questions. Each entry has its own premise and solution.
const counterpoints=[
 ['I press five piano keys together. Each note lasts two seconds and then stops. How many seconds of sound do I hear?',2,'All five start and stop together.',[5,7,10]],
 ['Theatre tickets are printed back to back, one ticket per side. I need 13 tickets. What is the fewest sheets I can use?',7,'Six sheets give twelve tickets. The thirteenth needs its own sheet.',[6,12,13]],
 ['A shop will exchange three empty jars for one full jar. I start with seven full jars. How many jars of jam can I eat in total?',10,'Eat seven, exchange six empties for two jars, then use the three empties for one last jar.',[8,9,11]],
 ['Four pairs of muddy boots are by the door. I clean all the left boots and half the right boots. How many boots are still dirty?',2,'Four right boots started dirty. Half of those are still dirty.',[1,4,6]],
 ['Every time the bell rings the desk lamp changes between on and off. It starts on. After 17 rings, what do I see?','Off','Each pair of rings cancels out. One ring is left over.',['On','Flashing','It varies']],
 ['I turn a paperback over without opening it. The spine is now on my right. Where was it before I flipped the book left to right?','Left','A left-to-right flip exchanges the sides.',['Right','Top','Bottom']],
 ['A gardener puts a pot in each corner of a square patio and one halfway along each side. How many pots in all?',8,'There are four corners and four midpoints.',[4,6,12]],
 ['A full bottle weighs 900 g. Half full, it weighs 500 g. How many grams does the empty bottle weigh?',100,'Half the liquid weighs 400 g. The full 800 g of liquid leaves 100 g for the bottle.',[50,400,450]],
 ['My train has ten carriages. I am in the fourth from the front. At the terminus the train reverses without turning round. Which carriage am I in from the new front?',7,'Six carriages were behind me. All six are now ahead of me.',[4,6,8]],
 ['Which item is definitely mine if every striped item is mine and every plain item is yours?','Striped tie','The stripes settle ownership. Nothing is said about checks or spots.',['Plain hat','Spotty bag','Check scarf']],
 ['A queue doubles in length each minute. At 11:16 it stretches the full length of the street. When was it a quarter of that length?','11:14','Go back a minute to halve the queue, then another to halve it again.',['11:12','11:15','11:08']],
 ['A rectangular table seats one at each end and two along each long side. Push two such tables together end to end. How many seats are still usable?',10,'The two seats at the join disappear. Twelve seats become ten.',[8,11,12]],
 ['My two gloves are in different drawers. One is in the top or middle drawer. The bottom drawer is empty. Where is the pair?','Top + middle','Two different drawers are needed and the bottom one is empty.',['Both top','Both middle','Top + bottom']],
 ['A quiz team gets a point for each correct answer and loses a point for each mistake. It answers all 10 questions and scores 4. How many answers were correct?',7,'Seven right and three wrong gives 7 minus 3, which is 4.',[4,6,8]],
 ['A café serves tea with or without milk, with or without sugar, and in a cup or a mug. How many different orders does that allow?',8,'There are two independent choices for each of three details. Multiply 2 by 2 by 2.',[3,6,9]],
 ['Three friends share a cake. Pat takes half, Jo takes half of what remains and Lee takes the rest. Who ends up with a quarter each?','Jo and Lee','After Pat takes half, Jo and Lee each get a quarter.',['Pat','Jo alone','Lee alone']]
]
add(50,'counterpoints',({ask,v})=>ask(...counterpoints[v]))
add(50,'freebie',({a,b,num})=>{
 const n=2*a+b
 return num('The baker gives you one free bun for every three you pay for. You pay for '+n+'. How many do you leave with?',n+Math.floor(n/3),'There are '+Math.floor(n/3)+' complete groups of three paid buns.')
})
add(30,'clock-mirror',({ask,h,m})=>{
 const stamp=v=>time(mod(v-60,720)+60),x=h%12*60+m
 return ask('In a mirror, a plain analogue clock looks like '+stamp(x)+'. What time is it really on a 12-hour clock?',stamp(-x),'Reflect both hands across the line from 12 to 6.',[-60,-30,30,60].map(k=>stamp(k-x)))
})
add(30,'weekday-month',({ask,i,a,n})=>ask('The first of a 31-day month is a '+days[i]+'. Which weekday falls on day '+(a+15)+'?',days[(i+a+14)%7],'Count '+(a+14)+' days after the first, removing whole weeks.',days))
add(30,'biscuits',({a,b,num})=>num('A tin holds '+(a*b+b-1)+' biscuits. Each break you eat '+b+' or whatever is left. How many breaks until it is empty?',a+1,a+' full portions leave '+(b-1)+' for one more break.'))
add(30,'return-ticket',({a,b,num})=>{a+=6;return num('A single is £'+a+'. A return saves £'+b+' compared with two singles. What do two returns cost in pounds?',4*a-2*b,'A return is £'+(2*a-b)+'. Double that.', '',[4*a-b,2*a-b])})
add(30,'relay-time',({clock,start,a,b})=>clock('Your watch reads '+time(start)+' but it is '+b+' minutes fast. What is the real time '+a+' minutes later?',start-b+a,'First go back '+b+' minutes to correct the watch, then add '+a+'.','',2))
add(30,'extra-slice',({int,num})=>{const a=int(3,22);return num('You cut a straight loaf '+a+' times, then halve each slice separately. How many pieces do you have?',2*(a+1),'The first cuts give '+(a+1)+' pieces. Each then becomes two.')})
add(10,'timetable',({a,b,num,int})=>{
 const past=int(1,b-1)
 return num('Trams leave every '+b+' minutes from 09:00. You arrive '+(a*b+past)+' minutes after nine. How many minutes must you wait?',b-past,'The next tram is '+(a+1)*b+' minutes after nine. Subtract '+(a*b+past)+'.')
})
add(10,'round-trip',({num,a,b})=>num('A walk out takes '+(a*b)+' minutes. You come back along the same path at '+b+' times the speed. How many minutes are you walking altogether?',a*b+a,'The return takes '+a+' minutes. Add the outward time.'))
add(10,'age',({num,a,b,n})=>num('In '+b+' years '+n+' will be twice the age Jo is today. Jo is '+(a+12)+'. How old was '+n+' '+b+' years ago?',2*(a+12-b),'The future age is '+2*(a+12)+'. Go back '+2*b+' years.'))
add(10,'substitute',({a,b,num})=>num('A team fields '+a+' players for all '+a*b+' minutes. With '+b+' substitutes sharing time equally with them, how many player-minutes are played in total?',a*a*b,'Only '+a+' players are on at any time. Multiply by the duration.'))
add(10,'postage',({a,b,num})=>{
 const n=5*a+2*b,r=range(Math.floor(n/5)+1).reverse().find(k=>(n-5*k)%2===0)
 return num('Postage costs '+n+'p. With just 2p and 5p stamps, what is the fewest stamps for the exact price?',r+(n-5*r)/2,'Use the most 5p stamps that leave an even balance. Use '+r+' × 5p and '+(n-5*r)/2+' × 2p.')
})
add(10,'clock-gain',({a,b,clock})=>clock('At noon a clock is right. It gains '+b+' minutes per real hour. What does it show '+a+' real hours later, in 24-hour time?',720+a*(60+b),'Add '+a*b+' extra minutes to '+time(720+60*a)+'.','',b))
add(1,'crossing',({num,a,b})=>num('A train passes a post in '+a+' seconds and clears a '+a*b+'-metre platform in '+2*a+' seconds. How long is the train in metres?',a*b,'In twice the time it travels two train lengths, equal to the train plus platform.','',[2*a*b,b,a]))
add(1,'birthday-count',({a,b,num})=>num('A birthday cake has one candle for each year of age. How many candles have been used from birthday '+a+' to birthday '+(a+b)+', inclusive?',(2*a+b)*(b+1)/2,'There are '+(b+1)+' birthdays. Their average candle count is '+(a+b/2)+'.'))
add(1,'ferry',({a,b,num})=>num('A boat holds '+b+' people, including the rower. All '+(a*(b-1)+1)+' people must cross. Everyone can row. What is the fewest one-way crossings?',2*a-1,'Each full trip and solo return moves '+(b-1)+' people across. The last of '+a+' outward trips needs no return.'))
add(1,'shared-taxi',({a,b,num})=>num('A taxi fare split equally among '+a+' people would cost each £'+(a-1)*b+'. One drops out. How many extra pounds does each remaining person pay?',b,'The same fare split among '+(a-1)+' costs £'+a*b+' each, an increase of £'+b+'.'))
add(1,'clock-angle',({h,b,num})=>{
 const m=10*(b%6),gap=Math.abs(h%12*30-5.5*m),n=Math.min(gap,360-gap)
 return num('How many degrees are in the smaller angle between the hands at '+time(h*60+m)+'?',n,'From twelve the minute hand is at '+6*m+'° and the hour hand at '+(h%12*30+m/2)+'°. Take the shorter way round.','',[Math.abs(30*(h%12)-6*m),n+5,360-n,n+10])
})
add(1,'late-starter',({num,a,b})=>num('One train travels at '+a*b+' km/h. A second train leaves an hour later at '+a*(b+1)+' km/h from the same station on the same route. How many hours after leaving does it catch up?',b,'The lead is '+a*b+' km and it shrinks by '+a+' km each hour.'))
