const regions=['Európa','Afrika','Ázsia','Amerika','Óceánia','Helyszín nélkül']
const zoneNames=[
'Albánia Belarusz Bulgária Franciaország Horvátország Itália Lengyelország Montenegró Málta Norvégia Németország Olaszország Portugália Svájc Szerbia',
'Algéria Egyiptom Elefántcsontpart Etiópia Ghána Kongói Líbia Marokkó Seychelle-szigetek Szenegál Tanzánia Tunézia',
'Ciprus India Irán Jemen Jeruzsálem Nepál Pakisztán Srí Szíria',
'Argentína Brazília Ecuador Guatemala Haiti Honduras Kanada Kuba Panama Peru USA',
'Ausztrália','CHM'].map(x=>x.split(' '))
let region=-1
function geoIndex(loc){return zoneNames.findIndex(a=>a.includes(loc.split(/[ ,]/)[0]))}
function geoView(rows){
const years=[...new Set(rows.map(a=>a.y))]
let lanes=regions.map((r,j)=>rows.filter(a=>geoIndex(a.loc)==j)),peak=Math.max(1,...lanes.flatMap(l=>years.map(y=>l.filter(a=>a.y===y).length)))
return '<div class="geo"><small>Földrajzi sávok · '+years.length+' év</small><p>Az oszlopok az eseményt tartalmazó éveket jelölik. A vonal magassága az adott év találatainak számát mutatja.</p>'+btn('Minden térség','region=-1;eventsList()',region<0)+lanes.map((l,i)=>'<button aria-pressed="'+(region==i)+'" onclick="region=region==='+i+'?-1:'+i+';eventsList()" class="strip '+(region===i?'on':'')+'"><span>'+regions[i]+' · '+l.length+'</span><span class="ticks" aria-hidden="true">'+years.map(y=>{let n=l.filter(a=>a.y===y).length;return '<i style="height:'+(n?10+90*n/peak:0)+'%"></i>'}).join('')+'</span></button>').join('')+'<p>Az űrmisszióknál a program országát jelöljük. A CHM-bejegyzéseknél a helyszín nincs megadva.</p></div>'
}
function dating(i){return i===0?'<aside><small>Becsült időintervallum</small><h3>790–800 körül</h3>Az aacheni palotakápolna építésének kezdete erre az időszakra tehető. A tízéves sáv a kezdőpont bizonytalanságát jelzi. A világörökségi felvétel 1978-ban történt.<p><a target="_blank" rel="noopener noreferrer" href="https://whc.unesco.org/en/list/3/">UNESCO · Aachen Cathedral</a></p></aside>':''}
