from pathlib import Path
required={
'milltest':['360 OK','390 OK','1360 OK'],
'village':['360 OK','390 OK','1360 OK'],
'round':['360 OK','390 OK','1360 OK'],
'cases':['Cases OK '+str(len(Path('cases.txt').read_text().splitlines()))],
'folio':['hu 480','en 480','360 OK','390 OK','1360 OK'],
'water':[f'{w} OK 38 HU + EN' for w in [360,390,1360]],
'audit':["'errors': []","'questions': 1856","'uniqTitles': 480","[[], 1440, 301, 300]",*[f'width {w} [0, []]' for w in [360,390,1360]],'\n[]\n'],
'geo':['OK',*[f'{w} [48, 42, 22, 36, 5, 147]' for w in [360,390,1360]]],
'legacy':[f'index.html {w} 0' for w in [360,390,1360]],
'moretests':['english []','mapping []','depth []','atlas []','terms [1667, 0]','touch []','errors []','motion none'],
'features':['models [[], 80]','media [416, 416, 24]','errors []',str([[11,True]]*12)],
'drills':['480 matching + 480 ordering sessions OK']}
for f,marks in required.items():
 data=Path('../tests/'+f+'.txt').read_text()
 for m in marks:
  if m not in data: raise SystemExit(f'{f} failed: missing {m}')
 print(f,'OK')

# Check the illustrated bakery with a fresh browser session as part of the same suite.
import subprocess,sys
subprocess.run([sys.executable,'foodtest.py'],check=True)
subprocess.run([sys.executable,'gardentest.py'],check=True)
subprocess.run([sys.executable,'labtest.py'],check=True)
