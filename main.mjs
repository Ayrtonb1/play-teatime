import {createGame,ukDate,shuffle,wordScore,numberScore,longest,calculate,mixes} from './engine.mjs'
import {icon} from './icons.mjs'
import {showSponsor} from './sponsor.mjs'
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s)
const dialog=$('dialog'), board=$('#board'), under=$('#below')
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
all('.wings').forEach(el=>el.innerHTML='<i></i>'.repeat(10))
const key='teatime:v1'
let data={},storageOK=true
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{storageOK=false}
data.options??={timed:true,sound:true}
data.scores??={}
let date=ukDate(),mode=data.mode==='practice'&&data.practice?'practice':'daily',round=data.round==='numbers'?'numbers':'letters',words=null,alertTimeout,audio
const practiceKey=()=> 'practice-'+Date.now()+'-'+Math.random()
if(data.daily?.key!==date){data.daily=createGame(date);if(mode==='daily')round='letters'}
const game=()=>data[mode], current=()=>game()[round]
const other=()=>round==='letters'?'numbers':'letters'
const total=g=>(g.letters.result?.score||0)+(g.numbers.result?.score||0)
const finished=g=>g.letters.result&&g.numbers.result
const dateText=()=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'})
function save(){data.mode=mode;data.round=round;try{localStorage.setItem(key,JSON.stringify(data))}catch{storageOK=false}}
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
 if(round!=='letters'||current().result)return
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
function intro(){
 const letters=round==='letters'
 const sample=letters?'<b>T</b><b>E</b><b>A</b>':'<b>8</b> × <b>4</b> = <b>32</b>'
 const rules=letters
  ? 'Use the nine tiles to make the longest word you can. Tap or type at least three letters, using each tile only once.'
  : 'Combine six numbers to get as close to the target as you can. Pick a tile, an operator and another tile. Reuse the result. Only positive whole numbers count.'
 const points=letters?'Earn one point per letter, or 10 if you match the longest word.':'Score 10 for an exact match, 7 within five or 4 within ten.'
 const note=data.options.timed?'Press OK to start your 60 seconds.':'Press OK to play without a timer.'
 const ready=letters&&!words
 const control=ready
  ? (words===false?button('retry','Retry loading words','refresh','primary'):button('begin','Loading…','','primary','disabled'))
  : button('begin','OK','','primary')
 return '<div class="intro"><div class="example" aria-hidden="true">'+sample+'</div><h2>'+(letters?'Letters':'Numbers')+' round</h2><p>'+rules+'</p><p>'+points+'</p><div class="startnote">'+(ready&&words===false?'Couldn’t load the word list.':(data.options.timed?icon('clock'):'')+note)+'</div>'+control+'</div>'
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
function render(){
 clearTimeout(alertTimeout)
 const g=game(),r=current()
 $('#title').textContent=mode==='daily'?'Daily Double':'Practice'
 $('#date').textContent=mode==='daily'?dateText():'Unlimited puzzles'
 for(const b of all('nav button,.tabs button'))b.setAttribute('aria-pressed',[mode,round].includes(b.dataset.act))
 for(const type of ['letters','numbers']){
  const tab=$('[data-act='+type+']')
  tab.innerHTML=icon(g[type].result?'check':type==='letters'?'abc':'calc')+(type==='letters'?'Letters':'Numbers')
 }
 $('#score').textContent=total(g)+(total(g)===1?' pt':' pts')
 board.innerHTML=r.result?resultBoard(g,round):!r.started?intro():round==='letters'?letterBoard(r):numberBoard(r)
 hints();clock();save()
}
function clock(){
 const r=current(),time=$('#time')
 const remain=r.result?r.result.seconds:r.deadline?Math.max(0,Math.ceil((r.deadline-Date.now())/1000)):r.started||!data.options.timed?null:60
 time.textContent=remain===null?'∞':remain===60?'1:00':'0:'+String(remain).padStart(2,'0')
 time.classList.toggle('low',remain!==null&&remain<=10)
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
 if(g===game()&&type===round){
  if(dialog.open)dialog.close()
  sound(result.score?820:255);render()
 }else{save();if(g===game())render()}
}
function tick(){
 const day=ukDate()
 if(day!==date){
  date=day;data.daily=createGame(date)
  if(mode==='daily'){round='letters';dialog.close()}
  render()
 }
 for(const g of [data.daily,data.practice].filter(Boolean)){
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
 const scores=Object.entries(data.scores).sort().reverse()
 let streak=0,day=Date.parse(date)
 if(!(date in data.scores))day-=86400000
 while(new Date(day).toISOString().slice(0,10) in data.scores){streak++;day-=86400000}
 const items=[[scores.length,'Days played'],[streak,'Day streak'],[scores.length?(scores.reduce((a,b)=>a+b[1],0)/scores.length).toFixed(1):'–','Average score'],[scores.length?Math.max(...Object.values(data.scores)):'–','Best score']]
 modal('Daily stats','<div class="stats">'+items.map(([v,t])=>'<div><b>'+v+'</b>'+t+'</div>').join('')+'</div><p>Finish both daily rounds to record your score out of 20. '+(storageOK?'Stats are saved in this browser.':'Storage is unavailable. Scores will be lost on reload.')+'</p>'+ok())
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
 const text='Teatime • Daily Double\n'+dateText()+'\nLetters '+g.letters.result.score+'/10 · Numbers '+g.numbers.result.score+'/10\nTotal '+total(g)+'/20'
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
 case 'begin':start(current());break
 case 'retry':loadWords();render();break
 case 'practice':
 case 'daily':
  if(action==='practice'&&!data.practice)data.practice=createGame(practiceKey(),'Mixed')
  if(mode!==action){mode=action;round=game().letters.result&&!game().numbers.result?'numbers':'letters'}
  render();break
 case 'letters':case 'numbers':round=action;render();break
 case 'new':setup();break
 case 'deal':
  data.practice=createGame(practiceKey(),$('#mix').value);mode='practice'
  
  dialog.close();render();break
 case 'share':share();break
 case 'pass':modal('Skip this round?','<p>You’ll score zero for this round and see the solution. '+(mode==='daily'?'You can’t replay it today.':'')+'</p><div class="actions">'+button('close','Keep playing')+button('skip','Skip round','','primary')+'</div>');break
 case 'skip':dialog.close();finish(game(),round,'pass');break
 case 'stats':showStats();break
 case 'help':modal('How to play','<p>Play either round first. Press OK on the rules screen to reveal the puzzle and start the one-minute timer. The clock keeps running if you switch away. Turn it off in Settings before you start.</p><h3>Letters</h3><p>Tap the tiles or type a word of three or more letters. Use each tile once. Shuffle keeps your answer intact. Submit a valid word to finish. Earn one point per letter, or 10 points if you match the longest possible word.</p><h3>Numbers</h3><p>Pick a number, an operator and a second number. Your result replaces the first tile. Keep combining tiles using positive whole numbers. Submit scores the closest result you made.</p><p>Hit the target for 10 points, get within 5 for 7 points or within 10 for 4 points.</p><p>When time runs out, we score your current valid word or closest calculation. Daily puzzles refresh at midnight UK time.</p>'+ok());break
 case 'settings':modal('Settings','<label>One-minute timer <input type="checkbox" id="timed" '+(data.options.timed?'checked':'')+'></label><p>Timer changes apply to rounds you haven’t started yet.</p><label>Sound effects <input type="checkbox" id="sound" '+(data.options.sound?'checked':'')+'></label>'+ok())
  for(const k of ['timed','sound'])$('#'+k).onchange=e=>{data.options[k]=e.target.checked;render();if(k==='sound')sound()};break
 case 'privacy':modal('Privacy','<p>Teatime saves your puzzles, settings and scores in this browser’s local storage. Clear this site’s data in your browser to remove them.</p><p>The game doesn’t send your answers to a server. It uses no third-party analytics or advertising cookies. Your hosting provider may process requests when you load the page.</p><p>Sharing is optional. Your result contains the date and scores, without your answers.</p>'+ok());break
 case 'about':modal('About Teatime','<p>Two puzzles for your tea break, with a new Daily Double every midnight UK time. Practice as often as you like.</p><p>Teatime is an independent puzzle game. It has no affiliation with a television programme or broadcaster.</p><p>Our English <a href="words-license.txt" target="_blank">word list</a> includes British and American spellings. Some uncommon words and names may be missing or accepted.</p><p>Fonts licensed under the SIL Open Font Licence include <a href="fonts/fraunces-LICENSE.txt" target="_blank">Fraunces</a>, <a href="fonts/dm-sans-LICENSE.txt" target="_blank">DM Sans</a> and <a href="fonts/outfit-LICENSE.txt" target="_blank">Outfit</a>.</p>'+ok());break
 default:play(action,i,op)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b&&!b.disabled){handle(b.dataset.act,Number(b.dataset.i),b.dataset.op);return}
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
})
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||current().result||!current().started)return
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
