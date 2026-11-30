#!/usr/bin/env python3
"""Prüfskript für das Schach-Arbeitsheft Klasse 3.

Liest die Aufgabendaten (const S3D={...}) aus
site/schach/einsteiger/arbeitsheft-klasse-3/index.html und prüft jede Stellung
und jede Lösung maschinell mit python-chess:

* jede Stellung ist legal (python-chess Board.is_valid, Seite am Zug passt),
* Matt-Aufgaben: Brute-Force, die angegebenen Lösungen sind genau alle Lösungen,
* Gabel, Spieß, Abzug, Fesselung: Motiv liegt vor, Zug ist legal, Materialgewinn
  wird mit einer vorsichtigen 4-Halbzug-Rechnung bestätigt; zusätzlich prüft
  Stockfish (falls installiert), dass kein anderer Zug ähnlich gut ist,
* Opposition, Quadratregel, König und Bauer: exakte Lösung durch eine eigene
  vollständige Endspieldatenbank König+Bauer gegen König (Retro-Rechnung),
* Notation: deutsche Schreibweise wird aus der Stellung neu berechnet,
* Partien und Eröffnungen: Züge werden nachgespielt, Fragen neu beantwortet.

Aufruf:  python3 pruefe_klasse3.py [Pfad/zur/index.html]
Benötigt: pip install chess   (optional: Stockfish unter /usr/games/stockfish)
"""
import json, os, re, sys, shutil
import chess
import chess.engine

VAL = {chess.PAWN: 1, chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9, chess.KING: 0}
DE_LET = {'N': 'S', 'B': 'L', 'R': 'T', 'Q': 'D', 'K': 'K'}
DE_NAME = {chess.KING: 'König', chess.QUEEN: 'Dame', chess.ROOK: 'Turm', chess.BISHOP: 'Läufer', chess.KNIGHT: 'Springer', chess.PAWN: 'Bauer'}
LET2PT = {'k': chess.KING, 'q': chess.QUEEN, 'r': chess.ROOK, 'b': chess.BISHOP, 'n': chess.KNIGHT, 'p': chess.PAWN}

# ---------------------------------------------------------------- Notation

def de_san(board, move):
    """Kurze deutsche Notation (S, L, T, D, K; 0-0)."""
    s = board.san(move)
    if s.startswith('O-O'):
        return s.replace('O', '0')
    return ''.join(DE_LET.get(c, c) for c in s)


def de_long(board, move):
    if board.is_castling(move):
        return de_san(board, move)
    p = board.piece_at(move.from_square)
    let = '' if p.piece_type == chess.PAWN else DE_LET[p.symbol().upper()]
    cap = board.is_capture(move)
    s = let + chess.square_name(move.from_square) + ('x' if cap else '-') + chess.square_name(move.to_square)
    if move.promotion:
        s += '=' + DE_LET[chess.piece_symbol(move.promotion).upper()]
    board.push(move)
    sign = '#' if board.is_checkmate() else '+' if board.is_check() else ''
    board.pop()
    return s + sign


def de_alts(board, move):
    """Alle Schreibweisen, die als richtig gelten (Groß/Klein egal, JS vergleicht klein)."""
    out = []
    for s in (de_san(board, move), de_long(board, move)):
        base = s.rstrip('+#')
        sign = s[len(base):]
        for b in (base, base.replace('x', ':')):
            for v in (b + sign, b) if sign else (b,):
                out.append(v)
            if sign == '#':
                out.append(b + '++')
            if '=' in b:
                out.append(b.replace('=', '') + sign)
                out.append(b.replace('=', ''))
        if s.startswith('0-0'):
            out.append(s.replace('0', 'O'))
            out.append(s.replace('0', 'O').rstrip('+#'))
    seen = []
    for x in out:
        if x not in seen:
            seen.append(x)
    return seen


def parse_de(board, s):
    """Deutscher Zug -> chess.Move (über englische SAN)."""
    t = s.replace('0-0-0', 'O-O-O').replace('0-0', 'O-O')
    t = ''.join({'S': 'N', 'L': 'B', 'T': 'R', 'D': 'Q'}.get(c, c) for c in t)
    return board.parse_san(t)

# ---------------------------------------------------------------- Legalität

def legal_fen(fen):
    """Stellung legal? (Board.is_valid + sinnvolle Zusatzregeln)."""
    try:
        b = chess.Board(fen)
    except ValueError:
        return False, 'FEN unlesbar'
    if not b.is_valid():
        return False, 'ungültig: %s' % b.status()
    for color in (chess.WHITE, chess.BLACK):
        pawns = len(b.pieces(chess.PAWN, color))
        if pawns > 8:
            return False, 'zu viele Bauern'
        extra = 0
        for pt, n in ((chess.QUEEN, 1), (chess.ROOK, 2), (chess.BISHOP, 2), (chess.KNIGHT, 2)):
            extra += max(0, len(b.pieces(pt, color)) - n)
        if extra > 8 - pawns:
            return False, 'zu viele Figuren für die Bauernzahl'
        if len(chess.SquareSet(b.occupied_co[color])) > 16:
            return False, 'mehr als 16 Steine'
    return True, ''

# ---------------------------------------------------------------- Matt

def mate1_moves(b):
    out = []
    for m in b.legal_moves:
        if b.gives_check(m):
            b.push(m)
            if b.is_checkmate():
                out.append(m)
            b.pop()
    return out


def forces_mate(b, n):
    """Seite am Zug setzt in höchstens n Zügen matt (Brute-Force)."""
    if n <= 0:
        return False
    if n == 1:
        return bool(mate1_moves(b))
    for m in b.legal_moves:
        if key_mates(b, m, n):
            return True
    return False


def key_mates(b, m, n):
    """Zug m erzwingt Matt in höchstens n Zügen (m zählt als erster Zug)."""
    b.push(m)
    try:
        if b.is_checkmate():
            return True
        if n == 1:
            return False
        if b.is_stalemate() or b.is_insufficient_material():
            return False
        for r in list(b.legal_moves):
            b.push(r)
            ok = forces_mate(b, n - 1)
            b.pop()
            if not ok:
                return False
        return True
    finally:
        b.pop()


def mate_keys(b, n):
    return [m for m in b.legal_moves if key_mates(b, m, n)]


