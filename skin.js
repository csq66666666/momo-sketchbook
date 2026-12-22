;(()=>{
 const html=document.documentElement,control=document.querySelector('#skin-switch')
 if(!control)return
 const urlSkin=new URLSearchParams(location.search).get('skin')
 if(urlSkin==='gemini'||urlSkin==='liquid'||urlSkin==='ink'){
  if(urlSkin==='ink')delete html.dataset.skin
  else html.dataset.skin=urlSkin
  try{localStorage.setItem('csq-skin',urlSkin)}catch{}
 }
 const currentSkin=()=>html.dataset.skin==='gemini'?'gemini':html.dataset.skin==='liquid'?'liquid':'ink'
 const isGlass=()=>html.dataset.skin==='liquid'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const room=document.createElement('main')
 room.id='light-room'
 room.className='index'
 room.innerHTML=`<section class="hero"><div class="intro"><div class="liquid-id">
 <div class="studio-mark"><i></i>CSQ666　 /　 LIGHT STUDIES</div>
 <h1 aria-live="polite">海边的光</h1>
 <div class="frame-line">日落前，海风把光吹成了淡紫色。</div>
</div>
<div class="actions"></div></div><div class="showreel" role="region" aria-label="光影作品轮播">
 <div class="haze" aria-hidden="true"></div>
 <a class="frame-picture" href="media.html#photo-seaside" aria-label="查看海边的光"><img alt="海边的光"></a>
 <div class="optical-dock"></div>
 <div class="frame-bar">
  <a class="frame-meta" href="media.html#photo-seaside" aria-live="polite"><span>01　/　04</span><strong>海边的光 ↗</strong></a>
  <button aria-label="上一幅"><svg viewBox="0 0 24 24"><path d="m14 5-7 7 7 7"/></svg></button>
  <button aria-label="下一幅"><svg viewBox="0 0 24 24"><path d="m10 5 7 7-7 7"/></svg></button>
 </div>
</div>
</section><div class="room-ui"></div>`
 document.querySelector('main').after(room)

 // Dedicated Gemini Liquid Glass root & independent switch button
 const geminiRoot=document.createElement('main')
 geminiRoot.id='gemini-root'
 room.after(geminiRoot)

 const picker=document.createElement('div')
 picker.id='skin-picker'
 picker.setAttribute('role','group')
 picker.setAttribute('aria-label','切换网站风格')
 const styles=[
  ['ink','手绘','M14 6l4 4M4 20l5-1L21 7a2.83 2.83 0 0 0-4-4L5 15zM5 15l4 4'],
  ['liquid','光影','M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5'],
  ['gemini','Gemini','M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z']
 ]
 for(const [mode,name,path] of styles){
  const button=document.createElement('button')
  button.type='button'
  button.id={ink:'ink-switch',liquid:'skin-switch',gemini:'gemini-switch'}[mode]
  button.dataset.mode=mode
  button.title=name
  button.setAttribute('aria-label',name)
  button.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg><span>${name}</span>`
  button.onclick=()=>switchToMode(mode,button)
  picker.append(button)
 }
 control.replaceWith(picker)
 const geminiBtn=picker.lastElementChild
 const reel=room.querySelector('.showreel'),actions=room.querySelector('.actions')
 room.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(!link||link.matches(".room-samples"))return
  e.preventDefault()
  if(!exhibit){location.href=slides[shown][1];return}
  room.dispatchEvent(new Event(link.matches('.all-lights')?'cinema':'enlarge'))
 })
 const slides=[
  ['海边的光','auroral.png','photo-seaside','50% 28%','#89b6ec','#ffccdf'],
  ['烟火一瞬','assets/auroral/58.webp','shot-58','50% 36%','#7795e1','#ffa69e'],
  ['赛点','assets/auroral/32.webp','shot-32','50% 50%','#6e99e4','#ddb8fa'],
  ['飞鸟与影','assets/auroral/26.webp','shot-26','50% 55%','#efba84','#f7c2b1']
 ]
 const lines=['日落前，海风把光吹成了淡紫色。','一簇火花，照亮了整条街的夏夜。','球场安静下来，影子还停在边线。','飞鸟越过窗沿，留下斑驳的午后。']
 let current=0,shown=0,exhibit,stage
 function controls(){
  if(exhibit)exhibit.update(shown,reel.querySelector('.frame-picture').getAttribute('href'))
 }
 function frame(index){
  current=(index+slides.length)%slides.length
  const [title,src,hash,position,a,b]=slides[current]
  const picture=reel.querySelector('.frame-picture'),meta=reel.querySelector('.frame-meta')
  const old=picture.querySelector('img')
  if(old.getAttribute('src')===src)return
  const image=new Image()
  image.alt=title;image.style.objectPosition=position
  image.onload=()=>{
   if(slides[current][1]!==src)return
   shown=current
   picture.replaceChildren(image)
   reel.querySelector('.haze').style.backgroundImage='url("'+src+'")'
   document.querySelector('.liquid-id h1').textContent=title
   document.querySelector('.frame-line').textContent=lines[current]
   if(!reduce.matches&&old.hasAttribute('src'))image.animate([{opacity:.28,scale:1.035},{opacity:1,scale:1}],{duration:430,easing:'ease-out'})
   picture.href=meta.href='media.html#'+hash
   picture.setAttribute('aria-label','查看'+title)
   meta.querySelector('strong').textContent=title+' ↗'
   controls()
   if(!reduce.matches&&old.hasAttribute('src'))document.querySelector('.liquid-id').animate([{opacity:.28,translate:'0 12px'}, {opacity:1,translate:'0 0'}],{duration:460,easing:'ease-out'})
   meta.querySelector('span').textContent='0'+(current+1)+'　/　0'+slides.length
   document.body.style.setProperty('--aurora-a',a)
   document.body.style.setProperty('--aurora-b',b)
  }
  image.onerror=()=>{if(slides[current][1]===src)current=shown}
  image.src=src
 }
 if(reel){
  const [prev,next]=reel.querySelectorAll('button')
  prev.onclick=()=>frame(current-1);next.onclick=()=>frame(current+1)
  reel.addEventListener('keydown',e=>{
   if(exhibit||e.target.closest('[role=radiogroup]')||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();frame(current+(e.key==='ArrowLeft'?-1:1))
  })
  let touch
  reel.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
  reel.addEventListener('touchend',e=>{
   if(!touch)return
   const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
   if(Math.abs(dx)>Math.max(44,Math.abs(dy)*1.6)){e.stopPropagation();frame(current+(dx<0?1:-1))}
   touch=null
  })
  stage=document.createElement('div');stage.className='studio-actions';actions.after(stage)
 }

 // Isolate native hand-drawn bare-element CSS while Gemini Glass is active
 const inkHrefPattern=/^(?:style|motion|pages|book|explore|weather|glass|media|wall)\.css(?:\?|$)/
 function setInkStylesDisabled(disabled){
  for(const link of document.querySelectorAll('link[rel="stylesheet"]')){
   const href=link.getAttribute('href')||''
   if(inkHrefPattern.test(href))link.disabled=disabled
  }
 }

 let geminiLoading=null
 function ensureGeminiCss(activeNow){
  let css=document.getElementById('gemini-css')
  if(!css){
   css=document.createElement('link')
   css.id='gemini-css'
   css.rel='stylesheet'
   css.media=activeNow?'all':'not all'
   css.href='vendor/gemini.css?v=5'
   document.head.append(css)
  }else if(activeNow){
   css.media='all'
  }
  return css
 }

 function loadGemini(activeNow=false){
  const css=ensureGeminiCss(activeNow)
  if(!geminiLoading){
   const cssReady=new Promise(resolve=>{
    if(css.sheet)return resolve()
    css.addEventListener('load',resolve,{once:true})
    css.addEventListener('error',resolve,{once:true})
    setTimeout(resolve,450)
   })
   const jsReady=new Promise(resolve=>{
    if(window.geminiGlass)return resolve(window.geminiGlass)
    const s=document.createElement('script')
    s.src='vendor/gemini.js?v=6'
    s.onload=()=>resolve(window.geminiGlass||null)
    s.onerror=()=>resolve(null)
    document.head.append(s)
   })
   geminiLoading=Promise.all([cssReady,jsReady]).then(([,api])=>api)
  }
  return geminiLoading
 }

 function remember(mode){
  try{localStorage.setItem('csq-skin',mode)}catch{}
  const url=new URL(location.href)
  if(url.searchParams.has('skin')){
   url.searchParams.set('skin',mode)
   try{history.replaceState(history.state,'',url)}catch{}
  }
 }
 function unavailable(){
  geminiLoading=null
  remember('ink')
  renderMode('ink')
  geminiBtn.title='Gemini 未能加载，点击重试'
  geminiBtn.focus()
 }
 function renderMode(mode){
  for(const button of picker.children)button.setAttribute('aria-pressed',String(mode===button.dataset.mode))
  picker.style.setProperty('--slot',styles.findIndex(([key])=>mode===key))
  const parent=mode==='gemini'?document.body:document.querySelector('body>header')
  if(picker.parentElement!==parent){
   const focus=picker.contains(document.activeElement)
   parent.append(picker)
   if(focus)picker.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }

  if(mode==='gemini'){
   const cover=document.querySelector('#cover')
   if(cover?.open)cover.close()
   document.body.classList.remove('opening')
   delete room.dataset.view
   exhibit?.dispose();exhibit=null
   html.dataset.skin='gemini'
   const css=ensureGeminiCss(true)
   css.media='all'
   setInkStylesDisabled(true)
   if(window.geminiGlass){
    window.geminiGlass.mount(geminiRoot,(target,btn)=>switchToMode(target,btn))
   }else{
    loadGemini(true).then(api=>{
     if(currentSkin()!=='gemini')return
     if(!api)return unavailable()
     api.mount(geminiRoot,(target,btn)=>switchToMode(target,btn))
    })
   }
   return
  }

  // Leaving Gemini -> restore native ink stylesheets cleanly
  window.geminiGlass?.unmount()
  const gCss=document.getElementById('gemini-css')
  if(gCss)gCss.media='not all'
  setInkStylesDisabled(false)


  const on=mode==='liquid'
  if(on)html.dataset.skin='liquid'
  else delete html.dataset.skin
  if(on){
   if(!document.getElementById('room-css')){const css=document.createElement('link');css.id='room-css';css.rel='stylesheet';css.href='vendor/panels.css?v=2';document.head.append(css)}
   frame(current)
   window.loadSketchWidgets().then(api=>{
    if(!isGlass()||exhibit)return
    if(!api?.mountActions)return
    exhibit=api.mountActions(stage,reel.querySelector('.optical-dock'),frame,slides)
    controls()
   })
  }else{
   delete room.dataset.view
   exhibit?.dispose();exhibit=null
  }
 }

 let switching=false,pending=null
 function releaseSwitch(){
  switching=false
  const request=pending
  pending=null
  if(request)switchToMode(...request)
 }
 function afterWave(){
  // The kit keeps its renderer busy beyond the DOM change.
  const band=document.querySelector('body > [data-sweep-band]')
  if(!band){releaseSwitch();return}
  const observer=new MutationObserver(()=>{if(!band.isConnected)finish()})
  const timeout=setTimeout(finish,6500)
  function finish(){
   clearTimeout(timeout)
   observer.disconnect()
   requestAnimationFrame(releaseSwitch)
  }
  observer.observe(document.body,{childList:true})
 }
 function ripple(button,mode){
  const rect=button.getBoundingClientRect()
  const x=rect.left+rect.width/2,y=rect.top+rect.height/2
  const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
  const color={ink:'#ff945b',liquid:'#b5cdff',gemini:'#74ccff'}[mode]
  const wave=document.createElement('div')
  wave.dataset.waveFallback=''
  Object.assign(wave.style,{position:'fixed',pointerEvents:'none',zIndex:2147483000,
   width:'200px',height:'200px',left:x-100+'px',top:y-100+'px',borderRadius:'50%',
   background:'radial-gradient(circle closest-side,transparent 48%,'+color+'77 84%,#ffffffbd 93%,transparent 100%)'})
  document.body.append(wave)
  wave.animate([{transform:'scale(.1)'},{transform:'scale('+radius/78+')',opacity:0}],
   {duration:750,easing:'cubic-bezier(.2,.6,.3,1)'}).finished.finally(()=>wave.remove())
 }
 async function switchToMode(targetMode,triggerEl=geminiBtn){
  if(switching){pending=[targetMode,triggerEl];return}
  if(currentSkin()===targetMode)return
  switching=true
  if(targetMode==='gemini'){
   geminiBtn.setAttribute('aria-busy','true')
   const ready=await loadGemini(false)
   geminiBtn.removeAttribute('aria-busy')
   if(!ready){
    releaseSwitch()
    geminiLoading=null
    geminiBtn.title='Gemini 未能加载，点击重试'
    return
   }
  }
  let applied=false
  function change(){
   if(applied)return
   applied=true
   remember(targetMode)
   renderMode(targetMode)
   window.scrollTo({top:0,behavior:'instant'})
   afterWave()
  }
  if(!reduce.matches&&document.startViewTransition){
   const useGemini=currentSkin()==='gemini'||targetMode==='gemini'
   const api=await (useGemini?loadGemini(false):window.loadSketchWidgets())
   try{
    if(useGemini?api?.sweepToSkin?.(triggerEl,targetMode,Promise.resolve(),change):api?.sweepTheme?.(triggerEl,targetMode==='liquid',change)){
     setTimeout(change,3600)
     return
    }
   }catch{}
  }

  if(!reduce.matches)ripple(triggerEl,targetMode)
  change()
 }

 for(const type of ['pointerenter','focus']){
  picker.addEventListener(type,()=>window.loadSketchWidgets(),{once:true})
  geminiBtn.addEventListener(type,()=>loadGemini(false),{once:true})
 }

 renderMode(currentSkin())

 function sync(){
  try{
   const saved=localStorage.getItem('csq-skin')
   const next=saved==='gemini'?'gemini':saved==='liquid'?'liquid':'ink'
   if(next!==currentSkin())renderMode(next)
  }catch{}
 }
 addEventListener('pageshow',sync)
 addEventListener('storage',e=>{if(!e.key||e.key==='csq-skin')sync()})
})()
