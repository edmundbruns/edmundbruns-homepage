"""Statische und schnell erzeugte Pools für Schach Klasse 4 (Strategie, Endspiel, Eröffnung, Notation, Partien).
Aufruf: python3 baue_klasse4_statisch.py   (schreibt k4pools/*.json)"""
import sys, os, random, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pruefe_klasse4 import *
from pruefe_klasse4 import struct_info, outposts, passed_pawns, file_status, bishop_info
import chess

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'k4pools')
P = chess.Piece
W, B = chess.WHITE, chess.BLACK
random.seed(4444)

def save(name, lst, n=None):
    seen, out = set(), []
    for e in lst:
        k = json.dumps(e, sort_keys=True)
        if k not in seen:
            seen.add(k); out.append(e)
    if n:
        out = out[:n]
    json.dump(out, open(f'{OUT}/{name}.json', 'w'))
    print(name, len(out))

def kings(b):
    for _ in range(200):
        wk = chess.square(random.randrange(8), random.choice([0, 0, 1]))
        bk = chess.square(random.randrange(8), random.choice([7, 7, 6]))
        if b.piece_at(wk) or b.piece_at(bk) or chess.square_distance(wk, bk) < 2:
            continue
        b.set_piece_at(wk, P(chess.KING, W)); b.set_piece_at(bk, P(chess.KING, B))
        return True
    return False

def valid(b):
    b.turn = W; b.castling_rights = 0
    return b.is_valid() and not b.is_check() and not b.is_game_over()

def pawn_board(nw, nb, rams=0.5, wr=(1, 4), br=(3, 6)):
    b = chess.Board(None)
    files = list(range(8))
    for _ in range(nw):
        for _ in range(50):
            f = random.choice(files); r = random.randint(*wr)
            s = chess.square(f, r)
            if not b.piece_at(s):
                b.set_piece_at(s, P(chess.PAWN, W))
                if random.random() < rams and r + 1 <= 6 and not b.piece_at(chess.square(f, r + 1)) and nb > 0:
                    b.set_piece_at(chess.square(f, r + 1), P(chess.PAWN, B)); nb -= 1
                break
    for _ in range(nb):
        for _ in range(50):
            s = chess.square(random.randrange(8), random.randint(*br))
            if not b.piece_at(s):
                b.set_piece_at(s, P(chess.PAWN, B)); break
    return b

def F(b):
    return b.fen()

# ---------------------------------------------------------------- Bauernstruktur
def bauern():
    dop, iso, ins = [], [], []
    for _ in range(20000):
        b = pawn_board(random.randint(5, 8), random.randint(5, 8), rams=.3)
        if not kings(b) or not valid(b):
            continue
        si = struct_info(b)
        w = si[W]
        if 1 <= len(w['doppel_files']) <= 2 and len(dop) < 40:
            dop.append(dict(c='bs', k='doppel', f=F(b), a=' '.join(sorted(w['doppel'])) ))
        if 1 <= len(w['iso']) <= 2 and len(iso) < 40:
            iso.append(dict(c='bs', k='iso', f=F(b), a=' '.join(sorted(w['iso']))))
        if len(ins) < 40 and w['inseln'] != si[B]['inseln']:
            ins.append(dict(c='bs', k='inseln', f=F(b), w=w['inseln'], b=si[B]['inseln']))
    save('bs_doppel', dop); save('bs_iso', iso); save('bs_inseln', ins)

# ---------------------------------------------------------------- Läufer
def color_sqs(light):
    return [s for s in chess.SQUARES if ((chess.square_file(s) + chess.square_rank(s)) % 2 == 1) == light]

