exec(open('run').read())
import json
t.on('console',lambda m: print(m.type,m.text[:180]) if m.type=='error' else None)
e=t.evaluate
t.screenshot(path='book.png')
print(e("""()=>{let errors=[],questions=new Set(),answers=new Set();for(let i=0;i<480;i++){
 go('Lap',i);if(!english[i]||!pages[i][11]||document.querySelector('main').innerText.includes('undefined'))errors.push([i,'content'])
 for(let j=0;j<(i<64?3:4);j++){let el=$('quiz'),q=el.innerText.split('\\n').join(' ');questions.add(q);let choices=[...el.querySelectorAll('button')];if(new Set(choices.map(x=>x.textContent)).size!=choices.length)errors.push([i,'same']);if(!choices.length)errors.push([i,'empty']);check(-9);check(answer);if(!$('feedback').innerText.includes('Helyes'))errors.push([i,'answer']);advance()}
 if(i<64){for(let z of ['min','max','defaultValue']){document.querySelectorAll('input[type=range]').forEach(x=>x.value=x[z]);change();if(/NaN|Infinity|∞/.test($('out').textContent+$('diagram').innerHTML))errors.push([i,z])}reset()}
}return {errors:errors.slice(0,12),questions:questions.size,uniqTitles:new Set(pages.map(x=>x[1])).size,uniqEn:new Set(english).size,uniqTerms:new Set(words.map(x=>x[1])).size}}"""))
print(e("""()=>{let failures=[],c=new Set();go('Kártyák');for(deckId=0;deckId<1440;deckId++){turnCard();let a=$('deck').innerText;turnCard(true);if(a==$('deck').innerText)failures.push(deckId);c.add($('deck').innerText)}deckId=0;go('Térkép',0);for(let n=0;n<480;n++){$('to').selectedIndex=n;walk();if(!$('route').lastElementChild.innerText.includes(pages[n][1]))failures.push(n)}go('Idővonal');return [failures.slice(0,12),c.size,$('yearlist').querySelectorAll('a').length,new Set(timeline.map(x=>x[1])).size]}"""))
for w in [360,390,1360]:
 t.set_viewport_size(dict(width=w,height=850))
 print('width',w,e("""()=>{let err=[];function checkW(v){if(document.documentElement.scrollWidth>innerWidth)err.push(v);for(let x of document.querySelectorAll('main,article,section,.row,.stepper,.engraving'))if(x.clientWidth&&x.scrollWidth>x.clientWidth+3)err.push([v,x.tagName,x.className,x.scrollWidth-x.clientWidth])}
 for(let v of ['Könyv','Saját','Térkép','Idővonal','Akadémia','GENESIS','Kártyák','Szótár','Műjegyzék','Műhely','Keresés','Szerkesztő']){go(v,0);checkW(v)}
 for(let i=0;i<480;i++){go('Lap',i);checkW(i)}
 return [err.length,err.slice(0,15)]}"""))
 e("go('Lap',64)")
 t.screenshot(path=f'view{w}.png')
print(errors)
