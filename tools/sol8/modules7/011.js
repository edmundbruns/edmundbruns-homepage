/* Modul 011 (Klasse 7) · Sachaufgaben mit Gleichungen */
var MODULE = (function () {
  var T = M.tpretty;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function show(s) { return '<span class="big-math">' + s + '</span>'; }
  function side(a, b) { return T(M.poly([[a, 'x'], [b, '']])); }
  function n(v) { return T(M.fmtNum(v)); }
  function eur(v) { return M.fmtNum(v, 2) + ' €'; }
  function op(s) { return ' &nbsp; <small>| ' + T(s) + '</small>'; }
  /* Lösungszeilen für A x + B = C x + D */
  function solve(A, B, C, D) {
    var L = [], a = A - C, r = D - B;
    if (C) L.push(side(a, B) + ' = ' + n(D) + op('− ' + (C === 1 ? '' : C) + 'x'));
    if (B) L.push(side(a, 0) + ' = ' + n(r) + op(B > 0 ? '− ' + M.fmtNum(B) : '+ ' + M.fmtNum(-B)));
    if (a !== 1) L.push('x = ' + n(Math.round(r / a * 1e6) / 1e6) + op(': ' + a));
    return L.join('<br>');
  }
  function steps(v, gl, lines, antwort) {
    return '<b>1. Variable:</b> ' + v + '<br><b>2. Gleichung:</b> ' + gl + '<br><b>3. Lösen:</b><br>' + lines + '<br><b>4. Antwort:</b> ' + antwort;
  }
  var PLAN = 'Lege fest, wofür x steht. Schreibe dann die Angaben aus dem Text als Terme mit x.';
  function rectSvg(top, left, note) {
    return '<svg class="viz" viewBox="0 0 300 160" role="img" aria-label="Rechteck" style="max-width:320px"><rect x="80" y="20" width="180" height="100" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2.5"/><text x="170" y="140" font-size="15" font-weight="700" text-anchor="middle" fill="' + LINE + '">' + top + '</text><text x="72" y="75" font-size="15" font-weight="700" text-anchor="end" fill="' + LINE + '">' + left + '</text>' + (note === false ? '' : '<text x="296" y="156" font-size="10" text-anchor="end" fill="#5a5670">Skizze nicht maßstabsgetreu</text>') + '</svg>';
  }

  var gen = {
    glWahl: function (lvl) {
      var t = M.rnd(0, 2), right, wrong, text, x;
      if (t === 0) { var a = M.rnd(3, 6), b = M.rnd(2, 9); if (b === a) b = a + 2; x = M.rnd(3, 12); var c = a * x - b; text = 'Wenn ich eine Zahl mit ' + a + ' multipliziere und dann ' + b + ' subtrahiere, erhalte ich ' + c + '.'; right = a + 'x − ' + b + ' = ' + c; wrong = [a + '(x − ' + b + ') = ' + c, b + 'x − ' + a + ' = ' + c, a + 'x + ' + b + ' = ' + c]; }
      else if (t === 1) { var p = M.rnd(2, 5), s = M.rnd(3, 8); if (s === p) s = p + 3; x = M.rnd(4, 15); var tot = p * x + s; text = 'Ein Hotel berechnet pro Nacht x Euro. Für ' + p + ' Nächte und eine einmalige Reinigungsgebühr von ' + s + ' € zahlt Familie Kaya ' + tot + ' €.'; right = p + 'x + ' + s + ' = ' + tot; wrong = [p + '(x + ' + s + ') = ' + tot, s + 'x + ' + p + ' = ' + tot, 'x + ' + p + ' + ' + s + ' = ' + tot]; }
      else { var d = M.rnd(2, 9); x = M.rnd(5, 20); var sum = 2 * x + d; text = 'Ole hat x Sticker. Mia hat ' + d + ' Sticker mehr als Ole. Zusammen haben sie ' + sum + ' Sticker.'; right = 'x + (x + ' + d + ') = ' + sum; wrong = ['x + ' + d + ' = ' + sum, d + 'x = ' + sum, 'x · (x + ' + d + ') = ' + sum]; }
      var opts = M.shuffle([[right, true]].concat(wrong.map(function (w) { return [w, false]; })));
      return { skill: 'Passende Gleichung zum Text', level: 1, q: text + '<br>Welche Gleichung passt zum Text?', inputs: [{ kind: 'mc', label: 'Gleichung', options: opts.map(function (o) { return T(o[0]); }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Lies den Text Satz für Satz und übersetze jeden Teil.', 'Was passiert zuerst mit x? Was kommt danach dazu oder wird abgezogen?', 'Probe: Die gesuchte Zahl ist ' + x + '. Nur in der richtigen Gleichung stimmen beide Seiten.'],
        solution: 'Richtig ist <b>' + T(right) + '</b>. Mit x = ' + x + ' stimmen beide Seiten.',
        verify: function () { var l = right.split(' = '), v = M.evalTree(M.parseTerm(l[0].replace(/−/g, '-').replace(/·/g, '*')), { x: x }); return v === +l[1] ? true : 'Probe'; } };
    },
    zahlenraetsel: function (lvl) {
      if (lvl <= 1) {
        var a = M.rnd(2, 7), b = M.rnd(3, 15), x = M.rnd(2, 15), sub = Math.random() < 0.5, c = sub ? a * x - b : a * x + b;
        var word = ['', '', 'Das Doppelte', 'Das Dreifache', 'Das Vierfache', 'Das Fünffache', 'Das Sechsfache', 'Das Siebenfache'][a], B = sub ? -b : b;
        return { skill: 'Zahlenrätsel', level: 1, q: '<b>Zahlenrätsel:</b> ' + word + ' einer Zahl, ' + (sub ? 'vermindert um ' : 'vermehrt um ') + b + ', ergibt ' + c + '. Wie heißt die Zahl?', inputs: [{ kind: 'num', label: 'Die Zahl heißt', answer: x }],
          hints: ['Die gesuchte Zahl heißt x. ' + word + ' von x ist ' + a + 'x.', 'Gleichung: ' + side(a, B) + ' = ' + c + '.', 'Rechne ' + (sub ? '+ ' : '− ') + b + ' und dann : ' + a + '.'],
          solution: steps('x ist die gesuchte Zahl.', side(a, B) + ' = ' + c, solve(a, B, 0, c), 'Die Zahl heißt ' + x + '. Probe: ' + a + ' · ' + x + (sub ? ' − ' : ' + ') + b + ' = ' + c + '.'),
          verify: function () { return a * x + B === c ? true : 'Probe'; },
          mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - (c - B * -1) / a) < 1e-9 && y !== x) return 'Prüfe die Umformung: Um ' + (sub ? '− ' : '+ ') + b + ' wegzubekommen, rechnest du ' + (sub ? '+ ' : '− ') + b + '.'; return null; } };
      }
      var p, q, r, u, xx;
      do { p = M.rnd(2, 4); r = M.rnd(p + 1, 7); q = M.rnd(1, 15); xx = M.rnd(2, 12); u = r * xx - p * xx - q; } while (u <= 0 || u > 30);
      return { skill: 'Zahlenrätsel mit x auf beiden Seiten', level: lvl, q: '<b>Zahlenrätsel:</b> Multiplizierst du eine Zahl mit ' + p + ' und addierst ' + q + ', erhältst du dasselbe, wie wenn du die Zahl mit ' + r + ' multiplizierst und ' + u + ' subtrahierst. Wie heißt die Zahl?', inputs: [{ kind: 'num', label: 'Die Zahl heißt', answer: xx }],
        hints: ['Linke Seite: ' + side(p, q) + '. Rechte Seite: ' + side(r, -u) + '.', '„Dasselbe“ heißt: ' + side(p, q) + ' = ' + side(r, -u) + '.', 'Bringe die x-Glieder auf die Seite mit dem größeren x-Glied: Rechne − ' + p + 'x.'],
        solution: steps('x ist die gesuchte Zahl.', side(p, q) + ' = ' + side(r, -u), q + ' = ' + side(r - p, -u) + op('− ' + p + 'x') + '<br>' + (q + u) + ' = ' + side(r - p, 0) + op('+ ' + u) + (r - p === 1 ? '' : '<br>' + xx + ' = x' + op(': ' + (r - p))), 'Die Zahl heißt ' + xx + '. Probe: ' + p + ' · ' + xx + ' + ' + q + ' = ' + (p * xx + q) + ' und ' + r + ' · ' + xx + ' − ' + u + ' = ' + (r * xx - u) + '.'),
        verify: function () { return p * xx + q === r * xx - u ? true : 'Probe'; } };
    },
    einkauf: function (lvl) {
      var k = M.rnd(2, 6), item = M.pick([['Hefte', 'ein Heft', 'einen Block'], ['Kugelschreiber', 'ein Kugelschreiber', 'ein Lineal'], ['Brötchen', 'ein Brötchen', 'einen Kuchen']]);
      var pc = M.rnd(4, 30) * 5, extra = M.rnd(10, 60) * 5, tot = k * pc + extra; /* in Cent */
      var P = pc / 100, E = extra / 100, S = tot / 100;
      return { skill: 'Einkauf mit Gleichung', level: lvl, q: 'Lukas kauft ' + k + ' ' + item[0] + ' und ' + item[2] + ' für ' + eur(E) + '. Er bezahlt insgesamt ' + eur(S) + '. Wie viel kostet ' + item[1] + '?', inputs: [{ kind: 'num', label: 'Preis für ' + item[1], answer: P, tol: 0.005, unit: '€' }],
        hints: ['x ist der Preis für ' + item[1] + ' in €. ' + k + ' Stück kosten ' + k + 'x.', 'Gleichung: ' + k + 'x + ' + M.fmtNum(E, 2) + ' = ' + M.fmtNum(S, 2) + '.', 'Rechne − ' + M.fmtNum(E, 2) + ' und dann : ' + k + '.'],
        solution: steps('x ist der Preis für ' + item[1] + ' in €.', k + 'x + ' + M.fmtNum(E, 2) + ' = ' + M.fmtNum(S, 2), k + 'x = ' + M.fmtNum(S - E, 2) + op('− ' + M.fmtNum(E, 2)) + '<br>x = ' + M.fmtNum(P, 2) + op(': ' + k), item[1].charAt(0).toUpperCase() + item[1].slice(1) + ' kostet ' + eur(P) + '. Probe: ' + k + ' · ' + eur(P) + ' + ' + eur(E) + ' = ' + eur(S) + '.'),
        verify: function () { return k * pc + extra === tot ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - S / k) < 0.006) return 'Du hast vergessen, zuerst ' + eur(E) + ' für ' + item[2] + ' abzuziehen.'; if (y !== null && Math.abs(y - (S - E)) < 0.006) return 'So viel kosten alle ' + k + ' ' + item[0] + ' zusammen. Teile noch durch ' + k + '.'; return null; } };
    },
    alter: function (lvl) {
      var d = M.rnd(2, 9), x = M.rnd(8, 16), more = lvl >= 3, f = more ? M.rnd(2, 3) : 1;
      var names = M.pick([['Tom', 'Mia'], ['Ben', 'Lea'], ['Finn', 'Emma']]);
      var sum, text, A, B;
      if (!more) { sum = 2 * x + d; text = names[1] + ' ist ' + d + ' Jahre älter als ' + names[0] + '. Zusammen sind sie ' + sum + ' Jahre alt.'; A = 2; B = d; }
      else { x = M.rnd(8, 13); d = M.rnd(14, 25); sum = x + f * x + d; text = 'Die Mutter von ' + names[0] + ' ist ' + d + ' Jahre älter als das ' + ['', '', 'Doppelte', 'Dreifache'][f] + ' von ' + names[0] + 's Alter. Zusammen sind beide ' + sum + ' Jahre alt.'; A = f + 1; B = d; }
      var other = more ? f * x + d : x + d;
      return { skill: 'Altersrätsel', level: lvl, q: text + ' Wie alt ist ' + names[0] + '? Wie alt ist ' + (more ? 'seine Mutter' : names[1]) + '?',
        inputs: [{ kind: 'num', label: names[0], answer: x, unit: 'Jahre' }, { kind: 'num', label: more ? 'Mutter' : names[1], answer: other, unit: 'Jahre' }],
        hints: ['x ist das Alter von ' + names[0] + '. ' + (more ? 'Die Mutter ist ' + f + 'x + ' + d + ' Jahre alt.' : names[1] + ' ist x + ' + d + ' Jahre alt.'), 'Gleichung: ' + (more ? 'x + (' + f + 'x + ' + d + ')' : 'x + (x + ' + d + ')') + ' = ' + sum + ', also ' + side(A, B) + ' = ' + sum + '.', 'Löse die Gleichung und berechne dann das zweite Alter.'],
        solution: steps('x ist das Alter von ' + names[0] + ' in Jahren.', (more ? 'x + (' + f + 'x + ' + d + ')' : 'x + (x + ' + d + ')') + ' = ' + sum, side(A, B) + ' = ' + sum + op('zusammenfassen') + '<br>' + solve(A, B, 0, sum), names[0] + ' ist ' + x + ' Jahre alt, ' + (more ? 'seine Mutter ' : names[1] + ' ') + other + ' Jahre. Probe: ' + x + ' + ' + other + ' = ' + sum + '.'),
        verify: function () { return x + other === sum && other - (more ? f * x : x) === d ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - sum / 2) < 1e-9 && sum / 2 !== x) return 'Die beiden sind nicht gleich alt. Teile die Summe nicht einfach durch 2, sondern stelle eine Gleichung auf.'; return null; } };
    },
    rechteck: function (lvl) {
      var d = M.rnd(2, 9), x = M.rnd(3, 15), f = lvl >= 3 ? 2 : 1, L = f * x + d, U = 2 * (L + x);
      return { skill: 'Geometrie mit Gleichung', level: lvl, q: (f === 2 ? 'Die Länge eines rechteckigen Beets ist ' + d + ' m größer als das Doppelte seiner Breite' : 'Ein rechteckiges Beet ist ' + d + ' m länger als breit') + '. Sein Umfang beträgt ' + U + ' m. Wie breit und wie lang ist das Beet?' + rectSvg(f === 2 ? '2x + ' + d : 'x + ' + d, 'x'),
        inputs: [{ kind: 'num', label: 'Breite', answer: x, unit: 'm' }, { kind: 'num', label: 'Länge', answer: L, unit: 'm' }],
        hints: ['x ist die Breite. Die Länge ist ' + (f === 2 ? '2x + ' : 'x + ') + d + '.', 'Umfang = 2 · Länge + 2 · Breite: 2 · (' + (f === 2 ? '2x + ' : 'x + ') + d + ') + 2x = ' + U + '.', 'Zusammengefasst: ' + side(2 * f + 2, 2 * d) + ' = ' + U + '.'],
        solution: steps('x ist die Breite in m.', '2 · (' + (f === 2 ? '2x + ' : 'x + ') + d + ') + 2x = ' + U, side(2 * f + 2, 2 * d) + ' = ' + U + op('Klammer auflösen, zusammenfassen') + '<br>' + solve(2 * f + 2, 2 * d, 0, U), 'Das Beet ist ' + x + ' m breit und ' + L + ' m lang. Probe: 2 · ' + L + ' + 2 · ' + x + ' = ' + U + '.'),
        verify: function () { return 2 * L + 2 * x === U ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - (U - d) / 2 / (f + 1)) < 1e-9 && y !== x) return 'Die Länge kommt zweimal im Umfang vor. Also muss auch ' + d + ' doppelt gezählt werden.'; return null; } };
    },
    verteilen: function (lvl) {
      var x = M.rnd(5, 20) * (lvl >= 3 ? 1 : 2), f = M.rnd(2, 3), d = M.rnd(2, 10), total = x + f * x + x + d;
      var nm = M.pick([['Ben', 'Anna', 'Clara'], ['Ali', 'Sara', 'Jonas'], ['Paul', 'Nele', 'Luis']]);
      return { skill: 'Verteilungsaufgabe', level: lvl, q: nm[0] + ', ' + nm[1] + ' und ' + nm[2] + ' teilen sich ' + total + ' € Gewinn. ' + nm[1] + ' bekommt ' + (f === 2 ? 'doppelt' : 'dreimal') + ' so viel wie ' + nm[0] + '. ' + nm[2] + ' bekommt ' + d + ' € mehr als ' + nm[0] + '. Wie viel bekommt jedes Kind?',
        inputs: [{ kind: 'num', label: nm[0], answer: x, unit: '€' }, { kind: 'num', label: nm[1], answer: f * x, unit: '€' }, { kind: 'num', label: nm[2], answer: x + d, unit: '€' }],
        hints: ['Alle Angaben beziehen sich auf ' + nm[0] + '. Also ist x der Betrag von ' + nm[0] + '.', nm[1] + ': ' + f + 'x, ' + nm[2] + ': x + ' + d + '. Gleichung: x + ' + f + 'x + (x + ' + d + ') = ' + total + '.', 'Zusammengefasst: ' + side(f + 2, d) + ' = ' + total + '.'],
        solution: steps('x ist der Betrag von ' + nm[0] + ' in €.', 'x + ' + f + 'x + (x + ' + d + ') = ' + total, side(f + 2, d) + ' = ' + total + op('zusammenfassen') + '<br>' + solve(f + 2, d, 0, total), nm[0] + ' bekommt ' + x + ' €, ' + nm[1] + ' ' + f * x + ' € und ' + nm[2] + ' ' + (x + d) + ' €. Probe: ' + x + ' + ' + f * x + ' + ' + (x + d) + ' = ' + total + '.'),
        verify: function () { return x + f * x + x + d === total ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - total / 3) < 1e-6) return 'Die drei bekommen nicht gleich viel. Drücke alle Beträge mit x aus und stelle eine Gleichung auf.'; return null; } };
    },
    tarif: function (lvl) {
      var a = M.pick([2, 3, 4, 5]), b = a + M.pick([2, 3, 4]), g, x;
      do { x = M.rnd(5, 20); g = (b - a) * x; } while (g > 80);
      return { skill: 'Tarife vergleichen', level: 3, q: 'Das Freibad bietet zwei Tarife an:<br><b>Tarif A:</b> Saisonkarte für ' + g + ' € und dann ' + a + ' € pro Besuch.<br><b>Tarif B:</b> ' + b + ' € pro Besuch ohne Saisonkarte.<br>Bei wie vielen Besuchen kosten beide Tarife gleich viel? Wie hoch sind dann die Kosten?',
        inputs: [{ kind: 'num', label: 'Anzahl der Besuche', answer: x }, { kind: 'num', label: 'Kosten', answer: b * x, unit: '€' }],
        hints: ['x ist die Anzahl der Besuche. Tarif A kostet ' + side(a, g) + ', Tarif B kostet ' + b + 'x.', 'Gleich teuer: ' + side(a, g) + ' = ' + b + 'x.', 'Rechne − ' + a + 'x auf beiden Seiten: ' + g + ' = ' + (b - a) + 'x.'],
        solution: steps('x ist die Anzahl der Besuche.', side(a, g) + ' = ' + b + 'x', g + ' = ' + (b - a) + 'x' + op('− ' + a + 'x') + '<br>' + x + ' = x' + op(': ' + (b - a)), 'Bei ' + x + ' Besuchen kosten beide Tarife ' + b * x + ' €. Probe: ' + g + ' + ' + a + ' · ' + x + ' = ' + (g + a * x) + ' und ' + b + ' · ' + x + ' = ' + b * x + '. Bei mehr Besuchen lohnt sich Tarif A.'),
        verify: function () { return g + a * x === b * x ? true : 'Probe'; } };
    },
    folge: function (lvl) {
      var even = lvl >= 3, x = even ? 2 * M.rnd(3, 40) : M.rnd(5, 60), d = even ? 2 : 1, S = 3 * x + 3 * d;
      return { skill: 'Aufeinanderfolgende Zahlen', level: lvl, q: 'Die Summe von drei aufeinanderfolgenden ' + (even ? '<b>geraden</b> ' : '') + 'Zahlen ist ' + S + '. Wie heißen die drei Zahlen?',
        inputs: [{ kind: 'num', label: 'kleinste Zahl', answer: x }, { kind: 'num', label: 'mittlere Zahl', answer: x + d }, { kind: 'num', label: 'größte Zahl', answer: x + 2 * d }],
        hints: ['Die kleinste Zahl heißt x. Die nächsten heißen x + ' + d + ' und x + ' + 2 * d + '.', 'Gleichung: x + (x + ' + d + ') + (x + ' + 2 * d + ') = ' + S + ', also 3x + ' + 3 * d + ' = ' + S + '.', 'Löse die Gleichung und gib alle drei Zahlen an.'],
        solution: steps('x ist die kleinste Zahl.', 'x + (x + ' + d + ') + (x + ' + 2 * d + ') = ' + S, '3x + ' + 3 * d + ' = ' + S + op('zusammenfassen') + '<br>' + solve(3, 3 * d, 0, S), 'Die Zahlen heißen ' + x + ', ' + (x + d) + ' und ' + (x + 2 * d) + '. Probe: ' + x + ' + ' + (x + d) + ' + ' + (x + 2 * d) + ' = ' + S + '.'),
        verify: function () { return x + (x + d) + (x + 2 * d) === S ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && y === S / 3) return 'Das ist die mittlere Zahl. In das erste Feld gehört die kleinste.'; return null; } };
    },
    kino: function () {
      var k = M.rnd(5, 10), d = M.rnd(2, 5), e = M.rnd(1, 3), c = M.rnd(2, 4), total = e * (k + d) + c * k;
      return { skill: 'Sachaufgabe mit Klammer', level: 3, q: 'Im Kino kostet eine Karte für Erwachsene ' + d + ' € mehr als eine Karte für Kinder. Familie Neumann kauft ' + e + (e === 1 ? ' Karte' : ' Karten') + ' für Erwachsene und ' + c + ' Kinderkarten. Sie bezahlt ' + total + ' €. Wie teuer ist eine Kinderkarte, wie teuer eine Karte für Erwachsene?',
        inputs: [{ kind: 'num', label: 'Kinderkarte', answer: k, unit: '€' }, { kind: 'num', label: 'Erwachsenenkarte', answer: k + d, unit: '€' }],
        hints: ['x ist der Preis einer Kinderkarte. Eine Erwachsenenkarte kostet x + ' + d + '.', 'Gleichung: ' + (e === 1 ? '' : e) + '(x + ' + d + ') + ' + c + 'x = ' + total + '.', 'Klammer auflösen: ' + side(e, e * d) + ' + ' + c + 'x = ' + total + ', zusammengefasst ' + side(e + c, e * d) + ' = ' + total + '.'],
        solution: steps('x ist der Preis einer Kinderkarte in €.', (e === 1 ? '' : e) + '(x + ' + d + ') + ' + c + 'x = ' + total, side(e + c, e * d) + ' = ' + total + op('Klammer auflösen, zusammenfassen') + '<br>' + solve(e + c, e * d, 0, total), 'Eine Kinderkarte kostet ' + k + ' €, eine Erwachsenenkarte ' + (k + d) + ' €. Probe: ' + e + ' · ' + (k + d) + ' + ' + c + ' · ' + k + ' = ' + total + '.'),
        verify: function () { return e * (k + d) + c * k === total ? true : 'Probe'; } };
    }
  };

  return {
    id: '011', title: 'Sachaufgaben mit Gleichungen', bereich: 'Gleichungen', minutes: '45 bis 60',
    vorkenntnisse: 'Terme aufstellen (Modul 007), Gleichungen lösen (Modul 010)',
    lead: 'Viele Rätsel und Alltagsfragen lassen sich mit einer Gleichung knacken. Du lernst einen Plan in vier Schritten vom Text bis zum Antwortsatz.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/isudBsbEAhQ', title: 'x ausrechnen |  einfache Gleichungen lösen | Lehrerschmidt', ch: 'Lehrerschmidt' }, html: '<p>Lena und ihr Bruder Max sammeln für einen Spendenlauf. Max hat 12 € mehr gesammelt als Lena. Zusammen haben sie 70 € gesammelt.</p><p class="note">Wie viel hat jeder gesammelt? Ist es einfach die Hälfte, also 35 €?</p><p>Nein, denn dann hätten beide gleich viel. Mit einer <b>Gleichung</b> findest du die Antwort sicher. In diesem Modul übst du, wie du aus einem Text Schritt für Schritt eine Gleichung machst.</p>' },
    ziele: ['Ich lege fest, wofür die Variable x steht.', 'Ich übersetze die Angaben aus dem Text in Terme mit x.', 'Ich stelle eine passende Gleichung auf und löse sie.', 'Ich prüfe mein Ergebnis am Text und schreibe einen Antwortsatz.', 'Ich löse Zahlenrätsel, Altersrätsel, Einkaufs- und Geometrieaufgaben.'],
    fachwoerter: [['Variable festlegen', 'Du schreibst auf, wofür x steht, zum Beispiel: x ist das Alter von Tom in Jahren.'], ['Gleichung aufstellen', 'Zwei Ausdrücke, die laut Text gleich groß sind, verbindest du mit einem Gleichheitszeichen.'], ['Probe am Text', 'Du prüfst, ob dein Ergebnis zu allen Angaben im Text passt.'], ['Antwortsatz', 'Ein ganzer Satz, der die Frage aus dem Text beantwortet.']],
    diagnose: [
      { q: 'Welcher Term passt zu „5 mehr als x“?', options: ['x + 5', '5x', 'x − 5', 'Weiß ich noch nicht'], answer: 0, why: '„5 mehr als x“ heißt: zu x kommen 5 dazu.', review: 'Terme aufstellen (Modul 007)' },
      { q: 'Löse 4x + 6 = 30.', options: ['x = 6', 'x = 9', 'x = 24', 'Weiß ich noch nicht'], answer: 0, why: '4x = 24, also x = 6.', review: 'Gleichungen lösen (Modul 010)' },
      { q: 'Was ergibt x + (x + 3)?', options: ['2x + 3', 'x² + 3', '2x + 6', 'Weiß ich noch nicht'], answer: 0, why: 'x + x = 2x, dazu kommt 3.', review: 'Terme vereinfachen (Modul 008)' },
      { q: 'Wie berechnet man den Umfang eines Rechtecks mit der Länge a und der Breite b?', options: ['2a + 2b', 'a · b', 'a + b', 'Weiß ich noch nicht'], answer: 0, why: 'Ein Rechteck hat zwei Längen und zwei Breiten.', review: 'Umfang von Rechtecken (Klasse 5/6)' }],
    erklaerung:
      '<h3>1. Der Vier-Schritte-Plan</h3><div class="merk"><b>Merke:</b><br><b>1. Variable festlegen:</b> Schreibe auf, wofür x steht. Meist nimmst du die kleinste oder die Größe, auf die sich alles bezieht.<br><b>2. Gleichung aufstellen:</b> Drücke alle Angaben mit x aus und setze gleich.<br><b>3. Gleichung lösen</b> mit Umformungen.<br><b>4. Probe am Text und Antwortsatz.</b></div>' +
      '<h3>2. Beispiel Spendenlauf</h3><p>Max hat 12 € mehr als Lena, zusammen sind es 70 €.</p><ol><li>x ist der Betrag von Lena in €. Max hat dann x + 12.</li><li>Gleichung: x + (x + 12) = 70</li><li>2x + 12 = 70 &nbsp;<small>| − 12</small>, 2x = 58 &nbsp;<small>| : 2</small>, x = 29</li><li>Probe: 29 + 41 = 70. Stimmt. Antwort: Lena hat 29 € gesammelt, Max 41 €.</li></ol>' +
      '<h3>3. Signalwörter</h3><table class="tab"><tr><th>Im Text</th><th>Als Term</th></tr><tr><td>5 mehr als x, um 5 älter</td><td>x + 5</td></tr><tr><td>5 weniger als x</td><td>x − 5</td></tr><tr><td>doppelt so viel wie x</td><td>2x</td></tr><tr><td>zusammen, insgesamt</td><td>Summe, = Gesamtwert</td></tr><tr><td>gleich viel, dasselbe</td><td>Term 1 = Term 2</td></tr></table>' +
      '<p class="note"><b>Tipp:</b> Die Probe machst du am <b>Text</b>, nicht nur an der Gleichung. So merkst du, ob die Gleichung selbst richtig war.</p>',
    entdecken: {
      html: '<p>Ein Rechteck ist <b id="e_d"></b> m länger als breit. Sein Umfang soll <b id="e_u"></b> m sein. Verändere die Breite x, bis der Umfang passt.</p><div class="ctl"><label>Breite x = <b id="e_xv"></b> m <input type="range" id="e_x" min="1" max="15" step="1" value="1"></label><button type="button" class="btn ghost" id="e_new">Neue Aufgabe</button></div><svg id="e_svg" class="viz" viewBox="0 0 360 220" role="img" aria-label="Rechteck mit veränderbarer Breite" style="max-width:420px"></svg><p class="big-math" id="e_txt"></p><p id="e_info"></p>',
      init: function (root, done) {
        var d, s, U, cnt = 0, X = root.querySelector('#e_x');
        function fresh() { d = M.rnd(2, 6); s = M.rnd(4, 9); U = 2 * (s + d) + 2 * s; X.value = 1; }
        function draw() {
          var x = +X.value, L = x + d, u = 2 * L + 2 * x, k = 11, w = L * k, h = x * k;
          root.querySelector('#e_d').textContent = d; root.querySelector('#e_u').textContent = U; root.querySelector('#e_xv').textContent = x;
          root.querySelector('#e_svg').innerHTML = '<rect x="40" y="20" width="' + w + '" height="' + h + '" fill="' + (u === U ? '#bbf7d0' : FILL) + '" stroke="' + LINE + '" stroke-width="2.5"/><text x="' + (40 + w / 2) + '" y="' + (20 + h + 18) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + LINE + '">x + ' + d + ' = ' + L + ' m</text><text x="34" y="' + (20 + h / 2 + 5) + '" font-size="13" font-weight="700" text-anchor="end" fill="' + LINE + '">' + x + ' m</text>';
          root.querySelector('#e_txt').innerHTML = 'u = 2 · (' + x + ' + ' + d + ') + 2 · ' + x + ' = ' + u + ' m';
          root.querySelector('#e_info').innerHTML = u === U ? '<b>Passt!</b> Die Gleichung 2(x + ' + d + ') + 2x = ' + U + ', also 4x + ' + 2 * d + ' = ' + U + ', hat die Lösung x = ' + x + '.' : u < U ? 'Der Umfang ist noch zu klein.' : 'Der Umfang ist zu groß.';
        }
        function step() { draw(); cnt++; if (cnt >= 3) done('Gut gemacht. Statt lange zu probieren, kannst du direkt die Gleichung 4x + ' + 2 * d + ' = ' + U + ' lösen. Das geht bei großen Zahlen viel schneller.'); }
        X.addEventListener('input', step);
        root.querySelector('#e_new').addEventListener('click', function () { fresh(); step(); });
        fresh(); draw();
      }
    },
    beispiel: { title: 'Drei Kinder teilen', q: 'Ali, Sara und Jonas sammeln zusammen 64 Kastanien. Sara sammelt doppelt so viele wie Ali, Jonas 4 mehr als Ali. Wie viele Kastanien sammelt jedes Kind?',
      steps: ['Variable festlegen: Alle Angaben beziehen sich auf Ali. x ist die Anzahl von Ali.', 'Terme: Sara hat 2x, Jonas hat x + 4. Gleichung: x + 2x + (x + 4) = 64.', 'Lösen: 4x + 4 = 64 &nbsp;<small>| − 4</small>, 4x = 60 &nbsp;<small>| : 4</small>, x = 15.', 'Probe am Text: Ali 15, Sara 30, Jonas 19. Zusammen 15 + 30 + 19 = 64. Sara hat doppelt so viele wie Ali, Jonas 4 mehr. Stimmt.', 'Antwort: Ali sammelt 15, Sara 30 und Jonas 19 Kastanien.'] },
    tasks: { gen: gen, plan: { G: ['glWahl:1', 'zahlenraetsel:1', 'einkauf:1', 'alter:2'], S: ['glWahl:1', 'zahlenraetsel:1', 'einkauf:2', 'alter:2', 'rechteck:2'], E: ['zahlenraetsel:2', 'alter:3', 'rechteck:3', 'verteilen:3', 'folge:3', 'tarif:3'] },
      extra: 'kino', test: ['glWahl:1', 'zahlenraetsel:1', 'einkauf:2', 'alter:2', 'rechteck:2', 'verteilen:2'] },
    lerncheck: ['Ich lege fest, wofür x steht.', 'Ich stelle zu einem Text eine passende Gleichung auf.', 'Ich löse die Gleichung und mache die Probe am Text.', 'Ich schreibe einen vollständigen Antwortsatz.']
  };
})();
