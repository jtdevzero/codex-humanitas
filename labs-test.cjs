const {chromium}=require('playwright'),fs=require('fs'),url=require('url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [1360,360,390,768,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:970},reducedMotion:'reduce'})
 page.on('pageerror',e=>{console.error(e);process.exitCode=1})
 for(const en of [false,true]){
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#lab-10'+(en?'-en':''))
 await page.reload();await page.waitForSelector('#figure15',{timeout:5000})
 if(!en&&[1360,360].includes(width))for(let i=0;i<6;i++){
 await page.evaluate(j=>atlasLab(j),i);await page.screenshot({path:'tests/lab'+width+'-'+i+'.jpg',fullPage:true})
 }
 await page.evaluate('('+fs.readFileSync('src/labcheck.js','utf8')+')('+en+')')
 }
 console.log(width,'B10–15 OK');await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
