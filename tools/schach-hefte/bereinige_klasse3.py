#!/usr/bin/env python3
"""Entfernt aus klasse3_daten.json jede Aufgabe, die das Prüfskript nicht bestätigt."""
import json, os, sys
import pruefe_klasse3 as P
H = os.path.dirname(os.path.abspath(__file__))
path = os.path.join(H, 'klasse3_daten.json')
D = json.load(open(path))
eng = P.open_engine()
kpk = P.KPK()
removed = 0
for key in list(D):
    keep = []
    for e in D[key]:
        P.ERR.clear()
        P.run_checks({key: [e]}, kpk, eng)
        if P.ERR:
            removed += 1
            print('entfernt', P.ERR[0])
        else:
            keep.append(e)
    D[key] = keep
    if len(keep) < 6:
        print('WARNUNG: wenig Aufgaben in', key, len(keep))
json.dump(D, open(path, 'w'), ensure_ascii=False, separators=(',', ':'))
print('entfernt:', removed)
if eng:
    eng.quit()
