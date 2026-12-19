;(()=>{
 const html=document.documentElement,control=document.querySelector('#skin-switch')
 const isGlass=()=>html.dataset.skin==='liquid'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const reel=document.querySelector('.showreel'),art=document.querySelector('.art')
 const shelf=document.querySelector('.studio-desk'),discover=document.querySelector('.discover')
 const actions=document.querySelector('.hero .intro .actions')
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
   if(e.target.closest('[role=radiogroup]')||!['ArrowLeft','ArrowRight'].includes(e.key))return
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
 const main=document.querySelector('main')
 const nav=document.querySelector('body>header nav')
 const active=nav?.querySelector('a.active')
 function cap(link=active){
  if(!nav)return
  nav.querySelector('.cap-target')?.classList.remove('cap-target')
  if(!isGlass()||!link){delete nav.dataset.cap;return}
  link.classList.add('cap-target')
  for(const [key,n] of Object.entries({x:link.offsetLeft,y:link.offsetTop,w:link.offsetWidth,h:link.offsetHeight}))
   nav.style.setProperty('--cap-'+key,n+'px')
  nav.dataset.cap=''
 }
 for(const a of nav?.querySelectorAll('a')||[]){
  a.addEventListener('pointerenter',()=>cap(a))
  a.addEventListener('focus',()=>cap(a))
  a.addEventListener('blur',()=>cap())
 }
 nav?.addEventListener('pointerleave',()=>cap())
 if(nav&&window.ResizeObserver)new ResizeObserver(()=>cap()).observe(nav)
 const placement=[['works','#repos','#works'],['about','.tool-grid','.tools'],['media','.album','.media-heading'],['notes','#notes .list','#notes'],['article','.prose','.byline']].find(([,match])=>main.querySelector(match))
 let panel,unmount,styles
 function panels(on){
  if(!placement||!window.CSSScopeRule)return
  const parent=main.querySelector(placement[2])
  if(!on){parent.classList.remove('pending-kit');unmount?.();unmount=null;panel?.remove();panel=null;return}
  if(panel)return
  if(placement[0]==='works'){
   parent.classList.add('pending-kit')
   setTimeout(()=>parent.classList.remove('pending-kit'),1500)
  }
  if(!styles)styles=new Promise(resolve=>{
   const link=document.createElement('link')
   link.rel='stylesheet';link.href='vendor/panels.css'
   link.onload=()=>resolve(true);link.onerror=()=>resolve(false)
   document.head.append(link)
  })
  Promise.all([styles,window.loadSketchWidgets()]).then(([ok,api])=>{
   parent.classList.remove('pending-kit')
   if(!ok||!api?.mountPanel||!isGlass()||panel)return
   const [type,,target]=placement
   panel=document.createElement('div')
   panel.className='liquid-kit kit-'+type
   main.querySelector(target).append(panel)
   unmount=api.mountPanel(panel,main,type)
  })
 }
 function render(on){
  if(on)html.dataset.skin='liquid'
  else delete html.dataset.skin
  control.setAttribute('aria-pressed',String(on))
  control.title=on?'切换为手绘风格':'切换为液态玻璃'
  control.setAttribute('aria-label',control.title)
  control.querySelector('span').textContent=on?'手绘':'玻璃'
  cap()
  panels(on)
  if(!reel)return
  if(on){
   if(art.parentNode!==shelf)shelf.append(art,discover)
   frame(current)
   window.loadSketchWidgets().then(api=>{
    if(!api?.mountActions||!isGlass()||exhibit)return
    exhibit=api.mountActions(stage,reel.querySelector('.optical-dock'),frame)
    controls()
   })
  }else{
   if(art.parentNode===shelf){reel.after(art);shelf.before(discover)}
   exhibit?.dispose();exhibit=null
  }
 }
 let switching=false
 async function switchStyle(){
  if(switching)return
  switching=true
  const on=!isGlass()
  const top=window.scrollY<100?0:window.scrollY
  let applied=false
  function change(){
   if(applied)return
   applied=true
   switching=false
   try{localStorage.setItem('csq-skin',on?'liquid':'ink')}catch{}
   render(on)
   window.scrollTo({top,behavior:'instant'})
  }
  if(!reduce.matches&&document.startViewTransition){
   const api=await Promise.race([window.loadSketchWidgets(),new Promise(resolve=>setTimeout(resolve,160))])
   try{
    if(api?.sweepTheme?.(control,on,change)){
     setTimeout(change,1600)
     return
    }
   }catch{}
  }
  change()
  if(!reduce.matches){
   document.querySelector('main').animate([{opacity:.4,translate:'0 7px'},{opacity:1,translate:'0 0'}],{duration:370,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 }
 for(const type of ['pointerenter','focus'])control.addEventListener(type,()=>window.loadSketchWidgets(),{once:true})
 control.onclick=switchStyle
 render(isGlass())
 function sync(){
  try{
   const on=localStorage.getItem('csq-skin')==='liquid'
   if(on!==isGlass())render(on)
  }catch{}
 }
 addEventListener('pageshow',sync)
 addEventListener('storage',e=>{if(!e.key||e.key==='csq-skin')sync()})
})()
