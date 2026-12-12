exec(open('run').read())
t.goto(Path('../mill.html').absolute().as_uri())
t.wait_for_selector('canvas[data-ready=yes]')
for w in (1360,360,390):
 t.set_viewport_size(dict(width=w,height=880))
 t.wait_for_timeout(150)
 t.screenshot(path='mill'+str(w)+'.png')
 assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
 for i in range(3):
  t.locator('#parts button').nth(i).click()
  assert t.evaluate('active')==i
 t.click('#play');t.wait_for_timeout(250);assert t.inner_text('#play')=='Szünet'
 t.click('#play');t.locator('#spread').press('End');t.locator('#speed').press('End');t.click('#plus');t.click('#minus');t.locator('canvas').press('ArrowRight');t.click('#reset')
 assert t.input_value('#spread')=='0' and t.input_value('#speed')=='4'
 print(w,'OK')
assert not errors,errors
b.close();pw.stop()
