/* Modul 003 (Klasse 7) · Rationale Zahlen addieren und subtrahieren */
var MODULE = (function () {
  var F = M.F, fh = M.fhtml, fn = M.fmtNum;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#1d4ed8', SEC = '#0f766e', TXT = '#1c1830';
  function r6(x) { return Math.round(x * 1e6) / 1e6; }
  function frac(n, d) { return fh(F(n, d), true); }
  /* Zahlengerade: o = {min, max, step, labelEvery, pts: [{v, label, col}], seg: {from, to, label}} */
  function numline(o) {
    var W = 360, L = 24, R = W - 28, min = o.min, max = o.max, st = o.step, le = o.labelEvery;
    var n = Math.round((max - min) / st);
    function X(v) { return L + (v - min) / (max - min) * (R - L); }
    var pts = (o.pts || []).slice().sort(function (a, b) { return a.v - b.v; });
    var hasLab = pts.some(function (p) { return p.label; }), lastX = -999, lastLev = 1, two = false;
    pts.forEach(function (p) { if (!p.label) return; var x = X(p.v), w = 8 + 7 * String(p.label).replace(/<[^>]+>/g, '').length; p.lev = (x - lastX < Math.max(w, 30) && lastLev === 0) ? 1 : 0; if (p.lev) two = true; lastX = x; lastLev = p.lev; });
    var y = hasLab ? (two ? 54 : 38) : 20, H = y + 34 + (o.seg ? 34 : 0);
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.aria || 'Zahlengerade') + '" style="max-width:' + (o.maxw || 480) + 'px">';
    s += '<line x1="' + (L - 14) + '" y1="' + y + '" x2="' + (R + 12) + '" y2="' + y + '" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<path d="M' + (R + 20) + ' ' + y + ' l-10 -5 v10 z" fill="' + LINE + '"/>';
    for (var i = 0; i <= n; i++) {
      var v = r6(min + i * st), isL = Math.abs(v / le - Math.round(v / le)) < 1e-7, x = X(v);
      s += '<line x1="' + x + '" y1="' + (y - (isL ? 7 : 4)) + '" x2="' + x + '" y2="' + (y + (isL ? 7 : 4)) + '" stroke="' + LINE + '" stroke-width="' + (v === 0 ? 2.6 : 1.3) + '"/>';
      if (isL) s += '<text x="' + x + '" y="' + (y + 23) + '" font-size="12" text-anchor="middle" font-weight="' + (v === 0 ? 700 : 400) + '" fill="' + TXT + '">' + fn(v) + '</text>';
    }
    if (o.seg) {
      var a = X(o.seg.from), b = X(o.seg.to), ys = y + 42;
      s += '<line x1="' + a + '" y1="' + ys + '" x2="' + b + '" y2="' + ys + '" stroke="' + ACC + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="' + a + '" y1="' + (ys - 7) + '" x2="' + a + '" y2="' + (ys + 7) + '" stroke="' + ACC + '" stroke-width="2"/><line x1="' + b + '" y1="' + (ys - 7) + '" x2="' + b + '" y2="' + (ys + 7) + '" stroke="' + ACC + '" stroke-width="2"/>';
      if (o.seg.label) s += '<text x="' + ((a + b) / 2) + '" y="' + (ys + 21) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#b45309">' + o.seg.label + '</text>';
    }
    pts.forEach(function (p) {
      var x = X(p.v), col = p.col || HI;
      s += '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + col + '" stroke="#fff" stroke-width="1.5"/>';
      if (p.label) s += '<text x="' + x + '" y="' + (y - 13 - p.lev * 17) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + col + '">' + p.label + '</text>';
    });
    return s + '</svg>';
  }
  function pz(x) { return x < 0 ? '(' + fn(x) + ')' : fn(x); }
  function fpz(f) { return f.n < 0 ? '(' + fh(f) + ')' : fh(f); }
  /* Pfeilmodell: o = {min, max, step, labelEvery, start, moves: [{d, label}]} */
  function arrowline(o) {
    var W = 360, L = 24, R = W - 28, min = o.min, max = o.max, st = o.step || 1, le = o.labelEvery || 2, n = Math.round((max - min) / st);
    function X(v) { return L + (v - min) / (max - min) * (R - L); }
    var k = o.moves.length, y = 30 + 24 * k, H = y + 32;
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.aria || 'Pfeilmodell auf der Zahlengeraden') + '" style="max-width:480px">';
    s += '<line x1="' + (L - 14) + '" y1="' + y + '" x2="' + (R + 12) + '" y2="' + y + '" stroke="' + LINE + '" stroke-width="2"/><path d="M' + (R + 20) + ' ' + y + ' l-10 -5 v10 z" fill="' + LINE + '"/>';
    for (var i = 0; i <= n; i++) {
      var v = r6(min + i * st), isL = Math.abs(v / le - Math.round(v / le)) < 1e-7, x = X(v);
      s += '<line x1="' + x + '" y1="' + (y - (isL ? 7 : 4)) + '" x2="' + x + '" y2="' + (y + (isL ? 7 : 4)) + '" stroke="' + LINE + '" stroke-width="' + (v === 0 ? 2.6 : 1.3) + '"/>';
      if (isL) s += '<text x="' + x + '" y="' + (y + 23) + '" font-size="12" text-anchor="middle" font-weight="' + (v === 0 ? 700 : 400) + '" fill="' + TXT + '">' + fn(v) + '</text>';
    }
    var cur = o.start, cols = [ACC, SEC, HI, '#b91c1c'];
    o.moves.forEach(function (m, i) {
      var ya = y - 20 - 24 * i, x1 = X(cur), x2 = X(r6(cur + m.d)), col = cols[i % cols.length], dir = m.d > 0 ? 1 : -1;
      s += '<line x1="' + x1 + '" y1="' + y + '" x2="' + x1 + '" y2="' + ya + '" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="' + x2 + '" y1="' + y + '" x2="' + x2 + '" y2="' + ya + '" stroke="#94a3b8" stroke-dasharray="3 3"/>';
      if (m.d !== 0) {
        s += '<line x1="' + x1 + '" y1="' + ya + '" x2="' + (x2 - dir * 7) + '" y2="' + ya + '" stroke="' + col + '" stroke-width="3"/>';
        s += '<path d="M' + x2 + ' ' + ya + ' l' + (-dir * 10) + ' -5 v10 z" fill="' + col + '"/>';
      }
      if (m.label) s += '<text x="' + ((x1 + x2) / 2) + '" y="' + (ya - 6) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + col + '">' + m.label + '</text>';
      cur = r6(cur + m.d);
    });
    s += '<circle cx="' + X(o.start) + '" cy="' + y + '" r="5.5" fill="' + HI + '" stroke="#fff" stroke-width="1.5"/>';
    s += '<circle cx="' + X(cur) + '" cy="' + y + '" r="5.5" fill="' + ACC + '" stroke="#fff" stroke-width="1.5"/>';
    return s + '</svg>';
  }
  function addRule(a, b) {
    var r = r6(a + b);
    if (a >= 0 && b >= 0) return 'Beide Zahlen sind positiv: ' + fn(a) + ' + ' + fn(b) + ' = ' + fn(r) + '.';
    if (a <= 0 && b <= 0) return 'Gleiche Vorzeichen (beide negativ): Beträge addieren, ' + fn(Math.abs(a)) + ' + ' + fn(Math.abs(b)) + ' = ' + fn(Math.abs(r)) + ', Vorzeichen −. Ergebnis ' + fn(r) + '.';
    var big = Math.abs(a) >= Math.abs(b) ? a : b, sm = big === a ? b : a;
    return 'Verschiedene Vorzeichen: Beträge subtrahieren, ' + fn(Math.abs(big)) + ' − ' + fn(Math.abs(sm)) + ' = ' + fn(Math.abs(r)) + '. Das Vorzeichen kommt von ' + fn(big) + ' (größerer Betrag). Ergebnis ' + fn(r) + '.';
  }
  function signMistakes(a, b, r) {
    return function (v) {
      var x = M.parseNum(v[0]); if (x === null) return null;
      if (r !== 0 && Math.abs(x + r) < 1e-9) return 'Der Betrag stimmt, aber das Vorzeichen nicht. Welche Zahl hat den größeren Betrag? Ihr Vorzeichen bekommt das Ergebnis.';
      if ((a < 0) !== (b < 0) && Math.abs(Math.abs(x) - (Math.abs(a) + Math.abs(b))) < 1e-9) return 'Bei verschiedenen Vorzeichen werden die Beträge <b>subtrahiert</b>, nicht addiert. Denk an das Pfeilmodell: Die Pfeile zeigen in verschiedene Richtungen.';
      if (a < 0 && b < 0 && Math.abs(x - (Math.abs(a) + Math.abs(b))) < 1e-9) return 'Zwei negative Zahlen ergeben zusammen eine negative Zahl. Beide Pfeile zeigen nach links.';
      return null;
    };
  }
  var gen = {
    pfeil: function () {
      var a, b; do { a = M.nz(-7, 7); b = M.nz(-7, 7); } while (Math.abs(a + b) > 8 || (a > 0 && b > 0) || Math.abs(b) < 2);
      var r = a + b, right = fn(a) + ' + ' + pz(b);
      var cand = [b > 0 ? fn(a) + ' − ' + b : fn(a) + ' + ' + Math.abs(b), fn(-a) + ' + ' + pz(b), fn(b) + ' + ' + pz(-a), fn(a) + ' + ' + pz(-b)];
      var seen = {}; seen[right] = 1; var wrong = [];
      cand.forEach(function (c) { if (!seen[c] && wrong.length < 3) { seen[c] = 1; wrong.push(c); } });
      while (wrong.length < 3) { var z = fn(a) + ' + ' + pz(b + wrong.length + 1); if (!seen[z]) { seen[z] = 1; wrong.push(z); } }
      var opts = M.shuffle([right].concat(wrong));
      return { skill: 'Pfeilmodell lesen', level: 1, q: 'Der blaue Punkt ist der Start. Der Pfeil zeigt, was addiert wird. Welche Rechnung zeigt das Bild? Was ist das Ergebnis?' + arrowline({ min: -10, max: 10, start: a, moves: [{ d: b, label: (b > 0 ? '+' : '−') + Math.abs(b) }] }),
        inputs: [{ kind: 'mc', label: 'Rechnung', options: opts, answer: opts.indexOf(right) }, { kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Lies zuerst die Startzahl am blauen Punkt ab: ' + fn(a) + '.', 'Der Pfeil zeigt nach ' + (b > 0 ? 'rechts. Es wird also eine positive Zahl addiert.' : 'links. Es wird also eine negative Zahl addiert.'), 'Der Pfeil ist ' + Math.abs(b) + ' Einheiten lang. Er endet bei ' + fn(r) + '.'],
        solution: 'Start bei ' + fn(a) + ', Pfeil ' + Math.abs(b) + ' nach ' + (b > 0 ? 'rechts' : 'links') + ': ' + right + ' = ' + fn(r) + '.',
        verify: function () { if (a + b !== r) return 'Summe falsch'; var ev = function (str) { return Function('return ' + str.replace(/−/g, '-'))(); }; for (var i = 0; i < opts.length; i++) if (i !== opts.indexOf(right) && ev(opts[i]) === r) return 'zweite richtige Option ' + opts[i]; return true; } };
    },
    add_int: function (lvl) {
      var lim = lvl <= 1 ? 10 : 25, a, b;
      do { a = M.nz(-lim, lim); b = M.nz(-lim, lim); } while ((a > 0 && b > 0) || a + b === 0);
      var r = a + b;
      return { skill: 'Ganze Zahlen addieren', level: lvl <= 1 ? 1 : 2, q: 'Berechne. <span class="big-math">' + fn(a) + ' + ' + pz(b) + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Haben beide Zahlen das gleiche oder verschiedene Vorzeichen?', (a < 0) === (b < 0) ? 'Gleiche Vorzeichen: Addiere die Beträge ' + Math.abs(a) + ' + ' + Math.abs(b) + ' und behalte das Vorzeichen.' : 'Verschiedene Vorzeichen: Subtrahiere den kleineren vom größeren Betrag.', 'Pfeilmodell: Start bei ' + fn(a) + ', dann ' + Math.abs(b) + ' nach ' + (b > 0 ? 'rechts' : 'links') + '.'],
        solution: addRule(a, b), mistakes: signMistakes(a, b, r) };
    },
    sub_int: function (lvl) {
      var lim = lvl <= 1 ? 10 : 25, a, b;
      do { a = M.rnd(-lim, lim); b = M.rnd(2, lim); } while (a - b >= 0 || a === 0);
      var r = a - b;
      return { skill: 'Positive Zahl subtrahieren', level: lvl <= 1 ? 1 : 2, q: 'Berechne. <span class="big-math">' + fn(a) + ' − ' + b + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Minus ' + b + ' bedeutet: ' + b + ' Einheiten nach links.', a > 0 ? 'Bis zur 0 sind es ' + a + ' Schritte, danach geht es noch ' + (b - a) + ' Schritte weiter nach links.' : 'Du startest schon links von 0 und gehst noch weiter nach links. Der Betrag wird größer.', a > 0 ? 'Das Ergebnis ist negativ, sein Betrag ist ' + b + ' − ' + a + ' = ' + (b - a) + '.' : 'Rechne ' + Math.abs(a) + ' + ' + b + ' und setze ein Minus davor.'],
        solution: fn(a) + ' − ' + b + ' = ' + fn(a) + ' + (−' + b + ') = ' + fn(r) + '. ' + addRule(a, -b),
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (x === -r) return 'Das Vorzeichen stimmt nicht. Wenn du ' + b + ' nach links gehst, landest du links von 0.'; if (a < 0 && x === a + b) return 'Minus ' + b + ' heißt: ' + b + ' Einheiten nach <b>links</b>. Von ' + fn(a) + ' aus wird die Zahl also noch kleiner.'; return null; } };
    },
    minusminus: function (lvl) {
      var lim = lvl <= 1 ? 10 : 20, a = M.nz(-lim, lim), b = M.rnd(2, lim), form = M.pick(['mm', 'pm', 'mm']);
      var r = form === 'mm' ? a + b : a - b, shown = form === 'mm' ? fn(a) + ' − (−' + b + ')' : fn(a) + ' + (−' + b + ')', rew = form === 'mm' ? fn(a) + ' + ' + b : fn(a) + ' − ' + b;
      return { skill: 'Minus minus und Plus minus', level: 2, q: 'Schreibe ohne Klammer und berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: [form === 'mm' ? 'Eine negative Zahl subtrahieren heißt: ihre Gegenzahl addieren.' : 'Eine negative Zahl addieren heißt: ihren Betrag subtrahieren.', form === 'mm' ? '− (−' + b + ') wird zu + ' + b + '.' : '+ (−' + b + ') wird zu − ' + b + '.', 'Rechne ' + rew + '.'],
        solution: shown + ' = ' + rew + ' = ' + fn(r) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (form === 'mm' && x === a - b) return 'Achtung: Minus mal Minus. − (−' + b + ') bedeutet + ' + b + '. Die Gegenzahl von −' + b + ' wird addiert.'; if (form === 'pm' && x === a + b) return '+ (−' + b + ') bedeutet − ' + b + '. Du addierst eine negative Zahl, das Ergebnis wird kleiner.'; return null; } };
    },
    dez: function (lvl) {
      var a, b, op;
      do { a = r6(M.nz(-99, 99) / 10); b = r6(M.nz(-99, 99) / 10); op = M.pick(['+', '−']); } while ((a > 0 && b > 0 && op === '+') || Math.abs(op === '+' ? a + b : a - b) < 1e-9);
      if (lvl >= 3 && Math.random() < 0.5) { a = r6(a + M.nz(-9, 9) / 100); }
      var r = r6(op === '+' ? a + b : a - b), bb = op === '+' ? b : -b;
      return { skill: 'Dezimalzahlen addieren und subtrahieren', level: 2, q: 'Berechne. <span class="big-math">' + fn(a) + ' ' + op + ' ' + pz(b) + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: [op === '−' ? 'Schreibe zuerst als Addition: ' + fn(a) + ' − ' + pz(b) + ' = ' + fn(a) + ' + ' + pz(bb) + '.' : 'Achte auf die Vorzeichen der beiden Zahlen.', (a < 0) === (bb < 0) ? 'Gleiche Vorzeichen: Beträge addieren.' : 'Verschiedene Vorzeichen: kleineren Betrag vom größeren subtrahieren.', 'Rechne mit den Beträgen ' + fn(Math.abs(a)) + ' und ' + fn(Math.abs(bb)) + '. Achte auf das Komma.'],
        solution: (op === '−' ? fn(a) + ' − ' + pz(b) + ' = ' + fn(a) + ' + ' + pz(bb) + '. ' : '') + addRule(a, bb), mistakes: signMistakes(a, bb, r) };
    },
    bruch: function () {
      var D = [2, 3, 4, 5, 6, 8, 10, 12], A, B, op;
      do {
        A = M.red(F(M.nz(-11, 11), M.pick(D))); B = M.red(F(M.rnd(1, 11), M.pick(D))); op = M.pick(['+', '−']);
        if (Math.random() < 0.5) B = F(-B.n, B.d);
      } while (A.d === 1 || B.d === 1 || Math.abs(A.n) > A.d * 2 || B.n > B.d * 2 || A.d === B.d || (A.n > 0 && B.n > 0 && op === '+') || M.lcm(A.d, B.d) > 24);
      var BB = op === '+' ? B : F(-B.n, B.d), r = M.fadd(A, BB), L = M.lcm(A.d, B.d);
      var Ae = F(A.n * L / A.d, L), Be = F(BB.n * L / BB.d, L);
      if (r.n === 0) return gen.bruch();
      return { skill: 'Brüche mit Vorzeichen addieren und subtrahieren', level: 3, q: 'Berechne und kürze. <span class="big-math">' + fh(A) + ' ' + op + ' ' + fpz(B) + '</span>', inputs: [{ kind: 'frac', answer: r, reduce: true, label: 'Ergebnis (gekürzt)', placeholder: 'z. B. −1/6' }],
        hints: [op === '−' ? 'Schreibe als Addition: ' + fh(A) + ' + ' + fpz(BB) + '.' : 'Achte auf die Vorzeichen.', 'Mache gleichnamig mit dem Nenner ' + L + ': ' + fh(Ae, true) + ' + ' + fpz(Be) + '.', 'Rechne mit den Zählern: ' + fn(Ae.n) + ' + ' + pz(Be.n) + ' = ' + fn(Ae.n + Be.n) + '. Kürze dann.'],
        solution: fh(A) + ' ' + op + ' ' + fpz(B) + ' = ' + fh(Ae, true) + ' + ' + fpz(Be) + ' = ' + fh(F(Ae.n + Be.n, L), true) + (M.gcd(Ae.n + Be.n, L) > 1 ? ' = ' + fh(r) : '') + '.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (!f) return null; if (M.feq(f, F(-r.n, r.d))) return 'Der Betrag stimmt, das Vorzeichen nicht. Prüfe, welcher Bruch den größeren Betrag hat.'; if (M.feq(f, M.fadd(A, F(-BB.n, BB.d)))) return 'Prüfe das Rechenzeichen: ' + (op === '−' ? 'Minus eine negative Zahl wird zu Plus.' : 'Plus eine negative Zahl wird zu Minus.'); return null; },
        verify: function () { var x = A.n / A.d + (op === '+' ? 1 : -1) * B.n / B.d; return Math.abs(x - r.n / r.d) < 1e-9 ? true : 'Bruchrechnung falsch'; } };
    },
    sach: function (lvl) {
      var t = M.pick(['steigt', 'faellt', 'diff', 'konto', 'taucher', 'aufzug']), q, r, sol, h;
      if (t === 'steigt') { var a = -M.rnd(2, 12), d = M.rnd(3, 15); r = a + d; q = 'Am Morgen waren es ' + fn(a) + ' °C. Bis zum Mittag stieg die Temperatur um ' + d + ' Grad. Wie warm war es am Mittag?'; sol = fn(a) + ' + ' + d + ' = ' + fn(r) + '. Am Mittag waren es ' + fn(r) + ' °C.'; h = fn(a) + ' + ' + d; }
      else if (t === 'faellt') { var a2 = M.rnd(-4, 6), d2 = M.rnd(5, 14); r = a2 - d2; q = 'Am Abend waren es ' + fn(a2) + ' °C. In der Nacht fiel die Temperatur um ' + d2 + ' Grad. Wie kalt war es in der Nacht?'; sol = fn(a2) + ' − ' + d2 + ' = ' + fn(r) + '. In der Nacht waren es ' + fn(r) + ' °C.'; h = fn(a2) + ' − ' + d2; }
      else if (t === 'diff') { var hi = M.rnd(1, 9), lo = -M.rnd(2, 12); r = hi - lo; q = 'Am Tag waren es ' + hi + ' °C, in der Nacht ' + fn(lo) + ' °C. Um wie viel Grad unterscheiden sich die beiden Temperaturen?'; sol = hi + ' − ' + pz(lo) + ' = ' + hi + ' + ' + Math.abs(lo) + ' = ' + r + '. Der Unterschied beträgt ' + r + ' Grad.'; h = hi + ' − ' + pz(lo); }
      else if (t === 'konto') { var k = -M.rnd(5, 60), e = M.rnd(10, 80); r = k + e; q = 'Leons Konto steht bei ' + fn(k) + ' €. Er zahlt ' + e + ' € ein. Wie hoch ist der neue Kontostand?'; sol = fn(k) + ' + ' + e + ' = ' + fn(r) + '. Der neue Kontostand ist ' + fn(r) + ' €.'; h = fn(k) + ' + ' + e; }
      else if (t === 'taucher') { var tf = -M.rnd(8, 30), up = M.rnd(3, 7), dn = M.rnd(2, 9); r = tf + up - dn; q = 'Eine Taucherin ist ' + Math.abs(tf) + ' m unter der Wasseroberfläche (' + fn(tf) + ' m). Sie steigt ' + up + ' m auf und taucht danach ' + dn + ' m tiefer. Wo ist sie jetzt?'; sol = fn(tf) + ' + ' + up + ' − ' + dn + ' = ' + fn(r) + '. Sie ist bei ' + fn(r) + ' m, also ' + Math.abs(r) + ' m unter der Oberfläche.'; h = fn(tf) + ' + ' + up + ' − ' + dn; }
      else { var st = M.rnd(-3, 5), dn2 = M.rnd(4, 8); r = st - dn2; if (r < -4 || st === r) return gen.sach(lvl); q = 'Ein Aufzug startet im Stockwerk ' + fn(st) + ' (Erdgeschoss = 0) und fährt ' + dn2 + ' Stockwerke nach unten. In welchem Stockwerk hält er?'; sol = fn(st) + ' − ' + dn2 + ' = ' + fn(r) + '. Der Aufzug hält im Stockwerk ' + fn(r) + (r < 0 ? ', also im ' + Math.abs(r) + '. Untergeschoss.' : '.'); h = fn(st) + ' − ' + dn2; }
      var unit = t === 'konto' ? '€' : (t === 'taucher' ? 'm' : (t === 'aufzug' ? '' : '°C'));
      if (t === 'diff') unit = 'Grad';
      return { skill: 'Sachaufgaben mit rationalen Zahlen', level: 2, q: q, inputs: [{ kind: 'num', answer: r, label: 'Ergebnis', unit: unit || undefined }],
        hints: [t === 'diff' ? 'Der Unterschied ist der Abstand auf der Zahlengeraden: größere minus kleinere Zahl.' : 'Überlege: Wird es mehr (plus) oder weniger (minus)?', 'Die Rechnung lautet: ' + h + '.', t === 'diff' ? 'Von ' + fn(lo) + ' bis 0 sind es ' + Math.abs(lo) + ', von 0 bis ' + hi + ' sind es ' + hi + '.' : 'Stell dir die Zahlengerade oder ein Thermometer vor.'],
        solution: sol,
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (t === 'diff' && x === hi + lo) return 'Der Unterschied ist der Abstand zwischen beiden Temperaturen. Rechne ' + hi + ' − ' + pz(lo) + ' = ' + hi + ' + ' + Math.abs(lo) + '.'; if (r !== 0 && x === -r) return 'Prüfe das Vorzeichen des Ergebnisses.'; return null; } };
    },
    kette: function (lvl) {
      var terms, r;
      do {
        terms = [{ op: '', v: M.nz(-15, 15) }];
        for (var i = 0; i < 3; i++) terms.push({ op: M.pick(['+', '−']), v: M.nz(-15, 15) });
        if (!terms.some(function (t) { return t.op === '−' && t.v < 0; })) { terms[M.rnd(1, 3)] = { op: '−', v: -M.rnd(2, 12) }; }
        r = terms.reduce(function (s, t) { return t.op === '−' ? s - t.v : s + t.v; }, 0);
      } while (Math.abs(r) > 30);
      var shown = terms.map(function (t, i) { return i === 0 ? fn(t.v) : t.op + ' ' + pz(t.v); }).join(' ');
      var adds = terms.map(function (t) { return t.op === '−' ? -t.v : t.v; });
      var P = adds.filter(function (x) { return x > 0; }).reduce(function (s, x) { return s + x; }, 0), N = adds.filter(function (x) { return x < 0; }).reduce(function (s, x) { return s + x; }, 0);
      var asAdd = adds.map(function (x, i) { return i === 0 ? fn(x) : '+ ' + pz(x); }).join(' ');
      return { skill: 'Rechenausdrücke mit mehreren Zahlen', level: 3, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Schreibe jede Subtraktion als Addition der Gegenzahl: ' + asAdd + '.', 'Fasse alle positiven Zahlen zusammen: ' + P + '. Fasse alle negativen Zahlen zusammen: ' + fn(N) + '.', 'Rechne ' + P + ' + ' + pz(N) + '.'],
        solution: shown + ' = ' + asAdd + ' = ' + P + ' + ' + pz(N) + ' = ' + fn(r) + '.',
        verify: function () { return P + N === r ? true : 'Summe passt nicht'; } };
    },
    luecke: function (lvl) {
      var typ = M.pick(['a+x', 'x-b', 'a-x']), a = M.nz(-12, 12), x = M.nz(-12, 12), b = M.nz(-12, 12), c, shown, rule;
      if (typ === 'a+x') { c = a + x; shown = fn(a) + ' + □ = ' + fn(c); rule = '□ = ' + fn(c) + ' − ' + pz(a) + ' = ' + fn(x); }
      else if (typ === 'x-b') { c = x - b; shown = '□ − ' + pz(b) + ' = ' + fn(c); rule = '□ = ' + fn(c) + ' + ' + pz(b) + ' = ' + fn(x); }
      else { c = a - x; shown = fn(a) + ' − □ = ' + fn(c); rule = '□ = ' + fn(a) + ' − ' + pz(c) + ' = ' + fn(x); }
      return { skill: 'Lücken füllen', level: 3, q: 'Welche Zahl gehört in die Lücke? <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: x, label: '□ =' }],
        hints: [typ === 'a+x' ? 'Wie viel musst du zu ' + fn(a) + ' addieren, um ' + fn(c) + ' zu erhalten?' : typ === 'x-b' ? 'Rechne rückwärts: Die Umkehrung von „− ' + pz(b) + '“ ist „+ ' + pz(b) + '“.' : 'Was musst du von ' + fn(a) + ' abziehen, damit ' + fn(c) + ' herauskommt?', 'Nutze die Umkehraufgabe: ' + rule.split(' = ').slice(0, 2).join(' = ') + '.', 'Mach die Probe, indem du deine Zahl in die Lücke einsetzt.'],
        solution: rule + '. Probe: ' + shown.replace('□', pz(x)) + ' ✓',
        verify: function () { var lhs = typ === 'a+x' ? a + x : typ === 'x-b' ? x - b : a - x; return lhs === c ? true : 'Probe falsch'; } };
    },
    konto: function () {
      var B = [['Taschengeld', 20], ['Kinokarte', -9], ['Handyrechnung', -15], ['Geburtstagsgeld', 25], ['Sportschuhe', -45], ['Flohmarkt', 12], ['Konzertkarte', -38], ['Nachhilfe gegeben', 18], ['Buch', -14], ['Busfahrkarte', -22]];
      var start, list, bal, mn;
      for (var t = 0; t < 200; t++) {
        start = M.rnd(-4, 6) * 5; list = M.shuffle(B).slice(0, 5); bal = [start];
        list.forEach(function (x) { bal.push(bal[bal.length - 1] + x[1]); });
        mn = Math.min.apply(null, bal.slice(1));
        if (mn < 0 && mn !== bal[5] && Math.abs(bal[5]) <= 60) break;
      }
      var rows = list.map(function (x) { return '<tr><td>' + x[0] + '</td><td>' + (x[1] > 0 ? '+' : '') + fn(x[1]) + ' €</td></tr>'; }).join('');
      var end = bal[5];
      return { skill: 'Kontostand verfolgen', level: 3, q: 'Lenas Konto steht am Montag bei <b>' + fn(start) + ' €</b>. Danach gibt es nacheinander diese Buchungen:<table class="tab"><tr><th>Buchung</th><th>Betrag</th></tr>' + rows + '</table>a) Wie hoch ist der Kontostand nach allen Buchungen?<br>b) Wie tief war der Kontostand zwischendurch am niedrigsten (nach einer der Buchungen)?',
        inputs: [{ kind: 'num', answer: end, label: 'a) Endstand', unit: '€' }, { kind: 'num', answer: mn, label: 'b) niedrigster Stand', unit: '€' }],
        hints: ['Rechne Buchung für Buchung und schreibe dir jeden Zwischenstand auf.', 'Der erste Zwischenstand ist ' + fn(start) + ' + ' + pz(list[0][1]) + ' = ' + fn(bal[1]) + ' €.', 'Die Zwischenstände sind ' + bal.slice(1, 4).map(function (x) { return fn(x); }).join(' €, ') + ' €, …'],
        solution: 'Zwischenstände: ' + bal.map(function (x) { return fn(x) + ' €'; }).join(' → ') + '. a) Endstand: ' + fn(end) + ' €. b) Am niedrigsten: ' + fn(mn) + ' €.',
        verify: function () { var s = start; list.forEach(function (x) { s += x[1]; }); return s === end ? true : 'Endstand falsch'; } };
    }
  };

  return {
    id: '003', title: 'Rationale Zahlen addieren und subtrahieren', bereich: 'Rationale Zahlen', minutes: '45 bis 60',
    vorkenntnisse: 'Zahlengerade, Gegenzahl und Betrag, Zahlen vergleichen (Module 001 und 002)',
    lead: 'Was ist −5 + 8, und warum ist 3 − (−4) gleich 7? Mit dem Pfeilmodell verstehst du, wie man mit positiven und negativen Zahlen addiert und subtrahiert.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/8e4tovD_Hb0', title: 'Rationale Zahlen addieren - ganz einfach erklärt', ch: 'Lehrerschmidt' }, html: '<p>Morgens zeigt das Thermometer <b>−4 °C</b>. Bis zum Mittag wird es <b>7 Grad wärmer</b>. Am Abend sinkt die Temperatur wieder um <b>9 Grad</b>.</p><p class="note">Wie warm ist es am Mittag? Wie kalt ist es am Abend? Kannst du die Rechnungen aufschreiben?</p><p>Solche Rechnungen mit negativen Zahlen begegnen dir beim Wetter, beim Kontostand oder beim Tauchen. In diesem Modul lernst du, wie das Addieren und Subtrahieren mit rationalen Zahlen funktioniert und welche Regeln dabei helfen.</p>' },
    ziele: ['Ich kann Additionen mit dem Pfeilmodell an der Zahlengeraden darstellen.', 'Ich addiere rationale Zahlen mit gleichen und verschiedenen Vorzeichen.', 'Ich subtrahiere, indem ich die Gegenzahl addiere.', 'Ich vereinfache Ausdrücke wie 5 − (−3) und 5 + (−3).', 'Ich löse Sachaufgaben zu Temperatur, Kontostand und Höhe.'],
    fachwoerter: [['Summe', 'Ergebnis einer Addition. In −3 + 5 = 2 ist 2 die Summe.'], ['Differenz', 'Ergebnis einer Subtraktion. In 4 − 9 = −5 ist −5 die Differenz.'], ['Pfeilmodell', 'Man startet bei der ersten Zahl auf der Zahlengeraden und läuft mit einem Pfeil nach rechts (+) oder links (−).'], ['Gegenzahl', 'Die Zahl mit dem anderen Vorzeichen. Subtrahieren heißt: die Gegenzahl addieren.']],
    diagnose: [
      { q: 'Welche Zahl ist kleiner?', options: ['−7', '−2', 'Beide sind gleich groß', 'Weiß ich noch nicht'], answer: 0, why: '−7 liegt auf der Zahlengeraden weiter links.', review: 'Rationale Zahlen vergleichen (Modul 002)' },
      { q: 'Was ist die Gegenzahl von −9?', options: ['9', '−9', '0', 'Weiß ich noch nicht'], answer: 0, why: 'Die Gegenzahl hat das andere Vorzeichen: 9.', review: 'Gegenzahl (Modul 001)' },
      { q: 'Was ergibt ' + frac(3, 4) + ' + ' + frac(1, 6) + '?', options: [frac(11, 12), frac(4, 10), frac(4, 24), 'Weiß ich noch nicht'], answer: 0, why: 'Gleichnamig machen: ' + frac(9, 12) + ' + ' + frac(2, 12) + ' = ' + frac(11, 12) + '.', review: 'Brüche addieren (Klasse 6)' },
      { q: 'Was ergibt 2,7 + 1,45?', options: ['4,15', '3,52', '4,52', 'Weiß ich noch nicht'], answer: 0, why: 'Komma unter Komma: 2,70 + 1,45 = 4,15.', review: 'Dezimalzahlen addieren (Klasse 6)' }],
    erklaerung:
      '<h3>1. Das Pfeilmodell</h3><p>Du startest bei der ersten Zahl. Addierst du eine <b>positive</b> Zahl, läuft der Pfeil nach <b>rechts</b>. Addierst du eine <b>negative</b> Zahl, läuft er nach <b>links</b>.</p>' +
      '<p class="big-math">−2 + 5 = 3</p>' + arrowline({ min: -6, max: 6, labelEvery: 1, start: -2, moves: [{ d: 5, label: '+5' }] }) +
      '<p class="big-math">1 + (−4) = −3</p>' + arrowline({ min: -6, max: 6, labelEvery: 1, start: 1, moves: [{ d: -4, label: '−4' }] }) +
      '<h3>2. Regeln für die Addition</h3><div class="merk"><b>Merke:</b><br><b>Gleiche Vorzeichen:</b> Addiere die Beträge. Das Ergebnis bekommt das gemeinsame Vorzeichen. &nbsp; −3 + (−5) = −8<br><b>Verschiedene Vorzeichen:</b> Subtrahiere den kleineren Betrag vom größeren. Das Ergebnis bekommt das Vorzeichen der Zahl mit dem größeren Betrag. &nbsp; −7 + 4 = −3</div>' +
      '<h3>3. Subtrahieren heißt Gegenzahl addieren</h3><p>Statt eine Zahl zu subtrahieren, kannst du immer ihre Gegenzahl addieren:</p><p class="big-math">5 − 8 = 5 + (−8) = −3 &nbsp;&nbsp; 3 − (−4) = 3 + 4 = 7</p>' +
      '<div class="merk"><b>Merke:</b> a − b = a + (−b). Besonders wichtig: <b>− (−b) = + b</b> und <b>+ (−b) = − b</b>.</div>' +
      '<p>Warum ist 3 − (−4) = 7? Denk an Schulden: Werden dir 4 € Schulden <b>weggenommen</b>, hast du 4 € mehr.</p>' +
      '<h3>4. Längere Ausdrücke</h3><p>Schreibe zuerst alles als Addition. Dann darfst du die Reihenfolge ändern und positive und negative Zahlen getrennt zusammenfassen:</p><p class="big-math">−7 + 12 − (−5) − 9 = −7 + 12 + 5 + (−9) = 17 + (−16) = 1</p>' +
      '<p class="note"><b>Eingabe-Tipp:</b> Negative Zahlen tippst du mit dem normalen Minuszeichen ein, zum Beispiel -4.</p>',
    entdecken: {
      html: '<p>Stelle eine Rechnung ein. Das Pfeilmodell zeigt Start, Pfeil und Ergebnis.</p><div class="ctl"><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="-8" max="8" step="1" value="-3"></label><label>Rechenzeichen <select id="e_op"><option value="+">+</option><option value="-">−</option></select></label><label>b = <b id="v_b"></b> <input type="range" id="r_b" min="-8" max="8" step="1" value="-4"></label></div><div id="e_svg"></div><p class="big-math" id="e_txt"></p><p class="note" id="e_rule"></p>',
      init: function (root, done) {
        var n = 0, A = root.querySelector('#r_a'), B = root.querySelector('#r_b'), O = root.querySelector('#e_op');
        function draw() {
          var a = +A.value, b = +B.value, sub = O.value === '-', d = sub ? -b : b, r = a + d;
          root.querySelector('#v_a').textContent = fn(a); root.querySelector('#v_b').textContent = fn(b);
          root.querySelector('#e_svg').innerHTML = arrowline({ min: -16, max: 16, labelEvery: 4, start: a, moves: [{ d: d, label: d === 0 ? '' : (d > 0 ? '+' : '−') + Math.abs(d) }] });
          root.querySelector('#e_txt').innerHTML = fn(a) + ' ' + (sub ? '−' : '+') + ' ' + pz(b) + (sub ? ' = ' + fn(a) + ' + ' + pz(-b) : '') + ' = ' + fn(r);
          root.querySelector('#e_rule').innerHTML = sub ? 'Subtrahieren: Du addierst die Gegenzahl ' + fn(-b) + '. Der Pfeil zeigt deshalb nach ' + (d > 0 ? 'rechts' : d < 0 ? 'links' : 'nirgendwohin') + '.' : 'Addieren: ' + (b > 0 ? 'positive Zahl, Pfeil nach rechts.' : b < 0 ? 'negative Zahl, Pfeil nach links.' : 'Null ändert nichts.');
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut! Plus eine positive Zahl und Minus eine negative Zahl führen nach rechts. Plus eine negative Zahl und Minus eine positive Zahl führen nach links.'); }
        A.addEventListener('input', ch); B.addEventListener('input', ch); O.addEventListener('change', ch); draw();
      }
    },
    beispiel: { title: 'Kontostand berechnen', q: 'Malte hat −23 € auf seinem Konto. Es werden 15 € für ein Spiel abgebucht. Danach bekommt er 40 € Taschengeld. Wie hoch ist sein Kontostand jetzt?',
      steps: ['Rechnung aufstellen: Abbuchung heißt minus, Taschengeld heißt plus. −23 − 15 + 40.', 'Erster Schritt: −23 − 15 = −23 + (−15). Gleiche Vorzeichen, Beträge addieren: 23 + 15 = 38. Ergebnis −38.', 'Zweiter Schritt: −38 + 40. Verschiedene Vorzeichen: 40 − 38 = 2. Die 40 hat den größeren Betrag, also ist das Ergebnis positiv: 2.' + arrowline({ min: -40, max: 8, labelEvery: 8, start: -23, moves: [{ d: -15, label: '−15' }, { d: 40, label: '+40' }] }), 'Antwort: Malte hat jetzt 2 € auf dem Konto. Kontrolle: Insgesamt kommen 40 − 15 = 25 € dazu, und −23 + 25 = 2. Passt.'] },
    tasks: { gen: gen, plan: { G: ['pfeil:1', 'add_int:1', 'sub_int:1', 'sach:2'], S: ['pfeil:1', 'add_int:2', 'sub_int:2', 'minusminus:2', 'sach:2'], E: ['add_int:2', 'minusminus:2', 'dez:2', 'bruch:3', 'kette:3', 'luecke:3'] },
      extra: 'konto', test: ['add_int:1', 'sub_int:2', 'minusminus:2', 'dez:2', 'sach:2', 'kette:3'] },
    lerncheck: ['Ich kann Additionen mit dem Pfeilmodell darstellen.', 'Ich addiere rationale Zahlen mit gleichen und verschiedenen Vorzeichen.', 'Ich subtrahiere, indem ich die Gegenzahl addiere.', 'Ich löse Sachaufgaben mit positiven und negativen Zahlen.']
  };
})();
