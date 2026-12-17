;(() => {
// The cord pivots at the top edge. Distances are in canvas design units.
const canvas=theme.querySelector('canvas')
const ctx=canvas.getContext('2d')
canvas.width=576
canvas.height=660
ctx.scale(3,3)
ctx.lineCap='round'
let z=0,drag=null,raf=0,last=0

// A scalloped enamel shade and a small glass bulb share the cord's pivot.
function handle(dark){
 const c=ctx, ink='#241d19'
 c.rotate(z*.012)
 c.lineJoin='round'
 function paint(d,fill,stroke=ink,w=2){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(p)}
 }
 if(dark){
  const halo=c.createRadialGradient(0,8,4,0,8,44)
  halo.addColorStop(0,'#ffdf85ad')
  halo.addColorStop(.5,'#ffaa3438')
  halo.addColorStop(1,'#ffb53100')
  c.fillStyle=halo
  c.fillRect(-46,-38,92,92)
 }
 paint('M-6 -11L-5 -19Q0 -22 5 -19L6 -11Z','#534339')
 paint('M-3 -17L2 -17',null,'#ffe5ba',1.6)
 const glass=dark?'#fff4a8':'#fff9e7'
 paint('M-11 0C-16 24 15 24 11 0Z',glass)
 paint('M-5 6l0 1.5M5 6v1.5M-2 10q2.5 2.5 5 -.5',null,ink,1.6)
 const shade=c.createLinearGradient(-21,-8,19,1)
 shade.addColorStop(0,'#ffab55')
 shade.addColorStop(.55,'#ff6826')
 shade.addColorStop(1,'#ed4915')
 paint('M-20 1Q-14 -5 -11 -12Q-9 -15 0 -15Q10 -15 12 -11Q14 -6 20 0C23 6 12 7 10 3Q5 8 0 3Q-5 8 -10 3C-14 7 -23 5 -20 1Z',shade)
 paint('M-11 -3L-7 -10M-5 -11l1 0',null,'#fff0c8',2.1)
 if(dark||drag||theme.matches(':hover')){
  paint('M-17 11l-4 4M17 11l4 4M0 21v4',null,dark?'#ffdd81':'#ff6528',2.2)
 }
}
// Flexible cord with a weighted tip. Each segment limits extension but can fold
// freely when the ball is lifted. Coordinates are relative to the top eyelet.
const count=9
const lengthAtRest=65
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
 for(const [width,color,dashes] of [[4.2,'#382619',[]],[2.2,'#b07648',[]],[1.6,'#fff0c9',[1.2,3.2]]]){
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