def is_smothered_mate(b):
    """b ist Matt durch Springer und alle Nachbarfelder des Königs sind eigene Steine (oder Rand)."""
    if not b.is_checkmate():
        return False
    k = b.king(b.turn)
    checkers = list(b.checkers())
    if len(checkers) != 1 or b.piece_type_at(checkers[0]) != chess.KNIGHT:
        return False
    for sq in chess.SquareSet(chess.BB_KING_ATTACKS[k]):
        p = b.piece_at(sq)
        if p is None or p.color != b.turn:
            return False
    return True

# ---------------------------------------------------------------- Material

def material(b, color):
    return sum(VAL[p.piece_type] for p in b.piece_map().values() if p.color == color)


def mat_diff(b):
    return material(b, chess.WHITE) - material(b, chess.BLACK)


def max_capture_value(b):
    """Größter Wert, den die Seite am Zug sofort schlagen kann (Matt = 100)."""
    best = 0
    for m in b.legal_moves:
        if b.is_capture(m):
            cp = b.piece_at(m.to_square)
            v = VAL[cp.piece_type] if cp else 1
            best = max(best, v)
    return best


def wins_material(b, move, need=2):
    """Vorsichtige Prüfung: Nach move gewinnt Weiß gegen jede Antwort mindestens need Punkte.
    Rechnung: move, jede schwarze Antwort, beste weiße Antwort (Schlag oder Matt),
    danach darf Schwarz noch einmal das Wertvollste schlagen, das es schlagen kann."""
    start = mat_diff(b)
    b.push(move)
    try:
        if b.is_checkmate():
            return True
        if b.is_stalemate():
            return False
        for r in list(b.legal_moves):
            b.push(r)
            ok = False
            for c in list(b.legal_moves):
                b.push(c)
                if b.is_checkmate():
                    ok = True
                else:
                    net = mat_diff(b) - start - max_capture_value(b)
                    if net >= need:
                        ok = True
                b.pop()
                if ok:
                    break
            b.pop()
            if not ok:
                return False
        return True
    finally:
        b.pop()


def attacked_black_targets(b, sq):
    """Schwarze Steine, die die weiße Figur auf sq angreift."""
    return [t for t in b.attacks(sq) if b.color_at(t) == chess.BLACK]


def defended(b, sq):
    """Wird der Stein auf sq von einer eigenen Figur gedeckt?"""
    c = b.color_at(sq)
    return bool(b.attackers(c, sq))

# ---------------------------------------------------------------- König+Bauer gegen König

class KPK:
    """Vollständige Lösung König+Bauer (weiß) gegen König durch Rückwärtsrechnung.
    win(fen) -> True (Weiß gewinnt) / False (Remis)."""

    def __init__(self):
        self.N = [[t for t in range(64) if t != s and max(abs((t & 7) - (s & 7)), abs((t >> 3) - (s >> 3))) == 1] for s in range(64)]
        self.adj = [[False] * 64 for _ in range(64)]
        for s in range(64):
            for t in self.N[s]:
                self.adj[s][t] = True
        self._solve()

    @staticmethod
    def patt(p):
        out = []
        f = p & 7
        if f > 0:
            out.append(p + 7)
        if f < 7:
            out.append(p + 9)
        return out

    def _slider(self, sq, wk, dirs):
        out = set()
        f0, r0 = sq & 7, sq >> 3
        for df, dr in dirs:
            f, r = f0 + df, r0 + dr
            while 0 <= f < 8 and 0 <= r < 8:
                t = r * 8 + f
                out.add(t)
                if t == wk:
                    break
                f += df
                r += dr
        return out

    def promo_win(self, wk, bk, q, piece):
        """Schwarz am Zug nach Umwandlung auf q. Sieg, außer Schwarz schlägt die neue Figur oder ist patt."""
        dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
        if piece == 'q':
            dirs += [(1, 1), (1, -1), (-1, 1), (-1, -1)]
        att = self._slider(q, wk, dirs)
        check = bk in att
        moves = 0
        for t in self.N[bk]:
            if self.adj[wk][t] or t == wk:
                continue
            if t == q:
                if not self.adj[wk][q]:
                    return False  # Schwarz schlägt die neue Figur
                continue
            if t in att:
                continue
            moves += 1
        if moves == 0 and not check:
            return False  # patt
        return True  # KDK / KTK ist gewonnen (auch Matt)

    def _solve(self):
        N, adj = self.N, self.adj
        size = 64 * 64 * 64
        self.ww = bytearray(size)  # Weiß am Zug gewinnt
        self.bw = bytearray(size)  # Schwarz am Zug, Weiß gewinnt
        self.valid_w = bytearray(size)
        self.valid_b = bytearray(size)
        succ_w, succ_b = {}, {}
        for wk in range(64):
            for bk in range(64):
                if wk == bk or adj[wk][bk]:
                    continue
                for p in range(8, 56):
                    if p == wk or p == bk:
                        continue
                    i = (wk * 64 + bk) * 64 + p
                    pa = self.patt(p)
                    # Weiß am Zug: schwarzer König darf nicht im Schach stehen
                    if bk not in pa:
                        self.valid_w[i] = 1
                        lst, promo = [], False
                        for t in N[wk]:
                            if t == p or adj[t][bk]:
                                continue
                            lst.append((t * 64 + bk) * 64 + p)
                        one = p + 8
                        if one != wk and one != bk:
                            if one >= 56:
                                if self.promo_win(wk, bk, one, 'q') or self.promo_win(wk, bk, one, 'r'):
                                    promo = True
                            else:
                                lst.append((wk * 64 + bk) * 64 + one)
                                two = p + 16
                                if 8 <= p < 16 and two != wk and two != bk:
                                    lst.append((wk * 64 + bk) * 64 + two)
                        if promo:
                            self.ww[i] = 1
                        succ_w[i] = lst
                    # Schwarz am Zug
                    self.valid_b[i] = 1
                    lst, draw = [], False
                    for t in N[bk]:
                        if adj[t][wk] or t == wk or t in pa:
                            continue
                        if t == p:
                            if not adj[wk][p]:
                                draw = True
                            continue
                        lst.append((wk * 64 + t) * 64 + p)
                    if draw:
                        succ_b[i] = None
                    elif not lst:
                        if bk in pa:
                            self.bw[i] = 1  # Matt
                        succ_b[i] = None
                    else:
                        succ_b[i] = lst
        changed = True
        while changed:
            changed = False
            for i, lst in succ_b.items():
                if lst is None or self.bw[i]:
                    continue
                if all(self.ww[j] for j in lst):
                    self.bw[i] = 1
                    changed = True
            for i, lst in succ_w.items():
                if self.ww[i]:
                    continue
                if any(self.bw[j] for j in lst):
                    self.ww[i] = 1
                    changed = True

    def win(self, fen):
        b = chess.Board(fen)
        pm = b.piece_map()
        assert len(pm) == 3, fen
        wk, bk = b.king(chess.WHITE), b.king(chess.BLACK)
        ps = list(b.pieces(chess.PAWN, chess.WHITE))
        assert len(ps) == 1, fen
        i = (wk * 64 + bk) * 64 + ps[0]
        if b.turn == chess.WHITE:
            assert self.valid_w[i], fen
            return bool(self.ww[i])
        assert self.valid_b[i], fen
        return bool(self.bw[i])

    def winning_moves(self, fen):
        """Alle weißen Züge, nach denen Weiß gewinnt (Weiß am Zug)."""
        b = chess.Board(fen)
        out = []
        for m in b.legal_moves:
            b.push(m)
            if m.promotion:
                ok = m.promotion in (chess.QUEEN, chess.ROOK) and self.promo_win(b.king(chess.WHITE), b.king(chess.BLACK), m.to_square, 'q' if m.promotion == chess.QUEEN else 'r')
            elif len(b.piece_map()) < 3:
                ok = False
            else:
                ok = self.win(b.fen())
            b.pop()
            if ok:
                out.append(m)
        return out

    def drawing_moves(self, fen):
        """Alle schwarzen Züge, nach denen Schwarz Remis hält (Schwarz am Zug)."""
        b = chess.Board(fen)
        out = []
        for m in b.legal_moves:
            b.push(m)
            ok = len(b.piece_map()) < 3 or not self.win(b.fen())
            b.pop()
            if ok:
                out.append(m)
        return out

