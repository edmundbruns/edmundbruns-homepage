"""Miner für die Aufgabenpools Schach Klasse 4. Aufruf: python3 build.py <miner> <anzahl> [sek]"""
import sys, random, json, time, os
sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/schach-hefte')
from pruefe_klasse4 import *
import chess

P = chess.Piece
W, B = chess.WHITE, chess.BLACK
K_, Q_, R_, B_, N_, P_ = chess.KING, chess.QUEEN, chess.ROOK, chess.BISHOP, chess.KNIGHT, chess.PAWN
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'k4pools')
os.makedirs(OUT, exist_ok=True)

def free(b, ranks=None, files=None, pawn=False):
    for _ in range(300):
        f = random.choice(files) if files is not None else random.randrange(8)
        r = random.choice(ranks) if ranks is not None else random.randrange(8)
        s = chess.square(f, r)
        if b.piece_at(s):
            continue
        if pawn and r in (0, 7):
            continue
        return s
    return None

def put(b, t, c, **kw):
    s = free(b, pawn=(t == P_), **kw)
    if s is None:
        return False
    b.set_piece_at(s, P(t, c))
    return True

def finish(b, turn=W):
    b.turn = turn
    b.castling_rights = 0
    b.ep_square = None
    if not b.is_valid():
        return None
    # Seite, die nicht am Zug ist, darf nicht im Schach stehen (is_valid prüft das), keine Patt/Matt-Stellung
    if b.is_game_over():
        return None
    return b

def rand_board(ws, bs):
    b = chess.Board(None)
    for t in ws:
        if not put(b, t, W):
            return None
    for t in bs:
        if not put(b, t, B):
            return None
    return finish(b)

def no_hanging_for(b, color_to_move, depth=2):
    """Die Seite color_to_move kann sofort nichts gewinnen (Wert <= +0)."""
    bb = b.copy(stack=False)
    bb.turn = color_to_move
    if not bb.is_valid():
        return False
    return search(bb, depth) - material(bb) * (1 if color_to_move else -1) <= 0

def tg(moves):
    return sorted(set(sqn(m.to_square) for m in moves))

def unamb(b, keys, frm=None):
    """Jeder Zug auf ein Lösungsfeld ist selbst eine Lösung."""
    ks = set(keys)
    t = set(m.to_square for m in keys)
    for m in b.legal_moves:
        if m.to_square in t and m not in ks and (frm is None or m.from_square == frm):
            return False
    return True

# ---------------------------------------------------------------- Miner
def m_sicher():
    ws = [K_] + random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 3)) + [P_] * random.randint(1, 3)
    bs = [K_] + random.sample([Q_, R_, B_, N_, N_, B_, R_], random.randint(2, 3)) + [P_] * random.randint(1, 3)
    b = rand_board(ws, bs)
    if not b or b.is_check():
        return None
    if not no_hanging_for(b, B, 3) or not no_hanging_for(b, W, 2):
        return None
    cands = [m for m in b.legal_moves if b.piece_at(m.from_square).piece_type in (Q_, R_, B_, N_) and not b.is_capture(m) and not b.gives_check(m)]
    random.shuffle(cands)
    want = random.random() < 0.5
    for m in cands[:6]:
        b.push(m)
        att = bool(b.attackers(B, m.to_square))
        v = search(b, 3)  # Sicht Schwarz
        base = -material(b)
        b.pop()
        loss = v - base  # was Schwarz gewinnt
        if want and not att and loss <= 0:
            return dict(c='sicher', f=b.fen(), mv=m.uci(), ans='ja')
        if not want and att and loss >= 3:
            # Schwarz gewinnt durch Schlagen auf dem Zielfeld
            b.push(m)
            best = None
            for r in b.legal_moves:
                if r.to_square == m.to_square:
                    b.push(r); vv = -search(b, 2); b.pop()
                    if vv - base >= 3:
                        best = r
            b.pop()
            if best:
                return dict(c='sicher', f=b.fen(), mv=m.uci(), ans='nein')
    return None

