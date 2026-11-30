#!/usr/bin/env python3
"""Prüfskript für das Schach-Arbeitsheft Klasse 4.

Liest die Aufgabendaten (JSON zwischen /*K4DATA*/ und /*K4END*/) aus
site/schach/einsteiger/arbeitsheft-klasse-4/index.html und prüft jede Stellung
und jede Lösung maschinell mit python-chess:

* Legalität jeder Stellung (Board.is_valid, Seite am Zug, keine unmöglichen Schachs)
* Matt-Aufgaben per Brute-Force: angegebene Lösung setzt matt, es gibt keine
  weiteren Lösungen außer den angegebenen (alle Lösungsfelder werden gewertet)
* Taktik: Alpha-Beta-Suche mit Materialbilanz und Ruhesuche, Gewinn real,
  andere Züge gewinnen nichts, Motiv liegt vor (Überlastung, Ablenkung, ...)
* Dauerschach: vollständige Suche im Schachgraphen (Weiß kann ewig Schach geben)
* Endspiele (Dame gegen Bauer, Turm und Freibauer): Lichess-Tablebase (Syzygy)
* Strategie (Bauernstruktur, Läufer, Vorposten, offene Linien): Regeln maschinell
* Eröffnungen und Partien: alle Züge werden nachgespielt
* Notation: deutsche Kurzschrift aus python-chess abgeleitet

Aufruf:  python3 pruefe_klasse4.py [pfad/zur/index.html]
Benötigt: pip install chess
"""
import json, os, re, sys, time, urllib.request, urllib.parse
import chess

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_HTML = os.path.normpath(os.path.join(HERE, '..', '..', 'site', 'schach', 'einsteiger', 'arbeitsheft-klasse-4', 'index.html'))
TB_CACHE = '/tmp/k4_tablebase_cache.json'

VAL = {chess.PAWN: 1, chess.KNIGHT: 3, chess.BISHOP: 3, chess.ROOK: 5, chess.QUEEN: 9, chess.KING: 0}
MATE = 1000
DE = {chess.KING: 'K', chess.QUEEN: 'D', chess.ROOK: 'T', chess.BISHOP: 'L', chess.KNIGHT: 'S', chess.PAWN: ''}

# ------------------------------------------------------------------ Suche
def material(b):
    s = 0
    for sq, p in b.piece_map().items():
        s += VAL[p.piece_type] if p.color else -VAL[p.piece_type]
    return s

def _order(b, moves):
    def key(m):
        k = 0
        if b.is_capture(m):
            v = b.piece_at(m.to_square)
            k += 10 * (VAL[v.piece_type] if v else 1) - VAL[b.piece_at(m.from_square).piece_type]
        if m.promotion:
            k += 80
        if b.gives_check(m):
            k += 5
        return -k
    return sorted(moves, key=key)

def qsearch(b, alpha, beta, ply, qd=0):
    if b.is_checkmate():
        return -(MATE - ply)
    if b.is_stalemate() or b.is_insufficient_material():
        return 0
    stand = material(b) * (1 if b.turn else -1)
    incheck = b.is_check()
    if not incheck:
        if stand >= beta:
            return stand
        alpha = max(alpha, stand)
        moves = [m for m in b.legal_moves if b.is_capture(m) or m.promotion]
    else:
        moves = list(b.legal_moves)
    if qd > 8:
        return stand
    for m in _order(b, moves):
        b.push(m)
        v = -qsearch(b, -beta, -alpha, ply + 1, qd + 1)
        b.pop()
        if v >= beta:
            return v
        alpha = max(alpha, v)
    return alpha

def search(b, depth, alpha=-10 ** 6, beta=10 ** 6, ply=0):
    """Negamax, Wert aus Sicht der Seite am Zug (Material, Matt = +-1000)."""
    if b.is_checkmate():
        return -(MATE - ply)
    if b.is_stalemate() or b.is_insufficient_material():
        return 0
    if b.can_claim_threefold_repetition():
        return 0
    if depth <= 0:
        return qsearch(b, alpha, beta, ply)
    best = -10 ** 6
    for m in _order(b, list(b.legal_moves)):
        b.push(m)
        v = -search(b, depth - 1, -beta, -alpha, ply + 1)
        b.pop()
        if v > best:
            best = v
        if v > alpha:
            alpha = v
        if alpha >= beta:
            break
    return best

def move_values(b, depth):
    """Wert jedes Zuges für die Seite am Zug (aus deren Sicht)."""
    out = {}
    for m in b.legal_moves:
        b.push(m)
        out[m] = -search(b, depth - 1, ply=1)
        b.pop()
    return out

