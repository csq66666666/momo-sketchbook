// The front cover is optional. Page content remains available if this file fails.
;(() => {
 const cover = document.querySelector('#cover')
 const replay = document.querySelector('#replay')
 const reduce = matchMedia('(prefers-reduced-motion: reduce)')
 const progress = cover.querySelector('progress')
 const label = cover.querySelector('output')
 const skip = cover.querySelector('button')
 const sessionKey = 'csq-cover-seen'
 let run = 0
 function finish(){
  if(!cover.open)return
  run++
  cover.close()
  document.body.classList.remove('opening')
  try{ sessionStorage.setItem(sessionKey,'1') }catch{}
  window.dispatchEvent(new Event('coverready'))
 }
 function openCover(){
  if(cover.open || reduce.matches || !cover.showModal)return
  const id=++run
  document.body.classList.add('opening')
  cover.showModal()
  const begin=performance.now()
  let completed=0
  const assets=[
   ...Array.from(document.querySelectorAll('img:not([loading=lazy])'),image=>image.decode()),
   ...['700 35px signature','700 40px pen','800 64px particle-ink','40px ink'].map(font=>document.fonts.load(font))
  ]
  function update(value){
   progress.value=value
   label.value=value+'%'
   cover.style.setProperty('--done',value+'%')
  }
  update(0)
  // Smooth the displayed value, never advance beyond settled resources.
  function tick(now){
   if(id!==run)return
   const age=now-begin
   const done=Math.floor(completed/assets.length*100)
   update(Math.min(done,Math.floor(100*Math.min(1,age/920))))
   if(age>4200 || (completed===assets.length && age>1110)){
    cover.classList.add('unfold')
    setTimeout(()=>{ if(id===run)finish() },310)
   }else requestAnimationFrame(tick)
  }
  cover.classList.remove('unfold')
  for(const asset of assets)Promise.resolve(asset).then(()=>completed++,()=>completed++)
  requestAnimationFrame(tick)
 }
 skip.onclick=finish
 cover.oncancel=e=>{e.preventDefault();finish()}
 replay.onclick=openCover
 reduce.addEventListener('change',finish)
 window.addEventListener('pagehide',finish)
 let seen=false
 try{ seen=sessionStorage.getItem(sessionKey)==='1' }catch{}
 if(!seen&&!location.hash&&!document.body.classList.contains('turn-in'))openCover()
})()
