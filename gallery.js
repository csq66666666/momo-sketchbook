;(()=>{
 const rack=document.querySelector('.hanging')
 const cards=[...rack.querySelectorAll('.photo')]
 const slider=document.querySelector('.art-turn input')
 const count=document.querySelector('.art-turn output')
 const limit=()=>rack.scrollWidth-rack.clientWidth
 slider.max=cards.length
 function update(){
  const i=Math.round(rack.scrollLeft/Math.max(1,limit())*(cards.length-1))
  slider.value=i+1
  count.textContent=String(i+1).padStart(2,'0')+' / '+cards.length
 }
 rack.addEventListener('scroll',update)
 update()

 let drag=null, moved=false
 rack.addEventListener('dragstart',e=>e.preventDefault())
 rack.addEventListener('pointerdown',e=>{
  moved=false
  if(e.pointerType!=='mouse'||e.button!==0)return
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
 slider.oninput=()=>seek(slider.value-1)
 document.addEventListener('keydown',e=>{
  if(e.target===slider||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  const index=Math.max(0,Math.min(cards.length-1,Number(slider.value)-1+(e.key==='ArrowRight'?1:-1)))
  seek(index)
  if(rack.contains(e.target))cards[index].focus({preventScroll:true})
 })
})()