def gain_table(b, depth):
    """Materialgewinn jedes weißen Zuges gegenüber jetzt (Weiß am Zug)."""
    base = material(b)
    vals = move_values(b, depth)
    return {m: (v if abs(v) >= MATE - 50 else v - base) for m, v in vals.items()}

# ------------------------------------------------------------------ Matt
def mate_in1_moves(b):
    out = []
    for m in b.legal_moves:
        b.push(m)
        if b.is_checkmate():
            out.append(m)
        b.pop()
    return out

def forces_mate(b, n):
    """Seite am Zug setzt in höchstens n Zügen zwingend matt."""
    if n <= 0:
        return False
    for m in _order(b, list(b.legal_moves)):
        b.push(m)
        ok = mated_within(b, n - 1)
        b.pop()
        if ok:
            return True
    return False

def mated_within(b, n):
    """Seite am Zug wird spätestens nach n gegnerischen Zügen matt."""
    if b.is_checkmate():
        return True
    if n <= 0 or b.is_stalemate() or b.is_insufficient_material():
        return False
    for r in b.legal_moves:
        b.push(r)
        ok = forces_mate(b, n)
        b.pop()
        if not ok:
            return False
    return True

def mate_key_moves(b, n):
    keys = []
    for m in b.legal_moves:
        b.push(m)
        if mated_within(b, n - 1):
            keys.append(m)
        b.pop()
    return keys

# ------------------------------------------------------------------ Hilfen
def sqn(s):
    return chess.square_name(s)

def is_sacrifice(b, m):
    """Zug stellt die Figur so hin, dass der Gegner sie schlagen kann (und das Material nicht deckt)."""
    p = b.piece_at(m.from_square)
    cap = b.piece_at(m.to_square)
    b.push(m)
    can_take = any(r.to_square == m.to_square for r in b.legal_moves)
    b.pop()
    if not can_take:
        return False
    capv = VAL[cap.piece_type] if cap else 0
    if m.promotion:
        return True
    return VAL[p.piece_type] > capv

def sole_defended(b, color, attacker_color):
    """Figuren von color, die von attacker_color angegriffen und genau einmal gedeckt sind -> {sq: verteidiger}."""
    out = {}
    for sq, p in b.piece_map().items():
        if p.color != color or p.piece_type == chess.KING:
            continue
        if not b.attackers(attacker_color, sq):
            continue
        d = [x for x in b.attackers(color, sq)]
        if len(d) == 1:
            out[sq] = d[0]
    return out

def german_san(b, m):
    """Deutsche Kurzschrift (K D T L S), mit + und #."""
    s = b.san(m)
    s = s.replace('O-O-O', '0-0-0').replace('O-O', '0-0')
    tr = {'K': 'K', 'Q': 'D', 'R': 'T', 'B': 'L', 'N': 'S'}
    out = ''
    for i, ch in enumerate(s):
        if ch in tr and (i == 0 or s[i - 1] == '='):
            out += tr[ch]
        else:
            out += ch
    return out.replace('=', '')

def german_alts(b, m):
    """Alle akzeptierten Schreibweisen (kurz, lang, x oder :, ++ für Matt, Umwandlung mit/ohne =)."""
    short = german_san(b, m)
    p = b.piece_at(m.from_square)
    cap = b.is_capture(m)
    b.push(m)
    sign = '#' if b.is_checkmate() else '+' if b.is_check() else ''
    b.pop()
    alts = set()
    if b.is_castling(m):
        base = '0-0' if chess.square_file(m.to_square) == 6 else '0-0-0'
        for x in [base, base.replace('0', 'O'), base.replace('0', 'o')]:
            alts.add(x + sign)
            alts.add(x)
    else:
        promo = DE[m.promotion] if m.promotion else ''
        lng = DE[p.piece_type] + sqn(m.from_square) + ('x' if cap else '-') + sqn(m.to_square) + promo
        for base in [short.rstrip('+#'), lng]:
            for c in ([base, base.replace('x', ':')]):
                alts.add(c + sign)
                alts.add(c)
                if sign == '#':
                    alts.add(c + '++')
                if promo:
                    alts.add(c[:-1] + '=' + promo + sign)
                    alts.add(c[:-1] + '=' + promo)
    alts.discard('')
    return short, alts

