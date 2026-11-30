/* Modul 024 (Klasse 7) · Koordinatensystem und Graphen */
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
  function pz(x, y) { return '(' + f(x) + ' | ' + f(y) + ')'; }
  function isNum(v, x) { var y = M.parseNum(v); return y !== null && Math.abs(y - x) < 1e-9; }
  function grid(items, R) { R = R || 6; return scene(items, { bounds: [-R - 1.2, R + 1.2, -R - 1.2, R + 1.2], grid: true, gridStep: 1, W: 330, H: 330, pad: 6, label: 'Koordinatensystem', maxw: 360 }); }
  function rpt(R, noAxis) { var x, y; do { x = M.rnd(-R, R); y = M.rnd(-R, R); } while (noAxis && (x === 0 || y === 0)); return [x, y]; }
  function quadOf(p) { return p[0] > 0 && p[1] > 0 ? 0 : p[0] < 0 && p[1] > 0 ? 1 : p[0] < 0 && p[1] < 0 ? 2 : p[0] > 0 && p[1] < 0 ? 3 : 4; }
  var QN = ['I. Quadrant', 'II. Quadrant', 'III. Quadrant', 'IV. Quadrant', 'auf einer Achse'];
  /* Liniendiagramm für Sachsituationen */
  function lineGraph(pts, o) {
    var W = 340, H = 230, l = 44, r = 14, t = 14, b = 36, xs = o.xr, ys = o.yr;
    function X(x) { return l + (x - xs[0]) / (xs[1] - xs[0]) * (W - l - r); }
    function Y(y) { return H - b - (y - ys[0]) / (ys[1] - ys[0]) * (H - t - b); }
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Graph') + '" style="max-width:' + (o.maxw || 400) + 'px">';
    for (var x = xs[0]; x <= xs[1] + 1e-9; x += o.xs) { s += '<line x1="' + X(x) + '" y1="' + Y(ys[0]) + '" x2="' + X(x) + '" y2="' + Y(ys[1]) + '" stroke="' + C_GRID + '"/><text x="' + X(x) + '" y="' + (H - b + 14) + '" font-size="10" text-anchor="middle" fill="' + C_MUT + '">' + f(x) + '</text>'; }
    for (var y = ys[0]; y <= ys[1] + 1e-9; y += o.ys) { s += '<line x1="' + l + '" y1="' + Y(y) + '" x2="' + (W - r) + '" y2="' + Y(y) + '" stroke="' + (y === 0 ? C_TXT : C_GRID) + '"' + (y === 0 ? ' stroke-width="1.5"' : '') + '/><text x="' + (l - 5) + '" y="' + (Y(y) + 4) + '" font-size="10" text-anchor="end" fill="' + C_MUT + '">' + (y < 0 ? '−' + (-y) : y) + '</text>'; }
    s += '<line x1="' + l + '" y1="' + Y(ys[0]) + '" x2="' + l + '" y2="' + Y(ys[1]) + '" stroke="' + C_TXT + '" stroke-width="1.5"/>';
    s += '<text x="' + (W - r) + '" y="' + (H - 4) + '" font-size="11" text-anchor="end" fill="' + C_TXT + '">' + o.xl + '</text><text x="4" y="' + (t - 3) + '" font-size="11" fill="' + C_TXT + '">' + o.yl + '</text>';
    s += '<polyline points="' + pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + (o.color || C_HI) + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (o.dots) pts.forEach(function (p) { s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3" fill="' + (o.color || C_HI) + '"/>'; });
    return s + '</svg>';
  }
  /* Temperaturverlauf eines Wintertages: Messung alle 2 Stunden von 6 bis 20 Uhr */
  function tempDay() {
    var T = [], v = M.rnd(-6, -2), peak = M.pick([12, 14]);
    for (var h = 6; h <= 20; h += 2) { T.push([h, v]); v += h < peak ? M.rnd(1, 3) : M.rnd(-3, -1); }
    return T;
  }
  function tempGraph(T) { var lo = Math.min.apply(null, T.map(function (p) { return p[1]; })), hi = Math.max.apply(null, T.map(function (p) { return p[1]; })); return lineGraph(T, { xr: [6, 20], yr: [Math.floor((lo - 1) / 2) * 2, Math.ceil((hi + 1) / 2) * 2], xs: 2, ys: 2, xl: 'Uhrzeit (h)', yl: 'Temperatur (°C)', dots: true, label: 'Temperaturverlauf' }); }
  var gen = {
    ablesen: function (lvl) {
      var p = rpt(lvl >= 3 ? 6 : 5, lvl < 3);
      return { skill: 'Koordinaten ablesen', level: lvl, q: 'Lies die Koordinaten des Punktes P ab.' + grid([{ t: 'pt', p: p, s: 'P', color: C_ACC, r: 5 }]),
        inputs: [{ kind: 'num', label: 'x =', answer: p[0] }, { kind: 'num', label: 'y =', answer: p[1] }],
        hints: ['Die x-Koordinate liest du auf der waagerechten Achse ab, die y-Koordinate auf der senkrechten Achse.', 'Gehe vom Ursprung aus zuerst nach rechts (+) oder links (−), dann nach oben (+) oder unten (−).', 'P liegt ' + Math.abs(p[0]) + ' Kästchen ' + (p[0] >= 0 ? 'rechts' : 'links') + ' und ' + Math.abs(p[1]) + ' Kästchen ' + (p[1] >= 0 ? 'oben' : 'unten') + '.'],
        solution: 'P' + pz(p[0], p[1]) + '. Erst x = ' + f(p[0]) + ', dann y = ' + f(p[1]) + '.',
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); if (a === p[1] && b === p[0] && p[0] !== p[1]) return 'Du hast x und y vertauscht. Zuerst kommt die x-Koordinate (waagerecht), dann die y-Koordinate (senkrecht).'; if (a !== null && b !== null && Math.abs(a) === Math.abs(p[0]) && Math.abs(b) === Math.abs(p[1]) && (a !== p[0] || b !== p[1])) return 'Achte auf die Vorzeichen: links vom Ursprung ist x negativ, unterhalb ist y negativ.'; return null; },
        verify: function () { return true; } };
    },
    quadrant: function () {
      var p = Math.random() < 0.2 ? (Math.random() < 0.5 ? [0, M.nz(-8, 8)] : [M.nz(-8, 8), 0]) : rpt(9, true), k = quadOf(p);
      return { skill: 'Quadranten bestimmen', level: 1, q: 'In welchem Quadranten liegt der Punkt A' + pz(p[0], p[1]) + '?',
        inputs: [{ kind: 'mc', label: 'Lage', options: QN, answer: k }],
        hints: ['Die Achsen teilen das Koordinatensystem in vier Quadranten. Sie werden gegen den Uhrzeigersinn gezählt, beginnend oben rechts.', 'I: x > 0, y > 0. II: x < 0, y > 0. III: x < 0, y < 0. IV: x > 0, y < 0.', 'Ist eine Koordinate 0, liegt der Punkt auf einer Achse.'],
        solution: 'x = ' + f(p[0]) + ' und y = ' + f(p[1]) + ': ' + (k === 4 ? 'Eine Koordinate ist 0, der Punkt liegt auf einer Achse.' : 'Der Punkt liegt im ' + QN[k] + '.'),
        mistakes: function (v) { if (v[0] === '' || k === 4) return null; var w = +v[0]; if ((k === 1 && w === 3) || (k === 3 && w === 1)) return 'Die Quadranten werden gegen den Uhrzeigersinn gezählt: I oben rechts, II oben links, III unten links, IV unten rechts.'; return null; },
        verify: function () { return true; } };
    },
    welcher: function () {
      var p = rpt(5, true), c = [p, [p[1], p[0]], [-p[0], p[1]], [p[0], -p[1]]];
      if (p[0] === p[1] || p[0] === -p[1]) c[1] = [-p[0], -p[1]];
      var seen = {}, pts = []; c.forEach(function (q) { var k = q.join(','); if (!seen[k]) { seen[k] = 1; pts.push(q); } });
      while (pts.length < 4) { var r = rpt(5, true); if (!seen[r.join(',')]) { seen[r.join(',')] = 1; pts.push(r); } }
      pts = M.shuffle(pts); var names = ['A', 'B', 'C', 'D'], ans = pts.findIndex(function (q) { return q[0] === p[0] && q[1] === p[1]; });
      var cols = [C_ACC, C_HI, C_GRN, '#9333ea'];
      return { skill: 'Punkt zu Koordinaten finden', level: 2, q: 'Welcher Punkt hat die Koordinaten ' + pz(p[0], p[1]) + '?' + grid(pts.map(function (q, i) { return { t: 'pt', p: q, s: names[i], color: cols[i], r: 5 }; })),
        inputs: [{ kind: 'mc', label: 'Punkt', options: names, answer: ans }],
        hints: ['Starte im Ursprung (0 | 0).', 'Gehe ' + Math.abs(p[0]) + ' nach ' + (p[0] > 0 ? 'rechts' : 'links') + '.', 'Gehe dann ' + Math.abs(p[1]) + ' nach ' + (p[1] > 0 ? 'oben' : 'unten') + '.'],
        solution: 'Punkt ' + names[ans] + ' liegt bei ' + pz(p[0], p[1]) + '. Die anderen Punkte: ' + pts.map(function (q, i) { return i === ans ? null : names[i] + pz(q[0], q[1]); }).filter(Boolean).join(', ') + '.',
        mistakes: function (v) { if (v[0] === '') return null; var q = pts[+v[0]]; if (q && q[0] === p[1] && q[1] === p[0]) return 'Bei diesem Punkt sind x und y vertauscht. Erst geht es waagerecht (x), dann senkrecht (y).'; if (q && (q[0] === -p[0] || q[1] === -p[1])) return 'Achte auf die Vorzeichen: negatives x heißt links, negatives y heißt unten.'; return null; } };
    },
    figur: function () {
      var x1 = M.rnd(-5, -1), x2 = M.rnd(1, 5), y1 = M.rnd(-5, -1), y2 = M.rnd(1, 5);
      var P = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], miss = M.rnd(0, 3), N = ['A', 'B', 'C', 'D'];
      var it = P.map(function (q, i) { return i === miss ? null : { t: 'pt', p: q, s: N[i] + pz(q[0], q[1]), color: C_HI, r: 4.5, size: 11, dir: [q[0] === x1 ? -1 : 1, q[1] === y1 ? -1 : 1] }; }).filter(Boolean);
      it.unshift({ t: 'seg', a: P[(miss + 1) % 4], b: P[(miss + 2) % 4], color: C_LINE }, { t: 'seg', a: P[(miss + 2) % 4], b: P[(miss + 3) % 4], color: C_LINE });
      var m = P[miss];
      return { skill: 'Fehlenden Eckpunkt bestimmen', level: 2, q: 'A, B, C und D sind die Eckpunkte eines Rechtecks (gegen den Uhrzeigersinn). Drei Eckpunkte sind eingezeichnet. Welche Koordinaten hat ' + N[miss] + '?' + grid(it),
        inputs: [{ kind: 'num', label: 'x =', answer: m[0] }, { kind: 'num', label: 'y =', answer: m[1] }],
        hints: ['Im Rechteck liegen die Seiten parallel zu den Achsen.', N[miss] + ' liegt senkrecht über oder unter einem Nachbarpunkt und hat deshalb dessen x-Koordinate.', 'Die x-Koordinate von ' + N[miss] + ' ist ' + f(m[0]) + '. Die y-Koordinate übernimmst du vom anderen Nachbarpunkt.'],
        solution: N[miss] + pz(m[0], m[1]) + '. Die x-Koordinate stimmt mit ' + N[m[0] === P[(miss + 1) % 4][0] ? (miss + 1) % 4 : (miss + 3) % 4] + ' überein, die y-Koordinate mit ' + N[m[1] === P[(miss + 1) % 4][1] ? (miss + 1) % 4 : (miss + 3) % 4] + '.',
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); if (a === m[1] && b === m[0] && m[0] !== m[1]) return 'Du hast x und y vertauscht.'; return null; },
        verify: function () { return (m[0] === x1 || m[0] === x2) && (m[1] === y1 || m[1] === y2) || 'falsch'; } };
    },
    spiegel: function () {
      var p = rpt(6, true), ax = M.pick(['x', 'y']), s = ax === 'x' ? [p[0], -p[1]] : [-p[0], p[1]];
      return { skill: 'An einer Achse spiegeln', level: 3, q: 'Der Punkt P' + pz(p[0], p[1]) + ' wird an der <b>' + ax + '-Achse</b> gespiegelt. Welche Koordinaten hat der Bildpunkt P′?' + grid([{ t: 'pt', p: p, s: 'P', color: C_ACC, r: 5 }]),
        inputs: [{ kind: 'num', label: 'x =', answer: s[0] }, { kind: 'num', label: 'y =', answer: s[1] }],
        hints: ['Beim Spiegeln hat P′ denselben Abstand zur Spiegelachse wie P, nur auf der anderen Seite.', ax === 'x' ? 'An der x-Achse spiegeln: Der Punkt springt von oben nach unten oder umgekehrt. Die x-Koordinate bleibt gleich.' : 'An der y-Achse spiegeln: Der Punkt springt von rechts nach links oder umgekehrt. Die y-Koordinate bleibt gleich.', ax === 'x' ? 'Nur das Vorzeichen von y ändert sich.' : 'Nur das Vorzeichen von x ändert sich.'],
        solution: 'P′' + pz(s[0], s[1]) + '. Bei der Spiegelung an der ' + ax + '-Achse ändert sich nur das Vorzeichen der ' + (ax === 'x' ? 'y' : 'x') + '-Koordinate.' + grid([{ t: 'pt', p: p, s: 'P', color: C_ACC, r: 5 }, { t: 'pt', p: s, s: 'P′', color: C_HI, r: 5 }, { t: 'seg', a: p, b: s, color: C_MUT, dash: true, w: 1.5 }]),
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); var o = ax === 'x' ? [-p[0], p[1]] : [p[0], -p[1]]; if (a === o[0] && b === o[1]) return 'Du hast an der falschen Achse gespiegelt. Bei der ' + ax + '-Achse bleibt die ' + ax + '-Koordinate gleich.'; if (a === -p[0] && b === -p[1]) return 'Du hast beide Vorzeichen geändert. Das wäre eine Spiegelung am Ursprung.'; return null; },
        verify: function () { return true; } };
    },
    abstand: function () {
      var hor = Math.random() < 0.5, a = M.rnd(-6, -1), b = M.rnd(1, 6), c = M.nz(-5, 5);
      var P = hor ? [a, c] : [c, a], Q = hor ? [b, c] : [c, b], d = b - a;
      return { skill: 'Abstand auf einer Parallelen zur Achse', level: 2, q: 'Wie lang ist die Strecke zwischen P' + pz(P[0], P[1]) + ' und Q' + pz(Q[0], Q[1]) + '? (1 Kästchen = 1 Längeneinheit)' + grid([{ t: 'seg', a: P, b: Q, color: C_HI, w: 2.5 }, { t: 'pt', p: P, s: 'P', color: C_ACC, r: 4.5 }, { t: 'pt', p: Q, s: 'Q', color: C_ACC, r: 4.5 }]),
        inputs: [{ kind: 'num', label: 'Länge', answer: d }],
        hints: ['Beide Punkte haben dieselbe ' + (hor ? 'y' : 'x') + '-Koordinate. Die Strecke ist ' + (hor ? 'waagerecht' : 'senkrecht') + '.', 'Zähle die Kästchen von ' + f(a) + ' bis 0 und von 0 bis ' + f(b) + '.', Math.abs(a) + ' + ' + b + ' = ' + d + '. Oder: ' + f(b) + ' − (' + f(a) + ') = ' + d + '.'],
        solution: 'Von ' + f(a) + ' bis ' + f(b) + ' sind es ' + Math.abs(a) + ' + ' + b + ' = ' + d + ' Längeneinheiten.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x === b + a) return 'Du hast ' + f(b) + ' + (' + f(a) + ') gerechnet. Die Strecke geht über die Achse hinweg: ' + Math.abs(a) + ' Kästchen bis zur 0 und ' + b + ' Kästchen danach.'; return null; },
        verify: function () { return Math.abs(Q[hor ? 0 : 1] - P[hor ? 0 : 1]) === d || 'falsch'; } };
    },
    temp_lesen: function () {
      var T = tempDay(), i = M.rnd(1, 6), mx = T.reduce(function (m, p) { return p[1] > m[1] ? p : m; }, T[0]), ask = Math.random() < 0.5;
      if (ask && T.filter(function (p) { return p[1] === mx[1]; }).length > 1) ask = false;
      return { skill: 'Werte am Graphen ablesen', level: 2, q: 'Der Graph zeigt die Temperatur an einem Wintertag. ' + (ask ? 'Um wie viel Uhr war es am wärmsten?' : 'Wie warm war es um ' + T[i][0] + ' Uhr?') + tempGraph(T),
        inputs: [ask ? { kind: 'num', label: 'Uhrzeit', unit: 'Uhr', answer: mx[0] } : { kind: 'num', label: 'Temperatur', unit: '°C', answer: T[i][1] }],
        hints: ask ? ['Suche den höchsten Punkt des Graphen.', 'Gehe von dort senkrecht nach unten zur Zeitachse.', 'Lies die Uhrzeit ab.'] : ['Suche ' + T[i][0] + ' Uhr auf der waagerechten Achse.', 'Gehe senkrecht nach oben oder unten bis zum Graphen.', 'Gehe von dort waagerecht zur Temperaturachse. Werte unter der Nulllinie sind negativ.'],
        solution: ask ? 'Der höchste Punkt liegt bei ' + mx[0] + ' Uhr mit ' + f(mx[1]) + ' °C.' : 'Um ' + T[i][0] + ' Uhr waren es ' + f(T[i][1]) + ' °C.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (!ask && x !== null && x === -T[i][1] && x !== 0) return 'Achte auf das Vorzeichen: Unterhalb der Nulllinie ist die Temperatur negativ.'; return null; } };
    },
    temp_beschr: function () {
      var T = tempDay(), k = M.rnd(0, T.length - 2), a = T[k], b = T[k + 1], tr = b[1] > a[1] ? 0 : b[1] < a[1] ? 1 : 2;
      var Q = M.pick(['trend', 'trend', 'frost']);
      if (Q === 'frost') {
        var frostH = T.filter(function (p) { return p[1] < 0; }).length, n = T.length;
        return { skill: 'Graphen beschreiben', level: 2, q: 'Der Graph zeigt die Temperatur an einem Wintertag (gemessen alle 2 Stunden). Bei wie vielen Messungen lag die Temperatur <b>unter 0 °C</b>?' + tempGraph(T),
          inputs: [{ kind: 'num', label: 'Anzahl Messungen', answer: frostH }],
          hints: ['Die Messpunkte sind als Punkte eingezeichnet. Es sind ' + n + ' Messungen.', 'Unter 0 °C heißt: Der Punkt liegt unterhalb der dicken Nulllinie.', 'Zähle diese Punkte.'],
          solution: 'Unter der Nulllinie liegen ' + frostH + ' Messpunkte: ' + T.filter(function (p) { return p[1] < 0; }).map(function (p) { return p[0] + ' Uhr (' + f(p[1]) + ' °C)'; }).join(', ') + '.' };
      }
      return { skill: 'Graphen beschreiben', level: 2, q: 'Der Graph zeigt die Temperatur an einem Wintertag. Wie verändert sich die Temperatur zwischen ' + a[0] + ' Uhr und ' + b[0] + ' Uhr?' + tempGraph(T),
        inputs: [{ kind: 'mc', label: 'Die Temperatur …', options: ['steigt', 'fällt', 'bleibt gleich'], answer: tr }],
        hints: ['Lies die Temperatur um ' + a[0] + ' Uhr und um ' + b[0] + ' Uhr ab.', 'Um ' + a[0] + ' Uhr: ' + f(a[1]) + ' °C. Um ' + b[0] + ' Uhr: ' + f(b[1]) + ' °C.', 'Geht der Graph von links nach rechts nach oben, steigt die Temperatur.'],
        solution: 'Von ' + f(a[1]) + ' °C auf ' + f(b[1]) + ' °C: Die Temperatur ' + ['steigt', 'fällt', 'bleibt gleich'][tr] + (tr < 2 ? ' um ' + Math.abs(b[1] - a[1]) + ' °C.' : '.') };
    },
    geschichte: function () {
      var story = M.pick([
        { t: 'Tim geht zu Fuß zur Schule. Unterwegs bleibt er einige Minuten an der Bäckerei stehen. Dann geht er weiter bis zur Schule.', ok: [[0, 0], [4, 400], [8, 400], [14, 1000]], bad: [[[0, 0], [4, 400], [8, 0], [14, 600]], [[0, 0], [14, 1000]]] },
        { t: 'Lina fährt mit dem Rad zu ihrer Freundin. Dort bleibt sie eine Weile. Dann fährt sie auf demselben Weg zurück nach Hause.', ok: [[0, 0], [5, 1000], [9, 1000], [14, 0]], bad: [[[0, 0], [5, 1000], [9, 1000], [14, 1000]], [[0, 0], [5, 1000], [9, 0], [14, 0]]] },
        { t: 'Jonas läuft los, merkt nach kurzer Zeit, dass er sein Handy vergessen hat, geht schnell zurück nach Hause und läuft dann noch einmal los.', ok: [[0, 0], [3, 300], [5, 0], [14, 900]], bad: [[[0, 0], [3, 300], [6, 300], [14, 900]], [[0, 0], [5, 0], [14, 900]]] }]);
      var gs = M.shuffle([{ p: story.ok, ok: true }].concat(story.bad.map(function (b) { return { p: b, ok: false }; }))), L = ['A', 'B', 'C'];
      var html = '<div style="display:flex;flex-wrap:wrap;gap:8px">' + gs.map(function (g, i) { return '<div style="flex:1 1 200px;max-width:260px"><b>Graph ' + L[i] + '</b>' + lineGraph(g.p, { xr: [0, 14], yr: [0, 1000], xs: 2, ys: 200, xl: 'Zeit (min)', yl: 'Entfernung von zu Hause (m)', label: 'Graph ' + L[i], maxw: 260 }) + '</div>'; }).join('') + '</div>';
      var ans = gs.findIndex(function (g) { return g.ok; });
      return { skill: 'Graph und Situation zuordnen', level: 3, q: story.t + ' Welcher Graph passt zur Geschichte?' + html,
        inputs: [{ kind: 'mc', label: 'Passender Graph', options: L.map(function (x) { return 'Graph ' + x; }), answer: ans }],
        hints: ['Auf der senkrechten Achse steht die Entfernung von zu Hause, nicht der Weg nach oben.', 'Stehen bleiben heißt: Die Zeit läuft weiter, die Entfernung bleibt gleich. Der Graph verläuft waagerecht.', 'Zurückgehen heißt: Die Entfernung wird kleiner. Der Graph fällt.'],
        solution: 'Graph ' + L[ans] + ' passt: Jeder Abschnitt der Geschichte zeigt sich im Graphen (steigen heißt weiter weg, waagerecht heißt stehen bleiben, fallen heißt zurück).' };
    },
    flaeche: function () {
      var x1 = M.rnd(-7, -1), x2 = M.rnd(1, 7), y1 = M.rnd(-6, -1), y2 = M.rnd(1, 6), a = x2 - x1, b = y2 - y1;
      return { skill: 'Rechteck aus Koordinaten', level: 3, q: 'Ein Rechteck hat die Eckpunkte A' + pz(x1, y1) + ', B' + pz(x2, y1) + ', C' + pz(x2, y2) + ' und D' + pz(x1, y2) + '. Zeichne es dir in Gedanken oder auf Papier. (1 Einheit = 1 cm)<br>a) Wie lang sind die Seiten AB und BC?<br>b) Wie groß ist der Flächeninhalt?',
        inputs: [{ kind: 'num', label: 'a) AB', unit: 'cm', answer: a }, { kind: 'num', label: 'a) BC', unit: 'cm', answer: b }, { kind: 'num', label: 'b) A', unit: 'cm²', answer: a * b }],
        hints: ['A und B haben dieselbe y-Koordinate. AB ist also waagerecht.', 'AB: von x = ' + x1 + ' bis x = ' + x2 + ' sind es ' + Math.abs(x1) + ' + ' + x2 + ' = ' + a + ' cm. BC: von y = ' + y1 + ' bis y = ' + y2 + '.', 'BC = ' + Math.abs(y1) + ' + ' + y2 + ' = ' + b + ' cm. Fläche: ' + a + ' · ' + b + '.'],
        solution: 'AB = ' + x2 + ' − (' + x1 + ') = ' + a + ' cm, BC = ' + y2 + ' − (' + y1 + ') = ' + b + ' cm. A = ' + a + ' cm · ' + b + ' cm = ' + a * b + ' cm².' + grid([{ t: 'poly', p: [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], op: 0.7 }], 7.5),
        mistakes: function (v) { var p = M.parseNum(v[0]); if (p !== null && p === x2 + x1) return 'Die Strecke geht über die y-Achse hinweg. Rechne ' + x2 + ' − (' + x1 + ') = ' + a + '.'; return null; },
        verify: function () { return a > 0 && b > 0 || 'falsch'; } };
    }
  };

  var exDemo = grid([{ t: 'pt', p: [3, 2], s: 'A(3 | 2)', color: C_ACC, r: 5, size: 11 }, { t: 'pt', p: [-4, 3], s: 'B(−4 | 3)', color: C_HI, r: 5, size: 11, dir: [-1, 1] }, { t: 'pt', p: [-2, -4], s: 'C(−2 | −4)', color: C_GRN, r: 5, size: 11, dir: [-1, -1] }, { t: 'pt', p: [5, -3], s: 'D(5 | −3)', color: '#9333ea', r: 5, size: 11, dir: [1, -1] }, { t: 'text', p: [4.5, 5], s: 'I', size: 14, bold: true, color: C_MUT }, { t: 'text', p: [-4.5, 5], s: 'II', size: 14, bold: true, color: C_MUT }, { t: 'text', p: [-4.5, -5.5], s: 'III', size: 14, bold: true, color: C_MUT }, { t: 'text', p: [4.5, -5.5], s: 'IV', size: 14, bold: true, color: C_MUT }]);
  return {
    id: '024', title: 'Koordinatensystem und Graphen', bereich: 'Funktionen', minutes: '45 bis 60',
    vorkenntnisse: 'Punkte im ersten Quadranten ablesen (Klasse 5/6), negative Zahlen und Zahlengerade (Modul 001)',
    lead: 'Mit negativen Zahlen wird das Koordinatensystem viermal so groß. Du liest Punkte in allen vier Quadranten ab und beschreibst, was ein Graph erzählt.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/2N9Xtdj2clI', title: 'Koordinatensystem - Punkte eintragen - ganz einfach erklärt', ch: 'Lehrerschmidt' }, html: '<p>Bei einer Schnitzeljagd liegt der Schatz in einem Feld mit Koordinaten. Der Start ist in der Mitte. Auf der Karte steht: <b>„Schatz bei (−3 | 2)“</b>. Mia läuft 3 Schritte nach rechts und 2 nach oben. Ali läuft 3 Schritte nach links und 2 nach oben.</p><p class="note">Leitfrage: Wer findet den Schatz? Was bedeutet das Minuszeichen bei Koordinaten?</p><p>In diesem Modul erweiterst du das Koordinatensystem um negative Zahlen. Danach liest du Graphen aus dem Alltag, zum Beispiel einen Temperaturverlauf.</p>' },
    ziele: ['Ich kenne die vier Quadranten des Koordinatensystems.', 'Ich lese Koordinaten von Punkten ab, auch mit negativen Zahlen.', 'Ich finde Punkte zu gegebenen Koordinaten und bestimme fehlende Eckpunkte.', 'Ich berechne Abstände von Punkten auf Parallelen zu den Achsen.', 'Ich lese Werte an Graphen ab und beschreibe ihren Verlauf.'],
    fachwoerter: [['Ursprung', 'Der Schnittpunkt der beiden Achsen mit den Koordinaten (0 | 0).'], ['x-Achse und y-Achse', 'Die waagerechte Achse heißt x-Achse, die senkrechte Achse heißt y-Achse.'], ['Koordinaten', 'Das Zahlenpaar (x | y), das die Lage eines Punktes angibt. Zuerst x, dann y.'], ['Quadrant', 'Eines der vier Felder, in die die Achsen das Koordinatensystem teilen. Gezählt wird gegen den Uhrzeigersinn: I, II, III, IV.'], ['Graph', 'Eine Linie im Koordinatensystem, die zeigt, wie eine Größe von einer anderen abhängt.']],
    diagnose: [
      { q: 'Welche Zahl liegt auf der Zahlengeraden links von −2?', options: ['−5', '0', '3', 'Weiß ich noch nicht'], answer: 0, why: 'Je weiter links, desto kleiner. −5 ist kleiner als −2.', review: 'Rationale Zahlen auf der Zahlengeraden (Modul 001)' },
      { q: 'Der Punkt P hat die Koordinaten (4 | 1). Was bedeutet die 4?', options: ['4 nach rechts', '4 nach oben', '4 nach links', 'Weiß ich noch nicht'], answer: 0, why: 'Die erste Koordinate ist die x-Koordinate: so weit nach rechts.', review: 'Koordinatensystem im ersten Quadranten (Klasse 5/6)' },
      { q: 'Wie groß ist der Abstand von −3 und 4 auf der Zahlengeraden?', options: ['7', '1', '−7', 'Weiß ich noch nicht'], answer: 0, why: 'Von −3 bis 0 sind es 3, von 0 bis 4 sind es 4. Zusammen 7.', review: 'Abstände auf der Zahlengeraden' },
      { q: 'Was ist kälter: −8 °C oder −3 °C?', options: ['−8 °C', '−3 °C', 'beide gleich', 'Weiß ich noch nicht'], answer: 0, why: '−8 liegt weiter unter 0 als −3.', review: 'Negative Zahlen im Alltag (Modul 001)' }],
    erklaerung:
      '<h3>1. Das Koordinatensystem mit vier Quadranten</h3><p>Die x-Achse und die y-Achse werden über den Ursprung hinaus verlängert. Links vom Ursprung sind die x-Werte negativ, unterhalb sind die y-Werte negativ.</p>' + exDemo +
      '<div class="merk"><b>Merke:</b> Ein Punkt P(x | y): zuerst <b>x</b> (rechts +, links −), dann <b>y</b> (oben +, unten −).<br>Quadranten gegen den Uhrzeigersinn: <b>I</b> (+ | +), <b>II</b> (− | +), <b>III</b> (− | −), <b>IV</b> (+ | −).</div>' +
      '<p>Im Einstieg findet also Ali den Schatz: (−3 | 2) heißt 3 nach <b>links</b> und 2 nach oben.</p>' +
      '<h3>2. Punkte, Strecken und Figuren</h3><ul><li>Punkte auf der x-Achse haben y = 0, Punkte auf der y-Achse haben x = 0.</li><li>Haben zwei Punkte dieselbe y-Koordinate, liegt ihre Verbindungsstrecke waagerecht. Ihre Länge ist der Unterschied der x-Werte: von (−3 | 1) bis (4 | 1) sind es 3 + 4 = 7 Einheiten.</li><li>Beim Spiegeln an der x-Achse ändert sich das Vorzeichen von y, beim Spiegeln an der y-Achse das Vorzeichen von x.</li></ul>' +
      '<h3>3. Graphen lesen</h3><p>Ein Graph erzählt eine Geschichte. Steigt er von links nach rechts, nimmt die Größe zu. Fällt er, nimmt sie ab. Verläuft er waagerecht, bleibt sie gleich.</p>' + lineGraph([[6, -4], [8, -3], [10, 0], [12, 3], [14, 4], [16, 2], [18, -1], [20, -2]], { xr: [6, 20], yr: [-6, 6], xs: 2, ys: 2, xl: 'Uhrzeit (h)', yl: 'Temperatur (°C)', dots: true, label: 'Temperaturverlauf' }) +
      '<p>Um 6 Uhr war es −4 °C. Bis 14 Uhr stieg die Temperatur auf 4 °C, danach fiel sie wieder. Ab 10 Uhr lag sie über 0 °C, nach 16 Uhr sank sie wieder unter 0 °C.</p>',
    entdecken: {
      html: '<p>Bewege den Punkt mit den beiden Schiebereglern. Beobachte die Koordinaten und den Quadranten.</p><div class="ctl"><label>x = <b id="v_x"></b> <input type="range" id="r_x" min="-6" max="6" step="1" value="-2"></label><label>y = <b id="v_y"></b> <input type="range" id="r_y" min="-6" max="6" step="1" value="-3"></label></div><div id="e_g"></div><p class="big-math" id="e_t"></p><p class="note">Auftrag: Bringe den Punkt nacheinander in jeden der vier Quadranten. Was gilt für die Vorzeichen in jedem Quadranten?</p>',
      init: function (root, done) {
        var n = 0, q = function (s) { return root.querySelector(s); };
        function draw() {
          var x = +q('#r_x').value, y = +q('#r_y').value, k = quadOf([x, y]);
          q('#v_x').textContent = f(x); q('#v_y').textContent = f(y);
          q('#e_g').innerHTML = grid([{ t: 'seg', a: [x, 0], b: [x, y], color: C_ACC, dash: true, w: 1.5 }, { t: 'seg', a: [0, y], b: [x, y], color: C_ACC, dash: true, w: 1.5 }, { t: 'pt', p: [x, y], s: 'P', color: C_HI, r: 6 }]);
          q('#e_t').innerHTML = 'P' + pz(x, y) + ' &nbsp; ' + (k === 4 ? (x === 0 && y === 0 ? 'Ursprung' : 'auf einer Achse') : QN[k]);
        }
        root.querySelectorAll('input[type=range]').forEach(function (x) { x.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut gemacht: Im I. Quadranten sind beide Koordinaten positiv, im II. ist x negativ, im III. sind beide negativ und im IV. ist y negativ.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Ein Quadrat vervollständigen', q: 'Die Punkte A(−2 | −1), B(2 | −1) und C(2 | 3) sind Eckpunkte eines Quadrats ABCD. Bestimme D und die Seitenlänge.',
      steps: ['A und B haben dieselbe y-Koordinate −1. AB ist waagerecht und 2 − (−2) = 4 Einheiten lang.', 'B und C haben dieselbe x-Koordinate 2. BC ist senkrecht und 3 − (−1) = 4 Einheiten lang.', 'D liegt senkrecht über A (gleiches x = −2) und waagerecht neben C (gleiches y = 3).', 'Also D(−2 | 3). D liegt im II. Quadranten.', 'Antwort: D(−2 | 3), Seitenlänge 4 Einheiten. Kontrolle: Auch AD = 3 − (−1) = 4.' + grid([{ t: 'poly', p: [[-2, -1], [2, -1], [2, 3], [-2, 3]], op: 0.7 }, { t: 'pt', p: [-2, -1], s: 'A', r: 4 }, { t: 'pt', p: [2, -1], s: 'B', r: 4, dir: [1, -1] }, { t: 'pt', p: [2, 3], s: 'C', r: 4 }, { t: 'pt', p: [-2, 3], s: 'D', r: 4, color: C_ACC, dir: [-1, 1] }], 5)] },
    tasks: { gen: gen, plan: { G: ['quadrant:1', 'ablesen:1', 'welcher:2', 'temp_lesen:2'], S: ['quadrant:1', 'ablesen:2', 'welcher:2', 'figur:2', 'temp_beschr:2'], E: ['ablesen:2', 'figur:2', 'abstand:2', 'spiegel:3', 'temp_lesen:2', 'geschichte:3'] },
      extra: 'flaeche', test: ['quadrant:1', 'ablesen:2', 'welcher:2', 'abstand:2', 'temp_lesen:2', 'temp_beschr:2'] },
    lerncheck: ['Ich kenne die vier Quadranten und ihre Vorzeichen.', 'Ich lese Koordinaten sicher ab und trage Punkte ein.', 'Ich bestimme Abstände und fehlende Eckpunkte.', 'Ich lese Graphen ab und beschreibe ihren Verlauf.']
  };
})();
