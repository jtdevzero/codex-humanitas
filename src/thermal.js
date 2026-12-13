// Schematic plates for CH-084…102. Text and numeric values stay in the DOM.
function thermalScene(k,x,en){
 const i=k-19,[min,max]=waterData[k][6].split(',').map(Number),t=(x-min)/(max-min)
 const C='#28728b',H='#b64b2a',G='#315745',S='#ead8b9',D='#473825',A='#96cbd4'
 const L=(a,b)=>en?b:a
 const box=(a,b,w,h,c,rad=3)=>'<rect x="'+a+'" y="'+b+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+c+'"/>'
 const line=(d,c=D,w=2,f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linecap="round"/>'
 const dot=(a,b,r,c)=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+c+'"/>'
 const word=(a,b,v,c=D)=>'<text x="'+a+'" y="'+b+'" text-anchor="middle" fill="'+c+'" font-size="15" font-family="Georgia">'+esc(String(v))+'</text>'
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const arrow=(a,b,r,c)=>line('M'+a+' '+b+'h'+r+'l'+(-Math.sign(r)*6)+' -5m'+Math.sign(r)*6+' 5l'+(-Math.sign(r)*6)+' 5',c,3)
 const cup=(a,h,c)=>box(a+3,112-h,77,h,c)+line('M'+a+' 28v86h83V28',D,3)
 const heat=(a,b,n)=>repeat(n,j=>line('M'+(a+j*14)+' '+b+'q-7 -8 0 -16t0 -16',H,2))
 const bar=(a,b,w,c)=>box(a,b,w,13,c)
 const drawings=[
 ()=>line('M36 64Q46 133 145 104L170 64Z',D,3,'#e3ac63')+line('M100 92L245 22',D,12)+line('M100 92L245 22',t>.75?H:C,7)+dot(100,92,11,H)+word(76,51,'65 °C')+word(293,31,x+' °C')+bar(172,88,130*(1-t),H)+word(236,120,'ΔT = '+(65-x)+' K'),
 ()=>box(46,20,30,100,H)+repeat(1+Math.floor(t*5),j=>arrow(85,26+j*17,70+95*t,C))+word(232,122,'ΔT = 10 K')+word(60,139,'2 m²'),
 ()=>dot(88,74,35,D)+repeat(12,j=>{let a=j*Math.PI/6,w=39+23*t;return line('M'+(88+37*Math.cos(a))+' '+(74+37*Math.sin(a))+'L'+(88+w*Math.cos(a))+' '+(74+w*Math.sin(a)),H,3)})+word(88,80,x+' K','#fff')+bar(180,42,8,C)+bar(180,89,128*(x/600)**4,H)+word(225,35,'300 K')+word(225,82,x+' K'),
 ()=>repeat(4,r=>repeat(4,j=>box(30+j*42+(r%2)*10,20+r*25,40,23,r>=4-4*t?H:'#c89161')))+box(248,17,14,97,S)+box(248,114-97*t,14,97*t,H)+dot(255,118,12,H)+word(298,73,'+'+x+' K'),
 ()=>cup(40,40,A)+box(52,92-50*t,55,50*t,'#cfe8ed')+word(80,21,x+' g')+arrow(141,73,55,H)+cup(221,40+36*t,C)+word(263,135,x+' g'),
 ()=>cup(56,58,A)+repeat(Math.round(12*t),j=>dot(60+j%4*22,44-Math.floor(j/4)*15,4,C))+arrow(155,76,45,H)+heat(221,85,5)+word(250,110,x+' g'),
 ()=>box(99,28,155,83,A)+dot(177,77,14+14*t,'#fffdf3')+arrow(31,77,54,H)+arrow(323,77,-54,H)+word(177,18,'90 kPa')+word(177,137,x+' kPa')+word(177,82,x<90?'<':x>90?'>':'='),
 ()=>line('M54 46Q180 -12 306 46Z',D,3,S)+repeat(Math.round(t*10),j=>dot(68+j*24,53+j%3*8,5,C))+heat(147,114,5)+word(179,136,x+' g'),
 ()=>cup(48,75*x/1000,C)+cup(223,75*x/1000*1.09,A)+arrow(147,72,61,G)+word(88,135,x+' mL')+word(263,135,(1.09*x).toFixed(1)+' mL'),
 ()=>box(116-55*t,18,14,103,C)+box(144+55*t,18,14,103,H)+arrow(140+55*t,68,-(10+110*t),G)+word(136,138,x+' mm')+word(273,73,'ΔT = 10 K'),
 ()=>box(31,27,48,85,H)+box(81,27,24*x,85,C)+word(55,76,'2','#fff')+word(81+12*x,76,x,'#fff')+word(177,135,'K/W'),
 ()=>cup(20,14,C)+word(62,135,'100 g')+word(117,73,'+')+cup(133,70*t,H)+word(175,135,x+' g')+word(231,73,'=')+cup(249,14+70*t,G)+word(289,135,(100+x)+' g'),
 ()=>repeat(2,j=>box(74+j*139,16,14,103,S)+box(74+j*139,119-103*t,14,103*t,j?G:H)+dot(81+j*139,119,10,j?G:H))+word(125,68,x+' °C')+word(277,68,(x+273.15).toFixed(2)+' K'),
 ()=>line('M40 72H320M180 32V109',D)+dot(40+t*280,72,10,x<22?C:x===22?G:H)+word(180,24,'22 °C')+word(40+280*t,132,x+' °C')+line('M180 96H'+(40+280*t),G,4),
 ()=>box(116,24,121,99,A)+box(119,28+54*t,115,11,D)+box(168,4,16,30+54*t,D)+arrow(29,70,71,G)+arrow(251,70,68,H)+word(61,56,x+' J')+word(286,56,'30 J'),
 ()=>cup(40,52,'#814931')+line('M126 54Q165 54 144 87L126 91',D,5)+heat(62,49,Math.ceil(4*2**(-x/10)))+box(190,89,140,11,A)+box(190,89-68*2**(-x/10),140,68*2**(-x/10),H)+word(258,121,'20 °C')+word(259,15,x+' min'),
 ()=>bar(34,40,211,C)+bar(34,82,211+57*t,H)+line('M245 28V110M'+(245+57*t)+' 72v38',D)+word(177,134,L('Eltérés nagyítva','Difference magnified')),
 ()=>bar(34,28,42,H)+bar(34,65,42*x,C)+bar(34,102,42*(1+x),G)+word(126,21,'1 kWh')+word(186,58,x+' kWh')+word(193,95,(x+1)+' kWh'),
 ()=>box(31,16,145,98,'#cee5e5')+box(181,16,145,98,'#ecdaba')+repeat(x,j=>dot((j%2?201:51)+Math.floor(j/2)%4*34,44+Math.floor(j/8)*40,9,j%2?H:C))+word(180,136,L('Egy lehetséges elrendezés','One possible arrangement'))
 ]
 return '<svg class="thermalArt" viewBox="0 0 360 150" role="img" aria-label="'+esc(waterData[k][2+Number(en)]+' · '+waterResult(k,x,en))+'">'+drawings[i]()+'</svg>'
}
const comparisonCache=new WeakMap()
function updateComparison(k,x,en){
 const target=$('fieldDelta')
 if(!target)return
 if(!comparisonCache.has(d))comparisonCache.set(d,{})
 const saved=comparisonCache.get(d),r=waterData[k],base=Number(r[6].split(',')[2]),a=saved[k]??base
 const inputUnit=en?({'db':k===37?'particles':'drops','m/év':'m/year'}[r[5]]||r[5]):r[5]
 const delta=hydrology[k](x)-hydrology[k](a),unit=(en&&k===11?'m/year':en&&k===37?'':r[8]==='%'?(en?'pp':'százalékpont'):r[8])
 if(k>=19)$('thermalMount').innerHTML=thermalScene(k,x,en)
 target.innerHTML='<div>A · '+a+' '+inputUnit+' → '+waterResult(k,a,en)+'</div><div>B · '+x+' '+inputUnit+' → '+waterResult(k,x,en)+'</div><strong>Δ '+(delta>0?'+':'')+delta.toLocaleString(en?'en':'hu',{maximumFractionDigits:3})+' '+unit+'</strong>'
 $('fieldPin').onclick=()=>{saved[k]=x;updateComparison(k,x,en)}
 $('fieldReset').onclick=()=>{delete saved[k];flowChange(base)}
}
