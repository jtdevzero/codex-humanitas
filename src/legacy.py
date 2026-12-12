from playwright.sync_api import sync_playwright
from pathlib import Path
import glob,sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM') or next(iter(glob.glob('/tmp/nx/chrom*/chrome*/chrome-headless-shell')),None),args=['--no-sandbox'])
 def openfile(f):
  t=b.new_page(offline=True,reduced_motion='reduce')
  t.goto(Path(f).absolute().as_uri())
  t.wait_for_timeout(120)
  return t
 old=openfile('Humanitas-0.9.html')
 old.evaluate("""go('Lap',7);d.notes[7]='<img src=x onerror=alert(1)> árvíztűrő';d.marks[7]='Később';save();go('Saját')""")
 with old.expect_download() as e:old.get_by_text('JSON mentés',exact=True).click()
 e.value.save_as('legacy.json')
 for f in ['../index.html']:
  t=openfile(f);t.evaluate("go('Saját')")
  t.locator('input[type=file]').set_input_files('legacy.json')
  t.get_by_text('Csere',exact=True).click()
  assert t.evaluate("d.marks[7]=='Később'&&d.notes[7].includes('árvíz')&&document.images.length===0")
  t.evaluate("go('Keresés')");t.fill('#q','arvizturo');assert t.locator('#results .row').count()==1
  t.evaluate("go('Térkép')")
  assert t.evaluate("""()=>pages.every((_,j)=>{$('to').selectedIndex=j;walk();return $('route').lastElementChild.innerText.includes(pages[j][1])})""")
  t.evaluate("go('Lap',0);document.body.style.zoom=2")
  for w in [360,390,1360]:
   t.set_viewport_size(dict(width=w,height=850))
   print(f,w,t.evaluate("document.documentElement.scrollWidth-innerWidth"))
  t.close()
