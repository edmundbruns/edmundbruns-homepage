/* Modul 020 (Klasse 7) · Flächen von Dreiecken und Vierecken */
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
  function near(a, b) { return Math.abs(a - b) < 1e-6; }
  function isNum(v, x, tol) { var y = M.parseNum(v); return y !== null && Math.abs(y - x) <= (tol || 1e-6); }
  function shoe(P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function cm2(x) { return f(x) + ' cm²'; }
  /* Höhe als gestrichelte Linie mit rechtem Winkel und Beschriftung */
  function hItems(top, foot, baseDir, lab, side) {
    var it = [{ t: 'seg', a: top, b: foot, color: C_ACC, dash: true, w: 2 }, { t: 'rmark', v: foot, a: top, b: [foot[0] + baseDir, foot[1]], color: C_ACC, z: 8 }];
    if (lab) it.push({ t: 'text', p: [foot[0], foot[1] + (top[1] - foot[1]) * 0.35], s: lab, dx: side === 'l' ? -6 : 6, anchor: side === 'l' ? 'end' : 'start', dir: [side === 'l' ? -1 : 1, 0], color: '#b45309', bold: true });
    return it;
  }
  function side(a, b, ref, s, inside) { return { t: 'side', a: a, b: b, ref: ref, s: s, inside: inside }; }
  var PY = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [1.5, 2, 2.5], [2, 1.5, 2.5], [2.4, 3.2, 4], [3.2, 2.4, 4], [5, 12, 13]];
  function paraFig(g, h, s, o) {
    o = o || {}; var A = [0, 0], B = [g, 0], C = [g + s, h], D = [s, h], P = [A, B, C, D], c = centroid(P);
    var it = [{ t: 'poly', p: P }].concat(hItems(D, [s, 0], 1, o.hl, 'r'));
    it.push(side(A, B, c, o.gl)); if (o.sl) it.push(side(A, D, c, o.sl));
    ['A', 'B', 'C', 'D'].forEach(function (n, i) { it.push({ t: 'vname', p: P[i], ref: c, s: n }); });
    return scene(it, { W: 340, H: 200, pad: 26, label: 'Parallelogramm', maxw: 400 });
  }
  function triFig(g, h, x, o) {
    o = o || {}; var A = [0, 0], B = [g, 0], C = [x, h], P = [A, B, C], c = centroid(P), it = [{ t: 'poly', p: P }];
    if (x < 0) it.push({ t: 'seg', a: [x, 0], b: A, color: C_MUT, dash: '3 3', w: 1.5 });
    if (x > g) it.push({ t: 'seg', a: B, b: [x, 0], color: C_MUT, dash: '3 3', w: 1.5 });
    it = it.concat(hItems(C, [x, 0], x > g ? -1 : 1, o.hl, x > g ? 'r' : x < 0 ? 'l' : (x < g / 2 ? 'r' : 'l')));
    it.push(side(A, B, c, o.gl)); if (o.al) it.push(side(B, C, c, o.al)); if (o.bl) it.push(side(A, C, c, o.bl));
    ['A', 'B', 'C'].forEach(function (n, i) { it.push({ t: 'vname', p: P[i], ref: c, s: n }); });
    var ext = 0.24 * (Math.max(g, x) - Math.min(0, x));
    return scene(it, { W: 340, H: 200, pad: 26, label: 'Dreieck', maxw: 400, bounds: [Math.min(0, x) - (x < 0 ? ext : 0), Math.max(g, x) + (x > g ? ext : 0), 0, h] });
  }
  function trapFig(a, c, h, d, o) {
    o = o || {}; var A = [0, 0], B = [a, 0], C = [d + c, h], D = [d, h], P = [A, B, C, D], z = centroid(P);
    var it = [{ t: 'poly', p: P }].concat(hItems(D, [d, 0], 1, o.hl, 'r'));
    it.push(side(A, B, z, o.al)); it.push(side(D, C, z, o.cl));
    ['A', 'B', 'C', 'D'].forEach(function (n, i) { it.push({ t: 'vname', p: P[i], ref: z, s: n }); });
    return scene(it, { W: 340, H: 200, pad: 26, label: 'Trapez', maxw: 400 });
  }
  var gen = {
    para: function (lvl) {
      var g = lvl >= 2 ? M.pick([4.5, 5, 6, 7, 7.5, 8, 9, 10]) : M.rnd(5, 10), py = M.pick(PY.filter(function (p) { return p[0] < g; })), s = py[0], h = py[1], sl = py[2], A = g * h;
      return { skill: 'Flächeninhalt Parallelogramm', level: lvl, q: 'Berechne den Flächeninhalt des Parallelogramms.' + paraFig(g, h, s, { gl: 'g = ' + cm(g), hl: 'h = ' + cm(h), sl: cm(sl) }),
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A, tol: 1e-6 }],
        hints: ['Für das Parallelogramm gilt: A = g · h. Die Höhe h steht senkrecht auf der Grundseite g.', 'Die schräge Seite (' + cm(sl) + ') brauchst du nicht. Nimm die Höhe h = ' + cm(h) + '.', 'A = ' + f(g) + ' cm · ' + f(h) + ' cm.'],
        solution: 'A = g · h = ' + f(g) + ' cm · ' + f(h) + ' cm = ' + cm2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (near(x, g * sl)) return 'Du hast mit der schrägen Seite gerechnet. Beim Parallelogramm brauchst du die <b>Höhe</b>, die senkrecht auf g steht.'; if (near(x, A / 2)) return 'Beim Parallelogramm wird nicht durch 2 geteilt. Das gilt nur beim Dreieck.'; if (near(x, 2 * (g + sl))) return 'Das ist der Umfang. Gesucht ist der Flächeninhalt.'; return null; },
        verify: function () { return near(shoe([[0, 0], [g, 0], [g + s, h], [s, h]]), A) || 'Fläche falsch'; } };
    },
    dreieck: function (lvl) {
      var g = M.rnd(4, 12), h = M.rnd(3, 8); if (lvl >= 2 && Math.random() < 0.5) { g += 0.5; }
      if ((g * h) % 1 && lvl < 2) h++;
      var x = Math.round(g * (0.2 + Math.random() * 0.6) * 2) / 2, A = g * h / 2;
      return { skill: 'Flächeninhalt Dreieck', level: lvl, q: 'Berechne den Flächeninhalt des Dreiecks.' + triFig(g, h, x, { gl: 'g = ' + cm(g), hl: 'h = ' + cm(h) }),
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }],
        hints: ['Ein Dreieck ist halb so groß wie ein Parallelogramm mit derselben Grundseite und Höhe.', 'Deshalb gilt: A = g · h : 2.', 'A = ' + f(g) + ' cm · ' + f(h) + ' cm : 2 = ' + f(g * h) + ' cm² : 2.'],
        solution: 'A = g · h : 2 = ' + f(g) + ' cm · ' + f(h) + ' cm : 2 = ' + cm2(g * h) + ' : 2 = ' + cm2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, g * h)) return 'Du hast vergessen, durch 2 zu teilen. Ein Dreieck ist nur halb so groß wie das Parallelogramm mit gleicher Grundseite und Höhe.'; return null; },
        verify: function () { return near(shoe([[0, 0], [g, 0], [x, h]]), A) || 'Fläche falsch'; } };
    },
    stumpf: function () {
      var g = M.rnd(3, 7), h = M.rnd(3, 7), out = M.rnd(1, 3) + (Math.random() < 0.5 ? 0.5 : 0), right = Math.random() < 0.5, x = right ? g + out : -out, A = g * h / 2;
      return { skill: 'Dreieck mit Höhe außerhalb', level: 3, q: 'Bei diesem stumpfwinkligen Dreieck liegt die Höhe außerhalb. Berechne den Flächeninhalt.' + triFig(g, h, x, { gl: 'g = ' + cm(g), hl: 'h = ' + cm(h) }),
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }],
        hints: ['Die Formel A = g · h : 2 gilt auch hier. Die Höhe ist der Abstand der Spitze C von der <b>verlängerten</b> Grundseite.', 'Die gestrichelte Verlängerung gehört nicht zur Grundseite. Es bleibt g = ' + cm(g) + '.', 'A = ' + g + ' cm · ' + h + ' cm : 2.'],
        solution: 'A = g · h : 2 = ' + g + ' cm · ' + h + ' cm : 2 = ' + cm2(A) + '.',
        mistakes: function (v) { var x2 = M.parseNum(v[0]); if (x2 === null) return null; if (near(x2, (g + out) * h / 2)) return 'Die gestrichelte Verlängerung gehört nicht zur Grundseite. Nimm nur g = ' + cm(g) + '.'; if (near(x2, g * h)) return 'Teile noch durch 2.'; return null; },
        verify: function () { return near(shoe([[0, 0], [g, 0], [x, h]]), A) || 'Fläche falsch'; } };
    },
    trapez: function (lvl) {
      var a = M.rnd(6, 12), c = M.rnd(2, a - 2), h = M.rnd(2, 6), d = M.rnd(0, a - c);
      if (lvl >= 3) { h = M.pick([2.5, 3.5, 4.5]); }
      var A = (a + c) / 2 * h;
      return { skill: 'Flächeninhalt Trapez', level: lvl, q: 'Berechne den Flächeninhalt des Trapezes. Die Seiten a und c sind parallel.' + trapFig(a, c, h, d, { al: 'a = ' + cm(a), cl: 'c = ' + cm(c), hl: 'h = ' + cm(h) }),
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }],
        hints: ['Für das Trapez gilt: A = (a + c) : 2 · h. Du nimmst den Mittelwert der beiden parallelen Seiten.', '(' + a + ' cm + ' + c + ' cm) : 2 = ' + cm((a + c) / 2) + '.', 'A = ' + cm((a + c) / 2) + ' · ' + cm(h) + '.'],
        solution: 'A = (a + c) : 2 · h = (' + a + ' cm + ' + c + ' cm) : 2 · ' + cm(h) + ' = ' + cm((a + c) / 2) + ' · ' + cm(h) + ' = ' + cm2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (near(x, (a + c) * h)) return 'Du hast vergessen, durch 2 zu teilen. Nimm den Mittelwert von a und c.'; if (near(x, a * h)) return 'Du hast nur die lange Seite a genommen. Nimm den Mittelwert (a + c) : 2.'; if (near(x, a * c * h / 2) || near(x, a * c)) return 'a und c werden addiert, nicht multipliziert.'; return null; },
        verify: function () { return near(shoe([[0, 0], [a, 0], [d + c, h], [d, h]]), A) || 'Fläche falsch'; } };
    },
    recht: function () {
      var a = M.rnd(3, 10), b = M.rnd(3, 8); if ((a * b) % 2) b++;
      var T = [[0, 0], [a, 0], [0, b]], c0 = centroid(T);
      var fig = scene([{ t: 'poly', p: T }, { t: 'rmark', v: [0, 0], a: [a, 0], b: [0, b], color: C_ACC, z: 9 }, side(T[0], T[1], c0, cm(a)), side(T[0], T[2], c0, cm(b)), { t: 'poly', p: [[a, 0], [a, b], [0, b]], fill: 'none', color: C_MUT, dash: '5 4', w: 1.5 }], { W: 300, H: 190, pad: 26, label: 'Rechtwinkliges Dreieck als halbes Rechteck', maxw: 360 });
      return { skill: 'Rechtwinkliges Dreieck', level: 1, q: 'Das rechtwinklige Dreieck ist ein halbes Rechteck (gestrichelt). Berechne den Flächeninhalt des Dreiecks.' + fig,
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: a * b / 2 }],
        hints: ['Berechne zuerst die Fläche des ganzen Rechtecks: ' + a + ' cm · ' + b + ' cm.', 'Das Rechteck hat ' + cm2(a * b) + '. Das Dreieck ist die Hälfte davon.', a * b + ' cm² : 2.'],
        solution: 'Rechteck: ' + a + ' cm · ' + b + ' cm = ' + cm2(a * b) + '. Dreieck: ' + cm2(a * b) + ' : 2 = ' + cm2(a * b / 2) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, a * b)) return 'Das ist die Fläche des ganzen Rechtecks. Das Dreieck ist nur die Hälfte.'; return null; },
        verify: function () { return near(shoe(T), a * b / 2) || 'falsch'; } };
    },
    gitter: function () {
      var W, H, y1, x2;
      do { W = M.rnd(4, 8); H = M.rnd(3, 6); y1 = M.rnd(1, H - 1); x2 = M.rnd(1, W - 1); } while (W * H - (W * y1 + x2 * H + (W - x2) * (H - y1)) / 2 <= 2);
      var mir = Math.random() < 0.5, mp = function (p) { return mir ? [W - p[0], p[1]] : p; };
      var A = mp([0, 0]), B = mp([W, y1]), C = mp([x2, H]), T = [A, B, C], area = shoe(T);
      var t1 = W * y1 / 2, t2 = x2 * H / 2, t3 = (W - x2) * (H - y1) / 2;
      var R = [[-1, -1], [W + 1, -1], [W + 1, H + 1], [-1, H + 1]];
      var it = [{ t: 'poly', p: [[0, 0], [W, 0], [W, H], [0, H]], fill: '#fdf3e3', color: C_ACC, dash: '5 4', w: 1.5 }, { t: 'poly', p: T }];
      var fig = scene(it, { bounds: [-1, W + 1, -1, H + 1], grid: true, axes: false, W: 320, H: 240, pad: 6, label: 'Dreieck im Gitter', maxw: 360 });
      return { skill: 'Fläche durch Ergänzen bestimmen', level: 2, q: 'Ein Kästchen hat die Seitenlänge 1 cm. Bestimme den Flächeninhalt des blauen Dreiecks. Ergänze es dazu zum gestrichelten Rechteck.' + fig,
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: area }],
        hints: ['Das gestrichelte Rechteck ist ' + W + ' cm breit und ' + H + ' cm hoch. Es hat ' + cm2(W * H) + '.', 'Um das Dreieck herum liegen drei rechtwinklige Dreiecke. Ihre Flächen: ' + f(W) + ' · ' + f(y1) + ' : 2 = ' + f(t1) + ', ' + f(x2) + ' · ' + f(H) + ' : 2 = ' + f(t2) + ' und ' + f(W - x2) + ' · ' + f(H - y1) + ' : 2 = ' + f(t3) + ' (in cm²).', 'Ziehe die drei Flächen vom Rechteck ab: ' + f(W * H) + ' − ' + f(t1) + ' − ' + f(t2) + ' − ' + f(t3) + '.'],
        solution: 'Rechteck: ' + W + ' · ' + H + ' = ' + cm2(W * H) + '. Ecken-Dreiecke: ' + f(t1) + ' cm², ' + f(t2) + ' cm² und ' + f(t3) + ' cm². Dreieck: ' + f(W * H) + ' − ' + f(t1) + ' − ' + f(t2) + ' − ' + f(t3) + ' = ' + cm2(area) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, W * H)) return 'Das ist die Fläche des ganzen Rechtecks. Ziehe die drei weißen Dreiecke in den Ecken noch ab.'; if (x !== null && near(x, W * H / 2)) return 'Das Dreieck ist hier nicht genau die Hälfte des Rechtecks. Berechne die drei Eck-Dreiecke einzeln.'; return null; },
        verify: function () { return near(W * H - t1 - t2 - t3, area) || 'Ergänzen passt nicht'; } };
    },
    rueck: function () {
      var tri = Math.random() < 0.5, g = M.rnd(4, 12), h = M.rnd(2, 9), A = tri ? g * h / 2 : g * h;
      if (tri && (g * h) % 2) return gen.rueck();
      return { skill: 'Höhe aus dem Flächeninhalt', level: 3, q: (tri ? 'Ein Dreieck' : 'Ein Parallelogramm') + ' hat den Flächeninhalt ' + cm2(A) + ' und die Grundseite g = ' + cm(g) + '. Wie lang ist die zugehörige Höhe h?',
        inputs: [{ kind: 'num', label: 'h =', unit: 'cm', answer: h }],
        hints: ['Schreibe die Formel auf: ' + (tri ? 'A = g · h : 2' : 'A = g · h') + '.', 'Setze ein: ' + f(A) + ' = ' + g + ' · h' + (tri ? ' : 2' : '') + '.', tri ? 'Rechne zuerst ' + f(A) + ' · 2 = ' + f(2 * A) + '. Teile dann durch ' + g + '.' : 'Teile ' + f(A) + ' durch ' + g + '.'],
        solution: (tri ? f(A) + ' = ' + g + ' · h : 2 ⇒ ' + f(2 * A) + ' = ' + g + ' · h ⇒ h = ' + f(2 * A) + ' : ' + g : f(A) + ' = ' + g + ' · h ⇒ h = ' + f(A) + ' : ' + g) + ' = ' + cm(h) + '. Probe: ' + g + ' · ' + h + (tri ? ' : 2' : '') + ' = ' + f(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (tri && x !== null && near(x, A / g)) return 'Beim Dreieck musst du den Flächeninhalt zuerst verdoppeln: ' + f(A) + ' · 2 = ' + f(2 * A) + '.'; return null; },
        verify: function () { return near(tri ? g * h / 2 : g * h, A) || 'falsch'; } };
    },
    formel: function () {
      var F = [['Parallelogramm', 'A = g · h'], ['Dreieck', 'A = g · h : 2'], ['Trapez', 'A = (a + c) : 2 · h'], ['Rechteck', 'A = a · b']];
      var k = M.rnd(0, 2), wrong = ['A = 2 · (a + b)', 'A = g + h', 'A = a · c · h'];
      var opts = M.shuffle(F.map(function (x) { return x[1]; }).concat([M.pick(wrong)]).filter(function (x, i, arr) { return arr.indexOf(x) === i; })).slice(0, 4);
      if (opts.indexOf(F[k][1]) < 0) opts[0] = F[k][1];
      return { skill: 'Formeln zuordnen', level: 1, q: 'Welche Formel gilt für den Flächeninhalt eines <b>' + F[k][0] + 's</b>?',
        inputs: [{ kind: 'mc', label: 'Formel', options: opts, answer: opts.indexOf(F[k][1]) }],
        hints: ['Denke an das Zerlegen und Ergänzen: ' + (k === 0 ? 'Ein Parallelogramm lässt sich in ein Rechteck mit gleicher Grundseite und Höhe umlegen.' : k === 1 ? 'Zwei gleiche Dreiecke ergeben zusammen ein Parallelogramm.' : 'Zwei gleiche Trapeze ergeben zusammen ein Parallelogramm mit der Grundseite a + c.'), k === 1 ? 'Das Dreieck ist also halb so groß wie das Parallelogramm.' : k === 2 ? 'Das Trapez ist also halb so groß wie dieses Parallelogramm.' : 'Das Rechteck hat dieselbe Fläche wie das Parallelogramm.', 'Gesucht: die Formel für das ' + F[k][0] + '.'],
        solution: 'Für das ' + F[k][0] + ' gilt: ' + F[k][1] + '.' };
    },
    drachen: function () {
      var e = M.rnd(6, 12), fh = M.rnd(2, 4), fv = 2 * fh, p = M.rnd(2, e - 3), A = e * fv / 2;
      var L = [0, 0], T = [p, fh], R = [e, 0], B = [p, -fh], P = [L, T, R, B], c0 = [p, 0];
      var fig = scene([{ t: 'poly', p: P }, { t: 'seg', a: L, b: R, color: C_ACC, dash: true, w: 2 }, { t: 'seg', a: T, b: B, color: C_HI, dash: true, w: 2 }, { t: 'rmark', v: c0, a: R, b: T, color: C_ACC, z: 7 },
        { t: 'text', p: [p > e / 2 ? p / 2 : (p + e) / 2, 0], s: 'e = ' + cm(e), dy: 12, dir: [0, 1], color: '#b45309', bold: true }, { t: 'text', p: [p, fh / 2], s: 'f = ' + cm(fv), dx: 6, anchor: 'start', dir: [1, 0], color: C_HI, bold: true }], { W: 340, H: 200, pad: 22, label: 'Drachenviereck mit Diagonalen', maxw: 400 });
      return { skill: 'Drachenviereck zerlegen', level: 3, q: 'Ein Drachenviereck hat die Diagonalen e = ' + cm(e) + ' und f = ' + cm(fv) + '. Die Diagonalen stehen senkrecht aufeinander. Zerlege den Drachen entlang von e in zwei Dreiecke und berechne seinen Flächeninhalt.' + fig,
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }],
        hints: ['Die Diagonale e teilt den Drachen in ein oberes und ein unteres Dreieck. Beide haben die Grundseite e = ' + cm(e) + '.', 'Die Höhe jedes Dreiecks ist die halbe Diagonale f: ' + cm(fv) + ' : 2 = ' + cm(fh) + '.', 'Ein Dreieck: ' + e + ' · ' + fh + ' : 2 = ' + cm2(e * fh / 2) + '. Nimm das mal 2.'],
        solution: 'Oberes Dreieck: ' + e + ' cm · ' + fh + ' cm : 2 = ' + cm2(e * fh / 2) + '. Das untere ist genauso groß. A = 2 · ' + cm2(e * fh / 2) + ' = ' + cm2(A) + '. Kurz: A = e · f : 2 = ' + e + ' · ' + fv + ' : 2 = ' + cm2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, e * fv)) return 'Das ist das Rechteck um den Drachen herum. Der Drachen ist nur halb so groß.'; if (x !== null && near(x, e * fv / 4)) return 'Das ist nur eines der beiden Dreiecke. Der Drachen besteht aus zwei solchen Dreiecken.'; return null; },
        verify: function () { return near(shoe(P), A) || 'falsch'; } };
    }
  };

  /* Entdecken: Figuren durch Zerlegen und Ergänzen */
  function exploreFig(kind, g, c, h, v) {
    var it = [], A, txt, BND = [-0.6, 24.6, -1.6, 7.6];
    if (kind === 'p') {
      var P = [[0, 0], [g, 0], [g + v, h], [v, h]];
      it.push({ t: 'poly', p: P });
      if (v > 0 && v <= g) { it.push({ t: 'poly', p: [[0, 0], [v, 0], [v, h]], fill: '#fcd9a5', color: C_ACC, w: 1.5 }); it.push({ t: 'poly', p: [[g, 0], [g + v, 0], [g + v, h]], fill: 'none', color: C_ACC, dash: '5 4', w: 1.5 }); }
      A = g * h; txt = 'Parallelogramm: A = g · h = ' + g + ' · ' + h + ' = ' + A + ' cm²<br><small>Das orange Dreieck links passt rechts in die gestrichelte Lücke. So entsteht ein Rechteck mit derselben Fläche.</small>';
      it = it.concat(hItems([v, h], [v, 0], 1, 'h', 'r')); it.push({ t: 'side', a: [0, 0], b: [g, 0], ref: [g / 2, h], s: 'g' });
    } else if (kind === 'd') {
      var C = [v, h];
      it.push({ t: 'poly', p: [[g, 0], [g + v, h], [v, h]], fill: 'none', color: C_MUT, dash: '5 4', w: 1.5 });
      it.push({ t: 'poly', p: [[0, 0], [g, 0], C] });
      A = g * h / 2; txt = 'Dreieck: A = g · h : 2 = ' + g + ' · ' + h + ' : 2 = ' + f(A) + ' cm²<br><small>Mit einer gedrehten Kopie (gestrichelt) entsteht ein Parallelogramm. Das Dreieck ist die Hälfte davon.</small>';
      it = it.concat(hItems(C, [v, 0], v >= g ? -1 : 1, 'h', 'r')); it.push({ t: 'side', a: [0, 0], b: [g, 0], ref: [g / 2, h], s: 'g' });
      if (v > g) it.push({ t: 'seg', a: [g, 0], b: [v, 0], color: C_MUT, dash: '3 3', w: 1.5 });
    } else {
      var a = g;
      it.push({ t: 'poly', p: [[a, 0], [a + c, 0], [a + c + v, h], [v + c, h]], fill: 'none', color: C_MUT, dash: '5 4', w: 1.5 });
      it.push({ t: 'poly', p: [[0, 0], [a, 0], [v + c, h], [v, h]] });
      A = (a + c) / 2 * h; txt = 'Trapez: A = (a + c) : 2 · h = (' + a + ' + ' + c + ') : 2 · ' + h + ' = ' + f(A) + ' cm²<br><small>Mit einer gedrehten Kopie (gestrichelt) entsteht ein Parallelogramm mit der Grundseite a + c. Das Trapez ist die Hälfte davon.</small>';
      it = it.concat(hItems([v, h], [v, 0], 1, 'h', 'r')); it.push({ t: 'side', a: [0, 0], b: [a, 0], ref: [a / 2, h], s: 'a' }); it.push({ t: 'side', a: [v, h], b: [v + c, h], ref: [v + c / 2, 0], s: 'c' });
    }
    return { svg: scene(it, { bounds: BND, grid: true, axes: false, W: 440, H: 220, pad: 6, label: 'Zerlegen und Ergänzen', maxw: 520 }), txt: txt };
  }

  var exP = paraFig(6, 3, 2, { gl: 'g = 6 cm', hl: 'h = 3 cm' }), exT = triFig(6, 4, 2, { gl: 'g = 6 cm', hl: 'h = 4 cm' }), exZ = trapFig(7, 3, 3, 2, { al: 'a = 7 cm', cl: 'c = 3 cm', hl: 'h = 3 cm' });
  return {
    id: '020', title: 'Flächen von Dreiecken und Vierecken', bereich: 'Flächen', minutes: '45 bis 60',
    vorkenntnisse: 'Flächeninhalt von Rechteck und Quadrat, Flächeneinheiten, senkrechte Strecken zeichnen',
    lead: 'Wie groß ist ein schiefes Viereck? Durch Zerlegen und Ergänzen findest du die Formeln für Parallelogramm, Dreieck und Trapez.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/VKkRc8O8_R8', title: 'Dreieck - Flächeninhalt berechnen', ch: 'Lehrerschmidt' }, html: '<p>Die Klasse 7b gestaltet den Schulhof neu. Ein Beet hat die Form eines <b>Parallelogramms</b>, ein anderes ist <b>dreieckig</b>, und die Sitzfläche vor der Mensa ist ein <b>Trapez</b>. Für jedes Beet muss die Klasse Erde und Pflanzen kaufen.</p><p class="note">Leitfrage: Wie berechnest du den Flächeninhalt einer Figur, die kein Rechteck ist?</p><p>Du kennst schon die Formel für das Rechteck. In diesem Modul schneidest und legst du Figuren gedanklich um, bis daraus ein Rechteck wird.</p>' },
    ziele: ['Ich erkenne Grundseite und zugehörige Höhe in einer Figur.', 'Ich berechne den Flächeninhalt eines Parallelogramms mit A = g · h.', 'Ich berechne den Flächeninhalt eines Dreiecks mit A = g · h : 2.', 'Ich berechne den Flächeninhalt eines Trapezes mit A = (a + c) : 2 · h.', 'Ich bestimme Flächen durch Zerlegen und Ergänzen, auch im Gitter.'],
    fachwoerter: [['Grundseite g', 'Eine Seite der Figur, auf die sich die Höhe bezieht.'], ['Höhe h', 'Der senkrechte Abstand zwischen der Grundseite und der gegenüberliegenden Ecke oder Seite.'], ['Parallelogramm', 'Viereck, in dem gegenüberliegende Seiten parallel sind.'], ['Trapez', 'Viereck mit (mindestens) zwei parallelen Seiten a und c.'], ['Zerlegen und Ergänzen', 'Eine Figur in Teile schneiden oder zu einer bekannten Figur ergänzen, um die Fläche zu bestimmen.']],
    diagnose: [
      { q: 'Wie groß ist ein Rechteck mit den Seiten 7 cm und 4 cm?', options: ['28 cm²', '22 cm²', '11 cm²', 'Weiß ich noch nicht'], answer: 0, why: 'A = a · b = 7 cm · 4 cm = 28 cm².', review: 'Flächeninhalt Rechteck (Klasse 5/6)' },
      { q: 'Welche Einheit passt zu einem Flächeninhalt?', options: ['cm²', 'cm', 'cm³', 'Weiß ich noch nicht'], answer: 0, why: 'Flächen misst man in Quadrateinheiten wie cm² oder m².', review: 'Flächeneinheiten' },
      { q: 'Zwei Strecken bilden einen rechten Winkel. Wie nennt man ihre Lage zueinander?', options: ['senkrecht', 'parallel', 'schräg', 'Weiß ich noch nicht'], answer: 0, why: 'Strecken, die einen rechten Winkel (90°) bilden, stehen senkrecht aufeinander.', review: 'Senkrechte und parallele Geraden' },
      { q: 'Was ist die Hälfte von 7 · 6?', options: ['21', '42', '13', 'Weiß ich noch nicht'], answer: 0, why: '7 · 6 = 42, die Hälfte ist 21.', review: 'Rechnen mit natürlichen Zahlen' }],
    erklaerung:
      '<h3>1. Grundseite und Höhe</h3><p>Die <b>Höhe h</b> steht immer <b>senkrecht</b> auf der Grundseite g. Sie ist der kürzeste Abstand zur gegenüberliegenden Seite oder Ecke. Eine schräge Seite ist <b>keine</b> Höhe.</p>' +
      '<h3>2. Parallelogramm</h3>' + exP + '<p>Schneide links das Dreieck unter der Höhe ab und lege es rechts an. Es entsteht ein Rechteck mit der Länge g und der Breite h.</p><div class="merk"><b>Merke:</b> Parallelogramm: <span class="big-math">A = g · h</span></div><p>Im Bild: A = 6 cm · 3 cm = 18 cm².</p>' +
      '<h3>3. Dreieck</h3>' + exT + '<p>Zwei gleiche Dreiecke ergeben zusammen ein Parallelogramm. Ein Dreieck ist also die Hälfte davon.</p><div class="merk"><b>Merke:</b> Dreieck: <span class="big-math">A = g · h : 2</span></div><p>Im Bild: A = 6 cm · 4 cm : 2 = 12 cm². Liegt die Höhe außerhalb des Dreiecks, verlängerst du die Grundseite. Die Formel bleibt gleich.</p>' +
      '<h3>4. Trapez</h3>' + exZ + '<p>Zwei gleiche Trapeze ergeben ein Parallelogramm mit der Grundseite a + c. Das Trapez ist die Hälfte davon.</p><div class="merk"><b>Merke:</b> Trapez: <span class="big-math">A = (a + c) : 2 · h</span></div><p>Im Bild: A = (7 cm + 3 cm) : 2 · 3 cm = 5 cm · 3 cm = 15 cm².</p>' +
      '<p class="note"><b>Tipp:</b> Bei Figuren im Gitter kannst du die Figur auch zu einem Rechteck ergänzen und die überflüssigen Dreiecke abziehen.</p>',
    entdecken: {
      html: '<p>Wähle eine Figur und verändere die Maße (1 Kästchen = 1 cm). Beobachte, wie die Figur in ein Rechteck oder Parallelogramm umgebaut wird.</p><div class="ctl"><label>Figur <select id="e_k"><option value="p">Parallelogramm</option><option value="d">Dreieck</option><option value="t">Trapez</option></select></label><label>g bzw. a = <b id="v_g"></b> <input type="range" id="r_g" min="4" max="10" step="1" value="6"></label><label>c (Trapez) = <b id="v_c"></b> <input type="range" id="r_c" min="1" max="8" step="1" value="3"></label><label>h = <b id="v_h"></b> <input type="range" id="r_h" min="2" max="6" step="1" value="3"></label><label>Verschiebung = <b id="v_v"></b> <input type="range" id="r_v" min="0" max="6" step="1" value="2"></label></div><div id="e_g"></div><p class="big-math" id="e_t"></p><p id="e_n"></p><p class="note">Verändere nur die Verschiebung. Was passiert mit dem Flächeninhalt? Warum?</p>',
      init: function (root, done) {
        var n = 0, q = function (s) { return root.querySelector(s); };
        function draw() {
          var k = q('#e_k').value, g = +q('#r_g').value, c = +q('#r_c').value, h = +q('#r_h').value, v = +q('#r_v').value;
          q('#v_g').textContent = g + ' cm'; q('#v_c').textContent = c + ' cm'; q('#v_h').textContent = h + ' cm'; q('#v_v').textContent = v + ' cm';
          var r = exploreFig(k, g, c, h, v); q('#e_g').innerHTML = r.svg; var parts = r.txt.split('<br>'); q('#e_t').innerHTML = parts[0]; q('#e_n').innerHTML = parts[1].replace(/<\/?small>/g, '');
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Beim Verschieben ändert sich die Form, aber Grundseite und Höhe bleiben gleich. Deshalb bleibt auch der Flächeninhalt gleich.'); }
        q('#e_k').addEventListener('change', ch); root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', ch); });
        draw();
      }
    },
    beispiel: { title: 'Ein Beet in Trapezform', q: 'Ein Beet hat die Form eines Trapezes. Die parallelen Seiten sind a = 5 m und c = 3 m lang, ihr Abstand ist h = 2 m. Wie groß ist das Beet?',
      steps: ['Figur erkennen: Trapez mit den parallelen Seiten a und c und der Höhe h.', 'Formel aufschreiben: A = (a + c) : 2 · h.', 'Einsetzen: A = (5 m + 3 m) : 2 · 2 m.', 'Ausrechnen: (5 + 3) : 2 = 4, also A = 4 m · 2 m = 8 m².', 'Antwort: Das Beet ist 8 m² groß. Kontrolle durch Zerlegen: Rechteck 3 m · 2 m = 6 m² plus Dreiecke mit zusammen 2 m · 2 m : 2 = 2 m². Zusammen 8 m².' + trapFig(5, 3, 2, 1, { al: 'a = 5 m', cl: 'c = 3 m', hl: 'h = 2 m' })] },
    tasks: { gen: gen, plan: { G: ['formel:1', 'recht:1', 'para:1', 'dreieck:1'], S: ['para:1', 'dreieck:1', 'trapez:2', 'gitter:2', 'stumpf:3'], E: ['para:2', 'dreieck:2', 'trapez:2', 'gitter:2', 'stumpf:3', 'rueck:3'] },
      extra: 'drachen', test: ['recht:1', 'para:1', 'dreieck:2', 'trapez:2', 'gitter:2', 'rueck:3'] },
    lerncheck: ['Ich finde in einer Figur die Höhe zur Grundseite.', 'Ich berechne Flächen von Parallelogrammen und Dreiecken.', 'Ich berechne Flächen von Trapezen.', 'Ich kann Flächen durch Zerlegen und Ergänzen bestimmen.']
  };
})();
