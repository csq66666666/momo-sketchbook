// Suspended notes. Positions are measured from each sheet's resting center.
;(() => {
 const list=document.querySelector('.notes .list')
 if(!list)return
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 const sheets=[...list.querySelectorAll('a')].map(el=>({el,x:0,v:0,y:0,vy:0}))
 const clamp=(n,max)=>Math.max(-max,Math.min(max,n))
 let chain=[],limit,gap,hand,frame=0,last=0,blocked=null
 function measure(){
  gap=parseFloat(getComputedStyle(list).rowGap)
  chain=sheets.filter(s=>!s.el.hidden)
  limit=Math.min(85,Math.max(12,(innerWidth-list.clientWidth)/2-(innerWidth<760?8:12)))
  for(const s of chain){
   s.w=s.el.clientWidth
   s.h=s.el.offsetHeight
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
   for(const prop of ['transform','--left-line','--right-line'])s.el.style.removeProperty(prop)
  }
  measure()
 }
 // Resolve the two previous attachment points in the rotated sheet's local coordinates.
 function render(s,above){
  const a=-.29*s.x/s.w
  const c=Math.cos(a),sn=Math.sin(a)
  const rise=s.y-s.x*s.x/(2*Math.max(65,limit*2.8))
  const style=s.el.style
  style.transform='translate3d('+s.x+'px,'+rise+'px,0) rotate('+a+'rad)'
  for(const side of [-1,1]){
   const u=side*.38*s.w
   const dx=(above?.[side].x??u)-s.x
   const dy=(above?.[side].y??0)-gap-rise-s.h/2
   const x=c*dx+sn*dy-u,y=-sn*dx+c*dy+s.h/2
   style.setProperty(side<0?'--left-line':'--right-line',
    'rotate('+Math.atan2(x,-y)+'rad) scaleY('+Math.hypot(x,y)/gap+')')
   s[side]={x:s.x+c*u-sn*s.h/2,y:rise+sn*u+(c-1)*s.h/2}
  }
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
  let moving=false
  for(let i=0;i<chain.length;i++){
   const s=chain[i]
   if(Math.abs(s.x)+Math.abs(s.y)+.1*(Math.abs(s.v)+Math.abs(s.vy))>.09)moving=true
   render(s,chain[i-1])
  }
  if(moving||hand?.active)frame=requestAnimationFrame(tick)
  else for(const s of chain){
   s.x=s.v=s.y=s.vy=0
   s.el.style.removeProperty('transform')
   s.el.style.removeProperty('--left-line')
   s.el.style.removeProperty('--right-line')
  }
 }
 for(const s of sheets){
  const el=s.el
  el.draggable=false
  el.addEventListener('animationstart',e=>{
   if(e.animationName!=='note-in'||still.matches||hand)return
   s.y=-gap*.65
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
 const resize=new ResizeObserver(measure)
 resize.observe(list)
 window.addEventListener('notesfilter',reset)
 window.addEventListener('pagehide',reset)
 still.addEventListener('change',reset)
 measure()
})()
