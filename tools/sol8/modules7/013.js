/* Modul 013 (Klasse 7) · Proportionale Zuordnungen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e', SEC = '#1d4ed8', GRID = '#d5ece7';
  function r2(x) { return Math.round(x * 100) / 100; }
  function f(x) { return M.fmtNum(r2(x)); }
  function eur(x) { x = r2(x); return (Number.isInteger(x) ? M.fmtNum(x) : M.fmtNum(x, 2)) + ' €'; }
  function tab(rows) { return '<div style="overflow-x:auto;max-width:calc(100vw - 72px)"><table class="tab">' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  /* Koordinatensystem im 1. Quadranten */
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
    (o.points || []).forEach(function (p) {
      g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + (p[2] || ACC) + '" stroke="#fff" stroke-width="1.5"/>';
      if (p[3]) { var lft = X(p[0]) > W / 2; g += '<text x="' + (X(p[0]) + (lft ? -9 : 9)) + '" y="' + (Y(p[1]) + (lft ? -8 : 16)) + '" font-size="12" font-weight="700" text-anchor="' + (lft ? 'end' : 'start') + '" fill="' + (p[2] || ACC) + '">' + p[3] + '</text>'; }
    });
    return g + '</svg>';
  }
  function nice(ymax) { var steps = [1, 2, 5, 10, 20, 25, 50]; for (var i = 0; i < steps.length; i++) if (ymax / steps[i] <= 10) return steps[i]; return 100; }

  var CTX = [
    { x: 'Menge (kg)', y: 'Preis (€)', ks: [1.5, 2, 2.5, 3, 3.5, 4], money: true, item: 'Äpfel', ux: 'kg', unitK: '€ pro kg', sx: function (x) { return f(x) + ' kg Äpfel'; } },
    { x: 'Anzahl Hefte', y: 'Preis (€)', ks: [0.8, 1.2, 1.5, 2.5], money: true, item: 'Hefte', ux: 'Hefte', unitK: '€ pro Heft', sx: function (x) { return x + ' Hefte'; } },
    { x: 'Arbeitszeit (h)', y: 'Lohn (€)', ks: [12, 12.5, 13, 14], money: true, item: 'Lohn', ux: 'h', unitK: '€ pro Stunde', sx: function (x) { return x + ' Stunden Arbeit'; } },
    { x: 'Anzahl Packungen', y: 'Anzahl Stifte', ks: [6, 8, 10, 12], money: false, item: 'Stifte', ux: 'Packungen', unitK: 'Stifte pro Packung', sx: function (x) { return x + ' Packungen'; } },
    { x: 'Fahrzeit (min)', y: 'Strecke (km)', ks: [0.5, 1.5, 2], money: false, item: 'Strecke', ux: 'min', unitK: 'km pro Minute', sx: function (x) { return x + ' Minuten Fahrt'; } }];
  function yfmt(c, y) { return c.money ? M.fmtNum(r2(y), 2) : f(y); }
  function yUnit(c) { return c.money ? '€' : c.item === 'Strecke' ? 'km' : ''; }
  function propTable(c, k, xs, hideIdx) {
    return tab([[c.x].concat(xs.map(function (x) { return M.fmtNum(x); })), [c.y].concat(xs.map(function (x, i) { return i === hideIdx ? '<b style="color:#b91c1c">?</b>' : yfmt(c, k * x); }))]);
  }
  function quotLine(c, xs, ys) { return xs.map(function (x, i) { return yfmt(c, ys[i]) + ' : ' + M.fmtNum(x) + ' = ' + yfmt(c, ys[i] / x); }).join(', '); }

  var PROP = ['Anzahl gleicher Brötchen → Gesamtpreis', 'Getankte Liter Benzin → Preis an der Zapfsäule', 'Arbeitszeit in Stunden → Lohn bei festem Stundenlohn', 'Anzahl Eierpackungen mit je 10 Eiern → Anzahl Eier', 'Anzahl gleich schwerer Kisten → Gesamtgewicht'];
  var NONPROP = ['Alter eines Kindes → Körpergröße', 'Gefahrene Kilometer → Taxipreis mit Grundgebühr', 'Anzahl der Maler → Zeit für das Streichen eines Zimmers', 'Uhrzeit → Temperatur an einem Sommertag', 'Telefonminuten → Kosten bei einer Flatrate', 'Anzahl der Mitglieder → Beitrag pro Person bei festen Vereinskosten', 'Anzahl Personen → Eintrittspreis mit Familienrabatt'];

  var gen = {
    luecke: function (lvl) {
      var c = M.pick(CTX), k = M.pick(c.ks), xs, hide;
      if (lvl <= 1) { var a = M.rnd(1, 3); xs = [a, 2 * a, 3 * a, M.pick([4, 5]) * a]; hide = M.rnd(1, 3); }
      else { xs = M.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort(function (p, q) { return p - q; }); hide = M.rnd(1, 3); }
      var xm = xs[hide], ans = r2(k * xm), known = xs.filter(function (x, i) { return i !== hide; });
      var base = known[0], by = r2(k * base);
      var hint2 = (xm % base === 0) ? M.fmtNum(xm) + ' ist das ' + (xm / base) + '-Fache von ' + M.fmtNum(base) + '. Also ist auch der y-Wert das ' + (xm / base) + '-Fache: ' + yfmt(c, by) + ' · ' + (xm / base) + '.' : 'Rechne zuerst den Wert für 1: ' + yfmt(c, by) + ' : ' + M.fmtNum(base) + ' = ' + yfmt(c, k) + '.';
      return { skill: 'Fehlenden Wert ergänzen', q: 'Die Zuordnung <b>' + c.x + ' → ' + c.y + '</b> ist proportional. Ergänze den fehlenden Wert.' + propTable(c, k, xs, hide),
        inputs: [{ kind: 'num', answer: ans, tol: c.money ? 0.005 : 1e-9, label: 'Fehlender Wert', unit: yUnit(c) }],
        hints: ['Bei einer proportionalen Zuordnung gilt: Zum Doppelten gehört das Doppelte, zum Dreifachen das Dreifache.', hint2, 'Alle Quotienten y : x sind gleich, hier ' + yfmt(c, k) + '. Rechne ' + yfmt(c, k) + ' · ' + M.fmtNum(xm) + '.'],
        solution: 'Quotient: ' + yfmt(c, by) + ' : ' + M.fmtNum(base) + ' = ' + yfmt(c, k) + '. Fehlender Wert: ' + yfmt(c, k) + ' · ' + M.fmtNum(xm) + ' = <b>' + yfmt(c, ans) + (yUnit(c) ? ' ' + yUnit(c) : '') + '</b>.',
        mistakes: function (v) {
          var x = M.parseNum(v[0]); if (x === null) return null;
          for (var i = 0; i < known.length; i++) if (Math.abs(x - r2(k * known[i] + xm - known[i])) < 1e-6 && Math.abs(x - ans) > 1e-6) return 'Du hast den Unterschied der x-Werte addiert. Bei proportionalen Zuordnungen wird nicht addiert, sondern vervielfacht: Zum Doppelten gehört das Doppelte.';
          if (Math.abs(x - r2(xm / k)) < 1e-6 && Math.abs(x - ans) > 1e-6) return 'Du hast durch den Faktor geteilt. Der y-Wert ist x mal Faktor.';
          return null;
        },
        verify: function () { var q = by / base; return Math.abs(q * xm - ans) < 1e-6 && Math.abs(ans / xm - k) < 1e-9 ? true : 'Wert passt nicht'; } };
    },
    quotient: function (lvl) {
      var c = M.pick(CTX), k = M.pick(c.ks), xs = M.shuffle([2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort(function (p, q) { return p - q; });
      var ys = xs.map(function (x) { return r2(k * x); });
      return { skill: 'Proportionalitätsfaktor bestimmen', q: 'Die Tabelle gehört zu einer proportionalen Zuordnung. Berechne den Quotienten y : x. Er heißt <b>Proportionalitätsfaktor</b>.' + propTable(c, k, xs, -1),
        inputs: [{ kind: 'num', answer: k, tol: c.money ? 0.005 : 1e-9, label: 'Faktor', unit: c.unitK }],
        hints: ['Teile einen y-Wert durch den zugehörigen x-Wert.', 'Zum Beispiel: ' + yfmt(c, ys[0]) + ' : ' + xs[0] + '.', 'Kontrolle mit einem zweiten Paar: ' + yfmt(c, ys[1]) + ' : ' + xs[1] + ' muss dasselbe ergeben.'],
        solution: quotLine(c, xs, ys) + '. Alle Quotienten sind gleich. Der Proportionalitätsfaktor ist <b>' + f(k) + '</b> (' + c.unitK + ').',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - r2(xs[0] / ys[0])) < 0.006 && Math.abs(x - k) > 0.006) return 'Du hast x : y gerechnet. Der Faktor ist y : x, also der y-Wert geteilt durch den x-Wert.'; return null; },
        verify: function () { return ys.every(function (y, i) { return Math.abs(y / xs[i] - k) < 1e-9; }) || 'Quotienten ungleich'; } };
    },
    pruefen: function (lvl) {
      var c = M.pick(CTX), k = M.pick(c.ks), xs = M.shuffle([1, 2, 3, 4, 5, 6, 8]).slice(0, 4).sort(function (p, q) { return p - q; });
      var yes = Math.random() < 0.5, ys = xs.map(function (x) { return r2(k * x); }), how = '';
      if (!yes) {
        if (Math.random() < 0.5) { var b = c.money ? M.pick([1, 2, 0.5]) : M.pick([2, 3, 4]); ys = xs.map(function (x) { return r2(k * x + b); }); how = 'grund'; }
        else { var j = M.rnd(1, 3), d = c.money ? M.pick([0.5, 1, -0.5]) : M.pick([1, 2, -1]); ys[j] = r2(ys[j] + d); how = 'einer'; }
      }
      var qs = ys.map(function (y, i) { return r2(y / xs[i]); });
      var tb = tab([[c.x].concat(xs.map(String)), [c.y].concat(ys.map(function (y) { return yfmt(c, y); }))]);
      var qtxt = ys.map(function (y, i) { return yfmt(c, y) + ' : ' + xs[i] + ' ' + (Math.abs(y / xs[i] - qs[i]) < 1e-9 ? '=' : '≈') + ' ' + f(qs[i]); }).join('; ');
      return { skill: 'Proportionalität prüfen', q: 'Ist die Zuordnung <b>' + c.x + ' → ' + c.y + '</b> proportional? Prüfe mit den Quotienten.' + tb,
        inputs: [{ kind: 'mc', label: 'Entscheide', options: ['Ja, die Zuordnung ist proportional.', 'Nein, die Zuordnung ist nicht proportional.'], answer: yes ? 0 : 1 }],
        hints: ['Berechne für jedes Wertepaar den Quotienten y : x.', 'Erstes Paar: ' + yfmt(c, ys[0]) + ' : ' + xs[0] + ' ' + (Math.abs(ys[0] / xs[0] - qs[0]) < 1e-9 ? '=' : '≈') + ' ' + f(qs[0]) + '. Rechne die anderen genauso.', 'Proportional ist die Zuordnung nur, wenn <b>alle</b> Quotienten gleich sind.'],
        solution: qtxt + '. ' + (yes ? 'Alle Quotienten sind gleich. Die Zuordnung ist <b>proportional</b>.' : 'Die Quotienten sind nicht alle gleich. Die Zuordnung ist <b>nicht proportional</b>.' + (how === 'grund' ? ' Hier steckt ein fester Grundbetrag mit drin.' : '')),
        verify: function () { var allEq = ys.every(function (y, i) { return Math.abs(y * xs[0] - ys[0] * xs[i]) < 1e-9; }); return allEq === yes || 'Prüfung falsch'; } };
    },
    graph: function (lvl) {
      var k = M.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), xmax = 10, ymax = k * xmax, ys = nice(ymax);
      var cands = []; for (var x = 2; x <= 9; x++) if (Math.abs((k * x) / ys - Math.round(k * x / ys)) < 1e-9) cands.push(x);
      if (cands.length < 2) return gen.graph(lvl);
      var xa = M.pick(cands), ya = k * xa, item = M.pick([['Menge (kg)', 'Preis (€)', '€', 'kg'], ['Zeit (h)', 'Strecke (km)', 'km', 'h'], ['Anzahl', 'Preis (€)', '€', 'Stück']]);
      var svg = plot({ xmax: xmax, ymax: ymax, xstep: 1, ystep: ys, ylabStep: ys * (ymax / ys > 6 ? 2 : 1), xlab: item[0], ylab: item[1], lines: [{ k: k }], points: [[xa, ya]] });
      var inputs = [{ kind: 'num', answer: ya, label: 'a) y-Wert für x = ' + xa, unit: item[2] }];
      if (lvl >= 2) inputs.push({ kind: 'num', answer: k, label: 'b) Faktor y : x' });
      return { skill: 'Ursprungsgerade lesen', q: 'Der Graph gehört zu einer proportionalen Zuordnung.<br>a) Lies den y-Wert am markierten Punkt bei x = ' + xa + ' ab.' + (lvl >= 2 ? '<br>b) Berechne den Proportionalitätsfaktor.' : '') + svg,
        inputs: inputs,
        hints: ['Gehe bei x = ' + xa + ' senkrecht nach oben bis zum Punkt und dann waagerecht zur y-Achse.', 'Ein Kästchen in y-Richtung bedeutet hier ' + ys + ' ' + item[2] + '.', 'Für den Faktor rechnest du y : x = ' + M.fmtNum(ya) + ' : ' + xa + '.'],
        solution: 'Am Punkt liest du y = ' + M.fmtNum(ya) + ' ab.' + (lvl >= 2 ? ' Faktor: ' + M.fmtNum(ya) + ' : ' + xa + ' = ' + f(k) + '. Für x = 1 ist y = ' + f(k) + '.' : ''),
        mistakes: function (v) { var a = M.parseNum(v[0]); if (a !== null && Math.abs(a - xa) < 1e-9 && xa !== ya) return 'Du hast den x-Wert angegeben. Lies an der senkrechten Achse (y-Achse) ab.'; return null; },
        verify: function () { return Math.abs(ya / xa - k) < 1e-9 || 'Faktor falsch'; } };
    },
    graphwahl: function () {
      var types = M.shuffle(['inter', 'curve', 'hyper', 'flat']).slice(0, 2).concat(['prop']), order = M.shuffle(types);
      function mini(t, ox) {
        var s = '<g transform="translate(' + ox + ',10)"><rect x="0" y="0" width="100" height="100" fill="#fff" stroke="' + GRID + '"/>';
        for (var i = 20; i < 100; i += 20) s += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="100" stroke="' + GRID + '"/><line x1="0" y1="' + i + '" x2="100" y2="' + i + '" stroke="' + GRID + '"/>';
        s += '<line x1="0" y1="100" x2="104" y2="100" stroke="#1c1830" stroke-width="1.5"/><line x1="0" y1="100" x2="0" y2="-4" stroke="#1c1830" stroke-width="1.5"/>';
        var d = '';
        if (t === 'prop') d = 'M0 100 L95 15';
        if (t === 'inter') d = 'M0 70 L95 10';
        if (t === 'flat') d = 'M0 40 L95 40';
        if (t === 'curve') { d = 'M0 100'; for (var x = 5; x <= 95; x += 5) d += ' L' + x + ' ' + (100 - x * x / 100).toFixed(1); }
        if (t === 'hyper') { d = 'M12 ' + (100 - 1000 / 12).toFixed(1); for (var x2 = 15; x2 <= 95; x2 += 5) d += ' L' + x2 + ' ' + (100 - 1000 / x2).toFixed(1); }
        return s + '<path d="' + d + '" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/></g>';
      }
      var names = ['A', 'B', 'C'], svg = '<svg class="viz" viewBox="0 0 360 140" role="img" aria-label="Drei Graphen A, B und C" style="max-width:420px">';
      order.forEach(function (t, i) { svg += mini(t, 12 + i * 120) + '<text x="' + (62 + i * 120) + '" y="134" font-size="14" font-weight="700" text-anchor="middle" fill="#1c1830">' + names[i] + '</text>'; });
      svg += '</svg>';
      var idx = order.indexOf('prop'), why = { inter: 'beginnt nicht im Ursprung', curve: 'ist keine Gerade', hyper: 'ist eine Kurve und fällt', flat: 'ist waagerecht und beginnt nicht im Ursprung' };
      return { skill: 'Graph einer proportionalen Zuordnung', level: 1, q: 'Welcher Graph gehört zu einer <b>proportionalen</b> Zuordnung?' + svg,
        inputs: [{ kind: 'mc', label: 'Wähle', options: ['Graph A', 'Graph B', 'Graph C'], answer: idx }],
        hints: ['Der Graph einer proportionalen Zuordnung ist eine Gerade.', 'Diese Gerade geht durch den Ursprung, also durch den Punkt (0 | 0).', 'Prüfe bei jedem Graphen: Ist es eine Gerade? Beginnt sie unten links in der Ecke?'],
        solution: 'Graph ' + names[idx] + ' ist eine Gerade durch den Ursprung (0 | 0). ' + order.map(function (t, i) { return t === 'prop' ? '' : 'Graph ' + names[i] + ' ' + why[t] + '.'; }).join(' ') };
    },
    situation: function () {
      var right = M.pick(PROP), wrong = M.shuffle(NONPROP).slice(0, 3), opts = M.shuffle([right].concat(wrong));
      return { skill: 'Proportionale Situationen erkennen', level: 1, q: 'Welche Zuordnung ist <b>proportional</b>?',
        inputs: [{ kind: 'mc', label: 'Wähle', options: opts, answer: opts.indexOf(right) }],
        hints: ['Frage dich: Gehört zum Doppelten auch genau das Doppelte?', 'Achtung bei Grundgebühren und festen Beträgen: Dann gehört zu 0 nicht 0.', '„Je mehr, desto mehr“ allein reicht nicht. Es muss genau das Doppelte, Dreifache sein.'],
        solution: '<b>' + right + '</b> ist proportional: Doppelt so viel ergibt genau das Doppelte. Bei den anderen stimmt das nicht, zum Beispiel wegen eines festen Grundbetrags, weil sich der Wert verringert oder weil es gar keine feste Regel gibt.' };
    },
    gleichung: function () {
      var c = M.pick(CTX), k = M.pick(c.ks), xs = M.shuffle([2, 3, 4, 5, 6]).slice(0, 3).sort(function (p, q) { return p - q; });
      return { skill: 'Zuordnungsvorschrift y = k · x', level: 3, src: k + '*x', q: 'Die Zuordnung <b>' + c.x + ' → ' + c.y + '</b> ist proportional.' + propTable(c, k, xs, -1) + 'Gib die Zuordnungsvorschrift an. Schreibe sie in der Form y = k · x.',
        inputs: [{ kind: 'term', label: 'y =', answer: k + 'x', placeholder: 'z. B. 4x oder 1,5x' }],
        hints: ['Der Faktor k ist der Quotient y : x.', 'k = ' + yfmt(c, k * xs[0]) + ' : ' + xs[0] + ' = ' + f(k) + '.', 'Setze k ein: y = ' + f(k) + ' · x. Du kannst auch ' + f(k) + 'x schreiben.'],
        solution: 'k = ' + yfmt(c, k * xs[0]) + ' : ' + xs[0] + ' = ' + f(k) + '. Also <b>y = ' + f(k) + ' · x</b>. Probe: ' + f(k) + ' · ' + xs[2] + ' = ' + yfmt(c, k * xs[2]) + '. Stimmt mit der Tabelle überein.',
        mistakes: function (v) { if (M.termValid(v[0]) && M.termEq(v[0], '(1/' + k + ')*x')) return 'Du hast x : y gerechnet. Der Faktor ist y : x.'; return null; } };
    },
    fehler: function () {
      var c = M.pick(CTX.filter(function (z) { return z.money; })), k = M.pick(c.ks), xs = [1, 2, 3, 5, 8]; if (Math.random() < 0.5) xs = [2, 3, 4, 6, 10];
      var j = M.rnd(1, 4), ys = xs.map(function (x) { return r2(k * x); }), right = ys[j], d = M.pick([0.5, 1, 1.5, -0.5, -1]);
      ys[j] = r2(ys[j] + d);
      return { skill: 'Fehler in einer Tabelle finden', level: 3, q: 'Lena hat eine Tabelle für eine proportionale Zuordnung angelegt. Ein y-Wert ist falsch.' + tab([[c.x].concat(xs.map(String)), [c.y].concat(ys.map(function (y) { return yfmt(c, y); }))]) + 'a) Bei welchem x-Wert steht der falsche y-Wert?<br>b) Wie muss der richtige y-Wert heißen?',
        inputs: [{ kind: 'num', answer: xs[j], label: 'a) x =' }, { kind: 'num', answer: right, tol: 0.005, label: 'b) richtiger Wert', unit: '€' }],
        hints: ['Berechne alle Quotienten y : x. Einer fällt aus der Reihe.', 'Der Quotient, der viermal vorkommt, ist der Proportionalitätsfaktor: ' + f(k) + '.', 'Der richtige Wert ist ' + f(k) + ' · ' + xs[j] + '.'],
        solution: 'Quotienten: ' + ys.map(function (y, i) { var q = y / xs[i]; return yfmt(c, y) + ' : ' + xs[i] + (Math.abs(q - r2(q)) < 1e-9 ? ' = ' : ' ≈ ') + f(q); }).join('; ') + '. Nur bei x = ' + xs[j] + ' passt der Quotient nicht. Richtig: ' + f(k) + ' · ' + xs[j] + ' = <b>' + eur(right) + '</b>.',
        verify: function () { var bad = ys.filter(function (y, i) { return Math.abs(y / xs[i] - k) > 1e-9; }); return bad.length === 1 || 'nicht genau ein Fehler'; } };
    }
  };

  var tExample = plot({ xmax: 6, ymax: 12, xstep: 1, ystep: 1, ylabStep: 2, xlab: 'Menge (kg)', ylab: 'Preis (€)', lines: [{ k: 2 }], points: [[1, 2], [2, 4], [3, 6], [5, 10]] , label: 'Ursprungsgerade für den Preis von Äpfeln' });

  return {
    id: '013', title: 'Proportionale Zuordnungen', bereich: 'Zuordnungen', minutes: '45 bis 60',
    vorkenntnisse: 'Zuordnungen in Tabellen und Graphen, Multiplizieren und Dividieren mit Dezimalzahlen',
    lead: 'Doppelt so viele Brötchen kosten doppelt so viel. Du lernst, woran du proportionale Zuordnungen erkennst: an der Tabelle, am Quotienten und am Graphen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/MT3hVo_BfT0', title: 'Proportionale Zuordnung', ch: 'Lehrerschmidt' }, html: '<p>Auf dem Wochenmarkt kostet <b>1 kg Äpfel 2 €</b>. Emma kauft 3 kg, ihr Bruder kauft 6 kg. Am Nachbarstand gibt es einen Korb für <b>5 € Pfand</b> und dazu <b>1,50 € pro kg</b>.</p><p class="note">Bei welchem Stand bezahlst du für die doppelte Menge genau den doppelten Preis? Rechne für 2 kg und 4 kg nach.</p><p>Zuordnungen, bei denen zum Doppelten immer das Doppelte gehört, haben einen eigenen Namen. Du lernst sie jetzt genau kennen.</p>' },
    ziele: ['Ich erkenne proportionale Zuordnungen: Zum Doppelten gehört das Doppelte.', 'Ich prüfe mit der Quotientengleichheit, ob eine Tabelle proportional ist.', 'Ich berechne den Proportionalitätsfaktor und ergänze fehlende Werte.', 'Ich erkenne den Graphen einer proportionalen Zuordnung als Ursprungsgerade.', 'Ich unterscheide proportionale Situationen von anderen Zuordnungen.'],
    fachwoerter: [['Proportionale Zuordnung', 'Zum Doppelten (Dreifachen, zur Hälfte) der Ausgangsgröße gehört das Doppelte (Dreifache, die Hälfte) der zugeordneten Größe.'], ['Quotient', 'Das Ergebnis einer Division, hier y : x.'], ['Proportionalitätsfaktor', 'Der immer gleiche Quotient y : x. Er gibt an, was zu x = 1 gehört.'], ['Ursprungsgerade', 'Eine Gerade, die durch den Ursprung (0 | 0) geht.']],
    diagnose: [
      { q: 'Was ergibt 3,5 · 4?', options: ['14', '12,5', '7,5', 'Weiß ich noch nicht'], answer: 0, why: '3 · 4 = 12 und 0,5 · 4 = 2, zusammen 14.', review: 'Dezimalzahlen multiplizieren' },
      { q: 'Was ergibt 18 : 4?', options: ['4,5', '4,2', '3,5', 'Weiß ich noch nicht'], answer: 0, why: '4 · 4,5 = 18.', review: 'Dividieren mit Dezimalergebnis' },
      { q: 'Welcher Punkt liegt 4 nach rechts und 2 nach oben vom Ursprung?', options: ['(4 | 2)', '(2 | 4)', '(4 | 0)', 'Weiß ich noch nicht'], answer: 0, why: 'Zuerst kommt der x-Wert (rechts), dann der y-Wert (oben).', review: 'Punkte im Koordinatensystem' },
      { q: 'Zuordnung „Anzahl Kinokarten → Gesamtpreis“. Was stimmt?', options: ['Je mehr Karten, desto höher der Preis.', 'Je mehr Karten, desto niedriger der Preis.', 'Der Preis bleibt immer gleich.', 'Weiß ich noch nicht'], answer: 0, why: 'Jede weitere Karte kostet zusätzlich Geld.', review: 'Zuordnungen beschreiben (je mehr, desto …)' }],
    erklaerung:
      '<h3>1. Zum Doppelten gehört das Doppelte</h3><p>1 kg Äpfel kostet 2 €. Dann kosten 2 kg 4 € und 3 kg 6 €. Verdoppelt (verdreifacht, halbiert) sich die Menge, verdoppelt (verdreifacht, halbiert) sich auch der Preis.</p>' +
      tab([['Menge (kg)', '1', '2', '3', '5'], ['Preis (€)', '2', '4', '6', '10']]) +
      '<div class="merk"><b>Merke:</b> Eine Zuordnung x → y heißt <b>proportional</b>, wenn zum Doppelten, Dreifachen, zur Hälfte von x auch das Doppelte, Dreifache, die Hälfte von y gehört.</div>' +
      '<h3>2. Quotientengleichheit</h3><p>Teilst du bei jedem Wertepaar y durch x, kommt immer dasselbe heraus: 2 : 1 = 4 : 2 = 6 : 3 = 10 : 5 = 2.</p>' +
      '<div class="merk"><b>Merke:</b> Bei einer proportionalen Zuordnung sind alle Quotienten <b>y : x gleich</b>. Dieser Quotient heißt <b>Proportionalitätsfaktor k</b>. Es gilt <b>y = k · x</b>. Der Faktor gibt an, was zu x = 1 gehört (hier 2 € pro kg).</div>' +
      '<p>So prüfst du eine Tabelle: Berechne alle Quotienten y : x. Sind alle gleich, ist die Zuordnung proportional. Ist auch nur einer anders, ist sie es nicht.</p>' +
      '<h3>3. Der Graph ist eine Ursprungsgerade</h3>' + tExample +
      '<div class="merk"><b>Merke:</b> Der Graph einer proportionalen Zuordnung ist eine <b>Gerade durch den Ursprung (0 | 0)</b>.</div>' +
      '<p class="note"><b>Achtung:</b> „Je mehr, desto mehr“ reicht nicht. Am zweiten Marktstand kosten 2 kg 5 € + 3 € = 8 €, aber 4 kg nur 5 € + 6 € = 11 €, nicht 16 €. Wegen des festen Pfands ist diese Zuordnung nicht proportional. Ihr Graph ist zwar eine Gerade, aber er beginnt bei 5 € und nicht im Ursprung.</p>',
    entdecken: {
      html: '<p>Stelle den Preis pro kg und die Menge ein. Beobachte die Tabelle, den Quotienten und den Graphen.</p><div class="ctl"><label>Preis pro kg: <b id="v_k"></b> <input type="range" id="r_k" min="0.5" max="4" step="0.5" value="1.5"></label><label>Menge: <b id="v_x"></b> <input type="range" id="r_x" min="1" max="10" step="1" value="3"></label></div><div id="e_t"></div><div id="e_g"></div><p class="big-math" id="e_q"></p><p class="note">Was passiert mit dem Preis, wenn du die Menge verdoppelst? Was passiert mit dem Quotienten?</p>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var k = +root.querySelector('#r_k').value, x = +root.querySelector('#r_x').value, y = k * x;
          root.querySelector('#v_k').textContent = eur(k); root.querySelector('#v_x').textContent = x + ' kg';
          var xs = [1, 2, 4, 5, 10];
          root.querySelector('#e_t').innerHTML = tab([['Menge (kg)'].concat(xs.map(String)), ['Preis (€)'].concat(xs.map(function (z) { return yfmt(CTX[0], k * z); })), ['y : x'].concat(xs.map(function () { return yfmt(CTX[0], k); }))]);
          root.querySelector('#e_g').innerHTML = plot({ xmax: 10, ymax: 40, xstep: 1, ystep: 5, ylabStep: 10, xlab: 'Menge (kg)', ylab: 'Preis (€)', lines: [{ k: k }], points: [[x, y, ACC, x + ' kg: ' + eur(y)]] });
          root.querySelector('#e_q').innerHTML = eur(y) + ' : ' + x + ' kg = ' + eur(k) + ' pro kg';
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Der Quotient Preis : Menge bleibt immer gleich, und alle Punkte liegen auf einer Geraden durch den Ursprung.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Ist das proportional?', q: 'Beim Bäcker kosten 3 Brötchen 1,20 €, 5 Brötchen 2,00 € und 8 Brötchen 3,20 €. Ist die Zuordnung proportional? Was kosten 12 Brötchen?',
      steps: ['Quotienten berechnen: 1,20 € : 3 = 0,40 €, 2,00 € : 5 = 0,40 €, 3,20 € : 8 = 0,40 €.', 'Alle Quotienten sind gleich. Die Zuordnung ist proportional mit dem Faktor k = 0,40 (€ pro Brötchen).', 'Zuordnungsvorschrift: y = 0,4 · x.', '12 Brötchen: 0,40 € · 12 = 4,80 €.', 'Kontrolle: 12 ist das Vierfache von 3. Also 4 · 1,20 € = 4,80 €. Stimmt!'] },
    tasks: { gen: gen,
      plan: { G: ['situation:1', 'luecke:1', 'quotient:1', 'graphwahl:1'], S: ['luecke:1', 'quotient:2', 'pruefen:2', 'graph:2', 'graphwahl:2'], E: ['luecke:2', 'pruefen:2', 'graph:2', 'graphwahl:2', 'situation:2', 'gleichung:3'] },
      extra: 'fehler', test: ['situation:1', 'luecke:2', 'quotient:2', 'pruefen:2', 'graph:2', 'graphwahl:2'] },
    lerncheck: ['Ich erkenne, ob zum Doppelten das Doppelte gehört.', 'Ich prüfe eine Tabelle mit den Quotienten y : x.', 'Ich ergänze fehlende Werte mit dem Proportionalitätsfaktor.', 'Ich erkenne eine proportionale Zuordnung an der Ursprungsgeraden.']
  };
})();
