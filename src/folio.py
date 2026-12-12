exec(open('run').read())
for lang in ['hu','en']:
 for n in range(0,480,40):
  assert t.evaluate("""([n,l])=>{for(let i=n;i<n+40;i++){
   lang=l;go('Lap',i)
   if(!$('perma').value.endsWith('#'+pageId(i)+(l=='en'?'-en':''))||document.querySelectorAll('.choices button').length!==20||document.querySelectorAll('.choices .on').length!==1)return false
  }return true}""",[n,lang])
 print(lang,480)
for width in [360,390,1360]:
 t.set_viewport_size(dict(width=width,height=820))
 t.evaluate("lang='hu';go('Lap',98)")
 t.locator('.way summary').click()
 t.locator('.choices button').first.click()
 assert t.evaluate('p===groups[1][0]')
 t.locator('.perma summary').click()
 assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
 t.locator('.way > button').last.click()
 assert t.evaluate('p===groups[1][1]')
 print(width,'OK')
assert not errors,errors
b.close();pw.stop()
