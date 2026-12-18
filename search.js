;(() => {
 const page=document.querySelector('.catalog')
 const nav=document.querySelector('header nav')
 const link=document.createElement('a')
 link.className='open-index'
 link.href='search.html'
 link.title='全站索引 · Ctrl / ⌘ + K'
 link.setAttribute('aria-label','全站索引')
 link.setAttribute('aria-keyshortcuts','Control+k Meta+k')
 link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10Q17 18 10 17.6Q2 17 2.5 10Q3 2 10 2.6Q17 3 17 10ZM15 15L22 22"/></svg>'
 nav.append(link)
 const field=page?.querySelector('input')
 function focusSearch(){field.focus();field.select()}
 document.addEventListener('keydown',e=>{
  if(!(e.ctrlKey||e.metaKey)||e.altKey||e.shiftKey||e.key.toLowerCase()!=='k'||document.querySelector('dialog[open]'))return
  e.preventDefault()
  if(page)focusSearch()
  else link.click()
 })
 if(!page)return
 link.setAttribute('aria-current','page')
 link.addEventListener('click',e=>{e.preventDefault();focusSearch()})
 const normalize=value=>value.normalize('NFKC').toLowerCase().trim()
 const items=Array.from(page.querySelectorAll('.matches a'),el=>({
  el,text:normalize(el.textContent+' '+el.dataset.extra),title:normalize(el.querySelector('strong').textContent)
 }))
 const tabs=[...page.querySelectorAll('.catalog-tabs button')]
 const output=page.querySelector('output'),shuffle=page.querySelector('#shuffle')
 let category='全部',matches=[]
 function filter(){
  const words=normalize(field.value).split(/\s+/).filter(Boolean)
  matches=[]
  for(const item of items){
   const {el,text,title}=item
   el.hidden=(category!=='全部'&&category!==el.dataset.kind)||!words.every(word=>text.includes(word))
   if(!el.hidden){
    item.rank=words.filter(word=>title.includes(word)).length
    matches.push(item)
   }
  }
  matches.sort((a,b)=>b.rank-a.rank)
  const rows=document.createDocumentFragment()
  for(const {el} of matches)rows.append(el)
  page.querySelector('.matches').append(rows)
  shuffle.disabled=!matches.length
  output.textContent=matches.length?matches.length+' 条内容':'没找到，换个词或选择「全部」试试。'
 }
 function select(tab){
  category=tab.textContent
  for(const button of tabs)button.setAttribute('aria-pressed',String(button===tab))
  filter()
 }
 for(const tab of tabs)tab.onclick=()=>select(tab)
 field.oninput=filter
 page.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){field.value='';select(tabs[0]);field.focus();return}
  if(e.target===field&&e.key==='Enter'){matches[0]?.el.click();return}
  if(!['ArrowUp','ArrowDown'].includes(e.key)||!(e.target===field||e.target.closest('.matches')))return
  e.preventDefault()
  const i=matches.findIndex(item=>item.el===e.target)
  const next=i+(e.key==='ArrowDown'?1:-1)
  if(next<0)field.focus()
  else matches[next]?.el.focus()
 })
 shuffle.onclick=()=>matches[Math.floor(Math.random()*matches.length)]?.el.click()
 window.addEventListener('pageshow',filter)
 filter()
})()
