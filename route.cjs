const assert=require('node:assert/strict')
module.exports=async(t,local,b)=>{
 const q=s=>t.locator(s),click=s=>q(s).click(),e=x=>t.evaluate(x)
 for(let w of [360,390,768,1360,1920])for(let lang of ['hu','en']){
 await t.setViewportSize({width:w,height:850})
 await t.goto(local('index.html')+'#village'+(lang==='en'?'-en':''));await t.reload()
 await q('.pin').nth(2).click()
 await q('#streamOpen').press('Enter')
 for(let j=0;j<5;j++){
 await q('[data-part]').nth(j).press('Enter')
 assert.ok(await e("document.querySelector('#stream').scrollWidth<=document.querySelector('#stream').clientWidth+1"))
 if([360,1360].includes(w)&&[0,3,4].includes(j))await q('#stream').screenshot({path:'tests/'+lang+w+'-'+j+'.png'})
 if(j===2&&w===1360){
 await click('#model3d')
 const frame=t.frameLocator('#stream iframe')
 await frame.locator('#model[data-ready],#fallback:not([hidden])').first().waitFor()
 await frame.locator('#speed').press('End')
 await frame.locator('#spread').press('End')
 await frame.locator('#parts button').last().click()
 await frame.locator('#model').press('ArrowRight')
 await frame.locator('#plus').click();await frame.locator('#play').click()
 const state=()=>e("document.querySelector('#stream iframe').contentWindow.readWheel()")
 const initial=await state()
 for(let n=0;n<2;n++){
 await click('#switchLang')
 await frame.locator('#model[data-ready]').waitFor()
 const after=await state()
 for(let k of ['active','yaw','pitch','zoom','speed','spread','playing'])assert.equal(after[k],initial[k],k)
 }
 console.log(lang,await frame.locator('h1').innerText(),await frame.locator('#model').isVisible())
 }
 }
 for(let [key,n] of [['',40],['Home',120],['End',30]]){
 if(key)await q('#ratio').press(key)
 assert.ok((await q('#result').innerText()).includes('= '+n+' '))
 }
 await q('#process summary').click();assert.equal(await q('#process svg').count(),4)
 await q('#history summary').click();assert.equal(await q('#history svg').count(),3)
 assert.equal(await q('#history li').count(),4)
 assert.match(await q('#history').innerText(),/1797[\s\S]+1842[\s\S]+1848/)
 if(w===1360)await q('.mill-record').screenshot({path:'tests/history-'+lang+'.png'})
 await click('#motion');await t.waitForTimeout(70);await click('#motion')
 await click('#zero');assert.equal(await q('#ratio').inputValue(),'36')
 await q('#ratio').press('ArrowRight')
 await click('[data-ans="1"]');await click('[data-ans="0"]')
 await click('#motion')
 await click('#switchLang');assert.equal(await q('#ratio').inputValue(),'37')
 assert.ok(await e("document.querySelector('#history').open"))
 assert.match(await q('#motion').innerText(),/Pause|Szünet/)
 assert.match(await q('#verdict').innerText(),/60/)
 if(w!==390)await click('#switchLang')
 await click('#leave')
 await t.waitForTimeout(60)
 assert.ok(await e("villageN===2&&document.activeElement.id==='streamOpen'"))
 if(w===390)assert.equal(await e('location.hash'),lang==='hu'?'#village-en':'#village')
 console.log(w,lang,'OK')
 }
}