# ---------------------------------------------------------------- Stockfish

SF_PATHS = ['/usr/games/stockfish', '/usr/bin/stockfish', '/usr/local/bin/stockfish']


def open_engine():
    for p in SF_PATHS + [shutil.which('stockfish') or '']:
        if p and os.path.exists(p):
            return chess.engine.SimpleEngine.popen_uci(p)
    return None


def sf_scores(eng, b, depth=16, n=12):
    n = min(n, b.legal_moves.count())
    try:
        eng.configure({'Clear Hash': None})  # gleiche Ergebnisse unabhängig von früheren Analysen
    except Exception:
        pass
    infos = eng.analyse(b, chess.engine.Limit(depth=depth), multipv=n)
    out = []
    for inf in infos:
        sc = inf['score'].pov(b.turn).score(mate_score=100000)
        out.append((inf['pv'][0], sc))
    return out


def sf_only(eng, b, good, margin=150, gap=200, depth=18):
    """Stockfish bestätigt: bester Zug ist in good, kein Zug außerhalb good ist ähnlich gut."""
    sc = sf_scores(eng, b, depth=depth)
    if not sc:
        return False
    best = sc[0][1]
    if sc[0][0] not in good:
        return False
    others = [s for m, s in sc if m not in good]
    for m, s in sc:
        if s >= best - margin and m not in good:
            return False
    if others:
        return best - max(others) >= gap
    return len(sc) == b.legal_moves.count() or best - sc[-1][1] >= gap

# ================================================================ Prüfung der HTML-Daten

ERR = []
CNT = {'stellungen': 0, 'loesungen': 0}


def fail(key, i, msg):
    ERR.append('%s[%d]: %s' % (key, i, msg))


def sqs(s):
    return sorted(x for x in re.split(r'[ |]', s) if x)


def load(path):
    html = open(path, encoding='utf-8').read()
    m = re.search(r'const S3D=(\{.*?\});\n', html, re.S)
    if not m:
        sys.exit('S3D nicht gefunden')
    return json.loads(m.group(1)), html


def check_pos(key, i, fen, turn=None):
    ok, why = legal_fen(fen)
    CNT['stellungen'] += 1
    if not ok:
        fail(key, i, 'illegale Stellung %s (%s)' % (fen, why))
        return None
    b = chess.Board(fen)
    if turn and ('w' if b.turn else 'b') != turn:
        fail(key, i, 'falsche Seite am Zug')
    return b


def dests(moves):
    return sorted(set(chess.square_name(m.to_square) for m in moves))



# ---------------------------------------------------------------- Motive (Definitionen wie im Heft erklärt)

SN = chess.square_name
SQ = chess.parse_square


def safe_after(b, m):
    b.push(m)
    s = not b.is_attacked_by(chess.BLACK, m.to_square)
    b.pop()
    return s


def fork_targets(b, m, mover_val):
    b.push(m)
    out = []
    for t in b.attacks(m.to_square):
        p = b.piece_at(t)
        if p and p.color == chess.BLACK and p.piece_type != chess.PAWN:
            if p.piece_type == chess.KING or VAL[p.piece_type] > mover_val or not defended(b, t):
                out.append(t)
    b.pop()
    return out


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
    if b.piece_type_at(m.from_square) != chess.QUEEN or b.is_capture(m) or not safe_after(b, m):
        return False
    b.push(m)
    t = [x for x in b.attacks(m.to_square) if b.color_at(x) == chess.BLACK and b.piece_type_at(x) != chess.PAWN and (b.piece_type_at(x) == chess.KING or not defended(b, x))]
    b.pop()
    return len(t) >= 2


def skewer(b, m):
    pt = b.piece_type_at(m.from_square)
    if pt not in (chess.BISHOP, chess.ROOK, chess.QUEEN) or b.is_capture(m) or not safe_after(b, m):
        return False
    b.push(m)
    try:
        s = m.to_square
        for t in b.attacks(s):
            p = b.piece_at(t)
            if not p or p.color != chess.BLACK:
                continue
            df, dr = (t & 7) - (s & 7), (t >> 3) - (s >> 3)
            sf, sr = (df > 0) - (df < 0), (dr > 0) - (dr < 0)
            f, r = (t & 7) + sf, (t >> 3) + sr
            while 0 <= f < 8 and 0 <= r < 8:
                q = r * 8 + f
                pq = b.piece_at(q)
                if pq:
                    if pq.color == chess.BLACK and pq.piece_type != chess.PAWN:
                        big = p.piece_type == chess.KING or VAL[p.piece_type] > VAL[pq.piece_type]
                        if big and (not defended(b, q) or VAL[pq.piece_type] > VAL[pt]):
                            return True
                    break
                f += sf
                r += sr
        return False
    finally:
        b.pop()