def laeufer():
    l1, l2, l3 = [], [], []
    for _ in range(60000):
        b = chess.Board(None)
        light = random.random() < .5
        bad = random.random() < .5
        on = color_sqs(light if bad else not light)
        off = color_sqs(not light if bad else light)
        n = random.randint(5, 6)
        cnt = 0
        for i in range(n):
            pool = on if i < n - 1 else (on if random.random() < .6 else off)
            for _ in range(40):
                s = random.choice(pool)
                r = chess.square_rank(s)
                if 2 <= r <= 4 and not b.piece_at(s):
                    b.set_piece_at(s, P(chess.PAWN, W))
                    up = s + 8
                    if random.random() < .7 and not b.piece_at(up):
                        b.set_piece_at(up, P(chess.PAWN, B))
                    break
        # weißer Läufer
        bs_ = [s for s in color_sqs(light) if not b.piece_at(s) and chess.square_rank(s) <= 3]
        if not bs_:
            continue
        b.set_piece_at(random.choice(bs_), P(chess.BISHOP, W))
        mode = random.choice([1, 2, 3])
        if mode == 2:
            # schwarzer Läufer auf der anderen Farbe als die Mehrheit der schwarzen Bauern / Gegenteil
            bl = random.random() < .5
            cand = [s for s in color_sqs(bl) if not b.piece_at(s) and chess.square_rank(s) >= 5]
            if not cand:
                continue
            b.set_piece_at(random.choice(cand), P(chess.BISHOP, B))
        if mode == 3:
            cand = [s for s in color_sqs(not light) if not b.piece_at(s) and chess.square_rank(s) <= 3]
            if not cand:
                continue
            b.set_piece_at(random.choice(cand), P(chess.BISHOP, W))
        if not kings(b) or not valid(b):
            continue
        info = bishop_info(b)
        if mode == 1 and len(info[W]) == 1:
            bi = info[W][0]
            if bi['urteil'] and len(l1) < 40:
                l1.append(dict(c='lf', k='eins', f=F(b), l=bi['sq'], farbe=bi['farbe'], mehr=bi['mehrheit'], ans=bi['urteil'], a=' '.join(sorted(bi['gleich']))))
        if mode == 2 and len(info[W]) == 1 and len(info[B]) == 1:
            u1, u2 = info[W][0]['urteil'], info[B][0]['urteil']
            if u1 and u2 and u1 != u2 and len(l2) < 40:
                l2.append(dict(c='lf', k='zwei', f=F(b), ans='der weiße' if u1 == 'schlecht' else 'der schwarze'))
        if mode == 3 and len(info[W]) == 2:
            u = [x for x in info[W] if x['urteil'] == 'schlecht']
            g = [x for x in info[W] if x['urteil'] == 'gut']
            if len(u) == 1 and len(g) == 1 and len(l3) < 40:
                l3.append(dict(c='lf', k='paar', f=F(b), a=u[0]['sq']))
    save('lf_eins', l1); save('lf_zwei', l2); save('lf_paar', l3)

# ---------------------------------------------------------------- Vorposten
def vorposten():
    yn, cl, sp = [], [], []
    for _ in range(80000):
        b = pawn_board(random.randint(4, 7), random.randint(4, 7), rams=.4, wr=(1, 4), br=(3, 6))
        k = random.random() < .8
        if k:
            cand = [s for s in chess.SQUARES if not b.piece_at(s) and chess.square_rank(s) <= 3]
            b.set_piece_at(random.choice(cand), P(chess.KNIGHT, W))
        if random.random() < .5:
            cand = [s for s in chess.SQUARES if not b.piece_at(s) and chess.square_rank(s) >= 5]
            b.set_piece_at(random.choice(cand), P(random.choice([chess.KNIGHT, chess.BISHOP]), B))
        if not kings(b) or not valid(b):
            continue
        op = outposts(b)
        cands = [s for s in chess.SQUARES if chess.square_rank(s) in (4, 5) and not b.piece_at(s)]
        if len(yn) < 50 and cands:
            want = len(yn) % 2 == 0
            if want and op:
                s = random.choice(op); yn.append(dict(c='vp', k='yn', f=F(b), s=sqn(s), ans='ja'))
            elif not want:
                # knapp daneben: von eigenem Bauern gedeckt, aber angreifbar
                near = [s for s in cands if s not in op and b.attackers(W, s) & b.pieces(chess.PAWN, W)]
                if near:
                    s = random.choice(near); yn.append(dict(c='vp', k='yn', f=F(b), s=sqn(s), ans='nein'))
        if len(op) == 1 and len(cl) < 40:
            cl.append(dict(c='vp', k='feld', f=F(b), a=sqn(op[0])))
        n = list(b.pieces(chess.KNIGHT, W))
        if len(n) == 1 and len(sp) < 40:
            t = [m.to_square for m in b.legal_moves if m.from_square == n[0] and m.to_square in op and not b.attackers(B, m.to_square)]
            if len(t) == 1:
                sp.append(dict(c='vp', k='springer', f=F(b), n=sqn(n[0]), a=sqn(t[0])))
    save('vp_yn', yn); save('vp_feld', cl); save('vp_springer', sp)

