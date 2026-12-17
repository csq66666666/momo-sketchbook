// Two halves of a paper turn meet on the same frame across HTML documents.
;(() => {
 const pages = ['index.html','works.html','notes.html','media.html','about.html']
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
 function show(direction, entering){
  clearSheet()
  const panel = document.createElement('div')
  panel.className = 'paper-turn '+(entering?'reveal':'cover-page')+(direction<0?' reverse':'')
  panel.setAttribute('aria-hidden','true')
  panel.innerHTML = `<div class="turn-sheet">
    <svg viewBox="0 0 380 145">
     <path stroke-dasharray="6 9" d="M364 119C290 138 226 72 264 51C300 34 300 108 235 108Q171 110 135 73"/>
     <g stroke-width="3.6" stroke-linejoin="round">
      <path fill="var(--leaf)" d="M145 22L25 42L119 112Z"/>
      <path fill="var(--edge)" d="M25 42L145 22L95 67Z"/>
      <path fill="var(--edge)" d="M25 42L95 67L111 92L118 73Z"/>
      <path d="M18 23l-8 -9m23 4L31 5m-7 63L9 74"/>
     </g>
     <path fill="var(--edge)" d="M183 21q1 14 14 15q-13 2-14 16q-2-14-14-16q12-1 14-15Z"/>
    </svg>
   </div>`
  document.body.style.setProperty('--reading',direction<0?'-1':'1')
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
   const panel = show(data.direction,true)
   panel.firstElementChild.addEventListener('animationend',e=>{
    if(e.target===panel.firstElementChild && sheet===panel)clearSheet()
   })
   timer = setTimeout(clearSheet,600)
  }
 }catch{}

 document.addEventListener('click',e=>{
  if(e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || reduce.matches)return
  const link=e.target.closest('a[href]')
  if(!link || !(link instanceof HTMLAnchorElement) || link.target || link.hasAttribute('download'))return
  const dest = new URL(link.href)
  const index = pages.indexOf(dest.pathname.split('/').pop())
  if(index<0 || dest.hash || dest.pathname===location.pathname || dest.protocol!==location.protocol || new URL('.',dest).href!==new URL('.',location.href).href)return
  const current = [...document.querySelectorAll('nav a')].findIndex(a=>a.hasAttribute('aria-current'))
  const direction=index>current?1:-1
  try{
   sessionStorage.setItem(key,JSON.stringify({url:dest.href,direction,time:Date.now()}))
  }catch{return}
  e.preventDefault()
  const panel=show(direction,false)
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
  timer=setTimeout(go,390)
 })
 window.addEventListener('pagehide',clearSheet)
 window.addEventListener('pageshow',e=>{if(e.persisted)clearSheet()})
})()
