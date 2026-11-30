/* Modul 028 · Diagramme lesen und erstellen (Klasse 7) */
var MODULE = (function () {
  var fmt = M.fmtNum;
  var C = { line: '#115e59', fill: '#e6f4f1', acc: '#d97706', hl: '#0f766e', two: '#1d4ed8', grid: '#d5ece7', txt: '#1c1830', mute: '#5a5670' };
  var COLS = ['#0f766e', '#d97706', '#1d4ed8', '#9cc9bf', '#be185d'], LIGHT = [false, false, false, true, false];
  function f1(x) { return Math.round(x * 10) / 10; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function tab(head, rows) { return '<div style="overflow-x:auto"><table class="tab"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  /* Säulen- oder Balkendiagramm. o: {ymin, ymax, step, horiz, unit, title, vlabels, small, tag} */
  function bars(cats, vals, o) {
    o = o || {}; var ymin = o.ymin || 0, ymax = o.ymax, step = o.step, n = cats.length, sm = o.small;
    var W = sm ? 190 : 380, H = sm ? 150 : 260, s, lstep = (ymax - ymin) / step > 10 ? 2 : 1;
    var aria = (o.horiz ? 'Balkendiagramm' : 'Säulendiagramm') + (o.title ? ': ' + o.title : '');
    if (!o.horiz) {
      var L = sm ? 30 : 46, R = 10, T = sm ? 10 : 18, B = sm ? 22 : 34;
      var Y = function (v) { return f1(H - B - (v - ymin) / (ymax - ymin) * (H - T - B)); };
      s = '<svg ' + (sm ? 'viewBox="0 0 ' + W + ' ' + H + '" style="width:' + W + 'px;max-width:100%;height:auto;vertical-align:top"' : 'class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:440px"') + ' role="img" aria-label="' + aria + '">';
      for (var v = ymin, k = 0; v <= ymax + 1e-9; v += step, k++) { s += '<line x1="' + L + '" y1="' + Y(v) + '" x2="' + (W - R) + '" y2="' + Y(v) + '" stroke="' + C.grid + '"/>'; if (k % lstep === 0) s += '<text x="' + (L - 5) + '" y="' + (Y(v) + 4) + '" font-size="' + (sm ? 9 : 11) + '" text-anchor="end" fill="' + C.mute + '">' + fmt(v) + '</text>'; }
      var slot = (W - L - R) / n, bw = Math.min(slot * 0.6, 56);
      vals.forEach(function (val, i) { var x = L + slot * i + (slot - bw) / 2; s += '<rect x="' + f1(x) + '" y="' + Y(val) + '" width="' + f1(bw) + '" height="' + f1(Y(ymin) - Y(val)) + '" fill="' + COLS[o.mono ? 0 : i % 5] + '"/>'; if (o.vlabels) s += '<text x="' + f1(x + bw / 2) + '" y="' + (Y(val) - 5) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + C.txt + '">' + fmt(val) + '</text>'; s += '<text x="' + f1(x + bw / 2) + '" y="' + (H - B + (sm ? 13 : 17)) + '" font-size="' + (sm ? 9 : 12) + '" text-anchor="middle" fill="' + C.txt + '">' + cats[i] + '</text>'; });
      s += '<line x1="' + L + '" y1="' + Y(ymin) + '" x2="' + (W - R) + '" y2="' + Y(ymin) + '" stroke="' + C.txt + '" stroke-width="1.5"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + Y(ymin) + '" stroke="' + C.txt + '" stroke-width="1.5"/>';
      if (o.unit && !sm) s += '<text x="' + (L + 4) + '" y="' + (T - 5) + '" font-size="11" font-weight="700" fill="' + C.txt + '">' + o.unit + '</text>';
      if (sm && o.tag) s += '<text x="' + (W - 6) + '" y="16" font-size="14" font-weight="700" text-anchor="end" fill="' + C.txt + '">' + o.tag + '</text>';
    } else {
      var L2 = 92, R2 = 22, T2 = 14, B2 = 34; H = 40 + n * 38;
      var X = function (v) { return f1(L2 + (v - ymin) / (ymax - ymin) * (W - L2 - R2)); };
      s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:440px" role="img" aria-label="' + aria + '">';
      for (var w = ymin, kk = 0; w <= ymax + 1e-9; w += step, kk++) { s += '<line x1="' + X(w) + '" y1="' + T2 + '" x2="' + X(w) + '" y2="' + (H - B2) + '" stroke="' + C.grid + '"/>'; if (kk % lstep === 0) s += '<text x="' + X(w) + '" y="' + (H - B2 + 15) + '" font-size="11" text-anchor="middle" fill="' + C.mute + '">' + fmt(w) + '</text>'; }
      var sl = (H - T2 - B2) / n, bh = Math.min(sl * 0.62, 26);
      vals.forEach(function (val, i) { var y = T2 + sl * i + (sl - bh) / 2; s += '<rect x="' + L2 + '" y="' + f1(y) + '" width="' + f1(X(val) - L2) + '" height="' + f1(bh) + '" fill="' + COLS[i % 5] + '"/><text x="' + (L2 - 6) + '" y="' + f1(y + bh / 2 + 4) + '" font-size="12" text-anchor="end" fill="' + C.txt + '">' + cats[i] + '</text>'; });
      s += '<line x1="' + L2 + '" y1="' + T2 + '" x2="' + L2 + '" y2="' + (H - B2) + '" stroke="' + C.txt + '" stroke-width="1.5"/><line x1="' + L2 + '" y1="' + (H - B2) + '" x2="' + (W - R2) + '" y2="' + (H - B2) + '" stroke="' + C.txt + '" stroke-width="1.5"/>';
      if (o.unit) s += '<text x="' + (W - R2) + '" y="' + (H - 4) + '" font-size="11" font-weight="700" text-anchor="end" fill="' + C.txt + '">' + o.unit + '</text>';
    }
    return s + '</svg>';
  }
  /* Liniendiagramm: xs Beschriftungen, vals Werte */
  function lineChart(xs, vals, o) {
    o = o || {}; var W = 380, H = 250, L = 46, R = 14, T = 20, B = 36, ymin = o.ymin || 0, ymax = o.ymax, step = o.step, n = xs.length;
    function X(i) { return f1(L + 12 + i * (W - L - R - 24) / (n - 1)); } function Y(v) { return f1(H - B - (v - ymin) / (ymax - ymin) * (H - T - B)); }
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:440px" role="img" aria-label="Liniendiagramm">';
    var ls = (ymax - ymin) / step > 10 ? 2 : 1; for (var v = ymin, q = 0; v <= ymax + 1e-9; v += step, q++) s += '<line x1="' + L + '" y1="' + Y(v) + '" x2="' + (W - R) + '" y2="' + Y(v) + '" stroke="' + C.grid + '"/>' + (q % ls === 0 ? '<text x="' + (L - 5) + '" y="' + (Y(v) + 4) + '" font-size="11" text-anchor="end" fill="' + C.mute + '">' + fmt(v) + '</text>' : '');
    xs.forEach(function (x, i) { s += '<line x1="' + X(i) + '" y1="' + T + '" x2="' + X(i) + '" y2="' + Y(ymin) + '" stroke="' + C.grid + '"/><text x="' + X(i) + '" y="' + (H - B + 16) + '" font-size="11" text-anchor="middle" fill="' + C.txt + '">' + x + '</text>'; });
    s += '<line x1="' + L + '" y1="' + Y(ymin) + '" x2="' + (W - R) + '" y2="' + Y(ymin) + '" stroke="' + C.txt + '" stroke-width="1.5"/><line x1="' + L + '" y1="' + T + '" x2="' + L + '" y2="' + Y(ymin) + '" stroke="' + C.txt + '" stroke-width="1.5"/>';
    s += '<polyline points="' + vals.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ') + '" fill="none" stroke="' + C.hl + '" stroke-width="2.6" stroke-linejoin="round"/>';
    vals.forEach(function (v, i) { s += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="4" fill="' + C.hl + '" stroke="#fff" stroke-width="1.4"/>'; });
    if (o.unit) s += '<text x="' + (L + 4) + '" y="' + (T - 6) + '" font-size="11" font-weight="700" fill="' + C.txt + '">' + o.unit + '</text>';
    if (o.xunit) s += '<text x="' + (W - R) + '" y="' + (H - 4) + '" font-size="11" font-weight="700" text-anchor="end" fill="' + C.txt + '">' + o.xunit + '</text>';
    return s + '</svg>';
  }
  function pt(cx, cy, r, deg) { var a = (deg - 90) * Math.PI / 180; return [f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]; }
  /* Kreisdiagramm, maßstabsgetreu: items = [{name, v, lab}] */
  function pie(items, o) {
    o = o || {}; var cx = 120, cy = 112, R = 96, tot = sum(items.map(function (it) { return it.v; })), a0 = 0, labs = '';
    var s = '<svg class="viz" viewBox="0 0 400 226" role="img" aria-label="Kreisdiagramm" style="max-width:440px">';
    items.forEach(function (it, i) {
      var ang = it.v / tot * 360, a1 = a0 + ang, col = COLS[i % 5];
      if (ang > 359.99) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + col + '"/>';
      else if (ang > 0) { var p0 = pt(cx, cy, R, a0), p1 = pt(cx, cy, R, a1); s += '<path d="M' + cx + ' ' + cy + ' L' + p0[0] + ' ' + p0[1] + ' A' + R + ' ' + R + ' 0 ' + (ang > 180 ? 1 : 0) + ' 1 ' + p1[0] + ' ' + p1[1] + ' Z" fill="' + col + '" stroke="#fff" stroke-width="2"/>'; }
      if (it.lab && ang > 0) { var q = pt(cx, cy, R * (ang >= 40 ? 0.6 : 0.72), a0 + ang / 2); labs += '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" font-size="' + (ang >= 40 ? 14 : 11) + '" font-weight="700" text-anchor="middle" fill="' + (LIGHT[i % 5] ? C.txt : '#fff') + '">' + it.lab + '</text>'; }
      a0 = a1;
    });
    s += labs;
    var ly = Math.max(22, cy - (items.length - 1) * 14);
    items.forEach(function (it, i) { var y = ly + i * 28; s += '<rect x="250" y="' + (y - 12) + '" width="16" height="16" rx="3" fill="' + COLS[i % 5] + '"/><text x="272" y="' + (y + 1) + '" font-size="14" fill="' + C.txt + '">' + it.name + '</text>'; });
    return s + '</svg>';
  }
  var SURV = [
    { q: 'Lieblingssport', cats: ['Fußball', 'Handball', 'Turnen', 'Tennis'] },
    { q: 'Schulweg', cats: ['Bus', 'Fahrrad', 'zu Fuß', 'Auto'] },
    { q: 'Lieblingsfach', cats: ['Sport', 'Kunst', 'Mathe', 'Musik'] },
    { q: 'Lieblingsessen', cats: ['Nudeln', 'Pizza', 'Salat', 'Suppe'] },
    { q: 'Haustier', cats: ['Hund', 'Katze', 'Pferd', 'Hamster'] }];
  function distinctVals(n, lo, hi, step) { var v; do { v = []; for (var i = 0; i < n; i++) v.push(step * M.rnd(Math.ceil(lo / step), Math.floor(hi / step))); } while (new Set(v).size < n); return v; }
  function numIn(ans, label, unit, tol) { var o = { kind: 'num', answer: ans, label: label }; if (unit) o.unit = unit; if (tol != null) o.tol = tol; return o; }

  var gen = {
    saeule: function (lvl) {
      var S = M.pick(SURV), step = lvl >= 2 ? M.pick([2, 5]) : M.pick([1, 2]), half = lvl >= 2 && step === 2, vals = distinctVals(4, step * 2, step * 10, half ? step / 2 : step), ymax = step * 11, i = M.rnd(0, 3);
      return { skill: 'Säulendiagramm ablesen', level: 1, q: 'Das Säulendiagramm zeigt das Ergebnis einer Umfrage zum Thema „' + S.q + '“ in Jahrgang 7. Wie viele Personen haben „' + S.cats[i] + '“ gewählt?' + bars(S.cats, vals, { ymax: ymax, step: step, unit: 'Anzahl', title: S.q }),
        inputs: [numIn(vals[i], 'Anzahl')],
        hints: ['Suche die Säule „' + S.cats[i] + '“ und gehe vom oberen Ende waagerecht nach links zur Hochachse.', 'Eine Kästchenlinie entspricht ' + step + (step === 1 ? ' Person' : ' Personen') + '.' + (half ? ' Endet die Säule zwischen zwei Linien, liegt der Wert genau in der Mitte.' : ''), 'Die Säule endet bei ' + vals[i] + '.'],
        solution: 'Die Säule „' + S.cats[i] + '“ endet bei ' + vals[i] + '. Also haben ' + vals[i] + ' Personen „' + S.cats[i] + '“ gewählt.' + bars(S.cats, vals, { ymax: ymax, step: step, unit: 'Anzahl', vlabels: true }),
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y !== null && y === vals[i] / step) return 'Du hast die Kästchen gezählt. Eine Linie steht aber für ' + step + ' Personen. Lies den Wert an der Hochachse ab.'; return null; } };
    },
    balken: function (lvl) {
      var cats = M.pick([['Berlin', 'Hamburg', 'München', 'Köln'], ['Lena', 'Ben', 'Aylin', 'Tom'], ['Klasse 7a', 'Klasse 7b', 'Klasse 7c', 'Klasse 7d']]);
      var ctx = cats[0] === 'Lena' ? ['Gelesene Bücher im Schuljahr', 'Bücher'] : cats[0] === 'Berlin' ? ['Sonnenstunden im Mai', 'Stunden'] : ['Gesammelte Spenden in €', '€'];
      var step = ctx[1] === 'Bücher' ? 2 : ctx[1] === 'Stunden' ? 20 : 10, vals = distinctVals(4, step * 2, step * 10, step), mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals);
      return { skill: 'Balkendiagramm vergleichen', q: 'Das Balkendiagramm zeigt: ' + ctx[0] + '. Um wie viel ist der längste Balken größer als der kürzeste?' + bars(cats, vals, { horiz: true, ymax: step * 11, step: step, unit: ctx[1] }),
        inputs: [numIn(mx - mn, 'Unterschied', ctx[1] === 'Bücher' ? '' : ctx[1])],
        hints: ['Lies den Wert des längsten und des kürzesten Balkens an der Rechtsachse ab.', 'Längster Balken: ' + cats[vals.indexOf(mx)] + ' mit ' + mx + '. Kürzester Balken: ' + cats[vals.indexOf(mn)] + '.', 'Rechne ' + mx + ' − ' + mn + '.'],
        solution: cats[vals.indexOf(mx)] + ': ' + mx + ', ' + cats[vals.indexOf(mn)] + ': ' + mn + '. Unterschied: ' + mx + ' − ' + mn + ' = ' + (mx - mn) + ' ' + ctx[1] + '.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === mx) return 'Das ist nur der größte Wert. Ziehe den kleinsten Wert ab.'; return null; } };
    },
    linie: function (lvl) {
      var xs = ['6 Uhr', '8 Uhr', '10 Uhr', '12 Uhr', '14 Uhr', '16 Uhr', '18 Uhr'], v, d;
      for (var t = 0; t < 500; t++) { v = [M.rnd(4, 10)]; d = [M.rnd(1, 3), M.rnd(2, 5), M.rnd(1, 4), M.rnd(0, 3), M.rnd(-3, 0), M.rnd(-5, -1)]; d = M.shuffle(d.slice(0, 4)).concat(d.slice(4)); d.forEach(function (x) { v.push(v[v.length - 1] + x); }); var mxd = Math.max.apply(null, d); if (d.filter(function (x) { return x === mxd; }).length === 1 && Math.max.apply(null, v) <= 28) break; }
      var mxd2 = Math.max.apply(null, d), k = d.indexOf(mxd2), j = M.rnd(1, 5);
      var opts = d.map(function (x, i) { return 'von ' + xs[i] + ' bis ' + xs[i + 1]; });
      return { skill: 'Liniendiagramm lesen', q: 'Das Liniendiagramm zeigt die Temperatur an einem Frühlingstag.<br>a) Wie warm war es um ' + xs[j] + '?<br>b) In welchem Zeitraum stieg die Temperatur am stärksten?' + lineChart(xs, v, { ymax: Math.ceil((Math.max.apply(null, v) + 1) / 4) * 4, step: 2, unit: 'Temperatur in °C', xunit: 'Uhrzeit' }),
        inputs: [numIn(v[j], 'a) Temperatur', '°C'), { kind: 'mc', label: 'b) Stärkster Anstieg', options: opts, answer: k }],
        hints: ['a) Suche ' + xs[j] + ' auf der Rechtsachse und lies am Punkt darüber den Wert ab. Eine Linie entspricht 2 °C.', 'b) Am stärksten steigt die Temperatur dort, wo die Linie am steilsten nach oben geht.', 'b) Berechne die Unterschiede: ' + d.map(function (x) { return (x > 0 ? '+' : '') + fmt(x); }).join(', ') + ' °C.'],
        solution: 'a) Um ' + xs[j] + ' waren es ' + v[j] + ' °C. b) Die Veränderungen sind ' + d.map(function (x) { return (x > 0 ? '+' : '') + fmt(x); }).join(', ') + ' °C. Der größte Anstieg ist ' + opts[k] + ' (+' + mxd2 + ' °C).',
        verify: function () { return v.every(function (x) { return x % 1 === 0 && x >= 0 && x <= 30; }) ? true : 'Werte'; } };
    },
    winkel: function (lvl) {
      var S = M.pick(SURV), T = M.pick(lvl >= 2 ? [24, 30, 36, 40, 60, 72] : [20, 24, 36, 60]), c, i = M.rnd(0, 3), ok = false;
      for (var t = 0; t < 1000 && !ok; t++) { c = []; var rest = T; for (var k = 0; k < 3; k++) { var x = M.rnd(1, Math.floor(rest / (4 - k) * 1.5)); c.push(x); rest -= x; } c.push(rest); ok = rest >= 1 && c.every(function (x) { return (x * 360) % T === 0 && x * 12 >= T; }) && new Set(c).size === 4; }
      if (!ok) return gen.winkel(lvl);
      var ang = c[i] * 360 / T;
      return { skill: 'Mittelpunktswinkel berechnen', q: 'Du willst die Umfrage zum Thema „' + S.q + '“ als Kreisdiagramm darstellen.' + tab(['Antwort'].concat(S.cats).concat(['gesamt']), [['Anzahl'].concat(c).concat([T])]) + 'Wie groß ist der Winkel des Kreisausschnitts für „' + S.cats[i] + '“?',
        inputs: [numIn(ang, 'Winkel', '°')],
        hints: ['Der ganze Kreis hat 360°. Er steht für alle ' + T + ' Personen.', 'Eine Person entspricht 360° : ' + T + ' = ' + fmt(360 / T) + '°.', 'Für „' + S.cats[i] + '“: ' + c[i] + ' · ' + fmt(360 / T) + '°.'],
        solution: '360° : ' + T + ' = ' + fmt(360 / T) + '° pro Person. ' + c[i] + ' · ' + fmt(360 / T) + '° = ' + fmt(ang) + '°.' + pie(S.cats.map(function (n, k) { return { name: n, v: c[k], lab: fmt(c[k] * 360 / T) + '°' }; })),
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y !== null && Math.abs(y - c[i] / T * 100) < 1e-9) return 'Das ist der Anteil in Prozent. Für den Winkel rechnest du mit 360°, nicht mit 100.'; return null; },
        verify: function () { return sum(c.map(function (x) { return x * 360 / T; })) === 360 ? true : 'Winkelsumme'; } };
    },
    kreis: function (lvl) {
      var S = M.pick(SURV), N = M.pick([24, 36, 48, 60, 72, 120]), angs, ok = false;
      for (var t = 0; t < 2000 && !ok; t++) { angs = [M.pick([30, 45, 60, 90, 120, 135, 150, 180]), M.pick([30, 45, 60, 90, 120]), M.pick([30, 45, 60, 90])]; var r = 360 - sum(angs); angs.push(r); ok = r >= 30 && new Set(angs).size === 4 && angs.every(function (a) { return (a * N) % 360 === 0; }); }
      if (!ok) return gen.kreis(lvl);
      var i = M.rnd(0, 3), cnt = angs[i] * N / 360;
      return { skill: 'Kreisdiagramm auswerten', q: 'Bei einer Umfrage zum Thema „' + S.q + '“ wurden ' + N + ' Personen befragt. Das Kreisdiagramm zeigt die Winkel. Wie viele Personen haben „' + S.cats[i] + '“ gewählt?' + pie(S.cats.map(function (n, k) { return { name: n, v: angs[k], lab: angs[k] + '°' }; })),
        inputs: [numIn(cnt, 'Personen')],
        hints: ['Der ganze Kreis (360°) steht für alle ' + N + ' Personen.', '„' + S.cats[i] + '“ hat ' + angs[i] + '°. Das ist der Anteil ' + angs[i] + '/360 vom Kreis.', 'Rechne ' + N + ' · ' + angs[i] + ' : 360 oder: 360° : ' + N + ' = ' + fmt(360 / N) + '° pro Person, dann ' + angs[i] + ' : ' + fmt(360 / N) + '.'],
        solution: 'Anteil: ' + angs[i] + '° von 360°. ' + N + ' · ' + angs[i] + ' : 360 = ' + cnt + '. Also haben ' + cnt + ' Personen „' + S.cats[i] + '“ gewählt.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === angs[i]) return 'Das ist der Winkel. Rechne ihn noch in eine Anzahl von Personen um.'; return null; },
        verify: function () { return sum(angs.map(function (a) { return a * N / 360; })) === N ? true : 'Summe'; } };
    },
    wahl: function (lvl) {
      var cases = [['Wie hat sich die Zahl der Schülerinnen und Schüler an einer Schule von 2018 bis 2026 entwickelt?', 2], ['Welchen Anteil an allen Stimmen bekamen die vier Kandidaten bei der Klassensprecherwahl?', 1], ['Wie viele Tore haben die fünf Mannschaften einer Liga geschossen?', 0], ['Wie verändert sich das Gewicht eines Hundewelpen in den ersten zehn Wochen?', 2], ['Wie verteilt sich das Taschengeld von Lea auf Kleidung, Essen, Freizeit und Sparen (in Prozent)?', 1], ['Wie viele Bücher haben die Klassen 7a, 7b, 7c und 7d ausgeliehen?', 0]];
      var cs = M.pick(cases);
      return { skill: 'Passenden Diagrammtyp wählen', level: 1, q: 'Welcher Diagrammtyp passt am besten?<br><b>' + cs[0] + '</b>', inputs: [{ kind: 'mc', label: 'Diagrammtyp', options: ['Säulendiagramm (Werte verschiedener Gruppen vergleichen)', 'Kreisdiagramm (Anteile an einem Ganzen zeigen)', 'Liniendiagramm (Entwicklung über die Zeit zeigen)'], answer: cs[1] }],
        hints: ['Frage dich: Geht es um eine Entwicklung über die Zeit, um Anteile an einem Ganzen oder um einen Vergleich von Gruppen?', 'Anteile, die zusammen 100 % ergeben, zeigt man im Kreisdiagramm.', 'Veränderungen im Lauf der Zeit zeigt man im Liniendiagramm.'],
        solution: ['Es werden Werte verschiedener Gruppen verglichen. Dazu passt ein Säulendiagramm (oder Balkendiagramm).', 'Es geht um Anteile an einem Ganzen. Dazu passt ein Kreisdiagramm.', 'Es geht um eine Entwicklung über die Zeit. Dazu passt ein Liniendiagramm.'][cs[1]] };
    },
    taeusch: function (lvl) {
      var ymin = M.pick([40, 50, 60, 80]), st = M.pick([2, 5]), a = M.rnd(1, 3), fac = M.pick([2, 3, 4]), A = ymin + a * st, B = ymin + a * st * fac;
      if (B - ymin > 10 * st) return gen.taeusch(lvl);
      var names = M.pick([['Partei A', 'Partei B'], ['Laden 1', 'Laden 2'], ['2025', '2026']]);
      return { skill: 'Irreführende Diagramme erkennen', q: 'Eine Zeitung zeigt dieses Diagramm (' + names[0] + ': ' + A + ', ' + names[1] + ': ' + B + ').' + bars(names, [A, B], { ymin: ymin, ymax: ymin + 11 * st, step: st, unit: 'Anzahl', vlabels: true }) + 'a) Wie viel mal so hoch wie die Säule „' + names[0] + '“ ist die Säule „' + names[1] + '“ im Bild?<br>b) Warum täuscht das Diagramm?',
        inputs: [numIn(fac, 'a) im Bild', 'mal so hoch'), { kind: 'mc', label: 'b) Das Diagramm täuscht, weil …', options: ['die Hochachse nicht bei 0 beginnt. Der Unterschied wirkt viel größer, als er ist.', 'die Säulen verschiedene Farben haben.', 'die Werte über den Säulen stehen.'], answer: 0 }],
        hints: ['Die Hochachse beginnt bei ' + ymin + ', nicht bei 0.', 'Im Bild ist die Säule „' + names[0] + '“ ' + (A - ymin) + ' Einheiten hoch (' + A + ' − ' + ymin + '), die Säule „' + names[1] + '“ ' + (B - ymin) + ' Einheiten.', 'Rechne ' + (B - ymin) + ' : ' + (A - ymin) + '. Vergleiche mit dem echten Verhältnis ' + B + ' : ' + A + '.'],
        solution: 'a) Im Bild: ' + (B - ymin) + ' : ' + (A - ymin) + ' = ' + fac + '. Die Säule wirkt ' + fac + '-mal so hoch. In Wirklichkeit ist ' + B + ' nur ' + fmt(f1(B / A)) + '-mal so groß wie ' + A + ' (gerundet). b) Die Hochachse beginnt bei ' + ymin + '. Dadurch wird der Unterschied übertrieben. Richtig gezeichnet mit Start bei 0:' + bars(names, [A, B], { ymax: Math.ceil((B + 1) / 20) * 20, step: Math.ceil((B + 1) / 20) * 2, unit: 'Anzahl', vlabels: true }),
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y !== null && Math.abs(y - B / A) < 0.06) return 'Das ist das echte Verhältnis der Werte. Gefragt ist, wie hoch die Säulen <b>im Bild</b> sind. Die Achse beginnt bei ' + ymin + '.'; return null; },
        verify: function () { return (B - ymin) / (A - ymin) === fac && B / A < fac ? true : 'Verhältnis'; } };
    },
    massstab: function (lvl) {
      var per = M.pick([2, 4, 5, 10, 20]), cnt = per * M.pick([1.5, 2, 2.5, 3, 3.5, 4.5, 5, 6, 7.5]), h = r3(cnt / per);
      if (cnt % 1) return gen.massstab(lvl);
      return { skill: 'Säulenhöhe festlegen', q: 'Du zeichnest ein Säulendiagramm in dein Heft. Auf der Hochachse steht <b>1 cm für ' + per + ' Stimmen</b>. Wie hoch musst du die Säule für <b>' + cnt + ' Stimmen</b> zeichnen?',
        inputs: [numIn(h, 'Höhe', 'cm')],
        hints: ['Wie oft passt ' + per + ' in ' + cnt + '?', 'Rechne ' + cnt + ' : ' + per + '.', 'Ein halber Zentimeter steht für ' + fmt(per / 2) + ' Stimmen.'],
        solution: cnt + ' : ' + per + ' = ' + fmt(h) + '. Die Säule wird ' + fmt(h) + ' cm hoch.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y !== null && Math.abs(y - cnt * per) < 1e-9) return 'Du hast multipliziert. 1 cm steht für ' + per + ' Stimmen, also musst du teilen.'; return null; },
        verify: function () { return h * per === cnt ? true : 'Probe'; } };
    },
    passend: function (lvl) {
      var S = M.pick(SURV), cats = S.cats.map(function (c) { return c.length > 7 ? c.slice(0, 6) + '.' : c; }), step = 2, vals = distinctVals(4, 2, 18, 2);
      var sw = vals.slice(); var t0 = sw[0]; sw[0] = sw[1]; sw[1] = t0;
      var off = vals.slice(); off[2] = off[2] + (off[2] <= 14 ? 4 : -4); if (new Set(off).size < 4) off[2] = vals[2] + (vals[2] <= 16 ? 2 : -2);
      var sh = vals.map(function (v) { return v / 2; });
      var cand = M.shuffle([[vals, true], [sw, false], [off, false], [sh, false]]).filter(function (c, i, arr) { return true; });
      var tags = ['A', 'B', 'C', 'D'];
      var opts = cand.map(function (c, i) { return '<b style="display:inline-block;width:1.6em;vertical-align:top">' + tags[i] + '</b>' + bars(cats, c[0], { ymax: 20, step: 4, small: true }); });
      var ai = cand.findIndex(function (c) { return c[1]; });
      return { skill: 'Passendes Diagramm erkennen', q: 'Welches Säulendiagramm passt zur Tabelle?' + tab(['Antwort'].concat(S.cats), [['Anzahl'].concat(vals)]),
        inputs: [{ kind: 'mc', label: 'Wähle das passende Diagramm', options: opts, answer: ai }],
        hints: ['Prüfe jede Säule einzeln. Die Hochachse geht in Viererschritten.', 'Achte auf die Reihenfolge: Die erste Säule gehört zu „' + S.cats[0] + '“ mit ' + vals[0] + '.', '„' + S.cats[2] + '“ muss bei ' + vals[2] + ' enden, „' + S.cats[1] + '“ bei ' + vals[1] + '.'],
        solution: 'Diagramm ' + tags[ai] + ' passt: ' + S.cats.map(function (c, i) { return c + ' ' + vals[i]; }).join(', ') + '. Bei den anderen sind Säulen vertauscht, eine Säule ist falsch oder alle Säulen sind nur halb so hoch.',
        verify: function () { var keys = cand.map(function (c) { return c[0].join(','); }); return new Set(keys).size === 4 ? true : 'gleiche Diagramme'; } };
    },
    bild: function () {
      var k = M.pick([2, 3]), base = M.pick([100, 150, 200, 250]), name = M.pick(['Eis-Verkauf', 'Fahrradverkauf', 'Besucherzahl im Freibad']);
      var u = 34, W = 40 + u + 16 + u * k + 20, H = u * k + 44;
      var svg = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + Math.min(360, W * 1.3) + 'px" role="img" aria-label="Bilddiagramm mit zwei Quadraten">' +
        '<rect x="30" y="' + (H - 28 - u) + '" width="' + u + '" height="' + u + '" fill="' + C.hl + '"/><rect x="' + (30 + u + 16) + '" y="' + (H - 28 - u * k) + '" width="' + u * k + '" height="' + u * k + '" fill="' + C.acc + '"/>' +
        '<text x="' + (30 + u / 2) + '" y="' + (H - 10) + '" font-size="12" text-anchor="middle">Juni</text><text x="' + (30 + u + 16 + u * k / 2) + '" y="' + (H - 10) + '" font-size="12" text-anchor="middle">Juli</text></svg>';
      return { skill: 'Bilddiagramme kritisch lesen', level: 3, q: 'Eine Werbung zeigt den ' + name + ': im Juni ' + base + ', im Juli ' + base * k + '. Dafür wurden Quadrate gezeichnet. Das Quadrat für Juli hat die ' + k + '-fache Seitenlänge.' + svg + 'a) Wie viel mal so groß ist der Wert im Juli wirklich?<br>b) Wie viel mal so groß ist die Fläche des Juli-Quadrats?<br>c) Wie wirkt das Bild?',
        inputs: [numIn(k, 'a) Wert', 'mal so groß'), numIn(k * k, 'b) Fläche', 'mal so groß'), { kind: 'mc', label: 'c) Das Bild …', options: ['übertreibt die Steigerung, weil man die Fläche wahrnimmt.', 'zeigt die Steigerung genau richtig.', 'untertreibt die Steigerung.'], answer: 0 }],
        hints: ['a) Vergleiche die Zahlen: ' + base * k + ' : ' + base + '.', 'b) Ist die Seite ' + k + '-mal so lang, ist das Quadrat ' + k + '-mal so breit und ' + k + '-mal so hoch.', 'Fläche: ' + k + ' · ' + k + ' = ' + k * k + '. Das Auge vergleicht die Flächen.'],
        solution: 'a) ' + base * k + ' : ' + base + ' = ' + k + '. b) Die Fläche wächst mit ' + k + ' · ' + k + ' = ' + k * k + '. c) Das Juli-Quadrat wirkt ' + k * k + '-mal so groß, obwohl der Wert nur ' + k + '-mal so groß ist. Das Bild übertreibt. Richtig wäre ein Säulendiagramm oder ein Quadrat mit ' + k + '-facher Fläche.',
        mistakes: function (x) { var b = M.parseNum(x[1]); if (b === k) return 'Die Seitenlänge ist ' + k + '-mal so groß. Die Fläche ist Länge mal Breite, also ' + k + ' · ' + k + '.'; return null; },
        verify: function () { return (u * k) * (u * k) / (u * u) === k * k ? true : 'Fläche'; } };
    }
  };

  var EX = { cats: ['Mia', 'Jonas', 'Lea', 'Emir'], vals: [54, 58, 62, 56] };
  return {
    id: '028', title: 'Diagramme lesen und erstellen', bereich: 'Daten', minutes: '45 bis 60',
    vorkenntnisse: 'Häufigkeiten, Prozent, Winkel messen',
    lead: 'Diagramme begegnen dir in Zeitungen, im Netz und in der Werbung. Du lernst, sie genau zu lesen, selbst passende Diagramme zu erstellen und Tricks zu durchschauen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/N3w-hBbgLqY', title: 'Säulendiagramm erstellen', ch: 'Lehrerschmidt' }, html: '<p>Zwei Zeitungen berichten über dieselbe Umfrage: 52 Personen sind für ein neues Jugendzentrum, 56 Personen dagegen.</p><p class="note">In der einen Zeitung sind die beiden Säulen fast gleich hoch. In der anderen ist die Säule „dagegen“ dreimal so hoch wie „dafür“. Wie kann das sein, wenn die Zahlen gleich sind?</p><p>In diesem Modul lernst du verschiedene Diagrammarten kennen: <b>Säulen-, Balken-, Kreis- und Liniendiagramme</b>. Du liest Werte ab, erstellst Diagramme und erkennst <b>irreführende</b> Darstellungen.</p>' },
    ziele: ['Ich lese Werte aus Säulen-, Balken- und Liniendiagrammen ab.', 'Ich berechne die Winkel für ein Kreisdiagramm.', 'Ich werte Kreisdiagramme aus.', 'Ich wähle einen passenden Diagrammtyp und lege die Achsen sinnvoll fest.', 'Ich erkenne irreführende Diagramme und begründe, warum sie täuschen.'],
    fachwoerter: [['Säulen- und Balkendiagramm', 'Vergleich von Werten verschiedener Gruppen. Säulen stehen senkrecht, Balken liegen waagerecht.'], ['Kreisdiagramm', 'Zeigt Anteile an einem Ganzen. Der ganze Kreis sind 100 % oder 360°.'], ['Liniendiagramm', 'Zeigt, wie sich ein Wert im Lauf der Zeit verändert.'], ['Achse', 'Die Zahlengerade am Rand des Diagramms. Ihr Maßstab legt fest, wie lang Säulen und Balken werden.']],
    diagnose: [
      { q: 'Wie viel Grad hat ein Vollkreis?', options: ['360°', '180°', '100°', 'Weiß ich noch nicht'], answer: 0, why: 'Ein voller Kreis hat 360°, ein Halbkreis 180°.', review: 'Winkel (Modul 021)' },
      { q: 'Wie viel Prozent sind 9 von 36?', options: ['25 %', '9 %', '36 %', 'Weiß ich noch nicht'], answer: 0, why: '9 : 36 = 0,25 = 25 %.', review: 'Prozentsatz berechnen (Modul 019)' },
      { q: 'Was ist ' + M.fhtml(M.F(1, 4), true) + ' von 360?', options: ['90', '45', '120', 'Weiß ich noch nicht'], answer: 0, why: '360 : 4 = 90.', review: 'Anteile berechnen' },
      { q: 'Eine Umfrage: Bus 10, Fahrrad 8, zu Fuß 7. Wie viele Personen wurden befragt?', options: ['25', '10', '18', 'Weiß ich noch nicht'], answer: 0, why: '10 + 8 + 7 = 25.', review: 'Absolute Häufigkeiten (Modul 027)' }],
    erklaerung:
      '<h3>1. Säulen- und Balkendiagramm</h3><p>Sie vergleichen Werte verschiedener Gruppen. Die Höhe (oder Länge) zeigt den Wert. Lies ihn an der Achse ab und achte darauf, wofür eine Kästchenlinie steht.</p>' + bars(EX.cats, EX.vals, { ymax: 70, step: 5, unit: 'Punkte', vlabels: true }) +
      '<h3>2. Kreisdiagramm</h3><p>Der ganze Kreis steht für alle Daten, also für 100 % oder 360°. Für jeden Anteil zeichnest du einen Kreisausschnitt mit dem passenden <b>Mittelpunktswinkel</b>.</p>' +
      '<div class="merk"><b>Merke:</b> <b>Winkel = Anteil · 360°</b><br>Beispiel: 9 von 36 Personen sind ' + M.fhtml(M.F(1, 4), true) + ' = 25 %. Winkel: ' + M.fhtml(M.F(1, 4), true) + ' · 360° = 90°.<br>Rückwärts: <b>Anzahl = Winkel : 360° · Gesamtzahl</b></div>' +
      pie([{ name: 'Bus', v: 15, lab: '150°' }, { name: 'Fahrrad', v: 9, lab: '90°' }, { name: 'zu Fuß', v: 6, lab: '60°' }, { name: 'Auto', v: 6, lab: '60°' }]) +
      '<p>Im Beispiel wurden 36 Personen befragt: Bus 15 (150°), Fahrrad 9 (90°), zu Fuß 6 (60°), Auto 6 (60°). Kontrolle: 150° + 90° + 60° + 60° = 360°.</p>' +
      '<h3>3. Liniendiagramm</h3><p>Es zeigt eine Entwicklung über die Zeit, zum Beispiel die Temperatur an einem Tag. Je steiler die Linie, desto schneller ändert sich der Wert.</p>' +
      '<h3>4. Vorsicht, Täuschung!</h3><p>Beginnt die Hochachse nicht bei 0, wirken kleine Unterschiede riesig. Auch Bilder, bei denen die Seitenlänge verdoppelt wird, übertreiben: Die Fläche wird viermal so groß.</p>' +
      '<div class="merk"><b>Merke:</b> Prüfe bei jedem Diagramm: Wo beginnt die Achse? Sind die Abstände gleichmäßig? Passt der Diagrammtyp zur Frage?</div>',
    entdecken: {
      html: '<p>Bei einem Quiz haben vier Kinder Punkte gesammelt: Mia 54, Jonas 58, Lea 62, Emir 56. Wähle eine Darstellung und verschiebe den Start der Hochachse.</p><div class="ctl"><label>Darstellung <select id="e_t"><option value="s">Säulendiagramm</option><option value="b">Balkendiagramm</option><option value="k">Kreisdiagramm</option></select></label><label>Achse beginnt bei <b id="v_y"></b> <input type="range" id="r_y" min="0" max="50" step="10" value="0"></label></div><div id="e_d"></div><p id="e_t2"></p>',
      init: function (root, done) {
        var n = 0, sel = root.querySelector('#e_t'), rng = root.querySelector('#r_y');
        function draw() {
          var y0 = +rng.value, t = sel.value; root.querySelector('#v_y').textContent = y0;
          var html;
          if (t === 'k') html = pie(EX.cats.map(function (c, i) { return { name: c + ' (' + EX.vals[i] + ')', v: EX.vals[i], lab: '≈ ' + fmt(Math.round(EX.vals[i] / 230 * 100)) + ' %' }; })) + '<p class="note">Beim Kreisdiagramm gibt es keine Hochachse. Es zeigt die Anteile an allen 230 Punkten.</p>';
          else html = bars(EX.cats, EX.vals, { ymin: y0, ymax: 70, step: 5, horiz: t === 'b', unit: 'Punkte', vlabels: t === 's' });
          root.querySelector('#e_d').innerHTML = html;
          root.querySelector('#e_t2').innerHTML = t === 'k' ? '' : 'Lea hat ' + fmt(f1(62 / 54)) + '-mal so viele Punkte wie Mia. Im Bild ist ihre ' + (t === 'b' ? 'Balken' : 'Säule') + ' aber ' + fmt(f1((62 - y0) / (54 - y0))) + '-mal so ' + (t === 'b' ? 'lang' : 'hoch') + '.' + (y0 > 0 ? ' <b>Die Achse beginnt nicht bei 0. Das täuscht!</b>' : '');
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Je weiter oben die Achse beginnt, desto größer wirken die Unterschiede. Ehrliche Säulen- und Balkendiagramme beginnen bei 0.'); }
        sel.addEventListener('change', ch); rng.addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Kreisdiagramm erstellen', q: 'In der Klasse 7d (24 Kinder) wurde nach dem Lieblingssport gefragt: Fußball 9, Schwimmen 6, Tanzen 5, Basketball 4. Berechne die Winkel für ein Kreisdiagramm.',
      steps: ['Der ganze Kreis hat 360° und steht für 24 Kinder. Ein Kind entspricht 360° : 24 = 15°.', 'Fußball: 9 · 15° = 135°. Schwimmen: 6 · 15° = 90°.', 'Tanzen: 5 · 15° = 75°. Basketball: 4 · 15° = 60°.', 'Kontrolle: 135° + 90° + 75° + 60° = 360°. Stimmt!', 'Zeichnen: Mit dem Geodreieck vom Mittelpunkt aus die Winkel nacheinander abtragen.' + pie([{ name: 'Fußball', v: 9, lab: '135°' }, { name: 'Schwimmen', v: 6, lab: '90°' }, { name: 'Tanzen', v: 5, lab: '75°' }, { name: 'Basketball', v: 4, lab: '60°' }])] },
    tasks: { gen: gen, plan: { G: ['wahl:1', 'saeule:1', 'balken:1', 'winkel:1'], S: ['saeule:2', 'linie:2', 'winkel:2', 'kreis:2', 'taeusch:2'], E: ['linie:2', 'winkel:2', 'kreis:2', 'massstab:2', 'passend:2', 'taeusch:3'] },
      extra: 'bild', test: ['saeule:2', 'balken:2', 'linie:2', 'taeusch:2', 'winkel:2', 'kreis:2'] },
    lerncheck: ['Ich lese Werte aus Säulen-, Balken- und Liniendiagrammen ab.', 'Ich berechne Winkel für Kreisdiagramme und werte sie aus.', 'Ich wähle einen passenden Diagrammtyp.', 'Ich erkenne irreführende Diagramme.']
  };
})();
