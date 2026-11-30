"""Baut Einstiegsvideos in die SOL-Mathe-Module 7-9 ein.
Aufruf: python3 video_einbauen.py auswahl.txt kandidaten.json
auswahl.txt: Zeilen wie 7-001=VIDEOID oder 7-001=- (kein Video)."""
import json, re, sys, os, subprocess
H = os.path.dirname(os.path.abspath(__file__))
DIRS = {'7': 'modules7', '8': 'modules', '9': 'modules9'}
sel = dict(l.strip().split('=', 1) for l in open(sys.argv[1]) if re.match(r'^\d-\d{3}=', l.strip()))
K = json.load(open(sys.argv[2]))
info = {c['id']: c for v in K.values() for c in v['cands']}
done = 0
for k, vid in sorted(sel.items()):
    jg, nr = k.split('-'); f = os.path.join(H, DIRS[jg], nr + '.js'); s = open(f, encoding='utf-8').read()
    s = re.sub(r"einstieg: \{ video: \{[^}]*\}, html:", "einstieg: { html:", s)  # alte Angabe entfernen
    if vid and vid != '-':
        c = info.get(vid, {'t': 'Erklärvideo', 'ch': ''})
        t = c['t'].split(' | ')[0].split(' – ')[0].strip()
        t = t.replace('\\', '').replace("'", "’")[:90]
        ch = c.get('ch', '').replace("'", "’")
        s, n = re.subn(r"einstieg: \{ html:", "einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/%s', title: '%s', ch: '%s' }, html:" % (vid, t, ch), s, count=1)
        assert n == 1, k
        done += 1
    open(f, 'w', encoding='utf-8').write(s)
    subprocess.run(['python3', os.path.join(H, 'build.py'), nr], env=dict(os.environ, JG=jg), check=True, capture_output=True)
print(done, 'Videos eingebaut,', len(sel), 'Module neu gebaut')
