/* Modul 021 (Klasse 7) · Winkel und Dreiecke */
var MODULE = (function () {
  /* ---------- Zeichenhilfen (maßstabsgetreu; nach dem Vorbild von Modul 021, Klasse 9, im Modul enthalten) ---------- */
  var D2R = Math.PI / 180, C_LINE = '#115e59', C_FILL = '#e6f4f1', C_ACC = '#d97706', C_HI = '#1d4ed8', C_TXT = '#172036', C_MUT = '#526079', C_RED = '#b91c1c', C_GRN = '#0f766e', C_GRID = '#d5ece7';
  var f = M.fmtNum;
  function rd(x, n) { var p = Math.pow(10, n == null ? 1 : n); return Math.round(x * p) / p; }
  function cm(x, u) { return f(x) + ' ' + (u || 'cm'); }
  function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
  function mid(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
  function centroid(P) { return [P.reduce(function (s, p) { return s + p[0]; }, 0) / P.length, P.reduce(function (s, p) { return s + p[1]; }, 0) / P.length]; }
  function textW(s, size) { return String(s).replace(/<[^>]+>/g, '').length * size * 0.6; }
  function sq(x) { return '√<span style="border-top:1.5px solid currentColor;padding:0 1px">' + x + '</span>'; }
  function pt(p) { return '(' + f(p[0]) + ' | ' + f(p[1]) + ')'; }
  /* Dreieck aus drei Seiten: A(0|0), B(c|0), C oberhalb; a = BC, b = AC */
  function triSSS(a, b, c) { var x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(Math.max(0, b * b - x * x))]]; }
  function rotP(p, w, c) { c = c || [0, 0]; var co = Math.cos(w * D2R), si = Math.sin(w * D2R), dx = p[0] - c[0], dy = p[1] - c[1]; return [c[0] + co * dx - si * dy, c[1] + si * dx + co * dy]; }
  /* Szene zeichnen. Weltkoordinaten (y nach oben), gleicher Maßstab in x und y.
     o: W, H (Höchsthöhe), pad, bounds [xmin,xmax,ymin,ymax], grid, gridStep, label, maxw, note */
  function scene(items, o) {
    o = o || {};
    var W = o.W || 340, Hmax = o.H || 240, pad = o.pad == null ? 30 : o.pad, bx = o.bounds;
    if (!bx) {
      var xs = [], ys = [];
      var add = function (p) { xs.push(p[0]); ys.push(p[1]); };
      items.forEach(function (it) {
        if (it.nofit) return;
        if (it.t === 'poly') it.p.forEach(add);
        else if (it.t === 'seg' || it.t === 'dim') { add(it.a); add(it.b); }
        else if (it.t === 'circle') { add([it.c[0] - it.r, it.c[1] - it.r]); add([it.c[0] + it.r, it.c[1] + it.r]); }
        else if (it.t === 'pt') add(it.p);
      });
      bx = [Math.min.apply(null, xs), Math.max.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, ys)];
    }
    var sw = (bx[1] - bx[0]) || 1, sh = (bx[3] - bx[2]) || 1;
    var s = Math.min((W - 2 * pad) / sw, (Hmax - 2 * pad) / sh);
    if (o.fitW) W = Math.round(sw * s + 2 * pad);
    var H = Math.round(sh * s + 2 * pad), ox = pad + ((W - 2 * pad) - sw * s) / 2;
    function X(x) { return ox + (x - bx[0]) * s; }
    function Y(y) { return H - pad - (y - bx[2]) * s; }
    function P(p) { return [X(p[0]), Y(p[1])]; }
    function fx(v) { return Math.round(v * 10) / 10; }
    var g = '', labels = [], obst = [];
    if (o.grid) {
      var x0 = Math.ceil(bx[0]), x1 = Math.floor(bx[1]), y0 = Math.ceil(bx[2]), y1 = Math.floor(bx[3]), st = o.gridStep || 1;
      for (var i = x0; i <= x1; i++) g += '<line x1="' + fx(X(i)) + '" y1="' + fx(Y(bx[2])) + '" x2="' + fx(X(i)) + '" y2="' + fx(Y(bx[3])) + '" stroke="' + C_GRID + '"/>';
      for (var j = y0; j <= y1; j++) g += '<line x1="' + fx(X(bx[0])) + '" y1="' + fx(Y(j)) + '" x2="' + fx(X(bx[1])) + '" y2="' + fx(Y(j)) + '" stroke="' + C_GRID + '"/>';
      if (o.axes !== false) {
        if (bx[2] <= 0 && bx[3] >= 0) { g += '<line x1="' + fx(X(bx[0])) + '" y1="' + fx(Y(0)) + '" x2="' + fx(X(bx[1])) + '" y2="' + fx(Y(0)) + '" stroke="' + C_TXT + '" stroke-width="1.5"/><text x="' + fx(X(bx[1]) - 3) + '" y="' + fx(Y(0) - 6) + '" font-size="12" font-weight="700" text-anchor="end">x</text>'; obst.push([X(bx[1]) - 12, Y(0) - 17, X(bx[1]), Y(0) - 3]); }
        if (bx[0] <= 0 && bx[1] >= 0) { g += '<line x1="' + fx(X(0)) + '" y1="' + fx(Y(bx[2])) + '" x2="' + fx(X(0)) + '" y2="' + fx(Y(bx[3])) + '" stroke="' + C_TXT + '" stroke-width="1.5"/><text x="' + fx(X(0) + 6) + '" y="' + fx(Y(bx[3]) + 11) + '" font-size="12" font-weight="700">y</text>'; obst.push([X(0) + 4, Y(bx[3]), X(0) + 16, Y(bx[3]) + 14]); }
        var ya = (bx[2] <= 0 && bx[3] >= 0) ? 0 : y0, xa = (bx[0] <= 0 && bx[1] >= 0) ? 0 : x0;
        for (var k = x0; k <= x1; k++) if (k !== xa && k % st === 0 && k < x1) { g += '<text x="' + fx(X(k)) + '" y="' + fx(Y(ya) + 13) + '" font-size="10" text-anchor="middle" fill="' + C_MUT + '">' + (k < 0 ? '−' + (-k) : k) + '</text>'; obst.push([X(k) - 6, Y(ya) + 4, X(k) + 6, Y(ya) + 15]); }
        for (var m = y0; m <= y1; m++) if (m !== ya && m % st === 0 && m < y1) { g += '<text x="' + fx(X(xa) - 4) + '" y="' + fx(Y(m) + 4) + '" font-size="10" text-anchor="end" fill="' + C_MUT + '">' + (m < 0 ? '−' + (-m) : m) + '</text>'; obst.push([X(xa) - 16, Y(m) - 5, X(xa) - 2, Y(m) + 6]); }
        if (xa === 0 && ya === 0) { g += '<text x="' + fx(X(0) - 4) + '" y="' + fx(Y(0) + 13) + '" font-size="10" text-anchor="end" fill="' + C_MUT + '">0</text>'; obst.push([X(0) - 12, Y(0) + 4, X(0) - 2, Y(0) + 15]); }
      }
    }
    function clipLine(p, q, ray) {
      var dx = q[0] - p[0], dy = q[1] - p[1], t0 = ray ? 0 : -1e4, t1 = 1e4;
      var cs = [[-dx, p[0] - 1], [dx, W - 1 - p[0]], [-dy, p[1] - 1], [dy, H - 1 - p[1]]];
      for (var c = 0; c < 4; c++) { var pp = cs[c][0], qq = cs[c][1]; if (Math.abs(pp) < 1e-12) { if (qq < 0) return null; continue; } var r = qq / pp; if (pp < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; } }
      return [[p[0] + t0 * dx, p[1] + t0 * dy], [p[0] + t1 * dx, p[1] + t1 * dy]];
    }
    function stroke(it, def, w) { return ' stroke="' + (it.color || def) + '" stroke-width="' + (it.w || w) + '"' + (it.dash ? ' stroke-dasharray="' + (it.dash === true ? '6 4' : it.dash) + '"' : ''); }
    function rmark(v, pa, pb, col, z) {
      var a = [pa[0] - v[0], pa[1] - v[1]], b = [pb[0] - v[0], pb[1] - v[1]], la = Math.hypot(a[0], a[1]) || 1, lb = Math.hypot(b[0], b[1]) || 1;
      var q1 = [v[0] + a[0] / la * z, v[1] + a[1] / la * z], q2 = [v[0] + b[0] / lb * z, v[1] + b[1] / lb * z], q3 = [q1[0] + b[0] / lb * z, q1[1] + b[1] / lb * z];
      return '<path d="M' + fx(q1[0]) + ' ' + fx(q1[1]) + ' L' + fx(q3[0]) + ' ' + fx(q3[1]) + ' L' + fx(q2[0]) + ' ' + fx(q2[1]) + '" fill="none" stroke="' + col + '" stroke-width="1.8"/><circle cx="' + fx((v[0] + q3[0]) / 2) + '" cy="' + fx((v[1] + q3[1]) / 2) + '" r="1.6" fill="' + col + '"/>';
    }
    items.forEach(function (it) {
      var a, b, c;
      if (it.t === 'poly') g += '<polygon points="' + it.p.map(function (q) { var z = P(q); return fx(z[0]) + ',' + fx(z[1]); }).join(' ') + '" fill="' + (it.fill || C_FILL) + '"' + (it.op ? ' fill-opacity="' + it.op + '"' : '') + stroke(it, C_LINE, 2.5) + ' stroke-linejoin="round"/>';
      else if (it.t === 'seg') { a = P(it.a); b = P(it.b); g += '<line x1="' + fx(a[0]) + '" y1="' + fx(a[1]) + '" x2="' + fx(b[0]) + '" y2="' + fx(b[1]) + '"' + stroke(it, C_LINE, 2) + ' stroke-linecap="round"/>'; }
      else if (it.t === 'line' || it.t === 'ray') { c = clipLine(P(it.a), P(it.b), it.t === 'ray'); if (c) g += '<line x1="' + fx(c[0][0]) + '" y1="' + fx(c[0][1]) + '" x2="' + fx(c[1][0]) + '" y2="' + fx(c[1][1]) + '"' + stroke(it, C_HI, 2) + '/>'; }
      else if (it.t === 'circle') { a = P(it.c); g += '<circle cx="' + fx(a[0]) + '" cy="' + fx(a[1]) + '" r="' + fx(it.r * s) + '" fill="' + (it.fill || 'none') + '"' + stroke(it, C_HI, 2) + '/>'; }
      else if (it.t === 'rmark') { g += rmark(P(it.v), P(it.a), P(it.b), it.color || C_ACC, it.z || 10); }
      else if (it.t === 'angle') {
        var v = P(it.v), pa = P(it.a), pb = P(it.b);
        var a1 = Math.atan2(pa[1] - v[1], pa[0] - v[0]), a2 = Math.atan2(pb[1] - v[1], pb[0] - v[0]);
        var d = ((a2 - a1 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI, bis = a1 + d / 2, col = it.color || C_ACC, r = it.r || (Math.abs(d) < 0.61 ? 32 : Math.abs(d) < 0.87 ? 27 : 22);
        if (Math.abs(Math.abs(d) - Math.PI / 2) < 0.009 && !it.noRight) g += rmark(v, pa, pb, col, Math.min(r, 22) * 0.55);
        else g += '<path d="M' + fx(v[0] + r * Math.cos(a1)) + ' ' + fx(v[1] + r * Math.sin(a1)) + ' A' + r + ' ' + r + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + fx(v[0] + r * Math.cos(a2)) + ' ' + fx(v[1] + r * Math.sin(a2)) + '" fill="' + (it.fill || 'none') + '" stroke="' + col + '" stroke-width="2"/>' + (it.double ? '<path d="M' + fx(v[0] + (r - 5) * Math.cos(a1)) + ' ' + fx(v[1] + (r - 5) * Math.sin(a1)) + ' A' + (r - 5) + ' ' + (r - 5) + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + fx(v[0] + (r - 5) * Math.cos(a2)) + ' ' + fx(v[1] + (r - 5) * Math.sin(a2)) + '" fill="none" stroke="' + col + '" stroke-width="2"/>' : '');
        if (it.label) { var lsz = it.size || 12, tw = textW(it.label, lsz), bc = Math.cos(bis), bs = Math.sin(bis), extN = Math.abs(bs) * (tw / 2 + 2) + Math.abs(bc) * (lsz / 2 + 2), extB = Math.abs(bc) * (tw / 2 + 2) + Math.abs(bs) * (lsz / 2 + 2), dd = it.ld || Math.min(90, Math.max(r + 5 + extB, extN / Math.tan(Math.max(Math.abs(d) / 2, 0.05)) + extB)); labels.push({ x: v[0] + dd * Math.cos(bis), y: v[1] + dd * Math.sin(bis), s: it.label, dir: [Math.cos(bis), Math.sin(bis)], size: lsz, bold: true, color: it.lcolor || (String(it.label).indexOf('?') >= 0 ? C_RED : C_TXT) }); }
      }
      else if (it.t === 'tick') {
        a = P(it.a); b = P(it.b); var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, n = it.n || 1;
        for (var z = 0; z < n; z++) { var o2 = (z - (n - 1) / 2) * 5; g += '<line x1="' + fx(mx + o2 * ux - 6 * uy) + '" y1="' + fx(my + o2 * uy + 6 * ux) + '" x2="' + fx(mx + o2 * ux + 6 * uy) + '" y2="' + fx(my + o2 * uy - 6 * ux) + '" stroke="' + (it.color || C_LINE) + '" stroke-width="2"/>'; }
      }
      else if (it.t === 'pt') {
        a = P(it.p); g += '<circle cx="' + fx(a[0]) + '" cy="' + fx(a[1]) + '" r="' + (it.r || 4) + '" fill="' + (it.color || C_HI) + '" stroke="#fff" stroke-width="1.5"/>';
        obst.push([a[0] - 5, a[1] - 5, a[0] + 5, a[1] + 5]);
        if (it.s) { var dir = it.dir || [0.7, 0.7], dl = Math.hypot(dir[0], dir[1]) || 1; labels.push({ x: a[0] + (it.off || 14) * dir[0] / dl, y: a[1] - (it.off || 14) * dir[1] / dl, s: it.s, dir: [dir[0] / dl, -dir[1] / dl], size: it.size || 13, bold: true, color: it.lcolor || it.color || C_HI }); }
      }
      else if (it.t === 'vname' || it.t === 'side') {
        var ref = P(it.ref), base = it.t === 'vname' ? P(it.p) : P(mid(it.a, it.b)), ddx = base[0] - ref[0], ddy = base[1] - ref[1];
        if (it.t === 'side') { a = P(it.a); b = P(it.b); var nx = -(b[1] - a[1]), ny = b[0] - a[0], nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl; if (nx * ddx + ny * ddy < 0) { nx = -nx; ny = -ny; } if (it.inside) { nx = -nx; ny = -ny; } ddx = nx; ddy = ny; }
        var dl2 = Math.hypot(ddx, ddy) || 1; ddx /= dl2; ddy /= dl2;
        var size = it.size || (it.t === 'vname' ? 13 : 12), off = (it.off || (it.t === 'vname' ? 11 : 8)) + Math.abs(ddx) * textW(it.s, size) / 2 + Math.abs(ddy) * size * 0.4;
        labels.push({ x: base[0] + off * ddx, y: base[1] + off * ddy, s: it.s, dir: [ddx, ddy], size: size, bold: it.t === 'side', color: it.color || (it.t === 'vname' ? C_MUT : (String(it.s).indexOf('?') >= 0 ? C_RED : C_TXT)) });
      }
      else if (it.t === 'text') { a = P(it.p); labels.push({ x: a[0] + (it.dx || 0), y: a[1] + (it.dy || 0), s: it.s, dir: it.dir || [0, -1], size: it.size || 12, bold: it.bold, color: it.color || C_TXT, anchor: it.anchor, fixed: it.fixed }); }
    });
    var placed = obst.slice();
    if (o.note) { var nw = textW(o.note, 10); placed.push([W - nw - 6, 1, W - 1, 15]); g += '<text x="' + (W - 4) + '" y="12" font-size="10" text-anchor="end" fill="' + C_MUT + '">' + o.note + '</text>'; }
    function box(L, x, y) { var w = textW(L.s, L.size) + 4, h = L.size + 2; var left = L.anchor === 'start' ? x - 2 : L.anchor === 'end' ? x - w + 2 : x - w / 2; return [left, y - h / 2, left + w, y + h / 2]; }
    function hit(bb) { return placed.some(function (p) { return bb[0] < p[2] && bb[2] > p[0] && bb[1] < p[3] && bb[3] > p[1]; }); }
    labels.forEach(function (L) {
      var best = null, cands = [[0, 0]];
      if (!L.fixed) for (var st2 = 1; st2 <= 5; st2++) { var e = st2 * 7; cands.push([L.dir[0] * e, L.dir[1] * e], [-L.dir[1] * e, L.dir[0] * e], [L.dir[1] * e, -L.dir[0] * e], [0, -e], [0, e], [e, 0], [-e, 0]); }
      for (var c = 0; c < cands.length; c++) {
        var x = L.x + cands[c][0], y = L.y + cands[c][1], bb = box(L, x, y);
        if (bb[0] < 1 || bb[2] > W - 1 || bb[1] < 1 || bb[3] > H - 1) { if (!best) best = [x, y, bb]; continue; }
        if (!hit(bb)) { best = [x, y, bb]; break; }
      }
      if (!best) { var bb0 = box(L, L.x, L.y); best = [L.x, L.y, bb0]; }
      var bb2 = best[2];
      if (bb2[0] < 1) { best[0] += 1 - bb2[0]; } if (bb2[2] > W - 1) { best[0] -= bb2[2] - W + 1; } if (bb2[1] < 1) { best[1] += 1 - bb2[1]; } if (bb2[3] > H - 1) { best[1] -= bb2[3] - H + 1; }
      placed.push(box(L, best[0], best[1]));
      g += '<text x="' + fx(best[0]) + '" y="' + fx(best[1] + L.size * 0.36) + '" font-size="' + L.size + '"' + (L.bold ? ' font-weight="700"' : '') + ' text-anchor="' + (L.anchor || 'middle') + '" fill="' + L.color + '" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">' + L.s + '</text>';
    });
    return '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Zeichnung') + '" style="max-width:' + (o.maxw || 420) + 'px">' + g + '</svg>';
  }
  /* rechte Winkel eines Vielecks automatisch markieren */
  function rightMarks(P, col) { var out = [], n = P.length; P.forEach(function (v, i) { var a = P[(i - 1 + n) % n], b = P[(i + 1) % n]; if (Math.abs((a[0] - v[0]) * (b[0] - v[0]) + (a[1] - v[1]) * (b[1] - v[1])) < 1e-7 * dist(a, v) * dist(b, v)) out.push({ t: 'rmark', v: v, a: a, b: b, color: col, z: 8 }); }); return out; }
  /* Dreieck mit Ecknamen, Seiten- und Winkelbeschriftungen. Seiten: 0 = a (BC), 1 = b (AC), 2 = c (AB) */
  function triItems(T, o) {
    o = o || {}; var c = centroid(T), names = o.names || ['A', 'B', 'C'], it = [{ t: 'poly', p: T, fill: o.fill, color: o.color }];
    var sides = o.sides || [], angles = o.angles || [];
    var S = [[T[1], T[2]], [T[0], T[2]], [T[0], T[1]]];
    angles.forEach(function (lab, i) { if (lab !== null && lab !== undefined && lab !== false) it.push({ t: 'angle', v: T[i], a: T[(i + 1) % 3], b: T[(i + 2) % 3], label: lab === true ? '' : lab, color: o.acolor, double: o.doubles && o.doubles[i] }); });
    if (!o.noNames) names.forEach(function (n, i) { if (n) it.push({ t: 'vname', p: T[i], ref: c, s: n }); });
    sides.forEach(function (lab, i) { if (lab) it.push({ t: 'side', a: S[i][0], b: S[i][1], ref: c, s: lab, color: o.scolor }); });
    return it;
  }
  /* ---------- Hilfen ---------- */
  /* ---------- Hilfen für dieses Modul ---------- */
  function deg(x) { return f(x) + '°'; }
  function dir(w, r) { r = r || 1; return [r * Math.cos(w * D2R), r * Math.sin(w * D2R)]; }
  function add(p, q) { return [p[0] + q[0], p[1] + q[1]]; }
  function isNum(v, x) { var y = M.parseNum(v); return y !== null && Math.abs(y - x) < 1e-9; }
  /* einzelner Winkel (auch über 180°), eigene Zeichnung */
  function angFig(w, lab) {
    var V = [150, 112], L = 105, r = w > 180 ? 26 : 32, s = '<svg class="viz" viewBox="0 0 300 224" role="img" aria-label="Winkel" style="max-width:320px">';
    var e1 = [V[0] + L, V[1]], e2 = [V[0] + L * Math.cos(w * D2R), V[1] - L * Math.sin(w * D2R)];
    var a1 = [V[0] + r, V[1]], a2 = [V[0] + r * Math.cos(w * D2R), V[1] - r * Math.sin(w * D2R)];
    if (Math.abs(w - 90) < 1e-9) s += '<path d="M' + (V[0] + 18) + ' ' + V[1] + ' L' + (V[0] + 18) + ' ' + (V[1] - 18) + ' L' + V[0] + ' ' + (V[1] - 18) + '" fill="' + C_FILL + '" stroke="' + C_ACC + '" stroke-width="2"/><circle cx="' + (V[0] + 9) + '" cy="' + (V[1] - 9) + '" r="2" fill="' + C_ACC + '"/>';
    else s += '<path d="M' + V[0] + ' ' + V[1] + ' L' + a1[0] + ' ' + a1[1] + ' A' + r + ' ' + r + ' 0 ' + (w > 180 ? 1 : 0) + ' 0 ' + a2[0].toFixed(1) + ' ' + a2[1].toFixed(1) + ' Z" fill="' + C_FILL + '" stroke="' + C_ACC + '" stroke-width="2"/>';
    s += '<line x1="' + V[0] + '" y1="' + V[1] + '" x2="' + e1[0] + '" y2="' + e1[1] + '" stroke="' + C_LINE + '" stroke-width="2.5" stroke-linecap="round"/><line x1="' + V[0] + '" y1="' + V[1] + '" x2="' + e2[0].toFixed(1) + '" y2="' + e2[1].toFixed(1) + '" stroke="' + C_LINE + '" stroke-width="2.5" stroke-linecap="round"/><circle cx="' + V[0] + '" cy="' + V[1] + '" r="3.5" fill="' + C_LINE + '"/>';
    var bis = w / 2, d = w > 180 ? 46 : Math.abs(w - 90) < 1e-9 ? 40 : Math.max(52, 30 / Math.sin(Math.max(w, 12) * D2R / 2) * 0.9);
    if (w > 180) d = 46;
    if (lab) s += '<text x="' + (V[0] + d * Math.cos(bis * D2R)).toFixed(1) + '" y="' + (V[1] - d * Math.sin(bis * D2R) + 5).toFixed(1) + '" font-size="15" font-weight="700" text-anchor="middle" fill="' + C_TXT + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + lab + '</text>';
    return s + '</svg>';
  }
  /* zwei sich schneidende Geraden mit den Winkeln α, β, γ, δ (gegen den Uhrzeigersinn ab der Halbgeraden nach rechts) */
  function crossItems(w, rot, labs) {
    var O = [0, 0], R = 5, d0 = rot || 0, rays = [d0, d0 + w, d0 + 180, d0 + w + 180].map(function (a) { return dir(a, R); }), it = [];
    it.push({ t: 'seg', a: rays[0], b: rays[2], color: C_LINE, w: 2.5 }); it.push({ t: 'seg', a: rays[1], b: rays[3], color: C_LINE, w: 2.5 });
    var cols = [C_ACC, C_HI, C_ACC, C_HI];
    for (var i = 0; i < 4; i++) if (labs[i] !== null) it.push({ t: 'angle', v: O, a: rays[i], b: rays[(i + 1) % 4], label: labs[i], color: cols[i], r: i % 2 ? 17 : 26 });
    it.push({ t: 'pt', p: O, r: 3, color: C_LINE });
    return it;
  }
  function crossFig(w, labs, rot) { return scene(crossItems(w, rot, labs), { W: 300, H: 230, pad: 10, bounds: [-5.2, 5.2, -3.9, 3.9], label: 'Zwei sich schneidende Geraden', maxw: 340 }); }
  function triangle(al, be, c) { c = c || 10; var ga = 180 - al - be, b = c * Math.sin(be * D2R) / Math.sin(ga * D2R); return [[0, 0], [c, 0], [b * Math.cos(al * D2R), b * Math.sin(al * D2R)]]; }
  function triFig(al, be, labs, o) { o = o || {}; var T = triangle(al, be); return scene(triItems(T, { angles: labs }).concat(o.extra ? o.extra(T) : []), { W: 340, H: 220, pad: 24, label: 'Dreieck', maxw: 400, bounds: o.bounds ? o.bounds(T) : null }); }
  function triAngles(minA) { var al, be, ga; do { al = M.rnd(minA || 25, 110); be = M.rnd(25, 110); ga = 180 - al - be; } while (ga < 22); return [al, be, ga]; }
  var ARTEN = ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'überstumpfer Winkel'];
  function artOf(w) { return w < 90 ? 0 : w === 90 ? 1 : w < 180 ? 2 : w === 180 ? 3 : 4; }

  var gen = {
    art: function () {
      var k = M.rnd(0, 4), w = [M.rnd(4, 17) * 5, 90, M.rnd(19, 34) * 5, 180, M.rnd(39, 68) * 5][k];
      return { skill: 'Winkelarten erkennen', level: 1, q: 'Der Winkel ist ' + deg(w) + ' groß. Welche Winkelart ist das?' + angFig(w, deg(w)),
        inputs: [{ kind: 'mc', label: 'Winkelart', options: ARTEN, answer: k }],
        hints: ['Vergleiche mit 90° (rechter Winkel) und 180° (gestreckter Winkel).', 'Unter 90°: spitz. Genau 90°: recht. Zwischen 90° und 180°: stumpf.', 'Genau 180°: gestreckt. Zwischen 180° und 360°: überstumpf.'],
        solution: deg(w) + ' ist ein ' + ARTEN[k] + '.',
        verify: function () { return artOf(w) === k || 'Art falsch'; } };
    },
    neben: function () {
      var a = M.rnd(5, 31) * 5; if (a === 90) a = 85;
      var it = [{ t: 'seg', a: [-5, 0], b: [5, 0], color: C_LINE, w: 2.5 }, { t: 'seg', a: [0, 0], b: dir(a, 4.6), color: C_LINE, w: 2.5 }, { t: 'angle', v: [0, 0], a: [5, 0], b: dir(a, 4.6), label: 'α = ' + deg(a), color: C_ACC, r: 26 }, { t: 'angle', v: [0, 0], a: dir(a, 4.6), b: [-5, 0], label: 'β = ?', color: C_HI, r: 22 }, { t: 'pt', p: [0, 0], r: 3, color: C_LINE }];
      return { skill: 'Nebenwinkel', level: 1, q: 'α und β sind Nebenwinkel. Berechne β.' + scene(it, { W: 320, H: 180, pad: 10, bounds: [-5.3, 5.3, -0.8, 4.9], label: 'Nebenwinkel', maxw: 360 }),
        inputs: [{ kind: 'num', label: 'β =', unit: '°', answer: 180 - a }],
        hints: ['Nebenwinkel liegen an einer Geraden nebeneinander.', 'Zusammen bilden sie einen gestreckten Winkel: α + β = 180°.', 'β = 180° − ' + deg(a) + '.'],
        solution: 'β = 180° − α = 180° − ' + deg(a) + ' = ' + deg(180 - a) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (x === a) return 'Nebenwinkel sind nur gleich groß, wenn beide 90° sind. Sie ergänzen sich zu 180°.'; if (x === 90 - a || x === 360 - a) return 'Nebenwinkel ergänzen sich zu 180°, nicht zu ' + (x === 90 - a ? '90°' : '360°') + '.'; return null; },
        verify: function () { return a + (180 - a) === 180 || 'falsch'; } };
    },
    scheitel: function (lvl) {
      var a = M.rnd(5, 33) * 5; if (a === 90) a = 70;
      var rot = lvl >= 2 ? M.rnd(-3, 3) * 10 : 0;
      return { skill: 'Scheitel- und Nebenwinkel', level: lvl, q: 'Zwei Geraden schneiden sich. Es ist α = ' + deg(a) + '. Berechne β, γ und δ.' + crossFig(a, ['α = ' + deg(a), 'β', 'γ', 'δ'], rot),
        inputs: [{ kind: 'num', label: 'β =', unit: '°', answer: 180 - a }, { kind: 'num', label: 'γ =', unit: '°', answer: a }, { kind: 'num', label: 'δ =', unit: '°', answer: 180 - a }],
        hints: ['β liegt neben α. Nebenwinkel ergänzen sich zu 180°.', 'γ liegt α genau gegenüber. Scheitelwinkel sind gleich groß.', 'β = 180° − ' + deg(a) + ' = ' + deg(180 - a) + '. δ ist der Scheitelwinkel von β.'],
        solution: 'β = 180° − ' + deg(a) + ' = ' + deg(180 - a) + ' (Nebenwinkel). γ = α = ' + deg(a) + ' (Scheitelwinkel). δ = β = ' + deg(180 - a) + ' (Scheitelwinkel). Kontrolle: ' + a + '° + ' + (180 - a) + '° + ' + a + '° + ' + (180 - a) + '° = 360°.',
        mistakes: function (v) { var b = M.parseNum(v[0]), c = M.parseNum(v[1]); if (b === a && c === 180 - a) return 'Du hast β und γ vertauscht. γ liegt α gegenüber (Scheitelwinkel), β liegt daneben (Nebenwinkel).'; if (c !== null && c === 180 - a) return 'γ liegt α genau gegenüber. Scheitelwinkel sind gleich groß.'; return null; },
        verify: function () { return 2 * a + 2 * (180 - a) === 360 || 'Summe falsch'; } };
    },
    dreieck: function () {
      var w = triAngles(), miss = M.rnd(0, 2), N = ['α', 'β', 'γ'], given = w.filter(function (x, i) { return i !== miss; });
      return { skill: 'Winkelsumme im Dreieck', level: 1, q: 'Berechne den fehlenden Winkel ' + N[miss] + '.' + triFig(w[0], w[1], w.map(function (x, i) { return i === miss ? N[i] + ' = ?' : N[i] + ' = ' + x + '°'; })),
        inputs: [{ kind: 'num', label: N[miss] + ' =', unit: '°', answer: w[miss] }],
        hints: ['Im Dreieck gilt: α + β + γ = 180°.', 'Addiere die bekannten Winkel: ' + given[0] + '° + ' + given[1] + '° = ' + (given[0] + given[1]) + '°.', N[miss] + ' = 180° − ' + (given[0] + given[1]) + '°.'],
        solution: N[miss] + ' = 180° − ' + given[0] + '° − ' + given[1] + '° = ' + deg(w[miss]) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (x === 180 - given[0] || x === 180 - given[1]) return 'Du hast nur einen Winkel von 180° abgezogen. Ziehe beide bekannten Winkel ab.'; if (x === 360 - given[0] - given[1]) return 'Die Winkelsumme im Dreieck ist 180°, nicht 360°.'; return null; },
        verify: function () { return w[0] + w[1] + w[2] === 180 || 'Summe falsch'; } };
    },
    gleichschenklig: function () {
      var top = 2 * M.rnd(10, 60), base = (180 - top) / 2, ask = Math.random() < 0.5;
      var labs = ask ? ['α = ?', 'β', 'γ = ' + top + '°'] : ['α = ' + base + '°', 'β', 'γ = ?'];
      var extra = function (T) { return [{ t: 'tick', a: T[0], b: T[2], n: 1 }, { t: 'tick', a: T[1], b: T[2], n: 1 }]; };
      return { skill: 'Gleichschenkliges Dreieck', level: 2, q: 'Das Dreieck ist gleichschenklig mit AC = BC. ' + (ask ? 'Der Winkel an der Spitze ist γ = ' + top + '°. Berechne den Basiswinkel α.' : 'Der Basiswinkel ist α = ' + base + '°. Berechne den Winkel γ an der Spitze.') + triFig(base, base, labs, { extra: extra }),
        inputs: [{ kind: 'num', label: (ask ? 'α' : 'γ') + ' =', unit: '°', answer: ask ? base : top }],
        hints: ['Im gleichschenkligen Dreieck sind die beiden Basiswinkel α und β gleich groß.', ask ? 'Für α und β bleiben zusammen 180° − ' + top + '° = ' + (180 - top) + '°.' : 'α und β sind zusammen 2 · ' + base + '° = ' + 2 * base + '°.', ask ? 'Teile durch 2.' : 'γ = 180° − ' + 2 * base + '°.'],
        solution: ask ? 'α = β = (180° − ' + top + '°) : 2 = ' + deg(base) + '.' : 'γ = 180° − 2 · ' + base + '° = ' + deg(top) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (ask && x === 180 - top) return 'Das sind beide Basiswinkel zusammen. Teile noch durch 2.'; if (!ask && x === 180 - base) return 'Denke daran: Es gibt zwei gleich große Basiswinkel. Ziehe beide ab.'; return null; },
        verify: function () { return 2 * base + top === 180 || 'falsch'; } };
    },
    parallelen: function (lvl) {
      var a = M.rnd(8, 28) * 5; if (a === 90) a = 75;
      var typ = M.pick(['stufen', 'wechsel', 'neben']), h = 3, S2 = [h / Math.tan(a * D2R), h];
      var up = dir(a, 1), it = [{ t: 'line', a: [-6, 0], b: [6, 0], color: C_LINE, w: 2.2 }, { t: 'line', a: [-6, h], b: [6, h], color: C_LINE, w: 2.2 }, { t: 'line', a: add([0, 0], dir(a, -3)), b: add(S2, dir(a, 3)), color: C_HI, w: 2.2 }];
      it.push({ t: 'angle', v: [0, 0], a: [1, 0], b: up, label: 'α = ' + deg(a), color: C_ACC, r: 24 });
      var ans, rel, lab = 'β = ?';
      if (typ === 'stufen') { it.push({ t: 'angle', v: S2, a: add(S2, [1, 0]), b: add(S2, up), label: lab, color: C_GRN, r: 24 }); ans = a; rel = 'β und α sind <b>Stufenwinkel</b> (sie liegen an beiden Parallelen in derselben Lage). Stufenwinkel an Parallelen sind gleich groß.'; }
      else if (typ === 'wechsel') { it.push({ t: 'angle', v: S2, a: add(S2, [-1, 0]), b: add(S2, [-up[0], -up[1]]), label: lab, color: C_GRN, r: 24 }); ans = a; rel = 'β und α sind <b>Wechselwinkel</b> (sie liegen über Kreuz). Wechselwinkel an Parallelen sind gleich groß.'; }
      else { it.push({ t: 'angle', v: S2, a: add(S2, up), b: add(S2, [-1, 0]), label: lab, color: C_GRN, r: 24 }); ans = 180 - a; rel = 'Der Stufenwinkel von α liegt bei der oberen Parallele direkt neben β. β ist also sein <b>Nebenwinkel</b>: β = 180° − α.'; }
      var xs = [-3, 3 + S2[0]];
      return { skill: 'Winkel an Parallelen', level: lvl >= 3 ? 3 : 2, q: 'Die beiden waagerechten Geraden sind parallel. Berechne den Winkel β.' + scene(it, { W: 340, H: 220, pad: 8, bounds: [Math.min(-3.6, S2[0] - 3.6), Math.max(3.6, S2[0] + 3.6), -1.6, h + 1.6], label: 'Parallelen mit einer schneidenden Geraden', maxw: 380 }),
        inputs: [{ kind: 'num', label: 'β =', unit: '°', answer: ans }],
        hints: ['Verschiebe den Winkel α gedanklich entlang der blauen Geraden nach oben zur zweiten Parallele.', 'Dort entsteht derselbe Winkel α in derselben Lage (Stufenwinkel).', typ === 'neben' ? 'β liegt neben diesem Winkel an der Geraden. Nebenwinkel ergänzen sich zu 180°.' : 'Prüfe: Liegt β in derselben Lage oder genau gegenüber (Scheitelwinkel)? Dann ist β = α.'],
        solution: rel + ' β = ' + (typ === 'neben' ? '180° − ' + deg(a) + ' = ' : '') + deg(ans) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (x === 180 - ans) return typ === 'neben' ? 'β ist nicht gleich α. β liegt neben dem Stufenwinkel von α und ergänzt ihn zu 180°.' : 'β ist hier genau so groß wie α. Vergleiche die Lage der Winkel an den beiden Parallelen.'; return null; },
        verify: function () { return typ === 'neben' ? ans + a === 180 : ans === a || 'falsch'; } };
    },
    aussen: function () {
      var w = triAngles(30), ext = 180 - w[1];
      var extra = function (T) { var B = T[1], E = add(B, [3.2, 0]); return [{ t: 'seg', a: B, b: E, color: C_MUT, dash: '5 4', w: 1.8 }, { t: 'angle', v: B, a: E, b: T[2], label: deg(ext), color: C_HI, r: 22 }]; };
      return { skill: 'Außenwinkel und Winkelsumme', level: 3, q: 'Die Seite AB wurde über B hinaus verlängert. Der Winkel zwischen der Verlängerung und der Seite BC ist ' + deg(ext) + ' groß. Es ist α = ' + deg(w[0]) + '. Berechne β und γ.' + triFig(w[0], w[1], ['α = ' + w[0] + '°', 'β', 'γ'], { extra: extra, bounds: function (T) { var xs = [0, 13.2, T[2][0]], ys = [0, T[2][1]]; return [Math.min.apply(null, xs), Math.max.apply(null, xs), 0, Math.max.apply(null, ys)]; } }),
        inputs: [{ kind: 'num', label: 'β =', unit: '°', answer: w[1] }, { kind: 'num', label: 'γ =', unit: '°', answer: w[2] }],
        hints: ['β und der Winkel ' + deg(ext) + ' sind Nebenwinkel.', 'β = 180° − ' + deg(ext) + ' = ' + deg(w[1]) + '.', 'γ = 180° − ' + w[0] + '° − ' + w[1] + '°.'],
        solution: 'β = 180° − ' + deg(ext) + ' = ' + deg(w[1]) + ' (Nebenwinkel). γ = 180° − ' + w[0] + '° − ' + w[1] + '° = ' + deg(w[2]) + '. Übrigens: ' + deg(ext) + ' = α + γ.',
        mistakes: function (v) { var b = M.parseNum(v[0]); if (b !== null && b === ext) return 'Der markierte Winkel liegt außen. β ist sein Nebenwinkel im Inneren des Dreiecks.'; return null; },
        verify: function () { return ext === w[0] + w[2] || 'Außenwinkelsatz verletzt'; } };
    },
    moeglich: function () {
      var ok = triAngles(), bad = [];
      while (bad.length < 3) { var a = M.rnd(20, 110), b = M.rnd(20, 100), c = M.rnd(20, 100); if (a + b + c !== 180 && Math.abs(a + b + c - 180) <= 40 && !bad.some(function (x) { return x[0] === a && x[1] === b; })) bad.push([a, b, c]); }
      var opts = M.shuffle([ok].concat(bad));
      return { skill: 'Winkel im Dreieck prüfen', level: 1, q: 'Welche drei Winkel können zu <b>einem</b> Dreieck gehören?', inputs: [{ kind: 'mc', label: 'Wähle aus', options: opts.map(function (w) { return w[0] + '°, ' + w[1] + '° und ' + w[2] + '°'; }), answer: opts.indexOf(ok) }],
        hints: ['Addiere jeweils die drei Winkel.', 'Nur bei einem Dreieck ergibt die Summe genau 180°.', 'Prüfe alle vier Möglichkeiten nacheinander.'],
        solution: ok[0] + '° + ' + ok[1] + '° + ' + ok[2] + '° = 180°. ' + bad.map(function (w) { return w[0] + '° + ' + w[1] + '° + ' + w[2] + '° = ' + (w[0] + w[1] + w[2]) + '°'; }).join(', ') + '.' };
    },
    gleichung: function () {
      var t = M.pick(['doppelt', 'plus']), a, b, c, txt, eq;
      if (t === 'doppelt') { do { a = M.rnd(15, 40); } while ((180 - 3 * a) <= 10 || (180 - 3 * a) % 1); b = 2 * a; c = 180 - 3 * a; var k = c; txt = 'In einem Dreieck ist β doppelt so groß wie α. Der Winkel γ ist ' + c + '° groß.'; eq = 'α + 2α + ' + c + '° = 180° ⇒ 3α = ' + (180 - c) + '° ⇒ α = ' + a + '°'; }
      else { var d = M.rnd(2, 6) * 5; do { a = M.rnd(20, 50); } while (180 - 3 * a - d <= 15); b = a + d; c = 180 - 2 * a - d; var e = c - a; txt = 'In einem Dreieck ist β um ' + d + '° größer als α. γ ist um ' + e + '° ' + (e >= 0 ? 'größer' : 'kleiner') + ' als α.'; if (e < 0) txt = txt.replace(e + '°', (-e) + '°'); eq = 'α + (α + ' + d + '°) + (α ' + (e >= 0 ? '+ ' + e : '− ' + (-e)) + '°) = 180° ⇒ 3α ' + (d + e >= 0 ? '+ ' + (d + e) : '− ' + (-(d + e))) + '° = 180° ⇒ 3α = ' + (180 - d - e) + '° ⇒ α = ' + a + '°'; if (e === 0) return gen.gleichung(); }
      return { skill: 'Winkel mit Gleichung', level: 3, q: txt + ' Berechne alle drei Winkel.',
        inputs: [{ kind: 'num', label: 'α =', unit: '°', answer: a }, { kind: 'num', label: 'β =', unit: '°', answer: b }, { kind: 'num', label: 'γ =', unit: '°', answer: c }],
        hints: ['Drücke alle Winkel mit α aus und nutze α + β + γ = 180°.', t === 'doppelt' ? 'β = 2α. Also: α + 2α + ' + c + '° = 180°.' : 'β = α + ' + (b - a) + '°, γ = α ' + (c - a >= 0 ? '+ ' : '− ') + Math.abs(c - a) + '°. Setze in die Winkelsumme ein.', 'Löse die Gleichung nach α auf und berechne dann β und γ.'],
        solution: eq + '. β = ' + deg(b) + ', γ = ' + deg(c) + '. Kontrolle: ' + a + '° + ' + b + '° + ' + c + '° = 180°.',
        verify: function () { return a + b + c === 180 && a > 0 && b > 0 && c > 0 || 'Summe falsch'; } };
    }
  };

  return {
    id: '021', title: 'Winkel und Dreiecke', bereich: 'Geometrie', minutes: '45 bis 60',
    vorkenntnisse: 'Winkel messen und zeichnen mit dem Geodreieck, Dreiecke benennen',
    lead: 'Wo sich Geraden kreuzen, entstehen Winkel, die eng zusammenhängen. Du entdeckst Nebenwinkel, Scheitelwinkel und warum jedes Dreieck 180° hat.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/5YLm6hRpAno', title: 'Winkelpaare: Nebenwinkel, Scheitelwinkel, Stufenwinkel, Wechselwinkel', ch: 'Lehrerschmidt' }, html: '<p>Auf dem Schulhof kreuzen sich zwei gerade Wege. Jonas misst an der Kreuzung einen Winkel von <b>60°</b>. Lea behauptet: „Dann weiß ich auch, wie groß die anderen drei Winkel sind, ohne zu messen.“</p><p class="note">Leitfrage: Wie kann Lea die anderen Winkel kennen? Und welche Winkel hängen in einem Dreieck zusammen?</p><p>In diesem Modul lernst du Winkelarten kennen, entdeckst Beziehungen zwischen Winkeln und berechnest fehlende Winkel in Dreiecken.</p>' },
    ziele: ['Ich unterscheide spitze, rechte, stumpfe, gestreckte und überstumpfe Winkel.', 'Ich berechne Nebenwinkel und erkenne Scheitelwinkel.', 'Ich nutze Stufen- und Wechselwinkel an parallelen Geraden.', 'Ich kenne die Winkelsumme im Dreieck und berechne fehlende Winkel.', 'Ich berechne Winkel in gleichschenkligen Dreiecken und mit Gleichungen.'],
    fachwoerter: [['Nebenwinkel', 'Zwei Winkel, die an einer Geraden nebeneinander liegen. Zusammen sind sie 180° groß.'], ['Scheitelwinkel', 'Zwei Winkel, die sich an einer Geradenkreuzung genau gegenüberliegen. Sie sind gleich groß.'], ['Stufenwinkel und Wechselwinkel', 'Winkel an zwei parallelen Geraden, die von einer dritten Geraden geschnitten werden. Sie sind gleich groß.'], ['Winkelsumme', 'Die Summe aller Innenwinkel. Im Dreieck ist sie 180°.'], ['Basiswinkel', 'Die beiden gleich großen Winkel an der Grundseite eines gleichschenkligen Dreiecks.']],
    diagnose: [
      { q: 'Wie viel Grad hat ein rechter Winkel?', options: ['90°', '180°', '45°', 'Weiß ich noch nicht'], answer: 0, why: 'Ein rechter Winkel ist ein Viertel einer vollen Drehung: 360° : 4 = 90°.', review: 'Winkel und Drehungen (Klasse 5/6)' },
      { q: 'Wie viel Grad hat eine volle Drehung?', options: ['360°', '180°', '100°', 'Weiß ich noch nicht'], answer: 0, why: 'Eine volle Drehung (Vollwinkel) hat 360°.', review: 'Winkel messen' },
      { q: 'Welche Geraden schneiden sich nie?', options: ['parallele Geraden', 'senkrechte Geraden', 'jede zwei Geraden', 'Weiß ich noch nicht'], answer: 0, why: 'Parallele Geraden haben überall denselben Abstand und schneiden sich nicht.', review: 'Parallele und senkrechte Geraden' },
      { q: 'Welches Dreieck hat zwei gleich lange Seiten?', options: ['gleichschenkliges Dreieck', 'rechtwinkliges Dreieck', 'unregelmäßiges Dreieck', 'Weiß ich noch nicht'], answer: 0, why: 'Ein gleichschenkliges Dreieck hat zwei gleich lange Schenkel.', review: 'Dreiecksarten nach Seiten' }],
    erklaerung:
      '<h3>1. Winkelarten</h3><ul><li><b>spitz:</b> kleiner als 90°</li><li><b>recht:</b> genau 90°</li><li><b>stumpf:</b> zwischen 90° und 180°</li><li><b>gestreckt:</b> genau 180°</li><li><b>überstumpf:</b> zwischen 180° und 360°</li><li><b>Vollwinkel:</b> genau 360°</li></ul>' +
      '<h3>2. Nebenwinkel und Scheitelwinkel</h3>' + crossFig(60, ['α = 60°', 'β = 120°', 'γ = 60°', 'δ = 120°']) +
      '<div class="merk"><b>Merke:</b> <b>Nebenwinkel</b> ergänzen sich zu 180°: α + β = 180°.<br><b>Scheitelwinkel</b> sind gleich groß: γ = α und δ = β.</div><p>So kennt Lea aus dem Einstieg alle Winkel: 60°, 120°, 60° und 120°.</p>' +
      '<h3>3. Winkel an Parallelen</h3><p>Wird ein Paar paralleler Geraden von einer dritten Geraden geschnitten, entstehen an beiden Schnittpunkten dieselben Winkel. <b>Stufenwinkel</b> liegen in derselben Lage, <b>Wechselwinkel</b> liegen über Kreuz. Beide sind gleich groß.</p>' +
      '<h3>4. Winkelsumme im Dreieck</h3><div class="merk"><b>Merke:</b> In jedem Dreieck gilt: <span class="big-math">α + β + γ = 180°</span></div>' +
      '<p><b>Begründung:</b> Zeichne durch C eine Parallele zu AB. Dort findest du α und β als Wechselwinkel wieder. Zusammen mit γ bilden sie einen gestreckten Winkel, also 180°.</p>' +
      triFig(55, 70, ['α = 55°', 'β = 70°', 'γ = 55°']) + '<p>Im Bild: γ = 180° − 55° − 70° = 55°.</p>' +
      '<p class="note">Im <b>gleichschenkligen</b> Dreieck sind die beiden Basiswinkel gleich groß. Im <b>gleichseitigen</b> Dreieck sind alle drei Winkel 60°.</p>',
    entdecken: {
      html: '<p>Zwei Geraden schneiden sich. Verändere den Winkel α und drehe die ganze Figur. Beobachte die vier Winkel.</p><div class="ctl"><label>α = <b id="v_a"></b> <input type="range" id="r_a" min="20" max="160" step="5" value="50"></label><label>Drehung = <b id="v_r"></b> <input type="range" id="r_r" min="0" max="90" step="10" value="0"></label></div><div id="e_g"></div><p class="big-math" id="e_t"></p><p class="note">Welche Winkel sind immer gleich groß? Welche ergeben zusammen 180°?</p>',
      init: function (root, done) {
        var n = 0, q = function (s) { return root.querySelector(s); };
        function draw() {
          var a = +q('#r_a').value, r = +q('#r_r').value;
          q('#v_a').textContent = a + '°'; q('#v_r').textContent = r + '°';
          q('#e_g').innerHTML = crossFig(a, ['α = ' + a + '°', 'β = ' + (180 - a) + '°', 'γ = ' + a + '°', 'δ = ' + (180 - a) + '°'], r);
          q('#e_t').innerHTML = 'α + β = ' + a + '° + ' + (180 - a) + '° = 180° &nbsp; γ = α = ' + a + '°';
        }
        root.querySelectorAll('input[type=range]').forEach(function (x) { x.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Richtig: Gegenüberliegende Winkel (Scheitelwinkel) sind immer gleich groß. Nebeneinanderliegende Winkel (Nebenwinkel) ergeben immer 180°. Die Drehung ändert daran nichts.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Winkel an einer Kreuzung und im Dreieck', q: 'Zwei Geraden schneiden sich, dabei entsteht α = 65°. Der Winkel γ liegt α gegenüber. In einem Dreieck sind zwei Winkel 65° und 40° groß. Wie groß ist γ und wie groß ist der dritte Winkel im Dreieck?',
      steps: ['γ liegt α gegenüber, also ist γ der Scheitelwinkel von α.', 'Scheitelwinkel sind gleich groß: γ = 65°.', 'Im Dreieck gilt die Winkelsumme 180°. Die zwei bekannten Winkel ergeben 65° + 40° = 105°.', 'Dritter Winkel: 180° − 105° = 75°.', 'Antwort: γ = 65°, der dritte Winkel ist 75°. Kontrolle: 65° + 40° + 75° = 180°.' + triFig(65, 40, ['65°', '40°', '75°'])] },
    tasks: { gen: gen, plan: { G: ['art:1', 'neben:1', 'moeglich:1', 'dreieck:1'], S: ['art:1', 'neben:1', 'scheitel:2', 'dreieck:1', 'gleichschenklig:2'], E: ['scheitel:2', 'parallelen:2', 'dreieck:1', 'gleichschenklig:2', 'aussen:3', 'parallelen:3'] },
      extra: 'gleichung', test: ['art:1', 'neben:1', 'scheitel:2', 'dreieck:1', 'gleichschenklig:2', 'parallelen:2'] },
    lerncheck: ['Ich erkenne und benenne Winkelarten.', 'Ich berechne Nebenwinkel und Scheitelwinkel.', 'Ich nutze Stufen- und Wechselwinkel an Parallelen.', 'Ich berechne fehlende Winkel im Dreieck.']
  };
})();
