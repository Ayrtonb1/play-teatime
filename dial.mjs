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
 <circle cx="200" cy="200" r="197" fill="#fff0cb" stroke="#0d1d3b" stroke-width="5"/>
 <circle cx="200" cy="200" r="184" fill="#102951" stroke="#132140" stroke-width="5"/>
 <circle cx="200" cy="200" r="173" fill="none" stroke="#74a5df" stroke-width="2"/>
 <circle cx="200" cy="200" r="161" fill="#fff5de" stroke="#f9c452" stroke-width="4"/>
 <circle cx="200" cy="200" r="150" fill="none" stroke="#293453" stroke-opacity=".3"/>
 <circle id="elapsed" cx="200" cy="200" r="74" stroke="#ffc24d" stroke-opacity=".5" stroke-width="148" stroke-dasharray="0 500" transform="rotate(-90 200 200)" fill="none"/>
 ${marks}${numbers}
 <text x="200" y="151" font-size="17" font-family="Brand, Georgia, serif" font-weight="650" letter-spacing="-.5">Teatime</text>
 <g id="hand"><path d="M198 62L194 232L206 232L202 62L200 48Z" transform="translate(2 3)" fill="#061831" opacity=".23"/>
 <path d="M198 62L195.8 231L204.2 231L202 62L200 48Z" fill="#e93429" stroke="#8a271c" stroke-width=".7"/>
 <path d="M200 52L200 230L197 230Z" fill="#fa5740"/></g>
 <g>
 <rect x="160" y="236" width="80" height="37" rx="5" fill="#fff" stroke="#e7dcc2" stroke-width="2"/>
 <rect x="160" y="234" width="80" height="37" rx="5" fill="#10203a" stroke="#90948e" stroke-width="2"/>
 <text id="digital" x="200" y="261" fill="#ffd681" font-family="Outfit" font-size="24" font-weight="600"></text></g>
 <circle cx="200" cy="201" r="14" fill="#081832"/>
 <circle cx="200" cy="200" r="11" fill="#ffcb50"/>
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
 <clipPath id="lit"><rect id="level" x="90" y="93" width="100" height="250"/></clipPath>
 <g id="lamps">${lamps}</g>
 </defs>
 <ellipse cx="140" cy="381" rx="133" ry="15" fill="#1e061e" stroke="#f29686" stroke-width="1.6"/>
 <path d="M39 369H241V381Q140 399 39 381Z" fill="#ffbb6b"/>
 <ellipse cx="140" cy="369" rx="101" ry="10" fill="#491c39" stroke="#ffdaa8" stroke-width="2"/>
 <rect x="31" y="78" width="218" height="282" rx="16" fill="#48112b" stroke="#f59a5b" stroke-width="2"/>
 <rect x="80" y="52" width="120" height="318" rx="8" fill="#ffbb6b"/>
 <rect x="87" y="57" width="106" height="308" rx="5" fill="#0c0716" stroke="#55213a" stroke-width="3"/>
 <rect x="92" y="80" width="96" height="270" rx="4" fill="#34182d"/>
 <use href="#lamps" opacity=".13"/>
 <use href="#lamps" clip-path="url(#lit)"/>
 ${scale}
 <path d="M100 94h33l-18 247h-15Z" fill="white" opacity=".09"/>
 <rect x="48" y="6" width="184" height="80" rx="34" fill="#38162e" stroke="#ffcf90" stroke-width="5"/>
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
 </defs>
 <circle cx="200" cy="200" r="197" stroke="#76f4ed" stroke-width="2" fill="#001426" fill-opacity=".68"/>
 <circle cx="200" cy="200" r="171" stroke="#358a96" fill="none"/>
 <circle cx="200" cy="200" r="145" stroke="#358a96" fill="none"/>
 ${lights}
 <circle cx="200" cy="200" r="114" fill="#052d31" stroke="#ffc968" stroke-width="5"/>
 <circle id="arc" cx="200" cy="200" r="104" fill="none" stroke="#68f7e2" stroke-width="4" pathLength="100" transform="rotate(-90 200 200)"/>
 <text x="200" y="215" fill="#fff4ce" font-weight="750" font-size="${label.length>2?78:97}" letter-spacing="-4">${label}</text>
 <text x="200" y="252" fill="#98f4eb" font-size="19" font-weight="600" letter-spacing="2">${caption}</text></svg>`
}
