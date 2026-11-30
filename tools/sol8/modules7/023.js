/* Modul 023 (Klasse 7) · Rabatt, Preiserhöhung und Preissenkung */
var MODULE = (function () {
  var C_LINE = '#115e59', C_FILL = '#e6f4f1', C_ACC = '#d97706', C_HI = '#1d4ed8', C_CMP = '#0f766e', C_TXT = '#172036', C_MUT = '#526079';
  var f = M.fmtNum;
  function eur(x) { var r = Math.round(x * 100) / 100; return (Math.abs(r - Math.round(r)) < 1e-9 ? M.fmtNum(Math.round(r)) : M.fmtNum(r, 2)) + ' €'; }
  function pc(x) { return f(x) + ' %'; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function near(a, b) { return Math.abs(a - b) < 0.005; }
  function qOf(p, up) { return Math.round((1 + (up ? p : -p) / 100) * 10000) / 10000; }
  /* Säulen: alter Wert = 100 %, neuer Wert = (100 ± p) % */
  function bars(G, N, p, up, o) {
    o = o || {}; var H = 150, top = 22, maxV = Math.max(G, N) * 1.05, sc = (H - top - 26) / maxV, x1 = 70, x2 = 200, w = 80;
    var hG = G * sc, hN = N * sc, base = H - 26;
    var s = '<svg class="viz" viewBox="0 0 340 ' + H + '" role="img" aria-label="Säulen vorher und nachher" style="max-width:380px">';
    s += '<line x1="40" y1="' + base + '" x2="320" y2="' + base + '" stroke="' + C_MUT + '"/>';
    s += '<rect x="' + x1 + '" y="' + (base - hG).toFixed(1) + '" width="' + w + '" height="' + hG.toFixed(1) + '" fill="' + C_FILL + '" stroke="' + C_LINE + '" stroke-width="2"/>';
    s += '<rect x="' + x2 + '" y="' + (base - hN).toFixed(1) + '" width="' + w + '" height="' + hN.toFixed(1) + '" fill="' + (up ? '#fde7c7' : '#d7f0ea') + '" stroke="' + (up ? C_ACC : C_CMP) + '" stroke-width="2"/>';
    s += '<text x="' + (x1 + w / 2) + '" y="' + (base - hG - 6).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + C_LINE + '">' + (o.gl || eur(G)) + '</text>';
    s += '<text x="' + (x2 + w / 2) + '" y="' + (base - hN - 6).toFixed(1) + '" font-size="13" font-weight="700" text-anchor="middle" fill="' + (up ? '#b45309' : C_CMP) + '">' + (o.nl || eur(N)) + '</text>';
    s += '<text x="' + (x1 + w / 2) + '" y="' + (base + 16) + '" font-size="12" text-anchor="middle" fill="' + C_MUT + '">vorher: 100 %</text><text x="' + (x2 + w / 2) + '" y="' + (base + 16) + '" font-size="12" text-anchor="middle" fill="' + C_MUT + '">nachher: ' + pc(up ? 100 + p : 100 - p) + '</text>';
    return s + '</svg>';
  }
  var PRICES = [20, 24, 30, 35, 40, 45, 48, 50, 60, 64, 75, 80, 90, 120, 150, 160, 200, 240, 250, 280, 300, 320, 400, 450, 500, 600, 800];
  var DOWN = [5, 10, 15, 20, 25, 30, 40, 50], UP = [2, 3, 4, 5, 8, 10, 12, 15, 20, 25];
  /* Preis und Prozentsatz mit Cent-genauen Ergebnissen */
  function pickPP(ps, list) { for (var t = 0; t < 100; t++) { var G = M.pick(list || PRICES), p = M.pick(ps); if (Math.abs(G * p - Math.round(G * p)) < 1e-9) return { G: G, p: p }; } return { G: 80, p: 25 }; }
  var ART = [['Eine Jacke', 'die Jacke'], ['Ein Fahrrad', 'das Fahrrad'], ['Ein Paar Sportschuhe', 'das Paar Sportschuhe'], ['Eine Spielkonsole', 'die Spielkonsole'], ['Ein Rucksack', 'der Rucksack'], ['Ein Kopfhörer', 'der Kopfhörer'], ['Ein Skateboard', 'das Skateboard'], ['Eine Uhr', 'die Uhr']];
  var gen = {
    faktor: function () {
      var up = Math.random() < 0.5, p = M.pick(up ? [3, 5, 8, 10, 12, 15, 19, 20, 25, 40, 50] : [3, 5, 8, 10, 15, 20, 25, 30, 35, 40, 60, 75]), q = qOf(p, up);
      return { skill: 'Veränderungsfaktor bestimmen', level: 1, q: 'Ein Preis wird um ' + pc(p) + (up ? ' erhöht' : ' gesenkt') + '. Mit welchem Faktor q musst du den alten Preis multiplizieren, um den neuen Preis zu erhalten? Gib q als Dezimalzahl an.',
        inputs: [{ kind: 'num', label: 'q =', answer: q }],
        hints: ['Der alte Preis ist 100 %. ' + (up ? 'Bei einer Erhöhung kommen ' + pc(p) + ' dazu.' : 'Bei einer Senkung fallen ' + pc(p) + ' weg.'), 'Neuer Preis: 100 % ' + (up ? '+ ' : '− ') + pc(p) + ' = ' + pc(up ? 100 + p : 100 - p) + '.', pc(up ? 100 + p : 100 - p) + ' als Dezimalzahl: ' + f(q) + '.'],
        solution: '100 % ' + (up ? '+ ' : '− ') + pc(p) + ' = ' + pc(up ? 100 + p : 100 - p) + ' = ' + f(q) + '. Also q = ' + f(q) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (Math.abs(x - p / 100) < 1e-9) return 'Das ist nur der Anteil der Änderung. Der neue Preis besteht aus 100 % ' + (up ? 'plus' : 'minus') + ' ' + pc(p) + '.'; if (Math.abs(x - qOf(p, !up)) < 1e-9) return 'Achte auf die Richtung: Bei einer ' + (up ? 'Erhöhung ist q größer als 1.' : 'Senkung ist q kleiner als 1.'); if (Math.abs(x - (up ? 100 + p : 100 - p)) < 1e-9) return 'Schreibe den Prozentsatz als Dezimalzahl: ' + pc(up ? 100 + p : 100 - p) + ' = ' + f(q) + '.'; return null; },
        verify: function () { return Math.abs(q * 100 - (up ? 100 + p : 100 - p)) < 1e-9 || 'falsch'; } };
    },
    rabatt: function (lvl) {
      var o = pickPP(DOWN), art = M.pick(ART), R = o.G * o.p / 100, N = o.G - R;
      return { skill: 'Rabatt berechnen', level: lvl, q: art[0] + ' kostet ' + eur(o.G) + '. Im Schlussverkauf gibt es ' + pc(o.p) + ' Rabatt.<br>a) Wie viel Euro sparst du?<br>b) Wie viel kostet ' + art[1] + ' jetzt?' + bars(o.G, N, o.p, false, { nl: '?' }),
        inputs: [{ kind: 'num', label: 'a) Ersparnis', unit: '€', answer: R, tol: 0.005 }, { kind: 'num', label: 'b) neuer Preis', unit: '€', answer: N, tol: 0.005 }],
        hints: ['Der Rabatt ist ein Prozentwert: ' + pc(o.p) + ' von ' + eur(o.G) + '.', 'Ersparnis: ' + f(o.G) + ' € · ' + f(o.p / 100) + ' = ' + eur(R) + '.', 'Neuer Preis: ' + eur(o.G) + ' − ' + eur(R) + '. Schneller mit dem Faktor: ' + f(o.G) + ' € · ' + f(qOf(o.p, false)) + '.'],
        solution: 'a) ' + f(o.G) + ' € · ' + f(o.p / 100) + ' = ' + eur(R) + '. b) ' + eur(o.G) + ' − ' + eur(R) + ' = ' + eur(N) + '. Kontrolle mit dem Faktor: ' + f(o.G) + ' € · ' + f(qOf(o.p, false)) + ' = ' + eur(N) + '.',
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); if (b !== null && near(b, R) && !near(R, N)) return 'In b) ist der neue Preis gesucht, nicht die Ersparnis. Ziehe den Rabatt vom alten Preis ab.'; if (b !== null && near(b, o.G - o.p)) return 'Du hast ' + o.p + ' € abgezogen. Der Rabatt beträgt aber ' + pc(o.p) + ' des Preises, also ' + eur(R) + '.'; return null; },
        verify: function () { return near(o.G * qOf(o.p, false), N) || 'falsch'; } };
    },
    erhoehung: function () {
      var o = pickPP(UP, [200, 250, 300, 400, 450, 500, 600, 640, 700, 750, 800, 900]), N = o.G * qOf(o.p, true);
      var ctx = M.pick([['Die Monatsmiete einer Wohnung beträgt', 'Die Miete steigt um', 'Wie hoch ist die neue Miete?'], ['Eine Klassenfahrt kostet pro Person', 'Wegen höherer Buskosten steigt der Preis um', 'Wie viel kostet die Fahrt jetzt pro Person?'], ['Ein gebrauchtes Moped kostet', 'Der Händler erhöht den Preis um', 'Wie viel kostet es jetzt?']]);
      return { skill: 'Preiserhöhung (vermehrter Grundwert)', level: 2, q: ctx[0] + ' ' + eur(o.G) + '. ' + ctx[1] + ' ' + pc(o.p) + '. ' + ctx[2] + bars(o.G, N, o.p, true, { nl: '?' }),
        inputs: [{ kind: 'num', label: 'neuer Preis', unit: '€', answer: r2(N), tol: 0.005 }],
        hints: ['Der neue Preis ist mehr als 100 %: 100 % + ' + pc(o.p) + ' = ' + pc(100 + o.p) + '.', 'Wachstumsfaktor: q = ' + f(qOf(o.p, true)) + '.', f(o.G) + ' € · ' + f(qOf(o.p, true)) + '.'],
        solution: 'q = 1 + ' + f(o.p / 100) + ' = ' + f(qOf(o.p, true)) + '. Neuer Preis: ' + f(o.G) + ' € · ' + f(qOf(o.p, true)) + ' = ' + eur(N) + '. (Oder: Erhöhung ' + f(o.G) + ' · ' + f(o.p / 100) + ' = ' + eur(o.G * o.p / 100) + ', dazu addieren.)',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (near(x, o.G * o.p / 100)) return 'Das ist nur die Erhöhung. Addiere sie noch zum alten Preis.'; if (near(x, o.G * qOf(o.p, false))) return 'Der Preis steigt. Der Faktor muss größer als 1 sein: ' + f(qOf(o.p, true)) + '.'; return null; },
        verify: function () { return near(o.G + o.G * o.p / 100, N) || 'falsch'; } };
    },
    mitfaktor: function () {
      var up = Math.random() < 0.5, o = pickPP(up ? UP : DOWN), q = qOf(o.p, up), N = o.G * q;
      return { skill: 'Neuen Wert mit dem Faktor berechnen', level: 2, q: 'Berechne den neuen Wert mit dem Veränderungsfaktor.<br>Alter Preis: ' + eur(o.G) + ', Änderung: ' + (up ? '+' : '−') + pc(o.p) + '.',
        inputs: [{ kind: 'num', label: 'q =', answer: q }, { kind: 'num', label: 'neuer Preis', unit: '€', answer: r2(N), tol: 0.005 }],
        hints: ['q = 1 ' + (up ? '+ ' : '− ') + f(o.p / 100) + '.', 'q = ' + f(q) + '.', 'Neuer Preis = alter Preis · q = ' + f(o.G) + ' € · ' + f(q) + '.'],
        solution: 'q = ' + f(q) + '. ' + f(o.G) + ' € · ' + f(q) + ' = ' + eur(N) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - qOf(o.p, !up)) < 1e-9) return 'Achte auf die Richtung: Bei einer ' + (up ? 'Erhöhung ist q größer als 1.' : 'Senkung ist q kleiner als 1.'); return null; },
        verify: function () { return near(o.G + (up ? 1 : -1) * o.G * o.p / 100, N) || 'falsch'; } };
    },
    mwst: function () {
      var net = M.pick([100, 200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]), br = net * 1.19;
      var art = M.pick(['Ein Laptop', 'Eine Waschmaschine', 'Ein E-Bike', 'Ein Sofa']);
      return { skill: 'Mehrwertsteuer aufschlagen', level: 2, q: art + ' kostet ohne Mehrwertsteuer (netto) ' + eur(net) + '. Dazu kommen 19 % Mehrwertsteuer. Wie hoch ist der Preis mit Mehrwertsteuer (brutto)?',
        inputs: [{ kind: 'num', label: 'Bruttopreis', unit: '€', answer: r2(br), tol: 0.005 }],
        hints: ['Der Nettopreis ist der Grundwert (100 %). Brutto sind 100 % + 19 % = 119 %.', 'Faktor q = 1,19.', f(net) + ' € · 1,19.'],
        solution: f(net) + ' € · 1,19 = ' + eur(br) + '. (Steuer: ' + f(net) + ' · 0,19 = ' + eur(net * 0.19) + ')',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, net * 0.19)) return 'Das ist nur die Mehrwertsteuer. Der Bruttopreis ist Nettopreis plus Steuer.'; if (x !== null && near(x, net + 19)) return 'Es kommen nicht 19 € dazu, sondern 19 % des Nettopreises.'; return null; },
        verify: function () { return near(net + net * 0.19, br) || 'falsch'; } };
    },
    rueck: function () {
      var up = Math.random() < 0.35, o = pickPP(up ? [10, 20, 25, 50] : [10, 20, 25, 30, 40, 50], [40, 60, 80, 100, 120, 160, 200, 240, 300, 400]), q = qOf(o.p, up), N = r2(o.G * q);
      return { skill: 'Alten Preis zurückrechnen', level: 3, q: up ? 'Nach einer Preiserhöhung um ' + pc(o.p) + ' kostet ein Konzertticket ' + eur(N) + '. Wie viel kostete es vorher?' : 'Im Sonderangebot ist ein Zelt um ' + pc(o.p) + ' reduziert und kostet jetzt ' + eur(N) + '. Wie viel kostete es ursprünglich?',
        inputs: [{ kind: 'num', label: 'alter Preis', unit: '€', answer: o.G, tol: 0.005 }],
        hints: ['Der <b>alte</b> Preis ist der Grundwert (100 %). Der neue Preis entspricht ' + pc(up ? 100 + o.p : 100 - o.p) + '.', 'Also gilt: alter Preis · ' + f(q) + ' = ' + eur(N) + '.', 'Rechne rückwärts: ' + f(N) + ' € : ' + f(q) + '.'],
        solution: 'Alter Preis · ' + f(q) + ' = ' + eur(N) + ' ⇒ alter Preis = ' + f(N) + ' € : ' + f(q) + ' = ' + eur(o.G) + '. Probe: ' + f(o.G) + ' € · ' + f(q) + ' = ' + eur(N) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; if (near(x, N * qOf(o.p, !up))) return 'Du hast ' + pc(o.p) + ' vom <b>neuen</b> Preis ' + (up ? 'abgezogen' : 'addiert') + '. Die Prozente beziehen sich aber auf den alten Preis. Teile deshalb durch ' + f(q) + '.'; if (near(x, N * q)) return 'Du musst rückwärts rechnen: geteilt durch ' + f(q) + ', nicht mal.'; return null; },
        verify: function () { return near(o.G * q, N) || 'falsch'; } };
    },
    prozent: function () {
      var up = Math.random() < 0.5, o = pickPP(up ? [5, 10, 15, 20, 25, 30, 40, 50] : [5, 10, 15, 20, 25, 30, 40, 50, 60], [100, 120, 150, 160, 200, 240, 250, 300, 400]), q = qOf(o.p, up), N = r2(o.G * q);
      return { skill: 'Prozentuale Änderung über den Faktor', level: 2, q: 'Der Preis eines Tablets ändert sich von ' + eur(o.G) + ' auf ' + eur(N) + '.<br>a) Berechne den Faktor q = neuer Preis : alter Preis.<br>b) Um wie viel Prozent wurde der Preis ' + (up ? 'erhöht' : 'gesenkt') + '?',
        inputs: [{ kind: 'num', label: 'a) q =', answer: q }, { kind: 'num', label: 'b) Änderung', unit: '%', answer: o.p }],
        hints: ['q = ' + f(N) + ' : ' + f(o.G) + '.', 'q = ' + f(q) + '. Das sind ' + pc(q * 100) + ' des alten Preises.', 'Vergleiche mit 100 %: ' + (up ? pc(q * 100) + ' − 100 %' : '100 % − ' + pc(q * 100)) + '.'],
        solution: 'a) q = ' + f(N) + ' : ' + f(o.G) + ' = ' + f(q) + '. b) ' + f(q) + ' = ' + pc(q * 100) + ', also ' + (up ? 'eine Erhöhung' : 'eine Senkung') + ' um ' + pc(o.p) + '.',
        mistakes: function (v) { var x = M.parseNum(v[1]); if (x !== null && Math.abs(x - q * 100) < 1e-9) return 'Das ist der neue Preis in Prozent vom alten. Gefragt ist die Änderung gegenüber 100 %.'; return null; },
        verify: function () { return near(o.G * (1 + (up ? 1 : -1) * o.p / 100), N) || 'falsch'; } };
    },
    zuordnen: function () {
      var p = M.pick([10, 20, 25, 30, 40, 60, 70, 80]), up = Math.random() < 0.5, q = qOf(p, up);
      var cand = [q, qOf(p, !up), p / 100, (100 - p) / 1000, 1 + p / 1000].map(function (x) { return Math.round(x * 10000) / 10000; });
      var opts = [], seen = {}; cand.forEach(function (x) { if (!seen[x] && opts.length < 4 && x > 0) { seen[x] = 1; opts.push(x); } });
      opts = M.shuffle(opts);
      return { skill: 'Faktor erkennen', level: 1, q: 'Welcher Faktor gehört zu einer ' + (up ? 'Preiserhöhung' : 'Preissenkung') + ' um ' + pc(p) + '?',
        inputs: [{ kind: 'mc', label: 'Faktor q', options: opts.map(function (x) { return 'q = ' + f(x); }), answer: opts.indexOf(q) }],
        hints: [(up ? 'Erhöhung' : 'Senkung') + ': Der neue Preis ist ' + (up ? 'mehr' : 'weniger') + ' als 100 %.', '100 % ' + (up ? '+ ' : '− ') + pc(p) + ' = ' + pc(up ? 100 + p : 100 - p) + '.', 'Schreibe als Dezimalzahl.'],
        solution: '100 % ' + (up ? '+ ' : '− ') + pc(p) + ' = ' + pc(up ? 100 + p : 100 - p) + ', also q = ' + f(q) + '.' };
    },
    zweimal: function () {
      var G = M.pick([100, 200, 400, 500, 800]), p1 = M.pick([10, 20, 25, 50]), p2 = M.pick([10, 20, 25, 50]), firstUp = Math.random() < 0.5;
      var q1 = qOf(p1, firstUp), q2 = qOf(p2, !firstUp), Z = r2(G * q1), E = r2(G * q1 * q2), cmp = Math.abs(E - G) < 0.005 ? 2 : E > G ? 0 : 1;
      return { skill: 'Zwei Änderungen nacheinander', level: 3, q: 'Ein Fernseher kostet ' + eur(G) + '. Zuerst wird der Preis um ' + pc(p1) + (firstUp ? ' erhöht' : ' gesenkt') + ', einige Wochen später um ' + pc(p2) + (firstUp ? ' gesenkt' : ' erhöht') + '.<br>a) Wie viel kostet der Fernseher am Ende?<br>b) Ist er jetzt teurer, billiger oder genauso teuer wie am Anfang?',
        inputs: [{ kind: 'num', label: 'a) Endpreis', unit: '€', answer: E, tol: 0.005 }, { kind: 'mc', label: 'b) Vergleich mit dem Anfangspreis', options: ['teurer', 'billiger', 'genauso teuer'], answer: cmp }],
        hints: ['Rechne Schritt für Schritt. Die zweite Änderung bezieht sich auf den <b>neuen</b> Preis nach der ersten Änderung.', 'Nach der ersten Änderung: ' + f(G) + ' € · ' + f(q1) + ' = ' + eur(Z) + '.', 'Nach der zweiten Änderung: ' + f(Z) + ' € · ' + f(q2) + '.'],
        solution: '1. Schritt: ' + f(G) + ' € · ' + f(q1) + ' = ' + eur(Z) + '. 2. Schritt: ' + f(Z) + ' € · ' + f(q2) + ' = ' + eur(E) + '. Der Fernseher ist am Ende ' + ['teurer', 'billiger', 'genauso teuer'][cmp] + (cmp === 2 ? '.' : ' als am Anfang (' + eur(G) + ').') + (p1 === p2 ? ' Obwohl beide Male ' + pc(p1) + ' verändert wurde, ist der Endpreis niedriger: Die Prozente beziehen sich auf verschiedene Grundwerte.' : ''),
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && near(x, G * (1 + ((firstUp ? 1 : -1) * p1 + (firstUp ? -1 : 1) * p2) / 100)) && !near(x, E)) return 'Du hast die Prozentsätze einfach verrechnet. Die zweite Änderung bezieht sich aber auf den neuen Preis ' + eur(Z) + ', nicht auf ' + eur(G) + '.'; return null; },
        verify: function () { return near(G * q1 * q2, E) || 'falsch'; } };
    }
  };

  return {
    id: '023', title: 'Rabatt, Preiserhöhung und Preissenkung', bereich: 'Prozent', minutes: '45 bis 60',
    vorkenntnisse: 'Prozentwert, Grundwert und Prozentsatz berechnen (Module 017 bis 019), Dezimalzahlen multiplizieren',
    lead: 'Minus 30 % im Schlussverkauf, plus 5 % bei der Miete: Mit dem Veränderungsfaktor berechnest du neue Preise in einem Schritt.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/7qPr-ik4wp8', title: 'Rabatt, Nachlass, Preissenkung berechnen | Prozentrechnung  - einfach erklärt | Lehrerschm', ch: 'Lehrerschmidt' }, html: '<p>Im Sportgeschäft hängt ein Schild: <b>„Alle Sneaker 30 % billiger!“</b> Die Lieblingsschuhe von Elif kosteten vorher <b>80 €</b>. Ihr Bruder rechnet: „30 % von 80 € sind 24 €, also kosten sie 56 €.“ Elif rechnet in einem Schritt: <b>80 € · 0,7 = 56 €</b>.</p><p class="note">Leitfrage: Warum darf Elif einfach mit 0,7 multiplizieren? Und welche Zahl braucht man bei einer Preiserhöhung?</p><p>In diesem Modul lernst du den Veränderungsfaktor kennen. Mit ihm rechnest du Rabatte, Preiserhöhungen und sogar alte Preise schnell und sicher aus.</p>' },
    ziele: ['Ich berechne Rabatt und neuen Preis bei einer Preissenkung.', 'Ich berechne den neuen Preis bei einer Preiserhöhung, zum Beispiel mit Mehrwertsteuer.', 'Ich bestimme den Veränderungsfaktor q zu einer prozentualen Änderung.', 'Ich rechne vom neuen Preis auf den alten Preis zurück.', 'Ich bestimme, um wie viel Prozent sich ein Preis verändert hat.'],
    fachwoerter: [['Rabatt', 'Ein Preisnachlass, meist in Prozent vom ursprünglichen Preis angegeben.'], ['Veränderungsfaktor q', 'Die Zahl, mit der man den alten Wert multipliziert, um den neuen Wert zu erhalten. Senkung: q < 1, Erhöhung: q > 1.'], ['vermehrter Grundwert', 'Der neue Wert nach einer Erhöhung: mehr als 100 % des Grundwerts.'], ['verminderter Grundwert', 'Der neue Wert nach einer Senkung: weniger als 100 % des Grundwerts.'], ['Mehrwertsteuer', 'Steuer, die auf den Nettopreis aufgeschlagen wird, meist 19 %.']],
    diagnose: [
      { q: 'Wie viel sind 20 % von 60 €?', options: ['12 €', '20 €', '3 €', 'Weiß ich noch nicht'], answer: 0, why: '10 % sind 6 €, also 20 % sind 12 €.', review: 'Prozentwert berechnen (Modul 017)' },
      { q: 'Welche Dezimalzahl gehört zu 85 %?', options: ['0,85', '8,5', '0,085', 'Weiß ich noch nicht'], answer: 0, why: '85 % = 85 Hundertstel = 0,85.', review: 'Prozent und Dezimalzahlen (Modul 016)' },
      { q: 'Was ergibt 40 · 0,75?', options: ['30', '3', '300', 'Weiß ich noch nicht'], answer: 0, why: '0,75 sind drei Viertel. Drei Viertel von 40 sind 30.', review: 'Dezimalzahlen multiplizieren' },
      { q: '45 € sind 75 % eines Preises. Wie hoch ist der ganze Preis?', options: ['60 €', '33,75 €', '120 €', 'Weiß ich noch nicht'], answer: 0, why: '75 % sind 45 €, also 25 % sind 15 € und 100 % sind 60 €.', review: 'Grundwert berechnen (Modul 018)' }],
    erklaerung:
      '<h3>1. Preissenkung (Rabatt)</h3><p>Der alte Preis ist der Grundwert, also 100 %. Bei 30 % Rabatt bleiben 100 % − 30 % = <b>70 %</b> übrig.</p>' + bars(80, 56, 30, false) +
      '<p><b>Weg 1 (in zwei Schritten):</b> Rabatt 80 € · 0,3 = 24 €. Neuer Preis 80 € − 24 € = 56 €.<br><b>Weg 2 (in einem Schritt):</b> 80 € · 0,7 = 56 €.</p>' +
      '<h3>2. Preiserhöhung</h3><p>Steigt ein Preis um 5 %, beträgt der neue Preis 100 % + 5 % = <b>105 %</b> des alten Preises. 600 € Miete werden zu 600 € · 1,05 = 630 €.</p>' +
      '<div class="merk"><b>Merke:</b> <span class="big-math">neuer Wert = alter Wert · q</span><br>Senkung um p %: q = 1 − p : 100 (zum Beispiel −30 % ⇒ q = 0,7)<br>Erhöhung um p %: q = 1 + p : 100 (zum Beispiel +5 % ⇒ q = 1,05)</div>' +
      '<h3>3. Rückwärts rechnen</h3><p>Kennt man den neuen Preis, teilt man durch q: Ein um 20 % reduziertes Zelt kostet 96 €. Alter Preis: 96 € : 0,8 = 120 €.</p><p class="note"><b>Achtung:</b> Es ist falsch, 20 % von 96 € auf 96 € aufzuschlagen. Die 20 % beziehen sich auf den <b>alten</b> Preis.</p>' +
      '<h3>4. Um wie viel Prozent?</h3><p>Teile den neuen durch den alten Preis: 56 € : 80 € = 0,7 = 70 %. Der Preis wurde also um 30 % gesenkt.</p>',
    entdecken: {
      html: '<p>Stelle einen Preis und eine Änderung in Prozent ein. Negative Werte bedeuten eine Senkung.</p><div class="ctl"><label>alter Preis = <b id="v_g"></b> <input type="range" id="r_g" min="20" max="200" step="10" value="80"></label><label>Änderung = <b id="v_p"></b> <input type="range" id="r_p" min="-50" max="50" step="5" value="-30"></label></div><div id="e_g"></div><p class="big-math" id="e_t"></p><p class="note">Beobachte den Faktor q. Wann ist er größer als 1, wann kleiner? Was passiert bei 0 %?</p>',
      init: function (root, done) {
        var n = 0, q = function (s) { return root.querySelector(s); };
        function draw() {
          var G = +q('#r_g').value, p = +q('#r_p').value, up = p >= 0, k = qOf(Math.abs(p), up), N = G * k;
          q('#v_g').textContent = G + ' €'; q('#v_p').textContent = (p > 0 ? '+' : p < 0 ? '−' : '') + Math.abs(p) + ' %';
          q('#e_g').innerHTML = bars(G, N, Math.abs(p), up);
          q('#e_t').innerHTML = 'q = ' + f(k) + ' &nbsp; ' + G + ' € · ' + f(k) + ' = ' + eur(N);
        }
        root.querySelectorAll('input[type=range]').forEach(function (x) { x.addEventListener('input', function () { draw(); n++; if (n >= 3) done('Gut beobachtet: Bei einer Senkung ist q kleiner als 1, bei einer Erhöhung größer als 1. Bei 0 % ist q = 1 und der Preis bleibt gleich.'); }); });
        draw();
      }
    },
    beispiel: { title: 'Fahrrad im Angebot', q: 'Ein Fahrrad kostet 450 €. Im Frühjahr wird es um 15 % teurer. Im Herbst gibt es auf den neuen Preis 20 % Rabatt. Wie viel kostet das Fahrrad im Herbst?',
      steps: ['Erste Änderung: Erhöhung um 15 %, also q = 1,15.', 'Preis im Frühjahr: 450 € · 1,15 = 517,50 €.', 'Zweite Änderung: Senkung um 20 % vom neuen Preis, also q = 0,8.', 'Preis im Herbst: 517,50 € · 0,8 = 414 €.', 'Antwort: Im Herbst kostet das Fahrrad 414 €. Es ist also billiger als am Anfang, obwohl man vielleicht „+15 % und −20 % = −5 %“ vermuten würde: 450 € · 0,95 = 427,50 € wäre falsch.'] },
    tasks: { gen: gen, plan: { G: ['zuordnen:1', 'faktor:1', 'rabatt:1', 'erhoehung:2'], S: ['faktor:1', 'rabatt:2', 'erhoehung:2', 'mitfaktor:2', 'mwst:2'], E: ['rabatt:2', 'mitfaktor:2', 'mwst:2', 'prozent:2', 'rueck:3', 'erhoehung:2'] },
      extra: 'zweimal', test: ['faktor:1', 'rabatt:2', 'erhoehung:2', 'mwst:2', 'prozent:2', 'rueck:3'] },
    lerncheck: ['Ich berechne Rabatte und neue Preise.', 'Ich bestimme den Veränderungsfaktor für Erhöhungen und Senkungen.', 'Ich rechne vom neuen auf den alten Preis zurück.', 'Ich bestimme die prozentuale Änderung eines Preises.']
  };
})();
