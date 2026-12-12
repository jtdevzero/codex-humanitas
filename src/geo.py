exec(open('run').read())
e=t.evaluate
e("go('Idővonal')")
assert e('timeline.every(a=>geoIndex(a[2])>=0)')
assert t.locator('#yearlist details').count()==300
assert t.locator('#yearlist aside').count()==1
for w in [360,390,1360]:
 t.set_viewport_size(dict(width=w,height=880))
 counts=[]
 for j in range(6):
  t.locator('.strip').nth(j).click()
  counts.append(t.locator('#yearlist details').count())
  assert e('document.documentElement.scrollWidth<=innerWidth')
 assert sum(counts)==300,counts
 print(w,counts)
 e('region=-1;eventsList()')
e("go('Keresés')")
for j,count in enumerate([480,8,56,416,38]):
 t.select_option('#kind',index=j)
 assert t.locator('#results .row').count()==count
assert not errors,errors
print('OK')
b.close();pw.stop()
