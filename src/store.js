function shedSpread(){
 const captions=gal(['Talapzat','Oszlopok','Lécezés','Szarufák','Fedés','Farakat'],['Base','Posts','Slats','Rafters','Roofing','Logs'])
 const steps=captions.map((name,i)=>'<button data-unit="'+i+'"><img alt="" src="'+plateArt[i===5?'complete':'step'+i]+'"><span>'+(i+1)+' · '+name+'</span></button>').join('')
 const views=['front','side','top'].map((name,i)=>'<button data-ortho="'+name+'"><img alt="" src="'+plateArt[name]+'">'+gal(['Elöl','Oldalt','Felül'],['Front','Side','Top'])[i]+'</button>').join('')
 return ['<div class="g-tools">'+gal(['Összeállítás','Robbantott','Forgatás · 3D'],['Assembly','Exploded','Rotate · 3D']).map((n,i)=>'<button data-mode="'+i+'">'+n+'</button>').join('')+'</div><div id="g-model"></div><p class="g-limit">'+gal('Szemléltető modell. A kötések és a méretezés nincsenek kidolgozva.','Illustrative model. Joints and structural sizing are omitted.')+'</p>',
 '<div class="g-label">'+gal('Szerkezeti sorrend','Assembly sequence')+'</div><div class="g-stages">'+steps+'</div><div id="g-structure" aria-live="polite"></div><div class="g-label">'+gal('Merőleges vetületek','Orthographic views')+'</div><div class="g-orthos">'+views+'</div>']
}
function wireShed(){
 const notes=gal(['A talpak és a padló között két hossztartó húzódik. Keresd meg, hol támaszkodnak fel.','A két oszlopsor eltérő magassága adja a tető lejtését.','A lécek között át lehet látni. A belső válaszfal két rekeszre osztja a teret.','A ferde szarufák keresztben hidalják át a két gerendát.','A fedés túlnyúlik az oldalfal síkján. Felülnézetben eltakarja a padlót.','Hasonlítsd össze a két rekeszt. Melyik szerkezeti elem választja el a rakatokat?'],['Two long beams support the floor. Find the six blocks beneath them.','The difference in post height gives the roof its slope.','Gaps separate the slats. A central partition divides the two bays.','Sloping rafters span the two beams.','The roof projects beyond the walls. It hides the floor in plan view.','Compare the bays. Which element separates the two stacks?'])
 const modes=document.querySelectorAll('[data-mode]'),units=document.querySelectorAll('[data-unit]')
 function show(mode,n){
 shedMode=mode;galleryMemory[4]=n
 const mount=$('g-model')
 modes.forEach((b,j)=>b.setAttribute('aria-pressed',mode===j))
 units.forEach((b,j)=>b.setAttribute('aria-pressed',!mode&&n===j))
 const cap=mode===1?gal('A tető, a váz és az alap különválasztva. A hasábok nélkül jobban látszik az oszlopok helye.','Roof, frame and base separated. Removing the logs reveals the posts.'):mode===2?gal('Forgasd húzással vagy a nyilakkal. A csúszka széthúzza a rétegeket.','Drag or use arrow keys to rotate. Move the slider to separate the layers.'):notes[n]
 $('g-structure').textContent=cap
 if(!mode){
 const note=document.createElement('p'),total=shedCounts.slice(0,n+1).reduce((a,b)=>a+b,0)
 note.textContent=gal('A modellen hozzáadott elemek száma ','New model elements ')+shedCounts[n]+gal(', összesen ',', total ')+total+'.'
 $('g-structure').append(note)
 }
 if(mode===2){
 const f=document.createElement('iframe');f.title=gal('A fatároló térmodellje','Timber store in 3D')
 f.srcdoc=storeViewer(galleryEn);mount.textContent='';mount.appendChild(f)
 }else{
 const source=plateArt[mode===1?'exploded':n===5?'complete':'step'+n]
 mount.innerHTML='<button aria-label="'+gal('Nagyítás','Enlarge')+'"><img src="'+source+'" alt="'+cap+'"></button>'
 mount.firstChild.onclick=()=>enlarge(source,cap)
 if(mode===1)shedLabels(mount)
 }
 }
 units.forEach((b,i)=>b.onclick=()=>{show(0,i);if(innerWidth<850)$('g-model').scrollIntoView({block:'center'})})
 modes.forEach((b,i)=>b.onclick=()=>show(i,galleryMemory[4]))
 document.querySelectorAll('[data-ortho]').forEach(b=>b.onclick=()=>enlarge(plateArt[b.dataset.ortho],b.innerText))
 show(shedMode,galleryMemory[4])
}
function storeViewer(en){
 const html=new TextDecoder().decode(Uint8Array.from(atob('STORE_VIEWER'),c=>c.charCodeAt(0)))
 return html.replace('LANG_CODE',en?'en':'hu')
}
