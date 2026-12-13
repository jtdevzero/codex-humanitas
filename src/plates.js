function plates(tr,svg,repeat){
 const flow=[
 tr('A garat a kő közepéhez vezeti a gabonát.','The hopper guides grain to the centre.'),
 tr('A szemek a futókő nyílásán át a résbe hullanak.','Grain falls through the runner’s eye into the gap.'),
 tr('A kövek egymáshoz képest mozognak, a szemek töredeznek.','Relative motion between the stones breaks the grain.'),
 tr('A szélen őrlemény távozik. A szitálás külön művelet.','Meal leaves the rim. Sifting is a separate operation.')]
 const stage=i=>svg(`<path fill="#cb9664" d="M138 12H302L242 80H198Z"/>
 <path fill="#afa896" d="M72 96H190V150H72ZM250 96H368V150H250ZM72 192H368V236H72Z"/>
 ${repeat(i<2?8:24,j=>`<circle cx="${i===0?178+j*12:i===1?213+j%2*14:220+(j%2?1:-1)*((i===2?34:148)+j*(i===2?4:2.5))}" cy="${i===0?25+j%3*9:i===1?85+j*11:160+j%4*7}" r="${i<2?6:3}" fill="#b46d19"/>`)}
 `,flow[i],250)
 const compare=back=>svg(`<circle cx="220" cy="142" r="95" fill="#ead2aa" stroke-width="7"/>
 ${repeat(12,i=>'<path transform="rotate('+i*30+' 220 142)" d="M220 142V46h20" stroke="#714325" stroke-width="6"/>')}
 <circle cx="220" cy="142" r="14" fill="#bf8157"/>
 <path stroke="#35657b" stroke-width="10" d="${back?'M10 28H95Q132 28 142 84':'M10 27H234Q285 27 290 76'}"/>
 <path transform="${back?'translate(440 0) scale(-1 1)':''}" stroke="#983f20" stroke-width="6" d="M332 107Q356 180 299 228l6 -25m-6 25l26 -3"/>`,back?tr('Bal felső belépés, balra forgás','Upper left entry, counterclockwise'):tr('Átbukó víz, jobbra forgás','Water over the top, clockwise'),255)
 return `<details id="process" class="line"><summary>06　${tr('Egy szem útja','A grain’s journey')}</summary>
 <div class="stages">${flow.map((s,i)=>'<div>'+stage(i)+'<p>'+(i+1)+' · '+s+'</p></div>').join('')}</div></details>
 <details id="history" class="line"><summary>07　${tr('Bealick · Miért fordult meg a kerék?','Bealick · Why did the wheel reverse?')}</summary>
 <p>${tr('A Macroom melletti Bealick malmában a 19. században megváltoztatták a víz bevezetését. A helytörténeti tanulmány két egymást követő keréktípust ír le. Nézd meg, a tengely melyik oldalán érkezik a víz.','At Bealick near Macroom, the water supply to the wheel changed in the 19th century. A local history study describes two successive wheel types. Which side of the shaft receives the water?')}</p>
 ${bealick(tr)}<div class="spread"><div>${compare(false)}${tr('Korábban · felülcsapott kerék','Earlier · overshot wheel')}</div><div>${compare(true)}${tr('19. századi csere · visszacsapó kerék','19th-century replacement · pitchback wheel')}</div></div>
 <p class="caption">${tr('Elvi rekonstrukció az 1985-ös leírás alapján. A színes nyíl a forgásirányt mutatja.','Schematic reconstruction based on the 1985 account. The coloured arrow shows rotation.')}</p></details>`
}
