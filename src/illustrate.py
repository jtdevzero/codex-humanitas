from pathlib import Path
import base64,json
def asset(f):
 return base64.b64encode(Path(f).read_bytes()).decode()
def illustrate(s):
 read=lambda f:Path(f).read_text(encoding="utf-8")
 art={p.stem:"data:image/webp;base64,"+asset(p) for p in sorted(Path('art').glob('*.webp'))}
 sheet=read('gallery.css').replace('FONT_DATA','data:font/ttf;base64,'+asset('art/Oswald_700Bold.ttf'))
 viewer=read('store.template').replace('THREE_CODE',read('three.min.js')).replace('STORE_GEOMETRY',read('shed.json')).replace('LICENSE_TEXT',read('THREE-LICENSE.txt')).replace('FALLBACK_IMG',art['exploded'])
 counts=[sum(1 for x in json.loads(read('shed.json')) if x[0]==g) for g in range(6)]
 heat=[line.split('|') for line in read('heat-depth.txt').strip().splitlines()]
 assert len(heat)==20 and all(len(r)==8 and all(r) for r in heat)
 food=[line.split('|') for line in read('food.txt').splitlines()]
 assert [int(r[0]) for r in food]==[51,*range(103,122)] and all(len(r)==9 and all(r) for r in food)
 assert len(set(v for r in food for v in r[3:]))==120
 garden=[line.split('|') for line in read('garden.txt').splitlines()]
 assert [int(r[0]) for r in garden]==[52,*range(122,141)] and all(len(r)==9 and all(r) for r in garden)
 assert len(set(v for r in garden for v in r[3:]))==120
 script="const gardenRows="+json.dumps(garden,ensure_ascii=False)+";const foodRows="+json.dumps(food,ensure_ascii=False)+";const heatLessons="+json.dumps(heat,ensure_ascii=False)+";const shedCounts="+json.dumps(counts)+";const folioPlates=" +read('gallery.json')+",plateArt="+json.dumps(art)+";\n"+read('store.js').replace('STORE_VIEWER',base64.b64encode(viewer.encode()).decode())+'\n'+read('gallery.js')+'\n'+read('studies.js')+'\n'+read('catchment.js')+'\n'+read('inquiries.js')+'\n'+read('thermal.js')+'\n'+read('foldout.js')+'\n'+read('interpret.js')+'\n'+read('heath.js')+'\n'+read('predict.js')+chr(10)+read('food.js')+chr(10)+read('garden.js')+chr(10)+read('models15.js')+chr(10)+read('field15.js')
 s=s.replace('</style>',sheet+read('studies.css')+read('foldout.css')+read('hearth.css')+read('food.css')+read('garden.css')+read('labs15.css')+'</style>',1)
 s=s.replace("function step(n){","function step(n){if(view==='Gallery'){if(galleryPage===-1)galleryGoto(n>0?0:4,true);else if(galleryPage===0&&n<0)atlasOpen(true);else galleryGoto(galleryPage+n,true);return}")
 s=s.replace("function go(v,i=p,keep=false){","function go(v,i=p,keep=false){if(view==='Gallery'){plateObserver?.disconnect();clearPlateHash();}")
 s=s.replace("if(v==='Lap')installBasin();","galleryReturn();if(v==='Lap'){installBasin();heatOnPage();foodOnPage();gardenArticle();a15return();if($('fieldDelta'))updateComparison(p-64,+$('river').value,lang==='en')}")
 s=s.replace("function extras(){return [","""function extras(){return btn('Képtár','galleryGoto()')+[""")
 s=s.replace("btn('Kinyitás　↵','opening(true)')","btn('Kinyitás　↵','opening(true)')+btn('Képtár','galleryGoto()')")
 s=s.replace("function openHash(){",script+"""
function openHash(){
 const lab=/^#lab-(1[0-5])(-en)?$/.exec(location.hash)
 if(lab){galleryEn=!!lab[2];atlasLab(+lab[1]-10);return}
 const garden=/^#garden-(52|12[2-9]|13[0-9]|140)(-en)?$/.exec(location.hash)
 if(garden){galleryEn=!!garden[2];openGarden(+garden[1]);return}
 const bench=/^#bread-(51|10[3-9]|11[0-9]|12[01])(-en)?$/.exec(location.hash)
 if(bench){galleryEn=!!bench[2];openBench(+bench[1]);return}
 const hearth=/^#heat-(oven|house)-(50|8[4-9]|9[0-9]|10[0-2])(-en)?$/.exec(location.hash)
 if(hearth){galleryEn=!!hearth[3];openHearth(+(hearth[1]==='house'),+hearth[2]);return}
 const plate=/^#plate-([1-5])(-en)?$/.exec(location.hash)
 if(!location.hash||/^#panorama(-en)?$/.test(location.hash)){galleryEn=location.hash.endsWith('-en');atlasOpen();return}
 if(plate){galleryEn=!!plate?.[2];galleryGoto(plate?Number(plate[1])-1:0);return}
""")
 s=s.replace("button,input,textarea,select,#map","button,input,textarea,select,#map,.magnifying,.g-tabs,#mapWindow,.heatRibbon")
 s=s.replace('3.0-preview</title>','B15 · Képes kiadás</title>')
 return s.replace('</head>','</head>').replace('<body>', '<!-- '+read('art/OFL.txt').replace('--','–')+' -->\n<body>',1)
