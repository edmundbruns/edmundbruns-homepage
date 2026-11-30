#!/usr/bin/env python3
"""Erzeugt die geprüften Aufgabenpools für das Schach-Arbeitsheft Klasse 3 (data.json)."""
import os, sys, random, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pruefe_klasse3 as P
import chess

R = random.Random(20261129)
ENG = P.open_engine()
KPK = None
SN = chess.square_name
PT = chess.PIECE_SYMBOLS
OUT = {}
N_POOL = 18


def board(pieces, turn=True, rules=None):
    """pieces: Liste von Symbolen (K,Q,R,B,N,P weiß; klein schwarz) oder (Symbol, Feldmenge)."""
    b = chess.Board(None)
    b.turn = turn
    for it in pieces:
        if isinstance(it, tuple):
            sym, cand = it
        else:
            sym, cand = it, None
        if cand is None:
            cand = range(64)
        cand = [s for s in cand if b.piece_at(s) is None and (sym.lower() != 'p' or 8 <= s < 56)]
        if not cand:
            return None
        b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
    ok, _ = P.legal_fen(b.fen())
    return b if ok else None


def rank_sq(*ranks):
    return [s for s in range(64) if (s >> 3) + 1 in ranks]


def file_sq(*files):
    return [s for s in range(64) if 'abcdefgh'[s & 7] in files]


def ring(sq, d):
    return [s for s in range(64) if chess.square_distance(s, sq) <= d]


