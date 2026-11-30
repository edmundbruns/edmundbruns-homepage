"""Baut site/schach/einsteiger/arbeitsheft-klasse-4/index.html aus den Vorlagenteilen (k4src) und den Pools (k4pools)."""
import json, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import chess
from pruefe_klasse4 import german_san, search, material, DEFAULT_HTML, CHECKS, Fehler

H = os.path.dirname(os.path.abspath(__file__))
SRC, POOLS = os.path.join(H, 'k4src'), os.path.join(H, 'k4pools')
random.seed(2027)
rd = lambda n: open(os.path.join(SRC, n), encoding='utf-8').read()
def pool(n):
    p = os.path.join(POOLS, n + '.json')
    return json.load(open(p)) if os.path.exists(p) else []

CAP = 45
data = {}
def put(name, lst, cap=CAP):
    lst = list(lst)
    random.shuffle(lst)
    out, drop = [], 0
    for e in lst:
        if len(out) >= cap:
            break
        try:
            CHECKS[e['c']](e); out.append(e)
        except Fehler:
            drop += 1
    if drop:
        print('  verworfen', name, drop)
    data[name] = out

for n in ['sicher', 'droht', 'mattdroh', 'ueber', 'abl1', 'hin1', 'grund', 'zw_schach', 'zw_zurueck', 'perp', 'perpyn',
          'bs_doppel', 'bs_iso', 'bs_inseln', 'lf_eins', 'lf_zwei', 'lf_paar', 'vp_yn', 'vp_feld', 'vp_springer', 'ol_offen',
          'ol_turm', 'ol_zahl', 'tf_eigen', 'tf_gegner', 'tf_yn', 'dq_wdl', 'dq_zug', 'er', 'sw_iso', 'sw_plan', 'sw_check',
          'no_schlag', 'no_schach', 'no_matt', 'no_mehrdeutig', 'no_umwandlung', 'no_rochade']:
    put(n, pool(n))
data['lf_eins'] = [e for e in data['lf_eins'] if e.get('mehr')]
put('kombi', pool('kombi') + pool('kombi_schach') + pool('kombi_opfer'), 60)
put('m2all', pool('matt2') + pool('grund'), 140)

# Partie-Fragen
PN = {'wq': 'die weiße Dame', 'bq': 'die schwarze Dame', 'wk': 'der weiße König', 'bk': 'der schwarze König'}
paq = []
for g in pool('pa'):
    b = chess.Board(); moves = g['m'].split(); boards = [b.copy()]
    for s in moves:
        b.push_san(s); boards.append(b.copy())
    base = dict(c='paq', n=g['n'], m=g['m'], de=g['de'])
    if b.is_checkmate():
        paq.append(dict(base, k='matt', ans=g['de'][-1]))
    for p in ['wq', 'bq', 'wk', 'bk']:
        t = chess.PIECE_SYMBOLS.index(p[1])
        sq = list(b.pieces(t, p[0] == 'w'))
        if len(sq) == 1:
            paq.append(dict(base, k='feld', p=p, pn=PN[p], ans=chess.square_name(sq[0])))
    if g['n'] != 'Narrenmatt':
        i = g['fehler']
        side = i % 2
        cands = [j for j in range(side, i - 1, 2) if j < 6]
        oj = [i] + random.sample(cands, 2)
        paq.append(dict(base, k='fehler', ply=i, ans=g['de'][i], oj=oj, opts=[g['de'][j] for j in oj]))
put('paq', paq, 60)

head = rd('t_head.html')
desc = 'Interaktives Schach-Arbeitsheft für Klasse 4: Taktik mit Überlastung, Ablenkung, Hinlenkung und Opfer, Strategie, Endspiel, Eröffnungen und Turnierregeln. 22 Arbeitsblätter in drei Stufen mit anklickbarem Schachbrett, Vorlesefunktion und A4-Druck.'
import re
head = re.sub(r'content="Interaktives Schach-Arbeitsheft für Klasse 2[^"]*"', 'content="' + desc + '"', head)
head = head.replace('arbeitsheft-klasse-2', 'arbeitsheft-klasse-4').replace('Schach Klasse 2 · Arbeitsheft', 'Schach Klasse 4 · Arbeitsheft')
head = head.replace('🎈 Schach Klasse 2 · Mein Arbeitsheft', '🏆 Schach Klasse 4 · Mein Arbeitsheft')
head = re.sub(r'<div class="sub">.*?</div>', '<div class="sub">Taktik · Strategie · Endspiel · Eröffnung und Turnier · Prüfung · 22 Blätter in 3 Stufen · Tippe auf eine Aufgabe, dann wird sie vorgelesen.</div>', head, flags=re.S)
head = head.replace('Schach für Klasse 2, aufbauend auf Klasse 1. Bei jedem Laden entstehen neue Aufgaben. Alle Eröffnungszüge sind mit python-chess geprüft.',
                    'Schach für Klasse 4, aufbauend auf Klasse 3. Bei jedem Neu-Mischen kommen andere Stellungen aus einem geprüften Vorrat. Alle Stellungen und Lösungen sind maschinell mit python-chess geprüft, die Endspiele mit der Lichess-Endspieldatenbank.')
assert 'Klasse 2' not in head, [l for l in head.split('\n') if 'Klasse 2' in l]
js = rd('t_helpers.js') + '\n' + rd('t_core.js') + '\n' + rd('k4.js').replace('/*K4DATA*/{}/*K4END*/', '/*K4DATA*/' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '/*K4END*/') + '\n' + rd('t_tail.js').replace('Schach Klasse 2 ·', 'Schach Klasse 4 ·')
html = head + js
os.makedirs(os.path.dirname(DEFAULT_HTML), exist_ok=True)
open(DEFAULT_HTML, 'w', encoding='utf-8').write(html)
print('geschrieben', DEFAULT_HTML, len(html), {k: len(v) for k, v in data.items()})
