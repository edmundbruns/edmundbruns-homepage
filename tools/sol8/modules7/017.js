/* Modul 017 (Klasse 7) · Prozentwert berechnen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  var F = M.F, fh = M.fhtml;
  function f(x) { return M.fmtNum(Math.round(x * 1e6) / 1e6); }
  function val(x, u) { return (u === '€' && Math.round(x * 1e6) % 1e6 ? M.fmtNum(x, 2) : f(x)) + (u ? ' ' + u : ''); }
  function pc(x) { return f(x) + ' %'; }
  /* Prozentstreifen: o.p (Markierung), o.top/o.bot: Beschriftungen [links, Mitte, rechts] */
  function streifen(o) {
    var x0 = 24, x1 = 316, X = function (p) { return x0 + (x1 - x0) * p / 100; }, xp = X(o.p);
    var g = '<svg class="viz" viewBox="0 0 340 104" role="img" aria-label="Prozentstreifen" style="max-width:440px">';
    g += '<rect x="' + x0 + '" y="32" width="' + (x1 - x0) + '" height="32" fill="#fff" stroke="' + LINE + '" stroke-width="2"/>';
    g += '<rect x="' + x0 + '" y="32" width="' + (xp - x0) + '" height="32" fill="' + (o.fill || '#fde7c4') + '" stroke="' + ACC + '" stroke-width="2"/>';
    for (var i = 10; i < 100; i += 10) g += '<line x1="' + X(i) + '" y1="58" x2="' + X(i) + '" y2="64" stroke="' + LINE + '" stroke-width="1"/>';
    var lab = function (x, y, t, a, col) { return t ? '<text x="' + x + '" y="' + y + '" font-size="13" font-weight="700" text-anchor="' + a + '" fill="' + (col || '#1c1830') + '">' + t + '</text>' : ''; };
    var nl = xp - x0 < 38, nr = x1 - xp < 38;
    g += (nl ? '' : lab(x0, 24, o.top[0], 'start')) + lab(xp, 24, o.top[1], 'middle', '#b45309') + (nr ? '' : lab(x1, 24, o.top[2], 'end'));
    g += (nl ? '' : lab(x0, 84, o.bot[0], 'start')) + lab(xp, 84, o.bot[1], 'middle', '#b45309') + (nr ? '' : lab(x1, 84, o.bot[2], 'end'));
    g += '<line x1="' + xp + '" y1="28" x2="' + xp + '" y2="70" stroke="' + ACC + '" stroke-width="2" stroke-dasharray="4 3"/>';
    return g + '</svg>';
  }
  function wMist(G, p, W) {
    return function (v) {
      var x = M.parseNum(v[v.length - 1]); if (x === null || Math.abs(x - W) < 0.006) return null;
      if (Math.abs(x - G * p) < 0.006) return 'Du hast G · p gerechnet. Prozent heißt Hundertstel: Teile noch durch 100, also W = G · p : 100.';
      if (Math.abs(x - G / p) < 0.006) return 'Du hast durch ' + f(p) + ' geteilt. Der Prozentwert ist W = G · p : 100.';
      if (Math.abs(x - G * 100 / p) < 0.006) return 'Das wäre der Grundwert, wenn ' + f(G) + ' der Prozentwert wäre. Hier ist ' + f(G) + ' aber das Ganze (100 %).';
      return null;
    };
  }
  function pickGp(Gs, ps, unit) { for (var t = 0; t < 200; t++) { var G = M.pick(Gs), p = M.pick(ps), W = G * p / 100; if (unit === '€' ? Math.abs(W * 100 - Math.round(W * 100)) < 1e-9 : W % 1 === 0) return [G, p, Math.round(W * 100) / 100]; } return [200, 10, 20]; }

  var gen = {
    dreisatz: function (lvl) {
      var u = M.pick(['€', 'kg', 'm']), a = pickGp(lvl <= 1 ? [100, 200, 300, 400, 500, 600, 800] : [120, 240, 250, 350, 450, 640, 720, 80], [5, 15, 20, 30, 35, 40, 45, 60, 65, 70], u), G = a[0], p = a[1], W = a[2], one = G / 100;
      return { skill: 'Prozentwert mit Dreisatz', q: 'Berechne ' + pc(p) + ' von ' + val(G, u) + ' mit dem Dreisatz.<br>a) Wie viel ist 1 %?<br>b) Wie viel sind ' + pc(p) + '?',
        inputs: [{ kind: 'num', answer: one, tol: 1e-9, label: 'a) 1 %', unit: u }, { kind: 'num', answer: W, tol: u === '€' ? 0.005 : 1e-9, label: 'b) ' + pc(p), unit: u }],
        hints: ['100 % sind der Grundwert: 100 % → ' + val(G, u) + '.', '1 % ist der hundertste Teil: ' + f(G) + ' : 100 = ' + f(one) + '.', pc(p) + ' sind ' + p + '-mal so viel: ' + f(one) + ' · ' + p + '.'],
        solution: '100 % → ' + val(G, u) + '<br>1 % → ' + f(G) + ' : 100 = ' + val(one, u) + '<br>' + pc(p) + ' → ' + val(one, u) + ' · ' + p + ' = <b>' + val(W, u) + '</b>',
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(W / G * 100 - p) < 1e-9 || 'falsch'; } };
    },
    formel: function () {
      var c = M.pick([['Ein Handy kostet', '€', [180, 240, 350, 420, 560], [15, 20, 25, 35, 45], 'Davon zahlt Jan sofort {p} an. Wie viel Euro sind das?'], ['Ein Tank fasst', 'Liter', [40, 60, 80, 120], [15, 35, 45, 65, 85], 'Er ist zu {p} gefüllt. Wie viele Liter sind im Tank?'], ['Ein Sportverein hat', 'Mitglieder', [240, 360, 480, 600, 840], [5, 15, 25, 35, 45], '{p} davon sind Kinder. Wie viele Kinder sind im Verein?'], ['Ein Wanderweg ist', 'km', [12, 16, 24, 30, 36], [25, 50, 75, 40, 60], 'Nach der ersten Pause hat die Klasse {p} geschafft. Wie viele km sind das?']]);
      var a = pickGp(c[2], c[3], c[1] === '€' ? '€' : ''), G = a[0], p = a[1], W = a[2];
      return { skill: 'Prozentwert mit Formel', q: c[0] + ' ' + val(G, c[1]) + (c[0].indexOf('Wanderweg') >= 0 ? ' lang' : '') + '. ' + c[4].replace('{p}', pc(p)),
        inputs: [{ kind: 'num', answer: W, tol: c[1] === '€' ? 0.005 : 1e-9, label: 'W', unit: c[1] }],
        hints: ['Bestimme zuerst: G = ' + val(G, c[1]) + ', p % = ' + pc(p) + '. Gesucht ist der Prozentwert W.', 'Formel: W = G · p : 100. Oder mit Dezimalzahl: W = G · ' + f(p / 100) + '.', 'W = ' + f(G) + ' · ' + p + ' : 100.'],
        solution: 'W = G · p : 100 = ' + f(G) + ' · ' + p + ' : 100 = ' + f(G * p) + ' : 100 = <b>' + val(W, c[1]) + '</b>. Oder: ' + f(G) + ' · ' + f(p / 100) + ' = ' + f(W) + '.',
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(G * (p / 100) - W) < 1e-9 || 'falsch'; } };
    },
    kopf: function () {
      var G = M.pick([40, 60, 80, 120, 160, 200, 240, 300, 360, 480]), s = M.pick([[15, '10 % + 5 %', function (g) { return [g / 10, g / 20]; }], [30, '3 · 10 %', function (g) { return [g / 10]; }], [5, 'die Hälfte von 10 %', function (g) { return [g / 10]; }], [75, '50 % + 25 %', function (g) { return [g / 2, g / 4]; }], [2, '2 · 1 %', function (g) { return [g / 100]; }], [60, '50 % + 10 %', function (g) { return [g / 2, g / 10]; }]]);
      var p = s[0], W = G * p / 100, parts = s[2](G);
      var way = p === 15 ? '10 % = ' + f(parts[0]) + ' €, 5 % = ' + f(parts[1]) + ' €, zusammen ' + f(W) + ' €' : p === 30 ? '10 % = ' + f(parts[0]) + ' €, mal 3 = ' + f(W) + ' €' : p === 5 ? '10 % = ' + f(parts[0]) + ' €, die Hälfte davon ist ' + f(W) + ' €' : p === 75 ? '50 % = ' + f(parts[0]) + ' €, 25 % = ' + f(parts[1]) + ' €, zusammen ' + f(W) + ' €' : p === 2 ? '1 % = ' + f(parts[0]) + ' €, mal 2 = ' + f(W) + ' €' : '50 % = ' + f(parts[0]) + ' €, 10 % = ' + f(parts[1]) + ' €, zusammen ' + f(W) + ' €';
      return { skill: 'Prozentwert im Kopf', q: 'Rechne im Kopf: Wie viel sind <b>' + pc(p) + '</b> von ' + G + ' €?',
        inputs: [{ kind: 'num', answer: W, tol: 0.005, label: pc(p) + ' von ' + G + ' €', unit: '€' }],
        hints: ['Zerlege den Prozentsatz in bekannte Teile: ' + pc(p) + ' = ' + s[1] + '.', '10 % von ' + G + ' € sind ' + f(G / 10) + ' €, 50 % sind ' + f(G / 2) + ' €, 1 % sind ' + f(G / 100) + ' €.', way.split(',')[0] + '. Jetzt weiter.'],
        solution: pc(p) + ' = ' + s[1] + '. ' + way + '. Also sind ' + pc(p) + ' von ' + G + ' € genau <b>' + val(W, '€') + '</b>.',
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(W - G * p / 100) < 1e-9 || 'falsch'; } };
    },
    streifen: function () {
      var a = pickGp([60, 80, 120, 150, 200, 240, 300, 400], [20, 25, 30, 40, 60, 70, 75, 80], ''), G = a[0], p = a[1], W = a[2], u = M.pick(['€', 'kg', 'Punkte']);
      return { skill: 'Prozentstreifen', q: 'Lies aus dem Prozentstreifen ab, was gegeben ist, und berechne den gesuchten Wert.' + streifen({ p: p, top: ['0 %', pc(p), '100 %'], bot: ['0', '?', val(G, u)] }),
        inputs: [{ kind: 'num', answer: W, label: '? =', unit: u }],
        hints: ['Der ganze Streifen ist der Grundwert: 100 % = ' + val(G, u) + '.', 'Gesucht ist der Wert bei ' + pc(p) + ', also der Prozentwert.', '1 % = ' + val(G / 100, u) + '. Dann mal ' + p + '.'],
        solution: '100 % → ' + val(G, u) + ', 1 % → ' + val(G / 100, u) + ', ' + pc(p) + ' → ' + val(G / 100, u) + ' · ' + p + ' = <b>' + val(W, u) + '</b>.' + streifen({ p: p, top: ['0 %', pc(p), '100 %'], bot: ['0', val(W, u), val(G, u)] }),
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(W - G * p / 100) < 1e-9 || 'falsch'; } };
    },
    klasse: function () {
      var a = pickGp([20, 25, 28, 30, 32], [25, 50, 75, 20, 40, 60, 80, 12, 24, 36, 48, 64, 10, 30, 70, 90], ''), G = a[0], p = a[1], W = a[2];
      var t = M.pick(['fahren mit dem Bus zur Schule', 'haben ein Haustier', 'spielen in einem Verein', 'lesen gern Comics']);
      return { skill: 'Prozentwert in der Klasse', q: 'In der Klasse 7d sind ' + G + ' Kinder. ' + pc(p) + ' davon ' + t + '. Wie viele Kinder sind das?',
        inputs: [{ kind: 'num', answer: W, label: 'Anzahl', unit: 'Kinder' }],
        hints: ['G = ' + G + ' Kinder, p % = ' + pc(p) + '. Gesucht ist W.', 'W = ' + G + ' · ' + p + ' : 100.', G + ' · ' + p + ' = ' + f(G * p) + '. Jetzt durch 100.'],
        solution: 'W = ' + G + ' · ' + p + ' : 100 = ' + f(G * p) + ' : 100 = <b>' + W + ' Kinder</b>.',
        mistakes: wMist(G, p, W),
        verify: function () { return W % 1 === 0 && Math.abs(W - G * p / 100) < 1e-9 || 'keine ganze Zahl'; } };
    },
    rabatt: function () {
      var it = M.pick([['Eine Jacke', [60, 80, 90, 120, 150]], ['Ein Paar Turnschuhe', [70, 80, 95, 110]], ['Ein Fahrradhelm', [40, 45, 60, 65]], ['Eine Spielkonsole', [280, 320, 350, 400]]]);
      var a = pickGp(it[1], [10, 15, 20, 25, 30, 40], '€'), G = a[0], p = a[1], W = a[2];
      return { skill: 'Rabatt in Euro', q: it[0] + ' kostet ' + val(G, '€') + '. Im Schlussverkauf gibt es ' + pc(p) + ' Rabatt. Wie viel Euro spart man?',
        inputs: [{ kind: 'num', answer: W, tol: 0.005, label: 'Ersparnis', unit: '€' }],
        hints: ['Der alte Preis ist der Grundwert: G = ' + val(G, '€') + '.', 'Die Ersparnis ist der Prozentwert: W = ' + f(G) + ' · ' + p + ' : 100.', '1 % = ' + val(G / 100, '€') + '. Mal ' + p + '.'],
        solution: 'W = ' + f(G) + ' € · ' + p + ' : 100 = <b>' + val(W, '€') + '</b>. So viel spart man.',
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(W - G * p / 100) < 1e-9 || 'falsch'; } };
    },
    schaetzen: function () {
      var p = M.pick([10, 20, 25, 50]), Gr = M.pick([200, 400, 600, 800]), G = Gr + M.pick([-3, -2, -1, 1, 2, 3]) * M.pick([1, 2]), W = Gr * p / 100;
      var cands = [W, W * 10, W / 10, Gr - W].filter(function (x, i, arr) { return arr.indexOf(x) === i; });
      while (cands.length < 4) cands.push(W * 2 + cands.length);
      var opts = M.shuffle(cands).map(function (x) { return 'etwa ' + f(x) + ' €'; });
      return { skill: 'Prozentwert überschlagen', level: 1, q: 'Überschlage: Wie viel sind ungefähr <b>' + pc(p) + ' von ' + G + ' €</b>?',
        inputs: [{ kind: 'mc', label: 'Wähle', options: opts, answer: opts.indexOf('etwa ' + f(W) + ' €') }],
        hints: ['Runde den Grundwert: ' + G + ' € ≈ ' + Gr + ' €.', pc(p) + ' = ' + fh(M.red(F(p, 100))) + '.', 'Rechne ' + Gr + ' : ' + (100 / p) + '.'],
        solution: G + ' € ≈ ' + Gr + ' €. ' + pc(p) + ' davon: ' + Gr + ' : ' + (100 / p) + ' = ' + f(W) + '. Also <b>etwa ' + f(W) + ' €</b>. Genau wären es ' + val(G * p / 100, '€') + '.',
        verify: function () { return Math.abs(G * p / 100 - W) < W * 0.05 || 'Schätzung zu ungenau'; } };
    },
    dezimal_p: function () {
      var p = M.pick([0.5, 1.5, 2.5, 3.5]), G = M.pick([200, 400, 600, 800, 1200, 1600, 2000]), W = G * p / 100;
      if (Math.abs(W * 100 - Math.round(W * 100)) > 1e-9) return gen.dezimal_p();
      return { skill: 'Prozentsatz mit Komma', level: 3, q: 'Ein Sparkonto bringt im Jahr ' + pc(p) + ' Zinsen. Auf dem Konto liegen ' + val(G, '€') + '. Wie viel Euro Zinsen gibt es nach einem Jahr?',
        inputs: [{ kind: 'num', answer: W, tol: 0.005, label: 'Zinsen', unit: '€' }],
        hints: ['Die Zinsen sind der Prozentwert. G = ' + val(G, '€') + ', p % = ' + pc(p) + '.', pc(p) + ' als Dezimalzahl: ' + f(p) + ' : 100 = ' + f(p / 100) + '.', 'W = ' + f(G) + ' · ' + f(p / 100) + '.'],
        solution: 'W = G · p : 100 = ' + f(G) + ' · ' + f(p) + ' : 100 = ' + f(G * p) + ' : 100 = <b>' + val(W, '€') + '</b>.',
        mistakes: wMist(G, p, W),
        verify: function () { return Math.abs(W - G * (p / 100)) < 1e-9 || 'falsch'; } };
    },
    zweistufig: function () {
      for (var t = 0; t < 200; t++) {
        var G = M.pick([20, 24, 25, 28, 30, 32]), p1 = M.pick([40, 50, 60, 75, 25]), g1 = G * p1 / 100, p2 = M.pick([25, 50, 75, 20, 40]), g2 = g1 * p2 / 100;
        if (g1 % 1 === 0 && g2 % 1 === 0 && g2 > 0) break;
      }
      return { skill: 'Prozent vom Prozentwert', level: 3, q: 'Die Klasse 7e hat ' + G + ' Kinder. ' + pc(p1) + ' der Kinder sind Mädchen. ' + pc(p2) + ' der Mädchen spielen Fußball.<br>a) Wie viele Mädchen sind in der Klasse?<br>b) Wie viele Mädchen spielen Fußball?',
        inputs: [{ kind: 'num', answer: g1, label: 'a) Mädchen' }, { kind: 'num', answer: g2, label: 'b) Fußballerinnen' }],
        hints: ['a) Grundwert sind alle ' + G + ' Kinder: ' + G + ' · ' + p1 + ' : 100.', 'b) Jetzt ist der Grundwert ein anderer: nur die ' + g1 + ' Mädchen.', 'b) ' + g1 + ' · ' + p2 + ' : 100.'],
        solution: 'a) ' + G + ' · ' + p1 + ' : 100 = <b>' + g1 + ' Mädchen</b>. b) Neuer Grundwert: ' + g1 + ' Mädchen. ' + g1 + ' · ' + p2 + ' : 100 = <b>' + g2 + ' Mädchen</b> spielen Fußball.',
        mistakes: function (v) { var x = M.parseNum(v[1]); if (x !== null && x !== g2 && Math.abs(x - G * p2 / 100) < 1e-9) return 'In b) ist der Grundwert nicht die ganze Klasse, sondern nur die Mädchen.'; return null; },
        verify: function () { return Math.abs(g2 - G * p1 * p2 / 10000) < 1e-9 || 'falsch'; } };
    }
  };

  return {
    id: '017', title: 'Prozentwert berechnen', bereich: 'Prozent', minutes: '45 bis 60',
    vorkenntnisse: 'Prozent als Hundertstel, Grundwert, Prozentwert und Prozentsatz, Dreisatz',
    lead: 'Wie viel sind 15 % von 80 €? Du berechnest den Prozentwert auf zwei Wegen: mit dem Dreisatz und mit der Formel W = G · p : 100.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/W4yiY-gjuJU', title: 'Prozentwert berechnen einfach erklärt - Prozentrechnung', ch: 'Mathe - simpleclub' }, html: '<p>Mia möchte sich Kopfhörer für <b>80 €</b> kaufen. Im Laden steht ein Schild: <b>„Heute 15 % günstiger!“</b></p><p class="note">Wie viel Euro spart Mia? Schätze zuerst: mehr oder weniger als 10 €?</p><p>In diesem Modul lernst du, wie man so einen Prozentwert sicher berechnet, im Kopf, mit dem Dreisatz und mit einer Formel.</p>' },
    ziele: ['Ich erkenne, wann der Prozentwert W gesucht ist.', 'Ich berechne den Prozentwert mit dem Dreisatz über 1 %.', 'Ich berechne den Prozentwert mit der Formel W = G · p : 100.', 'Ich rechne einfache Prozentwerte im Kopf und überschlage.', 'Ich löse Sachaufgaben, auch mit zwei Schritten.'],
    fachwoerter: [['Grundwert G', 'Das Ganze, entspricht 100 %.'], ['Prozentwert W', 'Der Teil vom Grundwert, der zum Prozentsatz gehört.'], ['Prozentsatz p %', 'Der Anteil in Hundertsteln.'], ['Prozentstreifen', 'Ein Streifen, der den Grundwert als 100 % zeigt. Damit kann man Teile anschaulich ablesen.']],
    diagnose: [
      { q: 'Was bedeutet 1 %?', options: ['ein Hundertstel', 'ein Zehntel', 'ein Tausendstel', 'Weiß ich noch nicht'], answer: 0, why: '1 % = 1/100 = 0,01.', review: 'Prozentrechnung verstehen (Modul 016)' },
      { q: '„Von 30 Kindern sind 6 krank.“ Was ist der Grundwert?', options: ['30 Kinder', '6 Kinder', '20 %', 'Weiß ich noch nicht'], answer: 0, why: 'Der Grundwert ist das Ganze, hier alle 30 Kinder.', review: 'Grundwert, Prozentwert, Prozentsatz' },
      { q: 'Was ergibt 340 : 100?', options: ['3,4', '34', '0,34', 'Weiß ich noch nicht'], answer: 0, why: 'Durch 100: Das Komma rutscht zwei Stellen nach links.', review: 'Durch 10, 100, 1000 teilen' },
      { q: '4 Hefte kosten 6 €. Was kosten 3 Hefte?', options: ['4,50 €', '5 €', '8 €', 'Weiß ich noch nicht'], answer: 0, why: '1 Heft kostet 1,50 €, 3 Hefte kosten 4,50 €.', review: 'Dreisatz (Modul 014)' }],
    erklaerung:
      '<h3>1. Prozentwert mit dem Dreisatz</h3><p>Wie viel sind 15 % von 80 €? Der Grundwert 80 € entspricht 100 %.</p>' +
      streifen({ p: 15, top: ['0 %', '15 %', '100 %'], bot: ['0 €', 'W = ?', '80 €'] }) +
      '<ol class="steps"><li>100 % → 80 €</li><li>1 % → 80 € : 100 = 0,80 €</li><li>15 % → 0,80 € · 15 = 12 €</li></ol>' +
      '<h3>2. Prozentwert mit der Formel</h3><p>Fasst du die beiden Schritte zusammen, entsteht eine Formel:</p>' +
      '<div class="merk"><b>Merke:</b> <span class="big-math">W = G · p : 100</span><br>oder mit Dezimalzahl: W = G · <span class="frac"><span>p</span><span>100</span></span>. Beispiel: W = 80 € · 0,15 = 12 €.</div>' +
      '<h3>3. Geschickt im Kopf</h3><p>Viele Prozentwerte findest du über 10 %, 50 % oder 1 %:</p><ul><li>10 % von 80 € = 8 € (durch 10)</li><li>5 % = die Hälfte von 10 % = 4 €</li><li>15 % = 10 % + 5 % = 12 €</li></ul>' +
      '<p class="note"><b>Kontrolle:</b> Ist p kleiner als 100, muss W kleiner als G sein. 15 % ist wenig mehr als ein Zehntel, also muss W etwas mehr als 8 € sein. 12 € passt.</p>',
    entdecken: {
      html: '<p>Stelle den Grundwert und den Prozentsatz ein. Der Prozentstreifen zeigt den Prozentwert.</p><div class="ctl"><label>Grundwert G: <b id="v_G"></b> <input type="range" id="r_G" min="50" max="500" step="50" value="200"></label><label>Prozentsatz: <b id="v_p"></b> <input type="range" id="r_p" min="10" max="90" step="5" value="25"></label></div><div id="e_s"></div><p id="e_t"></p><p class="note">Was passiert mit W, wenn du G verdoppelst? Und wenn du p verdoppelst?</p>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var G = +root.querySelector('#r_G').value, p = +root.querySelector('#r_p').value, W = G * p / 100;
          root.querySelector('#v_G').textContent = G + ' €'; root.querySelector('#v_p').textContent = p + ' %';
          root.querySelector('#e_s').innerHTML = streifen({ p: p, top: ['0 %', p + ' %', '100 %'], bot: ['0 €', val(W, '€'), G + ' €'] });
          root.querySelector('#e_t').innerHTML = '1 % = ' + G + ' € : 100 = ' + val(G / 100, '€') + '<br><b>' + p + ' % = ' + val(G / 100, '€') + ' · ' + p + ' = ' + val(W, '€') + '</b>';
        }
        root.querySelectorAll('input[type=range]').forEach(function (r) { r.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Verdoppelst du G oder p, verdoppelt sich auch W. Der Prozentwert ist proportional zum Grundwert und zum Prozentsatz.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Mias Kopfhörer', q: 'Die Kopfhörer kosten 80 €. Es gibt 15 % Rabatt. Wie viel Euro spart Mia?',
      steps: ['Größen bestimmen: G = 80 € (alter Preis), p % = 15 %, gesucht ist W (die Ersparnis).', 'Dreisatz: 1 % → 80 € : 100 = 0,80 €.', '15 % → 0,80 € · 15 = 12 €.', 'Mit der Formel: W = 80 € · 15 : 100 = 1 200 € : 100 = 12 €.', 'Antwort: Mia spart 12 €. Kontrolle: 10 % wären 8 €, 15 % ist etwas mehr. Passt!'] },
    tasks: { gen: gen,
      plan: { G: ['schaetzen:1', 'dreisatz:1', 'klasse:2', 'rabatt:2'], S: ['dreisatz:1', 'formel:2', 'kopf:2', 'streifen:2', 'klasse:2'], E: ['dreisatz:2', 'formel:2', 'kopf:2', 'rabatt:2', 'schaetzen:2', 'dezimal_p:3'] },
      extra: 'zweistufig', test: ['schaetzen:1', 'dreisatz:2', 'formel:2', 'kopf:2', 'streifen:2', 'klasse:2'] },
    lerncheck: ['Ich erkenne, wann der Prozentwert gesucht ist.', 'Ich berechne den Prozentwert mit dem Dreisatz.', 'Ich nutze die Formel W = G · p : 100.', 'Ich überschlage Prozentwerte im Kopf.']
  };
})();
