/* Modul 014 (Klasse 7) · Dreisatz */
var MODULE = (function () {
  var LINE = '#115e59', FILL = '#e6f4f1', ACC = '#d97706', HI = '#0f766e';
  function r2(x) { return Math.round(x * 100) / 100; }
  function f(x) { return M.fmtNum(r2(x)); }
  function eur(x) { return M.fmtNum(r2(x), 2) + ' €'; }
  function tab(rows) { return '<div style="overflow-x:auto;max-width:calc(100vw - 72px)"><table class="tab">' + rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th>' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }
  /* Dreisatz-Schema: rows = [[links, rechts], ...], ops = [[op links, op rechts], ...] zwischen den Zeilen */
  function schema(rows, ops, hiLast) {
    var H = rows.length * 55 + 6, g = '<svg class="viz" viewBox="0 0 360 ' + H + '" role="img" aria-label="Dreisatz-Schema" style="max-width:420px">';
    rows.forEach(function (r, i) {
      var y = 15 + i * 55, last = hiLast && i === rows.length - 1;
      g += '<rect x="58" y="' + y + '" width="112" height="34" rx="8" fill="' + FILL + '" stroke="' + LINE + '" stroke-width="1.5"/><text x="114" y="' + (y + 22) + '" font-size="14" font-weight="700" text-anchor="middle" fill="#1c1830">' + r[0] + '</text>';
      g += '<text x="180" y="' + (y + 22) + '" font-size="16" text-anchor="middle" fill="' + LINE + '">→</text>';
      g += '<rect x="190" y="' + y + '" width="112" height="34" rx="8" fill="' + (last ? '#fff4e0' : FILL) + '" stroke="' + (last ? ACC : LINE) + '" stroke-width="' + (last ? 2.5 : 1.5) + '"/><text x="246" y="' + (y + 22) + '" font-size="14" font-weight="700" text-anchor="middle" fill="#1c1830">' + r[1] + '</text>';
      if (i < rows.length - 1 && ops[i]) {
        g += '<line x1="48" y1="' + (y + 30) + '" x2="48" y2="' + (y + 50) + '" stroke="' + ACC + '" stroke-width="2"/><path d="M43 ' + (y + 49) + ' L53 ' + (y + 49) + ' L48 ' + (y + 57) + ' z" fill="' + ACC + '"/><text x="42" y="' + (y + 47) + '" font-size="13" font-weight="700" text-anchor="end" fill="#b45309">' + ops[i][0] + '</text>';
        g += '<line x1="312" y1="' + (y + 30) + '" x2="312" y2="' + (y + 50) + '" stroke="' + ACC + '" stroke-width="2"/><path d="M307 ' + (y + 49) + ' L317 ' + (y + 49) + ' L312 ' + (y + 57) + ' z" fill="' + ACC + '"/><text x="318" y="' + (y + 47) + '" font-size="13" font-weight="700" fill="#b45309">' + ops[i][1] + '</text>';
      }
    });
    return g + '</svg>';
  }
  function three(n, P, m, uL, fmtR, unitOne) {
    var one = P / n;
    return schema([[n + ' ' + uL[1], fmtR(P)], ['1 ' + uL[0], fmtR(one)], [m + ' ' + (m === 1 ? uL[0] : uL[1]), fmtR(one * m)]], [[': ' + n, ': ' + n], ['· ' + m, '· ' + m]], true);
  }
  var ITEMS = [['Heft', 'Hefte', [0.8, 1.2, 1.5, 0.9]], ['Kugel Eis', 'Kugeln Eis', [1.2, 1.5, 1.8, 2]], ['Brötchen', 'Brötchen', [0.4, 0.45, 0.5, 0.6]], ['Busfahrkarte', 'Busfahrkarten', [2.5, 2.8, 3.2]], ['Kinokarte', 'Kinokarten', [7.5, 8, 9.5]], ['Flasche Saft', 'Flaschen Saft', [1.3, 1.6, 2.4]]];
  function addMist(P, n, m, ans) {
    return function (v) {
      var x = M.parseNum(v[v.length - 1]); if (x === null || Math.abs(x - ans) < 0.006) return null;
      if (Math.abs(x - r2(P + (m - n))) < 0.006) return 'Du hast den Unterschied der Anzahlen einfach addiert. Beim Dreisatz rechnest du erst auf 1 herunter (teilen) und dann auf die gesuchte Anzahl hoch (malnehmen).';
      if (Math.abs(x - r2(P * m)) < 0.006) return 'Du hast den Gesamtbetrag mit ' + m + ' multipliziert. Rechne zuerst aus, was <b>1</b> Stück kostet: ' + f(P) + ' : ' + n + '.';
      return null;
    };
  }
  var RECIPES = [
    ['Pfannkuchen', 'Mehl', 'g', [50, 60, 75]], ['Pfannkuchen', 'Milch', 'ml', [100, 125, 150]], ['Nudelauflauf', 'Nudeln', 'g', [100, 125]], ['Nudelauflauf', 'Käse', 'g', [40, 50, 30]], ['Obstsalat', 'Äpfel', 'g', [80, 100, 120]], ['Kakao', 'Kakaopulver', 'g', [15, 20, 25]]];
  var PROPS = ['Ein Heft kostet 1,20 €. Was kosten 7 Hefte?', '5 kg Kartoffeln kosten 4 €. Was kosten 8 kg?', 'Ein Drucker druckt 12 Seiten in einer Minute. Wie viele Seiten in 5 Minuten?', 'Für 4 Personen braucht man 200 g Reis. Wie viel für 6 Personen?'];
  var NONPROPS = ['3 Maler streichen ein Haus in 8 Tagen. Wie lange brauchen 6 Maler?', 'Ein 10-jähriges Kind ist 1,40 m groß. Wie groß ist es mit 20 Jahren?', 'Ein Taxi kostet 4 € Grundgebühr plus 2 € pro km. Was kosten 10 km?', 'Ein Läufer schafft 100 m in 15 Sekunden. Wie lange braucht er für einen Marathon?', 'Ein Futtervorrat reicht für 4 Pferde 12 Tage. Wie lange reicht er für 6 Pferde?'];

  var gen = {
    einkauf: function (lvl) {
      var it = M.pick(ITEMS), u = lvl <= 1 ? M.pick(it[2].filter(function (z) { return z >= 1; }).concat([2, 3])) : M.pick(it[2]), n = M.rnd(2, 6), m; do { m = M.rnd(2, 12); } while (m === n);
      var P = r2(u * n), ans = r2(u * m);
      return { skill: 'Dreisatz beim Einkauf', q: n + ' ' + it[1] + ' kosten ' + eur(P) + '. Was kosten ' + m + ' ' + (m === 1 ? it[0] : it[1]) + '?<br>Rechne mit dem Dreisatz: erst der Preis für 1 Stück, dann für ' + m + ' Stück.',
        inputs: [{ kind: 'num', answer: u, tol: 0.005, label: 'Preis für 1 ' + it[0], unit: '€' }, { kind: 'num', answer: ans, tol: 0.005, label: 'Preis für ' + m + ' ' + it[1], unit: '€' }],
        hints: ['Schreibe die drei Zeilen untereinander: ' + n + ' Stück → ' + eur(P) + ', 1 Stück → ?, ' + m + ' Stück → ?', '1 Stück kostet ' + eur(P) + ' : ' + n + ' = ' + eur(u) + '.', m + ' Stück kosten ' + eur(u) + ' · ' + m + '.'],
        solution: three(n, P, m, [it[0], it[1]], eur) + n + ' ' + it[1] + ' → ' + eur(P) + '<br>1 ' + it[0] + ' → ' + eur(P) + ' : ' + n + ' = ' + eur(u) + '<br>' + m + ' ' + it[1] + ' → ' + eur(u) + ' · ' + m + ' = <b>' + eur(ans) + '</b>',
        mistakes: addMist(P, n, m, ans),
        verify: function () { return Math.abs(ans * n - P * m) < 1e-6 || 'Verhältnis falsch'; } };
    },
    rezept: function (lvl) {
      var r = M.pick(RECIPES), per = M.pick(r[3]), p = M.pick([4, 6, 8]), q; do { q = M.rnd(2, 10); } while (q === p);
      var a = per * p, ans = per * q, g = M.gcd(p, q);
      var via = (lvl >= 2 && g > 1 && g < p) ? g : 1;
      var mid = a / p * via;
      return { skill: 'Rezept umrechnen', q: 'Ein Rezept für <b>' + r[0] + '</b> ist für ' + p + ' Personen. Man braucht dafür ' + a + ' ' + r[2] + ' ' + r[1] + '.<br>Wie viel ' + r[1] + ' braucht man für ' + q + ' Personen?',
        inputs: [{ kind: 'num', answer: ans, label: r[1], unit: r[2] }],
        hints: ['Rechne zuerst aus, wie viel ' + r[1] + ' man für ' + (via === 1 ? '1 Person' : via + ' Personen') + ' braucht.', p + ' Personen → ' + a + ' ' + r[2] + '. ' + (via === 1 ? '1 Person' : via + ' Personen') + ' → ' + a + ' : ' + (p / via) + ' = ' + mid + ' ' + r[2] + '.', 'Jetzt mal ' + (q / via) + ': ' + mid + ' ' + r[2] + ' · ' + (q / via) + '.'],
        solution: schema([[p + ' Personen', a + ' ' + r[2]], [(via === 1 ? '1 Person' : via + ' Personen'), mid + ' ' + r[2]], [q + ' Personen', ans + ' ' + r[2]]], [[': ' + (p / via), ': ' + (p / via)], ['· ' + (q / via), '· ' + (q / via)]], true) + 'Für ' + q + ' Personen braucht man <b>' + ans + ' ' + r[2] + ' ' + r[1] + '</b>.' + (via > 1 ? ' Der Umweg über ' + via + ' Personen spart Rechenarbeit. Über 1 Person geht es auch: ' + a + ' : ' + p + ' = ' + per + ', ' + per + ' · ' + q + ' = ' + ans + '.' : ''),
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x === null || x === ans) return null; if (x === a + (q - p)) return 'Du hast den Unterschied der Personenzahl addiert. Für mehr Personen brauchst du anteilig mehr: erst durch ' + p + ' teilen, dann mal ' + q + '.'; if (x === a * q) return 'Du hast vergessen, zuerst durch ' + p + ' zu teilen. ' + a + ' ' + r[2] + ' reichen für ' + p + ' Personen, nicht für eine.'; return null; },
        verify: function () { return ans / q === a / p || 'Rezept falsch'; } };
    },
    rueckwaerts: function () {
      var it = M.pick([['kg Kartoffeln', [0.8, 1.2, 1.5]], ['kg Äpfel', [2, 2.5, 3]], ['m Stoff', [4, 5, 6.5]], ['Liter Benzin', [1.7, 1.8]]]), u = M.pick(it[1]), n = M.rnd(2, 5), m; do { m = M.rnd(2, 12); } while (m === n);
      var P = r2(u * n), Q = r2(u * m);
      return { skill: 'Menge zum Preis berechnen', q: n + ' ' + it[0] + ' kosten ' + eur(P) + '. Wie viele ' + it[0] + ' bekommt man für ' + eur(Q) + '?',
        inputs: [{ kind: 'num', answer: m, label: 'Menge', unit: it[0].split(' ')[0] }],
        hints: ['Rechne zuerst den Preis für 1 ' + it[0].split(' ')[0] + ' aus: ' + eur(P) + ' : ' + n + ' = ' + eur(u) + '.', 'Wie oft passt ' + eur(u) + ' in ' + eur(Q) + '? Teile: ' + eur(Q) + ' : ' + eur(u) + '.', 'Kontrolle: Menge · ' + eur(u) + ' muss ' + eur(Q) + ' ergeben.'],
        solution: '1 ' + it[0].split(' ')[0] + ' kostet ' + eur(P) + ' : ' + n + ' = ' + eur(u) + '. Für ' + eur(Q) + ' bekommt man ' + eur(Q) + ' : ' + eur(u) + ' = <b>' + m + ' ' + it[0].split(' ')[0] + '</b>. Probe: ' + m + ' · ' + eur(u) + ' = ' + eur(Q) + '.',
        mistakes: function (v) { var x = M.parseNum(v[0]); if (x !== null && Math.abs(x - r2(Q * n / P)) > 0.01 && Math.abs(x - r2(Q / n)) < 0.01) return 'Du hast den Betrag durch ' + n + ' geteilt. Teile ihn durch den Preis für 1 ' + it[0].split(' ')[0] + '.'; return null; },
        verify: function () { return Math.abs(Q / (P / n) - m) < 1e-9 || 'Menge falsch'; } };
    },
    verbrauch: function () {
      var c = M.pick([5, 6, 7, 8]), d = M.pick([150, 250, 300, 350, 450, 500, 600]), ans = c * d / 100;
      return { skill: 'Verbrauch berechnen', q: 'Ein Auto verbraucht ' + c + ' Liter Benzin auf 100 km. Wie viel Benzin braucht es für eine Fahrt von ' + d + ' km?',
        inputs: [{ kind: 'num', answer: ans, label: 'Benzin', unit: 'Liter' }],
        hints: ['100 km → ' + c + ' Liter. Rechne erst auf 1 km oder geschickter auf 50 km.', '50 km → ' + f(c / 2) + ' Liter.', d + ' km sind ' + (d / 50) + ' · 50 km. Also ' + f(c / 2) + ' Liter · ' + (d / 50) + '.'],
        solution: schema([['100 km', c + ' l'], ['50 km', f(c / 2) + ' l'], [d + ' km', f(ans) + ' l']], [[': 2', ': 2'], ['· ' + (d / 50), '· ' + (d / 50)]], true) + 'Für ' + d + ' km braucht das Auto <b>' + f(ans) + ' Liter</b>.',
        verify: function () { return Math.abs(ans / d * 100 - c) < 1e-9 || 'Verbrauch falsch'; } };
    },
    lohn: function () {
      var w = M.pick([12, 12.5, 13, 14, 15]), h = M.rnd(2, 5), m; do { m = M.rnd(3, 10); } while (m === h);
      var P = w * h, ans = w * m, who = M.pick(['Jonas', 'Aylin', 'Mia', 'Ben']);
      return { skill: 'Lohn berechnen', q: who + ' hilft in den Ferien im Supermarkt. Für ' + h + ' Stunden bekommt ' + who + ' ' + eur(P) + '. Wie viel bekommt ' + who + ' für ' + m + ' Stunden?',
        inputs: [{ kind: 'num', answer: ans, tol: 0.005, label: 'Lohn für ' + m + ' Stunden', unit: '€' }],
        hints: ['Rechne den Stundenlohn aus: ' + eur(P) + ' : ' + h + '.', 'Der Stundenlohn beträgt ' + eur(w) + '.', 'Für ' + m + ' Stunden: ' + eur(w) + ' · ' + m + '.'],
        solution: h + ' h → ' + eur(P) + '<br>1 h → ' + eur(P) + ' : ' + h + ' = ' + eur(w) + '<br>' + m + ' h → ' + eur(w) + ' · ' + m + ' = <b>' + eur(ans) + '</b>',
        mistakes: addMist(P, h, m, ans),
        verify: function () { return Math.abs(ans / m - P / h) < 1e-9 || 'Lohn falsch'; } };
    },
    erkennen: function () {
      var right = M.pick(PROPS), opts = M.shuffle([right].concat(M.shuffle(NONPROPS).slice(0, 3)));
      return { skill: 'Wann passt der Dreisatz?', level: 1, q: 'Bei welcher Aufgabe kannst du mit dem <b>proportionalen Dreisatz</b> (erst teilen, dann malnehmen) rechnen?',
        inputs: [{ kind: 'mc', label: 'Wähle', options: opts, answer: opts.indexOf(right) }],
        hints: ['Der proportionale Dreisatz funktioniert nur, wenn die Zuordnung proportional ist.', 'Frage: Gehört zum Doppelten wirklich das Doppelte?', 'Vorsicht bei Grundgebühren, beim Wachsen und wenn mehr Personen oder Tiere eine Sache schneller schaffen oder aufbrauchen.'],
        solution: '<b>' + right + '</b> Hier gehört zum Doppelten das Doppelte, also passt der proportionale Dreisatz. Bei den anderen Aufgaben ist die Zuordnung nicht proportional.' };
    },
    rezept2: function () {
      var nk = M.pick([4, 6]), mk = M.pick([2, 3, 5, 8, 9, 10].filter(function (z) { return z !== nk; })), eggPer = M.pick([1, 2]), flourPer = M.pick([50, 75, 100]);
      var eggs = eggPer * nk, flour = flourPer * nk;
      return { skill: 'Zwei Zutaten umrechnen', level: 3, q: 'Für ' + nk + ' Portionen Waffelteig braucht man ' + eggs + ' Eier und ' + flour + ' g Mehl. Wie viel braucht man für ' + mk + ' Portionen?',
        inputs: [{ kind: 'num', answer: eggPer * mk, label: 'Eier' }, { kind: 'num', answer: flourPer * mk, label: 'Mehl', unit: 'g' }],
        hints: ['Rechne beide Zutaten getrennt mit dem Dreisatz.', 'Für 1 Portion: ' + eggs + ' : ' + nk + ' = ' + eggPer + ' Ei' + (eggPer > 1 ? 'er' : '') + ' und ' + flour + ' g : ' + nk + ' = ' + flourPer + ' g Mehl.', 'Nimm beides mal ' + mk + '.'],
        solution: '1 Portion: ' + eggPer + ' Ei' + (eggPer > 1 ? 'er' : '') + ', ' + flourPer + ' g Mehl.<br>' + mk + ' Portionen: ' + eggPer + ' · ' + mk + ' = <b>' + (eggPer * mk) + ' Eier</b> und ' + flourPer + ' g · ' + mk + ' = <b>' + (flourPer * mk) + ' g Mehl</b>.',
        verify: function () { return (eggPer * mk) / mk === eggs / nk && (flourPer * mk) / mk === flour / nk || 'falsch'; } };
    },
    dezimal: function () {
      var u = M.pick([2, 3, 4, 6, 8]), n = M.pick([1.5, 2.5, 0.5, 3.5]), m = M.pick([2, 3, 4, 5, 6]), P = r2(u * n), ans = u * m;
      var obj = M.pick([['m Stoff', 'm'], ['m Kabel', 'm'], ['kg Kirschen', 'kg']]);
      return { skill: 'Dreisatz mit Dezimalzahlen', level: 3, q: M.fmtNum(n) + ' ' + obj[0] + ' kosten ' + eur(P) + '. Was kosten ' + m + ' ' + obj[0] + '?',
        inputs: [{ kind: 'num', answer: ans, tol: 0.005, label: 'Preis', unit: '€' }],
        hints: ['Rechne zuerst den Preis für 1 ' + obj[1] + ': ' + eur(P) + ' : ' + M.fmtNum(n) + '.', (n === 0.5 ? 'Verdopple: 1 ' + obj[1] + ' kostet ' + eur(P) + ' · 2.' : 'Tipp: Verdopple zuerst. ' + M.fmtNum(n * 2) + ' ' + obj[1] + ' kosten ' + eur(P * 2) + '. Dann teilst du durch ' + M.fmtNum(n * 2) + '.'), '1 ' + obj[1] + ' kostet ' + eur(u) + '. Jetzt mal ' + m + '.'],
        solution: M.fmtNum(n) + ' ' + obj[1] + ' → ' + eur(P) + '<br>1 ' + obj[1] + ' → ' + eur(P) + ' : ' + M.fmtNum(n) + ' = ' + eur(u) + '<br>' + m + ' ' + obj[1] + ' → ' + eur(u) + ' · ' + m + ' = <b>' + eur(ans) + '</b>',
        verify: function () { return Math.abs(ans / m - P / n) < 1e-9 || 'falsch'; } };
    },
    angebot: function () {
      var sizes = M.shuffle([150, 200, 250, 400, 500, 750]).slice(0, 2), us = M.shuffle([0.6, 0.8, 0.9, 1.2, 1.4]).slice(0, 2);
      var a = sizes[0], b = sizes[1], pA = r2(us[0] * a / 100), pB = r2(us[1] * b / 100);
      if (Math.abs(pA - us[0] * a / 100) > 1e-9 || Math.abs(pB - us[1] * b / 100) > 1e-9) return gen.angebot();
      var prod = M.pick(['Müsli', 'Kaffee', 'Nudeln', 'Käse']), cheaper = us[0] < us[1] ? 0 : 1;
      return { skill: 'Angebote vergleichen', level: 3, q: prod + ' gibt es in zwei Packungen: <b>Packung A</b> mit ' + a + ' g kostet ' + eur(pA) + ', <b>Packung B</b> mit ' + b + ' g kostet ' + eur(pB) + '.<br>a) Berechne für beide Packungen den Preis für 100 g.<br>b) Welche Packung ist günstiger?',
        inputs: [{ kind: 'num', answer: us[0], tol: 0.005, label: 'a) A: Preis für 100 g', unit: '€' }, { kind: 'num', answer: us[1], tol: 0.005, label: 'a) B: Preis für 100 g', unit: '€' }, { kind: 'mc', label: 'b) Günstiger ist', options: ['Packung A', 'Packung B'], answer: cheaper }],
        hints: ['Vergleiche nicht die Packungspreise, sondern den Preis für dieselbe Menge, zum Beispiel 100 g.', 'A: ' + a + ' g → ' + eur(pA) + '. Teile durch ' + f(a / 100) + ', dann hast du den Preis für 100 g.', 'B: ' + eur(pB) + ' : ' + f(b / 100) + '. Die Packung mit dem kleineren Preis pro 100 g ist günstiger.'],
        solution: 'A: ' + eur(pA) + ' : ' + f(a / 100) + ' = ' + eur(us[0]) + ' pro 100 g.<br>B: ' + eur(pB) + ' : ' + f(b / 100) + ' = ' + eur(us[1]) + ' pro 100 g.<br>Also ist <b>Packung ' + (cheaper ? 'B' : 'A') + '</b> günstiger.',
        verify: function () { return ((pA / a < pB / b) === (cheaper === 0)) || 'Vergleich falsch'; } };
    }
  };

  return {
    id: '014', title: 'Dreisatz', bereich: 'Zuordnungen', minutes: '45 bis 60',
    vorkenntnisse: 'Proportionale Zuordnungen, Multiplizieren und Dividieren mit Dezimalzahlen',
    lead: 'Was kosten 7 Hefte, wenn 3 Hefte 4,50 € kosten? Mit dem Dreisatz rechnest du in drei Schritten jede proportionale Aufgabe aus.',
    einstieg: { video: { src: 'https://www.youtube-nocookie.com/embed/ELKsWSoQUjo', title: 'Dreisatz - einfach erklärt (Prozentwert berechnen)', ch: 'Lehrerschmidt' }, html: '<p>Die Klasse 7b backt Pfannkuchen für das Schulfest. Im Rezept steht: <b>Für 4 Personen: 300 g Mehl, 500 ml Milch</b>. Es kommen aber <b>10 Personen</b>.</p><p class="note">Wie viel Mehl braucht ihr? Einfach 6 g mehr nehmen, weil 6 Personen mehr kommen, ist sicher falsch. Aber wie rechnet man richtig?</p><p>Der Trick: Rechne erst aus, wie viel <b>eine</b> Person braucht. Dann ist der Rest ganz leicht. Dieses Verfahren heißt <b>Dreisatz</b>.</p>' },
    ziele: ['Ich rechne proportionale Aufgaben mit dem Dreisatz in drei Schritten.', 'Ich schreibe den Dreisatz übersichtlich als Schema auf.', 'Ich rechne Rezepte auf eine andere Personenzahl um.', 'Ich nutze geschickte Zwischenschritte statt immer über 1 zu gehen.', 'Ich erkenne, wann der proportionale Dreisatz nicht passt.'],
    fachwoerter: [['Dreisatz', 'Rechenverfahren in drei Sätzen: Gegeben, auf 1 herunterrechnen, auf die gesuchte Größe hochrechnen.'], ['Einheit', 'Der Wert für 1 Stück, 1 kg oder 1 Person. Daher sagt man auch: „auf die Einheit schließen“.'], ['proportional', 'Zum Doppelten gehört das Doppelte. Nur dann passt dieser Dreisatz.'], ['Preis pro 100 g', 'Damit vergleicht man verschieden große Packungen fair.']],
    diagnose: [
      { q: 'Was ergibt 7,50 : 3?', options: ['2,50', '2,05', '25', 'Weiß ich noch nicht'], answer: 0, why: '3 · 2,50 = 7,50.', review: 'Dezimalzahlen dividieren' },
      { q: 'Was ergibt 0,45 · 8?', options: ['3,6', '3,2', '0,36', 'Weiß ich noch nicht'], answer: 0, why: '45 · 8 = 360, zwei Stellen nach dem Komma: 3,60.', review: 'Dezimalzahlen multiplizieren' },
      { q: '2 kg Äpfel kosten 4 €. Die Zuordnung ist proportional. Was kosten 6 kg?', options: ['12 €', '8 €', '6 €', 'Weiß ich noch nicht'], answer: 0, why: '6 kg sind das Dreifache von 2 kg, also 3 · 4 € = 12 €.', review: 'Proportionale Zuordnungen (Modul 013)' },
      { q: 'Welche Zuordnung ist proportional?', options: ['Anzahl Brötchen → Preis', 'Alter → Körpergröße', 'Taxi-km → Preis mit Grundgebühr', 'Weiß ich noch nicht'], answer: 0, why: 'Nur hier gehört zum Doppelten genau das Doppelte.', review: 'Proportionale Zuordnungen erkennen' }],
    erklaerung:
      '<h3>1. Drei Schritte zum Ziel</h3><p>3 Hefte kosten 4,50 €. Was kosten 7 Hefte? Die Zuordnung Anzahl → Preis ist proportional. Deshalb kannst du so rechnen:</p>' +
      three(3, 4.5, 7, ['Heft', 'Hefte'], eur) +
      '<ol class="steps"><li><b>Gegeben:</b> 3 Hefte kosten 4,50 €.</li><li><b>Auf 1 herunter:</b> 1 Heft kostet 4,50 € : 3 = 1,50 €.</li><li><b>Auf die gesuchte Menge hoch:</b> 7 Hefte kosten 1,50 € · 7 = 10,50 €.</li></ol>' +
      '<div class="merk"><b>Merke:</b> Beim <b>proportionalen Dreisatz</b> rechnest du links und rechts immer <b>dasselbe</b>: Erst teilst du beide Seiten durch dieselbe Zahl (auf 1), dann multiplizierst du beide Seiten mit derselben Zahl.</div>' +
      '<h3>2. Geschickte Zwischenschritte</h3><p>Du musst nicht immer über 1 gehen. Für 4 Personen braucht man 300 g Mehl. Für 6 Personen geht es schneller über <b>2 Personen</b>:</p>' +
      schema([['4 Personen', '300 g'], ['2 Personen', '150 g'], ['6 Personen', '450 g']], [[': 2', ': 2'], ['· 3', '· 3']], true) +
      '<h3>3. Wann passt der Dreisatz nicht?</h3><p class="note">Der proportionale Dreisatz funktioniert nur bei <b>proportionalen</b> Zuordnungen. Bei einer Taxifahrt mit Grundgebühr oder wenn 3 Maler schneller fertig sind als einer, darfst du so <b>nicht</b> rechnen. Prüfe deshalb immer zuerst: Gehört zum Doppelten das Doppelte?</p>' +
      '<p><b>Kontrolle:</b> Wird die Menge größer, muss auch der Preis größer werden. Ist dein Ergebnis kleiner, hast du dich verrechnet.</p>',
    entdecken: {
      html: '<p>Wähle ein Rezept und die Anzahl der Personen. Das Dreisatz-Schema rechnet mit.</p><div class="ctl"><label>Rezept <select id="e_r"><option value="0">Pfannkuchen (4 Personen)</option><option value="1">Obstsalat (6 Personen)</option><option value="2">Kakao (8 Personen)</option></select></label><label>Personen: <b id="v_p"></b> <input type="range" id="r_p" min="1" max="16" step="1" value="5"></label></div><div id="e_s"></div><div id="e_t"></div><p class="note">Was ändert sich im Schema, wenn du die Personenzahl veränderst? Was bleibt gleich?</p>',
      init: function (root, done) {
        var R = [[4, [['Mehl', 300, 'g'], ['Milch', 500, 'ml'], ['Eier', 4, '']]], [6, [['Äpfel', 600, 'g'], ['Bananen', 3, ''], ['Trauben', 300, 'g']]], [8, [['Milch', 2000, 'ml'], ['Kakaopulver', 160, 'g'], ['Zucker', 80, 'g']]]];
        var n = 0;
        function draw() {
          var rc = R[+root.querySelector('#e_r').value], p = +root.querySelector('#r_p').value, base = rc[0], z = rc[1][0];
          root.querySelector('#v_p').textContent = p;
          root.querySelector('#e_s').innerHTML = schema([[base + ' Personen', f(z[1]) + ' ' + z[2]], ['1 Person', f(z[1] / base) + ' ' + z[2]], [p + (p === 1 ? ' Person' : ' Personen'), f(z[1] / base * p) + ' ' + z[2]]], [[': ' + base, ': ' + base], ['· ' + p, '· ' + p]], true);
          root.querySelector('#e_t').innerHTML = tab([['Zutat'].concat(rc[1].map(function (q) { return q[0]; })), [base + ' Personen'].concat(rc[1].map(function (q) { return f(q[1]) + (q[2] ? ' ' + q[2] : ''); })), [p + ' Pers.'].concat(rc[1].map(function (q) { return f(q[1] / base * p) + (q[2] ? ' ' + q[2] : ''); }))]);
        }
        function ch() { draw(); n++; if (n >= 3) done('Gut beobachtet: Der erste Schritt (durch die Personenzahl des Rezepts teilen) bleibt gleich. Nur der zweite Schritt, das Malnehmen, ändert sich.'); }
        root.querySelector('#e_r').addEventListener('change', ch); root.querySelector('#r_p').addEventListener('input', ch); draw();
      }
    },
    beispiel: { title: 'Eis für alle', q: '4 Kugeln Eis kosten 6,00 €. Was kosten 9 Kugeln?',
      steps: ['Prüfen: Doppelt so viele Kugeln kosten doppelt so viel. Die Zuordnung ist proportional, der Dreisatz passt.', 'Gegeben: 4 Kugeln → 6,00 €.', 'Auf 1 herunter: 1 Kugel → 6,00 € : 4 = 1,50 €.', 'Auf 9 hoch: 9 Kugeln → 1,50 € · 9 = 13,50 €.', 'Kontrolle: 8 Kugeln kosten das Doppelte von 6 €, also 12 €. Eine Kugel mehr ergibt 13,50 €. Stimmt!' + three(4, 6, 9, ['Kugel', 'Kugeln'], eur)] },
    tasks: { gen: gen,
      plan: { G: ['erkennen:1', 'einkauf:1', 'rezept:1', 'lohn:2'], S: ['einkauf:1', 'rezept:2', 'lohn:2', 'verbrauch:2', 'rueckwaerts:2'], E: ['einkauf:2', 'rezept:2', 'verbrauch:2', 'rueckwaerts:2', 'dezimal:3', 'rezept2:3'] },
      extra: 'angebot', test: ['erkennen:1', 'einkauf:2', 'rezept:2', 'verbrauch:2', 'rueckwaerts:2', 'dezimal:3'] },
    lerncheck: ['Ich rechne mit dem Dreisatz über die Einheit 1.', 'Ich rechne Rezepte für andere Personenzahlen um.', 'Ich finde geschickte Zwischenschritte.', 'Ich prüfe vorher, ob die Zuordnung proportional ist.']
  };
})();
