// Stationery-style navigation and touch gestures.
;(() => {
 const pages=['index.html','works.html','notes.html','media.html','about.html']
 const key='csq.book.arrival'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const swipeEnabled=matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 960px)')
 const root=document.documentElement
 // Treat static filenames and their clean-URL redirects as the same document.
 // Keep the origin, directory and query intact for subfolder deployments.
 function pageURL(input){
  const url=new URL(input)
  url.pathname=url.pathname.replace(/\.html$/,'').replace(/\/index$/,'/')
  return url
 }
 function chapterOf(input){
  const name=pageURL(input).pathname.split('/').pop()||'index'
  return pages.indexOf(name+'.html')
 }
 const here=pageURL(location.href)
 const cleanHost=location.hostname==='csq666.dpdns.org'
 let outgoing=false,arrival
 try{
  const data=JSON.parse(sessionStorage.getItem(key))
  sessionStorage.removeItem(key)
  if(data?.url&&pageURL(data.url).href===here.href && Date.now()-data.time<8000)arrival=data
 }catch{}
 // Privacy settings can block session storage. Only infer a turn from a
 // different chapter in this same directory, never from a direct visit.
 if(!arrival&&document.referrer&&chapterOf(here)>=0){
  const from=pageURL(document.referrer)
  if(new URL('.',from).href===new URL('.',here).href&&chapterOf(from)>=0&&
     chapterOf(from)!==chapterOf(here)&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
   arrival={backwards:chapterOf(from)>chapterOf(here)}
  }
 }
 if(arrival){
  document.body.classList.add('turn-in')
  if(!reduce.matches)root.dataset.ink=arrival.backwards?'back':'forward'
 }
 addEventListener('pageshow',e=>{
  if(e.persisted){
   outgoing=false
   delete root.dataset.ink
  }
 })

 function navigate(dest,backwards){
  try{
   sessionStorage.setItem(key,JSON.stringify({url:dest.href,time:Date.now(),backwards}))
   outgoing=true
  }catch{}
  location.assign(cleanHost?pageURL(dest).href:dest.href)
 }

 // Ignore OS edge gestures, controls, vertical scroll, pinch zoom and the viewer.
 const chapter=chapterOf(here)
 let touch
 document.addEventListener('touchstart',e=>{
  touch=null
  if(root.dataset.skin==="liquid"||!swipeEnabled.matches||chapter<0||outgoing||e.touches.length!==1||
     document.querySelector('dialog[open]')||window.visualViewport?.scale>1||
     e.target.closest('button:not(.photo),.notes .list a,header a,input,textarea,select,video,dialog,pre,.compare,[contenteditable]'))return
  const {clientX:x,clientY:y}=e.touches[0]
  if(x>28&&x<innerWidth-28)touch={x,y,time:e.timeStamp}
 },{passive:true})
 document.addEventListener('touchmove',e=>{
  if(!touch)return
  const point=e.touches[0]
  const dx=Math.abs(point.clientX-touch.x),dy=Math.abs(point.clientY-touch.y)
  if(e.touches.length!==1||(dy>10&&dy>dx))touch=null
 },{passive:true})
 document.addEventListener('touchcancel',()=>{touch=null})
 document.addEventListener('touchend',e=>{
  const start=touch
  touch=null
  if(!start||outgoing||e.touches.length||e.timeStamp-start.time>750||!getSelection()?.isCollapsed)return
  const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y
  if(Math.abs(dx)<Math.max(66,innerWidth*.19,Math.abs(dy)*2))return
  const next=pages[chapter+(dx<0?1:-1)]
  if(!next)return
  if(e.cancelable)e.preventDefault()
  const dest=new URL(next,location.href)
  if(reduce.matches)location.assign(dest.href)
  else navigate(dest,dx>0)
 },{passive:false})

 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||reduce.matches)return
  const link=e.target.closest('a[href]')
  if(!(link instanceof HTMLAnchorElement)||link.target||link.hasAttribute('download'))return
  const dest=new URL(link.href)
  const index=chapterOf(dest)
  if(index<0||dest.hash||pageURL(dest).pathname===here.pathname||new URL('.',dest).href!==new URL('.',location.href).href)return
  const current=chapter<0?[...document.querySelectorAll('nav a')].findIndex(a=>a.hasAttribute('aria-current')):chapter
  e.preventDefault()
  navigate(dest,index<current)
 })
})()
