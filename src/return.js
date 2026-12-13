let returnPoint=null
function rememberList(v,button){
 const results=$('results'),stage=$('caseStage')
 const root=results||stage
 if(!root)return
 const controls=[...root.querySelectorAll('button')]
 returnPoint={profile:d,v,top:scrollY,offset:root.scrollTop,index:controls.indexOf(button),
 filters:results?[$('q').value,...['kind','cat','state'].map(id=>$(id).selectedIndex)]:null}
}
function connectResults(){
 const list=$('results')
 if(!list)return
 list.addEventListener('click',event=>{
  const button=event.target.closest('button.row')
  if(!button)return
  rememberList('Keresés',button)
  back='Keresés'
 },true)
}
function resumeList(){
 const point=returnPoint,v=back
 back=null;returnPoint=null;go(v)
 if(!point||point.v!==v||point.profile!==d)return
 const root=$('results')||$('caseStage')
 if(!root)return
 if(point.filters){
  $('q').value=point.filters[0]
  ;['kind','cat','state'].forEach((id,j)=>$(id).selectedIndex=point.filters[j+1])
  findIt()
 }
 const target=root.querySelectorAll('button')[point.index]||$('q')||root
 target.focus({preventScroll:true})
 root.scrollTop=point.offset
 scrollTo({top:point.top,behavior:'instant'})
}
