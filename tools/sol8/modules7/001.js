/* Modul 001 (Klasse 7) · Rationale Zahlen verstehen */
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
  /* Thermometer, maßstabsgetreu */
  function thermo(T, lo, hi, le) {
    var top = 22, bot = 330;
    function Y(t) { return bot - (t - lo) / (hi - lo) * (bot - top); }
    var s = '<svg class="viz" viewBox="0 0 170 380" role="img" aria-label="Thermometer" style="max-width:150px">';
    s += '<rect x="62" y="' + (top - 12) + '" width="16" height="' + (bot - top + 30) + '" rx="8" fill="#fff" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<rect x="66" y="' + Y(T) + '" width="8" height="' + (bot + 22 - Y(T)) + '" fill="#dc2626"/>';
    s += '<circle cx="70" cy="' + (bot + 26) + '" r="15" fill="#dc2626" stroke="' + LINE + '" stroke-width="2"/>';
    for (var t = lo; t <= hi; t++) {
      var isL = t % le === 0, y = Y(t);
      s += '<line x1="80" y1="' + y + '" x2="' + (isL ? 94 : 87) + '" y2="' + y + '" stroke="' + LINE + '" stroke-width="' + (t === 0 ? 2.4 : isL ? 1.6 : 1) + '"/>';
      if (isL) s += '<text x="100" y="' + (y + 4) + '" font-size="12" font-weight="' + (t === 0 ? 700 : 400) + '" fill="' + TXT + '">' + fn(t) + '</text>';
    }
    s += '<text x="30" y="' + (top + 4) + '" font-size="13" font-weight="700" fill="' + TXT + '">°C</text>';
    return s + '</svg>';
  }
  var LET = ['A', 'B', 'C', 'D'];
  var gen = {
    ablesen: function (lvl) {
      var o, v;
      if (lvl <= 1) { o = { min: -8, max: 8, step: 1, labelEvery: 4 }; do { v = M.nz(-7, 7); } while (v % 4 === 0); }
      else if (lvl === 2) { o = { min: -4, max: 4, step: 0.5, labelEvery: 1 }; v = M.pick([-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, -3.5, -2.5, -1.5, -0.5]); }
      else { o = { min: -2, max: 1, step: 0.1, labelEvery: 0.5 }; do { v = r6(M.rnd(-19, 9) / 10); } while (Math.abs(v * 2 - Math.round(v * 2)) < 1e-9); }
      o.pts = [{ v: v, label: 'P' }];
      var st = o.step, le = o.labelEvery, base = Math.floor(v / le + 1e-9) * le, cnt = Math.round((v - base) / st);
      return { skill: 'Zahl auf der Zahlengeraden ablesen', q: 'Welche Zahl gehört zum Punkt P?' + numline(o), inputs: [{ kind: 'num', answer: v, label: 'P =', placeholder: 'z. B. −3' }],
        hints: ['Prüfe zuerst: Liegt P links von 0 (negativ) oder rechts von 0 (positiv)?', 'Ein kleiner Strich bedeutet hier ' + fn(st) + '. Suche die nächste beschriftete Zahl links von P.', 'Von ' + fn(r6(base)) + ' aus gehst du ' + cnt + ' Strich' + (cnt === 1 ? '' : 'e') + ' nach rechts.'],
        solution: 'Ein Strich entspricht ' + fn(st) + '. Von ' + fn(r6(base)) + ' aus sind es ' + cnt + ' Strich' + (cnt === 1 ? '' : 'e') + ' nach rechts: ' + fn(r6(base)) + ' + ' + cnt + ' · ' + fn(st) + ' = ' + fn(v) + '. Also P = ' + fn(v) + '.',
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && v !== 0 && Math.abs(a + v) < 1e-9) return 'Achte auf das Vorzeichen: P liegt ' + (v < 0 ? 'links' : 'rechts') + ' von 0, die Zahl ist also ' + (v < 0 ? 'negativ' : 'positiv') + '.'; return null; },
        verify: function () { return Math.abs(r6(base + cnt * st) - v) < 1e-9 ? true : 'Ablesen passt nicht'; } };
    },
    thermo: function (lvl) {
      var lo = lvl <= 1 ? -10 : -20, hi = lvl <= 1 ? 10 : 20, le = 5, T;
      do { T = M.rnd(lo + 1, hi - 1); } while (T % le === 0 || (lvl <= 1 && T > 0 && Math.random() < 0.6));
      var base = Math.floor(T / le) * le, cnt = T - base;
      return { skill: 'Temperatur ablesen', q: 'Welche Temperatur zeigt das Thermometer?' + thermo(T, lo, hi, le), inputs: [{ kind: 'num', answer: T, label: 'Temperatur', unit: '°C', placeholder: 'z. B. −4' }],
        hints: ['Liegt das Ende der roten Säule unter der 0, ist die Temperatur negativ.', 'Jeder kleine Strich bedeutet 1 Grad. Suche die beschriftete Zahl direkt unter dem Ende der Säule.', 'Von ' + fn(base) + ' aus zählst du ' + cnt + ' Striche nach oben.'],
        solution: 'Die Säule endet ' + cnt + ' Striche über ' + fn(base) + '. Das sind ' + fn(T) + ' °C, also ' + (T < 0 ? Math.abs(T) + ' Grad unter null.' : T + ' Grad über null.'),
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && Math.abs(a + T) < 1e-9) return 'Die Säule endet ' + (T < 0 ? 'unter' : 'über') + ' der 0. Achte auf das Vorzeichen.'; if (a !== null && T < 0 && Math.abs(a - (base - cnt)) < 1e-9) return 'Unter der 0 werden die Zahlen nach unten hin kleiner. Zähle von ' + fn(base + le) + ' aus nach unten.'; return null; } };
    },
    zuordnen: function (lvl) {
      var half = lvl >= 2, vals;
      for (var t = 0; t < 100; t++) {
        var a = (half ? M.rnd(-7, 7) / 2 : M.nz(-7, 7)); if (a === 0) continue;
        var cand = [a, -a, a + (a > 0 ? -1 : 1) * (half ? 1.5 : 2), M.nz(-7, 7) * (half ? 0.5 : 1)];
        if (cand.some(function (c) { return Math.abs(c) > 7.5 || (half && Math.abs(c) > 3.5); })) continue;
        var ok = cand.every(function (c, i) { return cand.every(function (d, j) { return i === j || Math.abs(c - d) >= (half ? 1 : 2); }); });
        if (ok) { vals = cand; break; }
      }
      if (!vals) vals = half ? [-1.5, 1.5, 0, 3] : [-3, 3, -1, 6];
      var target = vals[0], order = M.shuffle([0, 1, 2, 3]), pts = order.map(function (k, i) { return { v: vals[k], label: LET[i] }; });
      var ans = order.indexOf(0), opp = order.indexOf(1);
      var o = half ? { min: -4, max: 4, step: 0.5, labelEvery: 1 } : { min: -8, max: 8, step: 1, labelEvery: 2 };
      o.pts = pts;
      return { skill: 'Zahlen auf der Zahlengeraden finden', level: half ? 2 : 1, q: 'Welcher Punkt gehört zur Zahl <b>' + fn(target) + '</b>?' + numline(o), inputs: [{ kind: 'mc', label: 'Punkt', options: LET.map(function (l) { return 'Punkt ' + l; }), answer: ans }],
        hints: [target < 0 ? 'Negative Zahlen liegen links von 0.' : 'Positive Zahlen liegen rechts von 0.', 'Die Zahl ' + fn(target) + ' ist ' + fn(Math.abs(target)) + ' Einheiten von 0 entfernt.', 'Gehe von 0 aus ' + fn(Math.abs(target)) + ' Einheiten nach ' + (target < 0 ? 'links' : 'rechts') + '.'],
        solution: fn(target) + ' liegt ' + fn(Math.abs(target)) + ' Einheiten ' + (target < 0 ? 'links' : 'rechts') + ' von 0. Das ist Punkt ' + LET[ans] + '. Punkt ' + LET[opp] + ' gehört zur Gegenzahl ' + fn(-target) + '.',
        mistakes: function (x) { if (+x[0] === opp) return 'Punkt ' + LET[opp] + ' hat zwar den richtigen Abstand von 0, liegt aber auf der falschen Seite. Das ist die Gegenzahl ' + fn(-target) + '.'; return null; },
        verify: function () { return pts[ans].v === target ? true : 'falscher Punkt'; } };
    },
    gegenzahl: function (lvl) {
      if (lvl >= 3 && Math.random() < 0.5) {
        var f = F(M.nz(-9, 9), M.pick([2, 3, 4, 5, 8])); f = M.red(f); if (f.d === 1) f = F(f.n, 1);
        if (Math.random() < 0.5) {
          var a = F(-f.n, f.d);
          return { skill: 'Gegenzahl bestimmen', q: 'Gib die Gegenzahl von <span class="big-math">' + fh(f) + '</span> an.', inputs: [{ kind: 'frac', answer: M.red(a), label: 'Gegenzahl', placeholder: 'z. B. −3/4' }],
            hints: ['Die Gegenzahl liegt auf der anderen Seite der 0, genauso weit entfernt.', 'Nur das Vorzeichen ändert sich, der Bruch bleibt gleich.', 'Aus ' + fh(f) + ' wird ' + fh(a) + '.'],
            solution: 'Die Gegenzahl von ' + fh(f) + ' ist ' + fh(a) + '.' };
        }
        var z = M.nz(-15, 15);
        return { skill: 'Gegenzahl bestimmen', q: 'Was ist die Gegenzahl der Gegenzahl von <b>' + fn(z) + '</b>?', inputs: [{ kind: 'num', answer: z, label: 'Ergebnis' }],
          hints: ['Bestimme zuerst die Gegenzahl von ' + fn(z) + '.', 'Die Gegenzahl von ' + fn(z) + ' ist ' + fn(-z) + '.', 'Jetzt bildest du davon noch einmal die Gegenzahl. Du spiegelst zweimal an der 0.'],
          solution: 'Gegenzahl von ' + fn(z) + ': ' + fn(-z) + '. Gegenzahl von ' + fn(-z) + ': ' + fn(z) + '. Zweimal spiegeln führt zur Ausgangszahl zurück.' };
      }
      var v = lvl <= 1 ? M.nz(-20, 20) : r6(M.nz(-99, 99) / 10);
      return { skill: 'Gegenzahl bestimmen', q: 'Gib die Gegenzahl von <span class="big-math">' + fn(v) + '</span> an.', inputs: [{ kind: 'num', answer: -v, label: 'Gegenzahl', placeholder: 'z. B. −7' }],
        hints: ['Die Gegenzahl hat denselben Abstand von 0, liegt aber auf der anderen Seite.', 'Ändere nur das Vorzeichen: aus Plus wird Minus, aus Minus wird Plus.', 'Die Gegenzahl von ' + fn(v) + ' ist ' + (v < 0 ? 'positiv' : 'negativ') + '.'],
        solution: 'Die Gegenzahl von ' + fn(v) + ' ist ' + fn(-v) + '. Beide sind ' + fn(Math.abs(v)) + ' Einheiten von 0 entfernt.',
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && Math.abs(a - v) < 1e-9) return 'Das ist die Zahl selbst. Die Gegenzahl hat das <b>andere</b> Vorzeichen.'; if (a !== null && v < 0 && Math.abs(a - v) > 1e-9 && Math.abs(Math.abs(a) - Math.abs(v)) > 1e-9) return 'Der Abstand von 0 muss gleich bleiben: ' + fn(Math.abs(v)) + '.'; return null; } };
    },
    betrag: function (lvl) {
      if (lvl >= 3) {
        var b = r6(M.rnd(3, 40) / 2), left = Math.random() < 0.6;
        return { skill: 'Zahl zum Betrag finden', q: 'Eine Zahl a liegt <b>' + (left ? 'links' : 'rechts') + '</b> von 0 und hat den Betrag ' + fn(b) + '. Wie heißt a?', inputs: [{ kind: 'num', answer: left ? -b : b, label: 'a =' }],
          hints: ['Der Betrag ist der Abstand von 0. Also ist a ' + fn(b) + ' Einheiten von 0 entfernt.', 'Es gibt zwei Zahlen mit diesem Betrag: ' + fn(b) + ' und ' + fn(-b) + '.', 'a liegt ' + (left ? 'links' : 'rechts') + ' von 0, ist also ' + (left ? 'negativ' : 'positiv') + '.'],
          solution: '|' + fn(b) + '| = |' + fn(-b) + '| = ' + fn(b) + '. Weil a ' + (left ? 'links' : 'rechts') + ' von 0 liegt, ist a = ' + fn(left ? -b : b) + '.',
          mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && Math.abs(a + (left ? -b : b)) < 1e-9) return 'Der Abstand stimmt, aber a liegt ' + (left ? 'links' : 'rechts') + ' von 0. Prüfe das Vorzeichen.'; return null; } };
      }
      var v = lvl <= 1 ? M.nz(-25, 25) : r6(M.nz(-99, 99) / 10);
      if (v > 0 && Math.random() < 0.6) v = -v;
      return { skill: 'Betrag bestimmen', q: 'Bestimme den Betrag. <span class="big-math">|' + fn(v) + '|</span>', inputs: [{ kind: 'num', answer: Math.abs(v), label: '|' + fn(v) + '| =' }],
        hints: ['Der Betrag ist der Abstand einer Zahl von 0 auf der Zahlengeraden.', 'Ein Abstand ist nie negativ.', fn(v) + ' ist ' + fn(Math.abs(v)) + ' Einheiten von 0 entfernt.'],
        solution: '|' + fn(v) + '| = ' + fn(Math.abs(v)) + ', denn ' + fn(v) + ' ist ' + fn(Math.abs(v)) + ' Einheiten von 0 entfernt.',
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && a < 0) return 'Der Betrag ist ein Abstand und deshalb nie negativ.'; return null; } };
    },
    alltag: function (lvl) {
      var n = M.rnd(2, 40), k = M.rnd(1, 4), big = M.rnd(2, 9) * 100 + M.pick([0, 50]);
      var C = M.pick([
        ['Es ist ' + n + ' Grad unter null.', -n, '°C', 'Temperatur'],
        ['Das Thermometer zeigt ' + n + ' Grad über null.', n, '°C', 'Temperatur'],
        ['Ein U-Boot fährt ' + big + ' m unter dem Meeresspiegel.', -big, 'm', 'Höhe'],
        ['Ein Heißluftballon schwebt ' + big + ' m über dem Meeresspiegel.', big, 'm', 'Höhe'],
        ['Paul hat ' + n + ' € Schulden bei seiner Schwester.', -n, '€', 'Kontostand'],
        ['Auf Miras Konto sind ' + n + ' € Guthaben.', n, '€', 'Kontostand'],
        ['Der Aufzug hält im ' + k + '. Untergeschoss. Das Erdgeschoss ist Stockwerk 0.', -k, '', 'Stockwerk'],
        ['Der Aufzug hält im ' + k + '. Obergeschoss. Das Erdgeschoss ist Stockwerk 0.', k, '', 'Stockwerk'],
        ['Ein Laden macht in einem Monat ' + big + ' € Verlust.', -big, '€', 'Gewinn']]);
      var neg = C[1] < 0;
      return { skill: 'Negative Zahlen im Alltag', level: 1, q: C[0] + '<br>Schreibe die Situation als positive oder negative Zahl.', inputs: [{ kind: 'num', answer: C[1], label: C[3], unit: C[2] || undefined, placeholder: 'z. B. −5' }],
        hints: ['Wörter wie „unter null“, „unter dem Meeresspiegel“, „Schulden“, „Untergeschoss“ und „Verlust“ zeigen eine negative Zahl an.', 'Hier ist die Zahl ' + (neg ? 'negativ. Schreibe ein Minuszeichen davor.' : 'positiv. Du brauchst kein Minuszeichen.'), 'Der Betrag der Zahl ist ' + fn(Math.abs(C[1])) + '.'],
        solution: C[0] + ' Das entspricht ' + fn(C[1]) + (C[2] ? ' ' + C[2] : '') + '.',
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && Math.abs(a + C[1]) < 1e-9) return neg ? 'Die Situation liegt „unter null“. Du brauchst ein Minuszeichen.' : 'Hier liegt alles über null. Die Zahl ist positiv.'; return null; } };
    },
    abstand: function (lvl) {
      var a, b, o;
      if (lvl >= 3) { a = -M.rnd(2, 7) / 2; b = M.rnd(1, 7) / 2; o = { min: -4, max: 4, step: 0.5, labelEvery: 1 }; }
      else if (lvl === 2) { a = -M.rnd(1, 7); b = M.rnd(1, 7); o = { min: -8, max: 8, step: 1, labelEvery: 2 }; }
      else { a = M.nz(-7, 7); do { b = M.nz(-7, 7); } while (b === a); if (a > b) { var t = a; a = b; b = t; } o = { min: -8, max: 8, step: 1, labelEvery: 2 }; }
      var d = r6(b - a);
      o.pts = [{ v: a, label: fn(a) }, { v: b, label: fn(b), col: SEC }];
      return { skill: 'Abstand auf der Zahlengeraden', level: lvl >= 3 ? 3 : 2, q: 'Wie weit liegen die Zahlen ' + fn(a) + ' und ' + fn(b) + ' auf der Zahlengeraden auseinander?' + numline(o), inputs: [{ kind: 'num', answer: d, label: 'Abstand', placeholder: 'z. B. 6' }],
        hints: ['Zähle die Einheiten von der linken bis zur rechten Zahl.', a < 0 && b > 0 ? 'Von ' + fn(a) + ' bis 0 sind es ' + fn(-a) + ' Einheiten, von 0 bis ' + fn(b) + ' sind es ' + fn(b) + ' Einheiten.' : 'Beide Zahlen liegen auf derselben Seite der 0. Zähle direkt von ' + fn(a) + ' bis ' + fn(b) + '.', 'Ein Abstand ist immer positiv.'],
        solution: a < 0 && b > 0 ? 'Von ' + fn(a) + ' bis 0: ' + fn(-a) + '. Von 0 bis ' + fn(b) + ': ' + fn(b) + '. Zusammen: ' + fn(-a) + ' + ' + fn(b) + ' = ' + fn(d) + '.' : 'Von ' + fn(a) + ' bis ' + fn(b) + ' sind es ' + fn(d) + ' Einheiten.',
        mistakes: function (x) { var v = M.parseNum(x[0]); if (v !== null && a < 0 && b > 0 && Math.abs(v - Math.abs(Math.abs(b) - Math.abs(a))) < 1e-9 && Math.abs(v - d) > 1e-9) return 'Die Zahlen liegen auf verschiedenen Seiten der 0. Du musst die beiden Abstände zur 0 <b>addieren</b>.'; if (v !== null && v < 0) return 'Ein Abstand ist nie negativ.'; return null; },
        verify: function () { var c = 0, x = a; while (x < b - 1e-9) { x = r6(x + 0.5); c += 0.5; } return Math.abs(c - d) < 1e-9 ? true : 'Abstand falsch'; } };
    },
    aussage: function () {
      var n = M.rnd(2, 15), m = '−' + n;
      var wahr = ['|' + m + '| = ' + n, 'Die Gegenzahl von ' + m + ' ist ' + n + '.', m + ' liegt links von 0.', m + ' und ' + n + ' sind gleich weit von 0 entfernt.'];
      var falsch = ['|' + m + '| = ' + m, 'Die Gegenzahl von ' + m + ' ist ' + m + '.', m + ' liegt rechts von 0.', 'Der Betrag von ' + m + ' ist negativ.', m + ' ist größer als 0.', '|' + n + '| = ' + m];
      var right = M.pick(wahr), opts = M.shuffle([right].concat(M.shuffle(falsch).slice(0, 3)));
      return { skill: 'Gegenzahl und Betrag verstehen', level: 1, q: 'Welche Aussage ist <b>richtig</b>?', inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts, answer: opts.indexOf(right) }],
        hints: ['Negative Zahlen liegen links von 0.', 'Die Gegenzahl hat das andere Vorzeichen. Der Betrag ist der Abstand von 0.', 'Ein Betrag ist nie negativ.'],
        solution: 'Richtig ist: ' + right + (/\.$/.test(right) ? '' : '.') + ' Merke: |' + m + '| = ' + n + ', die Gegenzahl von ' + m + ' ist ' + n + ', und ' + m + ' liegt links von 0.' };
    },
    gegen_abstand: function () {
      var d = M.rnd(5, 21), h = d / 2;
      return { skill: 'Gegenzahl und Abstand verknüpfen', level: 3, q: 'Zwei Zahlen sind Gegenzahlen voneinander. Auf der Zahlengeraden liegen sie <b>' + d + ' Einheiten</b> auseinander.<br>a) Wie heißt die kleinere der beiden Zahlen?<br>b) Welchen Betrag haben beide Zahlen?', inputs: [{ kind: 'num', answer: -h, label: 'a) kleinere Zahl' }, { kind: 'num', answer: h, label: 'b) Betrag' }],
        hints: ['Gegenzahlen liegen gleich weit links und rechts von 0. Die 0 liegt genau in der Mitte.', 'Jede der beiden Zahlen ist also ' + d + ' : 2 Einheiten von 0 entfernt.', d + ' : 2 = ' + fn(h) + '. Die kleinere Zahl liegt links von 0.'],
        solution: 'Die 0 liegt genau in der Mitte. Jede Zahl ist ' + d + ' : 2 = ' + fn(h) + ' Einheiten von 0 entfernt. Die Zahlen heißen ' + fn(-h) + ' und ' + fn(h) + '. Die kleinere ist ' + fn(-h) + ', der Betrag ist ' + fn(h) + '.',
        mistakes: function (x) { var a = M.parseNum(x[0]); if (a !== null && Math.abs(a + d) < 1e-9) return 'Der Abstand ' + d + ' liegt zwischen den beiden Zahlen. Von 0 aus ist es nur die Hälfte.'; return null; },
        verify: function () { return Math.abs(h - (-h) - d) < 1e-9 ? true : 'Abstand passt nicht'; } };
    }
  };

  var expl0 = numline({ min: -5, max: 5, step: 0.5, labelEvery: 1, pts: [{ v: -3.5, label: '−3,5' }, { v: -1, label: '−1', col: SEC }, { v: 2.5, label: '2,5', col: ACC }], aria: 'Zahlengerade mit positiven und negativen Zahlen' });
  var expl1 = numline({ min: -5, max: 5, step: 1, labelEvery: 1, pts: [{ v: -3, label: '−3' }, { v: 3, label: '3', col: SEC }], seg: { from: -3, to: 0, label: '|−3| = 3' }, aria: 'Gegenzahl und Betrag' });

  return {
    id: '001', title: 'Rationale Zahlen verstehen', bereich: 'Rationale Zahlen', minutes: '45 bis 60',
    vorkenntnisse: 'Zahlenstrahl, Brüche und Dezimalzahlen',
    lead: 'Was bedeuten −8 °C oder ein Kontostand von −20 €? Du lernst Zahlen kleiner als null kennen und findest sie auf der Zahlengeraden.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/Jpm5cNIIZLA', title: 'Rationale Zahl - Was ist das?', ch: 'Lehrerschmidt' }, html: '<p>Im Januar meldet der Wetterbericht für den Morgen <b>−6 °C</b>. Am Nachmittag sind es <b>3 °C</b>. Gleichzeitig schaut Lina auf ihr Handy: Ihr Konto zeigt <b>−15 €</b>, weil sie zu viel abgehoben hat.</p><p class="note">Was bedeutet das Minuszeichen in beiden Fällen? Ist −6 °C kälter oder wärmer als 3 °C? Wie weit ist −6 von der 0 entfernt?</p><p>Bisher hast du nur mit Zahlen ab 0 gerechnet. In diesem Modul lernst du die Zahlen <b>unter null</b> kennen und wie du sie auf der Zahlengeraden darstellst.</p>' },
    ziele: ['Ich kann negative Zahlen in Alltagssituationen erkennen und aufschreiben.', 'Ich kann rationale Zahlen auf der Zahlengeraden ablesen und eintragen.', 'Ich kann Temperaturen auf einem Thermometer ablesen, auch unter null.', 'Ich kann die Gegenzahl einer Zahl angeben.', 'Ich kann den Betrag einer Zahl bestimmen und als Abstand von 0 erklären.'],
    fachwoerter: [['Negative Zahl', 'Eine Zahl kleiner als 0, zum Beispiel −4 oder −0,5. Sie hat ein Minuszeichen als Vorzeichen.'], ['Rationale Zahlen', 'Alle positiven und negativen Brüche und Dezimalzahlen und die 0, zum Beispiel −2, ' + '−' + frac(1, 2) + ', 0 und 3,7.'], ['Gegenzahl', 'Die Zahl, die auf der anderen Seite der 0 gleich weit entfernt liegt. Die Gegenzahl von −5 ist 5.'], ['Betrag', 'Der Abstand einer Zahl von 0. Man schreibt |−5| = 5. Ein Betrag ist nie negativ.']],
    diagnose: [
      { q: 'Welche Zahl liegt auf dem Zahlenstrahl genau in der Mitte zwischen 0 und 1?', options: ['0,5', '0,1', '1,5', 'Weiß ich noch nicht'], answer: 0, why: 'Die Hälfte von 1 ist 0,5.', review: 'Dezimalzahlen am Zahlenstrahl (Klasse 6)' },
      { q: 'Welche Dezimalzahl hat denselben Wert wie ' + frac(3, 4) + '?', options: ['0,75', '0,34', '3,4', 'Weiß ich noch nicht'], answer: 0, why: frac(3, 4) + ' = ' + frac(75, 100) + ' = 0,75.', review: 'Brüche in Dezimalzahlen umwandeln (Klasse 6)' },
      { q: 'Welche Zahl ist größer?', options: ['0,7', '0,65', 'Beide sind gleich groß', 'Weiß ich noch nicht'], answer: 0, why: '0,7 = 0,70 und 0,70 ist größer als 0,65.', review: 'Dezimalzahlen vergleichen (Klasse 6)' },
      { q: 'Das Thermometer zeigt 12 °C. Am Abend ist es 5 Grad kälter. Wie warm ist es dann?', options: ['7 °C', '17 °C', '5 °C', 'Weiß ich noch nicht'], answer: 0, why: 'Kälter heißt weniger: 12 − 5 = 7.', review: 'Größen im Alltag, Temperaturen' }],
    erklaerung:
      '<h3>1. Zahlen unter null</h3><p>Im Alltag gibt es viele Situationen, in denen man unter die 0 kommt: Temperaturen unter null, Schulden auf dem Konto, Orte unter dem Meeresspiegel oder Stockwerke unter dem Erdgeschoss. Dafür gibt es <b>negative Zahlen</b>. Sie haben das Vorzeichen <b>−</b>.</p>' +
      '<div class="merk"><b>Merke:</b> Zahlen größer als 0 sind <b>positiv</b> (+3 oder einfach 3). Zahlen kleiner als 0 sind <b>negativ</b> (−3). Die 0 ist weder positiv noch negativ.</div>' +
      '<h3>2. Die Zahlengerade</h3><p>Du verlängerst den Zahlenstrahl über die 0 hinaus nach links. So entsteht die <b>Zahlengerade</b>. Rechts von 0 liegen die positiven, links die negativen Zahlen. Auch Dezimalzahlen und Brüche haben ihren Platz, zum Beispiel −3,5 genau zwischen −4 und −3.</p>' + expl0 +
      '<p>Die Zahlen …, −2, −1, 0, 1, 2, … heißen <b>ganze Zahlen</b>. Nimmst du alle positiven und negativen Brüche und Dezimalzahlen dazu, erhältst du die <b>rationalen Zahlen</b>.</p>' +
      '<h3>3. Gegenzahl und Betrag</h3><p>Spiegelst du eine Zahl an der 0, erhältst du ihre <b>Gegenzahl</b>. −3 und 3 sind Gegenzahlen. Beide sind 3 Einheiten von 0 entfernt. Dieser Abstand heißt <b>Betrag</b>.</p>' + expl1 +
      '<div class="merk"><b>Merke:</b> Die <b>Gegenzahl</b> hat denselben Abstand von 0, aber das andere Vorzeichen. Der <b>Betrag</b> |a| ist der Abstand von a zur 0. Er ist nie negativ.<br><span class="big-math">|−3| = 3 &nbsp; |3| = 3 &nbsp; |0| = 0</span></div>' +
      '<p class="note"><b>Eingabe-Tipp:</b> Negative Zahlen tippst du mit dem normalen Minuszeichen ein, zum Beispiel -4 oder -2,5.</p>',
    entdecken: {
      html: '<p>Verschiebe die Zahl a. Die Zahlengerade zeigt a, die Gegenzahl −a und den Betrag |a|. Wähle auch eine Situation aus dem Alltag.</p><div class="ctl"><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="-9" max="9" step="1" value="-4"></label><label>Situation <select id="e_ctx"><option value="t">Temperatur</option><option value="k">Kontostand</option><option value="s">Stockwerk</option></select></label></div><div id="e_svg"></div><p class="big-math" id="e_txt"></p><p class="note" id="e_ctxt"></p>',
      init: function (root, done) {
        var n = 0, R = root.querySelector('#r_a'), C = root.querySelector('#e_ctx');
        function word(a, c) {
          if (c === 't') return a > 0 ? a + ' Grad über null' : a < 0 ? Math.abs(a) + ' Grad unter null' : 'genau 0 Grad';
          if (c === 'k') return a > 0 ? a + ' € Guthaben' : a < 0 ? Math.abs(a) + ' € Schulden' : 'kein Guthaben und keine Schulden';
          return a > 0 ? 'das ' + a + '. Obergeschoss' : a < 0 ? 'das ' + Math.abs(a) + '. Untergeschoss' : 'das Erdgeschoss';
        }
        function draw() {
          var a = +R.value, c = C.value;
          root.querySelector('#v_a').textContent = fn(a);
          var pts = a === 0 ? [{ v: 0, label: 'a = −a = 0' }] : [{ v: a, label: 'a' }, { v: -a, label: '−a', col: SEC }];
          root.querySelector('#e_svg').innerHTML = numline({ min: -10, max: 10, step: 1, labelEvery: 2, pts: pts, seg: a === 0 ? null : { from: Math.min(0, a), to: Math.max(0, a), label: '|a| = ' + Math.abs(a) }, aria: 'Zahl, Gegenzahl und Betrag' });
          root.querySelector('#e_txt').innerHTML = 'a = ' + fn(a) + ' &nbsp; Gegenzahl −a = ' + fn(-a) + ' &nbsp; |a| = ' + Math.abs(a);
          root.querySelector('#e_ctxt').innerHTML = 'Bedeutung: a = ' + fn(a) + ' heißt ' + word(a, c) + '. Die Gegenzahl ' + fn(-a) + ' heißt ' + word(-a, c) + '.';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Zahl und Gegenzahl liegen spiegelbildlich zur 0. Beide haben denselben Betrag, also denselben Abstand von 0.'); }
        R.addEventListener('input', ch); C.addEventListener('change', ch); draw();
      }
    },
    beispiel: { title: 'Temperaturen deuten', q: 'Eine Wetterstation meldet am Morgen −6 °C. Gib die Gegenzahl und den Betrag von −6 an. Was bedeuten sie?',
      steps: ['−6 °C bedeutet 6 Grad unter null. Auf der Zahlengeraden liegt −6 sechs Einheiten links von 0.', 'Gegenzahl: Du spiegelst −6 an der 0 und erhältst 6. Das wären 6 Grad über null.', 'Betrag: Der Abstand von −6 zur 0 ist 6. Also |−6| = 6.' + numline({ min: -8, max: 8, step: 1, labelEvery: 2, pts: [{ v: -6, label: '−6' }, { v: 6, label: '6', col: SEC }], seg: { from: -6, to: 0, label: '|−6| = 6' } }), 'Antwort: Die Gegenzahl ist 6, der Betrag ist 6. Kontrolle: −6 und 6 sind beide 6 Einheiten von 0 entfernt, und der Betrag ist nicht negativ.'] },
    tasks: { gen: gen, plan: { G: ['aussage:1', 'alltag:1', 'ablesen:1', 'gegenzahl:1'], S: ['alltag:1', 'ablesen:2', 'thermo:1', 'gegenzahl:2', 'betrag:2'], E: ['ablesen:3', 'zuordnen:2', 'thermo:2', 'gegenzahl:3', 'betrag:3', 'abstand:2'] },
      extra: 'gegen_abstand', test: ['alltag:1', 'ablesen:2', 'zuordnen:2', 'gegenzahl:2', 'betrag:2', 'abstand:2'] },
    lerncheck: ['Ich kann negative Zahlen im Alltag erkennen und aufschreiben.', 'Ich finde rationale Zahlen auf der Zahlengeraden.', 'Ich kann die Gegenzahl einer Zahl angeben.', 'Ich kann den Betrag einer Zahl bestimmen.']
  };
})();
