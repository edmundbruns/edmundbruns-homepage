/* Modul 025 · Lineare Zusammenhänge (Klasse 7) */
var MODULE = (function () {
  var fmt = M.fmtNum;
  var C = { line: '#115e59', fill: '#e6f4f1', acc: '#d97706', hl: '#0f766e', two: '#1d4ed8', grid: '#d5ece7', txt: '#1c1830', mute: '#5a5670' };
  function par(v) { return v < 0 ? '(' + sg(v) + ')' : sg(v); }
  function sg(v) { return v < 0 ? '−' + fmt(-v) : fmt(v); }
  /* Regel als Text: y = S + z · x */
  function rule(S, z, yv) { yv = yv || 'y'; var zs = Math.abs(z) === 1 ? 'x' : fmt(Math.abs(z)) + ' · x'; if (S === 0) return yv + ' = ' + (z < 0 ? '−' : '') + zs; return yv + ' = ' + sg(S) + (z < 0 ? ' − ' : ' + ') + zs; }
  function ruleStr(S, z) { var zs = Math.abs(z) + '*x'; if (S === 0) return (z < 0 ? '-' : '') + zs; return S + (z < 0 ? '-' : '+') + zs; }
  function niceStep(span) { var c = [1, 2, 5, 10, 20, 25, 50]; for (var i = 0; i < c.length; i++) if (span / c[i] <= 12) return c[i]; return 100; }
  /* Koordinatensystem: o = {xmax, ymin, ymax, g (Gitterabstand y), xlab, ylab, lines:[{S,z,col,lab}], pts:[[x,y,col]], label} */
  function graph(o) {
    var W = 360, H = 270, L = 46, R = 16, T = 18, B = 40, xmax = o.xmax, ymin = o.ymin || 0, ymax = o.ymax, g = o.g || 1;
    function X(x) { return +(L + x / xmax * (W - L - R)).toFixed(1); } function Y(y) { return +(H - B - (y - ymin) / (ymax - ymin) * (H - T - B)).toFixed(1); }
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Graph eines linearen Zusammenhangs') + '" style="max-width:420px">';
    var nl = Math.round((ymax - ymin) / g), lstep = nl > 10 ? 2 : 1;
    for (var x = 0; x <= xmax; x++) s += '<line x1="' + X(x) + '" y1="' + Y(ymin) + '" x2="' + X(x) + '" y2="' + Y(ymax) + '" stroke="' + C.grid + '"/>';
    for (var k = 0; k <= nl; k++) { var yv = ymin + k * g; s += '<line x1="' + X(0) + '" y1="' + Y(yv) + '" x2="' + X(xmax) + '" y2="' + Y(yv) + '" stroke="' + C.grid + '"/>'; if (Math.round(yv / g) % lstep === 0) s += '<text x="' + (X(0) - 6) + '" y="' + (Y(yv) + 4) + '" font-size="11" text-anchor="end" fill="' + C.mute + '">' + sg(yv) + '</text>'; }
    for (var xx = 0; xx <= xmax; xx++) if (xmax <= 10 || xx % 2 === 0) s += '<text x="' + X(xx) + '" y="' + (Y(Math.max(ymin, Math.min(0, ymax))) + 15) + '" font-size="11" text-anchor="middle" fill="' + C.mute + '">' + xx + '</text>';
    var y0 = Math.max(ymin, Math.min(0, ymax));
    s += '<line x1="' + X(0) + '" y1="' + Y(y0) + '" x2="' + (X(xmax) + 8) + '" y2="' + Y(y0) + '" stroke="' + C.txt + '" stroke-width="1.6"/><line x1="' + X(0) + '" y1="' + (Y(ymin)) + '" x2="' + X(0) + '" y2="' + (Y(ymax) - 8) + '" stroke="' + C.txt + '" stroke-width="1.6"/>';
    s += '<text x="' + (X(xmax)) + '" y="' + (H - 6) + '" font-size="12" font-weight="700" text-anchor="end" fill="' + C.txt + '">' + (o.xlab || 'x') + '</text>';
    s += '<text x="' + (X(0) + 6) + '" y="' + (T - 4) + '" font-size="12" font-weight="700" fill="' + C.txt + '">' + (o.ylab || 'y') + '</text>';
    (o.lines || []).forEach(function (Ln, i) {
      var col = Ln.col || [C.hl, C.acc, C.two][i % 3], xa = 0, xb = xmax;
      if (Ln.z !== 0) { var xl = (ymin - Ln.S) / Ln.z, xh = (ymax - Ln.S) / Ln.z; xa = Math.max(0, Math.min(xl, xh)); xb = Math.min(xmax, Math.max(xl, xh)); }
      if (xb < xa) return;
      s += '<line x1="' + X(xa) + '" y1="' + Y(Ln.S + Ln.z * xa) + '" x2="' + X(xb) + '" y2="' + Y(Ln.S + Ln.z * xb) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
      if (Ln.lab) { var lx = xb - 0.3, ly = Ln.S + Ln.z * lx; s += '<text x="' + (X(lx) - 4) + '" y="' + (Y(ly) + (Ln.z >= 0 ? 18 : -8)) + '" font-size="13" font-weight="700" text-anchor="end" fill="' + col + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + Ln.lab + '</text>'; }
      if (Ln.dots) for (var d = 0; d <= Ln.dots; d++) { var yy = Ln.S + Ln.z * d; if (yy >= ymin && yy <= ymax) s += '<circle cx="' + X(d) + '" cy="' + Y(yy) + '" r="4.5" fill="' + col + '" stroke="#fff" stroke-width="1.5"/>'; }
      if (Ln.step != null) { var a = Ln.step, ya = Ln.S + Ln.z * a, yb = ya + Ln.z; s += '<path d="M' + X(a) + ' ' + Y(ya) + ' H' + X(a + 1) + ' V' + Y(yb) + '" fill="none" stroke="' + C.acc + '" stroke-width="2.5" stroke-dasharray="5 3"/><text x="' + (X(a + 1) + 6) + '" y="' + (Y((ya + yb) / 2) + 4) + '" font-size="12" font-weight="700" fill="#b45309" stroke="#fff" stroke-width="3" paint-order="stroke">' + (Ln.z > 0 ? '+' : '') + sg(Ln.z) + '</text>'; }
    });
    (o.pts || []).forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + (p[2] || C.acc) + '" stroke="#fff" stroke-width="1.5"/>'; });
    return s + '</svg>';
  }
  function autoGraph(S, z, xmax, extra) {
    extra = extra || {};
    var ys = [S, S + z * xmax, 0], lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), g = extra.g || niceStep(hi - lo);
    var o = { xmax: xmax, ymin: Math.floor(lo / g) * g, ymax: Math.ceil(hi / g) * g + (hi % g === 0 ? g : 0), g: g, lines: [{ S: S, z: z }] };
    for (var k in extra) if (k !== 'g') o[k] = extra[k];
    if (extra.line) for (var q in extra.line) o.lines[0][q] = extra.line[q];
    return graph(o);
  }
  function table(xs, ys, head, blank) {
    blank = blank || {};
    return '<div style="overflow-x:auto"><table class="tab"><tr><th>' + (head ? head[0] : 'x') + '</th>' + xs.map(function (x) { return '<td>' + sg(x) + '</td>'; }).join('') + '</tr><tr><th>' + (head ? head[1] : 'y') + '</th>' + ys.map(function (y, i) { return '<td>' + (blank[i] ? '<b style="color:#b45309">' + blank[i] + '</b>' : sg(y)) + '</td>'; }).join('') + '</tr></table></div>';
  }
  /* Sachzusammenhänge: S Startwert, z Zuwachs (negativ = Abnahme), g Gitterabstand im Graphen */
  var CTX = [
    { k: 'spar', S: [10, 15, 20, 25], z: [5, 10], x: 'Wochen', x1: 'Woche', u: '€', yl: 'Guthaben in €', xl: 'Wochen', w: 'das Guthaben', W: 'Guthaben',
      t: function (S, z) { return 'Lina hat ' + S + ' € im Sparschwein. Jede Woche legt sie ' + z + ' € dazu.'; } },
    { k: 'kerze', S: [16, 18, 20, 24], z: [-2, -4], x: 'Stunden', x1: 'Stunde', u: 'cm', yl: 'Höhe in cm', xl: 'Stunden', w: 'die Höhe der Kerze', W: 'Höhe',
      t: function (S, z) { return 'Eine Kerze ist ' + S + ' cm hoch. Jede Stunde brennt sie um ' + (-z) + ' cm herunter.'; } },
    { k: 'pflanze', S: [4, 6, 8, 10], z: [2, 4], x: 'Wochen', x1: 'Woche', u: 'cm', yl: 'Höhe in cm', xl: 'Wochen', w: 'die Höhe der Sonnenblume', W: 'Höhe',
      t: function (S, z) { return 'Eine Sonnenblume ist beim Einpflanzen ' + S + ' cm hoch. Jede Woche wächst sie um ' + z + ' cm.'; } },
    { k: 'rad', S: [4, 6, 8, 10], z: [2, 4], x: 'Stunden', x1: 'Stunde', u: '€', yl: 'Preis in €', xl: 'Stunden', w: 'der Preis', W: 'Preis',
      t: function (S, z) { return 'Ein Fahrradverleih verlangt ' + S + ' € Grundgebühr und ' + z + ' € für jede Stunde.'; } },
    { k: 'fass', S: [40, 50, 60, 80], z: [-5, -10], x: 'Minuten', x1: 'Minute', u: 'Liter', yl: 'Wasser in Liter', xl: 'Minuten', w: 'die Wassermenge im Fass', W: 'Wassermenge',
      t: function (S, z) { return 'In einem Regenfass sind ' + S + ' Liter Wasser. Jede Minute fließen ' + (-z) + ' Liter ab.'; } }];
  function pickCtx(only) { var c = M.pick(only ? CTX.filter(function (x) { return only.indexOf(x.k) >= 0; }) : CTX); var S = M.pick(c.S), z = M.pick(c.z); return { c: c, S: S, z: z }; }
  function zuw(z, c) { return (z > 0 ? 'Zuwachs ' : 'Abnahme ') + Math.abs(z) + ' ' + c.u + ' pro ' + c.x1; }
  function numIn(ans, label, unit) { var o = { kind: 'num', answer: ans, label: label }; if (unit) o.unit = unit; return o; }

  var gen = {
    /* Tabelle ergänzen */
    tabelle: function (lvl) {
      var P = pickCtx(), c = P.c, S = P.S, z = P.z, xs = [0, 1, 2, 3, 4, 5].filter(function (x) { return S + z * x >= 0; });
      if (xs.length < 5) return gen.tabelle(lvl);
      var ys = xs.map(function (x) { return S + z * x; }), bl = lvl >= 2 ? [0, xs.length - 1] : [2, xs.length - 1];
      var blank = {}; blank[bl[0]] = 'a'; blank[bl[1]] = 'b';
      var a = ys[bl[0]], b = ys[bl[1]];
      return { skill: 'Wertetabelle ergänzen', q: c.t(S, z) + ' Ergänze die Tabelle.' + table(xs, ys, [c.x, c.W + ' in ' + c.u], blank),
        inputs: [numIn(a, 'a =', c.u), numIn(b, 'b =', c.u)],
        hints: ['Von Spalte zu Spalte ändert sich der Wert immer um denselben Betrag: ' + (z > 0 ? '+' : '−') + Math.abs(z) + ' ' + c.u + '.', bl[0] === 0 ? 'a ist der Startwert bei 0 ' + c.x + '. Rechne vom Wert bei 1 ' + c.x1 + ' einen Schritt zurück: ' + sg(ys[1]) + (z > 0 ? ' − ' : ' + ') + Math.abs(z) + '.' : 'a steht bei ' + xs[bl[0]] + ' ' + c.x + '. Rechne vom Wert davor weiter: ' + sg(ys[bl[0] - 1]) + (z > 0 ? ' + ' : ' − ') + Math.abs(z) + '.', 'b steht bei ' + xs[bl[1]] + ' ' + c.x + ': ' + S + (z > 0 ? ' + ' : ' − ') + xs[bl[1]] + ' · ' + Math.abs(z) + '.'],
        solution: 'Startwert ' + S + ' ' + c.u + ', ' + zuw(z, c) + '. a = ' + sg(a) + ' ' + c.u + ', b = ' + S + (z > 0 ? ' + ' : ' − ') + xs[bl[1]] + ' · ' + Math.abs(z) + ' = ' + sg(b) + ' ' + c.u + '.',
        mistakes: function (v) { var A = M.parseNum(v[0]), Bv = M.parseNum(v[1]); if (Bv !== null && (Bv === b + z || Bv === b - z)) return 'Zähle die Schritte genau: Von 0 bis ' + xs[bl[1]] + ' sind es ' + xs[bl[1]] + ' Schritte.'; if (A !== null && bl[0] === 0 && A === ys[1] + z) return 'Beim Startwert musst du einen Schritt <b>zurück</b> rechnen, also den Zuwachs abziehen.'; return null; },
        verify: function () { for (var i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] !== z) return 'Zuwachs nicht konstant'; return ys[0] === S ? true : 'Startwert falsch'; } };
    },
    /* Startwert und Zuwachs aus einer Tabelle */
    regel: function (lvl) {
      var z = M.nz(-4, 4), S = M.rnd(-6, 12), step = lvl >= 3 ? 2 : 1, x0 = lvl >= 2 ? 1 : 0;
      var xs = [0, 1, 2, 3, 4].map(function (i) { return x0 + i * step; }), ys = xs.map(function (x) { return S + z * x; });
      return { skill: 'Startwert und Zuwachs aus der Tabelle', q: 'Die Tabelle gehört zu einem linearen Zusammenhang. Bestimme den Startwert (y bei x = 0) und den Zuwachs, wenn x um 1 größer wird.' + table(xs, ys),
        inputs: [numIn(S, 'Startwert'), numIn(z, 'Zuwachs pro Schritt')],
        hints: [step === 2 ? 'Achtung: x wird hier immer um 2 größer. Der Zuwachs von Spalte zu Spalte gehört also zu 2 Schritten.' : 'Berechne den Unterschied zweier benachbarter y-Werte: ' + sg(ys[1]) + ' − ' + par(ys[0]) + ' = ' + sg(ys[1] - ys[0]) + '.',
          step === 2 ? 'Von Spalte zu Spalte ändert sich y um ' + sg(2 * z) + '. Pro Schritt sind das ' + sg(2 * z) + ' : 2 = ' + sg(z) + '.' : 'Ein Abnehmen bedeutet einen negativen Zuwachs.',
          x0 === 0 ? 'Der Startwert steht direkt unter x = 0.' : 'x = 0 fehlt in der Tabelle. Rechne von x = ' + xs[0] + ' aus ' + xs[0] + ' Schritt' + (xs[0] > 1 ? 'e' : '') + ' zurück: ' + sg(ys[0]) + ' − ' + par(z) + ' · ' + xs[0] + '.'],
        solution: 'Zuwachs pro Schritt: ' + (step === 2 ? '(' + sg(ys[1]) + ' − ' + par(ys[0]) + ') : 2 = ' : sg(ys[1]) + ' − ' + par(ys[0]) + ' = ') + sg(z) + '. Startwert: ' + (x0 ? sg(ys[0]) + ' − ' + par(z) + ' · ' + xs[0] + ' = ' : '') + sg(S) + '. Regel: ' + rule(S, z) + '.',
        mistakes: function (v) { var s = M.parseNum(v[0]), zz = M.parseNum(v[1]); if (zz !== null && step === 2 && zz === 2 * z) return 'x wächst hier um 2. Teile den Unterschied der y-Werte noch durch 2.'; if (zz !== null && zz === -z) return 'Achte auf das Vorzeichen: Werden die y-Werte kleiner, ist der Zuwachs negativ.'; if (s !== null && x0 && s === ys[0]) return 'Das ist der y-Wert bei x = ' + xs[0] + '. Der Startwert gehört zu x = 0. Rechne zurück.'; return null; },
        verify: function () { return xs.every(function (x, i) { return ys[i] === S + z * x; }) && (ys[1] - ys[0]) / step === z ? true : 'Tabelle passt nicht'; } };
    },
    /* Startwert und Zuwachs aus dem Graphen */
    graph: function (lvl) {
      var P = pickCtx(lvl >= 2 ? null : ['spar', 'pflanze', 'rad']), c = P.c, S = P.S, z = P.z, xmax = 6;
      if (S + z * xmax < 0) xmax = Math.floor(S / -z);
      var gg = M.gcd(S, z), g = [10, 5, 2, 1].filter(function (d) { return gg % d === 0 && Math.max(S, S + z * xmax) / d <= 20; })[0] || 1;
      return { skill: 'Startwert und Zuwachs am Graphen', q: 'Der Graph zeigt ' + c.w + ' (' + c.yl + ') in Abhängigkeit von der Zeit (' + c.xl + '). Lies den Startwert und die Änderung pro ' + c.x1 + ' ab. Gib eine Abnahme mit Minus an.' + autoGraph(S, z, xmax, { g: g, xlab: c.xl, ylab: c.yl, line: { dots: xmax } }),
        inputs: [numIn(S, 'Startwert', c.u), numIn(z, 'Änderung pro ' + c.x1, c.u)],
        hints: ['Der Startwert ist der Wert bei 0 ' + c.x + ', also dort, wo der Graph die senkrechte Achse trifft.', 'Gehe vom Startpunkt eine ' + c.x1 + ' nach rechts. Um wie viel ist der Graph gestiegen oder gefallen?', 'Bei 1 ' + c.x1 + ' ist der Wert ' + sg(S + z) + ' ' + c.u + '. Die Änderung ist ' + sg(S + z) + ' − ' + S + '.'],
        solution: 'Startwert: ' + S + ' ' + c.u + '. Bei 1 ' + c.x1 + ': ' + sg(S + z) + ' ' + c.u + ', also Änderung ' + sg(z) + ' ' + c.u + ' pro ' + c.x1 + '.' + autoGraph(S, z, xmax, { g: g, xlab: c.xl, ylab: c.yl, line: { step: 0 } }),
        mistakes: function (v) { var zz = M.parseNum(v[1]); if (zz !== null && zz === -z) return 'Achte auf das Vorzeichen: Fällt der Graph, ist die Änderung negativ.'; if (zz !== null && zz === S + z) return 'Gefragt ist die Änderung, nicht der Wert nach 1 ' + c.x1 + '.'; return null; } };
    },
    /* Regel als Term aufstellen */
    term: function (lvl) {
      var P = pickCtx(), c = P.c, S = P.S, z = P.z;
      var y1 = S + z, y2 = S + 2 * z, src = '(' + (y2 - y1) + ')*x+(' + (y1 - (y2 - y1)) + ')';
      return { src: src, skill: 'Regel als Term aufstellen', q: c.t(S, z) + '<br>Stelle eine Regel auf: y ist ' + c.w + ' in ' + c.u + ', x ist die Anzahl der ' + c.x + '.',
        inputs: [{ kind: 'term', label: 'y =', answer: ruleStr(S, z), placeholder: 'z. B. 5 + 2x' }],
        hints: ['Eine Regel hat die Form: y = Startwert + Zuwachs · x.', 'Startwert: ' + S + '. Änderung pro ' + c.x1 + ': ' + sg(z) + '.', (z < 0 ? 'Bei einer Abnahme schreibst du Minus: y = Startwert − Abnahme · x. ' : '') + 'Setze die Zahlen ein und mache die Probe mit x = 1. Es muss ' + sg(S + z) + ' herauskommen.'],
        solution: rule(S, z) + '. Probe: Für x = 1 ergibt sich ' + S + (z < 0 ? ' − ' : ' + ') + Math.abs(z) + ' = ' + sg(S + z) + ' ' + c.u + '.',
        mistakes: function (v) { try { var t = M.parseTerm(v[0]), a = M.evalTree(t, { x: 0 }), b = M.evalTree(t, { x: 1 }) - a; if (a === z && b === S) return 'Du hast Startwert und Zuwachs vertauscht. Der Startwert steht allein, der Zuwachs wird mit x multipliziert.'; if (a === S && b === -z) return 'Achte auf das Vorzeichen: ' + (z < 0 ? 'Der Wert nimmt ab, also Minus.' : 'Der Wert nimmt zu, also Plus.'); } catch (e) { } return null; } };
    },
    /* Wert berechnen */
    wert: function (lvl) {
      var P = pickCtx(lvl >= 2 ? null : ['spar', 'pflanze', 'rad']), c = P.c, S = P.S, z = P.z, n;
      if (z > 0) n = M.rnd(6, lvl >= 2 ? 15 : 10); else { var mx = Math.floor(S / -z); if (mx < 4) return gen.wert(lvl); n = M.rnd(3, mx - 1); }
      var y = S + z * n;
      return { skill: 'Wert berechnen', q: c.t(S, z) + '<br>Berechne ' + c.w + ' nach <b>' + n + ' ' + c.x + '</b>.',
        inputs: [numIn(y, c.W, c.u)],
        hints: ['Regel: ' + rule(S, z) + '.', 'Setze x = ' + n + ' ein: ' + S + (z < 0 ? ' − ' : ' + ') + Math.abs(z) + ' · ' + n + '.', 'Punkt vor Strich: zuerst ' + Math.abs(z) + ' · ' + n + ' = ' + Math.abs(z) * n + '.'],
        solution: S + (z < 0 ? ' − ' : ' + ') + Math.abs(z) + ' · ' + n + ' = ' + S + (z < 0 ? ' − ' : ' + ') + Math.abs(z) * n + ' = ' + y + ' ' + c.u + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (x === z * n || x === -z * n) return 'Du hast den Startwert von ' + S + ' ' + c.u + ' vergessen.'; if (x === (S + z) * n) return 'Punkt vor Strich: Nur der Zuwachs wird mit ' + n + ' multipliziert, nicht der Startwert.'; return null; },
        verify: function () { var v = S; for (var i = 0; i < n; i++) v += z; return v === y ? true : 'Schrittweise anders'; } };
    },
    /* Wann wird ein Wert erreicht? */
    wann: function (lvl) {
      var P = pickCtx(), c = P.c, S = P.S, z = P.z, n;
      if (z > 0) n = M.rnd(4, lvl >= 3 ? 20 : 12); else { var mx = Math.floor(S / -z); n = M.rnd(2, mx); }
      var target = S + z * n;
      var ask = z > 0 ? 'Nach wie vielen ' + c.x + ' beträgt ' + c.w + ' ' + target + ' ' + c.u + '?' : (target === 0 ? 'Nach wie vielen ' + c.x + ' ist ' + (c.k === 'kerze' ? 'die Kerze ganz heruntergebrannt' : 'das Fass leer') + '?' : 'Nach wie vielen ' + c.x + ' beträgt ' + c.w + ' nur noch ' + target + ' ' + c.u + '?');
      return { skill: 'Rückwärts rechnen', q: c.t(S, z) + '<br>' + ask, inputs: [numIn(n, c.x)],
        hints: ['Wie viel muss sich der Wert insgesamt ändern? Von ' + S + ' auf ' + target + ' ' + c.u + '.', 'Das sind ' + Math.abs(target - S) + ' ' + c.u + '. Pro ' + c.x1 + ' ändert sich der Wert um ' + Math.abs(z) + ' ' + c.u + '.', 'Teile: ' + Math.abs(target - S) + ' : ' + Math.abs(z) + '.'],
        solution: 'Änderung insgesamt: ' + Math.abs(target - S) + ' ' + c.u + '. ' + Math.abs(target - S) + ' : ' + Math.abs(z) + ' = ' + n + '. Nach ' + n + ' ' + c.x + '. Probe: ' + S + (z < 0 ? ' − ' : ' + ') + Math.abs(z) + ' · ' + n + ' = ' + target + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && z > 0 && x === target / z && x !== n) return 'Du hast den Startwert nicht berücksichtigt. Ziehe zuerst den Startwert ' + S + ' ' + c.u + ' ab.'; return null; },
        verify: function () { return S + z * n === target && n > 0 ? true : 'Probe falsch'; } };
    },
    /* Welche Regel passt? (Auswahl) */
    regel_mc: function () {
      var S = M.rnd(2, 9), z = M.rnd(2, 5); if (S === z) S++;
      var xs = [0, 1, 2, 3], ys = xs.map(function (x) { return S + z * x; });
      var cand = [[rule(S, z), true], [rule(z, S), false], ['y = ' + S + ' · x + ' + (z + S), false], [rule(S, z + 1), false], ['y = ' + (S + z) + ' · x', false]];
      var seen = {}, opts = [];
      cand.forEach(function (o) { if (seen[o[0]] || opts.length >= 4) return; seen[o[0]] = 1; opts.push(o); });
      opts = M.shuffle(opts);
      return { skill: 'Passende Regel erkennen', level: 1, q: 'Welche Regel passt zur Tabelle?' + table(xs, ys), inputs: [{ kind: 'mc', label: 'Wähle die passende Regel', options: opts.map(function (o) { return o[0]; }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Der Startwert ist der y-Wert bei x = 0: ' + S + '.', 'Der Zuwachs pro Schritt ist ' + ys[1] + ' − ' + ys[0] + ' = ' + z + '.', 'Mache die Probe: Setze x = 2 ein. Es muss ' + ys[2] + ' herauskommen.'],
        solution: 'Startwert ' + S + ', Zuwachs ' + z + '. Also ' + rule(S, z) + '. Probe mit x = 2: ' + S + ' + ' + z + ' · 2 = ' + ys[2] + '.',
        verify: function () { var wrongOk = opts.filter(function (o) { return !o[1]; }).some(function (o) { var m = o[0].match(/y = (\d+) · x \+ (\d+)/); if (m) return xs.every(function (x, i) { return +m[1] * x + +m[2] === ys[i]; }); var m2 = o[0].match(/y = (\d+) · x$/); if (m2) return xs.every(function (x, i) { return +m2[1] * x === ys[i]; }); var m3 = o[0].match(/y = (\d+) \+ (\d+) · x/); return m3 && xs.every(function (x, i) { return +m3[1] + +m3[2] * x === ys[i]; }); }); return wrongOk ? 'falsche Option passt auch' : true; } };
    },
    /* Linearen Zusammenhang erkennen */
    erkennen: function (lvl) {
      var xs = [0, 1, 2, 3, 4], S = M.rnd(1, 6), z = M.rnd(2, 5);
      var lin = xs.map(function (x) { return S + z * x; });
      var dbl = xs.map(function (x) { return S * Math.pow(2, x); });
      var sq = xs.map(function (x) { return x * x + S; });
      var irr = lin.slice(); irr[3] += 1; irr[4] += 1;
      var cand = M.shuffle([[lin, true], [dbl, false], [sq, false], [irr, false]]);
      function row(ys) { return 'x: 0, 1, 2, 3, 4 → y: ' + ys.join(', '); }
      return { skill: 'Linear oder nicht?', q: 'Welche Tabelle gehört zu einem <b>linearen</b> Zusammenhang? Bei genau einer Tabelle wächst y bei jedem Schritt um denselben Wert.', inputs: [{ kind: 'mc', label: 'Wähle aus', options: cand.map(function (o) { return row(o[0]); }), answer: cand.findIndex(function (o) { return o[1]; }) }],
        hints: ['Berechne bei jeder Tabelle die Unterschiede benachbarter y-Werte.', 'Linear ist ein Zusammenhang nur, wenn alle Unterschiede gleich sind.', 'Bei der Tabelle mit ' + lin.slice(0, 2).join(', ') + ' … sind die Unterschiede immer ' + z + '. Prüfe sie bis zum Ende.'],
        solution: 'Linear: ' + row(lin) + '. Die Unterschiede sind immer ' + z + '. Bei den anderen Tabellen ändern sich die Unterschiede (zum Beispiel bei der Verdopplung: ' + dbl.slice(1).map(function (v, i) { return v - dbl[i]; }).join(', ') + ').',
        verify: function () { var cnt = cand.filter(function (o) { var d = o[0].slice(1).map(function (v, i) { return v - o[0][i]; }); return d.every(function (x) { return x === d[0]; }); }).length; return cnt === 1 ? true : 'nicht eindeutig: ' + cnt; } };
    },
    /* Zwei Angebote vergleichen (Weiterdenken) */
    vergleich: function () {
      for (var t = 0; t < 200; t++) {
        var z1 = M.rnd(2, 4), z2 = z1 + M.rnd(1, 3), n = M.rnd(3, 8), S2 = M.pick([0, 2, 4, 5]), S1 = S2 + (z2 - z1) * n;
        if (S1 > 30) continue;
        var cost = S1 + z1 * n;
        return { skill: 'Zwei Angebote vergleichen', level: 3, q: 'Zwei Fahrradverleihe im Vergleich:<br><b>Verleih A:</b> ' + S1 + ' € Grundgebühr und ' + z1 + ' € pro Stunde.<br><b>Verleih B:</b> ' + (S2 ? S2 + ' € Grundgebühr und ' : 'keine Grundgebühr, aber ') + z2 + ' € pro Stunde.<br>a) Nach wie vielen Stunden kosten beide gleich viel?<br>b) Wie viel kostet es dann?<br>c) Welcher Verleih ist günstiger, wenn du länger fährst?',
          inputs: [numIn(n, 'a) Stunden'), numIn(cost, 'b) Preis', '€'), { kind: 'mc', label: 'c) Bei längerer Fahrt ist günstiger', options: ['Verleih A', 'Verleih B', 'Beide sind immer gleich teuer.'], answer: 0 }],
          hints: ['Stelle zwei Regeln auf: A: y = ' + S1 + ' + ' + z1 + ' · x, B: y = ' + (S2 ? S2 + ' + ' : '') + z2 + ' · x.', 'B kostet pro Stunde ' + (z2 - z1) + ' € mehr, A hat ' + (S1 - S2) + ' € mehr Grundgebühr. Wie viele Stunden dauert es, bis B diesen Vorsprung aufgeholt hat?', 'Rechne ' + (S1 - S2) + ' : ' + (z2 - z1) + '. Setze das Ergebnis in eine der Regeln ein.'],
          solution: 'a) Unterschied der Grundgebühren: ' + (S1 - S2) + ' €. Unterschied pro Stunde: ' + (z2 - z1) + ' €. ' + (S1 - S2) + ' : ' + (z2 - z1) + ' = ' + n + ' Stunden. b) A: ' + S1 + ' + ' + z1 + ' · ' + n + ' = ' + cost + ' €, B: ' + (S2 ? S2 + ' + ' : '') + z2 + ' · ' + n + ' = ' + (S2 + z2 * n) + ' €. c) Danach ist A günstiger, weil A pro Stunde weniger kostet.' + graph({ xmax: Math.min(12, n + 4), ymin: 0, ymax: Math.ceil((S2 + z2 * Math.min(12, n + 4)) / niceStep(S2 + z2 * Math.min(12, n + 4))) * niceStep(S2 + z2 * Math.min(12, n + 4)), g: niceStep(S2 + z2 * Math.min(12, n + 4)), xlab: 'Stunden', ylab: 'Preis in €', lines: [{ S: S1, z: z1, lab: 'A', col: C.hl }, { S: S2, z: z2, lab: 'B', col: C.acc }], pts: [[n, cost, C.two]] }),
          mistakes: function (v) { var a = M.parseNum(v[0]); if (a !== null && a === (S1 - S2)) return 'Das ist der Unterschied der Grundgebühren in €. Teile ihn noch durch den Unterschied pro Stunde.'; return null; },
          verify: function () { return S1 + z1 * n === S2 + z2 * n && S1 + z1 * (n + 1) < S2 + z2 * (n + 1) ? true : 'Schnittpunkt falsch'; } };
      }
    }
  };

  return {
    id: '025', title: 'Lineare Zusammenhänge', bereich: 'Funktionen', minutes: '45 bis 60',
    vorkenntnisse: 'Koordinatensystem, Terme mit Variablen',
    lead: 'Eine Kerze brennt gleichmäßig ab, ein Sparschwein füllt sich jede Woche um denselben Betrag. Du lernst, solche Zusammenhänge mit Startwert und Zuwachs zu beschreiben.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/TKK-25nz-cE', title: 'Lineare Funktion zeichnen (y=mx+b) | Lehrerschmidt', ch: 'Lehrerschmidt' }, html: '<p>Jonas bekommt zum Geburtstag <b>20 €</b>. Er legt das Geld in sein Sparschwein und spart danach jede Woche <b>5 €</b> von seinem Taschengeld dazu.</p><p class="note">Wie viel Geld hat Jonas nach 4 Wochen? Und nach 10 Wochen? Kannst du eine Regel finden, mit der du es für jede Woche ausrechnen kannst?</p><p>Solche Zusammenhänge mit einem <b>Startwert</b> und einem gleichbleibenden <b>Zuwachs</b> heißen <b>lineare Zusammenhänge</b>. Ihr Graph ist immer eine Gerade.</p>' },
    ziele: ['Ich erkenne an einer Wertetabelle, ob ein Zusammenhang linear ist.', 'Ich bestimme Startwert und Zuwachs aus Tabelle, Graph und Text.', 'Ich ergänze Wertetabellen und zeichne den Graphen als Gerade.', 'Ich stelle eine Regel der Form y = Startwert + Zuwachs · x auf.', 'Ich berechne Werte und rechne rückwärts, wann ein Wert erreicht ist.'],
    fachwoerter: [['Linearer Zusammenhang', 'Wenn x um 1 größer wird, ändert sich y immer um denselben Wert. Der Graph ist eine Gerade.'], ['Startwert', 'Der Wert von y bei x = 0. Dort beginnt der Graph auf der senkrechten Achse.'], ['Zuwachs pro Schritt', 'Um so viel ändert sich y, wenn x um 1 größer wird. Bei einer Abnahme ist er negativ.'], ['Wertetabelle', 'Eine Tabelle, in der zu x-Werten die passenden y-Werte stehen.']],
    diagnose: [
      { q: 'Welcher Punkt liegt 3 Einheiten rechts und 5 Einheiten oberhalb vom Ursprung?', options: ['(3 | 5)', '(5 | 3)', '(3 | −5)', 'Weiß ich noch nicht'], answer: 0, why: 'Zuerst kommt der x-Wert (nach rechts), dann der y-Wert (nach oben).', review: 'Punkte im Koordinatensystem (Modul 024)' },
      { q: 'Welchen Wert hat der Term 4 + 3 · x für x = 5?', options: ['19', '35', '12', 'Weiß ich noch nicht'], answer: 0, why: 'Punkt vor Strich: 3 · 5 = 15, dann 4 + 15 = 19.', review: 'Terme mit Zahlen belegen (Modul 006)' },
      { q: 'Wie geht die Zahlenfolge 7, 10, 13, 16, … weiter?', options: ['19', '20', '18', 'Weiß ich noch nicht'], answer: 0, why: 'Es kommen immer 3 dazu: 16 + 3 = 19.', review: 'Zahlenfolgen und Muster' },
      { q: 'Was ist 12 − 3 · 4?', options: ['0', '36', '9', 'Weiß ich noch nicht'], answer: 0, why: 'Punkt vor Strich: 3 · 4 = 12, dann 12 − 12 = 0.', review: 'Punkt vor Strich (Modul 005)' }],
    erklaerung:
      '<h3>1. Startwert und Zuwachs</h3><p>Bei Jonas aus dem Einstieg steigt das Guthaben jede Woche um 5 €. In einer Wertetabelle sieht das so aus:</p>' + table([0, 1, 2, 3, 4], [20, 25, 30, 35, 40], ['Wochen', 'Guthaben in €']) +
      '<p>Von Spalte zu Spalte kommen immer <b>5 €</b> dazu. Der Wert bei 0 Wochen, also <b>20 €</b>, ist der Startwert.</p>' +
      '<div class="merk"><b>Merke:</b> Ein Zusammenhang ist <b>linear</b>, wenn sich y bei jedem Schritt von x um 1 um <b>denselben Wert</b> ändert. Dann gilt:<br><span class="big-math">y = Startwert + Zuwachs · x</span><br>Der Graph ist eine <b>Gerade</b>. Sie beginnt auf der senkrechten Achse beim Startwert.</div>' +
      '<p>Für Jonas gilt y = 20 + 5 · x. Nach 10 Wochen hat er 20 + 5 · 10 = 70 €.</p>' + autoGraph(20, 5, 6, { xlab: 'Wochen', ylab: 'Guthaben in €', line: { dots: 6, step: 2 }, label: 'Graph zum Sparschwein von Jonas' }) +
      '<h3>2. Abnahme</h3><p>Eine Kerze ist 20 cm hoch und brennt jede Stunde 2 cm ab. Der Zuwachs ist dann <b>negativ</b>: −2 cm pro Stunde. Die Regel lautet y = 20 − 2 · x. Die Gerade fällt.</p>' +
      '<h3>3. Startwert fehlt in der Tabelle</h3><p>Beginnt die Tabelle nicht bei x = 0, rechnest du zurück. Beispiel: Bei x = 1 ist y = 11, bei x = 2 ist y = 14. Der Zuwachs ist 3. Startwert: 11 − 3 = 8.</p>' +
      '<p class="note"><b>Eingabe-Tipp:</b> Eine Regel schreibst du so: 20 + 5x oder 20 − 2x.</p>',
    entdecken: {
      html: '<p>Stelle den Startwert und den Zuwachs ein. Beobachte die Tabelle und die Gerade.</p><div class="ctl"><label>Startwert: <b id="v_s"></b> <input type="range" id="r_s" min="0" max="10" step="1" value="2"></label><label>Zuwachs pro Schritt: <b id="v_z"></b> <input type="range" id="r_z" min="-3" max="4" step="1" value="1"></label></div><div id="e_tab"></div><div id="e_g"></div><p class="big-math" id="e_rule"></p><ul><li>Was ändert sich am Graphen, wenn du nur den Startwert veränderst?</li><li>Was passiert bei einem negativen Zuwachs? Und bei Zuwachs 0?</li></ul>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var S = +root.querySelector('#r_s').value, z = +root.querySelector('#r_z').value, xs = [0, 1, 2, 3, 4, 5];
          root.querySelector('#v_s').textContent = S; root.querySelector('#v_z').textContent = sg(z);
          root.querySelector('#e_tab').innerHTML = table(xs, xs.map(function (x) { return S + z * x; }));
          root.querySelector('#e_g').innerHTML = autoGraph(S, z, 6, { line: { dots: 5, step: z !== 0 ? 1 : null }, label: 'Gerade zum eingestellten Zusammenhang' });
          root.querySelector('#e_rule').innerHTML = (z === 0 ? 'y = ' + S : rule(S, z)) + ' <small>(' + (z > 0 ? 'Gerade steigt' : z < 0 ? 'Gerade fällt' : 'Gerade waagerecht') + ')</small>';
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Der Startwert verschiebt die Gerade nach oben oder unten. Der Zuwachs bestimmt, wie steil sie steigt oder fällt. Bei Zuwachs 0 bleibt y gleich.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Wassertank', q: 'Ein Tank enthält 15 Liter Wasser. Eine Pumpe füllt jede Minute 4 Liter nach. a) Stelle eine Regel auf. b) Wie viel Wasser ist nach 8 Minuten im Tank? c) Wann sind 55 Liter im Tank?',
      steps: ['Startwert: 15 Liter. Zuwachs: 4 Liter pro Minute.', 'a) Regel: y = 15 + 4 · x (x in Minuten, y in Liter).', 'b) x = 8 einsetzen: y = 15 + 4 · 8 = 15 + 32 = 47 Liter.', 'c) Von 15 Liter bis 55 Liter fehlen 40 Liter. 40 : 4 = 10. Nach 10 Minuten.', 'Kontrolle: 15 + 4 · 10 = 55. Stimmt!'] },
    tasks: { gen: gen, plan: { G: ['regel_mc:1', 'tabelle:1', 'graph:1', 'wert:1'], S: ['tabelle:2', 'regel:2', 'graph:2', 'term:2', 'wann:2'], E: ['regel:3', 'graph:2', 'term:2', 'wert:2', 'wann:3', 'erkennen:2'] },
      extra: 'vergleich', test: ['tabelle:2', 'regel:2', 'graph:2', 'term:2', 'wert:2', 'wann:2'] },
    lerncheck: ['Ich erkenne lineare Zusammenhänge an der Tabelle.', 'Ich bestimme Startwert und Zuwachs aus Tabelle und Graph.', 'Ich stelle eine Regel y = Startwert + Zuwachs · x auf.', 'Ich berechne Werte und rechne rückwärts.']
  };
})();