# ------------------------------------------------------------------ Tablebase
_tb = None
def tb(fen):
    global _tb
    if _tb is None:
        _tb = json.load(open(TB_CACHE)) if os.path.exists(TB_CACHE) else {}
    key = fen.split(' ')[0] + ' ' + fen.split(' ')[1]
    if key not in _tb:
        url = 'https://tablebase.lichess.ovh/standard?fen=' + urllib.parse.quote(fen.replace(' ', '_'))
        for i in range(6):
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'schach-arbeitsheft-pruefung'}), timeout=30) as r:
                    _tb[key] = json.loads(r.read().decode())
                break
            except Exception as e:
                time.sleep(2 + 3 * i)
        else:
            raise RuntimeError('Tablebase nicht erreichbar: ' + fen)
        json.dump(_tb, open(TB_CACHE, 'w'))
        time.sleep(0.4)
    return _tb[key]

# ------------------------------------------------------------------ Dauerschach
def perpetual_moves(b, maxw=10, limit=20000):
    """Weiße Züge (Weiß am Zug), nach denen Weiß zwingend für immer Schach geben kann.
    UND-ODER-Suche: Weiß gibt nur Schach, Schwarz darf alles. Ein Ast ist erfolgreich, wenn eine Stellung
    wiederkehrt, die schon auf dem Weg vorkam (dann wiederholt Weiß einfach). Über maxw weiße Züge hinaus gilt
    ein Ast als gescheitert (vorsichtig). Rückgabe: (Dauerschach-Züge, Mattzüge) oder None bei Knotengrenze."""
    key = lambda bb: bb.board_fen() + (' w' if bb.turn else ' b')
    fail = set()
    cnt = [0]
    def white(bb, path, d):
        k = key(bb)
        if k in path:
            return True
        if d >= maxw or k in fail:
            return False
        cnt[0] += 1
        if cnt[0] > limit:
            raise OverflowError
        path.add(k)
        ok = False
        for m in _order(bb, [m for m in bb.legal_moves if bb.gives_check(m)]):
            bb.push(m)
            r = black(bb, path, d)
            bb.pop()
            if r:
                ok = True
                break
        path.discard(k)
        if not ok:
            fail.add(k)
        return ok
    def black(bb, path, d):
        if bb.is_checkmate():
            return True
        for r in bb.legal_moves:
            bb.push(r)
            ok = white(bb, path, d + 1)
            bb.pop()
            if not ok:
                return False
        return True
    bb = b.copy(stack=False)
    pm, mm = [], []
    try:
        for m in bb.legal_moves:
            if not bb.gives_check(m):
                continue
            bb.push(m)
            if bb.is_checkmate():
                mm.append(m)
            elif black(bb, {key(b)}, 0):
                pm.append(m)
            bb.pop()
    except OverflowError:
        return None
    return pm, mm

# ------------------------------------------------------------------ Strategie-Regeln
def is_light(s):
    return (chess.square_file(s) + chess.square_rank(s)) % 2 == 1

def struct_info(b):
    out = {}
    for c in (chess.WHITE, chess.BLACK):
        ps = list(b.pieces(chess.PAWN, c))
        files = [chess.square_file(s) for s in ps]
        fs = set(files)
        dfiles = sorted(f for f in fs if files.count(f) >= 2)
        doppel = [sqn(s) for s in ps if chess.square_file(s) in dfiles]
        iso = [sqn(s) for s in ps if (chess.square_file(s) - 1) not in fs and (chess.square_file(s) + 1) not in fs]
        inseln, prev = 0, False
        for f in range(8):
            cur = f in fs
            if cur and not prev:
                inseln += 1
            prev = cur
        out[c] = dict(doppel_files=dfiles, doppel=doppel, iso=iso, inseln=inseln)
    return out

def outposts(b, color=chess.WHITE):
    """Vorposten für color: Feld in der gegnerischen Hälfte (5./6. Reihe aus eigener Sicht), leer oder mit eigenem Springer,
    von einem eigenen Bauern gedeckt und von keinem gegnerischen Bauern je angreifbar (kein gegnerischer Bauer auf den
    Nachbarlinien vor dem Feld)."""
    out = []
    opp = not color
    for s in chess.SQUARES:
        f, r = chess.square_file(s), chess.square_rank(s)
        rr = r if color else 7 - r
        if rr not in (4, 5):
            continue
        p = b.piece_at(s)
        if p and not (p.color == color and p.piece_type == chess.KNIGHT):
            continue
        if not (b.attackers(color, s) & b.pieces(chess.PAWN, color)):
            continue
        bad = False
        for x in b.pieces(chess.PAWN, opp):
            xf, xr = chess.square_file(x), chess.square_rank(x)
            if abs(xf - f) == 1 and ((xr > r) if color else (xr < r)):
                bad = True
        if not bad:
            out.append(s)
    return out

