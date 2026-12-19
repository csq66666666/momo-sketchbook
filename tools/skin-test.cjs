const {chromium}=require('playwright-core')
const path=require('node:path'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const url=name=>pathToFileURL(path.resolve(__dirname,'..',name+'.html')).href
async function run(){
 const b=await chromium.launch({channel:'chrome',args:process.env.NO_GL?['--disable-webgl']:['--enable-unsafe-swiftshader']})
 try{
  const page=await b.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'})
  page.setDefaultTimeout(16000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>sessionStorage.setItem('csq-cover-seen','1'))
  await page.goto(url('index'))
  const theme=()=>page.getAttribute('html','data-skin')
  const snap=async name=>{
   if(process.env.SCREENSHOTS)await page.screenshot({path:path.resolve(__dirname,'../dist',name+'.png')})
  }
  const switchStyle=()=>page.click('#skin-switch')
  assert.equal(await theme(),null)
  await switchStyle()
  assert.equal(await theme(),'liquid')
  await page.waitForSelector('.studio-actions a')
  await page.waitForSelector('.frame-picture img[src]')
  const night=await page.getAttribute('#theme','aria-pressed')
  await page.click('#theme')
  assert.notEqual(await page.getAttribute('#theme','aria-pressed'),night)
  assert.equal(await theme(),'liquid')
  await page.click('.frame-controls button:last-child')
  await page.waitForSelector('.studio-actions a[href$="shot-58"]')
  await page.click('.studio-actions a:first-child')
  await page.waitForSelector('#viewer[open]')
  await page.keyboard.press('Escape')
  assert.equal(await theme(),'liquid')
  await page.goto(url('index'))
  await page.waitForSelector('.studio-actions a')
  assert.equal(await theme(),'liquid')
  for(const width of [1440,1100,1024,961,820,760,520,390,360,320]){
   await page.setViewportSize({width,height:844})
   for(const mode of ['liquid','ink']){
    const problems=await page.evaluate(()=>{
     const els=[...document.querySelectorAll('body>header>*')].map(e=>[e.className||e.id||e.tagName,e.getBoundingClientRect()])
     return els.filter(([name,r])=>r.left<0||r.right>innerWidth+1||els.some(([n,b])=>n!==name&&r.left<b.right-1&&r.right>b.left+1&&r.top<b.bottom-1&&r.bottom>b.top+1)).map(([n])=>n)
    })
    if(problems.length)console.log(width,mode,problems)
    if(width===390)await snap(mode+'-mobile')
    await switchStyle()
   }
  }
  await page.setViewportSize({width:1360,height:920})
  await switchStyle()
  await page.waitForSelector('.hero .art')
  await page.waitForSelector('.particle-title')
  await switchStyle()
  for(const route of ['works','notes','media','about','garden','search','wall','note-1']){
   await page.setViewportSize({width:1360,height:920})
   await page.goto(url(route))
   if(route==='works'){
    await page.click('.prism-cover[aria-label="查看光影实验室"]')
    await page.waitForSelector('dialog[open]')
    await page.keyboard.press('Escape')
    await page.locator('.prism-tabs [role=radio]').last().click()
    await page.waitForSelector('.prism-copy a[href="radio.html"]')
    await switchStyle()
    await page.waitForSelector('#artwork')
    await switchStyle()
    await page.waitForSelector('.prism-copy a[href="radio.html"]')
   }
   if(route==='notes'){
    await page.waitForSelector('.prism-reader')
    await page.hover('#notes .list a[href="note-1.html"]')
    await page.waitForSelector('.prism-reader a[href="note-1.html"]')
    await page.fill('.note-find input','收集星期天')
    await page.waitForSelector('.prism-reader a[href="note-3.html"]')
   }
   if(route==='about'){
    await page.locator('.prism-fold button').nth(1).click()
    await page.waitForSelector('.prism-stack a[href*="RL-STACFORCE"]')
   }
   if(route==='media'||route==='note-1'){
    const slider=page.locator('.liquid-kit [role=slider]')
    await slider.waitFor({state:'attached'})
    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await page.waitForFunction(isPhoto=>document.querySelector('main').style.getPropertyValue(isPhoto?'--columns':'--reading-size')===(isPhoto?'3':'19px'),route==='media')
   }
   assert.equal(await theme(),'liquid')
   assert(await page.isVisible('#skin-switch'))
   await page.setViewportSize({width:390,height:844})
   const w=await page.evaluate(()=>document.documentElement.scrollWidth)
   assert(w<=390,route+' overflow '+w)
  }
  assert.deepEqual(errors,[])
  console.log('OK: theme, lamp, reel, reload, navigation and return to ink')
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