# ---------------------------------------------------------------- Offene Linien
def linien():
    of, tu, za = [], [], []
    for _ in range(60000):
        b = chess.Board(None)
        files = list(range(8)); random.shuffle(files)
        nopen = random.choice([1, 1, 2])
        opn, half = files[:nopen], files[nopen:nopen + random.randint(0, 2)]
        for f in range(8):
            if f in opn:
                continue
            if f not in half:
                b.set_piece_at(chess.square(f, random.choice([1, 1, 2, 3])), P(chess.PAWN, W))
            r = random.choice([6, 6, 5, 4])
            if not b.piece_at(chess.square(f, r)):
                b.set_piece_at(chess.square(f, r), P(chess.PAWN, B))
        nr = random.choice([1, 2])
        for _ in range(nr):
            cand = [s for s in chess.SQUARES if chess.square_rank(s) == 0 and not b.piece_at(s) and chess.square_file(s) not in opn]
            b.set_piece_at(random.choice(cand), P(chess.ROOK, W))
        cand = [s for s in chess.SQUARES if chess.square_rank(s) == 7 and not b.piece_at(s)]
        b.set_piece_at(random.choice(cand), P(chess.ROOK, B))
        if not kings(b) or not valid(b):
            continue
        st = file_status(b)
        o = [f for f in range(8) if st[f] == 'offen']
        h = [f for f in range(8) if st[f] == 'halboffen']
        if len(o) == 1 and len(of) < 40:
            of.append(dict(c='ol', k='offen', f=F(b), ans='abcdefgh'[o[0]]))
        if len(o) >= 1 and nr == 1 and len(tu) < 40:
            r_ = list(b.pieces(chess.ROOK, W))[0]
            t = [m.to_square for m in b.legal_moves if m.from_square == r_ and chess.square_file(m.to_square) in o and not b.attackers(B, m.to_square)]
            if t:
                tu.append(dict(c='ol', k='turm', f=F(b), r=sqn(r_), a='|'.join(sorted(sqn(x) for x in t))))
        if len(za) < 40:
            za.append(dict(c='ol', k='zahl', f=F(b), o=len(o), h=len(h)))
    save('ol_offen', of); save('ol_turm', tu); save('ol_zahl', za)

