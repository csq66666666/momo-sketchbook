;(()=>{
 const board=$('#board'),writer=$('#writer'),sheet=$('#sheet'),canvas=$('#sheet canvas')
 const form=$('#paper-form'),save=$('#save-note'),notice=$('#notice')
 const colors=['#fff4cb','#ffd9c8','#d9ece0','#dce9fa']
 const hints=[
  {id:'hello',color:0,text:'你好，路过的朋友！\n给这里留一张小纸条吧。',name:'CSQ666',art:'<path d="M66 52 62 14 83 27Q102 20 119 28L141 13 138 51Q139 75 103 76T66 52Z" fill="#fffaf0"/><path d="M66 46 63 14 83 27Q82 40 66 46M119 28 141 13 138 45Q121 43 119 28Z" fill="#332b21"/><path d="M82 47q4-6 9 0m22 0q4-6 9 0m-27 8q4 8 8 0 5 8 9 0M55 51l19 2m-20 8 20-4m58-5 17-3m-16 9 19 2"/><path stroke="#ed5b26" d="M161 32q-20-15-10-18 5-2 9 5 9-15 13-5 2 6-12 18Z" fill="#ff8355"/>'},
  {id:'plane',color:2,text:'此刻的窗外，是什么天气？',name:'Sketchbook',art:'<path stroke-dasharray="4 6" d="M15 68Q33 48 60 57C104 75 90 19 69 38S85 77 123 37"/><path fill="#fffaf2" d="M107 27 186 9 153 65 132 46 121 54 124 39Z"/><path d="M124 39 186 9 132 46 121 54Z" fill="#ff8954"/>'},
  {id:'draw',color:1,text:'试试一笔画出你最喜欢的花。',name:'Doodle',art:'<path d="M100 46Q111 64 97 83M102 74Q69 73 68 56 91 55 102 74M105 66Q140 60 140 45 116 44 105 66Z" fill="#c4d99a"/><path d="M91 21C69-1 53 28 80 34 54 49 83 68 96 47 112 66 133 44 112 34 133 18 110-2 100 19Z" fill="#fff8de"/><circle cx="96" cy="33" r="9" fill="#ff782e"/>'}
 ]
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
 function store(key,data){
  try{localStorage.setItem(key,JSON.stringify(data));return true}
  catch{notice.textContent='浏览器没有可用存储空间，本次调整无法保存。';return false}
 }
 let positions=load('wall-layout',{}),local=load('wall-local',[]),shared=[],online=false,page=0,z=1,drag
 const api=new URL('api/wall',location.href)
 const size=6
 const allNotes=()=>[...local,...shared,...hints]
 function draw(surface,strokes){
  const pen=surface.getContext('2d')
  pen.clearRect(0,0,720,300)
  pen.lineCap=pen.lineJoin='round'
  pen.lineWidth=4.6
  pen.strokeStyle='#342820'
  for(const stroke of strokes){
   pen.beginPath()
   pen.moveTo(stroke[0],stroke[1])
   pen.lineTo(stroke[0]+.1,stroke[1]+.1)
   for(let i=2;i<stroke.length;i+=2)pen.lineTo(stroke[i],stroke[i+1])
   pen.stroke()
  }
 }
 function card(note){
  const el=document.createElement('div')
  el.className='slip'
  el.tabIndex=0
  el.style.setProperty('--tint',colors[note.color])
  el.dataset.key=note.id
  el.innerHTML='<div class="grip" aria-hidden="true"></div><div class="words"></div><div class="signature"></div>'
  el.querySelector('.words').textContent=note.text
  el.lastElementChild.textContent=(online&&local.includes(note)?'仅本机 · ':'')+'— '+(note.name||'匿名')
  if(hints.includes(note))el.lastElementChild.insertAdjacentHTML('beforebegin','<svg class="drawing" viewBox="0 0 200 90" aria-hidden="true">'+note.art+'</svg>')
  else if(note.strokes.length){
   const image=canvas.cloneNode()
   image.setAttribute('aria-label','访客手绘')
   draw(image,note.strokes)
   el.lastElementChild.before(image)
  }
  if(local.includes(note)){
   const del=document.createElement('button')
   del.className='remove'
   del.textContent='×'
   del.setAttribute('aria-label','删除本机留言')
   del.onclick=()=>{
    if(!confirm('删除这张本机便签？'))return
    local=local.filter(n=>n!==note)
    store('wall-local',local)
    render()
   }
   el.append(del)
  }
  return el
 }
 function place(el,x,y){
  el.style.left=clamp(x,10,board.clientWidth-el.offsetWidth-10)+'px'
  el.style.top=clamp(y,21,board.clientHeight-el.offsetHeight-14)+'px'
 }
 function remember(el){
  positions[el.dataset.key]={x:el.offsetLeft/(board.clientWidth-el.offsetWidth),y:el.offsetTop/(board.clientHeight-el.offsetHeight)}
  store('wall-layout',positions)
 }
 let width
 function arrange(){
  width=board.clientWidth
  const cards=[...board.children]
  const cols=Math.min(cards.length,Number(getComputedStyle(board).getPropertyValue('--columns')))
  const row=Math.max(...cards.map(e=>e.offsetHeight))+62
  board.style.height=(row*Math.ceil(cards.length/cols)+14)+'px'
  cards.forEach((el,i)=>{
   const saved=positions[el.dataset.key]
   const n=Math.min(cols,cards.length-Math.floor(i/cols)*cols)
   const x=(i%cols+.5)*width/n-el.offsetWidth/2
   const y=39+row*Math.floor(i/cols)+(i%2?9:-4)
   el.style.setProperty('--angle',[-3,2.5,-1.8,2,-2.5,3][i]+'deg')
   place(el,saved?saved.x*(width-el.offsetWidth):x,saved?saved.y*(board.clientHeight-el.offsetHeight):y)
  })
 }
 function render(){
  const notes=allNotes(),total=Math.ceil(notes.length/size)
  page=clamp(page,0,total-1)
  $('#pager').hidden=total<=1
  $('#pager output').textContent=(page+1)+' / '+total
  $('#prev').disabled=!page
  $('#next').disabled=page===total-1
  board.replaceChildren(...notes.slice(page*size,page*size+size).map(card))
  arrange()
 }
 $('#prev').onclick=()=>{page--;render()}
 $('#next').onclick=()=>{page++;render()}
 $('#tidy').onclick=()=>{positions={};store('wall-layout',positions);arrange()}
 new ResizeObserver(()=>{if(width!==board.clientWidth)arrange()}).observe(board)
 document.fonts.ready.then(arrange)
 board.onpointerdown=e=>{
  const el=e.target.closest('.slip')
  if(!el||e.button!==0||e.target.closest('button')||!e.isPrimary)return
  el.style.zIndex=++z
  if(e.pointerType!=='mouse'&&!e.target.closest('.grip'))return
  drag={el,id:e.pointerId,x:e.clientX-el.offsetLeft,y:e.clientY-el.offsetTop}
  el.setPointerCapture(e.pointerId)
  el.classList.add('moving')
  e.preventDefault()
 }
 board.onpointermove=e=>{
  if(drag?.id===e.pointerId)place(drag.el,e.clientX-drag.x,e.clientY-drag.y)
 }
 board.onlostpointercapture=e=>{
  if(drag?.id!==e.pointerId)return
  drag.el.classList.remove('moving')
  remember(drag.el)
  drag=null
 }
 board.onkeydown=e=>{
  const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!d||!e.target.matches('.slip'))return
  e.preventDefault()
  const el=e.target
  el.style.zIndex=++z
  place(el,el.offsetLeft+d[0]*10,el.offsetTop+d[1]*10)
  remember(el)
 }
 let strokes=[],color=0,active=null
 function select(i){
  color=i
  sheet.style.setProperty('--tint',colors[i])
  Array.from($('#swatches').children).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 }
 colors.forEach((tint,i)=>{
  const b=document.createElement('button')
  b.type='button'
  b.setAttribute('aria-label',['奶黄纸','杏粉纸','薄荷纸','浅蓝纸'][i])
  b.style.setProperty('--tint',tint)
  b.onclick=()=>select(i)
  $('#swatches').append(b)
 })
 function preview(){
  draw(canvas,strokes)
  if(!strokes.length){
   const pen=canvas.getContext('2d')
   pen.fillStyle='#735e4799';pen.textAlign='center';pen.font='28px sans-serif'
   pen.fillText('在这里手写或画画',360,165)
  }
 }
 function point(e){
  if(active!==e.pointerId)return
  const r=canvas.getBoundingClientRect()
  const x=clamp(Math.round((e.clientX-r.left)*720/r.width),0,720),y=clamp(Math.round((e.clientY-r.top)*300/r.height),0,300)
  const line=strokes.at(-1)
  if(line.length&&Math.hypot(x-line.at(-2),y-line.at(-1))<3)return
  if(strokes.reduce((n,s)=>n+s.length,0)>=6000){$('#error').textContent='笔迹已满，可以撤一笔继续。';return}
  line.push(x,y)
  preview()
  document.dispatchEvent(new Event('sketch-stroke'))
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  if(strokes.length>=100||strokes.flat().length>=6000){$('#error').textContent='笔迹已满，可以撤一笔继续。';return}
  canvas.setPointerCapture(e.pointerId)
  active=e.pointerId
  strokes.push([])
  point(e)
 }
 canvas.onpointermove=point
 canvas.onlostpointercapture=()=>active=null
 $('#undo').onclick=()=>{strokes.pop();preview();$('#error').textContent=''}
 $('#erase').onclick=()=>{strokes=[];preview();$('#error').textContent=''}
 function status(){
  $('#mode').textContent=online?'共享留言墙 · 审核后展示':'本机留言墙 · 仅此浏览器可见'
  $('#privacy').textContent=online?'内容将提交审核，通过后公开。请勿填写私人信息。':'当前为本机模式。留言仅存于此浏览器，不会上传。'
  save.textContent=online?'提交审核 ↗':'贴在本机 ↗'
 }
 select(0)
 preview()
 $('#compose').onclick=()=>{
  writer.append($('#cursor'))
  writer.showModal()
 }
 $('#cancel-note').onclick=()=>writer.close()
 writer.onclose=()=>document.body.append($('#cursor'))
 form.onsubmit=async e=>{
  e.preventDefault()
  const data={text:$('#sheet textarea').value.trim(),name:$('#sheet input').value.trim(),color,strokes}
  const error=$('#error')
  if(!data.text&&!strokes.length){error.textContent='先写点字，或者画上一笔吧。';return}
  save.disabled=true
  try{
   if(online){
    const response=await request({method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'application/json'}})
    if(!response.pending)throw Error()
    notice.textContent='收到，审核通过后会贴上墙。'
   }else{
    const next=[{...data,id:'local-'+Date.now()},...local]
    if(!store('wall-local',next)){error.textContent='无法保存，请检查浏览器存储空间。';return}
    local=next;page=0;render()
    notice.textContent='已保存在本机。'
   }
   error.textContent=''
   writer.close()
   form.reset();strokes=[];preview()
  }catch{error.textContent='提交未确认，请稍后再试。'}
  finally{save.disabled=false}
 }
 async function request(options={}){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7000)
  try{
   const res=await fetch(api,{...options,signal:controller.signal,cache:'no-store'})
   if(!res.ok)throw Error()
   return await res.json()
  }finally{clearTimeout(timeout)}
 }
 status()
 render()
 if(location.protocol.startsWith('http'))request().then(data=>{
  if(!Array.isArray(data.notes))return
  function connect(){
   shared=data.notes
   online=true;status();render()
  }
  // Never switch a private draft to public submission while the editor is open.
  if(writer.open)writer.addEventListener('close',()=>{
   if(!strokes.length&&!form.querySelector('textarea').value&&!form.querySelector('input').value)connect()
  },{once:true})
  else connect()
 }).catch(()=>{})
})()
