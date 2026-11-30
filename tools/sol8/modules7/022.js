/* Modul 022 (Klasse 7) · Flächeninhalt und Umfang */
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
  function near(a, b) { return Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a)); }
  function shoe(P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
  function perim(P) { var s = 0; for (var i = 0; i < P.length; i++) s += dist(P[i], P[(i + 1) % P.length]); return s; }
  function u2(x, u) { return f(x) + ' ' + (u || 'cm') + '²'; }
  function polyFig(P, labs, o) {
    o = o || {}; var c = centroid(P), sg = 0; for (var k = 0; k < P.length; k++) { var q1 = P[k], q2 = P[(k + 1) % P.length]; sg += q1[0] * q2[1] - q2[0] * q1[1]; }
    var marks = rightMarks(P).filter(function (m) { var a = m.a, v = m.v, b = m.b, cr = (v[0] - a[0]) * (b[1] - v[1]) - (v[1] - a[1]) * (b[0] - v[0]); return cr * sg > 0; });
    var it = [{ t: 'poly', p: P }].concat(marks);
    var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), sx = x1 - x0;
    labs.forEach(function (l) { if (l) it.push({ t: 'side', a: P[l[0]], b: P[(l[0] + 1) % P.length], ref: o.ref ? o.ref(l[0]) : c, s: l[1] }); });
    return scene(it.concat(o.extra || []), { bounds: [x0 - 0.2 * sx, x1 + 0.2 * sx, Math.min.apply(null, ys), Math.max.apply(null, ys)], W: o.W || 330, H: o.H || 210, pad: 28, label: o.label || 'Figur', maxw: o.maxw || 380 });
  }
  /* L-Form: außen W x H, oben rechts fehlt w x h */
  function lPoly(W, H, w, h) { return [[0, 0], [W, 0], [W, H - h], [W - w, H - h], [W - w, H], [0, H]]; }
  /* Bezugspunkt nach außen für Seiten der L-Form */
  function lRef(P) { return function (i) { var a = P[i], b = P[(i + 1) % P.length], m = mid(a, b); var inner = [[m[0], m[1] + 1], [m[0] - 1, m[1]], [m[0], m[1] - 1], [m[0] - 1, m[1]], [m[0], m[1] - 1], [m[0] + 1, m[1]]]; return inner[i]; }; }
  var CONV = [
    ['cm²', 'mm²', 100], ['dm²', 'cm²', 100], ['m²', 'dm²', 100], ['m²', 'cm²', 10000], ['a', 'm²', 100], ['ha', 'a', 100], ['ha', 'm²', 10000], ['km²', 'ha', 100]];
  var gen = {
    ua: function (lvl) {
      var a = M.rnd(3, 12), b = M.rnd(2, 9); if (a === b) a++;
      if (lvl >= 2) { a += 0.5; }
      var P = [[0, 0], [a, 0], [a, b], [0, b]], U = 2 * (a + b), A = a * b;
      return { skill: 'Umfang und Flächeninhalt Rechteck', level: lvl, q: 'Berechne den Umfang und den Flächeninhalt des Rechtecks.' + polyFig(P, [[0, 'a = ' + cm(a)], [1, 'b = ' + cm(b)]], { label: 'Rechteck' }),
        inputs: [{ kind: 'num', label: 'Umfang u =', unit: 'cm', answer: U }, { kind: 'num', label: 'Flächeninhalt A =', unit: 'cm²', answer: A }],
        hints: ['Der Umfang ist die Länge des Randes: alle vier Seiten zusammen. Der Flächeninhalt sagt, wie viele Quadratzentimeter hineinpassen.', 'u = 2 · a + 2 · b = 2 · ' + f(a) + ' cm + 2 · ' + f(b) + ' cm.', 'A = a · b = ' + f(a) + ' cm · ' + f(b) + ' cm.'],
        solution: 'u = 2 · ' + f(a) + ' cm + 2 · ' + f(b) + ' cm = ' + cm(U) + '. A = ' + f(a) + ' cm · ' + f(b) + ' cm = ' + u2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]), y = M.parseNum(v[1]); if (x !== null && y !== null && near(x, A) && near(y, U)) return 'Du hast Umfang und Flächeninhalt vertauscht. Der Umfang wird in cm gemessen, der Flächeninhalt in cm².'; if (x !== null && near(x, a + b)) return 'Für den Umfang brauchst du alle vier Seiten, also 2 · a + 2 · b.'; return null; },
        verify: function () { return near(perim(P), U) && near(shoe(P), A) || 'falsch'; } };
    },
    wahl: function () {
      var S = M.pick([['Ein Garten soll einen Zaun bekommen.', 0, 'Länge des Zauns'], ['Ein Rasen soll neu eingesät werden.', 1, 'Größe der Rasenfläche'], ['Um ein Bild wird ein Rahmen geklebt.', 0, 'Länge des Rahmens'], ['Ein Badezimmerboden wird gefliest.', 1, 'Größe des Bodens'], ['Um einen Sportplatz wird eine Laufbahn gezogen.', 0, 'Länge der Laufbahn'], ['Eine Wand wird gestrichen.', 1, 'Größe der Wand'], ['An die Kanten einer Tischplatte wird ein Kantenband geklebt.', 0, 'Länge des Kantenbands'], ['Ein Tisch bekommt eine neue Tischdecke.', 1, 'Größe der Tischplatte']]);
      return { skill: 'Umfang oder Flächeninhalt?', level: 1, q: S[0] + ' Was musst du berechnen?',
        inputs: [{ kind: 'mc', label: 'Gesucht ist', options: ['der Umfang', 'der Flächeninhalt'], answer: S[1] }],
        hints: ['Geht es um den <b>Rand</b> einer Fläche oder um die <b>ganze Fläche</b>?', 'Rand (Zaun, Rahmen, Band): Umfang in m oder cm.', 'Ganze Fläche (Boden, Wand, Rasen): Flächeninhalt in m² oder cm².'],
        solution: 'Gesucht ist die ' + S[2] + ', also der ' + (S[1] ? 'Flächeninhalt.' : 'Umfang.') };
    },
    einheit: function (lvl) {
      var c = M.pick(CONV), down = Math.random() < 0.5, x, ans, q, fac = c[2];
      if (down) { x = lvl >= 2 ? M.pick([1.5, 2.5, 3.2, 0.5, 0.75, 4.25, 12]) : M.rnd(2, 15); ans = Math.round(x * fac * 1e6) / 1e6; q = f(x) + ' ' + c[0] + ' = ? ' + c[1]; }
      else { ans = lvl >= 2 ? M.pick([0.5, 2.5, 3.6, 0.07, 1.25, 7]) : M.rnd(2, 15); x = Math.round(ans * fac * 1e6) / 1e6; q = f(x) + ' ' + c[1] + ' = ? ' + c[0]; }
      var unitTo = down ? c[1] : c[0];
      return { skill: 'Flächeneinheiten umrechnen', level: lvl, q: 'Rechne um: <span class="big-math">' + q + '</span>',
        inputs: [{ kind: 'num', label: 'Ergebnis', unit: unitTo, answer: ans }],
        hints: ['Bei Flächeneinheiten ist die Umrechnungszahl 100 zwischen benachbarten Einheiten (mm², cm², dm², m², a, ha, km²).', '1 ' + c[0] + ' = ' + f(fac) + ' ' + c[1] + '.', down ? 'Von der größeren zur kleineren Einheit: mal ' + f(fac) + '.' : 'Von der kleineren zur größeren Einheit: geteilt durch ' + f(fac) + '.'],
        solution: (down ? f(x) + ' · ' + f(fac) : f(x) + ' : ' + f(fac)) + ' = ' + f(ans) + ', also ' + f(x) + ' ' + (down ? c[0] : c[1]) + ' = ' + f(ans) + ' ' + unitTo + '.',
        mistakes: function (v) { var y = M.parseNum(v[0]); if (y === null) return null; if (near(y, down ? x * Math.sqrt(fac) : x / Math.sqrt(fac))) return 'Du hast mit der Umrechnungszahl für Längen gerechnet. Bei Flächeneinheiten ist sie zwischen benachbarten Einheiten 100, nicht 10.'; if (near(y, down ? x / fac : x * fac)) return 'Falsche Richtung. In die kleinere Einheit wird die Zahl größer, in die größere Einheit wird sie kleiner.'; return null; },
        verify: function () { return near(down ? x * fac : x / fac, ans) || 'falsch'; } };
    },
    mix: function () {
      var a = M.rnd(2, 6), bcm = M.pick([20, 25, 40, 50, 60, 75, 80]), A = a * bcm / 100;
      return { skill: 'Gemischte Einheiten', level: 2, q: 'Ein Teppichläufer ist ' + a + ' m lang und ' + bcm + ' cm breit. Berechne seinen Flächeninhalt in m².',
        inputs: [{ kind: 'num', label: 'A =', unit: 'm²', answer: A }],
        hints: ['Rechne zuerst beide Längen in dieselbe Einheit um.', bcm + ' cm = ' + f(bcm / 100) + ' m.', 'A = ' + a + ' m · ' + f(bcm / 100) + ' m.'],
        solution: bcm + ' cm = ' + f(bcm / 100) + ' m. A = ' + a + ' m · ' + f(bcm / 100) + ' m = ' + u2(A, 'm') + '. (Oder: ' + a * 100 + ' cm · ' + bcm + ' cm = ' + f(a * 100 * bcm) + ' cm² = ' + u2(A, 'm') + '.)',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, a * bcm)) return 'Du hast Meter mit Zentimetern multipliziert. Rechne zuerst ' + bcm + ' cm in Meter um.'; return null; },
        verify: function () { return near(a * 100 * bcm / 10000, A) || 'falsch'; } };
    },
    lform: function () {
      var W = M.rnd(6, 12), H = M.rnd(5, 10), w = M.rnd(2, W - 3), h = M.rnd(2, H - 2), P = lPoly(W, H, w, h);
      var A = W * H - w * h, U = 2 * (W + H);
      return { skill: 'Zusammengesetzte Figur (L-Form)', level: 2, q: 'Berechne den Flächeninhalt und den Umfang der Figur (Maße in cm).' + polyFig(P, [[0, f(W)], [1, f(H - h)], [4, f(W - w)], [5, f(H)]], { ref: lRef(P), label: 'L-förmige Figur' }),
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }, { kind: 'num', label: 'u =', unit: 'cm', answer: U }],
        hints: ['Fläche: Ergänze die Figur zu einem Rechteck ' + W + ' cm · ' + H + ' cm und ziehe das fehlende Rechteck oben rechts ab. Oder zerlege sie in zwei Rechtecke.', 'Das fehlende Rechteck ist ' + W + ' − ' + (W - w) + ' = ' + w + ' cm breit und ' + H + ' − ' + (H - h) + ' = ' + h + ' cm hoch. A = ' + W * H + ' − ' + w * h + '.', 'Umfang: Alle sechs Seiten addieren. Die zwei fehlenden Seiten sind ' + w + ' cm und ' + h + ' cm lang: ' + W + ' + ' + (H - h) + ' + ' + w + ' + ' + h + ' + ' + (W - w) + ' + ' + H + '.'],
        solution: 'A = ' + W + ' · ' + H + ' − ' + w + ' · ' + h + ' = ' + W * H + ' − ' + w * h + ' = ' + u2(A) + '. u = ' + W + ' + ' + (H - h) + ' + ' + w + ' + ' + h + ' + ' + (W - w) + ' + ' + H + ' = ' + cm(U) + '. Fällt dir etwas auf? Der Umfang ist genauso groß wie beim ganzen Rechteck: 2 · ' + W + ' + 2 · ' + H + ' = ' + cm(U) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]), y = M.parseNum(v[1]); if (x !== null && near(x, W * H)) return 'Das ist das ganze Rechteck. Ziehe das fehlende Stück ' + w + ' cm · ' + h + ' cm noch ab.'; if (y !== null && near(y, W + H + (W - w) + (H - h))) return 'Beim Umfang fehlen noch die zwei inneren Seiten der Ecke (' + w + ' cm und ' + h + ' cm).'; return null; },
        verify: function () { return near(shoe(P), A) && near(perim(P), U) || 'falsch'; } };
    },
    loch: function () {
      var W = M.rnd(4, 7), H = M.pick([2.5, 3, 3.5]), fw = M.pick([1, 1.2, 1.5, 2]), fh = M.pick([1, 1.2, 1.5]), x0 = M.rnd(1, 2) * 0.5 + (W - fw) / 3, y0 = 0.9;
      var A = Math.round((W * H - fw * fh) * 1e6) / 1e6, P = [[0, 0], [W, 0], [W, H], [0, H]], Fe = [[x0, y0], [x0 + fw, y0], [x0 + fw, y0 + fh], [x0, y0 + fh]];
      var fig = polyFig(P, [[0, cm(W, 'm')], [1, cm(H, 'm')]], { label: 'Wand mit Fenster', extra: [{ t: 'poly', p: Fe, fill: '#fff', color: C_ACC, w: 2 }, { t: 'text', p: [x0 + fw / 2, y0 + fh], s: cm(fw, 'm'), dy: -9, color: '#b45309', bold: true }, { t: 'text', p: [x0 + fw, y0 + fh / 2], s: cm(fh, 'm'), dx: 6, anchor: 'start', dir: [1, 0], color: '#b45309', bold: true }] });
      return { skill: 'Fläche mit Aussparung', level: 2, q: 'Eine Wand soll gestrichen werden. Das Fenster wird nicht gestrichen. Wie groß ist die Fläche, die gestrichen wird?' + fig,
        inputs: [{ kind: 'num', label: 'A =', unit: 'm²', answer: A, tol: 1e-6 }],
        hints: ['Berechne zuerst die ganze Wand: ' + f(W) + ' m · ' + f(H) + ' m.', 'Berechne dann das Fenster: ' + f(fw) + ' m · ' + f(fh) + ' m = ' + u2(fw * fh, 'm') + '.', 'Ziehe das Fenster von der Wand ab.'],
        solution: 'Wand: ' + f(W) + ' · ' + f(H) + ' = ' + u2(W * H, 'm') + '. Fenster: ' + f(fw) + ' · ' + f(fh) + ' = ' + u2(fw * fh, 'm') + '. Gestrichen: ' + f(W * H) + ' − ' + f(Math.round(fw * fh * 100) / 100) + ' = ' + u2(A, 'm') + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, W * H)) return 'Das ist die ganze Wand. Das Fenster wird nicht gestrichen, ziehe es ab.'; if (x !== null && near(x, W * H + fw * fh)) return 'Das Fenster muss abgezogen werden, nicht addiert.'; return null; },
        verify: function () { return near(shoe(P) - shoe(Fe), A) || 'falsch'; } };
    },
    haus: function () {
      var a = M.rnd(4, 10), b = M.rnd(3, 6), h = M.rnd(2, 4); if ((a * h) % 2) a++;
      var P = [[0, 0], [a, 0], [a, b], [a / 2, b + h], [0, b]], A = a * b + a * h / 2;
      var fig = polyFig(P, [[0, 'a = ' + cm(a)], [4, 'b = ' + cm(b)]], { label: 'Hausgiebel aus Rechteck und Dreieck', extra: [{ t: 'seg', a: [0, b], b: [a, b], color: C_MUT, dash: '5 4', w: 1.5 }, { t: 'seg', a: [a / 2, b], b: [a / 2, b + h], color: C_ACC, dash: true, w: 2 }, { t: 'rmark', v: [a / 2, b], a: [a / 2, b + h], b: [a, b], color: C_ACC, z: 7 }, { t: 'text', p: [a / 2, b + h * 0.35], s: 'h', dx: 5, anchor: 'start', dir: [1, 0], color: '#b45309', bold: true }] });
      return { skill: 'Zusammengesetzte Figur (Rechteck und Dreieck)', level: 3, q: 'Die Giebelwand eines Gartenhauses besteht aus einem Rechteck und einem Dreieck (Maße im Modell in cm). Die Höhe des Dreiecks ist h = ' + cm(h) + '. Berechne den Flächeninhalt.' + fig,
        inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: A }],
        hints: ['Zerlege die Figur entlang der gestrichelten Linie in ein Rechteck und ein Dreieck.', 'Rechteck: ' + a + ' · ' + b + ' = ' + u2(a * b) + '. Das Dreieck hat die Grundseite ' + cm(a) + ' und die Höhe ' + cm(h) + '.', 'Dreieck: ' + a + ' · ' + h + ' : 2 = ' + u2(a * h / 2) + '. Addiere beide Flächen.'],
        solution: 'Rechteck: ' + a + ' · ' + b + ' = ' + u2(a * b) + '. Dreieck: ' + a + ' · ' + h + ' : 2 = ' + u2(a * h / 2) + '. Zusammen: ' + u2(A) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, a * b + a * h)) return 'Beim Dreieck musst du durch 2 teilen: A = g · h : 2.'; if (x !== null && near(x, a * (b + h))) return 'Das wäre ein Rechteck mit der Höhe ' + (b + h) + ' cm. Das Dach ist aber ein Dreieck. Rechne beide Teile getrennt.'; return null; },
        verify: function () { return near(shoe(P), A) || 'falsch'; } };
    },
    rueck: function () {
      if (Math.random() < 0.5) {
        var s = M.rnd(3, 15), U = 4 * s;
        return { skill: 'Vom Umfang zum Flächeninhalt', level: 3, q: 'Ein Quadrat hat den Umfang ' + cm(U) + '. Wie groß ist sein Flächeninhalt?',
          inputs: [{ kind: 'num', label: 'A =', unit: 'cm²', answer: s * s }],
          hints: ['Ein Quadrat hat vier gleich lange Seiten.', 'Seitenlänge: ' + U + ' cm : 4 = ' + cm(s) + '.', 'A = ' + s + ' cm · ' + s + ' cm.'],
          solution: 'Seite: ' + U + ' : 4 = ' + cm(s) + '. A = ' + s + ' · ' + s + ' = ' + u2(s * s) + '.',
          mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, (U / 2) * (U / 2))) return 'Teile den Umfang durch 4, nicht durch 2. Ein Quadrat hat vier Seiten.'; if (x !== null && near(x, U)) return 'Das ist der Umfang. Berechne zuerst die Seitenlänge.'; return null; },
          verify: function () { return near(4 * s, U) || 'falsch'; } };
      }
      var a = M.rnd(4, 12), b = M.rnd(2, 9), A = a * b;
      return { skill: 'Vom Flächeninhalt zur fehlenden Seite', level: 3, q: 'Ein Rechteck hat den Flächeninhalt ' + u2(A) + '. Eine Seite ist a = ' + cm(a) + ' lang.<br>a) Wie lang ist die andere Seite b?<br>b) Wie groß ist der Umfang?',
        inputs: [{ kind: 'num', label: 'a) b =', unit: 'cm', answer: b }, { kind: 'num', label: 'b) u =', unit: 'cm', answer: 2 * (a + b) }],
        hints: ['A = a · b, also ' + A + ' = ' + a + ' · b.', 'b = ' + A + ' : ' + a + ' = ' + cm(b) + '.', 'u = 2 · ' + a + ' + 2 · ' + b + '.'],
        solution: 'b = ' + A + ' : ' + a + ' = ' + cm(b) + '. u = 2 · ' + a + ' cm + 2 · ' + b + ' cm = ' + cm(2 * (a + b)) + '.',
        verify: function () { return near(a * b, A) || 'falsch'; } };
    },
    vergleich: function () {
      var U = 2 * M.rnd(8, 14), half = U / 2, r = [];
      while (r.length < 3) { var a = M.rnd(1, half - 1); if (r.every(function (x) { return x !== a && x !== half - a; })) r.push(a); }
      var areas = r.map(function (a) { return a * (half - a); }), best = areas.indexOf(Math.max.apply(null, areas));
      return { skill: 'Gleicher Umfang, verschiedene Fläche', level: 2, q: 'Alle drei Rechtecke haben den Umfang ' + cm(U) + '. Welches hat den größten Flächeninhalt?',
        inputs: [{ kind: 'mc', label: 'Rechteck', options: r.map(function (a) { return f(a) + ' cm × ' + f(half - a) + ' cm'; }), answer: best }],
        hints: ['Prüfe zuerst: 2 · (a + b) = ' + U + ' cm bei allen drei Rechtecken.', 'Berechne bei jedem Rechteck A = a · b.', r.map(function (a, i) { return f(a) + ' · ' + f(half - a) + ' = ' + f(areas[i]); }).join(', ') + ' (in cm²).'],
        solution: r.map(function (a, i) { return f(a) + ' cm · ' + f(half - a) + ' cm = ' + u2(areas[i]); }).join('; ') + '. Am größten ist ' + f(r[best]) + ' cm × ' + f(half - r[best]) + ' cm. Je näher ein Rechteck an einem Quadrat ist, desto größer ist bei gleichem Umfang sein Flächeninhalt.',
        verify: function () { return r.every(function (a) { return 2 * (a + half - a) === U; }) || 'Umfang ungleich'; } };
    },
    renovieren: function () {
      var W = M.rnd(5, 7), H = M.rnd(4, 6), w = M.rnd(2, W - 2), h = M.rnd(1, H - 2), P = lPoly(W, H, w, h), A = W * H - w * h, pk = M.pick([2, 2.5]), packs = Math.ceil(A / pk - 1e-9), tuer = 1, leiste = 2 * (W + H) - tuer;
      return { skill: 'Renovieren: Fläche und Umfang', level: 3, q: 'Ein Zimmer hat die Form unten (Maße in m). Der Boden bekommt Laminat. Ein Paket reicht für ' + u2(pk, 'm') + '. Entlang der Wände kommen Fußleisten, nur an der 1 m breiten Tür nicht.<br>a) Wie viele Pakete Laminat musst du kaufen?<br>b) Wie viele Meter Fußleiste brauchst du?' + polyFig(P, [[0, f(W) + ' m'], [1, f(H - h) + ' m'], [4, f(W - w) + ' m'], [5, f(H) + ' m']], { ref: lRef(P), label: 'Grundriss des Zimmers' }),
        inputs: [{ kind: 'num', label: 'a) Pakete', answer: packs }, { kind: 'num', label: 'b) Fußleiste', unit: 'm', answer: leiste }],
        hints: ['Bodenfläche: ' + W + ' · ' + H + ' − ' + w + ' · ' + h + ' = ' + u2(A, 'm') + '.', 'Pakete: ' + f(A) + ' : ' + f(pk) + ' = ' + f(Math.round(A / pk * 100) / 100) + '. Angebrochene Pakete gibt es nicht zu kaufen, also aufrunden.', 'Fußleiste: Umfang des Zimmers ' + cm(2 * (W + H), 'm') + ' minus 1 m für die Tür.'],
        solution: 'a) A = ' + W * H + ' − ' + w * h + ' = ' + u2(A, 'm') + '. ' + f(A) + ' : ' + f(pk) + ' = ' + f(Math.round(A / pk * 100) / 100) + ', also ' + packs + ' Pakete. b) u = ' + W + ' + ' + (H - h) + ' + ' + w + ' + ' + h + ' + ' + (W - w) + ' + ' + H + ' = ' + cm(2 * (W + H), 'm') + '. Ohne Tür: ' + cm(leiste, 'm') + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x === Math.floor(A / pk) && packs !== x) return 'Mit ' + x + ' Paketen reicht das Laminat nicht ganz. Runde auf.'; return null; },
        verify: function () { return packs * pk >= A && (packs - 1) * pk < A && near(perim(P) - 1, leiste) || 'falsch'; } };
    }
  };

  function exploreFig(a, b) {
    var P = [[0, 0], [a, 0], [a, b], [0, b]];
    return scene([{ t: 'poly', p: P, op: 0.85 }, { t: 'side', a: P[0], b: P[1], ref: [a / 2, b], s: 'a = ' + a + ' cm' }, { t: 'side', a: P[1], b: P[2], ref: [0, b / 2], s: 'b = ' + b + ' cm' }], { bounds: [-0.5, 12.5, -1.2, 10.5], grid: true, axes: false, W: 330, H: 270, pad: 4, label: 'Rechteck im Gitter', maxw: 380 });
  }
  return {
    id: '022', title: 'Flächeninhalt und Umfang', bereich: 'Flächen', minutes: '45 bis 60',
    vorkenntnisse: 'Flächen von Rechteck, Parallelogramm, Dreieck und Trapez (Modul 020), Längeneinheiten',
    lead: 'Zaun oder Rasen, Rahmen oder Bild? Du unterscheidest sicher Umfang und Flächeninhalt, rechnest Flächeneinheiten um und berechnest zusammengesetzte Figuren.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/aWWf6E9-jmQ', title: 'Rechteck - Flächeninhalt und Umfang berechnen', ch: 'Lehrerschmidt' }, html: '<p>Familie Kaya renoviert. Für das Kinderzimmer braucht sie <b>Laminat</b> für den Boden und <b>Fußleisten</b> für den Rand. Im Baumarkt fragt der Verkäufer: „Wie viele Quadratmeter Boden und wie viele Meter Leiste?“</p><p class="note">Leitfrage: Wann brauchst du den Umfang, wann den Flächeninhalt? Und wie rechnest du, wenn das Zimmer kein einfaches Rechteck ist?</p><p>In diesem Modul lernst du, beides sicher zu unterscheiden und auch für zusammengesetzte Figuren zu berechnen.</p>' },
    ziele: ['Ich unterscheide Umfang und Flächeninhalt und wähle passend aus.', 'Ich berechne Umfang und Flächeninhalt von Rechtecken.', 'Ich rechne Flächeneinheiten um (mm², cm², dm², m², a, ha, km²).', 'Ich berechne zusammengesetzte Figuren durch Zerlegen oder Ergänzen.', 'Ich löse Sachaufgaben, zum Beispiel beim Renovieren.'],
    fachwoerter: [['Umfang u', 'Die Länge des Randes einer Figur. Einheit: mm, cm, m, km.'], ['Flächeninhalt A', 'Die Größe der Fläche. Einheit: mm², cm², m², a, ha, km².'], ['Umrechnungszahl', 'Bei Flächeneinheiten ist sie zwischen benachbarten Einheiten 100.'], ['Ar und Hektar', '1 a = 100 m² (Fläche eines Quadrats mit 10 m Seitenlänge), 1 ha = 100 a = 10 000 m².']],
    diagnose: [
      { q: 'Wie viele Zentimeter sind 1 m?', options: ['100 cm', '10 cm', '1000 cm', 'Weiß ich noch nicht'], answer: 0, why: '1 m = 10 dm = 100 cm.', review: 'Längeneinheiten (Klasse 5/6)' },
      { q: 'Wie groß ist ein Dreieck mit g = 8 cm und h = 5 cm?', options: ['20 cm²', '40 cm²', '13 cm²', 'Weiß ich noch nicht'], answer: 0, why: 'A = g · h : 2 = 8 · 5 : 2 = 20 cm².', review: 'Flächen von Dreiecken (Modul 020)' },
      { q: 'Was ist 3,5 · 100?', options: ['350', '35', '3500', 'Weiß ich noch nicht'], answer: 0, why: 'Mal 100: Komma um zwei Stellen nach rechts.', review: 'Dezimalzahlen mit Zehnerpotenzen multiplizieren' },
      { q: 'Wie groß ist ein Quadrat mit der Seitenlänge 6 cm?', options: ['36 cm²', '24 cm²', '12 cm²', 'Weiß ich noch nicht'], answer: 0, why: 'A = 6 cm · 6 cm = 36 cm².', review: 'Flächeninhalt Quadrat' }],
    erklaerung:
      '<h3>1. Umfang oder Flächeninhalt?</h3><p>Der <b>Umfang</b> ist der Weg einmal um die Figur herum (Zaun, Rahmen, Leiste). Der <b>Flächeninhalt</b> gibt an, wie viel Fläche die Figur bedeckt (Rasen, Boden, Wand).</p>' +
      '<div class="merk"><b>Merke:</b> Rechteck mit den Seiten a und b:<br><span class="big-math">u = 2 · a + 2 · b</span> &nbsp; (Einheit: cm, m …)<br><span class="big-math">A = a · b</span> &nbsp; (Einheit: cm², m² …)</div>' +
      '<h3>2. Flächeneinheiten</h3><p class="big-math">mm² ⟷ cm² ⟷ dm² ⟷ m² ⟷ a ⟷ ha ⟷ km²</p><p>Zwischen zwei benachbarten Einheiten ist die Umrechnungszahl <b>100</b>, denn 1 cm² ist ein Quadrat aus 10 · 10 = 100 mm². In die kleinere Einheit multiplizierst du, in die größere Einheit dividierst du.</p><p>Beispiele: 3 m² = 300 dm² = 30 000 cm². 450 cm² = 4,5 dm². 2,5 ha = 250 a = 25 000 m².</p>' +
      '<h3>3. Zusammengesetzte Figuren</h3>' + polyFig(lPoly(8, 6, 3, 2), [[0, '8 cm'], [1, '4 cm'], [4, '5 cm'], [5, '6 cm']], { ref: lRef(lPoly(8, 6, 3, 2)), label: 'L-Form' }) +
      '<ul><li><b>Ergänzen:</b> Ganzes Rechteck 8 · 6 = 48 cm² minus fehlendes Stück 3 · 2 = 6 cm². A = 42 cm².</li><li><b>Zerlegen:</b> 5 · 6 = 30 cm² und 3 · 4 = 12 cm². Zusammen 42 cm².</li><li><b>Umfang:</b> Alle Randstücke addieren, auch die beiden kurzen in der Ecke (3 cm und 2 cm): 8 + 4 + 3 + 2 + 5 + 6 = 28 cm.</li></ul>' +
      '<p class="note"><b>Achtung:</b> Vor dem Rechnen müssen alle Längen dieselbe Einheit haben. 2 m · 30 cm rechnest du als 2 m · 0,3 m = 0,6 m².</p>',
    entdecken: {
      html: '<p>Verändere die Seiten des Rechtecks (1 Kästchen = 1 cm). Vergleiche Umfang und Flächeninhalt.</p><div class="ctl"><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="1" max="12" step="1" value="3"></label><label>b = <b id="v_b"></b> <input type="range" id="r_b" min="1" max="10" step="1" value="4"></label></div><div id="e_g"></div><p class="big-math" id="e_t"></p><p class="note">Auftrag: Finde zwei verschiedene Rechtecke mit dem Umfang 20 cm. Haben sie auch denselben Flächeninhalt?</p>',
      init: function (root, done) {
        var n = 0, q = function (s) { return root.querySelector(s); };
        function draw() {
          var a = +q('#r_a').value, b = +q('#r_b').value;
          q('#v_a').textContent = a + ' cm'; q('#v_b').textContent = b + ' cm';
          q('#e_g').innerHTML = exploreFig(a, b);
          q('#e_t').innerHTML = 'u = 2 · ' + a + ' + 2 · ' + b + ' = ' + 2 * (a + b) + ' cm &nbsp; A = ' + a + ' · ' + b + ' = ' + a * b + ' cm²';
        }
        root.querySelectorAll('input[type=range]').forEach(function (x) { x.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Rechtecke mit gleichem Umfang können verschieden große Flächen haben, zum Beispiel 5 cm × 5 cm (25 cm²) und 8 cm × 2 cm (16 cm²). Umfang und Flächeninhalt sind zwei verschiedene Größen.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Ein Beet mit Einfassung', q: 'Ein rechteckiges Beet ist 4 m lang und 250 cm breit. Es bekommt eine Einfassung aus Holz und wird mit Rindenmulch bedeckt. Wie viel Meter Einfassung und wie viel m² Mulchfläche braucht man?',
      steps: ['Einheiten angleichen: 250 cm = 2,5 m.', 'Einfassung ist der Rand, also der Umfang: u = 2 · 4 m + 2 · 2,5 m = 8 m + 5 m = 13 m.', 'Mulch bedeckt die Fläche, also der Flächeninhalt: A = 4 m · 2,5 m = 10 m².', 'Kontrolle der Einheiten: Umfang in m, Fläche in m².', 'Antwort: Man braucht 13 m Einfassung und Mulch für 10 m².'] },
    tasks: { gen: gen, plan: { G: ['wahl:1', 'ua:1', 'einheit:1', 'lform:2'], S: ['wahl:1', 'ua:2', 'einheit:2', 'lform:2', 'loch:2'], E: ['ua:2', 'einheit:2', 'mix:2', 'lform:2', 'haus:3', 'rueck:3'] },
      extra: 'renovieren', test: ['wahl:1', 'ua:1', 'einheit:2', 'mix:2', 'lform:2', 'vergleich:2'] },
    lerncheck: ['Ich weiß, wann ich den Umfang und wann den Flächeninhalt brauche.', 'Ich berechne Umfang und Flächeninhalt von Rechtecken.', 'Ich rechne Flächeneinheiten sicher um.', 'Ich berechne zusammengesetzte Figuren.']
  };
})();