def disc_attack(b, m, check_only=False):
    before = {}
    for ls, p in b.piece_map().items():
        if p.color == chess.WHITE and ls != m.from_square and p.piece_type in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            before[ls] = set(b.attacks(ls))
    b.push(m)
    try:
        for ls, att in before.items():
            if b.piece_at(ls) is None:
                continue
            for t in set(b.attacks(ls)) - att:
                q = b.piece_at(t)
                if q and q.color == chess.BLACK:
                    if check_only and q.piece_type != chess.KING:
                        continue
                    if q.piece_type in (chess.KING, chess.QUEEN, chess.ROOK) or not defended(b, t):
                        return True
        return False
    finally:
        b.pop()


def disc_check(b, m):
    b.push(m)
    r = b.is_check() and any(c != m.to_square for c in b.checkers())
    b.pop()
    return r


def double_check(b, m):
    b.push(m)
    r = b.is_check() and len(b.checkers()) == 2
    b.pop()
    return r


def pawn_on_pinned(b, m):
    if b.piece_type_at(m.from_square) != chess.PAWN or m.promotion:
        return False
    b.push(m)
    try:
        return any(b.color_at(t) == chess.BLACK and b.piece_type_at(t) in (chess.KNIGHT, chess.BISHOP, chess.ROOK) and b.is_pinned(chess.BLACK, t) for t in b.attacks(m.to_square))
    finally:
        b.pop()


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


def between_one(b, ls, ts):
    pt = b.piece_type_at(ls)
    if not chess.BB_RAYS[ls][ts]:
        return None
    straight = (ls & 7) == (ts & 7) or (ls >> 3) == (ts >> 3)
    if straight and pt not in (chess.ROOK, chess.QUEEN):
        return None
    if not straight and pt not in (chess.BISHOP, chess.QUEEN):
        return None
    occ = [s for s in chess.SquareSet(chess.between(ls, ts)) if b.piece_at(s)]
    if len(occ) == 1 and b.color_at(occ[0]) == chess.WHITE:
        return occ[0]
    return None


def blockers(b, types):
    res = []
    for ls, p in b.piece_map().items():
        if p.color == chess.WHITE and p.piece_type in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            for ts, q in b.piece_map().items():
                if q.color == chess.BLACK and q.piece_type in types:
                    x = between_one(b, ls, ts)
                    if x is not None:
                        res.append((x, ls, ts))
    return res


def passed(b, sq):
    p = b.piece_at(sq)
    if not p or p.piece_type != chess.PAWN:
        return False
    f, r = sq & 7, sq >> 3
    for s in b.pieces(chess.PAWN, not p.color):
        if abs((s & 7) - f) <= 1 and (((s >> 3) > r) if p.color == chess.WHITE else ((s >> 3) < r)):
            return False
    return True


def passers(b, color):
    return sorted(SN(s) for s in b.pieces(chess.PAWN, color) if passed(b, s))


def opp(a, b):
    return ((a & 7) == (b & 7) and abs((a >> 3) - (b >> 3)) == 2) or ((a >> 3) == (b >> 3) and abs((a & 7) - (b & 7)) == 2)


def in_square(p, bk):
    f, r = p & 7, p >> 3
    if r == 1:
        r = 2
    return abs((bk & 7) - f) <= 7 - r and (bk >> 3) >= r


def quad_rule(p, bk, white):
    if white:
        return in_square(p, bk)
    return any(in_square(p, t) for t in range(64) if chess.square_distance(t, bk) <= 1)


def classify(b, m):
    chk, cap = b.gives_check(m), b.is_capture(m)
    if chk and not cap:
        return 'Schach'
    if cap and not chk:
        return 'Schlagen'
    if chk or cap:
        return None
    pt = b.piece_type_at(m.from_square)
    b.push(m)
    try:
        thr = [t for t in b.attacks(m.to_square) if b.color_at(t) == chess.BLACK and b.piece_type_at(t) != chess.KING and (VAL[b.piece_type_at(t)] > VAL[pt] or not defended(b, t))]
        return 'Drohen' if thr and not b.is_attacked_by(chess.BLACK, m.to_square) else None
    finally:
        b.pop()


def dest_set(moves):
    return sorted(set(SN(m.to_square) for m in moves))


def dest_unique(b, good, frm=None):
    ds = set(m.to_square for m in good)
    return all(m in good for m in b.legal_moves if m.to_square in ds and (frm is None or m.from_square in frm))


def play_de(moves):
    b = chess.Board()
    for z in moves:
        b.push(parse_de(b, z))
    return b

# ---------------------------------------------------------------- Prüfungen je Aufgabenpool

TACTIC = {  # Pool: (Motiv, Zugfilter, markiert?, nötiger Gewinn)
    'gabel_s1': (knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT, True, 2),
    'gabel_s2': (knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT, True, 2),
    'gabel_s3': (knight_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.KNIGHT, False, 2),
    'gabel_b': (pawn_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.PAWN, False, 2),
    'gabel_d': (queen_fork, lambda b, m: b.piece_type_at(m.from_square) == chess.QUEEN, True, 2),
    'gabel_mix': (lambda b, m: knight_fork(b, m) or pawn_fork(b, m) or queen_fork(b, m), lambda b, m: True, False, 2),
    'spiess_t': (skewer, lambda b, m: b.piece_type_at(m.from_square) == chess.ROOK, True, 2),
    'spiess_l': (skewer, lambda b, m: b.piece_type_at(m.from_square) in (chess.BISHOP, chess.QUEEN), True, 2),
    'spiess_mix': (skewer, lambda b, m: True, False, 2),
    'abzug_2': (disc_attack, lambda b, m: True, True, 2),
    'abzug_3': (disc_attack, lambda b, m: True, False, 2),
    'abzugschach_3': (disc_check, lambda b, m: True, False, 4),
    'fessel_1': (pawn_on_pinned, lambda b, m: b.piece_type_at(m.from_square) == chess.PAWN, False, 2),
    'fessel_2': (cap_defended_by_pinned, lambda b, m: True, False, 2),
    'fessel_3': (lambda b, m: pawn_on_pinned(b, m) or cap_defended_by_pinned(b, m), lambda b, m: True, False, 2),
}


