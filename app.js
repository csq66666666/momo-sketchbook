const $ = s => document.querySelector(s)
const dialog = $('dialog'), cursor = $('#cursor')
function show(title,body,extra='',before=''){
 $('article').innerHTML=before+'<h3>'+title+'</h3><p>'+body+'</p>'+extra
 dialog.setAttribute('aria-label',title)
 dialog.append(cursor)
 dialog.showModal()
 dialog.scrollTop=0
}
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>document.body.append(cursor)
const email='csq666@muse.ai'
document.querySelectorAll('.contact').forEach(b=>b.onclick=()=>{
 show('给 CSQ666 写信',email,'<div class="mail-actions"><a class="btn primary" href="mailto:'+email+'">打开邮件应用 ↗</a><button class="copy-email" aria-live="polite">复制邮箱</button></div>')
 const copy=dialog.querySelector('.copy-email')
 copy.onclick=async()=>{
  try{
   await navigator.clipboard.writeText(email)
   copy.textContent='已复制 ✓'
  }catch{
   const range=document.createRange()
   range.selectNodeContents(dialog.querySelector('article p'))
   const selection=getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   copy.textContent='已选中，请手动复制'
  }
 }
})
const theme=$('#theme')
function syncTheme(){
 theme.setAttribute('aria-pressed',document.body.classList.contains('night'))
}
function switchTheme(){
 const dark=document.body.classList.toggle('night')
 syncTheme()
 try{localStorage.momoTheme=dark?'night':'day'}catch{}
}
syncTheme()
window.addEventListener('pageshow',()=>{
 try{document.body.classList.toggle('night',localStorage.momoTheme==='night')}catch{}
 syncTheme()
})
let reset,count=0
if($('#cat'))$('#cat').onclick=()=>{
 clearTimeout(reset)
 $('#cat span').textContent=['喵！','♡ ♡','Z z z'][count++%3]
 reset=setTimeout(()=>$('#cat span').textContent='',1600)
}
const root=document.documentElement
window.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 root.classList.add('tracking')
 cursor.style.left=e.clientX+'px'
 cursor.style.top=e.clientY+'px'
 const control=e.target.closest('button,a,input')
 cursor.classList.toggle('hover',!!control)
 const hint=control?.dataset.cursorLabel??(control?.matches('#theme')?'下拉':control?.matches('.compare input')?'拖动':
  control?.matches('.portfolio a,.gallery a,.print a')?'查看':control?.matches('#cat')?'摸摸':null)
 if(hint)cursor.dataset.hint=hint
 else delete cursor.dataset.hint
})
root.onpointerleave=window.onblur=()=>root.classList.remove('tracking')
window.onpointerdown=()=>cursor.classList.add('down')
window.onpointerup=()=>cursor.classList.remove('down')
document.querySelectorAll('.compare input').forEach(input=>{
 const update=()=>{
  input.parentElement.style.setProperty('--split',input.value+'%')
  input.setAttribute('aria-valuetext','线稿 '+input.value+'%')
 }
 input.addEventListener('input',update)
 window.addEventListener('pageshow',update)
 update()
})

document.querySelectorAll('.project-cover').forEach(button=>{
 button.addEventListener('click',()=>{
  const link=button.nextElementSibling
  const title=link.querySelector('h3').textContent.replace(' ↗','')
  const label=button.querySelector('.caption').textContent.replace(' ＋','')
  show(title+' · '+label,link.querySelector('p').textContent)
  const article=dialog.querySelector('article')
  const print=button.querySelector('.project-print').cloneNode(true)
  print.querySelectorAll('img').forEach(img=>{img.src=img.src.replace('-small.webp','.webp')})
  const repo=link.cloneNode(false)
  repo.className='btn primary'
  repo.textContent='在 GitHub 查看 ↗'
  article.prepend(print)
  article.append(repo)
 })
})

