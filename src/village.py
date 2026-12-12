exec(open('run').read())
t.locator('.villageLink').click()
for w in (1360,360,390):
 t.set_viewport_size(dict(width=w,height=970))
 for en in [False,True]:
  t.goto(Path('../index.html').absolute().as_uri()+'#village'+('-en' if en else ''))
  t.reload()
  t.wait_for_selector('#land img')
  t.evaluate("document.querySelector('#land img').decode()")
  assert t.evaluate("villageEN")==en
  assert t.locator('.pin').count()==6
  for i in range(6):
   t.locator('.pin').nth(i).click()
   assert t.evaluate('villageN')==i
   t.locator('#siteText summary').click()
   assert t.locator('#siteText details p').is_visible()
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
   t.locator('#siteText > button').first.click()
   assert t.evaluate('view=="Lap" && p===places[villageN][2]')
   t.evaluate("returnTo()")
  t.evaluate("visitSite(0,false);scrollTo(0,0)")
  if not en:t.screenshot(path='v'+str(w)+'.png')
  t.locator('.plateHead button').first.click()
  t.locator('#land').hover()
  assert t.locator('#lens').is_visible()
  t.locator('.plateHead button').first.click()
  t.keyboard.press('ArrowRight')
  assert t.evaluate('villageN')==1
 print(w,'OK')
assert not errors,errors
b.close();pw.stop()
