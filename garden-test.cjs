const {chromium}=require('playwright'),fs=require('fs'),url=require('url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1360,390,360,768,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:1020}})
 page.on('pageerror',e=>{console.error(e);process.exitCode=1})
 for(const en of [false,true]){
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#garden-122'+(en?'-en':''))
 await page.reload();await page.waitForSelector('#gardenCard',{timeout:5000})
 await page.evaluate("document.querySelector('#heatScene img').decode()")
 if([1360,390].includes(width))await page.screenshot({path:'tests/garden'+width+en+'.jpg',fullPage:true})
 await page.evaluate('('+fs.readFileSync('src/gardencheck.js','utf8')+')('+en+')')
 }
 console.log(width,'OK');await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
