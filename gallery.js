;(()=>{
 const rack=document.querySelector('.hanging')
 const cards=[...rack.querySelectorAll('.photo')]
 const views=[...document.querySelectorAll('.art-views button')]
 const limit=()=>rack.scrollWidth-rack.clientWidth
 let spread=false,position=0
 views.forEach((button,i)=>button.onclick=()=>{
  if(spread===Boolean(i))return
  settle()
  if(!spread)position=rack.scrollLeft/Math.max(1,limit())
  spread=Boolean(i)
  drag=null
  moved=false
  rack.classList.toggle('spread',spread)
  views.forEach(view=>view.setAttribute('aria-pressed',String(view===button)))
  if(!spread)rack.scrollLeft=position*limit()
 })
 let drag=null, moved=false
 const canTilt=matchMedia('(any-hover:hover) and (prefers-reduced-motion:no-preference)')
 let lifted=null
 function settle(){
  if(!lifted)return
  lifted.classList.remove('lifted')
  lifted=null
 }
 function tilt(e){
  if(!canTilt.matches||drag||e.buttons||e.pointerType!=='mouse')return
  const card=e.currentTarget
  if(lifted!==card){
   settle()
   lifted=card
  }
  // Measure against the untransformed layout to keep the tilt stable.
  const bounds=rack.getBoundingClientRect()
  const axis=n=>Math.max(-1,Math.min(1,2*n-1))
  const x=axis((e.clientX-bounds.left+rack.scrollLeft-card.offsetLeft)/card.offsetWidth)
  const y=axis((e.clientY-bounds.top+rack.scrollTop-card.offsetTop)/card.offsetHeight)
  const strength=Math.min(1,510/card.offsetWidth)
  const set=(name,value,unit='deg')=>card.style.setProperty('--'+name,value.toFixed(2)+unit)
  set('pitch',(spread?-y*14:-5-y*6)*strength)
  set('yaw',x*(spread?18:14)*strength)
  set('swing',x*(spread?3:-5)*strength)
  set('shade-x',-x*17,'px')
  set('shade-y',20-y*9,'px')
  set('depth',Math.min(1,card.offsetWidth/900)*1400+400,'px')
  card.classList.add('lifted')
 }
 cards.forEach(card=>{
  card.addEventListener('pointermove',tilt)
  card.addEventListener('pointerleave',settle)
 })
 canTilt.addEventListener('change',settle)
 window.addEventListener('blur',settle)
 rack.addEventListener('scroll',settle)
 rack.addEventListener('pointerdown',settle)
 rack.addEventListener('dragstart',e=>e.preventDefault())
 rack.addEventListener('pointerdown',e=>{
  moved=false
  if(spread||e.pointerType!=='mouse'||e.button!==0)return
  drag={id:e.pointerId,x:e.clientX,left:rack.scrollLeft}
  e.target.setPointerCapture(e.pointerId)
 })
 rack.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!(e.buttons&1)){drag=null;return}
  const dx=e.clientX-drag.x
  if(!moved&&Math.abs(dx)<5)return
  moved=true
  rack.scrollLeft=drag.left-dx
 })
 function release(){drag=null}
 for(const event of ['pointerup','pointercancel','lostpointercapture'])rack.addEventListener(event,release)
 window.addEventListener('blur',release)
 rack.addEventListener('click',e=>{
  if(moved&&e.detail){
   e.preventDefault()
   e.stopPropagation()
  }
 },true)
 const viewer=document.querySelector('#viewer')
 let idle
 function wake(){
  if(!viewer.classList.contains('immersive'))return
  viewer.classList.remove('quiet')
  clearTimeout(idle)
  idle=setTimeout(()=>viewer.classList.add('quiet'),1900)
 }
 viewer.addEventListener('pointermove',wake)
 viewer.addEventListener('keydown',wake)
 viewer.addEventListener('close',()=>{
  clearTimeout(idle)
  viewer.classList.remove('immersive','quiet')
 })
 rack.addEventListener('click',e=>{
  const card=e.target.closest('.photo')
  if(!card||e.defaultPrevented)return
  if(e.button!==0||!(e.ctrlKey||e.metaKey))return
  settle()
  viewer.classList.add('immersive')
  wake()
 },true)
 function seek(index){
  rack.scrollLeft=limit()*index/Math.max(1,cards.length-1)
 }
 document.addEventListener('keydown',e=>{
  if(spread||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  const index=Math.max(0,Math.min(cards.length-1,Math.round(rack.scrollLeft/Math.max(1,limit())*(cards.length-1))+(e.key==='ArrowRight'?1:-1)))
  seek(index)
  if(rack.contains(e.target))cards[index].focus({preventScroll:true})
 })
})()
