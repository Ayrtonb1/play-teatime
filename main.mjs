import {levels,newClub,nextPuzzle,choose,clubScore} from './club.mjs'
import {newQuiz,extendQuiz,quizAverage,quizLength,checkAnswer,quizTotal,topics} from './rare.mjs'
import {showDial,showColumn,showArena} from './dial.mjs'
import {createGame,ukDate,shuffle,wordScore,numberScore,longest,calculate,mixes} from './engine.mjs'
import {backdrop} from './studio.mjs'
import {icon} from './icons.mjs'
import {showSponsor} from './sponsor.mjs'
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const dialog=$('dialog'), board=$('#board'), under=$('#below')
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))

const key='teatime:v1'
let data={},storageOK=true
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{storageOK=false}
data.options??={timed:true,sound:true}
data.scores??={}
data.rareScores??={} // Earlier three-question totals
data.lowbrowScores??={}
data.clubScores??={}
data.options.clubTimed??=true
let section=['rare','club'].includes(data.section)?data.section:'double'
const isClub=()=>section==='club'
let date=ukDate(),mode=data.mode==='practice'&&data.practice?'practice':'daily',round=data.round==='numbers'?'numbers':'letters',words=null,alertTimeout,audio
const practiceKey=()=> 'practice-'+Date.now()+'-'+Math.random()
if(data.daily?.key!==date){data.daily=createGame(date);if(mode==='daily')round='letters'}
// Upgrade daily first so practice can exclude the expanded daily draw.
for(const g of [data.daily,data.practice]){
 const old=g?.quiz
 if(!old||old.version===3)continue
 const next=g===data.daily?newQuiz(date):freshQuiz(old.version===2?old.ids:[])
 g.quiz=extendQuiz(old,next)
}
const game=()=>data[mode], current=()=>game()[round]
const other=()=>round==='letters'?'numbers':'letters'
const total=g=>(g.letters.result?.score||0)+(g.numbers.result?.score||0)
const finished=g=>g.letters.result&&g.numbers.result
const dateText=()=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'})
function save(){data.section=section;data.mode=mode;data.round=round;try{localStorage.setItem(key,JSON.stringify(data))}catch{storageOK=false}}
function sound(hz=420){
 if(!data.options.sound)return
 try{
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume()
  const o=audio.createOscillator(),v=audio.createGain()
  o.type='sine';o.frequency.value=hz
  v.gain.value=.065;v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.125)
  o.connect(v);v.connect(audio.destination);o.start();o.stop(audio.currentTime+.14)
 }catch{}
}
async function dictionary(){
 try{
  if(window.teatimeLexicon){ words=new Set(window.teatimeLexicon.split('\n'));return }
  const resp=await fetch('words.txt')
  if(!resp.ok)throw Error()
  const rows=(await resp.text()).trim().split('\n')
  if(rows.length<100000)throw Error()
  words=new Set(rows)
 }catch{words=false}
}
async function loadWords(){
 words=null
 await dictionary()
 if(section!=='double'||round!=='letters'||current().result)return
 if(!current().started)render()
 else if(!words)message('Word list unavailable. Tap Submit to retry.')
}
loadWords()
function button(action,text,symbol='',style='',attrs=''){
 return '<button data-act="'+action+'" class="key '+style+'" '+attrs+'>'+(symbol?icon(symbol):'')+text+'</button>'
}
const submit=()=>button('submit','Submit','check','primary')
const lightweight=(act,text)=>'<button data-act="'+act+'">'+text+'</button>'
function numberTiles(r){return r.steps.at(-1)?.tiles||r.numbers}
const selectedWord=r=>r.used.map(i=>r.tiles[i]).join('')
const isRare=()=>section==='rare'
function freshQuiz(previous=[]){
 const daily=data.daily.quiz??=newQuiz(date)
 return newQuiz(practiceKey(),[...previous,...daily.ids])
}
const quiz=()=>game().quiz??=(mode==='daily'?newQuiz(date):freshQuiz())
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function startButton(ready=false){
 if(ready)return words===false?button('retry','Retry loading words','refresh','primary'):button('begin','Loading…','','primary','disabled')
 return button('begin','OK, start '+(isRare()?'quiz':'round'),'','primary')
}
function intro(){
 const letters=round==='letters'
 const sample=letters?'<b>T</b><b>E</b><b>A</b>':'<b>8</b> × <b>4</b> = <b>32</b>'
 const rules=letters
  ? 'Make the longest word you can from nine letters. Tap or type at least three, using each tile only once.'
  : 'Pick a number, an operation and a second number. Use the result to get closer to the target.'
 const points=letters?'Score a point per letter, or 10 if you match the longest word.':'Positive whole numbers only. Score 10 for a hit, 7 within five or 4 within ten.'
 const note=letters&&words===false?'Word list unavailable':data.options.timed?'60 seconds':'Untimed'
 return '<div class="intro"><div class="example" aria-hidden="true">'+sample+'</div><h1>'+(letters?'Letters':'Numbers')+' <em>round</em></h1><p>'+rules+'</p><p>'+points+'</p><div class="start">'+startButton(letters&&!words)+'<span class="startnote">'+icon('clock')+note+'</span></div></div>'
}
const club=()=>game().club??=(mode==='daily'?newClub(date):freshClub())
function freshClub(){
 const daily=data.daily.club??=newClub(date)
 return newClub(practiceKey(),[...daily.puzzles,...(data.practice?.club?.puzzles||[])].map(p=>p.kind))
}
function clubClock(){
 const g=club(),timer=$('#remaining')
 if(!timer||!g.deadline)return
 const ms=Math.min(30000,Math.max(0,g.deadline-Date.now()))
 timer.textContent=Math.ceil(ms/1000)+'s'
 timer.classList.toggle('urgent',ms<=5000)
 $('#arc').setAttribute('stroke-dasharray',ms/300+' 100')
}
function renderClub(){
 const g=club(),i=g.index,p=g.puzzles[i],a=g.answers[i],score=clubScore(g)
 const intro=i<0,done=i===levels.length,active=!intro&&!done&&!a
 $('#questions').textContent=intro?'Six puzzles':done?'Your result':'Puzzle '+(i+1)+' of 6'
 $('#scoreLabel').textContent='Correct'
 $('#score').textContent=score
 $('#max').textContent='/ 6'
 const lights=intro?100:done?Math.round(100*score/6):p.level
 showArena(intro?'1%':done?score+'/6':p.level+'%',intro?'FINAL':done?'CORRECT':'LEVEL',lights)
 const track='<ol class="track" aria-label="Difficulty levels">'+levels.map((v,j)=>{
  const result=g.answers[j]
  const state=result?(result.correct?'solved':'missed'):j===i?'here':''
  return '<li class="'+state+'" '+(j===i?'aria-current="step"':'')+'>'+(result?(result.correct?'✓ ':'× '):'')+v+'%</li>'
 }).join('')+'</ol>'
 let html
 if(intro){
  html='<div class="intro"><h1>One in <em>100</em></h1><p>Pick the right answer from four. The puzzles get harder as the lights go out.</p>'+track+'<p>Even if you slip up, you still get a go at the 1% puzzle.</p><div class="start">'+button('clubNext','OK, start quiz','','primary')+'<span class="startnote">'+icon('clock')+(data.options.clubTimed?'30s each':'Untimed')+'</span></div></div>'
 }else if(done){
  const final=g.answers.at(-1).correct
  html='<div class="result"><small>'+(final?'1% puzzle solved':'Six puzzles complete')+'</small><h2>'+(score===6?'A perfect six!':score+' out of 6')+'</h2>'+track+
  '<p>'+(final?'You cracked the toughest one.':score?'Your toughest solve was the '+levels[g.answers.map(a=>a.correct).lastIndexOf(true)]+'% puzzle.':'Try an untimed round in practice to work through the clues.')+'</p><div class="actions">'+(mode==='daily'?button('share','Share score','share')+button('practice','Play practice','dice','primary'):button('clubNew','New quiz','refresh','primary'))+'</div></div>'
 }else{
  const title=a?(a.correct?'Correct!':a.choice===null?'Time’s up!':'Not quite'):p.level===1?'The final puzzle':p.level+'% puzzle'
  html='<div class="challenge"><div class="clubTitle"><span class="overline">'+title+'</span>'+(active&&g.deadline?'<span id="remaining" role="timer"></span>':'')+'</div><h1>'+p.prompt+'</h1>'+(p.clue?'<div class="clue">'+p.clue+'</div>':'')
  if(active){
   html+='<div class="choices">'+p.choices.map((choice,j)=>button('clubChoose','<b>'+'ABCD'[j]+'</b>'+choice,'','','data-i="'+j+'"')).join('')+'</div>'
  }else{
   html+='<p class="explanation"><strong>'+p.choices[p.right]+'</strong> · '+p.why+'</p>'+(a.choice!==null&&!a.correct?'<p class="picked">You chose '+p.choices[a.choice]+'.</p>':'')+'<div class="actions">'+button('clubNext',p.level===1?'See results':'Next puzzle · '+levels[i+1]+'%','','primary')+'</div>'
  }
  html+='</div>'
 }
 board.innerHTML=html
 under.className=''
 under.innerHTML=lightweight('help','How to play')+'<span>Percentages show difficulty</span>'+(mode==='practice'&&!done?lightweight('new','New quiz'):'')
 clubClock();save()
}
function answerClub(owner,choice){
 const g=owner.club,a=choose(g,choice,Date.now())
 if(!a)return
 if(owner===data.daily&&g.answers.length===levels.length)data.clubScores[date]=clubScore(g)
 if(owner===game()&&isClub()){
  sound(a.correct?800:240);render()
 }else save()
}
function clubHelp(){
 modal('One in 100','<p>Six logic puzzles build up to the 1% question. The percentages describe difficulty and are estimates. Each correct answer is worth one point.</p><p>Choose A, B, C or D by tapping or pressing the matching key. A choice locks in straight away. You can still try the next puzzle if you miss one.</p><p>Press OK to start. The 30-second clock keeps running if you leave. Take as long as you like to read the explanation. Switch off the timer in Settings before the next puzzle for untimed play.</p><p>The daily challenge changes at midnight UK time. Practice has separate puzzles and unlimited retries.</p>'+ok())
}
function quizIntro(){
 return '<div class="intro"><h1>Low<span>brow</span></h1><p>Seven questions. Think of a correct answer most people would miss. The less obvious it is, the fewer points you score.</p><p>Lowest score wins. A perfect answer gets zero. A wrong answer or a pass costs 100 points.</p><div class="start">'+startButton()+'<span class="startnote">'+icon('clock')+'Untimed</span></div></div>'
}
function quizBoard(q){
 if(!q.started)return quizIntro()
 const n=q.index,summary=n===q.ids.length,topic=topics[q.ids[n]],answer=q.answers[n]
 const top=summary?'Your result':topic.category
 let out='<div class="quiz"><div class="overline">'+top+'</div>'
 if(summary){
  const points=quizTotal(q)
  out+='<h1>'+ (points===0?'A perfect zero!':points+' points')+'</h1><p>Average per question · '+quizAverage(q)+'</p><ol class="totals">'+q.answers.map((a,i)=>'<li><span>'+escapeText(a.category||topics[q.ids[i]].category)+' · '+escapeText(a.name)+'</span><b>'+a.points+' pts</b></li>').join('')+'</ol><div class="actions">'+(mode==='daily'?button('share','Share score','share')+button('practice','Play practice','dice','primary'):button('rareNew','New quiz','refresh','primary'))+'</div>'
 }else if(!answer){
  out+='<h1>'+topic.prompt+'</h1><form id="guess"><input maxlength="72" id="entry" aria-label="Your answer" placeholder="Your answer" autocomplete="off" autocorrect="off" spellcheck="false" required><button class="key primary" type="submit">Submit</button></form><button class="pass" data-act="rarePass">Pass (+100)</button>'
 }else{
  const best=topic.answers.at(-1)
  const title=answer.pass?'Passed':!answer.correct?'Not on the list':answer.points===0?'A perfect zero!':answer.points<15?'Nicely spotted!':'Correct!'
  out+='<h1>'+title+'</h1><p>'+escapeText(answer.name)+' · <strong>'+answer.points+' points</strong></p>'
  if(answer.points!==0)out+='<p>A zero-point answer was <strong>'+best.name+'</strong>.</p>'
  out+='<details><summary>See all '+topic.answers.length+' answers</summary><p>'+topic.prompt+'</p><ol>'+[...topic.answers].reverse().map(a=>'<li>'+a.name+'<b>'+a.points+' pts</b></li>').join('')+'</ol></details><div class="actions">'+button('rareNext',n===q.ids.length-1?'See total':'Next question','','primary')+'</div>'
 }
 return out+'</div>'
}
function renderQuiz(animate=false){
 clearTimeout(alertTimeout)
 const q=quiz(),ans=q.answers[q.index]
 $('#questions').textContent=!q.started?'Seven questions':q.index===q.ids.length?'Quiz complete':'Question '+(q.index+1)+' of '+q.ids.length
 $('#scoreLabel').textContent='Total'
 $('#score').textContent=String(quizTotal(q)).padStart(2,'0')
 $('#max').textContent='pts'
 board.innerHTML=quizBoard(q)
 const summary=q.index===q.ids.length
 board.classList.toggle('revealing',animate&&ans?.points<100)
 $('#score').classList.toggle('revealing',animate&&ans?.points<100)
 showColumn(summary?quizAverage(q):ans?.points??null,animate,summary)
 if($('#entry')){
  $('#entry').value=q.draft||''
  $('#entry').addEventListener('input',e=>{q.draft=e.target.value;save()})
  $('#guess').onsubmit=e=>{e.preventDefault();submitQuiz(false)}
 }
 hints();save()
}
function submitQuiz(pass){
 const q=quiz()
 if(!q.started||q.index>=q.ids.length||q.answers[q.index])return
 const value=$('#entry')?.value.trim()||''
 if(!pass&&!value)return message('Type an answer or choose Pass.')
 const a=pass?null:checkAnswer(topics[q.ids[q.index]],value)
 q.answers.push({name:pass?'Pass':a?.name||value,points:a?.points??100,correct:!!a,pass})
 q.draft=''
 if(mode==='daily'&&q.answers.length===q.ids.length)data.lowbrowScores[date]=quizTotal(q)
 sound(!a?225:a.points===0?970:650)
 render(true)
}
function rareHelp(){
 modal('Lowbrow','<p>Think of a correct answer that other people might overlook. Enter one answer per question. There’s no timer.</p><h3>How scoring works</h3><p>We rank answers by how familiar we think they are. Each answer has a fixed score based on that estimate. We haven’t polled players. Each list has a zero-point answer. An incorrect answer or pass scores 100.</p><p>We ignore capital letters, spaces, accents and punctuation. Check your spelling before submitting. After each question you can see the full list and scores.</p><p>Watch the column drop from 100 to your score. On the final screen it shows your average. Add up the seven scores and aim for the lowest total. A fresh daily quiz arrives at midnight UK time.</p>'+ok())
}
function letterBoard(r){
 return '<p class="prompt">Make the longest word you can.</p><div class="rack">'+
 r.tiles.map((c,i)=>'<button class="tile '+(r.used.includes(i)?'used':'')+'" data-act="tile" data-i="'+i+'" '+(r.used.includes(i)?'disabled':'')+'>'+c+'</button>').join('')+
 '</div><div class="answer" aria-label="Your word '+selectedWord(r)+'">'+
 r.tiles.map((c,i)=>'<span class="'+(i===r.used.length?'next':'')+'">'+(selectedWord(r)[i]||'')+'</span>').join('')+
 '</div><div class="actions">'+button('shuffle','Shuffle','shuffle')+button('delete','Delete','delete')+submit()+'</div>'
}
function numberBoard(r){
 const tiles=numberTiles(r)
 return '<p class="prompt">Get as close as you can to <b class="target">'+r.target+'</b></p><div class="rack nums">'+
 tiles.map((c,i)=>'<button class="tile '+(c===null?'used':r.first===i?'chosen':'')+(c>=1000?' long':'')+'" data-act="tile" data-i="'+i+'" '+(c===null?'disabled':'')+'>'+(c??'')+'</button>').join('')+
 '</div><div class="ops">'+['+','−','×','÷'].map(op=>button('op',op,'',r.op===op?'chosen':'','data-op="'+op+'"')).join('')+
 '</div><div class="work">'+(r.steps.map(s=>'<span>'+s.text+'</span>').join('')||'Pick a number, an operator and another number.')+
 '</div><div class="actions">'+button('undo','Undo','undo')+button('reset','Reset','refresh')+submit()+'</div>'
}
function resultBoard(g,type){
 const r=g[type],res=r.result,letters=type==='letters',done=finished(g)
 const title=res.reason==='pass'?'Round skipped':res.reason==='time'?'Time’s up!':res.score===10?'Spot on!':res.score>0?'Nicely played!':'Round complete'
 const label=letters?'Letters':'Numbers'
 const detail=letters?
 (res.word?'You played <strong>'+res.word+'</strong>. ':'')+'Longest '+(res.best.length>1?'words include':'word')+' <strong>'+res.best.join(', ')+'</strong>':
 (res.value!==null?'You got <strong>'+res.value+'</strong>, '+(res.value===r.target?'right on target.':Math.abs(res.value-r.target)+' away from '+r.target+'.'):'Target <strong>'+r.target+'</strong>')+'<div class="proof">'+r.proof.map(p=>'<b>'+p+'</b>').join('')+'</div>'
 return '<div class="result"><small>'+label+' · '+res.score+'/10 pts</small><h2>'+title+'</h2><p>'+detail+'</p>'+
 (done?'<p>'+ (mode==='daily'?'Daily':'Practice')+' score <strong>'+total(g)+'/20</strong></p>':'')+
 '<div class="actions">'+(done?(mode==='daily'?button('share','Share score','share')+button('practice','Play practice','dice','primary'):button('new','New game','dice','primary')):button(other(),letters?'Play numbers':'Play letters',letters?'calc':'abc','primary'))+'</div></div>'
}
function hints(){
 if(isRare()){
  under.className=''
  under.innerHTML=lightweight('help','How are answers scored?')+'<span>Scores are estimated</span>'+(mode==='practice'&&quiz().index!==quizLength?lightweight('new','New quiz'):'')
  return
 }
 const r=current(),letters=round==='letters'
 under.className=''
 if(!r.started&&!r.result){
  under.innerHTML=mode==='practice'?lightweight('new','New practice game'):''
  return
 }
 if(r.result){
  under.innerHTML=mode==='daily'?(finished(game())?'New puzzles at midnight UK time.':'Complete both rounds for your daily score.'):'Practice scores stay separate from your daily stats.'
  return
 }
 let info
 if(letters)info=r.used.length?r.used.length+(r.used.length===1?' letter':' letters')+' · '+(r.used.length>=3?'longest word earns 10 pts':'3 minimum'):'Tap or type letters to play.'
 else info=r.first!==null?(r.op?'Select a second number.':'Pick an operator.'):r.steps.length?'Submit your closest result.':mode==='practice'?r.mix+' draw':'Use each tile at most once.'
 under.className=''
 under.innerHTML='<span>'+icon(letters?'keyboard':'calc')+info+'</span>'+lightweight('pass','Skip round')+
 (mode==='practice'?lightweight('new',letters?'New game':'New draw'):'')
}
function message(s){
 clearTimeout(alertTimeout)
 under.className='alert';under.setAttribute('role','status');under.textContent=s
 alertTimeout=setTimeout(hints,2800)
}
function render(animate=false){
 clearTimeout(alertTimeout)
 const g=game(),r=current()
 document.body.classList.toggle('rare',isRare())
 document.body.classList.toggle('club',isClub())
 document.title='Teatime | '+(isClub()?'One in 100':isRare()?'Lowbrow':'Daily Double')
 const [weekday,calendar]=dateText().split(', ')
 $('#date').innerHTML='<b>'+weekday+'</b> '+calendar
 const scenery=$('#scenery')
 if(scenery.dataset.game!==section){
  scenery.dataset.game=section
  scenery.innerHTML=backdrop(section)
 }
 for(const b of all('nav button,.tabs button,.modes button'))b.setAttribute('aria-pressed',[mode,round,section].includes(b.dataset.act))
 $('.stage').classList.toggle('isPlaying',isClub()?club().index>=0:isRare()?quiz().started:!!(r.started&&!r.result))
 if(isRare()){renderQuiz(animate);return}
 board.classList.remove('revealing')
 $('#score').classList.remove('revealing')
 if(isClub()){renderClub();return}
 for(const type of ['letters','numbers']){
  const tab=$('[data-act='+type+']')
  tab.innerHTML=(g[type].result?icon('check'):'')+(type==='letters'?'Letters':'Numbers')
 }
 $('#scoreLabel').textContent='Score'
 $('#score').textContent=String(total(g)).padStart(2,'0')
 $('#max').textContent='/ 20'
 board.innerHTML=r.result?resultBoard(g,round):!r.started?intro():round==='letters'?letterBoard(r):numberBoard(r)
 hints();clock();save()
}
function clock(){
 if(isClub()){clubClock();return}
 if(isRare())return
 const r=current()
 const deadline=!r.result&&r.deadline||null
 const value=r.result?r.result.seconds:deadline?60:r.started||!data.options.timed?null:60
 showDial(deadline&&matchMedia('(prefers-reduced-motion: reduce)').matches?Math.ceil((deadline-Date.now())/1000):value,deadline)
}
function start(r){
 if(r.started||r.result||(round==='letters'&&!words))return
 r.started=true
 if(data.options.timed)r.deadline=Date.now()+60000
 render()
 if($('.stage').getBoundingClientRect().bottom>window.innerHeight){
  $('.stage').scrollIntoView({block:'nearest'})
 }
}
function finish(g,type,reason){
 const r=g[type],automatic=reason!=='submit'
 if(r.result)return
 const seconds=r.deadline?Math.max(0,Math.ceil((r.deadline-Date.now())/1000)):null
 let result={score:0,reason,seconds}
 if(type==='letters'){
  if(!words){if(!automatic||reason==='pass')message('Loading word list. Please try again.');if(words===false){words=null;dictionary()}return}
  const w=selectedWord(r)
  if(!automatic&&w.length<3)return message('Make a word of at least three letters.')
  const valid=reason!=='pass'&&words.has(w.toLowerCase())
  if(!automatic&&!valid)return message(w+' isn’t in our word list. Try another word.')
  result.word=valid?w:''
  result.best=longest(r.tiles,words)
  result.score=valid?wordScore(w,result.best[0]?.length):0
 }else{
  if(!automatic&&!r.steps.length)return message('Complete a calculation first.')
  const gap=v=>Math.abs(r.target-v)
  const values=r.steps.map(s=>s.value).sort((a,b)=>gap(a)-gap(b))
  result.value=reason==='pass'?null:values[0]??null
  result.score=result.value===null?0:numberScore(gap(result.value))
 }
 r.result=result
 if(g===data.daily&&finished(g))data.scores[g.key]=total(g)
 if(g===game()&&type===round&&section==='double'){
  if(dialog.open&&!$('#mix'))dialog.close()
  sound(result.score?820:255);render()
 }else{save();if(g===game()&&section==='double')render()}
}
function tick(){
 const day=ukDate()
 if(day!==date){
  date=day;data.daily=createGame(date)
  if(mode==='daily'){round='letters';dialog.close()}
  render()
 }
 for(const g of [data.daily,data.practice].filter(Boolean)){
  if(g.club?.deadline&&Date.now()>=g.club.deadline)answerClub(g,null)
  for(const type of ['letters','numbers']){
   const r=g[type]
   if(!r.result&&r.deadline&&Date.now()>=r.deadline)finish(g,type,'time')
  }
 }
 clock()
}
function tile(i){
 const r=current()
 if(round==='letters'){
  if(r.used.includes(i))return
  r.used.push(i);sound(360+35*r.used.length)
 }else{
  const tiles=[...numberTiles(r)]
  if(tiles[i]===null)return
  if(r.first===i){r.first=null;r.op=null}
  else if(!r.op)r.first=i
  else{
   const a=tiles[r.first],b=tiles[i],value=calculate(a,r.op,b)
   if(value===null)return message('Only positive whole numbers are allowed.')
   tiles[r.first]=value;tiles[i]=null
   r.steps.push({value,tiles,text:a+' '+r.op+' '+b+' = '+value})
   r.first=null;r.op=null
  }
  sound(510)
 }
 render()
}
function play(action,i,op){
 const r=current()
 if(!r.started||r.result||(r.deadline&&Date.now()>=r.deadline))return
 if(action==='tile')return tile(i)
 if(action==='submit')return finish(game(),round,'submit')
 if(round==='letters'){
  if(action==='shuffle'){
   const perm=shuffle(r.tiles.map((_,j)=>j))
   r.tiles=perm.map(j=>r.tiles[j]);r.used=r.used.map(j=>perm.indexOf(j));sound(290)
  }
  if(action==='delete'){r.used.pop();sound(300)}
 }else{
  if(action==='op'){
   if(r.first===null)return message('Choose a number first.')
   r.op=op;sound(350)
  }
  if(action==='undo'){if(r.op)r.op=null;else if(r.first!==null)r.first=null;else r.steps.pop()}
  if(action==='reset'){r.first=null;r.op=null;r.steps=[]}
 }
 render()
}
function modal(title,html){
 $('#modal').innerHTML='<h2 id="modal-title">'+title+'</h2>'+html
 if(!dialog.open)dialog.showModal()
}
const ok=()=>'<div class="actions">'+button('close','Got it','','primary')+'</div>'
function showStats(){
 const history=isClub()?data.clubScores:isRare()?data.lowbrowScores:data.scores
 const scores=Object.entries(history).sort().reverse()
 const days=isRare()?{...data.rareScores,...history}:history
 const legacy=isRare()&&Object.keys(data.rareScores).some(k=>!(k in history))
 let streak=0,day=Date.parse(date)
 if(!(date in days))day-=86400000
 while(new Date(day).toISOString().slice(0,10) in days){streak++;day-=86400000}
 const items=[[Object.keys(days).length,'Days played'],[streak,'Day streak'],[scores.length?(scores.reduce((a,b)=>a+b[1],0)/scores.length).toFixed(1):'–','Average score'],[scores.length?(isRare()?Math.min:Math.max)(...Object.values(history)):'–','Best score']]
 modal(isClub()?'One in 100 stats':isRare()?'Lowbrow stats':'Daily Double stats','<div class="stats">'+items.map(([v,t])=>'<div><b>'+v+'</b>'+t+'</div>').join('')+'</div><p>'+(isClub()?'Complete the six daily puzzles to record your score out of 6. ':isRare()?'Lowest total wins. Finish all seven questions to record a score. '+(legacy?'Earlier three-question games count towards days played and streaks only. ':''):'Finish both daily rounds to record your score out of 20. ')+(storageOK?'Stats are saved in this browser.':'Storage is unavailable. Scores will be lost on reload.')+'</p>'+ok())
}
function setup(){
 const mix=data.practice?.numbers.mix||'Mixed'
 modal('New practice game','<p>Choose your numbers mix. You’ll get a fresh draw for both rounds.</p><label>Number mix <select id="mix">'+Object.keys(mixes).map(m=>'<option '+(m===mix?'selected':'')+'>'+m+'</option>').join('')+'</select></label><p id="mix-info"></p><p>Small numbers range from 1 to 10, medium from 12 to 40 and big from 50 to 100.</p><div class="actions">'+button('close','Cancel')+button('deal','Deal tiles','dice','primary')+'</div>')
 const sel=$('#mix')
 sel.onchange=()=>{const [s,m,b]=mixes[sel.value];$('#mix-info').textContent=s+' small, '+m+' medium, '+b+' big.'}
 sel.onchange()
}
async function share(){
 const g=data.daily
 const text=(isClub()?'Teatime • One in 100\n'+dateText()+'\n'+g.club.answers.map(a=>a.correct?'🟩':'⬛').join('')+' '+clubScore(g.club)+'/6'+(g.club.answers.at(-1).correct?'\n1% puzzle solved!':''):isRare()?'Teatime • Lowbrow · 7 questions\n'+dateText()+'\n'+g.quiz.answers.map(a=>a.points).join(' + ')+' = '+quizTotal(g.quiz)+' points. Can you go lower?':'Teatime • Daily Double\n'+dateText()+'\nLetters '+g.letters.result.score+'/10 · Numbers '+g.numbers.result.score+'/10\nTotal '+total(g)+'/20')+'\nhttps://ayrtonb1.github.io/play-teatime/'
 try{
  if(window.webkit?.messageHandlers?.teatimeShare)window.webkit.messageHandlers.teatimeShare.postMessage(text)
  else if(navigator.share)await navigator.share({text})
  else{await navigator.clipboard.writeText(text);message('Score copied to clipboard.')}
 }catch(e){if(e.name!=='AbortError'){modal('Share score','<p>Copy your result below.</p><textarea readonly></textarea>');$('textarea').value=text;$('textarea').select()}}
}
function handle(action,i,op){
 tick()
 switch(action){
 case 'close':dialog.close();break
 case 'double':case 'rare':case 'club':section=action;render();break
 case 'clubNext':
  if(isClub()){nextPuzzle(club(),data.options.clubTimed,Date.now());render()}
  break
 case 'clubChoose':if(isClub())answerClub(game(),i);break
 case 'clubNew':
  if(mode==='practice'&&isClub()){game().club=freshClub();dialog.close();render()}
  break
 case 'begin':
  if(isRare()){quiz().started=true;render();$('#entry')?.focus({preventScroll:true})}
  else start(current())
  break
 case 'rarePass':submitQuiz(true);break
 case 'rareNext':
  if(quiz().answers[quiz().index])quiz().index++
  render();$('#entry')?.focus({preventScroll:true});break
 case 'rareNew':
  if(mode==='practice'){game().quiz=freshQuiz(quiz().ids);dialog.close();render()}
  break
 case 'retry':loadWords();render();break
 case 'practice':
 case 'daily':
  if(action==='practice'&&!data.practice)data.practice=createGame(practiceKey(),'Mixed')
  if(action==='practice'&&isClub()&&data.practice.club?.index===levels.length&&mode==='daily')data.practice.club=freshClub()
  if(action==='practice'&&isRare()&&data.practice.quiz?.index===quizLength&&mode==='daily')data.practice.quiz=freshQuiz(data.practice.quiz.ids)
  if(mode!==action){game().lastRound=round;mode=action;round=game().lastRound||(game().letters.result&&!game().numbers.result?'numbers':'letters')}
  render();break
 case 'letters':case 'numbers':round=action;render();break
 case 'new':
  if(isClub())modal('New practice quiz?','<p>Your current practice run in One in 100 will be cleared.</p><div class="actions">'+button('close','Cancel')+button('clubNew','New quiz','','primary')+'</div>')
  else if(isRare())modal('Start another quiz?','<p>Your current practice answers will be cleared.</p><div class="actions">'+button('close','Cancel')+button('rareNew','New quiz','','primary')+'</div>')
  else setup()
  break
 case 'deal':
  data.practice={...createGame(practiceKey(),$('#mix').value),quiz:data.practice?.quiz,club:data.practice?.club};mode='practice'
  
  dialog.close();render();break
 case 'share':share();break
 case 'pass':modal('Skip this round?','<p>You’ll score zero for this round and see the solution. '+(mode==='daily'?'You can’t replay it today.':'')+'</p><div class="actions">'+button('close','Keep playing')+button('skip','Skip round','','primary')+'</div>');break
 case 'skip':dialog.close();finish(game(),round,'pass');break
 case 'stats':showStats();break
 case 'help':if(isClub()){clubHelp();break}if(isRare()){rareHelp();break}modal('How to play','<p>Play either round first. Press OK on the rules screen to reveal the puzzle and start the one-minute timer. The clock keeps running if you switch away. Turn it off in Settings before you start.</p><h3>Letters</h3><p>Tap the tiles or type a word of three or more letters. Use each tile at most once. Shuffle keeps your answer intact. Submit a valid word to finish. Earn one point per letter, or 10 points if you match the longest possible word.</p><h3>Numbers</h3><p>Pick a number, an operator and a second number. Your result replaces the first tile. Keep combining tiles using positive whole numbers. Submit scores the closest result you made.</p><p>Hit the target for 10 points, get within 5 for 7 points or within 10 for 4 points.</p><p>When time runs out, we score your current valid word or closest calculation. Daily puzzles refresh at midnight UK time.</p>'+ok());break
 case 'settings':modal('Settings','<label>Daily Double timer <input type="checkbox" id="timed" '+(data.options.timed?'checked':'')+'></label><p>New Daily Double rounds get 60 seconds when enabled.</p><label>One in 100 timer <input type="checkbox" id="clubTimed" '+(data.options.clubTimed?'checked':'')+'></label><p>Applies to the next puzzle. Each timed puzzle gets 30 seconds. Lowbrow is always untimed.</p><label>Sound effects <input type="checkbox" id="sound" '+(data.options.sound?'checked':'')+'></label>'+ok())
  for(const k of ['timed','clubTimed','sound'])$('#'+k).onchange=e=>{data.options[k]=e.target.checked;render();if(k==='sound')sound()};break
 case 'privacy':modal('Privacy','<p>Teatime saves your puzzles, settings and scores in this browser’s local storage. Clear this site’s data in your browser to remove them.</p><p>The game doesn’t send your answers to a server. It uses no third-party analytics or advertising cookies. Your hosting provider may process requests when you load the page.</p><p>Sharing is optional. Your result contains the date and scores, without your answers.</p>'+ok());break
 case 'about':modal('About Teatime','<p>Daily Double, Lowbrow and One in 100 refresh at midnight UK time. Play as many practice games as you like.</p><p>Teatime is an independent puzzle game. It has no affiliation with a television programme or broadcaster.</p><p>Our English <a href="words-license.txt" target="_blank">word list</a> includes British and American spellings. Some uncommon words and names may be missing or accepted.</p><p>Fonts licensed under the SIL Open Font Licence include <a href="fonts/fraunces-LICENSE.txt" target="_blank">Fraunces</a>, <a href="fonts/dm-sans-LICENSE.txt" target="_blank">DM Sans</a> and <a href="fonts/outfit-LICENSE.txt" target="_blank">Outfit</a>.</p>'+ok());break
 default:play(action,i,op)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b?.dataset.act&&!b.disabled){handle(b.dataset.act,Number(b.dataset.i),b.dataset.op);return}
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
})
document.addEventListener('keydown',e=>{
 if(isClub()&&!dialog.open&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[a-d]$/i.test(e.key)){
  e.preventDefault();handle('clubChoose','abcd'.indexOf(e.key.toLowerCase()));return
 }
 if(section!=='double'||dialog.open||e.altKey||e.ctrlKey||e.metaKey||current().result||!current().started)return
 const k=e.key
 if(k==='Enter'&&document.activeElement.closest('button,a'))return
 if(k==='Enter'){e.preventDefault();handle('submit')}
 else if(k==='Backspace'){e.preventDefault();handle(round==='letters'?'delete':'undo')}
 else if(round==='letters'&&/^[a-z]$/i.test(k)){
  const r=current(),i=r.tiles.findIndex((c,j)=>c===k.toUpperCase()&&!r.used.includes(j))
  if(i>=0)handle('tile',i)
  else message('No '+k.toUpperCase()+' tile available.')
 }else if(round==='numbers'&&['+','-','*','/'].includes(k))handle('op',0,({'-':'−','*':'×','/':'÷','+':'+'})[k])
})
render();tick();setInterval(tick,500)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
showSponsor($('#ad'))
