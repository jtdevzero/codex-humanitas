exec(open('run').read())
try:
 for w in [360,390,768,1360,1920]:
  t.set_viewport_size(dict(width=w,height=960))
  for en in [False,True]:
   t.goto(Path('../index.html').absolute().as_uri()+'#lab-10'+('-en' if en else ''))
   t.reload()
   t.wait_for_selector('#figure15')
   t.evaluate(Path('labcheck.js').read_text(),en)
  print(w,'B10–15 OK')
 assert not errors,errors
finally:
 b.close()
 pw.stop()
