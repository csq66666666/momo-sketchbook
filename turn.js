// The two faces share a hinge. Each preview is clipped to its half of the spread.
;(() => {
 const pages=['index.html','works.html','notes.html','media.html','about.html']
 const key='csq.book.arrival'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const single=matchMedia('(max-width: 760px), (pointer: coarse) and (max-width: 960px)')
 const preview=window!==top && window.name==='sketchbook-preview'
 if(preview){
  document.documentElement.style.overflow='hidden'
  document.body.classList.add('turn-in','book-preview')
  addEventListener('load',async()=>{
   await document.fonts.ready
   requestAnimationFrame(()=>parent.postMessage('sketchbook-painted','*'))
  })
  return
 }
 try{
  const data=JSON.parse(sessionStorage.getItem(key))
  sessionStorage.removeItem(key)
  if(data?.url===location.href && Date.now()-data.time<8000)
   document.body.classList.add('turn-in')
 }catch{return}

 let book,timeout
 function reset(){
  clearTimeout(timeout)
  book?.cleanup()
  book?.remove()
  book=null
 }
 addEventListener('pagehide',reset)
 addEventListener('pageshow',e=>{if(e.persisted)reset()})

 function snapshot(){
  const copy=document.createElement('div')
  copy.className='print-copy'
  copy.style.width=document.documentElement.clientWidth+'px'
  copy.style.top=-scrollY+'px'
  for(const node of document.querySelectorAll('body > header,body > main,body > footer')){
   const clone=node.cloneNode(true)
   const originals=node.querySelectorAll('canvas')
   clone.querySelectorAll('canvas').forEach((canvas,i)=>{
    if(canvas.width && canvas.height)canvas.getContext('2d').drawImage(originals[i],0,0)
   })
   copy.append(clone)
  }
  return copy
 }

 function openBook(dest,backwards){
  const spread=document.createElement('div')
  book=spread
  spread.className='book-stage'+(backwards?' previous':'')
  const mobile=single.matches
  spread.classList.toggle('single',mobile)
  spread.inert=true
  spread.setAttribute('aria-hidden','true')
  spread.innerHTML=`<div class="book-under"></div>
    <div class="book-cast"></div><div class="book-spine"></div>
    <div class="book-leaf"><div class="book-front"></div><div class="book-back"></div></div>`
  const leaf=spread.querySelector('.book-leaf')
  const pending=new Set()
  let navigating=false
  function go(){
   if(book!==spread || navigating)return
   navigating=true
   clearTimeout(timeout)
   if(spread.classList.contains('flipping')){
    try{sessionStorage.setItem(key,JSON.stringify({url:dest.href,time:Date.now()}))}catch{}
   }
   timeout=setTimeout(reset,4000)
   location.assign(dest.href)
  }
  timeout=setTimeout(go,mobile?650:1100)
  function painted(e){
   if(e.data!=='sketchbook-painted'||!pending.delete(e.source)||pending.size)return
   window.removeEventListener('message',painted)
   if(book!==spread||navigating)return
   clearTimeout(timeout)
   spread.querySelector('.book-front').append(snapshot())
   spread.classList.add('flipping')
   leaf.addEventListener('animationend',e=>{
    if(e.target===leaf)go()
   })
   timeout=setTimeout(go,1000)
  }
  addEventListener('message',painted)
  spread.cleanup=()=>removeEventListener('message',painted)
  document.body.append(spread)
  for(const face of spread.querySelectorAll(mobile?'.book-under':'.book-under,.book-back')){
   const frame=document.createElement('iframe')
   frame.name='sketchbook-preview'
   frame.tabIndex=-1
   frame.src=dest.href
   face.append(frame)
   pending.add(frame.contentWindow)
  }
 }

 // Ignore OS edge gestures, controls, vertical scroll, pinch zoom and the viewer.
 const chapter=pages.indexOf(location.pathname.split('/').pop()||pages[0])
 let touch
 document.addEventListener('touchstart',e=>{
  touch=null
  if(!single.matches||chapter<0||book||e.touches.length!==1||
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
  if(!start||book||e.touches.length||e.timeStamp-start.time>750||!getSelection()?.isCollapsed)return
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
  const index=pages.indexOf(dest.pathname.split('/').pop())
  if(index<0||dest.hash||dest.pathname===location.pathname||new URL('.',dest).href!==new URL('.',location.href).href)return
  const current=chapter<0?[...document.querySelectorAll('nav a')].findIndex(a=>a.hasAttribute('aria-current')):chapter
  e.preventDefault()
  reset()
  openBook(dest,index<current)
 })
})()
