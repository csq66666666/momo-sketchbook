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
   settings.querySelector('output').innerHTML=summary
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
   '<small>拉灯会固定白昼或深夜。选「跟随时间」恢复自动光影。<br>天气每三小时模拟变化。雨声可在音符菜单单独开启。</small></div>')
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
   <g class="orb" transform="translate(637 40)">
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
  let frame=0,visible=true,w=0,h=0,bolt=0,next=0
  function draw(now){
   frame=0
   ctx.clearRect(0,0,w,h)
   const storm=body.dataset.sky==='storm',wet=storm||body.dataset.sky==='rain',night=body.dataset.period==='night'
   if(!visible||document.hidden||!w||(!wet&&!night))return
   const t=reduce.matches?0:now/1000
   ctx.lineCap='round'
   if(wet){
    ctx.strokeStyle=night?'#bee0ff':'#577c98'
    for(const [u,v,z] of drops.slice(0,storm?190:100)){
     const a=(v+t*(.25+z*.5)*(storm?1.45:1))%1
     const x=u*(w+85)-a*85,y=a*h
     ctx.globalAlpha=(.16+.4*z)*Math.min(1,a*8,(1-a)*9)
     ctx.lineWidth=.8+z
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2-z*2,y+6+z*13);ctx.stroke()
    }
    if(storm&&!reduce.matches){
     if(now>next){bolt=now;next=now+7500+Math.random()*6000}
     if(now-bolt<900){
      ctx.save();ctx.translate(w*.91,h*.04);ctx.scale(h/600,h/600)
      ctx.strokeStyle=night?'#ffe5ac':'#e79837';ctx.shadowColor='#ffbe57';ctx.shadowBlur=14
      ctx.globalAlpha=.9*(1-(now-bolt)/900);ctx.lineWidth=2.4
      ctx.beginPath();for(const p of [[0,0],[-22,42],[-12,38],[-46,86],[-28,78],[-55,135]])ctx.lineTo(...p)
      ctx.moveTo(-36,72);ctx.lineTo(-55,77);ctx.lineTo(-61,93);ctx.stroke();ctx.restore()
     }
    }
   }else{
    ctx.fillStyle='#ffdc87'
    for(const [u,v,z] of drops.slice(0,26)){
     ctx.globalAlpha=.45+.38*Math.sin(6*v+t*(.7+z))
     ctx.beginPath();ctx.arc(u*w+9*Math.sin(t+u*40),h*(.76+.19*v)+6*Math.cos(z*40+t),1+1.4*z,0,Math.PI*2);ctx.fill()
    }
   }
   if(!reduce.matches)frame=requestAnimationFrame(draw)
  }
  redraw=()=>{cancelAnimationFrame(frame);draw(performance.now())}
  new ResizeObserver(()=>{
   const scale=Math.min(devicePixelRatio,2)
   w=canvas.clientWidth;h=canvas.clientHeight
   canvas.width=w*scale;canvas.height=h*scale;ctx.scale(scale,scale);redraw()
  }).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;redraw()}).observe(canvas)
  reduce.addEventListener('change',redraw)
  document.addEventListener('visibilitychange',redraw)
 }
})()