def m_droht():
    ws = [K_] + random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 4)) + [P_] * random.randint(0, 2)
    bs = [K_] + random.sample([Q_, R_, B_, N_, N_, B_, R_], random.randint(2, 3)) + [P_] * random.randint(0, 2)
    b = rand_board(ws, bs)
    if not b or b.is_check():
        return None
    if not no_hanging_for(b, W, 3):
        return None
    nb = b.copy(stack=False); nb.turn = B
    if not nb.is_valid() or nb.is_check():
        return None
    base = -material(nb)
    won = set()
    for m in nb.legal_moves:
        if nb.is_capture(m):
            nb.push(m); v = -search(nb, 2); nb.pop()
            if v - base >= 3:
                won.add(m.to_square)
            elif v - base >= 1:
                return None
    if len(won) != 1:
        return None
    return dict(c='droht', f=b.fen(), a=sqn(list(won)[0]))

def m_mattdroh():
    b = chess.Board(None)
    kf = random.choice([0, 1, 2, 5, 6, 7])
    b.set_piece_at(chess.square(kf, 0), P(K_, W))
    for d in (-1, 0, 1):
        if 0 <= kf + d < 8 and random.random() < 0.85:
            b.set_piece_at(chess.square(kf + d, 1), P(P_, W))
    for t in random.sample([Q_, R_, B_, N_], random.randint(1, 2)):
        put(b, t, W, ranks=range(1, 6))
    put(b, K_, B, ranks=[6, 7])
    for t in random.sample([Q_, R_, R_, B_, N_], random.randint(2, 3)):
        put(b, t, B, ranks=range(1, 7))
    for _ in range(random.randint(1, 3)):
        put(b, P_, B, ranks=[5, 6])
    b = finish(b)
    if not b or b.is_check():
        return None
    if mate_in1_moves(b):
        return None
    nb = b.copy(stack=False); nb.turn = B
    if not nb.is_valid() or nb.is_check():
        return None
    ms = mate_in1_moves(nb)
    if not ms:
        return None
    t = tg(ms)
    if len(t) > 2:
        return None
    return dict(c='mattdroh', f=b.fen(), a='|'.join(t))

def m_ueber():
    b = chess.Board(None)
    xt = random.choice([Q_, R_, R_, B_, N_, N_])
    xs = random.randrange(64)
    b.set_piece_at(xs, P(xt, B))
    at = [s for s in b.attacks(xs)]
    if len(at) < 2:
        return None
    t1, t2 = random.sample(at, 2)
    for t in (t1, t2):
        tt = random.choice([N_, B_, R_, N_, B_, P_])
        if tt == P_ and chess.square_rank(t) in (0, 7):
            tt = N_
        b.set_piece_at(t, P(tt, B))
    for t in (t1, t2):
        for _ in range(80):
            s = random.randrange(64)
            if b.piece_at(s):
                continue
            wt = random.choice([Q_, R_, B_, N_, N_, B_, R_])
            b.set_piece_at(s, P(wt, W))
            if t in b.attacks(s):
                break
            b.remove_piece_at(s)
        else:
            return None
    if not put(b, K_, W) or not put(b, K_, B):
        return None
    for _ in range(random.randint(0, 2)):
        put(b, P_, random.choice([W, B]))
    if random.random() < .5:
        put(b, random.choice([N_, B_, R_]), W)
    b = finish(b)
    if not b or b.is_check():
        return None
    sd = sole_defended(b, B, W)
    by = {}
    for t, x in sd.items():
        by.setdefault(x, []).append(t)
    over = [(x, ts) for x, ts in by.items() if len(ts) == 2]
    if len(over) != 1 or any(len(ts) > 2 for ts in by.values()):
        return None
    x, ts = over[0]
    # keine ungedeckte angegriffene schwarze Figur
    for sq, p in b.piece_map().items():
        if p.color == B and p.piece_type != K_ and b.attackers(W, sq) and not b.attackers(B, sq):
            return None
    if not no_hanging_for(b, B, 2):
        return None
    g = gain_table(b, 3)
    best = max(g.values())
    if best < 3 or best >= MATE - 50:
        return None
    keys = [m for m, v in g.items() if v >= 2]
    if any(v > 0 for m, v in g.items() if m not in keys):
        return None
    if not all(m.to_square in ts for m in keys):
        return None
    if not unamb(b, keys):
        return None
    # tiefer bestätigen
    g4 = gain_table(b, 4)
    if any(g4[m] < 2 for m in keys) or any(g4[m] > 0 for m in g4 if m not in keys):
        return None
    return dict(c='ueber', f=b.fen(), x=sqn(x), t=sorted(sqn(s) for s in ts), a='|'.join(tg(keys)))

