/* Modul 009 (Klasse 7) · Gleichungen verstehen */
var MODULE = (function () {
  var T = M.tpretty;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function show(s) { return '<span class="big-math">' + T(s) + '</span>'; }
  function side(a, b) { return T(M.poly([[a, 'x'], [b, '']])); }
  function eq(a, b, c, d) { return side(a, b) + ' = ' + side(c || 0, d); }
  /* Waage: L, R = { x: Anzahl Dosen, w: [Gewichte] }, tilt: -1 links schwerer, 0 Gleichgewicht, 1 rechts schwerer */
  function items(S, cx, baseY) {
    var list = [], g = '';
    for (var i = 0; i < S.x; i++) list.push({ w: 26, t: 'x', box: true });
    (S.w || []).forEach(function (v) { list.push({ w: 16 + 9 * String(v).length, t: String(v), box: false }); });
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
  function waage(L, R, tilt, note) {
    var P = 222, py = 42, h = 125, d = (tilt || 0) * 7 * Math.PI / 180;
    var lx = P - h * Math.cos(d), ly = py - h * Math.sin(d), rx = P + h * Math.cos(d), ry = py + h * Math.sin(d);
    var g = '<svg class="viz" viewBox="0 0 444 ' + (note ? 196 : 178) + '" role="img" aria-label="Balkenwaage" style="max-width:440px">' +
      '<polygon points="' + P + ',' + py + ' ' + (P - 22) + ',170 ' + (P + 22) + ',170" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2"/><line x1="' + (P - 60) + '" y1="172" x2="' + (P + 60) + '" y2="172" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="' + lx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="' + LINE + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + P + '" cy="' + py + '" r="6" fill="' + ACC + '"/>';
    [[lx, ly, L], [rx, ry, R]].forEach(function (s) {
      var px = s[0], pan = s[1] + 95;
      g += '<line x1="' + px.toFixed(1) + '" y1="' + s[1].toFixed(1) + '" x2="' + (px - 90).toFixed(1) + '" y2="' + pan.toFixed(1) + '" stroke="' + LINE + '" stroke-width="1.2"/><line x1="' + px.toFixed(1) + '" y1="' + s[1].toFixed(1) + '" x2="' + (px + 90).toFixed(1) + '" y2="' + pan.toFixed(1) + '" stroke="' + LINE + '" stroke-width="1.2"/>' +
        '<path d="M' + (px - 95).toFixed(1) + ' ' + pan.toFixed(1) + ' h190 l-12 9 h-166 z" fill="' + LINE + '"/>' + items(s[2], px, pan);
    });
    if (note) g += '<text x="222" y="192" font-size="12" text-anchor="middle" fill="#5a5670">' + note + '</text>';
    return g + '</svg>';
  }
  function weights(n) { /* Gewicht n als ein oder zwei Steine */
    if (n <= 12 || Math.random() < 0.5) return [n];
    var a = M.rnd(3, n - 3); return [a, n - a];
  }
  var gen = {
    waageGl: function (lvl) {
      var a = M.rnd(2, 4), x = M.rnd(2, 9), b = M.rnd(2, 12), c = a * x + b;
      var right = eq(a, b, 0, c), opts = [[right, true], [eq(a, 0, 0, b + c), false], [eq(1, b, 0, c), false], [eq(a + b, 0, 0, c), false]];
      opts = M.shuffle(opts);
      return { skill: 'Gleichung an der Waage ablesen', level: 1, q: 'Die Waage ist im Gleichgewicht. Alle Dosen sind gleich schwer, eine Dose wiegt x kg. Die Zahlen auf den Gewichten sind kg. Welche Gleichung passt?' + waage({ x: a, w: [b] }, { x: 0, w: [c] }, 0),
        inputs: [{ kind: 'mc', label: 'Passende Gleichung', options: opts.map(function (o) { return o[0]; }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Links liegen ' + a + ' Dosen und ein Gewicht. Rechts liegt nur ein Gewicht.', a + ' Dosen wiegen zusammen ' + a + 'x. Dazu kommt das Gewicht ' + b + '.', 'Linke Seite = rechte Seite: ' + right + '.'],
        solution: 'Links: ' + side(a, b) + ', rechts: ' + c + '. Gleichgewicht bedeutet: <b>' + right + '</b>. (Eine Dose wiegt übrigens ' + x + ' kg.)',
        verify: function () { return a * x + b === c ? true : 'Waage'; } };
    },
    istLoesung: function (lvl) {
      var a = M.rnd(2, 6), x = M.rnd(1, 10), b = M.nz(-9, 15), c = a * x + b, yes = Math.random() < 0.5, k = yes ? x : x + M.pick([-2, -1, 1, 2]);
      if (k < 0) k = x + 1;
      var val = a * k + b;
      return { skill: 'Lösung durch Einsetzen prüfen', level: 1, q: 'Ist x = ' + k + ' eine Lösung der Gleichung ' + show(eq(a, b, 0, c)) + '?',
        inputs: [{ kind: 'mc', label: 'Antwort', options: ['Ja, x = ' + k + ' ist eine Lösung.', 'Nein, x = ' + k + ' ist keine Lösung.'], answer: yes ? 0 : 1 }],
        hints: ['Setze ' + k + ' für x ein und rechne die linke Seite aus.', T(a + ' · ' + k + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + val) + '.', 'Vergleiche mit der rechten Seite ' + T(String(c)) + '. Sind beide Seiten gleich?'],
        solution: 'Probe: ' + T(a + ' · ' + k + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + val) + '. ' + (yes ? 'Das ist gleich ' + T(String(c)) + '. Also ist x = ' + k + ' eine Lösung.' : T(val + ' ≠ ' + c) + '. Also ist x = ' + k + ' keine Lösung.'),
        verify: function () { return (a * k + b === c) === yes ? true : 'Probe'; } };
    },
    luecke: function (lvl) {
      var t = M.rnd(0, 3), x, shown, inv, a;
      if (t === 0) { a = M.rnd(3, 20); x = M.rnd(2, 30); shown = 'x + ' + a + ' = ' + (x + a); inv = (x + a) + ' − ' + a; }
      else if (t === 1) { a = M.rnd(3, 20); x = M.rnd(a + 1, 40); shown = 'x − ' + a + ' = ' + (x - a); inv = (x - a) + ' + ' + a; }
      else if (t === 2) { a = M.rnd(2, 9); x = M.rnd(2, 12); shown = a + ' · x = ' + a * x; inv = a * x + ' : ' + a; }
      else { a = M.rnd(2, 9); x = a * M.rnd(2, 10); shown = 'x : ' + a + ' = ' + x / a; inv = x / a + ' · ' + a; }
      var res = [x + a, x - a, a * x, x / a][t];
      return { skill: 'Einfache Gleichungen durch Umkehren lösen', level: 1, q: 'Welche Zahl musst du für x einsetzen? ' + show(shown), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Frage dich: Welche Zahl ergibt ' + ['plus ' + a, 'minus ' + a, 'mal ' + a, 'geteilt durch ' + a][t] + ' das Ergebnis ' + res + '?', 'Rechne rückwärts mit der Umkehraufgabe: ' + T(inv) + '.', 'Mache die Probe: Setze deine Zahl in die Gleichung ein.'],
        solution: 'Umkehraufgabe: ' + T(inv) + ' = ' + x + '. Probe: ' + T(shown.replace('x', String(x))) + ' stimmt. Also x = <b>' + x + '</b>.',
        verify: function () { return [x + a, x - a, a * x, x / a][t] === res ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); var wrong = [res + a, res - a, res * a, res / a][t]; if (y !== null && Math.abs(y - wrong) < 1e-9) return 'Du hast mit derselben Rechenart weitergerechnet. Rückwärts brauchst du die <b>Umkehrung</b>: ' + T(inv) + '.'; return null; } };
    },
    probieren: function (lvl) {
      var a = M.rnd(2, lvl >= 2 ? 7 : 5), x = M.rnd(1, 10), b = lvl >= 2 ? M.nz(-10, 15) : M.rnd(1, 12), c = a * x + b;
      var tries = [1, 5, 10].map(function (k) { return 'x = ' + k + ': ' + T(a + ' · ' + k + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + (a * k + b)); });
      return { skill: 'Gleichung durch Probieren lösen', level: lvl, q: 'Die Lösung ist eine natürliche Zahl von 1 bis 10. Finde sie durch geschicktes Probieren. ' + show(eq(a, b, 0, c)), inputs: [{ kind: 'num', label: 'x =', answer: x }],
        hints: ['Setze zuerst x = 5 ein. Ist das Ergebnis zu groß oder zu klein?', tries.join('<br>'), 'Die gesuchte Zahl liegt zwischen den Werten, bei denen das Ergebnis zu klein und zu groß ist. Gesucht ist ' + T(String(c)) + '.'],
        solution: 'Probe mit x = ' + x + ': ' + T(a + ' · ' + x + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + c) + '. Die Lösung ist x = <b>' + x + '</b>.',
        verify: function () { var n = 0; for (var k = 1; k <= 10; k++) if (a * k + b === c) n++; return n === 1 ? true : 'nicht eindeutig'; } };
    },
    waageLoesen: function (lvl) {
      var a = M.rnd(2, lvl >= 3 ? 5 : 4), x = M.rnd(2, 9), b = M.rnd(2, 12), c = a * x + b;
      return { skill: 'Gewicht an der Waage bestimmen', level: lvl, q: 'Die Waage ist im Gleichgewicht. Wie schwer ist eine Dose? (Gewichte in kg)' + waage({ x: a, w: [b] }, { x: 0, w: weights(c) }, 0), inputs: [{ kind: 'num', label: 'Eine Dose wiegt', answer: x, unit: 'kg' }],
        hints: ['Die Gleichung lautet ' + eq(a, b, 0, c) + '.', 'Nimm auf beiden Seiten ' + b + ' kg weg. Dann liegen links nur noch ' + a + ' Dosen und rechts ' + (c - b) + ' kg.', a + ' Dosen wiegen ' + (c - b) + ' kg. Eine Dose wiegt ' + (c - b) + ' kg : ' + a + '.'],
        solution: eq(a, b, 0, c) + '. Auf beiden Seiten ' + b + ' kg wegnehmen: ' + eq(a, 0, 0, c - b) + '. Durch ' + a + ' teilen: x = <b>' + x + ' kg</b>.<br>Probe: ' + a + ' · ' + x + ' + ' + b + ' = ' + c + '.',
        verify: function () { return a * x + b === c ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - c / a) < 1e-9) return 'Du hast das Gewicht ' + b + ' kg auf der linken Seite vergessen. Nimm es zuerst auf beiden Seiten weg.'; if (y === c - b) return 'So viel wiegen alle ' + a + ' Dosen zusammen. Gefragt ist eine Dose.'; return null; } };
    },
    auswahl: function (lvl) {
      var a, c, b, d, x;
      do { a = M.rnd(2, 6); c = M.rnd(1, 5); x = M.rnd(1, 9); b = M.nz(-8, 10); d = (a - c) * x + b; } while (a === c || d === 0 || Math.abs(d) > 40);
      var cand = M.shuffle([x, x + 1, x + 2, x - 1 > 0 ? x - 1 : x + 3]);
      return { skill: 'Lösung auswählen', level: lvl, q: 'Welche Zahl ist die Lösung der Gleichung ' + show(eq(a, b, c, d)) + '?',
        inputs: [{ kind: 'mc', label: 'Lösung', options: cand.map(function (k) { return 'x = ' + k; }), answer: cand.indexOf(x) }],
        hints: ['Setze jede Zahl links <b>und</b> rechts ein.', 'Für eine Lösung müssen beide Seiten denselben Wert haben.', 'Zum Beispiel x = ' + cand[0] + ': links ' + (a * cand[0] + b) + ', rechts ' + (c * cand[0] + d) + '.'],
        solution: 'Für x = ' + x + ': links ' + T(a + ' · ' + x + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + (a * x + b)) + ', rechts ' + T((c === 1 ? '' : c + ' · ') + x + (d < 0 ? ' − ' + (-d) : ' + ' + d) + ' = ' + (c * x + d)) + '. Beide Seiten sind gleich. Die Lösung ist <b>x = ' + x + '</b>.',
        verify: function () { return cand.filter(function (k) { return a * k + b === c * k + d; }).length === 1 ? true : 'nicht eindeutig'; } };
    },
    probe: function (lvl) {
      var a, c, b, d, x, k, yes = Math.random() < 0.5;
      do { a = M.rnd(3, 7); c = M.rnd(1, a - 1); x = M.rnd(2, 9); b = M.nz(-9, 9); d = (a - c) * x + b; } while (d === 0);
      k = yes ? x : x + M.pick([-1, 1, 2]);
      var L = a * k + b, R = c * k + d;
      return { skill: 'Probe mit beiden Seiten', level: 3, q: 'Tim behauptet: „x = ' + k + ' ist die Lösung von ' + eq(a, b, c, d) + '.“ Mache die Probe.<br>a) Wert der linken Seite für x = ' + k + '<br>b) Wert der rechten Seite für x = ' + k + '<br>c) Hat Tim recht?',
        inputs: [{ kind: 'num', label: 'a) links', answer: L }, { kind: 'num', label: 'b) rechts', answer: R }, { kind: 'mc', label: 'c) Tim hat …', options: ['recht.', 'nicht recht.'], answer: yes ? 0 : 1 }],
        hints: ['Setze x = ' + k + ' auf <b>beiden</b> Seiten ein.', 'Links: ' + T(a + ' · ' + k + (b < 0 ? ' − ' + (-b) : ' + ' + b)) + '. Rechts: ' + T((c === 1 ? '' : c + ' · ') + k + (d < 0 ? ' − ' + (-d) : ' + ' + d)) + '.', 'Nur wenn beide Werte gleich sind, ist ' + k + ' eine Lösung.'],
        solution: 'Links: ' + T(a + ' · ' + k + (b < 0 ? ' − ' + (-b) : ' + ' + b) + ' = ' + L) + '. Rechts: ' + T((c === 1 ? '' : c + ' · ') + k + (d < 0 ? ' − ' + (-d) : ' + ' + d) + ' = ' + R) + '. ' + (yes ? 'Beide Seiten sind gleich, Tim hat recht.' : T(L + ' ≠ ' + R) + ', Tim hat nicht recht. Die Lösung ist x = ' + x + '.'),
        verify: function () { return (L === R) === yes && a * x + b === c * x + d ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && y === a + k + b) return 'Bei ' + a + 'x wird ' + a + ' mit x multipliziert, nicht addiert.'; return null; } };
    },
    waageZwei: function (lvl) {
      var a, c, x, b, d;
      do { a = M.rnd(3, 5); c = M.rnd(1, a - 1); x = M.rnd(2, 8); b = M.rnd(1, 9); d = (a - c) * x + b; } while (d > 30);
      return { skill: 'Dosen auf beiden Seiten', level: 3, q: 'Die Waage ist im Gleichgewicht. Auf beiden Seiten liegen Dosen. Wie schwer ist eine Dose? (Gewichte in kg)' + waage({ x: a, w: [b] }, { x: c, w: [d] }, 0),
        inputs: [{ kind: 'num', label: 'Eine Dose wiegt', answer: x, unit: 'kg' }],
        hints: ['Die Gleichung lautet ' + eq(a, b, c, d) + '.', 'Nimm auf beiden Seiten ' + c + (c === 1 ? ' Dose' : ' Dosen') + ' weg: ' + eq(a - c, b, 0, d) + '.', 'Nimm dann auf beiden Seiten ' + b + ' kg weg und teile durch ' + (a - c) + '.'],
        solution: eq(a, b, c, d) + '<br>' + c + (c === 1 ? ' Dose' : ' Dosen') + ' auf jeder Seite wegnehmen: ' + eq(a - c, b, 0, d) + '<br>' + b + ' kg wegnehmen: ' + eq(a - c, 0, 0, d - b) + '<br>x = <b>' + x + ' kg</b>. Probe: links ' + (a * x + b) + ' kg, rechts ' + (c * x + d) + ' kg.',
        verify: function () { return a * x + b === c * x + d ? true : 'Probe'; },
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && Math.abs(y - (d - b) / a) < 1e-9) return 'Denk an die Dosen auf der rechten Seite. Nimm sie zuerst auf beiden Seiten weg.'; return null; } };
    },
    zweiSorten: function () {
      var w = 5 * M.rnd(2, 12), k = M.rnd(2, 3), extra = M.rnd(1, 3), K = k * w, total = K + extra * w;
      return { skill: 'Zwei Waagen kombinieren', level: 3, q: 'Es gibt Würfel und Kugeln. Alle Würfel sind gleich schwer, alle Kugeln auch.<br><b>Waage 1:</b> ' + k + ' Würfel wiegen so viel wie 1 Kugel.<br><b>Waage 2:</b> 1 Kugel und ' + extra + (extra === 1 ? ' Würfel wiegen' : ' Würfel wiegen') + ' zusammen ' + total + ' g.<br>Wie schwer ist ein Würfel? Wie schwer ist eine Kugel?',
        inputs: [{ kind: 'num', label: 'Ein Würfel wiegt', answer: w, unit: 'g' }, { kind: 'num', label: 'Eine Kugel wiegt', answer: K, unit: 'g' }],
        hints: ['Nutze Waage 1: Ersetze auf Waage 2 die Kugel durch ' + k + ' Würfel.', 'Dann liegen auf Waage 2 nur Würfel: ' + k + ' + ' + extra + ' = ' + (k + extra) + ' Würfel wiegen ' + total + ' g. Gleichung: ' + (k + extra) + 'x = ' + total + '.', 'Ein Würfel: ' + total + ' g : ' + (k + extra) + '. Eine Kugel wiegt so viel wie ' + k + ' Würfel.'],
        solution: 'Kugel durch ' + k + ' Würfel ersetzen: ' + (k + extra) + ' Würfel wiegen ' + total + ' g, also wiegt ein Würfel ' + total + ' g : ' + (k + extra) + ' = <b>' + w + ' g</b>.<br>Eine Kugel wiegt ' + k + ' · ' + w + ' g = <b>' + K + ' g</b>.<br>Probe Waage 2: ' + K + ' g + ' + extra + ' · ' + w + ' g = ' + total + ' g.',
        verify: function () { return k * w === K && K + extra * w === total ? true : 'Probe'; } };
    }
  };

  return {
    id: '009', title: 'Gleichungen verstehen', bereich: 'Gleichungen', minutes: '45 bis 60',
    vorkenntnisse: 'Terme aufstellen und Werte einsetzen (Module 006 und 007)',
    lead: 'Was hat eine Gleichung mit einer Balkenwaage zu tun? Du lernst, was eine Lösung ist, und findest sie durch Probieren und Einsetzen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/K8CNFqlxeM0', title: 'Einfache Gleichungen umstellen / lösen', ch: 'Mathe - simpleclub' }, html: '<p>Auf einer Balkenwaage liegen links 3 gleich schwere Dosen und ein Gewicht von 2 kg. Rechts liegt ein Gewicht von 14 kg. Die Waage ist genau im Gleichgewicht.</p>' + waage({ x: 3, w: [2] }, { x: 0, w: [14] }, 0) + '<p class="note">Wie schwer ist eine Dose? Wie kannst du deine Vermutung überprüfen?</p><p>In diesem Modul schreibst du solche Situationen als <b>Gleichung</b> und findest heraus, welche Zahl die Gleichung erfüllt.</p>' },
    ziele: ['Ich erkläre, was eine Gleichung ist, mit dem Bild der Waage.', 'Ich schreibe zu einer Waage die passende Gleichung.', 'Ich prüfe durch Einsetzen, ob eine Zahl eine Lösung ist (Probe).', 'Ich löse einfache Gleichungen durch Probieren oder Rückwärtsrechnen.', 'Ich bestimme das Gewicht einer Dose an der Waage.'],
    fachwoerter: [['Gleichung', 'Zwei Terme, die durch ein Gleichheitszeichen verbunden sind, zum Beispiel 3x + 2 = 14.'], ['Lösung', 'Eine Zahl, die beim Einsetzen für x eine wahre Aussage ergibt. Beide Seiten haben dann denselben Wert.'], ['Probe', 'Du setzt die gefundene Zahl ein und prüfst, ob linke und rechte Seite gleich sind.'], ['Umkehraufgabe', 'Die Rechnung rückwärts, zum Beispiel minus statt plus oder geteilt statt mal.']],
    diagnose: [
      { q: 'Welchen Wert hat 4x − 3 für x = 5?', options: ['17', '23', '6', 'Weiß ich noch nicht'], answer: 0, why: '4 · 5 − 3 = 20 − 3 = 17.', review: 'Werte von Termen berechnen (Modul 006)' },
      { q: 'Welche Umkehraufgabe gehört zu 7 · 6 = 42?', options: ['42 : 6 = 7', '42 − 6 = 36', '42 · 6 = 252', 'Weiß ich noch nicht'], answer: 0, why: 'Die Umkehrung von mal ist geteilt: 42 : 6 = 7.', review: 'Umkehraufgaben der Grundrechenarten' },
      { q: 'Welcher Term beschreibt „das Doppelte einer Zahl x, vermehrt um 5“?', options: ['2x + 5', '2(x + 5)', '5x + 2', 'Weiß ich noch nicht'], answer: 0, why: 'Das Doppelte von x ist 2x, dann kommt 5 dazu.', review: 'Terme aufstellen (Modul 007)' },
      { q: 'Was ergibt 3 · (−2) + 10?', options: ['4', '−16', '16', 'Weiß ich noch nicht'], answer: 0, why: '3 · (−2) = −6 und −6 + 10 = 4.', review: 'Rechnen mit rationalen Zahlen (Modul 004)' }],
    erklaerung:
      '<h3>1. Die Gleichung als Waage</h3><p>Eine Gleichung ist wie eine Waage im Gleichgewicht. Links und rechts vom Gleichheitszeichen steht gleich viel.</p>' + waage({ x: 3, w: [2] }, { x: 0, w: [14] }, 0, 'Waage im Gleichgewicht: 3x + 2 = 14') +
      '<p>Jede Dose wiegt x kg. Links liegen 3x + 2 kg, rechts 14 kg. Die Gleichung heißt <b>3x + 2 = 14</b>.</p>' +
      '<div class="merk"><b>Merke:</b> Eine Zahl ist eine <b>Lösung</b> der Gleichung, wenn beim Einsetzen beide Seiten denselben Wert haben. Diese Kontrolle heißt <b>Probe</b>.<br><span class="big-math">x = 4: &nbsp;3 · 4 + 2 = 14 ✓</span><br>x = 5 ist keine Lösung, denn 3 · 5 + 2 = 17 und 17 ≠ 14.</div>' +
      '<h3>2. Lösen durch Probieren</h3><p>Setze nacheinander Zahlen ein. Ist das Ergebnis zu klein, nimm eine größere Zahl. Ist es zu groß, nimm eine kleinere.</p><table class="tab"><tr><th>x</th><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>3x + 2</th><td>8</td><td>11</td><td><b>14</b></td><td>17</td></tr></table>' +
      '<h3>3. Lösen durch Rückwärtsrechnen</h3><p>Bei einfachen Gleichungen hilft die Umkehraufgabe: Bei <b>x + 7 = 15</b> rechnest du 15 − 7 = 8. Bei <b>4 · x = 28</b> rechnest du 28 : 4 = 7.</p><p>An der Waage kannst du auch auf <b>beiden Seiten</b> dasselbe wegnehmen. Dann bleibt sie im Gleichgewicht. Nimmst du von 3x + 2 = 14 auf beiden Seiten 2 kg weg, bleibt 3x = 12. Also wiegt eine Dose 4 kg.</p>' +
      '<p class="note"><b>Tipp:</b> Mache nach dem Lösen immer die Probe. So weißt du sicher, ob deine Zahl stimmt.</p>',
    entdecken: {
      html: '<p>Schiebe den Regler und probiere verschiedene Werte für x aus. Wann ist die Waage im Gleichgewicht?</p><p class="big-math" id="e_eq"></p><div class="ctl"><label>x = <b id="e_xv"></b> <input type="range" id="e_x" min="0" max="10" step="1" value="0"></label><button type="button" class="btn ghost" id="e_new">Neue Gleichung</button></div><div id="e_w"></div><p id="e_txt"></p>',
      init: function (root, done) {
        var a, b, s, c, n = 0, X = root.querySelector('#e_x');
        function fresh() { a = M.rnd(2, 4); s = M.rnd(2, 8); b = M.rnd(1, 9); c = a * s + b; X.value = 0; }
        function draw() {
          var x = +X.value, L = a * x + b, tilt = L > c ? -1 : L < c ? 1 : 0;
          root.querySelector('#e_eq').innerHTML = 'Gleichung: ' + eq(a, b, 0, c);
          root.querySelector('#e_xv').textContent = x;
          root.querySelector('#e_w').innerHTML = waage({ x: a, w: [b] }, { x: 0, w: [c] }, tilt);
          root.querySelector('#e_txt').innerHTML = 'Links: ' + a + ' · ' + x + ' + ' + b + ' = <b>' + L + '</b>, rechts: <b>' + c + '</b>. ' + (tilt === 0 ? '<b>Gleichgewicht! x = ' + x + ' ist die Lösung.</b>' : tilt < 0 ? 'Links ist es zu schwer, x ist zu groß.' : 'Links ist es zu leicht, x ist zu klein.');
        }
        function step() { draw(); n++; if (n >= 3) done('Gut probiert: Nur für eine einzige Zahl ist die Waage im Gleichgewicht. Diese Zahl ist die Lösung der Gleichung.'); }
        X.addEventListener('input', step);
        root.querySelector('#e_new').addEventListener('click', function () { fresh(); step(); });
        fresh(); draw();
      }
    },
    beispiel: { title: 'Waage und Probe', q: 'Auf einer Waage liegen links 4 gleich schwere Dosen und 3 kg, rechts 23 kg. Die Waage ist im Gleichgewicht. Wie schwer ist eine Dose?',
      steps: ['Gleichung aufstellen: Eine Dose wiegt x kg. Links 4x + 3, rechts 23. Also <b>4x + 3 = 23</b>.', 'Auf beiden Seiten 3 kg wegnehmen. Die Waage bleibt im Gleichgewicht: 4x = 20.', '4 Dosen wiegen 20 kg. Eine Dose wiegt 20 kg : 4 = 5 kg. Also <b>x = 5</b>.', 'Probe: 4 · 5 + 3 = 20 + 3 = 23. Linke und rechte Seite sind gleich.', 'Antwort: Eine Dose wiegt 5 kg.'] },
    tasks: { gen: gen, plan: { G: ['waageGl:1', 'istLoesung:1', 'luecke:1', 'waageLoesen:1'], S: ['waageGl:1', 'istLoesung:1', 'luecke:1', 'probieren:2', 'waageLoesen:2'], E: ['istLoesung:2', 'probieren:2', 'waageLoesen:3', 'auswahl:2', 'probe:3', 'waageZwei:3'] },
      extra: 'zweiSorten', test: ['waageGl:1', 'istLoesung:1', 'luecke:1', 'probieren:2', 'waageLoesen:2', 'auswahl:2'] },
    lerncheck: ['Ich kann erklären, was eine Gleichung mit einer Waage zu tun hat.', 'Ich prüfe mit einer Probe, ob eine Zahl eine Lösung ist.', 'Ich löse einfache Gleichungen durch Probieren oder Rückwärtsrechnen.', 'Ich bestimme an einer Waage das Gewicht einer Dose.']
  };
})();
