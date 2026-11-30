# Bildschirmfotos aller SVGs und Abschnitte: python3 shots.py NNN [vw]
import sys
from playwright.sync_api import sync_playwright
mid=sys.argv[1]; vw=int(sys.argv[2]) if len(sys.argv)>2 else 390
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':vw,'height':900})
    pg.goto(f'http://localhost:8790/geschichte/klasse-9/{mid}/'); pg.wait_for_timeout(300)
    for i,el in enumerate(pg.query_selector_all('svg.pic')):
        el.screenshot(path=f'/tmp/shots_g/svg9_{mid}_{vw}_{i}.png')
    print(len(pg.query_selector_all('svg.pic')))
    b.close()
