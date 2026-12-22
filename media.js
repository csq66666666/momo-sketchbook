;(() => {
 const gallery=$('.album'),viewer=$('#viewer')
 viewer.classList.add('sketch-viewer')
 const pauseFilms=()=>all('.film video').forEach(video=>video.pause())
 const prints=$('#prints')
 const groups=[prints,gallery].map(group=>[...group.querySelectorAll('.photo')])
 let photos=groups[1]
 let index=0,touch=null
 for(const filter of all('.filters button')){
  filter.onclick=e=>{
   const kind=filter.dataset.kind
   if(gallery.dataset.filter===kind)return
   if(e.isTrusted){
    const hash={all:'',prints:'#prints',photo:'#pictures',film:'#film'}[kind]
    try{history.replaceState(null,'',location.pathname+location.search+hash)}catch{}
   }
   if(kind==='photo'||kind==='prints')pauseFilms()
   prints.hidden=kind!=='all'&&kind!=='prints'
   gallery.hidden=kind==='prints'
   gallery.dataset.filter=kind
   for(const b of all('.filters button'))b.setAttribute('aria-pressed',String(b===filter))
   for(const item of gallery.children){
    item.hidden=kind!=='all'&&!item.classList.contains(kind)
    if(!item.hidden&&!reduced.matches)item.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'ease-out'})
   }
  }
 }
 function display(next){
  index=(next+photos.length)%photos.length
  const source=photos[index].querySelector('img'),picture=viewer.querySelector('img')
  picture.src=source.dataset.full || source.src
  picture.alt=source.alt
  const output=viewer.querySelector('output')
  const title=photos[index].querySelector('span').firstChild.textContent || source.alt
  {
   const number=document.createElement('b')
   number.textContent=String(index+1).padStart(2,'0')
   const total=document.createElement('small')
   total.textContent=' / '+photos.length
   output.replaceChildren(title+' ',number,total)
  }
  if(!reduced.matches)picture.animate([{opacity:.45,scale:.97},{opacity:1,scale:1}],220)
 }
 groups.forEach(group=>group.forEach((card,i)=>card.onclick=()=>{
  photos=group
  pauseFilms()
  display(i)
  viewer.append(cursor)
  viewer.showModal()
 }))
 $('.prev').onclick=()=>display(index-1)
 $('.next').onclick=()=>display(index+1)
 $('.dismiss').onclick=()=>viewer.close()
 function revealSection(){
  const id=location.hash.slice(1)
  const item=id==='pictures'?gallery:document.getElementById(id)
  if(!item)return
  const kind=prints.contains(item)?'prints':gallery.contains(item)?(item.matches('.film')?'film':'photo'):null
  if(!kind)return
  document.querySelector('.filters [data-kind="'+kind+'"]').click()
  if(kind==='prints'&&item!==prints)item.scrollIntoView({block:'nearest',inline:'center',behavior:'instant'})
  if(item===prints)window.scrollTo({top:0,behavior:'instant'})
 }
 window.addEventListener('hashchange',revealSection)
 revealSection()
 let shot=location.hash==='#photo-seaside'?['','seaside']:location.hash.match(/^#shot-(\d+)$/)
 if(shot){
  const card=shot[1]==='seaside'?$('#photo-seaside'):photos.find(el=>el.querySelector('img').dataset.full==='assets/auroral/'+shot[1]+'.webp')
  if(card){
   card.focus({preventScroll:true})
   card.click()
  }
 }
 viewer.onclose=()=>{
  document.body.append(cursor)
  if(shot){
   shot=null
   try{history.replaceState(null,'',location.pathname+location.search)}catch{}
   photos[index].focus({preventScroll:true})
   photos[index].scrollIntoView({block:'center',behavior:'instant'})
  }
 }
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft')display(index-1)
  if(e.key==='ArrowRight')display(index+1)
 }
 viewer.ontouchstart=e=>{
  touch=e.touches.length===1&&!e.target.closest('button')?e.touches[0]:null
 }
 viewer.ontouchcancel=()=>{touch=null}
 viewer.ontouchend=e=>{
  const start=touch
  touch=null
  if(!start||e.touches.length||window.visualViewport?.scale>1)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.6))display(index+(dx<0?1:-1))
 }
})()