// Adapted from the supplied React Bits TargetCursor: only the corners lock on.
// The site's existing ring, center dot and drag hints stay on the pointer.
;(() => {
 const fine=matchMedia('(hover:hover) and (pointer:fine)')
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 const labels=[
  ['.pins a,.album .photo,.project-cover','放大'],
  ['.entries a,.notes .list a','阅读'],
  ['.repo-grid a,.tool-grid a','GitHub ↗'],
  ['.gallery a,.portfolio a,.print a','查看']
 ]
 for(const [selector,label] of labels){
  for(const el of document.querySelectorAll(selector)){
   el.dataset.cursorLabel??=label
  }
 }
 // Keep link hints on captions, but lock corners only to the visible card or artwork.
 const cards=[
  '.gallery a img','.portfolio a img','.project-cover',
  '.pins a','.album .photo','.print','.repo-grid>a','.tool-grid>a'
 ]
 for(const card of document.querySelectorAll(cards.join(',')))card.classList.add('cursor-target')
 // Local corners inherit the exact perspective of the paper, excluding the tape.
 for(const note of document.querySelectorAll('.notes .list a')){
  note.insertAdjacentHTML('beforeend','<i class="note-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></i>')
 }
 const frame=document.createElement('div')
 frame.className='target-corners'
 frame.setAttribute('aria-hidden','true')
 const corners=[[0,0],[1,0],[1,1],[0,1]].map(([right,bottom],i)=>{
  const el=document.createElement('i')
  frame.append(el)
  el.style.rotate=i*90+'deg'
  return {el,right,bottom,x:0,y:0,vx:0,vy:0}
 })
 document.body.append(frame)
 let target=null,px=0,py=0,pressed=false,raf=0,last=0,settle=0
 function step(now){
  raf=0
  if(!target)return
  const r=target.getBoundingClientRect()
  if(!r.width||!r.height||document.querySelector('dialog[open]'))return clear()
  // The zoomed project image is clipped inside the cover's border.
  const {left,right,bottom}=r
  let top=r.top
  if(target.matches('.pins a,.print,.film+.photo'))top-=14
  const pad=target.matches('.project-cover')?(pressed?3:6):(pressed?5:10)
  const dx=Math.max(-3,Math.min(3,(px-r.left-r.width/2)*.035))
  const dy=Math.max(-3,Math.min(3,(py-r.top-r.height/2)*.035))
  const dt=Math.min(.036,Math.max(0,(now-last)/1000))/3
  last=now
  let moving=false
  for(const c of corners){
   const x=(c.right?right+pad:left-pad)+dx
   const y=(c.bottom?bottom+pad:top-pad)+dy
   if(still.matches){
    c.x=x;c.y=y;c.vx=c.vy=0
   }else{
    for(let i=0;i<3;i++){
     c.vx+=((x-c.x)*950-c.vx*54)*dt
     c.vy+=((y-c.y)*950-c.vy*54)*dt
     c.x+=c.vx*dt;c.y+=c.vy*dt
    }
   }
   if(Math.hypot(c.x-x,c.y-y)>.15)moving=true
   c.el.style.translate=`${c.x}px ${c.y}px`
  }
  if(moving||now<settle)raf=requestAnimationFrame(step)
 }
 function wake(){
  if(!target)return
  settle=performance.now()+650
  if(!raf){
   last=performance.now()-16
   raf=requestAnimationFrame(step)
  }
 }
 function clear(){
  cancelAnimationFrame(raf)
  raf=0;target=null;pressed=false
  frame.classList.remove('locked')
  if(cursor.hasAttribute('data-target')){
   delete cursor.dataset.target
   delete cursor.dataset.hint
  }
 }
 function point(e){
  if(!fine.matches||e.pointerType!=='mouse')return clear()
  px=e.clientX;py=e.clientY
  const next=e.target.closest('.cursor-target')
  if(!next||next.closest('dialog'))return clear()
  if(next!==target){
   if(!target)for(const c of corners){
    c.x=px+(c.right?18:-18);c.y=py+(c.bottom?18:-18)
    c.vx=c.vy=0
   }
   target=next
   const radius=parseFloat(getComputedStyle(target).borderTopLeftRadius)||0
   frame.style.setProperty('--bend',Math.min(12,radius+6)+'px')
   frame.classList.add('locked')
  }
  cursor.dataset.target=''
  cursor.classList.toggle('hint-left',px>innerWidth-118)
  cursor.classList.toggle('hint-up',py>innerHeight-62)
  wake()
 }
 window.addEventListener('pointermove',point,{capture:true})
 window.addEventListener('pointerdown',()=>{pressed=true;wake()})
 window.addEventListener('pointerup',()=>{pressed=false;wake()})
 window.addEventListener('scroll',()=>{
  if(!fine.matches||!root.classList.contains('tracking'))return
  const hit=document.elementFromPoint(px,py)
  if(!hit||!hit.closest('.cursor-target'))return clear()
  point({target:hit,clientX:px,clientY:py,pointerType:'mouse'})
  if(target){
   const label=hit.closest('[data-cursor-label]')?.dataset.cursorLabel
   cursor.classList.toggle('hover',!!label)
   if(label)cursor.dataset.hint=label
   else delete cursor.dataset.hint
  }
 },{passive:true})
 for(const event of ['pointercancel','pagehide','resize','blur'])window.addEventListener(event,clear)
 root.addEventListener('pointerleave',clear)
 document.addEventListener('click',clear)
 fine.addEventListener('change',clear)
 still.addEventListener('change',clear)
})()