def passed_pawns(b):
    out = {chess.WHITE: [], chess.BLACK: []}
    for c in (chess.WHITE, chess.BLACK):
        for s in b.pieces(chess.PAWN, c):
            f, r = chess.square_file(s), chess.square_rank(s)
            ok = True
            for x in b.pieces(chess.PAWN, not c):
                xf, xr = chess.square_file(x), chess.square_rank(x)
                if abs(xf - f) <= 1 and ((xr > r) if c else (xr < r)):
                    ok = False
            if ok:
                out[c].append(s)
    return out

def file_status(b):
    st = {}
    for f in range(8):
        w = any(chess.square_file(s) == f for s in b.pieces(chess.PAWN, chess.WHITE))
        bl = any(chess.square_file(s) == f for s in b.pieces(chess.PAWN, chess.BLACK))
        st[f] = 'offen' if not w and not bl else 'halboffen' if not w else 'zu'
    return st

def bishop_info(b):
    out = {}
    for c in (chess.WHITE, chess.BLACK):
        ps = list(b.pieces(chess.PAWN, c))
        lst = []
        for s in b.pieces(chess.BISHOP, c):
            same = [x for x in ps if is_light(x) == is_light(s)]
            n = len(ps)
            urteil = None
            if n >= 4 and len(same) >= 4 and len(same) >= n - 1:
                urteil = 'schlecht'
            elif n >= 4 and len(same) <= 1:
                urteil = 'gut'
            hell = len([x for x in ps if is_light(x)])
            lst.append(dict(sq=sqn(s), farbe='hell' if is_light(s) else 'dunkel', gleich=[sqn(x) for x in same], urteil=urteil,
                            mehrheit='hell' if hell * 2 > n else 'dunkel' if hell * 2 < n else None))
        out[c] = lst
    return out

def escapes(bb, n=2):
    """Schwarz am Zug (nach einem weißen Schach): Schwarz kann sicher aus den Schachs entkommen, d. h. es gibt eine
    Antwort, nach der Weiß gar kein Schach mehr hat, oder nach der jedes weitere Schach wieder entkommen wird (Tiefe n)."""
    if bb.is_checkmate():
        return False
    for r in bb.legal_moves:
        bb.push(r)
        checks = [m for m in bb.legal_moves if bb.gives_check(m)]
        if not checks:
            bb.pop()
            return True
        if n > 1:
            ok = True
            for c in checks:
                bb.push(c)
                e = escapes(bb, n - 1)
                bb.pop()
                if not e:
                    ok = False
                    break
            if ok:
                bb.pop()
                return True
        bb.pop()
    return False

# ================================================================== Prüfungen je Aufgabentyp
class Fehler(Exception):
    pass

def need(cond, msg):
    if not cond:
        raise Fehler(msg)

def board_of(e, turn_ok=True):
    b = chess.Board(e['f'])
    need(b.is_valid(), 'Stellung ungültig: ' + str(b.status()))
    need(b.turn == chess.WHITE, 'Weiß muss am Zug sein')
    need(not b.is_game_over(), 'Partie ist schon beendet')
    return b

def S(a):
    return set(x for x in re.split(r'[| ]', a) if x)

def targets(ms):
    return set(sqn(m.to_square) for m in ms)

def check_unamb(b, keys):
    ks = set(keys)
    t = set(m.to_square for m in keys)
    for m in b.legal_moves:
        need(not (m.to_square in t and m not in ks), 'Lösungsfeld mehrdeutig: ' + b.san(m) + ' führt auch dorthin')

def nullb(b):
    nb = b.copy(stack=False)
    nb.turn = chess.BLACK
    need(nb.is_valid(), 'Stellung mit Schwarz am Zug ungültig')
    return nb

def c_sicher(e):
    b = board_of(e); m = chess.Move.from_uci(e['mv'])
    need(m in b.legal_moves, 'Zug illegal')
    need(not b.is_check(), 'Weiß im Schach')
    # vorher: Schwarz kann nichts gewinnen (Zugrecht getauscht)
    nb = nullb(b)
    need(search(nb, 3) - (-material(nb)) <= 0, 'Schwarz gewinnt schon vor dem Zug etwas')
    b.push(m)
    att = bool(b.attackers(chess.BLACK, m.to_square))
    loss = search(b, 3) - (-material(b))
    if e['ans'] == 'ja':
        need(not att and loss <= 0, 'als sicher markiert, Schwarz gewinnt aber %s' % loss)
    else:
        need(att and loss >= 3, 'als unsicher markiert, Verlust nur %s' % loss)

