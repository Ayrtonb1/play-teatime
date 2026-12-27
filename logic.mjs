import {shelf,family,range,join,words,sum,unique} from './question.mjs'
export const logic=shelf()
const add=(l,id,fn)=>family(logic,l,id,t=>{
 const [a,b,c,d,e]=t.names,all=[a,b,c,d]
 const [w,x,y,z]=t.take(words('blue pink red yellow green silver purple gold orange white black grey'))
 const who=(p,r,why,clue='')=>t.ask(p,r,why,all,clue)
 return fn({a,b,c,d,e,w,x,y,z,all,who,...t})
})
add(90,'youngest',({a,b,c,d,who})=>who(a+' is younger than '+b+', '+c+' and '+d+'. Who was born most recently?',a,a+' is the youngest of the four.'))
add(90,'spare-colour',({w,x,y,z,ask,mix})=>ask('The bunting needs one flag of each colour. I’ve hung the '+x+', '+z+' and '+w+' flags. Which is still in my bag?',y,'The '+y+' flag is the only one missing from the line.',[w,x,y,z],mix([w,x,y,z]).join(' · ')))
add(90,'referee',({a,b,c,d,who})=>who(a+' plays '+b+' in the final. '+c+' watches from the stands and '+d+' keeps score. Who is '+a+'’s opponent?',b,'Only '+a+' and '+b+' are playing.'))
add(90,'owns',({a,b,c,d,who})=>who(a+' borrows a pen from '+b+' and lends it to '+c+'. '+d+' brings it back. Whose pen was it originally?',b,'Lending the pen does not transfer ownership.'))
add(90,'days-off',({take,ask})=>{
 const shops=take(words('Bakery Florist Butcher Bookshop Chemist Deli Café Grocer'))
 return ask('I need a shop that opens on Sundays. Which one can I use?',shops[1],'Only the '+shops[1].toLowerCase()+' opens at the weekend.',shops,shops[0]+' · Mon–Sat\n'+shops[1]+' · Every day\n'+shops[2]+' · Weekdays\n'+shops[3]+' · Saturdays only')
})
add(90,'race-last',({a,b,c,d,who})=>who(a+' finishes after all three of the others. '+b+' beats '+c+' and '+d+'. Who wins?',b,b+' beats the other two and '+a+' comes last.'))
add(70,'middle-height',({take,ask})=>{
 const pots=take(words('Mint Basil Sage Thyme Chives Parsley Dill Fennel'))
 const [a,b,c,d]=pots
 return ask(a+' is taller than the '+b.toLowerCase()+' but shorter than the '+c.toLowerCase()+'. The '+d.toLowerCase()+' is shortest. Which herb takes second place for height?',a,'Tallest first, the order is '+[c,a,b,d].join(', ')+'.',pots)
})
add(70,'parcel',({a,b,c,d,who})=>who(a+' posts a parcel to '+c+'. The recipient passes it to '+d+', who returns it to the sender. Who ends up with it?',a,'The original sender is '+a+'.'))
add(70,'not-in',({w,x,y,z,ask})=>ask('My lost glove has '+x+' stripes on a '+y+' background. Which label describes its matching partner?',y+' / '+x,'The background colour goes first, then the stripes.',[x+' / '+y,y+' / '+z,w+' / '+x],'Labels read “background / stripes”'))
add(70,'two-teams',({a,b,c,d,who})=>who('At doubles, '+a+' serves to '+b+'. '+d+' is standing beside '+b+' on the same side of the net. Who is '+a+'’s partner?',c,b+' and '+d+' are on the other side of the net. Only '+c+' is left.'))
add(70,'last-train',({a,b,c,d,who})=>who('Four people get off at different stops. '+b+' gets off first, '+a+' just before '+d+', and '+c+' before '+a+'. Who gets off second?',c,'The order has to be '+[b,c,a,d].join(', ')+'.'))
add(70,'families',({a,b,c,d,who})=>who(a+' is '+b+'’s sister. '+b+' is a parent of '+d+'. '+c+' is their neighbour. Whose aunt is '+a+'?',d,'Your parent’s sister is your aunt.'))
add(50,'relay',({a,b,c,d,who})=>who('Each runner takes one leg. '+a+' passes the baton to '+d+'. '+b+' receives it from '+c+' and passes it to '+a+'. Who starts?',c,'Follow the baton. '+[c,b,a,d].join(' → ')+'.'))
add(50,'table',({a,b,c,d,who})=>who('Four friends sit round a square table, one per side. '+a+' sits between '+c+' and '+b+'. Who faces '+a+'?',d,'The two neighbours are taken, leaving '+d+' opposite.'))
add(50,'present',({a,b,c,d,who})=>who('Each person buys for one other person. Nobody gets two gifts. '+c+' buys for '+b+', '+a+' for '+d+' and '+b+' for '+a+'. Who does '+d+' buy for?',c,c+' is the only person still waiting for a gift.'))
add(50,'chase',({take,ask})=>{
 const boats=take(words('Otter Swift Merlin Puffin Kestrel Swan Robin Comet Arrow Star Wren'))
 const [a,b,c,d]=boats
 return ask('The boats are listed from first to last. '+d+' overtakes two boats and nothing else changes. Which boat is now third?',b,'The new order is '+[a,d,b,c].join(', ')+'.',boats,boats.join(' · '))
})
add(50,'paint',({w,x,ask,take})=>{
 const doors=take(range(50).map(i=>i+1))
 const [a,b,c,d]=doors
 return ask('Two front doors are '+w+' and two are '+x+'. Numbers '+b+' and '+d+' match. Number '+a+' is '+w+'. Which other door is '+w+'?',c,'The matching pair must be '+x+', leaving '+a+' and '+c+' as the '+w+' pair.',doors)
})
add(50,'unnamed',({a,b,c,d,who})=>who('These four are in a photo. '+[b,c,d,a].join(', ')+'. '+a+' and '+d+' are at the ends. '+c+' stands immediately to the right of '+a+'. Who stands just left of '+d+'?',b,'The only order is '+[a,c,b,d].join(', ')+'.'))
add(30,'top-scorer',({w,x,y,z,ask,int})=>{
 const n=int(4,9)
 return ask('The '+w+' counter is worth twice the '+x+' one. The '+y+' is one below '+w+' and the '+z+' is one above '+x+'. Which is second most valuable?',y,'In order, '+w+' is '+2*n+', '+y+' is '+(2*n-1)+', '+z+' is '+(n+1)+' and '+x+' is '+n+'.',[w,x,y,z],x+' = '+n)
})
add(30,'bookends',({a,b,c,d,who})=>who('Four speakers. '+a+' must speak before '+b+' and after '+c+'. '+d+' must speak after '+b+'. Who speaks just before '+b+'?',a,'Those rules force '+[c,a,b,d].join(' → ')+'.'))
add(30,'overlap',({a,b,c,d,e,who})=>who('Who did exactly two activities?',c,a+' did three, '+b+' and '+d+' did one each. '+c+' did the first two.','Swim   '+[a,c,b].join(', ')+'\nRun   '+[c,a].join(', ')+'\nCycle   '+[d,a].join(', ')))
add(30,'knockout',({a,b,c,d,who})=>who('Four players, two semi-finals and a final. '+c+' beats '+d+' but loses to '+b+'. Who did '+b+' beat in the semi-final?',a,b+' played '+c+' in the final. The other semi-final must have been '+a+' against '+b+'.'))
add(30,'spare-ticket',({a,b,c,d,who})=>who('A ticket is in one pocket. Exactly one note is true. Whose pocket holds it?',d,'The first two notes are opposites, so the third must be false.',a+' has it.\n'+a+' hasn’t got it.\n'+d+' hasn’t got it.'))
add(30,'swap-shifts',({take,ask})=>{
 const tracks=take(words('Glow Drift Sway Shine Twist Beat Blue Moon Echo Hush Spark Rush Fade Gold Daydream'))
 const [a,b,c,d]=tracks
 return ask('I swap the tracks '+a+' and '+c+' in my playlist. Then I swap '+a+' and '+d+'. What plays third now?',d,'Third place went from '+c+' to '+a+' to '+d+'.',tracks,tracks.join(' · '))
})
add(10,'locked-room',({a,b,c,d,who})=>who('One person took the key. Exactly two statements are true. Who took it?',a,'If '+a+' took it, the first and third statements are true. '+b+' makes all three true, '+c+' none and '+d+' just one.',a+' or '+b+' took it.\n'+b+' took it.\n'+c+' didn’t take it.'))
add(10,'chain-rule',({w,x,y,z,ask})=>ask('If the '+w+' lamp is lit, the '+x+' lamp is lit. Whenever '+x+' is lit, '+y+' is dark. I can see '+y+' glowing. Which pair must be off?',w+' + '+x,'The '+y+' lamp rules out '+x+', which in turn rules out '+w+'. We know nothing about '+z+'.',[x+' + '+z,w+' + '+z,y+' + '+z]))
add(10,'circular',({a,b,c,d,e,who})=>who('Five seats round a table. Going clockwise from '+e+' you meet '+a+' then '+b+'. '+d+' sits next to '+e+'. Who is two seats clockwise from '+b+'?',d,'Clockwise from '+e+' the order is '+[e,a,b,c,d].join(', ')+'.','The five guests are '+[d,e,c,a,b].join(', ')))
add(10,'hats',({a,b,c,d,w,x,y,z,who})=>who('Each wears a different hat. '+a+' wears '+w+' or '+x+'. '+b+' wears '+x+' or '+y+'. '+c+' wears '+y+' or '+z+'. '+d+' wears '+w+'. Who wears '+y+'?',b,d+' takes '+w+', forcing '+a+' into '+x+' and '+b+' into '+y+'.'))
add(10,'whisper',({take,ask})=>{
 const stops=take(words('Bath Leeds York Derby Hull Bristol Lincoln Oxford Reading Exeter Cardiff Durham Newport'))
 const [a,b,c,d]=stops
 return ask('A parcel visits each depot once. It gets to '+a+' after '+b+' but before '+d+'. It travels directly from '+c+' to '+b+'. Which depot is last?',d,'There is only one possible journey. '+[c,b,a,d].join(' → ')+'.',stops)
})
add(10,'two-of-each',({a,b,c,d,who})=>who('Two always tell the truth and two always lie. '+a+' says “'+b+' lies.” '+c+' says “'+b+' tells the truth.” Who must be the opposite type to '+b+' besides '+a+'?',d,a+' and '+b+' differ. '+c+' matches '+b+', so '+d+' must balance the pair.'))
add(1,'secret-vote',({a,b,c,d,who})=>who('Four people vote once each, never for themselves. '+a+' gets three votes and '+c+' gets one. Who voted for '+c+'?',a,'All three others must vote for '+a+', leaving only '+a+' to vote for '+c+'.'))
add(1,'queue-ends',({a,b,c,d,who})=>who(a+' stands before '+c+' but not beside them. '+b+' is immediately before '+c+'. '+d+' is at neither end. Who must be last?',c,'If '+c+' were third, '+a+' and '+b+' would take the first two spots, leaving '+d+' at the end.'))
add(1,'bridge-partners',({a,b,c,d,who})=>who('Each round everyone has a partner. No pair repeats. In round one '+a+' pairs with '+c+'. In round two '+d+' pairs with '+c+'. Who partners '+b+' in round three?',c,b+' first pairs with '+d+', then '+a+'. Only '+c+' remains.'))
add(1,'three-siblings',({a,b,c,d,who})=>who('Exactly three of these four are siblings. '+a+' and '+b+' are either both siblings or both outsiders. '+c+' is a sibling of one of them. Who is the outsider?',d,'There is only one outsider, so '+a+' and '+b+' are both siblings. '+c+' is the third.'))
add(1,'one-lie',({w,x,y,z,ask})=>ask('One safe holds the deeds. Exactly one of the four labels is false. Which safe should I open?',x,'The first and third labels are opposites. That uses up the one false label, so the second is true.',[w,x,y,z],'They’re in '+w+'.\nThey’re in '+x+'.\nThey’re not in '+w+'.\nThey’re not in '+z+'.'))
add(1,'league',({a,b,c,d,who})=>who('Everyone plays everyone once, no draws. '+a+' wins all three. '+b+' beats '+c+'. '+d+' wins twice. Who loses every game?',c,d+' must beat both '+b+' and '+c+'. So '+c+' loses to all three.'))
