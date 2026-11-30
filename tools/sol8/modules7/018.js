/* Modul 018 (Klasse 7) · Grundwert berechnen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  var F = M.F, fh = M.fhtml;
  function f(x) { return M.fmtNum(Math.round(x * 1e6) / 1e6); }
  function val(x, u) { return (u === '€' && Math.round(x * 1e6) % 1e6 ? M.fmtNum(x, 2) : f(x)) + (u ? ' ' + u : ''); }
  function pc(x) { return f(x) + ' %'; }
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
  function gMist(W, p, G) {
    return function (v) {
      var x = M.parseNum(v[v.length - 1]); if (x === null || Math.abs(x - G) < 0.006) return null;
      if (Math.abs(x - W * p / 100) < 0.006) return 'Du hast ' + pc(p) + ' von ' + f(W) + ' berechnet. Aber ' + f(W) + ' ist schon der Teil (Prozentwert). Gesucht ist das Ganze, also 100 %.';
      if (Math.abs(x - W / p) < 0.006) return 'Das ist erst 1 %. Für den Grundwert brauchst du 100 %: noch mal 100.';
      if (Math.abs(x - W * p) < 0.006) return 'Rechne umgekehrt: Teile durch ' + f(p) + ' (dann hast du 1 %) und multipliziere mit 100.';
      if (Math.abs(x - (W + (100 - p))) < 0.006 || Math.abs(x - W * (100 - p) / 100) < 0.006) return 'Prozente darf man nicht einfach mit Euro oder Anzahlen verrechnen. Gehe über 1 %: ' + f(W) + ' : ' + f(p) + ' · 100.';
      return null;
    };
  }
  /* G so wählen, dass W und 1 % schön sind */
  function pickWG(Gs, ps, money) { for (var t = 0; t < 300; t++) { var G = M.pick(Gs), p = M.pick(ps), W = G * p / 100, one = G / 100; if ((money ? Math.abs(W * 100 - Math.round(W * 100)) < 1e-9 : W % 1 === 0) && Math.abs(one * 100 - Math.round(one * 100)) < 1e-9) return [G, p, Math.round(W * 100) / 100]; } return [200, 10, 20]; }

  var gen = {
    dreisatz: function (lvl) {
      var u = M.pick(['€', 'kg', 'm']), a = pickWG(lvl <= 1 ? [100, 200, 300, 400, 500, 600, 800] : [80, 120, 150, 240, 250, 360, 450, 640], [10, 20, 25, 30, 40, 5, 15, 60, 75], u === '€'), G = a[0], p = a[1], W = a[2], one = G / 100;
      return { skill: 'Grundwert mit Dreisatz', q: pc(p) + ' sind ' + val(W, u) + '. Wie groß ist der Grundwert (100 %)? Rechne mit dem Dreisatz.<br>a) Wie viel ist 1 %?<br>b) Wie viel sind 100 %?',
        inputs: [{ kind: 'num', answer: one, tol: 1e-9, label: 'a) 1 %', unit: u }, { kind: 'num', answer: G, label: 'b) 100 %', unit: u }],
        hints: ['Gegeben ist ein Teil: ' + pc(p) + ' → ' + val(W, u) + '.', '1 % ist der ' + p + '. Teil davon: ' + f(W) + ' : ' + p + ' = ' + val(one, u) + '.', '100 % sind 100-mal so viel: ' + val(one, u) + ' · 100.'],
        solution: pc(p) + ' → ' + val(W, u) + '<br>1 % → ' + f(W) + ' : ' + p + ' = ' + val(one, u) + '<br>100 % → ' + val(one, u) + ' · 100 = <b>' + val(G, u) + '</b>',
        mistakes: gMist(W, p, G),
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    formel: function () {
      var c = M.pick([['Jonas hat schon {W} gespart. Das sind {p} des Preises für ein neues Fahrrad. Wie teuer ist das Fahrrad?', '€', [300, 400, 450, 500, 600, 750], [20, 30, 40, 60, 15, 35]], ['Ein Wassertank ist zu {p} gefüllt. Darin sind {W}. Wie viele Liter passen insgesamt in den Tank?', 'Liter', [200, 400, 500, 800, 1000], [20, 25, 40, 60, 75, 80, 35]], ['In einem Verein sind {W} Kinder. Das sind {p} aller Mitglieder. Wie viele Mitglieder hat der Verein?', '', [120, 150, 200, 240, 300, 360, 400], [15, 20, 25, 30, 35, 40, 45]], ['Bei einer Wanderung hat die Gruppe nach der Mittagspause {W} geschafft. Das sind {p} der ganzen Strecke. Wie lang ist die Strecke?', 'km', [12, 16, 20, 24, 30], [25, 40, 50, 60, 75]]]);
      var a = pickWG(c[2], c[3], c[1] === '€'), G = a[0], p = a[1], W = a[2];
      var Wt = c[1] ? val(W, c[1]) : f(W), fw = function (x) { return c[1] === '€' ? val(x, '€') : f(x); };
      return { skill: 'Grundwert mit Formel', q: c[0].replace('{W}', c[1] === '' ? f(W) : Wt).replace('{W} Kinder', f(W) + ' Kinder').replace('{p}', pc(p)),
        inputs: [{ kind: 'num', answer: G, label: 'G', unit: c[1] || 'Mitglieder' }],
        hints: ['Bestimme die Größen: W = ' + Wt + ', p % = ' + pc(p) + '. Gesucht ist der Grundwert G.', 'Formel: G = W : p · 100. Oder: G = W : ' + f(p / 100) + '.', 'G = ' + fw(W) + ' : ' + p + ' · 100 = ' + fw(W / p) + ' · 100.'],
        solution: 'G = W : p · 100 = ' + fw(W) + ' : ' + p + ' · 100 = ' + fw(W / p) + ' · 100 = <b>' + (c[1] ? val(G, c[1]) : f(G) + ' Mitglieder') + '</b>. Probe: ' + pc(p) + ' von ' + f(G) + ' = ' + f(G) + ' · ' + p + ' : 100 = ' + fw(W) + '. Stimmt!',
        mistakes: gMist(W, p, G),
        verify: function () { return Math.abs(W / (p / 100) - G) < 1e-9 || 'falsch'; } };
    },
    streifen: function () {
      var a = pickWG([60, 80, 120, 150, 200, 240, 300, 400], [20, 25, 30, 40, 60, 70, 75, 80], false), G = a[0], p = a[1], W = a[2], u = M.pick(['€', 'kg', 'Punkte']);
      return { skill: 'Prozentstreifen', q: 'Im Prozentstreifen ist ein Teil gegeben. Berechne den Grundwert.' + streifen({ p: p, top: ['0 %', pc(p), '100 %'], bot: ['0', val(W, u), '?'] }),
        inputs: [{ kind: 'num', answer: G, label: '? =', unit: u }],
        hints: ['Das Fragezeichen steht bei 100 %. Gesucht ist also der Grundwert.', pc(p) + ' → ' + val(W, u) + '. Dann ist 1 % → ' + f(W) + ' : ' + p + ' = ' + f(W / p) + '.', '100 % → ' + f(W / p) + ' · 100.'],
        solution: pc(p) + ' → ' + val(W, u) + ', 1 % → ' + val(W / p, u) + ', 100 % → <b>' + val(G, u) + '</b>.' + streifen({ p: p, top: ['0 %', pc(p), '100 %'], bot: ['0', val(W, u), val(G, u)] }),
        mistakes: gMist(W, p, G),
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    klasse: function () {
      var a = pickWG([20, 24, 25, 28, 30, 32], [25, 50, 75, 20, 40, 60, 80, 12, 24, 36, 48, 64, 10, 30, 70, 90], false), G = a[0], p = a[1], W = a[2];
      var t = M.pick(['fahren mit dem Bus zur Schule', 'haben ein Haustier', 'spielen in einem Verein', 'haben Geschwister']);
      return { skill: 'Grundwert in der Klasse', q: W + ' Kinder der Klasse 7f ' + t + '. Das sind ' + pc(p) + ' der Klasse. Wie viele Kinder sind in der Klasse?',
        inputs: [{ kind: 'num', answer: G, label: 'Klassengröße', unit: 'Kinder' }],
        hints: ['Die ' + W + ' Kinder sind der Teil (W). Gesucht ist die ganze Klasse (G).', '1 % entspricht ' + W + ' : ' + p + ' = ' + f(W / p) + ' Kindern. Das ist nur eine Rechengröße.', 'G = ' + f(W / p) + ' · 100.'],
        solution: 'G = ' + W + ' : ' + p + ' · 100 = ' + f(W / p) + ' · 100 = <b>' + G + ' Kinder</b>. Probe: ' + pc(p) + ' von ' + G + ' = ' + G + ' · ' + p + ' : 100 = ' + W + '.',
        mistakes: gMist(W, p, G),
        verify: function () { return G % 1 === 0 && Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    anzahlung: function () {
      var it = M.pick(['einen Laptop', 'ein E-Bike', 'eine Klassenfahrt', 'ein Sofa']), a = pickWG([240, 360, 480, 600, 750, 900, 1200], [10, 15, 20, 25, 30], true), G = a[0], p = a[1], W = a[2];
      return { skill: 'Anzahlung und Gesamtpreis', q: 'Für ' + it + ' leistet Familie Peters eine Anzahlung von ' + val(W, '€') + '. Das sind ' + pc(p) + ' des Gesamtpreises. Wie hoch ist der Gesamtpreis?',
        inputs: [{ kind: 'num', answer: G, tol: 0.005, label: 'Gesamtpreis', unit: '€' }],
        hints: ['Die Anzahlung ist der Prozentwert W = ' + val(W, '€') + '. Der Gesamtpreis ist der Grundwert G.', '1 % → ' + val(W, '€') + ' : ' + p + ' = ' + val(W / p, '€') + '.', '100 % → ' + val(W / p, '€') + ' · 100.'],
        solution: '1 % → ' + val(W, '€') + ' : ' + p + ' = ' + val(W / p, '€') + '. 100 % → ' + val(W / p, '€') + ' · 100 = <b>' + val(G, '€') + '</b>.',
        mistakes: gMist(W, p, G),
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    gesucht: function () {
      var cases = [
        ['Ein Pullover kostet 40 €. Er wird um 25 % billiger. Wie viel Euro spart man?', 1],
        ['In der Klasse sind 28 Kinder. 7 davon haben eine Brille. Wie viel Prozent sind das?', 2],
        ['12 Kinder einer Klasse fahren mit dem Rad. Das sind 40 %. Wie viele Kinder sind in der Klasse?', 0],
        ['Lara hat 18 € gespart. Das sind 30 % ihres Sparziels. Wie hoch ist das Sparziel?', 0],
        ['Von 500 Losen sind 15 % Gewinne. Wie viele Gewinnlose gibt es?', 1],
        ['Bei einem Test hat Ben 36 von 40 Punkten. Wie viel Prozent hat er erreicht?', 2],
        ['Ein Sparkonto bringt 2 % Zinsen. Nach einem Jahr gibt es 8 € Zinsen. Wie viel Geld lag auf dem Konto?', 0]];
      var c = M.pick(cases), opts = ['der Grundwert G', 'der Prozentwert W', 'der Prozentsatz p %'];
      var why = ['Gegeben sind ein Teil und der Prozentsatz. Gesucht ist das Ganze.', 'Gegeben sind das Ganze und der Prozentsatz. Gesucht ist der Teil.', 'Gegeben sind das Ganze und ein Teil. Gesucht ist der Anteil in Prozent.'];
      return { skill: 'Gesuchte Größe erkennen', level: 1, q: 'Was wird in dieser Aufgabe gesucht? (Du musst nicht rechnen.)<br><b>' + c[0] + '</b>',
        inputs: [{ kind: 'mc', label: 'Gesucht ist', options: opts, answer: c[1] }],
        hints: ['Kreise ein, was gegeben ist: Steht da ein Prozentsatz mit %? Steht da das Ganze? Steht da ein Teil?', 'Das Ganze ist der Grundwert G (100 %). Ein Teil davon ist der Prozentwert W.', 'Fehlt das Ganze, ist G gesucht. Fehlt der Teil, ist W gesucht. Fehlt die Prozentzahl, ist p % gesucht.'],
        solution: 'Gesucht ist <b>' + opts[c[1]] + '</b>. ' + why[c[1]] };
    },
    kontrolle: function () {
      var a = pickWG([120, 150, 200, 240, 300, 400, 500, 600], [15, 20, 25, 30, 40, 60], false), G = a[0], p = a[1], W = a[2];
      var cands = [G, W * p / 100, W / p, W * p].map(function (x) { return Math.round(x * 100) / 100; });
      if (cands.some(function (x, i) { return cands.indexOf(x) !== i; })) return gen.kontrolle();
      var opts = cands.map(function (x) { return 'G = ' + val(x, '€'); }), order = M.shuffle([0, 1, 2, 3]);
      var oo = order.map(function (i) { return opts[i]; });
      return { skill: 'Ergebnis prüfen', level: 2, q: '<b>' + pc(p) + ' sind ' + val(W, '€') + '.</b> Vier Kinder haben den Grundwert berechnet. Welches Ergebnis ist richtig? Prüfe mit einer Probe.',
        inputs: [{ kind: 'mc', label: 'Richtig ist', options: oo, answer: order.indexOf(0) }],
        hints: ['Ist der Prozentsatz kleiner als 100 %, muss der Grundwert <b>größer</b> sein als ' + val(W, '€') + '.', 'Probe: Berechne ' + pc(p) + ' vom Ergebnis. Es muss ' + val(W, '€') + ' herauskommen.', 'G = ' + f(W) + ' : ' + p + ' · 100.'],
        solution: 'G = ' + f(W) + ' : ' + p + ' · 100 = <b>' + val(G, '€') + '</b>. Probe: ' + f(G) + ' · ' + p + ' : 100 = ' + f(W) + '. Die anderen Ergebnisse sind kleiner als ' + val(W, '€') + ' oder viel zu groß.',
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    zinsen: function () {
      var p = M.pick([0.5, 1.5, 2.5, 1.25]), G = M.pick([400, 800, 1200, 1600, 2000, 2400]), W = G * p / 100;
      if (Math.abs(W * 100 - Math.round(W * 100)) > 1e-9) return gen.zinsen();
      return { skill: 'Grundwert mit Komma-Prozentsatz', level: 3, q: 'Frau Yilmaz bekommt nach einem Jahr ' + val(W, '€') + ' Zinsen. Der Zinssatz beträgt ' + pc(p) + '. Wie viel Geld lag das Jahr über auf dem Konto?',
        inputs: [{ kind: 'num', answer: G, tol: 0.005, label: 'Guthaben', unit: '€' }],
        hints: ['Die Zinsen sind der Prozentwert: W = ' + val(W, '€') + ', p % = ' + pc(p) + '. Gesucht ist das Guthaben G.', 'G = W : p · 100 = ' + f(W) + ' : ' + f(p) + ' · 100.', 'Tipp: ' + f(W) + ' : ' + f(p) + ' = ' + f(W / p) + '. Dann mal 100.'],
        solution: 'G = ' + f(W) + ' : ' + f(p) + ' · 100 = ' + f(W / p) + ' · 100 = <b>' + val(G, '€') + '</b>. Probe: ' + f(G) + ' · ' + f(p) + ' : 100 = ' + f(W) + '.',
        mistakes: gMist(W, p, G),
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'falsch'; } };
    },
    stadion: function () {
      for (var t = 0; t < 200; t++) {
        var G = M.pick([20000, 24000, 30000, 40000, 45000, 50000, 60000]), ph = M.pick([45, 55, 60, 65, 70, 75, 80]), pg = M.pick([5, 10, 12, 15, 20]);
        if (ph + pg <= 95 && (G * ph / 100) % 1 === 0 && (G * pg / 100) % 1 === 0) break;
      }
      var H = G * ph / 100, Gs = G * pg / 100;
      return { skill: 'Grundwert als Zwischenschritt', level: 3, q: 'Bei einem Fußballspiel sind ' + f(H) + ' Heimfans im Stadion. Das sind ' + pc(ph) + ' aller Zuschauer. ' + pc(pg) + ' der Zuschauer sind Gästefans.<br>a) Wie viele Zuschauer sind insgesamt im Stadion?<br>b) Wie viele Gästefans sind da?',
        inputs: [{ kind: 'num', answer: G, label: 'a) Zuschauer insgesamt' }, { kind: 'num', answer: Gs, label: 'b) Gästefans' }],
        hints: ['a) Die Heimfans sind der Prozentwert. Gesucht ist der Grundwert: alle Zuschauer.', 'a) 1 % → ' + f(H) + ' : ' + ph + ' = ' + f(G / 100) + '. 100 % → ' + f(G / 100) + ' · 100.', 'b) Jetzt kennst du G. Berechne ' + pc(pg) + ' davon: ' + f(G / 100) + ' · ' + pg + '.'],
        solution: 'a) 1 % → ' + f(H) + ' : ' + ph + ' = ' + f(G / 100) + ', 100 % → <b>' + f(G) + ' Zuschauer</b>. b) ' + pc(pg) + ' → ' + f(G / 100) + ' · ' + pg + ' = <b>' + f(Gs) + ' Gästefans</b>.',
        mistakes: function (v) { var x = M.parseNum(v[1]); if (x !== null && Math.abs(x - Gs) > 1e-6 && Math.abs(x - H * pg / 100) < 1e-6) return 'In b) ist der Grundwert nicht die Zahl der Heimfans, sondern die Zahl aller Zuschauer aus a).'; return null; },
        verify: function () { return Math.abs(G * ph / 100 - H) < 1e-9 && Math.abs(Gs / G * 100 - pg) < 1e-9 || 'falsch'; } };
    }
  };

  return {
    id: '018', title: 'Grundwert berechnen', bereich: 'Prozent', minutes: '45 bis 60',
    vorkenntnisse: 'Prozentwert berechnen, Grundwert, Prozentwert und Prozentsatz, Dreisatz',
    lead: 'Du kennst einen Teil und weißt, wie viel Prozent er ist. Wie groß ist dann das Ganze? Du lernst, den Grundwert mit dem Dreisatz und mit der Formel G = W : p · 100 zu berechnen.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/RUqXGIUVbRs', title: 'Grundwert berechnen einfach erklärt', ch: 'Mathe - simpleclub' }, html: '<p>Ole spart für ein Skateboard. Er hat schon <b>45 €</b> zusammen. Seine Schwester sagt: „Damit hast du schon <b>30 %</b> geschafft!“</p><p class="note">Wie teuer ist das Skateboard? Ist es teurer oder billiger als 100 €?</p><p>Diesmal kennst du den Teil und den Prozentsatz. Gesucht ist das Ganze, der <b>Grundwert</b>. Wie das geht, lernst du jetzt.</p>' },
    ziele: ['Ich erkenne, wann der Grundwert G gesucht ist.', 'Ich berechne den Grundwert mit dem Dreisatz über 1 %.', 'Ich berechne den Grundwert mit der Formel G = W : p · 100.', 'Ich kontrolliere mein Ergebnis mit einer Probe.', 'Ich löse Sachaufgaben, in denen der Grundwert ein Zwischenschritt ist.'],
    fachwoerter: [['Grundwert G', 'Das Ganze, entspricht 100 %. Hier ist er gesucht.'], ['Prozentwert W', 'Der bekannte Teil vom Grundwert.'], ['Prozentsatz p %', 'Gibt an, wie viele Hundertstel der Teil vom Ganzen ist.'], ['Probe', 'Rechne mit dem Ergebnis rückwärts den Prozentwert aus. Kommt der gegebene Wert heraus, stimmt die Lösung.']],
    diagnose: [
      { q: 'Wie viel sind 20 % von 150 €?', options: ['30 €', '20 €', '7,50 €', 'Weiß ich noch nicht'], answer: 0, why: '150 € : 100 · 20 = 30 €.', review: 'Prozentwert berechnen (Modul 017)' },
      { q: '„Von 24 Kindern haben 6 einen Hund.“ Was ist der Prozentwert?', options: ['6 Kinder', '24 Kinder', '25 %', 'Weiß ich noch nicht'], answer: 0, why: 'Der Prozentwert ist der Teil, hier die 6 Kinder.', review: 'Grundwert, Prozentwert, Prozentsatz (Modul 016)' },
      { q: 'Was ergibt 36 : 12 · 100?', options: ['300', '3', '432', 'Weiß ich noch nicht'], answer: 0, why: '36 : 12 = 3, 3 · 100 = 300.', review: 'Rechnen mit Punktrechnung von links nach rechts' },
      { q: '3 Hefte kosten 4,50 €. Was kostet 1 Heft?', options: ['1,50 €', '1,35 €', '13,50 €', 'Weiß ich noch nicht'], answer: 0, why: '4,50 € : 3 = 1,50 €.', review: 'Dreisatz (Modul 014)' }],
    erklaerung:
      '<h3>1. Grundwert mit dem Dreisatz</h3><p>Ole hat 45 € gespart. Das sind 30 % des Preises. Gesucht ist der ganze Preis, also 100 %.</p>' +
      streifen({ p: 30, top: ['0 %', '30 %', '100 %'], bot: ['0 €', '45 €', 'G = ?'] }) +
      '<ol class="steps"><li>30 % → 45 €</li><li>1 % → 45 € : 30 = 1,50 €</li><li>100 % → 1,50 € · 100 = 150 €</li></ol>' +
      '<p>Das Skateboard kostet 150 €.</p>' +
      '<h3>2. Grundwert mit der Formel</h3>' +
      '<div class="merk"><b>Merke:</b> <span class="big-math">G = W : p · 100</span><br>oder mit Dezimalzahl: G = W : <span class="frac"><span>p</span><span>100</span></span>. Beispiel: G = 45 € : 0,3 = 150 €.</div>' +
      '<h3>3. Immer eine Probe machen</h3><p>Rechne mit deinem Ergebnis den Prozentwert aus: 30 % von 150 € = 150 € · 30 : 100 = 45 €. Stimmt!</p>' +
      '<p class="note"><b>Typischer Fehler:</b> Viele rechnen 30 % von 45 € = 13,50 €. Das ist falsch, denn 45 € ist nicht das Ganze, sondern schon der Teil. <b>Faustregel:</b> Ist p kleiner als 100, muss der Grundwert <b>größer</b> sein als der Prozentwert.</p>' +
      '<p>Vergleich der drei Grundaufgaben:</p><ul><li>Prozentwert gesucht: W = G · p : 100</li><li><b>Grundwert gesucht: G = W : p · 100</b></li><li>Prozentsatz gesucht: p % = W : G (lernst du im nächsten Modul)</li></ul>',
    entdecken: {
      html: '<p>Gegeben ist ein Teil W und sein Prozentsatz. Beobachte, wie groß das Ganze sein muss.</p><div class="ctl"><label>Prozentwert W: <b id="v_W"></b> <input type="range" id="r_W" min="6" max="60" step="6" value="12"></label><label>Prozentsatz <select id="e_p"><option value="10">10 %</option><option value="20" selected>20 %</option><option value="25">25 %</option><option value="40">40 %</option><option value="50">50 %</option><option value="75">75 %</option></select></label></div><div id="e_s"></div><p id="e_t"></p><p class="note">Was passiert mit G, wenn derselbe Teil W ein kleinerer Prozentsatz ist? Was passiert, wenn du W verdoppelst?</p>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var W = +root.querySelector('#r_W').value, p = +root.querySelector('#e_p').value, G = W / p * 100;
          root.querySelector('#v_W').textContent = W + ' €';
          root.querySelector('#e_s').innerHTML = streifen({ p: p, top: ['0 %', p + ' %', '100 %'], bot: ['0 €', W + ' €', val(G, '€')] });
          root.querySelector('#e_t').innerHTML = p + ' % → ' + W + ' €<br>1 % → ' + W + ' € : ' + p + ' = ' + val(W / p, '€') + '<br><b>100 % → ' + val(W / p, '€') + ' · 100 = ' + val(G, '€') + '</b>';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Je kleiner der Prozentsatz zu demselben Teil, desto größer ist das Ganze. Verdoppelst du W, verdoppelt sich auch G.'); }
        root.querySelector('#r_W').addEventListener('input', ch); root.querySelector('#e_p').addEventListener('change', ch); draw();
      }
    },
    beispiel: { title: 'Wie groß ist die Schule?', q: 'An einem Projekttag nehmen 84 Schülerinnen und Schüler an der Fahrrad-AG teil. Das sind 12 % aller Kinder der Schule. Wie viele Kinder hat die Schule?',
      steps: ['Größen bestimmen: W = 84 (Teil), p % = 12 %. Gesucht ist G (alle Kinder).', 'Dreisatz: 12 % → 84, 1 % → 84 : 12 = 7.', '100 % → 7 · 100 = 700.', 'Mit der Formel: G = 84 : 12 · 100 = 700.', 'Probe: 12 % von 700 = 700 · 12 : 100 = 84. Stimmt! Die Schule hat 700 Kinder.'] },
    tasks: { gen: gen,
      plan: { G: ['gesucht:1', 'dreisatz:1', 'klasse:2', 'anzahlung:2'], S: ['dreisatz:1', 'formel:2', 'streifen:2', 'klasse:2', 'kontrolle:2'], E: ['dreisatz:2', 'formel:2', 'streifen:2', 'anzahlung:2', 'gesucht:2', 'zinsen:3'] },
      extra: 'stadion', test: ['gesucht:1', 'dreisatz:2', 'formel:2', 'streifen:2', 'klasse:2', 'kontrolle:2'] },
    lerncheck: ['Ich erkenne, wann der Grundwert gesucht ist.', 'Ich berechne den Grundwert mit dem Dreisatz.', 'Ich nutze die Formel G = W : p · 100.', 'Ich prüfe mein Ergebnis mit einer Probe.']
  };
})();
