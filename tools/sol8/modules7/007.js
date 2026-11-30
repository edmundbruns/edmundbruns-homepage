/* Modul 007 (Klasse 7) · Terme aufstellen */
var MODULE = (function () {
  var T = M.tpretty;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function show(s) { return '<span class="big-math">' + s + '</span>'; }
  var FACH = ['', '', 'Doppelte', 'Dreifache', 'Vierfache', 'Fünffache', 'Sechsfache', 'Siebenfache', 'Achtfache', 'Neunfache'];
  /* Term-String a·v + b für die Prüfung */
  function lin(a, b, v) { v = v || 'x'; var s = ''; if (a) s += (a === 1 ? '' : a === -1 ? '-' : a) + v; if (b) s += (b > 0 && a ? '+' : '') + b; return s || '0'; }
  /* schöne Anzeige a·v + b */
  function linH(a, b, v) { v = v || 'x'; if (a < 0 && b > 0) return T(b + ' − ' + (a === -1 ? '' : -a) + v); return T(M.poly([[a, v], [b, '']])); }
  function hz(n) { return n + (n === 1 ? ' Holz' : ' Hölzer'); }

  /* ---------- Streichholzmuster ---------- */
  var PATTERNS = {
    quadrate: { name: 'Quadrate in einer Reihe', a: 3, b: 1, w: function (n) { return n; }, h: 1 },
    dreiecke: { name: 'Dreiecke in einer Reihe', a: 2, b: 1, w: function (n) { return (n + 1) / 2; }, h: 0.87 },
    haeuser: { name: 'Häuser in einer Reihe', a: 5, b: 1, w: function (n) { return n; }, h: 1.6 },
    doppel: { name: 'Quadrate in zwei Reihen', a: 5, b: 2, w: function (n) { return n; }, h: 2 }
  };
  /* Hölzer als Strecken in Einheitskoordinaten (y nach unten) */
  function sticks(kind, n) {
    var S = [], i;
    function add(x1, y1, x2, y2) { S.push([x1, y1, x2, y2]); }
    if (kind === 'quadrate' || kind === 'haeuser') {
      var top = kind === 'haeuser' ? 0.6 : 0;
      for (i = 0; i < n; i++) { add(i, top, i + 1, top); add(i, top + 1, i + 1, top + 1); }
      for (i = 0; i <= n; i++) add(i, top, i, top + 1);
      if (kind === 'haeuser') for (i = 0; i < n; i++) { add(i, top, i + 0.5, 0); add(i + 0.5, 0, i + 1, top); }
    } else if (kind === 'doppel') {
      for (i = 0; i < n; i++) { add(i, 0, i + 1, 0); add(i, 1, i + 1, 1); add(i, 2, i + 1, 2); }
      for (i = 0; i <= n; i++) { add(i, 0, i, 1); add(i, 1, i, 2); }
    } else {
      var hh = 0.87;
      for (i = 0; i < n; i++) {
        var k = Math.floor(i / 2);
        if (i % 2 === 0) { add(k, hh, k + 1, hh); add(k, hh, k + 0.5, 0); add(k + 0.5, 0, k + 1, hh); }
        else { add(k + 0.5, 0, k + 1.5, 0); add(k + 1, hh, k + 0.5, 0); add(k + 1, hh, k + 1.5, 0); }
      }
    }
    /* doppelte Strecken entfernen (gemeinsame Hölzer zählen nur einmal) */
    var seen = {}, out = [];
    S.forEach(function (s) {
      var a = [Math.round(s[0] * 100), Math.round(s[1] * 100)], b = [Math.round(s[2] * 100), Math.round(s[3] * 100)];
      var key = (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])) ? a.concat(b).join(',') : b.concat(a).join(',');
      if (!seen[key]) { seen[key] = 1; out.push(s); }
    });
    return out;
  }
  function figSvg(kind, n, ox, oy, u) {
    var g = '';
    sticks(kind, n).forEach(function (s) {
      var x1 = ox + s[0] * u, y1 = oy + s[1] * u, x2 = ox + s[2] * u, y2 = oy + s[3] * u, L = Math.hypot(x2 - x1, y2 - y1), e = 3 / L;
      var ax = x1 + (x2 - x1) * e, ay = y1 + (y2 - y1) * e, bx = x2 - (x2 - x1) * e, by = y2 - (y2 - y1) * e;
      g += '<line x1="' + ax.toFixed(1) + '" y1="' + ay.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + ACC + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="3" fill="#b91c1c"/>';
    });
    return g;
  }
  function patternSvg(kind, ns) {
    ns = ns || [1, 2, 3];
    var P = PATTERNS[kind], u = 26, gap = 34, x = 14, parts = '', maxH = P.h * u;
    ns.forEach(function (n) {
      var w = P.w(n) * u;
      parts += figSvg(kind, n, x, 14 + (maxH - P.h * u), u) + '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (maxH + 38) + '" font-size="13" text-anchor="middle" fill="#1c1830">Figur ' + n + '</text>';
      x += w + gap;
    });
    var W = Math.max(x - gap + 14, 200);
    return '<svg class="viz" viewBox="0 0 ' + W.toFixed(0) + ' ' + (maxH + 48).toFixed(0) + '" role="img" aria-label="Streichholzmuster: ' + P.name + '" style="max-width:' + Math.min(480, Math.round(W * 1.5)) + 'px">' + parts + '</svg>';
  }

  /* ---------- Plättchenrahmen ---------- */
  function rahmenSvg(ns) {
    var u = 12, x = 10, g = '', maxS = (ns[ns.length - 1] + 2) * u;
    ns.forEach(function (n) {
      var s = n + 2, y0 = 10 + (maxS - s * u);
      for (var i = 0; i < s; i++) for (var j = 0; j < s; j++) {
        var rand = i === 0 || j === 0 || i === s - 1 || j === s - 1;
        g += '<rect x="' + (x + j * u) + '" y="' + (y0 + i * u) + '" width="' + (u - 1.5) + '" height="' + (u - 1.5) + '" rx="2" fill="' + (rand ? ACC : FILL) + '" stroke="' + (rand ? '#b45309' : LINE) + '" stroke-width="1"/>';
      }
      g += '<text x="' + (x + s * u / 2) + '" y="' + (maxS + 28) + '" font-size="13" text-anchor="middle">n = ' + n + '</text>';
      x += s * u + 28;
    });
    return '<svg class="viz" viewBox="0 0 ' + (x - 18) + ' ' + (maxS + 36) + '" role="img" aria-label="Quadrate mit Plättchenrahmen" style="max-width:400px">' + g + '</svg>';
  }
  function rahmenZaehlen(n) { var s = n + 2, c = 0; for (var i = 0; i < s; i++) for (var j = 0; j < s; j++) if (i === 0 || j === 0 || i === s - 1 || j === s - 1) c++; return c; }

  /* ---------- Wortterme ---------- */
  function phrase(lvl) {
    var a = M.rnd(2, 9), b = M.rnd(2, 12), L = [
      { t: 'die Summe aus x und ' + b, r: 'x+' + b, d: 'x + ' + b, w: [[b + 'x', b + ' · x', 'Summe bedeutet Plus, nicht mal.'], ['x-' + b, 'x − ' + b, 'Summe bedeutet Plus.']] },
      { t: 'die Differenz aus x und ' + b, r: 'x-' + b, d: 'x − ' + b, w: [[b + '-x', b + ' − x', 'Bei der Differenz kommt die zuerst genannte Zahl nach vorn: x − ' + b + '.'], ['x+' + b, 'x + ' + b, 'Differenz bedeutet Minus.']] },
      { t: b + ' vermindert um x', r: b + '-x', d: b + ' − x', w: [['x-' + b, 'x − ' + b, 'Achte auf die Reihenfolge: Von ' + b + ' wird x abgezogen.'], [b + '+x', b + ' + x', '„vermindert um“ bedeutet Minus.']] },
      { t: 'das Produkt aus ' + a + ' und x', r: a + 'x', d: a + 'x', w: [['x+' + a, 'x + ' + a, 'Produkt bedeutet mal, nicht plus.'], ['x/' + a, 'x : ' + a, 'Produkt bedeutet mal.']] },
      { t: 'der Quotient aus x und ' + a, r: 'x/' + a, d: 'x : ' + a, w: [[a + '/x', a + ' : x', 'Beim Quotienten wird die zuerst genannte Zahl geteilt: x : ' + a + '.'], [a + 'x', a + 'x', 'Quotient bedeutet geteilt.']] },
      { t: 'das ' + FACH[a] + ' von x, vermehrt um ' + b, r: a + 'x+' + b, d: a + 'x + ' + b, w: [[a + '(x+' + b + ')', a + '(x + ' + b + ')', 'Hier wird zuerst x mit ' + a + ' multipliziert und dann ' + b + ' addiert. Eine Klammer brauchst du nicht.'], [b + 'x+' + a, b + 'x + ' + a, 'Das ' + FACH[a] + ' von x ist ' + a + 'x.']] },
      { t: 'das ' + FACH[a] + ' von x, vermindert um ' + b, r: a + 'x-' + b, d: a + 'x − ' + b, w: [[b + '-' + a + 'x', b + ' − ' + a + 'x', 'Von ' + a + 'x wird ' + b + ' abgezogen, nicht umgekehrt.'], [a + '(x-' + b + ')', a + '(x − ' + b + ')', 'Zuerst wird x mit ' + a + ' multipliziert, danach wird ' + b + ' abgezogen. Eine Klammer brauchst du nicht.']] },
      { t: 'das ' + FACH[a] + ' der Summe aus x und ' + b, r: a + '(x+' + b + ')', d: a + '(x + ' + b + ')', w: [[a + 'x+' + b, a + 'x + ' + b, 'Die <b>ganze Summe</b> wird mit ' + a + ' multipliziert. Dafür brauchst du eine Klammer: ' + a + '(x + ' + b + ').'], ['x+' + a * b, 'x + ' + a + ' · ' + b, 'Auch x gehört zur Summe und wird mit ' + a + ' multipliziert.']] },
      { t: 'die Hälfte von x, vermehrt um ' + b, r: 'x/2+' + b, d: 'x : 2 + ' + b, w: [['(x+' + b + ')/2', '(x + ' + b + ') : 2', 'Nur x wird halbiert, danach wird ' + b + ' addiert.'], ['2x+' + b, '2x + ' + b, 'Die Hälfte von x ist x : 2, nicht 2x.']] }
    ];
    if (lvl >= 3) L.push({ t: 'die Summe aus x und dem ' + FACH[a] + ' von x', r: (a + 1) + 'x', d: 'x + ' + a + 'x', w: [['x+' + a, 'x + ' + a, 'Das ' + FACH[a] + ' von x ist ' + a + 'x. Addiert wird also x + ' + a + 'x.'], [a + 'x', a + 'x', 'Du hast das erste x vergessen: x + ' + a + 'x.']] });
    var p = lvl === 1 ? M.pick(L.slice(0, 6)) : M.pick(L);
    return p;
  }

  /* ---------- Sachsituationen ---------- */
  function situation(lvl) {
    var S = [
      function () { var p = M.rnd(6, 12), g = M.rnd(1, 4), x0 = M.rnd(3, 8); return { t: 'Eine Kinokarte kostet ' + p + ' €. Für die Online-Buchung kommen einmalig ' + g + ' € Gebühr dazu. Welcher Term beschreibt die Kosten in € für <b>x</b> Karten?', a: p, b: g, x0: x0, ask: 'Was kosten ' + x0 + ' Karten?', unit: '€', why: [p + ' € für jede Karte, also ' + p + ' · x.', 'Die Gebühr von ' + g + ' € kommt nur einmal dazu.'] }; },
      function () { var p = M.pick([2, 3, 4, 5]), g = M.rnd(3, 9), x0 = M.rnd(4, 12); return { t: 'Ein Handytarif kostet ' + g + ' € Grundgebühr im Monat. Jedes zusätzliche Datenpaket kostet ' + p + ' €. Welcher Term beschreibt die Monatskosten in € bei <b>x</b> Datenpaketen?', a: p, b: g, x0: x0, ask: 'Was kostet ein Monat mit ' + x0 + ' Datenpaketen?', unit: '€', why: ['Für jedes Paket ' + p + ' €, also ' + p + ' · x.', 'Die Grundgebühr ' + g + ' € kommt immer dazu.'] }; },
      function () { var start = M.pick([30, 40, 50, 60]), p = M.pick([2, 3, 4, 5]), x0 = M.rnd(2, Math.floor(start / p) - 2); return { t: 'Lena hat ' + start + ' € im Portemonnaie. Sie kauft <b>x</b> Hefte für je ' + p + ' €. Welcher Term beschreibt, wie viel Geld in € übrig bleibt?', a: -p, b: start, x0: x0, ask: 'Wie viel Geld bleibt bei ' + x0 + ' Heften übrig?', unit: '€', why: ['x Hefte kosten zusammen ' + p + ' · x €.', 'Dieser Betrag wird von ' + start + ' € abgezogen.'] }; },
      function () { var d = M.rnd(2, 6), x0 = M.rnd(9, 14); return { t: 'Tim ist <b>x</b> Jahre alt. Seine Schwester ist ' + d + ' Jahre älter als er. Welcher Term beschreibt, wie alt beide <b>zusammen</b> sind?', a: 2, b: d, x0: x0, ask: 'Wie alt sind beide zusammen, wenn Tim ' + x0 + ' Jahre alt ist?', unit: 'Jahre', why: ['Die Schwester ist x + ' + d + ' Jahre alt.', 'Zusammen: x + (x + ' + d + ') = 2x + ' + d + '.'] }; },
      function () { var h = M.pick([20, 30, 40]), p = M.pick([2, 3, 4, 5]), x0 = M.rnd(3, 8); return { t: 'Eine Kerze ist ' + h + ' cm hoch. Sie brennt jede Stunde um ' + p + ' mm ab. Welcher Term beschreibt die Höhe der Kerze in <b>mm</b> nach <b>x</b> Stunden?', a: -p, b: h * 10, x0: x0, ask: 'Wie hoch ist die Kerze nach ' + x0 + ' Stunden (in mm)?', unit: 'mm', why: ['Rechne zuerst in mm um: ' + h + ' cm = ' + h * 10 + ' mm.', 'In x Stunden brennt die Kerze ' + p + ' · x mm ab. Das wird abgezogen.'] }; },
      function () { var p = M.pick([3, 4, 5, 6]), e = M.pick([8, 10, 12]), x0 = M.rnd(2, 6); return { t: 'Für einen Ausflug zahlt jedes Kind ' + p + ' € für den Bus und ' + e + ' € Eintritt. Welcher Term beschreibt die Gesamtkosten in € für <b>x</b> Kinder?', a: p + e, b: 0, x0: x0 + 20, ask: 'Was kostet der Ausflug für ' + (x0 + 20) + ' Kinder?', unit: '€', why: ['Jedes Kind zahlt ' + p + ' € + ' + e + ' € = ' + (p + e) + ' €.', 'Für x Kinder: ' + (p + e) + ' · x.'] }; }
    ];
    return (lvl === 1 ? M.pick(S.slice(0, 2)) : M.pick(S))();
  }

  var gen = {
    text1: function (lvl) {
      var p = phrase(lvl);
      return { src: p.r, skill: 'Wortterm in Term übersetzen', level: lvl, q: 'Schreibe als Term: ' + show(p.t.charAt(0).toUpperCase() + p.t.slice(1)), inputs: [{ kind: 'term', label: 'Term', answer: p.r, placeholder: 'z. B. 3x + 5 oder x/4' }],
        hints: ['Übersetze die Wörter: Summe und „vermehrt um“ heißen Plus, Differenz und „vermindert um“ heißen Minus, Produkt heißt mal, Quotient heißt geteilt.', 'Achte auf die Reihenfolge. Was wird zuerst genannt? Was passiert zuerst mit x?', 'Geteilt schreibst du mit /, zum Beispiel x/4. Eine Summe, die als Ganzes multipliziert wird, kommt in Klammern.'],
        solution: T(p.t.charAt(0).toUpperCase() + p.t.slice(1)) + ' ergibt den Term <b>' + T(p.d) + '</b>.',
        mistakes: function (v) { for (var i = 0; i < p.w.length; i++) if (M.termEq(v[0], p.w[i][0])) return p.w[i][2]; return null; } };
    },
    mcText: function (lvl) {
      var p = phrase(lvl), opts = [[p.d, true]], seen = {}; seen[p.d] = 1;
      p.w.forEach(function (w) { if (!seen[w[1]] && !M.termEq(w[0], p.r)) { seen[w[1]] = 1; opts.push([w[1], false]); } });
      var extra = ['x · x', 'x + x', '2 + x · 3', 'x − x'];
      for (var i = 0; opts.length < 4 && i < extra.length; i++) if (!seen[extra[i]] && !M.termEq(extra[i].replace(/·/g, '*').replace(/−/g, '-'), p.r)) { seen[extra[i]] = 1; opts.push([extra[i], false]); }
      opts = M.shuffle(opts);
      return { skill: 'Passenden Term auswählen', level: lvl, q: 'Welcher Term passt zu ' + show(p.t) + '?', inputs: [{ kind: 'mc', label: 'Wähle den passenden Term', options: opts.map(function (o) { return T(o[0]); }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Suche das Rechenzeichen: Summe (+), Differenz (−), Produkt (·), Quotient (:).', 'Prüfe die Reihenfolge der Zahlen. Bei Minus und geteilt ist sie wichtig.', 'Setze zur Kontrolle eine Zahl für x ein, zum Beispiel x = 10, und rechne den Text und die Terme aus.'],
        solution: 'Richtig ist <b>' + T(p.d) + '</b>.',
        verify: function () { return opts.filter(function (o) { return o[1]; }).length === 1 ? true : 'nicht eindeutig'; } };
    },
    muster: function (lvl) {
      var kind = lvl === 1 ? 'quadrate' : lvl === 2 ? M.pick(['quadrate', 'dreiecke', 'haeuser']) : M.pick(['haeuser', 'doppel', 'dreiecke']);
      var P = PATTERNS[kind], k = M.rnd(10, 20), cnt = P.a * k + P.b;
      var c = [1, 2, 3].map(function (n) { return sticks(kind, n).length; });
      return { src: P.a + 'n+' + P.b, skill: 'Term zu einem Muster', level: lvl, q: '<b>Streichholzmuster: ' + P.name + '.</b> Die ersten drei Figuren siehst du hier.' + patternSvg(kind) + 'a) Wie viele Hölzer braucht Figur ' + k + '?<br>b) Gib einen Term für die Anzahl der Hölzer in Figur n an.',
        inputs: [{ kind: 'num', label: 'a) Hölzer in Figur ' + k, answer: cnt }, { kind: 'term', label: 'b) Term mit n', answer: P.a + 'n+' + P.b, placeholder: 'z. B. 4n + 2' }],
        hints: ['Zähle die Hölzer: Figur 1 hat ' + c[0] + ', Figur 2 hat ' + c[1] + ', Figur 3 hat ' + c[2] + ' Hölzer.', 'Von Figur zu Figur kommen immer ' + P.a + ' Hölzer dazu. Im Term steht also ' + P.a + ' · n.', P.a + ' · 1 = ' + P.a + ', aber Figur 1 hat ' + c[0] + ' Hölzer. Es ' + (P.b === 1 ? 'fehlt' : 'fehlen') + ' noch ' + hz(P.b) + '. Term: ' + P.a + 'n + ' + P.b + '.'],
        solution: 'Figur 1: ' + c[0] + ', Figur 2: ' + c[1] + ', Figur 3: ' + c[2] + ' Hölzer. Pro Figur kommen ' + P.a + ' Hölzer dazu. Hinzu kommt bei jeder Figur noch ' + (P.b === 1 ? 'ein festes Holz' : P.b + ' feste Hölzer') + '.<br>Term: <b>' + P.a + 'n + ' + P.b + '</b><br>Figur ' + k + ': ' + P.a + ' · ' + k + ' + ' + P.b + ' = <b>' + cnt + '</b> Hölzer.',
        verify: function () { if (sticks(kind, k).length !== cnt) return 'Zählung Figur k'; for (var n = 1; n <= 3; n++) if (c[n - 1] !== P.a * n + P.b) return 'Zählung Figur ' + n; return true; },
        mistakes: function (v) { if (M.termEq(v[1], P.a + 'n')) return 'Der Zuwachs ' + P.a + 'n stimmt. Prüfe mit Figur 1: ' + P.a + ' · 1 = ' + P.a + ', es sind aber ' + c[0] + ' Hölzer.'; if (M.termEq(v[1], c[0] + 'n')) return c[0] + 'n würde bedeuten, dass jede Figur ' + c[0] + ' neue Hölzer bekommt. Manche Hölzer werden aber gemeinsam genutzt. Wie viele kommen wirklich dazu?'; var y = M.parseNum(v[0]); if (y !== null && y === c[0] * k) return 'Nicht jede Figur braucht ' + c[0] + ' neue Hölzer, weil benachbarte Figuren Hölzer teilen. Pro Schritt kommen ' + P.a + ' dazu.'; return null; } };
    },
    situation: function (lvl) {
      var s = situation(lvl), val = s.a * s.x0 + s.b;
      return { src: lin(s.a, s.b), skill: 'Term zu einer Sachsituation', level: lvl, q: s.t + '<br>a) Gib den Term an.<br>b) ' + s.ask,
        inputs: [{ kind: 'term', label: 'a) Term mit x', answer: lin(s.a, s.b), placeholder: 'z. B. 5x + 2' }, { kind: 'num', label: 'b) Ergebnis', answer: val, unit: s.unit }],
        hints: [s.why[0], s.why[1], 'Setze für b) x = ' + s.x0 + ' in deinen Term ein.'],
        solution: 'Term: <b>' + linH(s.a, s.b) + '</b><br>Für x = ' + s.x0 + ': ' + T(s.a < 0 ? s.b + ' − ' + (-s.a) + ' · ' + s.x0 : (s.a + ' · ' + s.x0 + (s.b ? ' + ' + s.b : ''))) + ' = <b>' + M.fmtNum(val) + ' ' + s.unit + '</b>',
        verify: function () { var t = M.parseTerm(lin(s.a, s.b)); return Math.abs(M.evalTree(t, { x: s.x0 }) - val) < 1e-9 ? true : 'Wert'; },
        mistakes: function (v) { if (s.b && M.termEq(v[0], lin(s.a, 0))) return 'Der Teil mit x stimmt. Es fehlt aber noch der feste Betrag ' + s.b + '.'; if (s.a < 0 && M.termEq(v[0], lin(-s.a, -s.b))) return 'Achte auf die Reihenfolge: Vom Startwert ' + s.b + ' wird etwas abgezogen.'; return null; } };
    },
    umfang: function (lvl) {
      var tri = lvl >= 3 ? true : lvl === 1 ? false : Math.random() < 0.5, d = M.rnd(2, 9), g, a, b, sides, svg;
      if (!tri) {
        a = 4; b = 2 * d; sides = ['x + ' + d, 'x'];
        svg = '<svg class="viz" viewBox="0 0 300 160" role="img" aria-label="Rechteck" style="max-width:320px"><rect x="60" y="20" width="190" height="100" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2.5"/><text x="155" y="140" font-size="15" font-weight="700" text-anchor="middle" fill="' + LINE + '">' + sides[0] + '</text><text x="52" y="75" font-size="15" font-weight="700" text-anchor="end" fill="' + LINE + '">' + sides[1] + '</text><text x="296" y="156" font-size="10" text-anchor="end" fill="#5a5670">Skizze nicht maßstabsgetreu</text></svg>';
        g = 'Das Rechteck ist (x + ' + d + ') cm lang und x cm breit.';
      } else {
        var e = M.rnd(2, 6); if (e === d) e = d + 1;
        a = 4; b = d + e; sides = ['2x', 'x + ' + d, 'x + ' + e];
        svg = '<svg class="viz" viewBox="0 0 300 170" role="img" aria-label="Dreieck" style="max-width:320px"><polygon points="40,135 260,135 110,25" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2.5" stroke-linejoin="round"/><text x="150" y="156" font-size="15" font-weight="700" text-anchor="middle" fill="' + LINE + '">2x</text><text x="66" y="76" font-size="15" font-weight="700" text-anchor="end" fill="' + LINE + '">x + ' + d + '</text><text x="192" y="76" font-size="15" font-weight="700" fill="' + LINE + '">x + ' + e + '</text><text x="296" y="168" font-size="10" text-anchor="end" fill="#5a5670">Skizze nicht maßstabsgetreu</text></svg>';
        g = 'Die Seiten des Dreiecks sind 2x cm, (x + ' + d + ') cm und (x + ' + e + ') cm lang.';
      }
      var src = tri ? '2x+(x+' + d + ')+(x+' + (b - d) + ')' : '2*(x+' + d + ')+2*x';
      return { src: src, skill: 'Umfang als Term', level: lvl, q: g + ' Stelle einen Term für den Umfang u auf und fasse so weit wie möglich zusammen.' + svg,
        inputs: [{ kind: 'term', label: 'u =', answer: lin(a, b), form: 'simplified', maxTerms: 2, placeholder: 'z. B. 4x + 6' }],
        hints: ['Der Umfang ist die Summe <b>aller</b> Seitenlängen.', tri ? 'u = 2x + (x + ' + d + ') + (x + ' + (b - d) + ').' : 'Ein Rechteck hat zwei lange und zwei kurze Seiten: u = (x + ' + d + ') + (x + ' + d + ') + x + x.', 'Fasse die x zusammen und dann die Zahlen.'],
        solution: (tri ? 'u = 2x + x + ' + d + ' + x + ' + (b - d) : 'u = x + ' + d + ' + x + ' + d + ' + x + x') + ' = <b>' + linH(a, b) + '</b>',
        mistakes: function (v) { if (!tri && M.termEq(v[0], lin(2, d))) return 'Du hast nur zwei Seiten addiert. Ein Rechteck hat vier Seiten.'; if (M.termEq(v[0], lin(a + b, 0))) return 'x-Glieder und Zahlen darfst du nicht zusammenfassen. ' + a + 'x und ' + b + ' bleiben getrennt.'; return null; } };
    },
    tabelleTerm: function (lvl) {
      var a = M.rnd(2, 6), b = lvl >= 3 ? M.nz(-4, 6) : M.rnd(1, 7), ns = [1, 2, 3, 4, 5];
      var tab = '<table class="tab"><tr><th>Figur n</th>' + ns.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '</tr><tr><th>Plättchen</th>' + ns.map(function (n) { return '<td>' + (a * n + b) + '</td>'; }).join('') + '</tr></table>';
      return { src: a + '*n+(' + b + ')', skill: 'Term aus einer Tabelle', level: lvl, q: 'Ein Plättchenmuster wächst gleichmäßig. Die Tabelle zeigt die Anzahl der Plättchen.' + tab + 'Gib einen Term für die Anzahl der Plättchen in Figur n an.',
        inputs: [{ kind: 'term', label: 'Term mit n', answer: lin(a, b, 'n'), placeholder: 'z. B. 3n + 2' }],
        hints: ['Um wie viel wächst die Anzahl von Figur zu Figur?', 'Es kommen immer ' + a + ' Plättchen dazu. Also steht ' + a + 'n im Term.', a + ' · 1 = ' + a + ', in der Tabelle steht bei n = 1 aber ' + (a + b) + '. Du musst also noch ' + (b > 0 ? b + ' addieren' : (-b) + ' abziehen') + '.'],
        solution: 'Zuwachs pro Figur: ' + a + '. Bei n = 1: ' + a + ' · 1 ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ' = ' + (a + b) + '.<br>Term: <b>' + linH(a, b, 'n') + '</b>. Kontrolle mit n = 5: ' + a + ' · 5 ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ' = ' + (5 * a + b) + '.',
        verify: function () { var t = M.parseTerm(lin(a, b, 'n')); return ns.every(function (n) { return M.evalTree(t, { n: n }) === a * n + b; }) ? true : 'Tabelle'; },
        mistakes: function (v) { if (M.termEq(v[0], (a + b) + 'n')) return 'Dann hätte Figur 2 schon ' + 2 * (a + b) + ' Plättchen. Es kommen aber pro Figur nur ' + a + ' dazu.'; if (M.termEq(v[0], 'n+' + a)) return 'Vertauscht? Der Zuwachs ' + a + ' gehört vor das n.'; return null; } };
    },
    passt: function (lvl) {
      var kind = M.pick(['quadrate', 'dreiecke']), P = PATTERNS[kind], A = P.a;
      var good = kind === 'quadrate' ? [['3n+1', '3n + 1'], ['1+3n', '1 + 3n'], ['4+3(n-1)', '4 + 3(n − 1)'], ['n+n+(n+1)', 'n + n + (n + 1)']] : [['2n+1', '2n + 1'], ['1+2n', '1 + 2n'], ['3+2(n-1)', '3 + 2(n − 1)'], ['n+(n+1)', 'n + (n + 1)']];
      var bad = kind === 'quadrate' ? [['4n', '4n'], ['3n+3', '3n + 3'], ['4+3n', '4 + 3n']] : [['3n', '3n'], ['2n+3', '2n + 3'], ['3+2n', '3 + 2n']];
      var w = M.pick(bad), opts = M.shuffle(M.shuffle(good).slice(0, 3).map(function (x) { return [x, true]; }).concat([[w, false]]));
      return { skill: 'Gleichwertige Terme zu einem Muster', level: 3, q: 'Vier Kinder haben einen Term für die Anzahl der Hölzer in Figur n aufgestellt.' + patternSvg(kind) + 'Drei Terme sind richtig. Welcher Term ist <b>falsch</b>?',
        inputs: [{ kind: 'mc', label: 'Der falsche Term', options: opts.map(function (o) { return T(o[0][1]); }), answer: opts.findIndex(function (o) { return !o[1]; }) }],
        hints: ['Ein richtiger Term muss für <b>jede</b> Figur stimmen. Zähle die Hölzer in Figur 1, 2 und 3.', 'Setze n = 1, n = 2 und n = 3 in jeden Term ein und vergleiche.', 'Figur 2 hat ' + (A * 2 + 1) + ' Hölzer. Welcher Term ergibt für n = 2 etwas anderes?'],
        solution: 'Falsch ist <b>' + T(w[1]) + '</b>. Für n = 2 ergibt sich ' + M.evalTree(M.parseTerm(w[0]), { n: 2 }) + ', Figur 2 hat aber ' + (A * 2 + 1) + ' Hölzer. Die anderen Terme sind gleichwertig zu ' + A + 'n + 1. Sie beschreiben nur verschiedene Arten zu zählen.',
        verify: function () { var ok = opts.every(function (o) { return M.termEq(o[0][0], A + 'n+1') === o[1]; }); return ok && sticks(kind, 2).length === 2 * A + 1 ? true : 'Terme'; } };
    },
    rahmen: function () {
      var k = M.rnd(10, 30), T0 = 4 * k + 4;
      return { src: '(n+2)*(n+2)-n*n', skill: 'Muster: Term aufstellen und rückwärts denken', level: 3, q: 'Um ein Quadrat aus n · n hellen Plättchen wird ein Rahmen aus orangen Plättchen gelegt.' + rahmenSvg([1, 2, 3]) + 'a) Gib einen Term für die Anzahl der orangen Plättchen an.<br>b) Für einen Rahmen stehen genau ' + T0 + ' orange Plättchen bereit. Wie groß ist n?',
        inputs: [{ kind: 'term', label: 'a) Term mit n', answer: '4n+4', placeholder: 'z. B. 4n + 4' }, { kind: 'num', label: 'b) n =', answer: k }],
        hints: ['Zähle: n = 1 hat 8, n = 2 hat 12, n = 3 hat 16 orange Plättchen.', 'An jeder der vier Seiten liegen n Plättchen, dazu kommen 4 Eckplättchen: 4n + 4.', 'Für b) gilt 4n + 4 = ' + T0 + '. Rechne rückwärts: ' + T0 + ' − 4 = ' + (T0 - 4) + ', dann : 4.'],
        solution: 'An jeder Seite liegen n Plättchen, dazu die 4 Ecken: <b>4n + 4</b>. Andere Zählweisen wie 4(n + 1) oder (n + 2) · (n + 2) − n · n sind gleichwertig.<br>b) 4n + 4 = ' + T0 + ' ⇒ 4n = ' + (T0 - 4) + ' ⇒ n = <b>' + k + '</b>.',
        verify: function () { for (var n = 1; n <= 5; n++) if (rahmenZaehlen(n) !== 4 * n + 4) return 'Rahmen'; return rahmenZaehlen(k) === T0 ? true : 'k'; },
        mistakes: function (v) { if (M.termEq(v[0], '4n')) return 'Die Ecken fehlen noch. An jeder Ecke liegt ein zusätzliches Plättchen.'; return null; } };
    }
  };

  return {
    id: '007', title: 'Terme aufstellen', bereich: 'Terme', minutes: '45 bis 60',
    vorkenntnisse: 'Terme mit Variablen verstehen, Werte einsetzen (Modul 006)',
    lead: 'Wie viele Streichhölzer braucht die hundertste Figur? Du lernst, Texte, Muster und Alltagssituationen in Terme zu übersetzen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/-BjRGoGpK9k', title: 'Textaufgaben TERME', ch: 'MathemaTrick' }, html: '<p>Jonas legt mit Streichhölzern Quadrate in eine Reihe. Für ein Quadrat braucht er 4 Hölzer, für zwei Quadrate 7 Hölzer, für drei Quadrate 10 Hölzer.</p>' + patternSvg('quadrate') + '<p class="note">Wie viele Hölzer braucht er für 50 Quadrate? Musst du dafür wirklich alle 50 Figuren legen?</p><p>Mit einem <b>Term</b> kannst du die Anzahl für jede Figur sofort ausrechnen. In diesem Modul lernst du, solche Terme selbst aufzustellen.</p>' },
    ziele: ['Ich übersetze Wörter wie Summe, Differenz, Produkt und Quotient in Rechenzeichen.', 'Ich schreibe kurze Texte als Term mit einer Variablen.', 'Ich stelle einen Term zu einem wachsenden Muster auf.', 'Ich beschreibe Alltagssituationen mit einem Term und rechne damit.', 'Ich erkenne, dass verschiedene Terme dasselbe Muster beschreiben können.'],
    fachwoerter: [['Variable', 'Ein Buchstabe wie x oder n. Er steht als Platzhalter für eine Zahl.'], ['Term', 'Ein Rechenausdruck aus Zahlen, Variablen und Rechenzeichen, zum Beispiel 3n + 1.'], ['Summe, Differenz', 'Ergebnis einer Addition (Plus) und einer Subtraktion (Minus).'], ['Produkt, Quotient', 'Ergebnis einer Multiplikation (mal) und einer Division (geteilt).'], ['Gleichwertige Terme', 'Terme, die für jede eingesetzte Zahl denselben Wert haben.']],
    diagnose: [
      { q: 'Was bedeutet 3x?', options: ['3 · x', '3 + x', 'x hoch 3', 'Weiß ich noch nicht'], answer: 0, why: 'Zwischen Zahl und Variable steht ein unsichtbares Malzeichen: 3x = 3 · x.', review: 'Terme verstehen (Modul 006)' },
      { q: 'Welchen Wert hat 2x + 1 für x = 4?', options: ['9', '25', '7', 'Weiß ich noch nicht'], answer: 0, why: '2 · 4 + 1 = 8 + 1 = 9.', review: 'Werte von Termen berechnen (Modul 006)' },
      { q: 'Was ist das Dreifache von 7?', options: ['21', '10', '73', 'Weiß ich noch nicht'], answer: 0, why: 'Das Dreifache heißt mal 3: 3 · 7 = 21.', review: 'Rechenwörter: Doppelte, Dreifache, Hälfte' },
      { q: 'Was ist die Differenz aus 10 und 4?', options: ['6', '14', '40', 'Weiß ich noch nicht'], answer: 0, why: 'Differenz heißt Minus: 10 − 4 = 6.', review: 'Fachwörter der Grundrechenarten' }],
    erklaerung:
      '<h3>1. Vom Text zum Term</h3><p>Viele Rechenwörter kennst du schon. Du übersetzt sie in Rechenzeichen:</p>' +
      '<table class="tab"><tr><th>Wort</th><th>Zeichen</th><th>Beispiel</th></tr><tr><td>Summe, vermehrt um, addiert</td><td>+</td><td>die Summe aus x und 5: x + 5</td></tr><tr><td>Differenz, vermindert um</td><td>−</td><td>x vermindert um 3: x − 3</td></tr><tr><td>Produkt, das Dreifache</td><td>·</td><td>das Dreifache von x: 3x</td></tr><tr><td>Quotient, die Hälfte</td><td>:</td><td>die Hälfte von x: x : 2</td></tr></table>' +
      '<p>Achte auf die <b>Reihenfolge</b>. „Die Differenz aus x und 3“ ist x − 3, aber „3 vermindert um x“ ist 3 − x. Wird eine ganze Summe multipliziert, brauchst du eine <b>Klammer</b>: das Doppelte der Summe aus x und 4 ist 2(x + 4).</p>' +
      '<h3>2. Muster beschreiben</h3><p>Bei den Streichholz-Quadraten kommen pro Figur immer <b>3</b> Hölzer dazu. Figur 1 hat 4 Hölzer, also eines mehr als 3 · 1.</p>' +
      '<div class="merk"><b>Merke:</b> So findest du einen Term zu einem gleichmäßig wachsenden Muster:<br>1. Bestimme den <b>Zuwachs</b> von Figur zu Figur. Er steht vor dem n.<br>2. Vergleiche mit Figur 1 und ergänze die fehlende <b>Zahl</b>.<br>3. Prüfe den Term mit einer weiteren Figur.<br><span class="big-math">Hölzer = 3n + 1</span></div>' +
      '<h3>3. Situationen aus dem Alltag</h3><p>Ein Kinobesuch kostet 8 € pro Karte und einmalig 2 € Buchungsgebühr. Für x Karten zahlst du <b>8x + 2</b> Euro. Der Teil, der sich mit jeder Karte ändert, steht beim x. Der feste Betrag steht allein.</p>' +
      '<p class="note"><b>Eingabe-Tipp:</b> Schreibe 3n + 1 oder 2(x + 4). Ein Malzeichen ist nicht nötig. Geteilt schreibst du mit /, zum Beispiel x/2.</p>',
    entdecken: {
      html: '<p>Wähle ein Muster und verändere die Figurnummer n. Beobachte, wie viele Hölzer jeweils dazukommen.</p><div class="ctl"><label>Muster <select id="e_k"><option value="quadrate">Quadrate</option><option value="dreiecke">Dreiecke</option><option value="haeuser">Häuser</option></select></label><label>Figur n = <b id="e_nv"></b> <input type="range" id="e_n" min="1" max="8" step="1" value="2"></label></div><div id="e_fig"></div><div id="e_tab"></div><p class="big-math" id="e_term"></p>',
      init: function (root, done) {
        var cnt = 0, K = root.querySelector('#e_k'), N = root.querySelector('#e_n');
        function draw() {
          var kind = K.value, n = +N.value, P = PATTERNS[kind], u = 26, w = P.w(n) * u + 28;
          root.querySelector('#e_nv').textContent = n;
          root.querySelector('#e_fig').innerHTML = '<svg class="viz" viewBox="0 0 ' + Math.max(w, 120) + ' ' + (P.h * u + 28) + '" role="img" aria-label="Figur ' + n + '" style="max-width:' + Math.min(520, Math.max(w, 120) * 1.3) + 'px">' + figSvg(kind, n, 14, 14, u) + '</svg>';
          var rows = '';
          for (var i = 1; i <= n; i++) rows += '<td>' + sticks(kind, i).length + '</td>';
          root.querySelector('#e_tab').innerHTML = '<table class="tab"><tr><th>Figur</th>' + Array.apply(null, Array(n)).map(function (_, i) { return '<td>' + (i + 1) + '</td>'; }).join('') + '</tr><tr><th>Hölzer</th>' + rows + '</tr></table>';
          root.querySelector('#e_term').innerHTML = 'Figur ' + n + ': ' + P.a + ' · ' + n + ' + ' + P.b + ' = ' + (P.a * n + P.b) + ' Hölzer';
        }
        function ch() { draw(); cnt++; if (cnt >= 3) done('Genau: Bei jedem Muster kommt pro Figur immer gleich viel dazu. Dieser Zuwachs steht im Term vor dem n.'); }
        K.addEventListener('change', ch); N.addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Streichholz-Häuser', q: 'Jonas legt Häuser aus Streichhölzern in eine Reihe. Stelle einen Term für die Anzahl der Hölzer auf und berechne, wie viele Hölzer er für 20 Häuser braucht.' + patternSvg('haeuser'),
      steps: ['Hölzer zählen: Figur 1 hat 6, Figur 2 hat 11, Figur 3 hat 16 Hölzer.', 'Zuwachs bestimmen: Von Figur zu Figur kommen immer 5 Hölzer dazu (Dach, Boden, Decke und eine Wand). Im Term steht 5n.', 'Fehlende Zahl ergänzen: 5 · 1 = 5, Figur 1 hat aber 6 Hölzer. Es kommt 1 dazu. Term: <b>5n + 1</b>.', 'Einsetzen: Für n = 20 ergibt sich 5 · 20 + 1 = <b>101</b> Hölzer.', 'Kontrolle mit Figur 3: 5 · 3 + 1 = 16. Das stimmt mit dem Bild überein.'] },
    tasks: { gen: gen, plan: { G: ['mcText:1', 'text1:1', 'situation:1', 'muster:1'], S: ['text1:1', 'mcText:2', 'situation:2', 'muster:2', 'umfang:2'], E: ['text1:2', 'situation:2', 'muster:3', 'umfang:3', 'tabelleTerm:3', 'passt:3'] },
      extra: 'rahmen', test: ['mcText:1', 'text1:2', 'situation:2', 'muster:2', 'umfang:2', 'tabelleTerm:2'] },
    lerncheck: ['Ich übersetze Rechenwörter in einen Term.', 'Ich stelle einen Term zu einem wachsenden Muster auf.', 'Ich beschreibe eine Alltagssituation mit einem Term.', 'Ich prüfe einen Term, indem ich Zahlen einsetze.']
  };
})();
