const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('url')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 try{
 for(const width of [1360,390,360,768,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:1000},reducedMotion:'reduce'})
 const errors=[]
 page.setDefaultTimeout(4500);page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href)
 const q=s=>page.locator(s),click=s=>q(s).click(),e=f=>page.evaluate(f)
 const shot=async n=>{await e(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>x.decode()))});await page.waitForTimeout(100);assert.ok(await e(()=>document.documentElement.scrollWidth<=innerWidth+1),n+' overflow');if(width===1360||width===390)await page.screenshot({path:'tests/B7-visit-'+width+'-'+n+'.jpg',quality:92,fullPage:true})}
 await q('#mapSheet img').waitFor()
 await shot('panorama')
 await click('#mapLens');if(width===1360){await page.mouse.move(260,507);await shot('lens')}
 await page.keyboard.press('ArrowRight')
 assert.equal(await q('#mapGlass').isVisible(),true)
 await page.keyboard.press('Escape')
 assert.equal(await q('#mapGlass').isVisible(),false)
 await click('#mapFull');await page.keyboard.press('Escape')
 await click('#g-lang');assert.equal(await q('#gallery').getAttribute('lang'),'en')
 await shot('english');await click('#g-lang')
 for(let j=0;j<6;j++){
 await q('.mapRibbon button').nth(j).click()
 await click('#visitStation');if(j===2)await shot('garden');if(j===4)await shot('oven')
 assert.equal(await e(()=>galleryPage),[0,1,2,2,3,4][j])
 if(j===0){
 await click('.studyInsert summary');await click('.studyInsert button')
 assert.equal(await q('.studyInsert button').getAttribute('aria-pressed'),'true')
 await shot('contours');await click('.studyInsert button');await shot('terrain')
 }
 if(j===1){
 await click('.studyInsert summary')
 await q('.studyInsert button').nth(2).click()
 await shot('mill')
 await q('.millView button').first().click();assert.equal(await e(()=>insideMill),false)
 await q('.millView button').last().click();assert.equal(await e(()=>insideMill),true)
 }
 if(j===5){await shot('shed');assert.equal(await q('.shedDiagram text').count(),6)}
 await click('#showMap')
 }
 await click('#tour');await click('#showMap');await click('#g-book')
 await q('.villageLink').waitFor()
 assert.deepEqual(errors,[])
 console.log(width,'PASS panorama, HU/EN, zoom, 6 stations, contour, mill, labels, book')
 await page.close()
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
