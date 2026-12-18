// Taped notes. Positions are measured from each sheet's resting center.
;(() => {
 const list=document.querySelector('.notes .list')
 if(!list)return
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 const sheets=[...list.querySelectorAll('a')].map(el=>({el,x:0,v:0,y:0,vy:0,near:true}))
 // One small SVG per gap, behind the paper. Keep links and their hit areas intact.
 const legs=sheets.slice(1).map(()=>{
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('aria-hidden','true')
  svg.classList.add('flight-leg')
  svg.innerHTML='<g><path class="trail"/><g class="glider"><path d="M-12-9 15 0-11 8-6 0Z"/><path class="fold" d="M-6 0 15 0-8 4-11 8Z"/></g></g>'
  list.append(svg)
  const group=svg.firstElementChild
  return {svg,group,trail:group.children[0],plane:group.children[1]}
 })
 const clamp=(n,max)=>Math.max(-max,Math.min(max,n))
 let chain=[],limit,gap,hand,frame=0,last=0,blocked=null
 function measure(){
  gap=parseFloat(getComputedStyle(list).rowGap)
  chain=sheets.filter(s=>!s.el.hidden)
  limit=Math.min(85,Math.max(12,(innerWidth-list.clientWidth)/2-(innerWidth<760?8:12)))
  for(const s of chain){
   s.w=s.el.offsetWidth
   s.h=s.el.offsetHeight
   s.top=s.el.offsetTop
   s.paintedX=s.x
   s.paintedY=s.y
  }
  for(const s of chain)if(s.x||s.y)render(s)
  for(let i=0;i<legs.length;i++){
   const leg=legs[i],next=chain[i+1]
   leg.svg.style.display=next?'':'none'
   if(!next)continue
   leg.svg.style.top=next.top-gap+'px'
   leg.direction=i%2?-1:1
   leg.span=Math.min(190,next.w*.48)
   leg.group.setAttribute('transform','translate('+next.w/2+' 0) scale('+leg.direction+' 1)')
   trace(i)
  }
  syncTrails()
 }
 // Project both attachment points from the swing state, without reading layout per frame.
 function endpoint(s,side,leg){
  const {angle,rise}=pose(s)
  const u=leg.direction*side*leg.span/2,v=-side*s.h/2
  return [leg.direction*(s.x+u*Math.cos(angle)-v*Math.sin(angle)),
   rise+u*Math.sin(angle)+v*(Math.cos(angle)-1)+(side>0?gap:0)]
 }
 function trace(i){
  const leg=legs[i]
  const [x,y]=endpoint(chain[i],-1,leg)
  const [end,bottom]=endpoint(chain[i+1],1,leg)
  const w=end-x,h=bottom-y
  // A loop, a short glide, then a landing on the next sheet.
  const point=(u,v)=>((x+u*w).toFixed(1)+' '+(y+v*h).toFixed(1))
  leg.trail.setAttribute('d','M'+point(0,0)+' C'+point(.05,.53)+' '+point(.49,.86)+' '+point(.43,.37)
   +' C'+point(.37,.01)+' '+point(.14,.48)+' '+point(.61,.54)
   +' S'+point(.93,.61)+' '+point(1,1))
  leg.plane.setAttribute('transform','translate('+point(.68,.55)+') rotate('+ (7+Math.atan2(h-gap,w)*40)+')')
 }
 function syncTrails(){
  for(let i=0;i<chain.length-1;i++){
   const svg=legs[i].svg
   const pair=[chain[i].el,chain[i+1].el]
   svg.classList.toggle('approaching',pair.some(el=>el.classList.contains('paper-wait')))
   svg.classList.toggle('active',pair.some(el=>el.matches(':hover,:focus-visible,.dragging')))
  }
 }
 function wake(){
  if(frame||still.matches||document.hidden)return
  last=performance.now()
  frame=requestAnimationFrame(tick)
 }
 function reset(){
  cancelAnimationFrame(frame)
  frame=0
  hand=null
  for(const s of sheets){
   Object.assign(s,{x:0,v:0,y:0,vy:0})
   s.el.classList.remove('dragging')
   s.el.style.removeProperty('transform')
  }
  measure()
 }
 function pose(s){
  return {angle:-.29*s.x/s.w,rise:s.y-s.x*s.x/(2*Math.max(65,limit*2.8))}
 }
 function render(s){
  const {angle,rise}=pose(s)
  s.el.style.transform='translate3d('+s.x+'px,'+rise+'px,0) rotate('+angle+'rad)'
 }
 function tick(now){
  frame=0
  let dt=Math.min(.04,(now-last)/1000)
  last=now
  // Gravity restores each sheet. Tension transfers a tug to adjacent sheets.
  while(dt>0){
   const h=Math.min(dt,1/120)
   for(let i=0;i<chain.length;i++){
    const s=chain[i]
    const held=hand?.active&&hand.s===s
    const tension=(chain[i-1]?.x??0)+(chain[i+1]?.x??s.x)-2*s.x
    const force=held?560*(hand.x-s.x)-38*s.v:56*tension-43*s.x-3.8*s.v
    s.v+=force*h
    s.vy+=(-235*s.y-12*s.vy)*h
   }
   for(const s of chain){
    s.x=clamp(s.x+s.v*h,limit)
    s.y+=s.vy*h
   }
   dt-=h
  }
  const moving=chain.some(s=>Math.abs(s.x)+Math.abs(s.y)+.1*(Math.abs(s.v)+Math.abs(s.vy))>.09)
  if(!moving&&!hand?.active)for(const s of chain)s.x=s.v=s.y=s.vy=0
  // Ignore imperceptible movement down a long chain. Avoid creating a layer per post.
  let previousChanged=false
  for(let i=0;i<chain.length;i++){
   const s=chain[i]
   const rest=!s.x&&!s.y
   const changed=rest?!!(s.paintedX||s.paintedY):
    s.near&&Math.abs(s.paintedX-s.x)+Math.abs(s.paintedY-s.y)>.04
   if(changed){
    if(rest)s.el.style.removeProperty('transform')
    else render(s)
    s.paintedX=s.x
    s.paintedY=s.y
   }
   if(i&&(changed||previousChanged))trace(i-1)
   previousChanged=changed
  }
  if(moving||hand?.active)frame=requestAnimationFrame(tick)
 }
 const lookup=new Map(sheets.map(s=>[s.el,s]))
 const viewport=new IntersectionObserver(entries=>{
  for(const entry of entries)lookup.get(entry.target).near=entry.isIntersecting
 },{rootMargin:'200px 0px'})
 for(const s of sheets){
  const el=s.el
  viewport.observe(el)
  el.draggable=false
  el.addEventListener('animationstart',e=>{
   if(e.animationName!=='note-in'||still.matches||hand)return
   s.y=-Math.min(20,gap*.38)
   s.v+=(chain.indexOf(s)%2?-1:1)*Math.min(75,limit*3)
   wake()
  })
  el.addEventListener('pointerenter',e=>{
   if(hand||still.matches||e.pointerType!=='mouse')return
   s.v+=clamp(e.movementX*6,90)|| (e.clientX<innerWidth/2?55:-55)
   wake()
  })
  el.addEventListener('pointerdown',e=>{
   blocked=null
   if(still.matches||!e.isPrimary||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return
   hand={s,id:e.pointerId,start:e.clientX,top:e.clientY,origin:s.x,active:false}
   el.setPointerCapture(e.pointerId)
  })
  el.addEventListener('pointermove',e=>{
   if(hand?.id!==e.pointerId)return
   const dx=e.clientX-hand.start
   if(!hand.active){
    if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-hand.top))return
    hand.active=true
    el.classList.add('dragging')
   }
   hand.x=limit*Math.tanh((hand.origin+dx)/limit)
   wake()
  })
  function release(e){
   if(hand?.id!==e.pointerId)return
   if(hand.active){
    blocked=el
    s.vy=Math.min(55,Math.abs(s.x)*1.4)
    s.v=clamp(s.v+(hand.x-s.x)*6,limit*7)
    el.classList.remove('dragging')
   }
   hand=null
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,release)
  el.addEventListener('click',e=>{
   if(blocked===el&&e.detail){e.preventDefault();blocked=null}
  },true)
 }
 const changes=new MutationObserver(syncTrails)
 for(const {el} of sheets)changes.observe(el,{attributes:true,attributeFilter:['class']})
 for(const type of ['pointerover','pointerout','focusin','focusout']){
  list.addEventListener(type,e=>{
   const card=e.target.closest('a')
   if(card&&!card.contains(e.relatedTarget))syncTrails()
  })
 }
 const resize=new ResizeObserver(measure)
 resize.observe(list)
 window.addEventListener('notesfilter',reset)
 window.addEventListener('pagehide',reset)
 still.addEventListener('change',reset)
 measure()
})()
