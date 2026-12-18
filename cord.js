;(() => {
// The cord pivots at the top edge. Distances are in canvas design units.
const canvas=theme.querySelector('canvas')
const ctx=canvas.getContext('2d')
const touch=matchMedia('(pointer:coarse)').matches
let settleUntil=performance.now()+2300
const resolution=Math.min(touch?2:3,Math.ceil(devicePixelRatio||1))
canvas.width=192*resolution
canvas.height=220*resolution
ctx.scale(resolution,resolution)
ctx.lineCap='round'
let z=0,drag=null,raf=0,last=0

// A reversible cat charm. Turn it edge-on before changing what it holds.
let flipStart=-Infinity, previousNight=false
function handle(night){
 const c=ctx, ink='#211e20',cream='#fff7de',orange='#ff692a'
 const progress=reduced.matches?1:Math.min(1,(performance.now()-flipStart)/570)
 const dark=progress<.5?previousNight:night
 const turn=Math.cos(progress*Math.PI)
 const alert=drag||theme.matches(':hover')
 c.lineJoin='round'
 c.rotate(z*.009)
 c.scale(Math.max(.055,Math.abs(turn)),1+.09*Math.sin(progress*Math.PI))
 function shape(d,fill,stroke=ink,w=1.8){
  const path=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(path)}
 }
 function oval(x,y,rx,ry,fill){
  c.fillStyle=fill;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()
 }
 const border=dark?'#fff0cb':ink
 if(dark){
  const glow=c.createRadialGradient(0,10,6,0,10,36)
  glow.addColorStop(0,'#ffc34488');glow.addColorStop(1,'#ffb32b00')
  oval(0,10,36,36,glow)
 }
 // A curling tail, with its own hinge at the hip.
 c.save()
 c.translate(9,13)
 c.rotate(reduced.matches?0:.21*Math.sin(elapsed*(alert?6:2.7)))
 const tail='M0 0C15 4 18 -12 12 -14Q6 -16 7 -10'
 shape(tail,null,border,6.8)
 shape(tail,null,ink,4.5)
 c.restore()
 shape('M-11 -4Q-19 6 -12 17Q-6 23 9 19Q18 14 11 -5Z',ink,border)
 c.save()
 c.translate(0,-11)
 c.rotate(drag?-.19:alert ? .12:-.055)
 shape('M-16 -3L-16 -15Q-16 -18 -13 -16L-5 -11Q0 -12 6 -11L14 -16Q17 -18 17 -14L16 -3C22 12 -18 14 -16 -3Z',ink,border)
 shape('M-13 -8L-13 -13L-8 -10ZM9 -10L14 -13L14 -8Z','#ffad8c',null)
 const shut=!drag&&(dark&&!alert||(!reduced.matches&&elapsed%4.2>4.02))
 for(const side of [-1,1]){
  const x=side*7
  if(shut)shape('M'+(x-2.5)+' -2q2.5 3 5 0',null,cream,1.6)
  else{
   oval(x,-2,3.15,3.7,cream)
   oval(x+(drag?0:.55),-2,1.35,2.55,ink)
  }
  oval(side*11,2,1.9,1.1,'#ff9478')
 }
 shape('M-2 2Q0 5 2 2',null,cream,1.2)
 shape('M-17 -2l-5 -1M-16 2l-5 1M17 -2l5 -1M16 2l5 1',null,border,1.4)
 c.restore()
 if(dark){
  shape('M4 -1C-11 -3 -16 17 -2 21Q9 24 13 11C4 16 -3 4 4 -1Z','#ffdc74',ink,1.5)
  shape('M7 -3Q7 2 12 2Q7 3 7 8Q6 3 2 2Q6 2 7 -3Z',cream,null)
 }else{
  c.save();c.translate(0,10)
  c.rotate(reduced.matches?0:elapsed*.24)
  for(let i=0;i<10;i++){
   c.rotate(Math.PI/5)
   shape('M0 -10L0 -12',null,orange,2.1)
  }
  c.restore()
  oval(0,10,8.5,8.5,orange)
  shape('M-5 8Q-4 5 -1 5',null,'#ffdf93',1.8)
 }
 for(const side of [-1,1]){
  c.save();c.scale(side,1)
  shape('M13 3C8 1 5 7 8 10Q14 14 15 7Q15 4 13 3Z',cream,ink,1.5)

  c.restore()
 }
}
theme.title='拉一下小猫，交换太阳和月亮'
// Flexible cord with a weighted tip. Each segment limits extension but can fold
// freely when the ball is lifted. Coordinates are relative to the top eyelet.
const count=9
const lengthAtRest=60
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
 const wind=touch?0:55*Math.sin(elapsed*1.35)+28*Math.sin(elapsed*2.25+.6)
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
 // Stop simulating a settled cord until the next touch.
 if(touch&&!drag&&now>=settleUntil)return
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
 if(toggle){
  previousNight=document.body.classList.contains('night')
  flipStart=performance.now()
  toggleLight()
 }
 if(reduced.matches){resetCord();return}
 if(tap){ball.y=96;ball.px=ball.x-.75}
 extension=Math.max(0,Math.hypot(ball.x,ball.y)-lengthAtRest)
 ball.py=ball.y
 spin=toggle?140:60
 settleUntil=performance.now()+2300
 resume()
}
theme.addEventListener('pointerdown',e=>{
 if(e.button!==0||drag)return
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0,down:0,
  startX:ball.x,startY:ball.y,scale:192/canvas.getBoundingClientRect().width}
 theme.setPointerCapture(e.pointerId)
 resume()
})
theme.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dx=(e.clientX-drag.x)*drag.scale,dy=(e.clientY-drag.y)*drag.scale
 drag.distance=Math.max(drag.distance,Math.hypot(dx,dy))
 drag.down=dy
 const prev=ball.x
 ball.x=Math.max(-66,Math.min(66,drag.startX+dx))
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
if(!reduced.matches&&!document.body.classList.contains("turn-in")){
 ball.x=26;ball.px=26
 ball.y=ball.py=54
}
draw()
resume()
})()
