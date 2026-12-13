const {chromium}=require('playwright'),fs=require('fs'),url=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 console.log('Engine',b.version())
 try{
 for(const width of [360,390,768,1360,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:1050}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#plate-1')
 await page.waitForSelector('#g-study',{timeout:6000}).catch(e=>{throw Error(errors.join()||e.message)})
 await page.evaluate(()=>{
 const check=(x,msg)=>{if(!x)throw Error(msg)}
 const ref=[24000,12,1.5,70,35,40,40,72,86,16,600,30,60,3,80,12,6,35,30]
 const ends=[40000,0,4,100,0,96,60,512,73,0,1500,72,100,6,240,30,0,21.875,50]
 const zeros=[0,20,0,40,50,0,0,0,98,40,0,0,0,0,0,0,10,80,0]
 for(let en of [false,true]){
 galleryEn=en;let i=0
 for(let j=0;j<4;j++){
 galleryGoto(j)
 for(const pin of document.querySelectorAll('.g-pin')){
 pin.click()
 const root=$('g-study');root.open=true
 const q=s=>root.querySelector(s),range=q('input'),read=()=>+q('output').dataset.value
 const value=fieldRows[i][6]
 if(!en)check(read()===ref[i],'default '+i+' '+read())
 for(const n of [0,+range.max,2]){range.value=n;range.oninput();check(read()===(n===0?zeros[i]:n===+range.max?ends[i]:+value(n).toFixed(3)),'range '+i)}
 q('.restore').click();check(read()===ref[i],'reset')
 const choices=root.querySelectorAll('.answers button'),correct=Array.from(choices).filter(b=>parseFloat(b.textContent.replace(',','.'))===+value(Math.floor(+range.max*.8)).toFixed(3))
 check(correct.length===1,'key '+i)
 Array.from(choices).find(b=>b!==correct[0]).click()
 check(+q('small span').textContent===(en?19:i),'wrong '+i)
 correct[0].click();correct[0].click()
 check(+q('small span').textContent===(en?19:i+1),'score')
 check(root.scrollWidth<=root.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth,'overflow '+i)
 i++
 }
 }
 lang=en?'en':'hu';go('Lap',64)
 document.querySelectorAll('.depths button')[2].click()
 const lab=document.querySelector('.catchLab'),btns=lab.querySelectorAll('button'),slider=lab.querySelector('input')
 for(let j of [0,1,0])for(let n of [0,12,30]){
 btns[j].click();slider.value=n;slider.oninput()
 check(btns[j].getAttribute('aria-pressed')==='true','pressed');check(lab.querySelector('output').textContent.endsWith('= '+(j?2000:800)*n+' m³'),'catchment')
 }
 }
 galleryEn=false;galleryMemory[0]=0;galleryGoto(0)
 for(let i=0;i<19;i++){
 const a=document.querySelector('.fieldRoute details')
 a.open=true;check(a.querySelector('p').textContent===inquiries[i][1],'inquiry')
 document.querySelectorAll('.fieldRoute button')[1].click()
 }
 check(galleryPage===0&&galleryMemory[0]===0,'round trip')
 galleryGoto(1);document.querySelectorAll('.g-pin')[1].click();$('g-study').open=true;document.querySelector('.restore').click();scrollTo(0,0)
 })
 if([390,1360].includes(width))await page.screenshot({path:'tests/B7-study-'+width+'.jpg',quality:86,fullPage:true})
 await page.click('[data-plate="4"]')
 await page.evaluate(()=>{
 document.querySelectorAll('[data-unit]').forEach((a,i)=>{
 a.click();if(!$('g-structure').innerText.includes([25,31,67,77,123,246][i]+'.'))throw Error('part count')
 })
 })
 await page.click('[data-mode="2"]')
 const frame=page.frameLocator('#g-model iframe')
 await frame.locator('canvas[data-ready],img').first().waitFor({timeout:8000})
 if(await frame.locator('canvas[data-ready]').count()){
 const c=frame.locator('canvas')
 await c.press('ArrowRight')
 await frame.locator('input').fill('85')
 await frame.locator('button').click()
 assert.equal(await frame.locator('input').inputValue(),'0')
 console.log(width,'3D rendered, key, layers and reset OK')
 }else console.log(width,'WebGL fallback')
 assert.deepEqual(errors,[])
 console.log(width,'PASS 19 HU + EN exercises, endpoints, reset, score, retry, overflow and 2 gauges')
 await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
