const villageImage='data:image/webp;base64,PICTURE_DATA'
const places=[
[36,18,137,'Az aratás','The harvest','A dombon kévék sorakoznak. A kévék száma önmagában keveset mond a termésről. A szem tömegét és a learatott területet együtt kell ismernünk.','Sheaves dot the hillside. Counting them tells us little about yield until we know the mass of grain and the area harvested.','Két hektárról 8 tonna szem érkezik. Mennyi jut egy hektárra?','Two hectares produce eight tonnes. What is the yield per hectare?','8 ÷ 2 = 4 t/ha. A szalma tömege ebben nincs benne.','8 ÷ 2 = 4 t/ha, excluding straw.'],
[89,60,41,'A csűr','The granary','A nyitott kapu mögött gabona áll halomban. A termés egyszerre érkezik, de a malom naponta csak egy részét dolgozza fel. A csűr áthidalja ezt az időbeli különbséget.','Grain lies in a heap behind the doors. The harvest arrives in a short burst, while the mill processes a little each day. Storage bridges the gap.','Hány napra elég 8 tonna, ha naponta 400 kg kerül a malomba?','How long will eight tonnes last at 400 kg per day?','8000 ÷ 400 = 20 nap, veszteség és új beszállítás nélkül.','8,000 ÷ 400 = 20 days without losses or new deliveries.'],
[28,56,7,'A vízimalom','The watermill','A kerék lapátjaira erőt fejt ki a víz. A tengely a falon át a malom belsejébe vezeti a forgást. Ott az áttétel a malomkőhöz igazíthatja a fordulatszámot.','Water pushes the paddles. The axle carries rotation through the wall. Inside, gearing can adapt the speed to the millstone.','Mi történik az elméleti vízteljesítménnyel, ha a vízhozam felére esik?','What happens to ideal hydraulic power if flow halves?','Azonos esésmagasságnál P = ρgQh, így a teljesítmény is feleződik. A tengelyen a veszteségek miatt kevesebb hasznosul.','At fixed head, P = ρgQh halves. Losses reduce the power reaching the axle.'],
[51,44,241,'A kőhíd','The stone bridge','A szekér alatt ék alakú kövek rajzolják ki az ívet. A kövek egymásnak feszülnek. Az erő a két hídfő felé halad, ahol a partnak az oldalirányú nyomást is fel kell vennie.','Wedge-shaped stones form the arch beneath the cart. They press against each other, carrying loads towards abutments that also resist horizontal thrust.','Miért előny, hogy az ív egyetlen nyílással éri át a patakot?','Why might a single span help this stream?','Nincs középső pillér, amely körül az uszadék feltorlódhatna. A part menti szűkület ettől még befolyásolja a sodrást.','There is no central pier to trap debris. The banks can still constrict the current.'],
[68,35,430,'A piactér','The market','A tölgy alatt több út találkozik. A molnár lisztet hoz, a kertész friss termést. Egy átkelő kiesése akkor is megváltoztathatja a kínálatot, ha a földeken ugyanannyi termett.','Several routes meet beneath the oak. The miller brings flour and the gardener brings produce. Losing a crossing can change supply even when the harvest is unchanged.','Miből különítenéd el a rossz termést a szállítási késéstől?','How could you distinguish a poor harvest from a delivery delay?','Vesd össze a csűr készletét a piacra érkező mennyiséggel. A telt csűr és az üres stand együtt szállítási gondra is utalhat.','Compare stocks with arrivals. Full stores and empty stalls together may indicate a transport problem.'],
[14,78,134,'Az öntözőárok','The irrigation ditch','A veteményes szélén keskeny vízág fut. Kövesd vissza a kis zsilipig. A kert és a malom ugyanarra a vízfolyásra támaszkodik, ezért az elágazás helye is számít.','Follow the narrow channel beside the beds back to its gate. The garden and mill share a stream, so the position of the diversion matters.','Hány liter víz felel meg 3 mm csapadéknak 40 m² ágyáson?','What volume is equivalent to 3 mm of rain over 40 m²?','1 mm egy négyzetméteren 1 liter. Az ágyásra 120 liter jutna egyenletes eloszlásnál.','One millimetre over a square metre is one litre. Even coverage gives 120 litres.']]
let villageN=0,villageEN=false,glassOn=false
function vl(a,b){return villageEN?b:a}
function panorama(){
 const v=vl
 return ['<div lang="'+v('hu','en')+'" class="plateHead"><small>CODEX HUMANITAS　 /　 '+v('Képes atlasz','Illustrated atlas')+'　·　01</small><h1>'+v('A patak mentén','Along the stream')+'</h1><p>'+v('Hogyan jut el a gabona a domboldalról a piacra? Kövesd a számozott állomásokat.','How does grain reach the market from the hillside? Follow the numbered stops.')+'</p><nav>'+btn(v('Nagyító','Magnifier'),'toggleGlass()',glassOn)+btn(v('English','Magyar'),"villageEN=!villageEN;go('Képes atlasz')")+'</nav></div><div id="land"><img draggable="false" alt="'+v('Folyóvölgy aratókkal, csűrrel, vízimalommal, kőhíddal, piaccal és öntözött kerttel.','River valley with harvesters, granary, mill, arch bridge, market and irrigated garden.')+'" src="'+villageImage+'">'+places.map((r,i)=>'<button class="pin" aria-label="'+(i+1)+' · '+r[villageEN?4:3]+'" style="left:'+r[0]+'%;top:'+r[1]+'%" onclick="visitSite('+i+')"><span>'+(i+1)+'</span></button>').join('')+'<div id="lens" hidden></div></div><div class="legend">'+places.map((r,i)=>btn((i+1)+'　'+r[villageEN?4:3],'visitSite('+i+')')).join('')+'</div><p class="plateCredit">'+v('I. tábla　·　Képzeletbeli folyóvölgy, szemléltető tájkép','Plate I　·　An imaginary river valley, illustrative landscape')+'</p>','<div id="siteText" lang="'+v('hu','en')+'"></div>']
}
function visitSite(i,scroll=true){
 villageN=(i+places.length)%places.length
 const r=places[villageN],n=villageEN?1:0
 for(const sel of ['.pin','.legend button'])document.querySelectorAll(sel).forEach((el,j)=>el.setAttribute('aria-pressed',j===villageN))
 $('siteText').innerHTML='<div class="roundel" aria-hidden="true"></div><small>'+vl('Állomás','Stop')+'　0'+(villageN+1)+' / 06</small><h2 aria-live="polite">'+r[3+n]+'</h2><p>'+r[5+n]+'</p><details><summary>'+r[7+n]+'</summary><p>'+r[9+n]+'</p></details><div class="routeButtons">'+btn('←','visitSite(villageN-1)')+btn(vl('Következő','Next')+'　→','visitSite(villageN+1)',true)+'</div>'+btn(vl('Kapcsolódó lap','Related entry')+' · '+pageId(r[2]),"lang=vl('hu','en');cross("+r[2]+",'Képes atlasz')")+'<p>'+btn(vl('↑ Vissza a képhez','↑ Back to picture'),"document.querySelector('.plateHead').scrollIntoView()")+'</p>'
 if(villageN===2)$('siteText').insertAdjacentHTML('beforeend','<p><a target="_blank" rel="noopener" href="https://jtdevzero.github.io/codex-humanitas/mill.html">'+vl('Vízikerék · 3D modell ↗','Waterwheel · 3D model (HU) ↗')+'</a></p>')
 const el=$('siteText').firstElementChild
 el.style.backgroundImage='url('+villageImage+')'
 el.style.backgroundPosition=((r[0]*5.1-50)/4.1)+'% '+((r[1]*3.4-50)/2.4)+'%'
 if(scroll&&innerWidth<960)$('siteText').scrollIntoView({block:'start'})
 if(glassOn)aimGlass(r[0]/100,r[1]/100)
}
function aimGlass(x,y){
 let el=$('lens'),box=$('land'),w=box.clientWidth,h=box.clientHeight,d=el.offsetWidth
 el.style.left=Math.max(0,Math.min(w-d,x*w-d/2))+'px'
 el.style.top=Math.max(0,Math.min(h-d,y*h-d/2))+'px'
 el.style.backgroundSize=3*w+'px '+3*h+'px'
 el.style.backgroundPosition=(el.clientWidth/2-x*w*3)+'px '+(el.clientHeight/2-y*h*3)+'px'
}
function toggleGlass(on=!glassOn){
 glassOn=on
 $('land').classList.toggle('glassOn',on)
 $('lens').hidden=!on
 let b=document.querySelector('.plateHead button')
 b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)
 if(on){$('lens').style.backgroundImage='url('+villageImage+')';aimGlass(places[villageN][0]/100,places[villageN][1]/100)}
}
function startVillage(){
 const main=document.querySelector('main')
 main.className='village'
 document.querySelector('footer nav').hidden=true
 visitSite(villageN,false);toggleGlass(glassOn)
 function point(e){if(!glassOn)return;let b=$('land').getBoundingClientRect();aimGlass((e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)}
 $('land').onpointermove=point;$('land').onpointerdown=point
}
