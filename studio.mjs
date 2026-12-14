// The artwork is anchored to the instrument so it scales independently
// of the text. All three use the same screen-print colours as the masthead.
const gold='#ffcd58',coral='#ff684f',paper='#fff1c8',mint='#60ceb6'
function glint(x,y,r,fill=paper){
 return `<path transform="translate(${x} ${y}) scale(${r/20})" fill="${fill}" d="M0-24C2-6 5-3 18 0 5 2 2 6 0 24-2 6-5 2-18 0-5-3-2-6 0-24Z"/>`
}
function ribbons(){
 // Four continuous bands sweep past the clock, like a 1970s station ident.
 const bands=['#70b7ef',paper,gold,coral].map((fill,i)=>
 `<path d="M -218 580 V 118 C-218 20 -140 -57 -42 -57 H520"
 fill="none" stroke="${fill}" stroke-width="23" transform="translate(${i*22} ${i*22})"/>`).join('')
 const mobile=[coral,gold,paper,'#70b7ef'].map((fill,i)=>`<rect x="-1200" y="${i*21-42}" width="2400" height="21" fill="${fill}"/>`).join('')
 return `<g class="longBands" transform="rotate(-26)">${bands}</g>
 <g class="shortBands" transform="rotate(-9)">${mobile}</g>
 <circle r="233" fill="#102e60" stroke="#79aae4" stroke-width="2"/>
 <circle r="220" fill="none" stroke="#4478b4" stroke-width="13"/>
 <circle r="202" fill="#0c2043" stroke="#9abede" stroke-width="2"/>
 <path d="M-198 -154l-28 -22 M-215 -132l-22 -9 M-181 -174l-12 -21" stroke="#ffce58" stroke-width="6" fill="none" stroke-linecap="round"/>`
}
function fan(){
 const rays=Array.from({length:15},(_,i)=>
 `<path d="M0 194L-28 -420H26Z" fill="${i%2?'#ed6446':'#fab84c'}" transform="rotate(${(i-7)*10} 0 194)"/>`).join('')
 const steps=[0,1,2,3].map(n=>`<ellipse cy="198" rx="${280-n*34}" ry="${37-n*5}" fill="none" stroke="${n%2?'#ffbe78':'#f16f55'}" stroke-width="${n+1}"/>`).join('')
 return `<g clip-path="url(#arch)"><rect x="-245" y="-220" width="490" height="425" fill="#ab293f"/>${rays}</g>
 <path d="M-247 195V12a247 241 0 0 1 494 0v183" fill="none" stroke="#fc9a57" stroke-width="3"/>
 <path d="M-260 196V12a260 254 0 0 1 520 0v184" fill="none" stroke="#d64a45" stroke-width="8"/>
 ${steps}${glint(-171,-99,26)}${glint(161,60,32)}${glint(-145,89,12)}${glint(186,-98,12)}`
}
function circles(){
 const rings=Array.from({length:7},(_,i)=>`<circle r="${203+i*16}" fill="none" stroke="${[mint,'#168885',gold,'#168885','#168885',mint,'#168885'][i]}" stroke-width="${[6,14,3,4,7,2,2][i]}"/>`).join('')
 return `<g>${rings}</g>`
}
export function backdrop(game){
 return `<svg viewBox="-200 -200 400 400" overflow="visible">
 <defs><clipPath id="arch"><path d="M-238 195V12a238 232 0 0 1 476 0v183Z"/></clipPath></defs>
 ${game==='rare'?fan():game==='club'?circles():ribbons()}</svg>`
}
