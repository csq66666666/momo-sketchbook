// The cord pivots at the top edge. Distances are in canvas design units.
const canvas=theme.querySelector('canvas')
const ctx=canvas.getContext('2d')
canvas.width=576
canvas.height=660
ctx.scale(3,3)
ctx.lineCap='round'
let x=0,y=0,z=0,vx=0,vy=0,vz=0,drag=null,raf=0,last=0

// Project a ball with a fixed light source and a brass ferrule.
function handle(dark){
 const c=ctx
 c.shadowColor=dark?'#ffb24788':'#4b1e0e66'
 c.shadowBlur=dark?38:14
 c.shadowOffsetY=dark?0:10
 const shade=c.createRadialGradient(-5,-6,1,-2,-3,19)
 const colors=dark?['#fff9cf','#ffd075','#ff8a29','#a44513']:['#ffbd75','#ff772e','#ed4914','#912a11']
 colors.forEach((v,i)=>shade.addColorStop([0,.42,.76,1][i],v))
 c.fillStyle=shade
 c.beginPath();c.arc(0,0,15.5,0,Math.PI*2);c.fill()
 c.shadowColor='transparent'
 c.strokeStyle='#452011';c.lineWidth=1.25;c.stroke()
 const brass=c.createLinearGradient(-6,0,6,0)
 ;['#55331e','#ffd481','#bc7933','#744323'].forEach((color,i)=>brass.addColorStop(i/3,color))
 c.fillStyle=brass
 c.beginPath();c.roundRect(-5.5,-21,11,7,2);c.fill();c.stroke()
 c.fillRect(-6,-17,12,2)
 c.strokeStyle='#fff9df';c.fillStyle='#fff9df';c.lineWidth=1.65
 c.rotate(z*.018)
 if(dark){
  c.beginPath();c.arc(0,0,8,-1.4,1.5,true);c.bezierCurveTo(10,8,10,0,10,0);c.bezierCurveTo(2,6,-4,-3,1.4,-8);c.fill()
 }else{
  c.beginPath();c.arc(0,0,4,0,2*Math.PI);c.stroke()
  for(let i=0;i<8;i++){
   c.rotate(Math.PI/4);c.beginPath();c.moveTo(7,0);c.lineTo(9.5,0);c.stroke()
  }
 }
 c.fillStyle='#ffffff75';c.beginPath();c.ellipse(-8,-8,3,1.3,-.75,0,Math.PI*2);c.fill()
}
function draw(){
 const dark=document.body.classList.contains('night')
 const scale=340/(340-z),dx=x*scale,dy=(72+y)*scale
 ctx.clearRect(0,0,192,220)
 ctx.save()
 ctx.translate(96,-2)
 ctx.rotate(-Math.atan2(dx,dy))
 const len=Math.hypot(dx,dy)
 for(const [width,color,dashes] of [[5.2,'#492e22',[]],[3.6,'#cfac7b',[]],[2.7,'#fff0c9',[1,3]]]){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dashes)
  ctx.beginPath();ctx.moveTo(0,-5);ctx.quadraticCurveTo(vx*.025,len*.52,0,len-13);ctx.stroke()
 }
 ctx.setLineDash([])
 ctx.translate(0,len)
 ctx.scale(scale,scale)
 handle(dark)
 ctx.restore()
}
function step(now){
 const dt=Math.min(.033,(now-last)/1000)
 last=now
 // Damped lateral swing and a stiffer spring along the pull direction.
 vx+=(-110*x-6*vx)*dt
 vy+=(-320*y-20*vy)*dt
 vz+=(-150*z-9*vz)*dt
 x+=vx*dt;y+=vy*dt;z+=vz*dt
 if(reduced.matches||Math.abs(x)+Math.abs(y)+Math.abs(z)+Math.abs(vx)+Math.abs(vy)+Math.abs(vz)<.15){
  x=y=z=vx=vy=vz=raf=0
 }else raf=requestAnimationFrame(step)
 draw()
}
function release(toggle,tap){
 if(tap)y=26
 vx=toggle?95:0
 vy=0
 vz=toggle?200:0
 if(toggle)toggleLight()
 last=performance.now()
 cancelAnimationFrame(raf)
 raf=requestAnimationFrame(step)
}
theme.addEventListener('pointerdown',e=>{
 if(e.button!==0||drag)return
 cancelAnimationFrame(raf)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0}
 theme.setPointerCapture(e.pointerId)
})
theme.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.distance=Math.max(drag.distance,Math.hypot(dx,dy))
 x=46*Math.tanh(dx/50)
 y=82*Math.tanh(Math.max(0,dy)/82)
 z=y*.18
 vx=0
 draw()
})
function finish(e){
 if(!drag||drag.id!==e.pointerId)return
 const tap=drag.distance<6
 drag=null
 const up=e.type==='pointerup'
 release(up&&(tap||y>=20),up&&tap)
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])theme.addEventListener(event,finish)
theme.addEventListener('click',e=>{if(!e.detail&&!drag)release(true,true)})
new MutationObserver(draw).observe(theme,{attributes:true,attributeFilter:['aria-pressed']})
draw()
