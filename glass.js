;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const groups='.filters,.catalog-tabs,.garden-tabs,.guide-choices,#sky-settings fieldset'
 const bindings=new Map()
 let loading
 function widgets(){
  if(!loading)loading=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='vendor/widgets.js'
   script.onload=()=>resolve(window.sketchWidgets)
   script.onerror=()=>resolve(null)
   const load=()=>setTimeout(()=>document.head.append(script),0)
   if(document.readyState==='complete')load()
   else window.addEventListener('load',load,{once:true})
  })
  return loading
 }
 const panel=document.querySelector('#desk-panel')
 if(panel){
  const watch=new MutationObserver(()=>{
   if(!panel.hidden){
    watch.disconnect()
    widgets().then(api=>api?.mountSound(panel))
   }
  })
  watch.observe(panel,{attributes:true,attributeFilter:['hidden']})
  panel.insertAdjacentHTML('beforeend','<a class="sample-link" href="glass-book.html">玻璃样本册 <span>56 ↗</span></a>')
 }
 function attach(host){
  const buttons=Array.from(host.querySelectorAll('button[aria-pressed]'))
  if(!buttons.length)return
  host.classList.add('lens-track')
  const thumb=document.createElement('i')
  thumb.className='lens-thumb';thumb.setAttribute('aria-hidden','true')
  host.append(thumb)
  let drag,disposed=false,original
  const rect=b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2,b.offsetWidth,b.offsetHeight]
  function selected(){return buttons.find(b=>b.getAttribute('aria-pressed')==='true')}
  function place(el=selected()){
   if(!el||!el.offsetWidth)return
   const [x,y,w,h]=rect(el)
   thumb.style.cssText='width:'+w+'px;height:'+h+'px;transform:translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0)'
   original?.sync()
  }
  const resize=new ResizeObserver(()=>place())
  resize.observe(host)
  const change=new MutationObserver(()=>place())
  for(const b of buttons){
   resize.observe(b)
   change.observe(b,{attributes:true,attributeFilter:['aria-pressed']})
  }
  const themeChange=new MutationObserver(()=>place())
  themeChange.observe(document.body,{attributes:true,attributeFilter:['data-period']})
  function nearest(e){
   let best=null,min=Infinity
   for(const b of buttons){
    const r=b.getBoundingClientRect()
    const d=Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)
    if(d<min){best=b;min=d}
   }
   return best
  }
  // Native click and keyboard activation remain in the original filter handlers.
  host.addEventListener('pointerdown',e=>{
   if(original||e.button!==0||!e.isPrimary||!e.target.closest('button'))return
   drag={x:e.clientX,id:e.pointerId,active:false}
   place(e.target.closest('button'))
  })
  host.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return
   if(!drag.active&&Math.abs(e.clientX-drag.x)>7){
    drag.active=true;host.setPointerCapture(e.pointerId)
   }
   if(drag.active)place(nearest(e))
  })
  function finish(e){
   if(drag?.id!==e.pointerId)return
   const choose=drag.active&&e.type==='pointerup'
   drag=null
   if(choose)nearest(e)?.click()
   place()
  }
  host.addEventListener('pointerup',finish)
  host.addEventListener('pointercancel',finish)
  host.addEventListener('lostpointercapture',finish)
  host.addEventListener('pointerleave',e=>{if(!drag?.active)finish(e)})
  host.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   const i=buttons.indexOf(e.target)
   const next=buttons[(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length]
   next.focus({preventScroll:true});next.click()
  })
  place()
  function mode(){
   // The native track already handles dragging, selection and keyboard input.
   if(host.closest('#sky-settings'))return
   if(reduced.matches){
    original?.dispose();original=null;place()
   }else widgets().then(api=>{
    if(api&&!disposed&&!reduced.matches&&!original)original=api.mountLens(host,buttons)
   })
  }
  mode();reduced.addEventListener('change',mode)
  bindings.set(host,()=>{
   disposed=true;resize.disconnect();change.disconnect();themeChange.disconnect()
   reduced.removeEventListener('change',mode)
   original?.dispose()
  })
 }
 function scan(){
  for(const [host,dispose] of bindings)if(!host.isConnected){dispose();bindings.delete(host)}
  for(const host of document.querySelectorAll(groups))if(!bindings.has(host))attach(host)
 }
 scan()
 // The site reuses its article dialog for the cat, lamp and search.
 const article=document.querySelector('dialog article')
 if(article)new MutationObserver(()=>{
  scan()
  const input=article.querySelector('#quick input:not(.liquid-input)')
  if(input)clearable(input)
 }).observe(article,{childList:true})
 const volume=document.querySelector('#desk-panel input[type=range]')
 if(volume){
  const update=()=>volume.style.setProperty('--level',volume.value+'%')
  update();volume.addEventListener('input',update)
 }
 // Keep the existing input and filtering logic. Only the clear affordance changes.
 function clearable(input){
  const clear=document.createElement('button')
  clear.className='drop-clear';clear.type='button';clear.textContent='×'
  clear.setAttribute('aria-label','清空搜索')
  const sync=()=>{clear.hidden=!input.value}
  clear.onclick=e=>{
   e.preventDefault();input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));input.focus()
  }
  input.after(clear);input.classList.add('liquid-input')
  input.addEventListener('input',sync)
  input.addEventListener('search',sync)
  input.addEventListener('keyup',sync)
  sync()
 }
 for(const input of document.querySelectorAll('.catalog-field input,.note-find input'))clearable(input)
 const quick=document.querySelector('dialog:has(article)')
 quick?.addEventListener('input',e=>{
  if(!e.target.matches('#quick input')||reduced.matches)return
  const list=quick.querySelector('#quick-list')
  list.animate([{opacity:.68,translate:'0 -4px'},{opacity:1,translate:'0 0'}],{duration:175})
 })
})()
