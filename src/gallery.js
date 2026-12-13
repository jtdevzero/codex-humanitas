let plateObserver=null,lastPlateJump=null,galleryPage=0,galleryEn=false,galleryMemory=[0,0,0,0,5],shedMode=0
const gal=(hu,en)=>galleryEn?en:hu
const gpNums=['I','II','III','IV','V']
function galleryLink(i=galleryPage){return '#plate-'+(i+1)+(galleryEn?'-en':'')}
function galleryGoto(i=galleryPage,focus=false){
 if(i===-1)return atlasOpen(focus)
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 galleryPage=(i+5)%5;view='Gallery';document.body.className='illuminated'
 let g=folioPlates[galleryPage]
 if(galleryPage===1&&insideMill){
 g=JSON.parse(JSON.stringify(g));g[0]='workshop'
 const coords=[[17,25],[16,60],[64,40],[80,40]]
 g[7].forEach((r,j)=>{r[0]=coords[j][0];r[1]=coords[j][1]})
 }
 const k=+galleryEn,shed=galleryPage===4
 try{history.replaceState(null,'',galleryLink())}catch{}
 const B=(id,label)=>'<button type="button" id="'+id+'">'+label+'</button>'
 const bar='<div class="g-top"><button id="g-home"><span>✦</span> CODEX HUMANITAS</button><div>'+B('showMap',gal('Panoráma','Panorama'))+B('g-book',gal('Tartalom · 480','Contents · 480'))+B('g-lang',gal('EN','HU'))+'</div></div>'
 const tabs=folioPlates.map((item,j)=>'<button data-plate="'+j+'" aria-pressed="'+(j===galleryPage)+'"><b>'+gpNums[j]+'</b> '+item[5+k]+'</button>').join('')
 const title='<div class="g-heading">'+(shed?'':'<i aria-hidden="true" class="g-sprig"></i>')+'<div class="g-label">'+gal('Képes atlasz','Illustrated atlas')+'　 /　 '+gpNums[galleryPage]+'　 —　 '+g[5+k]+'</div><h1 tabindex="-1" id="g-title">'+g[1+k]+'</h1><p>'+g[3+k]+'</p></div>'
 const scene=shed?shedSpread():paintedSpread(g)
 const bottom='<div class="g-end">'+B('g-back',gal('← Előző','← Previous'))+'<span>CODEX HUMANITAS　 ·　 '+(galleryPage+1)+' / 5</span>'+B('g-next',gal('Következő →','Next →'))+'</div>'
 $('app').innerHTML='<div id="gallery" lang="'+gal('hu','en')+'">'+bar+'<div class="g-paper"><div class="g-tabs">'+tabs+'</div><div class="g-spread"><div class="g-left">'+title+scene[0]+'</div><div class="g-right">'+scene[1]+'</div></div>'+bottom+'</div><details class="g-credit"><summary>'+gal('Képjegyzék és források','Illustrations and sources')+'</summary>'+credits()+'</details></div>'
 $('g-book').before(a15door())
 $('showMap').onclick=()=>atlasOpen(true)
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('g-book').onclick=()=>go('Könyv')
 $('g-lang').onclick=()=>{galleryEn=!galleryEn;galleryGoto();$('g-lang').focus()}
 $('g-next').onclick=()=>galleryGoto(galleryPage+1,true)
 $('g-back').onclick=()=>galleryGoto(galleryPage-1,true)
 document.querySelectorAll('[data-plate]').forEach((el,j)=>el.onclick=()=>galleryGoto(j,true))
 if(shed)wireShed();else wireScene(g)
 if(!shed){
 if(galleryPage===2){
 const a=document.createElement('button');a.id='toGarden';a.textContent=gal('Kertmetszet és vízmérleg →','Garden and water balance →')
 a.onclick=()=>openGarden(122,true);$('g-scene').before(a)
 }
 if(galleryPage===3)heatLauncher()
 if(galleryPage===0)$('g-scene').nextElementSibling.after(readTerrain())
 if(galleryPage===1){millView();$('g-scene').nextElementSibling.after(millTrace())}
 const study=$('g-study'),register=document.querySelector('.g-register')
 const arrange=()=>{
 if(!study.isConnected)return
 const desktop=innerWidth>=850&&study.open
 const parent=document.querySelector(desktop?'.g-left':'.g-right')
 if(register.parentNode!==parent)parent.append(register)
 }
 study.ontoggle=arrange
 plateObserver=new ResizeObserver(arrange);plateObserver.observe(document.querySelector('.g-spread'))
 const sprig=document.querySelector('.g-sprig')
 sprig.style.backgroundImage='url('+plateArt.specimens+')'
 sprig.style.backgroundPosition=(galleryPage%2?'100%':'0%')+' '+(galleryPage>=2?'100%':'0%')
 }
 const strip=document.querySelector(".g-tabs"),active=strip.children[galleryPage]
 strip.scrollLeft=active.offsetLeft-strip.offsetLeft+(active.offsetWidth-strip.clientWidth)/2
 scrollTo(0,0)
 if(!focus)$('g-book').focus({preventScroll:true})
 if(focus)$('g-title').focus({preventScroll:true})
}
function clearPlateHash(){if(/^#(plate-|panorama|heat-|bread-|garden-|lab-)/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch{}}
function credits(){
 return gal('A falukép és a malom belső nézete új, MI-vel készített illusztráció. A metszet szemléltető jellegű. A két malomkép különböző elképzelt épületet mutat.','The village and mill interior are new AI-assisted illustrations. The cutaway is illustrative. The two mill views depict different imaginary buildings.')+'<p>John Wiseman · SAS Survival Handbook, 3rd ed. (2014) · Maps and terrain<br>Lewis Dartnell · The Knowledge (2014) · Power to the People</p>'+gal('P01–04 · Eredeti, mesterséges intelligenciával készült képzeletbeli jelenetek és négy tárgyrajz. A részletképek a panorámák nagyításai. A számozás és a magyarázat külön réteg. P05 · Blender 4.3, saját szemléltető modell.','P01–04 · Original AI-generated imaginary scenes and four object studies. Details are crops of the panoramas. Numbers and explanations are separate layers. P05 · Original illustrative Blender 4.3 model.')+
 '<p>Oswald · SIL OFL 1.1　/　Three.js · MIT　/　2026-12-13</p>'+
 [['USGS · Drainage area','https://water.usgs.gov/themes/hydrofabric/drainage-area/'],['Ballincollig · Fig. 5–6','https://muskerryhistory.org/wp-content/uploads/2013/10/journal-of-the-ballincollig-community-school-local-history-society-1985.pdf#page=16'],['OpenStax · Radiation','https://openstax.org/books/college-physics/pages/14-7-radiation'],['NWS · Condensation','https://www.weather.gov/media/arh/brochures/CloudChart.pdf#page=2']].map(([n,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+n+' →</a>').join('　')
}
function paintedSpread(g){
 const k=+galleryEn
 const pins=g[7].map(([x,y],j)=>'<button class="g-pin" data-dot="'+j+'" aria-label="'+esc(g[7][j][3+k])+'" style="left:'+x+'%;top:'+y+'%"><span>'+(j+1)+'</span></button>').join('')
 const list=g[7].map((r,j)=>'<button class="g-index" data-dot="'+j+'"><em aria-hidden="true" class="mini"></em><i>0'+(j+1)+'</i><span>'+esc(r[3+k])+'</span><b>→</b></button>').join('')
 return ['<div id="g-scene"><img src="'+plateArt[g[0]]+'" draggable="false" alt="'+esc(g[1+k]+' · '+g[7].map(r=>r[3+k]).join(', '))+'">'+pins+'<div id="g-glass" hidden></div></div><div class="g-tools"><button id="g-zoom" aria-pressed="false">'+gal('⊕ Nagyító','⊕ Magnifier')+'</button><button id="g-full">'+gal('Teljes kép →','Full image →')+'</button></div>',
 '<div class="g-label">'+gal('Részlettanulmány','Detail study')+'　/　<span id="g-current"></span></div><div id="g-round" aria-hidden="true"></div><div id="g-note" aria-live="polite"></div><div class="g-actions"><button id="g-jump"></button>'+(galleryPage===1?'<button id="g-wheel">'+gal('Vízikerék · 3D','Waterwheel · 3D')+'</button>':'')+'</div><details id="g-study"></details><div class="g-register">'+list+'</div>']
}
function wireScene(g){
 const k=+galleryEn,scene=$('g-scene'),lens=$('g-glass'),art=plateArt[g[0]],all=document.querySelectorAll('[data-dot]')
 document.querySelectorAll('.mini').forEach((el,j)=>{
 const r=g[7][j]
 el.style.backgroundImage='url('+art+')'
 el.style.backgroundPosition=((r[0]*5.1-50)/4.1)+'% '+((r[1]*3.4-50)/2.4)+'%'
 })
 function pick(n){
 const r=g[7][n];galleryMemory[galleryPage]=n
 fieldStudy([0,5,9,14][galleryPage]+n)
 all.forEach(el=>el.setAttribute('aria-pressed',+el.dataset.dot===n))
 $('g-current').textContent='0'+(n+1)
 $('g-note').innerHTML='<h2>'+esc(r[3+k])+'</h2><p>'+esc(r[5+k])+'</p>'
 const circle=$('g-round')
 circle.style.backgroundImage='url('+art+')';circle.style.backgroundPosition=((r[0]*5.1-50)/4.1)+'% '+((r[1]*3.4-50)/2.4)+'%'
 $('g-jump').textContent=gal('Tudáslap','Read')+' · '+pageId(r[2]-1)+' →'
 $('g-jump').onclick=()=>{lastPlateJump=[r[2],galleryPage];lang=gal('hu','en');go('Lap',r[2]-1)}
 }
 all.forEach(el=>el.onclick=()=>{pick(+el.dataset.dot);if((innerWidth<850&&el.classList.contains('g-pin'))||($('g-study').open&&el.classList.contains('g-index')))$('g-note').scrollIntoView({block:'center'})})
 pick(galleryMemory[galleryPage])
 if($('g-wheel'))$('g-wheel').onclick=()=>{villageEN=galleryEn;visitWorkshop()}
 let px=.5,py=.5
 function aim(x,y){
 px=Math.max(0,Math.min(x,1));py=Math.max(0,Math.min(y,1))
 const w=scene.clientWidth,h=scene.clientHeight,a=lens.offsetWidth
 lens.style.left=Math.min(w-a,Math.max(0,w*px-a/2))+'px';lens.style.top=Math.min(h-a,Math.max(0,h*py-a/2))+'px'
 lens.style.backgroundSize=2.8*w+'px '+2.8*h+'px'
 lens.style.backgroundPosition=(lens.clientWidth/2-2.8*w*px)+'px '+(lens.clientHeight/2-2.8*h*py)+'px'
 }
 $('g-zoom').onclick=()=>{
 const on=lens.hidden;lens.hidden=!on;scene.classList.toggle('magnifying',on)
 $('g-zoom').setAttribute('aria-pressed',on);$('g-zoom').textContent=on?gal('⊖ Nagyító ki','⊖ Close lens'):gal('⊕ Nagyító','⊕ Magnifier')
 if(on){lens.style.backgroundImage='url('+art+')';scene.tabIndex=0;scene.focus({preventScroll:true});const r=g[7][galleryMemory[galleryPage]];aim(r[0]/100,r[1]/100)}else scene.removeAttribute('tabindex')
 }
 scene.onpointermove=scene.onpointerdown=e=>{if(lens.hidden)return;let r=scene.getBoundingClientRect();aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
 scene.onkeydown=e=>{if(lens.hidden)return;if(e.key==='Escape')$('g-zoom').click()
 if(e.key.startsWith('Arrow')){e.stopPropagation();e.preventDefault();aim(px+(e.key==='ArrowRight'?.05:e.key==='ArrowLeft'?-.05:0),py+(e.key==='ArrowDown'?.05:e.key==='ArrowUp'?-.05:0))}}
 $('g-full').onclick=()=>enlarge(art,g[1+k])
}
function visitWorkshop(){
 galleryEn=villageEN
 go('Képes atlasz');visitSite(2);openStream()
 const model=$('model3d');if(model&&typeof HTMLDialogElement!=='undefined'&&HTMLDialogElement.prototype.showModal)model.click()
}
function enlarge(src,title){
 const box=document.createElement('div')
 box.id='plateLight';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true')
 box.innerHTML='<button>'+gal('Bezárás ×','Close ×')+'</button><img alt="'+esc(title)+'" src="'+src+'">'
 const prev=document.activeElement
 document.body.append(box)
 const close=()=>{box.remove();prev?.focus({preventScroll:true})}
 box.firstChild.focus();box.firstChild.onclick=close
 box.lastChild.onclick=()=>box.classList.toggle('large')
 box.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')close();if(e.key==='Tab')e.preventDefault()}
 box.ontouchstart=box.ontouchend=e=>e.stopPropagation()
}
function galleryReturn(){
 const id=pages[p]?p+1:0
 if(view==='Lap'||view==='Képes atlasz'){
 const from=folioPlates.findIndex((g,i)=>g[7].some(r=>r[2]===id))
 let target=from>=0?from:id>=84&&id<=121?3:id>=122&&id<=140?2:id>=141&&id<161?4:0
 if(lastPlateJump?.[0]===id)target=lastPlateJump[1]
 if(view==="Képes atlasz")target=1
 const a=document.createElement('button');a.className='plateReturn';a.textContent=(lang==='en'?'Illustrations':'Képtár')+' →'
 a.onclick=()=>{galleryEn=view==='Lap'?lang==='en':villageEN;galleryGoto(target)}
 document.querySelector('header').append(a)
 }
}
