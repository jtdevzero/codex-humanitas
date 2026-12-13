exec(open('run').read())
expected=[24000,8,106,300,200,50,.5,15,2,20000,200,1.5,30,80,-3,100,20,10000,50,45,160,506.25,240,33.4,24.5,0,11.3,18,26,2,25,293.15,0,50,35,.5,4,16]
for w in (360,390,1360):
 t.set_viewport_size(dict(width=w,height=880))
 for i,y in enumerate(expected):
  for lang in ['hu','en']:
   t.evaluate(f"lang='{lang}';go('Lap',{64+i})")
   assert t.locator('#river').count()==1,(i,lang)
   assert abs(t.evaluate("hydrology[p-64](+$('river').value)")-y)<.00001
   assert t.evaluate("""()=>{for(let v of ['min','max']){let el=$('river');el.value=el[v];el.dispatchEvent(new Event('input'));if(/Infinity|NaN|undefined/.test(document.querySelector('.hydro').innerHTML)||document.documentElement.scrollWidth>innerWidth)return false}document.querySelector('.scale #fieldReset').click();return $('river').value==$('river').defaultValue}"""),(i,w,lang)
 print(w,'OK',len(expected),'HU + EN')
for i in [1,64,65,99,102,480]:
 for suffix in ["","-en"]:
  t.goto(Path("../index.html").absolute().as_uri()+f"#CH-{i:03d}"+suffix)
  t.wait_for_function(f"p=={i-1} && view=='Lap' && lang=='{'en' if suffix else 'hu'}'")
t.reload()
t.wait_for_function("p===479 && lang==='en' && view==='Lap'")
assert not errors,errors
b.close();pw.stop()

