function casePanel(en){
const pair=caseData[p-102]
if(!pair)return ''
const n=en?2:0
return '<div class="studyLeaf" lang="'+(en?'en':'hu')+'"><small>'+(en?'Case study':'Esettanulmány')+'　/　'+pageId(p)+'</small><p>'+esc(pair[n])+'</p><details><summary>'+(en?'Reveal the reasoning':'Magyarázat megnyitása')+'</summary><p>'+esc(pair[n+1])+'</p></details></div>'
}
let caseEnglish=false
const caseRuns=new WeakMap()
function currentCase(){
 if(!caseRuns.has(d))caseRuns.set(d,{items:[],n:0,again:[],shown:false,chapter:0})
 return caseRuns.get(d)
}
function caseStart(pool){
 const run=currentCase(),items=[...pool]
 for(let j=items.length-1;j>0;j--){
  let i=Math.floor(Math.random()*(j+1));[items[i],items[j]]=[items[j],items[i]]
 }
 Object.assign(run,{items:items.slice(0,5),n:0,shown:false,again:[]})
 go('Esetkönyv')
}
function casePick(){
 const run=currentCase(),pool=caseData.map((_,i)=>102+i).filter(i=>!run.chapter||master[i][0]===chapters[run.chapter+1])
 caseStart(pool)
}
function caseMark(ok){
 const run=currentCase()
 if(!run.shown||run.n>=run.items.length)return
 if(!ok)run.again.push(run.items[run.n])
 run.n++;run.shown=false;go('Esetkönyv')
}
function caseBook(){
 const r=currentCase(),en=caseEnglish,L=(a,b)=>en?b:a,labels=(en?engChap:chapters).slice(2),n=r.items.length,id=r.items[r.n],done=r.n===n,k=en?2:0
 const art=chapterArt(r.chapter?r.chapter+1:id?chapters.indexOf(master[id][0]):8).replace(/<figcaption>.*?<\/figcaption>/,'')
 const picker=select('casePicker',[L('Mind a 22 fejezet','All 22 chapters'),...labels],'currentCase().chapter=this.selectedIndex',r.chapter)
 let left='<div class="caseBook atlasHeading" lang="'+L('hu','en')+'"><small>'+L('Akadémia　/　378 eset','Academy　/　378 cases')+'</small><h1>'+L('Esetkönyv','Casebook')+'</h1><p>'+L('Öt kérdés egy körben. Előbb fogalmazd meg a válaszod, majd vesd össze a magyarázattal. Az ismétlésre jelölt eseteket a kör végén újra előveheted.','Five questions per round. Answer in your own words, then compare with the explanation. Revisit selected cases at the end.')+'</p><label>'+L('Következő kör','Next round')+picker+'</label><nav>'+btn(L('Új kör','New round'),'casePick()',true)+btn(L('English','Magyar'),"caseEnglish=!caseEnglish;go('Esetkönyv')")+'</nav><aside>'+L('Az önértékelés csak a mostani munkamenetben marad meg. A kvízpontszámot nem módosítja.','Self-assessment lasts for this session only. It leaves quiz scores unchanged.')+'</aside></div>'
 let right='<div id="caseStage" tabindex="-1" lang="'+L('hu','en')+'">'
 if(!n)right+=art+'<h2>'+L('Melyik kérdésre emlékszel holnap is?','What will you remember tomorrow?')+'</h2>'+btn(L('Kezdés','Begin'),'casePick()')
 else if(done)right+='<small>'+L('A kör vége','Round complete')+'</small><h2>'+L('Felidézve','Recalled')+' · '+(n-r.again.length)+' / '+n+'</h2>'+(r.again.length?btn(L('Újra ezeket','Retry selected')+' · '+r.again.length,'caseStart(currentCase().again)',true):'')+r.items.map(i=>row(master[i][en?2:1],r.again.includes(i)?'↻':'✓','caseVisit('+i+')')).join('')
 else{
 const item=caseData[id-102]
 right+='<small>'+pageId(id)+'　/　'+(r.n+1)+' · '+n+'</small><div class="caseMarks">'+r.items.map((j,m)=>'<i class="'+(m<r.n?(r.again.includes(j)?'review':'passed'):m===r.n?'now':'')+'"></i>').join('')+'</div><h2>'+esc(item[k])+'</h2>'
 if(!r.shown)right+=btn(L('Mutasd a magyarázatot','Reveal explanation'),"currentCase().shown=true;go('Esetkönyv')")+art
 else right+='<aside>'+esc(item[k+1])+'</aside><nav>'+btn(L('Még gyakorlom','Review again'),'caseMark(false)')+btn(L('Felidéztem','Recalled'),'caseMark(true)',true)+'</nav>'+btn(L('Tudáslap','Read the entry')+' ↗','caseVisit('+id+')')
 }
 return [left,right+'</div>']
}
function caseVisit(i){rememberList('Esetkönyv',document.activeElement);lang=caseEnglish?'en':'hu';cross(i,'Esetkönyv')}
