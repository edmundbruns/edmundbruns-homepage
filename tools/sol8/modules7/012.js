/* Modul 012 (Klasse 7) · Zuordnungen erkennen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e', SEC = '#1d4ed8';
  var f = M.fmtNum;
  /* Diagramm: o = { pts:[[x,y]], xmin,xmax,ymin,ymax,xstep,ystep, xlab, ylab, dots, line, hl:[x,y] } */
  function chart(o) {
    var W = 380, H = 250, L = 52, R = 16, Tp = 16, B = 44, w = W - L - R, h = H - Tp - B;
    function X(x) { return L + (x - o.xmin) / (o.xmax - o.xmin) * w; }
    function Y(y) { return Tp + h - (y - o.ymin) / (o.ymax - o.ymin) * h; }
    var g = '<svg class="viz" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.aria || 'Diagramm') + '" style="max-width:440px">';
    for (var x = o.xmin; x <= o.xmax + 1e-9; x += o.xstep) g += '<line x1="' + X(x) + '" y1="' + Y(o.ymin) + '" x2="' + X(x) + '" y2="' + Y(o.ymax) + '" stroke="#d5ece7"/><text x="' + X(x) + '" y="' + (Y(o.ymin) + 16) + '" font-size="11" text-anchor="middle">' + f(x) + '</text>';
    for (var y = o.ymin; y <= o.ymax + 1e-9; y += o.ystep) g += '<line x1="' + X(o.xmin) + '" y1="' + Y(y) + '" x2="' + X(o.xmax) + '" y2="' + Y(y) + '" stroke="#d5ece7"/>' + (o.lstep && Math.round((y - o.ymin) / o.lstep * 1e6) % 1e6 !== 0 ? '' : '<text x="' + (X(o.xmin) - 6) + '" y="' + (Y(y) + 4) + '" font-size="11" text-anchor="end">' + f(y) + '</text>');
    g += '<line x1="' + X(o.xmin) + '" y1="' + Y(o.ymin) + '" x2="' + (X(o.xmax) + 6) + '" y2="' + Y(o.ymin) + '" stroke="#1c1830" stroke-width="1.6"/><line x1="' + X(o.xmin) + '" y1="' + Y(o.ymin) + '" x2="' + X(o.xmin) + '" y2="' + (Y(o.ymax) - 6) + '" stroke="#1c1830" stroke-width="1.6"/>';
    g += '<text x="' + (L + w / 2) + '" y="' + (H - 6) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + LINE + '">' + o.xlab + '</text><text x="14" y="' + (Tp + h / 2) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + LINE + '" transform="rotate(-90 14 ' + (Tp + h / 2) + ')">' + o.ylab + '</text>';
    if (o.line !== false) g += '<polyline points="' + o.pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + HI + '" stroke-width="3" stroke-linejoin="round"/>';
    if (o.dots !== false) o.pts.forEach(function (p) { g += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="4" fill="' + HI + '" stroke="#fff" stroke-width="1.5"/>'; });
    if (o.hl) g += '<path d="M' + X(o.hl[0]) + ' ' + Y(o.ymin) + ' V' + Y(o.hl[1]) + ' H' + X(o.xmin) + '" fill="none" stroke="' + ACC + '" stroke-width="2" stroke-dasharray="5 4"/><circle cx="' + X(o.hl[0]) + '" cy="' + Y(o.hl[1]) + '" r="5" fill="' + ACC + '"/>';
    return g + '</svg>';
  }
  function mini(kind, label) {
    var P = { steigt: [[0, 0], [10, 8]], faellt: [[0, 8], [10, 0]], gleich: [[0, 5], [10, 5]], steigtGleich: [[0, 0], [5, 7], [10, 7]], schnellLangsam: [[0, 0], [2, 4], [4, 6], [6, 7], [8, 7.6], [10, 8]], langsamSchnell: [[0, 0], [2, 0.4], [4, 1], [6, 2], [8, 4], [10, 8]] }[kind];
    var s = '<svg viewBox="0 0 130 90" width="130" height="90" role="img" aria-label="' + label + '"><line x1="12" y1="80" x2="124" y2="80" stroke="#1c1830" stroke-width="1.5"/><line x1="12" y1="80" x2="12" y2="6" stroke="#1c1830" stroke-width="1.5"/>' +
      '<polyline points="' + P.map(function (p) { return (14 + p[0] * 10.5).toFixed(1) + ',' + (78 - p[1] * 8.5).toFixed(1); }).join(' ') + '" fill="none" stroke="' + HI + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    return '<b>' + label + '</b><br>' + s;
  }
  function tab(head, xs, ys, hx, hy) {
    return '<table class="tab"><tr><th>' + head[0] + '</th>' + xs.map(function (x) { return '<td>' + (hx ? hx(x) : f(x)) + '</td>'; }).join('') + '</tr><tr><th>' + head[1] + '</th>' + ys.map(function (y) { return '<td>' + (hy ? hy(y) : f(y)) + '</td>'; }).join('') + '</tr></table>';
  }
  /* Tagesverlauf der Temperatur: steigt bis zum Maximum, fällt dann, eindeutiges Maximum */
  function tempDay() {
    var hours = [6, 8, 10, 12, 14, 16, 18, 20], k = M.rnd(3, 5), t = [M.rnd(6, 10)];
    for (var i = 1; i < hours.length; i++) t.push(t[i - 1] + (i <= k ? M.rnd(1, 4) : -M.rnd(1, 2)));
    return { hours: hours, t: t, kmax: k };
  }
  var JEMEHR = [
    ['Anzahl gekaufter Brötchen', 'Preis', 0], ['Fahrzeit bei gleicher Geschwindigkeit', 'gefahrene Strecke', 0], ['Länge der Schlange an der Kasse', 'Wartezeit', 0], ['Anzahl der Seiten, die du schon gelesen hast', 'Seiten, die noch übrig sind', 1],
    ['Anzahl der Personen, die sich eine Pizza teilen', 'Größe eines Stücks', 1], ['Geschwindigkeit auf einer festen Strecke', 'Fahrzeit', 1], ['Anzahl der Helfer bei gleicher Arbeit', 'benötigte Zeit', 1], ['gefahrene Kilometer', 'Benzin im Tank', 1],
    ['Hausnummer', 'Anzahl der Bewohner im Haus', 2], ['Körpergröße', 'Note in Mathematik', 2], ['Datum im Monat', 'Anzahl der Regentropfen an diesem Tag', 2]];
  var JM_OPTS = ['Je mehr (größer) die erste Größe, desto mehr (größer) die zweite.', 'Je mehr (größer) die erste Größe, desto weniger (kleiner) die zweite.', 'Hier gibt es keine solche Regel.'];

  var gen = {
    tabAblesen: function (lvl) {
      var D = tempDay(), i = M.rnd(0, 7), a = M.rnd(0, 3), b = M.rnd(a + 2, 7);
      var t2 = D.t[b] - D.t[a];
      var inputs = [{ kind: 'num', label: 'a) Temperatur um ' + D.hours[i] + ' Uhr', answer: D.t[i], unit: '°C' }];
      if (lvl >= 2) inputs.push({ kind: 'num', label: 'b) Änderung von ' + D.hours[a] + ' bis ' + D.hours[b] + ' Uhr', answer: t2, unit: '°C' });
      return { skill: 'Werte aus einer Tabelle ablesen', level: lvl, q: 'Die Tabelle zeigt die Temperatur an einem Frühlingstag. Jeder Uhrzeit ist eine Temperatur zugeordnet.' + tab(['Uhrzeit', 'Temperatur'], D.hours, D.t, function (x) { return x + ' Uhr'; }, function (y) { return f(y) + ' °C'; }) + 'a) Welche Temperatur ist ' + D.hours[i] + ' Uhr zugeordnet?' + (lvl >= 2 ? '<br>b) Um wie viel Grad hat sich die Temperatur von ' + D.hours[a] + ' Uhr bis ' + D.hours[b] + ' Uhr verändert? (Gib eine Abnahme negativ an.)' : ''),
        inputs: inputs,
        hints: ['Suche in der oberen Zeile die Uhrzeit ' + D.hours[i] + ' Uhr.', 'Darunter steht die zugeordnete Temperatur.', lvl >= 2 ? 'Für b) rechnest du: Temperatur um ' + D.hours[b] + ' Uhr minus Temperatur um ' + D.hours[a] + ' Uhr = ' + f(D.t[b]) + ' − ' + f(D.t[a]) + '.' : 'Achte auf die richtige Spalte.'],
        solution: 'a) ' + D.hours[i] + ' Uhr → <b>' + f(D.t[i]) + ' °C</b>' + (lvl >= 2 ? '<br>b) ' + f(D.t[b]) + ' °C − ' + f(D.t[a]) + ' °C = <b>' + f(t2) + ' °C</b>. Die Temperatur ist ' + (t2 > 0 ? 'um ' + t2 + ' °C gestiegen.' : t2 < 0 ? 'um ' + (-t2) + ' °C gesunken.' : 'gleich geblieben.') : ''),
        mistakes: function (v) { if (lvl >= 2) { var y = M.parseNum(v[1]); if (y !== null && y === -t2 && t2 !== 0) return 'Achte bei b) auf das Vorzeichen: späterer Wert minus früherer Wert.'; } return null; } };
    },
    graphAblesen: function (lvl) {
      var weeks = [0, 1, 2, 3, 4, 5, 6, 7, 8], hgt = [2], i;
      for (i = 1; i < weeks.length; i++) hgt.push(hgt[i - 1] + M.pick([1, 2, 2, 3]));
      var top = Math.ceil((hgt[8] + 1) / 2) * 2, k = M.rnd(1, 8);
      if (lvl === 1) return { skill: 'Werte aus einem Graphen ablesen', level: 1, q: 'Der Graph zeigt, wie hoch eine Sonnenblume in den ersten Wochen nach dem Pflanzen ist. Wie hoch ist sie nach ' + k + (k === 1 ? ' Woche' : ' Wochen') + '?' + chart({ pts: weeks.map(function (w, j) { return [w, hgt[j]]; }), xmin: 0, xmax: 8, ymin: 0, ymax: top, xstep: 1, ystep: 1, lstep: 2, xlab: 'Zeit in Wochen', ylab: 'Höhe in cm', aria: 'Höhe einer Sonnenblume' }),
        inputs: [{ kind: 'num', label: 'Höhe nach ' + k + (k === 1 ? ' Woche' : ' Wochen'), answer: hgt[k], unit: 'cm' }],
        hints: ['Suche auf der waagerechten Achse die Zahl ' + k + '.', 'Gehe von dort senkrecht nach oben bis zum Punkt auf dem Graphen.', 'Gehe vom Punkt waagerecht nach links und lies die Höhe ab. Ein Kästchen nach oben ist 1 cm.'],
        solution: 'Nach ' + k + (k === 1 ? ' Woche' : ' Wochen') + ' ist die Sonnenblume <b>' + hgt[k] + ' cm</b> hoch.' + chart({ pts: weeks.map(function (w, j) { return [w, hgt[j]]; }), xmin: 0, xmax: 8, ymin: 0, ymax: top, xstep: 1, ystep: 1, lstep: 2, xlab: 'Zeit in Wochen', ylab: 'Höhe in cm', hl: [k, hgt[k]] }) };
      /* Stufe 2/3: Wann wurde eine Höhe erstmals erreicht? Nur Werte, die genau an einem Punkt liegen */
      var j = M.rnd(2, 8), target = hgt[j];
      var grow = hgt[8] - hgt[0];
      return { skill: 'Graph rückwärts lesen', level: lvl, q: 'Der Graph zeigt, wie hoch eine Sonnenblume in den ersten Wochen ist.' + chart({ pts: weeks.map(function (w, jj) { return [w, hgt[jj]]; }), xmin: 0, xmax: 8, ymin: 0, ymax: top, xstep: 1, ystep: 1, lstep: 2, xlab: 'Zeit in Wochen', ylab: 'Höhe in cm', aria: 'Höhe einer Sonnenblume' }) + 'a) Nach wie vielen Wochen ist die Sonnenblume ' + target + ' cm hoch?<br>b) Um wie viele Zentimeter wächst sie insgesamt von Woche 0 bis Woche 8?',
        inputs: [{ kind: 'num', label: 'a) Anzahl Wochen', answer: j }, { kind: 'num', label: 'b) Zuwachs', answer: grow, unit: 'cm' }],
        hints: ['Suche bei a) auf der senkrechten Achse den Wert ' + target + ' cm.', 'Gehe waagerecht nach rechts bis zum Graphen und dann senkrecht nach unten.', 'Für b) liest du die Höhe nach 8 Wochen (' + hgt[8] + ' cm) und am Anfang (' + hgt[0] + ' cm) ab und rechnest die Differenz.'],
        solution: 'a) ' + target + ' cm erreicht die Sonnenblume nach <b>' + j + ' Wochen</b>.<br>b) ' + hgt[8] + ' cm − ' + hgt[0] + ' cm = <b>' + grow + ' cm</b>.',
        verify: function () { for (var q = 1; q < hgt.length; q++) if (hgt[q] <= hgt[q - 1]) return 'nicht steigend'; return hgt.indexOf(target) === j ? true : 'mehrdeutig'; } };
    },
    jeMehr: function (lvl) {
      var s = M.pick(JEMEHR);
      return { skill: 'Je mehr, desto ...', level: lvl, q: 'Betrachte die Zuordnung <b>' + s[0] + ' → ' + s[1] + '</b>. Welche Aussage passt?', inputs: [{ kind: 'mc', label: 'Aussage', options: JM_OPTS, answer: s[2] }],
        hints: ['Stell dir vor, die erste Größe wird größer. Was passiert mit der zweiten Größe?', 'Denke an ein Beispiel mit Zahlen: erst wenig, dann viel von der ersten Größe.', 'Manchmal hängen die beiden Größen gar nicht sinnvoll zusammen. Dann gibt es keine Regel.'],
        solution: ['Wird der Wert bei „' + s[0] + '“ größer, dann wird auch der Wert bei „' + s[1] + '“ größer.', 'Je größer der Wert bei „' + s[0] + '“, desto kleiner der Wert bei „' + s[1] + '“.', 'Zwischen „' + s[0] + '“ und „' + s[1] + '“ gibt es keinen Zusammenhang, also keine Je-desto-Regel.'][s[2]] };
    },
    graphWahl: function (lvl) {
      var S = [['steigt', 'Ein Aquarium wird gleichmäßig mit Wasser gefüllt. Zugeordnet ist: Zeit → Wasserhöhe.'], ['faellt', 'Eine Kerze brennt gleichmäßig ab. Zugeordnet ist: Zeit → Höhe der Kerze.'], ['gleich', 'Ein Auto steht auf einem Parkplatz. Zugeordnet ist: Zeit → Entfernung von zu Hause.'], ['steigtGleich', 'Ein Wasserkocher erhitzt Wasser, bis es kocht. Danach bleibt die Temperatur gleich. Zugeordnet ist: Zeit → Temperatur.'], ['schnellLangsam', 'Ein Welpe wächst am Anfang sehr schnell, später immer langsamer. Zugeordnet ist: Alter → Größe.'], ['langsamSchnell', 'Ein Gerücht verbreitet sich erst langsam, dann immer schneller. Zugeordnet ist: Zeit → Anzahl der Personen, die es kennen.']];
      var s = M.pick(S), others = M.shuffle(S.filter(function (x) { return x !== s; })).slice(0, 3);
      if (s[0] === 'schnellLangsam' || s[0] === 'langsamSchnell') { var twin = s[0] === 'schnellLangsam' ? 'langsamSchnell' : 'schnellLangsam'; if (!others.some(function (o) { return o[0] === twin; })) others[0] = S.filter(function (x) { return x[0] === twin; })[0]; }
      var opts = M.shuffle([s].concat(others)), L = ['A', 'B', 'C', 'D'];
      return { skill: 'Graph zu einer Situation', level: lvl, q: s[1] + '<br>Welcher Graph passt?', inputs: [{ kind: 'mc', label: 'Graph', options: opts.map(function (o, i) { return mini(o[0], 'Graph ' + L[i]); }), answer: opts.indexOf(s) }],
        hints: ['Überlege: Wird die zugeordnete Größe größer, kleiner oder bleibt sie gleich?', 'Steigt der Graph, wird die Größe größer. Ein waagerechter Graph bedeutet: keine Änderung.', 'Ist die Änderung gleichmäßig, ist der Graph gerade. Wird sie schneller oder langsamer, ist er gekrümmt.'],
        solution: 'Richtig ist <b>Graph ' + L[opts.indexOf(s)] + '</b>. ' + { steigt: 'Die Höhe nimmt gleichmäßig zu: eine steigende Gerade.', faellt: 'Die Höhe nimmt gleichmäßig ab: eine fallende Gerade.', gleich: 'Die Entfernung ändert sich nicht: eine waagerechte Linie.', steigtGleich: 'Erst steigt die Temperatur, dann bleibt sie gleich: der Graph wird waagerecht.', schnellLangsam: 'Zuerst steigt der Graph steil, dann immer flacher.', langsamSchnell: 'Zuerst steigt der Graph flach, dann immer steiler.' }[s[0]] };
    },
    aussage: function (lvl) {
      var D = tempDay(), pts = D.hours.map(function (hh, i) { return [hh, D.t[i]]; }), mx = Math.max.apply(null, D.t), mn = Math.min.apply(null, D.t);
      var top = Math.ceil((mx + 1) / 4) * 4, hMax = D.hours[D.t.indexOf(mx)];
      var wrongH = M.pick(D.hours.filter(function (hh) { return hh !== hMax; }));
      var right = 'Um ' + hMax + ' Uhr war es am wärmsten.';
      var opts = M.shuffle([[right, true], ['Um ' + wrongH + ' Uhr war es am wärmsten.', false], ['Die Temperatur ist den ganzen Tag gestiegen.', false], ['Am Abend war es wärmer als mittags um 12 Uhr.', D.t[7] > D.t[3]]]);
      if (opts.filter(function (o) { return o[1]; }).length !== 1) opts = opts.map(function (o) { return o[0].indexOf('Abend') >= 0 ? ['Um 6 Uhr war es wärmer als um ' + hMax + ' Uhr.', false] : o; });
      return { skill: 'Aussagen zu einem Graphen prüfen', level: lvl, q: 'Der Graph zeigt den Temperaturverlauf an einem Tag. Welche Aussage ist richtig?' + chart({ pts: pts, xmin: 6, xmax: 20, ymin: 0, ymax: top, xstep: 2, ystep: 2, xlab: 'Uhrzeit', ylab: 'Temperatur in °C', aria: 'Temperaturverlauf' }),
        inputs: [{ kind: 'mc', label: 'Richtige Aussage', options: opts.map(function (o) { return o[0]; }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['Suche den höchsten Punkt des Graphen.', 'Lies unter dem höchsten Punkt die Uhrzeit ab.', 'Prüfe auch: Fällt der Graph irgendwo? Dann ist die Temperatur dort gesunken.'],
        solution: 'Der höchste Punkt liegt bei ' + hMax + ' Uhr mit ' + mx + ' °C. Richtig ist also: <b>' + right + '</b> Nach ' + hMax + ' Uhr fällt der Graph, die Temperatur sinkt wieder.',
        verify: function () { return opts.filter(function (o) { return o[1]; }).length === 1 && D.t.filter(function (t) { return t === mx; }).length === 1 ? true : 'nicht eindeutig'; } };
    },
    fortsetzen: function (lvl) {
      var hd = M.pick([[24, 2], [24, 3], [24, 4], [30, 2], [30, 3], [36, 2], [36, 3], [36, 4], [40, 2], [40, 4]]), h0 = hd[0], d = hd[1], xs = [0, 1, 2, 3, 4], miss = M.rnd(1, 4);
      var ys = xs.map(function (x) { return h0 - d * x; });
      var tEnd = h0 / d, later = M.rnd(5, Math.floor(tEnd) - 1);
      return { skill: 'Tabelle fortsetzen', level: lvl, q: 'Eine Kerze brennt gleichmäßig ab. Die Tabelle ordnet jeder Brenndauer die Höhe der Kerze zu. Ein Wert fehlt.' + tab(['Brenndauer in h', 'Höhe in cm'], xs, ys.map(function (y, i) { return i === miss ? null : y; }), null, function (y) { return y === null ? '?' : f(y); }) + 'a) Welcher Wert fehlt?<br>b) Wie hoch ist die Kerze nach ' + later + ' Stunden?<br>c) Nach wie vielen Stunden ist die Kerze ganz abgebrannt?',
        inputs: [{ kind: 'num', label: 'a) fehlender Wert', answer: ys[miss], unit: 'cm' }, { kind: 'num', label: 'b) Höhe nach ' + later + ' h', answer: h0 - d * later, unit: 'cm' }, { kind: 'num', label: 'c) abgebrannt nach', answer: tEnd, unit: 'h' }],
        hints: ['Um wie viel Zentimeter wird die Kerze in jeder Stunde kürzer?', 'In jeder Stunde wird sie ' + d + ' cm kürzer. Rechne vom Startwert ' + h0 + ' cm aus.', 'Nach x Stunden ist sie ' + h0 + ' − ' + d + ' · x cm hoch. Abgebrannt ist sie, wenn die Höhe 0 cm ist: ' + h0 + ' : ' + d + '.'],
        solution: 'Pro Stunde: ' + d + ' cm weniger.<br>a) ' + h0 + ' − ' + d + ' · ' + miss + ' = <b>' + ys[miss] + ' cm</b><br>b) ' + h0 + ' − ' + d + ' · ' + later + ' = <b>' + (h0 - d * later) + ' cm</b><br>c) ' + h0 + ' : ' + d + ' = <b>' + f(tEnd) + ' h</b>',
        verify: function () { return h0 - d * tEnd === 0 && Number.isInteger(tEnd) ? true : 'tEnd'; },
        mistakes: function (v) { var y = M.parseNum(v[1]); if (y !== null && y === d * later) return 'So viel ist nach ' + later + ' Stunden abgebrannt. Gefragt ist die Höhe, die noch übrig ist.'; return null; } };
    },
    paar: function (lvl) {
      var g = M.pick([3, 3.5, 4]), p = M.pick([2, 2.5, 3]), k = M.rnd(3, 9), price = g + p * k;
      var r = '(' + k + ' km | ' + f(price, 2) + ' €)';
      var w = ['(' + k + ' km | ' + f(p * k, 2) + ' €)', '(' + f(price, 2) + ' km | ' + k + ' €)', '(' + (k + 1) + ' km | ' + f(price, 2) + ' €)'];
      var opts = M.shuffle([[r, true]].concat(w.map(function (x) { return [x, false]; })));
      return { skill: 'Wertepaare einer Zuordnung', level: 1, q: 'Eine Taxifahrt kostet ' + f(g, 2) + ' € Grundgebühr und ' + f(p, 2) + ' € pro Kilometer. Die Zuordnung lautet <b>Fahrstrecke → Preis</b>. Welches Wertepaar gehört dazu?', inputs: [{ kind: 'mc', label: 'Wertepaar', options: opts.map(function (o) { return o[0]; }), answer: opts.findIndex(function (o) { return o[1]; }) }],
        hints: ['In einem Wertepaar steht zuerst die Ausgangsgröße (Strecke), dann die zugeordnete Größe (Preis).', 'Rechne den Preis für ' + k + ' km aus: ' + f(g, 2) + ' € + ' + k + ' · ' + f(p, 2) + ' €.', 'Vergiss die Grundgebühr nicht.'],
        solution: k + ' km kosten ' + f(g, 2) + ' € + ' + k + ' · ' + f(p, 2) + ' € = ' + f(price, 2) + ' €. Das Wertepaar lautet <b>' + r + '</b>.',
        verify: function () { return Math.abs(g + p * k - price) < 1e-9 ? true : 'Preis'; } };
    },
    fahrrad: function () {
      var v1 = M.pick([12, 18]), t1 = M.pick([20, 40, 60]), pause = M.pick([20, 30, 40]), t2 = M.pick([20, 40]), v2 = M.pick([12, 18]);
      var s1 = v1 * t1 / 60, s2 = s1 + v2 * t2 / 60, T = t1 + pause + t2;
      var pts = [[0, 0], [t1, s1], [t1 + pause, s1], [T, s2]], top = Math.ceil((s2 + 1) / 4) * 4;
      return { skill: 'Graphen mit Pause deuten', level: 3, q: 'Mira fährt mit dem Fahrrad zu ihrer Oma. Der Graph ordnet der Zeit die zurückgelegte Strecke zu.' + chart({ pts: pts, xmin: 0, xmax: Math.ceil(T / 20) * 20, ymin: 0, ymax: top, xstep: 20, ystep: 2, xlab: 'Zeit in min', ylab: 'Strecke in km', aria: 'Weg-Zeit-Graph einer Fahrradfahrt', dots: false }) + 'a) Wie lange macht Mira unterwegs Pause?<br>b) Wie weit ist es insgesamt bis zur Oma?<br>c) Wie viele Kilometer fährt sie nach der Pause noch?',
        inputs: [{ kind: 'num', label: 'a) Pause', answer: pause, unit: 'min' }, { kind: 'num', label: 'b) Gesamtstrecke', answer: s2, unit: 'km' }, { kind: 'num', label: 'c) nach der Pause', answer: s2 - s1, unit: 'km' }],
        hints: ['Während der Pause ändert sich die Strecke nicht. Der Graph verläuft dort waagerecht.', 'Die Pause beginnt bei ' + t1 + ' min und endet bei ' + (t1 + pause) + ' min.', 'Lies die Strecke am Ende (' + T + ' min) und während der Pause ab und bilde die Differenz.'],
        solution: 'a) Waagerechtes Stück von ' + t1 + ' bis ' + (t1 + pause) + ' min: <b>' + pause + ' min</b> Pause.<br>b) Am Ende zeigt der Graph <b>' + f(s2) + ' km</b>.<br>c) ' + f(s2) + ' km − ' + f(s1) + ' km = <b>' + f(s2 - s1) + ' km</b>.',
        verify: function () { return Number.isInteger(s1) && Number.isInteger(s2) && s2 > s1 ? true : 'Strecke'; } };
    }
  };

  /* Gefäße für das Ausprobieren: Breite unten (untere Hälfte) und oben (obere Hälfte) */
  var VESSELS = { zyl: ['Zylinder', 90, 90], unten: ['unten breit, oben schmal', 140, 50], oben: ['unten schmal, oben breit', 50, 140] };
  function level(v, t) { /* t 0..10, Gefäß ist bei t = 10 voll; Höhe 0..120 */
    var a = v[1], b = v[2], A = a * 60 + b * 60, V = A * t / 10;
    return V <= a * 60 ? V / a : 60 + (V - a * 60) / b;
  }
  return {
    id: '012', title: 'Zuordnungen erkennen', bereich: 'Zuordnungen', minutes: '45 bis 60',
    vorkenntnisse: 'Tabellen lesen, Koordinaten ablesen, Grundrechenarten',
    lead: 'Je länger die Kerze brennt, desto kürzer wird sie. Du lernst, solche Zusammenhänge in Tabellen, Graphen und Texten zu erkennen und zu beschreiben.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/MT3hVo_BfT0', title: 'Proportionale Zuordnung', ch: 'Lehrerschmidt' }, html: '<p>Lina misst jeden Morgen die Temperatur auf dem Balkon. Ihr Bruder notiert die Höhe seiner Sonnenblume. Im Supermarkt hängt eine Preistabelle für Brötchen.</p><p class="note">Was haben diese drei Dinge gemeinsam? In allen Fällen gehört zu einer Größe genau ein Wert einer anderen Größe.</p><p>Solche Zusammenhänge heißen <b>Zuordnungen</b>. In diesem Modul liest du Zuordnungen aus Tabellen und Graphen ab und beschreibst sie mit Worten.</p>' },
    ziele: ['Ich erkenne in einer Situation, welche Größe welcher Größe zugeordnet wird.', 'Ich lese Werte aus Tabellen und Graphen ab.', 'Ich beschreibe Zuordnungen mit „je mehr …, desto …“.', 'Ich ordne einer Situation den passenden Graphen zu.', 'Ich setze gleichmäßige Tabellen fort und deute Graphen mit Pausen.'],
    fachwoerter: [['Zuordnung', 'Einer Größe (Ausgangsgröße) wird eine andere Größe (zugeordnete Größe) zugeordnet, zum Beispiel Uhrzeit → Temperatur.'], ['Wertepaar', 'Zwei zusammengehörige Werte, zum Beispiel (12 Uhr | 18 °C).'], ['Wertetabelle', 'Eine Tabelle mit Wertepaaren. Oben die Ausgangsgröße, unten die zugeordnete Größe.'], ['Graph', 'Die Darstellung der Wertepaare als Punkte oder Linie in einem Koordinatensystem.']],
    diagnose: [
      { q: 'Welcher Punkt liegt 3 nach rechts und 5 nach oben?', options: ['(3 | 5)', '(5 | 3)', '(3 | −5)', 'Weiß ich noch nicht'], answer: 0, why: 'Zuerst kommt der x-Wert (rechts), dann der y-Wert (oben).', review: 'Koordinatensystem (Klasse 5/6)' },
      { q: 'Ein Brötchen kostet 40 ct. Was kosten 5 Brötchen?', options: ['2 €', '45 ct', '20 €', 'Weiß ich noch nicht'], answer: 0, why: '5 · 40 ct = 200 ct = 2 €.', review: 'Rechnen mit Größen' },
      { q: 'Um wie viel Grad steigt die Temperatur von −3 °C auf 5 °C?', options: ['8 °C', '2 °C', '−8 °C', 'Weiß ich noch nicht'], answer: 0, why: '5 − (−3) = 8.', review: 'Rationale Zahlen subtrahieren (Modul 003)' },
      { q: 'Wie viele Minuten sind 1,5 Stunden?', options: ['90 min', '150 min', '75 min', 'Weiß ich noch nicht'], answer: 0, why: '1 h = 60 min, 0,5 h = 30 min, zusammen 90 min.', review: 'Zeiteinheiten umrechnen' }],
    erklaerung:
      '<h3>1. Was ist eine Zuordnung?</h3><p>Bei einer Zuordnung gehört zu einem Wert der <b>Ausgangsgröße</b> ein Wert der <b>zugeordneten Größe</b>. Man schreibt sie mit einem Pfeil: <b>Uhrzeit → Temperatur</b>.</p>' +
      '<div class="merk"><b>Merke:</b> Eine Zuordnung kann man auf drei Arten darstellen:<br>1. mit <b>Worten</b>: „Um 12 Uhr waren es 18 °C.“<br>2. in einer <b>Wertetabelle</b>: oben die Ausgangsgröße, unten die zugeordnete Größe.<br>3. als <b>Graph</b>: Ausgangsgröße nach rechts, zugeordnete Größe nach oben.</div>' +
      '<h3>2. Ablesen am Graphen</h3><p>Suche den Wert auf der waagerechten Achse, gehe senkrecht zum Graphen und dann waagerecht zur senkrechten Achse. Rückwärts geht es genauso.</p>' + chart({ pts: [[0, 2], [1, 4], [2, 7], [3, 9], [4, 12], [5, 14]], xmin: 0, xmax: 5, ymin: 0, ymax: 16, xstep: 1, ystep: 2, xlab: 'Zeit in Wochen', ylab: 'Höhe in cm', hl: [3, 9], aria: 'Beispiel: nach 3 Wochen 9 cm' }) + '<p>Nach 3 Wochen ist die Pflanze 9 cm hoch.</p>' +
      '<h3>3. Je mehr, desto …</h3><ul><li>Je länger die Fahrt, desto <b>höher</b> der Preis. Der Graph <b>steigt</b>.</li><li>Je länger die Kerze brennt, desto <b>kürzer</b> ist sie. Der Graph <b>fällt</b>.</li><li>Bleibt der Wert gleich, ist der Graph <b>waagerecht</b>, zum Beispiel bei einer Pause.</li></ul>' +
      '<p class="note"><b>Tipp:</b> Ist der Graph eine gerade Linie, ändert sich die zugeordnete Größe gleichmäßig. Ist er gekrümmt, wird die Änderung schneller oder langsamer.</p>',
    entdecken: {
      html: '<p>Wasser fließt gleichmäßig in ein Gefäß. Wähle eine Gefäßform und verändere die Zeit. Der Graph ordnet jeder Zeit die Wasserhöhe zu.</p><div class="ctl"><label>Gefäß <select id="e_v"><option value="zyl">Zylinder</option><option value="unten">unten breit, oben schmal</option><option value="oben">unten schmal, oben breit</option></select></label><label>Zeit t = <b id="e_tv"></b> s <input type="range" id="e_t" min="0" max="10" step="1" value="3"></label></div><svg id="e_svg" class="viz" viewBox="0 0 440 190" role="img" aria-label="Gefäß und Füllgraph" style="max-width:520px"></svg><p id="e_txt"></p>',
      init: function (root, done) {
        var cnt = 0, V = root.querySelector('#e_v'), Tm = root.querySelector('#e_t');
        function draw() {
          var v = VESSELS[V.value], t = +Tm.value, hh = level(v, t), cx = 90, base = 160, g = '';
          root.querySelector('#e_tv').textContent = t;
          /* Gefäß */
          var a = v[1], b = v[2];
          var wl = Math.min(hh, 60), wu = Math.max(0, hh - 60);
          g += '<rect x="' + (cx - a / 2) + '" y="' + (base - wl) + '" width="' + a + '" height="' + wl + '" fill="#93c5fd"/>' + (wu > 0 ? '<rect x="' + (cx - b / 2) + '" y="' + (base - 60 - wu) + '" width="' + b + '" height="' + wu + '" fill="#93c5fd"/>' : '');
          g += '<path d="M' + (cx - b / 2) + ' ' + (base - 120) + ' V' + (base - 60) + ' H' + (cx - a / 2) + ' V' + base + ' H' + (cx + a / 2) + ' V' + (base - 60) + ' H' + (cx + b / 2) + ' V' + (base - 120) + '" fill="none" stroke="' + LINE + '" stroke-width="3" stroke-linejoin="round"/>';
          /* Graph */
          var GX = 220, GY = 160, gw = 200, gh = 130;
          g += '<line x1="' + GX + '" y1="' + GY + '" x2="' + (GX + gw + 6) + '" y2="' + GY + '" stroke="#1c1830" stroke-width="1.5"/><line x1="' + GX + '" y1="' + GY + '" x2="' + GX + '" y2="' + (GY - gh - 6) + '" stroke="#1c1830" stroke-width="1.5"/><text x="' + (GX + gw) + '" y="' + (GY + 18) + '" font-size="12" text-anchor="end">Zeit</text><text x="' + (GX + 6) + '" y="' + (GY - gh - 4) + '" font-size="12">Höhe</text>';
          var pts = [];
          for (var s = 0; s <= t + 1e-9; s += 0.25) pts.push((GX + s * gw / 10).toFixed(1) + ',' + (GY - level(v, s) * gh / 120).toFixed(1));
          if (pts.length > 1) g += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + HI + '" stroke-width="3"/>';
          g += '<circle cx="' + (GX + t * gw / 10) + '" cy="' + (GY - hh * gh / 120) + '" r="5" fill="' + ACC + '"/>';
          root.querySelector('#e_svg').innerHTML = g;
          root.querySelector('#e_txt').innerHTML = V.value === 'zyl' ? 'Beim Zylinder steigt das Wasser immer gleich schnell: Der Graph ist eine <b>gerade Linie</b>.' : V.value === 'unten' ? 'Unten ist das Gefäß breit, das Wasser steigt langsam. Oben ist es schmal, das Wasser steigt schneller: Der Graph wird <b>steiler</b>.' : 'Unten ist das Gefäß schmal, das Wasser steigt schnell. Oben ist es breit, das Wasser steigt langsamer: Der Graph wird <b>flacher</b>.';
        }
        function ch() { draw(); cnt++; if (cnt >= 3) done('Gut beobachtet: Die Form des Gefäßes bestimmt, wie der Graph der Zuordnung Zeit → Wasserhöhe aussieht.'); }
        V.addEventListener('change', ch); Tm.addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Eine Zuordnung beschreiben', q: 'Eine Kerze ist 20 cm hoch und wird jede Stunde 2 cm kürzer. Beschreibe die Zuordnung mit einer Tabelle und mit Worten. Wann ist die Kerze abgebrannt?',
      steps: ['Größen festlegen: Ausgangsgröße ist die Brenndauer in Stunden, zugeordnete Größe die Höhe in cm. Zuordnung: Brenndauer → Höhe.', 'Wertetabelle: 0 h → 20 cm, 1 h → 18 cm, 2 h → 16 cm, 3 h → 14 cm, 4 h → 12 cm.', 'Mit Worten: Je länger die Kerze brennt, desto kürzer ist sie. Jede Stunde wird sie gleichmäßig 2 cm kürzer.', 'Der Graph ist deshalb eine fallende gerade Linie.', 'Abgebrannt: 20 cm : 2 cm = 10. Nach 10 Stunden ist die Kerze 0 cm hoch. Kontrolle: 20 − 2 · 10 = 0.'] },
    tasks: { gen: gen, plan: { G: ['jeMehr:1', 'tabAblesen:1', 'graphAblesen:1', 'paar:1'], S: ['tabAblesen:2', 'graphAblesen:1', 'jeMehr:1', 'graphWahl:2', 'fortsetzen:2'], E: ['tabAblesen:2', 'graphAblesen:2', 'graphWahl:2', 'aussage:2', 'fortsetzen:2', 'paar:1'] },
      extra: 'fahrrad', test: ['jeMehr:1', 'tabAblesen:2', 'graphAblesen:2', 'graphWahl:2', 'aussage:2', 'fortsetzen:2'] },
    lerncheck: ['Ich erkenne, welche Größe welcher Größe zugeordnet wird.', 'Ich lese Werte aus Tabellen und Graphen ab.', 'Ich beschreibe Zuordnungen mit „je mehr …, desto …“.', 'Ich finde zu einer Situation den passenden Graphen.']
  };
})();
