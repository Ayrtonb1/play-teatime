// The artwork is anchored to the instrument so it scales independently
// of the text. Both games use the same screen-print colours as the masthead.
const gold='#ffcd58',coral='#ff684f',paper='#fff1c8',mint='#60ceb6'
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
function circles(){
 const rings=Array.from({length:7},(_,i)=>`<circle r="${203+i*16}" fill="none" stroke="${[mint,'#168885',gold,'#168885','#168885',mint,'#168885'][i]}" stroke-width="${[6,14,3,4,7,2,2][i]}"/>`).join('')
 return `<g>${rings}</g>`
}
export function backdrop(game){
 return `<svg viewBox="-200 -200 400 400" overflow="visible">
 <defs><clipPath id="arch"><path d="M-238 195V12a238 232 0 0 1 476 0v183Z"/></clipPath></defs>
 ${game==='club'?circles():ribbons()}</svg>`
}
