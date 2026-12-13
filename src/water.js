const hydrology=[x=>2000*x,x=>Math.max(0,x-12),x=>112-x,x=>10*x,x=>10000/x,x=>100/Math.cbrt(x),x=>x/1000,x=>x-6,x=>6/x,x=>1000*x,x=>1000/x,x=>x/20,x=>x-80,x=>20*x,x=>x-12,x=>.4*x,x=>100/x,x=>500*x,x=>x-600,x=>65-x,x=>20*x,x=>100*(x/300)**4,x=>40*x,x=>.334*x,x=>2.45*x,x=>x-90,x=>2.26*x,x=>.09*x,x=>260/x,x=>12/(2+x),x=>(1000+40*x)/(100+x),x=>x+273.15,x=>Math.abs(x-22),x=>x-30,x=>20+60*2**(-x/10),x=>.01*x,x=>1+x,x=>2**x]
const waterState={}
function fieldNotes(en){
const k=p-64,r=waterData[k]
if(!r)return ''
const t=+en,[min,max,base]=r[6].split(',').map(Number),x=waterState[k]??base
const source={0:'rivers-streams-and-creeks',1:'infiltration-and-water-cycle',2:'aquifers-and-groundwater',3:'aquifers-and-groundwater',4:'capillary-action-and-water',5:'surface-tension-and-water',6:'water-density',7:'water-density',11:'rivers-streams-and-creeks'}[k]
const unit=u=>en&&k===37?'':en?({'db':'drops','m/év':'m/year'}[u]||u):u
return '<div class="hydro"><small>'+(en?'Field study':'Terepnapló')+'　/　'+String(k%19+1).padStart(2,'0')+'</small>'+(k<19?'':'<p>'+esc(r[t])+'</p>')+'<div class="scale"><h3>'+esc(r[t+2])+'</h3><div id="thermalMount"></div><label for="river">'+r[4].split('/')[t]+' · <b id="rVal">'+x+'</b> '+unit(r[5])+'</label><input id="river" type="range" min="'+min+'" max="'+max+'" value="'+x+'" oninput="flowChange(+this.value)"><div id="riverPlot">'+waterPlot(k,x,en)+'</div><small>'+r[7].split('/')[t]+'</small><output id="riverOut" for="river" aria-live="polite">'+waterResult(k,x,en)+'</output><i>'+r[9]+'</i><p>'+esc(r[t+10])+'</p><div id="fieldDelta" aria-live="polite"></div><div class="compareControls"><button id="fieldPin">'+(en?'Set A to current value':'Jelenlegi érték rögzítése A-ként')+'</button><button id="fieldReset">'+(en?'Reset':'Alaphelyzet')+'</button></div></div>'+(source?'<p><a target="_blank" rel="noopener noreferrer" href="https://www.usgs.gov/water-science-school/science/'+source+'">USGS · Water Science School ↗</a></p>':'')+'</div>'
}
function waterResult(k,x,en){return hydrology[k](x).toLocaleString(en?'en':'hu',{maximumFractionDigits:3})+' '+(en&&k===11?'m/year':en&&k===37?'':waterData[k][8])}
function waterPlot(k,x,en){
const [a,b]=waterData[k][6].split(',').map(Number),f=hydrology[k],lo=Math.min(f(a),f(b),0),hi=Math.max(f(a),f(b)),X=z=>22+316*(z-a)/(b-a),Y=z=>102-84*(f(z)-lo)/(hi-lo),y0=102+84*lo/(hi-lo)
let pts=Array.from({length:81},(_,i)=>{let v=a+i*(b-a)/80;return X(v)+','+Y(v)}).join(' ')
return '<svg viewBox="0 0 360 132" role="img" aria-label="'+waterData[k][7].split('/')[+en]+' · '+waterResult(k,x,en)+'"><g stroke="currentColor" opacity=".32">'+[18,39,60,81,102].map(y=>'<path d="M22 '+y+'h316" stroke-dasharray="2 4"/>').join('')+'<path d="M22 '+y0+'h316 M'+X(x)+' 18V103"/></g><polyline points="'+pts+'" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="'+X(x)+'" cy="'+Y(x)+'" r="5" fill="currentColor"/><g fill="currentColor" text-anchor="middle" font-size="13"><text x="22" y="123">'+a+'</text><text x="338" y="123">'+b+'</text></g></svg>'
}
function flowChange(x){let k=p-64,en=lang==='en';waterState[k]=x;$('river').value=x;$('rVal').textContent=x;$('riverOut').textContent=waterResult(k,x,en);$('riverPlot').innerHTML=waterPlot(k,x,en);updateComparison(k,x,en)}