def collect(name, n, maker, tries=200000, key=lambda e: e['f']):
    pool, seen = [], set()
    t0 = time.time()
    for _ in range(tries):
        e = maker()
        if not e:
            continue
        k = key(e)
        if k in seen:
            continue
        seen.add(k)
        pool.append(e)
        if len(pool) >= n:
            break
    print('%-14s %3d  (%.1fs)' % (name, len(pool), time.time() - t0), flush=True)
    if len(pool) < max(6, n // 3):
        print('  !!! zu wenig für', name)
    OUT[name] = pool
    return pool


def dest_str(moves, mode):
    d = sorted(set(SN(m.to_square) for m in moves))
    return ('|' if mode == 'one' else ' ').join(d)


def dest_unique(b, good, by_piece_from=None):
    """Jeder legale Zug (ggf. nur der Figur auf by_piece_from) auf ein Lösungsfeld ist selbst Lösung."""
    ds = set(m.to_square for m in good)
    for m in b.legal_moves:
        if by_piece_from is not None and m.from_square not in by_piece_from:
            continue
        if m.to_square in ds and m not in good:
            return False
    return True


def sf_ok(b, good, **kw):
    if ENG is None:
        return True
    return P.sf_only(ENG, b, set(good), **kw)

# =========================================================== 1 Notation

LINES = [
    'e4 e5 Sf3 Sc6 Lb5', 'e4 e5 Sf3 Sc6 Lc4 Lc5', 'e4 e5 Sf3 Sc6 Lc4 Sf6', 'd4 d5 c4 e6 Sc3 Sf6',
    'e4 c5 Sf3 d6 d4 cxd4 Sxd4', 'e4 e6 d4 d5 Sc3 Lb4', 'e4 c6 d4 d5 Sc3 dxe4 Sxe4', 'd4 Sf6 c4 g6 Sc3 Lg7',
    'e4 e5 Sf3 d6 d4 exd4 Sxd4', 'e4 e5 Sc3 Sf6 f4 d5', 'd4 d5 Sf3 Sf6 Lf4 e6 e3 Ld6', 'e4 d5 exd5 Dxd5 Sc3 Da5',
    'c4 e5 Sc3 Sf6 g3 d5 cxd5 Sxd5', 'e4 e5 f4 exf4 Sf3 g5', 'e4 e5 Sf3 Sc6 d4 exd4 Sxd4 Lc5', 'd4 e6 e4 d5 exd5 exd5',
    'Sf3 d5 g3 Sf6 Lg2 e6 0-0 Le7', 'e4 e5 Lc4 Sf6 d3 Lc5 Sf3 d6', 'e4 g6 d4 Lg7 Sc3 d6 Le3 a6',
]


def gen_notation():
    def wo_figur():
        b = board(['K', 'k', 'N', R.choice(['Q', 'R', 'B']), 'P', 'p', R.choice(['r', 'b', 'n'])])
        if not b:
            return None
        sq = list(b.pieces(chess.KNIGHT, chess.WHITE))[0]
        return {'f': b.fen(), 'pc': 'wn', 'a': SN(sq)}
    collect('not_wo', N_POOL, wo_figur)

    def welche_figur():
        b = board(['K', 'k', 'Q', 'R', 'B', 'N', 'P', 'p', 'n', 'b'])
        if not b:
            return None
        sq = R.choice([s for s, p in b.piece_map().items() if p.color == chess.WHITE or R.random() < .4])
        return {'f': b.fen(), 'sq': SN(sq), 'a': P.DE_NAME[b.piece_type_at(sq)]}
    collect('not_welche', N_POOL, welche_figur)

    def wer_zieht():
        b = board(['K', 'k', 'Q', 'R', 'B', 'N', 'P', 'P', 'p', 'n'])
        if not b:
            return None
        ms = [m for m in b.legal_moves if b.piece_type_at(m.from_square) != chess.KING]
        if not ms:
            return None
        m = R.choice(ms)
        return {'f': b.fen(), 'z': P.de_san(b, m), 'a': SN(m.from_square)}
    collect('not_werzieht', N_POOL, wer_zieht)

    def aufschreiben(kind):
        def mk():
            b = board(['K', 'k', R.choice(['Q', 'R', 'B', 'N', 'P']), R.choice(['R', 'B', 'N']), 'p', 'p', R.choice(['n', 'b', 'r']), 'q' if kind == 'cap' else 'p'])
            if not b:
                return None
            ms = list(b.legal_moves)
            if kind == 'cap':
                ms = [m for m in ms if b.is_capture(m) and not b.gives_check(m)]
            elif kind == 'check':
                ms = [m for m in ms if b.gives_check(m)]
            ms = [m for m in ms if not m.promotion and b.piece_type_at(m.from_square) != chess.KING]
            if not ms:
                return None
            m = R.choice(ms)
            return {'f': b.fen(), 'fr': SN(m.from_square), 'to': SN(m.to_square), 'a': '|'.join(P.de_alts(b, m)), 'z': P.de_san(b, m)}
        return mk
    collect('not_schreib_cap', N_POOL, aufschreiben('cap'))
    collect('not_schreib_check', N_POOL, aufschreiben('check'))

    def geschlagen():
        b = board(['K', 'k', 'Q', 'R', 'B', 'N', 'p', 'n', 'b', 'r', 'q'])
        if not b:
            return None
        ms = [m for m in b.legal_moves if b.is_capture(m)]
        if not ms:
            return None
        m = R.choice(ms)
        return {'f': b.fen(), 'z': P.de_san(b, m), 'a': P.DE_NAME[b.piece_type_at(m.to_square)]}
    collect('not_geschlagen', N_POOL, geschlagen)

    def zusatz():
        t = R.choice(['R', 'N'])
        b = board(['K', 'k', t, t, 'p', 'P'])
        if not b:
            return None
        ms = [m for m in b.legal_moves if b.piece_at(m.from_square).symbol() == t]
        amb = [m for m in ms if len(P.de_san(b, m).rstrip('+#').replace('x', '')) == 4]
        if not amb:
            return None
        m = R.choice(amb)
        return {'f': b.fen(), 'z': P.de_san(b, m), 'a': SN(m.from_square)}
    collect('not_zusatz', N_POOL, zusatz)

    def matt_schreiben():
        b = board(['K', ('k', rank_sq(8)), R.choice(['Q', 'R']), R.choice(['R', 'B', 'N']), ('p', rank_sq(7)), ('p', rank_sq(7))])
        if not b:
            return None
        ms = P.mate1_moves(b)
        if len(ms) != 1:
            return None
        m = ms[0]
        return {'f': b.fen(), 'fr': SN(m.from_square), 'to': SN(m.to_square), 'a': '|'.join(P.de_alts(b, m)), 'z': P.de_san(b, m)}
    collect('not_schreib_matt', N_POOL, matt_schreiben, tries=400000)

    pool = []
    for ln in LINES:
        mv = ln.split()
        for k in range(3, len(mv) + 1):
            b = chess.Board()
            for z in mv[:k]:
                b.push(P.parse_de(b, z))
            last = b.peek()
            pc = b.piece_at(last.to_square)
            pool.append({'m': mv[:k], 'pc': ('w' if pc.color else 'b') + pc.symbol().lower(), 'a': SN(last.to_square)})
    R.shuffle(pool)
    OUT['not_nachsp'] = pool[:40]
    print('not_nachsp', len(OUT['not_nachsp']))

# =========================================================== 2 Tauschen

def gen_tauschen():
    names = ['p', 'n', 'b', 'r', 'q']
    pool = []
    for g in names:
        for l in names:
            if g != l or g in 'pq':
                pool.append({'g': [g], 'l': [l]})
    R.shuffle(pool)
    OUT['tausch_rechnen1'] = pool
    pool2 = []
    for _ in range(400):
        g = sorted(R.sample(names, R.choice([1, 2])), key=names.index)
        l = sorted(R.sample(names, R.choice([1, 2])), key=names.index)
        if len(g) + len(l) < 3:
            continue
        e = {'g': g, 'l': l}
        if e not in pool2:
            pool2.append(e)
    OUT['tausch_rechnen2'] = pool2[:30]
    print('tausch_rechnen', len(pool), len(OUT['tausch_rechnen2']))

    def board_x(rc):
        def mk():
            att = R.choice(['N', 'B', 'R', 'Q'])
            tgt = R.choice(['n', 'b', 'r', 'q', 'p'])
            dfd = R.choice(['p', 'n', 'b', 'r'])
            b = board(['K', 'k', att, tgt, dfd, 'P', 'p'])
            if not b or b.is_check():
                return None
            caps = [m for m in b.legal_moves if b.is_capture(m)]
            if len(caps) != 1:
                return None
            m = caps[0]
            if b.piece_at(m.from_square).symbol() != att or b.piece_at(m.to_square).symbol() != tgt or b.gives_check(m):
                return None
            if b.is_attacked_by(chess.BLACK, m.from_square):
                return None
            b.push(m)
            rcs = [r for r in b.legal_moves if r.to_square == m.to_square]
            others = [r for r in b.legal_moves if b.is_capture(r) and r.to_square != m.to_square]
            if others:
                b.pop(); return None
            if rc and len(rcs) != 1:
                b.pop(); return None
            if not rc and rcs:
                b.pop(); return None
            if rc:
                if b.piece_type_at(rcs[0].from_square) == chess.KING:
                    b.pop(); return None
                b.push(rcs[0])
                if any(c.to_square == m.to_square for c in b.legal_moves):
                    b.pop(); b.pop(); return None
                b.pop()
            b.pop()
            g = P.VAL[b.piece_type_at(m.to_square)]
            l = P.VAL[b.piece_type_at(m.from_square)] if rc else 0
            return {'f': b.fen(), 'fr': SN(m.from_square), 'to': SN(m.to_square), 'g': g, 'l': l, 'rc': rc,
                    'a': 'ja' if g > l else 'nein' if g < l else 'ausgeglichen'}
        return mk
    collect('tausch_brett_rc', N_POOL, board_x(True), tries=400000)
    collect('tausch_brett_frei', 10, board_x(False), tries=400000)

    def best_capture():
        b = board(['K', 'k', 'N', 'B', 'R', 'Q', 'n', 'b', 'r', 'p', 'p', 'P'])
        if not b or b.is_check():
            return None
        caps = [m for m in b.legal_moves if b.is_capture(m)]
        tg = {}
        for m in caps:
            tg.setdefault(m.to_square, []).append(m)
        if len(tg) < 2 or len(tg) > 4 or any(len(v) != 1 for v in tg.values()):
            return None
        res = {}
        for t, (m,) in tg.items():
            if b.gives_check(m) or b.piece_type_at(m.from_square) == chess.KING:
                return None
            b.push(m)
            rcs = [r for r in b.legal_moves if r.to_square == t]
            net = P.VAL[b.piece_type_at(t)]
            if rcs:
                b.push(rcs[0])
                again = any(c.to_square == t for c in b.legal_moves)
                b.pop()
                if again:
                    b.pop(); return None
                net -= P.VAL[b.piece_type_at(t)]
            b.pop()
            res[t] = (net, m)
        vals = sorted((v[0] for v in res.values()), reverse=True)
        if vals[0] < 1 or vals[0] - vals[1] < 2:
            return None
        bt = max(res, key=lambda t: res[t][0])
        if not sf_ok(b, [res[bt][1]], margin=100, gap=150, depth=14):
            return None
        return {'f': b.fen(), 'a': SN(bt), 'nets': {SN(t): v[0] for t, v in res.items()}}
    collect('tausch_best', N_POOL, best_capture, tries=600000)

# =========================================================== Taktik-Hilfen

def safe_after(b, m):
    b.push(m)
    s = not b.is_attacked_by(chess.BLACK, m.to_square)
    b.pop()
    return s


def fork_targets(b, m, mover_val):
    """Nach m: angegriffene schwarze Ziele (König, wertvoller als Angreifer oder ungedeckt, keine Bauern)."""
    b.push(m)
    out = []
    for t in b.attacks(m.to_square):
        p = b.piece_at(t)
        if p and p.color == chess.BLACK and p.piece_type != chess.PAWN:
            if p.piece_type == chess.KING or P.VAL[p.piece_type] > mover_val or not P.defended(b, t):
                out.append(t)
    b.pop()
    return out


def tactic_pool(name, n, make_board, is_motif, mover_filter, marked=True, tries=300000, need=2, extra=None):
    """Allgemeiner Taktik-Generator: Motivzüge = Züge mit Motiv und Materialgewinn.
    Stockfish: kein anderer Zug ähnlich gut. marked=True: die ziehende Figur wird markiert."""
    def mk():
        b = make_board()
        if not b or b.is_check():
            return None
        if P.mate1_moves(b):
            return None
        cand = [m for m in b.legal_moves if mover_filter(b, m)]
        good = [m for m in cand if is_motif(b, m) and P.wins_material(b, m, need)]
        if not good or len(good) > 2:
            return None
        frs = set(m.from_square for m in good)
        if marked and len(frs) != 1:
            return None
        if marked:
            if not dest_unique(b, good, frs):
                return None
        else:
            if not dest_unique(b, good):
                return None
        if not sf_ok(b, good):
            return None
        e = {'f': b.fen(), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
        if marked:
            e['mk'] = SN(list(frs)[0])
        if extra:
            e.update(extra(b, good))
        return e
    return collect(name, n, mk, tries=tries)


def knight_fork(b, m):
    if b.piece_type_at(m.from_square) != chess.KNIGHT or b.is_capture(m):
        return False
    return safe_after(b, m) and len(fork_targets(b, m, 3)) >= 2


def pawn_fork(b, m):
    if b.piece_type_at(m.from_square) != chess.PAWN or b.is_capture(m) or m.promotion:
        return False
    b.push(m)
    t = [x for x in b.attacks(m.to_square) if b.color_at(x) == chess.BLACK and b.piece_type_at(x) != chess.PAWN]
    b.pop()
    return len(t) >= 2


def queen_fork(b, m):
    if b.piece_type_at(m.from_square) != chess.QUEEN or b.is_capture(m):
        return False
    if not safe_after(b, m):
        return False
    b.push(m)
    t = [x for x in b.attacks(m.to_square) if b.color_at(x) == chess.BLACK and b.piece_type_at(x) != chess.PAWN and (b.piece_type_at(x) == chess.KING or not P.defended(b, x))]
    b.pop()
    return len(t) >= 2


def gen_gabeln():
    tactic_pool('gabel_s1', N_POOL, lambda: board(['K', 'N', 'k', R.choice(['q', 'r']), R.choice(['r', 'b', 'p'])]),
                knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT)
    tactic_pool('gabel_s2', N_POOL, lambda: board(['K', 'N', 'P', 'k', 'q', 'r', R.choice(['b', 'n']), 'p', 'p']),
                knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT)
    tactic_pool('gabel_s3', N_POOL, lambda: board(['K', 'N', 'N', 'P', 'P', 'k', 'q', 'r', 'r', 'b', 'p', 'p']),
                knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT, marked=False, tries=500000)
    tactic_pool('gabel_b', N_POOL, lambda: board(['K', ('P', rank_sq(2, 3, 4, 5)), ('P', rank_sq(2, 3, 4, 5)), 'k', ('r', rank_sq(5, 6, 7)), ('n', rank_sq(4, 5, 6, 7)), R.choice(['b', 'q', 'p']), 'p']),
                pawn_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.PAWN, marked=False, tries=500000)
    tactic_pool('gabel_d', N_POOL, lambda: board(['K', 'Q', 'k', R.choice(['r', 'b', 'n']), R.choice(['b', 'n', 'r']), 'p', 'P']),
                queen_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.QUEEN)
    tactic_pool('gabel_mix', N_POOL, lambda: board(['K', 'Q', 'N', ('P', rank_sq(3, 4, 5)), 'k', 'r', R.choice(['b', 'n']), 'q', 'p', 'p']),
                lambda b, m: knight_fork(b, m) or pawn_fork(b, m) or queen_fork(b, m), lambda b, m: True, marked=False, tries=600000)

# =========================================================== Spieß

def skewer(b, m):
    pt = b.piece_type_at(m.from_square)
    if pt not in (chess.BISHOP, chess.ROOK, chess.QUEEN) or b.is_capture(m):
        return False
    if not safe_after(b, m):
        return False
    b.push(m)
    try:
        s = m.to_square
        for t in b.attacks(s):
            p = b.piece_at(t)
            if not p or p.color != chess.BLACK:
                continue
            # Feld dahinter auf derselben Linie
            df = (t & 7) - (s & 7)
            dr = (t >> 3) - (s >> 3)
            step_f = (df > 0) - (df < 0)
            step_r = (dr > 0) - (dr < 0)
            f, r = (t & 7) + step_f, (t >> 3) + step_r
            while 0 <= f < 8 and 0 <= r < 8:
                q = r * 8 + f
                pq = b.piece_at(q)
                if pq:
                    if pq.color == chess.BLACK and pq.piece_type != chess.PAWN:
                        front_big = p.piece_type == chess.KING or P.VAL[p.piece_type] > P.VAL[pq.piece_type]
                        if front_big and (not P.defended(b, q) or P.VAL[pq.piece_type] > P.VAL[pt]):
                            return True
                    break
                f += step_f
                r += step_r
        return False
    finally:
        b.pop()


def gen_spiess():
    tactic_pool('spiess_t', N_POOL, lambda: board(['K', 'R', 'k', R.choice(['q', 'r']), 'p']),
                skewer, lambda b, m: b.piece_type_at(m.from_square) == chess.ROOK)
    tactic_pool('spiess_l', N_POOL, lambda: board(['K', R.choice(['B', 'Q']), 'P', 'k', R.choice(['q', 'r']), R.choice(['r', 'n', 'b']), 'p']),
                skewer, lambda b, m: b.piece_type_at(m.from_square) in (chess.BISHOP, chess.QUEEN))
    tactic_pool('spiess_mix', N_POOL, lambda: board(['K', 'R', 'B', 'P', 'P', 'k', 'q', 'r', R.choice(['n', 'b']), 'p', 'p']),
                skewer, lambda b, m: True, marked=False, tries=600000)

# =========================================================== Abzug

def between_one(b, line_sq, tgt_sq):
    """Genau ein Stein zwischen line_sq und tgt_sq auf einer Linie, die die Figur auf line_sq benutzen kann."""
    pt = b.piece_type_at(line_sq)
    ray = chess.SquareSet(chess.between(line_sq, tgt_sq))
    if not chess.BB_RAYS[line_sq][tgt_sq]:
        return None
    straight = (line_sq & 7) == (tgt_sq & 7) or (line_sq >> 3) == (tgt_sq >> 3)
    if straight and pt not in (chess.ROOK, chess.QUEEN):
        return None
    if not straight and pt not in (chess.BISHOP, chess.QUEEN):
        return None
    occ = [s for s in ray if b.piece_at(s)]
    if len(occ) == 1 and b.color_at(occ[0]) == chess.WHITE:
        return occ[0]
    return None


def blocker_for(b, target_types):
    """Weiße Figur, die als einzige eine weiße Linienfigur vom Ziel trennt."""
    res = []
    for ls, p in b.piece_map().items():
        if p.color != chess.WHITE or p.piece_type not in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            continue
        for ts, q in b.piece_map().items():
            if q.color == chess.BLACK and q.piece_type in target_types:
                x = between_one(b, ls, ts)
                if x is not None:
                    res.append((x, ls, ts))
    return res


def disc_attack(b, m, check_only=False):
    """m ist ein Abzug: danach greift eine andere weiße Linienfigur ein Ziel an, das vorher verdeckt war."""
    before = {}
    for ls, p in b.piece_map().items():
        if p.color == chess.WHITE and ls != m.from_square and p.piece_type in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            before[ls] = set(b.attacks(ls))
    b.push(m)
    try:
        for ls, att in before.items():
            if b.piece_at(ls) is None:
                continue
            new = set(b.attacks(ls)) - att
            for t in new:
                q = b.piece_at(t)
                if q and q.color == chess.BLACK:
                    if check_only and q.piece_type != chess.KING:
                        continue
                    if q.piece_type in (chess.KING, chess.QUEEN, chess.ROOK) or not P.defended(b, t):
                        return True
        return False
    finally:
        b.pop()


def gen_abzug():
    def geo(tt, name, check):
        def mk():
            line = R.choice(['B', 'R', 'Q'])
            blk = R.choice(['N', 'P', 'B', 'R']) if line != 'R' else R.choice(['N', 'P', 'B'])
            b = board(['K', line, blk, 'k', 'q' if not check else R.choice(['q', 'r']), 'r', 'p', 'p'])
            if not b or b.is_check():
                return None
            res = blocker_for(b, tt)
            if len(res) != 1:
                return None
            x, ls, ts = res[0]
            if b.piece_type_at(x) == chess.KING:
                return None
            # der Blocker muss wegziehen können
            if not any(m.from_square == x and not chess.BB_RAYS[ls][ts] & chess.BB_SQUARES[m.to_square] for m in b.legal_moves):
                return None
            return {'f': b.fen(), 'a': SN(x), 'ls': SN(ls), 'ts': SN(ts)}
        collect(name, N_POOL, mk, tries=300000)
    geo((chess.QUEEN,), 'abzug_geo', False)
    geo((chess.KING,), 'abzugschach_geo', True)

    tactic_pool('abzug_2', N_POOL, lambda: board(['K', R.choice(['B', 'R', 'Q']), R.choice(['N', 'B', 'P']), 'k', 'q', R.choice(['r', 'b', 'n']), 'p']),
                lambda b, m: disc_attack(b, m), lambda b, m: True, marked=True, tries=600000)
    tactic_pool('abzug_3', N_POOL, lambda: board(['K', 'B', 'R', R.choice(['N', 'B']), 'P', 'k', 'q', 'r', R.choice(['b', 'n']), 'p', 'p']),
                lambda b, m: disc_attack(b, m), lambda b, m: True, marked=False, tries=800000)

    def dbl(b, m):
        b.push(m)
        r = b.is_check() and len(b.checkers()) == 2
        b.pop()
        return r

    def double_check():
        line = R.choice(['B', 'R', 'Q'])
        b = board(['K', line, R.choice(['N', 'B', 'R']), 'k', R.choice(['q', 'r']), 'p', 'p'])
        if not b or b.is_check():
            return None
        res = blocker_for(b, (chess.KING,))
        if len(res) != 1:
            return None
        x = res[0][0]
        good = [m for m in b.legal_moves if m.from_square == x and dbl(b, m)]
        if not good or len(good) > 2:
            return None
        if not dest_unique(b, good, {x}):
            return None
        return {'f': b.fen(), 'mk': SN(x), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
    collect('doppelschach', N_POOL, double_check, tries=400000)

    def disc_check_motif(b, m):
        b.push(m)
        r = b.is_check() and any(c != m.to_square for c in b.checkers())
        b.pop()
        return r
    tactic_pool('abzugschach_3', N_POOL, lambda: board(['K', R.choice(['B', 'R']), R.choice(['N', 'B', 'R']), 'P', 'k', 'q', R.choice(['r', 'b']), 'p', 'p']),
                disc_check_motif, lambda b, m: True, marked=False, tries=800000, need=4)

# =========================================================== Fesselung

def gen_fesselung():
    def pawn_on_pinned(b, m):
        if b.piece_type_at(m.from_square) != chess.PAWN or m.promotion:
            return False
        b.push(m)
        try:
            for t in b.attacks(m.to_square):
                if b.color_at(t) == chess.BLACK and b.piece_type_at(t) in (chess.KNIGHT, chess.BISHOP, chess.ROOK) and b.is_pinned(chess.BLACK, t):
                    return True
            return False
        finally:
            b.pop()

    def mk1():
        b = board(['K', R.choice(['B', 'R', 'Q']), ('P', rank_sq(2, 3, 4, 5)), ('P', rank_sq(2, 3, 4, 5)), 'k', R.choice(['n', 'b']), 'p', R.choice(['p', 'r'])])
        if not b or b.is_check():
            return None
        pins = [s for s, p in b.piece_map().items() if p.color == chess.BLACK and p.piece_type != chess.KING and b.is_pinned(chess.BLACK, s)]
        if len(pins) != 1 or b.piece_type_at(pins[0]) == chess.PAWN:
            return None
        return b
    tactic_pool('fessel_1', N_POOL, mk1, pawn_on_pinned, lambda b, m: b.piece_type_at(m.from_square) == chess.PAWN, marked=False,
                tries=800000, extra=lambda b, g: {'pin': [SN(s) for s, p in b.piece_map().items() if p.color == chess.BLACK and p.piece_type != chess.KING and b.is_pinned(chess.BLACK, s)][0]})

    def cap_defended_by_pinned(b, m):
        if not b.is_capture(m):
            return False
        t = m.to_square
        defs = list(b.attackers(chess.BLACK, t))
        if not defs or not all(b.is_pinned(chess.BLACK, d) for d in defs):
            return False
        b.push(m)
        rc = any(r.to_square == t for r in b.legal_moves)
        b.pop()
        return not rc

    def mk2():
        b = board(['K', R.choice(['B', 'R']), R.choice(['N', 'R', 'B', 'Q']), 'k', R.choice(['n', 'b', 'r']), R.choice(['r', 'b', 'n']), 'p', 'p'])
        if not b or b.is_check():
            return None
        return b
    tactic_pool('fessel_2', N_POOL, mk2, cap_defended_by_pinned, lambda b, m: True, marked=False, tries=900000)

    def any_pin(b, m):
        return pawn_on_pinned(b, m) or cap_defended_by_pinned(b, m)
    tactic_pool('fessel_3', N_POOL, lambda: board(['K', 'B', 'R', ('P', rank_sq(2, 3, 4, 5)), 'P', 'k', 'q', R.choice(['n', 'b']), 'r', 'p', 'p']),
                any_pin, lambda b, m: True, marked=False, tries=900000)

# =========================================================== Denkreihenfolge

def classify(b, m):
    """'Schach', 'Schlagen' oder 'Drohen' (nur eindeutige Fälle), sonst None."""
    chk = b.gives_check(m)
    cap = b.is_capture(m)
    if chk and not cap:
        return 'Schach'
    if cap and not chk:
        return 'Schlagen'
    if chk or cap:
        return None
    pt = b.piece_type_at(m.from_square)
    b.push(m)
    try:
        thr = [t for t in b.attacks(m.to_square) if b.color_at(t) == chess.BLACK and b.piece_type_at(t) != chess.KING and (P.VAL[b.piece_type_at(t)] > P.VAL[pt] or not P.defended(b, t))]
        safe = not b.is_attacked_by(chess.BLACK, m.to_square)
        return 'Drohen' if thr and safe else None
    finally:
        b.pop()


def gen_denken():
    want = ['Schach', 'Schlagen', 'Drohen']

    def mk():
        b = board(['K', 'k', R.choice(['Q', 'R']), R.choice(['B', 'N']), 'P', 'r', R.choice(['n', 'b']), 'p', 'p'])
        if not b or b.is_check():
            return None
        c = R.choice(want)
        ms = [m for m in b.legal_moves if classify(b, m) == c and b.piece_type_at(m.from_square) != chess.KING]
        if not ms:
            return None
        m = R.choice(ms)
        return {'f': b.fen(), 'fr': SN(m.from_square), 'to': SN(m.to_square), 'a': c, 'z': P.de_san(b, m)}
    collect('denk_art', 30, mk)

    def count(kind):
        def mk():
            b = board(['K', 'k', R.choice(['Q', 'R']), R.choice(['B', 'N']), 'N', 'r', R.choice(['n', 'b']), 'p'])
            if not b or b.is_check():
                return None
            if kind == 'check':
                n = sum(1 for m in b.legal_moves if b.gives_check(m))
            else:
                n = sum(1 for m in b.legal_moves if b.is_capture(m))
            if not 1 <= n <= 5:
                return None
            return {'f': b.fen(), 'a': n}
        return mk
    collect('denk_schach', N_POOL, count('check'))
    collect('denk_schlag', N_POOL, count('cap'))

    def best():
        b = board(['K', 'k', 'Q', R.choice(['R', 'B']), 'N', 'P', 'q', 'r', R.choice(['n', 'b']), 'p', 'p'])
        if not b or b.is_check():
            return None
        sc = P.sf_scores(ENG, b, depth=14, n=6)
        if len(sc) < 3:
            return None
        bm, bs = sc[0]
        if bs < 250 or bs - sc[1][1] < 300:
            return None
        if not (b.gives_check(bm) or b.is_capture(bm)):
            return None
        good = [bm]
        if not dest_unique(b, good):
            return None
        if not sf_ok(b, good, depth=16):
            return None
        return {'f': b.fen(), 'a': SN(bm.to_square), 'mv': [bm.uci()], 'art': 'Schach' if b.gives_check(bm) else 'Schlagen'}
    collect('denk_best', N_POOL, best, tries=200000)

# =========================================================== Matt: Dame, Turm

def edge_king():
    return [s for s in range(64) if (s & 7) in (0, 7) or (s >> 3) in (0, 7)]


def gen_matt_basics():
    def kqk_status():
        want = R.choice(['Matt', 'Patt', 'weder noch'])
        b = board([('k', edge_king()), 'K', 'Q'], turn=False)
        if not b:
            return None
        s = 'Matt' if b.is_checkmate() else 'Patt' if b.is_stalemate() else 'weder noch'
        if s != want:
            return None
        if s == 'weder noch' and b.legal_moves.count() > 3:
            return None
        return {'f': b.fen(), 'a': s}
    collect('kdk_status', 30, kqk_status, tries=400000)

    def kqk_patt():
        b = board([('k', edge_king()), ('K', None), 'Q'])
        if not b or b.is_check():
            return None
        q = list(b.pieces(chess.QUEEN, chess.WHITE))[0]
        st = []
        for m in b.legal_moves:
            if m.from_square != q:
                continue
            b.push(m)
            if b.is_stalemate():
                st.append(m)
            b.pop()
        if not 1 <= len(st) <= 3:
            return None
        return {'f': b.fen(), 'mk': SN(q), 'a': ' '.join(sorted(SN(m.to_square) for m in st))}
    collect('kdk_patt', N_POOL, kqk_patt, tries=400000)

    def mate1(pieces, name, smin=0, n=N_POOL, tries=400000, keyf=None):
        def mk():
            b = board(pieces())
            if not b or b.is_check():
                return None
            ms = P.mate1_moves(b)
            if not 1 <= len(ms) <= 2:
                return None
            if not dest_unique(b, ms):
                return None
            st = 0
            for m in b.legal_moves:
                b.push(m)
                st += b.is_stalemate()
                b.pop()
            if st < smin:
                return None
            if keyf and not keyf(b, ms):
                return None
            return {'f': b.fen(), 'a': dest_str(ms, 'one'), 'mv': [m.uci() for m in ms]}
        return collect(name, n, mk, tries=tries)
    mate1(lambda: [('k', edge_king()), 'K', 'Q'], 'kdk_matt1')
    mate1(lambda: [('k', edge_king()), 'K', 'Q'], 'kdk_falle', smin=2)
    mate1(lambda: [('k', edge_king()), 'K', 'R'], 'ktk_matt1')
    mate1(lambda: [('k', [s for s in edge_king() if s not in (0, 7, 56, 63)]), 'K', 'R'], 'ktk_matt1b')

    def ktk_count():
        b = board([('k', ring(36, 3)), 'K', 'R'], turn=False)
        if not b or b.is_check():
            return None
        n = b.legal_moves.count()
        if not 1 <= n <= 6:
            return None
        return {'f': b.fen(), 'a': n}
    collect('ktk_felder', N_POOL, ktk_count)

    def mate2(pieces, name, maxk=2, n=N_POOL, tries=300000, keytest=None):
        def mk():
            b = board(pieces())
            if not b or b.is_check():
                return None
            if P.mate1_moves(b):
                return None
            ks = P.mate_keys(b, 2)
            if not 1 <= len(ks) <= maxk:
                return None
            if not dest_unique(b, ks):
                return None
            if keytest and not keytest(b, ks):
                return None
            return {'f': b.fen(), 'a': dest_str(ks, 'one'), 'mv': [m.uci() for m in ks]}
        return collect(name, n, mk, tries=tries)
    mate2(lambda: [('k', edge_king()), ('K', None), 'Q'], 'kdk_matt2', maxk=3)
    mate2(lambda: [('k', edge_king()), ('K', None), 'R'], 'ktk_matt2', maxk=3)
    mate2(lambda: [('k', edge_king()), 'K', 'Q', 'R'], 'matt2_1', maxk=2)
    mate2(lambda: [('k', edge_king()), 'K', 'R', 'R', 'p'], 'matt2_1b', maxk=2)
    mate2(lambda: [('k', edge_king()), 'K', R.choice(['Q', 'R']), R.choice(['B', 'N']), 'P', 'p', R.choice(['n', 'b', 'r'])], 'matt2_2', maxk=1, tries=600000)
    mate2(lambda: [('k', edge_king()), 'K', 'Q', R.choice(['B', 'N', 'R']), 'P', 'p', 'p', 'r', R.choice(['n', 'b'])], 'matt2_3', maxk=1, tries=800000,
          keytest=lambda b, ks: not b.gives_check(ks[0]) or b.is_capture(ks[0]) or R.random() < .35)

# =========================================================== Ersticktes Matt

def gen_erstickt():
    def corner_board(extra):
        c = R.choice([63, 56, 7, 0])
        f, r = c & 7, c >> 3
        df = -1 if f == 7 else 1
        dr = -1 if r == 7 else 1
        b = chess.Board(None)
        b.set_piece_at(c, chess.Piece.from_symbol('k'))
        nb = [(f + df) + r * 8, f + (r + dr) * 8, (f + df) + (r + dr) * 8]
        # zwei Nachbarfelder mit Bauern/Figuren, das dritte mit Turm oder Figur
        syms = R.sample(['p', 'p', 'r', 'q', 'b', 'n'], 3)
        for s, sym in zip(nb, syms):
            if sym == 'p' and not 8 <= s < 56:
                sym = 'r'
            b.set_piece_at(s, chess.Piece.from_symbol(sym))
        for sym in extra:
            cand = [s for s in range(64) if b.piece_at(s) is None and (sym.lower() != 'p' or 8 <= s < 56)]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.turn = chess.WHITE
        ok, _ = P.legal_fen(b.fen())
        return b if ok else None

    def smother(extra, name, n=N_POOL):
        def mk():
            b = corner_board(extra())
            if not b or b.is_check():
                return None
            ms = P.mate1_moves(b)
            if not 1 <= len(ms) <= 2:
                return None
            for m in ms:
                b.push(m)
                sm = P.is_smothered_mate(b)
                b.pop()
                if not sm:
                    return None
            if not dest_unique(b, ms):
                return None
            return {'f': b.fen(), 'a': dest_str(ms, 'one'), 'mv': [m.uci() for m in ms]}
        collect(name, n, mk, tries=500000)
    smother(lambda: ['K', 'N'], 'erstickt_1')
    smother(lambda: ['K', 'N', R.choice(['R', 'B', 'Q']), 'P', R.choice(['p', 'n', 'b'])], 'erstickt_2')

    def philidor():
        b = chess.Board(None)
        left = R.random() < .5
        mir = (lambda sq: chess.square_mirror(sq) ^ 56 ^ 7) if False else None
        fx = (lambda f: 7 - f) if left else (lambda f: f)
        S = lambda f, r: r * 8 + fx(f)
        b.set_piece_at(S(7, 7), chess.Piece.from_symbol('k'))
        b.set_piece_at(S(6, 6), chess.Piece.from_symbol('p'))
        b.set_piece_at(S(7, 6), chess.Piece.from_symbol('p'))
        b.set_piece_at(S(R.randint(0, 5), 7), chess.Piece.from_symbol('r'))
        b.set_piece_at(S(7, 5), chess.Piece.from_symbol('N'))
        d = R.randint(1, 4)
        b.set_piece_at(S(6 - d, 7 - d), chess.Piece.from_symbol('Q'))
        for sym in ['K', R.choice(['P', 'B', 'R', 'P']), R.choice(['p', 'n', 'b', 'p']), R.choice(['p', 'q', 'b'])]:
            cand = [x for x in range(64) if b.piece_at(x) is None and (sym.lower() != 'p' or 8 <= x < 56)]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.turn = chess.WHITE
        ok, _ = P.legal_fen(b.fen())
        if not ok or b.is_check():
            return None
        if P.mate1_moves(b):
            return None
        ks = P.mate_keys(b, 2)
        if len(ks) != 1:
            return None
        k = ks[0]
        if b.piece_type_at(k.from_square) != chess.QUEEN or not b.gives_check(k):
            return None
        # nach dem Damenopfer: jede Mattfortsetzung ist ein ersticktes Matt
        b.push(k)
        for r in list(b.legal_moves):
            b.push(r)
            for m in P.mate1_moves(b):
                b.push(m)
                sm = P.is_smothered_mate(b)
                b.pop()
                if not sm:
                    b.pop(); b.pop(); return None
            b.pop()
        b.pop()
        return {'f': b.fen(), 'a': SN(k.to_square), 'mv': [k.uci()]}
    collect('erstickt_3', 14, philidor, tries=200000)

# =========================================================== König und Bauer

def opp(a, b):
    """direkte Opposition: gleiche Linie oder Reihe, genau ein Feld dazwischen."""
    return ((a & 7) == (b & 7) and abs((a >> 3) - (b >> 3)) == 2) or ((a >> 3) == (b >> 3) and abs((a & 7) - (b & 7)) == 2)


def kpk_board(wk_c=None, bk_c=None, p_c=None, turn=True):
    return board([('P', p_c), ('K', wk_c), ('k', bk_c)], turn=turn)


def gen_kpk():
    global KPK
    KPK = P.KPK()

    def opp_yn():
        b = kpk_board(p_c=[s for s in range(8, 48) if 1 <= (s & 7) <= 6])
        if not b:
            return None
        wk, bk = b.king(chess.WHITE), b.king(chess.BLACK)
        y = opp(wk, bk)
        if not y and chess.square_distance(wk, bk) > 3:
            return None
        return {'f': b.fen(), 'a': 'ja' if y else 'nein'}
    p = collect('opp_jn', 40, opp_yn)

    def opp_klick():
        b = kpk_board(p_c=[s for s in range(8, 48) if 1 <= (s & 7) <= 6])
        if not b or b.is_check():
            return None
        bk = b.king(chess.BLACK)
        good = [m for m in b.legal_moves if b.piece_type_at(m.from_square) == chess.KING and opp(m.to_square, bk)]
        if not 1 <= len(good) <= 2 or opp(b.king(chess.WHITE), bk):
            return None
        if not dest_unique(b, good, {b.king(chess.WHITE)}):
            return None
        return {'f': b.fen(), 'a': dest_str(good, 'one')}
    collect('opp_klick', N_POOL, opp_klick)

    def typical(turn=True):
        pf = R.randint(1, 6)
        pr = R.randint(1, 4)
        p = pr * 8 + pf
        wk = [s for s in range(64) if chess.square_distance(s, p) <= 2 and (s >> 3) >= pr - 1]
        bk = [s for s in range(64) if abs((s & 7) - pf) <= 2 and (s >> 3) > pr and chess.square_distance(s, p) <= 4]
        return kpk_board(wk, bk, [p], turn=turn)

    def wd():
        b = typical()
        if not b or b.is_check():
            return None
        w = KPK.win(b.fen())
        return {'f': b.fen(), 'a': 'Weiß gewinnt' if w else 'Remis', 'w': w}
    pool = collect('kpk_wr', 80, wd)
    ws = [e for e in pool if e['w']][:20]
    ds = [e for e in pool if not e['w']][:20]
    OUT['kpk_wr'] = ws + ds
    print('  kpk_wr gewinnt', len(ws), 'remis', len(ds))

    def one_win():
        b = typical()
        if not b or b.is_check():
            return None
        if not KPK.win(b.fen()):
            return None
        good = KPK.winning_moves(b.fen())
        allm = list(b.legal_moves)
        if len(good) != 1 or len(allm) < 4:
            return None
        if b.piece_type_at(good[0].from_square) != chess.KING:
            return None
        if not dest_unique(b, good):
            return None
        return {'f': b.fen(), 'a': SN(good[0].to_square), 'mv': [good[0].uci()]}
    collect('kpk_zug_w', N_POOL, one_win, tries=400000)

    def black_hold():
        b = typical(turn=False)
        if not b:
            return None
        if KPK.win(b.fen()):
            return None
        good = KPK.drawing_moves(b.fen())
        if not 1 <= len(good) <= 2 or b.legal_moves.count() < 4:
            return None
        return {'f': b.fen(), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
    collect('kpk_zug_s', N_POOL, black_hold, tries=400000)

    # ---------------- Quadratregel
    def square_cells(p, bk, stm_white):
        """Quadrat des Bauern zur Seite des schwarzen Königs. Doppelschritt: von Reihe 3 aus."""
        f, r = p & 7, p >> 3
        if r == 1:
            r = 2
        n = 7 - r
        side = 1 if (bk & 7) >= f else -1
        if not stm_white:
            pass
        cells = []
        for rr in range(r, 8):
            for k in range(0, n + 1):
                ff = f + side * k
                if 0 <= ff < 8:
                    cells.append(rr * 8 + ff)
        return cells

    def in_square(p, bk):
        f, r = p & 7, p >> 3
        if r == 1:
            r = 2
        n = 7 - r
        return abs((bk & 7) - f) <= n and (bk >> 3) >= r and (bk >> 3) <= 7

    def rule(p, bk, white_to_move):
        """Quadratregel: Weiß am Zug -> König muss im Quadrat stehen.
        Schwarz am Zug -> König muss mit einem Zug ins Quadrat kommen (oder schon drin sein)."""
        if white_to_move:
            return in_square(p, bk)
        return any(in_square(p, t) for t in range(64) if chess.square_distance(t, bk) <= 1)

    def far_wk(p):
        # weißer König weit weg vom Geschehen: mindestens 4 Felder von Bauer und Umwandlungsfeld
        return [s for s in range(64) if chess.square_distance(s, p) >= 4 and chess.square_distance(s, 56 + (p & 7)) >= 4]

    def quad(white, ranks, name, n, hi=False, want=None):
        def mk():
            pf = R.randint(0, 7)
            pr = R.choice(ranks)
            p = (pr - 1) * 8 + pf
            b = kpk_board(far_wk(p), None, [p], turn=white)
            if not b or (white and b.is_check()):
                return None
            bk = b.king(chess.BLACK)
            if (bk >> 3) < (p >> 3) - 1 or chess.square_distance(bk, p) < 2:
                return None
            # König darf nicht direkt vor dem Bauern im Weg stehen (sonst keine reine Laufaufgabe)
            ok_rule = rule(p, bk, white)
            catch = not KPK.win(b.fen())
            if ok_rule != catch:
                return None
            # Grenzfälle bevorzugen: König nahe am Quadratrand
            sq = in_square(p, bk)
            if want is not None and catch != want:
                return None
            e = {'f': b.fen(), 'a': 'ja' if catch else 'nein'}
            if hi:
                e['mg'] = [SN(s) for s in square_cells(p, bk, white)]
                e['im'] = 'ja' if sq else 'nein'
                if sq != catch:
                    return None
            return e
        return mk
    for name, white, ranks, hi in (('quad_1', True, (3, 4, 5), True), ('quad_2', True, (3, 4, 5, 6), False), ('quad_3', False, (2, 3, 4, 5), False)):
        a = collect(name + 'j', 12, quad(white, ranks, name, 12, hi, True))
        c = collect(name + 'n', 12, quad(white, ranks, name, 12, hi, False))
        OUT[name] = a + c
        del OUT[name + 'j'], OUT[name + 'n']

    def quad_klick():
        pf = R.randint(0, 7)
        pr = R.choice((3, 4, 5))
        p = (pr - 1) * 8 + pf
        b = kpk_board(far_wk(p), None, [p], turn=False)
        if not b:
            return None
        bk = b.king(chess.BLACK)
        if in_square(p, bk):
            return None
        good = KPK.drawing_moves(b.fen())
        if not 1 <= len(good) <= 3:
            return None
        # jeder rettende Zug führt ins Quadrat und jeder Zug ins Quadrat rettet
        into = [m for m in b.legal_moves if in_square(p, m.to_square)]
        if set(into) != set(good):
            return None
        return {'f': b.fen(), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
    collect('quad_klick', N_POOL, quad_klick, tries=400000)

# =========================================================== Freibauern

def passed(b, sq):
    p = b.piece_at(sq)
    if not p or p.piece_type != chess.PAWN:
        return False
    f, r = sq & 7, sq >> 3
    for s in b.pieces(chess.PAWN, not p.color):
        ff, rr = s & 7, s >> 3
        if abs(ff - f) <= 1 and ((rr > r) if p.color == chess.WHITE else (rr < r)):
            return False
    return True


def passers(b, color):
    return sorted(SN(s) for s in b.pieces(chess.PAWN, color) if passed(b, s))


def gen_frei():
    def pawns_board(nw, nb, turn=True):
        pcs = ['K', 'k'] + [('P', rank_sq(2, 3, 4, 5, 6))] * nw + [('p', rank_sq(3, 4, 5, 6, 7))] * nb
        return board(pcs, turn=turn)

    def mk1():
        b = pawns_board(4, 4)
        if not b:
            return None
        w = passers(b, chess.WHITE)
        if not 1 <= len(w) <= 2:
            return None
        return {'f': b.fen(), 'a': ' '.join(w)}
    collect('frei_w', N_POOL, mk1)

    def mk_jn():
        b = pawns_board(4, 4)
        if not b:
            return None
        ps = list(b.pieces(chess.PAWN, chess.WHITE))
        s = R.choice(ps)
        return {'f': b.fen(), 'mk': SN(s), 'a': 'ja' if passed(b, s) else 'nein'}
    p = collect('frei_jn', 60, mk_jn)
    OUT['frei_jn'] = [e for e in p if e['a'] == 'ja'][:15] + [e for e in p if e['a'] == 'nein'][:15]

    def mk2():
        b = pawns_board(5, 5)
        if not b:
            return None
        w, s = passers(b, chess.WHITE), passers(b, chess.BLACK)
        if len(w) + len(s) == 0 or len(w) > 3 or len(s) > 3:
            return None
        return {'f': b.fen(), 'a': [len(w), len(s)]}
    collect('frei_zahl', N_POOL, mk2)

    def mk_s():
        b = pawns_board(4, 4)
        if not b:
            return None
        s = passers(b, chess.BLACK)
        if not 1 <= len(s) <= 2:
            return None
        return {'f': b.fen(), 'a': ' '.join(s)}
    collect('frei_s', N_POOL, mk_s)

    def mk3():
        b = pawns_board(4, 4)
        if not b or b.is_check():
            return None
        before = set(passers(b, chess.WHITE))
        good = []
        for m in b.legal_moves:
            if b.piece_type_at(m.from_square) != chess.PAWN or m.promotion:
                continue
            b.push(m)
            after = set(passers(b, chess.WHITE))
            b.pop()
            new = after - {SN(m.to_square) if SN(m.from_square) in before else ''} - before
            if SN(m.from_square) in before:
                new.discard(SN(m.to_square))
            if new:
                good.append(m)
        if not 1 <= len(good) <= 2:
            return None
        if not dest_unique(b, good):
            return None
        return {'f': b.fen(), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
    collect('frei_neu', N_POOL, mk3, tries=400000)

# =========================================================== Eröffnungsfallen

NARREN = ['f3 e5 g4', 'f4 e5 g4', 'f3 e6 g4', 'f4 e6 g4', 'g4 e5 f3', 'g4 e5 f4', 'g4 e6 f3', 'g4 e6 f4', 'f3 e5 Kf2', 'f4 e5 g4', 'f3 e6 g4', 'h3 e5 g4 d5 f3', 'a3 e5 f3 d5 g4', 'f3 d6 g4 e5 h3', 'f4 e6 Sf3 Le7 g4', 'f3 e5 a3 d5 g4']
SCHAEFER = ['e4 e5 Lc4 Sc6 Dh5', 'e4 e5 Dh5 Sc6 Lc4', 'e4 e5 Lc4 Lc5 Dh5', 'e4 e5 Lc4 Sc6 Df3', 'e4 e5 Df3 Sc6 Lc4', 'e4 e5 Lc4 d6 Dh5', 'e4 e5 Lc4 Lc5 Df3', 'e4 Sc6 Lc4 e5 Dh5', 'e4 e5 Lc4 Sf6 Df3', 'e4 e6 Lc4 d5 Df3']


def play(line):
    b = chess.Board()
    for z in line.split():
        b.push(P.parse_de(b, z))
    return b


def gen_fallen():
    pool = []
    for ln in NARREN:
        b = play(ln)
        if b.turn != chess.BLACK:
            continue
        ms = P.mate1_moves(b)
        if ms:
            pool.append({'m': ln.split(), 'f': b.fen(), 'a': dest_str(ms, 'one'), 'z': P.de_san(b, ms[0]), 'za': '|'.join(P.de_alts(b, ms[0])), 'mv': [m.uci() for m in ms]})
    OUT['narren'] = pool
    print('narren', len(pool))
    # Schäfermatt: Schwarz am Zug, Weiß droht Dxf7#
    pool = []
    for ln in SCHAEFER:
        b = play(ln)
        if b.turn != chess.BLACK:
            continue
        nb = b.copy()
        nb.push(chess.Move.null())
        thr = P.mate1_moves(nb)
        if not thr:
            continue
        good, bad = [], []
        for m in b.legal_moves:
            z = P.de_san(b, m)
            b.push(m)
            mt = P.mate1_moves(b)
            b.pop()
            (bad if mt else good).append(z)
        pref = [z for z in good if z in ('g6', 'De7', 'Df6', 'Sh6', 'Dh4', 'Sf6', 'Dg5', 'd5', 'Le7', 'Sd4', 'Se5', 'De7')]
        natural_bad = [z for z in bad if z in ('a6', 'h6', 'Sf6', 'd6', 'Lc5', 'Sge7', 'a5', 'b6', 'Le7', 'h5', 'Sd4', 'g5', 'Lb4', 'd5')]
        if not pref or len(natural_bad) < 2:
            continue
        pool.append({'m': ln.split(), 'f': b.fen(), 'thr': dest_str(thr, 'one'), 'good': pref, 'bad': natural_bad,
                     'tz': P.de_san(nb, thr[0]), 'tza': '|'.join(P.de_alts(nb, thr[0]))})
    OUT['schaefer'] = pool
    print('schaefer', len(pool))
    # Weißer Fehler, der Narrenmatt erlaubt
    pool = []
    for ln in ['f3 e5', 'f4 e5', 'f3 e6', 'f4 e6', 'g4 e5', 'g4 e6', 'f3 d5', 'g4 d5', 'f4 d6', 'f3 c6']:
        b = play(ln)
        bad, good = [], []
        for m in b.legal_moves:
            z = P.de_san(b, m)
            b.push(m)
            (bad if P.mate1_moves(b) else good).append(z)
            b.pop()
        gpref = [z for z in good if z in ('e4', 'Sc3', 'e3', 'd4', 'Sh3', 'd3', 'c3', 'Sf3')]
        if not bad or len(gpref) < 2:
            continue
        pool.append({'m': ln.split(), 'f': b.fen(), 'bad': bad, 'good': gpref})
    OUT['narren_fehler'] = pool
    print('narren_fehler', len(pool))

# =========================================================== Italienisch

IT_FACTS = []


def gen_italienisch():
    def fact(line, kind, **kw):
        b = play(line)
        e = {'m': line.split(), 'k': kind}
        e.update(kw)
        if kind == 'entw':
            st = {'w': ['b1', 'c1', 'f1', 'g1'], 'b': ['b8', 'c8', 'f8', 'g8']}[kw['c']]
            col = chess.WHITE if kw['c'] == 'w' else chess.BLACK
            n = sum(1 for s, p in b.piece_map().items() if p.color == col and p.piece_type in (chess.KNIGHT, chess.BISHOP) and SN(s) not in st)
            e['a'] = n
        elif kind == 'att':  # welche Figur der Farbe c greift Feld sq an
            col = chess.WHITE if kw['c'] == 'w' else chess.BLACK
            at = list(b.attackers(col, chess.parse_square(kw['sq'])))
            if len(at) != 1:
                raise ValueError('nicht eindeutig: ' + line + kw['sq'])
            e['a'] = P.DE_NAME[b.piece_type_at(at[0])]
        elif kind == 'feld':  # Feld, auf dem die Figur pc steht (eindeutig)
            ss = [s for s, p in b.piece_map().items() if p.symbol() == kw['pc'] and SN(s) not in kw.get('nicht', [])]
            if len(ss) != 1:
                raise ValueError('mehrdeutig ' + line)
            e['a'] = SN(ss[0])
        elif kind == 'ziel':  # gemeinsames Angriffsfeld der Figuren auf sqs (klick)
            sets = [set(b.attacks(chess.parse_square(s))) for s in kw['von']]
            common = set.intersection(*sets)
            tgt = [t for t in common if b.color_at(t) == (not b.color_at(chess.parse_square(kw['von'][0]))) and b.piece_type_at(t) == chess.PAWN]
            if len(tgt) != 1:
                raise ValueError('ziel ' + line)
            e['a'] = SN(tgt[0])
        elif kind == 'zentrum':
            e['a'] = [sum(1 for s in ('d4', 'd5', 'e4', 'e5') if b.piece_at(chess.parse_square(s)) == chess.Piece(chess.PAWN, c)) for c in (chess.WHITE, chess.BLACK)]
        elif kind == 'zahl_angr':  # wie oft wird f7 angegriffen / verteidigt
            sq = chess.parse_square(kw['sq'])
            e['a'] = [len(b.attackers(chess.WHITE, sq)), len(b.attackers(chess.BLACK, sq))]
        e['f'] = b.fen()
        return e
    IT = 'e4 e5 Sf3 Sc6 Lc4'
    GP = IT + ' Lc5'
    ZS = IT + ' Sf6'
    L1 = [fact(IT, 'entw', c='w'), fact(IT, 'att', c='w', sq='e5'), fact(IT, 'att', c='b', sq='e5'),
          fact(IT, 'feld', pc='B', nicht=['c1']), fact(IT, 'feld', pc='n', nicht=['g8']), fact(IT, 'entw', c='b'),
          fact(IT, 'zentrum'), fact(IT, 'zahl_angr', sq='f7')]
    L2 = [fact(GP, 'feld', pc='b', nicht=['c8']), fact(GP + ' c3', 'feld', pc='P', nicht=['a2', 'b2', 'd2', 'e4', 'f2', 'g2', 'h2']),
          fact(GP, 'att', c='w', sq='f7'), fact(GP + ' c3 Sf6 d4', 'zentrum'), fact(ZS + ' Sg5', 'ziel', von=['g5', 'c4']),
          fact(ZS + ' Sg5', 'zahl_angr', sq='f7'), fact(GP + ' 0-0', 'feld', pc='K'), fact(GP + ' 0-0', 'feld', pc='R', nicht=['a1']),
          fact(GP + ' d3 Sf6', 'entw', c='b'), fact(GP + ' c3', 'zahl_angr', sq='f2')]
    L3 = [fact(GP + ' c3 Sf6 d4 exd4 cxd4', 'zentrum'), fact(GP + ' c3 Sf6 d4 exd4 cxd4 Lb4+', 'feld', pc='b', nicht=['c8']),
          fact(GP + ' c3 Sf6 d4 exd4 cxd4 Lb4+ Ld2', 'feld', pc='B', nicht=['c4']), fact(GP + ' c3 Sf6 d4 exd4 cxd4 Lb4+ Ld2 Lxd2+ Sbxd2', 'feld', pc='N', nicht=['f3']),
          fact(ZS + ' Sg5 d5 exd5', 'zentrum'), fact(ZS + ' d3 Lc5 0-0 d6', 'entw', c='w'), fact(ZS + ' Sg5 d5 exd5 Sa5', 'feld', pc='n', nicht=['f6']),
          fact(GP + ' 0-0 Sf6 d3 0-0', 'feld', pc='k'), fact(ZS + ' Sg5 d5 exd5', 'att', c='w', sq='f7')]
    OUT['ital_1'], OUT['ital_2'], OUT['ital_3'] = L1, L2, L3
    print('ital', len(L1), len(L2), len(L3))

# =========================================================== Königssicherheit

def gen_koenig():
    def castled_board():
        kind = R.choice(['kurz', 'lang', 'nicht'])
        b = chess.Board(None)
        if kind == 'kurz':
            b.set_piece_at(chess.G1, chess.Piece.from_symbol('K'))
            b.set_piece_at(chess.F1, chess.Piece.from_symbol('R'))
            if R.random() < .7:
                b.set_piece_at(chess.A1, chess.Piece.from_symbol('R'))
        elif kind == 'lang':
            b.set_piece_at(chess.C1, chess.Piece.from_symbol('K'))
            b.set_piece_at(chess.D1, chess.Piece.from_symbol('R'))
            if R.random() < .7:
                b.set_piece_at(chess.H1, chess.Piece.from_symbol('R'))
        else:
            b.set_piece_at(chess.E1, chess.Piece.from_symbol('K'))
            b.set_piece_at(chess.A1, chess.Piece.from_symbol('R'))
            b.set_piece_at(chess.H1, chess.Piece.from_symbol('R'))
        for f in range(8):
            if R.random() < .8:
                r = R.choice([1, 1, 1, 2])
                s = r * 8 + f
                if b.piece_at(s) is None:
                    b.set_piece_at(s, chess.Piece.from_symbol('P'))
        for sym in ['Q', 'N', 'B']:
            cand = [s for s in range(16, 40) if b.piece_at(s) is None]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.set_piece_at(R.choice([chess.G8, chess.E8, chess.C8]), chess.Piece.from_symbol('k'))
        for f in range(8):
            if R.random() < .8:
                s = 6 * 8 + f
                if b.piece_at(s) is None:
                    b.set_piece_at(s, chess.Piece.from_symbol('p'))
        for sym in ['q', 'r', 'n', 'b']:
            cand = [s for s in range(32, 64) if b.piece_at(s) is None]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.turn = chess.WHITE
        ok, _ = P.legal_fen(b.fen())
        if not ok or b.is_check():
            return None, None
        return b, kind

    def roch():
        b, kind = castled_board()
        if not b:
            return None
        return {'f': b.fen(), 'a': {'kurz': 'kurz', 'lang': 'lang', 'nicht': 'noch nicht'}[kind]}
    collect('ks_roch', 30, roch)

    def front():
        b, kind = castled_board()
        if not b or kind != 'kurz':
            return None
        n = sum(1 for s in ('f2', 'g2', 'h2') if b.piece_at(chess.parse_square(s)) == chess.Piece(chess.PAWN, chess.WHITE))
        return {'f': b.fen(), 'a': n}
    collect('ks_mauer', N_POOL, front)

    def backrank_board(turn):
        b = chess.Board(None)
        k = R.choice([chess.G1, chess.H1, chess.G1])
        b.set_piece_at(k, chess.Piece.from_symbol('K'))
        for s in ('f2', 'g2', 'h2'):
            sq = chess.parse_square(s)
            r = R.random()
            if r < .75:
                b.set_piece_at(sq, chess.Piece.from_symbol('P'))
            elif r < .9:
                b.set_piece_at(sq + 8, chess.Piece.from_symbol('P'))
        for s in ('a2', 'b2', 'c2'):
            if R.random() < .6:
                b.set_piece_at(chess.parse_square(s), chess.Piece.from_symbol('P'))
        for sym in [R.choice(['R', 'Q']), R.choice(['N', 'B'])]:
            cand = [s for s in range(8, 48) if b.piece_at(s) is None]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.set_piece_at(R.choice([chess.G8, chess.H8, chess.B8]), chess.Piece.from_symbol('k'))
        for s in ('f7', 'g7', 'h7', 'a7', 'b7'):
            if R.random() < .7 and b.piece_at(chess.parse_square(s)) is None:
                b.set_piece_at(chess.parse_square(s), chess.Piece.from_symbol('p'))
        for sym in [R.choice(['r', 'q']), R.choice(['r', 'b', 'n'])]:
            cand = [s for s in range(16, 64) if b.piece_at(s) is None]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.turn = turn
        ok, _ = P.legal_fen(b.fen())
        if not ok or b.is_check():
            return None
        return b

    def luft():
        b = backrank_board(chess.WHITE)
        if not b:
            return None
        k = b.king(chess.WHITE)
        fl = [s for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]) if (s >> 3) == 1 and b.piece_at(s) is None and not b.is_attacked_by(chess.BLACK, s)]
        return {'f': b.fen(), 'a': 'ja' if fl else 'nein', 'fl': sorted(SN(s) for s in fl)}
    p = collect('ks_luft', 80, luft)
    OUT['ks_luft'] = [e for e in p if e['a'] == 'ja'][:15] + [e for e in p if e['a'] == 'nein'][:15]

    def br_mate_jn():
        b = backrank_board(chess.BLACK)
        if not b:
            return None
        ms = P.mate1_moves(b)
        if ms and not all((m.to_square >> 3) == 0 for m in ms):
            return None
        return {'f': b.fen(), 'a': 'ja' if ms else 'nein'}
    p = collect('ks_matt_jn', 120, br_mate_jn)
    OUT['ks_matt_jn'] = [e for e in p if e['a'] == 'ja'][:15] + [e for e in p if e['a'] == 'nein'][:15]

    def br_mate_click():
        b = backrank_board(chess.BLACK)
        if not b:
            return None
        ms = P.mate1_moves(b)
        if not 1 <= len(ms) <= 2 or not all((m.to_square >> 3) == 0 for m in ms):
            return None
        if not dest_unique(b, ms):
            return None
        return {'f': b.fen(), 'a': dest_str(ms, 'one'), 'mv': [m.uci() for m in ms]}
    collect('ks_matt_klick', N_POOL, br_mate_click, tries=400000)

    def luftloch_machen():
        b = backrank_board(chess.WHITE)
        if not b:
            return None
        if P.mate1_moves(b):
            return None
        nb = b.copy()
        nb.push(chess.Move.null())
        thr = P.mate1_moves(nb)
        if not thr or not all((m.to_square >> 3) == 0 for m in thr):
            return None
        good = []
        for m in b.legal_moves:
            if b.piece_type_at(m.from_square) != chess.PAWN or SN(m.from_square)[0] not in 'fgh':
                continue
            b.push(m)
            if not P.mate1_moves(b):
                good.append(m)
            b.pop()
        if not 1 <= len(good) <= 3:
            return None
        pawn_moves = [m for m in b.legal_moves if b.piece_type_at(m.from_square) == chess.PAWN and SN(m.from_square)[0] in 'fgh']
        if len(pawn_moves) == len(good):
            return None
        # Zielfelder eindeutig für Bauernzüge
        return {'f': b.fen(), 'a': dest_str(good, 'one'), 'mv': [m.uci() for m in good]}
    collect('ks_luftloch', N_POOL, luftloch_machen, tries=600000)

# =========================================================== Drohungen

def gen_drohung():
    def thr_piece():
        b = board(['K', 'k', 'Q', 'R', 'B', 'N', 'P', 'P', 'q', 'r', 'b', 'n', 'p', 'p'])
        if not b or b.is_check():
            return None
        nb = b.copy()
        nb.push(chess.Move.null())
        if nb.is_check():
            return None
        tg = set()
        for m in nb.legal_moves:
            if nb.is_capture(m):
                t = m.to_square
                v = P.VAL[nb.piece_type_at(t)]
                if v > P.VAL[nb.piece_type_at(m.from_square)] or not nb.attackers(chess.WHITE, t):
                    tg.add(t)
        if len(tg) != 1:
            return None
        t = list(tg)[0]
        if b.piece_type_at(t) == chess.PAWN:
            return None
        # Weiß selbst hat keinen großen Schlag frei (sonst lenkt das ab)
        return {'f': b.fen(), 'a': SN(t)}
    collect('dro_figur', N_POOL, thr_piece, tries=400000)

    def br(turn):
        b = chess.Board(None)
        b.set_piece_at(R.choice([chess.G1, chess.H1, chess.F1, chess.B1]), chess.Piece.from_symbol('K'))
        for sym in ['P', 'P', 'P', R.choice(['R', 'Q']), R.choice(['N', 'B']), 'P']:
            cand = [s for s in range(8, 40) if b.piece_at(s) is None]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.set_piece_at(R.choice(rank_sq(7, 8)), chess.Piece.from_symbol('k'))
        for sym in [R.choice(['q', 'r']), R.choice(['r', 'b', 'n', 'q']), 'p', 'p']:
            cand = [s for s in range(16, 64) if b.piece_at(s) is None and (sym != 'p' or s < 56)]
            b.set_piece_at(R.choice(cand), chess.Piece.from_symbol(sym))
        b.turn = turn
        ok, _ = P.legal_fen(b.fen())
        return b if ok and not b.is_check() else None

    def thr_mate():
        b = br(chess.WHITE)
        if not b or P.mate1_moves(b):
            return None
        nb = b.copy()
        nb.push(chess.Move.null())
        ms = P.mate1_moves(nb)
        if not 1 <= len(ms) <= 2:
            return None
        if not dest_unique(nb, ms):
            return None
        return {'f': b.fen(), 'a': dest_str(ms, 'one'), 'mv': [m.uci() for m in ms]}
    collect('dro_matt', N_POOL, thr_mate, tries=600000)

    def stop_mate():
        b = br(chess.WHITE)
        if not b or P.mate1_moves(b):
            return None
        nb = b.copy()
        nb.push(chess.Move.null())
        if not P.mate1_moves(nb):
            return None
        good, bad = [], []
        for m in b.legal_moves:
            z = P.de_san(b, m)
            b.push(m)
            # gut: kein Matt in 1 für Schwarz und Weiß verliert dabei nicht sofort die Dame/den Turm ungedeckt
            mt = P.mate1_moves(b)
            b.pop()
            (bad if mt else good).append((z, m))
        if not good or len(bad) < 2:
            return None
        if ENG:
            sc = dict(P.sf_scores(ENG, b, depth=12, n=min(30, b.legal_moves.count())))
            good = [(z, m) for z, m in good if m in sc and sc[m] > -150]
            if not good:
                return None
        gz, gm = R.choice(good)
        bz = R.sample([z for z, m in bad], 2)
        return {'f': b.fen(), 'good': [z for z, m in good], 'a': gz, 'bad': bz}
    collect('dro_stop', N_POOL, stop_mate, tries=600000)

# =========================================================== Partien

GAMES = {
    1: ['f3 e5 g4 Dh4#', 'f4 e6 g4 Dh4#', 'g4 e5 f4 Dh4#', 'e4 e5 Lc4 Sc6 Dh5 Sf6 Dxf7#', 'e4 e5 Dh5 Sc6 Lc4 Sf6 Dxf7#', 'e4 e5 Df3 Sc6 Lc4 d6 Dxf7#', 'e4 e5 Lc4 Lc5 Dh5 Sf6 Dxf7#'],
    2: ['e4 e5 Sf3 d6 Lc4 Lg4 Sc3 g6 Sxe5 Lxd1 Lxf7+ Ke7 Sd5#', 'e4 e5 Sf3 Sc6 Lc4 Sd4 Sxe5 Dg5 Sxf7 Dxg2 Tf1 Dxe4+ Le2 Sf3#',
        'd4 e5 dxe5 Sc6 Sf3 De7 Lf4 Db4+ Ld2 Dxb2 Lc3 Lb4 Dd2 Lxc3 Dxc3 Dc1#'],
    3: ['e4 e5 Sf3 Sf6 Sxe5 Sc6 Sxc6 dxc6 d3 Lc5 Lg5 Sxe4 Lxd8 Lxf2+ Ke2 Lg4#', 'd4 f5 Lg5 h6 Lf4 g5 Lg3 f4 e3 h5 Ld3 Th6 Dxh5+ Txh5 Lg6#',
        'e4 c6 d4 d5 Sc3 dxe4 Sxe4 Sf6 Dd3 e5 dxe5 Da5+ Ld2 Dxe5 0-0-0 Sxe4 Dd8+ Kxd8 Lg5+ Kc7 Ld8#',
        'e4 e5 Sf3 d6 Lc4 Sc6 Sc3 Lg4 h3 Lh5 Sxe5 Lxd1 Lxf7+ Ke7 Sd5#'],
}


def gen_partien():
    for lv, games in GAMES.items():
        pool = []
        for g in games:
            mv = g.split()
            b = chess.Board()
            caps = 0
            for z in mv:
                m = P.parse_de(b, z)
                if b.is_capture(m):
                    caps += 1
                b.push(m)
            assert b.is_checkmate(), g
            last = b.peek()
            winner = 'Weiß' if b.turn == chess.BLACK else 'Schwarz'
            e = {'m': mv, 'f': b.fen(), 'win': winner, 'pc': P.DE_NAME[b.piece_type_at(last.to_square)], 'sq': SN(last.to_square),
                 'n': (len(mv) + 1) // 2, 'cap': caps, 'za': '|'.join(P.de_alts(chess.Board(b.fen()) if False else _before(mv), last))}
            # Fehlerzug des Verlierers: danach erzwingt der Gewinner Matt in höchstens 2 Zügen
            if lv >= 2:
                err = None
                bb = chess.Board()
                for i, z in enumerate(mv):
                    m = P.parse_de(bb, z)
                    loser_moves = (bb.turn == chess.WHITE) == (winner == 'Schwarz')
                    if loser_moves:
                        bb.push(m)
                        if P.forces_mate(bb, 2) and err is None:
                            err = i
                        bb.pop()
                    bb.push(m)
                assert err is not None, g
                e['err'] = err
                # Ablenker: andere Züge des Verlierers in der Partie, nach denen kein Matt in 2 erzwungen war
                bb = chess.Board()
                alt = []
                for i, z in enumerate(mv):
                    m = P.parse_de(bb, z)
                    loser_moves = (bb.turn == chess.WHITE) == (winner == 'Schwarz')
                    if loser_moves and i != err and i > 1:
                        bb.push(m)
                        if not P.forces_mate(bb, 2):
                            alt.append(i)
                        bb.pop()
                    bb.push(m)
                e['alt'] = alt
            pool.append(e)
        OUT['partie_%d' % lv] = pool
        print('partie', lv, len(pool))


def _before(mv):
    b = chess.Board()
    for z in mv[:-1]:
        b.push(P.parse_de(b, z))
    return b


SECTIONS = ['notation', 'tauschen', 'gabeln', 'spiess', 'abzug', 'fesselung', 'denken', 'matt_basics', 'erstickt', 'kpk', 'frei', 'fallen', 'italienisch', 'koenig', 'drohung', 'partien']

if __name__ == '__main__':
    t = time.time()
    path = os.environ.get('K3OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'klasse3_daten.json')
    if os.path.exists(path):
        OUT.update(json.load(open(path)))
    todo = sys.argv[1:] or SECTIONS
    for name in todo:
        if name not in ('kpk',) and KPK is None and name in ('frei',):
            pass
        globals()['gen_' + name]()
        json.dump(OUT, open(path, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('fertig in %.0fs' % (time.time() - t))
    if ENG:
        ENG.quit()
