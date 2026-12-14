// Each row is an exhaustive answer set for a closed question. The order, from
// familiar to obscure, is editorial. The numbers are game points, not poll data.
import {seeded,shuffle} from './engine.mjs'

export function normal(s){
 return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' and ').trim().replace(/^the\s+/,'').replace(/[^a-z0-9]/g,'')
}
function topic(category,prompt,rows,strip){
 const keys=rows.split('|')
 const answers=keys.map((row,i)=>{
  const [name,...aliases]=row.split('/')
  const points=Math.round(88*Math.pow(1-i/(keys.length-1),1.55))
  return {name,points,forms:[name,...aliases].map(normal)}
 })
 return {category,prompt,answers,strip}
}
const places=[
 topic('London','Name a London Underground line.','Central|Northern|Victoria|Piccadilly|Jubilee|Bakerloo|District|Circle|Metropolitan/Met|Hammersmith & City/Hammersmith City|Waterloo & City/Waterloo City',/\s+line$/i),
 topic('The outdoors','Name one of England’s ten national parks.','Lake District/Lakes|Peak District/Peaks|Yorkshire Dales/Dales|Dartmoor|New Forest|South Downs|North York Moors/North Yorkshire Moors|Exmoor|Northumberland|Broads/Norfolk Broads/Norfolk and Suffolk Broads',/\s+national park$/i),
 topic('Merseyside','Name one of Merseyside’s five metropolitan boroughs.','Liverpool|Wirral|St Helens/Saint Helens|Sefton|Knowsley'),
 topic('Cymru','Name one of the seven cities in Wales. English and Welsh names both count.','Cardiff/Caerdydd|Swansea/Abertawe|Newport/Casnewydd|Wrexham/Wrecsam|Bangor|St Davids/Saint Davids/Tyddewi|St Asaph/Saint Asaph/Llanelwy'),
 topic('Scotland','Name a place in Scotland with official city status as of 2024.','Edinburgh|Glasgow|Aberdeen|Dundee|Inverness|Stirling|Perth|Dunfermline'),
 topic('Northern Ireland','Name one of the six historic counties of Northern Ireland.','Antrim|Down|Londonderry/Derry|Armagh|Tyrone|Fermanagh',/^(county|co\.?)\s+/i),
 topic('Greater Manchester','Outside the City of Manchester itself, name one of Greater Manchester’s nine other boroughs.','Salford|Bolton|Stockport|Wigan|Oldham|Bury|Rochdale|Trafford|Tameside'),
 topic('City initials','Find a UK city whose name starts with B. Either Bangor counts.','Birmingham|Bristol|Belfast|Brighton & Hove/Brighton|Bath|Bradford|Bangor/Bangor Wales/Bangor Northern Ireland/Bangor NI'),
 topic('Across the border','Name a national park in Wales or Scotland as of 2024.','Snowdonia/Eryri|Brecon Beacons/Bannau Brycheiniog|Cairngorms|Pembrokeshire Coast/Arfordir Penfro|Loch Lomond & The Trossachs/Loch Lomond and Trossachs/Loch Lomond the Trossachs',/\s+national park$/i),
 topic('City limits','Which English city names end in “chester”? Give just one.','Manchester|Chester|Winchester|Colchester|Chichester'),
 topic('The shipping forecast','Name one of the first six sea areas read out in the standard shipping forecast order.','Viking|North Utsire|South Utsire|Forties|Cromarty|Forth'),
 topic('Place names','Name an English city whose name ends in “field” or “ford”.','Sheffield|Oxford|Bradford|Salford|Lichfield|Chelmsford|Hereford'),
 topic('West Midlands','Which metropolitan boroughs make up the West Midlands county? Name one.','Birmingham|Coventry|Wolverhampton|Dudley|Walsall|Solihull|Sandwell'),
 topic('Island hopping','Name one of the five main inhabited islands in the Isles of Scilly.','St Mary’s/Saint Marys|Tresco|St Martin’s/Saint Martins|St Agnes/Saint Agnes|Bryher'),
 topic('On the map','Name a UK city starting with C, using its English name.','Cardiff|Cambridge|Coventry|Chester|Canterbury|Carlisle|Colchester|Chelmsford|Chichester'),
 topic('Ulster cities','Name a place in Northern Ireland with official city status as of 2024.','Belfast|Londonderry/Derry|Armagh|Lisburn|Newry|Bangor')
]
const culture=[
 topic('Music','Give the first name of a Spice Girl. Include the surname or initial for either Melanie.','Victoria Beckham/Victoria/Victoria Adams|Geri Halliwell/Geri/Geri Horner|Emma Bunton/Emma|Melanie Brown/Melanie B/Mel B/Mel Brown|Melanie Chisholm/Melanie C/Mel C/Mel Chisholm'),
 topic('Film','Name an actor who played James Bond in an Eon Productions film released from 1962 to 2021.','Daniel Craig/Craig|Sean Connery/Connery|Roger Moore/Moore|Pierce Brosnan/Brosnan|Timothy Dalton/Dalton|George Lazenby/Lazenby'),
 topic('Fiction','Name a novel in the original seven-book Harry Potter series.','Philosopher’s Stone|Chamber of Secrets|Prisoner of Azkaban|Goblet of Fire|Deathly Hallows|Order of the Phoenix|Half-Blood Prince',/^harry potter and (the )?/i),
 topic('History','Name a British monarch who reigned during any part of 1901–2000. Include the regnal number where applicable.','Elizabeth II/Elizabeth 2/Elizabeth the Second|Victoria|George VI/George 6/George the Sixth|Edward VIII/Edward 8/Edward the Eighth|George V/George 5/George the Fifth|Edward VII/Edward 7/Edward the Seventh',/^(king|queen)\s+/i),
 topic('Literature','Name one of Jane Austen’s six completed novels.','Pride and Prejudice|Sense and Sensibility|Emma|Persuasion|Mansfield Park|Northanger Abbey'),
 topic('Music','Name one of the four members of the Beatles’ classic line-up.','John Lennon/John/Lennon|Paul McCartney/Paul/McCartney|Ringo Starr/Ringo/Starr/Richard Starkey|George Harrison/George/Harrison'),
 topic('Westminster','Name a UK prime minister who held office at any point from 2010 to 2024 inclusive.','Boris Johnson/Johnson|David Cameron/Cameron|Rishi Sunak/Sunak|Keir Starmer/Starmer/Sir Keir Starmer|Theresa May/May|Liz Truss/Truss|Gordon Brown/Brown'),
 topic('British comedy','Give the full title of one of the four BBC series of Blackadder. Specials don’t count.','Blackadder Goes Forth|Blackadder II/Blackadder 2/Blackadder Two|The Black Adder|Blackadder the Third/Blackadder III/Blackadder 3'),
 topic('Eurovision','Give the title of a song that won Eurovision for the UK up to and including 2024. Joint winners count.','Making Your Mind Up|Love Shine a Light|Puppet on a String|Save Your Kisses for Me|Boom Bang-a-Bang'),
 topic('In the tent','Who won The Great British Bake Off during its BBC years, 2010–16? Give one winner’s full name or surname.','Nadiya Hussain/Hussain|Candice Brown/Brown|John Whaite/Whaite|Edd Kimber/Ed Kimber/Kimber|Nancy Birtwhistle/Birtwhistle|Jo Wheatley/Joanne Wheatley/Wheatley|Frances Quinn/Quinn'),
 topic('Britpop','Which Oasis singles topped the UK chart between 1995 and 2005? Give one song title.','Don’t Look Back in Anger|Some Might Say|Lyla|D’You Know What I Mean?/Do you know what I mean|All Around the World|The Importance of Being Idle|Go Let It Out|The Hindu Times'),
 topic('The Brontës','Name a completed novel by Charlotte, Emily or Anne Brontë published by 1857.','Wuthering Heights|Jane Eyre|The Tenant of Wildfell Hall|Agnes Grey|Villette|Shirley|The Professor'),
 topic('Telly','Name a contestant from the very first series of the UK’s Taskmaster. A surname will do.','Romesh Ranganathan/Ranganathan/Romesh|Frank Skinner/Skinner/Frank|Roisin Conaty/Conaty/Roisin|Josh Widdicombe/Widdicombe/Josh|Tim Key/Key/Tim'),
 topic('Time travel','Name an actor who played one of the Ninth to Thirteenth Doctors in Doctor Who. A surname will do.','David Tennant/Tennant|Matt Smith/Smith|Jodie Whittaker/Whittaker|Christopher Eccleston/Eccleston|Peter Capaldi/Capaldi'),
 topic('Costume drama','Give the first name of one of the five Bennet sisters in Pride and Prejudice.','Elizabeth/Lizzy/Lizzie/Eliza|Jane|Lydia|Mary|Catherine/Kitty',/\s+bennett?$/i),
 topic('British telly','Name a regular presenter of the UK’s Top Gear during its first 22 series after the 2002 relaunch. Exclude the Stig.','Jeremy Clarkson/Clarkson|Richard Hammond/Hammond|James May/May|Jason Dawe/Dawe')
]
const facts=[
 topic('Football','Name a country that won the men’s FIFA World Cup between 1930 and 2022 inclusive.','Brazil/Brasil|England|Argentina|Germany/West Germany|France|Italy|Spain|Uruguay'),
 topic('Space','Name one of the eight planets in our solar system.','Earth|Mars|Jupiter|Saturn|Venus|Mercury|Uranus|Neptune'),
 topic('Football','Name a club that won the English Premier League between 1992/93 and 2023/24 inclusive.','Manchester United/Man Utd/Man United/Man U/Manchester Utd/MUFC|Manchester City/Man City/MCFC|Arsenal|Liverpool/LFC|Chelsea/CFC|Leicester City/Leicester|Blackburn Rovers/Blackburn',/\s+f\.?c\.?$/i),
 topic('Chemistry','Name one of the first ten elements in the periodic table.','Hydrogen/H|Helium/He|Oxygen/O|Carbon/C|Lithium/Li|Nitrogen/N|Neon/Ne|Boron/B|Fluorine/F|Beryllium/Be'),
 topic('Rugby union','Name a team in the men’s Six Nations Championship in 2024.','England|Wales|Scotland|Ireland|France|Italy'),
 topic('Snooker','Name a ball colour on a standard snooker table. Include the cue ball if you like.','Red|Black|White/Cue ball/Cue|Yellow|Blue|Green|Pink|Brown',/\s+ball$/i),
 topic('Scottish football','Name one of the 12 clubs in the Scottish Premiership in 2023/24.','Celtic/Glasgow Celtic/Hoops|Rangers/Glasgow Rangers/Gers|Aberdeen/Dons|Heart of Midlothian/Hearts/Heart of Midlothian FC/Jambos|Hibernian/Hibs/Hibees|Dundee|Motherwell|Kilmarnock/Killie|St Mirren/Saint Mirren|St Johnstone/Saint Johnstone|Ross County|Livingston/Livi',/\s+f\.?c\.?$/i),
 topic('The Hundred','Name one of the eight cricket teams in the 2024 edition of The Hundred.','London Spirit/Spirit|Manchester Originals/Originals|Birmingham Phoenix/Phoenix|Welsh Fire/Fire|Oval Invincibles/Invincibles|Southern Brave/Brave|Trent Rockets/Rockets|Northern Superchargers/Superchargers'),
 topic('Garden visitors','Which birds made the top ten in England in the RSPB’s 2024 Big Garden Birdwatch? Name one species.','Robin/European Robin|Blackbird/Common blackbird|Blue tit/Eurasian blue tit|House sparrow|Magpie/Eurasian magpie|Woodpigeon/Common woodpigeon|Starling/Common starling|Goldfinch/European goldfinch|Great tit|Long-tailed tit'),
 topic('At the crease','Name a ground where England played a men’s Ashes Test in 2023.','Lord’s/Lords Cricket Ground|The Oval/Kia Oval/Kennington Oval|Old Trafford/Emirates Old Trafford|Edgbaston|Headingley',/\s+(cricket ground|stadium)$/i),
 topic('Wimbledon','Name a men’s singles champion at Wimbledon from 2010 to 2024 inclusive. Surnames count.','Andy Murray/Murray/Sir Andy Murray|Novak Djokovic/Djokovic|Roger Federer/Federer|Rafael Nadal/Nadal/Rafa Nadal|Carlos Alcaraz/Alcaraz'),
 topic('Sports Personality','Who won the main BBC Sports Personality of the Year award between 2015 and 2024? Give one surname.','Andy Murray/Sir Andy Murray/Murray|Lewis Hamilton/Sir Lewis Hamilton/Hamilton|Mo Farah/Sir Mo Farah/Farah|Ben Stokes/Stokes|Emma Raducanu/Raducanu|Beth Mead/Mead|Mary Earps/Earps|Keely Hodgkinson/Hodgkinson|Geraint Thomas/Thomas'),
 topic('Pocket money','Which British coins worth less than £1 were in the standard circulating set in 2024? Give one value in pence.','50p/50/50 pence/fifty pence/fifty p/fifty|1p/1/penny/1 penny/one penny/one p/one|2p/2/tuppence/two pence/two p/2 pence/two|10p/10/10 pence/ten pence/ten p/ten|20p/20/20 pence/twenty pence/twenty p/twenty|5p/5/5 pence/five pence/five p/five'),
 topic('British wildlife','Name a species of deer living wild in the UK. There are six to choose from.','Red|Roe/European roe|Fallow|Muntjac/Reeves’ muntjac|Sika/Japanese sika|Chinese water/Water',/\s*deer$/i),
 topic('The Open','Name a golfer who lifted the Claret Jug at The Open from 2015 to 2019 inclusive. Surnames count.','Jordan Spieth/Spieth|Shane Lowry/Lowry|Henrik Stenson/Stenson|Francesco Molinari/Molinari|Zach Johnson/Johnson'),
 topic('Team GB','Name a British host city of the Commonwealth Games between 1930 and 2022. Earlier names for the Games count.','Birmingham|Manchester|Glasgow|Edinburgh|London|Cardiff')
]
export const decks=[places,culture,facts]
export const topics=decks.flat()
// Each quiz deals two from each deck. The seventh question alternates
// between decks. Keep the original three launch-day questions in front so
// returning players can finish the same daily set as everyone else.
const launch=Date.UTC(2026,11,14)
const opening=[9,26,36]
const pools=decks.map((deck,i)=>shuffle(deck.map(t=>topics.indexOf(t)),seeded('pool-'+i)))
export const quizLength=7
const mod=(n,m)=>((n%m)+m)%m
function dailyCards(i,day,count){
 const pool=pools[i],size=pool.length/4
 // Shuffle each quarter independently. Three other groups separate two
 // appearances of the same card, even at a reshuffle boundary.
 const first=day*2+Math.floor((day+2-i)/3)
 const blocks=new Map()
 return Array.from({length:count},(_,j)=>{
  const pos=first+j,block=Math.floor(pos/size)
  if(!blocks.has(block)){
   const offset=mod(block,4)*size
   const order=shuffle(pool.slice(offset,offset+size),seeded('seven-'+i+'-'+block))
   blocks.set(block,order)
  }
  return blocks.get(block)[mod(pos,size)]
 })
}
// Swap the opening questions into the launch positions once. All other
// dates use the same ordering and therefore maintain spacing.
pools.forEach((pool,i)=>{
 const a=pool.indexOf(opening[i]),b=pool.indexOf(dailyCards(i,0,1)[0])
 ;[pool[a],pool[b]]=[pool[b],pool[a]]
})
export function newQuiz(key,previous=[]){
 const day=(Date.parse(key+'T00:00:00Z')-launch)/86400000
 const daily=Number.isFinite(day),rand=seeded('seven-'+key)
 const bonus=daily?mod(day,3):Math.floor(rand()*3)
 const hands=pools.map((pool,i)=>daily?dailyCards(i,day,i===bonus?3:2):
  shuffle(pool.filter(id=>!previous.includes(id)),rand))
 const order=[0,1,2,0,1,2,bonus]
 if(bonus===2)[order[4],order[5]]=[2,1]
 const ids=order.map(i=>hands[i].shift())
 return {version:3,key,ids,answers:[],index:0,started:false}
}
export function extendQuiz(old,next){
 if(old.version===2){
  // Old questions still point into the current bank. Preserve the draft
  // and the answer reveal, even if the player was on the old summary.
  const ids=[...new Set([...old.ids,...next.ids])].slice(0,quizLength)
  return {...old,version:next.version,ids}
 }
 // The original bank had different IDs. Keep its already earned points.
 next.answers=old.answers.map((a,i)=>({...a,category:'Question '+(i+1)}))
 next.index=old.answers.length
 next.started=old.started
 return next
}
export const quizAverage=q=>q.answers.length?Math.round(quizTotal(q)/q.answers.length):0
export function checkAnswer(q,value){
 if(!value.trim()||/[£$€]/.test(value)||/^-\s*\d/.test(value))return undefined
 const input=normal(q.strip?value.trim().replace(q.strip,''):value)
 return q.answers.find(a=>a.forms.includes(input))
}
export const quizTotal=q=>q.answers.reduce((s,v)=>s+v.points,0)
