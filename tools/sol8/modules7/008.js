/* Modul 008 (Klasse 7) · Terme vereinfachen */
var MODULE = (function () {
  var T = M.tpretty, poly = M.poly;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function show(s) { return '<span class="big-math">' + T(s) + '</span>'; }
  function lin(a, b, v) { v = v || 'x'; var s = ''; if (a) s += (a === 1 ? '' : a === -1 ? '-' : a) + v; if (b) s += (b > 0 && a ? '+' : '') + b; return s || '0'; }
  function linH(a, b, v) { return T(poly([[a, v || 'x'], [b, '']])); }
  /* Folge von Gliedern [[c, v], ...] als Anzeige (Reihenfolge bleibt) */
  function seq(list) { var s = '', first = true; list.forEach(function (p) { s += M.mono(p[0], p[1], first); first = false; }); return T(s); }
  /* dieselbe Folge als Term-String für src */
  function seqSrc(list) { return list.map(function (p) { return '+(' + p[0] + ')' + (p[1] ? '*' + p[1] : ''); }).join(''); }
  function sum(list, v) { return list.reduce(function (a, p) { return a + (p[1] === v ? p[0] : 0); }, 0); }
  function termIn(label, ans, ph, maxT) { return { kind: 'term', label: label || 'Vereinfachter Term', answer: ans, form: 'simplified', maxTerms: maxT || 2, placeholder: ph || 'z. B. 5x + 3' }; }

  function tiles(a, b, ox, oy, colX, colE) {
    var g = '', x = ox;
    for (var i = 0; i < a; i++) { g += '<rect x="' + x + '" y="' + oy + '" width="12" height="60" rx="3" fill="' + colX + '" stroke="' + LINE + '" stroke-width="1.5"/>'; x += 16; }
    var x2 = x + (a ? 6 : 0);
    for (var j = 0; j < b; j++) { g += '<rect x="' + (x2 + (j % 3) * 16) + '" y="' + (oy + 48 - Math.floor(j / 3) * 16) + '" width="12" height="12" rx="2" fill="' + colE + '" stroke="' + LINE + '" stroke-width="1.5"/>'; }
    return { svg: g, w: x2 - ox + Math.min(b, 3) * 16 };
  }
  function mauer(rows) {
    /* rows: unten nach oben, jede Zeile Array von HTML-Strings; Ziegel 110 breit */
    var W = 360, bw = 112, bh = 40, n = rows[0].length, g = '';
    rows.forEach(function (r, k) {
      var y = 20 + (rows.length - 1 - k) * bh, x0 = (W - r.length * bw) / 2;
      r.forEach(function (t, i) {
        var q = t.indexOf('?') >= 0;
        g += '<rect x="' + (x0 + i * bw) + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="' + (q ? '#fff7ed' : FILL) + '" stroke="' + LINE + '" stroke-width="2"/><text x="' + (x0 + i * bw + bw / 2) + '" y="' + (y + 26) + '" font-size="16" font-weight="700" text-anchor="middle" fill="' + (q ? '#b45309' : '#1c1830') + '">' + t + '</text>';
      });
    });
    return '<svg class="viz" viewBox="0 0 ' + W + ' ' + (rows.length * bh + 30) + '" role="img" aria-label="Termmauer" style="max-width:380px">' + g + '</svg>';
  }

  var gen = {
    gleichartig: function () {
      var a = M.rnd(2, 9), b = M.rnd(2, 9); if (a === b) b = a + 1 > 9 ? a - 1 : a + 1;
      var v = M.pick(['x', 'a', 'y']), w = v === 'x' ? 'y' : 'b';
      var right = a + v + ' und ' + b + v;
      var opts = M.shuffle([[right, true], [a + v + ' und ' + a, false], [a + v + ' und ' + b + w, false], [a + ' und ' + b + v + w, false]]);
      return { skill: 'Gleichartige Glieder erkennen', level: 1, q: 'Welche beiden Glieder sind <b>gleichartig</b> und dürfen zusammengefasst werden?', inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts.map(function (o) { return o[0]; }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Gleichartig heißt: Die Glieder haben genau dieselbe Variable.', 'Eine Zahl ohne Variable ist nur mit anderen Zahlen gleichartig.', a + v + ' und ' + b + v + ' haben beide die Variable ' + v + '.'],
        solution: '<b>' + right + '</b> sind gleichartig: ' + a + v + ' + ' + b + v + ' = ' + (a + b) + v + '. Die anderen Paare haben verschiedene Variablen oder eine Zahl ohne Variable.' };
    },
    zus1: function (lvl) {
      var a = M.rnd(2, 9), b = M.rnd(1, 9), c = M.rnd(1, 15), order = M.rnd(0, 2);
      var list = order === 0 ? [[a, 'x'], [b, 'x'], [c, '']] : order === 1 ? [[a, 'x'], [c, ''], [b, 'x']] : [[c, ''], [a, 'x'], [b, 'x']];
      return { src: seqSrc(list), skill: 'Gleichartige Glieder addieren', level: 1, q: 'Fasse zusammen. ' + show(seq(list)), inputs: [termIn(null, lin(a + b, c))],
        hints: ['Suche die Glieder mit x: ' + T(a + 'x') + ' und ' + T(b + 'x') + '.', T(a + 'x + ' + b + 'x = ' + (a + b) + 'x') + '. Die Zahl ' + c + ' bleibt allein.', 'Ergebnis: ' + linH(a + b, c) + '.'],
        solution: seq(list) + ' = ' + linH(a + b, c),
        mistakes: function (v) { if (M.termEq(v[0], lin(a + b + c, 0))) return 'x-Glieder und Zahlen sind nicht gleichartig. ' + c + ' darfst du nicht zu den x addieren.'; if (M.termEq(v[0], lin(a * b, c))) return 'Beim Zusammenfassen wird addiert, nicht multipliziert: ' + a + 'x + ' + b + 'x = ' + (a + b) + 'x.'; return null; } };
    },
    zus2: function (lvl) {
      var list;
      do {
        if (lvl >= 3) list = M.shuffle([[M.nz(-9, 9), 'x'], [M.nz(-9, 9), 'x'], [M.nz(-9, 9), 'x'], [M.nz(-12, 12), ''], [M.nz(-12, 12), '']]);
        else list = [[M.rnd(3, 9), 'x'], [M.nz(-9, 12), ''], [-M.rnd(1, 8), 'x'], [M.nz(-9, 9), '']];
      } while (sum(list, 'x') === 0 || sum(list, '') === 0);
      var X = sum(list, 'x'), K = sum(list, '');
      var xs = list.filter(function (p) { return p[1] === 'x'; }), ks = list.filter(function (p) { return p[1] === ''; });
      return { src: seqSrc(list), skill: 'Zusammenfassen mit Minus', level: lvl, q: 'Fasse zusammen. ' + show(seq(list)), inputs: [termIn(null, lin(X, K))],
        hints: ['Das Rechenzeichen gehört immer zum Glied dahinter. Markiere die x-Glieder und die Zahlen mit verschiedenen Farben.', 'x-Glieder: ' + seq(xs) + ' = ' + T(M.mono(X, 'x', true)) + '.', 'Zahlen: ' + seq(ks) + ' = ' + T(String(K)) + '.'],
        solution: seq(list) + ' = ' + seq(xs.concat(ks)) + ' = <b>' + linH(X, K) + '</b>',
        mistakes: function (v) { var Xa = xs.reduce(function (s, p) { return s + Math.abs(p[0]); }, 0); if (Xa !== X && M.termEq(v[0], lin(Xa, K))) return 'Achte auf das Minuszeichen vor einem x-Glied. Es gehört zum Glied dahinter und wird abgezogen.'; if (M.termEq(v[0], lin(X + K, 0))) return 'Zahlen und x-Glieder darfst du nicht zusammenfassen.'; return null; } };
    },
    zweiVar: function (lvl) {
      var list;
      do { list = [[M.rnd(2, 9), 'a'], [M.rnd(2, 9), 'b'], [M.nz(-6, 7), 'a'], [M.nz(-6, 8), 'b']]; if (lvl >= 3) list.push([M.nz(-5, 5), '']); }
      while (sum(list, 'a') === 0 || sum(list, 'b') === 0);
      var A = sum(list, 'a'), B = sum(list, 'b'), K = sum(list, '');
      var ans = T(poly([[A, 'a'], [B, 'b'], [K, '']])), ansS = lin(A, 0, 'a') + (B > 0 ? '+' : '') + lin(B, 0, 'b') + (K ? (K > 0 ? '+' : '') + K : '');
      return { src: seqSrc(list), skill: 'Terme mit zwei Variablen', level: lvl, q: 'Fasse zusammen. ' + show(seq(list)), inputs: [termIn(null, ansS, 'z. B. 4a + 3b', K ? 3 : 2)],
        hints: ['Nur Glieder mit derselben Variablen dürfen zusammengefasst werden.', 'a-Glieder: ' + seq(list.filter(function (p) { return p[1] === 'a'; })) + ' = ' + T(M.mono(A, 'a', true)) + '.', 'b-Glieder: ' + seq(list.filter(function (p) { return p[1] === 'b'; })) + ' = ' + T(M.mono(B, 'b', true)) + '.'],
        solution: seq(list) + ' = <b>' + ans + '</b>',
        mistakes: function (v) { if (M.termEq(v[0], (A + B) + 'a') || M.termEq(v[0], (A + B) + 'b') || M.termEq(v[0], (A + B) + 'ab')) return 'a-Glieder und b-Glieder sind nicht gleichartig. Fasse sie getrennt zusammen.'; return null; } };
    },
    produkt: function (lvl) {
      var t = lvl === 1 ? M.rnd(0, 1) : lvl === 2 ? M.rnd(0, 3) : M.rnd(2, 5), a = M.rnd(2, 9), b = M.rnd(2, 9), shown, res, unit, txt;
      if (t === 0) { shown = a + ' · ' + b + 'x'; res = a * b; unit = 'x'; txt = a + ' · ' + b + ' = ' + a * b; }
      else if (t === 1) { shown = a + 'x · ' + b; res = a * b; unit = 'x'; txt = a + ' · ' + b + ' = ' + a * b + ' (Kommutativgesetz)'; }
      else if (t === 2) { a = -a; shown = '(' + a + ') · ' + b + 'a'; res = a * b; unit = 'a'; txt = '(' + a + ') · ' + b + ' = ' + a * b; }
      else if (t === 3) { var k = M.rnd(2, 6); shown = a * k + 'y : ' + k; res = a; unit = 'y'; txt = a * k + ' : ' + k + ' = ' + a; }
      else if (t === 4) { shown = a + 'a · ' + b + 'b'; res = a * b; unit = 'ab'; txt = a + ' · ' + b + ' = ' + a * b + ' und a · b = ab'; }
      else { shown = a + 'x · ' + b + 'x'; res = a * b; unit = 'x²'; txt = a + ' · ' + b + ' = ' + a * b + ' und x · x = x²'; }
      return { skill: 'Produkte vereinfachen', level: lvl, q: 'Vereinfache. ' + show(shown + ' = □' + unit) + '<br>Welche Zahl gehört in das Kästchen?', inputs: [{ kind: 'num', label: '□ =', answer: res }],
        hints: ['Bei Produkten multiplizierst du die Zahlen miteinander. Die Variablen schreibst du dahinter.', t === 3 ? 'Beim Teilen teilst du nur die Zahl: ' + a * k + ' : ' + k + '.' : 'Rechne die Zahlen: ' + txt.split(' (')[0] + '.', t === 5 ? 'x · x schreibt man kurz als x².' : t === 4 ? 'a · b schreibt man kurz als ab.' : 'Die Variable ' + unit + ' bleibt einfach stehen.'],
        solution: T(shown) + ' = ' + T(res + unit) + ', denn ' + T(txt) + '.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y !== null && t !== 3 && y === Math.abs(a) + b) return 'Bei einem Produkt werden die Zahlen multipliziert, nicht addiert.'; if (y !== null && t === 2 && y === -res) return 'Achte auf das Vorzeichen: Minus mal Plus ergibt Minus.'; return null; } };
    },
    klammer: function (lvl) {
      var a = lvl === 1 ? M.rnd(2, 9) : M.nz(-6, 9), b = M.nz(-9, 9), minus = lvl >= 3 && Math.random() < 0.5;
      if (a === 1) a = 2; if (minus) a = -1;
      var inner = 'x ' + (b > 0 ? '+ ' + b : '− ' + (-b));
      var shown = (a === -1 ? '−(' : a < 0 ? '(' + a + ') · (' : a + '(') + inner + ')';
      return { src: a + '*(x+(' + b + '))', skill: 'Einfache Klammern auflösen', level: lvl, q: 'Löse die Klammer auf. ' + show(shown), inputs: [{ kind: 'term', label: 'Term ohne Klammer', answer: lin(a, a * b), form: 'expanded', placeholder: 'z. B. 3x + 12' }],
        hints: [a === -1 ? 'Ein Minus vor der Klammer heißt: mal (−1). Alle Vorzeichen in der Klammer drehen sich um.' : 'Multipliziere <b>jedes</b> Glied in der Klammer mit ' + a + '.', a === -1 ? 'Aus x wird −x, aus ' + T(String(b)) + ' wird ' + T(String(-b)) + '.' : T((a < 0 ? '(' + a + ')' : a) + ' · x = ' + M.mono(a, 'x', true)) + ' und ' + T((a < 0 ? '(' + a + ')' : a) + ' · (' + b + ') = ' + a * b) + '.', 'Ergebnis: ' + linH(a, a * b) + '.'],
        solution: T(shown) + ' = ' + linH(a, a * b),
        mistakes: function (v) { if (M.termEq(v[0], lin(a, b))) return 'Du hast nur das x multipliziert. Auch ' + T(String(b)) + ' muss mit ' + a + ' multipliziert werden.'; if (M.termEq(v[0], lin(a, -a * b))) return 'Prüfe das Vorzeichen bei der Zahl.'; return null; } };
    },
    klammerZus: function (lvl) {
      var a = M.rnd(2, 6), b = M.nz(-7, 9), c = M.nz(-8, 9), d = lvl >= 3 ? M.nz(-9, 9) : 0;
      if (a + c === 0) c = c + 1;
      var shown = a + '(x ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ')' + M.mono(c, 'x', false) + (d ? M.mono(d, '', false) : '');
      var X = a + c, K = a * b + d;
      if (K === 0) return gen.klammerZus(lvl);
      return { src: a + '*(x+(' + b + '))+(' + c + ')*x+(' + d + ')', skill: 'Klammer auflösen und zusammenfassen', level: lvl, q: 'Vereinfache so weit wie möglich. ' + show(shown), inputs: [termIn(null, lin(X, K))],
        hints: ['Löse zuerst die Klammer auf: ' + T(a + '(x ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ') = ' + poly([[a, 'x'], [a * b, '']])) + '.', 'Jetzt steht da: ' + seq([[a, 'x'], [a * b, ''], [c, 'x']].concat(d ? [[d, '']] : [])) + '.', 'Fasse die x-Glieder und die Zahlen zusammen.'],
        solution: T(shown) + ' = ' + seq([[a, 'x'], [a * b, ''], [c, 'x']].concat(d ? [[d, '']] : [])) + ' = <b>' + linH(X, K) + '</b>',
        mistakes: function (v) { if (M.termEq(v[0], lin(1 + c, b + d))) return 'Die Klammer wurde nicht aufgelöst. Multipliziere x und ' + T(String(b)) + ' mit ' + a + '.'; if (M.termEq(v[0], lin(X, b + d))) return 'Auch die Zahl in der Klammer muss mit ' + a + ' multipliziert werden.'; return null; } };
    },
    umfang: function (lvl) {
      var p = M.rnd(2, 4), q = M.rnd(1, 6), r = M.rnd(1, 9);
      var L = p + 'x + ' + q, B = 'x + ' + r, X = 2 * (p + 1), K = 2 * (q + r);
      var svg = '<svg class="viz" viewBox="0 0 300 160" role="img" aria-label="Rechteck" style="max-width:320px"><rect x="70" y="20" width="190" height="100" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2.5"/><text x="165" y="140" font-size="15" font-weight="700" text-anchor="middle" fill="' + LINE + '">' + L + '</text><text x="62" y="75" font-size="15" font-weight="700" text-anchor="end" fill="' + LINE + '">' + B + '</text><text x="296" y="156" font-size="10" text-anchor="end" fill="#5a5670">Skizze nicht maßstabsgetreu</text></svg>';
      return { src: '2*(' + p + 'x+' + q + ')+2*(x+' + r + ')', skill: 'Umfang vereinfachen', level: lvl, q: 'Ein Rechteck ist (' + L + ') cm lang und (' + B + ') cm breit. Gib den Umfang als möglichst einfachen Term an.' + svg, inputs: [termIn('u =', lin(X, K), 'z. B. 8x + 10')],
        hints: ['Der Umfang ist die Summe aller vier Seiten: zwei Längen und zwei Breiten.', 'u = (' + L + ') + (' + L + ') + (' + B + ') + (' + B + ').', 'x-Glieder: ' + p + 'x + ' + p + 'x + x + x = ' + X + 'x. Zahlen: ' + q + ' + ' + q + ' + ' + r + ' + ' + r + ' = ' + K + '.'],
        solution: 'u = ' + L + ' + ' + L + ' + ' + B + ' + ' + B + ' = <b>' + linH(X, K) + '</b>',
        mistakes: function (v) { if (M.termEq(v[0], lin(p + 1, q + r))) return 'Das ist nur die Hälfte des Umfangs. Ein Rechteck hat vier Seiten.'; if (M.termEq(v[0], lin(X + K, 0))) return 'x-Glieder und Zahlen darfst du nicht zusammenfassen.'; return null; } };
    },
    fehler: function (lvl) {
      var a = M.rnd(2, 8), b = M.rnd(2, 8), c = M.rnd(2, 9); if (a === b) b = a + 1;
      var right = a + 'x + ' + b + 'x = ' + (a + b) + 'x';
      var wrong = [a + 'x + ' + c + ' = ' + (a + c) + 'x', (a + b) + 'x − x = ' + (a + b), 'x · x = 2x', a + 'x · ' + b + ' = ' + (a + b) + 'x', a + 'x − ' + a + 'x = x'];
      var opts = M.shuffle([[right, true]].concat(M.shuffle(wrong).slice(0, 3).map(function (w) { return [w, false]; })));
      return { skill: 'Fehler beim Vereinfachen erkennen', level: 3, q: 'Nur eine Umformung ist <b>richtig</b>. Welche?', inputs: [{ kind: 'mc', label: 'Richtige Umformung', options: opts.map(function (o) { return T(o[0]); }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Prüfe jede Umformung, indem du eine Zahl für x einsetzt, zum Beispiel x = 2.', 'Zahlen und x-Glieder darf man nicht zusammenfassen. x · x ist x², nicht 2x.', 'Bei ' + T(right) + ' ergibt sich für x = 2 links ' + (2 * a + 2 * b) + ' und rechts ' + 2 * (a + b) + '.'],
        solution: 'Richtig ist <b>' + T(right) + '</b>. Die anderen sind falsch, zum Beispiel ergibt ' + T('x · x') + ' für x = 3 den Wert 9 und nicht 6.',
        verify: function () { var ok = opts.every(function (o) { var p = o[0].split(' = '); return M.termEq(p[0].replace(/·/g, '*').replace(/−/g, '-'), p[1]) === o[1]; }); return ok ? true : 'Optionen'; } };
    },
    mauer: function () {
      var a = M.rnd(2, 5), b = M.rnd(1, 9), c = M.rnd(2, 9), d = M.rnd(2, 5);
      /* unten: ax + b | c | dx ; Mitte: ax + b + c | c + dx ; oben: (a+d)x + b + 2c */
      var X = a + d, K = b + 2 * c, low = [a + 'x + ' + b, String(c), d + 'x'];
      return { src: '(' + a + 'x+' + b + '+' + c + ')+(' + c + '+' + d + 'x)', skill: 'Termmauer', level: 3, q: 'In einer Termmauer ist jeder Stein die <b>Summe</b> der beiden Steine darunter. Fülle die Mauer aus und gib den obersten Stein als möglichst einfachen Term an.' + mauer([low, ['?', '?'], ['?']]) + 'Gib außerdem den Wert des obersten Steins für x = 3 an.',
        inputs: [termIn('oberster Stein', lin(X, K), 'z. B. 7x + 12'), { kind: 'num', label: 'Wert für x = 3', answer: 3 * X + K }],
        hints: ['Linker Stein in der Mitte: ' + T(a + 'x + ' + b + ' + ' + c) + ' = ' + linH(a, b + c) + '.', 'Rechter Stein in der Mitte: ' + T(c + ' + ' + d + 'x') + ' = ' + linH(d, c) + '.', 'Oben: ' + linH(a, b + c) + ' + ' + linH(d, c) + '. Fasse zusammen und setze dann x = 3 ein.'],
        solution: 'Mitte: ' + linH(a, b + c) + ' und ' + linH(d, c) + '.<br>Oben: ' + linH(a, b + c) + ' + ' + linH(d, c) + ' = <b>' + linH(X, K) + '</b>.<br>Für x = 3: ' + X + ' · 3 + ' + K + ' = <b>' + (3 * X + K) + '</b>.' + mauer([low, [linH(a, b + c), linH(d, c)], [linH(X, K)]]),
        verify: function () { var x = 3; return (a * x + b + c) + (c + d * x) === 3 * X + K ? true : 'Mauer'; },
        mistakes: function (v) { if (M.termEq(v[0], lin(X, b + c))) return 'Der mittlere Stein ' + c + ' wird zweimal verwendet: einmal links und einmal rechts.'; return null; } };
    }
  };

  return {
    id: '008', title: 'Terme vereinfachen', bereich: 'Terme', minutes: '45 bis 60',
    vorkenntnisse: 'Terme aufstellen (Modul 007), rechnen mit negativen Zahlen',
    lead: 'Warum darf man 3x + 5x zu 8x zusammenfassen, aber 3x + 5 nicht? Du lernst, Terme kürzer und übersichtlicher zu schreiben.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/_vN7NXvQbKE', title: 'Terme vereinfachen und zusammenfassen - einfach erklärt', ch: 'Lehrerschmidt' }, html: '<p>Mia packt Geschenke ein. Sie hat <b>3 Kisten</b> mit je x Kugeln und <b>5 Kisten</b> mit je x Kugeln. Dazu kommen <b>4 einzelne Kugeln</b>.</p><p>Ihr Bruder schreibt dafür den Term <b>3x + 5x + 4</b>. Mia meint: „Das geht kürzer: 8x + 4.“ Ihr Freund sagt sogar: „Noch kürzer ist 12x.“</p><p class="note">Wer hat recht? Probiere es mit x = 10 Kugeln pro Kiste aus.</p><p>In diesem Modul lernst du, welche Glieder du zusammenfassen darfst und welche nicht.</p>' },
    ziele: ['Ich erkenne gleichartige Glieder.', 'Ich fasse gleichartige Glieder zusammen, auch mit Minuszeichen.', 'Ich vereinfache Terme mit zwei verschiedenen Variablen.', 'Ich vereinfache Produkte wie 3 · 4x oder 2a · 5b.', 'Ich löse einfache Klammern auf und fasse danach zusammen.'],
    fachwoerter: [['Glied', 'Ein Teil eines Terms, der durch + oder − abgetrennt ist. In 3x + 5 sind 3x und 5 Glieder.'], ['Gleichartige Glieder', 'Glieder mit genau derselben Variablen, zum Beispiel 3x und 5x.'], ['Koeffizient', 'Die Zahl vor der Variablen. In 7x ist 7 der Koeffizient.'], ['Zusammenfassen', 'Gleichartige Glieder addieren oder subtrahieren: 3x + 5x = 8x.']],
    diagnose: [
      { q: 'Was ergibt 7 − 10?', options: ['−3', '3', '−17', 'Weiß ich noch nicht'], answer: 0, why: 'Von 7 aus gehst du 10 Schritte nach links und landest bei −3.', review: 'Rationale Zahlen addieren und subtrahieren (Modul 003)' },
      { q: 'Was ergibt 3 · (−4)?', options: ['−12', '12', '−1', 'Weiß ich noch nicht'], answer: 0, why: 'Plus mal Minus ergibt Minus: 3 · (−4) = −12.', review: 'Rationale Zahlen multiplizieren (Modul 004)' },
      { q: 'Welchen Wert hat 3x für x = 5?', options: ['15', '35', '8', 'Weiß ich noch nicht'], answer: 0, why: '3x bedeutet 3 · x = 3 · 5 = 15.', review: 'Terme verstehen (Modul 006)' },
      { q: 'Welche Rechnung hat dasselbe Ergebnis wie 4 · 7 + 4 · 3?', options: ['4 · 10', '8 · 10', '4 · 7 · 3', 'Weiß ich noch nicht'], answer: 0, why: '28 + 12 = 40 und 4 · 10 = 40. Das ist das Distributivgesetz.', review: 'Rechengesetze (Modul 005)' }],
    erklaerung:
      '<h3>1. Gleichartige Glieder zusammenfassen</h3><p>Stell dir x als einen Stab vor, dessen Länge du nicht kennst. 3 Stäbe und 5 Stäbe sind zusammen 8 Stäbe: <b>3x + 5x = 8x</b>. Einzelne Plättchen (Zahlen) sind etwas anderes als Stäbe. Darum bleibt 8x + 4 so stehen.</p>' +
      '<div class="merk"><b>Merke:</b> Nur <b>gleichartige</b> Glieder darfst du zusammenfassen. Du addierst oder subtrahierst ihre Zahlen, die Variable bleibt gleich.<br><span class="big-math">3x + 5x + 4 = 8x + 4</span><br>Zahlen fasst du mit Zahlen zusammen, x-Glieder mit x-Gliedern, a-Glieder mit a-Gliedern.</div>' +
      '<h3>2. Mit Minuszeichen</h3><p>Das Rechenzeichen gehört immer zum Glied dahinter. Sortiere zuerst, dann rechne:</p><p class="big-math">7x + 3 − 2x − 8 = 7x − 2x + 3 − 8 = 5x − 5</p>' +
      '<h3>3. Produkte vereinfachen</h3><p>Bei einem Produkt multiplizierst du die Zahlen. Die Variablen schreibst du dahinter:</p><p class="big-math">3 · 4x = 12x &nbsp; &nbsp; 2a · 5b = 10ab &nbsp; &nbsp; 12y : 3 = 4y</p>' +
      '<h3>4. Einfache Klammern</h3><p>Steht eine Zahl vor der Klammer, multiplizierst du <b>jedes</b> Glied in der Klammer damit: <b>3(x + 4) = 3x + 12</b>. Ein Minus vor der Klammer dreht alle Vorzeichen um: <b>−(x − 5) = −x + 5</b>.</p>' +
      '<p class="note"><b>Kontrolle:</b> Setze eine Zahl ein, zum Beispiel x = 2. Der Ausgangsterm und dein vereinfachter Term müssen denselben Wert haben.</p>',
    entdecken: {
      html: '<p>Lege zwei Terme mit Stäben (x) und Plättchen (1). Beim Zusammenlegen sortierst du Stäbe zu Stäben und Plättchen zu Plättchen.</p><div class="ctl"><label>Stäbe links: <b id="v_a"></b> <input type="range" id="r_a" min="0" max="6" step="1" value="2"></label><label>Plättchen links: <b id="v_b"></b> <input type="range" id="r_b" min="0" max="6" step="1" value="1"></label><label>Stäbe rechts: <b id="v_c"></b> <input type="range" id="r_c" min="0" max="6" step="1" value="1"></label><label>Plättchen rechts: <b id="v_d"></b> <input type="range" id="r_d" min="0" max="6" step="1" value="2"></label></div><svg id="e_svg" class="viz" viewBox="0 0 520 190" role="img" aria-label="Stäbe und Plättchen"></svg><div id="e_txt"></div>',
      init: function (root, done) {
        var n = 0;
        function val(k) { return +root.querySelector('#r_' + k).value; }
        function draw() {
          var a = val('a'), b = val('b'), c = val('c'), d = val('d');
          ['a', 'b', 'c', 'd'].forEach(function (k) { root.querySelector('#v_' + k).textContent = val(k); });
          var L = tiles(a, b, 10, 30, '#99d5c9', '#fde7c4'), R = tiles(c, d, 270, 30, '#bfdbfe', '#fde7c4'), S1 = tiles(a, 0, 10, 120, '#99d5c9', ''), S2 = tiles(c, 0, 10 + a * 16, 120, '#bfdbfe', '');
          var E = tiles(0, b, 30 + (a + c) * 16, 120, '', '#fde7c4'), E2 = tiles(0, d, 30 + (a + c) * 16 + Math.min(b, 3) * 16 + 10, 120, '', '#fed7aa');
          root.querySelector('#e_svg').innerHTML = '<text x="10" y="20" font-size="13" font-weight="700" fill="' + LINE + '">Term 1</text><text x="270" y="20" font-size="13" font-weight="700" fill="' + LINE + '">Term 2</text>' + L.svg + R.svg +
            '<line x1="5" y1="105" x2="515" y2="105" stroke="#c9e4de" stroke-width="2" stroke-dasharray="6 4"/><text x="512" y="185" font-size="13" font-weight="700" text-anchor="end" fill="' + LINE + '">zusammen</text>' + S1.svg + S2.svg + E.svg + E2.svg;
          var t1 = poly([[a, 'x'], [b, '']]), t2 = poly([[c, 'x'], [d, '']]);
          root.querySelector('#e_txt').innerHTML = '<p class="big-math">(' + T(t1) + ') + (' + T(t2) + ') = ' + T(poly([[a + c, 'x'], [b + d, '']])) + '</p><p class="note">' + (a + c) + ' Stäbe und ' + (b + d) + ' Plättchen. Stäbe und Plättchen lassen sich nicht zu einer Sorte zusammenfassen.</p>';
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Genau: Stäbe kommen zu Stäben, Plättchen zu Plättchen. So fasst du gleichartige Glieder zusammen.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Ordnen und zusammenfassen', q: 'Vereinfache den Term ' + show('4x + 7 − x + 2(x − 3)') + '.',
      steps: ['Klammer auflösen: 2(x − 3) = 2x − 6. Der Term heißt jetzt 4x + 7 − x + 2x − 6.', 'Sortieren, die Rechenzeichen wandern mit: 4x − x + 2x + 7 − 6.', 'x-Glieder zusammenfassen: 4x − x + 2x = 5x.', 'Zahlen zusammenfassen: 7 − 6 = 1. Ergebnis: <b>5x + 1</b>.', 'Kontrolle mit x = 2: 8 + 7 − 2 + 2 · (−1) = 11 und 5 · 2 + 1 = 11. Passt!'] },
    tasks: { gen: gen, plan: { G: ['gleichartig:1', 'zus1:1', 'produkt:1', 'zus2:2'], S: ['zus1:1', 'zus2:2', 'produkt:2', 'zweiVar:2', 'klammer:2'], E: ['zus2:3', 'zweiVar:3', 'produkt:3', 'klammer:3', 'klammerZus:3', 'fehler:3'] },
      extra: 'mauer', test: ['gleichartig:1', 'zus1:1', 'zus2:2', 'produkt:2', 'klammer:2', 'umfang:2'] },
    lerncheck: ['Ich erkenne gleichartige Glieder.', 'Ich fasse Terme zusammen, auch mit Minuszeichen.', 'Ich vereinfache Produkte wie 3 · 4x.', 'Ich löse einfache Klammern auf und fasse danach zusammen.']
  };
})();