def edge_king_board(nw, nb, extra_bp=(0, 2)):
    b = chess.Board(None)
    side = random.choice(['r8', 'r8', 'r8', 'fa', 'fh'])
    if side == 'r8':
        bk = chess.square(random.randrange(8), 7)
    else:
        bk = chess.square(0 if side == 'fa' else 7, random.randrange(2, 8))
    b.set_piece_at(bk, P(K_, B))
    # Bauern vor dem König
    f, r = chess.square_file(bk), chess.square_rank(bk)
    for d in (-1, 0, 1):
        for (ff, rr) in ([(f + d, r - 1)] if side == 'r8' else [(f + (1 if side == 'fa' else -1), r + d)]):
            if 0 <= ff < 8 and 1 <= rr < 7 and random.random() < 0.55:
                b.set_piece_at(chess.square(ff, rr), P(P_, B))
    for _ in range(random.randint(*extra_bp)):
        put(b, P_, B, ranks=range(2, 7))
    for t in nb:
        put(b, t, B)
    for t in nw:
        put(b, t, W)
    while True:
        s = free(b)
        if chess.square_distance(s, bk) >= 2:
            b.set_piece_at(s, P(K_, W)); break
    return finish(b)

def mate2_info(b):
    keys = mate_key_moves(b, 2)
    return keys

def classify_key(b, m):
    tags = []
    if b.gives_check(m):
        tags.append('schach')
    if is_sacrifice(b, m):
        tags.append('opfer')
    if b.is_capture(m):
        tags.append('schlag')
    return tags

def m_matt2(kind):
    if kind == 'grund':
        b = chess.Board(None)
        kf = random.choice([0, 1, 2, 5, 6, 7, 6, 7])
        bk = chess.square(kf, 7)
        b.set_piece_at(bk, P(K_, B))
        for d in (-1, 0, 1):
            if 0 <= kf + d < 8 and (d == 0 or random.random() < 0.9):
                b.set_piece_at(chess.square(kf + d, 6), P(P_, B))
        for t in random.sample([R_, R_, Q_, B_, N_], random.randint(1, 3)):
            put(b, t, B, ranks=[7, 7, 7, 6, 5])
        for t in random.sample([Q_, R_, R_, B_, N_], random.randint(2, 3)):
            put(b, t, W, ranks=range(0, 6))
        wkf = random.randrange(8)
        b.set_piece_at(chess.square(wkf, 0), P(K_, W)) if not b.piece_at(chess.square(wkf, 0)) else None
        if not any(p.piece_type == K_ and p.color == W for p in b.piece_map().values()):
            return None
        for d in (-1, 0, 1):
            if 0 <= wkf + d < 8 and random.random() < 0.8:
                s = chess.square(wkf + d, 1)
                if not b.piece_at(s):
                    b.set_piece_at(s, P(P_, W))
        for _ in range(random.randint(0, 2)):
            put(b, P_, B, ranks=range(3, 6))
        b = finish(b)
    else:
        b = chess.Board(None)
        kf = random.choice([0, 1, 2, 5, 6, 7, 6, 7])
        kr = random.choice([7, 7, 6])
        bk = chess.square(kf, kr)
        b.set_piece_at(bk, P(K_, B))
        for d in (-1, 0, 1):
            if 0 <= kf + d < 8 and random.random() < 0.7:
                b.set_piece_at(chess.square(kf + d, kr - 1 if random.random() < .8 else kr - 2), P(P_, B))
        for t in random.sample([R_, R_, Q_, B_, N_, N_], random.randint(1, 3)):
            put(b, t, B, ranks=range(3, 8))
        for t in random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 3)):
            put(b, t, W, ranks=range(1, 8))
        wkf = random.randrange(8)
        b.set_piece_at(chess.square(wkf, 0), P(K_, W))
        for d in (-1, 0, 1):
            if 0 <= wkf + d < 8 and random.random() < 0.7:
                s = chess.square(wkf + d, 1)
                if not b.piece_at(s):
                    b.set_piece_at(s, P(P_, W))
        for _ in range(random.randint(0, 2)):
            put(b, P_, W, ranks=range(2, 5))
        b = finish(b)
    if not b or b.is_check():
        return None
    if mate_in1_moves(b):
        return None
    # Schwarz soll selbst etwas drohen oder Material haben: nicht nötig
    keys = mate_key_moves(b, 2)
    if not keys or len(keys) > 2:
        return None
    if not unamb(b, keys):
        return None
    tags = [classify_key(b, m) for m in keys]
    if not all('opfer' in t for t in tags):
        return None
    info = dict(c='matt2', f=b.fen(), a='|'.join(tg(keys)), tags=sorted(set(sum(tags, []))))
    if kind == 'grund':
        # Mattzug auf der 8. Reihe in der Hauptvariante (schwarze Antwort Schlagen der Opferfigur)
        ok = True
        for m in keys:
            b.push(m)
            for r in b.legal_moves:
                b.push(r)
                ms = mate_in1_moves(b)
                if ms and not any(chess.square_rank(x.to_square) == 7 for x in ms):
                    ok = False
                b.pop()
            b.pop()
        if not ok:
            return None
        info['grund'] = 1
    # Ablenkung / Hinlenkung bestimmen
    info.update(motif_mate2(b, keys))
    return info

