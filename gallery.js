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

 let speed=0,frame=0,last=0
 function stop(){
  cancelAnimationFrame(frame)
  frame=0
  speed=0
 }
 function move(now){
  const dt=Math.min(40,now-last)
  last=now
  rack.scrollLeft+=speed*dt
  if(speed<0?rack.scrollLeft<=0:rack.scrollLeft>=limit()-1)return stop()
  frame=requestAnimationFrame(move)
 }
 rack.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons)return stop()
  const x=(e.clientX-rack.getBoundingClientRect().left)/rack.clientWidth*2-1
  if(Math.abs(x)<.46)return stop()
  speed=Math.sign(x)*(.1+1.45*((Math.abs(x)-.46)/.54)**2)
  if(!frame){
   last=performance.now()
   frame=requestAnimationFrame(move)
  }
 })
 for(const event of ['pointerleave','pointerdown','pointercancel','wheel'])rack.addEventListener(event,stop)
 window.addEventListener('blur',stop)
 function seek(index){
  stop()
  rack.scrollLeft=limit()*index/Math.max(1,cards.length-1)
 }
 slider.oninput=()=>seek(slider.value-1)
 slider.onpointermove=e=>{
  if(e.pointerType!=='mouse'||e.buttons)return
  const rect=slider.getBoundingClientRect()
  seek(Math.round((e.clientX-rect.left)/rect.width*(cards.length-1)))
 }
 document.addEventListener('keydown',e=>{
  if(e.target===slider||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  const index=Math.max(0,Math.min(cards.length-1,Number(slider.value)-1+(e.key==='ArrowRight'?1:-1)))
  seek(index)
  if(rack.contains(e.target))cards[index].focus({preventScroll:true})
 })
})()
