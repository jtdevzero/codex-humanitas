function readTerrain(){
 const box=document.createElement('details')
 box.className='studyInsert'
 box.innerHTML='<summary>'+gal('Terepolvasás · Melyik lejtő meredekebb?','Read the land · Which slope is steeper?')+'</summary><svg role="img" aria-label="'+gal('Szintvonalak két lejtőn','Contours on two slopes')+'" viewBox="0 0 480 220"></svg><button>'+gal('Mutasd a metszetet','Show profile')+'</button><p>'+gal('Minden vonal azonos magasságú pontokat köt össze. Két vonal között 20 métert emelkedünk. Az A oldalon rövidebb vízszintes úton tesszük meg ugyanazt a szintkülönbséget.','Each line connects points at the same elevation. The interval is 20 metres. On side A we gain the same height over a shorter horizontal distance.')+'</p>'
 const svg=box.querySelector('svg'),btn=box.querySelector('button')
 let profile=false
 const draw=()=>{
 svg.innerHTML=(profile?
 '<path d="M25 168L65 138L95 108L125 78L155 48L180 39L215 48L285 78L355 108L425 138L465 168V181H25Z" fill="#c8d6a4" stroke="#45593a" stroke-width="2"/>'+
 [0,1,2,3].map(i=>'<path d="M'+(65+i*30)+' '+(138-i*30)+'H'+(425-i*70)+'" stroke="#795534" stroke-dasharray="4 3"/><text x="179" y="'+(133-i*30)+'">'+(100+i*20)+' m</text>').join(''):
 [0,1,2,3].map(i=>'<ellipse cx="'+(245-i*20)+'" cy="106" rx="'+(180-i*50)+'" ry="'+(91-i*21)+'" fill="'+['#e9dfba','#d2daa8','#acc398','#87a97d'][i]+'" stroke="#745437" stroke-width="2"/><text x="'+(431-i*70)+'" y="93">'+(100+i*20)+'</text>').join('')+'<path d="M28 106H455" stroke="#552e1a" stroke-dasharray="4 4"/>')+
 '<text x="11" y="110">A</text><text x="458" y="110">B</text><text x="240" text-anchor="middle" y="209">'+gal('Szintköz 20 m · szemléltető rajz','Interval 20 m · schematic')+'</text>'
 btn.textContent=profile?gal('Vissza a térképhez','Back to map'):gal('Mutasd a metszetet','Show profile')
 btn.setAttribute('aria-pressed',profile)
 }
 btn.onclick=()=>{profile=!profile;draw()};draw()
 return box
}
function millTrace(){
 const box=document.createElement('details')
 box.className='studyInsert'
 const lab=[gal('Vízikerék','Waterwheel'),gal('Vízszintes tengely','Horizontal shaft'),gal('Derékszögű hajtás','Right-angle drive'),gal('Malomkő','Millstone')]
 const notes=gal(['A vályúból a kerék felső részére érkezik a víz. A megtelt rekeszek súlya forgatja a kereket.','A tengely a kerékaggyal együtt fordul. A fal túloldalán már a hajtás része.','A fogaskerékpár két egymásra merőleges tengelyt kapcsol össze. Figyeld meg a vízszintes és a függőleges szakasz találkozását.','A függőleges tengely a felső követ forgatja. Az alsó kő áll. A két kő közé jutó szemek őrlés közben aprózódnak.'],['Water reaches the top of the wheel. The weight of filled buckets turns it.','The shaft turns with the hub. On the other side of the wall it drives the mechanism.','A gear pair links perpendicular shafts. Find where the horizontal and vertical sections meet.','The vertical shaft turns the upper stone. The lower stone stays still. Grain breaks into smaller pieces between the stones.'])
 box.innerHTML='<summary>'+gal('Erőátvitel · A keréktől a kőig','Power train · From wheel to stone')+'</summary><svg role="img" viewBox="0 0 460 197" aria-label="'+lab.join(', ')+'"></svg><div></div><p aria-live="polite"></p><small>'+gal('Elvi rajz. A festett malombelsőben a hajtás egyes elemei takarásban vannak.','Schematic. The painted interior does not show all parts of the drive.')+'</small>'
 const nav=box.querySelector('div')
 function draw(idx){
 const c=i=>idx===i?'#a44021':'#755938'
 box.querySelector('svg').innerHTML='<path d="M14 9H75V42" stroke="#31849b" stroke-width="10" fill="none"/><circle cx="92" cy="102" r="63" stroke="'+c(0)+'" stroke-width="15" fill="#ebd5a5"/>'+
 Array.from({length:12},(_,i)=>'<path d="M92 102V36" transform="rotate('+i*30+' 92 102)" stroke="'+c(0)+'" stroke-width="5"/>').join('')+
 '<path d="M92 102H293" stroke="'+c(1)+'" stroke-width="13"/><path d="M325 150V35" stroke="'+c(2)+'" stroke-width="10"/><path d="M293 72V132L320 105V99Z M295 134H355L328 107H322Z" stroke="'+c(2)+'" stroke-width="4" fill="#c19a5e"/><rect x="261" y="48" width="128" height="19" rx="8" fill="#7f817b"/><rect x="261" y="24" width="128" height="20" rx="8" fill="'+c(3)+'"/><path d="M250 20Q325 -1 395 20l-7 -9" stroke="'+c(3)+'" stroke-width="2" fill="none"/>'+
 [[92,103],[207,102],[325,132],[325,34]].map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff9e6" stroke="'+c(j)+'" stroke-width="'+(idx===j?5:1)+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle">'+(j+1)+'</text>').join('')+'<text x="230" y="192" text-anchor="middle">'+lab[idx]+'</text>'
 nav.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===idx))
 box.querySelector('p').textContent=notes[idx]
 }
 lab.forEach((v,j)=>{const a=document.createElement('button');a.textContent=j+1;a.setAttribute('aria-label',v);a.onclick=()=>draw(j);nav.append(a)})
 draw(0);return box
}
function millView(){
 const nav=document.createElement('div')
 nav.className='millView'
 ;[gal('Parti malom','Riverside mill'),gal('Metszeti kép','Cutaway')].forEach((v,i)=>{
 const b=document.createElement('button')
 b.textContent=v;b.setAttribute('aria-pressed',insideMill===!!i)
 b.onclick=()=>{insideMill=!!i;galleryGoto(1);document.querySelectorAll('.millView button')[i].focus()}
 nav.append(b)
 })
 $('g-scene').before(nav)
}
function shedLabels(mount){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 470 470')
 svg.setAttribute('aria-hidden','true')
 const names=gal(['Fedés','Szarufák','Lécezés','Oszlop','Padló','Talp'],['Roof','Rafters','Slats','Post','Floor','Foot'])
 svg.innerHTML=[[280,85,358,37],[128,132,14,145],[236,237,390,205],[99,299,14,275],[183,377,20,401],[205,419,343,446]].map(([x,y,u,v],j)=>'<line x1="'+x+'" y1="'+y+'" x2="'+(u+22)+'" y2="'+v+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/><text x="'+u+'" y="'+v+'">'+names[j]+'</text>').join('')
 mount.firstChild.classList.add('shedDiagram');mount.firstChild.append(svg)
}