# ---------------------------------------------------------------- Turm hinter dem Freibauern
def freibauer():
    own, opp, yn = [], [], []
    for _ in range(80000):
        b = chess.Board(None)
        col = random.choice([W, B])
        f = random.randrange(8)
        r = random.randint(3, 5) if col == W else random.randint(2, 4)
        b.set_piece_at(chess.square(f, r), P(chess.PAWN, col))
        for _ in range(random.randint(1, 3)):
            s = chess.square(random.randrange(8), random.randint(1, 3)); b.set_piece_at(s, P(chess.PAWN, W)) if not b.piece_at(s) else None
            s = chess.square(random.randrange(8), random.randint(4, 6)); b.set_piece_at(s, P(chess.PAWN, B)) if not b.piece_at(s) else None
        for c in (W, B):
            for _ in range(30):
                s = random.choice(chess.SQUARES)
                if not b.piece_at(s):
                    b.set_piece_at(s, P(chess.ROOK, c)); break
        if not kings(b) or not valid(b):
            continue
        pp = passed_pawns(b)
        if len(pp[W]) + len(pp[B]) != 1:
            continue
        pc = W if pp[W] else B
        ps = (pp[W] or pp[B])[0]
        wr = list(b.pieces(chess.ROOK, W))
        if len(wr) != 1:
            continue
        wr = wr[0]
        def behind(s):
            if chess.square_file(s) != chess.square_file(ps):
                return False
            if pc == W and chess.square_rank(s) >= chess.square_rank(ps):
                return False
            if pc == B and chess.square_rank(s) <= chess.square_rank(ps):
                return False
            between = chess.SquareSet(chess.between(s, ps))
            return not any(b.piece_at(x) for x in between)
        if behind(wr):
            if len(yn) < 50 and len([x for x in yn if x['ans'] == 'ja']) < 25:
                yn.append(dict(c='tf', k='yn', f=F(b), p=sqn(ps), ans='ja'))
            continue
        t = [m.to_square for m in b.legal_moves if m.from_square == wr and behind(m.to_square) and not b.attackers(B, m.to_square)]
        if len(yn) < 50 and len([x for x in yn if x['ans'] == 'nein']) < 25:
            yn.append(dict(c='tf', k='yn', f=F(b), p=sqn(ps), ans='nein'))
        if t:
            e = dict(c='tf', k='zug', f=F(b), p=sqn(ps), a='|'.join(sorted(sqn(x) for x in t)))
            if pc == W and len(own) < 40:
                own.append(e)
            if pc == B and len(opp) < 40:
                opp.append(e)
    save('tf_eigen', own); save('tf_gegner', opp); save('tf_yn', yn)

# ---------------------------------------------------------------- Dame gegen Bauer (Tablebase)
def dame_bauer():
    wdl, zug, zug2 = [], [], []
    tries = 0
    while (len(wdl) < 30 or len(zug) < 24 or len(zug2) < 24) and tries < 500:
        tries += 1
        b = chess.Board(None)
        f = random.randrange(8)
        b.set_piece_at(chess.square(f, 1), P(chess.PAWN, B))
        bks = [s for s in chess.SQUARES if chess.square_distance(s, chess.square(f, 1)) == 1 and chess.square_rank(s) <= 2]
        b.set_piece_at(random.choice(bks), P(chess.KING, B))
        for t, c in ((chess.QUEEN, W), (chess.KING, W)):
            for _ in range(50):
                s = random.choice(chess.SQUARES)
                if not b.piece_at(s) and (t != chess.KING or chess.square_distance(s, b.king(B)) >= 4):
                    b.set_piece_at(s, P(t, c)); break
        if not valid(b):
            continue
        d = tb(b.fen())
        cat = d['category']
        fname = 'abcdefgh'[f]
        art = 'Turmbauer' if f in (0, 7) else 'Läuferbauer' if f in (2, 5) else 'Springerbauer' if f in (1, 6) else 'Mittelbauer'
        if cat in ('win', 'draw') and len(wdl) < 30:
            nwin = len([x for x in wdl if x['ans'] == 'Weiß gewinnt'])
            if (cat == 'win' and nwin < 15) or (cat == 'draw' and len(wdl) - nwin < 15):
                wdl.append(dict(c='dq', k='wdl', f=b.fen(), ans='Weiß gewinnt' if cat == 'win' else 'Remis', art=art))
        if cat == 'win':
            wins = [chess.Move.from_uci(m['uci']) for m in d['moves'] if m['category'] == 'loss']
            if wins and len(set(m.to_square for m in wins)) <= 2:
                ks = set(wins)
                if all(m in ks for m in b.legal_moves if m.to_square in set(x.to_square for x in wins)):
                    e = dict(c='dq', k='zug', f=b.fen(), a='|'.join(sorted(set(sqn(m.to_square) for m in wins))))
                    if all(b.piece_at(m.from_square).piece_type == chess.QUEEN for m in wins):
                        if len(zug) < 24: zug.append(e)
                    elif len(zug2) < 24:
                        zug2.append(e)
    save('dq_wdl', wdl); save('dq_zug', zug); save('dq_zug2', zug2)

