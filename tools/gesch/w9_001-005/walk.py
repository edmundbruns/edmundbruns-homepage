# Kompletter Durchlauf eines Moduls: python3 walk.py NNN
import sys, json, os
from playwright.sync_api import sync_playwright
mid = sys.argv[1]
URL = f'http://localhost:8790/geschichte/klasse-9/{mid}/'
OUT = os.path.dirname(os.path.abspath(__file__)) + '/'
TEXTE = json.load(open(OUT + 'texte.json', encoding='utf8'))[mid]

def run(vw):
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': vw, 'height': 900})
        pg.on('pageerror', lambda e: errs.append('JS: ' + str(e)[:200]))
        pg.on('console', lambda m: errs.append('Konsole: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('dialog', lambda d: d.accept())
        pg.goto(URL); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(300)
        pg.fill('#name', 'Test Person'); pg.fill('#klasse', 'R9b'); pg.fill('#email', 'test@schule.de')
        pg.click('[data-lwbtn="weiter"]'); pg.click('#startBtn'); pg.wait_for_timeout(150)
        if pg.evaluate('location.hash') != '#mission': errs.append('Start fuehrt nicht zur Mission')
        for f in pg.evaluate('DIAG')['fragen']:
            pg.check(f'input[name="{f["n"]}"][value="{f["r"]}"]')
        pg.click('#dCheck')
        for t in pg.evaluate('TASKS'):
            tid = t['id']; typ = t['typ']
            if typ == 'mc':
                pg.check(f'input[name="{tid}"][value="{t["richtig"]}"]'); pg.click(f'#{tid}Check')
            elif typ == 'multi':
                for v in t['richtig']: pg.check(f'input[name="{tid}"][value="{v}"]')
                pg.click(f'#{tid}Check')
            elif typ == 'zuord':
                p0 = t['pieces'][0]; falsch = [z for z in t['zones'] if z != p0['z']][0]
                pg.click(f'.piece[data-k="{p0["k"]}"]'); pg.click(f'.zone[data-task="{tid}"][data-zone="{falsch}"]')
                for pc in t['pieces']:
                    pg.click(f'.piece[data-k="{pc["k"]}"]'); pg.click(f'.zone[data-task="{tid}"][data-zone="{pc["z"]}"] h4')
                pg.click(f'#{tid}Check')
            elif typ == 'order':
                for _ in range(60):
                    o = pg.evaluate(f'S.order["{tid}"]')
                    if o == sorted(o): break
                    pos = next(i for i, v in enumerate(o) if v != i); cur = o.index(pos)
                    pg.click(f'#{tid}List button[data-mv="{cur}"][data-dir="-1"]')
                pg.click(f'#{tid}Check')
            elif typ == 'hot':
                for i, f in enumerate(t['finds']):
                    if i == 0: pg.click(f'#{f["z"]} > :first-child')
                    else: pg.click(f'#{tid}Alt [data-hot="{f["z"]}"]')
            elif typ == 'luecke':
                for i, w in enumerate(t['richtig']): pg.select_option(f'#{tid}_{i}', value=w)
                pg.click(f'#{tid}Check')
            elif typ == 'text':
                pg.fill(f'#{tid}', TEXTE[tid]); pg.click(f'#{tid}Check')
            if 'ok' not in (pg.get_attribute(f'#{tid}Fb', 'class') or ''):
                errs.append(f'Aufgabe {tid} nicht richtig: ' + pg.inner_text(f'#{tid}Fb')[:200])
        for i in (1, 2, 3): pg.check(f'input[name="lc{i}"][value="Sicher"]')
        pg.fill('#rCan', 'Viel gelernt.')
        ab = pg.evaluate('ABS')
        pg.check(f'input[name="a1"][value="{ab["ok"][0]}"]'); pg.click('#a1Check')
        pg.fill('#a2', TEXTE['a2']); pg.click('#a2Check')
        if 'ok' not in pg.get_attribute('#a2Fb', 'class'): errs.append('A2: ' + pg.inner_text('#a2Fb')[:200])
        pg.click('#buildBtn'); pg.wait_for_timeout(200)
        pg.click('#sendBtn'); pg.wait_for_timeout(300)
        st = pg.inner_text('#sendFb')
        if 'Vorschau-Modus' not in st: errs.append('Senden: ' + st[:100])
        pt = pg.inner_text('#ptext'); w = pt.split()
        if w[0] != w[2]: errs.append('Fortschritt nicht voll: ' + pt)
        pl = pg.evaluate('payload()')
        if pl['prozent'] != 100: errs.append(f"Punkte {pl['punkte']}/{pl['max_punkte']}")
        if pl['klasse'] != '9b' or pl['jahrgang'] != '9': errs.append('Klasse/Jahrgang ' + pl['klasse'])
        if any(v != 1 for v in pl['kompetenzen'].values()): errs.append('Kompetenzen: ' + json.dumps(pl['kompetenzen']))
        ring = pg.inner_text('#ringTxt')
        pg.screenshot(path=f'/tmp/shots_g/walk9_{mid}_{vw}.png', full_page=True)
        pg.reload(); pg.wait_for_timeout(500)
        if pg.inner_text('#ptext') != pt: errs.append('Nach Neuladen Fortschritt anders')
        if not pg.is_visible('#resultPanel'): errs.append('Ergebnis nach Neuladen nicht sichtbar')
        if pg.input_value('#a2') != TEXTE['a2']: errs.append('Freitext nach Neuladen weg')
        if pg.evaluate('document.documentElement.scrollWidth > innerWidth + 2'): errs.append('Querscroll')
        # Klassenpruefung
        for k, ok in [('8b', False), ('19a', False), ('9', True), ('Klasse 9c', True), ('9 b', True), ('R9b', True), ('10a', False)]:
            if pg.evaluate(f'klasseOk("{k}").ok') != ok: errs.append(f'klasseOk({k})')
        b.close()
    print(f'[{vw}] {pt} | Ring {ring} |', 'OK' if not errs else 'PROBLEME')
    for e in dict.fromkeys(errs): print('  -', e)

for vw in (1280, 390):
    run(vw)
