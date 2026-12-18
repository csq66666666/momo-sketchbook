;(()=>{
 const dock=document.createElement('aside')
 dock.id='desk-tools'
 dock.innerHTML=`<button id="desk-toggle" aria-label="留言墙与环境音" title="留言墙与环境音" aria-expanded="false" aria-controls="desk-panel">
 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 18V6L20 3v12M8 10l12-3"/><ellipse cx="5" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/><path class="mute-mark" d="M3 3l18 18" stroke="var(--orange)"/></svg></button>
 <div id="desk-panel" hidden><a href="wall.html">留言墙<span>↗</span></a>
 <button data-sound="rain">窗边雨声<i></i></button>
 <button data-sound="paper">翻纸声<i></i></button>
 <button data-sound="pencil">铅笔声<i></i></button>
 <label>音量<input type="range" min="0" max="100" aria-label="音量"></label>
 <output aria-live="polite"></output></div>`
 document.body.append(dock)
 const toggle=dock.firstElementChild,panel=dock.lastElementChild
 const buttons=panel.querySelectorAll('button'),volume=panel.querySelector('input')
 const key='sketch-sound-v1',prefs={rain:false,paper:false,pencil:false,volume:35}
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved)for(const k of Object.keys(prefs)){
  if(typeof saved[k]===typeof prefs[k])prefs[k]=saved[k]
 }}catch{}
 volume.value=prefs.volume
 let ctx,master,noise,rain,last=0
 function update(){
  for(const b of buttons)b.setAttribute('aria-pressed',String(prefs[b.dataset.sound]))
  toggle.classList.toggle('playing',!!(ctx?.state==='running'&&prefs.volume&&[...buttons].some(b=>prefs[b.dataset.sound])))
  panel.querySelector('output').value=ctx?.state!=='running'&&[...buttons].some(b=>prefs[b.dataset.sound])?'轻触页面启用已选声音':''
  try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
 }
 function source(type,hz){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  src.buffer=noise
  filter.type=type
  filter.frequency.value=hz
  src.connect(filter).connect(gain).connect(master)
  return {src,gain:gain.gain}
 }
 function start(){
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext
   if(!Audio){panel.querySelector('output').value='当前浏览器不支持环境音';return}
   ctx=new Audio()
   master=ctx.createGain()
   master.connect(ctx.destination)
   master.gain.value=prefs.volume/100
   noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
   const samples=noise.getChannelData(0)
   for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
   // A few soft, irregular taps over the filtered wash.
   for(let i=0;i<92;i++){
    const start=Math.floor(Math.random()*samples.length),hz=900+Math.random()*2300
    for(let n=0;n<ctx.sampleRate*.04&&start+n<samples.length;n++){
     const t=n/ctx.sampleRate
     samples[start+n]+=.32*Math.sin(t*hz*2*Math.PI)*Math.exp(-105*t)
    }
   }
   ctx.onstatechange=update
  }
  if(ctx.state==='suspended'&&!document.hidden)ctx.resume().catch(()=>{})
  if(prefs.rain&&!rain){
   rain=source('lowpass',2700)
   rain.gain.value=0
   rain.gain.setTargetAtTime(.22,ctx.currentTime,.24)
   rain.src.loop=true
   rain.src.start()
  }else if(!prefs.rain&&rain){
   rain.gain.setTargetAtTime(0,ctx.currentTime,.04)
   rain.src.stop(ctx.currentTime+.22)
   rain=null
  }
 }
 function play(kind){
  if(!prefs[kind]||document.hidden)return
  if(!ctx)start()
  if(!ctx)return
  const now=ctx.currentTime
  if(kind==='pencil'&&now-last<.095)return
  last=now
  const paper=kind==='paper'
  for(let i=0;i<(paper?3:1);i++){
   const {src,gain}=source('bandpass',paper?850+800*i:2700+Math.random()*1300)
   const t=now+i*.047,d=paper ? .19 : .065+Math.random()*.06
   gain.setValueAtTime(0,t)
   gain.linearRampToValueAtTime(paper ? .34 : .17,t+d*.22)
   gain.exponentialRampToValueAtTime(.0001,t+d)
   src.start(t,Math.random()*3,d)
  }
 }
 function restore(){
  if(prefs.rain||prefs.paper||prefs.pencil)start()
 }
 function open(value){
  panel.hidden=!value
  toggle.setAttribute('aria-expanded',String(value))
 }
 toggle.onclick=()=>open(panel.hidden)
 document.addEventListener('pointerdown',e=>{
  if(!dock.contains(e.target))open(false)
  if(ctx?.state!=='running')restore()
 },true)
 document.addEventListener('keydown',e=>{
  if(ctx?.state!=='running')restore()
  if(e.key==='Escape'&&!panel.hidden){open(false);toggle.focus()}
 })
 for(const b of buttons)b.onclick=()=>{
  const k=b.dataset.sound
  prefs[k]=!prefs[k]
  update();start()
  if(k!=='rain')play(k)
 }
 volume.oninput=()=>{
  prefs.volume=Number(volume.value)
  if(master){
   const now=ctx.currentTime
   master.gain.cancelScheduledValues(now)
   master.gain.setValueAtTime(master.gain.value,now)
   master.gain.linearRampToValueAtTime(prefs.volume/100,now+.025)
  }
  update()
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('a[href],.photo,.prev,.next,.project-cover,#compose,#save-note'))play('paper')
 },true)
 document.addEventListener('input',e=>{if(e.target.matches('textarea,input[type=search],#sheet input'))play('pencil')})
 document.addEventListener('sketch-stroke',()=>play('pencil'))
 document.addEventListener('visibilitychange',()=>{if(document.hidden)ctx?.suspend();else if(ctx)restore()})
 window.addEventListener('pagehide',()=>ctx?.suspend())
 window.addEventListener('pageshow',()=>{
  if(ctx||prefs.rain||prefs.paper)restore()
  if(prefs.paper&&document.referrer&&new URL(document.referrer).origin===location.origin)play('paper')
 })
 update()
})()
