const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('url')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 try{
 for(const width of [1360,390,360,768,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:1010},reducedMotion:'reduce'})
 const errors=[]
 page.setDefaultTimeout(5000);page.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href)
 const q=s=>page.locator(s),click=s=>q(s).click(),e=f=>page.evaluate(f)
 const shot=async n=>{await e(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(x=>x.decode()))});await page.waitForTimeout(100);assert.ok(await e(()=>document.documentElement.scrollWidth<=innerWidth+1),n+' overflow');if(width===1360||width===390)await page.screenshot({path:'tests/B7-heat-'+width+'-'+n+'.jpg',quality:92,fullPage:true})}
 await click('#newHeat');await shot('house')
 await q('.heatPin').nth(1).click();await shot('roof')
 await q('.heatPin').nth(2).click();await shot('air')
 await click('#heatIndex summary');await click('[data-heat="50"]');await shot('pots')
 await click('#heatIndex summary');await click('[data-heat="93"]')
 await click('#ovenTab');await q('.heatPin').nth(1).click()
 await q('.heatLevels button').nth(1).click();await shot('oven')
 await click('#layerSwitch')
 assert.equal(await q('.heatPin').first().isVisible(),false)
 await click('#layerSwitch')
 await click('#g-lang');assert.equal(await q('.heatLevels button').nth(1).getAttribute('aria-pressed'),'true')
 await shot('english');await click('#g-lang')
 await e(()=>{
 const ck=(val,m)=>{if(!val)throw Error(m)}
 for(let i=0;i<2;i++){
 openHearth(i)
 document.querySelectorAll('.heatPin').forEach((b,j)=>{
 b.click();ck($('heatScene').querySelectorAll('svg path').length>=3,'layer '+j)
 ck(b.getAttribute('aria-pressed')==='true','pin '+j)
 })
 }
 const unique=new Set()
 for(const en of [false,true]){
 galleryEn=en;openHearth(0,87)
 document.querySelectorAll('[data-heat]').forEach((_,j)=>{
 document.querySelectorAll('[data-heat]')[j].click()
 document.querySelectorAll('.heatLevels button').forEach(b=>{b.click();unique.add(document.querySelector('.heatProse').textContent)})
 const slider=$('heatRange')
 const form=$('guessHeat').querySelector('form'),guess=v=>{form.elements.prediction.value=v;form.requestSubmit()}
 const score=()=>solvedHeat.get(d).size,before=score()
 guess('');guess('broken');guess('999999')
 ck(score()===before,'invalid or wrong answer')
 const y=[167.2,15,320,1600,480,66.8,49,-5,22.6,45,13,1,30,273.15,4,-20,27.5,1,5,64][j]
 guess(String(y).replace('.',','));guess(String(y))
 ck(score()===(en?20:j+1)&&solvedHeat.get(d).has(j===0?50:j+83),'answer '+j)
 for(const n of [slider.min,slider.max,slider.defaultValue]){
 slider.value=n;slider.oninput()
 ck(!/NaN|undefined|Infinity/.test($('tryHeat').innerHTML),'model '+j)
 }
 $('resetHeat').click()
 ck(slider.value===slider.defaultValue,'reset '+j)
 ck(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+j)
 })
 }
 ck(unique.size===120,'depth '+unique.size)
 galleryEn=false;openHearth(0,99)
 const slider=$('heatRange')
 for(const [x,y] of [[0,80],[10,50],[20,35],[30,27.5]]){
 slider.value=x;slider.oninput()
 ck($('tryHeat').querySelector('output').innerText.replace(',','.').includes(y+' °C'),'coffee '+x)
 }
 })
 await click('#guessHeat summary');await q('#guessHeat input').fill('27,5');await click('#guessHeat button')
 await shot('coffee')
 await click('#readHeat');await q('.openThermal').waitFor()
 await e(()=>{
 for(const l of ['hu','en'])for(let n of [50,...Array.from({length:19},(_,i)=>84+i)]){
 lang=l;go('Lap',n-1)
 document.querySelectorAll('.heatLevels button').forEach((b,j)=>{b.click();if(document.querySelector('.heatProse').textContent!==heatLessons[n===50?19:n-84][2+2*j+Number(l==='en')])throw Error('article '+n)})
 }
 lang='hu';go('Lap',98)
 })
 await click('.openThermal')
 assert.ok(page.url().endsWith('#heat-oven-99'))
 await page.reload();await q('#lessonCard').waitFor()
 await click('#baker');await q('.heatLaunch button').first().click();await click('#showMap')
 await q('#mapSheet').waitFor()
 assert.deepEqual(errors,[])
 console.log(width,'PASS 120 unique readings, 40 article checks, 20 prediction keys in HU and EN, 10 details, models, coffee, reset, hash and return')
 await page.close()
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