def chk_tactic(key, i, e, b, eng):
    motif, filt, marked, need = TACTIC[key]
    if b.is_check() or mate1_moves(b):
        fail(key, i, 'Stellung mit Schach oder Matt in 1')
    good = [m for m in b.legal_moves if filt(b, m) and motif(b, m) and wins_material(b, m, need)]
    if not good:
        return fail(key, i, 'kein Motivzug gefunden')
    if '|'.join(dest_set(good)) != e['a']:
        return fail(key, i, 'Lösung %s, berechnet %s' % (e['a'], dest_set(good)))
    frs = set(m.from_square for m in good)
    if marked and (len(frs) != 1 or SN(list(frs)[0]) != e['mk']):
        fail(key, i, 'markierte Figur stimmt nicht')
    if not dest_unique(b, good, frs if marked else None):
        fail(key, i, 'Zielfeld nicht eindeutig')
    if eng and not sf_only(eng, b, set(good)):
        fail(key, i, 'Stockfish: ein anderer Zug ist ähnlich gut')
    CNT['loesungen'] += 1


def chk_mate(key, i, e, b, n, smother=False, philidor=False):
    if b.is_check():
        fail(key, i, 'Weiß steht im Schach / Schwarz im Schach')
    if n == 1:
        ks = mate1_moves(b)
    else:
        if mate1_moves(b):
            fail(key, i, 'es gibt schon ein Matt in 1')
        ks = mate_keys(b, n)
    if not ks or '|'.join(dest_set(ks)) != e['a']:
        return fail(key, i, 'Matt-Lösung %s, Brute-Force %s' % (e['a'], dest_set(ks)))
    if not dest_unique(b, ks, set(m.from_square for m in ks) if philidor else None):
        fail(key, i, 'Zielfeld nicht eindeutig')
    if smother:
        for m in ks:
            b.push(m)
            if not is_smothered_mate(b):
                fail(key, i, 'kein ersticktes Matt')
            b.pop()
    if philidor:
        k = ks[0]
        if len(ks) != 1 or b.piece_type_at(k.from_square) != chess.QUEEN or not b.gives_check(k):
            fail(key, i, 'kein Damenopfer')
        b.push(k)
        for r in list(b.legal_moves):
            b.push(r)
            for m in mate1_moves(b):
                b.push(m)
                if not is_smothered_mate(b):
                    fail(key, i, 'Fortsetzung kein ersticktes Matt')
                b.pop()
            b.pop()
        b.pop()
    CNT['loesungen'] += 1


