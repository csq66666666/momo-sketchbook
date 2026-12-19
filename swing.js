// Taped notes. Positions are measured from each sheet's resting center.
;(() => {
 const list=document.querySelector('.notes .list')
 if(!list)return
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 const sheets=[...list.querySelectorAll('a')].map(el=>({el,x:0,v:0,y:0,vy:0,near:true}))
 // One pair of stitches per gap, with holes only where the thread meets paper.
 const bindings=sheets.slice(1).map(()=>{
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('aria-hidden','true')
  svg.classList.add('binding')
  svg.innerHTML='<circle class="hole" r="5"/><circle class="hole" r="5"/><circle class="hole" r="5"/><circle class="hole" r="5"/><path class="thread-edge"/><path class="thread"/>'
  list.append(svg)
  const [leftTop,leftBottom,rightTop,rightBottom,edge,thread]=svg.children
  return {svg,holes:[leftTop,leftBottom,rightTop,rightBottom],edge,thread}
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
  for(let i=0;i<bindings.length;i++){
   const {svg}=bindings[i],next=chain[i+1]
   svg.style.display=next?'':'none'
   if(!next)continue
   svg.style.top=next.top-gap+'px'
   trace(i)
  }
  syncBindings()
 }
 // Project the holes 14px inside each edge using the same rotation as the sheet.
 function hole(s,side,edge){
  const {angle,rise}=pose(s)
  const u=side*s.w*.18,v=edge*(s.h/2-14)
  return [s.w/2+s.x+u*Math.cos(angle)-v*Math.sin(angle),
   rise+u*Math.sin(angle)+v*Math.cos(angle)-edge*s.h/2+(edge<0?gap:0)]
 }
 function trace(i){
  const {holes,edge,thread}=bindings[i]
  let d=''
  for(const side of [-1,1]){
   const [x,y]=hole(chain[i],side,1)
   const [end,bottom]=hole(chain[i+1],side,-1)
   const index=side<0?0:2
   holes[index].setAttribute('transform','translate('+x+' '+y+')')
   holes[index+1].setAttribute('transform','translate('+end+' '+bottom+')')
   // A loose thread bows slightly and pulls straight as the sheets separate.
   const bend=side*5*Math.min(1,55/Math.hypot(end-x,bottom-y))
   d+='M'+x+' '+y+' Q'+((x+end)/2+bend)+' '+((y+bottom)/2)+' '+end+' '+bottom
  }
  edge.setAttribute('d',d)
  thread.setAttribute('d',d)
 }
 function syncBindings(){
  for(let i=0;i<chain.length-1;i++){
   const waiting=chain[i].el.classList.contains('paper-wait')||chain[i+1].el.classList.contains('paper-wait')
   bindings[i].svg.classList.toggle('approaching',waiting)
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
   if(document.documentElement.dataset.skin==='liquid'||hand||still.matches||e.pointerType!=='mouse')return
   s.v+=clamp(e.movementX*6,90)|| (e.clientX<innerWidth/2?55:-55)
   wake()
  })
  el.addEventListener('pointerdown',e=>{
   blocked=null
   if(document.documentElement.dataset.skin==='liquid'||still.matches||!e.isPrimary||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return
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
 const changes=new MutationObserver(syncBindings)
 for(const {el} of sheets)changes.observe(el,{attributes:true,attributeFilter:['class']})
 const resize=new ResizeObserver(measure)
 resize.observe(list)
 window.addEventListener('notesfilter',reset)
 window.addEventListener('pagehide',reset)
 still.addEventListener('change',reset)
 measure()
})()