def c_droht(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    nb = nullb(b); need(not nb.is_check(), 'Schwarz im Schach')
    base = -material(nb); won = set()
    for m in nb.legal_moves:
        if nb.is_capture(m):
            nb.push(m); v = -search(nb, 3); nb.pop()
            if v - base >= 3:
                won.add(sqn(m.to_square))
            need(not (1 <= v - base < 3), 'unklare Drohung')
    need(won == S(e['a']), 'Drohung %s statt %s' % (won, e['a']))

def c_mattdroh(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    need(not mate_in1_moves(b), 'Weiß hat selbst Matt in 1')
    nb = nullb(b)
    need(targets(mate_in1_moves(nb)) == S(e['a']), 'Mattfelder stimmen nicht')
    for m in nb.legal_moves:
        if sqn(m.to_square) in S(e['a']):
            nb.push(m); ok = nb.is_checkmate(); nb.pop()
            need(ok, 'Mattfeld mehrdeutig')

def c_ueber(e):
    b = board_of(e)
    sd = sole_defended(b, chess.BLACK, chess.WHITE)
    x = chess.parse_square(e['x'])
    tasks = sorted(sqn(t) for t, d in sd.items() if d == x)
    need(tasks == sorted(e['t']), 'Aufgaben der überlasteten Figur stimmen nicht')
    others = {}
    for t, d in sd.items():
        others.setdefault(d, []).append(t)
    need([d for d, ts in others.items() if len(ts) >= 2] == [x], 'überlastete Figur nicht eindeutig')
    for c, depth in ((3, 3), (4, 4)):
        g = gain_table(b, depth)
        keys = [m for m, v in g.items() if v >= 2]
        need(targets(keys) == S(e['a']), 'Gewinnzüge (Tiefe %d) %s statt %s' % (depth, targets(keys), e['a']))
        need(all(v <= 0 for m, v in g.items() if m not in keys), 'andere Züge gewinnen auch')
        need(all(sqn(m.to_square) in e['t'] for m in keys), 'Gewinnzug schlägt nicht auf einer Aufgabe')
    check_unamb(b, keys)

def removal_mates(b):
    out = []
    for sq, p in b.piece_map().items():
        if p.color == chess.BLACK and p.piece_type != chess.KING:
            bb = b.copy(stack=False); bb.remove_piece_at(sq)
            if bb.is_valid() and mate_in1_moves(bb):
                out.append(sqn(sq))
    return out

def c_abl1(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    need(not mate_in1_moves(b), 'schon Matt in 1')
    need(removal_mates(b) == [e['a']], 'Wächter nicht eindeutig: %s' % removal_mates(b))

def c_matt2(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    need(not mate_in1_moves(b), 'es gibt ein Matt in 1')
    keys = mate_key_moves(b, 2)
    need(keys and targets(keys) == S(e['a']), 'Schlüsselzüge %s statt %s' % (targets(keys), e['a']))
    check_unamb(b, keys)
    need(all(is_sacrifice(b, m) for m in keys), 'Schlüsselzug ist kein Opfer')
    if e.get('grund'):
        for m in keys:
            b.push(m)
            for r in b.legal_moves:
                b.push(r)
                ms = mate_in1_moves(b)
                need(not ms or any(chess.square_rank(x.to_square) == 7 for x in ms), 'Matt nicht auf der Grundreihe')
                b.pop()
            b.pop()
    if e.get('abl'):
        x = chess.parse_square(e['abl'])
        need(removal_mates(b) == [e['abl']], 'Ablenkung: Wächter stimmt nicht')
        xatt = b.attacks(x)
        for m in keys:
            b.push(m)
            rs = [r for r in b.legal_moves if r.from_square == x and r.to_square == m.to_square]
            need(rs, 'Verteidiger kann das Opfer nicht schlagen')
            for r in rs:
                b.push(r)
                need(any(mm.to_square in xatt or mm.to_square == x for mm in mate_in1_moves(b)), 'Matt nutzt die Ablenkung nicht')
                b.pop()
            b.pop()
    if e.get('hin'):
        bk = b.king(chess.BLACK)
        for m in keys:
            b.push(m)
            need(any(r.from_square == bk and r.to_square == m.to_square for r in b.legal_moves), 'König kann nicht hingelenkt werden')
            b.pop()

def c_hin1(e):
    b = board_of(e); m = chess.Move.from_uci(e['mv'])
    need(m in b.legal_moves and b.gives_check(m) and is_sacrifice(b, m), 'Opferzug falsch')
    need(german_san(b, m) == e['z'], 'Notation Opferzug')
    b.push(m)
    rs = list(b.legal_moves)
    need(len(rs) == 1 and rs[0].uci() == e['rp'] and rs[0].from_square == b.king(chess.BLACK), 'Antwort nicht erzwungen')
    need(german_san(b, rs[0]) == e['zr'], 'Notation Antwort')
    b.push(rs[0])
    ms = mate_in1_moves(b)
    need(targets(ms) == S(e['a']), 'Mattfelder stimmen nicht')

def c_zw(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    last = chess.parse_square(e['last'][1])
    need(b.piece_at(last) and b.piece_at(last).color == chess.BLACK, 'letzter Zug passt nicht')
    need(not b.piece_at(chess.parse_square(e['last'][0])), 'Ausgangsfeld des letzten Zuges nicht leer')
    recs = [m for m in b.legal_moves if m.to_square == last]
    need(recs, 'Zurückschlagen nicht möglich')
    for depth in (3, 4):
        g = gain_table(b, depth)
        best = max(g.values())
        keys = [m for m, v in g.items() if v == best]
        need(targets(keys) <= S(e['a']) and keys, 'bester Zug (Tiefe %d) passt nicht' % depth)
        sol = [m for m in g if sqn(m.to_square) in S(e['a'])]
        need(all(g[m] >= best - 0 for m in sol if m in keys) and all(v <= best - 2 for m, v in g.items() if sqn(m.to_square) not in S(e['a'])), 'Abstand zu anderen Zügen zu klein')
        if e['k'] == 'zurueck':
            need(all(m.to_square == last for m in sol), 'Zurückschlagen ist nicht der beste Zug')
        else:
            need(all(m.to_square != last for m in sol), 'Zwischenzug schlägt sofort zurück')
            need(max(g[m] for m in recs) <= best - 2, 'Zurückschlagen ist fast gleich gut')
            if e['k'] == 'schach':
                need(all(b.gives_check(m) for m in sol), 'Zwischenzug ist kein Schach')
    check_unamb(b, [m for m in b.legal_moves if sqn(m.to_square) in S(e['a']) and m in keys])

def c_gewinn(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    for depth in (3, 4):
        g = gain_table(b, depth)
        keys = [m for m, v in g.items() if v >= 3]
        need(targets(keys) == S(e['a']), 'Gewinnzüge (Tiefe %d) %s statt %s' % (depth, targets(keys), e['a']))
        need(all(v <= 0 for m, v in g.items() if m not in keys), 'andere Züge gewinnen auch')
        need(all(v < MATE - 50 for v in g.values()), 'es gibt ein Matt')
    check_unamb(b, keys)
    if 'schach' in e.get('tags', []) and e.get('nur') == 'schach':
        need(all(b.gives_check(m) for m in keys), 'kein Schach')

def c_perp(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    need(not forces_mate(b, 3), 'Weiß hat ein Matt')
    nb = nullb(b); need(mate_in1_moves(nb), 'Schwarz droht kein Matt')
    need(material(b) <= -8, 'Weiß hat nicht viel weniger Material')
    r = perpetual_moves(b)
    need(r is not None, 'Suche zu groß')
    pm, mm = r
    need(not mm and targets(pm) == S(e['a']), 'Dauerschach-Züge %s statt %s' % (targets(pm), e['a']))
    for m in b.legal_moves:
        if b.gives_check(m) and m not in pm:
            b.push(m); need(escapes(b, 2), 'anderes Schach nicht sicher widerlegt: ' + m.uci()); b.pop()
    check_unamb(b, pm)

def c_perpyn(e):
    b = board_of(e); need(not b.is_check(), 'Schach')
    m = chess.Move.from_uci(e['mv'])
    need(m in b.legal_moves and b.gives_check(m), 'kein Schachzug')
    need(not forces_mate(b, 3), 'Weiß hat ein Matt')
    need(german_san(b, m) == e['z'], 'Notation')
    r = perpetual_moves(b)
    need(r is not None, 'Suche zu groß')
    pm, mm = r
    if e['ans'] == 'ja':
        need(m in pm, 'kein Dauerschach')
    else:
        b.push(m); need(escapes(b, 2), 'König entkommt nicht sicher'); b.pop()

def c_bs(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    si = struct_info(b)
    if e['k'] == 'doppel':
        need(S(e['a']) == set(si[chess.WHITE]['doppel']) and e['a'], 'Doppelbauern')
    elif e['k'] == 'iso':
        need(S(e['a']) == set(si[chess.WHITE]['iso']) and e['a'], 'isolierte Bauern')
    else:
        need(e['w'] == si[chess.WHITE]['inseln'] and e['b'] == si[chess.BLACK]['inseln'], 'Inseln')

def c_lf(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    info = bishop_info(b)
    if e['k'] == 'eins':
        need(len(info[chess.WHITE]) == 1, 'ein weißer Läufer')
        bi = info[chess.WHITE][0]
        need(bi['urteil'] == e['ans'] and bi['farbe'] == e['farbe'] and bi['mehrheit'] == e['mehr'] and bi['mehrheit'], 'Läuferurteil')
    elif e['k'] == 'zwei':
        u = info[chess.WHITE][0]['urteil'], info[chess.BLACK][0]['urteil']
        need(None not in u and u[0] != u[1] and e['ans'] == ('der weiße' if u[0] == 'schlecht' else 'der schwarze'), 'Läufervergleich')
    else:
        bad = [x['sq'] for x in info[chess.WHITE] if x['urteil'] == 'schlecht']
        good = [x['sq'] for x in info[chess.WHITE] if x['urteil'] == 'gut']
        need(bad == [e['a']] and len(good) == 1, 'schlechter Läufer')

def c_vp(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    op = [sqn(s) for s in outposts(b)]
    if e['k'] == 'yn':
        need((e['s'] in op) == (e['ans'] == 'ja'), 'Vorposten ja/nein')
    elif e['k'] == 'feld':
        need(op == [e['a']], 'Vorposten nicht eindeutig')
    else:
        n = chess.parse_square(e['n'])
        t = [sqn(m.to_square) for m in b.legal_moves if m.from_square == n and sqn(m.to_square) in op and not b.attackers(chess.BLACK, m.to_square)]
        need(t == [e['a']], 'Springerzug zum Vorposten')

def c_ol(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    st = file_status(b)
    o = [f for f in range(8) if st[f] == 'offen']; h = [f for f in range(8) if st[f] == 'halboffen']
    if e['k'] == 'offen':
        need(['abcdefgh'[f] for f in o] == [e['ans']], 'offene Linie')
    elif e['k'] == 'zahl':
        need(e['o'] == len(o) and e['h'] == len(h), 'Anzahl Linien')
    else:
        r = chess.parse_square(e['r'])
        t = set(sqn(m.to_square) for m in b.legal_moves if m.from_square == r and chess.square_file(m.to_square) in o and not b.attackers(chess.BLACK, m.to_square))
        need(t == S(e['a']), 'Turmfelder')

def c_tf(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    pp = passed_pawns(b)
    ps = chess.parse_square(e['p'])
    need(pp[chess.WHITE] + pp[chess.BLACK] == [ps], 'Freibauer nicht eindeutig')
    pc = b.piece_at(ps).color
    def behind(s):
        if chess.square_file(s) != chess.square_file(ps): return False
        if pc and chess.square_rank(s) >= chess.square_rank(ps): return False
        if not pc and chess.square_rank(s) <= chess.square_rank(ps): return False
        return not any(b.piece_at(x) for x in chess.SquareSet(chess.between(s, ps)))
    wr = list(b.pieces(chess.ROOK, chess.WHITE)); need(len(wr) == 1, 'ein weißer Turm')
    if e['k'] == 'yn':
        need(behind(wr[0]) == (e['ans'] == 'ja'), 'Turm hinter Bauer ja/nein')
    else:
        t = set(sqn(m.to_square) for m in b.legal_moves if m.from_square == wr[0] and behind(m.to_square) and not b.attackers(chess.BLACK, m.to_square))
        need(t and t == S(e['a']), 'Turmfelder hinter dem Freibauern')

def c_dq(e):
    b = board_of(e)
    d = tb(e['f'])
    if e['k'] == 'wdl':
        need({'win': 'Weiß gewinnt', 'draw': 'Remis'}.get(d['category']) == e['ans'], 'Tablebase: ' + d['category'])
    else:
        need(d['category'] == 'win', 'nicht gewonnen')
        wins = [chess.Move.from_uci(m['uci']) for m in d['moves'] if m['category'] == 'loss']
        need(targets(wins) == S(e['a']), 'Gewinnzüge laut Tablebase %s' % targets(wins))
        check_unamb(b, wins)

def c_er(e):
    b = chess.Board(); de = []
    for s in e['m'].split():
        m = b.parse_san(s); de.append(german_san(b, m)); b.push(m)
    need(de == e['de'] and b.fen() == e['f'], 'Eröffnung nachgespielt anders')

def c_no(e):
    b = chess.Board(e['f']); need(b.is_valid() and b.turn, 'ungültig')
    m = chess.Move.from_uci(e['mv']); need(m in b.legal_moves, 'Zug illegal')
    short, alts = german_alts(b, m)
    a = e['a'].split('|')
    need(a[0] == short and set(a) == alts | {short}, 'Notation %s' % short)
    k = e['k']; san = b.san(m)
    need({'schlag': 'x' in san, 'schach': '+' in san, 'matt': '#' in san, 'mehrdeutig': True, 'umwandlung': '=' in san, 'rochade': 'O-O' in san}[k], 'Zugart')

def c_pa(e):
    b = chess.Board(); de = []; mats = []
    for s in e['m'].split():
        m = b.parse_san(s); de.append(german_san(b, m)); b.push(m)
    need(de == e['de'] and b.fen() == e['f'], 'Partie nachgespielt anders')

def c_paq(e):
    """Fragen zu Partien: Feld einer Figur am Ende, Mattzug, grober Fehler."""
    b = chess.Board(); moves = e['m'].split(); boards = [b.copy()]
    for s in moves:
        b.push_san(s); boards.append(b.copy())
    if e['k'] == 'matt':
        need(b.is_checkmate() and e['ans'] == e['de'][-1], 'Mattzug')
    elif e['k'] == 'feld':
        t = chess.PIECE_SYMBOLS.index(e['p'][1].lower())
        sqs = [sqn(x) for x in b.pieces(t, e['p'][0] == 'w')]
        need(sqs == [e['ans']], 'Figurfeld %s' % sqs)
    elif e['k'] == 'fehler':
        i = e['ply']; side = chess.WHITE if i % 2 == 0 else chess.BLACK
        need(e['ans'] == e['de'][i], 'Fehlerzug')
        sgn = 1 if side else -1
        before = material(boards[i]) * sgn
        need(b.is_checkmate() and b.turn == side or material(b) * sgn <= before - 2, 'Fehler führt nicht zu Verlust')
        for j, dz in zip(e['oj'], e['opts']):
            if dz == e['ans']:
                continue
            need(j % 2 == i % 2 and e['de'][j] == dz, 'Ablenker passt nicht')
            bb = boards[j + 1].copy()
            v = -search(bb, 2) - material(bb) * sgn  # Wert für den Gegner relativ
            need(v <= 1, 'Ablenker-Zug ist auch ein Fehler: ' + dz)

def c_sw(e):
    b = chess.Board(e['f']); need(b.is_valid(), 'ungültig')
    si = struct_info(b); iso_b = si[chess.BLACK]['iso']
    st = file_status(b); o = ['abcdefgh'[f] for f in range(8) if st[f] == 'offen']
    op = [sqn(s) for s in outposts(b)]
    if e['k'] == 'iso':
        need(iso_b == [e['a']], 'isolierter schwarzer Bauer')
    elif e['k'] == 'check':
        need((e['i'], e['o'], e['v']) == (len(iso_b), len(o), len(op)), 'Schwächen-Check')
    else:
        feats = {'iso': iso_b, 'offen': o, 'vp': op}
        need([k for k, v in feats.items() if v] == [e['typ']] and feats[e['typ']] == [e['feld']], 'Plan-Merkmal')
        for k2, x, txt in e['wrong']:
            need(x not in feats[k2], 'Ablenker-Plan stimmt doch')

CHECKS = dict(sicher=c_sicher, droht=c_droht, mattdroh=c_mattdroh, ueber=c_ueber, abl1=c_abl1, matt2=c_matt2, hin1=c_hin1,
              zw=c_zw, gewinn=c_gewinn, perp=c_perp, perpyn=c_perpyn, bs=c_bs, lf=c_lf, vp=c_vp, ol=c_ol, tf=c_tf, dq=c_dq,
              er=c_er, no=c_no, pa=c_pa, paq=c_paq, sw=c_sw)

def load_data(path):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'/\*K4DATA\*/(.*?)/\*K4END\*/', s, re.S)
    need(m, 'Datenblock nicht gefunden')
    return json.loads(m.group(1)), s

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_HTML
    data, html = load_data(path)
    n = bad = 0
    t0 = time.time()
    for pool, lst in data.items():
        for i, e in enumerate(lst):
            n += 1
            try:
                CHECKS[e['c']](e)
            except Fehler as ex:
                bad += 1
                print(f'FEHLER {pool}[{i}] {e.get("f", "")}: {ex}')
        print(f'  {pool}: {len(lst)} geprüft', flush=True)
    # Textregeln
    txt = re.sub(r'/\*K4DATA\*/.*?/\*K4END\*/', '', html, flags=re.S)
    if ' – ' in txt or ' — ' in txt:
        bad += 1; print('FEHLER: Gedankenstrich im Text gefunden')
    print(f'\n{n} Aufgabenstellungen geprüft, {bad} Fehler, {time.time() - t0:.0f} s')
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
