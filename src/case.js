function casePanel(en){
const pair=caseData[p-102]
if(!pair)return ''
const n=en?2:0
return '<div class="studyLeaf" lang="'+(en?'en':'hu')+'"><small>'+(en?'Case study':'Esettanulmány')+'　/　'+pageId(p)+'</small><p>'+esc(pair[n])+'</p><details><summary>'+(en?'Reveal the reasoning':'Magyarázat megnyitása')+'</summary><p>'+esc(pair[n+1])+'</p></details></div>'
}
