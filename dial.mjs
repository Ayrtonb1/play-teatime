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
export function face(){
 let marks='',numbers=''
  for(let i=0;i<60;i++){
   const major=i%5===0
   marks+=tick(i*6,145,major?21:10,major?4:2,'#142d4d')
   if(major)numbers+=number(i*6,103,i||60,i%15===0)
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
 <g>
 <rect x="160" y="236" width="80" height="37" rx="5" fill="#fff" stroke="#e7dcc2" stroke-width="2"/>
 <rect x="160" y="234" width="80" height="37" rx="5" fill="#10203a" stroke="#90948e" stroke-width="2"/>
 <text id="digital" x="200" y="261" fill="#ffd681" font-family="Outfit" font-size="24" font-weight="600"></text></g>
 <circle cx="200" cy="201" r="14" fill="#081832"/>
 <circle cx="200" cy="200" r="11" fill="url(#polish)"/>
 <circle cx="200" cy="200" r="5" fill="#1f3041"/>
 </svg><span class="sr" role="timer" id="time"></span>`
}
let kind='',last='',frame
export function showDial(value,deadline){
 const dial=document.querySelector('#dial')
 const type='clock'
 if(kind!==type){kind=type;dial.innerHTML=face();last=''}
 const hand=dial.querySelector('#hand'),display=dial.querySelector('#digital'),aria=dial.querySelector('#time'),wedge=dial.querySelector('#elapsed')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const state=type+'-'+value+'-'+deadline+'-'+reduced
 if(state===last)return
 last=state
 cancelAnimationFrame(frame)
 const began=performance.now()
 const move=now=>{
  let n=value,cont=false
  if(deadline){
   n=Math.max(0,Math.min(60,(deadline-Date.now())/1000))
   if(reduced)n=Math.ceil(n)
   cont=n>0&&!reduced
  }
  const seconds=Math.ceil(n)
  const angle=n===null?0:360-n*6
  const label=n===null?'∞':seconds===60?'1:00':'0:'+String(seconds).padStart(2,'0')
  if(display.textContent!==label){
   display.textContent=label
   aria.textContent=n===null?'Untimed':seconds+' seconds left'
  }
  hand.setAttribute('transform','rotate('+angle+' 200 200)')
  wedge.setAttribute('stroke-dasharray',angle/360*2*Math.PI*74+' 500')
  if(cont)frame=requestAnimationFrame(move)
 }
 move(began)
}

// Lowbrow has its own 100-point scale. Both instruments share a frame
// handle so switching games always stops the previous animation.
function column(summary){
 const lamps=Array.from({length:25},(_,i)=>
  `<rect x="97" y="${334-i*10}" width="86" height="7.6" rx="2.5" fill="${i<3?'#73ffe2':i<9?'#ffe785':i<17?'#ff995f':'#ff5272'}"/>`).join('')
 const scale=Array.from({length:11},(_,i)=>
  `<g transform="translate(0,${343-25*i})">
  <path d="M72 0h12M196 0h12" stroke="#ffd5ba" stroke-width="2"/>
  <text x="64" y="5" text-anchor="end">${10*i}</text>
  <text x="216" y="5" text-anchor="start">${10*i}</text></g>`).join('')
 return `<svg class="tower" viewBox="0 0 280 400" aria-hidden="true" font-family="Outfit, sans-serif" font-weight="600" font-size="15" fill="#fff3da">
 <defs>
 <linearGradient id="chrome"><stop stop-color="#703a42"/><stop offset=".12" stop-color="#ffbb91"/><stop offset=".22" stop-color="#ffedd1"/><stop offset=".49" stop-color="#a96458"/><stop offset=".82" stop-color="#fff4ce"/><stop offset="1" stop-color="#98465a"/></linearGradient>
 <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#481c3a"/><stop offset=".5" stop-color="#250e24"/><stop offset=".52" stop-color="#100919"/><stop offset="1" stop-color="#210d25"/></linearGradient>
 <clipPath id="lit"><rect id="level" x="90" y="93" width="100" height="250"/></clipPath>
 <g id="lamps">${lamps}</g>
 </defs>
 <ellipse cx="140" cy="381" rx="133" ry="15" fill="#1e061e" stroke="#f29686" stroke-width="1.6"/>
 <path d="M39 369H241V381Q140 399 39 381Z" fill="url(#chrome)"/>
 <ellipse cx="140" cy="369" rx="101" ry="10" fill="#491c39" stroke="#ffdaa8" stroke-width="2"/>
 <rect x="80" y="52" width="120" height="318" rx="8" fill="url(#chrome)"/>
 <rect x="87" y="57" width="106" height="308" rx="5" fill="#0c0716" stroke="#55213a" stroke-width="3"/>
 <rect x="92" y="80" width="96" height="270" rx="4" fill="#34182d"/>
 <use href="#lamps" opacity=".13"/>
 <use href="#lamps" clip-path="url(#lit)"/>
 ${scale}
 <path d="M100 94h33l-18 247h-15Z" fill="white" opacity=".09"/>
 <rect x="48" y="6" width="184" height="80" rx="34" fill="url(#glass)" stroke="url(#chrome)" stroke-width="5"/>
 <rect x="54" y="12" width="172" height="68" rx="29" stroke="#ffb38c" stroke-opacity=".4" fill="none"/>
 <text x="140" y="30" text-anchor="middle" letter-spacing="3" font-size="12" fill="#ffbd95">${summary?'AVERAGE':'POINTS'}</text>
 <text x="140" y="70" id="reading" text-anchor="middle" font-size="46"></text>
 </svg><span class="sr" role="status" id="points"></span>`
}
export function showColumn(value,animate,summary){
 const dial=document.querySelector('#dial')
 cancelAnimationFrame(frame)
 kind='column'
 dial.innerHTML=column(summary)
 const level=dial.querySelector('#level'),reading=dial.querySelector('#reading')
 const start=performance.now()
 const dropping=animate&&value<100&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const paint=now=>{
  const t=dropping?Math.max(0,1-(now-start)/1350):0
  const n=value===null?100:Math.ceil(value+(100-value)*t**1.45)
  level.setAttribute('y',343-2.5*n)
  reading.textContent=String(n)
  reading.setAttribute('fill',n===0?'#7bffe5':'#fff5d8')
  if(t>0)frame=requestAnimationFrame(paint)
  else dial.querySelector('#points').textContent=value===null?'Awaiting answer':(summary?'Average of ':'')+n+' points'
 }
 paint(start)
}

export function showArena(label,caption,lit){
 cancelAnimationFrame(frame)
 kind='arena'
 let lights='',count=0
 for(const [r,n] of [[132,28],[158,34],[184,38]]){
  for(let i=0;i<n;i++){
   const [x,y]=point((i+(n===34 ? .5 : 0))*360/n,r)
   lights+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="7.3" fill="'+(count++<lit?'url(#lamp)':'#255265')+'"/>'
  }
 }
 document.querySelector('#dial').innerHTML=`<svg class="arena" viewBox="0 0 400 400" aria-hidden="true" text-anchor="middle" font-family="Outfit, sans-serif">
 <defs>
 <radialGradient id="lamp"><stop stop-color="white"/><stop offset=".55" stop-color="#fff8b0"/><stop offset="1" stop-color="#eb9f38"/></radialGradient>
 <radialGradient id="centre" cy=".75"><stop stop-color="#105867"/><stop offset="1" stop-color="#051627"/></radialGradient>
 <linearGradient id="edge" x2=".5" y2="1"><stop stop-color="#fff1b9"/><stop offset=".35" stop-color="#a27549"/><stop offset=".63" stop-color="#ffc269"/><stop offset="1" stop-color="#fff0b0"/></linearGradient>
 </defs>
 <circle cx="200" cy="200" r="197" stroke="#76f4ed" stroke-width="2" fill="#001426" fill-opacity=".68"/>
 <circle cx="200" cy="200" r="171" stroke="#358a96" fill="none"/>
 <circle cx="200" cy="200" r="145" stroke="#358a96" fill="none"/>
 ${lights}
 <circle cx="200" cy="200" r="114" fill="url(#centre)" stroke="url(#edge)" stroke-width="5"/>
 <circle id="arc" cx="200" cy="200" r="104" fill="none" stroke="#68f7e2" stroke-width="4" pathLength="100" transform="rotate(-90 200 200)"/>
 <text x="200" y="215" fill="#fff4ce" font-weight="750" font-size="${label.length>2?78:97}" letter-spacing="-4">${label}</text>
 <text x="200" y="252" fill="#98f4eb" font-size="19" font-weight="600" letter-spacing="2">${caption}</text></svg>`
}
