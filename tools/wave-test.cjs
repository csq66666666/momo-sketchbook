const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url')
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1000,height:720},deviceScaleFactor:.56,reducedMotion:'no-preference'})
p.setDefaultTimeout(25000)
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.addInitScript(()=>sessionStorage.setItem('csq-cover-seen','1'))
await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href)



await p.evaluate(async()=>{
 await window.loadSketchWidgets()
 window.events=[]
 new MutationObserver(rs=>{for(const r of rs)for(const el of r.addedNodes)if(el.matches?.('[data-sweep-band],[data-wave-fallback]'))events.push([el.tagName,Math.round(performance.now())])}).observe(document.body,{childList:true})
 window.choose=m=>document.querySelector('#skin-picker [data-mode='+m+']').click()
 choose('liquid')
})
const modes=['liquid','ink','liquid']
for(const [i,mode] of modes.entries()){
 await p.waitForFunction(m=>(document.documentElement.dataset.skin||'ink')===m,mode,{timeout:12500})
 const waves=await p.evaluate(()=>events)
 require('node:assert/strict').equal(waves.length,i+1)
 console.log(mode,waves[i])
 if(i+1<modes.length)await p.evaluate(m=>choose(m),modes[i+1])
}
}finally{await b.close()}})()
