// The face has its own layer. Updating the hand never rebuilds the puzzle.
const point=(deg,r)=>[200+r*Math.sin(deg*Math.PI/180),200-r*Math.cos(deg*Math.PI/180)]
function tick(angle,r,length,width,colour){
 const [x,y]=point(angle,r),[a,b]=point(angle,r-length)
 return '<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+colour+'" stroke-width="'+width+'"/>'
}
function number(angle,r,value,large){
 const [x,y]=point(angle,r)
 return '<text x="'+x+'" y="'+(y+(large?9:6))+'" font-size="'+(large?28:18)+'" font-weight="'+(large?700:550)+'">'+value+'</text>'
}
export function face(rare){
 let marks='',numbers=''
 if(rare){
  for(let n=0;n<=100;n++){
   const deg=-125+2.5*n
   marks+=tick(deg,146,n%10===0?20:n%5===0?14:7,n%10===0?4:2,n<11?'#167e72':'#242944')
   if(n%10===0)numbers+=number(deg,104,n,n%50===0)
  }
 }else{
  for(let i=0;i<60;i++){
   const major=i%5===0
   marks+=tick(i*6,145,major?21:10,major?4:2,'#142d4d')
   if(major)numbers+=number(i*6,103,i||60,i%15===0)
  }
 }
 return `<svg viewBox="0 0 400 400" aria-hidden="true" class="clockFace" text-anchor="middle" font-family="Outfit, sans-serif" fill="#102749">
 <defs>
 <linearGradient id="metal" x1="0" y1="0" x2=".72" y2="1">
 <stop stop-color="#fafcff"/><stop offset=".19" stop-color="#8dacc7"/><stop offset=".36" stop-color="#385577"/><stop offset=".49" stop-color="#c2d8eb"/><stop offset=".63" stop-color="#f8fcff"/><stop offset=".85" stop-color="#506782"/><stop offset="1" stop-color="#bacfe4"/></linearGradient>
 <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
 <stop stop-color="#557896"/><stop offset=".18" stop-color="#162f53"/><stop offset=".58" stop-color="#081930"/><stop offset=".9" stop-color="#334e74"/><stop offset="1" stop-color="#122947"/></linearGradient>
 <radialGradient id="ivory" cx="48%" cy="52%" r="53%">
 <stop stop-color="#fffdf3"/><stop offset=".79" stop-color="#f4f1e4"/><stop offset=".9" stop-color="#ece9dc"/><stop offset=".97" stop-color="#bbbeb6"/><stop offset="1" stop-color="#697887"/></radialGradient>
 <linearGradient id="polish" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff1b5"/><stop offset=".48" stop-color="#e5b45c"/><stop offset="1" stop-color="#8c581d"/></linearGradient>
 </defs>
 <circle cx="200" cy="200" r="196" stroke="#071832" stroke-width="2" fill="url(#metal)"/>
 <circle cx="200" cy="200" r="188" stroke="#e1eef9" stroke-width="1" fill="url(#enamel)"/>
 <circle cx="200" cy="200" r="177" stroke="#88afd1" stroke-opacity=".5" fill="none"/>
 <circle cx="200" cy="200" r="167" fill="url(#metal)" stroke="#040f22" stroke-width="2"/>
 <circle cx="200" cy="200" r="158" fill="url(#ivory)" stroke="#071832" stroke-width="3"/>
 <circle cx="200" cy="200" r="150" fill="none" stroke="#2d424a" stroke-opacity=".36"/>
 <circle id="elapsed" cx="200" cy="200" r="74" stroke="#ffc24d" stroke-opacity=".5" stroke-width="148" stroke-dasharray="0 500" transform="rotate(-90 200 200)" fill="none"/>
 ${marks}${numbers}
 <text x="200" y="151" font-size="17" font-family="Brand, Georgia, serif" font-weight="650" letter-spacing="-.5">Teatime</text>
 <g id="hand"><path d="M198 62L194 232L206 232L202 62L200 48Z" transform="translate(2 3)" fill="#061831" opacity=".23"/>
 <path d="M198 62L195.8 231L204.2 231L202 62L200 48Z" fill="#c23325" stroke="#8a271c" stroke-width=".7"/>
 <path d="M200 52L200 230L197 230Z" fill="#f74b36"/></g>
 <g transform="translate(0 ${rare?26:0})">
 <rect x="160" y="236" width="80" height="37" rx="5" fill="#fff" stroke="#e7dcc2" stroke-width="2"/>
 <rect x="160" y="234" width="80" height="37" rx="5" fill="#10203a" stroke="#90948e" stroke-width="2"/>
 <text id="digital" x="200" y="261" fill="#ffd681" font-family="Outfit" font-size="24" font-weight="600"></text></g>
 <circle cx="200" cy="201" r="14" fill="#081832"/>
 <circle cx="200" cy="200" r="11" fill="url(#polish)"/>
 <circle cx="200" cy="200" r="5" fill="#1f3041"/>
 </svg><span class="sr" role="timer" id="time"></span>`
}
let kind='',last='',frame
export function showDial(rare,value,deadline,animate=false){
 const dial=document.querySelector('#dial')
 const type=rare?'rarity':'clock'
 if(kind!==type){kind=type;dial.innerHTML=face(rare);last=''}
 const hand=dial.querySelector('#hand'),display=dial.querySelector('#digital'),aria=dial.querySelector('#time'),wedge=dial.querySelector('#elapsed')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const state=type+'-'+value+'-'+deadline+'-'+reduced
 if(state===last)return
 last=state
 cancelAnimationFrame(frame)
 const began=performance.now()
 const move=now=>{
  let n=value,cont=false
  if(rare&&animate&&!reduced&&now-began<1050){
   n=Math.round(value+(100-value)*Math.pow(1-(now-began)/1050,2));cont=true
  }else if(!rare&&deadline){
   n=Math.max(0,Math.min(60,(deadline-Date.now())/1000))
   if(reduced)n=Math.ceil(n)
   cont=n>0&&!reduced
  }
  const seconds=Math.ceil(n)
  const angle=rare?(n===null?-125:-125+n*2.5):n===null?0:360-n*6
  const label=rare?(n===null?'– –':String(n).padStart(2,'0')):n===null?'∞':seconds===60?'1:00':'0:'+String(seconds).padStart(2,'0')
  if(display.textContent!==label){
   display.textContent=label
   aria.textContent=rare?(value===null?'Awaiting answer':value+' points'):n===null?'Untimed':seconds+' seconds left'
  }
  hand.setAttribute('transform','rotate('+angle+' 200 200)')
  if(!rare)wedge.setAttribute('stroke-dasharray',angle/360*2*Math.PI*74+' 500')
  if(cont)frame=requestAnimationFrame(move)
 }
 move(began)
}
