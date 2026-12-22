;(()=>{
 const rack=document.querySelector('.hanging')
 const cards=[...rack.querySelectorAll('.photo')]
 const views=[...document.querySelectorAll('.art-views button')]
 const limit=()=>rack.scrollWidth-rack.clientWidth
 let spread=false,position=0
 views.forEach((button,i)=>button.onclick=()=>{
  if(spread===Boolean(i))return
  if(!spread)position=rack.scrollLeft/Math.max(1,limit())
  spread=Boolean(i)
  drag=null
  moved=false
  rack.classList.toggle('spread',spread)
  views.forEach(view=>view.setAttribute('aria-pressed',String(view===button)))
  if(!spread)rack.scrollLeft=position*limit()
 })
 let drag=null, moved=false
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
