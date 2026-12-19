import {createRoot} from 'react-dom/client'
import {useEffect,useState} from 'react'
const families={
 'glass-button':['玻璃按钮','按住按钮，缓慢拖动，松手看它回弹。'],
 'glass-action-button':['水滴按钮','点击右侧水滴，观察合并、等待和完成的过程。'],
 'glass-button-group':['组合工具栏','切换工具，试试方向键和连续按压。'],
 'glass-slide-to-confirm':['滑动确认','拖动滑块到终点，中途松手会复位。'],
 'glass-badge':['流动徽标','观察文字经过玻璃表面时的变化。'],
 'glass-card':['玻璃卡片','移动指针，观察卡片边缘的光线和背景折射。'],
 'glass-tabs':['滑动选项','点击或拖动选中项，看滑块如何放大沿途的文字。'],
 'glass-carousel':['轮播画廊','拖动图片，或用方向按钮翻看下一张。'],
 'glass-accordion':['折叠面板','展开一项，观察不同内容高度之间的过渡。'],
 'glass-dropdown-menu':['下拉菜单','点击触发按钮展开操作列表。'],
 'glass-menu':['弹性菜单','打开菜单，移动到另一项，再点击空白处收起。'],
 'glass-popover':['气泡浮层','打开小浮窗，看看它如何从按钮展开。'],
 'glass-dialog':['玻璃对话框','打开弹窗，试试键盘焦点和退出操作。'],
 'glass-toast':['消息提示','连续触发几次通知，展开后可以滑动移除。'],
 'glass-sweep':['波纹过场','触发示例操作，观察波纹扫过页面。'],
 'glass-search':['分层搜索','打开搜索框，输入英文关键词试试。'],
 'glass-input':['输入框','输入文字，观察清除按钮的出现和收回。'],
 'glass-select':['液态选择器','打开选项，观察浮层和触发器之间的连接。'],
 'glass-date-reel':['滚轮日期','拖动或滚动日期，也可以直接输入数字。'],
 'range-slider':['范围滑块','按住滑块，左右拖动，观察轨道的放大折射。'],
 'switch':['开关','点一下，或捏住开关拖动后松开。'],
 'checkbox':['复选框','勾选和取消，观察玻璃盖下的对勾。']
}
const labels={basic:'基础',colors:'配色',tiles:'分块',reset:'重置',dock:'底栏',inline:'行内',palette:'色板',product:'产品',tint:'着色',clear:'透明',corners:'圆角',split:'分离',vertical:'竖向',link:'链接',props:'参数',pull:'拉伸',scrim:'遮罩',tinted:'彩色',widgets:'小组件',alert:'警告',stack:'叠放',group:'组合',stretch:'延展',options:'选项',sides:'方向',compact:'紧凑',mirror:'镜面',icons:'图标',custom:'自定义',types:'类型'}
const groups=Object.keys(families)
const entries=Object.keys(demos).map(id=>{
 const family=groups.filter(k=>id===k||id.startsWith(k+'-')).sort((a,b)=>b.length-a.length)[0]
 const variant=id.slice(family.length+1)
 return {id,family,variant:labels[variant]||variant||'基础'}
}).sort((a,b)=>groups.indexOf(a.family)-groups.indexOf(b.family))
const current=()=>entries.find(x=>x.id===location.hash.slice(1))||entries[0]
const number=n=>String(n).padStart(2,'0')
function Gallery(){
 const [item,setItem]=useState(current),[dark,setDark]=useState(()=>{try{return localStorage.momoTheme==='night'}catch{return false}})
 const [nonce,setNonce]=useState(0)
 useEffect(()=>{
  const sync=()=>setItem(current())
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[])
 useEffect(()=>{
  const nav=document.querySelector('.showcase nav')
  const active=nav.querySelector('[aria-current]')
  const a=active.getBoundingClientRect(),n=nav.getBoundingClientRect()
  if(a.bottom>n.bottom||a.top<n.top)nav.scrollTop+=a.top-n.top-48
  if(a.right>n.right||a.left<n.left)nav.scrollLeft+=a.left-n.left-12
 },[item.family])
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark])
 const index=entries.indexOf(item),[name,hint]=families[item.family],Demo=demos[item.id]
 const jump=delta=>'#'+entries[(index+delta+entries.length)%entries.length].id
 return <div className="showcase">
  <header><a href="index.html">← 回到速写簿</a><span>CSQ666　/　Material studies</span><button onClick={()=>setDark(!dark)}>{dark?'☀ 日间':'☾ 夜间'}</button></header>
  <aside><h1>玻璃样本册<span>.</span></h1><p>{groups.length} 类组件　·　{entries.length} 个示例</p>
   <nav>{groups.map((g,i)=><a key={g} href={'#'+entries.find(x=>x.family===g).id} aria-current={g===item.family?'page':undefined}><span>{number(i+1)}</span>{families[g][0]}<small>{entries.filter(x=>x.family===g).length}</small></a>)}</nav>
  </aside>
  <main>
   <div className="sample-head"><div><span>{number(index+1)} / {entries.length}</span><h2>{name}</h2></div>
   <div className="flip"><a aria-label="上一个" href={jump(-1)}>←</a><a aria-label="下一个" href={jump(1)}>→</a></div></div>
   <div className="variations">{entries.filter(x=>x.family===item.family).map(x=><a key={x.id} href={'#'+x.id} aria-current={x===item?'true':undefined}>{x.variant}</a>)}</div>
   <div className="sample-stage" data-example={item.id} onClickCapture={e=>{if(e.target.closest('a[href="/docs"]')){e.preventDefault();location.hash='glass-button-props'}}}>
    <Demo key={item.id+nonce}/>
   </div>
   <div className="sample-info"><p>{hint}</p><button onClick={()=>setNonce(nonce+1)}>重置 ↻</button></div>
   <div className="sample-credit">仅作交互演示，示例中的付款和提交均为模拟。<a href={'https://github.com/bilalgursen/liquid-glass/blob/eb79ea775ff7f099145a2731c4468dc756337fbf/src/docs/demos/'+item.id+'.tsx'} target="_blank" rel="noreferrer">原版源码 ↗</a></div>
  </main></div>
}
createRoot(document.getElementById('samples')).render(<Gallery/>)
