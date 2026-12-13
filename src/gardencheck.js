en=>{
const assert=(ok,t)=>{if(!ok)throw Error(t)}
const set=(j,x)=>{const a=document.querySelectorAll('#inputs9 input')[j];a.value=x;a.dispatchEvent(new Event('input'))}
const val=()=>$('result9').textContent
const pick=n=>document.querySelector('[data-soil="'+n+'"]').click()
assert(galleryEn===en,'language')
$('soilTab').click();$('reset9').click()
assert(val().includes('80 g + 70 g + 50 g'),'soil')
set(0,'35');assert(val().includes('95%')&&!$('strip9').children.length,'deficit')
set(0,'45');assert(val().includes('105%'),'surplus')
$('g-lang').click();assert(val().includes('105%'),'switch');$('g-lang').click()
set(0,'');assert($('result9').className==='invalid','empty')
set(0,'-1');assert($('result9').className==='invalid','negative')
set(0,'40,5');set(1,'34.5');assert(val().includes('81 g + 69 g'),'precision')
$('reset9').click();$('rainTab').click();$('reset9').click()
assert(val().includes('120 l'),'rain')
set(2,'35');assert(val().includes('= 0 l'),'rain excess')
set(0,'0');assert($('result9').className==='invalid','area')
$('reset9').click()
const texts=new Set()
for(const n of plots9.keys()){
 pick(n)
 assert(location.hash==='#garden-'+n+(en?'-en':''),'hash')
 document.querySelectorAll('#gardenCard button').forEach((b,j)=>{
 b.click();const t=$('gardenCard').querySelector('p').textContent
 assert(t===plots9.get(n)[2+2*j+Number(en)],'level');texts.add(t)
 assert(document.documentElement.scrollWidth<=innerWidth,'width '+n)
 })
}
assert(texts.size===60,'readings')
const pins=document.querySelectorAll('[data-plant]')
assert(pins.length===10,'points')
pins.forEach(b=>{b.click();assert(b.getAttribute('aria-pressed')==='true','pin')})
$('readGarden').click();assert(p===121&&view==='Lap','article')
document.querySelector('.gardenLink').click()
$('showMap').click();$('gardenStart').click()
$('backGarden').click();$('toGarden').click()
for(const n of plots9.keys()){
 lang=en?'en':'hu';go('Lap',n-1)
 assert(document.querySelector('.gardenLink')&&document.documentElement.scrollWidth<=innerWidth,'article '+n)
}
}
