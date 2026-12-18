// The browser holds the previous document while the real destination paints.
// No iframe preview and no second navigation at the end of the turn.
;(() => {
 const pages=['index.html','works.html','notes.html','media.html','about.html']
 const key='csq.book.arrival'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const single=matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 960px)')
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
 function inkTurn(direction){
  if(!reduce.matches)root.dataset.ink=direction
 }
 if(arrival){
  document.body.classList.add('turn-in')
  // Default to CSS before first paint, including browsers without pagereveal.
  inkTurn(arrival.backwards?'back':'forward')
 }

 // A second plane is needed only for the rotating half of a desktop spread.
 function makeLeaf(){
  const leaf=document.createElement('div')
  leaf.className='turn-leaf'
  leaf.inert=true
  leaf.setAttribute('aria-hidden','true')
  const layers=[]
  const copy=document.createElement('div')
  copy.className='print-copy'
  copy.style.width=document.documentElement.clientWidth+'px'
  copy.style.top=-scrollY+'px'
  for(const node of document.querySelectorAll('body > header,body > main,body > footer')){
   const clone=node.cloneNode(true)
   const originals=node.querySelectorAll('canvas')
   clone.querySelectorAll('canvas').forEach((canvas,i)=>{
    layers.push([originals[i],canvas,canvas.getContext('2d')])
   })
   // The film poster is enough on a turning page.
   clone.querySelectorAll('video').forEach(video=>video.removeAttribute('src'))
   copy.append(clone)
  }
  leaf.append(copy)
  document.body.append(leaf)
  // Keep the particle text, drawing and pull cord in phase until the leaf lands.
  function sync(){
   if(!leaf.isConnected)return
   for(const [source,canvas,ctx] of layers){
    if(!source.width||!source.height)continue
    if(canvas.width!==source.width)canvas.width=source.width
    if(canvas.height!==source.height)canvas.height=source.height
    ctx.globalCompositeOperation='copy'
    ctx.drawImage(source,0,0)
   }
   if(!outgoing)requestAnimationFrame(sync)
  }
  sync()
 }
 function cleanup(){
  document.querySelector('.turn-leaf')?.remove()
  delete root.dataset.flip
  outgoing=false
  arrival=null
 }
 addEventListener('pageswap',e=>{
  const vt=e.viewTransition
  if(!vt){outgoing=false;return}
  if(!outgoing||reduce.matches){vt.skipTransition();return}
  if(!single.matches)makeLeaf()
  vt.finished.finally(cleanup)
 })
 addEventListener('pagereveal',e=>{
  const vt=e.viewTransition
  if(!vt)return
  if(!arrival||reduce.matches||!document.getElementById('book-ready')){vt.skipTransition();return}
  const direction=arrival.backwards?'back':'forward'
  const mode=single.matches?'single':'spread'
  delete root.dataset.ink
  root.dataset.flip=mode+(arrival.backwards?'-back':'')
  if(!single.matches)makeLeaf()
  // A browser can cancel the transition even after both pages opted in.
  vt.ready.catch(()=>inkTurn(direction))
  vt.finished.finally(cleanup)
 })
 addEventListener('pageshow',e=>{if(e.persisted){cleanup();delete root.dataset.ink}})

 function openBook(dest,backwards){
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
  if(!single.matches||chapter<0||outgoing||e.touches.length!==1||
     document.querySelector('dialog[open]')||window.visualViewport?.scale>1||
     e.target.closest('button:not(.photo),header a,input,textarea,select,video,dialog,pre,.compare,[contenteditable]'))return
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
  else openBook(dest,dx>0)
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
  openBook(dest,index<current)
 })
})()
