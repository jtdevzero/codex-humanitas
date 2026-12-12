const chapters=volumes.flatMap(v=>v[1]),rootsByChapter=chapters.map(c=>pages.findIndex(x=>x[0]===c)),anchor=pages.map((x,i)=>i)
const sourceIndices=[0,1,2,3,1,4,5,6,7,8,7,9,10,11,12,13,8,14,11,15,16,17,18,19]
const bridges=['A folyadék mozgása és nyomása együtt alakítja a víz útját.','A felvett és átadott energiát ugyanabban a mérlegben követjük.','Az élelmiszer eredete és szerkezete a feldolgozáskor is számít.','A talaj, a növény és a víz ugyanannak a termőhelynek a része.','A lakótér határfelületein át energia és anyag cserélődik.','A mért arányt a csoport kijelölése és a megfigyelés módja alakítja.','A belső szerkezet hatása a próbatest viselkedésén mérhető.','A fém viselkedését az összetétel és a környezet együtt alakítja.','Az erő, a mozgás és a forgás az áttételben egyszerre követhető.','A gép az erő és az út viszonyát módosítja.','Az épület elemei a téralakítást és a terhek átadását együtt szolgálják.','A rosttól a kész felületig a szálak elrendezése is alakítja a kelmét.','A mennyiségek kapcsolatát képlettel és geometriai modellel is ábrázolhatjuk.','A változás térben és időben külön mérhető.','A gázok makroszkopikus viselkedése a részecskék mozgásából is levezethető.','Az elektromos jelenségek méréséhez közös alap a töltés és az idő.','Az átalakítások közös mércéje az időegységre jutó energia.','A látszó égi mozgást földi megfigyelőhöz viszonyítjuk.','A menetidő a pálya és a közlekedési rendszer közös eredménye.','Az információnak a jel terjedéséhez időre van szüksége.','A biteken végzett műveletek adják a digitális feldolgozás alapját.','A véges erőforrás több lehetőség között oszlik meg.','Az egyéni és közösségi jellemzőket külön kell mérni.','A jövőre vonatkozó következtetés a feltevésektől függ.']
records.forEach(([ch,hu,en,example,body,detail],k)=>{
let ci=chapters.indexOf(ch),id=pages.length,root=rootsByChapter[ci],[title,url]=reading[sourceIndices[ci]]
anchor.push(root);edges.push([root,id,bridges[ci]])
pages.push([ch,hu,en,example,body,example,body,detail,detail,hu+' · '+en,title,url.slice(8)])
english.push(extraEN[k]||en)
})
const groups=chapters.map(c=>pages.flatMap((x,i)=>x[0]==c?[i]:[])),order=groups.flat(),pageId=i=>'CH-'+String(i+1).padStart(3,'0')
let back=null,epoch='',eventQ='',lane=0,deckId=0,deckFilter=-1,volume=0
function cross(i,v){back=v;go('Lap',i)}
function returnTo(){let v=back;back=null;go(v)}
function indexView(){return ['<div><small>Bibliotheca　 /　 I — IV</small><h1>Az emberi<br><i>civilizáció</i> atlasza</h1>'+scenery()+'<div class="folio">I　 ·　 A folyóparti obszervatórium</div><aside>Miért lassul le a nagyobb kerék?</aside><nav>'+btn('Mechanika　→',"go('Lap',0)")+btn('Véletlen lap',"go('Lap',Math.floor(Math.random()*480))")+'</nav><div class="folio">480 TÉMA　 ·　 24 FEJEZET</div></div>','<small>Olvasóterem　/　Codex Humanitas</small><h2>Tartalomjegyzék</h2><nav id="vol">'+volumes.map(([n],i)=>btn(['I','II','III','IV'][i],'chooseVolume('+i+')')).join('')+'</nav><div id="volbody"></div><aside><nav>'+extras()+'</nav></aside>']}
function chooseVolume(i){volume=i;[...$('vol').children].forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',String(i===j));b.title=volumes[j][0]})
$('volbody').innerHTML='<h2><i>'+volumes[i][0]+'</i></h2>'+volumes[i][1].map((c,k)=>{let g=groups[i*6+k];return '<details name="chap"><summary>'+num(i*6+k)+'　'+c+' <span style="float:right">'+g.filter(id=>d.read[id]).length+' / 20</span></summary>'+list(g)+'</details>'}).join('')}
function entry(){
let a=pages[p],ci=chapters.indexOf(a[0]),idx=order.indexOf(p),g=groups[ci],ii=g.indexOf(p),links=[g[(ii+19)%20],anchor[p],g[(ii+1)%20]].filter((n,i,l)=>l.indexOf(n)==i)
d.pos=p;d.scroll=0;d.read[p]=true;save()
let left=folioHead()+'<h1>'+a[1]+'</h1><div class="case">'+a[3]+'</div><p class="lead">'+(d.edits[p]?esc(d.edits[p]):a[4])+'</p><aside>'+a[7]+'</aside><small>'+pageId(p)+'　·　1.0　/　Szerkesztői lap</small><details><summary>Kapcsolódó lapok</summary>'+bridges[ci]+list(links)+'</details><details><summary>Fejezeti háttéranyag</summary><p>A hivatkozás a fejezet hátteréhez készült. A lap állításainak egyedi lektorálása még nyitott.</p><a rel="noopener noreferrer" target="_blank" href="https://'+a[11]+'">'+a[10]+'</a> · 2026. 12. 12.</details>'+journal()+bilingual()+btn('Lap szerkesztése',"go('Szerkesztő')")
let right='<small>'+['I','II','III','IV'][Math.floor(ci/6)]+'. kötet　 /　 '+(idx+1)+'. lap</small>'+chapterArt(ci)+'<div class="folio">'+a[0]+'　 ·　 Fejezetmetszet</div><h2>Tudáspróba</h2><div id="quiz"></div><aside><nav>'+btn('Kapcsolati térkép',"go('Térkép')")+btn('Kártyák','deckFilter=-1;deckId=p*3;go(\'Kártyák\')')+btn('Fejezetmodell',"go('Műhely',anchor[p])")+'</nav></aside>'
return [left,right]}
function study(){
let c=master[p],g=groups[chapters.indexOf(c[0])],i=g.indexOf(p),others=[g[(i+3)%20],g[(i+8)%20]],field=[1,2,3,7][task],q=['Melyik fogalmat szemlélteti ez a helyzet?','Hogyan keresnéd angolul ezt a fogalmat?','Melyik példa tartozik ehhez a magyarázathoz?','Melyik megállapítás pontosítja az összefüggést?'][task],hint=c[[3,1,4,1][task]]
answer=0;why=esc(task==3?c[4]:c[7])
let options=[p,...others].map(j=>master[j][field])
$('quiz').innerHTML='<small>'+num(task)+' / 04</small><p>'+q+'<br><i>'+esc(hint)+'</i></p><div class="answers">'+[0,1,2].sort(()=>Math.random()-.5).map(j=>btn(esc(options[j]),'check('+j+')')).join('')+'</div><div aria-live="polite" id="feedback"></div>'}
function ledger(){return ['<small>Olvasói kiadás</small><h1>Atlas 480</h1><p>Négy kötet, 24 fejezet, fejezetenként húsz téma. A lapszám az olvasási sorrendet, a CH jelű azonosító az állandó rekordot követi.</p><aside>A fejezetmetszetek tematikus illusztrációk. A számítások idealizált modellek. A GENESIS szabályai játékbeli feltevések.</aside>'+btn('Olvasás',"go('Lap',d.pos)"),'<h2>Szerkesztői jegyzet</h2><p>64 modelloldal, 38 interaktív terepnapló és 378 kétnyelvű esettanulmány. A 16 kiegészítő modellt a Műhelyben találod. Az angol olvasó kivonatokat és teljes esetpárokat kínál. A szócikkekhez fejezeti háttérirodalom tartozik. A teljes állításszintű audit folyamatban lévő szerkesztési feladat.</p><p>Az idővonal 150 világörökségi bejegyzést, 147 számítástörténeti eseményt és három csillagászati mérföldkövet tartalmaz. A mai helynevek nem tükrözik szükségképpen a korabeli határokat.</p>'+btn('Napló és mentés',"go('Saját')")]}
function chronicle(){return ['<small>Korok　/　1610–2015 és 2021</small><h1>Idővonal</h1><p>Az UNESCO-sáv a világörökségi jegyzékbe kerülés évét mutatja. A számítástörténeti dátumok a múzeum időrendjét követik.</p>'+select('lane',['Minden gyűjtemény','Világörökség','Számítástörténet','Csillagászat'],'lane=this.selectedIndex;eventsList()',lane)+'<p><input type="search" aria-label="Keresés az idővonalon" value="'+esc(eventQ)+'" placeholder="Év, ország vagy esemény" oninput="eventQ=this.value;eventsList()"></p><div id="bars"></div>','<div id="yearlist"></div>']}
function eventsList(){
let items=timeline.map(([y,n,loc,j],i)=>({y,n,loc,j,i,c:i<150?1:i<297?2:3})).sort((a,b)=>a.y-b.y).filter(e=>(!lane||lane==e.c)&&norm([e.y,e.n,e.loc].join(' ')).includes(norm(eventQ)))
let ys=[...new Set(items.map(e=>Math.floor(e.y/10)*10))]
$('bars').innerHTML='<nav>'+btn('Összes évtized',"epoch='';eventsList()",!epoch)+ys.map(y=>btn(y+'–','epoch='+y+';eventsList()',y==epoch)).join('')+'</nav>'
if(!ys.includes(epoch))epoch=''
let a=items.filter(e=>!epoch||e.y>=epoch&&e.y<epoch+10)
$('yearlist').innerHTML='<small>'+a.length+' esemény</small>'+a.map(({y,n,loc,j,i,c})=>{let src=c==1?'https://whc.unesco.org/en/list/%26order=year':c==2?'https://www.computerhistory.org/timeline/'+y+'/':'https://science.nasa.gov/jupiter/jupiter-moons/ganymede/exploration/',lab=['','UNESCO','Computer History Museum','NASA'][c];return '<details><summary>'+y+'　'+esc(n)+'</summary>'+esc(loc=='CHM'?'Számítástörténet':loc)+'<p><a href="'+src+'" target="_blank" rel="noopener noreferrer">'+lab+'</a> · 2026. 12. 12.</p>'+row(pages[j][1],'↗',"cross("+j+",'Idővonal')")+'</details>'}).join('')}
function network(){let names=pages.map(a=>a[1]);return ['<small>Kapcsolatok</small><h1>Tudástérkép</h1><label>Kiindulás'+select('from',names,'route()',p)+'</label><label>Úti cél'+select('to',names,'route()',p==0?479:0)+'</label><nav>'+btn('−','zoom(-.25)')+btn('+','zoom(.25)')+'</nav><div id="map" tabindex="0" style="overflow:auto"></div>','<small>Bejárható útvonal</small><div id="route"></div>']}
function walk(){let a=$('from').selectedIndex,b=$('to').selectedIndex,q=[a],links=new Map([[a,null]])
while(q.length&&!links.has(b)){let x=q.shift();for(let [s,t,desc] of edges){let j=x==s?t:x==t?s:-1;if(j>=0&&!links.has(j)){links.set(j,[x,desc]);q.push(j)}}}
let path=[],x=b;while(x!=null){path.unshift(x);x=links.get(x)?.[0]}
$('route').innerHTML=path.map((j,i)=>(i?'<div class="notch">'+esc(links.get(j)[1])+'</div>':'')+list([j])).join('')
$('map').innerHTML=svg(path.map((j,i)=>{let y=35+62*i;return (i?'<path d="M33 '+(y-42)+'v22l-5 -6m5 6 5 -6"/>':'')+circle(33,y,18,'var(--p)')+txt(33,y+4,j+1,'middle',11)+txt(62,y+4,pages[j][1].slice(0,37),'start',13)}).join(''),path.map(j=>pages[j][1]).join(' → '),354,path.length*62+12)}
function deck(){return ['<small>Akadémia　/　1440 kérdésoldal</small><h1>Ismétlőkártyák</h1>'+select('df',['Minden fejezet',...chapters],'deckFilter=this.selectedIndex-1;deckId=pool()[0];turnCard()',deckFilter+1)+'<aside>Fordítsd meg a kártyát, majd értékeld a válaszod. A gyakorlás a legkevésbé ismert lapok közül választ.</aside><div id="tally"></div>','<div id="deck"></div>']}
function pool(){return (deckFilter<0?order:groups[deckFilter]).flatMap(i=>[3*i,3*i+1,3*i+2])}
function rate(n){d.review[deckId]=Math.max(0,Math.min(5,(d.review[deckId]||0)+n));save();let a=pool().filter(x=>x!=deckId),m=Math.min(...a.map(i=>d.review[i]||0));a=a.filter(i=>(d.review[i]||0)==m);deckId=a[Math.floor(Math.random()*a.length)];turnCard()}
function turnCard(show=false){let i=Math.floor(deckId/3),n=deckId%3,z=master[i],pairs=[[z[2],z[1]],[z[3],z[4]],[z[7],z[1]]]
$('tally').textContent=pool().filter(j=>d.review[j]>0).length+' / '+pool().length+' felidézve'
$('deck').innerHTML='<small>'+z[0]+'　·　'+(d.review[deckId]||0)+' / 5</small><h2>'+['Magyarul?','Mi a magyarázat?','Melyik témához tartozik?'][n]+'</h2><p>'+esc(pairs[n][0])+'</p>'+(show?'<aside>'+esc(pairs[n][1])+'</aside><nav>'+btn('Újra','rate(-1)')+btn('Tudtam','rate(1)')+btn('Lap megnyitása',"cross("+i+",'Kártyák')")+'</nav>':btn('Megfordítás','turnCard(true)'))}
let queryLex=''
function vocabulary(){return ['<small>Magyar　/　English</small><h1>Fogalomtár</h1><input type="search" aria-label="Fogalom keresése" placeholder="pl. lens" value="'+esc(queryLex)+'" oninput="queryLex=this.value;dictList()"><p>'+select('dc',['Minden fejezet',...chapters],'dictList()')+'</p>','<div id="vlist"></div>']}
function dictList(){let q=norm(queryLex),k=$('dc').selectedIndex-1,rows=words.filter(([i,h,e])=>(k<0||k==i)&&norm(h+' '+e).includes(q));$('vlist').innerHTML='<small>'+rows.length+' fogalompár</small>'+rows.map(([i,h,e,j])=>row(h+'　·　'+e,'↗',"cross("+j+",'Szótár')")).join('')}
const words=[],seen=new Set()
function pair(i,h,e,j){if(h&&e&&!seen.has(h.toLowerCase())){seen.add(h.toLowerCase());words.push([i,h,e,j])}}
pages.forEach(([ch,h,en,,,,,,,word],j)=>{let i=chapters.indexOf(ch);pair(i,...word.split(' · '),j);if(j<64)pair(i,h,en,j)})
for(let [i,h,en] of lex)pair(i,h,en,groups[i].find(j=>norm(pages[j].slice(1,9).join(' ')).includes(norm(h)))??groups[i][0])
words.sort((a,b)=>a[1].localeCompare(b[1],'hu'))
const captions=['Vízválasztó, hegyi tó és lefolyás','Hőmérő és sugárzó napkorong','Gyümölcs és keresztmetszet','Kalászok növekedési tengelyei','Udvaros ház és árnyékvetés','Egy minta és a teljes sokaság','Köbös rács térbeli ismétlődése','Kristálycsoport és rétegzettség','Külső fogazású kerekek','Hajtószíj két tárcsa között','Félköríves kőhíd pillérekkel','Vászon, sávoly és szatén szövésrajza','Körbe írt szabályos sokszögek','Két rezgés összege','Részecskék eltérő térbeli rendje','Tekercs és mágneses erővonalak','Szélkerekek a dombháton','A Hold megvilágított korongja','Függőhíd két főtartóval','Rezgő jel és digitális minták','Bináris elágazások','Keresleti és kínálati görbe','Közösségek közötti híd','Megfigyelt múlt és három lehetséges pálya']
function chapterArt(k){
let c='currentColor',paper='var(--p)',f='url(#hatch)',ink='var(--b)',P=(d,b='none',a=1)=>`<path d="${d}" fill="${b}" stroke-width="${a}"/>`,E=(x,y,r,s,b='none')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${s}" fill="${b}"/>`,G=(s,t)=>`<g transform="${t}">${s}</g>`,T=(x,y,s)=>G(s,'translate('+x+' '+y+')'),R=(d,s)=>G(s,'rotate('+d+')'),rect=(x,y,w,h,b)=>P('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',b),ring=(n,r,l)=>seq(n,i=>R(i*360/n,line(0,r,0,r+l))),sun=(x,y,r)=>T(x,y,ring(84,r+5,23)+circle(0,0,r,f)+circle(0,0,r+3)),waves=seq(66,i=>line(16+i*59%380,181+i*7%30,30+i*59%380+i%15,181+i*7%30)),s=''
if(k==0||k==4||k==16)s=sun(309,66,33)+P('M5 153L94 55L121 70L155 28L238 126L280 92L321 119L353 77L435 161V180H5Z',f)+P('M80 119L155 28L139 80L177 67L238 126L201 107L183 110L137 84Z',paper)+P('M4 175Q78 94 204 155Q324 82 436 149V182H4Z',paper)+seq(21,i=>P(`M${8+i*20} 178l16 -${15+i%3*8}`))+(k?line(10,183,430,183):waves)
if(k==1)s=sun(160,105,66)+seq(9,i=>circle(160,105,6+i*7))+T(288,25,P('M-8 128V6A8 8 0 0 1 8 6V128A20 20 0 1 1-8 128Z',paper,2)+circle(0,146,14,ink)+rect(-3,48,6,93,ink)+seq(25,i=>line(10,i*5,18+(i%5==0?10:0),i*5)))
if(k==2)s=seq(2,i=>T(125+190*i,105,P('M0 -46C-90 -96 -92 94 -16 83Q0 77 17 83C89 95 92 -99 0 -46Z',i?paper:f,1.8)+P('M0 -43Q-16 -75 8 -91M-3 -68Q12 -100 58 -83Q31 -53 -3 -68Z',f)+(i?seq(5,j=>R(72*j,E(0,-18,9,20)+E(0,-18,3,7,c))):seq(6,j=>E(-14+j*6,10,39,65)))))
if(k==3)s=seq(5,i=>G(T(0,0,line(0,0,0,-184)+seq(7,j=>[-1,1].map(n=>G(P('M0 0Q-3 -18 15 -31Q23 -9 0 0L15 -31M15 -31L19 -46',f),'translate(0 '+(-62-j*14)+') scale('+n+' 1)')).join(''))),'translate('+(114+i*52)+' 208) rotate('+((i-2)*12)+')'))
if(k==4)s+=P('M111 174V99L180 48L244 99H339V174Z',paper)+P('M100 104L180 41H280L352 104H238L180 53L110 107Z',f,2)+rect(162,122,34,52,f)+seq(4,i=>rect(233+i*27,124,14,22,c))+circle(180,88,10)
if(k==5)s=seq(12,i=>seq(6,j=>circle(32+34*i,31+31*j,9,(i*6+j)%7==0?ink:paper)))+rect(17,15,406,188)
if(k==6)s=seq(3,z=>T(105+z*28,66-z*20,seq(5,i=>seq(4,j=>{let x=i*45,y=j*44;return (i<4?line(x,y,x+45,y):'')+(j<3?line(x,y,x,y+44):'')+(z<2?line(x,y,x+28,y-20):'')+circle(x,y,7,z==1?f:paper)}))))
if(k==7)s=seq(7,i=>G(P('M-22 0V-101L0 -143L22 -101V0Z',paper,2)+P('M-22 0V-101L0 -143V-89L22 -101V0Z',f)+line(0,-89,0,0),'translate('+(158+i*20)+' 190) rotate('+(i*16-48)+') scale(1 '+(1-Math.abs(i-3)*.1)+')'))+E(216,190,115,9,f)
if(k==8)s=T(148,106,wheel(24,'#b17f4b'))+T(310,106,R(6,wheel(30,'#355167')))
if(k==9)s=[120,320].map(x=>T(x,109,circle(0,0,77,f)+circle(0,0,65,paper)+ring(8,10,55)+circle(0,0,10,c))).join('')+P('M120 32H320M120 186H320','none',4)
if(k==10)s=waves+P('M8 177V67H432V177H406a57 57 0 0 0-114 0H277a57 57 0 0 0-114 0H148a57 57 0 0 0-114 0Z',f,2)+seq(3,i=>T(91+i*129,177,seq(19,j=>R(j*10,line(0,-57,0,-70)))))+seq(3,i=>line(8,56+i*5,432,56+i*5))+seq(33,i=>line(11+13*i,41,11+13*i,56))+line(8,41,432,41)
if(k==11)s=seq(3,i=>T(17+139*i,46,seq(10,x=>seq(10,y=>rect(x*12,y*12,12,12,[((x+y)%2==0),((x-y+12)%3==0),((x+2*y)%5==0)][i]?c:f))))+txt(77+139*i,189,['I','II','III'][i]))
if(k==12)s=T(220,108,circle(0,0,94)+circle(0,0,90)+ring(120,90,4)+[3,4,5,6,8].map(n=>P('M'+seq(n,i=>90*Math.cos(i*2*Math.PI/n)+','+90*Math.sin(i*2*Math.PI/n)+' ')+'Z')).join('')+line(-204,0,204,0)+line(0,-104,0,104))
if(k==13||k==19){let w=(x,n)=>[Math.sin(x/22),Math.sin(x/10),Math.sin(x/22)+Math.sin(x/10)][n];s=seq(3,n=>line(10,44+n*64,430,44+n*64)+P('M'+seq(212,i=>10+i*2+','+(44+n*64-17*w(i*2,n))+' '),'none',1.8));if(k==19)s+=seq(22,i=>line(10+19*i,172,10+19*i,172-17*w(19*i,2))+circle(10+19*i,172-17*w(19*i,2),3,c))}
if(k==14)s=seq(3,i=>T(12+142*i,20,rect(0,0,129,170)+seq(20,j=>circle(i==0?24+j%4*27:i==1?15+j%4*30+6*Math.cos(j):12+(j*47%106),i==0?151-23*Math.floor(j/4):i==1?153-22*Math.floor(j/4)-6*Math.sin(j):13+j*31%142,i==2?6:9,f))))
if(k==15)s=seq(7,i=>E(220,108,124+9*i,29+i*10))+rect(122,73,196,70,paper)+seq(20,i=>E(122+10*i,108,12,38,f))+line(36,108,404,108)
if(k==16)s+=seq(3,i=>G(P('M-5 102L0 0L5 102Z',paper)+seq(3,j=>R(120*j+i*13,P('M0 0L-5 -12L2 -63L5 -12Z',f)))+circle(0,0,5,c),'translate('+(89+i*132)+' '+(72+i*20)+') scale('+(1-i*.17)+')'))
if(k==17)s=seq(9,i=>{let x=40+i*45,v=Math.cos(i*Math.PI/4);return circle(x,109,20,c)+P(`M${x} 89a20 20 0 0 ${i<5?1:0} 0 40a${Math.abs(v)*20} 20 0 0 ${(v<0)==(i<5)?1:0} 0 -40`,paper)})+seq(62,i=>circle(12+i*59%412,i%2?25+i*19%45:146+i*13%48,i%4==0?1.6:.6,c))
if(k==18)s=waves+seq(2,i=>rect(80+i*265,31,13,149,f))+rect(12,150,416,10,f)+seq(27,i=>{let x=i*10+86;return line(x,36+86*(1-((x-218)/132)**2),x,150)})+P('M14 150L86 36Q218 208 351 36L426 150','none',2)
if(k==20){let tree=(x,y,w,d)=>circle(x,y,5,d?paper:c)+(d?[-1,1].map(n=>line(x,y+5,x+n*w,y+34)+tree(x+n*w,y+40,w/2,d-1)).join(''):'');s=tree(220,26,103,4)}
if(k==21)s=P('M52 22V183H406M65 166L383 33M65 33L383 166','none',2)+P('M52 100H224V183')+circle(224,100,6,ink)+txt(25,34,'P')+txt(410,202,'Q')+txt(375,23,'S')+txt(386,155,'D')
if(k==22)s=line(172,110,268,110)+[106,334].map(x=>T(x,110,seq(8,i=>R(45*i,line(0,-66,46,46)+line(0,-66,-46,-46)+circle(0,-66,9,f))))).join('')
if(k==23)s=P('M18 173L53 154L88 163L123 105L158 118L193 98L228 87','none',2)+seq(3,i=>P('M228 87Q342 '+(50+i*29)+' 413 '+(20+i*75),'none',2)+circle(413,20+i*75,5,ink))+line(228,15,228,198)+txt(194,197,'t₀')
return '<figure class="engraving">'+svg('<defs><pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="var(--p)" stroke="none"/><path stroke-width=".7" d="M0 5L5 0"/></pattern></defs>'+s,captions[k],440,218)+'<figcaption>'+captions[k]+'</figcaption></figure>'}
function explainGraphic(i){
let [a,b,c]=plots[i-64][0].split('>'),items=[a,b,c],f=items.map((v,k)=>'<li><span>'+['I','II','III'][k]+'</span><strong>'+esc(v)+'</strong></li>').join('')
return '<figure class="pathway" aria-label="'+esc(items.join(', majd '))+'"><figcaption>'+pageId(i)+'　·　Összefüggés</figcaption><ol>'+f+'</ol></figure>'}
function sensitivity(){
let m=current(),v=[...params],calc=m.at(-3),base=calc(...v),samples=m.slice(0,-3).map(([label,lo,hi,val,step=1],i)=>{let args=v.slice();args[i]=v[i]+step>hi?v[i]-step:v[i]+step;return [label,v[i],args[i],calc(...args)]}),max=Math.max(.0000001,...samples.map(x=>Math.abs(x[3]-base)))
let rows=samples.map(([l,x,y,out],i)=>{let delta=out-base,sz=135*Math.abs(delta)/max,h=24+i*75;return txt(5,h,l+'  '+fmt(x)+' → '+fmt(y),'start',14)+txt(343,h,(delta>0?'+':'')+fmt(delta),'end',14)+line(14,h+24,334,h+24)+line(174,h+10,174,h+38)+`<rect x="${delta<0?174-sz:174}" y="${h+17}" width="${sz}" height="14" fill="${delta<0?'var(--b)':'var(--a)'}"/>`}).join('')
return '<small>Kimenetváltozás　 /　'+m.at(-2)+'</small>'+svg(rows,samples.map(([l,x,y,out])=>l+' '+x+' → '+y+', különbség '+fmt(out-base)).join('. '),350,75*samples.length)+'<p class="fine">Egyenként egy csúszkalépéssel változtatjuk a bemeneteket. A jobb szélső helyzetből visszalépünk. A középvonal jelenti a nulla változást. A sávok közös léptéke az aktuális beállítást követi.</p>'}
function plotNotes(){
return '<details><summary>Érzékenység · egy lépés hatása</summary><div id="compare"></div></details>'}
function referenceBox(){
let ci=chapters.indexOf(master[p][0]),which=primaryRef[p-64],sources=[which&&catalog[which],supp[ci],[master[p][10],'https://'+master[p][11]]].filter(Boolean)
return '<details><summary>Források és ellenőrzés</summary><p class="fine">Fejezeti háttéranyagok · 2026. 12. 12. A szerkesztői ellenőrzés nem terjedt ki a lap minden egyes állítására. A számpéldák szemléltető számítások.</p>'+sources.filter(([n,u],i)=>sources.findIndex(z=>z[1]===u)==i).map(([name,url])=>'<p class="ref"><a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(name)+'</a><br><span>'+esc(new URL(url).hostname)+'</span></p>').join('')+'</details>'}
const engChap=['Water','Heat','Food','Agriculture','Shelter','Public health','Materials','Metals','Mechanics','Machines','Architecture','Textiles','Mathematics','Physics','Chemistry','Electricity','Energy','Astronomy','Transport','Communication','Computing','Economics','Society','Futures studies']
function readEnglish(){
let i=chapters.indexOf(master[p][0]),j=order.indexOf(p),g=groups[i],A=master[p],ex=A[9].split(' · ')[0]
d.pos=p;d.scroll=0;d.read[p]=true;save()
return ['<div lang="en"><small>'+engChap[i]+'　·　'+(j+1)+' / 480</small><h1>'+esc(A[2])+'</h1>'+(p<64?'<div class="case">'+enTitles[p]+'</div>':'')+'<p class="lead">'+esc(english[p])+'</p><aside>'+esc(A[9])+'</aside><nav>'+btn('Read aloud','speech()')+btn('Stop','window.speechSynthesis?.cancel()')+btn('Magyar',"lang='hu';go('Lap')")+'</nav><span id="sound" role="status"></span><p>'+select('englishChap',engChap,"go('Lap',groups[this.selectedIndex][0])",i)+'</p>'+select('englishPage',g.map(n=>master[n][2]),"go('Lap',groups["+i+"][this.selectedIndex])",g.indexOf(p))+'<p><a target="_blank" rel="noopener noreferrer" href="https://'+A[11]+'">'+esc(A[10])+'</a></p></div>','<div lang="en"><small>Field notes　/　'+pageId(p)+'</small>'+chapterArt(i).replace(/<figcaption>.*?<\/figcaption>/,'<figcaption>'+engChap[i]+'</figcaption>')+'<h2>Recall</h2><p>Which Hungarian term matches <i>'+esc(A[2])+'</i>?</p><nav>'+[p,g[(g.indexOf(p)+1)%20],g[(g.indexOf(p)+6)%20]].sort(()=>Math.random()-.5).map(n=>btn(esc(master[n][1]),'answerEn('+n+')')).join('')+'</nav><p id="enReply" aria-live="polite"></p><nav>'+btn('← Previous','step(-1)')+btn('Next →','step(1)')+'</nav></div>']}
function answerEn(j){$('enReply').textContent=j===p?'Correct. '+master[j][1]+' · '+master[j][2]:'Try again. '+master[j][1]+' means '+master[j][2]+'.'}
function localizedControls(){return '<nav class="sounds">'+btn('English',"lang='en';go('Lap')")+btn('Felolvasás','speech()')+btn('Leállítás','window.speechSynthesis?.cancel()')+'</nav><span id="sound" role="status"></span>'}

let trial
function drills(){
return '<aside><small>Gyakorlóműhely</small><nav>'+btn('Párosítás','practice(0)')+btn('Ábrasorrend','practice(1)')+'</nav><div id="trial"></div></aside>'
}
function practice(mode){
let g=groups[chapters.indexOf(master[p][0])],a=mode&&p<64?g.find(i=>i>=64):p
let ids=[0,1,2].map(n=>g[(g.indexOf(a)+n*7)%20])
let labels=mode?plots[a-64][0].split('>'):ids.map(i=>master[i][2])
let choices=[1,2,0];if(Math.random()<.5)choices.reverse()
trial={mode,labels,choices,ids,step:0}
practiceNext()
}
function practiceNext(){
let {mode,labels,choices,ids,step}=trial
let head=mode?'Állítsd helyre az ábra olvasási sorrendjét! · '+esc(master[ids[0]][1]):'Válaszd ki az angol megfelelőt!'
$('trial').innerHTML='<p>'+head+'</p><ol>'+labels.slice(0,step).map((w,n)=>'<li>'+(mode?'':esc(master[ids[n]][1])+' · ')+esc(w)+'</li>').join('')+'</ol>'+(step===3?'<strong role="status">Mindhárom helyes.</strong> '+btn('Kapcsolódó lap',"cross("+ids[0]+",'Akadémia')"):'<b>'+(mode?(step+1)+'. elem':esc(master[ids[step]][1]))+'</b><nav>'+choices.filter(j=>j>=step).map(j=>btn(esc(labels[j]),'tryChoice('+j+')')).join('')+'</nav><p role="status" id="tryAgain"></p>')
$('trial').querySelector('button').focus({preventScroll:true})
}
function tryChoice(j){
if(trial.labels[j]!==trial.labels[trial.step]){$('tryAgain').textContent=trial.mode?'Másik elem következik. Próbáld újra!':'Ez a megfelelője ennek a címnek: '+master[trial.ids[j]][1]+'. Próbáld újra!';return}
trial.step++;practiceNext()
}
function folioNav(){
 const en=lang==='en',ci=chapters.indexOf(master[p][0]),g=groups[ci],slot=g.indexOf(p),id=pageId(p)
 const url='https://jtdevzero.github.io/codex-humanitas/#'+id+(en?'-en':'')
 const label=en?'Link to this page':'Lap hivatkozása'
 const title=j=>en?master[j][2]:master[j][1]
 return '<div class="ribbon" lang="'+(en?'en':'hu')+'"><div class="way"><button aria-label="'+(en?'Previous page':'Előző lap')+'" onclick="step(-1)">←</button><details><summary>'+esc(en?engChap[ci]:chapters[ci])+'　'+(slot+1)+' / 20</summary><div class="choices">'+g.map(j=>btn(esc(title(j)),'go(\'Lap\','+j+')',j===p)).join('')+'</div></details><button aria-label="'+(en?'Next page':'Következő lap')+'" onclick="step(1)">→</button></div><div class="gauge" aria-hidden="true"><i style="width:'+5*(slot+1)+'%"></i></div><details class="perma"><summary>'+id+'　·　'+label+'</summary><input id="perma" aria-label="'+label+'" readonly onclick="this.select()" value="'+url+'">'+btn(en?'Copy link':'Másolás','copyFolio()')+'<span id="copymsg" role="status"></span></details></div>'
}
async function copyFolio(){
 const el=$('perma'),msg=$('copymsg'),en=lang==='en'
 el.select()
 try{await navigator.clipboard.writeText(el.value);msg.textContent=en?'Copied':'Kimásolva'}catch{el.focus();el.select();msg.textContent=en?'Copy the selected link.':'Másold ki a kijelölt címet.'}
}
