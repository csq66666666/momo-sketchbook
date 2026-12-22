;(() => {
 const page=document.querySelector('.catalog')
 const nav=document.querySelector('header nav')
 const link=document.createElement('a')
 link.className='open-index'
 link.href='search.html'
 link.title='搜索和快捷操作 · Ctrl / ⌘ + K'
 link.setAttribute('aria-label','搜索和快捷操作')
 link.setAttribute('aria-keyshortcuts','Control+k Meta+k')
 link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10Q17 18 10 17.6Q2 17 2.5 10Q3 2 10 2.6Q17 3 17 10ZM15 15L22 22M6 9Q6 6 10 6"/></svg>'
 nav.append(link)
 const field=page?.querySelector('input')
 const normalize=value=>value.normalize('NFKC').toLowerCase().trim()
 const data=window.sketchCatalog||[]
 const catArt=`<svg class="cat-guide" viewBox="0 0 112 90" aria-hidden="true">
 <g stroke="#24211e" stroke-width="3">
 <path fill="#fff9ec" d="M17 48 11 11Q11 5 19 10L41 24Q53 20 66 24L90 7Q96 3 95 12L93 43Q109 76 58 77Q7 78 17 48Z"/>
 <path fill="#28231e" d="M13 10 41 24Q31 40 16 34ZM65 24 94 7 92 41Q78 46 65 24Z"/>
 <path d="M5 46l21 4M2 58l22-2m61-6 21-6M88 56l21 2M33 48q5-8 11-1m21 0q5-8 11 1M49 54l9 0-4 4Zm5 4q-5 9-11 2m11-2q6 8 11 1"/>
 <path d="M8 74h94" stroke="#ff6629" stroke-width="6"/>
 <path fill="#fff9ec" d="M21 72q3-14 16-5 10 11-1 15-16 3-15-10Zm48-1q7-15 18-2 8 16-8 13-13 1-10-11Z"/>
 <path d="M28 81v-6m6 6v-5m42 5v-6m6 6v-5" stroke-width="2"/>
 </g><path d="M49 14 47 5m10 9 5-9" stroke="#ff672a" stroke-width="4"/></svg>`
 const pick=group=>group[Math.floor(Math.random()*group.length)]
 function go(item){
  if(!item)return
  dialog.close()
  const dest=new URL(item.href,location.href)
  if(dest.hash&&dest.pathname===location.pathname){
   const node=document.getElementById(dest.hash.slice(1))
   if(node?.hidden&&node.closest('.album'))document.querySelector('.filters [data-kind=all]')?.click()
   node?.scrollIntoView({block:'center'})
  }
  location.href=dest.href
 }
 function guide(){
  if(dialog.open)return
  const choices=[['最近在忙什么','关于'],['看看作品','作品'],['挑篇随笔','随笔'],['看看影像','影像']]
  show('小猫带路','',`<section id="guide">
   <div class="cat-says">`+catArt+`<strong>喵，今天想去哪儿？</strong></div>
   <div class="guide-choices"></div>
   <div class="guide-paper" aria-live="polite"><small></small><strong></strong><span></span></div>
   <div class="guide-buttons"><button>换一张 ↻</button><button class="btn primary">带我去 →</button></div>
  </section>`)
  const area=document.querySelector('#guide'),paper=area.querySelector('.guide-paper')
  let current,group
  function recommend(kind){
   group=data.filter(item=>item.kind===kind)
   current=kind==='关于'?group.find(item=>item.href==='garden.html'):pick(group.filter(item=>item!==current))||group[0]
   if(!current)return
   for(const btn of area.querySelectorAll('[data-group]'))btn.setAttribute('aria-pressed',String(kind===btn.dataset.group))
   paper.querySelector('small').textContent=kind+'  /  '+String(data.indexOf(current)+1).padStart(2,'0')
   paper.querySelector('strong').textContent=kind==='关于'?'工作台近况':current.title
   paper.querySelector('span').textContent=kind==='关于'?current.extra:current.summary
   area.querySelector('.guide-buttons button').disabled=kind==='关于'||group.length<2
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)paper.animate([{opacity:.3,translate:'0 6px',rotate:'-1deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:260})
  }
  for(const [label,kind] of choices){
   if(!data.some(item=>item.kind===kind))continue
   const b=document.createElement('button')
   b.dataset.group=kind;b.textContent=label;b.onclick=()=>recommend(kind)
   area.querySelector('.guide-choices').append(b)
  }
  area.querySelector('.guide-buttons button').onclick=()=>recommend(current.kind)
  area.querySelector('.primary').onclick=()=>go(current)
  recommend('关于')
 }
 document.addEventListener('DOMContentLoaded',()=>{
  const cat=document.querySelector('#cat')
  if(!cat||!data.length)return
  cat.setAttribute('aria-label','摸摸小猫，双击或按回车让它带路')
  cat.ondblclick=guide
  cat.addEventListener('click',e=>{if(e.detail===0)guide()})
 })
 function quick(){
  if(!data.length){location.href='search.html';return}
  show('搜索和快捷操作','',`<section id="quick"><div class="search-cat">${catArt}<strong>找点什么？</strong></div>
   <label><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg>
   <input type="search" placeholder="搜作品、随笔，或试试「下雨」" aria-label="搜索和快捷操作" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="quick-list"></label>
   <div id="quick-list" role="listbox"></div>
   <div class="quick-foot"><span>↑ ↓ 选择　回车打开</span><a href="search.html">全站索引 ↗</a></div></section>`)
  const box=document.querySelector('#quick'),input=box.querySelector('input'),list=box.querySelector('#quick-list')
  const rain=document.querySelector('[data-sound=rain]')
  const action=(title,extra,run,notify=true)=>({notify,kind:'操作',title,extra,run})
  const notes=data.filter(i=>i.kind==='随笔')
  const actions=[
   action('请小猫带路','向导 推荐 cat',guide,false),
   ...(notes.length?[action('随机随笔','读一篇 random',()=>go(pick(notes)),false)]:[]),
   action('切换到黄昏','日落 sunset',()=>window.sketchSky.light('sunset')),
   action('窗外下雨','细雨 rain',()=>window.sketchSky.weather('rain')),
   action((rain?.getAttribute('aria-pressed')==='true'?'关闭':'开启')+'雨声','环境音 声音',()=>rain?.click()),
   action('窗外放晴','晴朗 晴天 clear',()=>window.sketchSky.weather('clear')),
   action('跟随本地时间','自动光影',()=>window.sketchSky.light('auto')),
   action('自动天气','恢复天气',()=>window.sketchSky.weather('auto')),
   action('拉灯切换昼夜','开灯 关灯 夜间 白天',()=>document.querySelector('#theme').click())
  ]
  let selected,rows
  function choose(index){
   selected=index
   Array.from(list.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===index)))
   if(!rows.length){input.removeAttribute('aria-activedescendant');return}
   input.setAttribute('aria-activedescendant',list.children[index].id)
   list.children[index].scrollIntoView({block:'nearest'})
  }
  function openRow(item){
   if(!item)return
   if(!item.run){go(item);return}
   dialog.addEventListener('close',()=>{
    item.run()
    if(!item.notify)return
    const status=document.createElement('div')
    status.role='status';status.className='seal-toast'
    status.textContent=item.title+' ✓'
    document.body.append(status)
    setTimeout(()=>status.remove(),1600)
   },{once:true})
   dialog.close()
  }
  function update(){
   const q=normalize(input.value),words=q.split(/\s+/)
   const rank=item=>words.filter(w=>normalize(item.title).includes(w)).length
   rows=q?[...actions,...data].filter(item=>{
    const text=normalize([item.title,item.kind,item.summary,item.extra].join(' '))
    return words.every(word=>text.includes(word))
   }).sort((a,b)=>rank(b)-rank(a)):actions
   list.replaceChildren()
   rows.forEach((item,i)=>{
    const row=document.createElement('div')
    row.id='pick-'+i;row.role='option'
    const tag=document.createElement('small')
    tag.textContent=item.kind
    row.append(tag,item.title)
    row.onclick=()=>openRow(item)
    list.append(row)
   })
   if(!rows.length)list.textContent='没找到，试试「随笔」或「影像」。'
   choose(0)
  }
  input.oninput=update
  input.onkeydown=e=>{
   if(e.isComposing||!rows.length)return
   if(e.key==='Enter'){e.preventDefault();openRow(rows[selected]);return}
   if(!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   choose((selected+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length)
  }
  update();input.focus()
 }
 link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault();quick()
 })
 document.addEventListener('keydown',e=>{
  if(!(e.ctrlKey||e.metaKey)||e.altKey||e.shiftKey||e.key.toLowerCase()!=='k'||document.querySelector('dialog[open]'))return
  e.preventDefault();quick()
 })
 if(!page)return
 link.setAttribute('aria-current','page')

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
