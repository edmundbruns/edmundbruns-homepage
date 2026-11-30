"""Browsertest Schach Klasse 4: Konsolenfehler, Generatoren (viele Durchläufe), Bildschirmfotos, PDF."""
import sys, os
from playwright.sync_api import sync_playwright
F = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'schach', 'einsteiger', 'arbeitsheft-klasse-4', 'index.html'))
OUT = '/tmp/k4shots'
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    br = p.chromium.launch()
    pg = br.new_page(viewport={'width': 1280, 'height': 900})
    errs = []
    pg.on('pageerror', lambda e: errs.append('pageerror ' + str(e)))
    pg.on('console', lambda m: errs.append('console ' + m.text) if m.type == 'error' else None)
    pg.goto('file://' + F)
    res = pg.evaluate("""()=>{const out=[];T.forEach(t=>{[1,2,3].forEach(L=>{let mn=99,mx=0,bad=0;for(let k=0;k<40;k++){const d=t.g(L),it=Array.isArray(d)?d:d.items;mn=Math.min(mn,it.length);mx=Math.max(mx,it.length);
      it.forEach(x=>{const n=(x.q.match(/[@§¤]/g)||[]).length;if(n!==x.a.length||x.a.some(a=>a===undefined||a===null||String(a)===''))bad++;if(x.o)x.o.forEach((o,j)=>{if(o&&!o.includes(String(x.a[j])))bad++})})}
      out.push(`${T.indexOf(t)+1} ${t.id} L${L}: ${mn}-${mx} Aufgaben${bad?' FEHLER '+bad:''}`)})});return out}""")
    print('\n'.join(res))
    # alle Blätter durchklicken
    for L in (1, 2, 3):
        pg.evaluate(f"()=>{{T.forEach(t=>LV[t.id]={L});DONE.clear();T.forEach(t=>show(t.id,false))}}")
    pg.evaluate("()=>{T.forEach(t=>LV[t.id]=2);DONE.clear();show(T[0].id,false)}")
    for i, sid in enumerate(['sicherheit', 'ueberlastung', 'zwischenzug', 'dauerschach', 'laeufer', 'plan', 'damebauer', 'partie', 'abschluss']):
        pg.evaluate(f"()=>show('{sid}',false)")
        pg.screenshot(path=f'{OUT}/d_{sid}.png', full_page=True)
    # Lösungen zeigen und prüfen
    pg.evaluate("()=>{show('ueberlastung',false);document.querySelector('#solBtn').click()}")
    pg.screenshot(path=f'{OUT}/d_loesung.png', full_page=True)
    m = br.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    m.on('pageerror', lambda e: errs.append('mobil ' + str(e)))
    m.goto('file://' + F + '#kombination')
    m.screenshot(path=f'{OUT}/m_kombination.png', full_page=True)
    m.goto('file://' + F + '#turnierregeln')
    m.screenshot(path=f'{OUT}/m_regeln.png', full_page=True)
    # Druck: ganzes Heft
    pg.evaluate("()=>{document.querySelector('#solBtn').click();renderAll();document.body.classList.add('printall')}")
    pg.emulate_media(media='print')
    pg.pdf(path=f'{OUT}/heft.pdf', format='A4', print_background=True, prefer_css_page_size=True)
    pg.emulate_media(media='screen')
    pg.evaluate("()=>{document.body.classList.remove('printall');const tp=T.find(t=>t.id==='grundreihe');document.querySelector('#printbox').innerHTML=[1,2,3].map(l=>`<section class=\"sheet\" style=\"--c:${B[tp.b].c}\">${paperHTML(tp,l,false)}</section>`).join('');document.body.classList.add('p3')}")
    pg.emulate_media(media='print')
    pg.pdf(path=f'{OUT}/drei_stufen.pdf', format='A4', print_background=True, prefer_css_page_size=True)
    print('Fehler:', errs or 'keine')
    br.close()