def removal_mates(b):
    """Schwarze Figuren (nicht König), nach deren Entfernen Weiß matt in 1 hat."""
    out = []
    for sq, p in b.piece_map().items():
        if p.color == B and p.piece_type != K_:
            bb = b.copy(stack=False)
            bb.remove_piece_at(sq)
            if bb.is_valid() and mate_in1_moves(bb):
                out.append(sq)
    return out

def motif_mate2(b, keys):
    res = {}
    rm = removal_mates(b)
    # Ablenkung: X einziger Wächter, X schlägt die Opferfigur, danach Matt auf einem Feld, das X bewacht hat
    abl = False
    if len(rm) == 1:
        x = rm[0]
        xatt = b.attacks(x)
        abl = True
        for m in keys:
            b.push(m)
            rs = [r for r in b.legal_moves if r.from_square == x and r.to_square == m.to_square]
            if not rs:
                abl = False
            for r in rs:
                b.push(r)
                ms = mate_in1_moves(b)
                if not any(mm.to_square in xatt or mm.to_square == x for mm in ms):
                    abl = False
                b.pop()
            b.pop()
        if abl:
            res['abl'] = sqn(x)
    # Hinlenkung: der König muss/kann die Opferfigur schlagen und wird danach mattgesetzt
    bk = b.king(B)
    hin = True
    for m in keys:
        b.push(m)
        rs = [r for r in b.legal_moves if r.from_square == bk and r.to_square == m.to_square]
        if not rs:
            hin = False
        b.pop()
    if hin:
        res['hin'] = 1
    return res

def m_abl1():
    nw = random.sample([Q_, R_, R_, B_, N_, B_], random.randint(2, 3))
    nb = random.sample([R_, B_, N_, Q_, N_], random.randint(2, 3))
    b = edge_king_board(nw, nb)
    if not b or b.is_check() or mate_in1_moves(b):
        return None
    rm = removal_mates(b)
    if len(rm) != 1:
        return None
    if b.piece_at(rm[0]).piece_type == P_:
        return None
    return dict(c='abl1', f=b.fen(), a=sqn(rm[0]))

def m_hin1():
    nw = random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 3))
    nb = random.sample([R_, B_, N_, P_, P_], random.randint(1, 2))
    b = edge_king_board(nw, nb)
    if not b or b.is_check() or mate_in1_moves(b):
        return None
    bk = b.king(B)
    found = []
    for m in b.legal_moves:
        if not b.gives_check(m) or not is_sacrifice(b, m):
            continue
        b.push(m)
        rs = list(b.legal_moves)
        if len(rs) == 1 and rs[0].to_square == m.to_square and rs[0].from_square == bk:
            b.push(rs[0])
            ms = mate_in1_moves(b)
            b.pop()
            if ms and len(tg(ms)) <= 2:
                found.append((m, rs[0], ms))
        b.pop()
    if len(found) != 1:
        return None
    m, r, ms = found[0]
    bb = b.copy(stack=False); bb.push(m); bb.push(r)
    return dict(c='hin1', f=b.fen(), mv=m.uci(), rp=r.uci(), a='|'.join(tg(ms)), z=german_san(b, m), zr=german_san(_after(b, m), r))

def _after(b, m):
    bb = b.copy(stack=False); bb.push(m); return bb

