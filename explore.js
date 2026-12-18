;(()=>{
 const all=s=>[...document.querySelectorAll(s)]
 const svg=d=>'<svg aria-hidden="true" viewBox="0 0 40 40"><path d="'+d+'"/></svg>'
 const sprouts=[
 'M8 34h25M20 34Q24 20 13 16Q4 14 4 10Q17 7 20 22Q20 8 36 6Q33 19 21 18',
 'M7 35h26M20 34V13Q11 5 20 2Q28 7 20 13M20 27Q4 27 4 15Q18 15 20 27Q21 13 36 15Q35 26 20 27',
 'M20 34V22M7 35h26M20 4L8 17H13L4 27H35L27 17H32Z',
 'M6 35L26 15M11 30Q2 12 34 5Q33 37 11 30M17 24L16 16M20 21H26']
 const seals={
  laptop:['小黑客','打开电脑','M6 28V7H34V28M2 28H38L33 34H7ZM12 13L17 17L12 21M20 21H27'],
  cup:['听雨','轻点杯子','M6 15H29V23A11 11 0 0 1 6 23ZM30 17Q41 18 30 26M13 11Q9 7 14 3M21 11Q17 6 22 3'],
  cat:['好梦','摸摸猫','M6 17L6 5L15 12H25L34 5V17Q40 35 20 35Q0 35 6 17M10 22L15 21M25 21L30 22M17 26Q20 30 23 26'],
  plane:['风来信','放飞纸飞机','M3 15L37 4L24 35L17 24L12 30V21ZM12 21L37 4L17 24'],
  books:['藏书家','翻翻书堆','M6 6H34L32 15H7ZM9 15H36V24H9ZM4 24H33L32 33H4ZM11 10H27M13 19H31M9 28H28'],
  plant:['开花啦','浇水三次',sprouts[1]],
  pen:['涂鸦家','拿起笔画画','M5 34L8 24L28 4L36 12L15 32ZM8 24L15 32M23 9L31 17M21 34H36'],
  garden:['园丁','筛选花园',sprouts[0]],
  arm:['关节','操控机械臂','M4 34H22L18 29H8ZM12 29L6 13L18 5L31 16L27 23L16 15L17 29M28 22L33 30L37 24'],
  pid:['调音师','试试 PID','M4 5V34H37M5 33Q15 -9 21 14T33 18M12 16H36'],
  balance:['平衡术','推动摆杆','M8 24H32V31H8ZM15 31L13 36M26 31L28 36M20 24L26 11M26 11A4 4 0 1 0 25 11'],
  gravity:['落笔','玩重力画板','M5 35H35M9 6V20L4 15M9 20L14 15M20 24A8 8 0 1 0 36 24A8 8 0 1 0 20 24']
 }
 const panel=$('#desk-panel')
 panel?.insertAdjacentHTML('afterbegin','<a href="lab.html">手绘实验室 ↗</a><a href="garden.html">数字花园 ↗</a><button data-passport>印章册 <small></small></button>')
 $('#desk-toggle')?.setAttribute('aria-label','探索、留言墙与环境音')
 const collected=new Set()
 function sync(){
  try{for(const k of Object.keys(seals))if(localStorage.getItem('seal-'+k))collected.add(k)}catch{}
  all('[data-passport] small').forEach(el=>el.textContent=collected.size+' / '+Object.keys(seals).length)
 }
 addEventListener('pageshow',sync);addEventListener('storage',sync);sync()
 const toast=document.createElement('div')
 toast.className='seal-toast';toast.role='status';toast.hidden=true
 document.body.append(toast)
 let timer
 function award(k){
  if(collected.has(k)||!Object.hasOwn(seals,k))return
  collected.add(k)
  try{localStorage.setItem('seal-'+k,'1')}catch{}
  sync()
  toast.innerHTML=svg(seals[k][2])+' 收到印章 · '+seals[k][0]
  toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2100)
 }
 function album(){
  if(dialog.open)dialog.close()
  if(panel)panel.hidden=true
  $('#desk-toggle')?.setAttribute('aria-expanded','false')
  show('探索印章册','在书桌、花园和实验室里收集，保存在当前浏览器。','<div class="seals">'+Object.entries(seals).map(([k,[title,hint,d]])=>
   '<div class="'+(collected.has(k)?'stamped':'')+'">'+svg(d)+(collected.has(k)?title:hint)+'</div>').join('')+'</div>')
 }
 all('[data-passport]').forEach(b=>b.onclick=album)
 document.addEventListener('lab-play',e=>award(e.detail))
 let seen=false
 try{seen=sessionStorage.getItem('desktop-tip')}catch{}
 if(!seen&&(/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent)||matchMedia('(max-width:760px) and (pointer:coarse)').matches)){
  const tip=document.createElement('div')
  tip.className='desktop-tip'
  tip.innerHTML=svg(seals.laptop[2])+'<span>建议用电脑打开，体验鼠标拖拽和键盘互动。</span><button>继续浏览</button>'
  $('main').before(tip)
  window.addEventListener('pageshow',()=>{try{if(sessionStorage.getItem('desktop-tip'))tip.remove()}catch{}})
  tip.querySelector('button').onclick=()=>{
   tip.remove()
   try{sessionStorage.setItem('desktop-tip','1')}catch{}
  }
 }
 const plants=all('.beds a'),tabs=all('.garden-tabs button')
 for(const a of plants)a.querySelector('.plant-art').innerHTML=svg(sprouts[tabs.findIndex(b=>b.textContent===a.dataset.stage)-1])
 for(const b of tabs)b.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',t===b))
  for(const a of plants)a.hidden=b!==tabs[0]&&a.dataset.stage!==b.textContent
  $('.garden output').textContent=plants.some(a=>!a.hidden)?'':'这块地还在等下一篇随笔。'
  if(b!==tabs[0])award('garden')
 }
 const art=$('.art')
 if(!art||!$('#reveal-desk'))return
 function terminal(){
  show('桌上终端','输入命令后按回车。','<form id="term"><pre>help · ls · lab · garden · about · clear</pre><label>csq ~ $ <input aria-label="命令" autocomplete="off" spellcheck="false" maxlength="50"></label></form>')
  const input=$('#term input'),out=$('#term pre')
  input.focus()
  $('#term').onsubmit=e=>{
   e.preventDefault()
   const cmd=input.value.trim().toLowerCase()
   input.value=''
   if(['lab','garden','about'].includes(cmd)){location.href=cmd+'.html';return}
   const help='help · ls · lab · garden · about · clear'
   out.textContent=cmd==='clear'?'':(out.textContent+'\n$ '+cmd+'\n'+(cmd==='help'?help:cmd==='ls'?'lab/   garden/   about/':'试试 help')).slice(-1800)
   out.scrollTop=out.scrollHeight
  }
 }
 function shelf(one){
  const links=all('.entries>a')
  if(dialog.open||document.hidden||!links.length)return
  show(one?'纸飞机捎来一封信':'桌边书架',one?'随机抽到一篇近期随笔。':'最近写下的几页。','<div id="shelf"></div><a href="garden.html">逛逛数字花园 ↗</a>')
  for(const a of one?[links[Math.floor(Math.random()*links.length)]]:links){
   const link=document.createElement('a')
   link.href=a.href;link.textContent=a.querySelector('div').firstChild.textContent+' ↗'
   $('#shelf').append(link)
  }
 }
 function doodle(){
  show('随手一画','按住拖动画线，按 Esc 合上画本。','<canvas id="sketch" width="960" height="600"></canvas><div class="lab-actions"><button id="erase">清空</button><a download="csq-sketch.png" id="save-art">保存 PNG ↓</a></div>')
  const c=$('#sketch'),g=c.getContext('2d')
  const clear=()=>{g.fillStyle='#fcf9f0';g.fillRect(0,0,c.width,c.height)}
  clear();$('#erase').onclick=clear
  $('#save-art').onclick=e=>e.currentTarget.href=c.toDataURL()
  g.lineWidth=6;g.lineCap='round';g.strokeStyle='#28211b'
  function draw(e){
   const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*600/r.height
   if(e.type==='pointerdown'){g.beginPath();g.moveTo(x-.1,y);award('pen')}
   g.lineTo(x,y);g.stroke();g.beginPath();g.moveTo(x,y)
   document.dispatchEvent(new Event('sketch-stroke'))
  }
  c.onpointerdown=e=>{if(e.isPrimary&&e.button===0){c.setPointerCapture(e.pointerId);draw(e)}}
  c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))draw(e)}
 }
 let level=0
 try{level=Number(localStorage.getItem('desk-bloom'))||0}catch{}
 art.insertAdjacentHTML('beforeend','<svg class="bloom" viewBox="0 0 50 60" aria-hidden="true"><path d="M12 58Q36 41 26 16M24 41Q38 24 44 33Q38 42 24 41"/><path fill="#ff692e" d="M26 8C12 -5 10 10 17 13C0 24 19 30 24 21C26 38 44 26 33 18C51 11 36 1 31 10Q30 1 26 8Z"/></svg>')
 const bloom=$('.bloom')
 function grow(){
  bloom.style.scale=String(level/3)
  bloom.style.opacity=level?'1':'0'
 }
 grow()
 const actions={
  laptop:['打开终端','64% 80% 9% 4%',terminal],
  plant:['给盆栽浇水','46% 3% 35% 83%',()=>{
   level=level>=3?1:level+1;grow()
   try{localStorage.setItem('desk-bloom',level)}catch{}
   if(level===3)award('plant')
  }],
  books:['桌边书架','84% 10% 6% 67%',()=>shelf(false)],
  pen:['随手画画','65% 38% 17% 50%',doodle],
  cat:['摸摸小猫'],cup:['开关雨声',null,()=>$('[data-sound=rain]')?.click()],
  plane:['随机来信',null,()=>setTimeout(()=>shelf(true),matchMedia('(prefers-reduced-motion:reduce)').matches?0:1060)]
 }
 for(const [id,[name,inset,fn]] of Object.entries(actions)){
  let b=art.querySelector('#'+id)
  if(!b){b=document.createElement('button');b.id=id;b.style.inset=inset;art.append(b)}
  b.classList.add('hotspot');b.dataset.cursorLabel=name;b.setAttribute('aria-label',name)
  b.addEventListener('click',()=>{if(id!=='plant'&&id!=='pen')award(id);fn?.()})
 }
 const reveal=$('#reveal-desk')
 function map(on){
  reveal.setAttribute('aria-pressed',on)
  art.classList.toggle('map-open',on)
 }
 map(false)
 reveal.onclick=()=>{
  const open=!art.classList.contains('map-open')
  map(open)
  if(open)art.scrollIntoView({block:'nearest'})
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open)map(false)})
})()
