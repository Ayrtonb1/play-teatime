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
 topic('World map','Name a country that shares a land border with Germany.','France|Poland|Austria|Netherlands/Holland|Belgium|Switzerland|Denmark|Czechia/Czech Republic|Luxembourg'),
 topic('South America','Name one of the twelve sovereign countries in South America.','Brazil/Brasil|Argentina|Chile|Peru|Colombia|Venezuela|Uruguay|Ecuador|Bolivia|Paraguay|Guyana|Suriname/Surinam'),
 topic('Europe','Name one of the six founding members of the European Economic Community in 1957.','France|West Germany/Germany/Federal Republic of Germany/FRG|Italy|Belgium|Netherlands/Holland|Luxembourg'),
 topic('On the map','Name a US state beginning with the letter M.','Massachusetts|Michigan|Mississippi|Minnesota|Missouri|Montana|Maine|Maryland'),
 topic('Down under','Name one of Australia’s six states. Territories don’t count.','New South Wales/NSW|Queensland/QLD|Victoria/VIC|Western Australia/WA|South Australia/SA|Tasmania/TAS'),
 topic('North America','Name a Canadian province. Territories don’t count.','Ontario|Quebec|British Columbia/BC|Alberta|Nova Scotia|Manitoba|Saskatchewan|Newfoundland and Labrador/Newfoundland & Labrador|New Brunswick|Prince Edward Island/PEI'),
 topic('Great Lakes','Name one of North America’s five Great Lakes.','Superior|Michigan|Ontario|Erie|Huron',/^lake\s+/i),
 topic('Asia','Name a country that shares a land border with China.','India|Russia/Russian Federation|Mongolia|North Korea/DPRK|Nepal|Pakistan|Vietnam|Bhutan|Myanmar/Burma|Afghanistan|Kazakhstan|Laos|Kyrgyzstan|Tajikistan')
]
const culture=[
 topic('Music','Give the first name of a Spice Girl. Include the surname or initial for either Melanie.','Victoria Beckham/Victoria/Victoria Adams|Geri Halliwell/Geri/Geri Horner|Emma Bunton/Emma|Melanie Brown/Melanie B/Mel B/Mel Brown|Melanie Chisholm/Melanie C/Mel C/Mel Chisholm'),
 topic('Film','Name an actor who played James Bond in an Eon Productions film released from 1962 to 2021.','Daniel Craig/Craig|Sean Connery/Connery|Roger Moore/Moore|Pierce Brosnan/Brosnan|Timothy Dalton/Dalton|George Lazenby/Lazenby'),
 topic('Fiction','Name a novel in the original seven-book Harry Potter series.','Philosopher’s Stone/Sorcerer’s Stone|Chamber of Secrets|Prisoner of Azkaban|Goblet of Fire|Deathly Hallows|Order of the Phoenix|Half-Blood Prince',/^harry potter and (the )?/i),
 topic('History','Name a British monarch who reigned during any part of 1901–2000. Include the regnal number where applicable.','Elizabeth II/Elizabeth 2/Elizabeth the Second|Victoria|George VI/George 6/George the Sixth|Edward VIII/Edward 8/Edward the Eighth|George V/George 5/George the Fifth|Edward VII/Edward 7/Edward the Seventh',/^(king|queen)\s+/i),
 topic('Literature','Name one of Jane Austen’s six completed novels.','Pride and Prejudice|Sense and Sensibility|Emma|Persuasion|Mansfield Park|Northanger Abbey'),
 topic('The calendar','Name a month with 31 days.','January/Jan|December/Dec|July/Jul|August/Aug|March/Mar|May|October/Oct'),
 topic('Music','Name one of the four members of the Beatles’ classic line-up.','John Lennon/John/Lennon|Paul McCartney/Paul/McCartney|Ringo Starr/Ringo/Starr/Richard Starkey|George Harrison/George/Harrison'),
 topic('Westminster','Name a UK prime minister who held office at any point from 2010 to 2024 inclusive.','Boris Johnson/Johnson|David Cameron/Cameron|Rishi Sunak/Sunak|Keir Starmer/Starmer/Sir Keir Starmer|Theresa May/May|Liz Truss/Truss|Gordon Brown/Brown'),
 topic('Languages','Name one of the six official languages of the United Nations.','English|French|Spanish|Chinese/Mandarin/Mandarin Chinese|Russian|Arabic'),
 topic('Stories','Name one of the four March sisters in Little Women.','Jo/Josephine|Meg/Margaret|Amy|Beth/Elizabeth',/\s+march$/i)
]
const facts=[
 topic('Football','Name a country that won the men’s FIFA World Cup between 1930 and 2022 inclusive.','Brazil/Brasil|England|Argentina|Germany/West Germany|France|Italy|Spain|Uruguay'),
 topic('Space','Name one of the eight planets in our solar system.','Earth|Mars|Jupiter|Saturn|Venus|Mercury|Uranus|Neptune'),
 topic('Football','Name a club that won the English Premier League between 1992/93 and 2023/24 inclusive.','Manchester United/Man Utd/Man United/Man U/Manchester Utd/MUFC|Manchester City/Man City/MCFC|Arsenal|Liverpool/LFC|Chelsea/CFC|Leicester City/Leicester|Blackburn Rovers/Blackburn',/\s+f\.?c\.?$/i),
 topic('Chemistry','Name one of the first ten elements in the periodic table.','Hydrogen/H|Helium/He|Oxygen/O|Carbon/C|Lithium/Li|Nitrogen/N|Neon/Ne|Boron/B|Fluorine/F|Beryllium/Be'),
 topic('Rugby union','Name a team in the men’s Six Nations Championship in 2024.','England|Wales|Scotland|Ireland|France|Italy'),
 topic('Olympic sport','Name a city that hosted the Summer Olympics from 2000 to 2024 inclusive.','London|Paris|Tokyo|Beijing/Peking|Sydney|Rio de Janeiro/Rio|Athens'),
 topic('Snooker','Name a ball colour on a standard snooker table. Include the cue ball if you like.','Red|Black|White/Cue ball/Cue|Yellow|Blue|Green|Pink|Brown',/\s+ball$/i),
 topic('Natural history','Name a living species of big cat in the genus Panthera.','Lion/Panthera leo|Tiger/Panthera tigris|Leopard/Panthera pardus|Jaguar/Panthera onca|Snow leopard/Panthera uncia'),
 topic('Mathematics','Name a prime number between 10 and 50. Digits or words are fine.','11/eleven|13/thirteen|17/seventeen|19/nineteen|23/twenty three|29/twenty nine|31/thirty one|37/thirty seven|41/forty one|43/forty three|47/forty seven'),
 topic('Athletics','Name an event in the men’s Olympic decathlon.','100 metres/100m/100 meters/100m sprint|Long jump|High jump|Javelin throw/Javelin|Discus throw/Discus|Shot put/Shotputt|Pole vault|400 metres/400m/400 meters|1500 metres/1500m/1500 meters|110 metres hurdles/110m hurdles/110 meter hurdles/110 metre hurdles/110 meters hurdles')
]
export const decks=[places,culture,facts]
export const topics=decks.flat()
export function newQuiz(key,previous=[]){
 const day=Date.parse(key+'T00:00:00Z')/86400000
 const ids=decks.map((deck,i)=>{
  const pool=deck.map(t=>topics.indexOf(t))
  if(Number.isFinite(day)){
   const shifted=day+3*i
   const index=((shifted%pool.length)+pool.length)%pool.length
   const batch=Math.floor(shifted/pool.length)
   const order=shuffle(pool,seeded('rare-1-'+i+'-'+batch))
   const previousLast=shuffle(pool,seeded('rare-1-'+i+'-'+(batch-1))).at(-1)
   if(order[0]===previousLast)[order[0],order[1]]=[order[1],order[0]]
   return order[index]
  }
  return shuffle(pool.filter(id=>!previous.includes(id)),seeded(key+'quiz'+i))[0]
 })
 return {key,ids,answers:[],index:0,started:false}
}
export function checkAnswer(q,value){
 const input=normal(q.strip?value.trim().replace(q.strip,''):value)
 return q.answers.find(a=>a.forms.includes(input))
}
export const quizTotal=q=>q.answers.reduce((s,v)=>s+v.points,0)
