exec(open('run').read())
for w in (360,390,1360):
 t.set_viewport_size(dict(width=w,height=880))
 for en in ['true','false']:
  assert t.evaluate("""en=>{caseEnglish=en;go('Esetkönyv')
    const r=currentCase()
    for(let i=0;i<23;i++){
      r.chapter=i;casePick()
      if(new Set(r.items).size!==5||r.items.some(j=>i&&master[j][0]!==chapters[i+1]))return false
      let again=r.items[0]
      for(let j=0;j<5;j++){
        if(document.documentElement.scrollWidth>innerWidth)return false
        $('caseStage').querySelector('button').click()
        if(!$('caseStage').innerText.includes(caseData[r.items[j]-102][en?3:1]))return false
        $('caseStage').querySelectorAll('nav button')[j?1:0].click()
      }
      if(r.again.length!=1||r.again[0]!==again)return false
      $('caseStage').querySelector('button').click()
      if(r.items[0]!==again||r.items.length!==1)return false
      caseVisit(again);returnTo()
      if(view!='Esetkönyv'||currentCase().n!==0)return false
    }return true}""",en=='true')
 print(w,'OK')
for suffix in ["","-en"]:
 t.goto(Path("../index.html").absolute().as_uri()+"#cases"+suffix)
 t.reload()
 t.wait_for_selector("#caseStage")
 assert t.locator("#caseStage").get_attribute("lang")==("en" if suffix else "hu")
assert not errors,errors
b.close();pw.stop()
