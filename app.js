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
 const hint=control?.matches('#theme')?'下拉':control?.matches('.compare input')?'拖动':
  control?.matches('.portfolio a,.gallery a,.print a')?'查看':control?.matches('#cat')?'摸摸':null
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
