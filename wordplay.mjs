import {family,shelf,range,words,unique,letters,reverse,join,sum} from './question.mjs'
export const wordplay=shelf()
const add=(l,id,fn)=>family(wordplay,l,id,fn)
const stock=words('BEAR CAKE CAVE CART CROW DARK FISH FLAG FROG GATE GIFT GOAT GOLF HAND HILL HOME HORN KING KITE LAMP LION LUCK MOON NEST PEAR PLUM POND QUIZ RING ROAD ROCK ROPE SHIP SHOP STAR TENT TIME TOWN VEST WOLF WOOD YARD ZERO BADGER BISCUIT BLACKBIRD BLANKET BROLLY BRISTOL BUTTER BUTTON CANAL CANDLE CARPET CASTLE CATTLE CHEESE CHERRY CHURCH CLOUD COAST COFFEE CRICKET CROWN DAISY DANCER DINNER DONKEY DOUBLE DRAGON DRAWER DUCK EAGLE EARTH ENGINE EVENING FARMER FIELD FISHING FLOWER FOOTBALL FOREST FRIDAY GARDEN GINGER GLASS GRAPES GREEN HAMMER HARBOUR HAT HONEY HORSE HOTEL ISLAND JACKET JELLY KETTLE KITCHEN LADDER LEAF LEMON LETTER LIBRARY LIGHT LONDON MARKET MIRROR MONDAY MORNING MOUNTAIN MUG NEEDLE NIGHT ORANGE PANCAKE PAPER PARK PENCIL PEPPER PICTURE PICNIC PILLOW PLANET POCKET POSTBOX PUDDING PUZZLE QUEEN QUEUE RABBIT RAILWAY RAINBOW RIVER ROBIN ROCKET ROSE SANDWICH SCHOOL SCONE SEASIDE SHEEP SHELL SHOES SILVER SKIRT SLEEP SNAIL SOCK SPOON SPRING SQUARE STATION STONE STRAWBERRY STREET SUGAR SUMMER SUNDAY TABLE TEAPOT TEATIME THURSDAY TICKET TIGER TOAST TOMATO TRAIN TRAM TREE TUESDAY TUNNEL UMBRELLA VILLAGE WATER WINDOW WINTER YELLOW ZEBRA')
const sorted=s=>[...s].sort().join('')
const strip=s=>s.replace(/[AEIOU]/g,'')
const vowels=s=>s.replace(/[^AEIOU]/g,'')
const middle=s=>s.slice(Math.floor((s.length-1)/2),Math.floor(s.length/2)+1)
const remove=(s,i)=>s.slice(0,i)+s.slice(i+1)
const pairs=s=>words(s).map(t=>t.split('/'))
function odd(t,prompt,yes,why,clue='',pool=stock){
 const a=t.pick(pool.filter(yes))
 return t.ask(prompt,a,why(a),pool.filter(w=>!yes(w)),clue)
}
add(90,'missing-type',({pick,int,ask})=>{
 const w=pick(stock),i=int(0,w.length-1)
 return ask('Which letter has rubbed off the second copy?',w[i],'Put '+w[i]+' back to make '+w+'.',letters,w+'   '+w.slice(0,i)+'_'+w.slice(i+1))
})
add(90,'length',t=>{
 const n=t.int(4,8),clue=t.pick(stock.filter(w=>w.length===n))
 return odd(t,'Which word is the same length as this one?',w=>w.length===n,a=>a+' and '+clue+' both have '+n+' letters.',clue,stock.filter(w=>w!==clue))
})
add(90,'initials',({pick,ask,take})=>{
 const row=take(stock,3),a=row.map(w=>w[0]).join('')
 return ask('What would the initials on these three parcels spell?',a,'Take the first letter of each label, from the left.',[reverse(a),a.slice(1)+a[0],a[0]+a[2]+a[1],row.map(w=>w.at(-1)).join(''),...take(stock).map(w=>w.slice(0,3))],join(row))
})
add(90,'ransom',({pick,ask})=>{
 const w=pick(stock),part=strip(w)
 return ask('The printer leaves out A, E, I, O and U. What was printed here?',w,'Remove the vowels from '+w+' to leave '+part+'.',stock.filter(x=>strip(x)!==part&&x[0]===w[0]).concat(stock.filter(x=>strip(x)!==part&&x.length===w.length)),part)
})
add(90,'backwards-shop',({ask,pick})=>{
 const w=pick(stock)
 return ask('This sign faces out of a shop window. What does it say from outside?',w,'Read from right to left.',stock.filter(x=>x.length===w.length),reverse(w))
})
add(90,'first-sound',t=>{
 const x=t.pick(stock.filter(w=>stock.some(y=>w!==y&&y[0]===w.at(-1)))),c=x.at(-1)
 return odd(t,'Which word starts with the last letter of this one?',w=>w[0]===c,a=>x+' ends in '+c+' and '+a+' starts with it.',x,stock.filter(w=>w!==x))
})
const hidden=['traffic around/CAR','music at noon/CAT','great ape/TAP','fresh air/HAIR','big old book/GOLD','show late/OWL','bright rain/TRAIN','green dog/END','the art room/HEART','cold ice/DICE','keep early/PEAR','best one/STONE','cheap ink/PINK','stop eating/PEA','gold entrance/DEN','slow arm/WARM']
// The hidden answer must use letters on both sides of a space.

