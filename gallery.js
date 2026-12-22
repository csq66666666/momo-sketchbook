;(()=>{
 const rack=document.querySelector('.hanging')
 const cards=[...rack.querySelectorAll('.photo')]
 const views=[...document.querySelectorAll('.art-views button')]
 const limit=()=>rack.scrollWidth-rack.clientWidth
 let spread=false,position=0
 views.forEach((button,i)=>button.onclick=()=>{
  if(spread===Boolean(i))return
  settle()
  resetLine()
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
  if(drag||e.buttons)return
  tiltCard(e.currentTarget,e)
 }
 function tiltCard(card,e){
  if(!canTilt.matches||e.pointerType!=='mouse')return
  if(lifted!==card){
   settle()
   lifted=card
  }
  // Measure against the untransformed layout to keep the tilt stable.
  const bounds=rack.getBoundingClientRect()
  const axis=n=>Math.max(-1,Math.min(1,2*n-1))
  const x=axis((e.clientX-bounds.left+rack.scrollLeft-card.offsetLeft)/card.offsetWidth)
  const y=axis((e.clientY-bounds.top+rack.scrollTop-card.offsetTop-(card===pulled?drop:0))/card.offsetHeight)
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
 const line=rack.parentElement
 const cord=line.querySelector('svg path')
 let pulled=null,frame=0,drop=0
 function resetLine(){
  cancelAnimationFrame(frame)
  if(!pulled)return
  pulled.classList.remove('pulled')
  pulled.style.removeProperty('--pull')
  pulled.style.removeProperty('--recoil')
  pulled=null
  line.classList.remove('taut')
  cord.removeAttribute('d')
 }
 function bend(distance,kick=0){
  drop=distance
  const w=rack.clientWidth
  const x=pulled.offsetLeft+pulled.offsetWidth/2-rack.scrollLeft
  const y=pulled.offsetTop
  const span=cards[1]?cards[1].offsetLeft-cards[0].offsetLeft:w
  const left=Math.min(x,Math.max(0,x-span)),right=Math.max(x,Math.min(w,x+span))
  const dip=y+distance
  cord.setAttribute('d','M0 '+y+' H'+left+' Q'+(left+x)/2+' '+(y+distance*.7)+' '+x+' '+dip+
   ' Q'+(right+x)/2+' '+(y+distance*.7)+' '+right+' '+y+' H'+w)
  pulled.style.setProperty('--pull',distance+'px')
  // Keep spring rotation independent of the pointer-driven transform.
  const angle=(-distance*.12+kick)*Math.min(1,640/pulled.offsetWidth)
  pulled.style.setProperty('--recoil',angle+'deg')
 }
 function release(){
  if(drag?.mode==='pull'&&pulled){
   const from=drop,start=performance.now()
   function spring(now){
    const t=(now-start)/1000
    if(t>.85||!canTilt.matches)return resetLine()
    const envelope=from*Math.exp(-7*t)
    bend(envelope*(Math.cos(19*t)+7/19*Math.sin(19*t)),envelope*.23*Math.sin(19*t))
    frame=requestAnimationFrame(spring)
   }
   frame=requestAnimationFrame(spring)
  }
  drag=null
 }
 rack.addEventListener('dragstart',e=>e.preventDefault())
 rack.addEventListener('pointerdown',e=>{
  moved=false
  if(spread||e.pointerType!=='mouse'||e.button!==0)return
  resetLine()
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:rack.scrollLeft,card:e.target.closest('.photo')}
  e.target.setPointerCapture(e.pointerId)
 })
 rack.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(!(e.buttons&1))return release()
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.mode){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
   moved=true
   drag.mode=drag.card&&dy>Math.abs(dx)?'pull':'scroll'
   if(drag.mode==='pull'){
    pulled=drag.card
    pulled.classList.add('pulled')
    line.classList.add('taut')
   }
  }
  if(drag.mode==='pull'){
   bend(80*Math.tanh(Math.max(0,dy)/96))
   tiltCard(pulled,e)
  }
  else rack.scrollLeft=drag.left-dx
 })
 for(const event of ['pointerup','pointercancel','lostpointercapture'])rack.addEventListener(event,release)
 window.addEventListener('blur',release)
 rack.addEventListener('click',e=>{
  if(moved&&e.detail){
   e.preventDefault()
   e.stopPropagation()
  }
 },true)
 const viewer=document.querySelector('#viewer')
 for(const button of viewer.querySelectorAll('.viewer-controls button')){
  button.innerHTML='<svg aria-hidden="true" viewBox="0 0 40 24"><path d="M4 12Q19 10 35 12M25 4Q29 9 36 12Q31 14 25 20"/></svg>'
 }
 let fullscreenOwned=false
 const root=document.documentElement
 document.addEventListener('fullscreenchange',()=>{
  if(fullscreenOwned&&document.fullscreenElement!==root){
   fullscreenOwned=false
   if(viewer.open)viewer.close()
  }
 })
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
  if(fullscreenOwned&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
  fullscreenOwned=false
  viewer.classList.remove('immersive','quiet')
 })
 document.querySelector('main.media').addEventListener('click',e=>{
  const card=e.target.closest('.photo')
  if(!card||e.defaultPrevented)return
  if(e.button!==0||!(e.ctrlKey||e.metaKey))return
  settle()
  if(document.fullscreenEnabled&&!document.fullscreenElement){
   root.requestFullscreen({navigationUI:'hide'}).then(()=>{
    if(!viewer.open||!viewer.classList.contains('immersive')){
     if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{})
     return
    }
    fullscreenOwned=true
   }).catch(()=>{}) // Embedded browsers can restrict fullscreen. Keep the viewport viewer.
  }
  viewer.classList.add('immersive')
  wake()
 },true)
 function seek(index){
  rack.scrollLeft=limit()*index/Math.max(1,cards.length-1)
 }
 document.addEventListener('keydown',e=>{
  if(spread||!rack.offsetWidth||rack.getBoundingClientRect().bottom<0||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  const index=Math.max(0,Math.min(cards.length-1,Math.round(rack.scrollLeft/Math.max(1,limit())*(cards.length-1))+(e.key==='ArrowRight'?1:-1)))
  seek(index)
  if(rack.contains(e.target))cards[index].focus({preventScroll:true})
 })
})()
