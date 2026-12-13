const heatProblems=[
[50,'A kanál már 50 °C-os. Mekkora a különbség a leveshez képest?','The spoon has reached 50 °C. What is the gap to the soup?','65 − 50 = 15 K'],
[16,'A hőátadási tényezőt 16 W/(m²·K) értékre emeled. Mennyi a teljesítmény?','Raise the transfer coefficient to 16 W/(m²·K). What is the rate?','2 × 10 × 16 = 320 W'],
[600,'A referencia-hőmérséklet kétszeresére, 600 K-re melegíted a fekete testet. A referencia hány százalékát sugározza ki?','At twice the reference temperature, 600 K, what percentage of the reference power does the blackbody emit?','100 × 2⁴ = 1600%'],
[12,'A falrész 12 K-nel melegszik. Mennyi energiát vett fel?','The wall warms by 12 K. How much energy does it absorb?','40 × 12 = 480 kJ'],
[200,'200 g olvadásponton lévő jeget olvasztunk meg. Mekkora az energiaigény?','How much energy melts 200 g of ice at its melting point?','0.334 × 200 = 66.8 kJ'],
[20,'A kendőből 20 g víz párolog el. Mennyi az energiaigény?','The cloth loses 20 g of water to evaporation. How much energy is required?','2.45 × 20 = 49 kJ'],
[85,'85 kPa gőznyomás mellett mennyi a belső és a külső nyomás előjeles különbsége?','At 85 kPa vapour pressure, what is the signed difference between inside and outside pressures?','85 − 90 = −5 kPa'],
[10,'A fedőn 10 g víz csapódik le. Mennyi energiát ad le a gőz?','10 g of water condenses on the lid. How much energy does the vapour release?','2.26 × 10 = 22.6 kJ'],
[500,'500 mL víz fagy meg. Hány milliliterrel lesz nagyobb a térfogata?','500 mL of water freezes. What is the increase in volume?','0.09 × 500 = 45 mL'],
[20,'A légrést 20 mm-re növeled. Mennyi teljesítményt továbbít a modell szerint?','Widen the air gap to 20 mm. What transfer rate does the model give?','260 / 20 = 13 W'],
[10,'A második réteg ellenállása 10 K/W. Mennyi a két rétegen átmenő hőáram?','The second layer has resistance 10 K/W. What is the heat current through both layers?','12 / (2 + 10) = 1 W'],
[200,'200 g meleg vizet öntesz a hideghez. Mi lesz a közös hőmérséklet?','Add 200 g of warm water to the cold portion. What is the final temperature?','(1000 + 8000) / 300 = 30 °C'],
[0,'A hőmérő 0 °C-ot mutat. Mennyi ez kelvinben?','The thermometer reads 0 °C. What is this in kelvins?','0 + 273.15 = 273.15 K'],
[18,'18 °C-os tárgyat hasonlítasz a referenciához. Mekkora az eltérés nagysága?','Compare an object at 18 °C with the reference. What is the absolute gap?','|18 − 22| = 4 K'],
[10,'10 J munkát végzünk a gázon. Mennyivel változik a belső energia?','10 J of work is done on the gas. How does its internal energy change?','10 − 30 = −20 J'],
[30,'Mi lesz a kávé hőmérséklete fél óra elteltével?','What is the temperature of the coffee after half an hour?','20 + 60 / 8 = 27.5 °C'],
[100,'100 K melegedésnél mennyivel tér el a két szalag szabad nyúlása?','With a 100 K rise, by how much do the free expansions differ?','0.01 × 100 = 1 mm'],
[4,'4 kWh környezeti hőt veszünk fel. Mennyi a fűtési teljesítménytényező?','The system collects 4 kWh from the surroundings. What is the heating COP?','(4 + 1) / 1 = 5'],
[6,'Hat megkülönböztethető korongot osztunk két rekeszbe. Hány elrendezés adódik?','Six distinguishable discs go into two bins. How many arrangements are possible?','2⁶ = 64'],
[4,'Mennyi energiát vesz fel 4 kg víz 10 K melegedéskor?','How much energy does 4 kg of water absorb when warmed by 10 K?','4.18 × 4 × 10 = 167.2 kJ']
]
const solvedHeat=new WeakMap()
function predictHeat(id,slider,draw){
 const [x,hu,en,formula]=heatProblems[heatIndexOf(id)],k=id-65
 if(!solvedHeat.has(d))solvedHeat.set(d,new Set())
 const wins=solvedHeat.get(d),box=$('guessHeat')
 const u=id===50?'kJ':k===37||k===36?'':waterData[k][8]
 box.innerHTML='<summary>'+gal('Jósolj, majd ellenőrizd','Predict and check')+' <span></span></summary><p>'+esc(gal(hu,en))+'</p><form novalidate><label>'+gal('Becslésed','Your estimate')+' '+esc(u)+' <input name="prediction" type="text" inputmode="text" maxlength="24" autocomplete="off"></label><button>'+gal('Ellenőrzés','Check')+'</button></form><p role="status"></p><small>'+gal('A megoldások száma az oldal újratöltésekor nullázódik.','The solved count resets when this file reloads.')+'</small>'
 const form=box.querySelector('form'),status=box.querySelector('[role=status]'),count=()=>box.querySelector('span').textContent=(wins.has(id)?'✓  ':'')+wins.size+' / 20'
 count()
 form.onsubmit=e=>{
 e.preventDefault()
 const str=form.elements.prediction.value.trim().replace(',','.').replace('−','-')
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(str)){status.textContent=gal('Írj be egy számot mértékegység nélkül.','Enter a number without units.');return}
 const y=heatValues(id,x),delta=Number(str)-y
 if(Math.abs(delta)>0.000001){
 status.textContent=(delta>0?gal('Túl nagy. ','Too high. '):gal('Túl kicsi. ','Too low. '))+gal('Nézd meg a számítást, majd próbáld újra.','Check the calculation and try again.')
 return
 }
 slider.value=x;draw();wins.add(id);count()
 status.textContent=gal('Helyes! ','Correct! ')+(galleryEn?formula:formula.replaceAll('.',','))
 }
}
