const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict'),url=require('url')
const local=f=>url.pathToFileURL(process.cwd()+'/'+f).href
;(async()=>{
 const b=await chromium.launch(process.env.CHANNEL?{channel:process.env.CHANNEL}:{})
 try{
 const t=await b.newPage({offline:true,reducedMotion:'reduce'}),errors=[]
 t.on('pageerror',e=>errors.push(e.message))
 t.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 t.setDefaultTimeout(4000)
 const start=Date.now()
 await t.goto(local('index.html')+'#village')
 await t.waitForSelector('#siteText h2')
 console.log(b.version(),Date.now()-start,'ms',fs.statSync('index.html').size,'bytes')
 const e=x=>t.evaluate(x)
 const data=await e(()=>{
 let rows=[],issues=[],titles=new Set(),questions=new Set(),figs=new Set(),cards=new Set()
 const add=(id,name,src,fig,test,gap)=>{for(let lang of ['hu','en'])rows.push([id,lang,name,'open',fig,src,'DOM',test,'pending','pending',gap])}
 for(let i=0;i<pages.length;i++){
 go('Lap',i)
 let a=pages[i],id=pageId(i)
 titles.add(a[1])
 if(!english[i]||!a[11]||document.querySelector('main').innerText.includes('undefined'))issues.push(id)
 add(id,a[1],a[11],'slot-'+id,'entry','depth, artwork, translation')
 if(i>=64)add((i<102?'field-':'case-')+id,a[1],a[11],'','entry only','check claims and answers')
 for(let j=0;j<(i<64?3:4);j++){
 let el=$('quiz');questions.add(el.innerText);check(-9);check(answer)
 if(!$('feedback').innerText.includes('Helyes'))issues.push(id+' quiz')
 advance()
 }
 }
 for(let j=0;j<80;j++){
 j<64?go('Műhely',j):chooseAlt(j-64)
 for(let k of ['min','max','defaultValue']){
 document.querySelectorAll('input[type=range]').forEach(x=>x.value=x[k]);change()
 if(/NaN|Infinity|undefined/.test($('compare').innerHTML+$('diagram').innerHTML+$('out').innerHTML))issues.push('model '+j)
 }
 figs.add($('compare').innerHTML);reset()
 }
 go('Kártyák');for(deckId=0;deckId<1440;deckId++){turnCard();cards.add($('deck').innerText);turnCard(true)}deckId=0
 go('Idővonal')
 timeline.forEach(([y,title,loc,i],j)=>add('event-'+(j+1),title,[...document.querySelectorAll('#yearlist details')].find(x=>x.querySelector('summary').textContent===y+'　'+title).querySelector('a').href,'','inventory',geoIndex(loc)===5?'location unresolved':'verify location'))
 return {rows,issues,counts:{titles:titles.size,chapters:chapters.length,chapterSizes:groups.map(g=>g.length),terms:words.length,questions:questions.size,cards:cards.size,models:figs.size,events:timeline.length,unknown:timeline.filter(x=>geoIndex(x[2])===5).length,scenarios:scenarios.length}}
 })
 console.log(data.counts,data.issues.slice(0,4))
 assert.equal(data.counts.unknown,147);assert.equal(data.counts.titles,480);assert.deepEqual(data.issues,[])
 fs.writeFileSync('coverage.csv','\ufeffID,language,HU_key,editorial,illustration_slot,entry_source,method,software_test,content_check,human_review,gap\n'+data.rows.map(r=>r.map(x=>JSON.stringify(String(x).replaceAll('"','""')).replaceAll('\\"','"')).join(',')).join('\n'))
 await e("d.notes[479]='Őrlés';d.marks[479]='Később';go('Saját')")
 const dl=t.waitForEvent('download')
 await t.getByText('JSON mentés',{exact:true}).click()
 const file=await (await dl).path()
 await e('switchTo(profiles.push(fresh())-1)')
 const input=t.locator('input[type=file]')
 for(let raw of ['{','null','{}',JSON.stringify({...JSON.parse(fs.readFileSync(file)),notes:{999:'bad'}})]){
 let before=await e('JSON.stringify(d)')
 await input.setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from(raw)})
 await t.waitForTimeout(100);assert.equal(await e('JSON.stringify(d)'),before)
 }
 for(let name of ['Csere','Összevonás']){
 await input.setInputFiles({name:'save.json',mimeType:'application/json',buffer:fs.readFileSync(file)})
 await t.getByText(name,{exact:true}).click()
 assert.equal(await e('d.notes[479]'),'Őrlés')
 if(name==='Csere'){await t.getByText('Visszaállítás',{exact:true}).click();assert.ok(await e('!d.notes[479]'))}
 }
 await t.waitForTimeout(350);await t.reload();await t.waitForTimeout(300)
 assert.equal(await e('d.notes[479]'),'Őrlés')
 console.log('save OK')
 if(fs.existsSync('route.cjs'))await require('./route.cjs')(t,local,b)
 assert.deepEqual(errors,[]);console.log('PASS')
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
