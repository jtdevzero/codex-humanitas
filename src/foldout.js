let atlasStop=1,insideMill=true
const stations=[
 [11,14,0,0,'A hegyi patak','The stream','A víz útja','Trace the water','Keresd a vízesés alatt a favályút. A patak egy része a házak között is magasabban fut, mint a meder.','Find the timber channel below the falls. Part of the stream runs above the riverbed as it reaches the houses.'],
 [18,46,1,1,'A vízimalom','The watermill','A malom belülről','Inside the mill','Kívül a víz egyetlen nagy kereket forgat. Odabent a molnárnak vízszintes síkban forgó kőre van szüksége. Hogyan jut el hozzá a mozgás?','Water turns one large wheel outside. Inside, the miller needs a stone spinning in a horizontal plane. How does the motion reach it?'],
 [16,74,2,0,'A veteményes','The garden','A föld alatt','Below ground','A sárgarépa levelei és a kerítés fölé kúszó növények között még csak sejteni lehet, mit rejt a talaj. Nézz be az ágyás metszetébe.','The leaves and vines are clues to what the soil conceals. Look at a section through the garden bed.'],
 [86,29,2,4,'Az aratás','The harvest','A termés mérlege','Weigh the harvest','A szekéren zsákokat látsz, a dombon kévéket. Ha két parcella termését hasonlítanád össze, mit mérnél még meg a tömeg mellett?','Sacks on a cart, sheaves on the hillside. To compare two fields, what would you measure besides the weight of the harvest?'],
 [94,66,3,0,'A pékség','The bakery','A kemence melege','Inside the oven','A pék már a kenyereket emeli ki. Hol marad meg a hő, amikor a lángok kialszanak? Figyeld meg a téglaboltozatot.','The baker is lifting out the loaves. Where does heat remain when the fire dies down? Look at the brick arch.'],
 [72,40,4,0,'A tető váza','Timber roofs','A fatároló rétegei','Layers of the shed','Keresd meg a kút fölötti tető oszlopait. A fatároló modelljén külön is megnézheted a fedést, a tartókat és az alapot.','Look at the posts supporting the well roof. Separate the roof, supports and base of another timber structure, the wood shed.']
]
function atlasOpen(refocus=false){
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 view='Gallery';galleryPage=-1;document.body.className='illuminated'
 const k=+galleryEn,art=plateArt.settlement
 try{history.replaceState(null,'',galleryEn?'#panorama-en':'#panorama')}catch{}
 const B=(id,t)=>'<button id="'+id+'">'+t+'</button>'
 const nav='<div class="g-top"><button id="g-home"><span>✦</span> CODEX HUMANITAS</button><div>'+B('g-book',gal('Tartalom · 480','Contents · 480'))+B('g-lang',gal('EN','HU'))+'</div></div>'
 const pins=stations.map(([x,y],j)=>'<button class="vpin" style="left:'+x+'%;top:'+y+'%" data-place="'+j+'" aria-label="'+esc(stations[j][4+k])+'"><b>'+(j+1)+'</b></button>').join('')
 const ribbon=stations.map((s,j)=>'<button data-place="'+j+'"><i></i><strong>'+(j+1)+'　'+esc(s[4+k])+'</strong></button>').join('')
 const header='<div class="atlasTitle"><div><div class="g-label">'+gal('Nyitótábla　 /　 Táj és mesterség','Opening plate　 /　 Landscape and craft')+'</div><h1 tabindex="-1" id="g-title">'+gal('Hogyan él egy falu?','How a village works')+'</h1></div><div class="atlasLead"><i></i><p>'+gal('A víz a malomig fut, a búza a kövek közé kerül. Kövesd a kenyér útját a völgyben.','Water reaches the wheel and grain falls between the stones. Trace a loaf of bread through the valley.')+'</p><div>'+B('mapLens',gal('⊕ Nagyító','⊕ Magnifier'))+B('mapFull',gal('Teljes kép','Full image'))+B('gardenStart',gal('Kertmetszet →','Garden lab →'))+B('breadStart',gal('A pék asztala →','Baker’s bench →'))+B('newHeat',gal('Téli metszet →','Winter lab →'))+'</div></div></div>'
 const chart='<div class="panHint">'+gal('← Húzd oldalra a faluképet →','← Swipe to explore the village →')+'</div><div id="mapWindow"><div id="mapSheet"><img draggable="false" alt="'+gal('Hegyi patak, vízimalom, aratás, veteményes és pékség a falu piactere körül.','Stream, mill, fields, garden and bakery around the village square.')+'">'+pins+'<div id="mapGlass" hidden></div></div></div>'
 const foot='<div id="atlasFocus"><div><div class="g-label"></div><h2></h2></div><p></p>'+B('visitStation','')+'</div><div class="mapRibbon">'+ribbon+'</div>'
 $('app').innerHTML='<div id="gallery" lang="'+gal('hu','en')+'">'+nav+'<div class="g-paper atlasPaper" role="main">'+header+chart+foot+'<div class="g-end">'+B('oldAtlas',gal('Az eredeti falu','Original village'))+'<span>CODEX HUMANITAS　 •　 B15</span>'+B('tour',gal('Első tábla →','First plate →'))+'</div></div><details class="g-credit"><summary>'+gal('Az illusztrációkról és a könyvekről','Art and reading')+'</summary>'+credits()+'</details></div>'
 const viewport=$('mapWindow'),sheet=$('mapSheet'),glass=$('mapGlass'),panel=$('atlasFocus')
 sheet.querySelector('img').src=art
 document.querySelector('.atlasLead i').style.backgroundImage='url('+plateArt.specimens+')'
 function select(j,move=false){
 atlasStop=j
 const s=stations[j]
 document.querySelectorAll('[data-place]').forEach(btn=>btn.setAttribute('aria-pressed',j===+btn.dataset.place))
 panel.querySelector('.g-label').textContent=gal('Helyszín','Station')+'　0'+(j+1)+' / 06'
 panel.querySelector('h2').textContent=s[4+k]
 panel.querySelector('p').textContent=s[8+k]
 $('visitStation').textContent=s[6+k]+' →'
 if(move)viewport.scrollLeft=sheet.clientWidth*s[0]/100-viewport.clientWidth/2
 }
 document.querySelectorAll('.mapRibbon i').forEach((el,j)=>{
 const s=stations[j]
 el.style.backgroundImage='url('+art+')'
 el.style.backgroundPosition=((s[0]*9-50)/8)+'% '+((s[1]*4.5-50)/3.5)+'%'
 })
 document.querySelectorAll('[data-place]').forEach(btn=>btn.onclick=()=>{
 select(+btn.dataset.place,true)
 panel.scrollIntoView({block:'nearest'});if(btn.classList.contains('vpin'))$('visitStation').focus({preventScroll:true})
 })
 $('visitStation').onclick=()=>{
 const [, ,i,n]=stations[atlasStop]
 if(i===1)insideMill=true
 if(i===4)shedMode=1
 else galleryMemory[i]=n
 galleryGoto(i,true)
 }
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('g-book').onclick=()=>go('Könyv')
 $('oldAtlas').onclick=()=>{villageEN=galleryEn;go('Képes atlasz')}
 $('g-lang').onclick=()=>{galleryEn=!galleryEn;atlasOpen();$('g-lang').focus({preventScroll:true})}
 $('tour').onclick=()=>galleryGoto(0,true)
 $('g-book').before(a15door())
 $('gardenStart').onclick=()=>openGarden(122,true)
 $('breadStart').onclick=()=>openBench(120,true)
 $('newHeat').onclick=()=>openHearth(1,93,true)
 $('mapFull').onclick=()=>enlarge(art,$('g-title').textContent)
 let px=.5,py=.5
 function aim(x,y){
 px=Math.max(0,Math.min(x,1));py=Math.max(0,Math.min(y,1))
 const w=sheet.clientWidth,h=sheet.clientHeight,r=glass.offsetWidth/2
 const left=Math.max(viewport.scrollLeft,Math.min(viewport.scrollLeft+viewport.clientWidth-2*r,w*px-r))
 const top=Math.max(0,Math.min(h-2*r,h*py-r))
 glass.style.left=left+'px';glass.style.top=top+'px'
 glass.style.backgroundSize=2*w+'px '+2*h+'px'
 glass.style.backgroundPosition=(glass.clientWidth/2-2*w*px)+'px '+(glass.clientHeight/2-2*h*py)+'px'
 }
 $('mapLens').onclick=()=>{
 const on=glass.hidden;glass.hidden=!on
 sheet.classList.toggle('magnifying',on)
 $('mapLens').setAttribute('aria-pressed',on)
 $('mapLens').textContent=on?gal('⊖ Bezárás','⊖ Close'):gal('⊕ Nagyító','⊕ Magnifier')
 if(on){glass.style.backgroundImage='url('+art+')';sheet.tabIndex=0;sheet.focus({preventScroll:true});aim((viewport.scrollLeft+viewport.clientWidth/2)/sheet.clientWidth,.5)}
 else{sheet.removeAttribute('tabindex');$('mapLens').focus({preventScroll:true})}
 }
 sheet.onpointerdown=sheet.onpointermove=e=>{if(glass.hidden)return;let r=sheet.getBoundingClientRect();aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}
 sheet.onkeydown=e=>{
 if(glass.hidden)return
 if(e.key==='Escape')$('mapLens').click()
 if(e.key.startsWith('Arrow')){e.stopPropagation();e.preventDefault();aim(px+(e.key==='ArrowRight'?.04:e.key==='ArrowLeft'?-.04:0),py+(e.key==='ArrowDown'?.06:e.key==='ArrowUp'?-.06:0))}
 }
 select(atlasStop,true);scrollTo(0,0)
 $(refocus?'g-title':'g-book').focus({preventScroll:true})
}
