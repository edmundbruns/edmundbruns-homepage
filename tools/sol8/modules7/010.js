/* Modul 010 (Klasse 7) · Gleichungen lösen */
var MODULE = (function () {
  var T = M.tpretty, F = M.F;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function show(s) { return '<span class="big-math">' + s + '</span>'; }
  function side(a, b) { return T(M.poly([[a, 'x'], [b, '']])); }
  function eq(a, b, c, d) { return side(a, b) + ' = ' + side(c || 0, d); }
  function n(v) { return T(String(v)); }
  function op(s) { return ' &nbsp; <small>| ' + T(s) + '</small>'; }
  /* Lösungszeilen für A x + B = C x + D (ganzzahlige Lösung) */
  function solve(A, B, C, D) {
    var L = [], a = A - C, r = D - B;
    if (C) L.push(side(a, B) + ' = ' + n(D) + op(C > 0 ? '− ' + (C === 1 ? '' : C) + 'x' : '+ ' + (C === -1 ? '' : -C) + 'x'));
    if (B) L.push(side(a, 0) + ' = ' + n(r) + op(B > 0 ? '− ' + B : '+ ' + (-B)));
    if (a !== 1) L.push('x = ' + n(r / a) + op(': ' + (a < 0 ? '(' + a + ')' : a)));
    return L.join('<br>');
  }
  function sgnTxt(b) { return b < 0 ? ' − ' + (-b) : ' + ' + b; }
  function probe(A, B, C, D, x) {
    return 'Probe mit x = ' + n(x) + ': links ' + T((A === 1 ? '' : A === -1 ? '−' : A + ' · ') + (x < 0 ? '(' + x + ')' : x) + (B ? sgnTxt(B) : '') + ' = ' + (A * x + B)) +
      ', rechts ' + (C ? T((C === 1 ? '' : C + ' · ') + (x < 0 ? '(' + x + ')' : x) + (D ? sgnTxt(D) : '') + ' = ' + (C * x + D)) : n(D)) + '. Stimmt.';
  }
  var gen = {
    einschritt: function (lvl) {
      var t = M.rnd(0, 3), a, x, shown, invTxt, wrong;
      var neg = lvl >= 2;
      if (t === 0) { a = M.rnd(3, 20); x = neg ? M.rnd(-12, 20) : M.rnd(2, 30); shown = 'x + ' + a + ' = ' + n(x + a); invTxt = '− ' + a; wrong = x + 2 * a; }
      else if (t === 1) { a = M.rnd(3, 20); x = neg ? M.rnd(-10, 25) : M.rnd(a + 1, 40); shown = 'x − ' + a + ' = ' + n(x - a); invTxt = '+ ' + a; wrong = x - 2 * a; }
      else if (t === 2) { a = M.rnd(2, 9); x = neg ? M.nz(-12, 12) : M.rnd(2, 12); shown = a + 'x = ' + n(a * x); invTxt = ': ' + a; wrong = a * a * x; }
      else { a = M.rnd(2, 6); x = a * (neg ? M.nz(-8, 10) : M.rnd(2, 10)); shown = T('x : ' + a + ' = ' + x / a); invTxt = '· ' + a; wrong = x / a / a; }
      return { skill: 'Gleichungen mit einem Schritt', level: lvl, q: 'Löse die Gleichung. ' + show(shown), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Was passiert mit x? Mache das Gegenteil auf <b>beiden</b> Seiten.', 'Rechne auf beiden Seiten ' + T(invTxt) + '.', 'Dann steht x allein. Prüfe mit der Probe.'],
        solution: shown + op(invTxt) + '<br>x = <b>' + n(x) + '</b>',
        verify: function () { var v = [x + a, x - a, a * x, x / a][t], s = [x + a, x - a, a * x, x / a]; return s[t] === v ? true : 'x'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - wrong) < 1e-9 && wrong !== x) return 'Du hast in die falsche Richtung gerechnet. Um x allein zu bekommen, rechnest du auf beiden Seiten ' + T(invTxt) + '.'; return null; } };
    },
    zweischritt: function (lvl) {
      var a, b, x;
      if (lvl === 1) { a = M.rnd(2, 9); b = M.rnd(1, 20); x = M.rnd(1, 12); }
      else if (lvl === 2) { a = M.rnd(2, 9); b = M.nz(-20, 20); x = M.nz(-9, 12); }
      else { a = M.nz(-9, 9); if (Math.abs(a) < 2) a = -3; b = M.nz(-20, 20); x = M.nz(-9, 9); }
      var c = a * x + b;
      return { skill: 'Gleichungen mit zwei Schritten', level: lvl, q: 'Löse die Gleichung. ' + show(eq(a, b, 0, c)), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Zuerst muss die Zahl ' + n(b) + ' von der linken Seite weg.', 'Rechne auf beiden Seiten ' + T(b > 0 ? '− ' + b : '+ ' + (-b)) + ': ' + side(a, 0) + ' = ' + n(c - b) + '.', 'Teile dann beide Seiten durch ' + (a < 0 ? '(' + n(a) + ')' : a) + '.'],
        solution: eq(a, b, 0, c) + '<br>' + solve(a, b, 0, c) + '<br>' + probe(a, b, 0, c, x),
        verify: function () { return a * x + b === c ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - (c + b) / a) < 1e-9) return 'Prüfe die Umformung: Um ' + n(b) + ' wegzubekommen, rechnest du ' + T(b > 0 ? '− ' + b : '+ ' + (-b)) + ' auf beiden Seiten.'; if (y !== null && Math.abs(y - (c / a - b)) < 1e-9) return 'Du hast zuerst geteilt, aber nur ' + n(c) + ' und nicht auch ' + n(b) + '. Ziehe besser zuerst die Zahl ab.'; if (y !== null && a < 0 && Math.abs(y + x) < 1e-9) return 'Achte beim Teilen durch ' + n(a) + ' auf das Vorzeichen.'; return null; } };
    },
    naechster: function (lvl) {
      var a = M.rnd(2, 9), b = M.rnd(2, 15), x = M.rnd(1, 10); if (b === a) b = a + 1; var c = a * x + b;
      var opts = M.shuffle([['auf beiden Seiten − ' + b, true], ['nur auf der linken Seite − ' + b, false], ['auf beiden Seiten + ' + b, false], ['auf beiden Seiten − ' + a, false]]);
      return { skill: 'Sinnvolle Umformung wählen', level: 1, q: 'Mit welcher Umformung beginnst du am besten, um ' + show(eq(a, b, 0, c)) + ' zu lösen?',
        inputs: [{ kind: 'mc', label: 'Erster Schritt', options: opts.map(function (o) { return T(o[0]); }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Eine Umformung muss immer auf <b>beiden</b> Seiten gemacht werden, sonst ist die Waage nicht mehr im Gleichgewicht.', 'Zuerst soll die Zahl ' + b + ' neben dem x verschwinden. Mit welcher Rechnung wird aus + ' + b + ' eine 0?', side(a, b) + ' − ' + b + ' = ' + a + 'x.'],
        solution: 'Richtig ist <b>auf beiden Seiten − ' + b + '</b>. Dann steht da ' + eq(a, 0, 0, c - b) + ' und nach : ' + a + ' ist x = ' + x + '.',
        verify: function () { return a * x + b === c ? true : 'Probe'; } };
    },
    beide: function (lvl) {
      var A, C, B, D, x;
      do {
        if (lvl <= 2) { A = M.rnd(3, 9); C = M.rnd(1, A - 1); x = M.rnd(1, 10); B = M.nz(-12, 15); }
        else { A = M.nz(-6, 9); C = M.nz(-6, 9); x = M.nz(-9, 9); B = M.nz(-15, 15); }
        D = (A - C) * x + B;
      } while (A === C || D === 0 || Math.abs(D) > 60 || C === 0);
      return { skill: 'x auf beiden Seiten', level: lvl, q: 'Löse die Gleichung. ' + show(eq(A, B, C, D)), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Bringe zuerst alle x-Glieder auf eine Seite: Rechne auf beiden Seiten ' + T(C > 0 ? '− ' + (C === 1 ? '' : C) + 'x' : '+ ' + (C === -1 ? '' : -C) + 'x') + '.', 'Jetzt steht da ' + eq(A - C, B, 0, D) + '. Bringe die Zahl auf die rechte Seite.', side(A - C, 0) + ' = ' + n(D - B) + '. Teile durch ' + ((A - C) < 0 ? '(' + n(A - C) + ')' : A - C) + '.'],
        solution: eq(A, B, C, D) + '<br>' + solve(A, B, C, D) + '<br>' + probe(A, B, C, D, x),
        verify: function () { return A * x + B === C * x + D ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && A + C !== 0 && Math.abs(y - (D - B) / (A + C)) < 1e-9) return 'Beim Verschieben der x-Glieder: Du musst ' + T(M.mono(C, 'x', true)) + ' auf beiden Seiten <b>abziehen</b>, nicht addieren.'; if (y !== null && Math.abs(y + x) < 1e-9) return 'Fast. Prüfe das Vorzeichen deines Ergebnisses mit der Probe.'; return null; } };
    },
    klammer: function (lvl) {
      var a = M.rnd(2, 6), b = M.nz(-8, 9), x = M.nz(-6, 10), withX = lvl >= 3 && Math.random() < 0.6, c, d = 0;
      if (withX) { c = M.rnd(1, a - 1 || 1); if (c >= a) c = 1; d = a * (x + b) - c * x; } else { c = 0; d = a * (x + b); }
      if (withX && (c === a || d === 0)) return gen.klammer(lvl);
      var left = a + '(x' + sgnTxt(b) + ')';
      return { skill: 'Gleichungen mit Klammern', level: lvl, q: 'Löse die Gleichung. ' + show(T(left) + ' = ' + side(c, d)), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Löse zuerst die Klammer auf: ' + T(left + ' = ' + M.poly([[a, 'x'], [a * b, '']])) + '.', 'Die Gleichung heißt jetzt ' + eq(a, a * b, c, d) + '.', withX ? 'Bringe die x-Glieder nach links und die Zahlen nach rechts.' : 'Rechne ' + T(a * b > 0 ? '− ' + a * b : '+ ' + (-a * b)) + ' und teile dann durch ' + a + '.'],
        solution: T(left) + ' = ' + side(c, d) + '<br>' + eq(a, a * b, c, d) + op('Klammer auflösen') + '<br>' + solve(a, a * b, c, d) + '<br>Probe mit x = ' + n(x) + ': links ' + T(a + ' · (' + x + sgnTxt(b) + ') = ' + a + ' · ' + (x + b < 0 ? '(' + (x + b) + ')' : (x + b)) + ' = ' + a * (x + b)) + ', rechts ' + (c ? T((c === 1 ? '' : c + ' · ') + (x < 0 ? '(' + x + ')' : x) + sgnTxt(d) + ' = ' + (c * x + d)) : n(d)) + '. Stimmt.',
        verify: function () { return a * (x + b) === c * x + d ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && a !== c && Math.abs(y - (d - b) / (a - c)) < 1e-9) return 'Beim Auflösen der Klammer musst du auch ' + n(b) + ' mit ' + a + ' multiplizieren.'; return null; } };
    },
    bruch: function (lvl) {
      var a = M.rnd(2, 6), x = a * M.nz(-6, 10), b = M.nz(-9, 9), c = x / a + b;
      return { skill: 'Gleichungen mit geteilt durch', level: 3, q: 'Löse die Gleichung. ' + show(T('x : ' + a + sgnTxt(b) + ' = ' + c)), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Bringe zuerst die Zahl ' + n(b) + ' auf die rechte Seite.', T('x : ' + a + ' = ' + (c - b)) + '.', 'Die Umkehrung von „: ' + a + '“ ist „· ' + a + '“. Multipliziere beide Seiten mit ' + a + '.'],
        solution: T('x : ' + a + sgnTxt(b) + ' = ' + c) + '<br>' + T('x : ' + a + ' = ' + (c - b)) + op(b > 0 ? '− ' + b : '+ ' + (-b)) + '<br>x = <b>' + n(x) + '</b>' + op('· ' + a) + '<br>Probe: ' + T(x + ' : ' + a + sgnTxt(b) + ' = ' + (x / a) + sgnTxt(b) + ' = ' + c) + '.',
        verify: function () { return x / a + b === c ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - (c - b) / a) < 1e-9) return 'Die Umkehrung von „geteilt durch ' + a + '“ ist „mal ' + a + '“.'; return null; } };
    },
    fehlerSuche: function (lvl) {
      var A, C, B, D, x;
      do { A = M.rnd(3, 8); C = M.rnd(1, A - 1); x = M.rnd(2, 9); B = M.nz(-9, 12); D = (A - C) * x + B; } while (D <= 0 || A - C === 1);
      var e = M.rnd(1, 3), a1 = A - C, r = D - B, lines = [], vals = {};
      var a1s = e === 1 ? A + C : a1;                    /* Fehler 1: x-Glieder addiert */
      lines.push(side(a1s, B) + ' = ' + n(D) + op('− ' + (C === 1 ? '' : C) + 'x'));
      var r2 = e === 2 ? D + B : r;                      /* Fehler 2: falsches Vorzeichen bei der Zahl */
      lines.push(side(a1s, 0) + ' = ' + n(r2) + op(B > 0 ? '− ' + B : '+ ' + (-B)));
      var res = e === 3 ? F(r2 * a1s, 1) : M.red(F(r2, a1s));   /* Fehler 3: multipliziert statt geteilt */
      lines.push('x = ' + M.fhtml(res) + op(': ' + a1s));
      var opts = ['Zeile 1', 'Zeile 2', 'Zeile 3'];
      return { skill: 'Fehler in einer Lösung finden', level: 3, q: 'Lea hat die Gleichung ' + show(eq(A, B, C, D)) + ' gelöst. In einer Zeile steckt ein Fehler. In welcher Zeile passiert der <b>erste</b> Fehler?<ol class="steps">' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>',
        inputs: [{ kind: 'mc', label: 'Erster Fehler in', options: opts, answer: e - 1 }, { kind: 'num', label: 'Richtige Lösung x =', answer: x }],
        hints: ['Prüfe jede Zeile: Wurde die angegebene Umformung auf beiden Seiten richtig ausgeführt?', 'Richtig wäre: ' + eq(a1, B, 0, D) + ', dann ' + eq(a1, 0, 0, r) + ', dann x = ' + x + '.', 'Vergleiche Leas Zeilen mit diesen Zeilen. Wo weicht sie zum ersten Mal ab?'],
        solution: 'Der erste Fehler ist in <b>Zeile ' + e + '</b>. ' + ['', A + 'x − ' + (C === 1 ? '' : C) + 'x ist ' + a1 + 'x und nicht ' + (A + C) + 'x.', 'Bei ' + T(B > 0 ? '− ' + B : '+ ' + (-B)) + ' muss rechts ' + n(D) + T(B > 0 ? ' − ' + B : ' + ' + (-B)) + ' = ' + n(r) + ' stehen.', 'Bei „: ' + a1 + '“ muss geteilt und nicht multipliziert werden.'][e] + '<br>Richtig: ' + solve(A, B, C, D).replace(/<br>/g, ', ') + '. Also x = <b>' + x + '</b>.',
        verify: function () { return A * x + B === C * x + D ? true : 'Probe'; } };
    },
    parameter: function () {
      var a = M.rnd(2, 9), s = M.rnd(2, 8), b = M.nz(-10, 12), c = a * s + b;
      var p = M.rnd(2, 4), q = p + M.rnd(1, 3), t = M.rnd(2, 9), k = M.rnd(1, 9), m = q * t - k - p * t;
      if (m === 0) return gen.parameter();
      return { skill: 'Gleichungen mit fehlender Zahl', level: 3, q: 'a) Welche Zahl muss für □ stehen, damit die Gleichung ' + show(T('□ · x' + sgnTxt(b) + ' = ' + c)) + ' die Lösung x = ' + s + ' hat?<br>b) Welche Zahl muss für △ stehen, damit ' + show(T(p + 'x + △ = ' + q + 'x − ' + k)) + ' die Lösung x = ' + t + ' hat?',
        inputs: [{ kind: 'num', label: 'a) □ =', answer: a }, { kind: 'num', label: 'b) △ =', answer: m }],
        hints: ['Setze die Lösung für x ein. Dann ist nur noch □ oder △ unbekannt.', 'a) ' + T('□ · ' + s + sgnTxt(b) + ' = ' + c) + '. Also ' + T('□ · ' + s + ' = ' + (c - b)) + '.', 'b) Rechts: ' + T(q + ' · ' + t + ' − ' + k + ' = ' + (q * t - k)) + '. Links: ' + T(p + ' · ' + t + ' + △ = ' + p * t + ' + △') + '.'],
        solution: 'a) ' + T('□ · ' + s + ' = ' + c + (b > 0 ? ' − ' + b : ' + ' + (-b)) + ' = ' + (c - b)) + ', also □ = ' + (c - b) + ' : ' + s + ' = <b>' + a + '</b>.<br>b) ' + T(p * t + ' + △ = ' + (q * t - k)) + ', also △ = ' + T((q * t - k) + ' − ' + p * t + ' = ') + '<b>' + n(m) + '</b>.',
        verify: function () { return a * s + b === c && p * t + m === q * t - k ? true : 'Probe'; } };
    }
  };

  /* Waage für das Ausprobieren */
  function items(S, cx, baseY) {
    var list = [], g = '';
    for (var i = 0; i < S.x; i++) list.push({ w: 26, t: 'x', box: true });
    if (S.n) list.push({ w: 16 + 9 * String(S.n).length, t: String(S.n), box: false });
    var rows = [[]], rw = [0];
    list.forEach(function (it) { var r = rows.length - 1; if (rw[r] + it.w + 4 > 188) { rows.push([]); rw.push(0); r++; } rows[r].push(it); rw[r] += it.w + 4; });
    rows.forEach(function (row, k) {
      var x = cx - (rw[k] - 4) / 2, y = baseY - 26 - k * 28;
      row.forEach(function (it) {
        if (it.box) g += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="26" height="26" rx="3" fill="#99d5c9" stroke="' + LINE + '" stroke-width="1.5"/><text x="' + (x + 13).toFixed(1) + '" y="' + (y + 18) + '" font-size="14" font-weight="700" font-style="italic" text-anchor="middle" fill="' + LINE + '">x</text>';
        else g += '<path d="M' + (x + 3).toFixed(1) + ' ' + y + ' h' + (it.w - 6) + ' l3 26 h-' + it.w + ' z" fill="#fde7c4" stroke="#b45309" stroke-width="1.5"/><text x="' + (x + it.w / 2).toFixed(1) + '" y="' + (y + 18) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#7c2d12">' + it.t + '</text>';
        x += it.w + 4;
      });
    });
    return g;
  }
  function waage(L, R) {
    var P = 222, py = 42, h = 125, g = '<svg class="viz" viewBox="0 0 444 178" role="img" aria-label="Balkenwaage im Gleichgewicht" style="max-width:440px">' +
      '<polygon points="' + P + ',' + py + ' ' + (P - 22) + ',170 ' + (P + 22) + ',170" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2"/><line x1="' + (P - 60) + '" y1="172" x2="' + (P + 60) + '" y2="172" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + (P - h) + '" y1="' + py + '" x2="' + (P + h) + '" y2="' + py + '" stroke="' + LINE + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + P + '" cy="' + py + '" r="6" fill="' + ACC + '"/>';
    [[P - h, L], [P + h, R]].forEach(function (s) {
      var px = s[0], pan = py + 95;
      g += '<line x1="' + px + '" y1="' + py + '" x2="' + (px - 90) + '" y2="' + pan + '" stroke="' + LINE + '" stroke-width="1.2"/><line x1="' + px + '" y1="' + py + '" x2="' + (px + 90) + '" y2="' + pan + '" stroke="' + LINE + '" stroke-width="1.2"/><path d="M' + (px - 95) + ' ' + pan + ' h190 l-12 9 h-166 z" fill="' + LINE + '"/>' + items(s[1], px, pan);
    });
    return g + '</svg>';
  }

  return {
    id: '010', title: 'Gleichungen lösen', bereich: 'Gleichungen', minutes: '45 bis 60',
    vorkenntnisse: 'Gleichungen verstehen, Probe (Modul 009), Terme vereinfachen (Modul 008)',
    lead: 'Probieren dauert bei schwierigen Gleichungen zu lange. Du lernst Umformungen kennen, mit denen du jede einfache Gleichung sicher löst.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/G5XxS2OFsJU', title: 'Äquivalenzumformung, äquivalentes Umformen', ch: 'Lehrerschmidt' }, html: '<p>Emma soll die Gleichung <b>7x − 12 = 3x + 20</b> lösen. Sie probiert x = 5, x = 10, x = 6 … und findet die Lösung nicht.</p><p class="note">Gibt es einen Weg, der ohne langes Probieren sicher zum Ziel führt?</p><p>Ja! Du denkst an die Waage: Wenn du auf beiden Seiten dasselbe tust, bleibt sie im Gleichgewicht. Mit solchen <b>Umformungen</b> bringst du x Schritt für Schritt allein auf eine Seite.</p>' },
    ziele: ['Ich löse Gleichungen mit einem Rechenschritt durch die Gegenoperation.', 'Ich forme Gleichungen auf beiden Seiten gleich um.', 'Ich löse Gleichungen mit x auf beiden Seiten.', 'Ich löse einfache Gleichungen mit Klammern.', 'Ich kontrolliere meine Lösung mit der Probe.'],
    fachwoerter: [['Äquivalenzumformung', 'Eine Umformung, bei der du auf beiden Seiten der Gleichung dasselbe rechnest. Die Lösung bleibt dabei gleich.'], ['Gegenoperation', 'Die Rechnung, die eine andere rückgängig macht: − statt +, : statt ·.'], ['Lösung', 'Die Zahl, die beim Einsetzen beide Seiten gleich macht.'], ['Probe', 'Du setzt die Lösung in die Ausgangsgleichung ein und vergleichst beide Seiten.']],
    diagnose: [
      { q: 'Ist x = 4 eine Lösung von 3x + 2 = 14?', options: ['Ja', 'Nein', 'Das kann man nicht prüfen', 'Weiß ich noch nicht'], answer: 0, why: '3 · 4 + 2 = 14. Beide Seiten sind gleich.', review: 'Gleichungen verstehen, Probe (Modul 009)' },
      { q: 'Was ergibt 5x − 2x?', options: ['3x', '3', '7x', 'Weiß ich noch nicht'], answer: 0, why: 'Gleichartige Glieder: 5 − 2 = 3, also 3x.', review: 'Terme vereinfachen (Modul 008)' },
      { q: 'Was ergibt −18 : 3?', options: ['−6', '6', '−15', 'Weiß ich noch nicht'], answer: 0, why: 'Minus geteilt durch Plus ergibt Minus: −6.', review: 'Rationale Zahlen dividieren (Modul 004)' },
      { q: 'Was ergibt 4(x − 3)?', options: ['4x − 12', '4x − 3', 'x − 12', 'Weiß ich noch nicht'], answer: 0, why: 'Beide Glieder in der Klammer werden mit 4 multipliziert.', review: 'Einfache Klammern (Modul 008)' }],
    erklaerung:
      '<h3>1. Umformen wie an der Waage</h3><p>Eine Gleichung bleibt richtig, wenn du auf <b>beiden Seiten</b> dasselbe tust: dieselbe Zahl addieren oder subtrahieren, mit derselben Zahl (nicht 0) multiplizieren oder durch sie teilen.</p>' +
      '<div class="merk"><b>Merke (Lösungsplan):</b><br>1. Klammern auflösen und jede Seite zusammenfassen.<br>2. Alle x-Glieder auf eine Seite bringen.<br>3. Alle Zahlen auf die andere Seite bringen.<br>4. Durch die Zahl vor dem x teilen.<br>5. Probe machen.<br>Schreibe jede Umformung rechts hinter einen Strich, zum Beispiel <b>| − 5</b>.</div>' +
      '<h3>2. Ein Beispiel</h3><p class="big-math">3x + 5 = 20 &nbsp; <small>| − 5</small><br>3x = 15 &nbsp; <small>| : 3</small><br>x = 5</p><p>Probe: 3 · 5 + 5 = 20. Stimmt.</p>' +
      '<h3>3. x auf beiden Seiten</h3><p class="big-math">7x − 12 = 3x + 20 &nbsp; <small>| − 3x</small><br>4x − 12 = 20 &nbsp; <small>| + 12</small><br>4x = 32 &nbsp; <small>| : 4</small><br>x = 8</p><p>Probe: links 7 · 8 − 12 = 44, rechts 3 · 8 + 20 = 44. Stimmt.</p>' +
      '<p class="note"><b>Achtung Vorzeichen:</b> Steht −12 links, rechnest du + 12. Teilst du durch eine negative Zahl, ändert sich das Vorzeichen des Ergebnisses: −3x = 12 ergibt x = −4.</p>',
    entdecken: {
      html: '<p>Löse die Gleichung mit den Knöpfen. Jeder Knopf macht eine Umformung auf <b>beiden</b> Seiten der Waage.</p><p class="big-math" id="e_eq"></p><div id="e_w"></div><ol class="steps" id="e_log"></ol><div class="ctl"><button type="button" class="btn ghost" id="e_b1">x-Glieder rechts wegnehmen</button><button type="button" class="btn ghost" id="e_b2">Zahl links wegnehmen</button><button type="button" class="btn ghost" id="e_b3">Durch die Zahl vor x teilen</button><button type="button" class="btn" id="e_b4">Neue Gleichung</button></div><p class="fb" id="e_msg"></p>',
      init: function (root, done) {
        var st, cnt = 0, fin = false;
        function fresh() { var A = M.rnd(3, 5), C = M.rnd(1, A - 2), x = M.rnd(2, 6), B = M.rnd(1, 6), D = (A - C) * x + B; st = { A: A, B: B, C: C, D: D, x: x, A0: A, B0: B, C0: C, D0: D, log: [eq(A, B, C, D)] }; }
        function msg(t, k) { var e = root.querySelector('#e_msg'); e.className = 'fb ' + (k || ''); e.innerHTML = t; }
        function draw() {
          root.querySelector('#e_eq').innerHTML = eq(st.A, st.B, st.C, st.D);
          root.querySelector('#e_w').innerHTML = st.A <= 6 ? waage({ x: st.A, n: st.B }, { x: st.C, n: st.D }) : '';
          root.querySelector('#e_log').innerHTML = st.log.map(function (l) { return '<li>' + l + '</li>'; }).join('');
        }
        function ok(line) { st.log.push(line); draw(); cnt++; if (cnt >= 3 && !fin) { fin = true; done('Stark: Jede Umformung auf beiden Seiten hält die Waage im Gleichgewicht. Am Ende steht x allein.'); } }
        root.querySelector('#e_b1').addEventListener('click', function () {
          if (!st.C) return msg('Rechts liegen keine Dosen mehr.', 'hint');
          var c = st.C; st.A -= c; st.C = 0; msg('Auf beiden Seiten ' + c + (c === 1 ? ' Dose' : ' Dosen') + ' weggenommen.', 'good'); ok(eq(st.A, st.B, 0, st.D) + op('− ' + (c === 1 ? '' : c) + 'x'));
        });
        root.querySelector('#e_b2').addEventListener('click', function () {
          if (st.C) return msg('Nimm zuerst die Dosen auf der rechten Seite weg.', 'hint');
          if (!st.B) return msg('Links liegt kein Gewicht mehr.', 'hint');
          var b = st.B; st.B = 0; st.D -= b; msg('Auf beiden Seiten ' + b + ' kg weggenommen.', 'good'); ok(eq(st.A, 0, 0, st.D) + op('− ' + b));
        });
        root.querySelector('#e_b3').addEventListener('click', function () {
          if (st.C || st.B) return msg('Teilen lohnt sich erst, wenn links nur noch Dosen und rechts nur noch ein Gewicht liegen.', 'hint');
          if (st.A === 1) return msg('x steht schon allein: x = ' + st.D + '.', 'good');
          var a = st.A; st.A = 1; st.D = st.D / a; ok('x = ' + st.D + op(': ' + a));
          msg('Gelöst: x = ' + st.D + '. Probe: links ' + st.A0 + ' · ' + st.x + ' + ' + st.B0 + ' = ' + (st.A0 * st.x + st.B0) + ', rechts ' + (st.C0 === 1 ? '' : st.C0 + ' · ') + st.x + ' + ' + st.D0 + ' = ' + (st.C0 * st.x + st.D0) + '. Stimmt.', 'good');
        });
        root.querySelector('#e_b4').addEventListener('click', function () { fresh(); draw(); msg('Neue Gleichung. Viel Erfolg!', ''); });
        fresh(); draw();
      }
    },
    beispiel: { title: 'Gleichung mit Klammer', q: 'Löse die Gleichung ' + show('3(x − 2) = x + 8') + '.',
      steps: ['Klammer auflösen: 3 · x = 3x und 3 · (−2) = −6. Die Gleichung heißt 3x − 6 = x + 8.', 'x-Glieder nach links: 2x − 6 = 8 &nbsp; <small>| − x</small>', 'Zahl nach rechts: 2x = 14 &nbsp; <small>| + 6</small>', 'Teilen: x = 7 &nbsp; <small>| : 2</small>', 'Probe: links 3 · (7 − 2) = 15, rechts 7 + 8 = 15. Stimmt!'] },
    tasks: { gen: gen, plan: { G: ['naechster:1', 'einschritt:1', 'zweischritt:1', 'beide:1'], S: ['einschritt:2', 'zweischritt:1', 'zweischritt:2', 'beide:2', 'klammer:2'], E: ['zweischritt:3', 'beide:2', 'beide:3', 'klammer:3', 'bruch:3', 'fehlerSuche:3'] },
      extra: 'parameter', test: ['naechster:1', 'einschritt:2', 'zweischritt:2', 'beide:2', 'klammer:2', 'bruch:3'] },
    lerncheck: ['Ich forme Gleichungen auf beiden Seiten gleich um.', 'Ich löse Gleichungen mit x auf beiden Seiten.', 'Ich löse Gleichungen mit einer Klammer.', 'Ich mache zur Kontrolle immer die Probe.']
  };
})();
