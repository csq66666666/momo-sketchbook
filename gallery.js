;(()=>{
 const rack=document.querySelector('.hanging'),cards=[...rack.querySelectorAll('.photo')]
 const [prev,next]=document.querySelectorAll('.art-turn button')
 let active=0,start
 function hang(i){
  const n=cards.length
  active=(i+n)%n
  cards.forEach((card,j)=>{
   const distance=(j-active+n)%n
   card.hidden=distance>1&&distance!==n-1
   card.dataset.place=distance===0?'center':distance===1?'right':'left'
   if(!card.hidden)card.querySelector('img').loading='eager'
  })
  const title=cards[active].querySelector('span').firstChild.textContent
  document.querySelector('.art-turn output').textContent=title+'　'+(active+1)+' / '+n
 }
 prev.onclick=()=>hang(active-1)
 next.onclick=()=>hang(active+1)
 document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='ArrowLeft')prev.click()
  if(e.key==='ArrowRight')next.click()
 })
 rack.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 rack.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  if(Math.abs(dx)>Math.max(45,Math.abs(e.changedTouches[0].clientY-start.clientY)))hang(active+(dx<0?1:-1))
  start=null
 }
 hang(0)
})()
