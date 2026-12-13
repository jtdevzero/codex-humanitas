const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('url')
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 const t=await b.newPage({offline:true,reducedMotion:'reduce'}),errors=[]
 t.on('pageerror',err=>errors.push(err.message))
 t.setDefaultTimeout(4000)
 const e=x=>t.evaluate(x)
 await t.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#cases')
 await t.waitForSelector('#caseStage')
 for(const w of [360,390,768,1360,1920]){
 await t.setViewportSize({width:w,height:820})
 await e("go('Keresés')")
 await t.selectOption('#kind',{index:5});await t.fill('#q','a')
 const item=t.locator('#results .row').nth(14)
 await item.scrollIntoViewIfNeeded();await item.focus()
 const snapshot=()=>e("[$('q').value,$('kind').selectedIndex,scrollY,$('results').scrollTop,document.activeElement.innerText]")
 const before=await snapshot()
 await item.press('Enter')
 await t.getByText('↶ Keresés',{exact:true}).click()
 assert.deepEqual(await snapshot(),before)
 for(const en of [false,true]){
 await e("caseEnglish="+en+";casePick()")
 await t.locator('#caseStage button').first().press('Enter')
 const read=t.locator('#caseStage button').last()
 await read.scrollIntoViewIfNeeded();await read.focus()
 const y=await e('scrollY')
 await read.press('Enter')
 await t.getByText('↶ Esetkönyv',{exact:true}).click()
 assert.ok(await e("document.activeElement===Array.from($('caseStage').querySelectorAll('button')).at(-1)"))
 assert.equal(await e('scrollY'),y)
 assert.equal(await e('document.documentElement.scrollWidth<=innerWidth'),true)
 }
 console.log(w,'search + case HU/EN OK')
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
