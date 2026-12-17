;(() => {
// The cord pivots at the top edge. Distances are in canvas design units.
const canvas=theme.querySelector('canvas')
const ctx=canvas.getContext('2d')
canvas.width=576
canvas.height=660
ctx.scale(3,3)
ctx.lineCap='round'
let z=0,drag=null,raf=0,last=0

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
// Flexible cord with a weighted tip. Each segment limits extension but can fold
// freely when the ball is lifted. Coordinates are relative to the top eyelet.
const count=9
const lengthAtRest=72
const nodes=Array.from({length:count+1},(_,i)=>({
 x:0,y:lengthAtRest*i/count,px:0,py:lengthAtRest*i/count,
 inverseMass:i===0?0:i===count ? .045 : 1
}))
const ball=nodes[count]
let elapsed=0,visible=true,twist=0,spin=0,extension=0
function draw(){
 const dark=document.body.classList.contains('night')
 ctx.clearRect(0,0,192,220)
 ctx.save()
 ctx.translate(96,-2)
 const path=new Path2D()
 path.moveTo(0,-3)
 for(let i=1;i<count;i++){
  const a=nodes[i],b=nodes[i+1]
  path.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2)
 }
 path.lineTo(ball.x,ball.y)
 for(const [width,color,dashes] of [[5.5,'#382619',[]],[3.8,'#ce9d61',[]],[2.6,'#fff0c9',[1.2,3.2]]]){
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dashes)
  ctx.stroke(path)
 }
 ctx.setLineDash([])
 ctx.translate(ball.x,ball.y)
 const neck=nodes[count-3]
 ctx.rotate(-Math.atan2(ball.x-neck.x,ball.y-neck.y))
 const scale=340/(340-z)
 ctx.scale(scale,scale)
 handle(dark)
 ctx.restore()
}
function simulate(dt){
 elapsed+=dt
 const wind=55*Math.sin(elapsed*1.35)+28*Math.sin(elapsed*2.25+.6)
 for(let i=1;i<=count;i++){
  const n=nodes[i]
  if(n===ball&&drag)continue
  const damping=Math.exp(-(n===ball?2.7:5.6)*dt)
  const dx=(n.x-n.px)*damping,dy=(n.y-n.py)*damping
  n.px=n.x;n.py=n.y
  n.x+=dx+wind*dt*dt
  n.y+=dy+1600*dt*dt
 }
 // Stretch under tension. During a drag the anchor and handle are both fixed.
 const distance=Math.hypot(ball.x,ball.y)
 if(drag)extension=Math.max(0,distance-lengthAtRest)
 else extension*=Math.exp(-8*dt)
 const rest=(lengthAtRest+extension)/count
 for(let pass=0;pass<10;pass++){
  for(let i=1;i<=count;i++){
   const a=nodes[i-1],b=nodes[i]
   const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)
   if(len<=rest)continue
   const wa=a.inverseMass,wb=drag&&b===ball?0:b.inverseMass
   const factor=(len-rest)/(len*(wa+wb))
   a.x+=dx*factor*wa;a.y+=dy*factor*wa
   b.x-=dx*factor*wb;b.y-=dy*factor*wb
  }
 }
 if(!drag){
  ball.x=Math.max(-72,Math.min(72,ball.x))
  ball.y=Math.max(25,ball.y)
  // Dissipate radial recoil while keeping tangential momentum for the swing.
  const radius=Math.hypot(ball.x,ball.y)
  const nx=ball.x/radius,ny=ball.y/radius
  const inward=(ball.px-ball.x)*nx+(ball.py-ball.y)*ny
  if(inward>0){
   const dragForce=inward*(1-Math.exp(-16*dt))
   ball.px-=dragForce*nx
   ball.py-=dragForce*ny
  }
 }
 spin+=(-twist*62-spin*6)*dt
 twist+=spin*dt
 z=twist
}
function step(now){
 raf=0
 const dt=Math.min(.05,Math.max(0,(now-last)/1000))
 last=now
 const steps=Math.max(1,Math.ceil(dt*120))
 for(let i=0;i<steps;i++)simulate(dt/steps)
 draw()
 if(visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(step)
}
function resetCord(){
 nodes.forEach((n,i)=>{
  n.x=n.px=0
  n.y=n.py=lengthAtRest*i/count
 })
 extension=twist=spin=z=0
 draw()
}
function resume(){
 cancelAnimationFrame(raf)
 if(reduced.matches){resetCord();return}
 if(!visible||document.hidden)return
 last=performance.now()
 raf=requestAnimationFrame(step)
}
function release(toggle,tap){
 if(toggle)toggleLight()
 if(reduced.matches){resetCord();return}
 if(tap){ball.y=96;ball.px=ball.x-.75}
 extension=Math.max(0,Math.hypot(ball.x,ball.y)-lengthAtRest)
 ball.py=ball.y
 spin=toggle?140:60
 resume()
}
theme.addEventListener('pointerdown',e=>{
 if(e.button!==0||drag)return
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0,down:0,
  startX:ball.x,startY:ball.y,scale:192/canvas.getBoundingClientRect().width}
 theme.setPointerCapture(e.pointerId)
})
theme.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dx=(e.clientX-drag.x)*drag.scale,dy=(e.clientY-drag.y)*drag.scale
 drag.distance=Math.max(drag.distance,Math.hypot(dx,dy))
 drag.down=dy
 const prev=ball.x
 ball.x=Math.max(-70,Math.min(70,drag.startX+dx))
 ball.y=Math.max(26,drag.startY+90*Math.tanh(dy/90))
 ball.px=ball.x-Math.max(-1.6,Math.min(1.6,(ball.x-prev)*.28))
 ball.py=ball.y
 if(reduced.matches){
  for(let i=1;i<count;i++){
   nodes[i].x=ball.x*i/count
   nodes[i].y=ball.y*i/count
  }
  draw()
 }
})
function finish(e){
 if(!drag||drag.id!==e.pointerId)return
 const tap=drag.distance<6,down=drag.down
 drag=null
 const up=e.type==='pointerup'
 release(up&&(tap||down>=20),up&&tap)
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])theme.addEventListener(event,finish)
theme.addEventListener('click',e=>{if(!e.detail&&!drag)release(true,true)})
new MutationObserver(draw).observe(theme,{attributes:true,attributeFilter:['aria-pressed']})
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 resume()
}).observe(theme)
document.addEventListener('visibilitychange',resume)
reduced.addEventListener('change',resume)
if(!reduced.matches){
 ball.x=26;ball.px=26
 ball.y=ball.py=54
}
draw()
resume()
})()
