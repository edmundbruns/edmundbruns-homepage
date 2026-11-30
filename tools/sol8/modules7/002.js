/* Modul 002 (Klasse 7) · Rationale Zahlen vergleichen und ordnen */
var MODULE = (function () {
  var F = M.F, fh = M.fhtml, fn = M.fmtNum;
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#1d4ed8', SEC = '#0f766e', TXT = '#1c1830';
  function r6(x) { return Math.round(x * 1e6) / 1e6; }
  function frac(n, d) { return fh(F(n, d), true); }
  /* Zahlengerade: o = {min, max, step, labelEvery, pts: [{v, label, col}], seg: {from, to, label}} */
  function numline(o) {
    var W = 360, L = 24, R = W - 28, min = o.min, max = o.max, st = o.step, le = o.labelEvery;
    var n = Math.round((max - min) / st);
    function X(v) { return L + (v - min) / (max - min) * (R - L); }
    var pts = (o.pts || []).slice().sort(function (a, b) { return a.v - b.v; });
    var hasLab = pts.some(function (p) { return p.label; }), lastX = -999, lastLev = 1, two = false;
    pts.forEach(function (p) { if (!p.label) return; var x = X(p.v), w = 8 + 7 * String(p.label).replace(/<[^>]+>/g, '').length; p.lev = (x - lastX < Math.max(w, 30) && lastLev === 0) ? 1 : 0; if (p.lev) two = true; lastX = x; lastLev = p.lev; });
    var y = hasLab ? (two ? 54 : 38) : 20, H = y + 34 + (o.seg ? 34 : 0);
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.aria || 'Zahlengerade') + '" style="max-width:' + (o.maxw || 480) + 'px">';
    s += '<line x1="' + (L - 14) + '" y1="' + y + '" x2="' + (R + 12) + '" y2="' + y + '" stroke="' + LINE + '" stroke-width="2"/>';
    s += '<path d="M' + (R + 20) + ' ' + y + ' l-10 -5 v10 z" fill="' + LINE + '"/>';
    for (var i = 0; i <= n; i++) {
      var v = r6(min + i * st), isL = Math.abs(v / le - Math.round(v / le)) < 1e-7, x = X(v);
      s += '<line x1="' + x + '" y1="' + (y - (isL ? 7 : 4)) + '" x2="' + x + '" y2="' + (y + (isL ? 7 : 4)) + '" stroke="' + LINE + '" stroke-width="' + (v === 0 ? 2.6 : 1.3) + '"/>';
      if (isL) s += '<text x="' + x + '" y="' + (y + 23) + '" font-size="12" text-anchor="middle" font-weight="' + (v === 0 ? 700 : 400) + '" fill="' + TXT + '">' + fn(v) + '</text>';
    }
    if (o.seg) {
      var a = X(o.seg.from), b = X(o.seg.to), ys = y + 42;
      s += '<line x1="' + a + '" y1="' + ys + '" x2="' + b + '" y2="' + ys + '" stroke="' + ACC + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line x1="' + a + '" y1="' + (ys - 7) + '" x2="' + a + '" y2="' + (ys + 7) + '" stroke="' + ACC + '" stroke-width="2"/><line x1="' + b + '" y1="' + (ys - 7) + '" x2="' + b + '" y2="' + (ys + 7) + '" stroke="' + ACC + '" stroke-width="2"/>';
      if (o.seg.label) s += '<text x="' + ((a + b) / 2) + '" y="' + (ys + 21) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#b45309">' + o.seg.label + '</text>';
    }
    pts.forEach(function (p) {
      var x = X(p.v), col = p.col || HI;
      s += '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + col + '" stroke="#fff" stroke-width="1.5"/>';
      if (p.label) s += '<text x="' + x + '" y="' + (y - 13 - p.lev * 17) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + col + '">' + p.label + '</text>';
    });
    return s + '</svg>';
  }
  function cmpIdx(a, b) { var x = Math.round(a * 1e6), y = Math.round(b * 1e6); return x < y ? 0 : x > y ? 1 : 2; }
  var SIGNS = ['&lt;', '&gt;', '='], SIGNT = ['<', '>', '='];
  function signInput(a, b) { return { kind: 'mc', label: 'Setze das richtige Zeichen ein', options: SIGNS.slice(), answer: cmpIdx(a, b) }; }
  function box(aH, bH) { return '<span class="big-math">' + aH + ' &nbsp;□&nbsp; ' + bH + '</span>'; }
  function betragMistake(a, b) {
    var ans = cmpIdx(a, b), wrong = cmpIdx(Math.abs(a), Math.abs(b));
    return function (v) { if (wrong !== ans && +v[0] === wrong) return 'Du hast die Beträge verglichen. Bei negativen Zahlen gilt aber: Je weiter links auf der Zahlengeraden, desto kleiner. Die Zahl mit dem größeren Betrag ist dann die kleinere.'; return null; };
  }
  function ordered(arr) { return arr.slice().sort(function (x, y) { return x - y; }); }
  var ORTE = ['Bergdorf', 'Seestadt', 'Waldheim', 'Talhausen', 'Moorfeld', 'Heidekamp'];
  var gen = {
    zeichen_int: function () {
      var a, b; do { a = M.nz(-15, 15); b = M.nz(-15, 15); } while (a === b || (a > 0 && b > 0) || (Math.abs(a) === Math.abs(b)) || (Math.random() < 0.5 && !(a < 0 && b < 0)));
      var ans = cmpIdx(a, b), lo = Math.min(a, b);
      var lim = Math.max(Math.abs(a), Math.abs(b)) > 10 ? 16 : 10, st = lim > 10 ? 2 : 1;
      return { skill: 'Ganze Zahlen vergleichen', level: 1, q: 'Setze &lt; oder &gt; ein. ' + box(fn(a), fn(b)), inputs: [signInput(a, b)],
        hints: ['Denke an die Zahlengerade: Die Zahl, die weiter links liegt, ist kleiner.', a < 0 && b < 0 ? 'Beide Zahlen sind negativ. Die Zahl mit dem größeren Betrag liegt weiter links.' : 'Jede negative Zahl ist kleiner als jede positive Zahl.', fn(lo) + ' liegt weiter links.'],
        solution: fn(lo) + ' liegt auf der Zahlengeraden weiter links. Also ' + fn(a) + ' ' + SIGNS[ans] + ' ' + fn(b) + '.' + numline({ min: -lim, max: lim, step: st, labelEvery: lim > 10 ? 4 : 2, pts: [{ v: a, label: fn(a) }, { v: b, label: fn(b), col: SEC }] }),
        mistakes: betragMistake(a, b) };
    },
    zeichen_dez: function () {
      var a, b, aH, bH, why;
      if (Math.random() < 0.5) {
        var k = M.rnd(1, 6);
        var C = M.pick([
          [-(k + 0.5), -(k + 0.05)], [-(k + 0.3), -(k + 0.29)], [-(k + 0.7), -(k + 0.75)], [-(k + 0.4), -(k + 0.4)], [-(k + 0.08), -(k + 0.8)], [-(k + 0.6), k - 0.6]]);
        a = r6(C[0]); b = r6(C[1]); if (Math.random() < 0.5) { var t = a; a = b; b = t; }
        aH = fn(a); bH = fn(b);
        why = 'Hänge Nullen an, damit beide Zahlen gleich viele Nachkommastellen haben: ' + fn(a, 2) + ' und ' + fn(b, 2) + '.';
      } else {
        var fr = M.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 2], [5, 4]]), val = -fr[0] / fr[1];
        a = val; b = r6(val + M.pick([0, 0, -0.05, 0.05, -0.1, 0.1, 0.15]));
        aH = fh(F(-fr[0], fr[1])); bH = fn(b);
        if (Math.random() < 0.5) { var u = a; a = b; b = u; var uh = aH; aH = bH; bH = uh; }
        why = 'Wandle den Bruch in eine Dezimalzahl um: −' + frac(fr[0], fr[1]) + ' = ' + fn(val, 2) + '.';
      }
      var ans = cmpIdx(a, b);
      return { skill: 'Dezimalzahlen und Brüche vergleichen', level: 2, q: 'Setze &lt;, &gt; oder = ein. ' + box(aH, bH), inputs: [signInput(a, b)],
        hints: [why, a < 0 && b < 0 ? 'Vergleiche zuerst die Beträge. Bei negativen Zahlen ist die Zahl mit dem <b>größeren</b> Betrag die <b>kleinere</b> Zahl.' : 'Eine negative Zahl ist immer kleiner als eine positive Zahl.', ans === 2 ? 'Beide Zahlen haben denselben Wert.' : 'Die kleinere Zahl ist ' + fn(Math.min(a, b)) + '.'],
        solution: why + ' ' + (ans === 2 ? 'Beide Zahlen haben den Wert ' + fn(a) + '. Also ' + aH + ' = ' + bH + '.' : (ans === 0 ? aH : bH) + ' liegt weiter links auf der Zahlengeraden. Also ' + aH + ' ' + SIGNS[ans] + ' ' + bH + '.'),
        mistakes: betragMistake(a, b) };
    },
    ordnen: function (lvl) {
      var vals, opts, right;
      for (var t = 0; t < 200; t++) {
        vals = [];
        while (vals.length < 5) {
          var v = lvl <= 1 ? M.rnd(-12, 9) : (Math.random() < 0.5 ? r6(M.rnd(-60, 40) / 10) : M.rnd(-12, 8) / 2);
          if (vals.some(function (w) { return Math.abs(Math.abs(w) - Math.abs(v)) < 1e-9; })) continue; vals.push(v);
        }
        var negs = vals.filter(function (x) { return x < 0; });
        if (negs.length < 3) continue;
        var asc = ordered(vals), byAbs = vals.slice().sort(function (x, y) { return Math.abs(x) - Math.abs(y); }), desc = asc.slice().reverse();
        var sw = asc.slice(), tmp = sw[0]; sw[0] = sw[1]; sw[1] = tmp;
        var strs = [asc, byAbs, desc, sw].map(function (l) { return l.map(function (x) { return fn(x); }).join(' &lt; '); });
        if (new Set(strs).size < 4) continue;
        right = strs[0]; opts = M.shuffle(strs); break;
      }
      var asc2 = ordered(vals);
      return { skill: 'Zahlen ordnen', q: 'Ordne die Zahlen von klein nach groß. <span class="big-math">' + M.shuffle(vals).map(function (x) { return fn(x); }).join(' ; ') + '</span>', inputs: [{ kind: 'mc', label: 'Welche Reihenfolge ist richtig?', options: opts, answer: opts.indexOf(right) }],
        hints: ['Beginne mit den negativen Zahlen. Die mit dem größten Betrag ist die kleinste Zahl.', 'Die kleinste Zahl ist ' + fn(asc2[0]) + '.', 'Danach folgen die übrigen negativen Zahlen, dann die 0 (falls vorhanden) und die positiven Zahlen.'],
        solution: 'Richtig: ' + right + '.' + numline({ min: lvl <= 1 ? -12 : -6, max: lvl <= 1 ? 12 : 6, step: lvl <= 1 ? 1 : 0.5, labelEvery: lvl <= 1 ? 4 : 2, pts: vals.map(function (x) { return { v: x }; }) }),
        mistakes: function (v) { var c = opts[+v[0]]; if (c === asc2.slice().sort(function (x, y) { return Math.abs(x) - Math.abs(y); }).map(function (x) { return fn(x); }).join(' &lt; ')) return 'Du hast nach dem Betrag geordnet. Negative Zahlen mit großem Betrag sind aber besonders klein.'; return null; },
        verify: function () { for (var i = 1; i < asc2.length; i++) if (!(asc2[i - 1] < asc2[i])) return 'nicht aufsteigend'; return true; } };
    },
    extrem: function (lvl) {
      var vals;
      do {
        vals = [];
        while (vals.length < 6) { var v = lvl <= 1 ? M.rnd(-20, 15) : r6(M.rnd(-99, 60) / 10); if (vals.indexOf(v) < 0) vals.push(v); }
      } while (vals.filter(function (x) { return x < 0; }).length < 3);
      var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
      var negs = vals.filter(function (x) { return x < 0; }), closest = Math.max.apply(null, negs);
      return { skill: 'Kleinste und größte Zahl finden', level: lvl <= 1 ? 1 : 2, q: 'Gib die kleinste und die größte Zahl an. <span class="big-math">' + vals.map(function (x) { return fn(x); }).join(' ; ') + '</span>',
        inputs: [{ kind: 'num', answer: mn, label: 'kleinste Zahl' }, { kind: 'num', answer: mx, label: 'größte Zahl' }],
        hints: ['Die kleinste Zahl liegt auf der Zahlengeraden ganz links, die größte ganz rechts.', 'Bei den negativen Zahlen ist die mit dem größten Betrag am kleinsten.', 'Die negativen Zahlen sind ' + negs.map(function (x) { return fn(x); }).join(', ') + '. Welche hat den größten Betrag?'],
        solution: 'Kleinste Zahl: ' + fn(mn) + ' (größter Betrag unter den negativen Zahlen). Größte Zahl: ' + fn(mx) + '.',
        mistakes: function (v) { var a = M.parseNum(v[0]); if (a !== null && Math.abs(a - closest) < 1e-9 && closest !== mn) return fn(closest) + ' liegt am nächsten an der 0. Die kleinste Zahl ist aber die negative Zahl mit dem größten Betrag.'; return null; } };
    },
    ganze_zwischen: function (lvl) {
      if (lvl <= 1) {
        var n = M.rnd(-8, 3), a = r6(n - 1 + M.rnd(1, 9) / 10), b = r6(n + M.rnd(1, 9) / 10);
        return { skill: 'Ganze Zahl zwischen zwei Zahlen', level: 1, q: 'Welche ganze Zahl liegt zwischen ' + fn(a) + ' und ' + fn(b) + '?', inputs: [{ kind: 'num', answer: n, label: 'ganze Zahl' }],
          hints: ['Ganze Zahlen sind …, −2, −1, 0, 1, 2, …', 'Zwischen welchen ganzen Zahlen liegt ' + fn(a) + '? Zwischen ' + fn(n - 1) + ' und ' + fn(n) + '.', 'Die gesuchte Zahl ist größer als ' + fn(a) + ' und kleiner als ' + fn(b) + '.'],
          solution: fn(a) + ' &lt; ' + fn(n) + ' &lt; ' + fn(b) + '. Die gesuchte ganze Zahl ist ' + fn(n) + '.' + numline({ min: n - 3, max: n + 3, step: 0.1, labelEvery: 1, pts: [{ v: a, label: fn(a) }, { v: n, col: SEC }, { v: b, label: fn(b) }] }),
          mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && n < 0 && Math.abs(x + n) < 1e-9) return 'Achte auf das Vorzeichen.'; return null; } };
      }
      var A = r6(-(M.rnd(2, 8) + M.rnd(1, 9) / 10)), B = r6(M.rnd(-1, 6) + M.rnd(1, 9) / 10);
      var cnt = Math.floor(B) - Math.ceil(A) + 1;
      return { skill: 'Ganze Zahlen zwischen zwei Zahlen zählen', level: lvl, q: 'Wie viele ganze Zahlen liegen zwischen ' + fn(A) + ' und ' + fn(B) + '?', inputs: [{ kind: 'num', answer: cnt, label: 'Anzahl' }],
        hints: ['Die kleinste ganze Zahl, die größer als ' + fn(A) + ' ist, heißt ' + fn(Math.ceil(A)) + '.', 'Die größte ganze Zahl, die kleiner als ' + fn(B) + ' ist, heißt ' + fn(Math.floor(B)) + '.', 'Zähle alle ganzen Zahlen von ' + fn(Math.ceil(A)) + ' bis ' + fn(Math.floor(B)) + '. Vergiss die 0 nicht' + (Math.floor(B) >= 0 && Math.ceil(A) <= 0 ? '' : ', falls sie dazugehört') + '.'],
        solution: 'Die ganzen Zahlen von ' + fn(Math.ceil(A)) + ' bis ' + fn(Math.floor(B)) + ' sind: ' + (function () { var l = []; for (var i = Math.ceil(A); i <= Math.floor(B); i++) l.push(fn(i)); return l.join(', '); })() + '. Das sind ' + cnt + ' Zahlen.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x === cnt - 1 && Math.ceil(A) <= 0 && Math.floor(B) >= 0) return 'Hast du die 0 mitgezählt? Sie ist auch eine ganze Zahl.'; return null; },
        verify: function () { var c = 0; for (var i = -20; i <= 20; i++) if (i > A && i < B) c++; return c === cnt ? true : 'Anzahl falsch'; } };
    },
    temperatur: function (lvl) {
      var orte = M.shuffle(ORTE).slice(0, 5), T;
      do { T = orte.map(function () { return lvl <= 1 ? M.rnd(-12, 6) : r6(M.rnd(-99, 40) / 10); }); } while (new Set(T).size < 5 || T.filter(function (x) { return x < 0; }).length < 3);
      var kalt = Math.random() < 0.6, idx = T.indexOf(kalt ? Math.min.apply(null, T) : Math.max.apply(null, T));
      var tab = '<table class="tab"><tr><th>Ort</th><th>Temperatur</th></tr>' + orte.map(function (o, i) { return '<tr><td>' + o + '</td><td>' + fn(T[i]) + ' °C</td></tr>'; }).join('') + '</table>';
      var negs = T.filter(function (x) { return x < 0; }), near = T.indexOf(Math.max.apply(null, negs));
      return { skill: 'Temperaturen vergleichen', level: lvl <= 1 ? 1 : 2, q: 'An einem Wintermorgen wurden diese Temperaturen gemessen.<div style="overflow-x:auto">' + tab + '</div>Wo war es am <b>' + (kalt ? 'kältesten' : 'wärmsten') + '</b>?', inputs: [{ kind: 'mc', label: 'Ort', options: orte, answer: idx }],
        hints: [kalt ? 'Am kältesten ist es dort, wo die Temperatur am kleinsten ist.' : 'Am wärmsten ist es dort, wo die Temperatur am größten ist.', 'Bei Temperaturen unter null gilt: −8 °C ist kälter als −3 °C.', (kalt ? 'Die kleinste' : 'Die größte') + ' Temperatur ist ' + fn(T[idx]) + ' °C.'],
        solution: 'Die ' + (kalt ? 'kleinste' : 'größte') + ' Temperatur ist ' + fn(T[idx]) + ' °C in ' + orte[idx] + '. Dort war es am ' + (kalt ? 'kältesten' : 'wärmsten') + '.',
        mistakes: function (v) { if (kalt && +v[0] === near && near !== idx) return 'In ' + orte[near] + ' war es am wenigsten kalt unter null. Am kältesten ist es bei der negativen Temperatur mit dem größten Betrag.'; return null; } };
    },
    bruch: function () {
      var D = [2, 3, 4, 5, 6, 8, 10], a, b, an, ad, bn, bd, eq;
      do {
        ad = M.pick(D); bd = M.pick(D); an = M.rnd(1, ad + 1); bn = M.rnd(1, bd + 1); eq = false;
        if (Math.random() < 0.15) { var k = M.pick([2, 3]); bn = an * k; bd = ad * k; eq = true; }
      } while (ad === bd || (M.gcd(an, ad) !== 1) || (!eq && M.gcd(bn, bd) !== 1) || (an === ad) || (bn === bd) || (bd > 12));
      var neg2 = Math.random() < 0.8;
      a = F(-an, ad); b = neg2 ? F(-bn, bd) : F(bn, bd);
      var av = a.n / a.d, bv = b.n / b.d, ans = cmpIdx(av, bv), L = M.lcm(ad, bd);
      var aE = F(a.n * L / ad, L), bE = F(b.n * L / bd, L);
      return { skill: 'Negative Brüche vergleichen', level: 3, q: 'Setze &lt;, &gt; oder = ein. ' + box(fh(a, true), fh(b, true)), inputs: [signInput(av, bv)],
        hints: ['Mache die Brüche gleichnamig. Der gemeinsame Nenner ist ' + L + '.', fh(a, true) + ' = ' + fh(aE, true) + ' und ' + fh(b, true) + ' = ' + fh(bE, true) + '.', neg2 ? 'Vergleiche die Zähler ' + fn(aE.n) + ' und ' + fn(bE.n) + '. Die Zahl mit dem größeren Betrag ist die kleinere.' : 'Eine negative Zahl ist immer kleiner als eine positive.'],
        solution: fh(a, true) + ' = ' + fh(aE, true) + ' und ' + fh(b, true) + ' = ' + fh(bE, true) + '. ' + (ans === 2 ? 'Beide sind gleich groß: ' : '') + fh(a, true) + ' ' + SIGNS[ans] + ' ' + fh(b, true) + '.',
        mistakes: betragMistake(av, bv),
        verify: function () { var c = cmpIdx(aE.n, bE.n); return c === ans ? true : 'Vergleich widersprüchlich'; } };
    },
    betragvgl: function () {
      var a = -M.rnd(5, 15), b;
      if (Math.random() < 0.3) { b = M.rnd(Math.abs(a) + 1, 18); } else { b = M.rnd(1, Math.abs(a) - 1) * (Math.random() < 0.6 ? 1 : -1); }
      var pair = M.shuffle([a, b]), opts = pair.map(function (x) { return fn(x); });
      var big = pair.indexOf(Math.max(a, b)), bigAbs = Math.abs(pair[0]) > Math.abs(pair[1]) ? 0 : 1;
      return { skill: 'Zahl und Betrag unterscheiden', level: 2, q: 'Vergleiche die Zahlen <b>' + opts[0] + '</b> und <b>' + opts[1] + '</b>.<br>a) Welche Zahl ist größer?<br>b) Welche Zahl hat den größeren Betrag?',
        inputs: [{ kind: 'mc', label: 'a) größere Zahl', options: opts.slice(), answer: big }, { kind: 'mc', label: 'b) größerer Betrag', options: opts.slice(), answer: bigAbs }],
        hints: ['a) Die größere Zahl liegt auf der Zahlengeraden weiter rechts.', 'b) Der Betrag ist der Abstand von 0: |' + opts[0] + '| = ' + Math.abs(pair[0]) + ' und |' + opts[1] + '| = ' + Math.abs(pair[1]) + '.', 'Eine Zahl kann kleiner sein und trotzdem den größeren Betrag haben.'],
        solution: 'a) ' + fn(Math.max(a, b)) + ' liegt weiter rechts, ist also größer. b) |' + opts[0] + '| = ' + Math.abs(pair[0]) + ' und |' + opts[1] + '| = ' + Math.abs(pair[1]) + '. Den größeren Betrag hat ' + opts[bigAbs] + '.',
        mistakes: function (v) { if (big !== bigAbs && +v[0] === bigAbs) return 'Bei a) geht es um die Lage auf der Zahlengeraden, nicht um den Abstand von 0. Negative Zahlen mit großem Betrag sind klein.'; return null; } };
    },
    einschachteln: function (lvl) {
      var x;
      do { x = r6((M.rnd(1, 9) + M.rnd(1, 9) / 10) * (Math.random() < 0.8 ? -1 : 1)); } while (Math.abs(x - Math.round(x)) < 1e-9);
      var lo = Math.floor(x), hi = Math.ceil(x), tr = x < 0 ? Math.ceil(x) : Math.floor(x);
      return { skill: 'Zwischen ganzen Zahlen einordnen', level: 2, q: 'Zwischen welchen beiden benachbarten ganzen Zahlen liegt <b>' + fn(x) + '</b>?', inputs: [{ kind: 'num', answer: lo, label: 'kleinere ganze Zahl' }, { kind: 'num', answer: hi, label: 'größere ganze Zahl' }],
        hints: ['Benachbarte ganze Zahlen unterscheiden sich um 1.', 'Schneide die Nachkommastellen ab: Du erhältst ' + fn(tr) + '. Liegt ' + fn(x) + ' links oder rechts davon?', x < 0 ? fn(x) + ' ist kleiner als ' + fn(tr) + ', denn es liegt weiter links.' : fn(x) + ' ist größer als ' + fn(tr) + '.'],
        solution: fn(lo) + ' &lt; ' + fn(x) + ' &lt; ' + fn(hi) + '.' + numline({ min: lo - 2, max: hi + 2, step: 0.1, labelEvery: 1, pts: [{ v: x, label: fn(x) }] }),
        mistakes: function (v) { var a = M.parseNum(v[0]); if (x < 0 && a !== null && a === tr) return fn(tr) + ' ist größer als ' + fn(x) + '. Bei negativen Zahlen liegt die Zahl ohne Nachkommastellen weiter rechts.'; return null; } };
    },
    mitte: function () {
      if (Math.random() < 0.5) {
        var a = r6(-M.rnd(10, 60) / 10), h = r6(M.rnd(3, 30) / 10), b = r6(a + 2 * h), m = r6(a + h);
        return { skill: 'Mitte zwischen zwei Zahlen', level: 3, q: 'Welche Zahl liegt auf der Zahlengeraden genau in der Mitte zwischen <b>' + fn(a) + '</b> und <b>' + fn(b) + '</b>?', inputs: [{ kind: 'num', answer: m, label: 'Mitte' }],
          hints: ['Bestimme zuerst den Abstand der beiden Zahlen.', 'Der Abstand ist ' + fn(2 * h) + '. Die Hälfte davon ist ' + fn(h) + '.', 'Gehe von ' + fn(a) + ' aus ' + fn(h) + ' nach rechts.'],
          solution: 'Abstand: ' + fn(2 * h) + '. Hälfte: ' + fn(h) + '. Mitte: ' + fn(a) + ' + ' + fn(h) + ' = ' + fn(m) + '. Kontrolle: Von ' + fn(m) + ' bis ' + fn(b) + ' sind es ebenfalls ' + fn(h) + '.',
          verify: function () { return Math.abs((m - a) - (b - m)) < 1e-9 ? true : 'Mitte falsch'; } };
      }
      var A, B;
      do { A = F(-M.rnd(1, 5), M.pick([2, 3, 4, 5, 6])); B = F(-M.rnd(1, 5), M.pick([2, 3, 4, 5, 6])); A = M.red(A); B = M.red(B); } while (M.feq(A, B) || A.d === 1 || B.d === 1 || A.d === B.d);
      if (A.n / A.d > B.n / B.d) { var t = A; A = B; B = t; }
      var mid = M.fmul(M.fadd(A, B), F(1, 2)), L = M.lcm(A.d, B.d) * 2;
      return { skill: 'Mitte zwischen zwei Brüchen', level: 3, q: 'Welche Zahl liegt auf der Zahlengeraden genau in der Mitte zwischen <span class="big-math">' + fh(A) + '</span> und <span class="big-math">' + fh(B) + '</span>? Gib sie als Bruch an.', inputs: [{ kind: 'frac', answer: mid, label: 'Mitte', placeholder: 'z. B. −7/12' }],
        hints: ['Erweitere beide Brüche auf den Nenner ' + L + '. Dann liegt die Mitte leicht ablesbar dazwischen.', fh(A) + ' = ' + fh(F(A.n * L / A.d, L), true) + ' und ' + fh(B) + ' = ' + fh(F(B.n * L / B.d, L), true) + '.', 'Die Mitte zwischen den Zählern ' + fn(A.n * L / A.d) + ' und ' + fn(B.n * L / B.d) + ' ist ' + fn((A.n * L / A.d + B.n * L / B.d) / 2) + '.'],
        solution: fh(A) + ' = ' + fh(F(A.n * L / A.d, L), true) + ', ' + fh(B) + ' = ' + fh(F(B.n * L / B.d, L), true) + '. Die Mitte ist ' + fh(F((A.n * L / A.d + B.n * L / B.d) / 2, L), true) + (M.gcd((A.n * L / A.d + B.n * L / B.d) / 2, L) > 1 ? ' = ' + fh(mid) : '') + '.',
        verify: function () { var d1 = M.fadd(mid, F(-A.n, A.d)), d2 = M.fadd(B, F(-mid.n, mid.d)); return M.feq(d1, d2) && d1.n > 0 ? true : 'Mitte falsch'; } };
    }
  };

  return {
    id: '002', title: 'Rationale Zahlen vergleichen und ordnen', bereich: 'Rationale Zahlen', minutes: '45 bis 60',
    vorkenntnisse: 'Zahlengerade, Gegenzahl und Betrag (Modul 001), Dezimalzahlen und Brüche vergleichen',
    lead: 'Ist −8 °C kälter als −3 °C? Und welche Zahl ist kleiner, −0,7 oder −0,75? Du lernst, rationale Zahlen sicher zu vergleichen und zu ordnen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/Qg6oHm_VVdI', title: 'Brüche und Dezimalzahlen vergleichen', ch: 'MathemaTrick' }, html: '<p>Am Wintermorgen vergleichen vier Freunde die Temperaturen bei sich zu Hause: Ben hat <b>−3 °C</b>, Aylin <b>−8 °C</b>, Jonas <b>1 °C</b> und Mia <b>−0,5 °C</b>.</p><p class="note">Ben sagt: „Bei Aylin ist es am wärmsten, denn 8 ist die größte Zahl.“ Hat Ben recht? Wer hat es am kältesten?</p><p>In diesem Modul lernst du, wie du positive und negative Zahlen mit Hilfe der Zahlengeraden vergleichst und der Größe nach ordnest.</p>' },
    ziele: ['Ich kann zwei rationale Zahlen mit &lt; und &gt; vergleichen.', 'Ich weiß, warum −8 kleiner ist als −3, obwohl 8 größer ist als 3.', 'Ich kann negative Dezimalzahlen und Brüche vergleichen.', 'Ich kann mehrere rationale Zahlen der Größe nach ordnen.', 'Ich kann Zahl und Betrag sicher unterscheiden.'],
    fachwoerter: [['kleiner als (&lt;)', 'Die Zahl liegt auf der Zahlengeraden weiter links. Beispiel: −5 &lt; −2.'], ['größer als (&gt;)', 'Die Zahl liegt auf der Zahlengeraden weiter rechts. Beispiel: 1 &gt; −4.'], ['Betrag', 'Der Abstand einer Zahl von 0. Er sagt nichts darüber, ob die Zahl links oder rechts von 0 liegt.'], ['ordnen', 'Zahlen der Größe nach aufschreiben, zum Beispiel von klein nach groß: −3 &lt; −1 &lt; 2.']],
    diagnose: [
      { q: 'Welche Zahl ist größer?', options: ['2,5', '2,05', 'Beide sind gleich groß', 'Weiß ich noch nicht'], answer: 0, why: '2,5 = 2,50 und 2,50 ist größer als 2,05.', review: 'Dezimalzahlen vergleichen (Klasse 6)' },
      { q: 'Welcher Bruch ist größer?', options: [frac(3, 4), frac(2, 3), 'Beide sind gleich groß', 'Weiß ich noch nicht'], answer: 0, why: 'Mit Nenner 12: ' + frac(3, 4) + ' = ' + frac(9, 12) + ' und ' + frac(2, 3) + ' = ' + frac(8, 12) + '.', review: 'Brüche gleichnamig machen und vergleichen (Klasse 6)' },
      { q: 'Wo liegt −4 auf der Zahlengeraden?', options: ['4 Einheiten links von 0', '4 Einheiten rechts von 0', 'zwischen 0 und 1', 'Weiß ich noch nicht'], answer: 0, why: 'Negative Zahlen liegen links von 0, −4 also 4 Einheiten links.', review: 'Rationale Zahlen verstehen (Modul 001)' },
      { q: 'Was ist |−7|?', options: ['7', '−7', '0', 'Weiß ich noch nicht'], answer: 0, why: 'Der Betrag ist der Abstand von 0, also 7.', review: 'Betrag (Modul 001)' }],
    erklaerung:
      '<h3>1. Vergleichen auf der Zahlengeraden</h3><p>Auf der Zahlengeraden werden die Zahlen von links nach rechts immer größer.</p>' +
      numline({ min: -6, max: 6, step: 1, labelEvery: 1, pts: [{ v: -5, label: '−5' }, { v: -2, label: '−2', col: SEC }, { v: 3, label: '3', col: ACC }], aria: 'Vergleich auf der Zahlengeraden' }) +
      '<div class="merk"><b>Merke:</b> Von zwei Zahlen ist die Zahl <b>kleiner</b>, die auf der Zahlengeraden <b>weiter links</b> liegt.<br><span class="big-math">−5 &lt; −2 &lt; 3</span></div>' +
      '<h3>2. Zwei negative Zahlen</h3><p>−5 liegt weiter links als −2. Also ist −5 kleiner, obwohl 5 größer ist als 2. Bei negativen Zahlen gilt: Je größer der Betrag, desto kleiner die Zahl. Denk an Temperaturen: −8 °C ist kälter als −3 °C.</p>' +
      '<ul><li>Jede negative Zahl ist kleiner als 0 und kleiner als jede positive Zahl.</li><li>Zwei negative Zahlen: Vergleiche die Beträge und <b>drehe</b> das Ergebnis um.</li></ul>' +
      '<h3>3. Dezimalzahlen und Brüche</h3><p>Bei Dezimalzahlen hilft es, Nullen anzuhängen: −2,5 = −2,50. Weil 2,50 &gt; 2,05 ist, gilt −2,50 &lt; −2,05.</p><p>Brüche machst du zuerst gleichnamig: −' + frac(2, 3) + ' = −' + frac(8, 12) + ' und −' + frac(3, 4) + ' = −' + frac(9, 12) + '. Also ist −' + frac(3, 4) + ' &lt; −' + frac(2, 3) + '. Du kannst Brüche auch in Dezimalzahlen umwandeln: −' + frac(3, 4) + ' = −0,75 &lt; −0,7.</p>' +
      '<h3>4. Ordnen</h3><p>Mehrere Zahlen ordnest du mit einer Kette: <span class="big-math">−4,5 &lt; −2 &lt; −0,3 &lt; 0 &lt; 1,5</span>. Beginne mit der negativen Zahl mit dem größten Betrag.</p>' +
      '<p class="note">Achte auf den Unterschied: −8 hat den größeren <b>Betrag</b> als −3, ist aber die <b>kleinere Zahl</b>.</p>',
    entdecken: {
      html: '<p>Verschiebe die Zahlen a und b. Beobachte, welche Zahl kleiner ist und welche den größeren Betrag hat.</p><div class="ctl"><label>a = <b id="v_a"></b> <input type="range" id="r_a" min="-8" max="8" step="0.5" value="-6"></label><label>b = <b id="v_b"></b> <input type="range" id="r_b" min="-8" max="8" step="0.5" value="-3"></label></div><div id="e_svg"></div><p class="big-math" id="e_cmp"></p><p class="note" id="e_abs"></p>',
      init: function (root, done) {
        var n = 0, A = root.querySelector('#r_a'), B = root.querySelector('#r_b');
        function draw() {
          var a = +A.value, b = +B.value;
          root.querySelector('#v_a').textContent = fn(a); root.querySelector('#v_b').textContent = fn(b);
          root.querySelector('#e_svg').innerHTML = numline({ min: -8, max: 8, step: 0.5, labelEvery: 2, pts: a === b ? [{ v: a, label: 'a = b' }] : [{ v: a, label: 'a' }, { v: b, label: 'b', col: SEC }], aria: 'Zwei Zahlen auf der Zahlengeraden' });
          var c = cmpIdx(a, b);
          root.querySelector('#e_cmp').innerHTML = fn(a) + ' ' + SIGNS[c] + ' ' + fn(b) + (c === 2 ? '' : ' &nbsp; <small>(' + (c === 0 ? 'a' : 'b') + ' liegt weiter links)</small>');
          var ca = cmpIdx(Math.abs(a), Math.abs(b));
          root.querySelector('#e_abs').innerHTML = 'Beträge: |a| = ' + fn(Math.abs(a)) + ', |b| = ' + fn(Math.abs(b)) + '. ' + (ca === 2 ? 'Beide Beträge sind gleich.' : 'Den größeren Betrag hat ' + (ca === 1 ? 'a' : 'b') + '.') + (a < 0 && b < 0 && ca !== 2 ? ' Beide Zahlen sind negativ: Die Zahl mit dem größeren Betrag ist die kleinere Zahl.' : '');
        }
        function ch() { draw(); n++; if (n >= 3) done('Richtig: Weiter links heißt kleiner. Bei zwei negativen Zahlen ist die Zahl mit dem größeren Betrag die kleinere.'); }
        A.addEventListener('input', ch); B.addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Zahlen ordnen', q: 'Ordne die Zahlen von klein nach groß: <span class="big-math">−1,5 ; 2 ; −' + frac(3, 4) + ' ; 0 ; −2</span>',
      steps: ['Teile die Zahlen auf: negativ sind −1,5, −' + frac(3, 4) + ' und −2. Dazu kommen 0 und 2.', 'Wandle den Bruch um: −' + frac(3, 4) + ' = −0,75.', 'Ordne die negativen Zahlen. Beträge: 2 &gt; 1,5 &gt; 0,75. Also ist −2 die kleinste Zahl: −2 &lt; −1,5 &lt; −0,75.', 'Hänge 0 und 2 an: <b>−2 &lt; −1,5 &lt; −' + frac(3, 4) + ' &lt; 0 &lt; 2</b>.' + numline({ min: -3, max: 3, step: 0.25, labelEvery: 1, pts: [{ v: -2 }, { v: -1.5 }, { v: -0.75 }, { v: 0 }, { v: 2 }] }), 'Kontrolle auf der Zahlengeraden: Die Punkte liegen in genau dieser Reihenfolge von links nach rechts.'] },
    tasks: { gen: gen, plan: { G: ['zeichen_int:1', 'temperatur:1', 'extrem:1', 'ganze_zwischen:1'], S: ['zeichen_int:1', 'zeichen_dez:2', 'betragvgl:2', 'ordnen:2', 'einschachteln:2'], E: ['zeichen_dez:2', 'betragvgl:2', 'ordnen:2', 'ganze_zwischen:2', 'einschachteln:2', 'bruch:3'] },
      extra: 'mitte', test: ['zeichen_int:1', 'zeichen_dez:2', 'temperatur:2', 'extrem:2', 'ordnen:2', 'bruch:3'] },
    lerncheck: ['Ich vergleiche rationale Zahlen sicher mit &lt; und &gt;.', 'Ich kann erklären, warum −8 kleiner ist als −3.', 'Ich vergleiche negative Dezimalzahlen und Brüche.', 'Ich ordne mehrere rationale Zahlen der Größe nach.']
  };
})();
