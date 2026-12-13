const basinLevels=new WeakMap()
function basinDrawing(i,en){
 const line=(d,s='#284654',w=2,f='none')=>'<path d="'+d+'" stroke="'+s+'" stroke-width="'+w+'" fill="'+f+'"/>'
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#162e39" font-size="16" font-family="Georgia">'+t+'</text>'
 const rect=(x,y,w,h,c='#8ac1ce')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 const disk=(x,y,r,c='#488ca9')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const many=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const blue='#277290',red='#9a4827',sage='#c6d3ad',sand='#e2bf8d'
 const arrow=(x,y,d)=>line('M'+x+' '+y+'h'+d+'l-7 -5m7 5l-7 5',red,2.5)
 const pair=(a,b)=>label(93,172,a)+label(267,172,b)
 const scenes=[
 ()=>rect(30,26,125,133)+line('M30 14V159H155V14M70 26V144M63 85H77M63 144H77')+arrow(155,85,32)+arrow(155,144,64)+label(113,81,'1 m')+label(113,140,'2 m')+label(257,80,en?'9.81 kPa':'9,81 kPa')+label(275,140,en?'19.62 kPa':'19,62 kPa'),
 ()=>line('M182 145Q107 152 41 86Q6 16 107 12Q151 12 175 66Q222 2 299 24Q363 61 282 116L182 145Z','#74865e',2,sage)+line('M175 66L163 91L182 124','#80572d',2)+line('M61 38Q104 55 108 88L182 124Q190 139 177 174M130 32L104 65M182 124Q238 90 272 50M303 78L249 79',blue,5)+disk(108,88,6,red)+disk(185,143,6,red)+label(89,96,'A')+label(207,155,'B'),
 ()=>rect(20,88,320,77,sand)+rect(20,68,320,20)+many(6,j=>line('M'+(44+j*54)+' 12v40m-5 -6l5 6 5 -6',blue,3))+many(4,j=>line('M'+(48+j*39)+' 89v48l-4 -6m4 6l4 -6',blue,3))+label(258,65,'8 mm')+label(258,128,'12 mm'),
 ()=>rect(16,44,328,123,sand)+rect(16,119,328,48)+rect(92,30,58,89,'#faf6e9')+line('M92 150V30H150V150M16 119H344M185 30V119M179 30H191M179 119H191')+label(245,34,'112 m')+label(247,139,'106 m')+label(216,79,'6 m'),
 ()=>rect(18,16,324,150,sand)+line('M18 60L81 85L130 45L165 99L226 66L270 122L342 112',blue,10)+many(6,j=>disk([81,130,165,226,270,308][j],[85,45,99,66,122,44][j],14))+disk(75,133,12)+disk(212,137,9),
 ()=>rect(28,124,304,28)+rect(91,79,28,45)+rect(252,34,14,90)+line('M91 15V145M119 15V145M252 15V145M266 15V145')+label(144,76,'h')+label(292,35,'2h')+pair('r','r / 2'),
 ()=>many(8,j=>disk(42+31*(j%4),62+32*Math.floor(j/4),14))+arrow(159,79,42)+disk(268,79,28)+pair('8 × r','1 × 2r'),
 ()=>rect(12,95,336,62)+many(2,j=>line('M'+(24+j*174)+' '+(72+j*18)+'h132l-19 35h-94Z','#4a3825',2,sand))+rect(222,54,76,36,red)+label(260,44,'+500 kg')+label(262,149,en?'+0.5 m³':'+0,5 m³'),
 ()=>rect(24,18,312,51,'#e9c78e')+rect(24,69,312,23,'#9cc8c5')+rect(24,92,312,72,'#78a9c2')+line('M66 10V142')+disk(66,43,5,red)+disk(66,136,5,blue)+label(188,49,'21 °C')+label(188,142,'6 °C'),
 ()=>line('M12 26H125L222 56H348V116H222L125 146H12','#315569',3,'#b5dae2')+arrow(37,87,46)+arrow(233,87,92)+pair('6 m² · 1 m/s','3 m² · 2 m/s'),
 ()=>rect(9,17,342,148,'#bddde1')+disk(111,90,32,'#967c61')+arrow(18,90,46)+line('M12 65Q61 66 90 44T170 48C212 103 161 108 165 75Q170 61 182 74M12 118Q61 115 83 135T205 128C242 73 286 138 245 133Q234 130 241 118M203 45Q247 66 335 38',blue,3),
 ()=>rect(34,12,120,157)+many(5,j=>disk(85,24+j*33,6,red)+line('M115 '+(24+33*j)+'h62')+label(228,29+33*j,j*50+' s')),
 ()=>line('M25 153C140 148 80 37 183 40S222 150 337 150',blue,37)+line('M122 40Q172 -2 229 32',red,4)+line('M155 85Q186 48 215 86','#c89453',13)+label(179,122,en?'Inner bank':'Belső part'),
 ()=>line('M182 51L48 152H312Z','#839661',1,sage)+line('M180 10V68L102 152M180 68L182 152M180 68L253 152M128 124L148 152M218 111L282 152',blue,7)+label(99,40,'110 kt')+label(273,40,'80 kt')+label(180,173,'+30 kt'),
 ()=>rect(35,81,290,70)+line('M35 32V151H325V32M35 52H325M296 52V81M290 52H302M290 81H302')+label(255,73,'4 mm')+label(180,127,'20 m²')+many(3,j=>line('M'+(78+40*j)+' 39v-25l-5 5m5 -5l5 5',blue)),
 ()=>line('M48 22L65 154H158L175 22',blue,3,'#bfdfe8')+many(6,j=>disk(52+j*2,53+j*15,4,blue))+label(112,94,'9 °C')+label(264,69,'12 °C')+label(264,105,'−3 °C'),
 ()=>rect(38,25,109,120,'#fff')+many(5,j=>line('M38 '+(41+j*22)+'q20 8 53 0t56 0','#9cbaca'))+rect(214,115,109,30)+line('M38 18V145H147V18M214 18V145H323V18')+arrow(157,84,47)+pair('400 mm','100 mm'),
 ()=>rect(39,85,110,60)+rect(214,25,110,120)+many(2,j=>line('M'+(39+j*175)+' 15v130h110V15')+many(10,k=>disk(53+175*j+20*(k%5),108-j*44+Math.floor(k/5)*(20+31*j),4,'#fff')))+pair(en?'0.5 L · 20 g/L':'0,5 L · 20 g/L','1 L · 10 g/L'),
 ()=>line('M15 49L67 123L132 75L222 145L304 78L345 49Z','#506b49',3,'#95c9d7')+line('M15 49H345M25 92H336',blue,2)+label(176,34,'5 ha')+label(170,165,'20 cm'),
 ()=>rect(30,25,299,38,'#6daaba')+rect(30,98,276,38,sage)+rect(306,98,23,38,sand)+label(178,49,'650 mm')+label(157,123,'600 mm')+label(295,161,'+50 mm')
 ]
 return '<svg class="waterInk" role="img" aria-labelledby="basinCaption" viewBox="0 0 360 185">'+scenes[i]()+'</svg>'
}
function installBasin(){
 if(p!==48&&(p<64||p>82))return
 const i=p===48?0:p-63,en=lang==='en',k=+en,r=basinData[i],title=document.querySelector('main h1')
 if(!title)return
 if(!basinLevels.has(d))basinLevels.set(d,{})
 const memory=basinLevels.get(d),local=document.createElement('div')
 local.className='basin';local.lang=en?'en':'hu'
 const names=en?['Explore','Explain','Calculate']:['Felfedezés','Magyarázat','Számítás']
 const intro=i?waterData[i-1][k]:en?'Imagine a tank with two openings. Water leaves faster through the lower one when both outlets are otherwise identical.':'Képzelj el egy tartályt két egyforma nyílással. Az alsónál gyorsabban lép ki a víz, ha a többi feltétel azonos.'
 local.innerHTML='<h2>'+esc(r[k])+'</h2>'+basinDrawing(i,en)+'<p id="basinCaption">'+esc(r[6+k])+'</p><div class="depths">'+names.map(n=>'<button type="button" aria-controls="basinText">'+n+'</button>').join('')+'</div><p aria-live="polite" id="basinText"></p><small>'+pageId(p)+' · W'+String(i+1).padStart(2,'0')+' · <a target="_blank" rel="noopener noreferrer" href="'+r[8]+'">'+(en?'Background':'Háttér')+' ↗ '+new URL(r[8]).hostname.replace('www.','')+'</a></small>'
 title.after(local)
 function pick(n){
 memory[i]=n
 local.querySelector('#basinText').textContent=[intro,r[2+k],r[4+k]][n]
 local.querySelectorAll('.depths button').forEach((el,j)=>el.setAttribute('aria-pressed',j===n))
 }
 local.querySelectorAll('.depths button').forEach((el,n)=>el.onclick=()=>pick(n))
 pick(memory[i]??0)
 if(i===1)catchment(local,en)
 const old=$('lesson')
 if(old&&old.previousElementSibling?.tagName==='NAV'){
 const notes=document.createElement('details')
 notes.innerHTML='<summary>Kiegészítő jegyzetek</summary>'
 old.previousElementSibling.before(notes)
 notes.append(old.previousElementSibling,old)
 }
}
