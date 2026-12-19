import {Studio} from './panels.jsx'
import {sweepPage,sweepFrom} from '@/components/liquid-glass/glass-sweep'
import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import {useLayoutEffect,useState} from 'react'
import {GlassCard} from '@/components/liquid-glass/glass-card'
import {GlassTabs} from '@/components/liquid-glass/glass-tabs'
import {GlassCounter} from '@/components/liquid-glass/glass-counter'
import {GlassButton} from '@/components/liquid-glass/glass-button'
import {GlassLens} from '@/components/liquid-glass/glass-lens'
import {getGlassEngine} from '@/components/liquid-glass/engine'
import {Switch} from '@/components/liquid-glass/controls/Switch'
import {RangeSlider} from '@/components/liquid-glass/controls/RangeSlider'

function AudioControls({panel,buttons,range}){
 const [,change]=useState(0)
 useLayoutEffect(()=>{
  const sync=()=>change(v=>v+1)
  const watch=new MutationObserver(sync)
  for(const b of buttons)watch.observe(b,{attributes:true,attributeFilter:['aria-pressed']})
  watch.observe(document.body,{attributes:true,attributeFilter:['class']})
  range.addEventListener('input',sync)
  panel.classList.add('sound-enhanced')
  return ()=>{
   range.removeEventListener('input',sync)
   watch.disconnect();panel.classList.remove('sound-enhanced')
  }
 },[])
 const theme=document.body.classList.contains('night')?'dark':'light'
 const color=theme==='dark'?'#ff874d':'#fa6728'
 return <>
  {buttons.map(b=><div className="sound-switch" key={b.dataset.sound}>
   <Switch label={b.textContent} labelSide="left" theme={theme} size="sm" color={color}
    checked={b.getAttribute('aria-pressed')==='true'}
    onChange={value=>{if(value!==(b.getAttribute('aria-pressed')==='true'))b.click()}}/>
  </div>)}
  <div className="sound-range"><RangeSlider theme={theme} color={color} label="音量" size="sm"
   value={Number(range.value)} onChange={v=>{range.value=String(v);range.dispatchEvent(new Event('input',{bubbles:true}))}}/></div>
 </>
}

function mountSound(panel){
 const mount=document.createElement('div')
 mount.className='sound-widgets'
 const buttons=Array.from(panel.querySelectorAll('[data-sound]'))
 const range=panel.querySelector('input[type="range"]')
 if(!buttons.length||!range)return
 panel.insertBefore(mount,buttons[0])
 createRoot(mount).render(<AudioControls panel={panel} buttons={buttons} range={range}/>)
}

function mountLens(host,buttons){
 if(!getGlassEngine())return null
 const root=createRoot(document.createElement('div'))
 const highlight=document.createElement('span')
 highlight.setAttribute('data-glass-highlight','')
 highlight.setAttribute('aria-hidden','true')
 host.dataset.glassHost=''
 host.setAttribute('role','radiogroup')
 host.classList.add('original-lens')
 let last
 function sync(){
  const active=buttons.find(b=>b.getAttribute('aria-pressed')==='true')
  if(!active||last===active)return
  last=active
  for(const b of buttons){
   b.setAttribute('role','radio')
   b.setAttribute('aria-checked',String(b===active))
   b.tabIndex=b===active?0:-1
  }
  active.prepend(highlight)
  root.render(createPortal(<GlassLens value={buttons.indexOf(active)}/>,host))
 }
 sync()
 return {sync,dispose(){
  root.unmount();highlight.remove();host.classList.remove('original-lens')
  host.removeAttribute('data-glass-host');host.setAttribute('role','group')
  for(const b of buttons){b.removeAttribute('role');b.removeAttribute('aria-checked');b.removeAttribute('tabindex')}
 }}
}
const marks=[
 'M3 14h18M6 14a6 6 0 0 1 12 0M12 2v2M4 6l2 2m14-2-2 2M5 18h14M9 21h6',
 'M11 3q0 8 8 9-8 0-8 9-1-8-9-9 8-1 9-9ZM19 2v6m-3-3h6m-2 12v4m-2-2h4',
 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M4 8q9 0 12 12M8 4q0 9 12 12M6 18 18 6',
 'M3 21l14-14M6 18Q1 6 20 3Q22 16 13 17l-4 1Zm7-7h6'
]
const labels=['海边','烟火','赛点','飞鸟']
const options=labels.map((label,i)=>({label,value:String(i),icon:<svg viewBox="0 0 24 24"><path d={marks[i]}/></svg>}))
function Exhibition({index,select,href,dock,slides}){
 return <>
  <GlassButton asChild material="clear" tint={.18} size="lg" className="action-soft">
   <a href={href}>欣赏原作　↗</a>
  </GlassButton>
  <GlassButton asChild material="clear" tint={.08} size="lg" className="action-soft">
   <a className="all-lights" href="#cinema">进入放映室</a>
  </GlassButton>
  {createPortal(<Studio slides={slides} index={index} select={select}/>,document.querySelector(".room-ui"))}
  {createPortal(<>
   <GlassCard tint={.12} blur={9} className="carousel-glass" optics={{borderAlpha:.6,borderWidth:1,borderColor:'#fff'}}>
    <GlassTabs aria-label="选择光影作品" value={String(index)} onValueChange={v=>select(Number(v))}
     className="carousel-track" highlightClassName="carousel-pill" options={options}/>
   </GlassCard>
   <div className="frame-controls">
    <span className="reel-count"><GlassCounter value={index+1} format={{minimumIntegerDigits:2}}/> <span>/ 04</span></span>
    {[-1,1].map(dir=><GlassButton key={dir} className="frame-step" tint={.16} aria-label={dir<0?'上一幅':'下一幅'}
     onClick={()=>select(index+dir)}><svg viewBox="0 0 24 24"><path d={dir<0?'m14 5-7 7 7 7':'m10 5 7 7-7 7'}/></svg></GlassButton>)}
   </div>
  </>,dock)}
 </>
}
function mountActions(host,dock,select,slides){
 const root=createRoot(host)
 return {
  update(index,href){root.render(<Exhibition slides={slides} index={index} select={select} href={href} dock={dock}/>)},
  dispose(){root.unmount()}
 }
}
function sweepTheme(button,liquid,change){
 return sweepPage({...sweepFrom(button,'center'),work:Promise.resolve(),change,
  colors:liquid?['#394594','#8585fa','#bfe6ff','#f3faff']:['#b24e38','#ff935d','#ffdba6','#fffaf0'],
  tune:{gather:260,snap:210,run:950,release:540}})
}
window.sketchWidgets={mountLens,mountSound,mountActions,sweepTheme}
