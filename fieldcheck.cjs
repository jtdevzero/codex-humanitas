const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=require('url')
// Independent arithmetic based on the printed data and units of the 38 examples.
function reference(x){return [
 2e6*(x/1000),x<=12?0:x-12,112-x,x*10,100*(100/x),100*Math.pow(x,-1/3),
 x*.001,x-6,6/x,(x*.01)*.1/1e-6,1/(x*.001),x*.05,x-80,20*x,x-12,.4*x,10/(x*.1),5e4*x*.01,x-600,
 65-x,20*x,100*(x*x/90000)**2,x*40000/1000,334*x/1000,2450*x/1000,x-90,2260*x/1000,9*x/100,2.6/(x/100),12/(x+2),10+30*x/(100+x),273.15+x,Math.max(x-22,22-x),x-30,20+60/Math.pow(2,x*.1),1000*1e-5*x,x+1,Math.pow(2,x)
]}
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 const t=await b.newPage({offline:true})
 await t.goto(url.pathToFileURL(process.cwd()+'/index.html').href+'#CH-065')
 await t.waitForSelector('#river')
 const result=await t.evaluate(()=>hydrology.map((fn,i)=>{
 lang='hu';go('Lap',64+i)
 const r=$('river'),values=[+r.min,+r.defaultValue,+r.max]
 return values.map(x=>[x,fn(x)])
 }))
 assert.equal(result.length,38)
 let rows=['id,input,expected,actual,pass']
 result.forEach((items,i)=>items.forEach(([x,y])=>{
 const ref=reference(x)[i],pass=Math.abs(ref-y)<1e-8
 rows.push(['CH-'+String(i+65).padStart(3,'0'),x,ref,y,pass].join(','))
 if(!pass)console.error(rows.at(-1))
 }))
 fs.writeFileSync('tests/field.csv',rows.join('\n'))
 assert.ok(rows.every(r=>!r.endsWith('false')))
 console.log('114 independent values OK')
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