def m_zw(kind):
    ws = [K_] + random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 4)) + [P_] * random.randint(0, 2)
    bs = [K_] + random.sample([Q_, R_, B_, N_, N_, B_, R_], random.randint(2, 4)) + [P_] * random.randint(0, 2)
    b = rand_board(ws, bs)
    if not b:
        return None
    b.turn = B
    if not b.is_valid() or b.is_check():
        return None
    caps = [m for m in b.legal_moves if b.is_capture(m) and b.piece_at(m.to_square).piece_type in (N_, B_, R_, Q_) and not b.gives_check(m)]
    if not caps:
        return None
    M = random.choice(caps)
    b.push(M)
    a = chess.Board(b.fen())
    if a.is_check():
        return None
    recs = [m for m in a.legal_moves if m.to_square == M.to_square]
    if not recs:
        return None
    g = gain_table(a, 3)
    rbest = max(g[m] for m in recs)
    best = max(g.values())
    if best >= MATE - 50:
        return None
    keys = [m for m, v in g.items() if v == best]
    if kind == 'zurueck':
        if any(m not in recs for m in keys) or rbest < 1:
            return None
        if any(v > best - 2 for m, v in g.items() if m not in recs):
            return None
    else:
        if any(m.to_square == M.to_square for m in keys):
            return None
        if best < rbest + 2 or rbest < 1:
            return None
        if any(v > best - 2 for m, v in g.items() if m not in keys):
            return None
        if kind == 'schach' and not all(a.gives_check(m) for m in keys):
            return None
        if kind == 'still' and any(a.gives_check(m) or a.is_capture(m) for m in keys):
            return None
    if not unamb(a, keys):
        return None
    g4 = gain_table(a, 4)
    b4 = max(g4.values())
    k4 = [m for m, v in g4.items() if v >= b4 - 0]
    if set(k4) != set(keys) and not set(k4) <= set(keys):
        return None
    if any(v > b4 - 2 for m, v in g4.items() if m not in keys):
        return None
    if kind != 'zurueck' and max(g4[m] for m in recs) > b4 - 2:
        return None
    return dict(c='zw', k=kind, f=a.fen(), last=[sqn(M.from_square), sqn(M.to_square)], a='|'.join(tg(keys)))

def m_kombi(kind):
    ws = [K_] + random.sample([Q_, R_, R_, B_, N_, N_, B_], random.randint(2, 4)) + [P_] * random.randint(0, 3)
    bs = [K_] + random.sample([Q_, R_, B_, N_, N_, B_, R_], random.randint(2, 4)) + [P_] * random.randint(0, 3)
    b = rand_board(ws, bs)
    if not b or b.is_check():
        return None
    # nichts hängt direkt
    for sq, p in b.piece_map().items():
        if p.color == B and p.piece_type != K_ and b.attackers(W, sq) and not b.attackers(B, sq):
            return None
    g = gain_table(b, 3)
    best = max(g.values())
    if best < 3 or best >= MATE - 50:
        return None
    keys = [m for m, v in g.items() if v >= 3]
    if any(v > 0 for m, v in g.items() if m not in keys) or len(tg(keys)) > 2:
        return None
    tags = [classify_key(b, m) for m in keys]
    if kind == 'schach' and not all('schach' in t for t in tags):
        return None
    if kind == 'opfer' and not all('opfer' in t for t in tags):
        return None
    # direkter Schlag gewinnt nicht schon (keine einfache Ein-Zug-Aufgabe): Schlagen mit Gewinn ohne Gegenschlag
    for m in keys:
        if b.is_capture(m):
            b.push(m)
            can = any(r.to_square == m.to_square for r in b.legal_moves)
            b.pop()
            if not can:
                return None
    if not unamb(b, keys):
        return None
    g4 = gain_table(b, 4)
    if any(g4[m] < 3 for m in keys) or any(v > 0 for m, v in g4.items() if m not in keys):
        return None
    info = dict(c='gewinn', f=b.fen(), a='|'.join(tg(keys)), tags=sorted(set(sum(tags, []))), g=min(g4[m] for m in keys))
    # Hinlenkung mit Material: Opfer, das der König oder die Dame schlagen muss/kann, danach Gabel
    return info

