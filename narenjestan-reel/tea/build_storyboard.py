"""Inline the mascot, drawing kit and shot data into one storyboard.html."""
from pathlib import Path
here = Path(__file__).parent
page = (here / 'storyboard.src.html').read_text(encoding='utf-8')
for key, src in [('NARENJI', here.parent / 'mascot' / 'narenji.js'),
                 ('DRAW', here / 'sb-draw.js'),
                 ('DATA', here / 'sb-data.js')]:
    page = page.replace('/*@@%s@@*/' % key, src.read_text(encoding='utf-8'))
(here / 'storyboard.html').write_text(page, encoding='utf-8')
print('storyboard.html', len(page.encode()) // 1024, 'KB')
