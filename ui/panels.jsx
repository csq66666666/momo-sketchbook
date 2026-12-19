import {useEffect,useState,useRef} from 'react'
import {GlassCarousel,GlassCarouselSlides,GlassCarouselItem,GlassCarouselControls} from '@/components/liquid-glass/glass-carousel'
import {GlassSlideToConfirm} from '@/components/liquid-glass/glass-slide-to-confirm'
import {GlassButton} from '@/components/liquid-glass/glass-button'
import {GlassTabs} from '@/components/liquid-glass/glass-tabs'
import {Switch} from '@/components/liquid-glass/controls/Switch'
import {RangeSlider} from '@/components/liquid-glass/controls/RangeSlider'

const modes=['封面','放映室','调光台'].map((label,i)=>({label,value:String(i)}))
const defaults={light:100,saturation:100,tempo:8,play:false}
function preferences(){
 try{return {...defaults,...JSON.parse(localStorage.getItem('light-studies'))}}catch{return defaults}
}
export function Studio({index,slides,select}){
 const [mode,setMode]=useState('0')
 const [settings,set]=useState(preferences)
 const [zoom,show]=useState(false)
 const [error,failed]=useState(false)
 const box=useRef(null)
 const order=[3,0,1,2]
 const host=document.querySelector('#light-room')
 const update=(key,v)=>set(prev=>({...prev,[key]:v}))
 useEffect(()=>{
  host.dataset.view=mode
  host.querySelector('.frame-picture').inert=mode!=='0'||zoom
  host.querySelector('.hero').inert=zoom
  host.querySelector('.room-tabs').inert=zoom
  host.style.setProperty('--grading','brightness('+settings.light+'%) saturate('+settings.saturation+'%)')
 },[mode,settings,zoom])
 useEffect(()=>{
  if(mode!=='0'||!settings.play||zoom)return
  const id=setInterval(()=>{if(!document.hidden)select(index+1)},settings.tempo*1000)
  return ()=>clearInterval(id)
 },[index,mode,settings,zoom])
 useEffect(()=>{
  const open=()=>show(true),cinema=()=>setMode('1')
  const key=e=>{
   if(e.target.closest('[role=radiogroup],input,[role=slider]')||mode!=='0')return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(index+(e.key==='ArrowLeft'?-1:1))}
   if(e.key==='Escape')show(false)
  }
  window.addEventListener('keydown',key)
  host.addEventListener('enlarge',open)
  host.addEventListener('cinema',cinema)
  return ()=>{window.removeEventListener('keydown',key);host.removeEventListener('enlarge',open);host.removeEventListener('cinema',cinema)}
 },[index,mode])
 useEffect(()=>{if(zoom)box.current.focus()},[zoom])
 return <>
  <GlassTabs className="room-tabs carousel-track" highlightClassName="carousel-pill" options={modes} value={mode} onValueChange={setMode} aria-label="光影空间"/>
  {mode==='1'&&<div className="cinema liquid-kit dark">
   <GlassCarousel aria-label="光影放映室" interval={settings.tempo*1000} defaultPage={order.indexOf(index)+1} slideSize="min(68cqw,42svh,420px)">
    <GlassCarouselSlides bend={location.protocol!=='file:'} fade={location.protocol==='file:'}>
     {order.map(i=><GlassCarouselItem key={i}>
      <button className="film-frame" onClick={()=>{select(i);setMode('0')}}><img src={slides[i][1]} draggable="false" alt={slides[i][0]}/><span>{slides[i][0]}　↗</span></button>
     </GlassCarouselItem>)}
    </GlassCarouselSlides>
    <GlassCarouselControls/>
   </GlassCarousel>
  </div>}
  {mode==='2'&&<div className="grade liquid-kit dark">
   <div className="grade-title"><strong>调光台</strong><GlassButton className="reset-light" onClick={()=>set(defaults)}>复原</GlassButton></div>
   {[[ 'light','亮度',55,135 ],['saturation','饱和度',0,170],['tempo','换片间隔（秒）',3,20]].map(([k,label,min,max])=>
    <RangeSlider key={k} theme="dark" size="sm" color="#c7dafa" label={label} min={min} max={max} step={1} value={settings[k]} onChange={v=>update(k,v)}/>)}
   <Switch theme="dark" labelSide="left" label="封面自动轮播" color="#7eaaff" checked={settings.play} onChange={v=>update('play',v)}/>
   <GlassSlideToConfirm size="lg" pendingLabel="保存中" successLabel="已保存到本机" resetAfter={1800} onConfirm={async()=>{
    try{localStorage.setItem('light-studies',JSON.stringify(settings));failed(false)}catch(e){failed(true);throw e}
   }}>滑动保存光影设置</GlassSlideToConfirm>
   <a className="room-samples" href="glass-book.html" target="_blank" rel="noopener">玻璃样本册　56 ↗</a>
   {error&&<small>浏览器未允许保存，设置仅本次生效。</small>}
  </div>}
  {zoom&&<div className="original-light" role="dialog" aria-modal="true" aria-label={slides[index][0]} ref={box} tabIndex={-1} onClick={()=>show(false)}>
   <img src={slides[index][1]} alt={slides[index][0]}/><button aria-label="关闭原图">×</button>
  </div>}
 </>
}
