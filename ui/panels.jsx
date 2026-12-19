import {createRoot} from 'react-dom/client'
import {useState,useEffect} from 'react'
import {GlassCarousel,GlassCarouselSlides,GlassCarouselItem,GlassCarouselControls} from '@/components/liquid-glass/glass-carousel'
import {GlassAccordion,GlassAccordionList,GlassAccordionItem,GlassAccordionTrigger,GlassAccordionContent} from '@/components/liquid-glass/glass-accordion'
import {GlassButton} from '@/components/liquid-glass/glass-button'
import {GlassTabs} from '@/components/liquid-glass/glass-tabs'
import {GlassCounter} from '@/components/liquid-glass/glass-counter'
import {RangeSlider} from '@/components/liquid-glass/controls/RangeSlider'

function Works({main}){
 const groups=['.project','.portfolio>a'].map(sel=>Array.from(main.querySelectorAll(sel)))
 const index=()=>location.hash==='#artwork'?1:0
 const [group,setGroup]=useState(index)
 const [hash,setHash]=useState(location.hash)
 useEffect(()=>{
  const sync=()=>{setHash(location.hash);setGroup(index())}
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[])
 const cards=groups[group]
 return <>
  <div className="prism-bar">
   <h1>作品 <GlassCounter value={cards.length} format={{minimumIntegerDigits:2}}/></h1>
   <GlassTabs className="prism-tabs" highlightClassName="prism-active" aria-label="作品分类" value={String(group)}
    options={[{value:'0',label:'开源项目'},{value:'1',label:'插画作品'}]}
    onValueChange={v=>{setGroup(+v);const target=+v?'#artwork':'#repos';history.replaceState(null,'',target);setHash(target)}}/>
  </div>
  <GlassCarousel key={group+hash} aria-label="作品展廊" interval={5500}
    defaultPage={cards.findIndex(c=>'#'+c.id===hash)+1 || (group?2:3)} slideSize="min(82cqw, 710px)">
   <GlassCarouselSlides bend={location.protocol!=='file:'} fade={location.protocol==='file:'}>
    {cards.map((card,i)=>{
     const link=group?card:card.querySelector('a')
     const title=card.querySelector('h3').textContent.replace(' ↗','')
     const imgs=Array.from(card.querySelectorAll('img'))
     return <GlassCarouselItem key={link.href}>
      <div className="prism-slide">
       <button className="prism-cover" aria-label={'查看'+title} onClick={()=>group?link.click():card.querySelector('button').click()}>
        {imgs.map(img=><img key={img.src} src={img.src} alt={img.alt} draggable="false"/>)}
        <span>{group?'查看作品 ↗':'放大 ＋'}</span>
       </button>
       <div className="prism-copy">
        <small>{card.querySelector('small').textContent}</small>
        <h2>{title}</h2><p>{card.querySelector('p').textContent}</p>
        <GlassButton asChild material="clear" className="prism-link"><a href={link.getAttribute('href')} target={link.target||undefined} rel="noopener">{group?'创作过程':'GitHub'} ↗</a></GlassButton>
       </div>
      </div>
     </GlassCarouselItem>
    })}
   </GlassCarouselSlides>
   <GlassCarouselControls/>
  </GlassCarousel>
 </>
}

function Tools({main}){
 const links=[...main.querySelectorAll('.tool-grid a')]
 return <GlassAccordion className="prism-fold" defaultValue={['0']}>
  <GlassAccordionList aria-label="我的工具箱">
   {links.map((a,i)=><GlassAccordionItem key={a.href} value={String(i)}>
    <GlassAccordionTrigger>{a.firstChild.textContent.replace(' ↗','')}</GlassAccordionTrigger>
    <GlassAccordionContent><div className="prism-stack"><strong>{a.firstChild.textContent.replace(' ↗','')}</strong>{a.querySelector('small').textContent}<a href={a.href} target="_blank" rel="noopener">查看项目 ↗</a></div></GlassAccordionContent>
   </GlassAccordionItem>)}
  </GlassAccordionList>
 </GlassAccordion>
}
function Density({main,night}){
 const [size,setSize]=useState(3)
 return <RangeSlider label="缩略图大小" size="sm" theme={night?'dark':'light'} color="#4685ff" min={2} max={5} step={1} value={size}
  onChange={v=>{setSize(v);main.style.setProperty('--columns',7-Math.round(v))}}/>
}
function Reader({main}){
 const links=[...main.querySelectorAll('.list a[data-text]')]
 const [entry,setEntry]=useState(links.find(a=>!a.hidden))
 useEffect(()=>{
  const update=e=>setEntry(e.currentTarget)
  const filter=()=>setEntry(links.find(a=>!a.hidden))
  const events=['pointerenter','focus']
  links.forEach(a=>events.forEach(type=>a.addEventListener(type,update)))
  window.addEventListener('notesfilter',filter)
  return ()=>{
   links.forEach(a=>events.forEach(type=>a.removeEventListener(type,update)))
   window.removeEventListener('notesfilter',filter)
  }
 },[main])
 useEffect(()=>{
  entry?.classList.add('reading-now')
  return ()=>entry?.classList.remove('reading-now')
 },[entry])
 if(!entry)return null
 const photos=['58','26','61','48']
 const text=entry.dataset.text
 return <div className="prism-reader" key={entry.href}>
  <img alt="" src={'assets/auroral/'+photos[links.indexOf(entry)%photos.length]+'.webp'}/>
  <div><small>{entry.querySelector('time')?.textContent}　约 {Math.ceil(text.length/450)} 分钟</small>
  <h2>{entry.querySelector('strong').textContent}</h2>
  <p>{text.slice(0,116)}{text.length>116?'…':''}</p>
  <GlassButton asChild className="prism-link"><a href={entry.getAttribute('href')}>阅读全文 ↗</a></GlassButton></div>
 </div>
}
function ReadingSize({main,night}){
 const [size,setSize]=useState(()=>{
  try{return Math.max(15,Math.min(26,Number(localStorage.getItem('csq-reading-size'))||18))}catch{return 18}
 })
 useEffect(()=>{
  main.style.setProperty('--reading-size',size+'px')
  try{localStorage.setItem('csq-reading-size',size)}catch{}
 },[main,size])
 return <RangeSlider label="正文字号" size="sm" theme={night?'dark':'light'} color="#4685ff" min={15} max={26} step={1} value={size} onChange={setSize}/>
}
export function mountPanel(host,main,type){
 const Component={works:Works,about:Tools,media:Density,notes:Reader,article:ReadingSize}[type]
 const root=createRoot(host)
 const render=()=>root.render(<Component main={main} night={document.body.classList.contains('night')}/>)
 const watch=new MutationObserver(render)
 if(type==='media'||type==='article')watch.observe(document.body,{attributes:true,attributeFilter:['class']})
 render()
 return ()=>{watch.disconnect();root.unmount()}
}
