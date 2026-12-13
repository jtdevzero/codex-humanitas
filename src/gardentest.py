exec(open('run').read())
try:
 for width in [360,390,768,1360,1920]:
  t.set_viewport_size(dict(width=width,height=950))
  for en in [False,True]:
   t.goto(Path('../index.html').absolute().as_uri()+'#garden-122'+('-en' if en else ''))
   t.reload()
   t.wait_for_selector('#gardenCard')
   t.evaluate("document.querySelector('#heatScene img').decode()")
   t.evaluate(Path('gardencheck.js').read_text(),en)
  print(width,'garden OK HU + EN')
 assert not errors,errors
finally:
 b.close()
 pw.stop()
