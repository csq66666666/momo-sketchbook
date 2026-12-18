const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const all=s=>document.querySelectorAll(s)
const svgNS='http://www.w3.org/2000/svg'

// Split only display lettering. Preserve accessible headings and the original SVG accents.
$('h1 path')?.setAttribute('pathLength','1')
all('h1:not(.particle-title),h2,nav a').forEach(title=>{
 const nodes=[...title.childNodes]
 let index=0
 title.setAttribute('aria-label',title.textContent)
 nodes.filter(n=>n.nodeType===3).forEach(node=>{
  const letters=Array.from(node.data,char=>{
   const el=document.createElement('bdi')
   el.className='glyph'
   el.setAttribute('aria-hidden','true')
   el.style.setProperty('--i',index++)
   el.textContent=char
   return el
  })
  node.replaceWith(...letters)
 })
 title.addEventListener('pointerenter',()=>{
  if(reduced.matches)return
  title.querySelectorAll('.glyph').forEach((letter,i)=>{
   if(letter.getAnimations().length)return
   letter.animate([{transform:'none'},{transform:'translateY(-.16em) rotate(-6deg)',offset:.4},{transform:'none'}],{duration:390,delay:i*42})
  })
 })
})
// Sweep ink across line boxes without replacing text nodes or moving inline links.
const copySelector='main p, .prose li, .list small, .entries small, .repo-grid small'
const copyEffects=new Map()
function writeCopy(el,delay){
 if(reduced.matches||el.matches(':focus-within')||el.querySelector('img,video'))return
 const css=getComputedStyle(el)
 const height=el.offsetHeight
 if(!height)return
 const line=parseFloat(css.lineHeight)||height
 const inset=parseFloat(css.paddingTop)
 const rows=Math.max(1,Math.round((height-inset-parseFloat(css.paddingBottom))/line))
 const count=Math.min(rows,6)
 const duration=360+Math.min(count-1,5)*66
 const frames=[]
 // Each band follows the actual line height. Long paragraphs reveal in small groups.
 if(CSS.supports('mask-position','100% 0px')){
  const bands=Array.from({length:count},(_,i)=>{
   const start=i?Math.round(i*rows/count)*line+inset:0
   const end=i===count-1?height:Math.round((i+1)*rows/count)*line+inset
   return {start,size:end-start+.5}
  })
  const maskImage=bands.map(()=> 'linear-gradient(100deg,#000 42%,transparent 57%)').join(',')
  const maskSize=bands.map(b=>'240% '+b.size+'px').join(',')
  const steps=count===1?1:12
  for(let i=0;i<=steps;i++){
   const elapsed=duration*i/steps
   const maskPosition=bands.map((b,j)=>{
    const progress=Math.min(1,Math.max(0,(elapsed-j*66)/360))
    return 100*(1-progress)+'% '+b.start+'px'
   }).join(',')
   frames.push({maskImage,maskSize,maskRepeat:'no-repeat',maskPosition})
  }
 }else frames.push({opacity:0},{opacity:1})
 copyEffects.get(el)?.cancel()
 const effect=el.animate(frames,{duration,delay,fill:'backwards'})
 copyEffects.set(el,effect)
 effect.onfinish=effect.oncancel=()=>{if(copyEffects.get(el)===effect)copyEffects.delete(el)}
}
function revealCopy(blocks){
 const visible=[]
 for(const el of blocks){
  if(el.matches(copySelector))visible.push(el)
  else visible.push(...el.querySelectorAll(copySelector))
 }
 visible.forEach((el,i)=>writeCopy(el,Math.min(i,4)*62+(el.closest('.intro')?220:75)))
}
document.addEventListener('focusin',e=>copyEffects.get(e.target.closest(copySelector))?.cancel())
document.addEventListener('selectionchange',()=>{
 if(copyEffects.size&&getSelection()?.isCollapsed===false)for(const effect of copyEffects.values())effect.cancel()
})
// Rearm only after a piece has cleared the viewport. A generous margin
// prevents a small reversal or the entrance bounce from replaying it.
function watchSketchbook(){
 all('.repo-grid em,.list em').forEach(number=>{
  number.insertAdjacentHTML('beforeend',`<svg class="ink-circle" viewBox="0 0 64 52" aria-hidden="true">
   <path pathLength="1" d="M50 7C28 -2 0 13 4 33S54 54 60 24C64 4 34 2 17 13"/>
  </svg>`)
 })
 const groups={
  heading:'main h2,main h1:not(.particle-title)',
  card:'.entries>a,.pins>a,.repo-grid>a,.repo-grid>.project,.tool-grid>a,.gallery>a,.list>a,.print,.album>.photo,.film',
  picture:'.portfolio img,.compare',
  copy:'.portfolio a>div,#about p,.detail p,.method,.prose li',
  accent:'.palette,.edition,.shelf,.detail>.btn,.open-source>.more,#about .actions',
  intro:'.intro .hello,.particle-title,.intro p,.intro .actions,.hero .art'
 }
 const pieces=[]
 for(const [type,selector] of Object.entries(groups)){
  all(selector).forEach(el=>{
   el.dataset.paper=type
   pieces.push(el)
  })
 }
 all('.entries,.pins,.repo-grid,.tool-grid,.gallery,.list,.portfolio,.palette').forEach(group=>{
  Array.from(group.children).forEach((el,i)=>{
   el.style.setProperty('--lean',i%2?'1':'-1')
   el.style.setProperty('--order',i)
  })
 })
 const pending=new Map()
 let scheduled=0
 function refresh(initial=false){
  scheduled=0
  if(reduced.matches)return
  const height=innerHeight
  const incoming=[],outgoing=[],reading=[]
  // Read layout together. Never base direction on the final position of a jump.
  for(const el of pieces){
   const rect=el.getBoundingClientRect()
   if(el.matches(':focus-within'))continue
   if(rect.bottom < -80 || rect.top > height+80){
    const side=rect.bottom<0?'above':'below'
    if(pending.get(el)!==side)outgoing.push({el,side})
   }else if(rect.bottom>0 && rect.top<height){
    if(initial||pending.has(el))reading.push({el,rect})
    if(pending.has(el)||(initial&&el.dataset.paper!=='intro'&&(!document.body.classList.contains('turn-in')||el.matches('.notes .list a')))){
     incoming.push({el,rect,side:pending.get(el)||'below'})
    }
   }else if(initial){
    outgoing.push({el,side:rect.bottom<=0?'above':'below'})
   }
  }
  if(reading.length&&!document.body.classList.contains('opening')){
   reading.sort((a,b)=>a.rect.top-b.rect.top||a.rect.left-b.rect.left)
   revealCopy(reading.map(item=>item.el))
  }
  for(const {el,side} of outgoing){
   pending.set(el,side)
   el.removeAttribute('data-enter')
   el.classList.add('paper-wait')
  }
  incoming.sort((a,b)=>{
   const order=a.rect.top-b.rect.top||a.rect.left-b.rect.left
   return a.side==='above'&&b.side==='above'?-order:order
  })
  let slip=0
  incoming.forEach(({el,side},i)=>{
   pending.delete(el)
   el.classList.remove('paper-wait')
   const delay=el.matches('.notes .list a')?Math.min(slip++,5)*94:Math.min(i,3)*60
   el.style.setProperty('--pause',delay+'ms')
   el.dataset.enter=side
  })
 }
 function requestRefresh(){
  if(!scheduled&&!reduced.matches)scheduled=requestAnimationFrame(()=>refresh())
 }
 function reset(){
  cancelAnimationFrame(scheduled)
  scheduled=0
  pending.clear()
  for(const effect of copyEffects.values())effect.cancel()
  for(const el of pieces){
   el.removeAttribute('data-enter')
   el.classList.remove('paper-wait')
  }
  refresh(true)
 }
 // On touch screens, sample positions only at entry and rearm boundaries.
 if(matchMedia('(pointer:coarse)').matches&&'IntersectionObserver' in window){
  const entering=new IntersectionObserver(requestRefresh,{threshold:[0,.01]})
  const leaving=new IntersectionObserver(requestRefresh,{rootMargin:'84px 0px'})
  for(const el of pieces){entering.observe(el);leaving.observe(el)}
 }else addEventListener('scroll',requestRefresh,{passive:true})
 addEventListener('resize',requestRefresh)
 addEventListener('notesfilter',requestRefresh)
 addEventListener('load',requestRefresh)
 addEventListener('coverready',()=>{
  revealCopy(pieces.filter(el=>{
   const rect=el.getBoundingClientRect()
   return rect.bottom>0&&rect.top<innerHeight
  }))
 })
 if('ResizeObserver' in window)new ResizeObserver(requestRefresh).observe($('main'))
 document.addEventListener('focusin',e=>{
  const el=e.target.closest('[data-paper]')
  if(!el)return
  pending.delete(el)
  el.classList.remove('paper-wait')
  el.removeAttribute('data-enter')
 })
 reduced.addEventListener('change',reset)
 window.addEventListener('pageshow',e=>{if(e.persisted)reset()})
 reset()
}
watchSketchbook()

