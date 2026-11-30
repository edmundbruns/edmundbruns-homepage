/* Modul 015 (Klasse 7) · Antiproportionale Zuordnungen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e', SEC = '#1d4ed8', GRID = '#d5ece7';
  function r2(x) { return Math.round(x * 100) / 100; }
  function f(x) { return M.fmtNum(r2(x)); }
  function eur(x) { return M.fmtNum(r2(x), 2) + ' €'; }
  function tab(rows) { return '<div style="overflow-x:auto;max-width:calc(100vw - 72px)"><table class="tab">' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  function plot(o) {
    var W = 340, H = 270, L = 46, R = 16, T = 28, B = 42, pw = W - L - R, ph = H - T - B;
    function X(x) { return L + x / o.xmax * pw; } function Y(y) { return T + ph - y / o.ymax * ph; }
    var g = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.label || 'Graph einer Zuordnung') + '" style="max-width:400px">';
    var xl = o.xlabStep || o.xstep, yl = o.ylabStep || o.ystep, i;
    for (i = 0; i <= o.xmax + 1e-9; i += o.xstep) g += '<line x1="' + X(i) + '" y1="' + Y(0) + '" x2="' + X(i) + '" y2="' + Y(o.ymax) + '" stroke="' + GRID + '"/>';
    for (i = 0; i <= o.ymax + 1e-9; i += o.ystep) g += '<line x1="' + X(0) + '" y1="' + Y(i) + '" x2="' + X(o.xmax) + '" y2="' + Y(i) + '" stroke="' + GRID + '"/>';
    for (i = xl; i <= o.xmax + 1e-9; i += xl) g += '<text x="' + X(i) + '" y="' + (Y(0) + 15) + '" font-size="11" text-anchor="middle" fill="#334">' + M.fmtNum(r2(i)) + '</text>';
    for (i = yl; i <= o.ymax + 1e-9; i += yl) g += '<text x="' + (X(0) - 5) + '" y="' + (Y(i) + 4) + '" font-size="11" text-anchor="end" fill="#334">' + M.fmtNum(r2(i)) + '</text>';
    g += '<text x="' + (X(0) - 5) + '" y="' + (Y(0) + 15) + '" font-size="11" text-anchor="end" fill="#334">0</text>';
    g += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + (X(o.xmax) + 8) + '" y2="' + Y(0) + '" stroke="#1c1830" stroke-width="1.6"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + (Y(o.ymax) - 8) + '" stroke="#1c1830" stroke-width="1.6"/>';
    g += '<text x="' + (W - R) + '" y="' + (H - 6) + '" font-size="12" font-weight="700" text-anchor="end" fill="#1c1830">' + (o.xlab || 'x') + '</text><text x="' + (L - 30) + '" y="' + (T - 12) + '" font-size="12" font-weight="700" fill="#1c1830">' + (o.ylab || 'y') + '</text>';
    (o.lines || []).forEach(function (Ln) {
      var col = Ln.color || LINE, b = Ln.b || 0, x2 = o.xmax; if (Ln.k * x2 + b > o.ymax) x2 = (o.ymax - b) / Ln.k;
      g += '<line x1="' + X(0) + '" y1="' + Y(b) + '" x2="' + X(x2) + '" y2="' + Y(Ln.k * x2 + b) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
      if (Ln.label) g += '<text x="' + (X(x2) - 4) + '" y="' + (Y(Ln.k * x2 + b) + 16) + '" font-size="13" font-weight="700" text-anchor="end" fill="' + col + '">' + Ln.label + '</text>';
    });
    (o.curves || []).forEach(function (C) {
      var col = C.color || LINE, x0 = Math.max(C.P / o.ymax, o.xmax / 400), d = '', N = 120;
      for (var s = 0; s <= N; s++) { var x = x0 + (o.xmax - x0) * Math.pow(s / N, 1.6); d += (s ? ' L' : 'M') + X(x).toFixed(1) + ' ' + Y(C.P / x).toFixed(1); }
      g += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
    });
    (o.points || []).forEach(function (p) {
      g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + (p[2] || ACC) + '" stroke="#fff" stroke-width="1.5"/>';
      if (p[3]) { var lft = X(p[0]) > W / 2; g += '<text x="' + (X(p[0]) + (lft ? -9 : 9)) + '" y="' + (Y(p[1]) + (lft ? -8 : 16)) + '" font-size="12" font-weight="700" text-anchor="' + (lft ? 'end' : 'start') + '" fill="' + (p[2] || ACC) + '">' + p[3] + '</text>'; }
    });
    return g + '</svg>';
  }
  function divisors(P, lo, hi) { var d = []; for (var i = lo; i <= hi; i++) if (P % i === 0) d.push(i); return d; }

  var CTX = [
    { x: 'Anzahl Arbeiter', y: 'Zeit (Tage)', Ps: [24, 36, 48, 60, 72], lo: 1, hi: 12, uy: 'Tage', meaning: function (P) { return 'Die Arbeit dauert für <b>einen</b> Arbeiter ' + P + ' Tage (' + P + ' „Arbeitertage“).'; } },
    { x: 'Anzahl Personen', y: 'Kosten pro Person (€)', Ps: [120, 180, 240, 360], lo: 2, hi: 30, uy: '€', money: true, meaning: function (P) { return 'Das sind die Gesamtkosten: ' + P + ' € werden auf alle verteilt.'; } },
    { x: 'Geschwindigkeit (km/h)', y: 'Fahrzeit (h)', Ps: [120, 240, 360], lo: 20, hi: 120, uy: 'h', step: 10, meaning: function (P) { return 'Das ist die Länge der Strecke: ' + P + ' km.'; } },
    { x: 'Anzahl Pumpen', y: 'Zeit (h)', Ps: [12, 24, 36, 48], lo: 1, hi: 8, uy: 'h', meaning: function (P) { return 'So viele Stunden bräuchte <b>eine</b> Pumpe allein: ' + P + ' h.'; } },
    { x: 'Breite (cm)', y: 'Länge (cm)', Ps: [24, 36, 48, 60], lo: 1, hi: 12, uy: 'cm', meaning: function (P) { return 'Das ist der Flächeninhalt der Rechtecke: ' + P + ' cm².'; } }];
  function pickX(c, P, n) {
    var d = divisors(P, c.lo, c.hi).filter(function (x) { return !c.step || x % c.step === 0; });
    if (d.length < n) return null;
    return M.shuffle(d).slice(0, n).sort(function (a, b) { return a - b; });
  }
  function yf(c, y) { return c.money ? M.fmtNum(r2(y), 2) : f(y); }

  var PROP = ['Anzahl gleicher Hefte → Gesamtpreis', 'Arbeitszeit → Lohn bei festem Stundenlohn', 'Anzahl Eierpackungen → Anzahl Eier', 'Fahrzeit bei gleicher Geschwindigkeit → Strecke'];
  var ANTI = ['Anzahl der Maler → Zeit für das Streichen eines Hauses', 'Anzahl der Personen → Anteil jeder Person an einer festen Busmiete', 'Geschwindigkeit → Fahrzeit für eine feste Strecke', 'Anzahl der Tiere → Tage, die ein Futtervorrat reicht', 'Anzahl der Kinder → Anzahl Gummibärchen pro Kind bei einer Tüte'];
  var NEITHER = ['Alter eines Kindes → Körpergröße', 'Gefahrene Kilometer → Taxipreis mit Grundgebühr', 'Uhrzeit → Temperatur', 'Anzahl der Spieler → Dauer eines Fußballspiels'];

  var gen = {
    luecke: function (lvl) {
      var c = M.pick(CTX), P = M.pick(c.Ps), xs = pickX(c, P, 4); if (!xs) return gen.luecke(lvl);
      var hide = M.rnd(1, 3);
      if (lvl <= 1) { var ok = xs.some(function (x, i) { return i !== hide && (xs[hide] % x === 0 || x % xs[hide] === 0); }); if (!ok) return gen.luecke(lvl); }
      var xm = xs[hide], ans = P / xm, k0 = hide === 0 ? 1 : 0, xk = xs[k0], yk = P / xk;
      if (Math.abs(ans - r2(ans)) > 1e-9) return gen.luecke(lvl);
      var tb = tab([[c.x].concat(xs.map(String)), [c.y].concat(xs.map(function (x, i) { return i === hide ? '<b style="color:#b91c1c">?</b>' : yf(c, P / x); }))]);
      return { skill: 'Fehlenden Wert ergänzen', q: 'Die Zuordnung <b>' + c.x + ' → ' + c.y + '</b> ist antiproportional. Ergänze den fehlenden Wert.' + tb,
        inputs: [{ kind: 'num', answer: r2(ans), tol: c.money ? 0.005 : 1e-9, label: 'Fehlender Wert', unit: c.uy }],
        hints: ['Bei einer antiproportionalen Zuordnung gilt: Zum Doppelten gehört die Hälfte, zum Dreifachen ein Drittel.', 'Das Produkt x · y ist immer gleich: ' + xk + ' · ' + yf(c, yk) + ' = ' + P + '.', 'Rechne ' + P + ' : ' + xm + '.'],
        solution: 'Produkt: ' + xk + ' · ' + yf(c, yk) + ' = ' + P + '. Fehlender Wert: ' + P + ' : ' + xm + ' = <b>' + yf(c, ans) + ' ' + c.uy + '</b>. Probe: ' + xm + ' · ' + yf(c, ans) + ' = ' + P + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null || Math.abs(x - ans) < 0.006) return null; if (Math.abs(x - yk * xm / xk) < 0.006) return 'Du hast proportional gerechnet (mehr x, mehr y). Hier ist es umgekehrt: Wird x größer, wird y kleiner. Nutze das Produkt x · y.'; return null; },
        verify: function () { return Math.abs(xm * ans - xk * yk) < 1e-9 || 'Produkt ungleich'; } };
    },
    produkt: function () {
      var c = M.pick(CTX), P = M.pick(c.Ps), xs = pickX(c, P, 3); if (!xs) return gen.produkt();
      return { skill: 'Produkt bestimmen und deuten', q: 'Die Zuordnung <b>' + c.x + ' → ' + c.y + '</b> ist antiproportional.' + tab([[c.x].concat(xs.map(String)), [c.y].concat(xs.map(function (x) { return yf(c, P / x); }))]) + 'Berechne das Produkt x · y. Es ist für alle Wertepaare gleich.',
        inputs: [{ kind: 'num', answer: P, label: 'x · y =' }],
        hints: ['Multipliziere die beiden Zahlen eines Wertepaares miteinander.', 'Zum Beispiel: ' + xs[0] + ' · ' + yf(c, P / xs[0]) + '.', 'Kontrolle mit einem zweiten Paar: ' + xs[1] + ' · ' + yf(c, P / xs[1]) + '.'],
        solution: xs.map(function (x) { return x + ' · ' + yf(c, P / x) + ' = ' + P; }).join('; ') + '. Das Produkt ist <b>' + P + '</b>. ' + c.meaning(P),
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - P / xs[0] / xs[0]) < 0.01 && x !== P) return 'Du hast geteilt. Bei antiproportionalen Zuordnungen ist das <b>Produkt</b> x · y gleich.'; return null; },
        verify: function () { return xs.every(function (x) { return Math.abs(x * (P / x) - P) < 1e-9; }) || 'falsch'; } };
    },
    pruefen: function () {
      var kind = M.rnd(0, 2), xs = M.shuffle([1, 2, 3, 4, 6]).slice(0, 4).sort(function (a, b) { return a - b; }), ys, c;
      if (kind === 0) { var k = M.pick([3, 4, 5, 6]); ys = xs.map(function (x) { return k * x; }); }
      else if (kind === 1) { var P = M.pick([12, 24, 36, 48]); ys = xs.map(function (x) { return P / x; }); }
      else { var s = M.pick([14, 16, 20]); ys = xs.map(function (x) { return s - 2 * x; }); }
      var qs = ys.map(function (y, i) { return r2(y / xs[i]); }), qtxt = ys.map(function (y, i) { var q = y / xs[i]; return f(y) + ' : ' + xs[i] + (Math.abs(q - r2(q)) < 1e-9 ? ' = ' : ' ≈ ') + f(q); }).join('; '), ps = ys.map(function (y, i) { return r2(y * xs[i]); });
      var opts = ['proportional', 'antiproportional', 'weder proportional noch antiproportional'];
      return { skill: 'Zuordnungsart bestimmen', q: 'Welche Art von Zuordnung zeigt die Tabelle? Prüfe Quotienten und Produkte.' + tab([['x'].concat(xs.map(String)), ['y'].concat(ys.map(f))]),
        inputs: [{ kind: 'mc', label: 'Die Zuordnung ist', options: opts, answer: kind }],
        hints: ['Berechne für jedes Paar den Quotienten y : x. Sind alle gleich, ist die Zuordnung proportional.', 'Berechne für jedes Paar das Produkt x · y. Sind alle gleich, ist sie antiproportional.', 'Quotienten: ' + qtxt + '. Produkte: ' + ps.map(f).join(', ') + '.'],
        solution: 'Quotienten y : x: ' + qtxt + '. Produkte x · y: ' + ps.map(f).join(', ') + '. ' + (kind === 0 ? 'Die Quotienten sind gleich. Die Zuordnung ist <b>proportional</b>.' : kind === 1 ? 'Die Produkte sind gleich. Die Zuordnung ist <b>antiproportional</b>.' : 'Weder die Quotienten noch die Produkte sind alle gleich. Die Zuordnung ist <b>weder proportional noch antiproportional</b>, obwohl y kleiner wird.'),
        verify: function () { var qe = qs.every(function (q) { return Math.abs(q - qs[0]) < 1e-9; }), pe = ps.every(function (p) { return Math.abs(p - ps[0]) < 1e-9; }); return (kind === 0 ? qe && !pe : kind === 1 ? pe && !qe : !pe && !qe) || 'Art falsch'; } };
    },
    pumpen: function (lvl) {
      var ctx = M.pick([['Pumpen', 'Pumpe', 'pumpen ein Schwimmbecken in ', ' leer', 'h', 'Stunden'], ['Bagger', 'Bagger', 'heben eine Baugrube in ', ' aus', 'Tage', 'Tagen'], ['Erntehelfer', 'Erntehelfer', 'pflücken ein Erdbeerfeld in ', ' ab', 'h', 'Stunden']]);
      var n = M.rnd(2, 6), t = M.rnd(2, 9), P = n * t, cand = divisors(P, 2, 12).filter(function (m) { return m !== n; }); if (!cand.length) return gen.pumpen(lvl);
      var m = M.pick(cand), ans = P / m;
      ctx = [ctx[0], ctx[1], null, ctx[4], ctx[5], ctx[2], ctx[3]];
      return { skill: 'Antiproportionaler Dreisatz', q: n + ' ' + ctx[0] + ' ' + ctx[5] + t + ' ' + ctx[4] + ctx[6] + '. Alle arbeiten gleich schnell.<br>a) Wie lange bräuchte 1 ' + ctx[1] + ' allein?<br>b) Wie lange brauchen ' + m + ' ' + ctx[0] + '?',
        inputs: [{ kind: 'num', answer: P, label: 'a) 1 ' + ctx[1], unit: ctx[3] }, { kind: 'num', answer: ans, label: 'b) ' + m + ' ' + ctx[0], unit: ctx[3] }],
        hints: ['Mehr ' + ctx[0] + ' sind schneller fertig. Die Zuordnung ist antiproportional.', '1 ' + ctx[1] + ' allein braucht ' + n + '-mal so lange: ' + t + ' · ' + n + ' = ' + P + ' ' + ctx[3] + '.', m + ' ' + ctx[0] + ' brauchen nur den ' + m + '. Teil: ' + P + ' : ' + m + '.'],
        solution: n + ' ' + ctx[0] + ' → ' + t + ' ' + ctx[3] + '<br>1 ' + ctx[1] + ' → ' + t + ' · ' + n + ' = ' + P + ' ' + ctx[3] + '<br>' + m + ' ' + ctx[0] + ' → ' + P + ' : ' + m + ' = <b>' + f(ans) + ' ' + ctx[3] + '</b>',
        mistakes: function (v) { var x = M.parseNum(v[1]); if (x !== null && Math.abs(x - ans) > 1e-6 && Math.abs(x - t * m / n) < 0.01) return 'Du hast wie beim proportionalen Dreisatz gerechnet. Aber mehr ' + ctx[0] + ' brauchen <b>weniger</b> Zeit. Beim Schritt auf 1 wird hier multipliziert, danach geteilt.'; var a = M.parseNum(v[0]); if (a !== null && Math.abs(a - t / n) < 0.01 && a !== P) return 'Ein einzelner ' + ctx[1] + ' braucht <b>länger</b> als alle zusammen, nicht kürzer. Rechne ' + t + ' · ' + n + '.'; return null; },
        verify: function () { return Math.abs(ans * m - t * n) < 1e-9 || 'falsch'; } };
    },
    vorrat: function () {
      var a = M.pick([4, 6, 8, 10, 12]), d = M.pick([6, 9, 10, 12, 15, 18]), P = a * d, cand = divisors(P, 2, 24).filter(function (b) { return b !== a && b >= 3; }); if (!cand.length) return gen.vorrat();
      var b = M.pick(cand), ans = P / b, tier = M.pick([['Kaninchen', 'Kaninchen'], ['Pferde', 'Pferd'], ['Ziegen', 'Ziege'], ['Hühner', 'Huhn']]);
      return { skill: 'Vorrat reicht wie lange?', q: 'Auf einem Hof reicht ein Futtervorrat für ' + a + ' ' + tier[0] + ' genau ' + d + ' Tage. Jetzt sind es ' + b + ' ' + tier[0] + '. Wie viele Tage reicht der Vorrat? (Jedes Tier frisst gleich viel.)',
        inputs: [{ kind: 'num', answer: ans, label: 'Tage' }],
        hints: ['Mehr Tiere fressen den Vorrat schneller auf. Die Zuordnung ist antiproportional.', 'Für 1 ' + tier[1] + ' würde der Vorrat ' + d + ' · ' + a + ' = ' + P + ' Tage reichen.', 'Für ' + b + ' ' + tier[0] + ': ' + P + ' : ' + b + '.'],
        solution: a + ' Tiere → ' + d + ' Tage<br>1 Tier → ' + d + ' · ' + a + ' = ' + P + ' Tage<br>' + b + ' Tiere → ' + P + ' : ' + b + ' = <b>' + f(ans) + ' Tage</b>',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - ans) > 1e-6 && Math.abs(x - d * b / a) < 0.01) return 'Das wäre proportional gerechnet. Mehr Tiere bedeuten aber <b>weniger</b> Tage.'; return null; },
        verify: function () { return Math.abs(ans * b - a * d) < 1e-9 || 'falsch'; } };
    },
    graphwahl: function () {
      var order = M.shuffle(['anti', 'prop', 'fall']);
      function mini(t, ox) {
        var s = '<g transform="translate(' + ox + ',10)"><rect x="0" y="0" width="100" height="100" fill="#fff" stroke="' + GRID + '"/>';
        for (var i = 20; i < 100; i += 20) s += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="100" stroke="' + GRID + '"/><line x1="0" y1="' + i + '" x2="100" y2="' + i + '" stroke="' + GRID + '"/>';
        s += '<line x1="0" y1="100" x2="104" y2="100" stroke="#1c1830" stroke-width="1.5"/><line x1="0" y1="100" x2="0" y2="-4" stroke="#1c1830" stroke-width="1.5"/>';
        var d = '';
        if (t === 'prop') d = 'M0 100 L95 15';
        if (t === 'fall') d = 'M0 10 L90 100';
        if (t === 'anti') { d = 'M10 ' + (100 - 900 / 10).toFixed(1); for (var x = 12; x <= 96; x += 3) d += ' L' + x + ' ' + (100 - 900 / x).toFixed(1); }
        return s + '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/></g>';
      }
      var names = ['A', 'B', 'C'], svg = '<svg class="viz" viewBox="0 0 360 140" role="img" aria-label="Drei Graphen A, B und C" style="max-width:420px">';
      order.forEach(function (t, i) { svg += mini(t, 12 + i * 120) + '<text x="' + (62 + i * 120) + '" y="134" font-size="14" font-weight="700" text-anchor="middle" fill="#1c1830">' + names[i] + '</text>'; });
      svg += '</svg>';
      var idx = order.indexOf('anti'), why = { prop: 'ist eine Ursprungsgerade, also proportional', fall: 'ist eine fallende Gerade, die die x-Achse erreicht. Dort wäre x · y = 0, das Produkt ist also nicht gleich' };
      return { skill: 'Hyperbel erkennen', level: 1, q: 'Welcher Graph gehört zu einer <b>antiproportionalen</b> Zuordnung?' + svg,
        inputs: [{ kind: 'mc', label: 'Wähle', options: ['Graph A', 'Graph B', 'Graph C'], answer: idx }],
        hints: ['Bei einer antiproportionalen Zuordnung wird y kleiner, wenn x größer wird.', 'Doppeltes x, halbes y: Der Graph fällt erst steil und dann immer flacher.', 'Der Graph ist keine Gerade, sondern eine Kurve. Sie heißt Hyperbel und berührt die Achsen nie.'],
        solution: 'Graph ' + names[idx] + ' ist eine <b>Hyperbel</b>: Sie fällt erst steil, dann immer flacher und erreicht die Achsen nicht. ' + order.map(function (t, i) { return t === 'anti' ? '' : 'Graph ' + names[i] + ' ' + why[t] + '.'; }).join(' ') };
    },
    unterscheiden: function () {
      var kind = M.rnd(0, 2), s = M.pick([PROP, ANTI, NEITHER][kind]);
      var opts = ['proportional', 'antiproportional', 'weder noch'];
      return { skill: 'Situationen unterscheiden', level: 1, q: 'Welche Art von Zuordnung liegt vor?<br><b>' + s + '</b>',
        inputs: [{ kind: 'mc', label: 'Die Zuordnung ist', options: opts, answer: kind }],
        hints: ['Stell dir vor, die erste Größe verdoppelt sich.', 'Verdoppelt sich die zweite Größe auch, ist es proportional. Halbiert sie sich, ist es antiproportional.', 'Passiert keins von beiden genau, ist es weder noch. Ein Beispiel ist eine Grundgebühr.'],
        solution: kind === 0 ? 'Doppelt so viel ergibt das Doppelte: <b>proportional</b>.' : kind === 1 ? 'Doppelt so viel ergibt die Hälfte: <b>antiproportional</b>.' : 'Beim Verdoppeln verdoppelt oder halbiert sich die zweite Größe nicht genau: <b>weder noch</b>.' };
    },
    fahrzeit: function () {
      var v1 = M.pick([40, 60, 80, 90, 100, 120]), t1 = M.pick([1, 1.5, 2, 3]), D = v1 * t1;
      var cand = [40, 45, 50, 60, 75, 80, 90, 100, 120].filter(function (v) { return v !== v1 && (D * 60 / v) % 1 === 0 && v / v1 <= 2 && v1 / v <= 2; }); if (!cand.length) return gen.fahrzeit();
      var v2 = M.pick(cand), ans = D * 60 / v2;
      return { skill: 'Fahrzeit bei anderer Geschwindigkeit', level: 3, q: 'Familie Kaya fährt mit durchschnittlich ' + v1 + ' km/h und braucht für die Strecke ' + f(t1) + ' Stunden. Wie viele <b>Minuten</b> braucht sie für dieselbe Strecke mit durchschnittlich ' + v2 + ' km/h?',
        inputs: [{ kind: 'num', answer: ans, label: 'Fahrzeit', unit: 'min' }],
        hints: ['Schneller fahren heißt kürzere Fahrzeit. Die Zuordnung ist antiproportional.', 'Rechne zuerst in Minuten: ' + f(t1) + ' h = ' + (t1 * 60) + ' min. Das Produkt ist die Strecke: ' + v1 + ' km/h · ' + f(t1) + ' h = ' + D + ' km.', 'Fahrzeit = ' + M.fmtNum(v1 * t1 * 60) + ' : ' + v2 + ' Minuten, denn ' + v1 + ' · ' + (t1 * 60) + ' = ' + M.fmtNum(v1 * t1 * 60) + '.'],
        solution: v1 + ' km/h → ' + (t1 * 60) + ' min<br>1 km/h → ' + (t1 * 60) + ' · ' + v1 + ' = ' + M.fmtNum(t1 * 60 * v1) + ' min<br>' + v2 + ' km/h → ' + M.fmtNum(t1 * 60 * v1) + ' : ' + v2 + ' = <b>' + ans + ' min</b>' + (ans >= 60 ? ' (' + Math.floor(ans / 60) + ' h' + (ans % 60 ? ' ' + (ans % 60) + ' min' : '') + ')' : '') + '. Kontrolle: Die Strecke ist ' + v1 + ' · ' + f(t1) + ' = ' + D + ' km lang. Mit ' + v2 + ' km/h schafft man in ' + ans + ' min genau ' + v2 + ' · ' + ans + ' : 60 = ' + D + ' km.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null || Math.abs(x - ans) < 1e-6) return null; if (Math.abs(x - D / v2) < 0.01) return 'Das Ergebnis ist in Stunden. Gefragt sind Minuten: mal 60.'; if (Math.abs(x - t1 * 60 * v2 / v1) < 0.5) return 'Das wäre proportional gerechnet. Bei höherer Geschwindigkeit wird die Fahrzeit kürzer.'; return null; },
        verify: function () { return Math.abs(v2 * ans / 60 - v1 * t1) < 1e-9 || 'Strecke ungleich'; } };
    },
    maler: function () {
      for (var tr = 0; tr < 200; tr++) {
        var a = M.rnd(2, 6), d = M.rnd(6, 15), t = M.rnd(1, d - 2), e = M.rnd(1, 4), rest = a * (d - t) / (a + e);
        if (rest % 1 === 0 && rest >= 2) break;
      }
      var total = t + rest;
      return { skill: 'Mehrschrittige Aufgabe', level: 3, q: a + ' Maler würden für das Streichen einer Schule ' + d + ' Tage brauchen. Nach ' + t + ' Tag' + (t > 1 ? 'en' : '') + ' kommen ' + e + ' weitere Maler dazu. Alle arbeiten gleich schnell.<br>a) Wie viele Tage brauchen alle ' + (a + e) + ' Maler noch für den Rest?<br>b) Wie viele Tage dauert die Arbeit insgesamt?',
        inputs: [{ kind: 'num', answer: rest, label: 'a) noch', unit: 'Tage' }, { kind: 'num', answer: total, label: 'b) insgesamt', unit: 'Tage' }],
        hints: ['Nach ' + t + ' Tagen bleibt Arbeit übrig, für die ' + a + ' Maler noch ' + (d - t) + ' Tage bräuchten.', '1 Maler bräuchte für den Rest ' + (d - t) + ' · ' + a + ' = ' + (a * (d - t)) + ' Tage.', (a + e) + ' Maler brauchen ' + (a * (d - t)) + ' : ' + (a + e) + ' Tage. Addiere dann die ' + t + ' Tage vom Anfang.'],
        solution: 'Rest für ' + a + ' Maler: ' + d + ' − ' + t + ' = ' + (d - t) + ' Tage. Für 1 Maler: ' + (d - t) + ' · ' + a + ' = ' + (a * (d - t)) + ' Tage. Für ' + (a + e) + ' Maler: ' + (a * (d - t)) + ' : ' + (a + e) + ' = <b>' + rest + ' Tage</b>. Insgesamt: ' + t + ' + ' + rest + ' = <b>' + total + ' Tage</b>.',
        verify: function () { return Math.abs(a * t + (a + e) * rest - a * d) < 1e-9 || 'Arbeit stimmt nicht'; } };
    }
  };

  var expl = plot({ xmax: 12, ymax: 12, xstep: 1, ystep: 1, ylabStep: 2, xlabStep: 2, xlab: 'Anzahl Pumpen', ylab: 'Zeit (h)', curves: [{ P: 12 }], points: [[1, 12], [2, 6], [3, 4], [4, 3], [6, 2], [12, 1]], label: 'Hyperbel für 12 Pumpenstunden' });

  return {
    id: '015', title: 'Antiproportionale Zuordnungen', bereich: 'Zuordnungen', minutes: '45 bis 60',
    vorkenntnisse: 'Proportionale Zuordnungen und Dreisatz',
    lead: 'Je mehr Helfer, desto schneller ist die Arbeit erledigt. Du lernst Zuordnungen kennen, bei denen zum Doppelten die Hälfte gehört, und unterscheidest sie sicher von proportionalen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/0NgjjrT51yI', title: 'Proportionale Zuordnung TABELLE ergänzen', ch: 'MathemaTrick' }, html: '<p>Die Klasse 7a mietet für einen Ausflug einen Bus. Der Bus kostet <b>360 €</b>, egal wie viele mitfahren. Die Kosten werden gerecht verteilt.</p><p class="note">Was zahlt jede Person, wenn 20 mitfahren? Und wenn 30 mitfahren? Wird es teurer oder billiger, wenn mehr Leute mitkommen?</p><p>Hier gehört zur doppelten Personenzahl der halbe Preis. So eine Zuordnung heißt <b>antiproportional</b>.</p>' },
    ziele: ['Ich erkenne antiproportionale Zuordnungen: Zum Doppelten gehört die Hälfte.', 'Ich prüfe mit der Produktgleichheit, ob eine Tabelle antiproportional ist.', 'Ich erkenne den Graphen einer antiproportionalen Zuordnung als Hyperbel.', 'Ich löse Aufgaben mit dem antiproportionalen Dreisatz.', 'Ich unterscheide proportionale, antiproportionale und andere Zuordnungen.'],
    fachwoerter: [['Antiproportionale Zuordnung', 'Zum Doppelten (Dreifachen) der Ausgangsgröße gehört die Hälfte (ein Drittel) der zugeordneten Größe. Man sagt auch: umgekehrt proportional.'], ['Produktgleichheit', 'Bei einer antiproportionalen Zuordnung ist x · y für alle Wertepaare gleich.'], ['Hyperbel', 'Der Graph einer antiproportionalen Zuordnung. Eine Kurve, die immer flacher wird und die Achsen nicht berührt.'], ['Antiproportionaler Dreisatz', 'Erst auf 1 schließen (malnehmen), dann auf die gesuchte Größe (teilen).']],
    diagnose: [
      { q: '3 kg Äpfel kosten 6 €. Was kosten 5 kg? (proportional)', options: ['10 €', '8 €', '3,60 €', 'Weiß ich noch nicht'], answer: 0, why: '1 kg kostet 2 €, also kosten 5 kg 10 €.', review: 'Proportionaler Dreisatz (Modul 014)' },
      { q: 'Woran erkennst du eine proportionale Zuordnung in einer Tabelle?', options: ['Alle Quotienten y : x sind gleich.', 'Alle Summen x + y sind gleich.', 'Die y-Werte werden kleiner.', 'Weiß ich noch nicht'], answer: 0, why: 'Quotientengleichheit ist das Kennzeichen proportionaler Zuordnungen.', review: 'Proportionale Zuordnungen (Modul 013)' },
      { q: 'Was ergibt 360 : 24?', options: ['15', '16', '14', 'Weiß ich noch nicht'], answer: 0, why: '24 · 15 = 360.', review: 'Schriftlich oder halbschriftlich dividieren' },
      { q: 'Was ist die Hälfte von einem Drittel?', options: ['ein Sechstel', 'zwei Drittel', 'ein Fünftel', 'Weiß ich noch nicht'], answer: 0, why: '1/2 · 1/3 = 1/6.', review: 'Bruchteile' }],
    erklaerung:
      '<h3>1. Zum Doppelten gehört die Hälfte</h3><p>Ein Schwimmbecken wird leer gepumpt. 1 Pumpe braucht 12 Stunden. 2 Pumpen schaffen es in der Hälfte der Zeit, 3 Pumpen in einem Drittel.</p>' +
      tab([['Anzahl Pumpen', '1', '2', '3', '4', '6', '12'], ['Zeit (h)', '12', '6', '4', '3', '2', '1']]) +
      '<div class="merk"><b>Merke:</b> Eine Zuordnung heißt <b>antiproportional</b>, wenn zum Doppelten, Dreifachen von x die Hälfte, ein Drittel von y gehört. Es gilt die <b>Produktgleichheit</b>: x · y ist für alle Wertepaare gleich.</div>' +
      '<p>Hier: 1 · 12 = 2 · 6 = 3 · 4 = 4 · 3 = 12. Das Produkt 12 bedeutet: Die Arbeit dauert 12 „Pumpenstunden“.</p>' +
      '<h3>2. Der Graph ist eine Hyperbel</h3>' + expl +
      '<p>Die Punkte liegen auf einer Kurve, die erst steil und dann immer flacher fällt. Sie heißt <b>Hyperbel</b>. Sie berührt die Achsen nie, denn x · y = 12 kann nie 0 sein.</p>' +
      '<h3>3. Der antiproportionale Dreisatz</h3><p>4 Pumpen brauchen 3 h. Wie lange brauchen 6 Pumpen?</p><ol class="steps"><li>4 Pumpen → 3 h</li><li>1 Pumpe → 3 h · 4 = 12 h (eine Pumpe braucht <b>länger</b>)</li><li>6 Pumpen → 12 h : 6 = 2 h</li></ol>' +
      '<div class="merk"><b>Merke:</b> Beim antiproportionalen Dreisatz machst du rechts das <b>Gegenteil</b> von links: Teilst du links, multiplizierst du rechts, und umgekehrt.</div>' +
      '<p class="note"><b>Vorsicht:</b> Nicht jede Zuordnung „je mehr, desto weniger“ ist antiproportional. Prüfe immer mit dem Produkt. Bei 20 − 2x zum Beispiel wird y kleiner, aber die Produkte sind verschieden.</p>',
    entdecken: {
      html: '<p>Alle Rechtecke sollen denselben Flächeninhalt haben. Verändere die Breite. Beobachte die Länge, das Produkt und den Punkt auf dem Graphen.</p><div class="ctl"><label>Flächeninhalt <select id="e_A"><option value="12">12 cm²</option><option value="24" selected>24 cm²</option><option value="36">36 cm²</option></select></label><label>Breite: <b id="v_b"></b> <input type="range" id="r_b" min="1" max="12" step="1" value="2"></label></div><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start"><div id="e_r" style="flex:0 0 190px;width:190px"></div><div id="e_g" style="flex:2 1 260px"></div></div><p class="big-math" id="e_t"></p><p class="note">Was passiert mit der Länge, wenn du die Breite verdoppelst? Was bleibt immer gleich?</p>',
      init: function (root, done) {
        var n = 0, hist = [];
        function draw() {
          var A = +root.querySelector('#e_A').value, b = +root.querySelector('#r_b').value, l = A / b, s = Math.min(10, 200 / A);
          root.querySelector('#v_b').textContent = b + ' cm';
          root.querySelector('#e_r').innerHTML = '<svg viewBox="0 0 190 232" width="190" height="232" role="img" aria-label="Rechteck"><rect x="56" y="' + (213 - l * s) + '" width="' + (b * s) + '" height="' + (l * s) + '" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="2.5"/><text x="' + (56 + b * s / 2) + '" y="229" font-size="12" text-anchor="middle" font-weight="700" fill="' + ACC + '">' + b + ' cm</text><text x="50" y="' + (213 - l * s / 2 + 4) + '" font-size="12" text-anchor="end" font-weight="700" fill="' + HI + '">' + f(l) + ' cm</text></svg>';
          root.querySelector('#e_g').innerHTML = plot({ xmax: 12, ymax: 36, xstep: 1, ystep: 3, ylabStep: 6, xlabStep: 2, xlab: 'Breite (cm)', ylab: 'Länge (cm)', curves: [{ P: A }], points: [[b, l, ACC]] });
          root.querySelector('#e_t').innerHTML = b + ' cm · ' + f(l) + ' cm = ' + A + ' cm²';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Doppelte Breite, halbe Länge. Das Produkt Breite · Länge bleibt immer gleich, und die Punkte liegen auf einer Hyperbel.'); }
        root.querySelector('#e_A').addEventListener('change', ch); root.querySelector('#r_b').addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Busfahrt', q: 'Ein Bus kostet 360 €. Bei 24 Mitfahrenden zahlt jede Person 15 €. Wie viel zahlt jede Person, wenn nur 18 mitfahren?',
      steps: ['Prüfen: Fahren doppelt so viele mit, zahlt jeder die Hälfte. Die Zuordnung ist antiproportional.', 'Gegeben: 24 Personen → 15 € pro Person.', 'Auf 1 schließen: 1 Person → 15 € · 24 = 360 € (eine Person allein zahlt alles).', '18 Personen → 360 € : 18 = 20 € pro Person.', 'Kontrolle mit dem Produkt: 18 · 20 € = 360 € = 24 · 15 €. Stimmt! Weniger Personen zahlen jeweils mehr.'] },
    tasks: { gen: gen,
      plan: { G: ['unterscheiden:1', 'luecke:1', 'graphwahl:1', 'vorrat:2'], S: ['luecke:1', 'produkt:2', 'pruefen:2', 'graphwahl:1', 'pumpen:2'], E: ['luecke:2', 'pruefen:2', 'unterscheiden:2', 'pumpen:2', 'vorrat:2', 'fahrzeit:3'] },
      extra: 'maler', test: ['unterscheiden:1', 'luecke:2', 'produkt:2', 'pruefen:2', 'graphwahl:1', 'pumpen:2'] },
    lerncheck: ['Ich erkenne, ob zum Doppelten die Hälfte gehört.', 'Ich prüfe eine Tabelle mit den Produkten x · y.', 'Ich rechne mit dem antiproportionalen Dreisatz.', 'Ich unterscheide proportional, antiproportional und weder noch.']
  };
})();
