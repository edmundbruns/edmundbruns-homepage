/* Modul 019 (Klasse 7) · Prozentsatz berechnen */
var MODULE = (function () {
  var C_LINE = '#115e59', C_FILL = '#e6f4f1', C_ACC = '#d97706', C_HI = '#1d4ed8', C_TXT = '#172036', C_MUT = '#526079';
  var f = M.fmtNum;
  function pc(x) { return f(x) + ' %'; }
  function rd(x, n) { var p = Math.pow(10, n == null ? 1 : n); return Math.round(x * p) / p; }
  function near(a, b) { return Math.abs(a - b) < 1e-9; }
  function isNum(v, x, tol) { var y = M.parseNum(v); return y !== null && Math.abs(y - x) <= (tol || 1e-6); }
  var PS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95];
  /* Grundwert und Prozentsatz so wählen, dass der Prozentwert ganzzahlig ist */
  function pickGP(Gs, ps) {
    for (var t = 0; t < 200; t++) { var G = M.pick(Gs), p = M.pick(ps || PS), W = G * p / 100; if (near(W, Math.round(W)) && W > 0 && W < G) return { G: G, p: p, W: Math.round(W) }; }
    return { G: 200, p: 30, W: 60 };
  }
  function bruchHtml(a, b) { return '<span class="frac"><span>' + f(a) + '</span><span>' + f(b) + '</span></span>'; }
  /* Prozentstreifen: Grundwert = ganzer Streifen, Prozentwert markiert */
  function strip(W, G, o) {
    o = o || {}; var w = 320, x0 = 10, y0 = 26, h = 26, L = Math.min(W / G, 1.5), full = w / (o.max || 1);
    var s = '<svg class="viz" viewBox="0 0 340 92" role="img" aria-label="Prozentstreifen" style="max-width:420px">';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + full + '" height="' + h + '" fill="#fff" stroke="' + C_LINE + '" stroke-width="2"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + Math.round(full * L * 10) / 10 + '" height="' + h + '" fill="' + C_HI + '" fill-opacity="0.75"/>';
    for (var k = 1; k < 10; k++) s += '<line x1="' + (x0 + full * k / 10) + '" y1="' + (y0 + h - 6) + '" x2="' + (x0 + full * k / 10) + '" y2="' + (y0 + h) + '" stroke="' + C_LINE + '"/>';
    s += '<text x="' + x0 + '" y="' + (y0 + h + 16) + '" font-size="11" fill="' + C_MUT + '">0 %</text><text x="' + (x0 + full) + '" y="' + (y0 + h + 16) + '" font-size="11" text-anchor="end" fill="' + C_MUT + '">100 %</text>';
    s += '<text x="' + x0 + '" y="' + (y0 - 8) + '" font-size="12" font-weight="700" fill="' + C_HI + '">' + (o.wl || 'W = ' + f(W)) + '</text><text x="' + (x0 + full) + '" y="' + (y0 - 8) + '" font-size="12" font-weight="700" text-anchor="end" fill="' + C_LINE + '">' + (o.gl || 'G = ' + f(G)) + '</text>';
    if (o.pl) { var fw = full * L; s += fw >= 52 ? '<text x="' + (x0 + fw / 2) + '" y="' + (y0 + h / 2 + 5) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">' + o.pl + '</text>' : '<text x="' + (x0 + fw + 6) + '" y="' + (y0 + h / 2 + 5) + '" font-size="13" font-weight="700" fill="' + C_ACC + '">' + o.pl + '</text>'; }
    return s + '</svg>';
  }
  function solStd(W, G, p, wu) {
    wu = wu ? ' ' + wu : '';
    return 'p % = W : G = ' + f(W) + wu + ' : ' + f(G) + wu + ' = ' + f(W / G) + ' = ' + pc(p);
  }
  function stdMistakes(W, G, p) {
    return function (v) {
      var x = M.parseNum(v[v.length - 1]); if (x === null) return null;
      if (near(x, W / G) && !near(W / G, p)) return 'Du hast W : G = ' + f(W / G) + ' richtig gerechnet. Das ist eine Dezimalzahl. Für den Prozentsatz musst du noch mit 100 multiplizieren.';
      if (G > 0 && W > 0 && Math.abs(x - G / W * 100) < 0.06) return 'Du hast G durch W geteilt. Richtig ist umgekehrt: Prozentwert geteilt durch Grundwert, also ' + f(W) + ' : ' + f(G) + '.';
      if (near(x, W)) return 'Das ist der Prozentwert W. Gesucht ist aber, wie viel Prozent W vom Grundwert ist.';
      if (near(x, 100 - p)) return 'Das ist der Anteil, der übrig bleibt. Lies die Frage noch einmal genau.';
      return null;
    };
  }
  var CTX = [
    { t: 'In der Klasse 7c sind {G} Kinder. {W} davon kommen mit dem Fahrrad zur Schule.', a: 'der Kinder kommen mit dem Fahrrad', Gs: [20, 25, 50] },
    { t: 'In einer Lostrommel liegen {G} Lose. {W} davon sind Gewinne.', a: 'der Lose sind Gewinne', Gs: [40, 50, 80, 120, 200, 300, 400] },
    { t: 'Bei einer Umfrage wurden {G} Personen befragt. {W} davon essen am liebsten Pizza.', a: 'der Befragten essen am liebsten Pizza', Gs: [40, 50, 60, 80, 120, 200, 250, 300, 400, 500] },
    { t: 'Beim Torwandschießen gab es {G} Schüsse. {W} davon waren Treffer.', a: 'der Schüsse waren Treffer', Gs: [20, 25, 40, 50, 60] },
    { t: 'Im Obsthof stehen {G} Apfelbäume. {W} davon tragen schon Früchte.', a: 'der Apfelbäume tragen schon Früchte', Gs: [40, 60, 80, 120, 200, 300] }];
  var gen = {
    bruch: function () {
      var d = M.pick([2, 4, 5, 10, 20, 25, 50]), n; do { n = M.rnd(1, d - 1); } while (M.gcd(n, d) !== 1);
      var k = M.pick([1, 2, 3]), G = d * k, W = n * k, p = n * 100 / d;
      return { skill: 'Anteil als Bruch, dann Prozent', level: 1, q: 'Von ' + G + ' Kindern einer Gruppe tragen ' + W + ' eine Brille. Wie viel Prozent der Kinder tragen eine Brille?<br><small>Tipp: Schreibe den Anteil als Bruch mit dem Nenner 100.</small>',
        inputs: [{ kind: 'num', label: 'Prozentsatz p %', unit: '%', answer: p }],
        hints: ['Der Anteil ist ' + bruchHtml(W, G) + '.', (k > 1 ? 'Kürze zuerst: ' + bruchHtml(W, G) + ' = ' + bruchHtml(n, d) + '. ' : '') + 'Erweitere dann auf den Nenner 100: Multipliziere Zähler und Nenner mit ' + (100 / d) + '.', bruchHtml(n, d) + ' = ' + bruchHtml(n * 100 / d, 100) + '. Hundertstel sind Prozent.'],
        solution: bruchHtml(W, G) + (k > 1 ? ' = ' + bruchHtml(n, d) : '') + ' = ' + bruchHtml(p, 100) + ' = ' + pc(p) + '.',
        mistakes: stdMistakes(W, G, p), verify: function () { return near(p * G / 100, W) || 'p passt nicht'; } };
    },
    formel: function (lvl) {
      var o = lvl >= 2 ? pickGP([60, 80, 120, 150, 160, 240, 250, 300, 400, 450, 500, 600, 750, 800]) : pickGP([20, 40, 50, 80, 200, 300, 400, 500], [10, 20, 25, 30, 40, 50, 60, 75, 80]);
      var u = M.pick([['€', '€'], ['g', 'g'], ['m', 'm'], ['ml', 'ml']]);
      return { skill: 'Prozentsatz mit der Formel', level: lvl, q: 'Berechne den Prozentsatz.<br>Grundwert G = ' + f(o.G) + ' ' + u[0] + ', Prozentwert W = ' + f(o.W) + ' ' + u[0] + '.',
        inputs: [{ kind: 'num', label: 'p % =', unit: '%', answer: o.p }],
        hints: ['Für den Prozentsatz gilt: p % = W : G.', 'Rechne ' + f(o.W) + ' : ' + f(o.G) + '. Das ergibt eine Dezimalzahl.', f(o.W) + ' : ' + f(o.G) + ' = ' + f(o.W / o.G) + '. Wandle in Prozent um: mal 100.'],
        solution: solStd(o.W, o.G, o.p, u[1]) + '.',
        mistakes: stdMistakes(o.W, o.G, o.p), verify: function () { return near(o.G * o.p / 100, o.W) || 'Probe falsch'; } };
    },
    dezimal: function () {
      var o = pickGP([20, 25, 40, 50, 80, 125, 200, 250, 400, 500]), q = o.W / o.G;
      return { skill: 'Über die Dezimalzahl zum Prozentsatz', level: 1, q: 'Ein Saftgetränk enthält ' + o.W + ' ml Orangensaft in einer ' + o.G + '-ml-Flasche.<br>a) Berechne den Anteil W : G als Dezimalzahl.<br>b) Gib den Anteil in Prozent an.',
        inputs: [{ kind: 'num', label: 'a) W : G =', answer: q }, { kind: 'num', label: 'b) p % =', unit: '%', answer: o.p }],
        hints: ['Teile den Prozentwert durch den Grundwert: ' + o.W + ' : ' + o.G + '.', o.W + ' : ' + o.G + ' = ' + f(q) + '.', 'Eine Dezimalzahl wird zur Prozentzahl, wenn du das Komma um zwei Stellen nach rechts verschiebst: ' + f(q) + ' = ' + pc(o.p) + '.'],
        solution: 'a) ' + o.W + ' ml : ' + o.G + ' ml = ' + f(q) + '. b) ' + f(q) + ' = ' + bruchHtml(o.p, 100) + ' = ' + pc(o.p) + '. Der Saftanteil beträgt ' + pc(o.p) + '.',
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); if (a !== null && Math.abs(a - o.p) < 1e-9) return 'In a) ist die Dezimalzahl gesucht, noch nicht die Prozentzahl. ' + pc(o.p) + ' gehört in Feld b).'; if (b !== null && near(b, q)) return 'In b) musst du die Dezimalzahl noch mit 100 multiplizieren.'; return null; },
        verify: function () { return near(q * 100, o.p) || 'falsch'; } };
    },
    sach: function () {
      var c = M.pick(CTX), o = pickGP(c.Gs);
      return { skill: 'Prozentsatz in Sachaufgaben', level: 2, q: c.t.replace('{G}', o.G).replace('{W}', o.W) + ' Wie viel Prozent sind das?',
        inputs: [{ kind: 'num', label: 'Prozentsatz', unit: '%', answer: o.p }],
        hints: ['Grundwert G ist das Ganze: ' + o.G + '. Prozentwert W ist der Teil: ' + o.W + '.', 'p % = W : G = ' + o.W + ' : ' + o.G + '.', o.W + ' : ' + o.G + ' = ' + f(o.W / o.G) + ' = ' + pc(o.p) + '.'],
        solution: 'G = ' + o.G + ', W = ' + o.W + '. ' + solStd(o.W, o.G, o.p) + '. Antwort: ' + pc(o.p) + ' ' + c.a + '.',
        mistakes: stdMistakes(o.W, o.G, o.p), verify: function () { return near(o.W * 100 / o.G, o.p) || 'falsch'; } };
    },
    vergleich: function () {
      var a, b;
      for (var t = 0; t < 100; t++) { a = pickGP([20, 25, 40, 50], [20, 25, 30, 35, 40, 45, 50, 60, 64, 72, 75, 80]); b = pickGP([20, 25, 40, 50], [20, 25, 30, 35, 40, 45, 50, 60, 64, 72, 75, 80]); if (a.G !== b.G && Math.abs(a.p - b.p) >= 5 && a.W !== b.W && (a.W > b.W) !== (a.p > b.p)) break; a = null; }
      if (!a) { a = { G: 25, W: 18, p: 72 }; b = { G: 40, W: 26, p: 65 }; }
      var better = a.p > b.p ? 0 : 1;
      return { skill: 'Anteile mit Prozent vergleichen', level: 2, q: 'Beim Freiwurf-Training trifft Lena ' + a.W + ' von ' + a.G + ' Würfen. Ben trifft ' + b.W + ' von ' + b.G + ' Würfen.<br>a) Berechne beide Trefferquoten in Prozent.<br>b) Wer hat die bessere Trefferquote?',
        inputs: [{ kind: 'num', label: 'a) Lena', unit: '%', answer: a.p }, { kind: 'num', label: 'a) Ben', unit: '%', answer: b.p }, { kind: 'mc', label: 'b) Bessere Quote', options: ['Lena', 'Ben'], answer: better }],
        hints: ['Die Anzahl der Treffer allein reicht nicht zum Vergleichen, denn die Gesamtzahl der Würfe ist verschieden.', 'Lena: ' + a.W + ' : ' + a.G + ' = ' + f(a.W / a.G) + '. Ben: ' + b.W + ' : ' + b.G + ' = ' + f(b.W / b.G) + '.', 'Wandle beide Dezimalzahlen in Prozent um und vergleiche.'],
        solution: 'Lena: ' + solStd(a.W, a.G, a.p) + '. Ben: ' + solStd(b.W, b.G, b.p) + '. ' + (better === 0 ? 'Lena' : 'Ben') + ' hat die bessere Quote, obwohl ' + (better === 0 ? 'Ben' : 'Lena') + ' mehr Treffer hat.',
        mistakes: function (v) { if (v[2] !== '' && +v[2] !== better) return 'Vergleiche die Prozentsätze, nicht die Anzahl der Treffer. Wer mehr Würfe hat, kann leichter mehr Treffer haben.'; return null; },
        verify: function () { return (a.W / a.G > b.W / b.G) === (better === 0) || 'Vergleich falsch'; } };
    },
    runden: function () {
      var G, W;
      do { G = M.pick([7, 9, 11, 12, 13, 15, 16, 18, 21, 24, 27, 30, 32, 35]); W = M.rnd(1, G - 1); } while (near(W * 100 / G, rd(W * 100 / G, 1)) || near(W * 10000 / G, Math.round(W * 10000 / G)));
      var p = rd(W * 100 / G, 1), q = W / G;
      return { skill: 'Prozentsatz runden', level: 3, q: 'Bei einem Test hast du ' + W + ' von ' + G + ' Punkten erreicht. Wie viel Prozent sind das? Runde auf eine Stelle nach dem Komma.',
        inputs: [{ kind: 'num', label: 'Prozentsatz (gerundet)', unit: '%', answer: p, tol: 0.051 }],
        hints: ['p % = W : G = ' + W + ' : ' + G + '.', W + ' : ' + G + ' ≈ ' + f(rd(q, 4)) + ' (Taschenrechner oder schriftlich).', f(rd(q, 4)) + ' = ' + f(rd(q * 100, 2)) + ' %. Runde auf eine Nachkommastelle.'],
        solution: W + ' : ' + G + ' ≈ ' + f(rd(q, 4)) + ' = ' + f(rd(q * 100, 2)) + ' % ≈ ' + pc(p) + '.',
        mistakes: stdMistakes(W, G, p), verify: function () { return Math.abs(p * G / 100 - W) < G * 0.0005 + 1e-9 || 'Rundung falsch'; } };
    },
    ueber100: function () {
      var G = M.pick([20, 40, 50, 80, 120, 200, 400]), p = M.pick([105, 110, 115, 120, 125, 130, 140, 150, 175, 200]), W = G * p / 100;
      if (!near(W, Math.round(W))) return gen.ueber100();
      return { skill: 'Prozentsatz über 100 %', level: 3, q: 'Für das Schulfest wurden ' + G + ' Bratwürste eingeplant. Verkauft wurden am Ende ' + W + ' Stück, weil nachbestellt wurde. Wie viel Prozent der geplanten Menge wurden verkauft?',
        inputs: [{ kind: 'num', label: 'Prozentsatz', unit: '%', answer: p }],
        hints: ['Der Grundwert ist die geplante Menge: ' + G + '. Der Prozentwert ist die verkaufte Menge: ' + W + '.', 'Der Prozentwert ist hier größer als der Grundwert. Dann ist der Prozentsatz größer als 100 %.', W + ' : ' + G + ' = ' + f(W / G) + '. Mal 100 ergibt den Prozentsatz.'],
        solution: solStd(W, G, p) + '. Es wurden ' + pc(p) + ' der geplanten Menge verkauft, also ' + pc(p - 100) + ' mehr als geplant.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, p - 100)) return 'Das ist nur der Teil, der mehr verkauft wurde. Gefragt ist der Anteil der gesamten verkauften Menge an der geplanten Menge.'; if (x !== null && Math.abs(x - G / W * 100) < 0.06) return 'Du hast G durch W geteilt. Rechne W : G = ' + W + ' : ' + G + '.'; return null; },
        verify: function () { return near(G * p / 100, W) || 'falsch'; } };
    },
    rechnung: function () {
      var o = pickGP([20, 40, 50, 80, 200, 400], [10, 20, 25, 40, 50, 60, 75]);
      var lhs = 'p % = ';
      var opts = M.shuffle([
        [o.W + ' : ' + o.G + ' = ' + f(o.W / o.G) + ' = ' + pc(o.p), true],
        [o.G + ' : ' + o.W + ' = ' + f(rd(o.G / o.W, 2)) + ' = ' + pc(rd(o.G / o.W * 100, 0)), false],
        [o.W + ' · ' + o.G + ' : 100 = ' + f(o.W * o.G / 100), false],
        [o.W + ' − ' + o.G + ' : 100 = ' + f(rd(o.W - o.G / 100, 2)), false]]);
      return { skill: 'Richtige Rechnung erkennen', level: 1, q: 'Von ' + o.G + ' Pflanzen im Schulgarten blühen ' + o.W + '. Welche Rechnung liefert den Prozentsatz der blühenden Pflanzen?' + strip(o.W, o.G, { wl: 'W = ' + o.W + ' blühend', gl: 'G = ' + o.G + ' Pflanzen' }),
        inputs: [{ kind: 'mc', label: 'Wähle die richtige Rechnung', options: opts.map(function (x) { return lhs + x[0]; }), answer: opts.findIndex(function (x) { return x[1]; }) }],
        hints: ['Der Prozentsatz gibt an, welcher Teil vom Ganzen gemeint ist.', 'Teil geteilt durch Ganzes: W : G.', 'Der Prozentsatz muss hier kleiner als 100 % sein, denn nicht alle Pflanzen blühen.'],
        solution: 'Richtig ist p % = W : G = ' + o.W + ' : ' + o.G + ' = ' + f(o.W / o.G) + ' = ' + pc(o.p) + '.' };
    },
    rest: function () {
      var G = M.pick([40, 50, 80, 200, 300, 400, 500]), a, b, r, wo = G >= 200 ? 'einer Schule' : 'eines Jahrgangs';
      for (var t = 0; t < 200; t++) { var pa = M.pick([10, 20, 25, 30, 35, 40, 45]), pb = M.pick([10, 15, 20, 25, 30, 35]); a = G * pa / 100; b = G * pb / 100; r = G - a - b; if (near(a, Math.round(a)) && near(b, Math.round(b)) && r > 0 && pa + pb <= 85) break; }
      var p = r * 100 / G;
      return { skill: 'Prozentsatz vom Rest', level: 2, q: 'Von ' + G + ' Schülerinnen und Schülern ' + wo + ' fahren ' + a + ' mit dem Bus und ' + b + ' mit dem Fahrrad. Die übrigen kommen zu Fuß. Wie viel Prozent kommen zu Fuß?',
        inputs: [{ kind: 'num', label: 'zu Fuß', unit: '%', answer: p }],
        hints: ['Berechne zuerst, wie viele zu Fuß kommen: ' + G + ' − ' + a + ' − ' + b + '.', 'Zu Fuß kommen ' + r + '. Jetzt gilt W = ' + r + ' und G = ' + G + '.', r + ' : ' + G + ' = ' + f(r / G) + '.'],
        solution: 'Zu Fuß: ' + G + ' − ' + a + ' − ' + b + ' = ' + r + '. ' + solStd(r, G, p) + '. Kontrolle: Bus ' + pc(a * 100 / G) + ' + Fahrrad ' + pc(b * 100 / G) + ' + zu Fuß ' + pc(p) + ' = 100 %.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, (a + b) * 100 / G)) return 'Das ist der Anteil von Bus und Fahrrad zusammen. Gefragt ist der Rest.'; if (x !== null && near(x, r)) return 'Das ist die Anzahl der Kinder, die zu Fuß kommen. Rechne noch ' + r + ' : ' + G + ' und dann in Prozent.'; return null; },
        verify: function () { return near((a + b + r) * 100 / G, 100) || 'Summe falsch'; } };
    },
    einheit: function () {
      var cases = [
        function () { var G = M.pick([1.5, 2, 2.5, 4, 5]), o = pickGP([G * 1000], [10, 20, 30, 40, 60, 75, 80]); return { t: 'Ein Kuchenrezept braucht ' + f(G) + ' kg Teig. Davon sind ' + o.W + ' g Zucker.', g: f(G) + ' kg = ' + f(G * 1000) + ' g', W: o.W, G: G * 1000, p: o.p, u: 'g' }; },
        function () { var G = M.pick([2, 3, 4, 5]), o = pickGP([G * 60], [5, 10, 15, 20, 25, 30, 40, 50, 60, 75]); return { t: 'Ein Ausflug dauert ' + G + ' Stunden. Davon verbringt die Klasse ' + o.W + ' Minuten im Bus.', g: G + ' h = ' + G * 60 + ' min', W: o.W, G: G * 60, p: o.p, u: 'min' }; },
        function () { var G = M.pick([2, 4, 5, 8]), o = pickGP([G * 1000], [5, 10, 15, 20, 25, 40, 50, 60]); return { t: 'Ein Wanderweg ist ' + G + ' km lang. ' + o.W + ' m davon führen durch einen Wald.', g: G + ' km = ' + G * 1000 + ' m', W: o.W, G: G * 1000, p: o.p, u: 'm' }; }];
      var c = M.pick(cases)();
      return { skill: 'Prozentsatz mit Einheiten umrechnen', level: 3, q: c.t + ' Wie viel Prozent sind das?',
        inputs: [{ kind: 'num', label: 'Prozentsatz', unit: '%', answer: c.p }],
        hints: ['W und G müssen in derselben Einheit stehen. Rechne zuerst um.', c.g + '.', 'p % = ' + c.W + ' ' + c.u + ' : ' + c.G + ' ' + c.u + ' = ' + f(c.W / c.G) + '.'],
        solution: c.g + '. ' + solStd(c.W, c.G, c.p, c.u) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; var G0 = c.u === 'min' ? c.G / 60 : c.G / 1000; if (near(x, c.W / G0 * 100) || near(x, c.W / G0)) return 'Achte auf die Einheiten. Rechne den Grundwert zuerst in ' + c.u + ' um.'; return null; },
        verify: function () { return near(c.G * c.p / 100, c.W) || 'falsch'; } };
    },
    aenderung: function () {
      var up = Math.random() < 0.5, o = pickGP([20, 40, 50, 60, 80, 120, 150, 200, 250], [10, 20, 25, 30, 40, 50]);
      var alt = o.G, neu = up ? o.G + o.W : o.G - o.W;
      return { skill: 'Prozentuale Änderung', level: 3, q: 'Ein Fahrrad kostete ' + alt + ' €. Jetzt kostet es ' + neu + ' €.<br>a) Um wie viel Euro hat sich der Preis ' + (up ? 'erhöht' : 'verringert') + '?<br>b) Um wie viel Prozent hat sich der Preis ' + (up ? 'erhöht' : 'verringert') + '?',
        inputs: [{ kind: 'num', label: 'a) Änderung', unit: '€', answer: o.W }, { kind: 'num', label: 'b) Änderung', unit: '%', answer: o.p }],
        hints: ['Berechne zuerst die Änderung in Euro: ' + (up ? neu + ' € − ' + alt + ' €' : alt + ' € − ' + neu + ' €') + '.', 'Der Grundwert ist immer der <b>alte</b> Preis: G = ' + alt + ' €. Die Änderung ist der Prozentwert W = ' + o.W + ' €.', 'p % = ' + o.W + ' : ' + alt + ' = ' + f(o.W / alt) + '.'],
        solution: 'a) Änderung: ' + o.W + ' €. b) p % = ' + o.W + ' € : ' + alt + ' € = ' + f(o.W / alt) + ' = ' + pc(o.p) + '. Der Preis hat sich um ' + pc(o.p) + (up ? ' erhöht.' : ' verringert.'),
        mistakes: function (v) { var x = M.parseNum(v[1]); if (x !== null && Math.abs(x - o.W / neu * 100) < 0.06 && !near(alt, neu)) return 'Du hast durch den neuen Preis geteilt. Der Grundwert ist der alte Preis ' + alt + ' €.'; if (x !== null && Math.abs(x - neu / alt * 100) < 1e-6) return 'Das ist der neue Preis in Prozent vom alten Preis. Gefragt ist die Änderung: ' + pc(neu / alt * 100) + ' − 100 %.'; return null; },
        verify: function () { return near(alt * (1 + (up ? 1 : -1) * o.p / 100), neu) || 'falsch'; } };
    }
  };

  return {
    id: '019', title: 'Prozentsatz berechnen', bereich: 'Prozent', minutes: '45 bis 60',
    vorkenntnisse: 'Grundbegriffe G, W und p %, Prozentwert und Grundwert berechnen, Brüche und Dezimalzahlen in Prozent umwandeln',
    lead: 'Wer hat besser getroffen: 18 von 24 oder 21 von 30? Mit dem Prozentsatz kannst du Anteile fair vergleichen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/fhwrBm_tqFg', title: 'Prozentsatz berechnen einfach erklärt - Prozentrechnung 3', ch: 'Mathe - simpleclub' }, html: '<p>Beim Basketball-Training der Klasse 7a wird gezählt. <b>Emma</b> trifft <b>18 von 24</b> Würfen. <b>Noah</b> trifft <b>21 von 30</b> Würfen. Noah hat mehr Treffer. Aber hat er auch besser geworfen?</p><p class="note">Leitfrage: Wie kannst du zwei Anteile vergleichen, wenn die Gesamtzahlen verschieden sind?</p><p>In diesem Modul lernst du, wie viel Prozent ein Teil vom Ganzen ist. Am Ende kannst du sagen, wer die bessere Trefferquote hat.</p>' },
    ziele: ['Ich kann den Prozentsatz als Anteil des Prozentwerts am Grundwert erklären.', 'Ich berechne den Prozentsatz mit p % = W : G.', 'Ich wandle das Ergebnis von W : G in Prozent um.', 'Ich vergleiche Anteile mithilfe von Prozentsätzen.', 'Ich löse Sachaufgaben, auch mit Einheiten und mit Ergebnissen über 100 %.'],
    fachwoerter: [['Grundwert G', 'Das Ganze, auf das sich der Anteil bezieht. Er entspricht 100 %.'], ['Prozentwert W', 'Der Teil vom Ganzen, zum Beispiel die Anzahl der Treffer.'], ['Prozentsatz p %', 'Gibt an, wie viele Hundertstel der Teil vom Ganzen ist.'], ['Quote', 'Anderes Wort für einen Anteil in Prozent, zum Beispiel Trefferquote.']],
    diagnose: [
      { q: 'Wie viel Prozent sind ' + bruchHtml(3, 4) + '?', options: ['75 %', '34 %', '25 %', 'Weiß ich noch nicht'], answer: 0, why: bruchHtml(3, 4) + ' = ' + bruchHtml(75, 100) + ' = 75 %.', review: 'Brüche in Prozent umwandeln (Modul 016)' },
      { q: 'Welche Prozentzahl gehört zur Dezimalzahl 0,4?', options: ['40 %', '4 %', '0,4 %', 'Weiß ich noch nicht'], answer: 0, why: '0,4 = 0,40 = 40 Hundertstel = 40 %.', review: 'Dezimalzahlen in Prozent (Modul 016)' },
      { q: 'Wie viel sind 20 % von 150 €?', options: ['30 €', '20 €', '75 €', 'Weiß ich noch nicht'], answer: 0, why: '10 % sind 15 €, also sind 20 % genau 30 €.', review: 'Prozentwert berechnen (Modul 017)' },
      { q: 'Ein Pullover kostet 40 €. Was ist hier der Grundwert, wenn nach „Wie viel Prozent sind 10 € von 40 €?“ gefragt wird?', options: ['40 €', '10 €', '100 %', 'Weiß ich noch nicht'], answer: 0, why: 'Der Grundwert ist das Ganze, auf das sich der Anteil bezieht: 40 €.', review: 'Grundbegriffe G, W und p % (Modul 016)' }],
    erklaerung:
      '<h3>1. Was ist der Prozentsatz?</h3><p>Der Prozentsatz sagt dir, welcher Anteil der <b>Prozentwert W</b> vom <b>Grundwert G</b> ist. Der Grundwert ist immer 100 %.</p>' + strip(18, 24, { wl: 'W = 18 Treffer', gl: 'G = 24 Würfe', pl: '75 %' }) +
      '<div class="merk"><b>Merke:</b> Den Prozentsatz berechnest du so: <span class="big-math">p % = W : G</span><br>Das Ergebnis ist zuerst eine Dezimalzahl. Mal 100 ergibt die Prozentzahl: 0,75 = 75 %.</div>' +
      '<h3>2. Beispiel mit Emma</h3><p>Emma trifft 18 von 24 Würfen. Also W = 18 und G = 24.</p><p class="big-math">p % = 18 : 24 = 0,75 = 75 %</p><p>Noah: 21 : 30 = 0,7 = 70 %. Emma hat also die bessere Trefferquote, obwohl Noah mehr Treffer hat.</p>' +
      '<h3>3. Andere Wege</h3><ul><li><b>Über einen Bruch:</b> ' + bruchHtml(18, 24) + ' = ' + bruchHtml(3, 4) + ' = ' + bruchHtml(75, 100) + ' = 75 %.</li><li><b>Mit dem Dreisatz:</b> 24 Würfe sind 100 %. 1 Wurf sind 100 % : 24. 18 Würfe sind 18 · (100 % : 24) = 75 %.</li></ul>' +
      '<h3>4. Darauf musst du achten</h3><ul><li>W und G müssen dieselbe Einheit haben (zum Beispiel beide in g).</li><li>Ist W größer als G, ist der Prozentsatz größer als 100 %.</li><li>Bei Preisänderungen ist der <b>alte</b> Preis der Grundwert.</li></ul>' +
      '<p class="note"><b>Eingabe-Tipp:</b> Schreibe nur die Zahl ins Feld, zum Beispiel 75 oder 37,5. Das Prozentzeichen steht schon dahinter.</p>',
    entdecken: {
      html: '<p>Stelle das Ganze (Grundwert) und den Teil (Prozentwert) ein. Der Streifen zeigt den Anteil, darunter siehst du die Rechnung.</p><div class="ctl"><label>Grundwert G = <b id="v_g"></b> <input type="range" id="r_g" min="10" max="50" step="5" value="20"></label><label>Prozentwert W = <b id="v_w"></b> <input type="range" id="r_w" min="0" max="50" step="1" value="5"></label></div><div id="e_s"></div><p class="big-math" id="e_t"></p><p class="note">Probiere: Für welche Werte erhältst du genau 50 %? Wann sind es 100 %? Was passiert, wenn W größer als G ist?</p>',
      init: function (root, done) {
        var n = 0, rg = root.querySelector('#r_g'), rw = root.querySelector('#r_w');
        function draw() {
          var G = +rg.value, W = +rw.value, p = W * 100 / G;
          root.querySelector('#v_g').textContent = G; root.querySelector('#v_w').textContent = W;
          root.querySelector('#e_s').innerHTML = strip(W, G, { max: W > G ? 1.5 : 1, pl: f(rd(p, 1)) + ' %' });
          root.querySelector('#e_t').innerHTML = 'p % = ' + W + ' : ' + G + ' = ' + f(rd(W / G, 4)) + (near(rd(W / G, 4), W / G) ? ' = ' : ' ≈ ') + f(rd(p, 1)) + ' %' + (W > G ? ' <small>(mehr als das Ganze)</small>' : '');
        }
        [rg, rw].forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Der Prozentsatz ist W : G. Ist W die Hälfte von G, sind es 50 %. Ist W größer als G, sind es mehr als 100 %.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Punkte in der Klassenarbeit', q: 'In einer Mathearbeit konnte man 48 Punkte erreichen. Mia hat 36 Punkte. Wie viel Prozent der Punkte hat sie erreicht?',
      steps: ['Grundwert und Prozentwert bestimmen: G = 48 Punkte (alle Punkte), W = 36 Punkte (Mias Punkte).', 'Formel aufschreiben: p % = W : G = 36 : 48.', 'Ausrechnen: 36 : 48 = 0,75.', 'In Prozent umwandeln: 0,75 = ' + bruchHtml(75, 100) + ' = 75 %.', 'Antwort: Mia hat 75 % der Punkte erreicht. Kontrolle: 75 % von 48 sind 0,75 · 48 = 36. Stimmt!'] },
    tasks: { gen: gen, plan: { G: ['rechnung:1', 'bruch:1', 'formel:1', 'sach:2'], S: ['bruch:1', 'formel:2', 'dezimal:1', 'sach:2', 'vergleich:2'], E: ['formel:2', 'sach:2', 'vergleich:2', 'rest:2', 'runden:3', 'ueber100:3'] },
      extra: 'aenderung', test: ['bruch:1', 'formel:2', 'sach:2', 'rest:2', 'vergleich:2', 'einheit:3'] },
    lerncheck: ['Ich kann erklären, was der Prozentsatz angibt.', 'Ich berechne den Prozentsatz mit p % = W : G.', 'Ich vergleiche Anteile mit Prozentsätzen.', 'Ich achte bei Sachaufgaben auf den richtigen Grundwert und auf gleiche Einheiten.']
  };
})();
