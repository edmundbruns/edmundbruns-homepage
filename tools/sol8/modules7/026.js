/* Modul 026 · Körper, Oberfläche und Volumen (Klasse 7) */
var MODULE = (function () {
  var fmt = M.fmtNum;
  var C = { line: '#115e59', fill: '#e6f4f1', top: '#c9e4de', side: '#acd0c8', acc: '#d97706', hl: '#0f766e', two: '#1d4ed8', grid: '#d5ece7', txt: '#1c1830', mute: '#5a5670' };
  function f1(x) { return Math.round(x * 10) / 10; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function txt(x, y, t, o) { o = o || {}; return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (o.size || 13) + '" font-weight="700" text-anchor="' + (o.anc || 'middle') + '" fill="' + (o.col || (String(t).indexOf('?') >= 0 ? '#b91c1c' : C.txt)) + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + t + '</text>'; }
  /* Quader im Schrägbild (45°, Tiefe halbiert). a Länge, b Breite (Tiefe), c Höhe.
     o: {la, lb, lc: Beschriftungen, grid: Einheitswürfel zeichnen, maxW, maxH, open: oben offen, label} */
  function cuboid(a, b, c, o) {
    o = o || {}; var k = 0.5 * Math.SQRT1_2, dx = b * k, dy = b * k;
    var wW = a + dx, wH = c + dy, mL = 64, mR = 70, mT = 14, mB = 30;
    var sc = Math.min(((o.maxW || 320) - mL - mR) / wW, ((o.maxH || 220) - mT - mB) / wH, o.unit || 40);
    var W = Math.round(wW * sc + mL + mR), H = Math.round(wH * sc + mT + mB);
    function P(x, y, z) { return [f1(mL + (x + z * k) * sc), f1(H - mB - (y + z * k) * sc)]; } /* x Länge, y Höhe, z Tiefe */
    function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '" stroke="' + C.line + '" stroke-width="2.2" stroke-linejoin="round"' + (extra || '') + '/>'; }
    function ln(p, q, col, w, dash) { return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + col + '" stroke-width="' + w + '"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; }
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Quader im Schrägbild') + '" style="max-width:' + Math.min(420, Math.round(W * 1.15)) + 'px">';
    /* verdeckte Kanten */
    var front = [P(0, 0, 0), P(a, 0, 0), P(a, c, 0), P(0, c, 0)], top = [P(0, c, 0), P(a, c, 0), P(a, c, b), P(0, c, b)], right = [P(a, 0, 0), P(a, 0, b), P(a, c, b), P(a, c, 0)];
    s += poly(front, C.fill) + poly(top, o.open ? 'none' : C.top) + poly(right, C.side);
    var h0 = P(0, 0, b);
    if (!o.grid) s += ln(h0, P(a, 0, b), '#5f8a83', 1.4, true) + ln(h0, P(0, c, b), '#5f8a83', 1.4, true) + ln(h0, P(0, 0, 0), '#5f8a83', 1.4, true);
    if (o.grid) {
      var g = '', gc = C.line, gw = 0.9;
      for (var i = 1; i < a; i++) { g += ln(P(i, 0, 0), P(i, c, 0), gc, gw) + ln(P(i, c, 0), P(i, c, b), gc, gw); }
      for (var j = 1; j < c; j++) { g += ln(P(0, j, 0), P(a, j, 0), gc, gw) + ln(P(a, j, 0), P(a, j, b), gc, gw); }
      for (var q = 1; q < b; q++) { g += ln(P(a, 0, q), P(a, c, q), gc, gw) + ln(P(0, c, q), P(a, c, q), gc, gw); }
      s += g;
    }
    if (o.la) { var m1 = P(a / 2, 0, 0); s += txt(m1[0], m1[1] + 18, o.la); }
    if (o.lc) { var m2 = P(0, c / 2, 0); s += txt(m2[0] - 7, m2[1] + 5, o.lc, { anc: 'end' }); }
    if (o.lb) { var m3 = P(a, 0, b / 2); s += txt(m3[0] + 9, m3[1] + 10, o.lb, { anc: 'start' }); }
    return s + '</svg>';
  }
  /* Quadernetz (Kreuzform) mit Beschriftung */
  function cuboidNet(a, b, c, o) {
    o = o || {}; var rects = [[0, b, b, c, 'S'], [b, b, a, c, 'F'], [b + a, b, b, c, 'S'], [2 * b + a, b, a, c, 'F'], [b, 0, a, b, 'T'], [b, b + c, a, b, 'T']];
    var wW = 2 * a + 2 * b, wH = 2 * b + c, m = 50, sc = Math.min(((o.maxW || 400) - 2 * m) / wW, ((o.maxH || 240) - 2 * m) / wH);
    var W = Math.round(wW * sc + 2 * m), H = Math.round(wH * sc + 2 * m), col = { F: C.fill, T: C.top, S: C.side };
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Netz eines Quaders" style="max-width:' + Math.min(460, W) + 'px">';
    rects.forEach(function (r) { s += '<rect x="' + f1(m + r[0] * sc) + '" y="' + f1(m + r[1] * sc) + '" width="' + f1(r[2] * sc) + '" height="' + f1(r[3] * sc) + '" fill="' + col[r[4]] + '" stroke="' + C.line + '" stroke-width="2"/>'; });
    if (o.lab) {
      s += txt(m + (b + a / 2) * sc, m + (2 * b + c) * sc + 18, o.lab[0]);
      s += txt(m - 6, m + (b + c / 2) * sc + 5, o.lab[2], { anc: 'end' });
      s += txt(m + (b + a) * sc + 6, m + (b + c + b / 2) * sc + 5, o.lab[1], { anc: 'start' });
    }
    return s + '</svg>';
  }
  /* ---------- Würfelnetze: alle 35 Hexominos, Prüfung durch Abrollen ---------- */
  function canon(cells) {
    var best = null;
    for (var r = 0; r < 8; r++) {
      var t = cells.map(function (p) { var x = p[0], y = p[1], q; q = r % 4 === 0 ? [x, y] : r % 4 === 1 ? [-y, x] : r % 4 === 2 ? [-x, -y] : [y, -x]; if (r >= 4) q = [-q[0], q[1]]; return q; });
      var mx = Math.min.apply(null, t.map(function (p) { return p[0]; })), my = Math.min.apply(null, t.map(function (p) { return p[1]; }));
      var k = t.map(function (p) { return [p[0] - mx, p[1] - my]; }).sort(function (u, v) { return u[1] - v[1] || u[0] - v[0]; }).map(function (p) { return p.join(','); }).join(';');
      if (best === null || k < best) best = k;
    }
    return best;
  }
  function parse(k) { return k.split(';').map(function (p) { return p.split(',').map(Number); }); }
  var HEX = null;
  function hexominoes() {
    if (HEX) return HEX;
    var cur = {}; cur[canon([[0, 0]])] = 1;
    for (var n = 2; n <= 6; n++) {
      var nx = {};
      Object.keys(cur).forEach(function (k) { var cs = parse(k), has = {}; cs.forEach(function (p) { has[p.join(',')] = 1; }); cs.forEach(function (p) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var q = [p[0] + d[0], p[1] + d[1]]; if (!has[q.join(',')]) nx[canon(cs.concat([q]))] = 1; }); }); });
      cur = nx;
    }
    HEX = Object.keys(cur); return HEX;
  }
  function has2x2(cs) { var h = {}; cs.forEach(function (p) { h[p.join(',')] = 1; }); return cs.some(function (p) { return h[(p[0] + 1) + ',' + p[1]] && h[p[0] + ',' + (p[1] + 1)] && h[(p[0] + 1) + ',' + (p[1] + 1)]; }); }
  /* Würfel über das Netz abrollen: jede Zelle bekommt die Würfelfläche, die gerade unten liegt */
  function isNet(cs) {
    if (has2x2(cs)) return false;
    var h = {}; cs.forEach(function (p, i) { h[p.join(',')] = i; });
    var seen = {}, faces = [], queue = [[cs[0], { D: 0, U: 1, N: 2, S: 3, E: 4, W: 5 }]]; seen[cs[0].join(',')] = 1;
    while (queue.length) {
      var it = queue.shift(), p = it[0], st = it[1]; faces.push(st.D);
      [[1, 0, 'E'], [-1, 0, 'W'], [0, 1, 'S'], [0, -1, 'N']].forEach(function (d) {
        var q = [p[0] + d[0], p[1] + d[1]], key = q.join(','); if (!(key in h) || seen[key]) return; seen[key] = 1;
        var s = { D: st.D, U: st.U, N: st.N, S: st.S, E: st.E, W: st.W };
        if (d[2] === 'E') { s.D = st.E; s.E = st.U; s.U = st.W; s.W = st.D; }
        if (d[2] === 'W') { s.D = st.W; s.W = st.U; s.U = st.E; s.E = st.D; }
        if (d[2] === 'S') { s.D = st.S; s.S = st.U; s.U = st.N; s.N = st.D; }
        if (d[2] === 'N') { s.D = st.N; s.N = st.U; s.U = st.S; s.S = st.D; }
        queue.push([q, s]);
      });
    }
    return faces.length === 6 && new Set(faces).size === 6;
  }
  function orient(k) { var cs = parse(k), r = M.rnd(0, 7); cs = cs.map(function (p) { var x = p[0], y = p[1], q = r % 4 === 0 ? [x, y] : r % 4 === 1 ? [-y, x] : r % 4 === 2 ? [-x, -y] : [y, -x]; if (r >= 4) q = [-q[0], q[1]]; return q; }); var mx = Math.min.apply(null, cs.map(function (p) { return p[0]; })), my = Math.min.apply(null, cs.map(function (p) { return p[1]; })); return cs.map(function (p) { return [p[0] - mx, p[1] - my]; }); }
  function netSvg(cs, tag) {
    var u = 20, w = Math.max.apply(null, cs.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(null, cs.map(function (p) { return p[1]; })) + 1;
    var s = '<b style="display:inline-block;width:1.6em;vertical-align:top">' + tag + '</b><svg viewBox="0 0 ' + (w * u + 4) + ' ' + (h * u + 4) + '" style="width:' + (w * u + 4) + 'px;max-width:100%;height:auto;vertical-align:top" role="img" aria-label="Netz ' + tag + '">';
    cs.forEach(function (p) { s += '<rect x="' + (2 + p[0] * u) + '" y="' + (2 + p[1] * u) + '" width="' + u + '" height="' + u + '" fill="' + C.fill + '" stroke="' + C.line + '" stroke-width="1.8"/>'; });
    return s + '</svg>';
  }
  function numIn(ans, label, unit, tol) { var o = { kind: 'num', answer: ans, label: label }; if (unit) o.unit = unit; if (tol) o.tol = tol; return o; }
  function V(a, b, c) { return a * b * c; }
  function O(a, b, c) { return 2 * (a * b + a * c + b * c); }
  /* unabhängig: Oberfläche als Summe der sechs Rechtecke des Netzes */
  function Onet(a, b, c) { return [[b, c], [a, c], [b, c], [a, c], [a, b], [a, b]].reduce(function (s, r) { return s + r[0] * r[1]; }, 0); }
  function dims(lo, hi) { var a, b, c; do { a = M.rnd(lo, hi); b = M.rnd(lo, hi); c = M.rnd(lo, hi); } while (a === b && b === c); return [a, b, c]; }

  var gen = {
    zaehlen: function (lvl) {
      var a = M.rnd(2, lvl >= 2 ? 5 : 4), b = M.rnd(2, lvl >= 2 ? 4 : 3), c = M.rnd(2, lvl >= 2 ? 4 : 3), v = a * b * c;
      return { skill: 'Einheitswürfel zählen', level: 1, q: 'Der Quader ist aus Würfeln mit 1 cm Kantenlänge gebaut. Er ist innen ganz gefüllt. Wie viele Würfel sind es? Wie groß ist sein Volumen?' + cuboid(a, b, c, { grid: true, label: 'Quader aus Einheitswürfeln' }),
        inputs: [numIn(v, 'Volumen', 'cm³')],
        hints: ['Zähle zuerst, wie viele Würfel in der untersten Schicht liegen: ' + a + ' nach rechts und ' + b + ' nach hinten.', 'Eine Schicht hat ' + a + ' · ' + b + ' = ' + a * b + ' Würfel. Es gibt ' + c + ' Schichten übereinander.', 'Rechne ' + a * b + ' · ' + c + '. Jeder Würfel hat 1 cm³.'],
        solution: 'Eine Schicht: ' + a + ' · ' + b + ' = ' + a * b + ' Würfel. ' + c + ' Schichten: ' + a * b + ' · ' + c + ' = ' + v + ' Würfel. Das Volumen ist ' + v + ' cm³.',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === a * c + a * b + b * c) return 'Du hast nur die sichtbaren Würfel gezählt. Der Quader ist innen ganz gefüllt. Rechne Schicht mal Anzahl der Schichten.'; return null; },
        verify: function () { var n = 0; for (var i = 0; i < a; i++) for (var j = 0; j < b; j++) for (var k = 0; k < c; k++) n++; return n === v ? true : 'Zählung'; } };
    },
    volumen: function (lvl) {
      var d = dims(2, lvl >= 2 ? 15 : 9), a = d[0], b = d[1], c = d[2], v = V(a, b, c), mixed = lvl >= 3;
      var aTxt = a + ' cm';
      if (mixed) { a = M.pick([10, 20, 30]); v = V(a, b, c); aTxt = fmt(a / 10) + ' dm'; }
      return { skill: 'Volumen eines Quaders', q: 'Ein Quader ist ' + aTxt + ' lang, ' + b + ' cm breit und ' + c + ' cm hoch. Berechne sein Volumen.' + cuboid(a, b, c, { la: aTxt, lb: b + ' cm', lc: c + ' cm' }),
        inputs: [numIn(v, 'V =', 'cm³')],
        hints: [(mixed ? 'Rechne zuerst alle Längen in cm um: ' + aTxt + ' = ' + a + ' cm. ' : '') + 'Volumen eines Quaders: V = Länge · Breite · Höhe.', 'V = ' + a + ' cm · ' + b + ' cm · ' + c + ' cm.', a + ' · ' + b + ' = ' + a * b + '. Multipliziere noch mit ' + c + '.'],
        solution: (mixed ? aTxt + ' = ' + a + ' cm. ' : '') + 'V = ' + a + ' cm · ' + b + ' cm · ' + c + ' cm = ' + v + ' cm³.',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === null) return null; if (n === O(a, b, c)) return 'Das ist die Oberfläche. Für das Volumen multiplizierst du die drei Kantenlängen.'; if (n === a + b + c) return 'Beim Volumen wird multipliziert, nicht addiert.'; if (mixed && n === V(a / 10, b, c)) return 'Achte auf die Einheiten: Rechne ' + aTxt + ' zuerst in cm um.'; return null; },
        verify: function () { return v / a / b === c ? true : 'V'; } };
    },
    oberflaeche: function (lvl) {
      var d = dims(2, lvl >= 2 ? 12 : 8), a = d[0], b = d[1], c = d[2], o = O(a, b, c);
      return { skill: 'Oberfläche eines Quaders', q: 'Berechne die Oberfläche des Quaders mit a = ' + a + ' cm, b = ' + b + ' cm und c = ' + c + ' cm.' + cuboid(a, b, c, { la: 'a = ' + a + ' cm', lb: 'b = ' + b + ' cm', lc: 'c = ' + c + ' cm' }),
        inputs: [numIn(o, 'O =', 'cm²')],
        hints: ['Die Oberfläche besteht aus 6 Rechtecken. Je zwei gegenüberliegende sind gleich groß.', 'Vorne und hinten: ' + a + ' · ' + c + ' = ' + a * c + ' cm². Oben und unten: ' + a + ' · ' + b + ' = ' + a * b + ' cm². Links und rechts: ' + b + ' · ' + c + ' = ' + b * c + ' cm².', 'O = 2 · (' + a * b + ' + ' + a * c + ' + ' + b * c + ').'],
        solution: 'O = 2 · (a · b + a · c + b · c) = 2 · (' + a * b + ' + ' + a * c + ' + ' + b * c + ') = 2 · ' + (a * b + a * c + b * c) + ' = ' + o + ' cm².',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === null) return null; if (n === o / 2) return 'Du hast jede Fläche nur einmal gezählt. Jede Fläche kommt zweimal vor: Multipliziere mit 2.'; if (n === V(a, b, c)) return 'Das ist das Volumen. Für die Oberfläche addierst du die Flächeninhalte der 6 Seitenflächen.'; return null; },
        verify: function () { return Onet(a, b, c) === o ? true : 'Netzsumme'; } };
    },
    wuerfel: function (lvl) {
      var a = M.rnd(2, lvl >= 2 ? 12 : 6), unit = M.pick(['cm', 'dm', 'm']);
      return { skill: 'Würfel: Volumen und Oberfläche', q: 'Ein Würfel hat die Kantenlänge a = ' + a + ' ' + unit + '. Berechne sein Volumen und seine Oberfläche.' + cuboid(a, a, a, { la: a + ' ' + unit, maxH: 180, label: 'Würfel' }),
        inputs: [numIn(a * a * a, 'V =', unit + '³'), numIn(6 * a * a, 'O =', unit + '²')],
        hints: ['Beim Würfel sind alle Kanten gleich lang. V = a · a · a.', 'Ein Würfel hat 6 gleich große Quadrate als Seitenflächen. O = 6 · a · a.', 'V = ' + a + ' · ' + a + ' · ' + a + ', O = 6 · ' + a * a + '.'],
        solution: 'V = ' + a + ' ' + unit + ' · ' + a + ' ' + unit + ' · ' + a + ' ' + unit + ' = ' + a * a * a + ' ' + unit + '³. O = 6 · ' + a + ' ' + unit + ' · ' + a + ' ' + unit + ' = 6 · ' + a * a + ' ' + unit + '² = ' + 6 * a * a + ' ' + unit + '².',
        mistakes: function (x) { var v = M.parseNum(x[0]), o = M.parseNum(x[1]); if (v === 3 * a) return 'Volumen: a · a · a, nicht 3 · a.'; if (o === 4 * a * a) return 'Ein Würfel hat 6 Seitenflächen, nicht 4.'; if (o === a * a) return 'Das ist nur eine Seitenfläche. Der Würfel hat 6 davon.'; return null; },
        verify: function () { return O(a, a, a) === 6 * a * a && V(a, a, a) === a * a * a ? true : 'Würfel'; } };
    },
    einheiten: function (lvl) {
      var T = [
        function () { var n = M.rnd(2, 9); return [n + ' dm³', n * 1000, 'cm³', 'Ein dm³ sind 1000 cm³.', n + ' · 1000']; },
        function () { var n = M.pick([1500, 2500, 3200, 4750, 800, 12000]); return [fmt(n) + ' cm³', n / 1000, 'dm³', '1000 cm³ sind 1 dm³. Teile durch 1000.', fmt(n) + ' : 1000']; },
        function () { var n = M.pick([250, 330, 500, 750, 1250, 1500]); return [n + ' ml', n / 1000, 'l', '1000 ml sind 1 Liter. Teile durch 1000.', n + ' : 1000']; },
        function () { var n = M.rnd(2, 9); return [n + ' m³', n * 1000, 'l', '1 m³ sind 1000 dm³, und 1 dm³ ist 1 Liter.', n + ' · 1000']; },
        function () { var n = M.pick([2, 3, 5, 12, 25]); return [n + ' l', n * 1000, 'cm³', '1 Liter ist 1 dm³, und 1 dm³ sind 1000 cm³.', n + ' · 1000']; },
        function () { var n = M.pick([1.5, 2.5, 0.5, 4.2]); return [fmt(n) + ' dm³', n * 1000, 'ml', '1 dm³ ist 1 Liter, das sind 1000 ml.', fmt(n) + ' · 1000']; }];
      var r = M.pick(lvl >= 2 ? T : T.slice(0, 4))(), ans = r3(r[1]);
      return { skill: 'Volumeneinheiten umrechnen', q: 'Rechne um: <span class="big-math">' + r[0] + ' = ? ' + r[2] + '</span>', inputs: [numIn(ans, 'Ergebnis', r[2])],
        hints: ['Bei Volumeneinheiten ist die Umrechnungszahl 1000, nicht 10 oder 100.', r[3], 'Rechne ' + r[4] + '.'],
        solution: r[0] + ' = ' + r[4] + ' ' + r[2] + ' = ' + fmt(ans) + ' ' + r[2] + '.',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === null) return null; if (Math.abs(n - ans / 10) < 1e-9 || Math.abs(n - ans * 10) < 1e-9 || Math.abs(n - ans / 100) < 1e-9 || Math.abs(n - ans * 100) < 1e-9) return 'Die Umrechnungszahl bei Volumeneinheiten ist 1000. Ein Würfel mit 1 dm Kante enthält 10 · 10 · 10 = 1000 Würfel mit 1 cm Kante.'; return null; } };
    },
    kante: function (lvl) {
      var d = dims(2, 12), a = d[0], b = d[1], c = d[2], v = V(a, b, c);
      return { skill: 'Fehlende Kante berechnen', level: 3, q: 'Ein Quader hat das Volumen V = ' + v + ' cm³. Er ist ' + a + ' cm lang und ' + b + ' cm breit. Wie hoch ist er?' + cuboid(a, b, c, { la: a + ' cm', lb: b + ' cm', lc: 'c = ?' }),
        inputs: [numIn(c, 'c =', 'cm')],
        hints: ['Es gilt V = a · b · c. Die Grundfläche ist a · b.', 'Grundfläche: ' + a + ' · ' + b + ' = ' + a * b + ' cm². Also ' + a * b + ' · c = ' + v + '.', 'Teile das Volumen durch die Grundfläche: ' + v + ' : ' + a * b + '.'],
        solution: 'Grundfläche: ' + a + ' cm · ' + b + ' cm = ' + a * b + ' cm². c = ' + v + ' : ' + a * b + ' = ' + c + ' cm. Probe: ' + a + ' · ' + b + ' · ' + c + ' = ' + v + '.',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n !== null && n === v - a - b) return 'Das Volumen entsteht durch Multiplizieren. Rückwärts musst du also teilen.'; return null; },
        verify: function () { return a * b * c === v ? true : 'Probe'; } };
    },
    netz: function (lvl) {
      var all = hexominoes(), good = all.filter(function (k) { return isNet(parse(k)); }), bad = all.filter(function (k) { return !isNet(parse(k)); });
      var badNo2 = bad.filter(function (k) { return !has2x2(parse(k)); });
      var invert = lvl >= 2 && Math.random() < 0.5, pick;
      if (!invert) pick = [M.pick(good)].concat(M.shuffle(badNo2).slice(0, 3));
      else pick = M.shuffle(good).slice(0, 3).concat([M.pick(badNo2)]);
      var ansKey = invert ? pick[3] : pick[0], order = M.shuffle(pick), tags = ['A', 'B', 'C', 'D'];
      var opts = order.map(function (k, i) { return netSvg(orient(k), tags[i]); });
      var ai = order.indexOf(ansKey);
      return { skill: 'Würfelnetze erkennen', q: invert ? 'Drei der Figuren sind Würfelnetze. Welche Figur ist <b>kein</b> Würfelnetz?' : 'Welche Figur ist ein <b>Würfelnetz</b>? Stelle dir vor, du faltest sie zu einem Würfel.',
        inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts, answer: ai }],
        hints: ['Ein Würfelnetz besteht aus 6 Quadraten. Beim Falten darf sich keine Fläche mit einer anderen überdecken.', 'Wähle ein Quadrat als Boden. Klappe die Nachbarn hoch. Liegen zwei Quadrate auf derselben Würfelseite, ist es kein Netz.', 'Typische Fehler: 5 oder mehr Quadrate in einer Reihe, oder 4 Quadrate, die zusammen ein großes Quadrat bilden.'],
        solution: 'Figur ' + tags[ai] + (invert ? ' ist kein Würfelnetz. Beim Falten würden zwei Quadrate aufeinander liegen, und eine Würfelseite bliebe offen.' : ' ist ein Würfelnetz. Bei den anderen Figuren liegen beim Falten zwei Quadrate aufeinander.') + ' Es gibt genau 11 verschiedene Würfelnetze.',
        verify: function () { return all.length === 35 && good.length === 11 && order.filter(function (k) { return isNet(parse(k)); }).length === (invert ? 3 : 1) ? true : 'Netzzählung ' + all.length + '/' + good.length; } };
    },
    aquarium: function (lvl) {
      var a = M.pick([40, 50, 60, 80, 100]), b = M.pick([25, 30, 40, 50].filter(function (x) { return x < a; })), c = M.pick([30, 40, 50]), full = lvl >= 2 && Math.random() < 0.5;
      var h = full ? c : c - M.pick([5, 10]), v = a * b * h, l = v / 1000;
      return { skill: 'Volumen im Alltag (Liter)', q: 'Ein Aquarium ist innen ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. ' + (full ? 'Es wird bis zum Rand gefüllt.' : 'Das Wasser steht ' + h + ' cm hoch.') + ' Wie viele Liter Wasser sind darin?' + cuboid(a, b, c, { la: a + ' cm', lb: b + ' cm', lc: c + ' cm', open: true, label: 'Aquarium' }),
        inputs: [numIn(l, 'Wasser', 'l', 0.0005)],
        hints: ['Berechne das Volumen des Wassers in cm³: Länge · Breite · Wasserhöhe.', 'V = ' + a + ' · ' + b + ' · ' + h + ' = ' + fmt(v) + ' cm³.', '1000 cm³ sind 1 Liter. Teile durch 1000.'],
        solution: 'V = ' + a + ' cm · ' + b + ' cm · ' + h + ' cm = ' + fmt(v) + ' cm³ = ' + fmt(l) + ' dm³ = ' + fmt(l) + ' Liter.',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === null) return null; if (n === v) return 'Das ist das Volumen in cm³. Rechne noch in Liter um: 1 l = 1000 cm³.'; if (!full && Math.abs(n - a * b * c / 1000) < 1e-9) return 'Das Aquarium ist nicht ganz voll. Rechne mit der Wasserhöhe von ' + h + ' cm.'; return null; },
        verify: function () { return Math.abs((a / 10) * (b / 10) * (h / 10) - l) < 1e-9 ? true : 'dm-Rechnung'; } };
    },
    offen: function (lvl) {
      var d = dims(3, 12), a = d[0], b = d[1], c = d[2], o = O(a, b, c) - a * b;
      return { skill: 'Oberfläche ohne Deckel', level: 3, q: 'Eine Schachtel ohne Deckel (oben offen) wird außen mit Papier beklebt. Sie ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. Wie viel cm² Papier braucht man mindestens?' + cuboid(a, b, c, { la: a + ' cm', lb: b + ' cm', lc: c + ' cm', open: true, label: 'Schachtel ohne Deckel' }),
        inputs: [numIn(o, 'Papier', 'cm²')],
        hints: ['Die Schachtel hat nur 5 Flächen: Boden, vorne, hinten, links, rechts.', 'Boden: ' + a + ' · ' + b + ' = ' + a * b + ' cm². Vorne und hinten: je ' + a * c + ' cm². Links und rechts: je ' + b * c + ' cm².', a * b + ' + 2 · ' + a * c + ' + 2 · ' + b * c + '.'],
        solution: 'Boden ' + a * b + ' cm² + 2 · ' + a * c + ' cm² + 2 · ' + b * c + ' cm² = ' + a * b + ' + ' + 2 * a * c + ' + ' + 2 * b * c + ' = ' + o + ' cm².',
        mistakes: function (x) { var n = M.parseNum(x[0]); if (n === O(a, b, c)) return 'Die Schachtel hat keinen Deckel. Ziehe die obere Fläche (' + a * b + ' cm²) ab.'; return null; },
        verify: function () { return Onet(a, b, c) - a * b === o ? true : 'offen'; } };
    },
    wasserstand: function () {
      var base = M.pick([[50, 40], [40, 25], [50, 20], [60, 50], [80, 25], [100, 40]]), A = base[0] * base[1];
      var rises = [1, 2, 3, 4, 5, 6, 8, 10].filter(function (r) { return (A * r) % 1000 === 0 && A * r / 1000 <= 30; });
      var r = M.pick(rises), L = A * r / 1000;
      return { skill: 'Wasserstand berechnen', level: 3, q: 'Ein Aquarium hat innen eine Grundfläche von ' + base[0] + ' cm × ' + base[1] + ' cm. Ella gießt ' + L + ' Liter Wasser nach.<br>a) Wie viele cm³ sind ' + L + ' Liter?<br>b) Um wie viele Zentimeter steigt der Wasserspiegel?',
        inputs: [numIn(L * 1000, 'a)', 'cm³'), numIn(r, 'b)', 'cm')],
        hints: ['1 Liter = 1 dm³ = 1000 cm³.', 'Das nachgegossene Wasser bildet einen flachen Quader mit der Grundfläche ' + base[0] + ' cm · ' + base[1] + ' cm = ' + A + ' cm² und der gesuchten Höhe.', 'Höhe = Volumen : Grundfläche = ' + fmt(L * 1000) + ' : ' + A + '.'],
        solution: 'a) ' + L + ' l = ' + fmt(L * 1000) + ' cm³. b) Grundfläche: ' + base[0] + ' · ' + base[1] + ' = ' + A + ' cm². Höhe: ' + fmt(L * 1000) + ' : ' + A + ' = ' + r + ' cm. Probe: ' + base[0] + ' · ' + base[1] + ' · ' + r + ' = ' + fmt(A * r) + ' cm³.',
        mistakes: function (x) { var h = M.parseNum(x[1]); if (h !== null && Math.abs(h - L * 1000 / A / 10) < 1e-9) return 'Achte auf die Einheiten: Rechne mit cm³ und cm², dann erhältst du cm.'; return null; },
        verify: function () { return base[0] * base[1] * r === L * 1000 ? true : 'Probe'; } };
    }
  };

  return {
    id: '026', title: 'Körper, Oberfläche und Volumen', bereich: 'Körper', minutes: '45 bis 60',
    vorkenntnisse: 'Flächeninhalt von Rechtecken, Längeneinheiten',
    lead: 'Wie viel passt in einen Karton, und wie viel Pappe braucht man dafür? Du untersuchst Würfel und Quader, ihre Netze, ihre Oberfläche und ihr Volumen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/lDA9rW32nko', title: 'Prisma - Oberfläche & Volumen berechnen (Dreiecksprisma)', ch: 'Lehrerschmidt' }, html: '<p>Die Klasse 7a verschickt Weihnachtspäckchen. Ein Karton ist <b>30 cm</b> lang, <b>20 cm</b> breit und <b>10 cm</b> hoch.</p><p class="note">Wie viele kleine Würfel mit 1 cm Kantenlänge würden in den Karton passen? Und wie viel Geschenkpapier braucht man mindestens, um ihn einzupacken?</p><p>Die erste Frage fragt nach dem <b>Volumen</b>, die zweite nach der <b>Oberfläche</b>. In diesem Modul lernst du, beides zu berechnen.</p>' },
    ziele: ['Ich erkenne Würfel und Quader und ihre Netze.', 'Ich berechne das Volumen von Würfel und Quader.', 'Ich berechne die Oberfläche von Würfel und Quader.', 'Ich rechne Volumeneinheiten um, auch in Liter und Milliliter.', 'Ich löse Sachaufgaben, zum Beispiel mit Aquarien und Schachteln.'],
    fachwoerter: [['Quader', 'Ein Körper aus 6 Rechtecken. Gegenüberliegende Flächen sind gleich groß. Er hat 12 Kanten und 8 Ecken.'], ['Würfel', 'Ein Quader, bei dem alle 12 Kanten gleich lang sind. Seine 6 Flächen sind gleich große Quadrate.'], ['Netz', 'Die aufgeklappte, flache Form eines Körpers. Man kann sie zum Körper falten.'], ['Volumen', 'Wie viel Raum ein Körper einnimmt. Einheiten: mm³, cm³, dm³, m³, auch Liter.'], ['Oberfläche', 'Die Summe der Flächeninhalte aller Seitenflächen. Einheiten: cm², dm², m².']],
    diagnose: [
      { q: 'Ein Rechteck ist 7 cm lang und 4 cm breit. Wie groß ist sein Flächeninhalt?', options: ['28 cm²', '22 cm²', '11 cm²', 'Weiß ich noch nicht'], answer: 0, why: 'A = 7 cm · 4 cm = 28 cm². 22 cm wäre der Umfang.', review: 'Flächeninhalt von Rechtecken (Modul 022)' },
      { q: 'Wie viele cm sind 3 dm?', options: ['30 cm', '300 cm', '3 cm', 'Weiß ich noch nicht'], answer: 0, why: '1 dm = 10 cm, also 3 dm = 30 cm.', review: 'Längeneinheiten umrechnen' },
      { q: 'Wie viele cm² sind 1 dm²?', options: ['100 cm²', '10 cm²', '1000 cm²', 'Weiß ich noch nicht'], answer: 0, why: 'Ein Quadrat mit 1 dm = 10 cm Seitenlänge hat 10 · 10 = 100 cm².', review: 'Flächeneinheiten umrechnen (Modul 022)' },
      { q: 'Was ist 2 · (12 + 15 + 20)?', options: ['94', '47', '44', 'Weiß ich noch nicht'], answer: 0, why: 'Erst die Klammer: 12 + 15 + 20 = 47, dann 2 · 47 = 94.', review: 'Klammern zuerst (Modul 005)' }],
    erklaerung:
      '<h3>1. Würfel und Quader</h3><p>Ein <b>Quader</b> hat 6 rechteckige Seitenflächen, 12 Kanten und 8 Ecken. Gegenüberliegende Flächen sind gleich groß. Ein <b>Würfel</b> ist ein besonderer Quader: Alle Kanten sind gleich lang.</p>' + cuboid(5, 3, 2, { la: 'a = 5 cm', lb: 'b = 3 cm', lc: 'c = 2 cm', label: 'Quader im Schrägbild' }) +
      '<p class="note">Im <b>Schrägbild</b> zeichnet man die nach hinten laufenden Kanten schräg (45°) und halb so lang. Verdeckte Kanten sind gestrichelt.</p>' +
      '<h3>2. Volumen</h3><p>Der Quader oben besteht aus Würfeln mit 1 cm Kantenlänge: Eine Schicht hat 5 · 3 = 15 Würfel, es gibt 2 Schichten. Das sind 30 Würfel, also 30 cm³.</p>' +
      '<div class="merk"><b>Merke:</b> Volumen des Quaders: <b>V = a · b · c</b> (Länge · Breite · Höhe)<br>Volumen des Würfels: <b>V = a · a · a</b></div>' +
      '<h3>3. Netz und Oberfläche</h3><p>Schneidet man einen Quader an einigen Kanten auf und klappt ihn flach, entsteht ein <b>Netz</b>. Gleiche Farben zeigen gleich große Flächen.</p>' + cuboidNet(5, 3, 2, { lab: ['5 cm', '3 cm', '2 cm'] }) +
      '<div class="merk"><b>Merke:</b> Oberfläche des Quaders: <b>O = 2 · (a · b + a · c + b · c)</b><br>Oberfläche des Würfels: <b>O = 6 · a · a</b></div>' +
      '<p>Für den Quader oben: O = 2 · (5 · 3 + 5 · 2 + 3 · 2) = 2 · (15 + 10 + 6) = 2 · 31 = 62 cm².</p>' +
      '<h3>4. Volumeneinheiten</h3><p>Ein Würfel mit 1 dm = 10 cm Kantenlänge enthält 10 · 10 · 10 = 1000 Würfel mit 1 cm Kantenlänge. Deshalb ist die Umrechnungszahl <b>1000</b>.</p>' +
      '<div class="merk"><b>Merke:</b> 1 m³ = 1000 dm³ &nbsp;·&nbsp; 1 dm³ = 1000 cm³ &nbsp;·&nbsp; 1 cm³ = 1000 mm³<br>1 Liter = 1 dm³ &nbsp;·&nbsp; 1 ml = 1 cm³</div>' +
      '<p class="note"><b>Achtung:</b> Volumen hat Einheiten „hoch 3“ (cm³), Flächen „hoch 2“ (cm²). Rechne alle Längen vorher in dieselbe Einheit um.</p>',
    entdecken: {
      html: '<p>Baue einen Quader aus Würfeln mit 1 cm Kantenlänge. Beobachte Volumen und Oberfläche.</p><div class="ctl"><label>Länge a = <b id="v_a"></b> cm <input type="range" id="r_a" min="1" max="6" step="1" value="3"></label><label>Breite b = <b id="v_b"></b> cm <input type="range" id="r_b" min="1" max="5" step="1" value="2"></label><label>Höhe c = <b id="v_c"></b> cm <input type="range" id="r_c" min="1" max="5" step="1" value="2"></label></div><div id="e_q"></div><p class="big-math" id="e_v"></p><p id="e_o"></p><p class="note">Finde zwei verschiedene Quader mit dem Volumen 24 cm³. Haben sie auch dieselbe Oberfläche?</p>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var a = +root.querySelector('#r_a').value, b = +root.querySelector('#r_b').value, c = +root.querySelector('#r_c').value;
          root.querySelector('#v_a').textContent = a; root.querySelector('#v_b').textContent = b; root.querySelector('#v_c').textContent = c;
          root.querySelector('#e_q').innerHTML = cuboid(a, b, c, { grid: true, la: a + ' cm', lb: b + ' cm', lc: c + ' cm', unit: 34 });
          root.querySelector('#e_v').innerHTML = 'V = ' + a + ' · ' + b + ' · ' + c + ' = ' + a * b * c + ' cm³';
          root.querySelector('#e_o').innerHTML = 'O = 2 · (' + a * b + ' + ' + a * c + ' + ' + b * c + ') = ' + O(a, b, c) + ' cm²' + (a === b && b === c ? ' &nbsp;<b>Das ist ein Würfel!</b>' : '');
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Das Volumen zählt die Würfel, die Oberfläche die Quadrate außen. Quader mit gleichem Volumen können verschieden große Oberflächen haben, zum Beispiel 4 · 3 · 2 (52 cm²) und 6 · 4 · 1 (68 cm²).'); }); });
        draw();
      }
    },
    beispiel: { title: 'Geschenkkarton', q: 'Der Karton aus dem Einstieg ist 30 cm lang, 20 cm breit und 10 cm hoch. Berechne sein Volumen in Liter und seine Oberfläche.',
      steps: ['Volumen: V = 30 cm · 20 cm · 10 cm = 6000 cm³.', 'Umrechnen: 6000 cm³ = 6 dm³ = 6 Liter.', 'Oberfläche: Die drei verschiedenen Flächen sind 30 · 20 = 600 cm², 30 · 10 = 300 cm² und 20 · 10 = 200 cm².', 'O = 2 · (600 + 300 + 200) = 2 · 1100 = 2200 cm².', 'Antwort: In den Karton passen 6 Liter. Man braucht mindestens 2200 cm² Papier, ohne Überlappung. Kontrolle: Jede Fläche kommt zweimal vor, deshalb mal 2.'] },
    tasks: { gen: gen, plan: { G: ['zaehlen:1', 'volumen:1', 'oberflaeche:1', 'netz:1'], S: ['volumen:2', 'oberflaeche:2', 'wuerfel:2', 'einheiten:2', 'netz:2'], E: ['volumen:3', 'oberflaeche:2', 'netz:2', 'einheiten:2', 'kante:3', 'offen:3'] },
      extra: 'wasserstand', test: ['volumen:2', 'oberflaeche:2', 'wuerfel:2', 'einheiten:2', 'netz:2', 'aquarium:2'] },
    lerncheck: ['Ich erkenne Würfelnetze und Quadernetze.', 'Ich berechne das Volumen von Würfel und Quader.', 'Ich berechne die Oberfläche von Würfel und Quader.', 'Ich rechne Volumeneinheiten und Liter um.']
  };
})();
