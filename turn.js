// Two halves of a paper turn meet on the same frame across HTML documents.
;(() => {
 const pages = ['index.html','works.html','notes.html','media.html','about.html']
 const labels = ['首页','作品','随笔','影像','关于我']
 const key = 'csq.paper-turn'
 const reduce = matchMedia('(prefers-reduced-motion: reduce)')
 const here = location.pathname.split('/').pop() || pages[0]
 let sheet, timer, leaving = false
 function clearSheet(){
  clearTimeout(timer)
  sheet?.remove()
  leaving = false
  document.body.classList.remove('turn-out')
 }
 function show(index, direction, entering){
  clearSheet()
  const panel = document.createElement('div')
  panel.className = 'paper-turn '+(entering?'reveal':'cover-page')+(direction<0?' reverse':'')
  panel.setAttribute('aria-hidden','true')
  panel.innerHTML = `<div class="turn-sheet">
    <div class="binding"></div>
    <div class="turn-stamp">
     <div class="turn-number">0${index+1} <i></i> 0${pages.length}</div>
     <div class="turn-title"><img width="60" height="60" src="flower.svg" alt="">${labels[index]}</div>
     <svg viewBox="0 0 240 30"><path pathLength="1" d="M5 20Q93 1 234 10Q131 10 47 24"/></svg>
    </div>
   </div>`
  sheet = panel
  document.body.classList.add(entering?'turn-in':'turn-out')
  document.body.append(panel)
  return panel
 }
 // Consume a one-use handoff before the first paint, including on file://.
 try{
  const data = JSON.parse(sessionStorage.getItem(key))
  sessionStorage.removeItem(key)
  const index = pages.indexOf(here)
  if(data && data.url === location.href && index>=0 && Date.now()-data.time<6000 && !reduce.matches){
   const panel = show(index,data.direction,true)
   panel.firstElementChild.addEventListener('animationend',e=>{
    if(e.target===panel.firstElementChild && sheet===panel)clearSheet()
   })
   timer = setTimeout(clearSheet,900)
  }
 }catch{}

 document.addEventListener('click',e=>{
  if(e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || reduce.matches)return
  const link=e.target.closest('a[href]')
  if(!link || link.target || link.hasAttribute('download'))return
  const dest = new URL(link.href)
  const index = pages.indexOf(dest.pathname.split('/').pop())
  if(index<0 || dest.hash || dest.pathname===location.pathname || dest.protocol!==location.protocol || new URL('.',dest).href!==new URL('.',location.href).href)return
  const current = [...document.querySelectorAll('nav a')].findIndex(a=>a.hasAttribute('aria-current'))
  const direction=index>current?1:-1
  try{
   sessionStorage.setItem(key,JSON.stringify({url:dest.href,direction,time:Date.now()}))
  }catch{return}
  e.preventDefault()
  const panel=show(index,direction,false)
  leaving=true
  function go(){
   if(sheet!==panel || !leaving)return
   leaving=false
   clearTimeout(timer)
   timer=setTimeout(clearSheet,3800)
   location.assign(dest.href)
  }
  panel.firstElementChild.addEventListener('animationend',e=>{
   if(e.target===panel.firstElementChild)go()
  })
  timer=setTimeout(go,490)
 })
 window.addEventListener('pagehide',clearSheet)
 window.addEventListener('pageshow',e=>{if(e.persisted)clearSheet()})
})()
