/* Modul 004 (Klasse 7) · Rationale Zahlen multiplizieren und dividieren */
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
  function negCount(arr) { return arr.filter(function (x) { return x < 0; }).length; }
  function signText(k) { return k % 2 === 0 ? 'gerade, das Ergebnis ist positiv' : 'ungerade, das Ergebnis ist negativ'; }
  function signMist(r, what) {
    return function (v) { var x = M.parseNum(v[0]); if (x !== null && r !== 0 && Math.abs(x + r) < 1e-9) return 'Der Betrag stimmt, aber das Vorzeichen nicht. ' + (what || 'Gleiche Vorzeichen ergeben plus, verschiedene Vorzeichen ergeben minus.'); return null; };
  }
  function pot(b, e, paren) { return (paren ? '(' + fn(b) + ')' : fn(b)) + '<sup>' + e + '</sup>'; }
  var gen = {
    vz_regel: function () {
      var k = M.rnd(2, 4), fs = [], ops = [];
      for (var i = 0; i < k; i++) { fs.push(M.nz(-9, 9) || 2); if (Math.abs(fs[i]) === 1) fs[i] *= M.rnd(2, 9); if (i) ops.push(M.pick(['·', ':'])); }
      if (negCount(fs) === 0) fs[M.rnd(0, k - 1)] *= -1;
      var nc = negCount(fs), shown = fs.map(function (x, i) { return (i ? ' ' + ops[i - 1] + ' ' : '') + pz(x); }).join('');
      var opts = ['Das Ergebnis ist positiv.', 'Das Ergebnis ist negativ.', 'Das Ergebnis ist 0.'];
      return { skill: 'Vorzeichen bestimmen', level: 1, q: 'Welches Vorzeichen hat das Ergebnis? Du musst nicht ausrechnen. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'mc', label: 'Vorzeichen', options: opts, answer: nc % 2 === 0 ? 0 : 1 }],
        hints: ['Beim Multiplizieren und Dividieren kommt es nur auf die Anzahl der negativen Zahlen an.', 'Zähle die negativen Zahlen: Es sind ' + nc + '.', 'Gerade Anzahl: positiv. Ungerade Anzahl: negativ.'],
        solution: 'Es kommen ' + nc + ' negative Zahlen vor. Die Anzahl ist ' + signText(nc) + '.',
        mistakes: function (v) { if (+v[0] === 2) return 'Keiner der Faktoren ist 0, also kann das Ergebnis nicht 0 sein.'; return null; } };
    },
    mul_int: function (lvl) {
      var lim = lvl <= 1 ? 10 : 15, a, b; do { a = M.nz(-lim, lim); b = M.nz(-12, 12); } while ((a > 0 && b > 0) || Math.abs(a) === 1 || Math.abs(b) === 1);
      var r = a * b;
      return { skill: 'Ganze Zahlen multiplizieren', level: lvl <= 1 ? 1 : 2, q: 'Berechne. <span class="big-math">' + pz(a) + ' · ' + pz(b) + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Multipliziere zuerst die Beträge: ' + Math.abs(a) + ' · ' + Math.abs(b) + ' = ' + Math.abs(r) + '.', 'Bestimme dann das Vorzeichen.', (a < 0) === (b < 0) ? 'Beide Faktoren haben das gleiche Vorzeichen: Das Ergebnis ist positiv.' : 'Die Faktoren haben verschiedene Vorzeichen: Das Ergebnis ist negativ.'],
        solution: pz(a) + ' · ' + pz(b) + ' = ' + fn(r) + '. Beträge: ' + Math.abs(a) + ' · ' + Math.abs(b) + ' = ' + Math.abs(r) + '. ' + ((a < 0) === (b < 0) ? 'Gleiche Vorzeichen, also plus.' : 'Verschiedene Vorzeichen, also minus.'),
        mistakes: signMist(r) };
    },
    div_int: function (lvl) {
      var q, b; do { q = M.nz(-12, 12); b = M.nz(-12, 12); } while ((q > 0 && b > 0) || Math.abs(b) === 1 || Math.abs(q) === 1);
      var a = q * b;
      return { skill: 'Ganze Zahlen dividieren', level: lvl <= 1 ? 1 : 2, q: 'Berechne. <span class="big-math">' + pz(a) + ' : ' + pz(b) + '</span>', inputs: [{ kind: 'num', answer: q, label: 'Ergebnis' }],
        hints: ['Dividiere zuerst die Beträge: ' + Math.abs(a) + ' : ' + Math.abs(b) + ' = ' + Math.abs(q) + '.', 'Für die Division gelten dieselben Vorzeichenregeln wie für die Multiplikation.', (a < 0) === (b < 0) ? 'Gleiche Vorzeichen: positiv.' : 'Verschiedene Vorzeichen: negativ.'],
        solution: pz(a) + ' : ' + pz(b) + ' = ' + fn(q) + '. Probe: ' + pz(q) + ' · ' + pz(b) + ' = ' + fn(a) + '.',
        mistakes: signMist(q),
        verify: function () { return q * b === a ? true : 'Probe falsch'; } };
    },
    dezbruch: function (lvl) {
      if (Math.random() < 0.5) {
        if (Math.random() < 0.5) {
          var a = r6(M.nz(-9, 9) / 10), b = r6(M.pick([2, 3, 4, 5, 6, 8, 12, 15]) * (Math.random() < 0.5 ? -1 : 1) / M.pick([1, 2, 10]));
          if (a > 0 && b > 0) a = -a;
          var r = r6(a * b);
          return { skill: 'Dezimalzahlen multiplizieren', level: 2, q: 'Berechne. <span class="big-math">' + pz(a) + ' · ' + pz(b) + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
            hints: ['Rechne zuerst ohne Vorzeichen und ohne Komma.', 'Das Ergebnis hat so viele Nachkommastellen wie beide Faktoren zusammen.', 'Vorzeichen: ' + ((a < 0) === (b < 0) ? 'gleich, also plus.' : 'verschieden, also minus.')],
            solution: pz(a) + ' · ' + pz(b) + ' = ' + fn(r) + '. Betrag: ' + fn(Math.abs(a)) + ' · ' + fn(Math.abs(b)) + ' = ' + fn(Math.abs(r)) + '.', mistakes: signMist(r),
            verify: function () { return Math.abs(a * b - r) < 1e-9 ? true : 'falsch'; } };
        }
        var q = M.nz(-9, 9), d = r6(M.pick([0.2, 0.4, 0.5, 0.25, 0.3, 1.5]) * (Math.random() < 0.5 ? -1 : 1)), A = r6(q * d);
        if (A > 0 && d > 0) { A = -A; q = -q; }
        return { skill: 'Dezimalzahlen dividieren', level: 3, q: 'Berechne. <span class="big-math">' + pz(A) + ' : ' + pz(d) + '</span>', inputs: [{ kind: 'num', answer: q, label: 'Ergebnis' }],
          hints: ['Verschiebe bei beiden Zahlen das Komma gleich weit nach rechts, bis der Teiler keine Nachkommastelle mehr hat.', fn(Math.abs(A)) + ' : ' + fn(Math.abs(d)) + ' = ' + fn(Math.abs(A) * 100) + ' : ' + fn(Math.abs(d) * 100) + ' = ' + Math.abs(q) + '.', 'Vorzeichen: ' + ((A < 0) === (d < 0) ? 'gleich, also plus.' : 'verschieden, also minus.')],
          solution: pz(A) + ' : ' + pz(d) + ' = ' + fn(q) + '. Probe: ' + pz(q) + ' · ' + pz(d) + ' = ' + fn(A) + '.', mistakes: signMist(q),
          verify: function () { return Math.abs(q * d - A) < 1e-9 ? true : 'Probe falsch'; } };
      }
      var D = [2, 3, 4, 5, 6, 8, 9, 10], X, Y, div = Math.random() < 0.5;
      do { X = M.red(F(M.nz(-8, 8), M.pick(D))); Y = M.red(F(M.nz(-8, 8), M.pick(D))); } while (X.d === 1 || Y.d === 1 || (X.n > 0 && Y.n > 0) || Math.abs(X.n) >= X.d * 2 || Math.abs(Y.n) >= Y.d * 2);
      var Rr = div ? M.fdiv(X, Y) : M.fmul(X, Y), Yk = F(Y.d, Y.n);
      return { skill: div ? 'Brüche dividieren' : 'Brüche multiplizieren', level: 3, q: 'Berechne und kürze. <span class="big-math">' + fpz(X) + (div ? ' : ' : ' · ') + fpz(Y) + '</span>', inputs: [{ kind: 'frac', answer: Rr, reduce: true, label: 'Ergebnis (gekürzt)', placeholder: 'z. B. −3/10' }],
        hints: [div ? 'Dividieren durch einen Bruch heißt: mit dem Kehrwert multiplizieren. Der Kehrwert von ' + fh(Y) + ' ist ' + fh(Yk) + '.' : 'Zähler mal Zähler, Nenner mal Nenner.', 'Bestimme das Vorzeichen: ' + ((X.n < 0) === (Y.n < 0) ? 'gleiche Vorzeichen, also plus.' : 'verschiedene Vorzeichen, also minus.'), 'Kürze das Ergebnis vollständig.'],
        solution: fpz(X) + (div ? ' : ' + fpz(Y) + ' = ' + fpz(X) + ' · ' + fpz(Yk) : ' · ' + fpz(Y)) + ' = ' + fh(Rr) + '.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (f && M.feq(f, F(-Rr.n, Rr.d)) && Rr.n !== 0) return 'Der Betrag stimmt, das Vorzeichen nicht.'; if (f && div && M.feq(f, M.fmul(X, Y))) return 'Du hast multipliziert. Bei der Division musst du mit dem Kehrwert malnehmen.'; return null; },
        verify: function () { var x = X.n / X.d, y = Y.n / Y.d, z = div ? x / y : x * y; return Math.abs(z - Rr.n / Rr.d) < 1e-9 ? true : 'falsch'; } };
    },
    potenz: function (lvl) {
      var b = M.rnd(2, 5), e = b <= 3 ? M.rnd(2, 4) : 2, noPar = lvl >= 3 && Math.random() < 0.5;
      if (b === 2 && Math.random() < 0.5) e = M.rnd(3, 5);
      var r = noPar ? -Math.pow(b, e) : Math.pow(-b, e);
      var shown = noPar ? '−' + b + '<sup>' + e + '</sup>' : pot(-b, e, true);
      var prod = Array(e + 1).join('x').split('').map(function () { return '(−' + b + ')'; }).join(' · ');
      return { skill: 'Potenzen mit negativer Basis', level: noPar ? 3 : 2, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: noPar ? ['Achtung: Hier steht keine Klammer. Die Hochzahl gehört nur zur ' + b + ', nicht zum Minuszeichen.', 'Rechne zuerst ' + b + '<sup>' + e + '</sup> = ' + Math.pow(b, e) + '.', 'Setze dann das Minuszeichen davor.'] : ['Schreibe als Produkt: ' + prod + '.', 'Zähle die negativen Faktoren: ' + e + '. Die Anzahl ist ' + signText(e) + '.', 'Betrag: ' + b + '<sup>' + e + '</sup> = ' + Math.pow(b, e) + '.'],
        solution: noPar ? '−' + b + '<sup>' + e + '</sup> = −(' + Array(e + 1).join('x').split('').map(function () { return b; }).join(' · ') + ') = ' + fn(r) + '. Das Minus gehört nicht zur Basis.' : shown + ' = ' + prod + ' = ' + fn(r) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (Math.abs(x + r) < 1e-9) return noPar ? 'Ohne Klammer wird nur ' + b + ' potenziert. Das Minuszeichen bleibt einfach stehen.' : 'Prüfe das Vorzeichen: Bei ' + e + ' negativen Faktoren ist das Ergebnis ' + (e % 2 ? 'negativ' : 'positiv') + '.'; if (x === -b * e || x === b * e) return 'Potenzieren heißt nicht „mal Hochzahl“, sondern die Basis ' + e + '-mal mit sich selbst multiplizieren.'; return null; },
        verify: function () { var p = 1; for (var i = 0; i < e; i++) p *= -b; return (noPar ? -Math.abs(p) : p) === r ? true : 'Potenz falsch'; } };
    },
    anzahl: function () {
      var k = M.rnd(4, 5), fs, r;
      do { fs = []; for (var i = 0; i < k; i++) fs.push(M.pick([-1, -2, -3, 2, 3, -1, 5, -5, 4])); r = fs.reduce(function (s, x) { return s * x; }, 1); } while (Math.abs(r) > 400 || negCount(fs) < 2);
      var nc = negCount(fs);
      return { skill: 'Produkte mit mehreren Faktoren', level: 2, q: 'Berechne. <span class="big-math">' + fs.map(pz).join(' · ') + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Zähle zuerst die negativen Faktoren: ' + nc + '.', 'Die Anzahl ist ' + signText(nc) + '.', 'Multipliziere die Beträge: ' + fs.map(function (x) { return Math.abs(x); }).join(' · ') + ' = ' + Math.abs(r) + '.'],
        solution: nc + ' negative Faktoren, also ' + (nc % 2 ? 'negativ' : 'positiv') + '. Betrag: ' + fs.map(function (x) { return Math.abs(x); }).join(' · ') + ' = ' + Math.abs(r) + '. Ergebnis: ' + fn(r) + '.',
        mistakes: signMist(r, 'Zähle die negativen Faktoren noch einmal. Bei einer geraden Anzahl ist das Ergebnis positiv.') };
    },
    misch: function () {
      var r, shown, sol, hint;
      if (Math.random() < 0.5) {
        var a = M.nz(-8, 8), b = M.nz(-8, 8), d = M.nz(-6, 6), q = M.nz(-9, 9), c = q * d;
        if (Math.abs(d) === 1) d = -3, c = q * d;
        r = a * b + q;
        shown = pz(a) + ' · ' + pz(b) + ' + ' + pz(c) + ' : ' + pz(d);
        hint = 'Rechne zuerst ' + pz(a) + ' · ' + pz(b) + ' = ' + fn(a * b) + ' und ' + pz(c) + ' : ' + pz(d) + ' = ' + fn(q) + '.';
        sol = shown + ' = ' + fn(a * b) + ' + ' + pz(q) + ' = ' + fn(r) + '.';
        var wrong = d !== 0 ? (a * b + c) / d : null;
        return { skill: 'Punkt vor Strich mit Vorzeichen', level: 3, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
          hints: ['Punktrechnung (· und :) geht vor Strichrechnung (+ und −).', hint, 'Addiere die beiden Ergebnisse: ' + fn(a * b) + ' + ' + pz(q) + '.'], solution: sol,
          mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && wrong !== null && Math.abs(x - wrong) < 1e-9 && wrong !== r) return 'Du hast von links nach rechts gerechnet. Denk an Punkt vor Strich.'; return null; } };
      }
      var a2 = M.nz(-9, 9), b2 = M.nz(-9, 9), c2 = M.nz(-6, 6);
      if (a2 === b2) b2 = a2 + 3;
      r = (a2 - b2) * c2;
      shown = '(' + fn(a2) + ' − ' + pz(b2) + ') · ' + pz(c2);
      return { skill: 'Klammern mit Vorzeichen', level: 3, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Was in der Klammer steht, wird zuerst berechnet.', fn(a2) + ' − ' + pz(b2) + ' = ' + fn(a2 - b2) + '.', 'Rechne jetzt ' + pz(a2 - b2) + ' · ' + pz(c2) + '.'],
        solution: shown + ' = ' + pz(a2 - b2) + ' · ' + pz(c2) + ' = ' + fn(r) + '.', mistakes: signMist(r) };
    },
    luecke: function () {
      var typ = M.pick(['mul', 'divA', 'divB']), x = M.nz(-9, 9), b = M.nz(-9, 9), shown, c, rule;
      if (Math.abs(b) === 1) b = -4;
      if (typ === 'mul') { c = b * x; shown = pz(b) + ' · □ = ' + fn(c); rule = '□ = ' + pz(c) + ' : ' + pz(b) + ' = ' + fn(x); }
      else if (typ === 'divA') { c = x; x = c * b; shown = '□ : ' + pz(b) + ' = ' + fn(c); rule = '□ = ' + pz(c) + ' · ' + pz(b) + ' = ' + fn(x); }
      else { var q = x; x = b; var A = q * x; c = q; shown = fn(A) + ' : □ = ' + fn(q); rule = '□ = ' + pz(A) + ' : ' + pz(q) + ' = ' + fn(x); b = A; }
      var X = x;
      return { skill: 'Lücken füllen', level: 3, q: 'Welche Zahl gehört in die Lücke? <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: X, label: '□ =' }],
        hints: ['Nutze die Umkehraufgabe. Die Umkehrung von · ist :, die Umkehrung von : ist ·.', 'Überlege zuerst den Betrag, dann das Vorzeichen.', rule.split(' = ').slice(0, 2).join(' = ') + '.'],
        solution: rule + '. Probe: ' + shown.replace('□', pz(X)) + ' ✓', mistakes: signMist(X),
        verify: function () { var lhs = typ === 'mul' ? b * X : typ === 'divA' ? X / b : b / X; return Math.abs(lhs - c) < 1e-9 ? true : 'Probe falsch'; } };
    },
    sach: function () {
      var t = M.pick(['temp', 'mittel', 'abo']);
      if (t === 'temp') {
        var s = M.rnd(-2, 6), d = M.pick([1.5, 2, 2.5, 3]), h = M.rnd(3, 6), r = r6(s - d * h);
        return { skill: 'Sachaufgaben mit Multiplikation', level: 2, q: 'Am Abend sind es ' + fn(s) + ' °C. Die Temperatur sinkt jede Stunde um ' + fn(d) + ' Grad. Wie kalt ist es nach ' + h + ' Stunden?', inputs: [{ kind: 'num', answer: r, label: 'Temperatur', unit: '°C' }],
          hints: ['Die Veränderung pro Stunde ist ' + fn(-d) + ' Grad.', 'In ' + h + ' Stunden: ' + h + ' · ' + pz(-d) + ' = ' + fn(-d * h) + ' Grad.', 'Rechne ' + fn(s) + ' + ' + pz(r6(-d * h)) + '.'],
          solution: fn(s) + ' + ' + h + ' · ' + pz(-d) + ' = ' + fn(s) + ' + ' + pz(r6(-d * h)) + ' = ' + fn(r) + '. Nach ' + h + ' Stunden sind es ' + fn(r) + ' °C.', mistakes: signMist(r, 'Prüfe, ob die Temperatur unter null gesunken ist.') };
      }
      if (t === 'mittel') {
        var m = M.rnd(-6, 2), T, sum;
        do { T = [0, 0, 0, 0].map(function () { return m + M.rnd(-5, 5); }); sum = T.reduce(function (a, b) { return a + b; }, 0); } while (sum % 4 !== 0 || negCount(T) < 2);
        var mean = sum / 4;
        return { skill: 'Mittelwert mit negativen Zahlen', level: 2, q: 'An vier Tagen wurden morgens diese Temperaturen gemessen: <b>' + T.map(function (x) { return fn(x) + ' °C'; }).join(', ') + '</b>. Berechne den Mittelwert (Durchschnitt).', inputs: [{ kind: 'num', answer: mean, label: 'Mittelwert', unit: '°C' }],
          hints: ['Mittelwert = Summe aller Werte : Anzahl der Werte.', 'Summe: ' + T.map(pz).join(' + ') + ' = ' + fn(sum) + '.', 'Teile durch 4: ' + pz(sum) + ' : 4.'],
          solution: 'Summe: ' + fn(sum) + '. Mittelwert: ' + pz(sum) + ' : 4 = ' + fn(mean) + ' °C.', mistakes: signMist(mean, 'Eine negative Summe geteilt durch 4 ergibt einen negativen Mittelwert.'),
          verify: function () { return mean * 4 === sum ? true : 'Mittelwert falsch'; } };
      }
      var p = M.pick([3, 4, 5, 6, 8, 9, 12]), n = M.rnd(3, 12), r2 = -p * n;
      return { skill: 'Sachaufgaben mit Multiplikation', level: 2, q: 'Für ein Handyspiel-Abo werden jeden Monat ' + p + ' € vom Konto abgebucht. Um wie viel Euro verändert sich der Kontostand in ' + n + ' Monaten? Gib die Veränderung mit Vorzeichen an.', inputs: [{ kind: 'num', answer: r2, label: 'Veränderung', unit: '€' }],
        hints: ['Eine Abbuchung ist eine negative Veränderung: ' + fn(-p) + ' € pro Monat.', 'Rechne ' + n + ' · ' + pz(-p) + '.', 'Das Ergebnis ist negativ, denn der Kontostand wird kleiner.'],
        solution: n + ' · ' + pz(-p) + ' = ' + fn(r2) + '. Der Kontostand sinkt um ' + (-r2) + ' €.', mistakes: signMist(r2, 'Abbuchungen machen den Kontostand kleiner. Die Veränderung ist negativ.') };
    },
    muster: function () {
      var a = M.rnd(11, 60), b; do { b = M.rnd(11, 60); } while (b === a);
      var k = M.rnd(4, 7), r1 = (a % 2 ? -1 : 1) + (b % 2 ? -1 : 1), r2 = Math.pow(-2, k);
      return { skill: 'Potenzmuster erkennen', level: 3, q: 'Entdecke das Muster: (−1)<sup>1</sup> = −1, (−1)<sup>2</sup> = 1, (−1)<sup>3</sup> = −1, …<br>a) Berechne <span class="big-math">(−1)<sup>' + a + '</sup> + (−1)<sup>' + b + '</sup></span><br>b) Berechne <span class="big-math">(−2)<sup>' + k + '</sup></span>',
        inputs: [{ kind: 'num', answer: r1, label: 'a) Ergebnis' }, { kind: 'num', answer: r2, label: 'b) Ergebnis' }],
        hints: ['Bei geraden Hochzahlen ist (−1)<sup>n</sup> = 1, bei ungeraden Hochzahlen ist (−1)<sup>n</sup> = −1.', a + ' ist ' + (a % 2 ? 'ungerade' : 'gerade') + ', ' + b + ' ist ' + (b % 2 ? 'ungerade' : 'gerade') + '.', 'b) 2<sup>' + k + '</sup> = ' + Math.pow(2, k) + '. Die Hochzahl ' + k + ' ist ' + (k % 2 ? 'ungerade, also negativ.' : 'gerade, also positiv.')],
        solution: 'a) (−1)<sup>' + a + '</sup> = ' + fn(a % 2 ? -1 : 1) + ' und (−1)<sup>' + b + '</sup> = ' + fn(b % 2 ? -1 : 1) + '. Summe: ' + fn(r1) + '. b) (−2)<sup>' + k + '</sup> = ' + fn(r2) + ', denn ' + k + ' negative Faktoren ergeben ein ' + (k % 2 ? 'negatives' : 'positives') + ' Ergebnis.',
        verify: function () { return Math.pow(-1, a) + Math.pow(-1, b) === r1 ? true : 'Muster falsch'; } };
    }
  };

  return {
    id: '004', title: 'Rationale Zahlen multiplizieren und dividieren', bereich: 'Rationale Zahlen', minutes: '45 bis 60',
    vorkenntnisse: 'Rationale Zahlen addieren und subtrahieren (Modul 003), Brüche und Dezimalzahlen multiplizieren',
    lead: 'Warum ist „Minus mal Minus“ gleich Plus? Du entdeckst die Vorzeichenregeln, rechnest mit ihnen und berechnest Potenzen mit negativer Basis.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/bCffZc1w8kM', title: 'rationale Zahlen multiplizieren - ganz einfach erklärt', ch: 'Lehrerschmidt' }, html: '<p>Für ein Handyspiel werden jeden Monat <b>4 €</b> abgebucht. Nach 3 Monaten hat sich der Kontostand also um 3 · (−4) € = <b>−12 €</b> verändert.</p><p class="note">Und wie war der Kontostand vor 3 Monaten im Vergleich zu heute? Die Zeit „zurück“ ist −3. Was ergibt dann (−3) · (−4)?</p><p>Vor 3 Monaten war der Kontostand um 12 € <b>höher</b>. Also muss (−3) · (−4) = +12 sein. In diesem Modul lernst du, warum das so ist, und welche Regeln für das Multiplizieren und Dividieren gelten.</p>' },
    ziele: ['Ich kenne die Vorzeichenregeln für die Multiplikation und Division.', 'Ich multipliziere und dividiere ganze Zahlen, Dezimalzahlen und Brüche mit Vorzeichen.', 'Ich bestimme das Vorzeichen eines Produkts mit vielen Faktoren.', 'Ich berechne Potenzen mit negativer Basis und unterscheide (−3)² und −3².', 'Ich beachte Punkt vor Strich bei Aufgaben mit Vorzeichen.'],
    fachwoerter: [['Produkt', 'Ergebnis einer Multiplikation. Die Zahlen heißen Faktoren.'], ['Quotient', 'Ergebnis einer Division.'], ['Vorzeichenregel', 'Gleiche Vorzeichen ergeben plus, verschiedene Vorzeichen ergeben minus.'], ['Potenz', 'Kurzschreibweise für gleiche Faktoren: (−2)³ = (−2) · (−2) · (−2). Die −2 heißt Basis, die 3 Hochzahl (Exponent).']],
    diagnose: [
      { q: 'Was ergibt (−3) + (−5)?', options: ['−8', '8', '2', 'Weiß ich noch nicht'], answer: 0, why: 'Gleiche Vorzeichen: Beträge addieren, das Minus bleibt.', review: 'Rationale Zahlen addieren (Modul 003)' },
      { q: 'Was ergibt ' + frac(2, 3) + ' · ' + frac(3, 4) + '?', options: [frac(1, 2), frac(5, 7), frac(8, 9), 'Weiß ich noch nicht'], answer: 0, why: 'Zähler mal Zähler, Nenner mal Nenner: ' + frac(6, 12) + ' = ' + frac(1, 2) + '.', review: 'Brüche multiplizieren (Klasse 6)' },
      { q: 'Was ergibt 0,4 · 0,5?', options: ['0,2', '2', '0,02', 'Weiß ich noch nicht'], answer: 0, why: '4 · 5 = 20, zwei Nachkommastellen: 0,20 = 0,2.', review: 'Dezimalzahlen multiplizieren (Klasse 6)' },
      { q: 'Was bedeutet 2³?', options: ['2 · 2 · 2 = 8', '2 · 3 = 6', '2 + 2 + 2 = 6', 'Weiß ich noch nicht'], answer: 0, why: 'Die Hochzahl gibt an, wie oft die Basis mit sich selbst multipliziert wird.', review: 'Potenzen (Klasse 5/6)' }],
    erklaerung:
      '<h3>1. Positive Zahl mal negative Zahl</h3><p>Multiplizieren ist wiederholtes Addieren: <span class="big-math">3 · (−2) = (−2) + (−2) + (−2) = −6</span></p>' +
      '<h3>2. Negative Zahl mal negative Zahl</h3><p>Schau dir das Muster an. Der erste Faktor wird jedes Mal um 1 kleiner, das Ergebnis wird jedes Mal um 2 <b>größer</b>:</p>' +
      '<table class="tab"><tr><td>3 · (−2) = −6</td></tr><tr><td>2 · (−2) = −4</td></tr><tr><td>1 · (−2) = −2</td></tr><tr><td>0 · (−2) = 0</td></tr><tr><td><b>(−1) · (−2) = 2</b></td></tr><tr><td><b>(−2) · (−2) = 4</b></td></tr></table>' +
      '<div class="merk"><b>Merke (Vorzeichenregeln):</b> Multipliziere oder dividiere die Beträge. Dann gilt:<br><b>Gleiche Vorzeichen:</b> Das Ergebnis ist positiv. &nbsp; (−4) · (−5) = 20 &nbsp; (−20) : (−4) = 5<br><b>Verschiedene Vorzeichen:</b> Das Ergebnis ist negativ. &nbsp; (−4) · 5 = −20 &nbsp; 20 : (−4) = −5</div>' +
      '<p>Die Division ist die Umkehrung der Multiplikation. Deshalb gelten für sie dieselben Regeln: Aus (−4) · (−5) = 20 folgt 20 : (−5) = −4.</p>' +
      '<h3>3. Viele Faktoren</h3><p>Zähle die negativen Faktoren. Ist ihre Anzahl <b>gerade</b>, ist das Ergebnis positiv. Ist sie <b>ungerade</b>, ist es negativ.</p><p class="big-math">(−1) · 2 · (−3) · (−2) = −12 &nbsp; <small>(drei negative Faktoren)</small></p>' +
      '<h3>4. Potenzen mit negativer Basis</h3><p class="big-math">(−3)² = (−3) · (−3) = 9 &nbsp;&nbsp; (−2)³ = (−2) · (−2) · (−2) = −8</p><p><b>Achtung:</b> −3² ohne Klammer bedeutet −(3 · 3) = −9. Die Hochzahl gehört nur zur Zahl direkt davor.</p>' +
      '<p class="note">Auch mit Vorzeichen gilt: Klammern zuerst, dann Punkt vor Strich. Beispiel: (−3) · 4 + (−12) : (−3) = −12 + 4 = −8.</p>',
    entdecken: {
      html: '<p>Wähle einen festen Faktor b und verschiebe den Faktor a. Beobachte das Muster in der Übersicht.</p><div class="ctl"><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="-5" max="5" step="1" value="-2"></label><label>b = <select id="e_b"><option value="-3">−3</option><option value="-2" selected>−2</option><option value="2">2</option><option value="3">3</option></select></label></div><div id="e_tab"></div><div id="e_svg"></div><p class="big-math" id="e_txt"></p>',
      init: function (root, done) {
        var n = 0, A = root.querySelector('#r_a'), B = root.querySelector('#e_b');
        function draw() {
          var a = +A.value, b = +B.value;
          root.querySelector('#v_a').textContent = fn(a);
          var rows = '';
          for (var i = 5; i >= -5; i--) rows += '<span style="display:inline-block;white-space:nowrap;padding:4px 8px;border:1px solid #c9d6ef;border-radius:8px;' + (i === a ? 'background:#fde7c4;font-weight:700' : 'background:#fff') + '">' + pz(i) + ' · ' + pz(b) + ' = ' + fn(i * b) + '</span>';
          root.querySelector('#e_tab').innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;font-size:.9em;margin:8px 0">' + rows + '</div>';
          root.querySelector('#e_svg').innerHTML = numline({ min: -15, max: 15, step: 1, labelEvery: 5, pts: [{ v: a * b, label: fn(a * b), col: ACC }], aria: 'Ergebnis auf der Zahlengeraden' });
          root.querySelector('#e_txt').innerHTML = pz(a) + ' · ' + pz(b) + ' = ' + fn(a * b) + ' &nbsp; <small>' + (a === 0 ? '(ein Faktor ist 0)' : (a < 0) === (b < 0) ? '(gleiche Vorzeichen: positiv)' : '(verschiedene Vorzeichen: negativ)') + '</small>';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Wird a um 1 kleiner, ändert sich das Ergebnis immer um denselben Wert. Deshalb muss Minus mal Minus Plus ergeben.'); }
        A.addEventListener('input', ch); B.addEventListener('change', ch); draw();
      }
    },
    beispiel: { title: 'Ein Ausdruck mit Vorzeichen', q: 'Berechne <span class="big-math">(−2)³ + 18 : (−3) · 2</span>.',
      steps: ['Potenzen zuerst: (−2)³ = (−2) · (−2) · (−2). Drei negative Faktoren, also negativ: −8.', 'Dann Punktrechnung von links nach rechts: 18 : (−3) = −6, danach (−6) · 2 = −12.', 'Zum Schluss die Strichrechnung: −8 + (−12) = −20.', 'Ergebnis: <b>−20</b>. Kontrolle des Vorzeichens: Beide Teile sind negativ, also muss auch die Summe negativ sein.'] },
    tasks: { gen: gen, plan: { G: ['vz_regel:1', 'mul_int:1', 'div_int:1', 'sach:2'], S: ['vz_regel:1', 'mul_int:2', 'div_int:2', 'potenz:2', 'sach:2'], E: ['mul_int:2', 'dezbruch:2', 'anzahl:2', 'potenz:3', 'misch:3', 'luecke:3'] },
      extra: 'muster', test: ['mul_int:1', 'div_int:2', 'dezbruch:2', 'anzahl:2', 'potenz:3', 'misch:3'] },
    lerncheck: ['Ich kenne die Vorzeichenregeln für · und :.', 'Ich multipliziere und dividiere rationale Zahlen sicher.', 'Ich bestimme das Vorzeichen eines Produkts mit vielen Faktoren.', 'Ich unterscheide (−3)² und −3².']
  };
})();
