// Search the published entries locally, even when opened from file://.
;(() => {
 const finder=document.querySelector('.note-find')
 if(finder){
  const field=finder.querySelector('input')
  const status=finder.querySelector('output')
  const normalize=value=>value.normalize('NFKC').toLowerCase().trim()
  const entries=Array.from(document.querySelectorAll('.list a[data-text]'),link=>({
   link,text:normalize(link.textContent+' '+link.dataset.text)
  }))
  function filter(){
   const words=normalize(field.value).split(/\s+/)
   let count=0
   for(const {link,text} of entries){
    link.hidden=!words.every(word=>text.includes(word))
    if(!link.hidden)count++
   }
   status.textContent=count?count+' 篇':'没找到，换个词试试'
   window.dispatchEvent(new Event('notesfilter'))
  }
  finder.hidden=false
  field.addEventListener('input',filter)
  window.addEventListener('pageshow',filter)
  filter()
  return
 }
 const prose=document.querySelector('.prose')
 if(!prose)return
 const line=document.createElement('div')
 line.className='reading-progress'
 line.setAttribute('aria-hidden','true')
 document.body.append(line)
 let scheduled=false
 function measure(){
  scheduled=false
  const rect=prose.getBoundingClientRect()
  const travel=rect.height-innerHeight
  line.hidden=travel<100
  if(!line.hidden){
   const progress=Math.max(0,Math.min(1,-rect.top/travel))
   line.style.transform='scaleX('+progress+')'
  }
 }
 function schedule(){
  if(!scheduled)requestAnimationFrame(measure)
  scheduled=true
 }
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 addEventListener('pageshow',schedule)
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(prose)
 measure()
})()