add(70,'join-the-gap',({ask,v})=>{
 const [line,a]=hidden[v].toUpperCase().split('/'),s=line.replaceAll(' ','')
 return ask('Which word straddles a space in this phrase?',a,'Close up the spaces and you get '+s+', with '+a+' inside.',stock.filter(w=>!s.includes(w)&&w.length<=5),line)
})
const parts=pairs('RAIN/BOW SUN/FLOWER POST/BOX TOOTH/BRUSH SEA/SIDE DOOR/BELL TEA/POT SNOW/MAN BOOK/SHELF CUP/BOARD FOOT/BALL BLACK/BIRD HAND/BAG PLAY/GROUND STAR/FISH AIR/PORT')
add(70,'split-compound',({ask,v})=>{
 const [a,b]=parts[v]
 return ask('Which pair makes the word when you join it in reverse order?',b+' '+a,b+' and '+a+' change places to give '+a+b+'.',parts.map(([x,y])=>x+' '+y),a+b)
})
add(70,'double-vision',({ask,pick})=>{
 const row=stock.filter(w=>unique(w).length===w.length-1&&/(.)\1/.test(w)),w=pick(row),pair=w.match(/(.)\1/)[0]
 return ask('One letter has been printed twice in a row. Which one?',pair[0],'Look for '+pair+' in '+w+'.',unique(w+letters).slice(0,5),w)
})
add(70,'vowel-track',t=>{
 const x=t.pick(stock.filter(w=>stock.some(y=>w!==y&&vowels(y)===vowels(w))))
 return odd(t,'Which word has the same vowels in the same order? Count A, E, I, O and U.',w=>vowels(w)===vowels(x),w=>w+' and '+x+' both give '+vowels(w)+'.',x,stock.filter(w=>w!==x))
})
add(70,'heart-letter',({ask,pick})=>{
 const w=pick(stock.filter(x=>x.length%2&&x.length>=5))
 return ask('Which letter is exactly halfway along this word?',middle(w),'There are '+Math.floor(w.length/2)+' letters on either side of '+middle(w)+'.',unique([...w,...letters]).slice(0,5),w)
})
add(70,'dictionary',({take,ask})=>{
 const row=take(stock),a=[...row].sort()[1]
 return ask('Put these labels in dictionary order. Which goes second?',a,'The order is '+row.slice().sort().join(', ')+'.',row,join(row))
})
const swaps=pairs('EAST/SEAT HEART/EARTH NIGHT/THING ANGLE/GLEAN LEMON/MELON ELBOW/BELOW LISTEN/SILENT DUSTY/STUDY STONE/NOTES RACE/CARE TEAM/MEAT FIRED/FRIED RESCUE/SECURE DIARY/DAIRY GARDEN/DANGER REACT/TRACE')
add(50,'anagram',({ask,v})=>{
 const [x,a]=swaps[v]
 return ask('Which word can you make using all of these letters once?',a,'Both sort to '+sorted(a)+'.',stock.filter(w=>w.length===a.length&&sorted(w)!==sorted(a)),x)
})
add(50,'paired-ends',t=>{
 const w=t.pick(stock.filter(w=>unique(w).length>=4))
 return t.ask('Cross off the first and last letters, twice. What is left?',w.slice(2,-2)||'Nothing','After one pass you have '+w.slice(1,-1)+'. Remove its two ends.',[w.slice(1,-1),w.slice(2,-1),w.slice(1,-2),w.slice(0,2),'Nothing'],w)
})
add(50,'alphabet-tolls',({pick,num})=>{
 const w=pick(stock)
 const n=[...w].filter((c,i)=>i&&c<w[i-1]).length
 return num('Read from left to right. How many times do you step backwards in the alphabet?',n,'The downward steps are '+([...w].flatMap((c,i)=>i&&c<w[i-1]?[w[i-1]+' to '+c]:[]).join(', ')||'none')+'.',w)
})
add(50,'letter-price',({pick,num,int})=>{
 const w=pick(stock),a=int(2,7),b=int(8,12),n=vowels(w).length,m=w.length-n
 return num('A, E, I, O and U cost '+a+'p each. Other letters cost '+b+'p. How many pence for this sign?',n*a+m*b,'Vowels cost '+a+'p each and other letters '+b+'p each. The total is '+n+' × '+a+' + '+m+' × '+b+' pence.',w,[m*a+n*b,w.length*b])
})
add(50,'common-tile',({pick,ask})=>{
 const x=pick(stock.filter(w=>w.length>=5)),y=pick(stock.filter(w=>unique([...w].filter(c=>x.includes(c))).length===1)),a=[...x].find(c=>y.includes(c))
 return ask('Which letter could you borrow from either word?',a,'Only '+a+' occurs in both words.',unique(x+y),x+'    '+y)
})
add(50,'booking',({take,ask})=>{
 const row=take(stock,3),a=row.map(w=>w.at(-1)).join('')
 return ask('A code uses the final letter of each word, starting on the right. Which is it?',reverse(a),'The ends read '+a+' from the left. Turn that round.',[a, ...range(3).map(i=>row.map(w=>w[i]).join('')),'END','ROW','TAG'],join(row))
})
add(30,'one-delete',({ask,v})=>{
 const [x,a]=pairs('PLANE/LANE BREAD/BEAD PRICE/RICE STARE/STAR GLOBE/LOBE CHAIR/HAIR COAST/COST PLATE/LATE BRICK/RICK PLANT/PANT TRAIN/RAIN SMILE/MILE GRAIN/GAIN SHARE/HARE CHEAT/HEAT SPARE/PARE')[v]
 return ask('Delete one letter without moving the others. Which word can you leave?',a,'Remove '+[...x].find((c,i)=>remove(x,i)===a)+' from '+x+'.',stock.filter(w=>w.length===4&&![...x].some((_,i)=>remove(x,i)===w)),x)
})
add(30,'odd-tickets',({pick,ask})=>{
 const w=pick(stock.filter(x=>x.length>=6)),a=[...w].filter((_,i)=>i%2===0).join('')
 return ask('Tear out tickets 2, 4, 6 and so on. What do the survivors spell?',a,'Keep the letters in odd positions, counting from one.',[w.slice(0,a.length),w.slice(-a.length),reverse(a),[...w].filter((_,i)=>i%2).join(''),w.slice(1,a.length+1),'TAP','MAT'],w)
})
add(30,'keep-first',({pick,ask})=>{
 const w=pick(stock.filter(x=>unique(x).length<x.length&&x.length>=6)),a=unique(w).join('')
 return ask('Each letter is allowed in only once. Turn away later copies. Who gets in, in order?',a,'Keep just the first appearance of each letter.',[w.slice(1),w.slice(0,-1),sorted(a),reverse(a),w.replace(/(.)\1/g,'$1'),w.slice(-4),w.slice(0,3)].filter(x=>x!==w),w)
})
add(30,'crossword',({pick,ask})=>{
 const w=pick(stock.filter(x=>x.length>=5)),other=pick(stock.filter(x=>x!==w&&[...x].some(c=>w.includes(c))))
 const a=[...w].find(c=>other.includes(c)),i=w.indexOf(a),j=other.indexOf(a)
 return ask('The words cross at one square. Which letter has position '+(i+1)+' across and '+(j+1)+' down?',a,'Count from the start of each word to reach '+a+' in both.',unique(w+other),w+' across\n'+other+' down')
})
add(30,'alphabet-sandwich',({ask,pick})=>{
 const w=pick(stock.filter(x=>x.length>=5&&unique(x).length>=4)),a=sorted(w)[2]
 return ask('If a librarian files these letters separately, including repeats, which is third?',a,'In alphabetical order they read '+sorted(w)+'.',unique(w),w)
})
add(30,'missing-pair',({ask,v})=>{
 const [a,b,end]=words('C/B/AT H/M/AT B/F/ALL R/W/ING K/S/ING T/M/AIL H/P/EN T/S/IN M/F/AN P/C/AN D/L/OG B/H/AT H/R/AT L/W/AND B/S/AND P/S/INK')[v].split('/')
 return ask('Both blanks hide the same ending. Which fits the two clues?',end,a+end+' and '+b+end+' share '+end+'.',words('AY ET OW IP EAR ASH ONE OAT ILL'),a+'…   '+b+'…\n'+['pet · flying mammal','headwear · doormat','toy · tumble','jewellery · feathered limb','monarch · perform a song','animal’s rear · post','farm bird · writing tool','metal container · wrongdoing','adult male · supporter','cookware · tin','pet · piece of timber','cricket equipment · headwear','headwear · rodent','ground · magic stick','music group · beach material','colour · basin'][v])
})

