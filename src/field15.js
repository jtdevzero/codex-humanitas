const atlasLabs=[
 ['Építészet','Architecture','A ház rétegei','Anatomy of a house',0,[141,53,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159]],
 ['Mechanika','Mechanics','A forgás útja','Passing on rotation',-1,[1,39,224,225,230,231,232,233,234,235]],
 ['Energia','Energy','Víz, szél és nap','Water, wind and sun',1,[338,336,334,337,8,47,344,345]],
 ['Mesterségek','Crafts','Kéz és anyag','Hands and materials',2,[196,180,58,185,189,192,193,194]],
 ['Civilizáció','Civilisation','Átkelőből város','From ford to town',3,[451,431,63,60,175,176]],
 ['Tárgymutató','Index','A tudás térképe','Map of knowledge',3,[]]
]
const a15prefs=new WeakMap()
function a15state(){
 if(!a15prefs.has(d))a15prefs.set(d,{values:{},tabs:[0,0,0,0,0,0],q:'',ch:-1,offset:0,back:null})
 return a15prefs.get(d)
}
function a15door(){
 const b=document.createElement('button');b.className='a15door'
 b.textContent=gal('Műhelyek és tárgymutató →','Labs and index →')
 b.onclick=()=>atlasLab(5,true)
 return b
}
function a15return(){
 if(view!=='Lap')return
 const s=a15state()
 if(!s.back||s.back[1]!==p)return
 const b=document.createElement('button');b.className='plateReturn';b.id='a15back'
 b.textContent=lang==='en'?'← Back to atlas':'← Vissza az atlaszhoz'
 b.onclick=()=>{galleryEn=lang==='en';atlasLab(s.back[0],true)}
 document.querySelector('main h1')?.after(b)
}
function atlasLab(i=5,focus=false){
 plateObserver?.disconnect();stop();clearTimeout(delay);window.speechSynthesis?.cancel()
 view='Gallery';galleryPage=-1;document.body.className='illuminated'
 const k=+galleryEn,s=a15state(),r=atlasLabs[i],tr=gal,range=n=>Array.from({length:n},(_,j)=>j)
 const fmt=n=>n.toLocaleString(k?'en-US':'hu-HU',{maximumFractionDigits:2})
 const btn=(id,t)=>'<button type="button" id="'+id+'">'+t+'</button>'
 const book=n=>{lang=k?'en':'hu';s.back=[i,n-1];go('Lap',n-1)}
 const title=n=>esc(master[n-1][1+k])
 const tag=n=>'CH-'+String(n).padStart(3,'0')
 const leaf=n=>'<button data-article="'+n+'"><small>'+tag(n)+'</small> '+title(n)+'</button>'
 const art=j=>'<div class="a15art image'+j+'" role="img" aria-label="'+atlasLabs[j][2+k]+'"></div>'
 const tabs=atlasLabs.map((m,j)=>'<button data-lab="'+j+'" aria-pressed="'+(j===i)+'"><small>0'+(j+1)+'</small> '+m[k]+'</button>').join('')
 const bar='<div class="g-top">'+btn('g-home','✦ CODEX HUMANITAS')+'<div>'+btn('showMap',tr('Panoráma','Panorama'))+btn('g-book',tr('Tartalom','Contents'))+btn('g-lang',tr('EN','HU'))+'</div></div>'
 const left=i===5?'<div class="a15covers">'+atlasLabs.slice(0,5).map((m,j)=>'<button data-lab="'+j+'">'+art(j)+'<strong>'+m[k]+'</strong></button>').join('')+'</div><div class="a15links">'+[tr('Kertmetszet','Garden'),tr('Pékség','Bakery'),tr('Kemence','Oven'),tr('Téli ház','Winter house')].map((t,j)=>btn('jump'+j,t)).join('')+'</div>':art(i)+'<div class="a15links" id="a15tools"></div><div id="a15note"></div>'
 const refs=i===5?'':'<details class="a15refs"><summary>'+tr('Kapcsolódó tudáslapok','Related articles')+' · '+r[5].length+'</summary><div>'+r[5].map(leaf).join('')+'</div></details>'
 const sources=[
 ['OpenStax · Heat transfer','https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer'],
 ['OpenStax · Rotation','https://openstax.org/books/university-physics-volume-1/pages/10-introduction'],
 ['DOE · Hydropower','https://www.energy.gov/cmei/water/how-hydropower-works'],
 ['The Met · Roman Luxury Glass','https://www.metmuseum.org/essays/roman-luxury-glass']]
 $('app').innerHTML='<div id="gallery" class="a15" lang="'+tr('hu','en')+'">'+bar+'<div class="g-paper"><nav class="labnav">'+tabs+'</nav><div class="g-spread" role="main"><div class="g-left"><div class="g-label">CODEX HUMANITAS　 /　 '+tr('Képes műhely','Illustrated lab')+'　0'+(i+1)+'</div><h1 id="g-title" tabindex="-1">'+r[2+k]+'</h1>'+left+'</div><div class="g-right" id="a15right"></div></div>'+refs+'<div class="g-end">'+btn('precede',tr('← Előző','← Previous'))+'<span>CODEX HUMANITAS　 /　 B15</span>'+btn('proceed',tr('Következő →','Next →'))+'</div></div><details class="g-credit"><summary>'+tr('Képek és háttéranyagok','Art and references')+'</summary>'+tr('MI-vel készült szemléltető festmények. A számítások egyszerűsített példák.','AI-generated illustrations. Calculations are simplified examples.')+' '+sources.map(([t,u])=>'<a href="'+u+'">'+t+'</a>').join(' · ')+'</details></div>'
 try{history.replaceState(null,'','#lab-'+(10+i)+(k?'-en':''))}catch{}
 document.querySelectorAll('.a15art').forEach(el=>{
 const j=atlasLabs[+el.className.slice(-1)][4]
 el.style.backgroundImage='url('+(j<0?plateArt.workshop:plateArt.atlas15)+')'
 if(j<0)el.style.backgroundSize='cover'
 else el.style.backgroundPosition=(j%2?'99.5%':'0.5%')+' '+(j>1?'99.5%':'0.5%')
 })
 $('g-home').onclick=()=>{clearPlateHash();cover()}
 $('showMap').onclick=()=>atlasOpen(true)
 $('g-lang').onclick=()=>{galleryEn=!galleryEn;atlasLab(i);$('g-lang').focus()}
 $('g-book').onclick=()=>{lang=k?'en':'hu';go('Könyv')}
 $('precede').onclick=()=>atlasLab((i+5)%6,true)
 $('proceed').onclick=()=>atlasLab((i+1)%6,true)
 document.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>atlasLab(+b.dataset.lab,true))
 function wire(){document.querySelectorAll('[data-article]').forEach(b=>b.onclick=()=>book(+b.dataset.article))}
 const right=$('a15right')
 if(i===5){
 ;[()=>openGarden(122,true),()=>openBench(120,true),()=>openHearth(0,86,true),()=>openHearth(1,93,true)].forEach((fn,j)=>$('jump'+j).onclick=fn)
 right.innerHTML='<label for="find15">'+tr('Keresés 480 tudáslapon','Search 480 articles')+'</label><input id="find15" type="search" placeholder="'+tr('Pl. forgás, water, CH-141','Try rotation, víz, CH-141')+'"><select id="group15" aria-label="'+tr('Fejezet','Chapter')+'"><option value="-1">'+tr('Minden fejezet','All chapters')+'</option>'+chapters.map((c,j)=>'<option value="'+j+'">'+esc(k?engChap[j]:c)+'</option>').join('')+'</select><div class="a15links">'+btn('prev15','←')+'<output id="count15" aria-live="polite"></output>'+btn('next15','→')+'</div><div id="results15"></div>'
 const q=$('find15'),sel=$('group15'),fold=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
 q.value=s.q;sel.value=s.ch
 function search(){
 s.q=q.value;s.ch=+sel.value
 const terms=fold(s.q).split(/\s+/)
 const hits=master.map((m,j)=>j+1).filter(n=>{
 const m=master[n-1],str=fold([tag(n),m[1],m[2],m[0],engChap[chapters.indexOf(m[0])]].join(' '))
 return (s.ch<0||m[0]===chapters[s.ch])&&terms.every(t=>str.includes(t))
 })
 const n=hits.length,o=s.offset
 $('count15').textContent=n?(o+1)+'–'+Math.min(n,o+8)+' / '+n:tr('Nincs találat','No matches')
 $('prev15').disabled=!o;$('next15').disabled=o+8>=n
 $('results15').innerHTML=hits.slice(o,o+8).map(leaf).join('');wire()
 }
 q.oninput=sel.onchange=()=>{s.offset=0;search()}
 $('prev15').onclick=()=>{s.offset-=8;search()};$('next15').onclick=()=>{s.offset+=8;search()}
 $('prev15').ariaLabel=tr('Előző találatok','Previous results');$('next15').ariaLabel=tr('További találatok','More results')
 search()
 }else{
 const names=[
 [['Tájolás','Orientation'],['Falrétegek','Wall layers'],['Tetővíz','Roof runoff']],
 [['Fogaskerék','Gears'],['Szíjhajtás','Belt drive'],['Forgattyú','Crank']],
 [['Víz','Water'],['Szél','Wind'],['Nap','Sun']],
 [['Fazekasság','Pottery'],['Üveg','Glass'],['Szövés','Weaving']],
 [['Gázló','Ford'],['Híd','Bridge'],['Vasút','Railway']]][i]
 $('a15tools').innerHTML=names.map((a,j)=>btn('mode15'+j,a[k])).join('')
 const tools=$('a15tools')
 function action(id,label,fn){tools.insertAdjacentHTML('beforeend',btn(id,label));$(id).onclick=fn}
 if(!i)action('parts15',tr('Robbantott ábra és 3D →','Exploded view and 3D →'),()=>{shedMode=1;galleryGoto(4,true)})
 if(i===1||i===2)action('wheel15',tr('3D vízimalom →','3D mill →'),()=>{galleryGoto(1,true);$('g-wheel').click()})
 if(i===4)action('time15',tr('Idővonal →','Timeline →'),()=>go('Idővonal'))
 const initial=[[141,53,155],[1,234,230],[338,336,334],[196,180,58],[451,431,60]]
 function mode(j){
 s.tabs[i]=j
 names.forEach((a,h)=>$('mode15'+h).setAttribute('aria-pressed',j===h))
 const cfg=labFormula(i,j,k),key=i+'-'+j,vals=s.values[key]??(s.values[key]=cfg.args.map(x=>x[3]))
 right.innerHTML='<div class="g-label">'+tr('Próbáld ki','Try it')+'　 /　 '+names[j][k]+'</div><h2>'+cfg.heading+'</h2><div id="figure15"></div>'+cfg.args.map(([label,min,max,val,step],a)=>'<label>'+label+' <output></output><input type="range" min="'+min+'" max="'+max+'" step="'+(step||1)+'" value="'+vals[a]+'"></label>').join('')+'<div id="answer15" aria-live="polite"></div><div class="a15links">'+btn('reset15',tr('Alaphelyzet','Reset'))+btn('read15',tag(initial[i][j])+' →')+'</div>'
 const inputs=[...right.querySelectorAll('input')]
 function draw(){
 inputs.forEach((el,h)=>{vals[h]=+el.value;el.previousElementSibling.textContent=fmt(vals[h])})
 const [value,unit,detail,svg]=cfg.calc(...vals)
 $('answer15').innerHTML='<strong>'+fmt(value)+' '+unit+'</strong><div>'+detail+'</div>'
 $('figure15').innerHTML='<svg viewBox="0 0 320 144" role="img" aria-label="'+esc(cfg.heading)+'" xmlns="http://www.w3.org/2000/svg">'+svg+'</svg>'
 }
 $('a15note').innerHTML='<p>'+cfg.note+'</p><div>'+cfg.rule+'</div>'
 inputs.forEach(el=>el.oninput=draw)
 $('reset15').onclick=()=>{inputs.forEach((el,h)=>el.value=cfg.args[h][3]);draw()}
 $('read15').onclick=()=>book(initial[i][j])
 draw()
 }
 names.forEach((a,j)=>$('mode15'+j).onclick=()=>mode(j));mode(s.tabs[i]);wire()
 }
 scrollTo(0,0);if(focus)$('g-title').focus({preventScroll:true})
}
