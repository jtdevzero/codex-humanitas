const hearthState={scene:0,ids:[87,93],layers:true}
const heatIndexOf=id=>id===50?19:id-84
const heatSequence=[50,...Array.from({length:19},(_,i)=>84+i)]
const heatValues=(id,x)=>id===50?41.8*x:hydrology[id-65](x)
const heatChoices=new WeakMap()
const heatPoints=[
 [[87,47,19,'Boltozat','Vault','M30 30 Q44 12 62 25 M33 26 Q45 14 59 22'],
 [86,39,42,'Sugárzás','Radiation','M36 28 L38 51 M48 26 L49 50 M60 28 L58 50'],
 [84,49,65,'Érintkezés','Contact','M37 68 L37 59 M49 68 L49 59 M61 68 L61 59'],
 [85,24,44,'Áramlás','Convection','M23 51 Q28 32 42 35 Q62 35 66 49 M62 48 Q51 42 40 47'],
 [99,93,65,'A bögre','The mug','M91 61 Q89 57 92 52 M95 60 Q93 56 96 53']],
 [[93,38,38,'Ablak','Window','M38 40 L32 40 M38 45 L32 45'],
 [94,65,15,'Tető','Roof','M61 21 L66 10 M65 25 L70 14'],
 [85,73,71,'Légmozgás','Airflow','M69 68 Q66 56 60 60 Q54 64 58 76 M60 78 Q63 80 67 76'],
 [91,44,70,'Lecsapódás','Condensation','M44 69 Q46 63 42 61 Q39 59 38 66'],
 [92,18,18,'Jég','Ice','M13 18 Q17 17 20 21']]
]
const heatDescriptions=[
 [['A falazat energiát vesz fel, majd hűlés közben visszaad belőle a sütőtérnek.','The wall absorbs energy and returns some to the oven as it cools.'],
 ['A melegebb boltozat sugárzással is energiát ad át a kenyérnek.','The hotter vault also transfers energy to the loaves by radiation.'],
 ['A cipó alja a forró sütőfelülettel érintkezik. A kanál példáján is ezt a hőátadási módot vizsgálhatod.','The loaf touches the hot hearth. A spoon illustrates the same mode of heat transfer.'],
 ['A mozgó levegő hőt szállít. A nyilak egy lehetséges áramlási irányt jeleznek.','Moving air carries energy. The arrows show one possible flow direction.'],
 ['A bögre tartalma és a szoba közötti hőmérséklet-különbség idővel csökken.','The temperature gap between the drink and the room decreases with time.']],
 [['A téli ablakon kifelé áramlik a hő. A modellben a két üvegtábla közötti távolságot változtathatod.','Heat flows out through the window in winter. Adjust the distance between panes in the model.'],
 ['A tető egymásra simuló rétegein át vezet az út a meleg szobából a hideg külső térbe.','Heat passes through successive roof layers from the warm interior to the cold outdoors.'],
 ['A kályha mellett a levegő felmelegszik. A szobán belüli áramlást csak szemléltetjük.','Air warms near the stove. The circulation shown is schematic.'],
 ['A vízforraló fölött a lehűlő párában cseppek jelenhetnek meg. A számítás a fedőn lecsapódó vízre vonatkozik.','Droplets can appear as vapour cools above the kettle. The calculation concerns water condensing on a lid.'],
 ['A hegyoldal jeges részlete a fagyásra emlékeztet. A térfogatváltozást külön vízmintán követjük.','The snowy slope suggests freezing. The calculation uses a separate sample of water.']]
]
function heatDepth(root,id,en){
 if(!heatChoices.has(d))heatChoices.set(d,{})
 const memory=heatChoices.get(d),row=heatLessons[heatIndexOf(id)],k=Number(en)
 const labels=en?['Observe','Explain','Calculate']:['Megfigyelés','Magyarázat','Számítás']
 const chap=id===98?3:id>=101?4:1
 root.innerHTML='<div class="heatRef">CH-'+String(id).padStart(3,'0')+'　 /　 '+(en?'Heat':'Hőtan')+'</div><h2>'+esc(row[k])+'</h2><div class="heatLevels">'+labels.map(n=>'<button type="button">'+n+'</button>').join('')+'</div><p class="heatProse" aria-live="polite"></p><a class="heatSource" href="https://openstax.org/books/university-physics-volume-2/pages/'+chap+'-summary" target="_blank" rel="noopener">'+(en?'Background':'Háttér')+' · OpenStax '+chap+' →</a>'
 const buttons=root.querySelectorAll('button')
 function pick(i){
 memory[id]=i
 buttons.forEach((b,n)=>b.setAttribute('aria-pressed',i===n))
 root.querySelector('.heatProse').textContent=row[2+i*2+k]
 }
 buttons.forEach((b,i)=>b.onclick=()=>pick(i));pick(memory[id]??0)
}
function heatOnPage(){
 if(p!==49&&(p<83||p>101))return
 const h=document.querySelector('main h1')
 if(!h)return
 const section=document.createElement('section')
 section.className='heatReader'
 heatDepth(section,p+1,lang==='en')
 const route=document.createElement('button')
 route.className='openThermal'
 route.textContent=lang==='en'?'Open illustrated lab →':'Metszet és modell →'
 route.onclick=()=>{galleryEn=lang==='en';const id=p+1;openHearth(hearthState.ids[hearthState.scene]===id?hearthState.scene:[85,88,89,90,91,92,93,94,96,98,100,101,102].includes(id)?1:0,id,true)}
 section.append(route);h.after(section)
}
function hearthLink(){
 return '#heat-'+(hearthState.scene?'house':'oven')+'-'+hearthState.ids[hearthState.scene]+(galleryEn?'-en':'')
}
function openHearth(scene=0,id=hearthState.ids[scene],focus=false){
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 hearthState.scene=scene;hearthState.ids[scene]=id
 view='Gallery';galleryPage=3;document.body.className='illuminated'
 const k=+galleryEn,s=hearthState,points=heatPoints[scene],art=scene?plateArt.house7:plateArt.oven7
 const button=(key,label)=>'<button type="button" id="'+key+'">'+label+'</button>'
 const nav='<div class="g-top"><button id="g-home"><span>✦</span> CODEX HUMANITAS</button><div>'+button('showMap',gal('Panoráma','Panorama'))+button('g-book',gal('Tartalom · 480','Contents · 480'))+button('g-lang',gal('EN','HU'))+'</div></div>'
 const heading=scene?gal('Meleg ház a hóban','A warm house in snow'):gal('A hő útja a kemencében','Heat inside the oven')
 const tabs='<div class="hearthTabs">'+button('baker',gal('A pékség','Bakery'))+button('ovenTab',gal('A kemence','Oven'))+button('houseTab',gal('A téli ház','Winter house'))+'</div>'
 const obj='<div id="heatScene"><img draggable="false" alt="'+heading+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>'+points.map((r,j)=>'<button class="heatPin" data-spot="'+j+'" style="left:'+r[1]+'%;top:'+r[2]+'%" aria-label="'+esc(r[3+k])+'"><b>'+(j+1)+'</b></button>').join('')+'</div>'
 const foot='<div class="heatRibbon">'+points.map((r,j)=>'<button data-spot="'+j+'"><i></i><span>'+(j+1)+' · '+esc(r[3+k])+'</span></button>').join('')+'</div>'
 const left='<div class="g-left"><div class="g-label">'+gal('Hőtan　 /　 Képes műhely','Heat　 /　 Illustrated lab')+'</div><h1 tabindex="-1" id="g-title">'+heading+'</h1>'+obj+'<div class="g-tools">'+button('layerSwitch','')+button('openArt',gal('Teljes kép','Full image'))+'</div>'+foot+'<p class="fieldCaption" aria-live="polite"></p></div>'
 const right='<div class="g-right"><div id="lessonCard" class="heatReader"></div><div id="tryHeat"></div><details id="guessHeat"></details><div class="g-actions">'+button('readHeat','')+button('resetHeat',gal('Alaphelyzet','Reset'))+'</div></div>'
 const index='<details id="heatIndex"><summary>'+gal('A hőtan mind a 20 témája','All 20 heat topics')+'</summary><div>'+heatSequence.map((n,i)=>'<button data-heat="'+n+'">'+(i+1)+' · '+esc(heatLessons[heatIndexOf(n)][k])+'</button>').join('')+'</div></details>'
 $('app').innerHTML='<div id="gallery" class="hearth" lang="'+gal('hu','en')+'">'+nav+'<div class="g-paper" role="main">'+tabs+'<div class="g-spread">'+left+right+'</div>'+index+'<div class="g-end">'+button('heatPrev',gal('← Előző téma','← Previous topic'))+'<span>CODEX HUMANITAS　 /　 B15</span>'+button('heatNext',gal('Következő téma →','Next topic →'))+'</div></div><details class="g-credit"><summary>'+gal('Ábrák és források','Illustrations and sources')+'</summary>'+gal('A kemence és a ház MI-vel készített szemléltető kép. A nyilak elvi irányokat jelölnek.','The oven and house are illustrative AI-generated scenes. The arrows indicate schematic directions.')+credits()+'</details></div>'
 const card=$('lessonCard'),frame=$('heatScene'),caption=document.querySelector('.fieldCaption')
 frame.querySelector('img').src=art
 document.querySelectorAll('.heatRibbon i').forEach((el,j)=>{
 const r=points[j]
 el.style.backgroundImage='url('+art+')';el.style.backgroundPosition=((r[1]*6-50)/5)+'% '+((r[2]*4-50)/3)+'%'
 })
 $('showMap').after(a15door())
 $('showMap').onclick=()=>atlasOpen(true)
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('g-book').onclick=()=>go('Könyv')
 $('g-lang').onclick=()=>{galleryEn=!galleryEn;openHearth(scene,id);$('g-lang').focus({preventScroll:true})}
 $('baker').onclick=()=>galleryGoto(3,true)
 ;['ovenTab','houseTab'].forEach((v,i)=>{$(v).setAttribute('aria-pressed',i===scene);$(v).onclick=()=>openHearth(i,s.ids[i],true)})
 $('openArt').onclick=()=>enlarge(art,heading)
 function layer(){
 const j=points.findIndex(r=>r[0]===id),vis=s.layers&&j>=0
 $('layerSwitch').disabled=false
 $('layerSwitch').setAttribute('aria-pressed',vis)
 $('layerSwitch').textContent=s.layers?gal('Jelölések elrejtése','Hide overlay'):gal('Jelölések mutatása','Show overlay')
 frame.classList.toggle('clean',!s.layers)
 frame.querySelector('svg').innerHTML=vis?'<defs><marker id="heatArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#ffda54"/></marker></defs>'+points[j][5].split(' M').map((d,i)=>'<path d="'+(i?'M':'')+d+'" fill="none" stroke="#632813" stroke-width="1.7"/><path d="'+(i?'M':'')+d+'" fill="none" stroke="#ffda54" stroke-width=".79" marker-end="url(#heatArrow)"/>').join(''):''
 }
 $('layerSwitch').onclick=()=>{s.layers=!s.layers;layer()}
 function choose(n,scroll=false){
 id=n;s.ids[scene]=id
 try{history.replaceState(null,'',hearthLink())}catch{}
 const j=points.findIndex(r=>r[0]===id)
 document.querySelectorAll('[data-spot]').forEach(b=>b.setAttribute('aria-pressed',j===+b.dataset.spot))
 document.querySelectorAll('[data-heat]').forEach(b=>b.setAttribute('aria-pressed',id===+b.dataset.heat))
 caption.textContent=j<0?gal('Külön példa a fejezetből. A képhez a számozott részletekkel térhetsz vissza.','A separate chapter example. Choose a numbered detail to return to the picture.'):heatDescriptions[scene][j][k]
 layer();heatDepth(card,id,galleryEn)
 const idx=id-65,r=id===50?['','','A két adag egyaránt 10 K-nel melegszik','Both portions warm by 10 K','Víz tömege/Water mass','kg','1,5,2','Felvett energia/Energy absorbed','kJ','','A bal oldali fazékban mindig 1 kg víz van. A kijelzett energia a jobb oldali adagra vonatkozik.','The left pot always holds 1 kg. The result refers to the right pot.']:waterData[idx],[min,max,base]=r[6].split(',').map(Number)
 const u=galleryEn&&idx===37?'':r[5]
 $('tryHeat').innerHTML='<div class="g-label">'+gal('Próbáld ki','Experiment')+'</div><p>'+esc(r[2+k])+'</p><label for="heatRange">'+esc(r[4].split('/')[k])+' <strong></strong></label><input id="heatRange" type="range" min="'+min+'" max="'+max+'" value="'+base+'"><div id="hotFigure"></div><output for="heatRange"></output><small>'+esc(r[10+k])+'</small>'
 const slider=$('heatRange')
 function draw(){
 const x=+slider.value
 $('tryHeat').querySelector('strong').textContent=x+' '+u
 $('hotFigure').innerHTML=id===50?potDiagram(x,galleryEn):thermalScene(idx,x,galleryEn)
 $('tryHeat').querySelector('output').textContent=r[7].split('/')[k]+' · '+(id===50?heatValues(id,x).toLocaleString(galleryEn?'en':'hu',{maximumFractionDigits:2})+' kJ':waterResult(idx,x,galleryEn))
 }
 slider.oninput=draw;draw();predictHeat(id,slider,draw)
 $('resetHeat').onclick=()=>{slider.value=base;draw()}
 $('readHeat').textContent=gal('Tudáslap','Read')+' · '+pageId(id-1)+' →'
 $('readHeat').onclick=()=>{lang=gal('hu','en');lastPlateJump=[id,3];go('Lap',id-1)}
 if(scroll){$('heatIndex').open=false;card.scrollIntoView({block:'nearest'});if(innerWidth<850)caption.scrollIntoView({block:'start'})}
 }
 document.querySelectorAll('[data-spot]').forEach(b=>b.onclick=()=>{s.layers=true;choose(points[+b.dataset.spot][0],true)})
 function moveTo(n){
 const other=1-scene
 if(!points.some(a=>a[0]===n)&&heatPoints[other].some(a=>a[0]===n)){openHearth(other,n,true);return}
 choose(n,true)
 }
 document.querySelectorAll('[data-heat]').forEach(b=>b.onclick=()=>moveTo(+b.dataset.heat))
 $('heatPrev').onclick=()=>moveTo(heatSequence[(heatSequence.indexOf(id)+19)%20])
 $('heatNext').onclick=()=>moveTo(heatSequence[(heatSequence.indexOf(id)+1)%20])
 choose(id);scrollTo(0,0)
 if(focus)$('g-title').focus({preventScroll:true})
}
function heatLauncher(){
 const nav=document.createElement('div')
 nav.className='millView heatLaunch'
 ;[gal('Kemencemetszet','Oven cutaway'),gal('Téli ház','Winter house')].forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label+' →';b.onclick=()=>openHearth(i,hearthState.ids[i],true);nav.append(b)
 })
 const bench=document.createElement('button');bench.id='goBench';bench.textContent=gal('A pék asztala →','Baker’s bench →')
 bench.onclick=()=>openBench(120,true);nav.append(bench)
 $('g-scene').before(nav)
}
function potDiagram(m,en){
 const pot=(x,mass)=>'<g transform="translate('+x+' 0)"><path d="M7 39H24M128 39H145" stroke="#79502f" stroke-width="8" stroke-linecap="round"/><rect x="22" y="23" width="108" height="90" rx="14" fill="#e2c29b" stroke="#563720" stroke-width="3"/><rect x="27" y="'+(108-15*mass)+'" width="98" height="'+(15*mass)+'" fill="#39879b" rx="5"/><path d="M19 23H132" stroke="#664329" stroke-width="6" stroke-linecap="round"/><text x="76" y="137" text-anchor="middle" fill="#372519" font-size="16">'+mass+' kg</text></g>'
 return '<svg class="thermalArt" viewBox="0 0 360 150" role="img" aria-label="'+(en?'Reference pot 1 kg, second pot ':'Balra 1 kg víz, jobbra ')+m+' kg">'+pot(18,1)+pot(190,m)+'</svg>'
}
