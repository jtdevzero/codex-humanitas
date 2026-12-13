const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=require('url')
const src=name=>fs.readFileSync('src/'+name,'utf8')
const fixture=name=>Function('return ('+src(name+'.py').split('"""')[1]+')')()
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 const t=await b.newPage({offline:true,reducedMotion:'reduce'}),errors=[]
 t.on('pageerror',err=>errors.push(err.message))
 await t.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#CH-099')
 await t.waitForSelector('#river')
 const cases=src('cases.txt').trimEnd().split(/\r?\n/).map(x=>x.split('|'))
 assert.equal(new Set(cases.flat()).size,1512)
 assert.deepEqual(await t.evaluate('caseData'),cases)
 for(let lang of ['hu','en']){
 for(let i=0;i<378;i+=30)assert.ok(await t.evaluate(fixture('cases'),[lang,i]))
 for(let i=0;i<480;i+=40)assert.ok(await t.evaluate(fixture('folio'),[i,lang]))
 console.log(lang,'378 cases + 480 folios OK')
 }
 for(let i=0;i<480;i+=40)assert.ok(await t.evaluate(fixture('drills'),i))
 console.log('960 drills with retries OK')
 const expected=JSON.parse(src('water.py').match(/expected=(.*)/)[1].replaceAll(',.',',0.'))
 for(let width of [360,390,768,1360,1920]){
 await t.setViewportSize({width,height:880})
 for(let en of [false,true])assert.ok(await t.evaluate(fixture('round'),en))
 const bad=await t.evaluate(values=>{
 const failed=[]
 for(let i=0;i<values.length;i++)for(let l of ['hu','en']){
 lang=l;go('Lap',64+i)
 const control=$('river')
 if(Math.abs(hydrology[i](+control.value)-values[i])>=.00001)failed.push([i,l,'default'])
 for(let key of ['min','max']){
 control.value=control[key];control.dispatchEvent(new Event('input'))
 if(/Infinity|NaN|undefined/.test(document.querySelector('.hydro').innerHTML)||document.documentElement.scrollWidth>innerWidth)failed.push([i,l,key])
 }
 document.querySelector('.scale #fieldReset').click()
 if($('river').value!==$('river').defaultValue)failed.push([i,l,'reset'])
 }
 return failed
 },expected)
 assert.deepEqual(bad,[])
 console.log(width,'23 pools, 38 field studies HU + EN OK')
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})


