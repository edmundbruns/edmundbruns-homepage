/* Modul 006 (Klasse 7) · Terme verstehen */
var MODULE = (function () {
  var F = M.F, fh = M.fhtml, fn = M.fmtNum, T = M.tpretty;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#1d4ed8', SEC = '#0f766e';
  function r6(x) { return Math.round(x * 1e6) / 1e6; }
  function pz(x) { return x < 0 ? '(' + fn(x) + ')' : fn(x); }
  function lin(a, b) { return M.poly([[a, 'x'], [b, '']]); }               /* hübsch: 3x − 5 */
  function linS(a, b) { return a + '*x+(' + b + ')'; }                     /* für den Parser */
  function ev(str, env) { return M.evalTree(M.parseTerm(str), env); }
  function show(s) { return '<span class="big-math" style="white-space:nowrap">' + s + '</span>'; }
  /* Rechenweg a·x + b mit eingesetztem Wert */
  function linWay(a, b, x) {
    var p = a * x, r = p + b, first = (a === 1 ? '' : a === -1 ? '−' : fn(a) + ' · ') + pz(x);
    if (a === 1 || a === -1) return first + (b ? (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) : '') + ' = ' + fn(r);
    return first + (b ? (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) : '') + ' = ' + fn(p) + (b ? (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) + ' = ' + fn(r) : '');
  }
  function tab(xs, ys, head, vert) {
    var cell = ' style="padding:5px 7px"';
    if (vert) return '<table class="tab"><tr><th>x</th><th>' + (head || 'Wert') + '</th></tr>' + xs.map(function (x, i) { return '<tr><td>' + fn(x) + '</td><td>' + (ys[i] === null ? '?' : fn(ys[i])) + '</td></tr>'; }).join('') + '</table>';
    return '<div style="max-width:100%;overflow-x:auto"><table class="tab" style="font-size:.95em"><tr><th' + cell + '>x</th>' + xs.map(function (x) { return '<td' + cell + '>' + fn(x) + '</td>'; }).join('') + '</tr><tr><th style="padding:5px 7px;white-space:nowrap">' + (head || 'Wert') + '</th>' + ys.map(function (y) { return '<td' + cell + '>' + (y === null ? '?' : fn(y)) + '</td>'; }).join('') + '</tr></table></div>';
  }
  var gen = {
    einsetzen1: function () {
      var a = M.rnd(2, 9), b = M.nz(-9, 12), x = M.rnd(2, 9), r = a * x + b;
      return { skill: 'Zahlen in Terme einsetzen', level: 1, q: 'Berechne den Wert des Terms für x = ' + x + '. ' + show(lin(a, b)), inputs: [{ kind: 'num', answer: r, label: 'Wert' }],
        hints: [a + 'x bedeutet ' + a + ' · x. Zwischen Zahl und Variable steht ein unsichtbares Malzeichen.', 'Setze ' + x + ' für x ein: ' + a + ' · ' + x + (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) + '.', 'Punkt vor Strich: ' + a + ' · ' + x + ' = ' + a * x + '.'],
        solution: 'Für x = ' + x + ': ' + linWay(a, b, x) + '.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y === null) return null; if (y === a * 10 + x + b) return 'Achtung: ' + a + 'x heißt nicht „' + a + x + '“, sondern ' + a + ' · ' + x + '.'; if (y === a + x + b) return a + 'x bedeutet ' + a + ' <b>mal</b> x, nicht ' + a + ' plus x.'; return null; },
        verify: function () { return ev(linS(a, b), { x: x }) === r ? true : 'Wert falsch'; } };
    },
    einsetzen_neg: function (lvl) {
      if (lvl >= 3 && Math.random() < 0.6) {
        var c = M.nz(-5, 5), k = M.pick([1, 1, 2, 3]), x2 = -M.rnd(1, 5), r2 = k * x2 * x2 + c * x2;
        var s = (k === 1 ? '' : k) + 'x^2' + (c > 0 ? '+' : '') + c + 'x', way = (k === 1 ? '' : k + ' · ') + pz(x2) + '² ' + (c > 0 ? '+ ' + c : '− ' + Math.abs(c)) + ' · ' + pz(x2) + ' = ' + (k === 1 ? '' : k + ' · ') + (x2 * x2) + ' ' + (c * x2 >= 0 ? '+ ' + (c * x2) : '− ' + Math.abs(c * x2)) + ' = ' + fn(r2);
        return { skill: 'Terme mit x² auswerten', level: 3, q: 'Berechne den Wert des Terms für x = ' + fn(x2) + '. ' + show(T(s)), inputs: [{ kind: 'num', answer: r2, label: 'Wert' }],
          hints: ['Setze die negative Zahl immer <b>mit Klammer</b> ein: x² wird zu ' + pz(x2) + '².', pz(x2) + '² = ' + pz(x2) + ' · ' + pz(x2) + ' = ' + x2 * x2 + '. Das Quadrat einer negativen Zahl ist positiv.', 'Rechne dann ' + (c > 0 ? c : '(' + fn(c) + ')') + ' · ' + pz(x2) + ' = ' + fn(c * x2) + '.'],
          solution: 'Für x = ' + fn(x2) + ': ' + way + '.',
          mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && y === -k * x2 * x2 + c * x2 && y !== r2) return 'Ohne Klammer gerechnet? ' + pz(x2) + '² = ' + x2 * x2 + ' ist positiv.'; return null; },
          verify: function () { return ev(s, { x: x2 }) === r2 ? true : 'Wert falsch'; } };
      }
      var a = M.nz(-6, 7), b = M.nz(-12, 12), x = -M.rnd(1, 8); if (Math.abs(a) === 1) a = a * 3;
      var r = a * x + b;
      return { skill: 'Negative Zahlen einsetzen', level: 2, q: 'Berechne den Wert des Terms für x = ' + fn(x) + '. ' + show(lin(a, b)), inputs: [{ kind: 'num', answer: r, label: 'Wert' }],
        hints: ['Setze die negative Zahl mit Klammer ein: ' + fn(a) + ' · ' + pz(x) + (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) + '.', 'Vorzeichenregel: ' + pz(a) + ' · ' + pz(x) + ' = ' + fn(a * x) + '.', 'Rechne jetzt ' + fn(a * x) + (b > 0 ? ' + ' + b : ' − ' + Math.abs(b)) + '.'],
        solution: 'Für x = ' + fn(x) + ': ' + linWay(a, b, x) + '.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && y === -a * x + b && y !== r) return 'Prüfe das Vorzeichen beim Malnehmen: ' + pz(a) + ' · ' + pz(x) + ' = ' + fn(a * x) + '.'; return null; },
        verify: function () { return ev(linS(a, b), { x: x }) === r ? true : 'Wert falsch'; } };
    },
    zweivar: function () {
      var a = M.nz(-6, 8), b = M.nz(-6, 8), C = M.pick([
        ['2a + 3b', '2*a+3*b', function () { return '2 · ' + pz(a) + ' + 3 · ' + pz(b) + ' = ' + fn(2 * a) + ' + ' + pz(3 * b); }],
        ['a · b − 2a', 'a*b-2*a', function () { return pz(a) + ' · ' + pz(b) + ' − 2 · ' + pz(a) + ' = ' + fn(a * b) + ' − ' + pz(2 * a); }],
        ['2 · (a + b)', '2*(a+b)', function () { return '2 · (' + fn(a) + ' + ' + pz(b) + ') = 2 · ' + pz(a + b); }],
        ['4a − b', '4*a-b', function () { return '4 · ' + pz(a) + ' − ' + pz(b) + ' = ' + fn(4 * a) + ' − ' + pz(b); }],
        ['a² + b', 'a^2+b', function () { return pz(a) + '² + ' + pz(b) + ' = ' + (a * a) + ' + ' + pz(b); }]]);
      var r = ev(C[1], { a: a, b: b });
      return { skill: 'Terme mit zwei Variablen', level: 2, q: 'Berechne den Wert des Terms für a = ' + fn(a) + ' und b = ' + fn(b) + '. ' + show(T(C[0])), inputs: [{ kind: 'num', answer: r, label: 'Wert' }],
        hints: ['Ersetze jedes a durch ' + pz(a) + ' und jedes b durch ' + pz(b) + '.', 'Gleiche Variablen bekommen immer denselben Wert.', C[2]() + '.'],
        solution: C[2]() + ' = ' + fn(r) + '.',
        verify: function () { var s = C[0].replace(/(\d)([ab])/g, '$1*$2').replace(/²/g, '^2').replace(/·/g, '*').replace(/a/g, '(' + a + ')').replace(/b/g, '(' + b + ')').replace(/−/g, '-'); return Math.abs(Function('return ' + s.replace(/\^2/g, '**2'))() - r) < 1e-9 ? true : 'Wert falsch ' + s; } };
    },
    tabelle: function (lvl) {
      var a = M.nz(-4, 5), b = M.nz(-8, 8); if (Math.abs(a) === 1) a = 2;
      var xs = [-2, -1, 0, 1, 2, 3], hide = M.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3).sort(function (p, q) { return p - q; });
      if (!hide.some(function (i) { return xs[i] < 0; })) hide[0] = 0;
      hide = hide.filter(function (v, i, arr) { return arr.indexOf(v) === i; }).sort(function (p, q) { return p - q; });
      while (hide.length < 3) { var z = M.rnd(1, 5); if (hide.indexOf(z) < 0) hide.push(z); hide.sort(function (p, q) { return p - q; }); }
      var ys = xs.map(function (x, i) { return hide.indexOf(i) >= 0 ? null : a * x + b; });
      return { skill: 'Wertetabelle ausfüllen', level: 2, q: 'Vervollständige die Wertetabelle für den Term ' + show(lin(a, b)) + tab(xs, ys, lin(a, b)),
        inputs: hide.map(function (i) { return { kind: 'num', answer: a * xs[i] + b, label: 'x = ' + fn(xs[i]) }; }),
        hints: ['Setze jeden x-Wert einzeln in den Term ein.', 'Beispiel: ' + linWay(a, b, xs[hide[0]]) + '.', 'Kontrolle: Wird x um 1 größer, ändert sich der Wert immer um ' + fn(a) + '.'],
        solution: hide.map(function (i) { return 'x = ' + fn(xs[i]) + ': ' + linWay(a, b, xs[i]); }).join('<br>'),
        verify: function () { for (var i = 0; i < hide.length; i++) if (ev(linS(a, b), { x: xs[hide[i]] }) !== a * xs[hide[i]] + b) return 'Tabelle falsch'; return true; } };
    },
    term_tab: function (lvl) {
      var a = M.nz(-4, 5), b = M.nz(-6, 7), xs = lvl <= 1 ? [0, 1, 2, 3] : [-2, -1, 0, 1];
      if (Math.abs(a) === 1 && lvl <= 1) a = 3;
      var ys = xs.map(function (x) { return a * x + b; });
      var cands = [[b, a], [a + 1, b - 1], [a, -b], [-a, b], [a + b, 0], [a - 1, b + 1], [1, a + b]], seen = {}, opts = [];
      seen[a + '|' + b] = 1;
      cands.forEach(function (c) { var key = c[0] + '|' + c[1]; if (seen[key] || opts.length >= 3 || c[0] === 0) return; var fits = xs.every(function (x) { return c[0] * x + c[1] === a * x + b; }); if (fits) return; seen[key] = 1; opts.push(c); });
      var all = M.shuffle([[a, b]].concat(opts)), ans = all.findIndex(function (c) { return c[0] === a && c[1] === b; });
      return { skill: 'Term zur Tabelle finden', level: lvl <= 1 ? 1 : 2, q: 'Welcher Term passt zur Wertetabelle?' + tab(xs, ys), inputs: [{ kind: 'mc', label: 'Term', options: all.map(function (c) { return lin(c[0], c[1]); }), answer: ans }],
        hints: ['Setze die x-Werte der Tabelle in jeden Term ein und vergleiche.', 'Starte mit x = 0: Der Term muss dann ' + fn(b) + ' ergeben.', 'Prüfe noch x = 1: Dort muss ' + fn(a + b) + ' herauskommen.'],
        solution: 'Richtig ist ' + lin(a, b) + '. Probe: ' + xs.map(function (x) { return 'x = ' + fn(x) + ' ergibt ' + fn(a * x + b); }).join(', ') + '.',
        verify: function () { var ok = all.filter(function (c) { return xs.every(function (x) { return c[0] * x + c[1] === a * x + b; }); }).length; return ok === 1 ? true : 'mehrdeutig'; } };
    },
    sach: function () {
      var C = M.pick([
        { t: 'Ein Kinobesuch kostet 8 € pro Person. Für Popcorn bezahlt die Gruppe zusammen 6 €. Die Gesamtkosten in Euro beschreibt der Term', s: '8*n+6', p: '8 · n + 6', v: 'n', what: 'die Anzahl der Personen', vals: [3, 12], unit: '€', q: 'Wie viel kostet der Besuch für ' },
        { t: 'Eine Taxifahrt kostet 4 € Grundgebühr und 2 € pro Kilometer. Den Preis in Euro beschreibt der Term', s: '4+2*k', p: '4 + 2 · k', v: 'k', what: 'die gefahrenen Kilometer', vals: [3, 25], unit: '€', q: 'Was kostet eine Fahrt über ' },
        { t: 'Eine Kerze ist 24 cm hoch und brennt pro Stunde 2 cm ab. Die Höhe der Kerze in cm beschreibt der Term', s: '24-2*t', p: '24 − 2 · t', v: 't', what: 'die Brenndauer in Stunden', vals: [1, 11], unit: 'cm', q: 'Wie hoch ist die Kerze nach ' },
        { t: 'Ein Becken enthält 150 Liter Wasser. Pro Minute fließen 12 Liter dazu. Die Wassermenge in Litern beschreibt der Term', s: '150+12*m', p: '150 + 12 · m', v: 'm', what: 'die Zeit in Minuten', vals: [2, 20], unit: 'Liter', q: 'Wie viel Wasser ist im Becken nach ' },
        { t: 'Bei einer Wanderung im Gebirge sinkt die Temperatur pro 100 m Aufstieg um etwa 1 Grad. Im Tal sind es 6 °C. Die Temperatur in °C beschreibt der Term', s: '6-h', p: '6 − h', v: 'h', what: 'den Aufstieg in Hundert-Metern', vals: [2, 14], unit: '°C', q: 'Wie warm ist es ungefähr nach einem Aufstieg von ' }]);
      var val = M.rnd(C.vals[0], C.vals[1]), env = {}; env[C.v] = val; var r = ev(C.s, env);
      var tail = C.v === 'n' ? val + ' Personen?' : C.v === 'k' ? val + ' km?' : C.v === 't' ? val + ' Stunden?' : C.v === 'm' ? val + ' Minuten?' : (val * 100) + ' m?';
      var opts = ['Sie steht für ' + C.what + '.', 'Sie steht für das Ergebnis, also ' + (C.unit === '€' ? 'den Preis' : 'den gesuchten Wert') + '.', 'Sie ist immer gleich ' + C.vals[0] + '.'];
      return { skill: 'Terme im Sachzusammenhang', level: 2, q: C.t + ' ' + show(C.p) + '.<br>a) Wofür steht die Variable ' + C.v + '?<br>b) ' + C.q + tail,
        inputs: [{ kind: 'mc', label: 'a) Bedeutung von ' + C.v, options: opts, answer: 0 }, { kind: 'num', answer: r, label: 'b) Ergebnis', unit: C.unit }],
        hints: ['Die Variable ist ein Platzhalter für die Größe, die sich ändern kann.', 'Setze ' + C.v + ' = ' + val + ' in den Term ein.', C.p.replace(C.v, String(val)) + ' = ' + fn(r) + '.'],
        solution: 'a) ' + C.v + ' steht für ' + C.what + '. b) ' + C.p.replace(C.v, String(val)) + ' = ' + fn(r) + ' ' + C.unit + '.',
        verify: function () { return Function(C.v, 'return ' + C.s)(val) === r ? true : 'Wert falsch'; } };
    },
    wort: function () {
      var a = M.rnd(2, 6), b = M.rnd(2, 9);
      var S = [
        [a + ' · (x + ' + b + ')', 'Addiere ' + b + ' zu einer Zahl und multipliziere das Ergebnis mit ' + a + '.'],
        [a + 'x + ' + b, 'Multipliziere eine Zahl mit ' + a + ' und addiere dann ' + b + '.'],
        [a + 'x − ' + b, 'Multipliziere eine Zahl mit ' + a + ' und subtrahiere dann ' + b + '.'],
        [a + ' · (x − ' + b + ')', 'Subtrahiere ' + b + ' von einer Zahl und multipliziere das Ergebnis mit ' + a + '.'],
        ['x : ' + a + ' + ' + b, 'Teile eine Zahl durch ' + a + ' und addiere dann ' + b + '.']];
      var k = M.rnd(0, S.length - 1), opts = M.shuffle(S.map(function (s) { return s[1]; }).filter(function (s, i) { return i !== k; })).slice(0, 3).concat([S[k][1]]);
      opts = M.shuffle(opts);
      return { skill: 'Terme in Worten beschreiben', level: 1, q: 'Welcher Satz beschreibt den Term? ' + show(S[k][0]), inputs: [{ kind: 'mc', label: 'Beschreibung', options: opts, answer: opts.indexOf(S[k][1]) }],
        hints: ['Überlege, was zuerst gerechnet wird: Klammer vor Punkt vor Strich.', S[k][0].indexOf('(') >= 0 ? 'Hier steht eine Klammer. Was in der Klammer steht, wird zuerst gerechnet.' : 'Hier gibt es keine Klammer. Punktrechnung kommt zuerst.', 'Die letzte Rechnung ist ' + (S[k][0].indexOf('(') >= 0 ? 'das Malnehmen mit ' + a : (S[k][0].indexOf('−') >= 0 ? 'das Subtrahieren von ' + b : 'das Addieren von ' + b)) + '.'],
        solution: S[k][0] + ': ' + S[k][1] };
    },
    vergleich: function () {
      var a1 = M.nz(-4, 4), b1 = M.nz(-8, 8), a2 = M.nz(-4, 4), b2 = M.nz(-8, 8), x = M.nz(-4, 4);
      if (a1 === a2) a2 = a1 + 2 || 1;
      var v1 = a1 * x + b1, v2 = a2 * x + b2, ans = v1 > v2 ? 0 : v1 < v2 ? 1 : 2;
      var opts = ['T₁ hat den größeren Wert.', 'T₂ hat den größeren Wert.', 'Beide haben denselben Wert.'];
      return { skill: 'Termwerte vergleichen', level: 3, q: 'Vergleiche die Terme für x = ' + fn(x) + '.<br>' + show('T₁ = ' + lin(a1, b1) + ' &nbsp;&nbsp; T₂ = ' + lin(a2, b2)), inputs: [{ kind: 'mc', label: 'Ergebnis', options: opts, answer: ans }],
        hints: ['Berechne beide Terme einzeln für x = ' + fn(x) + '.', 'T₁: ' + linWay(a1, b1, x) + '.', 'T₂: ' + linWay(a2, b2, x) + '. Vergleiche, auch bei negativen Zahlen.'],
        solution: 'T₁: ' + linWay(a1, b1, x) + '. T₂: ' + linWay(a2, b2, x) + '. ' + opts[ans],
        verify: function () { var w1 = ev(linS(a1, b1), { x: x }), w2 = ev(linS(a2, b2), { x: x }); return (w1 > w2 ? 0 : w1 < w2 ? 1 : 2) === ans ? true : 'Vergleich falsch'; } };
    },
    minimum: function () {
      var h = M.rnd(1, 4), k = M.rnd(-4, 3), B = -2 * h, C = h * h + k;
      var s = 'x^2' + (B < 0 ? '' : '+') + B + 'x' + (C < 0 ? '' : '+') + C;
      var xs = [], ys = []; for (var x = -2; x <= 6; x++) { xs.push(x); ys.push(ev(s, { x: x })); }
      var mn = Math.min.apply(null, ys), at = xs[ys.indexOf(mn)];
      return { skill: 'Wertetabelle nutzen', level: 3, q: 'Untersuche den Term ' + show(T(s)) + ' für die ganzen Zahlen x von −2 bis 6.<br>a) Für welches x ist der Wert des Terms am kleinsten?<br>b) Wie groß ist dieser kleinste Wert?<br><small>Tipp: Lege eine Wertetabelle an.</small>',
        inputs: [{ kind: 'num', answer: at, label: 'a) x =' }, { kind: 'num', answer: mn, label: 'b) kleinster Wert' }],
        hints: ['Berechne den Term für x = −2, −1, 0, 1, … , 6 und trage die Werte in eine Tabelle ein.', 'Beispiel: Für x = 0 ergibt sich ' + fn(ev(s, { x: 0 })) + ', für x = 1 ergibt sich ' + fn(ev(s, { x: 1 })) + '.', 'Die Werte werden erst kleiner und dann wieder größer. Suche die Stelle, an der sie umkehren.'],
        solution: 'Wertetabelle:' + tab(xs, ys, T(s), true) + 'Der kleinste Wert ist ' + fn(mn) + ' bei x = ' + at + '.',
        verify: function () { var c = ys.filter(function (y) { return y === mn; }).length; return c === 1 && (at - h) * (at - h) + k === mn ? true : 'Minimum nicht eindeutig'; } };
    }
  };

  return {
    id: '006', title: 'Terme verstehen', bereich: 'Terme', minutes: '45 bis 60',
    vorkenntnisse: 'Rechnen mit rationalen Zahlen, Punkt vor Strich (Module 003 bis 005)',
    lead: 'Was bedeutet ein Buchstabe in einer Rechnung? Du lernst Variablen als Platzhalter kennen, setzt Zahlen in Terme ein und legst Wertetabellen an.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/pOMQNP5S8IE', title: 'Terme berechnen', ch: 'Lehrerschmidt' }, html: '<p>Die Klasse 7b plant einen Kinobesuch. Eine Karte kostet <b>8 €</b>, dazu kommen für die ganze Gruppe <b>6 €</b> für Popcorn. Wie viele mitkommen, steht noch nicht fest.</p><p class="note">Wie kann man die Kosten aufschreiben, ohne die Anzahl der Personen zu kennen? Was kostet es bei 10 Personen, was bei 25?</p><p>Mathematiker schreiben dafür einen <b>Term</b> mit einer <b>Variablen</b>: 8 · n + 6. Für n setzt du die Anzahl der Personen ein. In diesem Modul lernst du, wie solche Terme funktionieren.</p>' },
    ziele: ['Ich weiß, dass eine Variable ein Platzhalter für Zahlen ist.', 'Ich setze Zahlen in Terme ein und berechne ihren Wert, auch negative Zahlen.', 'Ich lege Wertetabellen zu Termen an.', 'Ich erkläre, was ein Term in einer Sachsituation bedeutet.', 'Ich beschreibe den Aufbau eines Terms in Worten.'],
    fachwoerter: [['Variable', 'Ein Buchstabe wie x, n oder a. Er ist ein Platzhalter für Zahlen.'], ['Term', 'Ein Rechenausdruck aus Zahlen, Variablen und Rechenzeichen, zum Beispiel 3x + 5 oder 2 · (a + b).'], ['Einsetzen', 'Für die Variable wird eine Zahl eingesetzt. Dann kann man den Wert des Terms berechnen.'], ['Wertetabelle', 'Eine Tabelle, in der zu verschiedenen Zahlen für die Variable der jeweilige Wert des Terms steht.']],
    diagnose: [
      { q: 'Was ergibt 2 · (−3) + 7?', options: ['1', '−13', '13', 'Weiß ich noch nicht'], answer: 0, why: 'Punkt vor Strich: −6 + 7 = 1.', review: 'Rechnen mit rationalen Zahlen (Module 003 und 004)' },
      { q: 'Was ergibt (−4)²?', options: ['16', '−16', '−8', 'Weiß ich noch nicht'], answer: 0, why: '(−4) · (−4) = 16.', review: 'Potenzen mit negativer Basis (Modul 004)' },
      { q: 'Was ergibt 3 · 5 − 4?', options: ['11', '3', '27', 'Weiß ich noch nicht'], answer: 0, why: 'Punkt vor Strich: 15 − 4 = 11.', review: 'Punkt vor Strich (Modul 005)' },
      { q: 'Was ergibt 5 · (2 + 4)?', options: ['30', '14', '11', 'Weiß ich noch nicht'], answer: 0, why: 'Klammer zuerst: 5 · 6 = 30.', review: 'Klammerregel (Modul 005)' }],
    erklaerung:
      '<h3>1. Variablen sind Platzhalter</h3><p>Im Term <b>8 · n + 6</b> steht n für eine Zahl, die man noch nicht kennt oder die sich ändern kann. Setzt du für n eine Zahl ein, kannst du den <b>Wert des Terms</b> berechnen.</p>' +
      '<div class="merk"><b>Merke:</b> Ein <b>Term</b> ist ein Rechenausdruck aus Zahlen, Variablen und Rechenzeichen. Eine <b>Variable</b> ist ein Platzhalter für Zahlen. Kommt dieselbe Variable mehrmals vor, setzt du überall <b>dieselbe Zahl</b> ein.</div>' +
      '<h3>2. Schreibweisen</h3><ul><li>Das Malzeichen zwischen Zahl und Variable lässt man weg: <b>3x</b> bedeutet 3 · x.</li><li><b>x²</b> bedeutet x · x.</li><li><b>−x</b> bedeutet (−1) · x.</li></ul>' +
      '<h3>3. Einsetzen und berechnen</h3><p class="big-math">3x − 5 für x = 4: &nbsp; 3 · 4 − 5 = 12 − 5 = 7</p><p class="big-math">3x − 5 für x = −2: &nbsp; 3 · (−2) − 5 = −6 − 5 = −11</p>' +
      '<div class="merk"><b>Merke:</b> Setze negative Zahlen immer <b>mit Klammer</b> ein. Dann gilt wie immer: Klammer vor Punkt vor Strich.<br>x² für x = −3: (−3)² = 9, nicht −9.</div>' +
      '<h3>4. Wertetabellen</h3><p>In einer Wertetabelle stehen oben die Zahlen für die Variable, unten die Werte des Terms. Für den Term 2x + 1:</p>' + tab([-2, -1, 0, 1, 2], [-3, -1, 1, 3, 5], '2x + 1') +
      '<p class="note">Bei Termen wie 2x + 1 wächst der Wert bei jedem Schritt um dieselbe Zahl, hier um 2. Das hilft dir bei der Kontrolle.</p>',
    entdecken: {
      html: '<p>Wähle einen Term und verschiebe x. Der Platzhalter x wird durch die Zahl ersetzt. Die Tabelle zeigt auch die Nachbarwerte.</p><div class="ctl"><label>Term <select id="e_t"><option value="2*x+3">2x + 3</option><option value="3*x-4">3x − 4</option><option value="x^2-2">x² − 2</option><option value="-2*x+1">−2x + 1</option><option value="10-x">10 − x</option></select></label><label>x = <b id="v_x"></b> <input type="range" id="r_x" min="-5" max="5" step="1" value="-2"></label></div><div id="e_box"></div><div id="e_tab"></div>',
      init: function (root, done) {
        var n = 0, S = root.querySelector('#e_t'), R = root.querySelector('#r_x');
        function draw() {
          var s = S.value, x = +R.value, label = S.options[S.selectedIndex].text, val = ev(s, { x: x });
          root.querySelector('#v_x').textContent = fn(x);
          var boxed = label.replace(/x/g, '<span style="display:inline-block;min-width:2.2em;text-align:center;padding:0 6px;border:2px solid ' + ACC + ';border-radius:8px;background:#fde7c4">' + pz(x) + '</span>').replace(/(\d)<span/g, '$1 · <span').replace(/^−<span/, '−1 · <span');
          root.querySelector('#e_box').innerHTML = '<p class="big-math">' + label + ' &nbsp;→&nbsp; ' + boxed + ' = ' + fn(val) + '</p>';
          var xs = [], ys = []; for (var i = x - 2; i <= x + 2; i++) { xs.push(i); ys.push(ev(s, { x: i })); }
          root.querySelector('#e_tab').innerHTML = '<div style="max-width:100%;overflow-x:auto"><table class="tab" style="font-size:.95em"><tr><th>x</th>' + xs.map(function (v) { return '<td' + (v === x ? ' style="background:#fde7c4;font-weight:700"' : '') + '>' + fn(v) + '</td>'; }).join('') + '</tr><tr><th style="white-space:nowrap">' + label + '</th>' + ys.map(function (v, i) { return '<td' + (xs[i] === x ? ' style="background:#fde7c4;font-weight:700"' : '') + '>' + fn(v) + '</td>'; }).join('') + '</tr></table></div>';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut! Der Term bleibt gleich, nur die eingesetzte Zahl ändert sich. Jede Zahl für x liefert einen eigenen Wert des Terms.'); }
        S.addEventListener('change', ch); R.addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Wertetabelle für einen Term', q: 'Lege für den Term ' + show('4 − 3x') + ' eine Wertetabelle für x = −2, −1, 0, 1, 2 an.',
      steps: ['x = −2: 4 − 3 · (−2) = 4 − (−6) = 4 + 6 = 10.', 'x = −1: 4 − 3 · (−1) = 4 + 3 = 7. &nbsp; x = 0: 4 − 3 · 0 = 4.', 'x = 1: 4 − 3 · 1 = 1. &nbsp; x = 2: 4 − 3 · 2 = 4 − 6 = −2.', 'Tabelle:' + tab([-2, -1, 0, 1, 2], [10, 7, 4, 1, -2], '4 − 3x'), 'Kontrolle: Wird x um 1 größer, wird der Wert immer um 3 kleiner. Das passt zu −3x.'] },
    tasks: { gen: gen, plan: { G: ['wort:1', 'einsetzen1:1', 'term_tab:1', 'sach:2'], S: ['einsetzen1:1', 'einsetzen_neg:2', 'tabelle:2', 'term_tab:1', 'sach:2'], E: ['einsetzen_neg:2', 'zweivar:2', 'tabelle:2', 'term_tab:2', 'einsetzen_neg:3', 'vergleich:3'] },
      extra: 'minimum', test: ['einsetzen1:1', 'einsetzen_neg:2', 'zweivar:2', 'tabelle:2', 'sach:2', 'einsetzen_neg:3'] },
    lerncheck: ['Ich kann erklären, was eine Variable ist.', 'Ich setze Zahlen in Terme ein, auch negative Zahlen.', 'Ich lege Wertetabellen zu Termen an.', 'Ich kann einen Term in einer Sachsituation deuten.']
  };
})();
