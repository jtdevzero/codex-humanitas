"""Offline regression for the illustrated bakery. Executed by verify.py in CI."""
exec(open('run').read())
try:
 for width in [360,390,768,1360,1920]:
  t.set_viewport_size(dict(width=width,height=950))
  for en in [False,True]:
   t.goto(Path('../index.html').absolute().as_uri()+'#bread-120'+('-en' if en else ''))
   t.reload()
   t.wait_for_selector('#foodCard')
   t.evaluate("document.querySelector('#heatScene img').decode()")
   t.evaluate("""en=>{
    const ok=(v,s)=>{if(!v)throw Error(s)}
    ok(galleryEn===en,'language')
    const pick=(n)=>document.querySelector('[data-topic="'+n+'"]').click()
    const readings=new Set()
    for(const n of pantry.keys()){
     pick(n)
     ok(location.hash==='#bread-'+n+(en?'-en':''),'hash '+n)
     document.querySelectorAll('#foodCard button').forEach((b,j)=>{
      b.click()
      const v=$('foodCard').querySelector('p').textContent
      readings.add(v)
      ok(v===pantry.get(n)[2+2*j+Number(en)],'reading '+n)
      ok(document.documentElement.scrollWidth<=innerWidth,'overflow '+n)
     })
    }
    ok(readings.size===60,'readings')
    const pins=document.querySelectorAll('[data-food]')
    ok(pins.length===10,'points')
    pins.forEach(b=>{b.click();ok(b.getAttribute('aria-pressed')==='true','point')})
    ok(document.querySelector('.heatRibbon i').offsetHeight>=44,'thumbnail')
    pick(120);$('resetBatch').click()
    const amount=x=>ok($('yieldValue').textContent.includes('= '+x+' g'),'yield '+x)
    const set=(key,x)=>{$(key).value=x;$(key).dispatchEvent(new Event('input'))}
    amount(880);$('keepBatch').click();set('loss',240);amount(760)
    ok($('batchDelta').textContent.includes('-120 g'),'delta')
    $('g-lang').click();amount(760);$('g-lang').click()
    set('mass',500);set('loss',400);amount(100)
    set('mass',2500);set('loss',0);amount(2500)
    $('resetBatch').click();amount(880)
    $('readFood').click();ok(p===119 && view==='Lap','reader')
    document.querySelector('.foodLink').click();amount(880)
    $('showMap').click();$('breadStart').click();amount(880)
    $('backBake').click();$('goBench').click();amount(880)
    for(const n of pantry.keys()){
     lang=en?'en':'hu';go('Lap',n-1)
     ok(document.querySelector('.foodLink'),'reader '+n)
     ok(document.documentElement.scrollWidth<=innerWidth,'reader overflow '+n)
    }
   }""",en)
  print(width,'OK bakery HU EN')
 assert not errors,errors
finally:
 b.close()
 pw.stop()
