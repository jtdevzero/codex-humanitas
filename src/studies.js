// Labels HU/EN, units, initial input, upper limit, model and explanatory notes.
const fieldRows=[
['Eső','Rain','mm','m³',12,20,x=>2000*x,'2 km² = 2 000 000 m². Minden milliméter eső 2000 m³ vizet jelent. Ebből még nem tudjuk, mennyi jut el a hídig.','On 2 km² each millimetre adds 2,000 m³. This alone cannot tell us how much reaches the bridge.'],
['Beszivárgás','Infiltration','mm','mm',8,20,x=>20-x,'20 mm esőből csak a beszivárgást vonjuk le. A maradék tócsákban is állhat. Mennyi marad a felszínen?','Subtract infiltration from 20 mm of rain. Some water may pool. How much remains on the surface?'],
['Nedves keresztmetszet','Wetted area','m²','m³/s',3,8,x=>x/2,'A víz átlagosan fél métert halad másodpercenként. Szorozd meg ezt az utat a vízzel kitöltött keresztmetszettel. Egyetlen felszíni levél sebessége félrevezethet.','Water travels half a metre per second on average. Multiply by wetted area. A single leaf at the surface can misrepresent the mean.'],
['Jobb ág','Right tributary','L/s','L/s',30,60,x=>40+x,'A bal ág 40 litert hoz másodpercenként. Állandó vízhozamoknál, elvezetés és tározás nélkül a két ág összege halad át a közös szelvényen.','The left branch brings 40 litres each second. Under steady flow with no diversion or storage, both flows add downstream.'],
['Elterelt víz','Diverted flow','L/s','L/s',15,50,x=>50-x,'Az elágazás előtt 50 L/s a vízhozam. Mennyi marad a főágban, mielőtt a malomárkot visszavezetnék?','The stream carries 50 L/s before the split. What stays in the main channel before the millrace returns?'],
['Idő','Time','s','L',5,12,x=>x*8,'A vályún másodpercenként 8 liter folyik át. A kerékhez jutó térfogatot az idővel szorozva kapod meg. Ez még nem mondja meg, mennyi munkát végez a kerék.','The flume carries 8 litres each second. Multiply by time to get volume. This alone does not determine the work delivered.'],
['Hajtókerék','Driver','rpm','rpm',120,180,x=>x/3,'A hajtókeréken 20, a hajtott keréken 60 fog van. Egy körhöz három bemeneti fordulat kell. A két külső fogazású kerék egymással ellentétesen forog.','The driver has 20 teeth and the follower 60. Three input turns give one output turn. The two external gears rotate in opposite directions.'],
['Élhossz','Edge length','mm','mm²',3,8,x=>8*x*x,'Egy kockát két egyforma téglatestre vágunk a lapjával párhuzamosan. A két új lap együtt kétszer az él négyzete. A teljes felületet keresd, az eredeti hat lappal együtt.','Slice a cube into two equal blocks parallel to a face. Two new faces add twice the squared edge length. Find the total area including the original six faces.'],
['Korpa','Bran','kg','kg',12,25,x=>98-x,'100 kg gabonából 2 kg a gépben marad. Ha csak liszt és korpa távozik, a liszt tömegéhez mindkét másik tételt le kell vonni.','Of 100 kg of grain, 2 kg stays inside. If only flour and bran leave, subtract both retained grain and bran to obtain flour mass.'],
['Víz a pórusokban','Water in pores','mL','mL',24,40,x=>40-x,'A mintában 40 mL a pórustér. Változatlan térfogat mellett a levegő és a víz ezen osztozik. Mennyi hely marad a levegőnek?','The pores occupy 40 mL. Air and water share this fixed space. How much room remains for air?'],
['Gumók tömege','Tuber mass','kg','g',4,10,x=>150*x,'A példában minden kilogramm mintában 150 g keményítő van. A teljes mennyiséget keresd. Más fajtánál új mérés kellene.','In this sample each kilogram contains 150 g of starch. Find the total. Another variety would require a new measurement.'],
['Ágyás területe','Bed area','m²','L',5,12,x=>6*x,'Egy négyzetméteren egy milliméter víz egy liter. Azonos, 6 mm-es vízréteget modellezünk, veszteség nélkül.','One millimetre over one square metre equals one litre. Model a uniform 6 mm layer with no losses.'],
['Piros termések','Red fruit','db','%',12,20,x=>5*x,'Húsz paradicsomot figyelünk meg. Egy termés öt százalékponttal változtatja a pirosak arányát. A szín szerinti számlálásból az ízre még nem következtethetsz.','Observe twenty tomatoes. Each one shifts the red share by five percentage points. Colour counts alone cannot determine flavour.'],
['Termés','Harvest','kg','kg/m²',18,36,x=>x/6,'A kertből hat négyzetmétert szedtünk le. Egy négyzetméterre vetítve összevetheted a termést egy más méretű ágyáséval.','Six square metres have been harvested. Divide by area to compare with a different-sized bed.'],
['Hőmérséklet-változás','Temperature change','K','kJ',10,30,x=>8*x,'A példabeli falazat hőkapacitása 8 kJ/K. A lehűlés minden kelvinjére 8 kJ leadott energia jut. A folyamat időtartamát ebből nem ismerjük.','The model wall has a heat capacity of 8 kJ/K. Each kelvin of cooling releases 8 kJ. This does not tell us how long cooling takes.'],
['Besugárzott felület','Exposed area','dm²','W',4,10,x=>3*x,'A példa minden négyzetdeciméterére 3 W sugárzási teljesítmény érkezik. A beeső teljesítményt keresd. Egy része visszaverődhet.','Each square decimetre receives 3 W of radiant power. Find total incident power. Some of it can be reflected.'],
['Kicsapódott víz','Condensed water','g','g',4,10,x=>10-x,'Zárt edényben 10 g víz indul gőzként. Egy része cseppekké alakul. A gőzként maradó tömeget keresd. A látható köd már folyadékcseppekből áll.','Start with 10 g of water vapour in a closed vessel. Some forms droplets. Find the mass still in vapour form. Visible mist consists of liquid droplets.'],
['Eltelt időközök','Elapsed intervals','×','°C',2,5,x=>20+60/2**x,'A kávé 80 °C-ról indul, a szoba 20 °C-os. A modellben időközönként a különbség feleződik. A második időközben már csak 15 fokot hűl.','Coffee starts at 80 °C in a room at 20 °C. Each interval halves the difference in this model. The second interval removes only 15 degrees.'],
['Üregek térfogata','Void volume','cm³','%',60,100,x=>x/2,'A kenyérdarab térfogata 200 cm³. Az üregek térfogatát oszd a teljes térfogattal, majd szorozd százzal. Egyetlen metszetből ezt csak becsülni lehet.','The bread sample occupies 200 cm³. Divide void volume by total volume and multiply by 100. A single slice can only give an estimate.']
]
const expressions=['2000 × x','20 − x','x × 0.5','40 + x','50 − x','8 × x','x × 20 / 60','8 × x²','100 − 2 − x','40 − x','150 × x','6 × x','100 × x / 20','x / 6','8 × x','3 × x','10 − x','20 + 60 / 2ˣ','100 × x / 200']
const fieldMemory=new WeakMap()
function fieldStudy(idx){
 const [hu,en,u,v,start,max,calc,hint,why]=fieldRows[idx],fmt=n=>String(+n.toFixed(3)).replace('.',gal(',','.'))
 if(!fieldMemory.has(d))fieldMemory.set(d,{})
 const mem=fieldMemory.get(d),s=mem[idx]||(mem[idx]={x:start,win:false}),unit=galleryEn&&u==='db'?'items':u
 const box=$('g-study'),test=Math.floor(max*.8),y=calc(test),step=Math.max(1,Math.round(y*.2)),key=(idx*7+1)%3
 box.innerHTML='<summary>'+gal('Terepgyakorlat','Field exercise')+' · '+(idx+1)+' <b></b></summary><p>'+esc(gal(hint,why))+'</p><label>'+esc(gal(hu,en))+' <strong></strong><input type="range" min="0" max="'+max+'" step="1"></label><svg viewBox="0 0 310 105" aria-hidden="true"><path d="M50 8V82H295" stroke="#ad966b" fill="none"/><polyline stroke="#25664e" stroke-width="3" fill="none"/><circle r="6" fill="#aa4220" stroke="white" stroke-width="2"/><text x="50" y="100">0</text><text x="297" text-anchor="end" y="100">'+max+' '+unit+'</text></svg><output></output><button class="restore">'+gal('Alaphelyzet','Reset')+'</button><p>'+gal('Próba másik adattal','Try another value')+' · '+gal(hu,en)+' = '+test+' '+unit+'. '+gal('Mennyi az eredmény?','What is the result?')+'</p><div class="answers"></div><div role="status"></div><small>'+gal('Szemléltető adatok. Megoldva ebben a munkamenetben','Illustrative data. Solved this session')+' <span></span> / 19</small>'
 const q=a=>box.querySelector(a),range=q('input'),peak=Math.max(calc(0),calc(max)),X=x=>50+245*x/max,Y=x=>82-70*calc(x)/peak
 q('svg').insertAdjacentHTML('beforeend','<text x="44" text-anchor="end" y="16">'+peak+'</text><text x="44" text-anchor="end" y="34">'+v+'</text>')
 q('polyline').setAttribute('points',Array.from({length:max+1},(_,x)=>X(x)+','+Y(x)).join(' '))
 function draw(x){
 s.x=x;range.value=x;q('strong').textContent=x+' '+unit
 q('circle').setAttribute('cx',X(x));q('circle').setAttribute('cy',Y(x))
 const raw=calc(x), rounded=+raw.toFixed(3)
 q('output').textContent=expressions[idx].replace('.',gal(',','.')).replace('x',x).replace('ˣ','^'+x)+(raw===rounded?' = ':' ≈ ')+fmt(raw)+' '+v
 q('output').dataset.value=rounded
 }
 range.oninput=()=>draw(+range.value);draw(s.x);q('.restore').onclick=()=>draw(start)
 function score(){
 q('summary b').textContent=s.win?'✓':''
 q('small span').textContent=Object.values(mem).filter(z=>z.win).length
 }
 for(let i=0;i<3;i++){
 const a=document.createElement('button')
 a.textContent=fmt(i===key?y:y+step*((i-key+3)%3)*(y>=2*step&&idx%2?-1:1))+' '+v
 a.onclick=()=>{
 const ok=i===key
 q('[role=status]').textContent=ok?gal('Helyes. A jelölő a megoldást mutatja.','Correct. The marker shows your solution.'):gal('Próbáld újra. Állítsd a csúszkát a megadott értékre.','Try again. Move the slider to the specified value.')
 if(ok){s.win=true;draw(test);score()}
 }
 q('.answers').append(a)
 }
 score();fieldRoute(idx)
}
