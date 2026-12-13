function catchment(local,en){
 const panel=document.createElement('section'),g=(a,b)=>en?b:a
 panel.className='catchLab'
 panel.innerHTML='<div><button>A · '+g('0,8','0.8')+' km²</button><button>B · 2 km²</button></div><label>'+g('Egyenletes eső','Uniform rain')+' <strong></strong><input type="range" min="0" max="30" value="12"></label><output></output><p>'+g('Példaterületek. A színezés a mérőhely fölötti területet jelzi. A számított érték a lehullott eső térfogata.','Example areas. Shading indicates the area upstream of the gauge. The result is rainfall volume.')+'</p>'
 local.querySelector('#basinCaption').after(panel)
 const svg=local.querySelector('svg'),slider=panel.querySelector('input'),buttons=panel.querySelectorAll('button')
 svg.querySelector('path').insertAdjacentHTML('afterend','<path id="subA" d="M108 88 Q48 89 41 60 Q32 17 107 12 Q146 14 159 43 L108 88Z" fill="#c6d3ad"/>')
 let both=true
 function draw(){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===+both))
 svg.querySelector('path').setAttribute('fill',both?'#c6d3ad':'#f1e8d5')
 panel.querySelector('strong').textContent=slider.value+' mm'
 panel.querySelector('output').textContent=(both?'B · 2':en?'A · 0.8':'A · 0,8')+' km² × '+slider.value+' mm = '+((both?2000:800)*slider.value)+' m³'
 }
 buttons.forEach((b,j)=>b.onclick=()=>{both=!!j;draw()})
 slider.oninput=draw;draw()
}
