/* Modul 016 (Klasse 7) · Prozentrechnung verstehen */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  var F = M.F, fh = M.fhtml;
  function r2(x) { return Math.round(x * 100) / 100; }
  function f(x) { return M.fmtNum(Math.round(x * 1e6) / 1e6); }
  function pc(x) { return f(x) + ' %'; }
  function tab(rows) { return '<div style="overflow-x:auto;max-width:calc(100vw - 72px)"><table class="tab">' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  function feld(n, label) {
    var s = '<svg class="viz" viewBox="0 0 214 214" role="img" aria-label="' + (label || 'Hunderterfeld') + '" style="max-width:230px">';
    for (var i = 0; i < 100; i++) { var r = Math.floor(i / 10), c = i % 10; s += '<rect x="' + (7 + c * 20) + '" y="' + (7 + r * 20) + '" width="20" height="20" fill="' + (i < n ? HI : '#fff') + '" stroke="' + LINE + '" stroke-width="1"/>'; }
    return s + '<rect x="7" y="7" width="200" height="200" fill="none" stroke="' + LINE + '" stroke-width="2.5"/></svg>';
  }
  var NICE_D = [2, 4, 5, 10, 20, 25, 50];
  function niceFrac(minD) { var d, n; do { d = M.pick(NICE_D.filter(function (z) { return z >= (minD || 2); })); n = M.rnd(1, d - 1); } while (M.gcd(n, d) !== 1); return F(n, d); }
  function fracPct(fr) { return fr.n * 100 / fr.d; }

  var gen = {
    hunderter: function () {
      var n = M.rnd(3, 97);
      return { skill: 'Prozent im Hunderterfeld', level: 1, q: 'Wie viel Prozent des Hunderterfeldes sind gefärbt?' + feld(n),
        inputs: [{ kind: 'num', answer: n, label: 'Anteil', unit: '%' }],
        hints: ['Das ganze Feld hat 100 Kästchen. Ein Kästchen ist 1 % des Feldes.', 'Zähle die vollen Zeilen (je 10 Kästchen) und dann die einzelnen Kästchen.', 'Es sind ' + Math.floor(n / 10) + ' volle Zeilen und ' + (n % 10) + ' einzelne Kästchen.'],
        solution: Math.floor(n / 10) + ' · 10 + ' + (n % 10) + ' = ' + n + ' von 100 Kästchen sind gefärbt. Das sind <span class="frac"><span>' + n + '</span><span>100</span></span> = <b>' + n + ' %</b>.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x === 100 - n && x !== n) return 'Du hast die weißen Kästchen gezählt. Gefragt ist der gefärbte Anteil.'; return null; },
        verify: function () { return n > 0 && n < 100 || 'falsch'; } };
    },
    bruch_prozent: function (lvl) {
      var fr = niceFrac(lvl >= 2 ? 4 : 2), p = fracPct(fr), k = 100 / fr.d;
      return { skill: 'Bruch in Prozent', q: 'Schreibe den Anteil ' + fh(fr) + ' in Prozent.',
        inputs: [{ kind: 'num', answer: p, label: fh(fr) + ' =', unit: '%' }],
        hints: ['Prozent heißt Hundertstel. Erweitere den Bruch so, dass im Nenner 100 steht.', 'Erweitere mit ' + k + ': ' + fr.d + ' · ' + k + ' = 100.', fh(fr) + ' = <span class="frac"><span>' + fr.n + ' · ' + k + '</span><span>' + fr.d + ' · ' + k + '</span></span> = <span class="frac"><span>' + p + '</span><span>100</span></span>.'],
        solution: fh(fr) + ' = <span class="frac"><span>' + p + '</span><span>100</span></span> = <b>' + p + ' %</b> (erweitert mit ' + k + ').',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null || x === p) return null; if (x === fr.n) return 'Du hast nur den Zähler abgeschrieben. Erweitere zuerst auf den Nenner 100.'; if (Math.abs(x - fr.n / fr.d) < 1e-9) return 'Das ist die Dezimalzahl. In Prozent musst du noch mit 100 multiplizieren.'; return null; },
        verify: function () { return Math.abs(p / 100 - fr.n / fr.d) < 1e-12 || 'falsch'; } };
    },
    dezimal: function (lvl) {
      var p = lvl <= 1 ? M.rnd(1, 9) * 10 + M.pick([0, 5]) : M.pick([M.rnd(1, 9), M.rnd(11, 99), M.rnd(101, 150), M.rnd(1, 99) + 0.5]);
      if (p >= 100 && lvl < 3) p = M.rnd(11, 99);
      var dec = Math.round(p * 10) / 1000, toP = Math.random() < 0.5;
      return { skill: 'Dezimalzahl und Prozent', q: toP ? 'Schreibe die Dezimalzahl <b>' + f(dec) + '</b> in Prozent.' : 'Schreibe <b>' + pc(p) + '</b> als Dezimalzahl.',
        inputs: [toP ? { kind: 'num', answer: p, label: f(dec) + ' =', unit: '%' } : { kind: 'num', answer: dec, label: pc(p) + ' =' }],
        hints: ['1 % = 0,01. Prozent bedeutet „von Hundert“, also geteilt durch 100.', toP ? 'Multipliziere mit 100: Das Komma rutscht zwei Stellen nach rechts.' : 'Teile durch 100: Das Komma rutscht zwei Stellen nach links.', toP ? f(dec) + ' · 100 = ' + f(p) + '.' : f(p) + ' : 100 = ' + f(dec) + '.'],
        solution: toP ? f(dec) + ' = ' + f(dec) + ' · 100 % = <b>' + pc(p) + '</b>' : pc(p) + ' = ' + f(p) + ' : 100 = <b>' + f(dec) + '</b>',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null) return null; var want = toP ? p : dec; if (Math.abs(x - want) < 1e-9) return null; if (Math.abs(x - want * 10) < 1e-9 || Math.abs(x - want / 10) < 1e-9) return 'Das Komma ist um eine Stelle falsch. Bei Prozent rutscht es immer um <b>zwei</b> Stellen, denn 1 % = 0,01.'; return null; },
        verify: function () { return Math.abs(dec * 100 - p) < 1e-9 || 'falsch'; } };
    },
    kette: function (lvl) {
      var fr = niceFrac(4), p = fracPct(fr);
      return { skill: 'Prozent als Bruch und Dezimalzahl', q: 'Schreibe <b>' + pc(p) + '</b><br>a) als Dezimalzahl<br>b) als vollständig gekürzten Bruch.',
        inputs: [{ kind: 'num', answer: p / 100, label: 'a) Dezimalzahl' }, { kind: 'frac', answer: fr, reduce: true, label: 'b) Bruch (gekürzt)', placeholder: 'z. B. 3/4' }],
        hints: [pc(p) + ' bedeutet ' + f(p) + ' Hundertstel: <span class="frac"><span>' + p + '</span><span>100</span></span>.', 'Als Dezimalzahl: ' + f(p) + ' : 100 = ' + f(p / 100) + '.', 'Kürze <span class="frac"><span>' + p + '</span><span>100</span></span> durch ' + M.gcd(p, 100) + '.'],
        solution: pc(p) + ' = <span class="frac"><span>' + p + '</span><span>100</span></span> = <b>' + f(p / 100) + '</b> = <b>' + fh(fr) + '</b> (gekürzt durch ' + M.gcd(p, 100) + ').',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - p / 10) < 1e-9) return 'Teile durch 100, nicht durch 10. Das Komma rutscht zwei Stellen nach links.'; return null; },
        verify: function () { return Math.abs(fr.n / fr.d * 100 - p) < 1e-9 || 'falsch'; } };
    },
    begriffe: function () {
      var S = M.pick([
        function () { var G = M.pick([20, 25, 50]), p; do { p = M.pick([20, 40, 60, 80, 12, 36, 24, 30, 15]); } while ((G * p) % 100 !== 0); var W = G * p / 100; return [G, W, p, 'Von den ' + G + ' Kindern der Klasse 7c kommen ' + f(W) + ' mit dem Fahrrad zur Schule. Das sind ' + p + ' %.', 'alle Kinder der Klasse', 'die Fahrradfahrer']; },
        function () { var G = M.pick([200, 300, 400, 500]), p = M.pick([10, 15, 20, 25, 30]), W = G * p / 100; return [G, W, p, 'Ein Fahrrad kostet ' + G + ' €. Im Angebot ist es um ' + p + ' % billiger. Man spart ' + f(W) + ' €.', 'der ursprüngliche Preis', 'die Ersparnis']; },
        function () { var G = M.pick([600, 800, 1000, 1200]), p = M.pick([5, 10, 25, 30, 40]), W = G * p / 100; return [G, W, p, 'Eine Schule hat ' + G + ' Schülerinnen und Schüler. ' + p + ' % davon, also ' + f(W) + ', nehmen an der AG-Woche teil.', 'alle Schülerinnen und Schüler', 'die Teilnehmenden']; }])();
      var G = S[0], W = S[1], p = S[2];
      return { skill: 'Grundwert, Prozentwert, Prozentsatz', q: S[3] + '<br>Gib den Grundwert G, den Prozentwert W und den Prozentsatz p % an.',
        inputs: [{ kind: 'num', answer: G, label: 'G =' }, { kind: 'num', answer: W, label: 'W =' }, { kind: 'num', answer: p, label: 'p % =', unit: '%' }],
        hints: ['Der Grundwert G ist das Ganze, also 100 %. Hier: ' + S[4] + '.', 'Der Prozentwert W ist der Teil vom Ganzen. Hier: ' + S[5] + '.', 'Der Prozentsatz p % ist die Zahl mit dem Prozentzeichen.'],
        solution: 'G = <b>' + f(G) + '</b> (' + S[4] + ', das Ganze), W = <b>' + f(W) + '</b> (' + S[5] + ', der Teil), p % = <b>' + p + ' %</b>.',
        mistakes: function (v) { var a = M.parseNum(v[0]), b = M.parseNum(v[1]); if (a !== null && b !== null && a === W && b === G) return 'Du hast G und W vertauscht. Der Grundwert ist das Ganze, der Prozentwert ein Teil davon.'; if (a !== null && a === p && a !== G) return 'Der Prozentsatz ist nicht der Grundwert. G ist das Ganze, also eine Anzahl oder ein Betrag.'; return null; },
        verify: function () { return Math.abs(G * p / 100 - W) < 1e-9 || 'G, W, p passen nicht'; } };
    },
    vergleich: function () {
      for (var t = 0; t < 50; t++) {
        var ps = M.shuffle([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 90]).slice(0, 4);
        var forms = M.shuffle(['frac', 'dec', 'pct', M.pick(['frac', 'dec'])]);
        var ok = forms.every(function (fm, i) { return fm !== 'frac' || [2, 4, 5, 10, 20].some(function (d) { return ps[i] * d % 100 === 0; }); });
        if (ok) break;
      }
      var opts = ps.map(function (p, i) {
        if (forms[i] === 'pct') return pc(p);
        if (forms[i] === 'dec') return f(p / 100);
        return fh(M.red(F(p, 100)));
      });
      var mx = Math.max.apply(null, ps), idx = ps.indexOf(mx);
      return { skill: 'Anteile vergleichen', q: 'Welcher Anteil ist am <b>größten</b>?',
        inputs: [{ kind: 'mc', label: 'Wähle', options: opts, answer: idx }],
        hints: ['Schreibe alle Anteile in derselben Form, am besten in Prozent.', 'Dezimalzahl mal 100 ergibt Prozent. Einen Bruch erweiterst du auf den Nenner 100.', 'In Prozent: ' + ps.map(pc).join(', ') + '.'],
        solution: opts.map(function (o, i) { return forms[i] === 'pct' ? o : o + ' = ' + pc(ps[i]); }).join('; ') + '. Am größten ist <b>' + opts[idx] + '</b>.',
        verify: function () { return ps.filter(function (p) { return p === mx; }).length === 1 || 'doppelt'; } };
    },
    einfach: function (lvl) {
      var p = M.pick(lvl <= 1 ? [1, 10, 50] : [1, 10, 50, 25, 20]), G = M.pick([40, 60, 80, 200, 300, 400, 500, 1200]), W = G * p / 100;
      var unit = M.pick(['€', 'kg', 'm']), fr = M.red(F(p, 100)), fw = function (x) { return unit === '€' && x % 1 ? M.fmtNum(x, 2) : f(x); };
      var way = p === 1 ? '1 % ist ein Hundertstel: ' + G + ' : 100 = ' + fw(W) : p + ' % = ' + fh(fr) + ', also ' + G + ' : ' + fr.d + ' = ' + fw(W);
      return { skill: 'Einfache Prozentanteile', q: 'Wie viel sind <b>' + p + ' %</b> von ' + G + ' ' + unit + '?',
        inputs: [{ kind: 'num', answer: W, label: p + ' % von ' + G + ' ' + unit, unit: unit }],
        hints: ['Wichtige Prozentsätze kennst du als Brüche: 50 % = ' + fh(F(1, 2)) + ', 25 % = ' + fh(F(1, 4)) + ', 20 % = ' + fh(F(1, 5)) + ', 10 % = ' + fh(F(1, 10)) + ', 1 % = ' + fh(F(1, 100)) + '.', p + ' % = ' + fh(fr) + '. Du teilst also durch ' + fr.d + '.', G + ' : ' + fr.d + ' = ?'],
        solution: way + ' ' + unit + '. Also sind ' + p + ' % von ' + G + ' ' + unit + ' genau <b>' + fw(W) + ' ' + unit + '</b>.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && x !== W && Math.abs(x - G * p) < 1e-9) return 'Du hast mit ' + p + ' multipliziert. Prozent heißt Hundertstel: Du musst noch durch 100 teilen.'; return null; },
        verify: function () { return Math.abs(W / G - fr.n / fr.d) < 1e-12 || 'falsch'; } };
    },
    klassen: function () {
      var ds = M.shuffle([20, 25]), a, b, pa, pb;
      do { a = M.rnd(3, ds[0] - 3); b = M.rnd(3, ds[1] - 3); pa = a * 100 / ds[0]; pb = b * 100 / ds[1]; } while (pa === pb || Math.abs(pa - pb) > 25);
      var big = pa > pb ? 0 : 1, what = M.pick(['ein Haustier', 'ein Instrument', 'eine Brille', 'einen Handyvertrag']);
      return { skill: 'Anteile mit Prozent vergleichen', level: 3, q: 'In der Klasse 7a haben ' + a + ' von ' + ds[0] + ' Kindern ' + what + '. In der Klasse 7b sind es ' + b + ' von ' + ds[1] + ' Kindern.<br>a) Gib beide Anteile in Prozent an.<br>b) In welcher Klasse ist der Anteil größer?',
        inputs: [{ kind: 'num', answer: pa, label: 'a) 7a', unit: '%' }, { kind: 'num', answer: pb, label: 'a) 7b', unit: '%' }, { kind: 'mc', label: 'b) Größer ist der Anteil in', options: ['Klasse 7a', 'Klasse 7b'], answer: big }],
        hints: ['Vergleiche nicht die Anzahlen. Die Klassen sind verschieden groß.', 'Schreibe die Anteile als Bruch und erweitere auf den Nenner 100: ' + fh(F(a, ds[0]), true) + ' = <span class="frac"><span>' + pa + '</span><span>100</span></span>.', '7b: ' + fh(F(b, ds[1]), true) + ', erweitere mit ' + (100 / ds[1]) + '.'],
        solution: '7a: ' + fh(F(a, ds[0]), true) + ' = <span class="frac"><span>' + pa + '</span><span>100</span></span> = ' + pc(pa) + '. 7b: ' + fh(F(b, ds[1]), true) + ' = <span class="frac"><span>' + pb + '</span><span>100</span></span> = ' + pc(pb) + '. Der Anteil ist in <b>Klasse 7' + (big ? 'b' : 'a') + '</b> größer' + ((a > b) !== (big === 0) ? ', obwohl dort weniger Kinder ' + what + ' haben.' : '.'),
        verify: function () { return ((a / ds[0] > b / ds[1]) === (big === 0)) || 'Vergleich falsch'; } };
    }
  };

  return {
    id: '016', title: 'Prozentrechnung verstehen', bereich: 'Prozent', minutes: '45 bis 60',
    vorkenntnisse: 'Brüche erweitern und kürzen, Dezimalzahlen',
    lead: '30 % Rabatt, 70 % Akku, 5 % Zinsen: Prozente sind überall. Du lernst, was Prozent bedeutet, wie Brüche, Dezimalzahlen und Prozente zusammenhängen und was Grundwert, Prozentwert und Prozentsatz sind.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/yE9hPPvPQ6E', title: '"schnelle" Prozentrechnung - einfach erklärt *Trick*', ch: 'Lehrerschmidt' }, html: '<p>Lina und Tarek vergleichen ihre Ergebnisse beim Wurftraining. Lina hat <b>18 von 25</b> Würfen getroffen, Tarek <b>34 von 50</b>.</p><p class="note">Wer war besser? Tarek hat mehr Treffer, aber auch mehr Würfe gemacht. Wie kann man das fair vergleichen?</p><p>Der Trick: Man rechnet beide Ergebnisse so um, als hätte jeder <b>100</b> Würfe gemacht. Genau das macht die Prozentrechnung.</p>' },
    ziele: ['Ich weiß: Prozent bedeutet Hundertstel, 1 % = ' + fh(F(1, 100)) + ' = 0,01.', 'Ich wandle Brüche, Dezimalzahlen und Prozente ineinander um.', 'Ich kenne wichtige Prozentsätze als Brüche, zum Beispiel 25 % = ' + fh(F(1, 4)) + '.', 'Ich erkenne in einem Text Grundwert, Prozentwert und Prozentsatz.', 'Ich vergleiche Anteile mithilfe von Prozenten.'],
    fachwoerter: [['Prozent (%)', 'Hundertstel. 1 % = ' + fh(F(1, 100)) + ' = 0,01.'], ['Grundwert G', 'Das Ganze, auf das sich die Prozentangabe bezieht. Es entspricht 100 %.'], ['Prozentwert W', 'Der Teil vom Grundwert.'], ['Prozentsatz p %', 'Gibt an, wie viele Hundertstel vom Grundwert der Teil ist.']],
    diagnose: [
      { q: 'Wie erweiterst du ' + fh(F(3, 4)) + ' auf den Nenner 100?', options: ['<span class="frac"><span>75</span><span>100</span></span>', '<span class="frac"><span>34</span><span>100</span></span>', '<span class="frac"><span>3</span><span>100</span></span>', 'Weiß ich noch nicht'], answer: 0, why: 'Zähler und Nenner mal 25: 3 · 25 = 75, 4 · 25 = 100.', review: 'Brüche erweitern (Klasse 6)' },
      { q: 'Kürze ' + fh(F(40, 100), true) + ' vollständig.', options: [fh(F(2, 5)), fh(F(4, 10), true), fh(F(1, 4)), 'Weiß ich noch nicht'], answer: 0, why: 'Größter gemeinsamer Teiler ist 20: 40 : 20 = 2, 100 : 20 = 5.', review: 'Brüche kürzen' },
      { q: 'Was ergibt 0,35 · 100?', options: ['35', '3,5', '0,0035', 'Weiß ich noch nicht'], answer: 0, why: 'Mal 100: Das Komma rutscht zwei Stellen nach rechts.', review: 'Dezimalzahlen mit Zehnerpotenzen multiplizieren' },
      { q: 'Welche Dezimalzahl hat denselben Wert wie ' + fh(F(1, 4)) + '?', options: ['0,25', '0,4', '1,4', 'Weiß ich noch nicht'], answer: 0, why: '1 : 4 = 0,25.', review: 'Brüche in Dezimalzahlen umwandeln' }],
    erklaerung:
      '<h3>1. Prozent heißt Hundertstel</h3><p>„Prozent“ kommt aus dem Lateinischen und bedeutet „von Hundert“. Das Zeichen ist %.</p>' +
      '<div class="merk"><b>Merke:</b> 1 % = ' + fh(F(1, 100)) + ' = 0,01. &nbsp; p % = <span class="frac"><span>p</span><span>100</span></span>.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">' + feld(35, '35 Prozent gefärbt') + '<p>35 von 100 Kästchen sind gefärbt:<br><span class="big-math"><span class="frac"><span>35</span><span>100</span></span> = 0,35 = 35 %</span></p></div>' +
      '<h3>2. Umwandeln</h3><ul><li><b>Bruch → Prozent:</b> auf den Nenner 100 erweitern. ' + fh(F(3, 5)) + ' = <span class="frac"><span>60</span><span>100</span></span> = 60 %.</li><li><b>Dezimalzahl → Prozent:</b> mal 100. 0,07 = 7 %.</li><li><b>Prozent → Dezimalzahl:</b> durch 100. 125 % = 1,25.</li><li><b>Prozent → Bruch:</b> als Hundertstel schreiben und kürzen. 15 % = <span class="frac"><span>15</span><span>100</span></span> = ' + fh(F(3, 20)) + '.</li></ul>' +
      tab([['Bruch', fh(F(1, 2)), fh(F(1, 4)), fh(F(3, 4)), fh(F(1, 5)), fh(F(1, 10)), fh(F(1, 100))], ['Dezimalzahl', '0,5', '0,25', '0,75', '0,2', '0,1', '0,01'], ['Prozent', '50 %', '25 %', '75 %', '20 %', '10 %', '1 %']]) +
      '<p>Diese Werte solltest du auswendig kennen. Damit rechnest du vieles im Kopf: 25 % von 80 € sind ' + fh(F(1, 4)) + ' von 80 €, also 20 €.</p>' +
      '<h3>3. Grundwert, Prozentwert, Prozentsatz</h3><p>„Von 25 Kindern fahren 8 mit dem Rad. Das sind 32 %.“</p>' +
      '<div class="merk"><b>Merke:</b><br><b>Grundwert G</b> = das Ganze (100 %): 25 Kinder.<br><b>Prozentwert W</b> = der Teil: 8 Kinder.<br><b>Prozentsatz p %</b> = der Anteil in Prozent: 32 %.</div>' +
      '<p class="note">Tipp: Der Grundwert steht oft nach dem Wort „von“. Der Prozentwert hat dieselbe Einheit wie der Grundwert (Kinder, €, kg).</p>',
    entdecken: {
      html: '<p>Stelle einen Prozentsatz ein und wähle einen Grundwert. Beobachte das Hunderterfeld und die Umrechnungen.</p><div class="ctl"><label>Prozentsatz: <b id="v_p"></b> <input type="range" id="r_p" min="0" max="100" step="5" value="20"></label><label>Grundwert <select id="e_G"><option value="100">100 €</option><option value="200">200 €</option><option value="50">50 €</option><option value="20">20 €</option></select></label></div><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center"><div id="e_f" style="flex:0 0 230px;width:230px"></div><div id="e_t" style="flex:1 1 220px"></div></div><p class="note">Wie hängen der Bruch, die Dezimalzahl und die Prozentzahl zusammen? Was passiert mit dem Prozentwert, wenn du den Grundwert verdoppelst?</p>',
      init: function (root, done) {
        var n = 0;
        function draw() {
          var p = +root.querySelector('#r_p').value, G = +root.querySelector('#e_G').value, W = G * p / 100;
          root.querySelector('#v_p').textContent = p + ' %';
          root.querySelector('#e_f').innerHTML = feld(p);
          root.querySelector('#e_t').innerHTML = '<p class="big-math">' + p + ' % = <span class="frac"><span>' + p + '</span><span>100</span></span>' + (p > 0 && p < 100 && M.gcd(p, 100) > 1 ? ' = ' + fh(F(p, 100)) : '') + ' = ' + f(p / 100) + '</p><p>Grundwert G = ' + G + ' € (100 %)<br>Prozentwert W = ' + p + ' % von ' + G + ' € = <b>' + f(W) + ' €</b></p>';
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: p % ist dasselbe wie p Hundertstel. Verdoppelst du den Grundwert, verdoppelt sich auch der Prozentwert.'); }
        root.querySelector('#r_p').addEventListener('input', ch); root.querySelector('#e_G').addEventListener('change', ch); draw();
      }
    },
    beispiel: { title: 'Wer wirft besser?', q: 'Lina trifft 18 von 25 Würfen, Tarek 34 von 50 Würfen. Wer hat den größeren Anteil an Treffern?',
      steps: ['Anteile als Brüche: Lina ' + fh(F(18, 25), true) + ', Tarek ' + fh(F(34, 50), true) + '.', 'Lina: Erweitern mit 4 ergibt <span class="frac"><span>72</span><span>100</span></span> = 72 %.', 'Tarek: Erweitern mit 2 ergibt <span class="frac"><span>68</span><span>100</span></span> = 68 %.', 'Vergleich: 72 % > 68 %. Lina hat den größeren Anteil getroffen, obwohl Tarek mehr Treffer hat.', 'Grundbegriffe bei Lina: G = 25 Würfe, W = 18 Treffer, p % = 72 %.'] },
    tasks: { gen: gen,
      plan: { G: ['hunderter:1', 'bruch_prozent:1', 'dezimal:1', 'einfach:1'], S: ['hunderter:1', 'bruch_prozent:2', 'dezimal:2', 'kette:2', 'begriffe:2'], E: ['bruch_prozent:2', 'dezimal:2', 'kette:2', 'begriffe:2', 'vergleich:2', 'einfach:2'] },
      extra: 'klassen', test: ['hunderter:1', 'bruch_prozent:2', 'dezimal:2', 'kette:2', 'begriffe:2', 'vergleich:2'] },
    lerncheck: ['Ich kann erklären, was Prozent bedeutet.', 'Ich wandle zwischen Bruch, Dezimalzahl und Prozent um.', 'Ich erkenne Grundwert, Prozentwert und Prozentsatz.', 'Ich vergleiche Anteile mit Prozenten.']
  };
})();
