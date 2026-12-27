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
