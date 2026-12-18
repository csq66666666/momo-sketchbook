// A two-link tabletop arm. Y is height, Z points towards the viewer.
;(() => {
 const button=document.querySelector('#desk-arm')
 const canvas=button.querySelector('canvas')
 const c=canvas.getContext('2d')
 if(!c)return
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const ink='#2b211b',paper='#fff8e6',gray='#c8b9a6',orange='#ff692c'
 const cream=[paper,'#e6d8c4','#ad9c89']
 const enamel=['#ffa55c',orange,'#d94c1d']
 const metal=['#756862','#443b37',ink]
 let rest=950,manual=false
 let lift=0,target=0,yaw=.32,aim=.32,frame=0,last=0,visible=false
 const project=([x,y,z])=>[63+x*Math.cos(yaw)+z*Math.sin(yaw),
  133-y*.955+(z*Math.cos(yaw)-x*Math.sin(yaw))*.294]
 function path(points,fill,width=2,stroke=ink){
  c.beginPath()
  points.forEach(([x,y])=>c.lineTo(x,y))
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function oval(x,y,rx,ry,fill,stroke=ink,width=2){
  c.beginPath()
  c.ellipse(x,y,rx,ry,0,0,Math.PI*2)
  c.fillStyle=fill;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 // Extrude a rectangular cross section between two points in the arm plane.
 function link(a,b,w,d,colors){
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)
  const u=-dy*w/len/2,v=dx*w/len/2
  const ring=[[a[0]-u,a[1]-v],[b[0]-u,b[1]-v],[b[0]+u,b[1]+v],[a[0]+u,a[1]+v]]
  const face=z=>ring.map(([x,y])=>project([x,y,z]))
  const near=face(d/2),far=face(-d/2)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   const [x,y]=near[i],[X,Y]=near[j],[p,q]=far[i]
   if((X-x)*(q-y)-(Y-y)*(p-x)<0)continue
   path([near[i],near[j],far[j],far[i]],i===2?colors[0]:colors[2])
  }
  path(near,colors[1])
 }
 function pivot([x,y],radius){
  const [a,b]=project([x,y,-12]),[u,v]=project([x,y,12])
  oval(a,b,radius,radius,gray)
  path([[a,b-radius],[u,v-radius],[u,v+radius],[a,b+radius]],gray)
  oval(u,v,radius*.95,radius,orange)
  oval(u,v,radius*.53,radius*.55,paper)
  path([[u-2,v+1],[u+2,v-1]],null,1.6)
 }
 function draw(){
  const night=document.body.classList.contains('night')
  const pencil=night?'#ffe3b5':'#493f34'
  c.clearRect(0,0,240,156)
  c.lineJoin='round';c.lineCap='round'
  const t=lift*lift*(3-2*lift)
  const shoulder=[0,28],wrist=[115-12*t,46+47*t]
  // Solve both angles for a level gripper so the box stays between the jaws.
  const [x,y]=wrist,h=y-shoulder[1],r=Math.hypot(x,h)
  const angle=Math.atan2(h,x)+Math.acos((r*r+77*77-82*82)/(2*r*77))
  const elbow=[77*Math.cos(angle),28+77*Math.sin(angle)]
  const [gx,gy]=project([x,0,0])
  oval(69,136,51,7,night?'#0006':'#553a221c',null)
  oval(gx,gy,22+t*4,6,night?'#0006':'#553a2226',null)
  path([[14,140],[67,141],[114,139]],null,1.7,pencil)
  path([[38,146],[79,145]],null,1.2,pencil)
  path([[gx-24,gy+5],[gx+32,gy+4]],null,1.4,pencil)
  // Turntable and shoulder.
  oval(63,132,32,10,ink)
  path([[31,132],[32,121],[94,121],[95,132],[87,138],[64,141],[42,139]],orange)
  oval(63,121,31,9,paper)
  link([-16,20],[16,20],16,22,metal)
  link(shoulder,elbow,21,17,cream)
  link(elbow,wrist,17,15,enamel)
  pivot(shoulder,15)
  pivot(elbow,14)
  link([x,y],[x,y-14],10,13,metal)
  pivot(wrist,9)
  link([x-17,y-15],[x+17,y-15],7,9,cream)
  link([x-12,y-34],[x+12,y-34],24,24,enamel)
  for(const side of [-1,1]){
   const t=x+side*(15+4*Math.max(0,1-lift*12))
   link([t,y-18],[t,y-36],5,9,metal)
  }
  const [fx,fy]=project([x,y-34,12])
  oval(fx-5,fy-2,1.3,2,ink,null)
  oval(fx+5,fy-2,1.3,2,ink,null)
  path([[fx-3,fy+2],[fx,fy+4],[fx+3,fy+2]],null,1.5)
  const [sx,sy]=project([x,y,0])
  c.save();c.translate(sx+34,sy-8)
  c.rotate(t*.35)
  path([[-3,-8],[0,-16]],null,2.5,orange)
  path([[5,-3],[15,-9]],null,2.5,orange)
  path([[9,4],[18,5]],null,2.5,orange)
  c.restore()
 }
 function toggle(byHand){
  target=1-target
  manual=byHand
  button.setAttribute('aria-pressed',String(!!target))
  button.title=target?'放下方块':'举起方块'
 }
 function tick(now){
  frame=0
  const dt=Math.min(50,now-last)
  last=now
  if(lift===target){
   rest-=dt
   if(rest<=0)toggle(false)
  }
  const previous=lift
  lift+=Math.sign(target-lift)*Math.min(Math.abs(target-lift),dt/(manual?510:1250))
  const lastYaw=yaw
  yaw+=(aim-yaw)*(1-Math.exp(-dt/83))
  if(Math.abs(yaw-aim)<.001)yaw=aim
  if(previous!==lift&&lift===target)rest=manual?4300:target?1050:1800
  if(previous!==lift||yaw!==aim||lastYaw!==yaw)draw()
  frame=requestAnimationFrame(tick)
 }
 function update(){
  if(!visible||still.matches||document.hidden){
   cancelAnimationFrame(frame);frame=0
   if(still.matches){lift=target;yaw=.32;draw()}
  }else if(!frame){
   last=performance.now()
   frame=requestAnimationFrame(tick)
  }
 }
 button.onclick=()=>{
  toggle(true)
  rest=4300
  update()
 }
 button.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||still.matches)return
  const rect=button.getBoundingClientRect()
  aim=.58-.5*Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))
  update()
 })
 button.onpointerleave=()=>{aim=.32;update()}
 function resize(){
  const ratio=Math.min(3,Math.ceil(button.clientWidth*(devicePixelRatio||1))/240)
  if(canvas.width===Math.floor(240*ratio)&&canvas.height===Math.floor(156*ratio))return
  canvas.width=240*ratio;canvas.height=156*ratio
  c.setTransform(canvas.width/240,0,0,canvas.height/156,0,0)
  draw()
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(button)
 new MutationObserver(draw).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',update)
 still.addEventListener('change',update)
 window.addEventListener('resize',resize)
 resize()
})()