// The drawing uses the same coordinate system as the original 1536 × 1024 sheet.
const art=$('.art')
if(art){
art.insertAdjacentHTML('beforeend',`<svg class="details" viewBox="0 0 1536 1024" aria-hidden="true">
 <g fill="white">
  <ellipse cx="614" cy="283" rx="13" ry="19"/>
  <ellipse cx="697" cy="295" rx="14" ry="20"/>
 </g>
 <g id="gaze" fill="#151310">
  <ellipse class="eye" cx="614" cy="283" rx="7.6" ry="13"/>
  <ellipse class="eye" cx="697" cy="295" rx="8.2" ry="13.6"/>
 </g>
 <g stroke="#1d1915" stroke-width="6" fill="none">
  <path class="mist" d="M332 575q-29-30-4-63"/>
  <path class="mist" style="animation-delay:-1.5s" d="M368 526q23-24-3-55"/>
 </g>
 <g fill="#ff6027"><g transform="translate(1280 308) scale(2)"><use class="glint" href="#star"/></g>
 <g transform="translate(334 310) scale(1.5)"><use class="glint" style="animation-delay:-1.4s" href="#star"/></g></g>
 </svg><button id="plane" aria-label="放飞纸飞机"></button>`)
const gaze=$('#gaze')
art.insertAdjacentHTML('beforeend','<button id="cup" aria-label="点一下咖啡杯"><span aria-hidden="true">♡</span></button>')
$('#cup').onclick=()=>{
 const steam=$('#cup span')
 if(reduced.matches){
  steam.style.opacity='1'
  setTimeout(()=>steam.style.opacity='',1000)
  return
 }
 steam.getAnimations().forEach(animation=>animation.cancel())
 steam.animate([
  {opacity:0,transform:'translateY(0) scale(.45)'},
  {opacity:1,transform:'translate(7px,-30px) rotate(12deg)',offset:.35},
  {opacity:0,transform:'translate(-8px,-82px) rotate(-12deg) scale(1.25)'}
 ],{duration:1550,easing:'ease-out'})
}
let frame=0
window.addEventListener('pointermove',e=>{
 if(reduced.matches||dialog.open||e.pointerType!=='mouse')return
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{
  const r=art.getBoundingClientRect()
  if(r.bottom<0)return
  const dx=e.clientX-r.left-r.width*.426,dy=e.clientY-r.top-r.height*.28
  const d=Math.hypot(dx,dy,90)
  gaze.setAttribute('transform','translate('+dx*6/d+' '+dy*5/d+')')
 })
})
}
all('.gallery a,.portfolio a').forEach(card=>{
 const img=card.querySelector('img')
 card.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return
  const r=card.getBoundingClientRect()
  img.style.transform='perspective(750px) rotateY('+((e.clientX-r.left)/r.width-.5)*16+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*12+'deg)'
 })
 card.onpointerleave=()=>img.style.transform=''
})
function burst(x,y,n){
 if(reduced.matches)return
 for(let i=0;i<n;i++){
  const star=document.createElementNS(svgNS,'svg')
  star.classList.add('spark')
  star.setAttribute('viewBox','0 0 24 24')
  star.innerHTML='<use href="#star"/>'
  star.style.left=x-8+'px'
  star.style.top=y-8+'px'
  document.body.append(star)
  const angle=i*2*Math.PI/n+.4,r=32+Math.random()*44
  const end='translate('+Math.cos(angle)*r+'px,'+Math.sin(angle)*r+'px)'
  star.animate([{transform:'scale(.2)'},{transform:end+' rotate(55deg)',opacity:1,offset:.55},{transform:end+' translateY(8px) scale(.2)',opacity:0}],{duration:530+i*22,easing:'ease-out'}).onfinish=()=>star.remove()
 }
}
document.addEventListener('click',e=>{
 if(dialog.open||!e.detail||e.target.closest('a,button')&&!e.target.closest('#cat,.logo'))return
 burst(e.clientX,e.clientY,e.target.closest('#cat')?9:5)
})
if(art){
$('#cat').addEventListener('click',()=>{
 if(!reduced.matches)$('#cat span').animate([{scale:.2,opacity:0},{scale:1.2,offset:.6},{scale:1,opacity:1}],{duration:370})
})
$('#plane').onclick=()=>{
 if(reduced.matches||$('.flight'))return
 const from=$('#plane').getBoundingClientRect(),to=$('.hello').getBoundingClientRect()
 $('#plane').classList.add('flying')
 const x=from.left+from.width/2,y=from.top+from.height/2
 const tx=to.right+20,ty=to.top+14
 const flight=document.createElementNS(svgNS,'svg')
 flight.classList.add('flight')
 flight.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;color:var(--orange);z-index:5'
 flight.innerHTML=`<path stroke-dasharray="5 7" d="M${x} ${y} C${x+140} ${y-160} ${tx+35} ${Math.max(10,ty-180)} ${tx} ${ty}"/><path fill="var(--paper)" stroke-width="3" d="M26 0L-17 -16L-10 0L-17 16ZM-10 0H26"/>`
 document.body.append(flight)
 const [trail,plane]=flight.children,len=trail.getTotalLength(),start=performance.now()
 function fly(now){
  const t=Math.max(0,Math.min(1,(now-start)/1050)),s=len*(1-(1-t)**1.6)
  const p=trail.getPointAtLength(Math.min(s,len-.5)),q=trail.getPointAtLength(s+.4)
  const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI
  plane.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${angle})`)
  trail.style.strokeDasharray='5 7 '.repeat(Math.floor(s/12))+'0 '+(len+1)
  if(t<1&&!reduced.matches)requestAnimationFrame(fly)
  else{
   burst(tx,ty,7)
   $('#plane').classList.remove('flying')
   flight.animate([{opacity:1},{opacity:0}],280).onfinish=()=>flight.remove()
  }
 }
 fly(start)
}
}
function toggleLight(){
 if(reduced.matches||!document.startViewTransition){switchTheme();return}
 const r=theme.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
 const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
 // Keep the expanding edge moving through the far corner as the charm finishes its turn.
 const transition=document.startViewTransition(switchTheme)
 transition.ready.then(()=>{
  root.animate({clipPath:[0,radius].map(v=>'circle('+v+'px at '+x+'px '+y+'px)')},
   {duration:570,easing:'cubic-bezier(.32,.09,.62,.82)',pseudoElement:'::view-transition-new(root)'})
 }).catch(()=>{})
}

// Preserve the print tilt and physical shadow without a light overlay.
all('.pins a,.project-cover,.print').forEach(card=>{
 const reset=()=>card.classList.remove('lifted')
 card.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse'||dialog.open)return
  const rect=card.getBoundingClientRect()
  const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))
  const y=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height))
  const angle=card.matches('.print')?15:card.matches('.project-cover')?9:19
  card.style.setProperty('--pitch',(0.5-y)*angle+'deg')
  card.style.setProperty('--yaw',(x-0.5)*angle+'deg')
  card.style.setProperty('--cast-x',(0.5-x)*14+'px')
  card.classList.add('lifted')
 })
 for(const event of ['pointerleave','pointercancel','click'])card.addEventListener(event,reset)
 reduced.addEventListener('change',reset)
})
