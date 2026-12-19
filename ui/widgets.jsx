import {createRoot} from 'react-dom/client'
import {createPortal} from 'react-dom'
import {useLayoutEffect,useState} from 'react'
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
window.sketchWidgets={mountLens,mountSound}
