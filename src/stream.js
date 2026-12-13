function openStream(){
 const box=document.createElement('dialog')
 box.id='stream';box.setAttribute('aria-labelledby','streamTitle')
 document.body.append(box)
 let snapshot=null,tab=0,z=36,guess='',angle=0,raf=0,prev=0,running=false
 const tr=vl,find=id=>box.querySelector('#'+id)
 const stop=()=>{cancelAnimationFrame(raf);running=false;prev=0}
 const close=()=>{stop();box.remove();document.removeEventListener('visibilitychange',hide);$('streamOpen')?.focus()}
 const hide=()=>{if(document.hidden&&running)toggle()}
 document.addEventListener('visibilitychange',hide)
 box.onclose=close
 box.onkeydown=box.ontouchstart=box.ontouchend=e=>e.stopPropagation()
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const svg=(body,desc,h=300)=>'<svg viewBox="0 0 440 '+h+'" role="img" aria-label="'+desc+'" stroke="#433425" stroke-width="1.6" fill="none">'+body+'</svg>'
 const wheel=()=>svg(`
 <defs><pattern id="woodgrain" width="36" height="9" patternUnits="userSpaceOnUse"><rect stroke="none" width="36" height="9" fill="#b87848"/><path d="M0 5Q15 1 36 5" stroke="#764524" stroke-width=".8"/></pattern></defs>
 <path d="M8 246 Q108 224 206 244T432 241L432 284H8" fill="#9abfc2" stroke="none"/>
 ${repeat(5,i=>'<path stroke="#35657b" d="M15 '+(246+i*8)+'q40 -7 85 0t85 0t85 0t85 0t65 0"/>')}
 <g transform="translate(202 142)">
 ${repeat(12,i=>'<rect x="-6" y="-109" width="12" height="112" transform="rotate('+i*30+')" fill="url(#woodgrain)"/>')}
 <circle r="102" stroke="#563422" stroke-width="16"/><circle r="102" stroke="#be8051" stroke-width="11"/>
 ${repeat(24,i=>'<rect x="-5" y="-125" width="10" height="23" transform="rotate('+i*15+')" fill="'+(tab===1&&i===12?'#edb744':'url(#woodgrain)')+'"/>')}
 <circle r="23" fill="#885132"/><circle r="12" fill="#d2a272"/></g>
 <path d="M202 130L380 83L380 107L202 154Q188 142 202 130Z" fill="url(#woodgrain)"/><ellipse cx="380" cy="95" rx="8" ry="12" fill="#dbb88d"/>
 <g stroke="#993b20" stroke-width="4">${['<path d="M29 260h97l-13 -9m13 9l-13 9"/>','<circle cx="202" cy="257" r="20"/>','<ellipse cx="380" cy="95" rx="18" ry="23"/>'][tab]}</g>`,steps[tab][1])
 const stones=()=>svg(`
 <defs><pattern id="granite" width="13" height="11" patternUnits="userSpaceOnUse"><rect stroke="none" width="13" height="11" fill="#c6bdab"/><path d="M2 5l3 -2m4 6h2" stroke="#a9a28d"/></pattern></defs>
 <path d="M145 12H295L237 84H203Z" fill="#d4aa71"/>
 <path d="M64 113H191V174L64 182ZM249 113H376V182L249 174Z" fill="url(#granite)"/>
 <path d="M64 202H376V262H64Z" fill="url(#granite)"/>
 <path d="M110 100Q220 66 330 100l-12 -13m12 13l-18 4" stroke="#365b4a" stroke-width="3"/>
 ${repeat(12,i=>'<ellipse cx="'+(212+(i%3)*8)+'" cy="'+(88+i*8)+'" rx="3" ry="5" fill="#be772a" stroke="none"/>')}
 <path stroke="#a25120" stroke-width="3" d="M213 188H34l12 -7m-12 7l12 7M227 188H406l-12 -7m12 7l-12 7"/>
 <g fill="#25231f" paint-order="stroke" stroke="#f5efdf" stroke-width="4" text-anchor="middle" font-size="18"><text x="127" y="151">${tr('Futókő','Runner')}</text><text x="220" y="239">${tr('Állókő','Bedstone')}</text></g>`,steps[3][1])
 function gear(n,x){
 const r=3*n
 return '<g transform="translate('+x+' 156)"><g id="cog'+x+'">'+repeat(n,i=>'<path transform="rotate('+i*360/n+')" d="M-2.8 '+(-r+4)+'l1 -7h3.6l1 7" fill="#c7944e"/>')+'<circle r="'+(r-3)+'" fill="#d9b477"/><circle r="'+(r-11)+'" fill="#f5efdf"/>'+repeat(6,i=>'<path transform="rotate('+i*60+')" d="M0 0V'+(-r+10)+'" stroke="#92562f" stroke-width="7"/>')+'<circle r="9" fill="#50392d"/><circle cy="'+(-r+7)+'" r="4" fill="#10284b"/></g></g>'
 }
 function pose(){
 find('cog65').setAttribute('transform','rotate('+(90+angle)+')')
 find('cog'+(101+3*z)).setAttribute('transform','rotate('+(-90+180/z-angle*12/z)+')')
 }
 function tick(t){if(prev)angle=(angle+(t-prev)*.72)% (360*z);prev=t;pose();raf=requestAnimationFrame(tick)}
 function toggle(){if(running)stop();else{running=true;raf=requestAnimationFrame(tick)}find('motion').textContent=running?tr('Szünet','Pause'):tr('Indítás','Start')}
 function update(){
 find('gears').innerHTML=svg(gear(12,65)+gear(z,101+3*z),tr('A bal kerék jobbra, a jobb balra forog.','Left turns clockwise, right counterclockwise.'),313)
 pose()
 find('teeth').textContent=z
 find('result').textContent='120 × 12 / '+z+' = '+(1440/z).toLocaleString(villageEN?'en':'hu',{maximumFractionDigits:2})+tr(' ford./perc ↺',' rpm ↺')
 }
 function draw(){
 stop()
 box.lang=villageEN?'en':'hu'
 steps=[
 [tr('Víz','Water'),tr('A molnár a patak partján vár. Miért állhat a kerék, ha víz van alatta? A rajzon a sodrás balról jobbra halad. Ha a víz áll, ez a hajtás megszűnik.','The miller waits on the bank. Why might the wheel stand still in water? Here the stream runs left to right. Still water cannot drive this undershot wheel.')],
 [tr('Lapát','Paddle'),tr('Az alsó lapátot jobbra nyomja a víz. A kerék ezért innen nézve az óramutató járásával ellentétesen fordul. Kövesd a jelölt lapátot egy negyed fordulatig.','Water pushes the bottom paddle to the right. From here the wheel turns counterclockwise. Trace the marked paddle through a quarter turn.')],
 [tr('Tengely','Shaft'),tr('A küllők a kerékagyhoz továbbítják a terhelést. A mereven rögzített tengely egy fordulata alatt a kerék is egyszer fordul körbe. Hol kell tehát változtatni a sebességen?','Spokes transfer the load to the hub. Each turn of the rigid shaft is one turn of the wheel. Where could we change the speed?')],
 [tr('Őrlés','Grinding'),tr('A szemek a forgó felső kő közepén jutnak be. Az alsó kő áll. Az őrlemény a szélek felé halad. A rés a láthatóság kedvéért nagyított, a hajtás és a burkolat nincs a metszeten.','Grain enters through the eye of the rotating upper stone. The lower stone stays still. Meal moves toward the rim. The gap is exaggerated and the drive and casing are omitted.')],
 [tr('Áttétel','Gearing'),tr('Miért lassul le a nagyobb kerék? Egy perc alatt ugyanannyi fog jut át az érintkezési ponton mindkét oldalon.','Why does the larger gear slow down? The same number of teeth pass the contact point on each side per minute.')]]
 box.innerHTML=`<div class="bar"><button id="leave">← ${tr('Vissza a faluba','Back to village')}</button><button id="switchLang">${tr('English','Magyar')}</button></div>
 <div class="leaf"><div class="caption">CH–008　 /　 III　·　${tr('Malomrajzok','Mill plates')}</div><h2 id="streamTitle">${tr('A pataktól a lisztig','From stream to flour')}</h2>
 <div class="spread"><div><div id="gears">${tab<3?wheel():tab===3?stones():''}</div><div class="caption">0${tab+1}　·　${tr('Elvi rajz, nem méretarányos','Schematic, not to scale')}</div></div>
 <div><div class="choices">${steps.map(([name],i)=>'<button data-part="'+i+'" aria-pressed="'+(i===tab)+'">'+(i+1)+'　'+name+'</button>').join('')}</div>
 <p aria-live="polite">${steps[tab][1]}</p>
 ${tab===4?`<label>${tr('Hajtott kerék fogszáma','Driven teeth')} · <b id="teeth"></b><input id="ratio" type="range" min="12" max="48" step="1" value="${z}"></label>
 <div id="result" aria-live="polite" class="ink"></div>
 <div class="choices"><button id="motion">${tr('Indítás','Start')}</button><button id="zero">${tr('Alaphelyzet','Reset')}</button></div>
 <p>${tr('A hajtókerék jobbra forog ↻. Külső fogazás, azonos fogosztás, csúszásmentes tanpélda. A falu malmának valódi áttétele ismeretlen.','Driver turns clockwise ↻. Ideal external gears with equal pitch and no slip. The village mill’s actual ratio is unknown.')}</p>`:'<button id="model3d">'+tr('A vízikerék térben','Waterwheel in 3D')+'</button>'}
 </div></div><div id="frame"></div>
 <div class="line"><strong>${tr('Ha 12 fog hajt 24-et percenként 120 fordulattal, mennyi a kimenet?','At 120 rpm, a 12-tooth driver turns a 24-tooth gear. What is the output?')}</strong>
 <div class="choices">${['60 ↺','120 ↻','240 ↺'].map((a,i)=>'<button data-ans="'+i+'">'+a+tr(' ford./perc',' rpm')+'</button>').join('')}</div><p id="verdict" aria-live="polite"></p></div>
 ${plates(tr,svg,repeat)}<details><summary>${tr('Források és képek','Sources and plates')}</summary>
 <p><a target="_blank" rel="noopener" href="https://make.cs.umass.edu/uc/gears.html">UMass · Gears for Motors · Basic principles</a> (05)</p>
 <p><a target="_blank" rel="noopener" href="https://muskerryhistory.org/wp-content/uploads/2013/10/journal-of-the-ballincollig-community-school-local-history-society-1985.pdf#page=16">Ballincollig Community School · Local History Society, 1985 · Fig. 2, 5–6 · Bealick</a> (01–04, 06–07)</p>
 <p>2026-12-12 · 01–03 / 04 / 05 / 06 / 07 · ${tr('Saját SVG-vázlatok','Original SVG studies')} · stream.js · 3D: wheel.json / Three.js</p></details></div>`
 find('leave').onclick=()=>box.close()
 find('switchLang').onclick=()=>{
 const present=!!find('frame').firstElementChild,wasRunning=running,top=box.scrollTop
 const expanded=[...box.querySelectorAll('details')].map(d=>d.open)
 snapshot=find('frame').firstElementChild?.contentWindow.readWheel?.()??snapshot
 villageEN=!villageEN
 draw()
 box.querySelectorAll('details').forEach((d,i)=>d.open=expanded[i])
 if(present)mountWheel(false)
 if(wasRunning)toggle()
 find('switchLang').focus({preventScroll:true});box.scrollTop=top
 }
 box.querySelectorAll('[data-part]').forEach((el,i)=>el.onclick=()=>{if(tab===i)return;snapshot=find('frame').firstElementChild?.contentWindow.readWheel?.()??snapshot;if(snapshot)snapshot.playing=false;tab=i;draw();box.querySelector('[data-part="'+i+'"]').focus({preventScroll:true});box.scrollTop=0})
 function answer(){
 if(guess==='')return
 box.querySelectorAll('[data-ans]').forEach((el,i)=>el.setAttribute('aria-pressed',i===guess))
 find('verdict').textContent=guess===0?tr('Helyes. 120 × 12 / 24 = 60 ford./perc, ellenkező irányban.','Correct. 120 × 12 / 24 = 60 rpm in the opposite direction.'):tr('Próbáld újra. Kétszer annyi fog kell egy teljes fordulathoz.','Try again. A whole turn takes twice as many teeth.')
 }
 box.querySelectorAll('[data-ans]').forEach((el,i)=>el.onclick=()=>{guess=i;answer()});answer()
 if(tab===4){
 update()
 find('ratio').oninput=e=>{let n=Number(e.target.value);if(Number.isInteger(n)&&n>=12&&n<=48)z=n;angle=0;update()}
 find('motion').onclick=toggle
 find('zero').onclick=()=>{if(running)toggle();angle=0;z=36;find('ratio').value=z;update()}
 }else find('model3d').onclick=()=>mountWheel(true)
 function mountWheel(focus){
 if(find('frame').firstElementChild){find('frame').firstElementChild.focus();return}
 const frame=document.createElement('iframe')
 frame.title=tr('Vízikerék','Waterwheel')
 let html=new TextDecoder().decode(Uint8Array.from(atob('WHEEL_BASE64'),c=>c.charCodeAt(0)))
 if(villageEN)for(let [hu,en] of Object.entries(wheelLabels))html=html.replaceAll(hu,en)
 frame.onload=()=>frame.contentWindow.restoreWheel?.(snapshot)
 frame.srcdoc=html;find('frame').textContent='';find('frame').appendChild(frame)
 if(focus){frame.scrollIntoView({block:'nearest'});frame.focus()}
 }
 }
 let steps
 const original=villageEN
 box.addEventListener('close',()=>{if(original!==villageEN){
 if(/^#village(-en)?$/i.test(location.hash))history.replaceState(null,'',villageEN?'#village-en':'#village')
 go('Képes atlasz');visitSite(2);$('streamOpen').focus()}})
 draw();box.showModal()
}
const wheelLabels={'lang="hu"':'lang="en"','Vízikerék':'Waterwheel','Műhely　/　I. szerkezet':'Workshop / Structure I','A vízikerék':'The waterwheel','Forgatható vízikerék. A nézetet nyílbillentyűkkel is mozgathatod.':'Rotatable wheel. Use the arrow keys.','Húzd el a képet a forgatáshoz, vagy használd a nyilakat.':'Drag to rotate, or use arrow keys.','Indítás':'Start','Kicsinyítés':'Zoom out','Nagyítás':'Zoom in','Alaphelyzet':'Reset','A forgatáshoz WebGL szükséges. A három részletrajz és magyarázat továbbra is használható.':'WebGL unavailable. Explore the three diagrams below.','Részletek':'Details','Mitől fordul a tengely?':'What turns the shaft?','Lapátok':'Paddles','Küllők':'Spokes','Tengely':'Shaft','Robbantott nézet':'Exploded view','Fordulatszám':'Speed','4 ford./perc':'4 rpm','Elvi modell · 24 lapát · 2 × 12 küllő':'Schematic · 24 paddles · 2 × 12 spokes','Vízimalom, 17. század':'Watermill, 17th century'}
