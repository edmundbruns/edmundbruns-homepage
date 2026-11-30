#!/usr/bin/env python3
"""Baut site/schach/einsteiger/arbeitsheft-klasse-3/index.html aus der Vorlage Klasse 2,
dem Inhalt klasse3_inhalt.js und den geprüften Daten klasse3_daten.json."""
import os, json
H = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(H, '..', '..', 'site', 'schach', 'einsteiger')
k2 = open(os.path.join(SITE, 'arbeitsheft-klasse-2', 'index.html'), encoding='utf-8').read().split('\n')
data = json.load(open(os.path.join(H, 'klasse3_daten.json'), encoding='utf-8'))
inhalt = open(os.path.join(H, 'klasse3_inhalt.js'), encoding='utf-8').read()
L = lambda a, b: k2[a - 1:b]          # 1-basierte Zeilen, inklusive
head = '\n'.join(L(1, 208))
DESC = 'Interaktives Schach-Arbeitsheft für Klasse 3: Taktik (Gabel, Spieß, Abzug, Fesselung), Mattführung, Endspiel mit Opposition und Quadratregel, Eröffnung. 22 Arbeitsblätter in drei Stufen mit anklickbarem Schachbrett, Vorlesefunktion und A4-Druck.'
import re
head = re.sub(r'content="Interaktives Schach-Arbeitsheft für Klasse 2[^"]*"', 'content="%s"' % DESC, head)
head = head.replace('arbeitsheft-klasse-2/', 'arbeitsheft-klasse-3/').replace('Schach Klasse 2 · Arbeitsheft', 'Schach Klasse 3 · Arbeitsheft')
head = head.replace('🎈 Schach Klasse 2 · Mein Arbeitsheft', '🚀 Schach Klasse 3 · Mein Arbeitsheft')
head = head.replace('Sonderregeln · Notation · Taktik · Mattbilder · Eröffnung · 20 Blätter in 3 Stufen', 'Taktik · Mattführung · Endspiel · Eröffnung · Planen · 22 Blätter in 3 Stufen')
head = head.replace('Schach für Klasse 2, aufbauend auf Klasse 1. Bei jedem Laden entstehen neue Aufgaben. Alle Eröffnungszüge sind mit python-chess geprüft.',
                    'Schach für Klasse 3, aufbauend auf Klasse 1 und 2. Bei jedem Laden werden neue Aufgaben aus geprüften Sammlungen gemischt. Alle Stellungen und Lösungen sind mit python-chess (und Stockfish) maschinell geprüft.')
for x in ('Klasse 2', 'klasse-2'):
    assert x not in head, x
head = head.replace('</style>', '.tiles>*{min-width:0}.tile{hyphens:auto;overflow-wrap:anywhere}</style>', 1)
core = '\n'.join(L(293, 354))
tail = '\n'.join(L(511, len(k2))).replace('Schach Klasse 2 · Blatt', 'Schach Klasse 3 · Blatt')
assert 'Klasse 2' not in tail
out = head + '\n\n' + core + '\nconst S3D=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n' + inhalt + '\n' + tail
d = os.path.join(SITE, 'arbeitsheft-klasse-3')
os.makedirs(d, exist_ok=True)
open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(out)
print('geschrieben', len(out), 'Zeichen')