def perp_board():
    b = chess.Board(None)
    kf = random.choice([6, 7, 7])
    b.set_piece_at(chess.square(kf, 7), P(K_, B))
    for f, rs in ((5, [6, 6, 5, None]), (6, [6, 6, 5, None]), (7, [6, 5, 5, None])):
        if f == kf:
            continue
        r = random.choice(rs)
        if r is not None and not b.piece_at(chess.square(f, r)):
            b.set_piece_at(chess.square(f, r), P(P_, B))
    put(b, Q_, W, ranks=range(2, 7), files=range(3, 8))
    if random.random() < 0.3:
        put(b, random.choice([N_, B_]), W, ranks=range(2, 6))
    b.set_piece_at(chess.G1, P(K_, W))
    for s in (chess.F2, chess.G2, chess.H2):
        if random.random() < 0.8:
            b.set_piece_at(s, P(P_, W))
    put(b, Q_, B, ranks=range(1, 4))
    put(b, R_, B, ranks=range(0, 4))
    if random.random() < .5:
        put(b, random.choice([R_, B_, N_]), B, ranks=range(1, 5))
    for _ in range(random.randint(0, 2)):
        put(b, P_, B, ranks=range(3, 6), files=range(0, 4))
    if random.random() < .5:
        b = b.mirror().transform(chess.flip_vertical) if False else b.transform(chess.flip_horizontal)
    return finish(b)

def m_perp(mode='perp'):
    b = perp_board()
    if not b or b.is_check():
        return None
    if not any(b.gives_check(m) for m in b.legal_moves):
        return None
    if mate_in1_moves(b) or forces_mate(b, 2):
        return None
    nb = b.copy(stack=False); nb.turn = B
    if not nb.is_valid() or not mate_in1_moves(nb):
        return None
    r = perpetual_moves(b)
    if r is None:
        return None
    pm, mm = r
    if mm:
        return None
    def esc(m):
        b.push(m); e = escapes(b, 2); b.pop(); return e
    others = [m for m in b.legal_moves if b.gives_check(m) and m not in pm]
    if mode == 'perp':
        if not pm or len(tg(pm)) > 2 or not unamb(b, pm):
            return None
        if not all(esc(m) for m in others):
            return None
        if forces_mate(b, 3):
            return None
        return dict(c='perp', f=b.fen(), a='|'.join(tg(pm)))
    checks = [m for m in b.legal_moves if b.gives_check(m) and b.piece_at(m.from_square).piece_type == Q_]
    want = random.random() < 0.5
    cs = [m for m in checks if (m in pm)] if want else [m for m in checks if m not in pm and esc(m)]
    if not cs:
        return None
    if forces_mate(b, 3):
        return None
    m = random.choice(cs)
    return dict(c='perpyn', f=b.fen(), mv=m.uci(), ans='ja' if want else 'nein', z=german_san(b, m))

MINERS = {
    'sicher': m_sicher, 'droht': m_droht, 'mattdroh': m_mattdroh, 'ueber': m_ueber,
    'abl1': m_abl1, 'hin1': m_hin1,
    'matt2': lambda: m_matt2('allg'), 'grund': lambda: m_matt2('grund'),
    'zw_schach': lambda: m_zw('schach'), 'zw_still': lambda: m_zw('still'), 'zw_zurueck': lambda: m_zw('zurueck'),
    'kombi_schach': lambda: m_kombi('schach'), 'kombi_opfer': lambda: m_kombi('opfer'), 'kombi': lambda: m_kombi('alle'),
    'perp': m_perp, 'perpyn': lambda: m_perp('yn'),
}

def worker(args):
    name, seed, tmax = args
    random.seed(seed)
    t0 = time.time()
    res = []
    tries = 0
    while time.time() - t0 < tmax:
        tries += 1
        try:
            e = MINERS[name]()
        except Exception as ex:
            e = None
        if e:
            res.append(e)
    return res, tries

if __name__ == '__main__':
    import multiprocessing as mp
    name, n, tmax = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 600
    fn = f'{OUT}/{name}.json'
    have = json.load(open(fn)) if os.path.exists(fn) else []
    seen = set(e['f'] for e in have)
    with mp.Pool(2) as pool:
        for res, tries in pool.imap_unordered(worker, [(name, random.randrange(10 ** 9), tmax) for _ in range(2)]):
            for e in res:
                if e['f'] not in seen:
                    seen.add(e['f']); have.append(e)
            print(name, 'tries', tries, 'found', len(res), flush=True)
    json.dump(have, open(fn, 'w'))
    print(name, 'total', len(have))