add(10,'scrabble-cancel',({pick,num})=>{
 const a=pick(stock),b=pick(stock.filter(w=>w!==a&&[...w].some(c=>a.includes(c))))
 let left=b
 for(const c of a)left=left.replace(c,'')
 const matches=b.length-left.length
 return num('Pair off matching tiles, one from each rack. How many tiles in total are left unpaired?',a.length+b.length-2*matches,matches+' pairs remove '+2*matches+' of the '+(a.length+b.length)+' tiles.',a+'   '+b)
})
add(10,'in-place',({pick,num})=>{
 const w=pick(stock.filter(x=>x.length>=6)),s=sorted(w)
 return num('Sort these letters alphabetically. How many positions still show the same letter?', [...w].filter((c,i)=>c===s[i]).length,'Compare '+w+' with '+s+' one position at a time.',w)
})
add(10,'reverse-alphabet',({pick,ask})=>{
 const w=pick(stock.filter(x=>x.length===4)),a=[...w].map(c=>letters[25-letters.indexOf(c)]).join('')
 return ask('In the mirror alphabet A pairs with Z, B with Y and so on. Decode this.',w,'Pairing each letter with its opposite gives '+w+'.',stock.filter(x=>x.length===4),a)
})
add(10,'keyboard',({pick,num})=>{
 const w=pick(stock.filter(x=>x.length>=6)),rows=words('QWERTYUIOP ASDFGHJKL ZXCVBNM'),s=[...w].map(c=>1+rows.findIndex(x=>x.includes(c)))
 return num('Typing '+w+' with one finger, how often do you change rows?',s.filter((n,i)=>i&&s[i-1]!==n).length,'The row numbers are '+s.join(', ')+'. Count changes between neighbours.',rows.join('\n'))
})
add(10,'word-clock',({pick,int,ask})=>{
 const w=pick(stock.filter(x=>unique(x).length>=5)),k=int(4,9)*w.length+int(1,w.length)
 return ask('Keep repeating the word. Which letter is number '+k+', counting from one?',w[(k-1)%w.length],'Skip '+Math.floor((k-1)/w.length)+' whole copies, then take letter '+((k-1)%w.length+1)+'.',unique(w),w)
})
add(10,'alternating-read',({take,ask})=>{
 const [x,y]=take(stock.filter(w=>w.length===4)),s=[...x].map((c,i)=>c+y[i]).join('')
 return ask('Two four-letter words are woven together, one letter from each in turn. Which starts second?',y,'The odd places spell '+x+' and the even places spell '+y+'.',[x,...stock.filter(w=>w.length===4)],s)
})
add(1,'spelt-stair',({pick,int,ask})=>{
 const a=pick(stock.filter(w=>w.length===4)),r=[...a].map((c,i)=>letters[(letters.indexOf(c)+i+1)%26]).join('')
 return ask('The four letters moved forward by 1, 2, 3 and 4 places respectively. Z wraps to A. What was the word?',a,'Move the letters back by 1, 2, 3 and 4 to get '+a+'.',stock.filter(x=>x.length===4),r)
})
add(1,'paired-off',({pick,num})=>{
 const a=pick(stock.filter(w=>w.length>=5)),b=pick(stock.filter(w=>w.length>=5&&w!==a)),s=a+b,odd=unique(s).filter(c=>s.split(c).length%2===0)
 return num('Drop both words into a bag. Discard identical letters in pairs until you can’t. How many tiles remain?',odd.length,'Only letters with odd counts survive. '+(odd.join(', ')||'None')+'.',a+'   '+b)
})
add(1,'word-wheel',({pick,ask,int})=>{
 const w=pick(stock.filter(w=>unique(w).length===w.length&&w.length>=6)),n=int(12,30),k=n*(n+1)/2
 return ask('Move the first letter to the end once, then twice, then three times, up to '+n+' times. Which letter now leads?',w[k%w.length],k+' moves altogether. Discard full turns of '+w.length+' to leave '+k%w.length+' moves.',w,w)
})
add(1,'dovetail',({pick,ask})=>{
 const w=pick(stock.filter(w=>w.length===6&&unique(w).length===6)),s=[0,5,1,4,2,3].map(i=>w[i]).join('')
 return ask('A word was copied from its two ends in turn, left first, working inwards. What was the fourth letter of the original?',w[3],'The original word was '+w+'. Its fourth letter was copied last.',w,s)
})
add(1,'inversions',({pick,num})=>{
 const w=pick(stock.filter(w=>w.length===4&&unique(w).length===4)),n=sum([...w].map((c,i)=>[...w.slice(i+1)].filter(d=>d<c).length))
 return num('Only neighbours may swap. What is the fewest swaps needed to put these letters in alphabetical order?',n,'Each out-of-order pair has to cross once. Counts by letter are '+[...w].map((c,i)=>[...w.slice(i+1)].filter(d=>d<c).length).join(' + ')+'.',w)
})
add(1,'palindrome',({pick,num})=>{
 const x=pick(stock.filter(w=>w.length>=5&&unique(w).length<w.length)),odd=unique(x).filter(c=>x.split(c).length%2===0)
 return num('You can rearrange these tiles. What is the fewest you must throw away to read the same forwards and backwards?',Math.max(0,odd.length-1),odd.length+' letters occur an odd number of times. Only the centre can take a single unpaired tile.',x)
})
