const {chromium}=require('playwright'),fs=require('fs'),url=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 try{
 const page=await b.newPage({offline:true,reducedMotion:'reduce',viewport:{width:1360,height:920}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href)
 await page.waitForSelector('#g-book')
 await page.keyboard.press('Enter')
 await page.waitForSelector('.villageLink',{timeout:3500})
 console.log('Keyboard entry OK')
 for(const name of ['moretests','features']){
 const text=fs.readFileSync('src/'+name+'.py','utf8')
 for(const [,label,fn] of text.matchAll(/print\('([a-z]+)',e\("""([\s\S]*?)"""\)\)/g)){
 const result=await page.evaluate('('+fn+')()')
 console.log(label,JSON.stringify(result).slice(0,350))
 if(['english','mapping','depth','atlas','touch'].includes(label))assert.deepEqual(result,[])
 if(label==='terms')assert.deepEqual(result,[1667,0])
 if(label==='models')assert.deepEqual(result,[[],80])
 if(label==='media')assert.deepEqual(result,[416,416,24])
 if(label==='scenarios')assert.deepEqual(result,Array(12).fill([11,true]))
 }
 }
 assert.deepEqual(errors,[])
 console.log('PASS')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
