const inquiries=[
['Ha ugyanannyi eső esik a jobb völgyben is, kétszer annyi víz halad át a híd alatt?','Nem. A két patak a híd után egyesül. A másik völgy hozzájárulását lejjebb, a B pontnál keresd.','Will equal rain in the right valley double the flow under the bridge?','No. The streams join below the bridge. Look for the other valley’s contribution further down at B.'],
['A beszivárgott víz eltűnt a vízgyűjtőről?','Ebből a mérlegből csak a felszínről távozott víz mennyisége ismert. A talajban tárolódhat, később patakot is táplálhat.','Has infiltrating water left the catchment?','The balance only accounts for water leaving the surface. It may be stored in soil or feed the stream later.'],
['A hídnál feleződik a keresztmetszet. Mi történik azonos vízhozamnál?','Az átlagsebesség kétszeresére nő. Ezt a csúszka önmagában nem mutatja, mert a modellben a sebességet rögzítettük.','If area halves at the bridge, what maintains the same discharge?','Mean speed must double. The slider alone cannot show this because our model holds speed fixed.'],
['Összeadhatjuk a két ág különböző napokon mért legnagyobb vízhozamát?','A kapott összeg nem egyidejű mérés. A közös csúcs meghatározásához az érkezési időket is ismerni kell.','Can we add tributary peaks recorded on different days?','That sum is not a simultaneous observation. Arrival times matter when finding the combined peak.'],
['Mi lenne, ha az összes vizet visszavezetnék a főágba?','Tározás, veszteség és más befolyás nélkül a visszavezetés után újra 50 L/s folyna. A kerék ugyanazt a vizet használta.','What if all diverted water returned?','With no losses, storage or other inflow the downstream flow would again be 50 L/s. The wheel used the same water.'],
['Két malom ugyanannyi vizet kap percenként. Azonos lesz a teljesítményük?','A víz esése és az átalakítás veszteségei is számítanak. A térfogatmérésből egyik sem olvasható ki.','Two mills receive equal volumes per minute. Will their power match?','The available head and conversion losses matter too. Neither is given by the volume measurement.'],
['Mi változik, ha felcseréljük a két fogaskereket?','Ha a 60 fogú hajtja a 20 fogút, a kimenet háromszor gyorsabb lesz. A páros irányváltása megmarad.','What changes if the gears trade places?','When 60 teeth drive 20, the output turns three times as fast as the input. The reversal remains.'],
['Több anyagunk lett a vágással?','Az ideális vágás nem vesz el anyagot. A térfogat változatlan, miközben két új felület kerül érintkezésbe a környezettel.','Did the cut create extra material?','An ideal cut removes nothing. Volume stays constant while two fresh faces become exposed.'],
['Elszámolhatjuk a gépben maradt anyagot korpaként?','A mérleg a maradék tömegét adja meg. Az összetételét külön megfigyelés nélkül nem tudjuk.','Can we count the retained material as bran?','The balance gives its mass. Without another observation we cannot identify its composition.'],
['Ha a pórusok felét levegő tölti ki, a teljes minta fele is levegő?','A szilárd szemcséket is be kell számítani. A teljes térfogat nélkül csak a pórusokon belüli arány ismert.','If air fills half the pores, is half the sample air?','Solid particles also take up space. Without total volume we only know the proportion within pores.'],
['Megkétszereződik a keményítő részaránya, ha két zsákot összeöntünk?','Azonos összetételű zsákoknál a keményítő és az össztömeg együtt nő. Az arány ugyanaz marad.','Does combining two bags double the starch fraction?','For bags with identical composition, starch and total mass increase together. Their ratio stays fixed.'],
['Ha ugyanazt a vízmennyiséget kétszer akkora területen osztod el?','A rétegvastagság a felére csökken. A csúszkán ezzel szemben 6 mm marad a cél, így több víz kell.','What if the same water covers twice the area?','Depth halves. The slider instead keeps the target at 6 mm, so the volume must increase.'],
['Mi történik, ha tíz zöld paradicsomot teszel a húsz közé?','A pirosak száma változatlan, az arányuk mégis csökken, ha volt piros termés. Most 30 lenne az osztó.','What if you add ten green tomatoes to the twenty?','The red count stays fixed, yet its share falls if any are red. The denominator becomes 30.'],
['Két azonos hozamú ágyásból ugyanannyi termés kerül a kosárba?','Csak akkor szükségszerű az egyezés, ha a területük is azonos. A hozam egységnyi területre vonatkozik.','Do beds with equal yields produce the same harvest?','Only equal areas guarantee this. Yield refers to a unit of area.'],
['A kétszer annyi leadott energia kétszer hosszabb hűlést jelent?','Csak azonos átlagos teljesítmény mellett. Az energiából önmagában nem következik az idő.','Does twice the energy released mean twice the cooling time?','Only at the same average power. Energy alone does not determine time.'],
['Mi változik, ha a felület az érkező energia felét visszaveri, és semmit sem enged át?','A kijelzett teljesítmény fele nyelődik el. A beeső és az elnyelt mennyiségre két külön mérleg kell.','What if the surface reflects half and transmits nothing?','Half the displayed power is absorbed. Incoming and absorbed quantities are different.'],
['Amikor a párafelhő eltűnik, biztosan kevesebb lett a víz?','A cseppek újra elpárologhatnak. Zárt edényben a két fázis együttes tömege ettől változatlan.','Does disappearing mist prove that water was lost?','Droplets may evaporate again. In a closed vessel the combined mass of both phases stays fixed.'],
['Melyik időközben hűl többet a kávé?','Az elsőben 30, a másodikban 15 fokot. A következőben már csak 7,5 fokot veszít. A szobahőmérséklethez közeledik.','Which interval cools the coffee more?','It loses 30 degrees in the first, 15 in the second and only 7.5 in the third. It approaches room temperature.'],
['Két szeletben ugyanannyi üreget látsz. Egyforma a porozitásuk?','Sok múlik az üregek méretén. A darabszám nem adja meg, hogy a teljes térfogatból mekkora részt töltenek ki.','Two slices show the same number of holes. Are they equally porous?','Pore sizes matter. Counts alone cannot tell you the fraction of total volume occupied by voids.']
]
function fieldRoute(idx){
 const row=inquiries[idx],box=$('g-study'),k=galleryEn?2:0
 const tail=document.createElement('div')
 tail.className='fieldRoute'
 tail.innerHTML='<details><summary>'+esc(row[k])+'</summary><p>'+esc(row[k+1])+'</p></details><button>'+gal('← Előző','← Back')+'</button><button>'+gal('Következő feladat →','Next exercise →')+'</button>'
 box.append(tail)
 tail.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
 const to=(idx+(i?1:-1)+fieldRows.length)%fieldRows.length
 let n=to,j=0
 while(n>=folioPlates[j][7].length){n-=folioPlates[j][7].length;j++}
 galleryMemory[j]=n;galleryGoto(j);$('g-study').open=true
 $('g-study').firstElementChild.focus({preventScroll:true})
 $('g-note').scrollIntoView({block:'start'})
 })
}
