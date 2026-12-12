exec(open('run').read())
cases=[x.split('|') for x in Path('cases.txt').read_text().splitlines()]
assert len(set(sum(cases,[])))==len(cases)*4
assert t.evaluate("caseData")==cases
for language in ['hu','en']:
 for start in range(0,len(cases),30):
  assert t.evaluate("""([l,start])=>{for(let i=start;i<Math.min(caseData.length,start+30);i++){
   lang=l;go('Lap',102+i)
   let panel=document.querySelector('.studyLeaf'),offset=l=='en'?2:0
   if(!panel||panel.querySelector('p').textContent!==caseData[i][offset])return false
   panel.querySelector('summary').click()
   if(!panel.querySelector('details').open||panel.querySelector('details p').innerText!==caseData[i][offset+1])return false
  }return true}""",[language,start])
t.evaluate("go('Keresés')")
t.select_option('#kind',index=5)
assert t.locator('#results .row').count()==len(cases)
assert not errors,errors
print('Cases OK',len(cases))
b.close();pw.stop()
