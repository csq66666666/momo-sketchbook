// Run before the header is parsed so the first visible content is the cover.
;(() => {
 const cover=document.querySelector('#cover')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const progress=cover.querySelector('progress')
 const label=cover.querySelector('output')
 const plane=cover.querySelector('#cover-plane')
 const path=cover.querySelector('#flight-path')
 const trail=cover.querySelector('#trail-reveal path')
 const city=cover.querySelector('#ink-reveal rect')
 const length=path.getTotalLength()
 const sessionKey='csq-cover-seen'
 let run=0,timer
 function finish(){
  if(!cover.open)return
  clearTimeout(timer)
  run++
  cover.close()
  document.body.classList.remove('opening')
  try{sessionStorage.setItem(sessionKey,'1')}catch{}
  window.dispatchEvent(new Event('coverready'))
 }
 function draw(t){
  const point=path.getPointAtLength(t*length)
  const next=path.getPointAtLength(Math.min(length,t*length+4))
  const prev=path.getPointAtLength(Math.max(0,t*length-4))
  const angle=Math.atan2(next.y-prev.y,next.x-prev.x)*180/Math.PI
  plane.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${angle})`)
  trail.setAttribute('stroke-dashoffset',1-t)
  city.setAttribute('width',500*t)
  const value=Math.floor(t*100)
  progress.value=value
  label.value=value+'%'
 }
 function openCover(){
  if(cover.open||reduce.matches||!cover.showModal)return
  const id=++run
  cover.classList.remove('unfold')
  draw(0)
  cover.showModal()
  document.body.classList.add('opening')
  document.querySelector('link[rel="expect"]')?.remove()
  timer=setTimeout(finish,4800)
  const start=performance.now()
  let completed=0,last=start,t=0
  const domReady=new Promise(resolve=>{
   if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',resolve,{once:true})
   else resolve()
  })
  const assets=[
   domReady,
   ...['700 35px signature','700 40px pen','800 64px particle-ink','40px ink'].map(font=>document.fonts.load(font)),
   domReady.then(()=>Promise.allSettled(Array.from(document.querySelectorAll('img:not([loading=lazy])'),img=>img.decode())))
  ]
  for(const asset of assets)asset.then(()=>completed++,()=>completed++)
  function tick(now){
   if(id!==run)return
   // Cap progress by ready resources and limit the speed of the last stretch.
   t=Math.min(completed/assets.length,t+Math.max(0,now-last)/1460)
   last=now
   draw(t)
   if(t===1||now-start>=4200){
    clearTimeout(timer)
    timer=setTimeout(()=>{
     if(id!==run)return
     cover.classList.add('unfold')
     timer=setTimeout(finish,340)
    },160)
   }else requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }
 cover.querySelector('button').onclick=finish
 cover.oncancel=e=>{e.preventDefault();finish()}
 reduce.addEventListener('change',finish)
 window.addEventListener('pagehide',finish)
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelector('#replay').onclick=openCover
 },{once:true})
 let seen=false
 try{seen=sessionStorage.getItem(sessionKey)==='1'}catch{}
 if(!seen&&!location.hash&&!document.body.classList.contains('turn-in'))openCover()
})()
