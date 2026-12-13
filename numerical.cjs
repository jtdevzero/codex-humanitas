const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const get=f=>fs.readFileSync(f,'utf8')
const model=vm.runInNewContext(get('src/water.js')+';hydrology')
const reference=vm.runInNewContext(get('fieldcheck.cjs').split(';(async')[0].split('function reference').slice(1).map(s=>'function reference'+s).join('')+';reference')
const fields=['water','heat'].flatMap(f=>get('src/'+f+'.txt').trim().split(/\r?\n/))
const out=['id,input,expected,actual,pass']
fields.forEach((s,i)=>s.split('|')[6].split(',').map(Number).forEach(n=>{
const result=model[i](n),ref=reference(n)[i]
assert.ok(Math.abs(result-ref)<1e-8)
out.push(['CH-'+String(i+65).padStart(3,'0'),n,ref,result,true].join(','))
}))
assert.equal(out.length,115)
fs.writeFileSync('tests/field-B3.csv',out.join('\n'))
console.log('114 OK')
