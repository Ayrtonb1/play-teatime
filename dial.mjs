// The face has its own layer. Updating the hand never rebuilds the puzzle.
const point=(deg,r)=>[200+r*Math.sin(deg*Math.PI/180),200-r*Math.cos(deg*Math.PI/180)]
function tick(angle,r,length,width,colour){
 const [x,y]=point(angle,r),[a,b]=point(angle,r-length)
 return '<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+colour+'" stroke-width="'+width+'"/>'
}
function number(angle,r,value,large){
 const [x,y]=point(angle,r)
 return '<text x="'+x+'" y="'+(y+(large?11:7))+'" font-size="'+(large?34:22)+'" font-weight="'+(large?700:550)+'">'+value+'</text>'
}
export function face(){
 let marks='',numbers=''
  for(let i=0;i<60;i++){
   const major=i%5===0
   marks+=tick(i*6,175,major?24:11,major?5:2.5,'#142d4d')
   if(major)numbers+=number(i*6,126,i||60,i%15===0)
  }
 return `<svg viewBox="0 0 400 400" aria-hidden="true" class="clockFace" text-anchor="middle" font-family="Outfit, sans-serif" fill="#102749">
 <circle cx="200" cy="200" r="196" fill="#fff5dc" stroke="#17233b" stroke-width="6"/>
 <circle cx="200" cy="200" r="182" fill="none" stroke="#17233b" stroke-width="2"/>
 <circle id="elapsed" cx="200" cy="200" r="74" stroke="#ffc24d" stroke-opacity=".5" stroke-width="148" stroke-dasharray="0 500" transform="rotate(-90 200 200)" fill="none"/>
 ${marks}${numbers}
 <text x="200" y="140" font-size="22" font-family="Brand, Georgia, serif" font-weight="650" letter-spacing="-.5">Teatime</text>
 <g id="hand"><path d="M198 62L194 232L206 232L202 62L200 27Z" transform="translate(2 3)" fill="#061831" opacity=".23"/>
 <path d="M198 62L195.8 231L204.2 231L202 62L200 27Z" fill="#e93429" stroke="#8a271c" stroke-width=".7"/>
 <path d="M200 32L200 230L197 230Z" fill="#fa5740"/></g>
 <g>
 <rect x="149" y="244" width="102" height="44" rx="6" fill="#d4c1a1"/>
 <rect x="149" y="241" width="102" height="44" rx="6" fill="#17233b"/>
 <text id="digital" x="200" y="274" fill="#ffd681" font-family="Outfit" font-size="32" font-weight="600"></text></g>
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
 <circle cx="200" cy="200" r="197" stroke="#378a84" stroke-width="2" fill="#082c34" />
 <circle cx="200" cy="200" r="171" stroke="#358a96" fill="none"/>
 <circle cx="200" cy="200" r="145" stroke="#358a96" fill="none"/>
 ${lights}
 <circle cx="200" cy="200" r="114" fill="#052d31" stroke="#ffc968" stroke-width="5"/>
 <circle id="arc" cx="200" cy="200" r="104" fill="none" stroke="#68f7e2" stroke-width="4" pathLength="100" transform="rotate(-90 200 200)"/>
 <text x="200" y="215" fill="#fff4ce" font-weight="750" font-size="${label.length>2?78:97}" letter-spacing="-4">${label}</text>
 <text x="200" y="252" fill="#98f4eb" font-size="19" font-weight="600" letter-spacing="2">${caption}</text></svg>`
}
