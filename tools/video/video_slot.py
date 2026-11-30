"""Fügt in Mathe-5/6- und Geschichte-Module eine Einstiegsvideo-Kachel ein (Zwei-Klick-Lösung).
Aufruf: python3 video_slot.py auswahl.txt kandidaten.json
auswahl.txt: Zeilen wie m5-001=VIDEOID, g7-005=VIDEOID oder ...=- (kein Video, entfernt eine vorhandene Kachel)."""
import json, re, sys, os, html
SITE = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site'))
sel = dict(l.strip().split('=', 1) for l in open(sys.argv[1]) if re.match(r'^[mg]\d-\d{3}=', l.strip()))
K = json.load(open(sys.argv[2]))
info = {c['id']: c for v in K.values() for c in v['cands']}
ANCHORS = [r'(<section[^>]*id="mission"[^>]*>\s*<h2>[^<]*</h2>)', r'(<h2>Einstieg: Das lernst du hier</h2>)', r'(<h2>Deine Leitfrage</h2>)', r'(<h2>Was lernst du[^<]*</h2>)']
BLOCK = '''<!--eb-video--><div class="eb-video" data-src="https://www.youtube-nocookie.com/embed/{vid}" data-title="{t}" style="position:relative;aspect-ratio:16/9;max-width:720px;margin:12px 0 18px;border-radius:14px;overflow:hidden;background:#1f2f3a"><button type="button" style="position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;font:inherit;text-align:center"><span aria-hidden="true" style="font-size:52px;line-height:1">&#9654;</span><b style="font-size:1.15em">Erklärvideo ansehen</b><span style="font-size:.9em">{t}{ch}</span><span style="font-size:.8em;opacity:.85">Erst beim Abspielen wird eine Verbindung zu YouTube aufgebaut.</span></button></div><script>(function(){{var d=document.currentScript.previousElementSibling,b=d.querySelector('button');b.addEventListener('click',function(){{var f=document.createElement('iframe');f.src=d.dataset.src+'?autoplay=1&rel=0';f.title=d.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';d.replaceChild(f,b)}})}})()</script><!--/eb-video-->'''
done = rem = 0
for k, vid in sorted(sel.items()):
    fach = 'mathe' if k[0] == 'm' else 'geschichte'
    jg, nr = k[1], k[3:]
    f = os.path.join(SITE, fach, 'klasse-' + jg, nr, 'index.html')
    s = open(f, encoding='utf-8').read()
    s, n0 = re.subn(r'<!--eb-video-->.*?<!--/eb-video-->', '', s, flags=re.S)
    if vid and vid != '-':
        c = info.get(vid, {'t': 'Erklärvideo', 'ch': ''})
        t = html.escape(c['t'].split(' | ')[0].split(' – ')[0].strip()[:90])
        ch = (' · ' + html.escape(c['ch'])) if c.get('ch') else ''
        for a in ANCHORS:
            s, n = re.subn(a, lambda m: m.group(1) + BLOCK.format(vid=html.escape(vid), t=t, ch=ch), s, count=1)
            if n: break
        assert n == 1, ('kein Einstieg gefunden', k)
        done += 1
    elif n0: rem += 1
    open(f, 'w', encoding='utf-8').write(s)
print(done, 'Videos eingebaut,', rem, 'entfernt')
