const {chromium}=require('playwright'),fs=require('fs'),url=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:process.env.CHANNEL||'chrome'})
 try{
 const verify=fs.readFileSync('basin-test.js','utf8').replace('async function verifyBasin(){','async function verifyBasin(){const groups=[[48,...Array.from({length:19},(_,j)=>64+j)]];')
 for(const width of [360,390,768,1360,1920]){
 const page=await b.newPage({offline:true,viewport:{width,height:980}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#CH-065')
 await page.waitForSelector('.catchLab',{timeout:6000})
 assert.deepEqual(await page.evaluate('('+verify+')()'),[])
 console.log(width,'20 drawings, 120 texts, language, sliders and overflow PASS')
 const fail=await page.evaluate(async()=>{
 let issues=[]
 for(const l of ['hu','en']){
 lang=l
 for(let i=0;i<480;i++){
 go('Lap',i)
 const root=document.querySelector('main h1')
 if(!root||!root.innerText.trim()||!document.querySelector('.plateReturn')||document.documentElement.scrollWidth>innerWidth+2)issues.push([l,i+1,document.documentElement.scrollWidth])
 if(i%30===0)await new Promise(r=>setTimeout(r,0))
 }
 }
 return issues
 })
 console.log(width,'480 HU + 480 EN article titles, gallery links, overflow',fail.length,fail.slice(0,6))
 assert.deepEqual(errors,[])
 if(fail.length)process.exitCode=1
 await page.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