// Interactive article pictures: hover tilt, drag to re-pin on the canvas,
// click/tap to open a lightbox with prev/next, swipe and click-to-zoom.
;(() => {
 const prose=document.querySelector('.prose')
 if(!prose)return
 const imgs=Array.from(prose.querySelectorAll('img'))
 if(!imgs.length)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const canDrag=matchMedia('(min-width: 761px) and (pointer: fine)')
 let suppressClickUntil=0

 // Lightbox
 const box=document.createElement('div')
 box.className='img-lightbox'
 box.hidden=true
 box.setAttribute('role','dialog')
 box.setAttribute('aria-modal','true')
 box.setAttribute('aria-label','图片放大查看')
 box.innerHTML='<span class="lb-count"></span><figure><img alt=""><figcaption></figcaption></figure>'
  +'<button class="lb-close" aria-label="关闭">×</button>'
  +'<button class="lb-prev" aria-label="上一张">‹</button>'
  +'<button class="lb-next" aria-label="下一张">›</button>'
 document.body.append(box)
 const big=box.querySelector('figure img')
 const caption=box.querySelector('figcaption')
 const count=box.querySelector('.lb-count')
 const prevBtn=box.querySelector('.lb-prev')
 const nextBtn=box.querySelector('.lb-next')
 let index=0,lastFocus=null
 function show(i){
  index=(i+imgs.length)%imgs.length
  const img=imgs[index]
  big.src=img.currentSrc||img.src
  big.alt=img.alt||''
  big.classList.remove('zoomed')
  caption.textContent=img.alt||''
  count.textContent=(index+1)+' / '+imgs.length
  prevBtn.hidden=nextBtn.hidden=imgs.length<2
 }
 function open(i){
  lastFocus=document.activeElement
  show(i)
  box.hidden=false
  requestAnimationFrame(()=>box.classList.add('open'))
  document.body.style.overflow='hidden'
  box.querySelector('.lb-close').focus()
 }
 function close(){
  box.classList.remove('open')
  document.body.style.overflow=''
  setTimeout(()=>{box.hidden=true},reduced.matches?0:240)
  if(lastFocus&&lastFocus.focus)lastFocus.focus()
 }
 box.querySelector('.lb-close').addEventListener('click',close)
 prevBtn.addEventListener('click',e=>{e.stopPropagation();show(index-1)})
 nextBtn.addEventListener('click',e=>{e.stopPropagation();show(index+1)})
 box.addEventListener('click',e=>{if(e.target===box)close()})
 big.addEventListener('click',e=>{
  e.stopPropagation()
  big.classList.toggle('zoomed')
 })
 big.addEventListener('mousemove',e=>{
  if(!big.classList.contains('zoomed'))return
  const r=big.getBoundingClientRect()
  big.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'
 })
 addEventListener('keydown',e=>{
  if(box.hidden)return
  if(e.key==='Escape')close()
  else if(e.key==='ArrowLeft')show(index-1)
  else if(e.key==='ArrowRight')show(index+1)
 })
 let touchX=null
 box.addEventListener('touchstart',e=>{e.stopPropagation();touchX=e.touches[0].clientX},{passive:true})
 box.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true})
 box.addEventListener('touchend',e=>{
  e.stopPropagation()
  if(touchX===null||big.classList.contains('zoomed'))return
  const dx=e.changedTouches[0].clientX-touchX
  if(Math.abs(dx)>48)show(index+(dx<0?1:-1))
  touchX=null
 },{passive:true})

 imgs.forEach((img,i)=>{
  img.dataset.zoomable=''
  img.tabIndex=0
  img.setAttribute('role','button')
  img.setAttribute('aria-label','放大图片：'+(img.alt||'随笔配图'))
  img.addEventListener('click',()=>{
   if(Date.now()<suppressClickUntil)return
   // Desktop canvas pins: wait a beat so double-click-to-reset wins.
   if(canDrag.matches&&img.closest('.pin-image')){
    clearTimeout(img._openTimer)
    img._openTimer=setTimeout(()=>{if(Date.now()>=suppressClickUntil)open(i)},280)
   }else open(i)
  })
  img.addEventListener('keydown',e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}
  })
 })

 // Canvas pins: hover tilt + drag to re-pin (desktop), double-click resets.
 prose.querySelectorAll('.pin-image').forEach(pin=>{
  const img=pin.querySelector('img')
  if(!img)return
  pin.title='拖动换位置，双击复位，单击放大'
  pin.addEventListener('pointermove',e=>{
   if(reduced.matches||e.pointerType!=='mouse'||pin.classList.contains('is-dragging'))return
   const r=pin.getBoundingClientRect()
   const x=(e.clientX-r.left)/r.width-.5
   const y=(e.clientY-r.top)/r.height-.5
   img.style.transform='rotateX('+(-y*8).toFixed(2)+'deg) rotateY('+(x*10).toFixed(2)+'deg) scale(1.035)'
  })
  pin.addEventListener('pointerleave',()=>{img.style.transform=''})
  // Pointer capture during drag retargets the click to the pin itself.
  pin.addEventListener('click',e=>{
   if(e.target!==pin||Date.now()<suppressClickUntil)return
   clearTimeout(img._openTimer)
   img._openTimer=setTimeout(()=>{if(Date.now()>=suppressClickUntil)open(imgs.indexOf(img))},280)
  })
  pin.addEventListener('dblclick',e=>{
   e.preventDefault()
   clearTimeout(img._openTimer)
   pin.style.left='';pin.style.top='';pin.style.zIndex=''
   suppressClickUntil=Date.now()+350
  })
  pin.addEventListener('pointerdown',e=>{
   if(!canDrag.matches||e.button!==0)return
   const canvas=pin.closest('.layout-canvas')
   if(!canvas)return
   const startX=e.clientX,startY=e.clientY
   const pinRect=pin.getBoundingClientRect()
   const canvasRect=canvas.getBoundingClientRect()
   const originLeft=pinRect.left-canvasRect.left
   const originTop=pinRect.top-canvasRect.top
   let dragging=false
   pin.setPointerCapture(e.pointerId)
   function move(ev){
    const dx=ev.clientX-startX,dy=ev.clientY-startY
    if(!dragging&&Math.hypot(dx,dy)<7)return
    dragging=true
    pin.classList.add('is-dragging')
    img.style.transform='rotate(0deg) scale(1.03)'
    const maxLeft=canvasRect.width-90
    const maxTop=canvasRect.height-70
    pin.style.left=Math.max(-60,Math.min(maxLeft,originLeft+dx))+'px'
    pin.style.top=Math.max(-40,Math.min(maxTop,originTop+dy))+'px'
   }
   function up(){
    pin.removeEventListener('pointermove',move)
    pin.removeEventListener('pointerup',up)
    pin.removeEventListener('pointercancel',up)
    if(dragging){
     pin.classList.remove('is-dragging')
     img.style.transform=''
     suppressClickUntil=Date.now()+350
    }
   }
   pin.addEventListener('pointermove',move)
   pin.addEventListener('pointerup',up)
   pin.addEventListener('pointercancel',up)
  })
 })
})()