def run_checks(D, kpk, eng):
    NAMES = set(DE_NAME.values())
    for key, pool in D.items():
        if not pool:
            fail(key, 0, 'leerer Pool')
        for i, e in enumerate(pool):
            b = None
            if isinstance(e, dict) and 'f' in e:
                b = check_pos(key, i, e['f'])
                if b is None:
                    continue
                b = chess.Board(e['f'])
            ok = CNT['loesungen']
            if key in TACTIC:
                chk_tactic(key, i, e, b, eng)
            elif key == 'not_wo':
                sq = list(b.pieces(chess.KNIGHT, chess.WHITE))
                if len(sq) != 1 or SN(sq[0]) != e['a']:
                    fail(key, i, 'Springerfeld falsch')
            elif key == 'not_welche':
                if DE_NAME[b.piece_type_at(SQ(e['sq']))] != e['a']:
                    fail(key, i, 'Figur falsch')
            elif key in ('not_werzieht', 'not_zusatz'):
                m = parse_de(b, e['z'])
                if SN(m.from_square) != e['a'] or de_san(b, m) != e['z']:
                    fail(key, i, 'Zug/Figur falsch')
                if key == 'not_zusatz' and len(e['z'].rstrip('+#').replace('x', '')) != 4:
                    fail(key, i, 'kein Zusatz nötig')
            elif key.startswith('not_schreib'):
                m = chess.Move(SQ(e['fr']), SQ(e['to']))
                if m not in b.legal_moves:
                    fail(key, i, 'Zug illegal')
                elif '|'.join(de_alts(b, m)) != e['a'] or de_san(b, m) != e['z']:
                    fail(key, i, 'Notation falsch')
                elif key.endswith('matt') and len(mate1_moves(b)) != 1:
                    fail(key, i, 'Matt nicht eindeutig')
                elif key.endswith('matt') and not e['z'].endswith('#'):
                    fail(key, i, 'kein Matt')
                elif key.endswith('check') and not e['z'].endswith('+'):
                    fail(key, i, 'kein Schach')
                elif key.endswith('cap') and 'x' not in e['z']:
                    fail(key, i, 'kein Schlag')
            elif key == 'not_geschlagen':
                m = parse_de(b, e['z'])
                if not b.is_capture(m) or DE_NAME[b.piece_type_at(m.to_square)] != e['a']:
                    fail(key, i, 'geschlagene Figur falsch')
            elif key == 'not_nachsp':
                bb = play_de(e['m'])
                last = bb.peek()
                p = bb.piece_at(last.to_square)
                if SN(last.to_square) != e['a'] or ('w' if p.color else 'b') + p.symbol().lower() != e['pc']:
                    fail(key, i, 'Nachspielen falsch')
                CNT['stellungen'] += 1
            elif key.startswith('tausch_rechnen'):
                for x in e['g'] + e['l']:
                    if x not in 'pnbrq':
                        fail(key, i, 'unbekannte Figur')
            elif key in ('tausch_brett_rc', 'tausch_brett_frei'):
                caps = [m for m in b.legal_moves if b.is_capture(m)]
                m = chess.Move(SQ(e['fr']), SQ(e['to']))
                if b.is_check() or caps != [m]:
                    fail(key, i, 'Schlag nicht eindeutig')
                    continue
                if b.gives_check(m):
                    fail(key, i, 'Schlag gibt Schach')
                g = VAL[b.piece_type_at(m.to_square)]
                b.push(m)
                rcs = [r for r in b.legal_moves if r.to_square == m.to_square]
                if any(b.is_capture(r) and r.to_square != m.to_square for r in b.legal_moves):
                    fail(key, i, 'Schwarz hat andere Schläge')
                l = 0
                if e['rc']:
                    if len(rcs) != 1:
                        fail(key, i, 'Zurückschlagen nicht eindeutig')
                    else:
                        b.push(rcs[0])
                        if any(c.to_square == m.to_square for c in b.legal_moves):
                            fail(key, i, 'Weiß könnte erneut schlagen')
                        b.pop()
                        l = VAL[b.piece_type_at(m.to_square)]
                elif rcs:
                    fail(key, i, 'Schwarz kann doch zurückschlagen')
                b.pop()
                v = 'ja' if g > l else 'nein' if g < l else 'ausgeglichen'
                if (g, l, v) != (e['g'], e['l'], e['a']):
                    fail(key, i, 'Tauschrechnung falsch')
            elif key == 'tausch_best':
                tg = {}
                for m in b.legal_moves:
                    if b.is_capture(m):
                        tg.setdefault(m.to_square, []).append(m)
                res = {}
                for t, ms in tg.items():
                    if len(ms) != 1:
                        fail(key, i, 'mehrere Schläger')
                        continue
                    m = ms[0]
                    b.push(m)
                    net = VAL[b.piece_type_at(t)]
                    rcs = [r for r in b.legal_moves if r.to_square == t]
                    if rcs:
                        b.push(rcs[0])
                        if any(c.to_square == t for c in b.legal_moves):
                            fail(key, i, 'Tauschkette zu lang')
                        b.pop()
                        net -= VAL[b.piece_type_at(t)]
                    b.pop()
                    res[t] = (net, m)
                vals = sorted((v[0] for v in res.values()), reverse=True)
                bt = max(res, key=lambda t: res[t][0])
                if SN(bt) != e['a'] or len(vals) < 2 or vals[0] - vals[1] < 2:
                    fail(key, i, 'bester Schlag falsch')
                elif eng and not sf_only(eng, b, {res[bt][1]}, margin=100, gap=150):
                    fail(key, i, 'Stockfish widerspricht')
            elif key == 'denk_art':
                m = chess.Move(SQ(e['fr']), SQ(e['to']))
                if m not in b.legal_moves or classify(b, m) != e['a'] or de_san(b, m) != e['z']:
                    fail(key, i, 'Einordnung falsch')
            elif key == 'denk_schach':
                if sum(1 for m in b.legal_moves if b.gives_check(m)) != e['a']:
                    fail(key, i, 'Schachzahl falsch')
            elif key == 'denk_schlag':
                if sum(1 for m in b.legal_moves if b.is_capture(m)) != e['a']:
                    fail(key, i, 'Schlagzahl falsch')
            elif key == 'denk_best':
                m = chess.Move.from_uci(e['mv'][0])
                if SN(m.to_square) != e['a'] or not dest_unique(b, [m]):
                    fail(key, i, 'Zielfeld falsch')
                elif not (b.gives_check(m) or b.is_capture(m)):
                    fail(key, i, 'bester Zug weder Schach noch Schlag')
                elif eng and not sf_only(eng, b, {m}):
                    fail(key, i, 'Stockfish: nicht eindeutig bester Zug')
            elif key == 'kdk_status':
                s = 'Matt' if b.is_checkmate() else 'Patt' if b.is_stalemate() else 'weder noch'
                if s != e['a'] or b.turn != chess.BLACK:
                    fail(key, i, 'Status falsch')
            elif key == 'kdk_patt':
                q = SQ(e['mk'])
                st = []
                for m in b.legal_moves:
                    if m.from_square == q:
                        b.push(m)
                        if b.is_stalemate():
                            st.append(SN(m.to_square))
                        b.pop()
                if ' '.join(sorted(st)) != e['a'] or b.piece_type_at(q) != chess.QUEEN:
                    fail(key, i, 'Pattfelder falsch')
            elif key in ('kdk_matt1', 'kdk_falle', 'ktk_matt1', 'ktk_matt1b'):
                chk_mate(key, i, e, b, 1)
                if key == 'kdk_falle':
                    st = 0
                    for m in b.legal_moves:
                        b.push(m)
                        st += b.is_stalemate()
                        b.pop()
                    if st < 2:
                        fail(key, i, 'keine Patt-Falle')
            elif key in ('kdk_matt2', 'ktk_matt2', 'matt2_1', 'matt2_1b', 'matt2_2', 'matt2_3'):
                chk_mate(key, i, e, b, 2)
            elif key in ('erstickt_1', 'erstickt_2'):
                chk_mate(key, i, e, b, 1, smother=True)
            elif key == 'erstickt_3':
                chk_mate(key, i, e, b, 2, philidor=True)
            elif key == 'ktk_felder':
                if b.turn != chess.BLACK or b.legal_moves.count() != e['a']:
                    fail(key, i, 'Felderzahl falsch')
            elif key == 'opp_jn':
                y = opp(b.king(chess.WHITE), b.king(chess.BLACK))
                if ('ja' if y else 'nein') != e['a']:
                    fail(key, i, 'Opposition falsch')
            elif key == 'opp_klick':
                wk, bk = b.king(chess.WHITE), b.king(chess.BLACK)
                good = [m for m in b.legal_moves if m.from_square == wk and opp(m.to_square, bk)]
                if '|'.join(dest_set(good)) != e['a'] or not dest_unique(b, good, {wk}):
                    fail(key, i, 'Oppositionsfeld falsch')
            elif key == 'kpk_wr':
                w = kpk.win(e['f'])
                if w != e['w'] or e['a'] != ('Weiß gewinnt' if w else 'Remis') or b.turn != chess.WHITE:
                    fail(key, i, 'Endspielergebnis falsch')
            elif key == 'kpk_zug_w':
                good = kpk.winning_moves(e['f'])
                if len(good) != 1 or SN(good[0].to_square) != e['a'] or not dest_unique(b, good):
                    fail(key, i, 'Gewinnzug falsch')
            elif key == 'kpk_zug_s':
                good = kpk.drawing_moves(e['f'])
                if kpk.win(e['f']) or '|'.join(dest_set(good)) != e['a']:
                    fail(key, i, 'Remiszug falsch')
            elif key in ('quad_1', 'quad_2', 'quad_3'):
                p = list(b.pieces(chess.PAWN, chess.WHITE))[0]
                bk = b.king(chess.BLACK)
                white = b.turn == chess.WHITE
                catch = not kpk.win(e['f'])
                if ('ja' if catch else 'nein') != e['a']:
                    fail(key, i, 'Quadrat-Ergebnis falsch (Datenbank)')
                if quad_rule(p, bk, white) != catch:
                    fail(key, i, 'Quadratregel und Datenbank widersprechen sich')
                if key == 'quad_1':
                    f, r = p & 7, max(p >> 3, 2)
                    side = 1 if (bk & 7) >= f else -1
                    cells = sorted(SN(rr * 8 + f + side * k) for rr in range(r, 8) for k in range(0, 8 - r) if 0 <= f + side * k < 8)
                    if sorted(e['mg']) != cells or (bk in [SQ(c) for c in cells]) != catch:
                        fail(key, i, 'gelbes Quadrat falsch')
                if key != 'quad_3' and not white:
                    fail(key, i, 'falsche Seite am Zug')
            elif key == 'quad_klick':
                good = kpk.drawing_moves(e['f'])
                p = list(b.pieces(chess.PAWN, chess.WHITE))[0]
                into = [m for m in b.legal_moves if in_square(p, m.to_square)]
                if '|'.join(dest_set(good)) != e['a'] or set(into) != set(good) or b.turn != chess.BLACK:
                    fail(key, i, 'Quadrat-Klick falsch')
            elif key == 'frei_w':
                if ' '.join(passers(b, chess.WHITE)) != e['a']:
                    fail(key, i, 'Freibauern falsch')
            elif key == 'frei_s':
                if ' '.join(passers(b, chess.BLACK)) != e['a']:
                    fail(key, i, 'Freibauern falsch')
            elif key == 'frei_jn':
                if ('ja' if passed(b, SQ(e['mk'])) else 'nein') != e['a'] or b.piece_at(SQ(e['mk'])) != chess.Piece(chess.PAWN, chess.WHITE):
                    fail(key, i, 'Freibauer ja/nein falsch')
            elif key == 'frei_zahl':
                if [len(passers(b, chess.WHITE)), len(passers(b, chess.BLACK))] != e['a']:
                    fail(key, i, 'Freibauernzahl falsch')
            elif key == 'frei_neu':
                before = set(passers(b, chess.WHITE))
                good = []
                for m in b.legal_moves:
                    if b.piece_type_at(m.from_square) != chess.PAWN or m.promotion:
                        continue
                    b.push(m)
                    after = set(passers(b, chess.WHITE))
                    b.pop()
                    new = after - before
                    if SN(m.from_square) in before:
                        new.discard(SN(m.to_square))
                    if new:
                        good.append(m)
                if '|'.join(dest_set(good)) != e['a'] or not dest_unique(b, good):
                    fail(key, i, 'neuer Freibauer falsch')
            elif key == 'narren':
                bb = play_de(e['m'])
                ms = mate1_moves(bb)
                if bb.fen() != e['f'] or '|'.join(dest_set(ms)) != e['a'] or '|'.join(de_alts(bb, ms[0])) != e['za'] or len(ms) != 1:
                    fail(key, i, 'Narrenmatt falsch')
            elif key == 'schaefer':
                bb = play_de(e['m'])
                nb = bb.copy()
                nb.push(chess.Move.null())
                thr = mate1_moves(nb)
                if bb.fen() != e['f'] or '|'.join(dest_set(thr)) != e['thr'] or '|'.join(de_alts(nb, thr[0])) != e['tza']:
                    fail(key, i, 'Drohung falsch')
                for z in e['good'] + e['bad']:
                    m = parse_de(bb, z)
                    bb.push(m)
                    mt = bool(mate1_moves(bb))
                    bb.pop()
                    if mt != (z in e['bad']):
                        fail(key, i, 'Abwehrzug %s falsch eingeordnet' % z)
            elif key == 'narren_fehler':
                bb = play_de(e['m'])
                for z in e['good'] + e['bad']:
                    m = parse_de(bb, z)
                    bb.push(m)
                    mt = bool(mate1_moves(bb))
                    bb.pop()
                    if mt != (z in e['bad']):
                        fail(key, i, 'Zug %s falsch eingeordnet' % z)
            elif key.startswith('ital_'):
                bb = play_de(e['m'])
                if bb.fen() != e['f']:
                    fail(key, i, 'Stellung passt nicht zu den Zügen')
                k = e['k']
                if k == 'entw':
                    col = chess.WHITE if e['c'] == 'w' else chess.BLACK
                    st = ['b1', 'c1', 'f1', 'g1'] if e['c'] == 'w' else ['b8', 'c8', 'f8', 'g8']
                    n = sum(1 for s, p in bb.piece_map().items() if p.color == col and p.piece_type in (chess.KNIGHT, chess.BISHOP) and SN(s) not in st)
                    ok2 = n == e['a']
                elif k == 'att':
                    at = list(bb.attackers(chess.WHITE if e['c'] == 'w' else chess.BLACK, SQ(e['sq'])))
                    ok2 = len(at) == 1 and DE_NAME[bb.piece_type_at(at[0])] == e['a']
                elif k == 'feld':
                    ss = [s for s, p in bb.piece_map().items() if p.symbol() == e['pc'] and SN(s) not in e.get('nicht', [])]
                    ok2 = len(ss) == 1 and SN(ss[0]) == e['a']
                    # die Figur hat schon gezogen (steht nicht mehr auf einem Startfeld)
                    if e['a'] in [SN(x) for x, p in chess.Board().piece_map().items() if p.symbol() == e['pc']]:
                        ok2 = False
                elif k == 'ziel':
                    sets = [set(bb.attacks(SQ(s))) for s in e['von']]
                    common = set.intersection(*sets)
                    tg = [t for t in common if bb.color_at(t) == chess.BLACK and bb.piece_type_at(t) == chess.PAWN]
                    ok2 = len(tg) == 1 and SN(tg[0]) == e['a']
                elif k == 'zentrum':
                    ok2 = [sum(1 for s in ('d4', 'd5', 'e4', 'e5') if bb.piece_at(SQ(s)) == chess.Piece(chess.PAWN, c)) for c in (True, False)] == e['a']
                elif k == 'zahl_angr':
                    ok2 = [len(bb.attackers(chess.WHITE, SQ(e['sq']))), len(bb.attackers(chess.BLACK, SQ(e['sq'])))] == e['a']
                else:
                    ok2 = False
                if not ok2:
                    fail(key, i, 'Italienisch-Frage falsch (%s)' % k)
            elif key == 'ks_roch':
                K = b.king(chess.WHITE)
                a = 'kurz' if K == chess.G1 and b.piece_at(chess.F1) == chess.Piece(chess.ROOK, True) else 'lang' if K == chess.C1 and b.piece_at(chess.D1) == chess.Piece(chess.ROOK, True) else 'noch nicht' if K == chess.E1 else '?'
                if a != e['a']:
                    fail(key, i, 'Rochade falsch')
            elif key == 'ks_mauer':
                n = sum(1 for s in ('f2', 'g2', 'h2') if b.piece_at(SQ(s)) == chess.Piece(chess.PAWN, True))
                if n != e['a'] or b.king(chess.WHITE) != chess.G1:
                    fail(key, i, 'Bauernmauer falsch')
            elif key == 'ks_luft':
                k = b.king(chess.WHITE)
                fl = [s for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]) if (s >> 3) == 1 and b.piece_at(s) is None and not b.is_attacked_by(chess.BLACK, s)]
                if ('ja' if fl else 'nein') != e['a'] or (k >> 3) != 0:
                    fail(key, i, 'Luftloch falsch')
            elif key == 'ks_matt_jn':
                ms = mate1_moves(b)
                if b.turn != chess.BLACK or ('ja' if ms else 'nein') != e['a'] or any((m.to_square >> 3) != 0 for m in ms):
                    fail(key, i, 'Grundreihenmatt ja/nein falsch')
            elif key == 'ks_matt_klick':
                ms = mate1_moves(b)
                if b.turn != chess.BLACK or '|'.join(dest_set(ms)) != e['a'] or not dest_unique(b, ms):
                    fail(key, i, 'Grundreihenmatt falsch')
            elif key == 'ks_luftloch':
                nb = b.copy()
                nb.push(chess.Move.null())
                if mate1_moves(b) or not mate1_moves(nb):
                    fail(key, i, 'keine Mattdrohung')
                good = []
                for m in b.legal_moves:
                    if b.piece_type_at(m.from_square) == chess.PAWN and SN(m.from_square)[0] in 'fgh':
                        b.push(m)
                        if not mate1_moves(b):
                            good.append(m)
                        b.pop()
                if '|'.join(dest_set(good)) != e['a']:
                    fail(key, i, 'Luftloch-Zug falsch')
            elif key == 'dro_figur':
                nb = b.copy()
                nb.push(chess.Move.null())
                tg = set()
                for m in nb.legal_moves:
                    if nb.is_capture(m):
                        t = m.to_square
                        if VAL[nb.piece_type_at(t)] > VAL[nb.piece_type_at(m.from_square)] or not nb.attackers(chess.WHITE, t):
                            tg.add(SN(t))
                if sorted(tg) != [e['a']] or b.is_check() or nb.is_check():
                    fail(key, i, 'Drohung falsch')
            elif key == 'dro_matt':
                nb = b.copy()
                nb.push(chess.Move.null())
                ms = mate1_moves(nb)
                if mate1_moves(b) or '|'.join(dest_set(ms)) != e['a'] or not dest_unique(nb, ms):
                    fail(key, i, 'Mattdrohung falsch')
            elif key == 'dro_stop':
                nb = b.copy()
                nb.push(chess.Move.null())
                if not mate1_moves(nb):
                    fail(key, i, 'keine Mattdrohung')
                for z in [e['a']] + e['bad']:
                    m = parse_de(b, z)
                    b.push(m)
                    mt = bool(mate1_moves(b))
                    b.pop()
                    if mt != (z != e['a']):
                        fail(key, i, 'Zug %s falsch eingeordnet' % z)
                if e['a'] not in e['good']:
                    fail(key, i, 'Lösung nicht unter den guten Zügen')
            elif key.startswith('partie_'):
                bb = chess.Board()
                caps = 0
                for z in e['m']:
                    m = parse_de(bb, z)
                    caps += bb.is_capture(m)
                    bb.push(m)
                last = bb.pop()
                za = '|'.join(de_alts(bb, last))
                bb.push(last)
                ok2 = bb.is_checkmate() and bb.fen() == e['f'] and e['win'] == ('Weiß' if bb.turn == chess.BLACK else 'Schwarz')
                ok2 = ok2 and e['pc'] == DE_NAME[bb.piece_type_at(last.to_square)] and e['sq'] == SN(last.to_square)
                ok2 = ok2 and e['n'] == (len(e['m']) + 1) // 2 and e['cap'] == caps and e['za'] == za
                if not ok2:
                    fail(key, i, 'Partiedaten falsch')
                if 'err' in e:
                    # Fehlerzug: danach Matt in höchstens 2 erzwungen, davor nicht; Ablenker: kein erzwungenes Matt
                    bb = chess.Board()
                    for j, z in enumerate(e['m']):
                        m = parse_de(bb, z)
                        if j == e['err'] or j in e['alt']:
                            bb.push(m)
                            fm = forces_mate(bb, 2)
                            bb.pop()
                            if fm != (j == e['err']):
                                fail(key, i, 'Fehlerzug %d falsch' % j)
                        bb.push(m)
                    if len(e['alt']) < 2:
                        fail(key, i, 'zu wenige Ablenker')
                CNT['stellungen'] += 1
            elif key in ('abzug_geo', 'abzugschach_geo'):
                types = (chess.QUEEN,) if key == 'abzug_geo' else (chess.KING,)
                res = blockers(b, types)
                if b.is_check() or len(res) != 1 or SN(res[0][0]) != e['a'] or SN(res[0][1]) != e['ls'] or SN(res[0][2]) != e['ts']:
                    fail(key, i, 'Abzug-Figur falsch')
            elif key == 'doppelschach':
                x = SQ(e['mk'])
                good = [m for m in b.legal_moves if m.from_square == x and double_check(b, m)]
                res = blockers(b, (chess.KING,))
                if '|'.join(dest_set(good)) != e['a'] or len(res) != 1 or res[0][0] != x or not dest_unique(b, good, {x}):
                    fail(key, i, 'Doppelschach falsch')
            else:
                fail(key, i, 'kein Prüfer für diesen Pool')
                continue
            if CNT['loesungen'] == ok:
                CNT['loesungen'] += 1


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'site', 'schach', 'einsteiger', 'arbeitsheft-klasse-3', 'index.html')
    D, html = load(path)
    eng = open_engine()
    if eng is None:
        print('Hinweis: Stockfish nicht gefunden, die Zusatzprüfung „kein anderer Zug ist ähnlich gut“ entfällt.')
    print('Baue Endspieldatenbank König+Bauer gegen König ...', flush=True)
    kpk = KPK()
    run_checks(D, kpk, eng)
    if eng:
        eng.quit()
    print('Geprüfte Stellungen: %d, geprüfte Lösungen: %d' % (CNT['stellungen'], CNT['loesungen']))
    if ERR:
        print('FEHLER (%d):' % len(ERR))
        for e in ERR[:200]:
            print('  ' + e)
        sys.exit(1)
    print('ALLES OK: alle Stellungen legal, alle Lösungen bestätigt.')


if __name__ == '__main__':
    main()
