const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const draw=vm.runInNewContext(fs.readFileSync('src/basin.js','utf8')+';basinDrawing')
const rows=fs.readFileSync('src/basin.txt','utf8').trim().split('\n').map(l=>l.split('|'))
const catalog=[]
fs.mkdirSync('tests/plates',{recursive:true})
rows.forEach((r,i)=>{
const id='CH-'+String(i?64+i:49).padStart(3,'0')
for(const en of [0,1]){
const lang=en?'en':'hu',file='tests/plates/'+id+'-'+lang+'.svg'
let svg=draw(i,en).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('aria-labelledby="basinCaption"','aria-label="'+r[6+en]+'"')
assert.ok(!/undefined|NaN|Infinity/.test(svg))
fs.writeFileSync(file,svg)
catalog.push({id,lang,figure:'W'+String(i+1).padStart(2,'0'),file,question:r[en],alt:r[6+en],bytes:Buffer.byteLength(svg),background:r[8],source:'Original SVG · src/basin.js',editorial:'pending',human_review:null})
}
})
fs.writeFileSync('tests/water-catalog.json',JSON.stringify(catalog,null,2))
const sharp=require('sharp')
sharp({create:{width:1440,height:1000,channels:3,background:'#f5efdf'}}).composite(catalog.filter(o=>o.lang==='hu').map((o,i)=>({input:o.file,left:i%4*360,top:Math.floor(i/4)*200}))).png().toFile('tests/plates.png').then(()=>sharp('tests/plates.png').resize(880).toFile('contact.png'))
