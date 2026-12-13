const plots9=new Map(gardenRows.map(([id,...r])=>[+id,r]))
const gardenPins=[
 [133,22,22,'Terasz','Terrace',[133,132,135,139]],
 [129,50,14,'Virág','Flower',[129,130,131,127]],
 [138,83,36,'Termés','Harvest',[138,134,137,140]],
 [124,45,68,'Gyökér','Root',[124,125,126,128]],
 [122,79,73,'Talaj','Soil',[122,52,123,136]]]
const gardenStates=new WeakMap()
function gardenState(){
 if(!gardenStates.has(d))gardenStates.set(d,{values:['40','35','25','8','25','10'],depth:{}})
 return gardenStates.get(d)
}
function gardenText(el,n,en){
 const k=+en,row=plots9.get(n),s=gardenState()
 el.innerHTML='<div class="heatRef">CH-'+String(n).padStart(3,'0')+'　 /　 '+(en?'Garden':'Kert')+'</div><h2>'+esc(row[k])+'</h2><div class="heatLevels">'+(en?['Observe','Explain','Calculate']:['Megfigyelés','Magyarázat','Számítás']).map(x=>'<button>'+x+'</button>').join('')+'</div><p class="heatProse" aria-live="polite"></p>'
 const levels=el.querySelectorAll('button')
 function pick(i){s.depth[n]=i;levels.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));el.querySelector('p').textContent=row[2+i*2+k]}
 levels.forEach((b,i)=>b.onclick=()=>pick(i));pick(s.depth[n]??0)
}
function gardenArticle(){
 const n=p+1,h=document.querySelector('main h1')
 if(!plots9.has(n)||!h)return
 const sec=document.createElement('section'),a=document.createElement('button')
 sec.className='heatReader';gardenText(sec,n,lang==='en')
 a.className='openThermal gardenLink';a.textContent=lang==='en'?'Garden cutaway →':'Kertmetszet →'
 a.onclick=()=>{galleryEn=lang==='en';openGarden(n,true)}
 sec.append(a);h.after(sec)
}
function openGarden(id=122,focus=false){
 if(!plots9.has(id))return
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 view='Gallery';galleryPage=2;document.body.className='illuminated'
 const k=+galleryEn,s=gardenState(),art=plateArt.garden9,title=gal('A kert rétegei','Layers of the garden')
 const btn=(key,t)=>'<button id="'+key+'">'+t+'</button>'
 const bar='<div class="g-top">'+btn('g-home','✦ CODEX HUMANITAS')+'<div>'+btn('showMap',gal('Panoráma','Panorama'))+btn('backGarden',gal('Veteményes','Garden'))+btn('g-lang',gal('EN','HU'))+'</div></div>'
 const pins=gardenPins.map(([n,x,y,...a],i)=>'<button class="heatPin" data-plant="'+n+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+a[k]+'"><b>'+(i+1)+'</b></button>').join('')
 const ribbon=gardenPins.map((r,j)=>'<button data-plant="'+r[0]+'"><i></i>'+(j+1)+' · '+r[3+k]+'</button>').join('')
 const left='<div class="g-left"><div class="g-label">'+gal('Növénytermesztés　 /　 Kertmetszet','Cultivation　 /　 Garden cutaway')+'</div><h1 id="g-title" tabindex="-1">'+title+'</h1><div id="heatScene"><img draggable="false" alt="'+gal('Napraforgó gyökérzettel, répák, teraszok és paradicsom','Sunflower with roots, carrots, terraces and tomatoes')+'">'+pins+'</div><div class="heatRibbon">'+ribbon+'</div><div class="g-tools">'+btn('gardenZoom',gal('Teljes kép','Full image'))+btn('goBread',gal('A pék asztala →','Baker’s bench →'))+'</div></div>'
 const right='<div class="g-right"><div id="gardenCard" class="heatReader"></div><div id="earth9"><div class="heatLevels">'+btn('soilTab',gal('Talajminta','Soil sample'))+btn('rainTab',gal('Vízmérleg','Water balance'))+'</div><div id="inputs9"></div><div id="strip9" aria-hidden="true"></div><output id="result9" aria-live="polite"></output><div class="g-tools">'+btn('reset9',gal('Alaphelyzet','Reset'))+'</div></div><div class="g-actions">'+btn('readGarden','')+btn('nextGarden',gal('Következő →','Next →'))+'</div></div>'
 const list='<details id="heatIndex"><summary>'+gal('Mind a 20 kerti téma','All 20 garden topics')+'</summary><div>'+[...plots9].map(([n,r])=>'<button data-soil="'+n+'">'+n+' · '+esc(r[k])+'</button>').join('')+'</div></details>'
 const sources='<details class="g-credit"><summary>'+gal('Kép és források','Image and sources')+'</summary>'+gal('MI-illusztráció. A számok szemléltető példák.','AI illustration. Values are examples.')+' <a href="https://www.nrcs.usda.gov/resources/education-and-teaching-materials/soil-texture-calculator">USDA · Soil texture</a> · <a href="https://www.fao.org/4/s2022e/s2022e04.htm">FAO · Water needs</a> · <a href="https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants">OpenStax · Plant transport</a></details>'
 $('app').innerHTML='<div id="gallery" class="hearth food" lang="'+gal('hu','en')+'">'+bar+'<div class="g-paper" role="main"><div class="g-spread">'+left+right+'</div>'+list+'<div class="g-end">CODEX HUMANITAS　 /　 B15'+btn('gardenContents',gal('Tartalom · 480','Contents · 480'))+'</div></div>'+sources+'</div>'
 $('heatScene').querySelector('img').src=art
 document.querySelectorAll('.heatRibbon i').forEach((el,j)=>{const [,x,y]=gardenPins[j];el.style.backgroundImage='url('+art+')';el.style.backgroundPosition=((x*6-50)/5)+'% '+((y*4-50)/3)+'%'})
 function select(n,reveal=false){
 id=n;gardenText($('gardenCard'),n,galleryEn)
 const active=gardenPins.find(r=>r[5].includes(n))[0]
 document.querySelectorAll('[data-plant]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.plant===active))
 document.querySelectorAll('[data-soil]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.soil===n))
 $('readGarden').textContent=gal('Tudáslap','Article')+' CH-'+String(n).padStart(3,'0')+' →'
 try{history.replaceState(null,'','#garden-'+n+(k?'-en':''))}catch{}
 if(reveal){const h=$('gardenCard').querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});$('gardenCard').scrollIntoView({block:'nearest'})}
 }
 document.querySelectorAll('[data-plant],[data-soil]').forEach(b=>b.onclick=()=>{const n=+(b.dataset.plant||b.dataset.soil);select(n,true);if(n===122||n===135)model(n===135)})
 function model(water){
 const offset=water?3:0
 s.water=water;s.last=id
 $('soilTab').setAttribute('aria-pressed',!water);$('rainTab').setAttribute('aria-pressed',water)
 const labels=water?gal(['Ágyás m²','Igény mm','Hasznos eső mm'],['Bed m²','Need mm','Effective rain mm']):gal(['Homok %','Por %','Agyag %'],['Sand %','Silt %','Clay %'])
 $('inputs9').innerHTML=labels.map(t=>'<label>'+t+'<input type="text" inputmode="decimal" maxlength="9"></label>').join('')
 const fields=[...$('inputs9').querySelectorAll('input')],out=$('result9'),strip=$('strip9')
 const fmt=x=>x.toLocaleString(k?'en-US':'hu-HU',{maximumFractionDigits:4})
 function draw(){
 const vals=fields.map((b,j)=>{
 const str=b.value.trim().replace(',','.')
 s.values[offset+j]=b.value
 const valid=/^\d{1,6}(?:\.\d{1,2})?$/.test(str)&&(water?(j!==0||+str>0):+str<=100)
 b.setAttribute('aria-invalid',!valid);return valid?Math.round(+str*100):NaN})
 strip.textContent='';out.className='invalid'
 if(vals.some(Number.isNaN)){out.textContent=water?gal('Pozitív terület és nemnegatív vízmennyiségek szükségesek.','Use a positive area and nonnegative water depths.'):gal('Mindhárom érték 0 és 100 közötti szám legyen.','Enter three values from 0 to 100.');return}
 const [a,b,c]=vals,total=a+b+c
 if(!water&&total!==10000){out.textContent=fmt(total/100)+'% · '+(total<10000?gal('Hiány','Short by'):gal('Többlet','Over by'))+' '+fmt(Math.abs(10000-total)/100)+gal(' százalékpont',' percentage points');return}
 out.className=''
 const mm=Math.max(0,b-c)
 const parts=water?(b?[Math.min(c,b)/b,mm/b]:[]):vals.map(x=>x/10000)
 parts.forEach((x,j)=>{let i=document.createElement('i');i.style.width=x*100+'%';i.style.background=(water?['#337382','#be672e']:['#d39b43','#93522d','#493128'])[j];strip.append(i)})
 out.textContent=water?gal('Nettó hiány','Net deficit')+' · '+fmt(mm/100)+' mm × '+fmt(a/100)+' m² = '+fmt(mm*a/10000)+' l':gal('200 g minta','200 g sample')+' · '+vals.map(x=>fmt(x/50)+' g').join(' + ')+' · 100%'
 }
 fields.forEach((b,j)=>{b.value=s.values[offset+j];b.oninput=draw})
 $('reset9').onclick=()=>{fields.forEach((b,j)=>b.value=(water?[8,25,10]:[40,35,25])[j]);draw()}
 draw()
 }
 $('soilTab').onclick=()=>model(false);$('rainTab').onclick=()=>model(true)
 $('gardenZoom').onclick=()=>enlarge(art,title)
 $('readGarden').onclick=()=>{lang=gal('hu','en');lastPlateJump=[id,2];go('Lap',id-1)}
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('gardenContents').onclick=()=>{lang=gal('hu','en');go('Könyv')}
 $('nextGarden').onclick=()=>{const order=gardenPins.flatMap(r=>r[5]);select(order[(order.indexOf(id)+1)%order.length],true);if(id===122||id===135)model(id===135)}
 $('g-lang').onclick=()=>{s.last=id;galleryEn=!galleryEn;openGarden(id);$('g-lang').focus({preventScroll:true})}
 $('showMap').after(a15door())
 $('showMap').onclick=()=>atlasOpen(true)
 $('backGarden').onclick=()=>galleryGoto(2,true)
 $('goBread').onclick=()=>openBench(120,true)
 select(id);model(s.last===id?s.water:id===135);scrollTo(0,0);if(focus)$('g-title').focus({preventScroll:true})
}
