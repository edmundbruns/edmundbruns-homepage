/* Modul 029 · Zufall und Wahrscheinlichkeit (Klasse 7) */
var MODULE = (function () {
  var F = M.F, fh = M.fhtml, fmt = M.fmtNum;
  var C = { line: '#115e59', fill: '#e6f4f1', acc: '#d97706', hl: '#0f766e', two: '#1d4ed8', grid: '#d5ece7', txt: '#1c1830', mute: '#5a5670' };
  var COL = { rot: '#dc2626', blau: '#2563eb', grün: '#16a34a', gelb: '#facc15' };
  function f1(x) { return Math.round(x * 10) / 10; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function frac(n, d) { return fh(F(n, d), true); }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function fracIn(f, label) { return { kind: 'frac', answer: M.red(f), reduce: true, label: label || 'P =', placeholder: 'z. B. 1/3' }; }
  function numIn(ans, label, unit, tol) { var o = { kind: 'num', answer: ans, label: label }; if (unit) o.unit = unit; if (tol != null) o.tol = tol; return o; }
  function pct(f) { return r3(f.n / f.d * 100); }
  /* Urne mit farbigen Kugeln: spec = [[farbe, anzahl], …] */
  function urn(spec) {
    var balls = []; spec.forEach(function (s) { for (var i = 0; i < s[1]; i++) balls.push(s[0]); });
    var per = balls.length > 16 ? 6 : balls.length > 9 ? 5 : 4, rows = Math.ceil(balls.length / per), r = 11, W = per * 2 * (r + 3) + 40, H = rows * 2 * (r + 3) + 34;
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + Math.round(W * 1.25) + 'px" role="img" aria-label="Urne mit ' + spec.map(function (x) { return x[1] + ' ' + x[0] + 'en'; }).join(', ') + ' Kugeln">';
    s += '<path d="M10 8 L10 ' + (H - 14) + ' Q10 ' + (H - 4) + ' 22 ' + (H - 4) + ' L' + (W - 22) + ' ' + (H - 4) + ' Q' + (W - 10) + ' ' + (H - 4) + ' ' + (W - 10) + ' ' + (H - 14) + ' L' + (W - 10) + ' 8" fill="' + C.fill + '" stroke="' + C.line + '" stroke-width="2.5"/>';
    balls.forEach(function (b, i) { var row = Math.floor(i / per), col = i % per, x = 20 + r + col * 2 * (r + 3), y = H - 12 - r - row * 2 * (r + 3); s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + COL[b] + '" stroke="' + C.txt + '" stroke-width="1"/>'; });
    return s + '</svg>';
  }
  function pt(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]; }
  /* Glücksrad mit gleich großen Feldern: cols = Liste der Farben je Feld */
  function wheel(cols, labels) {
    var n = cols.length, cx = 110, cy = 118, R = 92, s = '<svg class="viz" viewBox="0 0 220 220" style="max-width:240px" role="img" aria-label="Glücksrad mit ' + n + ' gleich großen Feldern">';
    cols.forEach(function (c, i) { var a0 = i * 360 / n, a1 = (i + 1) * 360 / n, p0 = pt(cx, cy, R, a0), p1 = pt(cx, cy, R, a1); s += '<path d="M' + cx + ' ' + cy + ' L' + p0[0] + ' ' + p0[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + p1[0] + ' ' + p1[1] + ' Z" fill="' + COL[c] + '" stroke="#fff" stroke-width="2"/>'; if (labels) { var q = pt(cx, cy, R * 0.68, (a0 + a1) / 2); s += '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" font-size="14" font-weight="700" text-anchor="middle" fill="' + (c === 'gelb' ? C.txt : '#fff') + '">' + labels[i] + '</text>'; } });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="' + C.txt + '"/><path d="M' + cx + ' ' + (cy - R - 2) + ' l-8 -16 h16 z" fill="' + C.txt + '"/>';
    return s + '</svg>';
  }
  var EVENTS = [
    ['eine gerade Zahl', [2, 4, 6]], ['eine ungerade Zahl', [1, 3, 5]], ['eine Zahl größer als 4', [5, 6]], ['eine Zahl kleiner als 3', [1, 2]], ['eine Primzahl', [2, 3, 5]],
    ['eine durch 3 teilbare Zahl', [3, 6]], ['höchstens eine 4', [1, 2, 3, 4]], ['mindestens eine 3', [3, 4, 5, 6]], ['keine 6', [1, 2, 3, 4, 5]], ['eine 6', [6]]];

  var gen = {
    wuerfel: function (lvl) {
      var E = M.pick(lvl >= 2 ? EVENTS : EVENTS.slice(0, 4).concat([EVENTS[9]])), p = M.red(F(E[1].length, 6));
      return { skill: 'Laplace-Wahrscheinlichkeit beim Würfel', q: 'Ein fairer Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für <b>' + E[0] + '</b>?', inputs: [fracIn(p)],
        hints: ['Es gibt 6 gleich wahrscheinliche Ergebnisse: 1, 2, 3, 4, 5, 6.', 'Günstige Ergebnisse für „' + E[0] + '“: ' + E[1].join(', ') + '. Das sind ' + E[1].length + '.', 'P = Anzahl günstige : Anzahl mögliche = ' + frac(E[1].length, 6) + '. Kürze.'],
        solution: 'Günstig: ' + E[1].join(', ') + ' (' + E[1].length + ' Ergebnisse). P = ' + frac(E[1].length, 6) + (M.gcd(E[1].length, 6) > 1 ? ' = ' + fh(p) : '') + '.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (f && M.feq(f, F(1, 6)) && E[1].length > 1) return 'Zähle alle günstigen Ergebnisse. Zu „' + E[0] + '“ gehören mehrere Augenzahlen.'; if (f && M.feq(f, F(6 - E[1].length, 6))) return 'Das ist die Wahrscheinlichkeit für das Gegenteil. Zähle die Ergebnisse, die zu „' + E[0] + '“ passen.'; return null; },
        verify: function () { var c = 0; for (var k = 1; k <= 6; k++) if (E[1].indexOf(k) >= 0) c++; var chk = { 'eine gerade Zahl': function (k) { return k % 2 === 0; }, 'eine Primzahl': function (k) { return [2, 3, 5].indexOf(k) >= 0; }, 'eine durch 3 teilbare Zahl': function (k) { return k % 3 === 0; } }[E[0]]; if (chk) { var c2 = 0; for (var j = 1; j <= 6; j++) if (chk(j)) c2++; if (c2 !== c) return 'Ereignis falsch'; } return M.feq(p, F(c, 6)) ? true : 'P'; } };
    },
    urne: function (lvl) {
      var cols = M.shuffle(['rot', 'blau', 'grün', 'gelb']).slice(0, lvl >= 2 ? 3 : 2), spec, T;
      for (var t = 0; t < 500; t++) { spec = cols.map(function (c) { return [c, M.rnd(1, 8)]; }); T = sum(spec.map(function (s) { return s[1]; })); if (T >= 6 && T <= 20 && (lvl < 2 || 100 % T === 0 || [8, 16].indexOf(T) >= 0)) break; }
      var i = M.rnd(0, cols.length - 1), p = M.red(F(spec[i][1], T)), withP = lvl >= 2;
      return { skill: 'Wahrscheinlichkeit bei einer Urne', q: 'In einer Urne liegen ' + spec.map(function (s) { return s[1] + ' ' + s[0] + (s[1] === 1 ? 'e' : 'e') + ' Kugel' + (s[1] === 1 ? '' : 'n'); }).join(', ').replace(/, ([^,]*)$/, ' und $1') + '. Du ziehst ohne hinzusehen eine Kugel. Wie groß ist die Wahrscheinlichkeit, eine <b>' + spec[i][0] + 'e</b> Kugel zu ziehen?' + (withP ? ' Gib sie als gekürzten Bruch und in Prozent an.' : '') + urn(spec),
        inputs: withP ? [fracIn(p, 'als Bruch'), numIn(pct(p), 'in Prozent', '%')] : [fracIn(p)],
        hints: ['Alle Kugeln haben dieselbe Chance. Zähle alle Kugeln: ' + spec.map(function (s) { return s[1]; }).join(' + ') + ' = ' + T + '.', 'Günstig sind die ' + spec[i][1] + ' ' + spec[i][0] + 'en Kugeln. P = ' + frac(spec[i][1], T) + '.', withP ? 'Kürze den Bruch. Für Prozent: ' + spec[i][1] + ' : ' + T + ' = ' + fmt(spec[i][1] / T) + '.' : 'Kürze den Bruch, wenn möglich.'],
        solution: 'P(' + spec[i][0] + ') = ' + frac(spec[i][1], T) + (M.gcd(spec[i][1], T) > 1 ? ' = ' + fh(p) : '') + (withP ? ' = ' + fmt(spec[i][1] / T) + ' = ' + fmt(pct(p)) + ' %' : '') + '.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (!f) return null; var others = T - spec[i][1]; if (others && M.feq(f, F(spec[i][1], others))) return 'Im Nenner stehen <b>alle</b> Kugeln, nicht nur die anderen Farben.'; if (M.feq(f, F(1, cols.length))) return 'Die Farben sind nicht gleich wahrscheinlich, weil es von jeder Farbe unterschiedlich viele Kugeln gibt. Zähle die Kugeln.'; return null; },
        verify: function () { var balls = []; spec.forEach(function (s) { for (var k = 0; k < s[1]; k++) balls.push(s[0]); }); return M.feq(p, F(balls.filter(function (b) { return b === spec[i][0]; }).length, balls.length)) ? true : 'Zählung'; } };
    },
    rad: function (lvl) {
      var n = M.pick(lvl >= 2 ? [8, 10, 12] : [6, 8]), cols = [], base = M.shuffle(['rot', 'blau', 'gelb', 'grün']).slice(0, 3);
      for (var t = 0; t < 200; t++) { cols = []; for (var k = 0; k < n; k++) cols.push(M.pick(base)); if (base.every(function (b) { return cols.indexOf(b) >= 0; })) break; }
      var c = M.pick(base), cnt = cols.filter(function (x) { return x === c; }).length, p = M.red(F(cnt, n));
      return { skill: 'Glücksrad mit gleichen Feldern', q: 'Das Glücksrad hat ' + n + ' gleich große Felder. Es wird einmal gedreht. Wie groß ist die Wahrscheinlichkeit, dass der Zeiger auf <b>' + c + '</b> stehen bleibt?' + wheel(cols),
        inputs: [fracIn(p)],
        hints: ['Alle ' + n + ' Felder sind gleich groß, also gleich wahrscheinlich.', 'Zähle die Felder mit der Farbe ' + c + ': Es sind ' + cnt + '.', 'P = ' + frac(cnt, n) + '. Kürze, wenn möglich.'],
        solution: cnt + ' von ' + n + ' Feldern sind ' + c + '. P(' + c + ') = ' + frac(cnt, n) + (M.gcd(cnt, n) > 1 ? ' = ' + fh(p) : '') + '.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (f && M.feq(f, F(1, 3)) && !M.feq(p, F(1, 3))) return 'Es gibt zwar 3 Farben, aber sie kommen unterschiedlich oft vor. Zähle die Felder.'; return null; } };
    },
    laplace: function (lvl) {
      var yes = ['Eine faire Münze werfen', 'Einen fairen Würfel werfen', 'Aus einer Lostrommel mit 100 gleichen Losen ein Los ziehen', 'Ein Glücksrad mit 8 gleich großen Feldern drehen', 'Aus einem gut gemischten Kartenspiel eine Karte ziehen'];
      var no = ['Eine Reißzwecke werfen (Spitze oben oder seitlich)', 'Ein Glücksrad mit unterschiedlich großen Feldern drehen', 'Einen Legostein werfen und schauen, auf welcher Seite er landet', 'Ein Brötchen auf den Tisch fallen lassen (Oberseite oder Unterseite)', 'Einen Kronkorken werfen'];
      var inv = Math.random() < 0.5, opts, ans;
      if (!inv) { opts = M.shuffle([M.pick(yes)].concat(M.shuffle(no).slice(0, 3))); ans = opts.findIndex(function (o) { return yes.indexOf(o) >= 0; }); }
      else { opts = M.shuffle(M.shuffle(yes).slice(0, 3).concat([M.pick(no)])); ans = opts.findIndex(function (o) { return no.indexOf(o) >= 0; }); }
      return { skill: 'Laplace-Experimente erkennen', level: 1, q: inv ? 'Welches Zufallsexperiment ist <b>kein</b> Laplace-Experiment?' : 'Welches Zufallsexperiment ist ein <b>Laplace-Experiment</b>?', inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts, answer: ans }],
        hints: ['Bei einem Laplace-Experiment sind alle Ergebnisse gleich wahrscheinlich.', 'Frage dich: Hat jedes Ergebnis wirklich dieselbe Chance? Ist der Gegenstand gleichmäßig gebaut?', 'Reißzwecke, Legostein, Kronkorken und ungleiche Felder haben unterschiedliche Chancen.'],
        solution: '„' + opts[ans] + '“ ' + (inv ? 'ist kein Laplace-Experiment, weil die Ergebnisse nicht gleich wahrscheinlich sind.' : 'ist ein Laplace-Experiment, weil alle Ergebnisse gleich wahrscheinlich sind.'),
        verify: function () { var k = opts.filter(function (o) { return (inv ? no : yes).indexOf(o) >= 0; }).length; return k === 1 ? true : 'nicht eindeutig'; } };
    },
    skala: function (lvl) {
      var cases = [['Mit einem normalen Würfel eine 7 werfen.', 0], ['Mit einem normalen Würfel eine Zahl kleiner als 7 werfen.', 3], ['Mit einem Würfel eine 6 werfen.', 1], ['Mit einem Würfel keine 6 werfen.', 2], ['Aus einer Urne mit 9 roten und 1 blauen Kugel eine rote Kugel ziehen.', 2], ['Aus einer Urne mit 9 roten und 1 blauen Kugel eine blaue Kugel ziehen.', 1], ['Aus einer Urne mit nur roten Kugeln eine grüne Kugel ziehen.', 0], ['Beim Münzwurf Kopf oder Zahl werfen.', 3]];
      var cs = M.pick(cases), opts = ['unmöglich (P = 0)', 'eher unwahrscheinlich (P kleiner als ' + frac(1, 2) + ')', 'eher wahrscheinlich (P größer als ' + frac(1, 2) + ')', 'sicher (P = 1)'];
      return { skill: 'Wahrscheinlichkeiten einschätzen', level: 1, q: 'Wie wahrscheinlich ist dieses Ereignis?<br><b>' + cs[0] + '</b>', inputs: [{ kind: 'mc', label: 'Einschätzung', options: opts, answer: cs[1] }],
        hints: ['Kann das Ereignis überhaupt eintreten? Wenn nein, ist es unmöglich.', 'Tritt es immer ein? Dann ist es sicher.', 'Sonst: Zähle günstige und mögliche Ergebnisse und vergleiche mit der Hälfte.'],
        solution: 'Das Ereignis ist ' + opts[cs[1]] + '.' };
    },
    erwartung: function (lvl) {
      var ex = M.pick([
        function () { var n = M.pick([60, 120, 300, 600]); return ['Ein fairer Würfel wird ' + n + '-mal geworfen. Wie oft erwartest du ungefähr eine 6?', F(1, 6), n, 'P(6) = ' + frac(1, 6)]; },
        function () { var n = M.pick([50, 100, 200, 500]); return ['Eine faire Münze wird ' + n + '-mal geworfen. Wie oft erwartest du ungefähr „Kopf“?', F(1, 2), n, 'P(Kopf) = ' + frac(1, 2)]; },
        function () { var r = M.rnd(1, 4), b = 5 - r, n = M.pick([50, 100, 200]); return ['In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Es wird ' + n + '-mal eine Kugel gezogen und wieder zurückgelegt. Wie oft erwartest du ungefähr eine rote Kugel?', F(r, 5), n, 'P(rot) = ' + frac(r, 5)]; },
        function () { var k = M.pick([1, 3]), n = M.pick([80, 160, 400]); return ['Ein Glücksrad hat 8 gleich große Felder, ' + k + ' davon sind Gewinnfelder. Es wird ' + n + '-mal gedreht. Wie oft erwartest du ungefähr einen Gewinn?', F(k, 8), n, 'P(Gewinn) = ' + frac(k, 8)]; }])();
      var e = ex[2] * ex[1].n / ex[1].d;
      return { skill: 'Erwartete Häufigkeit', q: ex[0], inputs: [numIn(e, 'etwa', 'mal')],
        hints: ['Bestimme zuerst die Wahrscheinlichkeit: ' + ex[3] + '.', 'Bei vielen Versuchen tritt das Ereignis etwa in diesem Anteil der Versuche ein.', 'Rechne ' + fh(ex[1], true) + ' von ' + ex[2] + ': ' + ex[2] + ' : ' + ex[1].d + ' · ' + ex[1].n + '.'],
        solution: ex[3] + '. Erwartet: ' + fh(ex[1], true) + ' · ' + ex[2] + ' = ' + fmt(e) + '. Es sind etwa ' + fmt(e) + '-mal. Genau vorhersagen kann man es nicht, das Ergebnis schwankt.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - ex[2] / ex[1].n) < 1e-9 && ex[1].n > 1) return 'Teile durch den Nenner und multipliziere mit dem Zähler: ' + ex[2] + ' : ' + ex[1].d + ' · ' + ex[1].n + '.'; return null; },
        verify: function () { return e % 1 === 0 ? true : 'nicht ganzzahlig'; } };
    },
    relH: function (lvl) {
      var ex = M.pick([['eine Reißzwecke', 'Spitze nach oben', 'auf der Seite'], ['einen Kronkorken', 'Zacken nach oben', 'Zacken nach unten'], ['einen Legostein', 'Noppen nach oben', 'andere Lage']]);
      var n = M.pick([50, 200, 250, 500]), k = Math.round(n * M.rnd(30, 70) / 100);
      if ((k * 1000) % n !== 0) return gen.relH(lvl);
      var rel = r3(k / n);
      return { skill: 'Relative Häufigkeit als Schätzwert', q: 'Mila wirft ' + ex[0] + ' ' + n + '-mal. „' + ex[1] + '“ kommt ' + k + '-mal vor.<br>a) Berechne die relative Häufigkeit von „' + ex[1] + '“ in Prozent.<br>b) Mila wirft noch einmal. Welcher Wert ist der beste Schätzwert für die Wahrscheinlichkeit von „' + ex[1] + '“?',
        inputs: [numIn(r3(rel * 100), 'a) relative Häufigkeit', '%'), { kind: 'mc', label: 'b) Bester Schätzwert', options: ['etwa ' + fmt(r3(rel * 100)) + ' %, wie die relative Häufigkeit', 'genau 50 %, weil es zwei Ergebnisse gibt', 'Man kann gar nichts sagen.'], answer: 0 }],
        hints: ['Relative Häufigkeit = ' + k + ' : ' + n + '.', k + ' : ' + n + ' = ' + fmt(rel) + '. Multipliziere mit 100 für Prozent.', 'Die beiden Ergebnisse sind nicht gleich wahrscheinlich. Bei vielen Würfen liegt die relative Häufigkeit nahe an der Wahrscheinlichkeit.'],
        solution: 'a) ' + k + ' : ' + n + ' = ' + fmt(rel) + ' = ' + fmt(r3(rel * 100)) + ' %. b) Bei ' + n + ' Würfen ist die relative Häufigkeit ein guter Schätzwert: P ≈ ' + fmt(r3(rel * 100)) + ' %. Mit 50 % kann man nicht rechnen, weil kein Laplace-Experiment vorliegt.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - rel) < 1e-9) return 'Das ist die relative Häufigkeit als Dezimalzahl. Für Prozent multiplizierst du mit 100.'; if (y === k) return 'Das ist die absolute Häufigkeit. Teile durch ' + n + '.'; return null; } };
    },
    gegen: function (lvl) {
      var n = M.pick([20, 25, 40, 50, 100]), g = M.rnd(2, Math.floor(n / 3)), p = M.red(F(n - g, n));
      return { skill: 'Gegenereignis', q: 'In einer Lostrommel sind ' + n + ' Lose, davon ' + g + ' Gewinne. Der Rest sind Nieten. Wie groß ist die Wahrscheinlichkeit, eine <b>Niete</b> zu ziehen? Gib sie als gekürzten Bruch und in Prozent an.',
        inputs: [fracIn(p, 'P(Niete) als Bruch'), numIn(pct(p), 'in Prozent', '%')],
        hints: ['P(Gewinn) = ' + frac(g, n) + '. Niete ist das Gegenteil von Gewinn.', 'P(Niete) = 1 − P(Gewinn) oder: Es gibt ' + n + ' − ' + g + ' = ' + (n - g) + ' Nieten.', 'P(Niete) = ' + frac(n - g, n) + '. Kürze und rechne in Prozent um.'],
        solution: 'Nieten: ' + n + ' − ' + g + ' = ' + (n - g) + '. P(Niete) = ' + frac(n - g, n) + (M.gcd(n - g, n) > 1 ? ' = ' + fh(p) : '') + ' = ' + fmt(pct(p)) + ' %. Kontrolle: P(Gewinn) + P(Niete) = ' + frac(g, n) + ' + ' + frac(n - g, n) + ' = 1.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (f && M.feq(f, F(g, n))) return 'Das ist die Wahrscheinlichkeit für einen Gewinn. Gesucht ist eine Niete.'; return null; },
        verify: function () { return M.feq(M.fadd(p, F(g, n)), F(1, 1)) && Math.abs(pct(p) * n - (n - g) * 100) < 1e-6 ? true : 'Summe'; } };
    },
    vergleich: function (lvl) {
      var a, b, ra, rb;
      for (var t = 0; t < 500; t++) { a = M.rnd(5, 12); b = M.rnd(5, 12); ra = M.rnd(1, a - 1); rb = M.rnd(1, b - 1); if (a !== b && ra * b !== rb * a && Math.abs(ra / a - rb / b) < 0.2 && ra !== rb) break; }
      var better = ra / a > rb / b ? 0 : 1;
      return { skill: 'Chancen vergleichen', level: 3, q: 'Du darfst aus einer Urne ziehen und gewinnst mit einer roten Kugel.<br><b>Urne A:</b> ' + ra + ' rote und ' + (a - ra) + ' blaue Kugeln.<br><b>Urne B:</b> ' + rb + ' rote und ' + (b - rb) + ' blaue Kugeln.<br>Welche Urne wählst du?' + '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end"><div><b>A</b>' + urn([['rot', ra], ['blau', a - ra]]) + '</div><div><b>B</b>' + urn([['rot', rb], ['blau', b - rb]]) + '</div></div>',
        inputs: [{ kind: 'mc', label: 'Bessere Gewinnchance', options: ['Urne A', 'Urne B', 'Beide sind gleich gut.'], answer: better }],
        hints: ['Es kommt nicht auf die Anzahl der roten Kugeln an, sondern auf ihren Anteil.', 'P(rot) bei A: ' + frac(ra, a) + '. P(rot) bei B: ' + frac(rb, b) + '.', 'Vergleiche die Brüche, zum Beispiel als Dezimalzahl: ' + fmt(r3(ra / a)) + ' und ' + fmt(r3(rb / b)) + '.'],
        solution: 'A: ' + frac(ra, a) + ' ≈ ' + fmt(f1(ra / a * 100)) + ' %, B: ' + frac(rb, b) + ' ≈ ' + fmt(f1(rb / b * 100)) + ' %. Urne ' + (better ? 'B' : 'A') + ' hat die bessere Gewinnchance.',
        verify: function () { return (ra * b > rb * a) === (better === 0) ? true : 'Vergleich'; } };
    },
    ergaenzen: function () {
      for (var t = 0; t < 500; t++) {
        var r = M.rnd(2, 6), b = M.rnd(1, 8), k = M.pick([3, 4, 5]), x = k * r - r - b;
        if (x < 1 || x > 15) continue;
        return { skill: 'Urne passend füllen', level: 3, q: 'In einer Urne liegen ' + r + ' rote und ' + b + ' blaue Kugeln. Du legst nur blaue Kugeln dazu. Wie viele blaue Kugeln musst du dazulegen, damit die Wahrscheinlichkeit für Rot genau ' + frac(1, k) + ' beträgt?<br>a) Wie viele Kugeln müssen dann insgesamt in der Urne sein?<br>b) Wie viele blaue Kugeln legst du dazu?' + urn([['rot', r], ['blau', b]]),
          inputs: [numIn(k * r, 'a) Kugeln insgesamt'), numIn(x, 'b) blaue Kugeln dazu')],
          hints: ['Die Anzahl der roten Kugeln bleibt ' + r + '.', 'P(rot) = ' + frac(1, k) + ' heißt: Jede ' + k + '. Kugel ist rot. Insgesamt also ' + k + ' · ' + r + ' Kugeln.', 'Insgesamt ' + k * r + ' Kugeln. Davon sind schon ' + (r + b) + ' in der Urne.'],
          solution: 'a) P(rot) = ' + r + ' : Gesamt = ' + frac(1, k) + ' ⇒ Gesamt = ' + k + ' · ' + r + ' = ' + k * r + '. b) ' + k * r + ' − ' + r + ' − ' + b + ' = ' + x + ' blaue Kugeln. Probe: ' + frac(r, k * r) + ' = ' + frac(1, k) + '.',
          mistakes: function (v) { var y = M.parseNum(v[1]); if (y === k * r - r) return 'Es liegen schon ' + b + ' blaue Kugeln in der Urne. Ziehe sie ab.'; return null; },
          verify: function () { return M.feq(F(r, r + b + x), F(1, k)) ? true : 'Probe'; } };
      }
    }
  };

  return {
    id: '029', title: 'Zufall und Wahrscheinlichkeit', bereich: 'Zufall', minutes: '45 bis 60',
    vorkenntnisse: 'Brüche kürzen, Prozent, relative Häufigkeit',
    lead: 'Wer würfelt zuerst eine 6? Ist eine Reißzwecke so fair wie eine Münze? Du lernst, Chancen mit Wahrscheinlichkeiten zu beschreiben und mit Versuchen zu vergleichen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/rkLmLaFHodo', title: 'einstufiger Zufallsversuch', ch: 'Lehrerschmidt' }, html: '<p>Beim Spiel „Mensch ärgere dich nicht“ darfst du erst starten, wenn du eine <b>6</b> würfelst. Lisa sagt: „Die 6 kommt bei mir viel seltener als die anderen Zahlen!“</p><p class="note">Stimmt das? Wie groß ist die Chance, eine 6 zu würfeln? Und wie kann man das mit vielen Würfen überprüfen?</p><p>In diesem Modul lernst du <b>Zufallsexperimente</b> kennen, berechnest <b>Wahrscheinlichkeiten</b> und vergleichst sie mit <b>relativen Häufigkeiten</b> aus Versuchen.</p>' },
    ziele: ['Ich beschreibe Zufallsexperimente und ihre möglichen Ergebnisse.', 'Ich erkenne Laplace-Experimente, bei denen alle Ergebnisse gleich wahrscheinlich sind.', 'Ich berechne Wahrscheinlichkeiten mit „günstige durch mögliche Ergebnisse“.', 'Ich nutze das Gegenereignis und berechne erwartete Häufigkeiten.', 'Ich schätze Wahrscheinlichkeiten mit relativen Häufigkeiten aus vielen Versuchen.'],
    fachwoerter: [['Zufallsexperiment', 'Ein Versuch, dessen Ergebnis man nicht vorhersagen kann, zum Beispiel Würfeln.'], ['Ereignis', 'Eine Zusammenfassung von Ergebnissen, zum Beispiel „gerade Zahl“ = {2, 4, 6}.'], ['Laplace-Experiment', 'Ein Zufallsexperiment, bei dem alle Ergebnisse gleich wahrscheinlich sind.'], ['Wahrscheinlichkeit', 'Eine Zahl zwischen 0 (unmöglich) und 1 (sicher). Sie gibt an, wie groß die Chance ist.'], ['Gegenereignis', 'Das Gegenteil eines Ereignisses. P(Gegenteil) = 1 − P(Ereignis).']],
    diagnose: [
      { q: 'Kürze ' + frac(4, 6) + ' vollständig.', options: [frac(2, 3), frac(1, 2), frac(4, 3), 'Weiß ich noch nicht'], answer: 0, why: '4 und 6 durch 2: ' + frac(2, 3) + '.', review: 'Brüche kürzen' },
      { q: 'Wie viel Prozent sind ' + frac(1, 4) + '?', options: ['25 %', '14 %', '40 %', 'Weiß ich noch nicht'], answer: 0, why: frac(1, 4) + ' = ' + frac(25, 100) + ' = 25 %.', review: 'Prozentrechnung verstehen (Modul 016)' },
      { q: 'Ein Ereignis kam bei 50 Versuchen 20-mal vor. Wie groß ist die relative Häufigkeit?', options: ['40 %', '20 %', '30 %', 'Weiß ich noch nicht'], answer: 0, why: '20 : 50 = 0,4 = 40 %.', review: 'Relative Häufigkeit (Modul 027)' },
      { q: 'Was ist 1 − ' + frac(3, 8) + '?', options: [frac(5, 8), frac(2, 8), frac(3, 7), 'Weiß ich noch nicht'], answer: 0, why: '1 = ' + frac(8, 8) + ', also ' + frac(8, 8) + ' − ' + frac(3, 8) + ' = ' + frac(5, 8) + '.', review: 'Brüche subtrahieren' }],
    erklaerung:
      '<h3>1. Zufallsexperimente</h3><p>Beim Würfeln, Münzwerfen oder Ziehen aus einer Urne weißt du vorher nicht, was herauskommt. Die möglichen <b>Ergebnisse</b> kennst du aber: beim Würfel 1, 2, 3, 4, 5, 6. Ein <b>Ereignis</b> fasst Ergebnisse zusammen, zum Beispiel „gerade Zahl“ = {2, 4, 6}.</p>' +
      '<h3>2. Laplace-Experimente</h3><p>Sind alle Ergebnisse gleich wahrscheinlich, heißt das Experiment <b>Laplace-Experiment</b>. Beispiele: fairer Würfel, faire Münze, Glücksrad mit gleich großen Feldern, Ziehen aus einer gut gemischten Urne.</p>' +
      '<div class="merk"><b>Merke:</b> Bei einem Laplace-Experiment gilt:<br><span class="big-math">P(E) = <span class="frac"><span>Anzahl der günstigen Ergebnisse</span><span>Anzahl aller möglichen Ergebnisse</span></span></span></div>' +
      '<p>Beispiel Urne: 3 rote und 5 blaue Kugeln. P(rot) = ' + frac(3, 8) + ' = 0,375 = 37,5 %.</p>' + urn([['rot', 3], ['blau', 5]]) +
      '<h3>3. Die Wahrscheinlichkeitsskala</h3><p>Jede Wahrscheinlichkeit liegt zwischen 0 und 1. <b>P = 0</b>: unmöglich (eine 7 würfeln). <b>P = 1</b>: sicher (eine Zahl von 1 bis 6 würfeln). Für das <b>Gegenereignis</b> gilt: P(keine 6) = 1 − ' + frac(1, 6) + ' = ' + frac(5, 6) + '.</p>' +
      '<h3>4. Relative Häufigkeit und Wahrscheinlichkeit</h3><p>Wirfst du einen Würfel 600-mal, erwartest du etwa ' + frac(1, 6) + ' · 600 = 100 Sechsen. Genau 100 werden es selten, aber bei vielen Würfen liegt die relative Häufigkeit nahe bei der Wahrscheinlichkeit.</p>' +
      '<div class="merk"><b>Merke:</b> <b>Erwartete Anzahl = P · Anzahl der Versuche</b><br>Bei Experimenten, die kein Laplace-Experiment sind (Reißzwecke, Kronkorken), schätzt man die Wahrscheinlichkeit mit der <b>relativen Häufigkeit</b> aus vielen Versuchen.</div>',
    entdecken: {
      html: '<p>Lass den Computer würfeln oder eine Münze werfen. Beobachte die relativen Häufigkeiten. Die gestrichelte Linie zeigt die Wahrscheinlichkeit.</p><div class="ctl"><label>Experiment <select id="e_x"><option value="w">Würfel</option><option value="m">Münze</option></select></label><button class="btn" id="e_10" type="button">10-mal</button><button class="btn" id="e_100" type="button">100-mal</button><button class="btn ghost" id="e_0" type="button">Neu starten</button></div><div id="e_ch"></div><p id="e_info"></p>',
      init: function (root, done) {
        var n = 0, cnt = [], sel = root.querySelector('#e_x');
        function labels() { return sel.value === 'w' ? ['1', '2', '3', '4', '5', '6'] : ['Kopf', 'Zahl']; }
        function reset() { cnt = labels().map(function () { return 0; }); }
        function draw() {
          var L = labels(), tot = sum(cnt), p = 1 / L.length, W = 380, H = 230, l = 44, b = 34, t = 14;
          function Y(v) { return f1(H - b - v * (H - t - b) / 0.6); }
          var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:440px" role="img" aria-label="Relative Häufigkeiten">';
          for (var v = 0; v <= 0.6 + 1e-9; v += 0.1) s += '<line x1="' + l + '" y1="' + Y(v) + '" x2="' + (W - 10) + '" y2="' + Y(v) + '" stroke="' + C.grid + '"/><text x="' + (l - 5) + '" y="' + (Y(v) + 4) + '" font-size="11" text-anchor="end" fill="' + C.mute + '">' + Math.round(v * 100) + ' %</text>';
          var slot = (W - l - 10) / L.length, bw = Math.min(40, slot * 0.6);
          L.forEach(function (x, i) { var rv = tot ? Math.min(cnt[i] / tot, 0.6) : 0, xx = l + slot * i + (slot - bw) / 2; s += '<rect x="' + f1(xx) + '" y="' + Y(rv) + '" width="' + f1(bw) + '" height="' + f1(Y(0) - Y(rv)) + '" fill="' + C.hl + '"/><text x="' + f1(xx + bw / 2) + '" y="' + (H - b + 16) + '" font-size="12" text-anchor="middle">' + x + '</text>' + (tot ? '<text x="' + f1(xx + bw / 2) + '" y="' + (Y(rv) - 4) + '" font-size="10" text-anchor="middle" fill="' + C.txt + '">' + fmt(f1(cnt[i] / tot * 100)) + ' %</text>' : ''); });
          s += '<line x1="' + l + '" y1="' + Y(p) + '" x2="' + (W - 10) + '" y2="' + Y(p) + '" stroke="' + C.acc + '" stroke-width="2" stroke-dasharray="6 4"/><line x1="' + l + '" y1="' + Y(0) + '" x2="' + (W - 10) + '" y2="' + Y(0) + '" stroke="' + C.txt + '" stroke-width="1.5"/>';
          root.querySelector('#e_ch').innerHTML = s + '</svg>';
          root.querySelector('#e_info').innerHTML = '<b>' + tot + ' Versuche.</b> Wahrscheinlichkeit für jedes Ergebnis: ' + frac(1, L.length) + ' ≈ ' + fmt(f1(p * 100)) + ' %.' + (tot ? ' Absolute Häufigkeiten: ' + L.map(function (x, i) { return x + ': ' + cnt[i]; }).join(', ') + '.' : '');
        }
        function roll(k) { for (var i = 0; i < k; i++) cnt[Math.floor(Math.random() * cnt.length)]++; }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Bei wenigen Versuchen schwanken die relativen Häufigkeiten stark. Je mehr Versuche, desto näher liegen sie an der Wahrscheinlichkeit.'); }
        sel.addEventListener('change', function () { reset(); ch(); });
        root.querySelector('#e_10').addEventListener('click', function () { roll(10); ch(); });
        root.querySelector('#e_100').addEventListener('click', function () { roll(100); ch(); });
        root.querySelector('#e_0').addEventListener('click', function () { reset(); ch(); });
        reset(); draw();
      }
    },
    beispiel: { title: 'Glücksrad auf dem Schulfest', q: 'Ein Glücksrad hat 12 gleich große Felder: 2 Hauptgewinne, 4 Trostpreise, der Rest Nieten. a) Wie groß ist P(Niete)? b) Das Rad wird am Schulfest 240-mal gedreht. Wie viele Trostpreise braucht man etwa?',
      steps: ['Laplace-Experiment: Alle 12 Felder sind gleich wahrscheinlich.', 'Nieten: 12 − 2 − 4 = 6 Felder. P(Niete) = ' + frac(6, 12) + ' = ' + frac(1, 2) + ' = 50 %.', 'P(Trostpreis) = ' + frac(4, 12) + ' = ' + frac(1, 3) + '.', 'Erwartet: ' + frac(1, 3) + ' · 240 = 80 Trostpreise.', 'Kontrolle: P(Haupt) + P(Trost) + P(Niete) = ' + frac(2, 12) + ' + ' + frac(4, 12) + ' + ' + frac(6, 12) + ' = 1. Man sollte etwas mehr als 80 Trostpreise bereithalten, weil das Ergebnis schwankt.'] },
    tasks: { gen: gen, plan: { G: ['skala:1', 'wuerfel:1', 'urne:1', 'rad:1'], S: ['wuerfel:2', 'urne:2', 'laplace:2', 'gegen:2', 'erwartung:2'], E: ['urne:2', 'rad:2', 'gegen:2', 'erwartung:2', 'relH:2', 'vergleich:3'] },
      extra: 'ergaenzen', test: ['wuerfel:2', 'urne:2', 'rad:2', 'laplace:2', 'gegen:2', 'erwartung:2'] },
    lerncheck: ['Ich erkenne Laplace-Experimente.', 'Ich berechne Wahrscheinlichkeiten als Bruch und in Prozent.', 'Ich nutze das Gegenereignis und berechne erwartete Häufigkeiten.', 'Ich vergleiche relative Häufigkeiten mit Wahrscheinlichkeiten.']
  };
})();
