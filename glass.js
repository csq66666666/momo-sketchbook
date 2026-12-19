;(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const groups='.filters,.catalog-tabs,.garden-tabs,.guide-choices,#sky-settings fieldset'
 const bindings=new Map()
 let loading
 function engine(){
  if(!loading)loading=new Promise(resolve=>{
   const script=document.createElement('script')
   script.src='vendor/glass-engine.js'
   script.onload=()=>{
    try{resolve(window.LiquidGlass.getGlassEngine())}catch{resolve(null)}
   }
   script.onerror=()=>resolve(null)
   // Never extend the document load event for shader compilation.
   const load=()=>{
    if('requestIdleCallback' in window)requestIdleCallback(()=>document.head.append(script),{timeout:900})
    else setTimeout(()=>document.head.append(script),150)
   }
   if(document.readyState==='complete')load()
   else window.addEventListener('load',load,{once:true})
  })
  return loading
 }
 function attach(host){
  const buttons=Array.from(host.querySelectorAll('button[aria-pressed]'))
  if(!buttons.length)return
  host.classList.add('lens-track')
  const thumb=document.createElement('i')
  thumb.className='lens-thumb';thumb.setAttribute('aria-hidden','true')
  host.append(thumb)
  let pos,goal,glass,view,held=false,canvas,drag,disposed=false
  const rect=b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight/2,b.offsetWidth,b.offsetHeight]
  function selected(){return buttons.find(b=>b.getAttribute('aria-pressed')==='true')}
  function place(el=selected(),snap=false){
   if(!el||!el.offsetWidth)return
   goal=rect(el)
   const [x,y,w,h]=goal
   thumb.style.cssText='width:'+w+'px;height:'+h+'px;transform:translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0)'
   if(!pos||snap||reduced.matches)pos=[...goal,0].map(x=>({x,v:0}))
   if(view){view.dirty=true;glass.wake()}
  }
  const resize=new ResizeObserver(()=>place(selected(),true))
  resize.observe(host)
  const change=new MutationObserver(()=>place())
  for(const b of buttons){
   resize.observe(b)
   change.observe(b,{attributes:true,attributeFilter:['aria-pressed']})
  }
  const themeChange=new MutationObserver(()=>place(selected(),true))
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
   if(e.button!==0||!e.isPrimary||!e.target.closest('button'))return
   held=true;drag={x:e.clientX,id:e.pointerId,active:false}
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
   drag=null;held=false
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
  place(selected(),true)
  function fallback(){
   host.classList.remove('has-optics')
   if(canvas)canvas.hidden=true
  }
  function optics(api){
   if(!api||disposed||view||reduced.matches)return
   const {stepSpring,SPRINGS}=window.LiquidGlass
   glass=api
   canvas=document.createElement('canvas')
   canvas.className='lens-optics';canvas.setAttribute('aria-hidden','true')
   host.append(canvas)
   const ctx=canvas.getContext('2d')
   if(!ctx)return
   view={canvas,ctx,visible:true,dirty:true,choices:false,
    lost:fallback,
    drawn(){if(!reduced.matches&&host.offsetWidth)host.classList.add('has-optics')},
    step(dt,still){
     if(!pos||!host.offsetWidth||reduced.matches)return false
     let moving=false
     for(let i=0;i<4;i++){
      if(still)pos[i]={x:goal[i],v:0}
      moving=stepSpring(pos[i],goal[i],held?SPRINGS.drag:SPRINGS.slide,dt)||moving
     }
     const speed=Math.hypot(pos[0].v,pos[1].v)
     return stepSpring(pos[4],held?1:Math.min(1,speed/360),SPRINGS.press,dt)||moving
    },
    lens(){
     if(!pos||!host.offsetWidth||reduced.matches)return null
     const [x,y,w,h,p]=pos.map(s=>s.x)
     const t=Math.min(1,Math.max(0,p)),pad=14,box=host.getBoundingClientRect()
     const dark=document.body.classList.contains('night')
     const paper=dark?[.17,.16,.15]:[.986,.962,.918]
     const tint=dark?[.54,.31,.18]:[1,.78,.55]
     return {
      left:-pad,top:-pad,width:host.offsetWidth+2*pad,height:host.offsetHeight+3*pad,
      unit:h/80,cx:x+pad,cy:y+pad,hx:w*(1+.09*t)/2,hy:h*(1+.26*t)/2,
      radius:999,bodyX:0,bevel:32+16*t,shadow:.13,shadowSoftness:21,shadowOffset:10,
      strength:.25+.75*t,color:tint,surface:paper,edgeClear:0,
      border:dark?[1,.68,.37]:[.94,.39,.11],borderAlpha:.64,borderWidth:1,
      screenX:box.left+x,screenY:box.top+y,cursorLight:true,pointerLight:true,
      refraction:{
       paint(back,front){
        for(const b of buttons){
         const [bx,by]=rect(b),style=getComputedStyle(b)
         for(const c of [back,front]){
          c.font=style.fontWeight+' '+style.fontSize+' '+style.fontFamily
          c.textBaseline='middle';c.textAlign='center'
          c.fillStyle=dark?'#fff5df':'#2e2119';c.fillText(b.textContent,bx+pad,by+pad+1)
         }
        }
       },
       refract:1+19*t,magnify:.1*t,dispersion:.05*t,blurCenter:.2,blurEdge:1.4,frost:.78*(1-t)
      }
     }
    }
   }
   glass.add(view)
  }
  function mode(){
   if(reduced.matches)fallback()
   else if(view){canvas.hidden=false;place(selected(),true)}
   else engine().then(optics)
  }
  mode();reduced.addEventListener('change',mode)
  bindings.set(host,()=>{
   disposed=true;resize.disconnect();change.disconnect();themeChange.disconnect()
   reduced.removeEventListener('change',mode)
   if(view)glass.remove(view)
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
