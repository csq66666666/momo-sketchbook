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
