from pathlib import Path

def render():
    page = Path('mill.template').read_text(encoding='utf8')
    for key, file in [('THREE_CODE','three.min.js'),('LICENSE_TEXT','THREE-LICENSE.txt'),('MODEL_DATA','wheel.json')]:
        page = page.replace(key, Path(file).read_text(encoding='utf8'))
    return page

if __name__ == '__main__':
    Path('../mill.html').write_bytes(render().encode())
