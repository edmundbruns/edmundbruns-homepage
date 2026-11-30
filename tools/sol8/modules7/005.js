/* Modul 005 (Klasse 7) · Rechengesetze und Rechenvorteile */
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
  var LAWS = ['Kommutativgesetz (Vertauschungsgesetz)', 'Assoziativgesetz (Verbindungsgesetz)', 'Distributivgesetz (Verteilungsgesetz)'];
  function evalStr(s) { return Function('return ' + s.replace(/(\d)\s(?=\d{3})/g, "$1").replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/,/g, '.'))(); }
  var gen = {
    gesetz: function () {
      var a = M.nz(-12, 15), b = M.nz(-12, 15), c = M.nz(-9, 9); if (a === b) b = a + 5; var law = M.rnd(0, 2), mul = Math.random() < 0.5, op = mul ? ' · ' : ' + ', eq;
      if (law === 0) eq = pz(a) + op + pz(b) + ' = ' + pz(b) + op + pz(a);
      else if (law === 1) eq = '(' + pz(a) + op + pz(b) + ')' + op + pz(c) + ' = ' + pz(a) + op + '(' + pz(b) + op + pz(c) + ')';
      else eq = pz(a) + ' · (' + pz(b) + ' + ' + pz(c) + ') = ' + pz(a) + ' · ' + pz(b) + ' + ' + pz(a) + ' · ' + pz(c);
      return { skill: 'Rechengesetze erkennen', level: 1, q: 'Welches Rechengesetz wird hier benutzt? <span class="big-math">' + eq + '</span>', inputs: [{ kind: 'mc', label: 'Rechengesetz', options: LAWS.slice(), answer: law }],
        hints: ['Werden nur zwei Zahlen vertauscht? Dann ist es das Vertauschungsgesetz.', 'Werden nur die Klammern verschoben, die Reihenfolge der Zahlen bleibt aber gleich? Dann ist es das Verbindungsgesetz.', 'Wird eine Zahl mit jedem Summanden in der Klammer multipliziert? Dann ist es das Verteilungsgesetz.'],
        solution: ['Die Zahlen werden vertauscht. Das ist das Kommutativgesetz.', 'Die Reihenfolge bleibt, nur die Klammern werden anders gesetzt. Das ist das Assoziativgesetz.', 'Der Faktor ' + pz(a) + ' wird mit jedem Summanden der Klammer multipliziert. Das ist das Distributivgesetz.'][law],
        verify: function () { var p = eq.split(' = '); return Math.abs(evalStr(p[0]) - evalStr(p[1])) < 1e-9 ? true : 'Gleichung falsch'; } };
    },
    punkt: function (lvl) {
      var a = M.rnd(-10, 20), b = M.nz(-6, 9), c = M.nz(-6, 9), e = M.nz(-6, 6), q = M.nz(-8, 8), d = q * e;
      if (Math.abs(e) === 1) { e = 3; d = q * 3; }
      var r = a - b * c + q, shown = fn(a) + ' − ' + pz(b) + ' · ' + pz(c) + ' + ' + pz(d) + ' : ' + pz(e);
      var ltr = ((a - b) * c + d) / e;
      return { skill: 'Punkt vor Strich', level: lvl <= 1 ? 1 : 2, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Punktrechnung (· und :) kommt vor Strichrechnung (+ und −).', 'Rechne zuerst ' + pz(b) + ' · ' + pz(c) + ' = ' + fn(b * c) + ' und ' + pz(d) + ' : ' + pz(e) + ' = ' + fn(q) + '.', 'Jetzt bleibt: ' + fn(a) + ' − ' + pz(b * c) + ' + ' + pz(q) + '.'],
        solution: shown + ' = ' + fn(a) + ' − ' + pz(b * c) + ' + ' + pz(q) + ' = ' + fn(r) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - ltr) < 1e-9 && ltr !== r) return 'Du hast von links nach rechts gerechnet. Rechne zuerst die Punktrechnungen.'; return null; },
        verify: function () { return Math.abs(evalStr(shown) - r) < 1e-9 ? true : 'falsch'; } };
    },
    klammer: function () {
      var a = M.nz(-9, 9), b = M.nz(-9, 9), c = M.nz(-6, 6), d = M.nz(-6, 6), e = M.nz(-8, 8);
      if (a + b === 0) b += 2;
      var r = (a + b) * c - d * e, shown = '(' + fn(a) + ' + ' + pz(b) + ') · ' + pz(c) + ' − ' + pz(d) + ' · ' + pz(e);
      var noKl = a + b * c - d * e;
      return { skill: 'Klammer vor Punkt vor Strich', level: 2, q: 'Berechne. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Reihenfolge: zuerst die Klammer, dann Punktrechnung, dann Strichrechnung.', 'Klammer: ' + fn(a) + ' + ' + pz(b) + ' = ' + fn(a + b) + '.', 'Dann ' + pz(a + b) + ' · ' + pz(c) + ' = ' + fn((a + b) * c) + ' und ' + pz(d) + ' · ' + pz(e) + ' = ' + fn(d * e) + '.'],
        solution: shown + ' = ' + pz(a + b) + ' · ' + pz(c) + ' − ' + pz(d * e) + ' = ' + fn((a + b) * c) + ' − ' + pz(d * e) + ' = ' + fn(r) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x === noKl && noKl !== r) return 'Die Klammer muss zuerst berechnet werden. Erst danach wird multipliziert.'; if (x !== null && x === -r && r !== 0) return 'Prüfe die Vorzeichen, besonders bei „minus eine negative Zahl“.'; return null; },
        verify: function () { return evalStr(shown) === r ? true : 'falsch'; } };
    },
    geschickt_add: function (lvl) {
      var t = lvl <= 1 ? 'int' : M.pick(['neg', 'dez', 'int']), nums, sum, pairs;
      if (t === 'int') { var p = M.rnd(11, 89), q = M.rnd(11, 89); pairs = [[p, 100 - p], [q, 100 - q]]; }
      else if (t === 'neg') { var u = M.rnd(12, 79), w = M.rnd(5, 60); pairs = [[-u, u], [w, M.nz(-30, 30)]]; }
      else { var x = M.rnd(11, 89) / 10, y = M.rnd(11, 89) / 10; pairs = [[x, r6(10 - x)], [y, r6(10 - y)]]; }
      nums = [pairs[0][0], pairs[1][0], pairs[0][1], pairs[1][1]];
      if (Math.random() < 0.5) nums = [pairs[0][0], pairs[1][1], pairs[1][0], pairs[0][1]];
      sum = r6(nums.reduce(function (s, v) { return s + v; }, 0));
      var shown = nums.map(function (v, i) { return i ? pz(v) : fn(v); }).join(' + ');
      return { skill: 'Geschickt addieren', level: lvl <= 1 ? 1 : 2, q: 'Rechne geschickt im Kopf. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: sum, label: 'Ergebnis' }],
        hints: ['Bei der Addition darfst du die Reihenfolge ändern (Kommutativgesetz) und Klammern beliebig setzen (Assoziativgesetz).', 'Suche Zahlen, die zusammen eine glatte Zahl oder 0 ergeben: ' + pz(pairs[0][0]) + ' + ' + pz(pairs[0][1]) + ' = ' + fn(r6(pairs[0][0] + pairs[0][1])) + '.', 'Fasse dann ' + pz(pairs[1][0]) + ' + ' + pz(pairs[1][1]) + ' = ' + fn(r6(pairs[1][0] + pairs[1][1])) + ' zusammen.'],
        solution: '(' + fn(pairs[0][0]) + ' + ' + pz(pairs[0][1]) + ') + (' + fn(pairs[1][0]) + ' + ' + pz(pairs[1][1]) + ') = ' + fn(r6(pairs[0][0] + pairs[0][1])) + ' + ' + pz(r6(pairs[1][0] + pairs[1][1])) + ' = ' + fn(sum) + '.' };
    },
    geschickt_mul: function () {
      var C = M.pick([[25, 4], [4, 25], [0.5, 2], [20, 5], [-4, 25], [-2, 50], [125, 8], [5, -20]]), k = M.nz(-19, 37);
      if (Math.abs(k) < 3) k = 13;
      var order = M.pick([[0, 2, 1], [1, 2, 0], [0, 1, 2]].filter(function (o) { return o.join() !== '0,1,2' || Math.random() < 0.3; }).concat([[0, 2, 1]]));
      var f = [C[0], C[1], k], shown = order.map(function (i) { return pz(f[i]); }).join(' · ');
      var p = r6(C[0] * C[1]), r = r6(p * k);
      return { skill: 'Geschickt multiplizieren', level: 2, q: 'Rechne geschickt. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: ['Bei der Multiplikation darfst du die Faktoren vertauschen und beliebig zusammenfassen.', 'Fasse zuerst ' + pz(C[0]) + ' · ' + pz(C[1]) + ' zusammen. Das ergibt ' + fn(p) + '.', 'Rechne dann ' + pz(p) + ' · ' + pz(k) + '.'],
        solution: shown + ' = (' + pz(C[0]) + ' · ' + pz(C[1]) + ') · ' + pz(k) + ' = ' + pz(p) + ' · ' + pz(k) + ' = ' + fn(r) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x + r) < 1e-9) return 'Prüfe das Vorzeichen: Zähle die negativen Faktoren.'; return null; },
        verify: function () { return Math.abs(evalStr(shown) - r) < 1e-6 ? true : 'falsch'; } };
    },
    distributiv: function (lvl) {
      var t = M.pick(['nah', 'aus', 'neg']), r, shown, sol, h;
      if (t === 'nah') {
        var a = M.rnd(3, 49), dd = M.pick([-2, -1, 1, 2]), base = M.pick([100, 1000]), b = base + dd; if (base === 1000) a = M.rnd(3, 12);
        r = a * b; shown = a + ' · ' + fn(b);
        h = [shown + ' = ' + a + ' · (' + fn(base) + (dd > 0 ? ' + ' : ' − ') + Math.abs(dd) + ').', 'Multipliziere jeden Teil: ' + a + ' · ' + fn(base) + ' = ' + fn(a * base) + ' und ' + a + ' · ' + Math.abs(dd) + ' = ' + a * Math.abs(dd) + '.'];
        sol = shown + ' = ' + a + ' · (' + fn(base) + (dd > 0 ? ' + ' : ' − ') + Math.abs(dd) + ') = ' + fn(a * base) + (dd > 0 ? ' + ' : ' − ') + a * Math.abs(dd) + ' = ' + fn(r) + '.';
      } else if (t === 'aus') {
        var k = M.rnd(3, 39), b2 = M.rnd(11, 89), c2 = 100 - b2;
        if (Math.random() < 0.4) { b2 = M.rnd(2, 8); c2 = 10 - b2; }
        r = k * (b2 + c2); shown = k + ' · ' + b2 + ' + ' + k + ' · ' + c2;
        h = ['Beide Produkte haben den gemeinsamen Faktor ' + k + '. Klammere ihn aus.', shown + ' = ' + k + ' · (' + b2 + ' + ' + c2 + ').'];
        sol = shown + ' = ' + k + ' · (' + b2 + ' + ' + c2 + ') = ' + k + ' · ' + (b2 + c2) + ' = ' + fn(r) + '.';
      } else {
        var m = -M.rnd(3, 15), p = M.rnd(11, 29), q2 = M.pick([10, 20, 30]) - p; if (q2 === p) q2 = 10 - p;
        r = m * (p + q2); shown = pz(m) + ' · ' + p + ' + ' + pz(m) + ' · ' + pz(q2);
        h = ['Beide Produkte haben den gemeinsamen Faktor ' + pz(m) + '. Klammere ihn aus.', shown + ' = ' + pz(m) + ' · (' + p + ' + ' + pz(q2) + ') = ' + pz(m) + ' · ' + (p + q2) + '.'];
        sol = shown + ' = ' + pz(m) + ' · (' + p + ' + ' + pz(q2) + ') = ' + pz(m) + ' · ' + (p + q2) + ' = ' + fn(r) + '.';
      }
      return { skill: 'Distributivgesetz nutzen', level: 2, q: 'Rechne geschickt mit dem Distributivgesetz. <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: r, label: 'Ergebnis' }],
        hints: [h[0], h[1], 'Rechne jetzt aus. Kontrolle: Überschlage das Ergebnis.'], solution: sol,
        verify: function () { return evalStr(shown) === r ? true : 'falsch'; } };
    },
    luecke: function () {
      var a = M.rnd(3, 12), b = M.nz(-9, 9), c = M.nz(-9, 9), typ = M.rnd(0, 1), shown, x;
      if (typ === 0) { x = c; shown = a + ' · (' + fn(b) + ' + □) = ' + fn(a * b) + ' + ' + pz(a * c); }
      else { x = c; var s = M.pick([10, 20, 100]); b = s - c; shown = a + ' · ' + pz(b) + ' + ' + a + ' · □ = ' + a + ' · ' + s; }
      return { skill: 'Lücken im Distributivgesetz', level: 2, q: 'Welche Zahl gehört in die Lücke, damit die Gleichung stimmt? <span class="big-math">' + shown + '</span>', inputs: [{ kind: 'num', answer: x, label: '□ =' }],
        hints: ['Distributivgesetz: a · (b + c) = a · b + a · c.', typ === 0 ? a + ' · □ muss ' + fn(a * c) + ' ergeben.' : 'In der Klammer müsste stehen: ' + pz(b) + ' + □ = ' + (b + c) + '.', typ === 0 ? '□ = ' + pz(a * c) + ' : ' + a + '.' : '□ = ' + (b + c) + ' − ' + pz(b) + '.'],
        solution: '□ = ' + fn(x) + '. Probe: ' + shown.replace('□', pz(x)) + ' ✓',
        verify: function () { var p = shown.replace('□', pz(x)).split(' = '); return evalStr(p[0]) === evalStr(p[1]) ? true : 'Probe falsch'; } };
    },
    wahr: function () {
      var a = M.rnd(12, 40), b = M.rnd(3, 9), c = M.rnd(2, 5);
      if (b === c) b++;
      var A = a * b * c;
      var right = M.pick([fn(a) + ' − (' + b + ' − ' + c + ') = ' + a + ' − ' + b + ' + ' + c, A + ' : (' + b + ' · ' + c + ') = ' + A + ' : ' + b + ' : ' + c, pz(-a) + ' + ' + b + ' = ' + b + ' + ' + pz(-a), b + ' · (' + a + ' − ' + c + ') = ' + b + ' · ' + a + ' − ' + b + ' · ' + c]);
      var wrongs = [a + ' − (' + b + ' − ' + c + ') = ' + a + ' − ' + b + ' − ' + c, A + ' : (' + b + ' · ' + c + ') = ' + A + ' : ' + b + ' · ' + c, a + ' − ' + b + ' = ' + b + ' − ' + a, b + ' · (' + a + ' − ' + c + ') = ' + b + ' · ' + a + ' − ' + c, A + ' : ' + b + ' = ' + b + ' : ' + A];
      var opts = M.shuffle([right].concat(M.shuffle(wrongs).slice(0, 3)));
      return { skill: 'Gültige Umformungen erkennen', level: 2, q: 'Nur eine Gleichung ist richtig. Welche?', inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts, answer: opts.indexOf(right) }],
        hints: ['Rechne beide Seiten jeder Gleichung aus und vergleiche.', 'Subtraktion und Division sind nicht kommutativ: Du darfst dort nicht einfach vertauschen.', 'Steht ein Minus vor der Klammer, ändern sich beim Weglassen der Klammer die Vorzeichen in der Klammer.'],
        solution: 'Richtig ist ' + right + '. Beide Seiten ergeben ' + fn(evalStr(right.split(' = ')[0])) + '.',
        verify: function () { for (var i = 0; i < opts.length; i++) { var p = opts[i].split(' = '), ok = Math.abs(evalStr(p[0]) - evalStr(p[1])) < 1e-9; if (ok !== (opts[i] === right)) return 'Option ' + opts[i] + ' falsch bewertet'; } return true; } };
    },
    gauss: function () {
      if (Math.random() < 0.5) {
        var n = M.pick([20, 30, 40, 50, 60, 80, 100]), s = n * (n + 1) / 2;
        return { skill: 'Summen geschickt berechnen', level: 3, q: 'Berechne geschickt die Summe aller ganzen Zahlen von 1 bis ' + n + ': <span class="big-math">1 + 2 + 3 + … + ' + (n - 1) + ' + ' + n + '</span>', inputs: [{ kind: 'num', answer: s, label: 'Summe' }],
          hints: ['Ordne die Summanden geschickt zu Paaren: die kleinste mit der größten Zahl, die zweitkleinste mit der zweitgrößten und so weiter.', '1 + ' + n + ' = ' + (n + 1) + ', 2 + ' + (n - 1) + ' = ' + (n + 1) + ', … Jedes Paar ergibt ' + (n + 1) + '.', 'Es gibt ' + n / 2 + ' solche Paare. Rechne ' + n / 2 + ' · ' + (n + 1) + '.'],
          solution: 'Paare bilden: (1 + ' + n + ') + (2 + ' + (n - 1) + ') + … Jedes Paar ergibt ' + (n + 1) + ', es gibt ' + n / 2 + ' Paare. Summe: ' + n / 2 + ' · ' + (n + 1) + ' = ' + fn(s) + '.',
          verify: function () { var t = 0; for (var i = 1; i <= n; i++) t += i; return t === s ? true : 'Summe falsch'; } };
      }
      var a = M.rnd(10, 40), b = a + M.rnd(2, 5), s2 = 0; for (var i = a + 1; i <= b; i++) s2 += i;
      return { skill: 'Summen geschickt berechnen', level: 3, q: 'Berechne geschickt die Summe aller ganzen Zahlen von −' + a + ' bis ' + b + ': <span class="big-math">(−' + a + ') + (−' + (a - 1) + ') + … + (−1) + 0 + 1 + … + ' + (b - 1) + ' + ' + b + '</span>', inputs: [{ kind: 'num', answer: s2, label: 'Summe' }],
        hints: ['Jede Zahl von −' + a + ' bis ' + a + ' hat ihre Gegenzahl in der Summe.', 'Zahl und Gegenzahl ergeben zusammen 0: (−' + a + ') + ' + a + ' = 0, (−' + (a - 1) + ') + ' + (a - 1) + ' = 0, …', 'Übrig bleiben nur die Zahlen von ' + (a + 1) + ' bis ' + b + '.'],
        solution: 'Alle Zahlen von −' + a + ' bis ' + a + ' heben sich paarweise auf. Übrig bleibt ' + (function () { var l = []; for (var j = a + 1; j <= b; j++) l.push(j); return l.join(' + '); })() + ' = ' + s2 + '.',
        verify: function () { var t = 0; for (var j = -a; j <= b; j++) t += j; return t === s2 ? true : 'Summe falsch'; } };
    }
  };

  return {
    id: '005', title: 'Rechengesetze und Rechenvorteile', bereich: 'Rechengesetze', minutes: '45 bis 60',
    vorkenntnisse: 'Rechnen mit rationalen Zahlen (Module 003 und 004)',
    lead: 'Wie rechnet man 25 · 37 · 4 in wenigen Sekunden im Kopf? Du lernst die Rechengesetze kennen und nutzt sie für geschickte Rechenwege.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/CjXVp1IOXrI', title: 'Rechengesetze: Kommutativgesetz - Assoziativgesetz - Distributivgesetz', ch: 'Lehrerschmidt' }, html: '<p>Lea und Tim sollen <b>25 · 37 · 4</b> ausrechnen. Tim rechnet von links nach rechts: 25 · 37 = 925, dann 925 · 4 = 3700. Lea ist viel schneller: „25 · 4 = 100, und 100 · 37 = 3700.“</p><p class="note">Darf Lea die Zahlen einfach anders zusammenfassen? Bei welchen Rechenarten geht das, bei welchen nicht?</p><p>In diesem Modul lernst du die drei wichtigsten Rechengesetze kennen. Mit ihnen sparst du Zeit und vermeidest Fehler, auch bei negativen Zahlen.</p>' },
    ziele: ['Ich kenne das Kommutativ-, das Assoziativ- und das Distributivgesetz.', 'Ich erkenne, welches Rechengesetz in einer Rechnung benutzt wird.', 'Ich beachte die Reihenfolge: Klammer vor Punkt vor Strich.', 'Ich rechne mit Hilfe der Gesetze geschickt, auch mit negativen Zahlen.', 'Ich weiß, dass Subtraktion und Division nicht vertauscht werden dürfen.'],
    fachwoerter: [['Kommutativgesetz', 'Vertauschungsgesetz: a + b = b + a und a · b = b · a.'], ['Assoziativgesetz', 'Verbindungsgesetz: (a + b) + c = a + (b + c) und (a · b) · c = a · (b · c).'], ['Distributivgesetz', 'Verteilungsgesetz: a · (b + c) = a · b + a · c.'], ['Rechenvorteil', 'Ein geschickter Rechenweg, der durch Umordnen oder Zusammenfassen schneller zum Ergebnis führt.']],
    diagnose: [
      { q: 'Was ergibt (−4) · 6?', options: ['−24', '24', '2', 'Weiß ich noch nicht'], answer: 0, why: 'Verschiedene Vorzeichen: Das Ergebnis ist negativ.', review: 'Rationale Zahlen multiplizieren (Modul 004)' },
      { q: 'Was ergibt 7 · 8 + 2?', options: ['58', '70', '17', 'Weiß ich noch nicht'], answer: 0, why: 'Punkt vor Strich: 56 + 2 = 58.', review: 'Punkt vor Strich (Klasse 5)' },
      { q: 'Was ergibt (−8) + 8?', options: ['0', '16', '−16', 'Weiß ich noch nicht'], answer: 0, why: 'Eine Zahl und ihre Gegenzahl ergeben zusammen 0.', review: 'Rationale Zahlen addieren (Modul 003)' },
      { q: 'Was ergibt 25 · 4?', options: ['100', '29', '1000', 'Weiß ich noch nicht'], answer: 0, why: '25 · 4 = 100.', review: 'Einmaleins und Kopfrechnen' }],
    erklaerung:
      '<h3>1. Kommutativgesetz (Vertauschungsgesetz)</h3><p>Bei der Addition und der Multiplikation darfst du die Zahlen vertauschen:</p><p class="big-math">(−7) + 12 = 12 + (−7) &nbsp;&nbsp; (−3) · 5 = 5 · (−3)</p>' +
      '<h3>2. Assoziativgesetz (Verbindungsgesetz)</h3><p>Bei reinen Additionen oder reinen Multiplikationen darfst du die Klammern beliebig setzen:</p><p class="big-math">(17 + 38) + 62 = 17 + (38 + 62) = 117</p>' +
      '<div class="merk"><b>Merke:</b> Bei <b>Plus</b> und bei <b>Mal</b> darfst du vertauschen und beliebig zusammenfassen.<br>Bei <b>Minus</b> und <b>Geteilt</b> nicht: 10 − 4 ≠ 4 − 10 und 24 : (6 : 2) ≠ (24 : 6) : 2. Tipp: Schreibe eine Subtraktion als Addition der Gegenzahl, dann darfst du wieder vertauschen.</div>' +
      '<h3>3. Distributivgesetz (Verteilungsgesetz)</h3><p>Ein Faktor vor der Klammer wird mit jedem Summanden multipliziert. In der anderen Richtung heißt das <b>Ausklammern</b>.</p><p class="big-math">7 · 98 = 7 · (100 − 2) = 700 − 14 = 686</p><p class="big-math">13 · 25 + 13 · 75 = 13 · (25 + 75) = 13 · 100 = 1300</p>' +
      '<div class="merk"><b>Merke:</b> a · (b + c) = a · b + a · c und a · (b − c) = a · b − a · c</div>' +
      '<h3>4. Die Reihenfolge beim Rechnen</h3><ol><li>Klammern zuerst</li><li>Potenzen</li><li>Punktrechnung (· und :) vor Strichrechnung (+ und −)</li><li>Sonst von links nach rechts</li></ol><p class="big-math">20 − 3 · (−4) + 8 : (−2) = 20 + 12 + (−4) = 28</p>' +
      '<p class="note"><b>Rechenvorteile:</b> Suche Paare, die glatte Zahlen ergeben (25 · 4 = 100, 0,5 · 2 = 1, 37 + 63 = 100) oder sich aufheben ((−27) + 27 = 0).</p>',
    entdecken: {
      html: '<p>Wähle ein Rechengesetz und verändere die Zahlen. Vergleiche die beiden Rechenwege.</p><div class="ctl"><label>Gesetz <select id="e_g"><option value="0">Kommutativgesetz</option><option value="1">Assoziativgesetz</option><option value="2">Distributivgesetz</option></select></label><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="1" max="9" step="1" value="3"></label><label>b = <b id="v_b"></b> <input type="range" id="r_b" min="1" max="9" step="1" value="4"></label><label>c = <b id="v_c"></b> <input type="range" id="r_c" min="1" max="9" step="1" value="2"></label></div><div id="e_svg"></div><div id="e_txt"></div>',
      init: function (root, done) {
        var n = 0, G = root.querySelector('#e_g');
        function v(k) { return +root.querySelector('#r_' + k).value; }
        function draw() {
          var a = v('a'), b = v('b'), c = v('c'), g = +G.value, l, r, svg = '';
          ['a', 'b', 'c'].forEach(function (k) { root.querySelector('#v_' + k).textContent = v(k); });
          if (g === 0) { l = a + ' · ' + b + ' = ' + a * b; r = b + ' · ' + a + ' = ' + a * b;
            var u = Math.min(28, 150 / Math.max(a, b));
            svg = '<svg class="viz" viewBox="0 0 340 186" style="max-width:420px" role="img" aria-label="Rechteck gedreht">' + '<rect x="10" y="10" width="' + b * u + '" height="' + a * u + '" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2"/><rect x="180" y="10" width="' + a * u + '" height="' + b * u + '" fill="#fde7c4" stroke="' + LINE + '" stroke-width="2"/><text x="' + (10 + b * u / 2) + '" y="' + (a * u + 28) + '" font-size="13" text-anchor="middle">' + a + ' Reihen mit ' + b + '</text><text x="' + (180 + a * u / 2) + '" y="' + (b * u + 28) + '" font-size="13" text-anchor="middle">' + b + ' Reihen mit ' + a + '</text></svg>'; }
          else if (g === 1) { l = '(' + a + ' + ' + b + ') + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + (a + b + c); r = a + ' + (' + b + ' + ' + c + ') = ' + a + ' + ' + (b + c) + ' = ' + (a + b + c); }
          else { l = a + ' · (' + b + ' + ' + c + ') = ' + a + ' · ' + (b + c) + ' = ' + a * (b + c); r = a + ' · ' + b + ' + ' + a + ' · ' + c + ' = ' + a * b + ' + ' + a * c + ' = ' + (a * b + a * c);
            var w = Math.min(300 / (b + c), 120 / a);
            svg = '<svg class="viz" viewBox="0 0 340 160" style="max-width:420px" role="img" aria-label="Rechteckmodell zum Distributivgesetz"><rect x="20" y="20" width="' + b * w + '" height="' + a * w + '" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2"/><rect x="' + (20 + b * w) + '" y="20" width="' + c * w + '" height="' + a * w + '" fill="#fde7c4" stroke="' + LINE + '" stroke-width="2"/><text x="' + (20 + b * w / 2) + '" y="14" font-size="13" text-anchor="middle">' + b + '</text><text x="' + (20 + b * w + c * w / 2) + '" y="14" font-size="13" text-anchor="middle">' + c + '</text><text x="12" y="' + (20 + a * w / 2 + 4) + '" font-size="13" text-anchor="middle">' + a + '</text><text x="' + (20 + b * w / 2) + '" y="' + (20 + a * w / 2 + 5) + '" font-size="13" text-anchor="middle">' + a * b + '</text><text x="' + (20 + b * w + c * w / 2) + '" y="' + (20 + a * w / 2 + 5) + '" font-size="13" text-anchor="middle">' + a * c + '</text></svg>'; }
          root.querySelector('#e_svg').innerHTML = svg;
          root.querySelector('#e_txt').innerHTML = '<p class="big-math">' + l + '</p><p class="big-math">' + r + '</p><p class="note">Beide Wege führen zum selben Ergebnis. ' + ['Vertauschen ändert ein Produkt nicht.', 'Wie du die Klammern setzt, ist bei einer reinen Addition egal.', 'Die Fläche des ganzen Rechtecks ist gleich der Summe der beiden Teilflächen.'][g] + '</p>';
        }
        function ch() { draw(); n++; if (n >= 3) done('Richtig: Die Rechengesetze gelten für alle Zahlen. Deshalb darfst du sie zum geschickten Rechnen nutzen.'); }
        G.addEventListener('change', ch); ['a', 'b', 'c'].forEach(function (k) { root.querySelector('#r_' + k).addEventListener('input', ch); }); draw();
      }
    },
    beispiel: { title: 'Geschickt rechnen mit Vorzeichen', q: 'Berechne geschickt: <span class="big-math">(−25) · 13 · 4 + 37 · 98</span>',
      steps: ['Erster Teil: Vertausche die Faktoren (Kommutativgesetz) und fasse zusammen (Assoziativgesetz): (−25) · 4 · 13 = (−100) · 13 = −1300.', 'Zweiter Teil mit dem Distributivgesetz: 37 · 98 = 37 · (100 − 2) = 3700 − 74 = 3626.', 'Punkt vor Strich ist damit erledigt. Jetzt addieren: −1300 + 3626 = 2326.', 'Ergebnis: <b>2326</b>. Überschlag zur Kontrolle: −1300 + 3700 = 2400. Das passt ungefähr.'] },
    tasks: { gen: gen, plan: { G: ['gesetz:1', 'punkt:1', 'geschickt_add:1', 'geschickt_mul:2'], S: ['gesetz:1', 'punkt:1', 'geschickt_add:2', 'geschickt_mul:2', 'distributiv:2'], E: ['punkt:2', 'klammer:2', 'geschickt_mul:2', 'distributiv:2', 'luecke:2', 'wahr:2'] },
      extra: 'gauss', test: ['gesetz:1', 'punkt:2', 'klammer:2', 'geschickt_add:2', 'geschickt_mul:2', 'distributiv:2'] },
    lerncheck: ['Ich kenne die drei Rechengesetze und kann sie benennen.', 'Ich rechne in der richtigen Reihenfolge: Klammer vor Punkt vor Strich.', 'Ich nutze Rechenvorteile beim Addieren und Multiplizieren.', 'Ich nutze das Distributivgesetz zum geschickten Rechnen.']
  };
})();
