/* Modul 027 · Daten erheben und auswerten (Klasse 7) */
var MODULE = (function () {
  var F = M.F, fh = M.fhtml, fmt = M.fmtNum;
  var C = { line: '#115e59', fill: '#e6f4f1', acc: '#d97706', hl: '#0f766e', two: '#1d4ed8', grid: '#d5ece7', txt: '#1c1830', mute: '#5a5670' };
  function f1(x) { return Math.round(x * 10) / 10; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function sorted(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function median(a) { var s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  /* Median unabhängig: Wert, bei dem höchstens die Hälfte darunter und höchstens die Hälfte darüber liegt (Mitte des Intervalls) */
  function median2(a) { var lo = null, hi = null; a.forEach(function (v) { var below = a.filter(function (x) { return x < v; }).length, above = a.filter(function (x) { return x > v; }).length; if (below <= a.length / 2 && above <= a.length / 2) { lo = lo === null ? v : Math.min(lo, v); hi = hi === null ? v : Math.max(hi, v); } }); return (lo + hi) / 2; }
  function list(a, u) { return a.map(function (v) { return fmt(v) + (u ? ' ' + u : ''); }).join('; '); }
  /* Strichliste als SVG: Fünferbündel */
  function tally(n) {
    var g = Math.floor(n / 5), r = n % 5, w = g * 30 + r * 7 + 4, s = '<svg viewBox="0 0 ' + Math.max(w, 10) + ' 22" style="width:' + Math.max(w, 10) + 'px;height:22px;vertical-align:middle" role="img" aria-label="' + n + ' Striche">', x = 3;
    for (var i = 0; i < g; i++) { for (var k = 0; k < 4; k++) s += '<line x1="' + (x + k * 6) + '" y1="3" x2="' + (x + k * 6) + '" y2="19" stroke="' + C.txt + '" stroke-width="2"/>'; s += '<line x1="' + (x - 2) + '" y1="17" x2="' + (x + 20) + '" y2="5" stroke="' + C.txt + '" stroke-width="2"/>'; x += 30; }
    for (var j = 0; j < r; j++) s += '<line x1="' + (x + j * 7) + '" y1="3" x2="' + (x + j * 7) + '" y2="19" stroke="' + C.txt + '" stroke-width="2"/>';
    return s + '</svg>';
  }
  function tab(head, rows) { return '<div style="overflow-x:auto"><table class="tab"><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  /* Punktdiagramm (Wert → Punkte übereinander), mit Mittelwert und Median */
  function dotplot(vals, o) {
    o = o || {}; var lo = o.lo != null ? o.lo : Math.min.apply(null, vals), hi = o.hi != null ? o.hi : Math.max.apply(null, vals);
    var W = 380, L = 20, R = 20, cnt = {}, maxc = 1; vals.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; maxc = Math.max(maxc, cnt[v]); });
    var un = (W - L - R) / ((hi - lo) || 1), rr = Math.max(3.2, Math.min(6.5, un * 0.48)), dy = 2 * rr + 3;
    var H = 70 + maxc * dy, base = H - 44;
    function X(v) { return f1(L + (v - lo) / ((hi - lo) || 1) * (W - L - R)); }
    var s = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Punktdiagramm" style="max-width:440px">';
    s += '<line x1="' + L + '" y1="' + base + '" x2="' + (W - R) + '" y2="' + base + '" stroke="' + C.txt + '" stroke-width="1.5"/>';
    var stp = (hi - lo) > 20 ? 5 : (hi - lo) > 10 ? 2 : 1;
    for (var t = lo; t <= hi; t++) { s += '<line x1="' + X(t) + '" y1="' + base + '" x2="' + X(t) + '" y2="' + (base + (t % stp === 0 ? 6 : 3)) + '" stroke="' + C.txt + '"/>'; if (t % stp === 0) s += '<text x="' + X(t) + '" y="' + (base + 18) + '" font-size="11" text-anchor="middle" fill="' + C.mute + '">' + t + '</text>'; }
    var c2 = {}; vals.forEach(function (v, i) { c2[v] = (c2[v] || 0) + 1; s += '<circle cx="' + X(v) + '" cy="' + f1(base - rr - 2 - (c2[v] - 1) * dy) + '" r="' + f1(rr) + '" fill="' + ((o.mark || []).indexOf(i) >= 0 ? C.acc : C.hl) + '" stroke="#fff" stroke-width="1.2"/>'; });
    if (o.mean != null) s += '<line x1="' + X(o.mean) + '" y1="10" x2="' + X(o.mean) + '" y2="' + base + '" stroke="' + C.two + '" stroke-width="2" stroke-dasharray="5 3"/><text x="' + X(o.mean) + '" y="' + (H - 6) + '" font-size="11" font-weight="700" text-anchor="' + (o.median != null && o.median > o.mean ? 'end' : 'start') + '" fill="' + C.two + '">' + (o.median != null && Math.abs(o.median - o.mean) < 1e-9 ? 'Mittelwert = Median' : 'Mittelwert') + '</text>';
    if (o.median != null) s += '<path d="M' + X(o.median) + ' ' + (base + 2) + ' l-6 10 h12 z" fill="' + C.acc + '"/><text x="' + X(o.median) + '" y="' + (H - 6) + '" font-size="11" font-weight="700" text-anchor="' + (o.mean != null && o.median <= o.mean ? 'end' : 'start') + '" fill="#b45309">' + (o.mean != null && Math.abs(o.median - o.mean) < 1e-9 ? '' : 'Median') + '</text>';
    return s + '</svg>';
  }
  var SURV = [
    { q: 'Welches Haustier hast du am liebsten?', cats: ['Hund', 'Katze', 'Pferd', 'Hamster'] },
    { q: 'Wie kommst du meistens zur Schule?', cats: ['Bus', 'Fahrrad', 'zu Fuß', 'Auto'] },
    { q: 'Welches Fach magst du am liebsten?', cats: ['Sport', 'Kunst', 'Mathe', 'Musik'] },
    { q: 'Was isst du am liebsten in der Mensa?', cats: ['Nudeln', 'Pizza', 'Salat', 'Suppe'] }];
  function counts(T, k, minc) { for (var t = 0; t < 500; t++) { var c = [], rest = T; for (var i = 0; i < k - 1; i++) { var v = M.rnd(minc, Math.floor(rest / (k - i) * 1.6)); c.push(v); rest -= v; } if (rest < minc) continue; c.push(rest); if (new Set(c).size === k) return c; } return null; }
  var DATA = [
    { t: 'Beim Weitwurf erreichen die Schülerinnen und Schüler einer Gruppe diese Weiten', u: 'm', lo: 12, hi: 38 },
    { t: 'Beim Basketball-Training trifft jedes Kind von 20 Würfen so oft in den Korb', u: '', lo: 3, hi: 19 },
    { t: 'Jugendliche wurden gefragt, wie viele Minuten sie gestern gelesen haben', u: 'min', lo: 5, hi: 60 },
    { t: 'In einer Woche wurden mittags diese Temperaturen gemessen', u: '°C', lo: 8, hi: 24 },
    { t: 'Bei einem Mathe-Quiz erreichten die Teams diese Punktzahlen', u: 'Punkte', lo: 10, hi: 40 }];
  function dataset(n, cond) { for (var t = 0; t < 2000; t++) { var d = M.pick(DATA), v = []; for (var i = 0; i < n; i++) v.push(M.rnd(d.lo, d.hi)); if (!cond || cond(v)) return { d: d, v: v }; } return null; }
  function numIn(ans, label, unit, tol) { var o = { kind: 'num', answer: ans, label: label }; if (unit) o.unit = unit; if (tol != null) o.tol = tol; return o; }
  function U(d) { return d.u ? ' ' + d.u : ''; }

  var gen = {
    strich: function (lvl) {
      var S = M.pick(SURV), T = M.rnd(lvl >= 2 ? 22 : 15, lvl >= 2 ? 32 : 24), c = counts(T, 4, 2), i = M.rnd(0, 3);
      var rows = S.cats.map(function (k, j) { return [k, tally(c[j])]; });
      var askT = lvl >= 2;
      return { skill: 'Strichliste auswerten', q: 'In der Klasse 7c wurde gefragt: „' + S.q + '“ Jede Person hat genau eine Antwort gegeben. Das Ergebnis steht in der Strichliste.' + tab(['Antwort', 'Strichliste'], rows) + (askT ? 'a) Wie oft wurde „' + S.cats[i] + '“ genannt?<br>b) Wie viele Personen wurden insgesamt befragt?' : 'Wie oft wurde „' + S.cats[i] + '“ genannt? Das ist die absolute Häufigkeit.'),
        inputs: askT ? [numIn(c[i], 'a) absolute Häufigkeit'), numIn(T, 'b) Personen insgesamt')] : [numIn(c[i], 'absolute Häufigkeit')],
        hints: ['Ein Bündel mit Querstrich steht für 5 Striche.', '„' + S.cats[i] + '“: ' + Math.floor(c[i] / 5) + ' Fünferbündel und ' + (c[i] % 5) + ' einzelne Striche.', askT ? 'Für b) addierst du alle Häufigkeiten: ' + c.join(' + ') + '.' : Math.floor(c[i] / 5) + ' · 5 + ' + (c[i] % 5) + '.'],
        solution: S.cats.map(function (k, j) { return k + ': ' + c[j]; }).join(', ') + '. ' + (askT ? 'a) ' + c[i] + ' b) ' + c.join(' + ') + ' = ' + T + ' Personen.' : '„' + S.cats[i] + '“ wurde ' + c[i] + '-mal genannt.'),
        verify: function () { return sum(c) === T ? true : 'Summe'; } };
    },
    relH: function (lvl) {
      var S = M.pick(SURV), T = M.pick(lvl >= 2 ? [20, 25, 40, 50] : [20, 25, 50]), c = counts(T, 4, 2), i = M.rnd(0, 3), rf = M.red(F(c[i], T)), p = r3(c[i] / T * 100);
      return { skill: 'Relative Häufigkeit', q: 'Bei einer Umfrage in Jahrgang 7 („' + S.q + '“) gab es diese Antworten:' + tab(['Antwort'].concat(S.cats), [['Anzahl'].concat(c)]) + 'Gib die relative Häufigkeit von „' + S.cats[i] + '“ als gekürzten Bruch und in Prozent an.',
        inputs: [{ kind: 'frac', answer: rf, reduce: true, label: 'als Bruch', placeholder: 'z. B. 3/10' }, numIn(p, 'in Prozent', '%')],
        hints: ['Relative Häufigkeit = absolute Häufigkeit : Anzahl aller Antworten.', 'Insgesamt: ' + c.join(' + ') + ' = ' + T + '. Für „' + S.cats[i] + '“: ' + fh(F(c[i], T), true) + '.', 'Kürze den Bruch. Für Prozent erweitere auf Hundertstel oder rechne ' + c[i] + ' : ' + T + ' = ' + fmt(c[i] / T) + '.'],
        solution: 'Gesamt: ' + T + '. ' + fh(F(c[i], T), true) + (M.gcd(c[i], T) > 1 ? ' = ' + fh(rf) : '') + ' = ' + fmt(c[i] / T) + ' = ' + fmt(p) + ' %.',
        mistakes: function (v) { var f = M.parseFrac(v[0]); if (f && M.feq(f, F(c[i], 1))) return 'Das ist die absolute Häufigkeit. Teile noch durch die Anzahl aller Antworten (' + T + ').'; var x = M.parseNum(v[1]); if (x !== null && Math.abs(x - c[i] / T) < 1e-9) return 'Das ist die relative Häufigkeit als Dezimalzahl. Für Prozent multiplizierst du mit 100.'; return null; },
        verify: function () { return sum(c) === T && Math.abs(rf.n / rf.d * 100 - p) < 1e-9 ? true : 'relH'; } };
    },
    mittelwert: function (lvl) {
      var n = lvl >= 2 ? M.pick([4, 5, 6, 8]) : M.pick([4, 5]), D = dataset(n, function (v) { return lvl >= 2 ? (sum(v) * 10) % n === 0 : sum(v) % n === 0; }), d = D.d, v = D.v, m = r3(sum(v) / n);
      return { skill: 'Mittelwert berechnen', q: d.t + ':<br><b>' + list(v, d.u) + '</b><br>Berechne den Mittelwert (arithmetisches Mittel).', inputs: [numIn(m, 'Mittelwert', d.u)],
        hints: ['Mittelwert = Summe aller Werte : Anzahl der Werte.', 'Summe: ' + v.join(' + ') + ' = ' + sum(v) + '.', 'Es sind ' + n + ' Werte. Rechne ' + sum(v) + ' : ' + n + '.'],
        solution: '(' + v.join(' + ') + ') : ' + n + ' = ' + sum(v) + ' : ' + n + ' = ' + fmt(m) + U(d) + '.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === null) return null; if (y === sum(v)) return 'Das ist die Summe. Teile sie noch durch die Anzahl der Werte (' + n + ').'; if (Math.abs(y - median(v)) < 1e-9 && Math.abs(median(v) - m) > 1e-9) return 'Das ist der Median. Gefragt ist der Mittelwert: Summe geteilt durch Anzahl.'; if (Math.abs(y - sum(v) / (n - 1)) < 1e-9 || Math.abs(y - sum(v) / (n + 1)) < 1e-9) return 'Zähle die Werte noch einmal. Es sind ' + n + ' Werte.'; return null; },
        verify: function () { var dev = 0; v.forEach(function (x) { dev += x - m; }); return Math.abs(dev) < 1e-9 ? true : 'Abweichungen'; } };
    },
    median: function (lvl) {
      var n = lvl >= 3 ? M.pick([6, 8]) : lvl >= 2 ? M.pick([6, 7, 9]) : M.pick([5, 7]), D = dataset(n, function (v) { var s = sorted(v); return new Set(v).size >= n - 1 && median(v) !== v[Math.floor(n / 2)] && (n % 2 || (s[n / 2 - 1] + s[n / 2]) % 2 === 0 || lvl >= 3); }), d = D.d, v = D.v, s = sorted(v), md = median(v);
      var mid = n % 2 ? 'Bei ' + n + ' Werten steht der Median an Stelle ' + (n + 1) / 2 + '.' : 'Bei ' + n + ' Werten gibt es zwei mittlere Werte, an Stelle ' + n / 2 + ' und ' + (n / 2 + 1) + '. Der Median liegt genau zwischen ihnen.';
      return { skill: 'Median bestimmen', q: d.t + ':<br><b>' + list(v, d.u) + '</b><br>Bestimme den Median (Zentralwert).', inputs: [numIn(md, 'Median', d.u)],
        hints: ['Ordne die Werte zuerst der Größe nach.', 'Geordnet: ' + list(s) + '. ' + mid, n % 2 ? 'Der Wert in der Mitte ist ' + s[(n - 1) / 2] + '.' : 'Rechne (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ') : 2.'],
        solution: 'Geordnet: ' + list(s) + '. ' + (n % 2 ? 'Mittlerer Wert (Stelle ' + (n + 1) / 2 + '): ' : 'Mittlere Werte ' + s[n / 2 - 1] + ' und ' + s[n / 2] + ', also (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ') : 2 = ') + fmt(md) + U(d) + '.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === null) return null; if (n % 2 && y === v[(n - 1) / 2]) return 'Du hast den mittleren Wert der ungeordneten Liste genommen. Ordne die Werte zuerst der Größe nach.'; if (!(n % 2) && (y === s[n / 2 - 1] || y === s[n / 2])) return 'Bei einer geraden Anzahl gibt es zwei mittlere Werte. Der Median liegt in der Mitte zwischen ihnen.'; if (Math.abs(y - sum(v) / n) < 1e-9) return 'Das ist der Mittelwert. Für den Median ordnest du die Werte und nimmst den mittleren.'; return null; },
        verify: function () { return Math.abs(median2(v) - md) < 1e-9 ? true : 'Median ' + median2(v) + ' vs ' + md; } };
    },
    spannweite: function (lvl) {
      var D = dataset(lvl >= 2 ? 8 : 6, function (v) { return v[0] !== Math.min.apply(null, v) && v[v.length - 1] !== Math.max.apply(null, v); }), d = D.d, v = D.v, mx = Math.max.apply(null, v), mn = Math.min.apply(null, v);
      return { skill: 'Spannweite bestimmen', q: d.t + ':<br><b>' + list(v, d.u) + '</b><br>Bestimme die Spannweite.', inputs: [numIn(mx - mn, 'Spannweite', d.u)],
        hints: ['Spannweite = größter Wert − kleinster Wert.', 'Suche den größten Wert in der ganzen Liste, nicht nur am Ende.', 'Größter Wert: ' + mx + ', kleinster Wert: ' + mn + '.'],
        solution: 'Spannweite = ' + mx + ' − ' + mn + ' = ' + (mx - mn) + U(d) + '.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === null) return null; if (y === mx) return 'Das ist nur der größte Wert. Ziehe noch den kleinsten Wert ab.'; if (y === Math.abs(v[v.length - 1] - v[0])) return 'Du hast den letzten und den ersten Wert genommen. Nimm den größten und den kleinsten Wert.'; return null; },
        verify: function () { var s = sorted(v); return s[s.length - 1] - s[0] === mx - mn ? true : 'SW'; } };
    },
    kennwerte: function (lvl) {
      var n = 7, D = dataset(n, function (v) { return sum(v) % n === 0 && new Set(v).size >= 6; }), d = D.d, v = D.v, s = sorted(v), m = sum(v) / n, md = median(v), sw = s[n - 1] - s[0];
      return { skill: 'Kennwerte bestimmen', q: d.t + ':<br><b>' + list(v, d.u) + '</b><br>Bestimme Mittelwert, Median und Spannweite.' + dotplot(v, { lo: d.lo, hi: d.hi }),
        inputs: [numIn(m, 'Mittelwert', d.u), numIn(md, 'Median', d.u), numIn(sw, 'Spannweite', d.u)],
        hints: ['Ordne die Werte: ' + list(s) + '.', 'Mittelwert: ' + sum(v) + ' : ' + n + '. Median: der 4. Wert der geordneten Liste.', 'Spannweite: ' + s[n - 1] + ' − ' + s[0] + '.'],
        solution: 'Mittelwert: ' + sum(v) + ' : 7 = ' + fmt(m) + U(d) + '. Median: ' + md + U(d) + '. Spannweite: ' + s[n - 1] + ' − ' + s[0] + ' = ' + sw + U(d) + '.' + dotplot(v, { lo: d.lo, hi: d.hi, mean: m, median: md }),
        verify: function () { return Math.abs(median2(v) - md) < 1e-9 ? true : 'Median'; } };
    },
    tabmittel: function (lvl) {
      var vals = [0, 1, 2, 3, 4], h;
      for (var t = 0; t < 1000; t++) { h = vals.map(function (x) { return M.rnd(x >= 3 ? 1 : 2, x >= 3 ? 4 : 9); }); var N = sum(h), S = sum(h.map(function (c, i) { return c * vals[i]; })); if ((S * 10) % N === 0 && (S * 100) % N === 0) break; }
      var N2 = sum(h), S2 = sum(h.map(function (c, i) { return c * vals[i]; })), m = r3(S2 / N2);
      return { skill: 'Mittelwert aus Häufigkeitstabelle', level: 3, q: 'Die Klasse 7a hat aufgeschrieben, wie viele Geschwister jedes Kind hat:' + tab(['Geschwister', '0', '1', '2', '3', '4'], [['Anzahl Kinder'].concat(h)]) + 'Wie viele Geschwister hat ein Kind im Mittel? Runde nicht.',
        inputs: [numIn(m, 'Mittelwert')],
        hints: ['Wie viele Kinder sind es insgesamt? ' + h.join(' + ') + ' = ' + N2 + '.', 'Wie viele Geschwister sind es zusammen? Rechne Geschwisterzahl mal Anzahl: ' + h.map(function (c, i) { return vals[i] + ' · ' + c; }).join(' + ') + ' = ' + S2 + '.', 'Teile: ' + S2 + ' : ' + N2 + '.'],
        solution: 'Kinder: ' + N2 + '. Geschwister zusammen: ' + h.map(function (c, i) { return vals[i] + ' · ' + c; }).join(' + ') + ' = ' + S2 + '. Mittelwert: ' + S2 + ' : ' + N2 + ' = ' + fmt(m) + '.',
        mistakes: function (x) { var y = M.parseNum(x[0]); if (y === null) return null; if (Math.abs(y - N2 / 5) < 1e-9) return 'Du hast den Mittelwert der Anzahlen berechnet. Gesucht ist die mittlere Geschwisterzahl: Multipliziere jede Geschwisterzahl mit ihrer Anzahl.'; if (Math.abs(y - 2) < 1e-9 && Math.abs(m - 2) > 1e-9) return 'Du hast den Mittelwert von 0, 1, 2, 3, 4 berechnet. Die Werte kommen aber unterschiedlich oft vor.'; return null; },
        verify: function () { var all = []; h.forEach(function (c, i) { for (var k = 0; k < c; k++) all.push(vals[i]); }); return Math.abs(sum(all) / all.length - m) < 1e-9 ? true : 'Liste'; } };
    },
    ausreisser: function (lvl) {
      var base, v, out;
      for (var t = 0; t < 2000; t++) { base = []; for (var i = 0; i < 6; i++) base.push(M.rnd(8, 16)); out = M.pick([45, 50, 55, 60, 65]); v = M.shuffle(base.concat([out])); if (sum(v) % 7 === 0 && new Set(v).size >= 6 && sum(v) / 7 > Math.max.apply(null, base)) break; }
      var m = sum(v) / 7, md = median(v);
      return { skill: 'Ausreißer erkennen', level: 3, q: 'Sieben Jugendliche wurden gefragt, wie viel Taschengeld sie im Monat bekommen (in €):<br><b>' + list(v) + '</b><br>a) Berechne den Mittelwert.<br>b) Bestimme den Median.<br>c) Welcher Wert beschreibt besser, wie viel Taschengeld die meisten bekommen?',
        inputs: [numIn(m, 'a) Mittelwert', '€'), numIn(md, 'b) Median', '€'), { kind: 'mc', label: 'c) Besser geeignet ist', options: ['der Median, weil der Ausreißer ' + out + ' € ihn kaum beeinflusst', 'der Mittelwert, weil er alle Werte genau gleich berücksichtigt', 'die Spannweite, weil sie den größten Wert enthält'], answer: 0 }],
        hints: ['Mittelwert: Summe ' + sum(v) + ' geteilt durch 7.', 'Median: Ordne die Werte. Geordnet: ' + list(sorted(v)) + '. Der 4. Wert ist der Median.', 'Ein einzelner sehr großer Wert (' + out + ' €) zieht den Mittelwert nach oben. Der Median bleibt in der Mitte.'],
        solution: 'a) ' + sum(v) + ' : 7 = ' + fmt(m) + ' €. b) Geordnet: ' + list(sorted(v)) + '. Median: ' + md + ' €. c) Sechs von sieben bekommen höchstens 16 €. Der Mittelwert von ' + fmt(m) + ' € ist größer als fast alle Werte, weil der Ausreißer ' + out + ' € ihn nach oben zieht. Der Median beschreibt die Daten besser.' + dotplot(v, { mean: m, median: md, lo: 0, hi: 70 }),
        verify: function () { return m > sorted(v)[5] && Math.abs(median2(v) - md) < 1e-9 ? true : 'Ausreißer zu schwach'; } };
    },
    begriff: function (lvl) {
      var items = M.shuffle([
        ['Die Hälfte der Werte ist kleiner oder gleich diesem Wert, die andere Hälfte größer oder gleich.', 1],
        ['Man addiert alle Werte und teilt durch ihre Anzahl.', 0],
        ['Man rechnet: größter Wert minus kleinster Wert.', 2],
        ['Wenn alle gleich viel hätten, hätte jeder so viel.', 0],
        ['Er zeigt, wie weit die Werte auseinanderliegen.', 2],
        ['Er steht in der Mitte der geordneten Liste.', 1]])[0];
      var opts = ['Mittelwert', 'Median', 'Spannweite'];
      return { skill: 'Kennwerte unterscheiden', level: 1, q: 'Welcher Kennwert ist gemeint?<br><b>„' + items[0] + '“</b>', inputs: [{ kind: 'mc', label: 'Kennwert', options: opts, answer: items[1] }],
        hints: ['Der Mittelwert verteilt die Summe gleichmäßig auf alle.', 'Der Median ist der mittlere Wert der geordneten Liste.', 'Die Spannweite ist ein Abstand: größter minus kleinster Wert.'],
        solution: 'Gemeint ist der ' + opts[items[1]] + '.' };
    },
    fehlend: function () {
      for (var t = 0; t < 500; t++) {
        var n = M.pick([4, 5]), m1 = M.rnd(10, 18), m2 = m1 + M.pick([1, 2]), x = (n + 1) * m2 - n * m1;
        if (x > 30) continue;
        return { skill: 'Fehlenden Wert berechnen', level: 3, q: 'Tim hat in den ersten ' + n + ' Basketballspielen der Saison im Mittel <b>' + m1 + ' Punkte</b> pro Spiel erzielt. Nach dem ' + (n + 1) + '. Spiel liegt sein Mittelwert bei <b>' + m2 + ' Punkten</b>.<br>a) Wie viele Punkte hatte Tim nach ' + n + ' Spielen insgesamt?<br>b) Wie viele Punkte hat er im ' + (n + 1) + '. Spiel erzielt?',
          inputs: [numIn(n * m1, 'a) Punkte nach ' + n + ' Spielen'), numIn(x, 'b) Punkte im ' + (n + 1) + '. Spiel')],
          hints: ['Mittelwert · Anzahl = Summe. Nach ' + n + ' Spielen: ' + n + ' · ' + m1 + '.', 'Nach ' + (n + 1) + ' Spielen ist die Summe ' + (n + 1) + ' · ' + m2 + ' = ' + (n + 1) * m2 + '.', 'Der Unterschied der Summen sind die Punkte im letzten Spiel: ' + (n + 1) * m2 + ' − ' + n * m1 + '.'],
          solution: 'a) ' + n + ' · ' + m1 + ' = ' + n * m1 + ' Punkte. b) Nach ' + (n + 1) + ' Spielen: ' + (n + 1) + ' · ' + m2 + ' = ' + (n + 1) * m2 + ' Punkte. Im ' + (n + 1) + '. Spiel: ' + (n + 1) * m2 + ' − ' + n * m1 + ' = ' + x + ' Punkte. Probe: (' + n * m1 + ' + ' + x + ') : ' + (n + 1) + ' = ' + m2 + '.',
          mistakes: function (v) { var y = M.parseNum(v[1]); if (y === m2) return 'Der neue Mittelwert ist nicht die Punktzahl im letzten Spiel. Rechne mit den Summen.'; if (y === m2 - m1) return 'Das ist nur, um wie viel der Mittelwert gestiegen ist. Rechne mit den Summen.'; return null; },
          verify: function () { return (n * m1 + x) / (n + 1) === m2 ? true : 'Probe'; } };
      }
    }
  };

  return {
    id: '027', title: 'Daten erheben und auswerten', bereich: 'Daten', minutes: '45 bis 60',
    vorkenntnisse: 'Brüche und Prozent, schriftliches Rechnen',
    lead: 'Wie kommt man mit dem Bus, wie weit wirft die Klasse, wie viel Taschengeld ist normal? Du sammelst Daten, ordnest sie und beschreibst sie mit Kennwerten.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/notqFpwVAts', title: 'Urliste, Strichliste und Häufigkeitstabelle', ch: 'Lehrerschmidt' }, html: '<p>Die Klasse 7b möchte wissen, wie lange ihre Mitglieder am Wochenende draußen spielen oder Sport treiben. Jede Person schreibt ihre Zeit in Stunden auf einen Zettel.</p><p class="note">Wie kann man die vielen Zettel übersichtlich darstellen? Und mit welcher Zahl kann man beschreiben, wie viel Zeit „typisch“ ist?</p><p>In diesem Modul lernst du, Daten mit einer <b>Strichliste</b> zu erfassen, <b>Häufigkeiten</b> zu bestimmen und Daten mit <b>Mittelwert, Median und Spannweite</b> zu beschreiben.</p>' },
    ziele: ['Ich erfasse Daten mit einer Strichliste und bestimme absolute Häufigkeiten.', 'Ich berechne relative Häufigkeiten als Bruch, Dezimalzahl und in Prozent.', 'Ich berechne den Mittelwert einer Datenreihe.', 'Ich bestimme Median und Spannweite.', 'Ich entscheide, welcher Kennwert die Daten gut beschreibt.'],
    fachwoerter: [['Absolute Häufigkeit', 'Wie oft ein Ergebnis vorkommt, zum Beispiel 7-mal.'], ['Relative Häufigkeit', 'Anteil an allen Ergebnissen: absolute Häufigkeit : Gesamtzahl, zum Beispiel 7 von 25 = 28 %.'], ['Mittelwert', 'Summe aller Werte geteilt durch die Anzahl der Werte (arithmetisches Mittel).'], ['Median', 'Der mittlere Wert, wenn man die Werte der Größe nach ordnet (Zentralwert).'], ['Spannweite', 'Größter Wert minus kleinster Wert.']],
    diagnose: [
      { q: 'Wie viel Prozent sind ' + fh(F(3, 4), true) + '?', options: ['75 %', '34 %', '0,75 %', 'Weiß ich noch nicht'], answer: 0, why: fh(F(3, 4), true) + ' = ' + fh(F(75, 100), true) + ' = 75 %.', review: 'Brüche in Prozent umwandeln (Modul 016)' },
      { q: 'Kürze ' + fh(F(12, 20), true) + ' vollständig.', options: [fh(F(3, 5), true), fh(F(6, 10), true), fh(F(2, 3), true), 'Weiß ich noch nicht'], answer: 0, why: '12 und 20 haben den größten gemeinsamen Teiler 4: ' + fh(F(3, 5), true) + '.', review: 'Brüche kürzen' },
      { q: 'Was ist 156 : 6?', options: ['26', '25', '31', 'Weiß ich noch nicht'], answer: 0, why: '6 · 26 = 156.', review: 'Schriftlich dividieren' },
      { q: 'Ordne der Größe nach: 2,5; 2,05; 2,45', options: ['2,05 &lt; 2,45 &lt; 2,5', '2,5 &lt; 2,05 &lt; 2,45', '2,05 &lt; 2,5 &lt; 2,45', 'Weiß ich noch nicht'], answer: 0, why: 'Vergleiche Stelle für Stelle: 2,05 &lt; 2,45 &lt; 2,50.', review: 'Dezimalzahlen vergleichen (Modul 002)' }],
    erklaerung:
      '<h3>1. Daten erfassen: Strichliste und Häufigkeiten</h3><p>Bei einer Umfrage machst du für jede Antwort einen Strich. Den fünften Strich ziehst du quer, so kannst du schnell in Fünferschritten zählen.</p>' +
      tab(['Schulweg', 'Strichliste', 'absolute Häufigkeit', 'relative Häufigkeit'], [['Bus', tally(10), '10', fh(F(10, 25), true) + ' = 40 %'], ['Fahrrad', tally(8), '8', fh(F(8, 25), true) + ' = 32 %'], ['zu Fuß', tally(7), '7', fh(F(7, 25), true) + ' = 28 %'], ['gesamt', '', '25', '100 %']]) +
      '<div class="merk"><b>Merke:</b> <b>relative Häufigkeit = absolute Häufigkeit : Gesamtzahl</b><br>Alle relativen Häufigkeiten zusammen ergeben 1, also 100 %.</div>' +
      '<h3>2. Kennwerte einer Datenreihe</h3><p>Fünf Kinder werfen einen Ball: 18 m, 25 m, 21 m, 30 m, 21 m.</p>' +
      '<ul><li><b>Mittelwert:</b> (18 + 25 + 21 + 30 + 21) : 5 = 115 : 5 = 23 m.</li><li><b>Median:</b> Geordnet: 18; 21; <b>21</b>; 25; 30. Der mittlere Wert ist 21 m.</li><li><b>Spannweite:</b> 30 m − 18 m = 12 m.</li></ul>' +
      dotplot([18, 25, 21, 30, 21], { lo: 15, hi: 32, mean: 23, median: 21 }) +
      '<div class="merk"><b>Merke:</b><br><b>Mittelwert</b> = Summe aller Werte : Anzahl der Werte<br><b>Median</b> = mittlerer Wert der geordneten Liste. Bei einer geraden Anzahl liegt er in der Mitte zwischen den beiden mittleren Werten.<br><b>Spannweite</b> = größter Wert − kleinster Wert</div>' +
      '<h3>3. Welcher Kennwert passt?</h3><p>Ein einzelner sehr großer oder sehr kleiner Wert heißt <b>Ausreißer</b>. Er verändert den Mittelwert stark, den Median kaum. Bei Ausreißern beschreibt der Median die Daten oft besser.</p>' +
      '<p class="note"><b>Tipp:</b> Beim Median immer zuerst ordnen. Bei 6 Werten ist der Median (3. Wert + 4. Wert) : 2.</p>',
    entdecken: {
      html: '<p>Sieben Kinder haben beim Basketball je 20-mal geworfen. Die Punkte zeigen ihre Treffer. Verändere die Treffer von Tim und Ali (orange).</p><div class="ctl"><label>Tim: <b id="v_t"></b> Treffer <input type="range" id="r_t" min="0" max="20" step="1" value="9"></label><label>Ali: <b id="v_a"></b> Treffer <input type="range" id="r_a" min="0" max="20" step="1" value="12"></label></div><div id="e_plot"></div><div id="e_res"></div><p class="note">Was passiert mit Mittelwert und Median, wenn Tim nur 0 oder alle 20 Würfe trifft? Welcher Wert reagiert stärker?</p>',
      init: function (root, done) {
        var n = 0, fix = [8, 11, 10, 13, 9];
        function draw() {
          var t = +root.querySelector('#r_t').value, a = +root.querySelector('#r_a').value, v = fix.concat([t, a]), s = sorted(v), m = sum(v) / 7, md = median(v);
          root.querySelector('#v_t').textContent = t; root.querySelector('#v_a').textContent = a;
          root.querySelector('#e_plot').innerHTML = dotplot(v, { lo: 0, hi: 20, mean: m, median: md, mark: [5, 6] });
          root.querySelector('#e_res').innerHTML = '<p>Geordnet: ' + list(s) + '</p><p><b>Mittelwert:</b> ' + sum(v) + ' : 7 ' + (sum(v) % 7 ? '≈ ' : '= ') + fmt(f1(m)) + ' &nbsp; <b>Median:</b> ' + md + ' &nbsp; <b>Spannweite:</b> ' + s[6] + ' − ' + s[0] + ' = ' + (s[6] - s[0]) + '</p>';
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Ein extremer Wert verändert den Mittelwert und die Spannweite deutlich. Der Median ändert sich kaum, er hängt nur von der Mitte der geordneten Liste ab.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Sprungweiten auswerten', q: 'Beim Weitsprung erreichen sechs Kinder diese Weiten (in cm): 310; 285; 342; 298; 330; 305. Bestimme Mittelwert, Median und Spannweite.',
      steps: ['Ordnen: 285; 298; 305; 310; 330; 342.', 'Mittelwert: (285 + 298 + 305 + 310 + 330 + 342) : 6 = 1870 : 6 ≈ 311,7 cm.', 'Median: 6 Werte, also zwei mittlere Werte 305 und 310. (305 + 310) : 2 = 307,5 cm.', 'Spannweite: 342 − 285 = 57 cm.', 'Kontrolle: Mittelwert und Median liegen zwischen dem kleinsten und dem größten Wert. Passt!'] },
    tasks: { gen: gen, plan: { G: ['begriff:1', 'strich:1', 'mittelwert:1', 'median:1'], S: ['strich:2', 'relH:2', 'mittelwert:2', 'median:2', 'spannweite:2'], E: ['relH:2', 'mittelwert:2', 'median:3', 'kennwerte:2', 'tabmittel:3', 'ausreisser:3'] },
      extra: 'fehlend', test: ['strich:2', 'relH:2', 'mittelwert:2', 'median:2', 'spannweite:2', 'begriff:2'] },
    lerncheck: ['Ich werte Strichlisten aus und bestimme Häufigkeiten.', 'Ich berechne relative Häufigkeiten in Prozent.', 'Ich berechne Mittelwert, Median und Spannweite.', 'Ich erkenne Ausreißer und wähle einen passenden Kennwert.']
  };
})();