# ---------------------------------------------------------------- Eröffnungen
EROEFF = [
    ('Spanische Partie', 'e4 e5 Nf3 Nc6 Bb5'), ('Schottische Partie', 'e4 e5 Nf3 Nc6 d4'),
    ('Italienische Partie', 'e4 e5 Nf3 Nc6 Bc4'), ('Russische Partie', 'e4 e5 Nf3 Nf6'),
    ('Königsgambit', 'e4 e5 f4'), ('Vierspringerspiel', 'e4 e5 Nf3 Nc6 Nc3 Nf6'),
    ('Damengambit', 'd4 d5 c4'), ('Angenommenes Damengambit', 'd4 d5 c4 dxc4'),
    ('Abgelehntes Damengambit', 'd4 d5 c4 e6'), ('Slawische Verteidigung', 'd4 d5 c4 c6'),
]
def eroeffnungen():
    out = []
    for name, mv in EROEFF:
        b = chess.Board()
        de = []
        for s in mv.split():
            m = b.parse_san(s); de.append(german_san(b, m)); b.push(m)
        out.append(dict(c='er', n=name, m=mv, de=de, f=b.fen()))
    save('er', out)

# ---------------------------------------------------------------- Notation
def notation():
    import importlib
    kinds = {'schlag': [], 'schach': [], 'matt': [], 'mehrdeutig': [], 'umwandlung': [], 'rochade': []}
    for _ in range(40000):
        b = chess.Board(None)
        k = random.choice(list(kinds))
        if len(kinds[k]) >= 30:
            continue
        ws = [chess.KING] + random.sample([chess.QUEEN, chess.ROOK, chess.ROOK, chess.BISHOP, chess.KNIGHT, chess.KNIGHT], 3) + [chess.PAWN] * 2
        bs = [chess.KING] + random.sample([chess.QUEEN, chess.ROOK, chess.BISHOP, chess.KNIGHT], 2) + [chess.PAWN] * 2
        if k == 'umwandlung':
            f = random.randrange(8); b.set_piece_at(chess.square(f, 6), P(chess.PAWN, W)); ws = ws[:3]
        if k == 'rochade':
            b.set_piece_at(chess.E1, P(chess.KING, W)); b.set_piece_at(chess.H1, P(chess.ROOK, W)); b.set_piece_at(chess.A1, P(chess.ROOK, W))
            ws = [chess.PAWN] * 3
        ok = True
        for c, lst in ((W, ws), (B, bs)):
            for t in lst:
                for _ in range(60):
                    s = random.choice(chess.SQUARES)
                    if b.piece_at(s) or (t == chess.PAWN and chess.square_rank(s) in (0, 7)) or (k == 'rochade' and chess.square_rank(s) == 0):
                        continue
                    b.set_piece_at(s, P(t, c)); break
        b.turn = W
        b.castling_rights = chess.BB_A1 | chess.BB_H1 if k == 'rochade' else 0
        if not b.is_valid() or b.is_check() or b.is_game_over():
            continue
        ms = list(b.legal_moves)
        random.shuffle(ms)
        for m in ms:
            san = b.san(m)
            sel = {'schlag': 'x' in san and '+' not in san and '#' not in san and b.piece_at(m.from_square).piece_type != chess.PAWN,
                   'schach': '+' in san and 'x' not in san, 'matt': '#' in san,
                   'mehrdeutig': len(san) >= 4 and san[0] in 'NRQB' and san[1] in 'abcdefgh12345678' and san[2] in 'abcdefghx' and not san.startswith(san[0] + 'x') and '+' not in san and '#' not in san,
                   'umwandlung': '=Q' in san, 'rochade': san.startswith('O-O')}[k]
            if sel:
                short, alts = german_alts(b, m)
                kinds[k].append(dict(c='no', k=k, f=b.fen(), mv=m.uci(), a='|'.join([short] + sorted(alts - {short}))))
                break
    for k, v in kinds.items():
        save('no_' + k, v)

