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
  await page.waitForSelector('.original-light')
  await page.keyboard.press('Escape')
  assert.equal(await theme(),'liquid')
  await page.click('.all-lights')
  await page.waitForSelector('.film-frame')
  await page.locator('.room-tabs [role=radio]').last().click()
  await page.locator('.grade input[role=slider]').first().press('ArrowRight')
  const save=await page.locator('.grade div[role=slider]').boundingBox()
  await page.mouse.move(save.x+22,save.y+save.height/2)
  await page.mouse.down()
  await page.mouse.move(save.x+save.width-5,save.y+save.height/2,{steps:12})
  await page.mouse.up()
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('light-studies'))?.light===101)
  await page.goto(url('index'))
  await page.waitForSelector('.studio-actions a')
  assert.equal(await theme(),'liquid')
  for(const width of [1440,1100,1024,961,820,760,520,390,360,320]){
   await page.setViewportSize({width,height:844})
   const pos=await page.locator('#skin-switch').boundingBox()
   for(const mode of ['liquid','ink']){
    const problems=await page.evaluate(()=>{
     const els=[...document.querySelectorAll('body>header>*')].map(e=>[e.className||e.id||e.tagName,e.getBoundingClientRect()])
     return els.filter(([name,r])=>r.left<0||r.right>innerWidth+1||els.some(([n,b])=>n!==name&&r.left<b.right-1&&r.right>b.left+1&&r.top<b.bottom-1&&r.bottom>b.top+1)).map(([n])=>n)
    })
    assert.deepEqual(await page.locator('#skin-switch').boundingBox(),pos)
    assert.deepEqual(problems,[],width+" "+mode+" header")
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
   await page.waitForSelector('.room-tabs')
   assert(!await page.isVisible('main:not(#light-room)'))
   await switchStyle()
   assert(await page.isVisible('main:not(#light-room)'))
   await switchStyle()
  }
  assert.deepEqual(errors,[])
  console.log('OK: theme, lamp, reel, reload, navigation and return to ink')
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
