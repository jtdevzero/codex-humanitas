en=>{
 const ok=(v,x)=>{if(!v)throw Error(x)}
 const fit=x=>ok(document.documentElement.scrollWidth<=innerWidth+1,x+' width '+document.documentElement.scrollWidth)
 const click=x=>$(x).click()
 const init=[[90,20/2.75,480],[40,40,Math.sqrt(88)+2],[686.7,0.5*1.225*Math.PI*4*216*.35,1600],[18,4*Math.PI*(125-4.5**3)/3,320],[135,60,40]]
 const val=()=>parseFloat($('answer15').querySelector('strong').textContent.replace(/[\u00a0\u202f ]/g,'').replace(en?',':'#','').replace(',','.'))
 const input=(j,v)=>{const a=document.querySelectorAll('#a15right input')[j];a.value=v;a.dispatchEvent(new Event('input'))}
 ok(galleryEn===en,'lang')
 for(let i=0;i<5;i++){
 atlasLab(i)
 for(let j=0;j<3;j++){
 click('mode15'+j);click('reset15')
 ok(Math.abs(val()-init[i][j])<.011,'B'+(10+i)+' mode '+j+' '+val())
 for(const edge of ['min','max']){
 document.querySelectorAll('#a15right input').forEach((a,h)=>input(h,a[edge]))
 ok(!/NaN|undefined|Infinity/.test($('a15right').innerHTML),'invalid')
 fit(i+' '+j)
 }
 click('reset15')
 }
 }
 atlasLab(0);click('mode150')
 for(let a of [0,90,180,270,360]){input(0,a);ok(val()===a%360,'compass')}
 input(0,123);click('g-lang');ok(val()===123,'language');click('g-lang')
 click('read15');ok(view==='Lap'&&p===140,'article');click('a15back');ok(val()===123,'return')
 click('parts15');ok(shedMode===1&&!!document.querySelector('#g-model img'),'explode')
 atlasLab(5)
 const search=q=>{$('find15').value=q;$('find15').dispatchEvent(new Event('input'))}
 $('group15').value='-1';$('group15').dispatchEvent(new Event('change'))
 search('');ok($('count15').textContent.includes('/ 480'),'count')
 click('next15');ok($('count15').textContent.startsWith('9–'),'next')
 search('tajolas');ok(document.querySelector('[data-article="141"]'),'accent')
 search('CH-141');document.querySelector('[data-article="141"]').click();click('a15back');ok($('find15').value==='CH-141','query retained')
 search('XXXXXXabcxyz');ok(!document.querySelector('#results15 button'),'empty')
 search('')
 for(let j=0;j<chapters.length;j++){
 $('group15').value=j;$('group15').dispatchEvent(new Event('change'))
 ok($('count15').textContent.includes('/ 20'),'group '+j+' '+$('count15').textContent)
 fit('chapter '+j)
 }
 $('group15').value='-1';$('group15').dispatchEvent(new Event('change'));click('showMap');document.querySelector('.a15door').click()
 ok(location.hash==='#lab-15'+(en?'-en':''),'hub')
}
