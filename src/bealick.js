function bealick(tr){
 const facts=[
 ['1797',tr('A Hardy család megépíti a gabonamalmot.','The Hardy family builds the corn mill.')],
 ['1842',tr('A korabeli térkép keletről érkező malomárkot jelöl.','A survey map shows the millrace approaching from the east.')],
 ['1848',tr('Edward Hardy három pár malomkővel dolgozik. A megyei leírás ezekből következtet a korai keréktípusra.','Edward Hardy operates three pairs of stones. The county study uses these to infer the earlier wheel type.')],
 [tr('19. század közepe','Mid-19th century'),tr('Az épületet jelentősen kibővítik. A kerék cseréjének pontos éve ebből nem állapítható meg.','The mill is enlarged. This does not establish the exact year of the wheel change.')]]
 const alt=tr('Bealick a Laney és a Sullane összefolyásától északkeletre fekszik. Keletről malomárok érkezik.','Bealick stands northeast of the Laney and Sullane confluence. A millrace approaches from the east.')
 return `<section class="mill-record"><div>
 <svg role="img" aria-label="${alt}" viewBox="0 0 390 260" font-family="Georgia,serif" font-size="16" fill="#222c32">
 <rect x="1" y="1" width="388" height="258" rx="8" fill="#ece6d3" stroke="#ae9668"/>
 <g fill="none" stroke="#526f49" opacity=".22">${Array.from({length:6},(_,i)=>'<path transform="translate('+i*7+' '+i*5+')" d="M8 116Q16 66 64 66T113 6M226 196Q282 108 342 140"/>').join('')}</g>
 <path d="M143 12Q116 76 147 133T145 202M12 190Q62 164 145 202T377 213" fill="none" stroke="#5891a6" stroke-width="9"/>
 <path d="M248 90H379" stroke="#326e89" stroke-width="5"/><path d="M270 90l14 -7v14Z" fill="#326e89"/>
 <path d="M192 75h54v43h-54z" fill="#c59062" stroke="#552e21"/><path d="M184 75l35 -24 35 24Z" fill="#8e412a"/>
 <circle cx="238" cy="107" r="13" stroke="#543521" stroke-width="4" fill="#ecce89"/>
 <text x="192" y="141">Bealick</text><text x="59" y="53">Laney</text><text x="24" y="218">Sullane</text>
 <text x="265" y="74">${tr('Malomárok','Millrace')}</text>
 <path d="M357 51V17l-6 15 6 -4 6 4 -6 -15" fill="#242c3a" stroke="#242c3a"/><text x="334" y="32">${tr('É','N')}</text>
 <text x="16" y="29" font-size="13">CORK · IE</text></svg>
 <p class="caption">${tr('Macroom környéke · Tájékozódási vázlat, a folyók vonala jelképes.','Near Macroom · Location sketch with schematic river courses.')}</p></div>
 <ol>${facts.map(([date,event])=>'<li><b>'+date+'</b><br>'+event+'</li>').join('')}</ol></section>
 <div class="caption">${tr('Építéstörténet','Building history')} · <a target="_blank" rel="noopener" href="https://www.corkcoco.ie/sites/default/files/2022-10/industrial_heritage_of_county_cork_2019.pdf#page=135">Cork County Council, Industrial Heritage, Exemplar 7, p. 128</a><br>
 ${tr('Elhelyezkedés és malomárok','Location and millrace')} · <a target="_blank" rel="noopener" href="https://www.corkrdo.ie/wp-content/uploads/2019/10/N22-Baile-Bhuirne-to-Macroom_EIS_Volume-4B.pdf#page=70">N22 EIS, Vol. 4B · Bealick Mills</a></div>`
}
