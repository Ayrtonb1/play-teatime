import {shelf,family,range,mod,grid,join,sum,unique,reverse} from './question.mjs'
export const pictures=shelf()
const marks='●▲■◆',arrows='↑→↓←',compass=['North','East','South','West'],ix=range(9)
const row=a=>grid([a.slice(0,3),a.slice(3,6),a.slice(6)])
const line=(t,n,s=marks)=>range(n).map(()=>t.pick(s))
const arrow=n=>arrows[mod(n,4)]
const neighbours=i=>ix.filter(j=>Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))===1)
const add=(l,id,f)=>family(pictures,l,id,t=>{
 const cells=t.mix('123456789'),i=t.int(0,8),s=line(t,9),a=t.pick(marks)
 return {...f(t,cells,i,s,a),diagram:true}
})
add(90,'spot',({num},c,i,s,a)=>num('How many '+a+' symbols are there?',s.filter(x=>x===a).length,'Count them one row at a time. The rows contain '+[0,3,6].map(j=>s.slice(j,j+3).filter(x=>x===a).length).join(', ')+'.',row(s)))
add(90,'centre',({ask},c)=>ask('Which number is in the very centre?',c[4],'Look at the middle of the middle row.',c,row(c)))
add(90,'right-edge',({ask},c,i,s)=>ask('Which shape is furthest to the right?',s[6],'The last symbol on the line is '+s[6]+'.',marks,join(s.slice(0,7))))
add(90,'other-way',({ask,pick},c,i,s)=>{
 const x=pick(arrows),y=pick(arrows.replace(x,''));s.fill(x);s[i]=y
 return ask('Which way does the odd arrow point?',compass[arrows.indexOf(y)],'The exception is '+y+'. North is up.',compass,row(s))
})
add(90,'same-half',({ask},c)=>{
 const a=c.slice(0,3).join('')
 return ask('Which three digits repeat?',a,'Split the line into two equal parts.',[reverse(a),a.slice(1)+a[0],a[2]+a.slice(0,2)],a+a)
})
add(90,'between',({ask},c)=>ask('Which digit sits next to both '+c[2]+' and '+c[4]+'?',c[3],'Read the run '+c.slice(2,5).join(', ')+'.',c,join(c.slice(0,7))))
add(70,'diagonal',({num},c)=>num('Add the diagonal running from top right to bottom left.',+c[2]+ +c[4]+ +c[6],[2,4,6].map(i=>c[i]).join(' + ')+'.',row(c)))
add(70,'opposite',({ask},c,i)=>{
 const k=i===4?1:i
 return ask('Turn the board halfway round. Which tile moves to where '+c[k]+' was?',c[8-k],'Swap opposite positions through the centre.',c,row(c))
})
add(70,'odd-count',({ask,take,mix})=>{
 const [a,b,c,d]=take(marks),s=mix(a+b+b+c+c+d+d)
 return ask('Which shape has no partner?',a,'Each of the other three appears twice.',marks,join(s))
})
add(70,'pointing',({ask,pick},c)=>{
 const i=pick([0,1,2,3]),k=[1,5,7,3][i];c[4]=arrows[i]
 return ask('Which number is the arrow pointing at?',c[k],'Go one square from the centre in the direction shown.',c.filter(x=>x!==c[4]),row(c))
})
add(70,'facing',({num,mix})=>{
 const s=mix('→→→→←←←←').join('')
 return num('How many neighbouring pairs face each other?',s.split('→←').length-1,'Count each →← pair, ignoring the others.',join([...s]))
})
add(70,'most-sides',({ask,mix})=>{
 const [a,b,c,d]=mix('3456')
 return ask('Which symbol is worth the most?',marks[[a,b,c,d].indexOf('6')],'The highest value is six.',marks,join([...marks].map((x,i)=>x+'='+[a,b,c,d][i])))
})
add(50,'reflection',({ask},c)=>{
 const a=c.slice(0,3),b=c.slice(3,6)
 return ask('Swap left and right. How does the top row now read?',reverse(a.join('')),'The top row stays at the top but reads backwards.',[a.join(''),b.join(''),c.slice(6).join('')],row(c))
})
add(50,'stepper',({ask,pick},c)=>{
 let p=4,path=[],trail=[c[p]]
 for(let k=0;k<4;k++){const q=pick(neighbours(p));path.push(arrows[[-3,1,3,-1].indexOf(q-p)]);p=q;trail.push(c[p])}
 return ask('Start in the middle. Follow these steps. Where do you finish?',c[p],'You visit '+trail.join(' → ')+'.',c,row(c)+'\n\n'+join(path))
})
add(50,'matching-columns',({num},c,i,s)=>{
 const a=s.slice(0,4),b=s.slice(4,8)
 return num('How many columns match from top to bottom?',a.filter((x,j)=>x===b[j]).length,'Compare each vertical pair. '+a.map((x,j)=>x===b[j]?'✓':'×').join(' '),grid([a,b]))
})
add(50,'runs',({num,mix})=>{
 const s=mix('●●●●●○○○○')
 return num('Each unbroken run of black dots is one island. How many islands?',s.join('').split('○').filter(Boolean).length,'Start a new island at each black dot that has no black dot immediately before it.',join(s))
})
add(50,'slide',({ask},c,i)=>{
 const n=i%3+1,k=Math.floor(i/3)*3
 return ask('Slide row '+(1+k/3)+' one place right, wrapping round. Which number lands in column '+n+'?',c[k+(n+1)%3],'That row becomes '+[c[k+2],c[k],c[k+1]].join(', ')+'.',c,row(c))
})
add(50,'side-by-side',({ask},c,i)=>ask('Which tile shares an edge with '+c[i]+'?',c[neighbours(i)[0]],'Its edge neighbours are '+neighbours(i).map(j=>c[j]).join(', ')+'.',c.filter((_,j)=>j!==i&&!neighbours(i).includes(j)),row(c)))
add(30,'quarter-turn',({ask},c,i)=>{
 const j=i===4?2:i,k=(2-j%3)*3+Math.floor(j/3)
 return ask('Turn the board a quarter turn clockwise. What replaces '+c[j]+'?',c[k],'Trace the target position a quarter turn anticlockwise to find its old occupant.',c,row(c))
})
add(30,'outward',t=>{
 const s=line(t,9,arrows),p=s.map((x,i)=>[i<3,i%3===2,i>=6,i%3===0][arrows.indexOf(x)])
 return t.num('Move every arrow one square in its own direction. How many leave the board?',p.filter(Boolean).length,'Count those pointing straight out through a nearby edge. Totals by row are '+[0,3,6].map(i=>p.slice(i,i+3).filter(Boolean).length).join(', ')+'.',row(s))
})
add(30,'overprint',({num},c,i,s)=>{
 const a=s.slice(0,4),b=s.slice(4,8)
 return num('Stack these two strips. How many columns contain a circle or a triangle, or both?',a.filter((x,j)=>/[●▲]/.test(x+b[j])).length,'Ignore columns made entirely of squares and diamonds.',grid([a,b]))
})
add(30,'unseen',({num,int})=>{
 const s=range(6).map(()=>int(1,9)),seen=s.filter((x,j)=>x>Math.max(0,...s.slice(0,j)))
 return num('These are tower heights. Looking from the left at ground level along the row, how many towers rise above all earlier ones?',seen.length,'The visible heights are '+seen.join(', ')+'.',join(s))
})
add(30,'fold',({ask},c,i)=>{
 const a=c.slice(0,8),j=i%4
 return ask('Fold the strip exactly in half between the middle two digits. Which digit touches '+a[j]+'?',a[7-j],'Match the outside ends first and work inwards.',a,join(a))
})
add(30,'clockwise-edges',({ask},c,i)=>{
 const edge=[0,1,2,5,8,7,6,3],k=i%8
 return ask('Start on '+c[edge[k]]+' and travel five steps clockwise round the outside. Where are you?',c[edge[(k+5)%8]],'The route is '+range(6).map(j=>c[edge[(k+j)%8]]).join(' → ')+'.',c,row(c))
})
add(10,'outline',({num,take})=>{
 const cells=take(ix,5),edges=sum(cells.map(x=>neighbours(x).filter(y=>cells.includes(y)).length))
 return num('Each filled square has side 1. What is the total exposed perimeter, including any holes?',20-edges,'Five squares give 20 sides. Remove two per shared edge. There are '+edges/2+' shared edges.',row(ix.map(i=>cells.includes(i)?'■':'·')))
})
add(10,'line-wins',({num,take})=>{
 const filled=take(ix,6),lines=['012','345','678','036','147','258','048','246'],wins=lines.filter(l=>[...l].every(x=>filled.includes(+x)))
 return num('How many full straight lines of three dots are there, including diagonals?',wins.length,'From top left, number the cells 1 to 9. Complete lines are '+(wins.map(l=>[...l].map(x=>+x+1).join('')).join(', ')||'absent')+'.',row(ix.map(i=>filled.includes(i)?'●':'×')))
})
add(10,'exit-map',({ask},c,i)=>{
 const s=ix.map(k=>arrow(+c[k]))
 let p=i,trail=[]
 while(!trail.includes(p)){
  trail.push(p)
  const j=p+[-3,1,3,-1][arrows.indexOf(s[p])]
  if(!neighbours(p).includes(j))break
  p=j
 }
 const loop=trail.indexOf(p)<trail.length-1
 return ask('Start at cell '+(i+1)+' (numbered across rows from 1). Follow each arrow. Where do you exit?',loop?'Loop':compass[arrows.indexOf(s[p])],'Follow cells '+trail.map(k=>k+1).join(' → ')+(loop?' and repeat.':' then leave the board.'),[...compass,'Loop'],row(s))
})
add(10,'stack-front',({num,int})=>{
 const h=ix.map(()=>int(1,4)),m=[0,1,2].map(i=>Math.max(h[i],h[i+3],h[i+6]))
 return num('Each number is a stack of cubes. Looking straight from the bottom edge, how many unit faces show in the silhouette?',sum(m),'Only the maximum height in each column matters. Add '+m.join(', ')+'.',row(h))
})
add(10,'tile-xor',({num,take})=>{
 const a=take(ix,4),b=take(ix,4),k=a.filter(x=>b.includes(x)).length
 return num('Lay one grid over the other. Two stars in the same place cancel out. How many stars survive?',8-2*k,k+' overlapping pairs disappear from the eight stars.',[a,b].map(q=>row(ix.map(j=>q.includes(j)?'★':'·'))).join('\n\n'))
})
add(10,'opposite-die',({ask},c)=>{
 const a=c.slice(0,6)
 return ask('Fold the six numbered squares into a cube. Which face is opposite '+a[1]+'?',a[3],'The row of four wraps round the sides, so every second face is opposite.',a,grid([['·',a[4],'·','·'],a.slice(0,4),['·',a[5],'·','·']]))
})
add(1,'grid-routes',({num,take})=>{
 const block=take(range(14).map(i=>i+1),2),ways=[1]
 for(let i=1;i<16;i++)ways.push(block.includes(i)?0:(i%4?ways[i-1]:0)+(ways[i-4]||0))
 return num('Go from S to F, moving only right or down. Avoid both crosses. How many routes?',ways[15],'Write 1 at S and zero at crosses. Elsewhere add the counts above and to the left. The last row reads '+ways.slice(12).join(', ')+'.',grid(range(4).map(y=>range(4).map(x=>(block.includes(y*4+x)?'×':y*4+x===0?'S':y*4+x===15?'F':'·')))))
})
add(1,'checker-flips',({num,take})=>{
 const a=take(ix,5),n=a.filter(i=>i%2||i===4).length
 return num('Flip all three rows once, then both diagonals once. A dot flips to a ring and back. How many solid dots finish up?',10-2*n,'Only the four edge centres and the middle flip an odd number of times. '+n+' of these began solid.',row(ix.map(i=>a.includes(i)?'●':'○')))
})
add(1,'corner-count',({num,take,int})=>{
 const a=take(ix,int(5,8)),wins=[]
 for(let y=0;y<3;y++)for(let z=y+1;z<3;z++)for(let x=0;x<3;x++)for(let w=x+1;w<3;w++)if([3*y+x,3*y+w,3*z+x,3*z+w].every(k=>a.includes(k)))wins.push('rows '+(y+1)+'/'+(z+1)+' and columns '+(x+1)+'/'+(w+1))
 return num('How many upright rectangles, including squares, have a dot at all four corners?',wins.length,'Pick two rows and two columns. The matches are '+(wins.join(', ')||'none')+'.',row(ix.map(k=>a.includes(k)?'●':'·')))
})
add(1,'strand',({ask,int})=>{
 const s=range(6).map(()=>int(1,3)),a=[1,2,3,4]
 for(const k of s)[a[k-1],a[k]]=[a[k],a[k-1]]
 return ask('Four lanes start 1234. Each instruction swaps that position with the one to its right. Where does runner 2 finish?',a.indexOf(2)+1,'After all six swaps the order is '+a.join('')+'.',[1,2,3,4],join(s))
})
add(1,'min-blocks',({num,mix,int})=>{
 const a=mix([1,int(1,4),int(1,4),4]),b=mix([int(1,4),4,int(1,4),int(1,3)])
 const n=sum(range(4).map(i=>Math.max(a.filter(x=>x===i+1).length,b.filter(x=>x===i+1).length)*(i+1)))
 return num('Two views of cube stacks show these heights from front and side. With gaps allowed on the floor, what is the fewest cubes?',n,'A stack of a given height can satisfy one row and one column of that height. For each height use the larger count from the two views.',grid([a,b]))
})
add(1,'largest-path',({num},c)=>{
 const s=c.map(Number),best=[s[0]]
 for(let i=1;i<9;i++)best.push(s[i]+Math.max(i%3?best[i-1]:0,best[i-3]||0))
 return num('Walk from top left to bottom right moving one step right or down. What is the largest sum, counting both ends?',best[8],'At each cell add its number to the larger running total above or to the left. The bottom row totals are '+best.slice(-3).join(', ')+'.',row(c))
})
