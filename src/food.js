const pantry=new Map(foodRows.map(([id,...r])=>[Number(id),r]))
const benchPoints=[
 [51,15,28,'Kalász','Wheat',[51,104,117,121]],
 [119,45,21,'Liszt','Flour',[119,103,109,113]],
 [116,78,27,'Tészta','Dough',[116,105,106,115]],
 [120,26,65,'Mérleg','Scale',[120,110,111,112]],
 [107,69,67,'Bélzet','Crumb',[107,108,114,118]]
]
const foodPrefs=new WeakMap()
function bakerPrefs(){
 if(!foodPrefs.has(d))foodPrefs.set(d,{mass:1000,loss:120,depth:{},ref:null})
 return foodPrefs.get(d)
}
function foodText(box,id,en){
 const row=pantry.get(id),k=+en,pref=bakerPrefs()
 box.innerHTML='<div class="heatRef">CH-'+String(id).padStart(3,'0')+'　 /　 '+(en?'Food science':'Élelmiszertan')+'</div><h2>'+esc(row[k])+'</h2><div class="heatLevels">'+(en?['Observe','Explain','Calculate']:['Megfigyelés','Magyarázat','Számítás']).map(x=>'<button>'+x+'</button>').join('')+'</div><p class="heatProse" aria-live="polite"></p>'
 const buttons=box.querySelectorAll('button')
 function choose(i){
 pref.depth[id]=i
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 box.querySelector('p').textContent=row[2+i*2+k]
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i));choose(pref.depth[id]??0)
}
function foodOnPage(){
 const id=p+1,h=document.querySelector('main h1')
 if(!pantry.has(id)||!h)return
 const box=document.createElement('section'),button=document.createElement('button')
 box.className='heatReader';foodText(box,id,lang==='en')
 button.className='openThermal foodLink';button.textContent=lang==='en'?'Baker’s bench →':'A pék asztala →'
 button.onclick=()=>{galleryEn=lang==='en';openBench(id,true)}
 box.append(button);h.after(box)
}
function openBench(id=120,focus=false){
 if(!pantry.has(id))return
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 view='Gallery';galleryPage=3;document.body.className='illuminated'
 const k=+galleryEn,art=plateArt.bread8,st=bakerPrefs(),loc=gal('hu','en')
 const title=gal('A pék asztala','The baker’s bench')
 const btn=(key,t)=>'<button id="'+key+'">'+t+'</button>'
 const bar='<div class="g-top">'+btn('g-home','✦ CODEX HUMANITAS')+'<div>'+btn('showMap',gal('Panoráma','Panorama'))+btn('backBake',gal('Pékség','Bakery'))+btn('g-lang',gal('EN','HU'))+'</div></div>'
 const pins=benchPoints.map(([n,x,y,...a],j)=>'<button class="heatPin" data-food="'+n+'" style="left:'+x+'%;top:'+y+'%" aria-label="'+a[k]+'"><b>'+(j+1)+'</b></button>').join('')
 const ribbon=benchPoints.map(([n,x,y,...a],j)=>'<button data-food="'+n+'"><i></i>'+(j+1)+' · '+a[k]+'</button>').join('')
 const left='<div class="g-left"><div class="g-label">'+gal('Élelmiszertan　 /　 A búzától a cipóig','Food science　 /　 From grain to loaf')+'</div><h1 id="g-title" tabindex="-1">'+title+'</h1><div id="heatScene"><img draggable="false" alt="'+gal('Kalász, liszt, tészta, mérleg és félbevágott cipó','Wheat, flour, dough, scales and a sliced loaf')+'">'+pins+'</div><div class="heatRibbon">'+ribbon+'</div><div class="g-tools">'+btn('breadZoom',gal('Teljes kép','Full image'))+btn('breadOven',gal('A kemence →','Oven →'))+'</div></div>'
 const range=(key,t,min,max,step)=>'<label>'+t+'<output id="'+key+'Num" for="'+key+'"></output><input id="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+st[key]+'"></label>'
 const right='<div class="g-right"><div id="foodCard" class="heatReader"></div><div id="batch"><div class="g-label">'+gal('Sütési tömegmérleg','Baking mass balance')+'</div>'+range('mass',gal('Tészta','Dough'),500,2500,50)+range('loss',gal('Távozó anyag','Mass leaving'),0,400,10)+'<div class="yieldTrack" aria-hidden="true"><i></i></div><output id="yieldValue" aria-live="polite"></output><div class="g-actions">'+btn('keepBatch',gal('Összevetés','Compare'))+btn('resetBatch',gal('Alaphelyzet','Reset'))+'</div><div id="batchDelta"></div></div><div class="g-tools">'+btn('readFood','')+btn('nextFood',gal('Következő →','Next →'))+'</div></div>'
 const list='<details id="heatIndex"><summary>'+gal('Mind a 20 élelmiszertani téma','All 20 food science topics')+'</summary><div>'+[...pantry].map(([n,r])=>'<button data-topic="'+n+'">'+n+' · '+esc(r[k])+'</button>').join('')+'</div></details>'
 $('app').innerHTML='<div id="gallery" class="hearth food" lang="'+loc+'">'+bar+'<div class="g-paper" role="main"><div class="g-spread">'+left+right+'</div>'+list+'<div class="g-end"><span>CODEX HUMANITAS　 /　 B15</span>'+btn('breadContents',gal('Tartalom · 480','Contents · 480'))+'</div></div><details class="g-credit"><summary>'+gal('Kép és háttérolvasmányok','Illustration and reading')+'</summary>'+gal('MI-vel készült szemléltető kép. A mérleg adatai példák.','AI-generated illustration. The scale uses example data.')+' <a href="https://opentextbc.ca/ingredients/chapter/flour-in-baking/">BCcampus · Flour in Baking</a> · <a href="https://openstax.org/books/biology/pages/8-1-overview-of-photosynthesis">OpenStax · Biology</a> · <a href="https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods">FDA · Water activity</a></details></div>'
 $('heatScene').querySelector('img').src=art
 document.querySelectorAll('.heatRibbon i').forEach((el,j)=>{
 const [,x,y]=benchPoints[j]
 el.style.backgroundImage='url('+art+')';el.style.backgroundPosition=((x*6-50)/5)+'% '+((y*4-50)/3)+'%'
 })
 function select(n,reveal=false){
 id=n;foodText($('foodCard'),id,galleryEn)
 const active=benchPoints.find(r=>r[5].includes(n))[0]
 document.querySelectorAll('[data-food]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.food===active))
 document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.topic===n))
 $('readFood').textContent=gal('Tudáslap','Article')+' CH-'+String(n).padStart(3,'0')+' →'
 try{history.replaceState(null,'','#bread-'+n+(k?'-en':''))}catch{}
 if(reveal){const h=$('foodCard').querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true});$('foodCard').scrollIntoView({block:'nearest'})}
 }
 document.querySelectorAll('[data-food],[data-topic]').forEach(b=>b.onclick=()=>select(+(b.dataset.food||b.dataset.topic),true))
 function draw(){
 st.mass=+$('mass').value;st.loss=+$('loss').value
 const final=st.mass-st.loss,pct=final/st.mass*100
 const fmt=x=>x.toLocaleString(k?'en-US':'hu-HU',{maximumFractionDigits:1})
 for(const key of ['mass','loss']){$(key+'Num').textContent=st[key]+' g';$(key).setAttribute('aria-valuetext',st[key]+' g')}
 document.querySelector('.yieldTrack i').style.width=pct+'%'
 $('yieldValue').textContent=st.mass+' − '+st.loss+' = '+final+' g　·　'+fmt(pct)+'%'
 const diff=st.ref?final-st.ref[0]+st.ref[1]:0
 $('batchDelta').textContent=st.ref?'A '+st.ref[0]+' − '+st.ref[1]+' = '+(st.ref[0]-st.ref[1])+' g　 /　 B − A '+(diff>0?'+':'')+diff+' g':gal('Rögzíts egy adagot, majd mozdítsd el az egyik csúszkát.','Pin a batch, then move one slider.')
 $('keepBatch').textContent=st.ref?gal('Új viszonyítás','Repin batch'):gal('Adag rögzítése','Pin batch')
 }
 $('mass').oninput=$('loss').oninput=draw
 $('keepBatch').onclick=()=>{st.ref=[st.mass,st.loss];draw()}
 $('resetBatch').onclick=()=>{st.ref=null;$('mass').value=1000;$('loss').value=120;draw()}
 $('breadZoom').onclick=()=>enlarge(art,title)
 $('readFood').onclick=()=>{lang=loc;lastPlateJump=[id,3];go('Lap',id-1)}
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('breadContents').onclick=()=>{lang=loc;go('Könyv')}
 $('nextFood').onclick=()=>{const order=benchPoints.flatMap(r=>r[5]);select(order[(order.indexOf(id)+1)%order.length],true)}
 $('g-lang').onclick=()=>{galleryEn=!galleryEn;openBench(id);$('g-lang').focus({preventScroll:true})}
 $('showMap').after(a15door())
 $('showMap').onclick=()=>atlasOpen(true)
 $('backBake').onclick=()=>galleryGoto(3,true)
 $('breadOven').onclick=()=>openHearth(0,86,true)
 select(id);draw();scrollTo(0,0);if(focus)$('g-title').focus({preventScroll:true})
}
