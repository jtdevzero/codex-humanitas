const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=require('url')
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 for(const mode of ['sync','async']){
 const t=await b.newPage({offline:true}),errors=[]
 t.on('pageerror',err=>errors.push(err.message))
 t.setDefaultTimeout(2800)
 await t.addInitScript(mode=>{
 const deny=()=>{throw new DOMException('Denied','SecurityError')}
 Object.defineProperty(window,'localStorage',{get:deny})
 Object.defineProperty(window,'indexedDB',{get:mode==='sync'?deny:()=>({open(){const r={};setTimeout(()=>r.onerror(),10);return r}})})
 },mode)
 await t.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#CH-099-en')
 await t.locator('#warning button').waitFor()
 await t.waitForTimeout(300)
 assert.deepEqual(await t.evaluate('[view,p,lang]'),['Lap',98,'en'])
 await t.evaluate("d.notes[98]='test-ő';save()")
 const dl=t.waitForEvent('download')
 await t.click('#warning button')
 assert.equal(JSON.parse(fs.readFileSync(await (await dl).path())).notes[98],'test-ő')
 assert.deepEqual(errors,[])
 await t.close();console.log(mode,'storage denial + deep link + JSON OK')
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
