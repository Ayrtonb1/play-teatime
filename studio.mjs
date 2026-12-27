// Two ink drawings on the same tabletop. The moving dial sits between layers.
const ink='#17233b', cream='#fff7de', gold='#ffbf3c', scarlet='#e7472c'
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const print=`<defs>
 <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
 <circle cx="2" cy="2" r="1.25" fill="${ink}" stroke="none"/></pattern>
 <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
 <path d="M1 0v5" stroke="${ink}" stroke-width="2.2"/></pattern>
 </defs>
 <path fill="url(#hatch)" stroke="none" d="M76 460q28-27 266-22t234 29q-8 21-259 22T76 460"/>
 <path fill="${ink}" stroke="none" d="M146 463q42-20 212-17t194 18q-28 10-193 12t-213-13"/>
 <path fill="none" stroke-width="2.6" d="M19 462l38 1m464 23 39-2m-187 11 92-2m85-43 31 1"/>`
function bell(x,a){
 return `<g transform="translate(${x} 82) rotate(${a})">
 <path d="M-7 0v55h14V0" fill="${gold}"/>
 <path d="M-9-46v-9q2-7 10-7t9 7v9" fill="${ink}"/>
 <path d="M-73 5C-72-28-39-50-2-50S66-32 73 4Z" fill="${gold}"/>
 <path d="M10-48Q67-40 72 3H27Q50-19 10-48" fill="url(#dots)" stroke="none"/>
 <path d="M-47-22Q-31-37-9-39m-49 31 3-5" stroke="${cream}" stroke-width="6" fill="none"/>
 <path d="M-76 2H75q8 7 0 12H-76q-7-5 0-12Z" fill="${gold}"/>
 <path d="M-68 11H71" stroke-width="4"/>
 </g>`
}
function alarm(){
 return `<g>
 <path d="M221 390l-41 72q12 12 30 6l59-64m176-14 41 72q-12 12-30 6l-59-64" fill="#2766b9"/>
 <path d="M255 408l-50 54m207-54 50 54" stroke-width="11"/>
 <path d="M333 82V39" stroke-width="9"/><rect x="311" y="29" width="44" height="20" rx="7" fill="${scarlet}"/>
 ${bell(214,-33)}${bell(452,33)}
 <circle cx="333" cy="254" r="196" fill="#2f6bc7" stroke-width="6"/>
 <path d="M154 230C183 19 443 15 511 202" fill="none" stroke="#8bbbee" stroke-width="6"/>
 <path d="M144 275C185 450 475 443 525 232A193 193 0 0 1 144 275Z" fill="url(#hatch)" stroke="none"/>
 <path d="M177 355Q211 419 299 437m100-3q89-30 119-120" fill="none" stroke-width="7"/>
 <circle cx="333" cy="254" r="177" fill="${gold}" stroke-width="6"/>
 <g fill="${scarlet}" stroke="none">
 <path d="M104 135l-46-19-4 11 47 13zm12-26L72 66l-9 10 49 38zm12-15-16-38-11 5 22 36z"/>
 <path d="M548 108l22-44 11 6-28 40zm11 16 26-13 4 10-28 8zm-24-25 2-28-9 1 2 28z"/>
 </g></g>`
}
function television(){
 const knob=y=>`<g transform="translate(518 ${y})">
 ${repeat(12,i=>`<path transform="rotate(${30*i})" d="M0-34v4" stroke-width="2.5"/>`)}
 <circle r="25" fill="${cream}"/><circle r="18" fill="url(#dots)" stroke-width="2"/>
 <rect x="-5" y="-23" width="10" height="46" rx="4" transform="rotate(${y===210?35:-57})" fill="${gold}"/></g>`
 return `<path d="M175 417l-8 49h26l26-48m288 0 9 48h-26l-25-48M337 109 234 25m108 82 87-91" stroke-width="8"/>
 <circle cx="232" cy="23" r="7"/><circle cx="430" cy="15" r="7"/>
 <path d="M289 110q2-38 50-38t52 38" fill="${gold}"/>
 <rect x="104" y="102" width="467" height="336" rx="50" fill="#104448" stroke-width="6"/>
 <rect x="94" y="98" width="466" height="330" rx="49" fill="#18988a" stroke-width="6"/>
 <path d="M106 162q-4-55 49-54l267 1" fill="none" stroke="#82dbc0" stroke-width="5"/>
 <path d="M101 359q15 52 61 50l340 2q45 2 54-55-2 69-45 69H142q-42-3-41-66Z" stroke="none" fill="url(#hatch)"/>
 <path d="M162 130q124-14 260 0 31 4 36 32 13 112 0 204-4 27-36 30-129 12-260-1-29-1-35-34-13-98 0-196 3-30 35-35Z" fill="${cream}"/>
 <path d="M167 141q121-14 249 0 25 2 30 27 12 94 1 188-3 25-29 27-123 12-249 0-25-2-29-26-13-103 0-191 3-24 27-25Z" fill="#082c34"/>
 <rect x="492" y="135" width="51" height="22" rx="4" fill="${ink}"/>
 <circle cx="505" cy="146" r="5" fill="${scarlet}" stroke="none"/><path d="M520 146h12" stroke="${cream}" stroke-width="3"/>
 ${knob(210)}${knob(287)}
 ${repeat(7,i=>`<path d="M495 ${338+i*8}h46" stroke-width="4"/>`)}
 <path d="M156 212q0-52 26-53l17-2" fill="none" stroke="#78c9b7" stroke-width="6"/>
 <path d="M70 185l-46-16m60-6-32-33m39 12-9-26" fill="none" stroke="${scarlet}" stroke-width="8"/>`
}
function biscuit(x,y,a){
 return `<g transform="translate(${x} ${y}) rotate(${a}) scale(1 .56)" stroke-width="5">
 <path d="M-53 0v14a53 53 0 1 0 106 0V0" fill="#c87529"/>
 <circle r="53" fill="#f2ac4e"/>
 <circle r="43" fill="#fcca73" stroke-dasharray="3 6" stroke-width="3"/>
 ${repeat(9,i=>`<circle cx="${i%3*18-18}" cy="${Math.floor(i/3)*19-19}" r="3" fill="${ink}" stroke="none"/>`)}
 </g>`
}
function cuppa(){
 return `<g stroke-width="4">
 <path d="M19 458q7-27 117-27 125-1 134 27-22 39-125 41-100 0-126-41Z" fill="#75ace4"/>
 <ellipse cx="144" cy="455" rx="126" ry="31" fill="${cream}"/>
 <ellipse cx="142" cy="455" rx="104" ry="23" fill="none" stroke="#275eb0"/>
 <ellipse cx="147" cy="456" rx="82" ry="15" fill="${ink}"/>
 <path d="M71 361C-14 321 5 430 83 423l-7-18c-49-1-56-55-8-27Z" fill="${cream}"/>
 <path d="M52 345Q59 447 111 456q29 7 59-1 49-12 51-111" fill="${cream}"/>
 <path fill="${scarlet}" stroke="none" d="M56 366q72 34 162-1l-3 17q-80 34-156 1Zm9 35q62 27 145-1l-8 17q-64 21-128 0Z"/>
 <path d="M175 360q19 60-29 97 63 0 74-108Z" fill="url(#dots)" stroke="none"/>
 <ellipse cx="136.5" cy="344" rx="84.5" ry="22" fill="${cream}"/>
 <ellipse cx="137" cy="347" rx="71" ry="13.5" fill="#a74b23" stroke-width="3"/>
 <path d="M83 346q13-6 39-6m10 0h6" stroke="#ffd597" fill="none" stroke-width="4"/>
 <path class="steam" transform="translate(-19 0)" d="M96 307c-47-47 43-49 1-98 54 46-34 63-1 98zm26-4c-11-20 21-34 0-50 38 19-2 34 0 50z" fill="${ink}" stroke="none"/>
 </g>
 ${biscuit(306,463,6)}${biscuit(310,449,-6)}${biscuit(377,480,12)}
 <path d="M438 491l4 2m-119 15 3 1m-16-6 4 1m140-9h2m-14 9 2-1m-178-4h3" stroke-width="5"/>`
}
function drawing(art){
 return `<svg viewBox="0 0 600 530" fill="${ink}" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>`
}
export function backdrop(game){
 return drawing(print+(game==='club'?television():alarm()))
}
export function foreground(){
 return drawing(cuppa())
}
