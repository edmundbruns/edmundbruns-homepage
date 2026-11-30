#!/usr/bin/env python3
"""Browsertest Klasse 3: alle Blätter x Stufen mehrfach erzeugen, Konsolenfehler, Antworten prüfen, Bildschirmfotos, PDF."""
import sys, subprocess, time, os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'site'))
OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/k3build/shots'
os.makedirs(OUT, exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8801', '-d', ROOT], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
URL = 'http://localhost:8801/schach/einsteiger/arbeitsheft-klasse-3/index.html'
errs = []
try:
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page(viewport={'width': 1280, 'height': 900})
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL)
        res = pg.evaluate('''()=>{const out=[];for(const t of T)for(const L of [1,2,3])for(let k=0;k<25;k++){let d;try{d=t.g(L)}catch(e){out.push(t.id+L+': '+e.message);break}
          const it=Array.isArray(d)?d:d.items;
          if(it.length<4||it.length>6)out.push(t.id+L+' Anzahl '+it.length);
          it.forEach((x,j)=>{const n=(x.q.match(/[@§¤]/g)||[]).length;if(n!==x.a.length)out.push(t.id+L+' Item '+j+' Lücken '+n+'/'+x.a.length);
            x.a.forEach((a,q)=>{if(a===undefined||a===null||String(a)==='')out.push(t.id+L+' leere Antwort');const o=x.o&&x.o[q];if(o&&!o.includes(a))out.push(t.id+L+' Antwort nicht in Optionen: '+a);if(o&&new Set(o).size!==o.length)out.push(t.id+L+' doppelte Optionen')});
            if(/ – /.test(x.q+(x.s||'')))out.push(t.id+' Gedankenstrich')});}
          return {n:T.length,out:[...new Set(out)].slice(0,60)}}''')
        print('Blätter:', res['n'])
        for o in res['out']:
            print('  PROBLEM', o)
        # Prüfen-Knopf: Lösungen eintragen und prüfen
        bad = pg.evaluate('''()=>{const bad=[];for(const t of T)for(const L of [1,2,3]){LV[t.id]=L;try{renderSheet(t);show(t.id)}catch(e){bad.push(t.id+L+' FEHLER '+e.message);continue}const el=document.querySelector('#s-'+t.id);
          el.querySelectorAll('.a').forEach(x=>{const a=x.dataset.a;if(x.classList.contains('bw')){x.dataset.v=x.dataset.mode==='one'?a.split('|')[0]:a}else if(x.tagName==='SELECT'){x.value=a.split('|')[0]}else x.value=a.split('|')[0]});
          check(el);const fb=el.querySelector('.fb').textContent;if(!/Alles richtig/.test(fb))bad.push(t.id+L+': '+fb)}return bad}''')
        for b in bad:
            print('  PRUEFEN', b)
        pg.evaluate("()=>{T.forEach(t=>LV[t.id]=2);DONE.clear()}")
        for sid in ('springergabel', 'quadrat', 'partie', 'italienisch'):
            pg.evaluate(f"()=>{{try{{renderSheet(T.find(t=>t.id==='{sid}'));show('{sid}')}}catch(e){{}}}}")
            pg.screenshot(path=f'{OUT}/d_{sid}.png', full_page=True)
        pg.set_viewport_size({'width': 390, 'height': 844})
        pg.evaluate("()=>show('matt2')")
        pg.screenshot(path=f'{OUT}/m_matt2.png', full_page=True)
        pg.set_viewport_size({'width': 1280, 'height': 900})
        pg.evaluate("()=>{renderAll();document.body.classList.add('printall')}")
        pg.emulate_media(media='print')
        pg.pdf(path=f'{OUT}/heft.pdf', format='A4', print_background=True)
        br.close()
finally:
    srv.terminate()
print('Konsolenfehler:', len(errs))
for e in errs[:20]:
    print('  ', e)
