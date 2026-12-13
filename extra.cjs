const {chromium}=require('playwright'),assert=require('node:assert/strict'),url=require('url')
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 const t=await b.newPage({offline:true,reducedMotion:'reduce'}),errors=[]
 t.on('pageerror',err=>errors.push(err.message))
 t.setDefaultTimeout(5000)
 const open=async f=>{await t.goto(url.pathToFileURL(process.cwd()+'/'+f).href.replace('%23','#'));await t.reload();await t.waitForTimeout(300)}
 const e=x=>t.evaluate(x)
 await open('src/Humanitas-0.9.html')
 await e("go('Lap',7);d.notes[7]='<img src=x> őrlés';save();go('Saját')")
 const dl=t.waitForEvent('download')
 await t.getByText('JSON mentés',{exact:true}).click()
 const buffer=require('fs').readFileSync(await (await dl).path())
 await open('index.html');await e("go('Saját')")
 await t.locator('input[type=file]').setInputFiles({name:'old.json',mimeType:'application/json',buffer})
 await t.getByText('Csere',{exact:true}).click()
 assert.ok(await e("d.notes[7].includes('őrlés')&&document.images.length===0"))
 await e("go('Keresés')");await t.fill('#q','orles');assert.ok(await t.locator('#results .row').count()>0)
 console.log('legacy, search OK')
 const stats=await e(()=>scenarios.map((s,i)=>{d.world=world(i);let k=s[2];move(3);for(let n=0;n<19;n++){let g=d.world;let r=g.stock.findIndex((x,j)=>x<=2&&j!=k);if(g.stock[0]<4)move(6);else if(r>=0)move(6+r);else if(g.stock[5]>2&&k!=5)move(4);else move(6+k)}return [d.world.turn,d.world.stock[k]>=s[4]+24&&d.world.stock.every(n=>n>0)]}))
 assert.deepEqual(stats,Array(12).fill([11,true]));console.log('GENESIS 12 win paths OK')
 const cdp=await t.context().newCDPSession(t)
 const heap=[]
 for(let i=0;i<11;i++){await e(i%2?"go('Könyv')":"go('Képes atlasz')");heap.push((await cdp.send('Runtime.getHeapUsage')).usedSize)}
 console.log('JS heap bytes, no forced GC',heap)
 await e("toggleGlass(true)");await t.locator('#lens').waitFor()
 for(let hash of ['cases','cases-en','CH-099','CH-099-en','village-en']){
 await open('index.html#'+hash);console.log(hash,await e('[view,p,document.querySelector("main").innerText.slice(0,70)]'))
 }
 await t.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null})
 await open('index.html#village-en');await t.locator('.pin').nth(2).click();await t.click('#streamOpen');await t.click('#model3d')
 await t.frameLocator('#stream iframe').locator('#fallback').waitFor()
 await t.keyboard.press('Escape');await t.waitForTimeout(150)
 console.log('no WebGL OK',errors);assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})

