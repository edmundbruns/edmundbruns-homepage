# -*- coding: utf-8 -*-
"""Kompletter Durchlauf eines Moduls: python3 walk.py NNN [PORT]"""
import sys, json
from playwright.sync_api import sync_playwright
nr = sys.argv[1]; port = sys.argv[2] if len(sys.argv) > 2 else '8790'
URL = f'http://localhost:{port}/geschichte/klasse-9/{nr}/'
errs = []


def textfuer(krit):
    ws = [g['w'][0] for g in krit['gruppen']]
    s = []
    for i, w in enumerate(ws):
        s.append(f"Ein wichtiger Gedanke betrifft {w} und das ist entscheidend, weil die Menschen damals betroffen waren.")
    s.append("Deshalb ist mein Urteil gut begründet und ich bleibe dabei, aber ich sehe auch andere Sichtweisen.")
    return ' '.join(s)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 390, 'height': 900})
    pg.on('pageerror', lambda e: errs.append('JS: ' + str(e)))
    pg.on('console', lambda m: errs.append('Konsole: ' + m.text) if m.type == 'error' else None)
    pg.goto(URL); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(300)
    pg.fill('#name', 'Test Person'); pg.fill('#klasse', '9b'); pg.fill('#email', 'test@schule.de')
    pg.click('[data-lwbtn="weiter"]')
    pg.click('#startBtn'); pg.wait_for_timeout(100)
    diag = pg.evaluate('DIAG')
    for f in diag['fragen']:
        pg.check(f'input[name="{f["n"]}"][value="{f["r"]}"]')
    pg.click('#dCheck')
    tasks = pg.evaluate('TASKS')
    for t in tasks:
        i, typ = t['id'], t['typ']
        if typ == 'mc':
            pg.check(f'input[name="{i}"][value="{t["richtig"]}"]'); pg.click(f'#{i}Check')
        elif typ == 'multi':
            for v in t['richtig']:
                pg.check(f'input[name="{i}"][value="{v}"]')
            pg.click(f'#{i}Check')
        elif typ == 'zuord':
            for pc in t['pieces']:
                pg.click(f'#{i}Pieces .piece[data-k="{pc["k"]}"]')
                pg.click(f'.zone[data-task="{i}"][data-zone="{pc["z"]}"] h4')
            pg.click(f'#{i}Check')
        elif typ == 'order':
            n = len(t['items'])
            for _ in range(n * n):
                o = pg.evaluate(f'S.order["{i}"]')
                if o == list(range(n)): break
                pos = next(k for k in range(n) if o[k] != k)
                cur = o.index(pos)
                pg.click(f'#{i}List button[data-mv="{cur}"][data-dir="-1"]')
            pg.click(f'#{i}Check')
        elif typ == 'luecke':
            for k, w in enumerate(t['richtig']):
                pg.select_option(f'#{i}_{k}', w)
            pg.click(f'#{i}Check')
        elif typ == 'hot':
            for f in t['finds']:
                pg.click(f'#{i}Alt .chip[data-hot="{f["z"]}"]')
        elif typ == 'text':
            pg.fill(f'#{i}', textfuer(t['krit'])); pg.click(f'#{i}Check')
        cls = pg.get_attribute(f'#{i}Fb', 'class') or ''
        ok = 'ok' in cls.split()
        print(('OK  ' if ok else 'FEHLT ') + i, typ, '' if ok else pg.inner_text(f'#{i}Fb')[:200])
    for k in (1, 2, 3):
        pg.check(f'input[name="lc{k}"][value="Sicher"]')
    pg.fill('#rCan', 'Verstanden'); pg.fill('#rHard', 'Nichts'); pg.fill('#rOpen', 'Keine')
    ab = pg.evaluate('ABS')
    pg.check(f'input[name="a1"][value="{ab["ok"][0]}"]'); pg.click('#a1Check')
    pg.fill('#a2', textfuer(ab['krit'])); pg.click('#a2Check')
    print('a2:', pg.inner_text('#a2Fb')[:120])
    pg.click('#buildBtn'); pg.wait_for_timeout(200)
    pg.click('#sendBtn'); pg.wait_for_timeout(300)
    print('Senden:', pg.inner_text('#sendFb')[:60])
    print('Fortschritt:', pg.inner_text('#ptext'), '| Ring:', pg.inner_text('#ringTxt'), '|', pg.inner_text('#lampTxt'))
    pl = pg.evaluate('payload()')
    print('payload:', pl['jahrgang'], pl['modul_id'], pl['klasse'], pl['punkte'], '/', pl['max_punkte'], 'auff:', pl['auffaelligkeiten'], 'komp:', pl['kompetenzen'])
    print('Zusammenfassung:', pg.inner_text('#summary').split('\n')[0])
    vor = pg.inner_text('#ptext')
    pg.reload(); pg.wait_for_timeout(400)
    print('Nach Neuladen:', pg.inner_text('#ptext'), 'gleich' if pg.inner_text('#ptext') == vor else 'ANDERS', '| a2 erhalten:', len(pg.input_value('#a2')) > 20)
    sw = pg.evaluate('document.documentElement.scrollWidth > innerWidth + 2')
    print('Querscroll 390:', sw)
    pg.screenshot(path=f'/tmp/shots_g/walk_9_{nr}_390.png', full_page=True)
    b.close()
print('Fehler:', errs or 'keine')
