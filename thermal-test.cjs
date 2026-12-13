const {chromium}=require('playwright'),url=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 try{
 for(const width of [360,390,768,1360,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:960}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#CH-099')
 await page.waitForSelector('#fieldDelta',{state:'attached',timeout:4500}).catch(e=>{throw Error(errors.join()||e.message)})
 await page.evaluate(()=>{
 const check=(v,m)=>{if(!v)throw Error(m+' '+p+' '+lang)}
 for(const l of ['hu','en']){
 lang=l
 const art=new Set()
 for(let j=64;j<102;j++){
 go('Lap',j)
 const r=$('river'),[min,max,base]=waterData[j-64][6].split(',').map(Number)
 check($('fieldDelta').innerText.includes('A · '),'init')
 if(j>=83)art.add(document.querySelector('.thermalArt').innerHTML)
 flowChange(min)
 $('fieldPin').click()
 const hold=$('fieldDelta').firstElementChild.innerText
 flowChange(max)
 check(hold===$('fieldDelta').firstElementChild.innerText&&hold.startsWith('A · '+min+' '),'pin')
 check($('fieldDelta').children[1].innerText.startsWith('B · '+max+' '),'end')
 check(!/NaN|undefined|Infinity/.test($('fieldDelta').innerHTML+$('thermalMount').innerHTML),'invalid')
 check(document.documentElement.scrollWidth<=innerWidth+2,'overflow')
 $('fieldReset').click()
 check(+r.value===base&&$('fieldDelta').firstElementChild.innerText.startsWith('A · '+base+' '),'reset')
 }
 check(art.size===19,'drawings')
 }
 lang='hu';go('Lap',98)
 })
 if(width===1360)await page.locator('.hydro .scale').first().screenshot({path:'tests/B7-coffee.jpg'})
 assert.deepEqual(errors,[])
 console.log(width,'PASS 38 HU EN pin/change/reset, 19 thermal scenes per language')
 await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
