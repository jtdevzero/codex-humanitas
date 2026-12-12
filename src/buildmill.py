from pathlib import Path
p=Path('mill.template').read_text()
for k,f in [('THREE_CODE','three.min.js'),('LICENSE_TEXT','THREE-LICENSE.txt'),('MODEL_DATA','wheel.json')]:
 p=p.replace(k,Path(f).read_text())
Path('../mill.html').write_text(p)