# ---------------------------------------------------------------- Partien
PARTIEN = [
    dict(n='Seekadettenmatt', m='e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#', fehler=9),
    dict(n='Narrenmatt', m='f3 e5 g4 Qh4#', fehler=2),
    dict(n='Englund-Falle', m='d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#', fehler=12),
    dict(n='Blackburne-Falle', m='e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#', fehler=8),
    dict(n='Elefantenfalle', m='d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8', fehler=10),
]
def partien():
    out = []
    for p in PARTIEN:
        b = chess.Board(); de = []; fens = []
        for s in p['m'].split():
            m = b.parse_san(s); de.append(german_san(b, m)); b.push(m); fens.append(b.fen())
        out.append(dict(c='pa', n=p['n'], m=p['m'], de=de, fehler=p['fehler'], f=b.fen()))
    save('pa', out)


# ---------------------------------------------------------------- Schwächen und Plan
def plan_features(b):
    si = struct_info(b)
    iso_b = si[B]['iso']
    st = file_status(b)
    o = ['abcdefgh'[f] for f in range(8) if st[f] == 'offen']
    op = [sqn(s) for s in outposts(b)]
    return iso_b, o, op

PLAN_T = {'iso': 'den isolierten Bauern auf {} angreifen', 'offen': 'einen Turm auf die {}-Linie stellen', 'vp': 'den Springer nach {} bringen'}
def plan():
    iso1, pl, chk = [], [], []
    for _ in range(120000):
        b = pawn_board(random.randint(5, 7), random.randint(5, 7), rams=.45)
        for t in (chess.ROOK, chess.KNIGHT):
            cand = [x for x in chess.SQUARES if not b.piece_at(x) and chess.square_rank(x) <= 1]
            b.set_piece_at(random.choice(cand), P(t, W))
        cand = [x for x in chess.SQUARES if not b.piece_at(x) and chess.square_rank(x) >= 6]
        b.set_piece_at(random.choice(cand), P(chess.ROOK, B))
        if not kings(b) or not valid(b):
            continue
        iso_b, o, op = plan_features(b)
        if len(iso_b) == 1 and len(iso1) < 40:
            iso1.append(dict(c='sw', k='iso', f=F(b), a=iso_b[0]))
        if len(chk) < 40 and len(iso_b) <= 2 and len(o) <= 2 and len(op) <= 2:
            chk.append(dict(c='sw', k='check', f=F(b), i=len(iso_b), o=len(o), v=len(op)))
        feats = [('iso', iso_b), ('offen', o), ('vp', op)]
        present = [(k, v) for k, v in feats if v]
        if len(present) == 1 and len(present[0][1]) == 1 and len(pl) < 45:
            k, v = present[0]
            ok = PLAN_T[k].format(v[0])
            # Ablenker: andere Plantypen mit Feldern/Linien, die das Merkmal NICHT haben
            wrong = []
            for k2 in PLAN_T:
                if k2 == k:
                    continue
                if k2 == 'iso':
                    c = [sqn(x) for x in b.pieces(chess.PAWN, B)]
                elif k2 == 'offen':
                    c = list('abcdefgh')
                else:
                    c = [sqn(x) for x in chess.SQUARES if chess.square_rank(x) in (4, 5) and not b.piece_at(x)]
                if c:
                    wrong.append((k2, random.choice(c)))
            if len(wrong) == 2:
                pl.append(dict(c='sw', k='plan', f=F(b), typ=k, feld=v[0], ans=ok, wrong=[[k2, x, PLAN_T[k2].format(x)] for k2, x in wrong]))
    save('sw_iso', iso1); save('sw_plan', pl); save('sw_check', chk)

if __name__ == '__main__':
    which = sys.argv[1:] or ['bauern', 'laeufer', 'vorposten', 'linien', 'freibauer', 'eroeffnungen', 'notation', 'partien', 'dame_bauer']
    for w in which:
        globals()[w]()
