;(()=>{
 const body=document.body
 const phases={auto:'跟随时间',dawn:'清晨',day:'白昼',sunset:'黄昏',night:'深夜'}
 const skies={auto:'自动',clear:'晴朗',cloud:'多云',rain:'细雨',storm:'雷雨'}
 const modes=['clear','cloud','clear','rain','clear','cloud','rain','clear']
 let light='auto',sky='auto',clock,menu,scene,redraw,previous='',timer
 const icon={
  day:'M9 14a5 5 0 1 0 10 0a5 5 0 1 0-10 0M14 2v3m0 18v3M2 14h3m18 0h3M5 5l2 2m14 14 2 2M5 23l2-2M21 7l2-2',
  night:'M19 3A11 11 0 1 0 25 19Q10 20 19 3ZM22 6v6m-3-3h6',
  cloud:'M6 20C0 20 0 12 6 12C7 3 19 3 20 12C28 10 29 20 22 20Z',
  rain:'M6 16C0 16 0 9 6 9C7 1 19 1 20 9C28 7 29 16 22 16ZM9 20l-2 4m8-4-2 6m8-6-2 4',
  storm:'M8 16C0 16 0 9 6 9C7 1 19 1 20 9C28 7 29 16 20 16M15 12l-5 8h6l-4 6'
 }
 function vignette(weather,night){
  const cloudy=weather!=='clear',storm=weather==='storm'
  const rain=storm||weather==='rain'
  const sun=night?'<path fill="#ffe299" d="M43 13a16 16 0 1 0 16 20Q37 37 43 13Z"/>':
   '<circle cx="42" cy="30" r="14" fill="#ffc062"/><path class="rays" d="M42 5v6m0 38v6M17 30h6m38 0h6M24 12l5 5m26 26 5 5M24 48l5-5m26-26 5-5"/>'
  const cloud='<path d="M35 44Q20 42 24 32Q26 25 36 26C39 6 66 5 72 24Q91 20 91 34Q92 43 81 44Z"/>'
  return `<svg aria-hidden="true" class="weather-sketch" viewBox="0 0 120 80">
   ${rain?'':sun}
   ${cloudy?`<g class="sky-bank"><g transform="translate(43 -4) scale(.76)">${cloud}</g>${cloud}</g>`:''}
   ${weather==='cloud'?'<path class="breeze" d="M16 53h47q12 0 9-5M36 60h48q9 0 7 5t-7 1"/>':''}
   ${rain?`<g class="streaks">${Array.from({length:storm?10:5},(_,i)=>{
    const x=31+i*(storm?7:13)
    return '<path style="animation-delay:-'+(i%4)*.13+'s" d="M'+x+' '+(49+i%3*4)+'l'+(storm?'-8 15':'-3 7')+'"/>'
   }).join('')}</g>`:''}
   ${storm?'<path class="fork" fill="#ffd065" d="M56 35l-12 22 11-2-6 19 23-28-12 2 7-13Z"/>':''}
   ${cloudy?'':'<path class="glints" d="M87 12q0 12 10 13-9 1-10 13-1-12-10-13 10-1 10-13ZM68 47v10m-5-5h10"/>'}
  </svg>`
 }
 function read(){
  try{
   const t=localStorage.momoTheme,w=localStorage.sketchWeather
   light=Object.hasOwn(phases,t)?t:'auto'
   sky=Object.hasOwn(skies,w)?w:'auto'
  }catch{}
 }
 function set(t,w){
  light=t;sky=w
  try{localStorage.momoTheme=t;localStorage.sketchWeather=w}catch{}
  render()
 }
 function render(){
  const date=new Date(),hour=date.getHours()
  const period=light!=='auto'?light:hour<6||hour>=20?'night':hour<9?'dawn':hour<17?'day':'sunset'
  const weather=sky!=='auto'?sky:modes[(date.getDate()+date.getMonth()*3+Math.floor(hour/3))%modes.length]
  const time=String(hour).padStart(2,'0')+':'+String(date.getMinutes()).padStart(2,'0')
  const night=period==='night'
  body.classList.toggle('night',night)
  body.dataset.period=period;body.dataset.sky=weather
  if(!clock&&!menu)return
  const cord=document.querySelector('#theme')
  cord?.setAttribute('aria-pressed',String(night))
  cord?.setAttribute('title','拉一下，切换昼夜 · '+(light==='auto'?'跟随时间':'手动灯光'))
  const d=icon[weather]||icon[night?'night':'day']
  const summary='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="'+d+'"/></svg><time>'+time+'</time> '+phases[period]+' · '+skies[weather]
  if(clock)clock.innerHTML=summary+'<span>⌄</span>'
  if(menu)menu.innerHTML='光影与天气 <span>'+time+' ↗</span>'
  const settings=document.querySelector('#sky-settings')
  if(settings){
   settings.querySelector('output').innerHTML=summary+vignette(weather,night)
   for(const b of settings.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.value===(b.dataset.setting==='light'?light:sky)))
  }
  if(previous!==period+weather){
   previous=period+weather
   redraw?.()
  }
 }
 function refresh(){
  clearTimeout(timer);render()
  timer=setTimeout(refresh,60020-Date.now()%60000)
 }
 read();render()
 window.sketchSky={
  light(value){if(Object.hasOwn(phases,value))set(value,sky)},
  weather(value){if(Object.hasOwn(skies,value))set(light,value)},
  pull(){set(body.classList.contains('night')?'day':'night',sky)}}
 addEventListener('pageshow',()=>{read();refresh()})
 addEventListener('storage',e=>{if(!e.key||['momoTheme','sketchWeather'].includes(e.key)){read();render()}})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 function choices(title,type,options){
  return '<fieldset><legend>'+title+'</legend>'+Object.entries(options).map(([key,label])=>'<button data-setting="'+type+'" data-value="'+key+'">'+label+'</button>').join('')+'</fieldset>'
 }
 function open(){
  const panel=document.querySelector('#desk-panel')
  if(panel)panel.hidden=true
  document.querySelector('#desk-toggle')?.setAttribute('aria-expanded','false')
  show('光影与天气','', '<div id="sky-settings"><output></output>'+choices('书桌灯光','light',phases)+choices('窗外天气','sky',skies)+
   '<small>拉灯会固定白昼或深夜。选「跟随时间」恢复自动光影。<br>自动天气每三小时模拟变化。雨声可在音符菜单单独开启。</small></div>')
  const settings=document.querySelector('#sky-settings')
  settings.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   const v=b.dataset.value
   if(b.dataset.setting==='light')set(v,sky)
   else set(light,v)
  }
  render()
 }
 document.addEventListener('DOMContentLoaded',()=>{
  clock=document.querySelector('#sky-clock')
  const panel=document.querySelector('#desk-panel')
  if(panel){
   menu=document.createElement('button')
   menu.id='sky-menu';menu.onclick=open;menu.setAttribute('aria-haspopup','dialog')
   panel.prepend(menu)
  }
  if(clock){
   clock.onclick=open
   scene=document.createElement('div')
   scene.className='skyscape';scene.setAttribute('aria-hidden','true')
   scene.innerHTML=`<svg viewBox="0 0 1200 145" class="skyline">
   <g class="orb" transform="translate(310 20)">
    <g class="sun"><path fill="#ffad53" d="M-20 2C-24-24 20-28 21-1C24 24-18 28-20 2Z"/>
    <path d="M0-28V-34M21-19l5-5M28 0h8M21 20l5 6M1 28v6M-20 20l-5 6M-28 1h-7M-20-20l-5-6"/></g>
    <g class="crescent"><path fill="#ffdc91" d="M7-22C-29-19-26 25 4 22Q19 21 24 8Q-6 13 7-22Z"/>
    <path d="M28-18q0 8 7 9-7 1-7 9-1-8-7-9 7-1 7-9ZM-40 3v9m-4-4h8"/></g>
   </g>
   <g class="fog"><path d="M548 51q1-12 19-11 5-26 31-9 17-6 20 9 21-2 24 10Z M568 58h32m6 0h10"/>
   <path d="M842 26q3-10 16-8 15-20 29 1 12 0 14 8l-59-1Z"/></g>
   </svg><canvas></canvas>`
   clock.closest('.hero').append(scene)
   animateSky(scene.querySelector('canvas'))
  }
  refresh()
 })
 function animateSky(canvas){
  const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
  const drops=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()])
  let frame=0,visible=true,w=0,h=0,bolt=0,next=0,lastSky
  const puff=new Path2D('M3 33C-4 21 6 14 19 16C25-5 55-4 61 13Q78 7 84 22Q105 21 105 34Q56 37 3 33ZM21 42h42m7 0h10')
  let strike,side=1
  // Subdivide each channel once per strike so the branches stay still as the light fades.
  function makeStrike(){
   const paths=[new Path2D(),new Path2D(),new Path2D()]
   const length=h*(.56+Math.random()*.26)
   const start=w*(side ? .87+Math.random()*.055 : .37+Math.random()*.13)
   function channel(x,y,len,angle,level){
    const path=paths[level]
    const end=Math.max(.055*w,Math.min(.945*w,x+len*Math.sin(angle)))
    const points=[[x,y]]
    function split(ax,ay,bx,by,n){
     if(!n){points.push([bx,by]);return}
     const dx=bx-ax,dy=by-ay
     const rough=(Math.random()-.5)*.53
     const mx=(ax+bx)/2+dy*rough,my=(ay+by)/2-dx*rough
     split(ax,ay,mx,my,n-1)
     split(mx,my,bx,by,n-1)
    }
    split(x,y,end,y+len*Math.cos(angle),7-level)
    path.moveTo(x,y)
    for(const point of points)path.lineTo(...point)
    if(level===2||len<25)return
    const count=level===0?9:3
    for(let i=0;i<count;i++){
     const fraction=.08+.8*(i+Math.random())/count
     const [px,py]=points[Math.floor(fraction*(points.length-1))]
     const turn=(i%2?1:-1)*(.4+Math.random()*.82)
     channel(px,py,len*(.12+.32*Math.random())*(1-.52*fraction),angle*.5+turn,level+1)
    }
   }
   channel(start,-3,length,(side?1:-1)*(.04+Math.random()*.15),0)
   return paths
  }
  function lightning(now,night){
   if(now>=next){
    bolt=now
    next=now+3900+Math.random()*2700
    side=1-side
    strike=makeStrike()
   }
   const phase=(now-bolt)/1150
   if(phase>=1||!strike)return
   ctx.save()
   ctx.lineJoin='round'
   const energy=Math.min(1,phase*22)*(1-phase)**1.65
   for(let level=2;level>=0;level--){
    const width=[2.1,1.15,.65][level]
    const power=energy*[1,.83,.55][level]
    for(const [size,alpha,color] of [
     [10,.08,night?'#799dff':'#4758a2'],[4,.2,night?'#a6caff':'#526bac'],
     [1.9,.86,night?'#a4caff':'#697ca8'],[1,1,'#fff']
    ]){
     ctx.lineWidth=width*size
     ctx.globalAlpha=power*alpha
     ctx.strokeStyle=color
     ctx.stroke(strike[level])
    }
   }
   ctx.restore()
  }
  function clouds(t,night){
   ctx.strokeStyle=night?'#bcd6ed':'#678699'
   ctx.fillStyle=night?'#647798':'#c1d9eb'
   for(let i=0;i<7;i++){
    const [u,v,z]=drops[i]
    const x=((i*.38+t*(.012+.009*z))%1)*(w+220)-160
    const y=h*(.03+(i%4)*.19+.04*Math.sin(t*.4+v*6))
    ctx.save()
    ctx.translate(x,y)
    const scale=(.65+u)*Math.min(1.2,w/750)
    ctx.scale(scale,scale)
    ctx.globalAlpha=.2
    ctx.fill(puff)
    ctx.globalAlpha=.48
    ctx.lineWidth=1.6
    ctx.stroke(puff)
    ctx.restore()
   }
  }
  function draw(now){
   frame=0
   ctx.clearRect(0,0,w,h)
   const storm=body.dataset.sky==='storm',wet=storm||body.dataset.sky==='rain',night=body.dataset.period==='night'
   if(lastSky!==body.dataset.sky){lastSky=body.dataset.sky;next=0}
   if(!visible||document.hidden||!w||!h)return
   const t=reduce.matches?0:now/1000
   ctx.lineCap='round'
   if(wet){
    ctx.strokeStyle=night?'#bee0ff':'#577c98'
    for(let i=0;i<(storm?190:75);i++){
     const [u,v,z]=drops[i]
     const a=(v+t*(.25+z*.5)*(storm?1.45:1))%1
     const drift=storm?210:38,x=u*(w+drift)-a*drift,y=a*h
     ctx.globalAlpha=(.16+.4*z)*Math.min(1,a*8,(1-a)*9)
     ctx.lineWidth=.8+z
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-(storm?8+z*7:1.5),y+(storm?18+z*17:5+z*6));ctx.stroke()
    }
    if(storm&&!reduce.matches)lightning(now,night)
   }else if(body.dataset.sky==='cloud'){
    clouds(t,night)
   }else{
    if(!night){
     ctx.save()
     ctx.globalAlpha=.17+.04*Math.sin(t*.7)
     const glow=body.dataset.period==='sunset'?'#ff9d48':'#ffda70'
     ctx.transform(1,0,-.31*w/h,1,0,0)
     for(let i=0;i<4;i++){
      const x=w*(.33+i*.26+.035*Math.sin(t*.28+i))
      const radius=w*(.04+.035*(i%2))
      const beam=ctx.createLinearGradient(x-radius,0,x+radius,0)
      beam.addColorStop(0,glow+'00')
      beam.addColorStop(.5,glow)
      beam.addColorStop(1,glow+'00')
      ctx.fillStyle=beam
      ctx.fillRect(x-radius,0,2*radius,h)
     }
     ctx.restore()
    }
    ctx.fillStyle=night?'#ffdc87':'#ec9a37'
    for(let i=0;i<26;i++){
     const [u,v,z]=drops[i]
     ctx.globalAlpha=(night ? .54 : .36)+.32*Math.sin(6*v+t*(.7+z))
     const x=u*w+14*Math.sin(t*.65+u*40),y=h*(.09+.83*v)+10*Math.cos(z*40+t*.7)
     ctx.beginPath()
     if(i%4===0){
      const r=4+4*z
      ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r)
      ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r)
     }else ctx.arc(x,y,1+1.4*z,0,Math.PI*2)
     ctx.fill()
    }
   }
   if(!reduce.matches)frame=requestAnimationFrame(draw)
  }
  redraw=()=>{cancelAnimationFrame(frame);draw(performance.now())}
  new ResizeObserver(()=>{
   const scale=Math.min(devicePixelRatio,2)
   w=canvas.clientWidth;h=canvas.clientHeight;next=0
   canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale);redraw()
  }).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw()}).observe(canvas)
  reduce.addEventListener('change',redraw)
  document.addEventListener('visibilitychange',redraw)
 }
})()
