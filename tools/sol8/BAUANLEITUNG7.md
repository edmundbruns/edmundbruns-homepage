# Bauanleitung SOL-Mathe-Module Klasse 7

Repo: `/home/claude/edmundbruns-homepage`, Werkzeuge in `tools/sol8/`. Module landen in `site/mathe/klasse-7/NNN/index.html`.

**Klasse 7:** Deine Moduldateien liegen in `modules7/NNN.js` (NICHT in `modules/` oder `modules9/`, dort liegen die fertigen Module von Klasse 8 und 9, die du als Vorbilder lesen sollst). Vor JEDEM Aufruf von build.py und e2e.py muss `JG=7` gesetzt sein, z. B. `JG=7 python3 build.py 001` und `JG=7 python3 e2e.py 001 8790 S`. Ein Webserver auf Port 8790 läuft bereits und liefert `site/` aus (falls nicht: `(cd /home/claude/edmundbruns-homepage/site && nohup python3 -m http.server 8790 >/dev/null 2>&1 &)`). Bildschirmfotos landen in `/tmp/shots7/`.

Niveau: Oberschule Niedersachsen, Klasse 7 (Kerncurriculum Mathematik, Doppeljahrgang 7/8, Teil Jahrgang 7), G/E-Mischung, eher etwas leichter als Klasse 8.

## Vorbilder (unbedingt zuerst lesen)
- `modules/001.js` (Brüche multiplizieren: Bruch-Eingaben, typische Fehler erkennen, Rechteckmodell)
- `modules/003.js` (Klammerterme: Term-Eingaben mit `form`, `factor`, `src`)
- `modules/011.js` (Steigung: SVG-Koordinatensystem, Schieberegler, Sachaufgabe)
- `modules/016.js` (Winkelsumme: maßstabsgetreue SVG-Figuren mit Winkelbeschriftung)
- `mathlib.js` (Hilfsfunktionen `M.*` und die Antwortprüfung `M.check`)
- `engine.js` (wie die Abschnitte gerendert werden; NICHT ändern)

## Was du NICHT ändern darfst
`engine.js`, `mathlib.js`, `style.css`, `build.py`, `test_module.js`, `e2e.py`, `config.json`, `overview.py`, `overview9.py`, alle Dateien in `modules/` und `modules9/` und Module anderer Helfer.
Brauchst du eine Engine-Änderung, beschreibe sie in deinem Abschlussbericht, statt sie selbst zu machen.

## Aufbau eines Moduls (Datei `modules/NNN.js`)
```js
var MODULE = (function () {
  /* Hilfsfunktionen, Generatoren */
  var gen = { schluessel: function (level) { return { ...Aufgabe... }; }, ... };
  return {
    id: 'NNN', title: '…', bereich: '…', minutes: '45 bis 60',
    vorkenntnisse: '…', lead: '… (1 bis 2 Sätze, neugierig machend)',
    einstieg: { html: '<p>Alltagssituation …</p><p class="note">Leitfrage …</p><p>…</p>' },
    ziele: [5 Ich-kann-Sätze],
    fachwoerter: [['Begriff', 'Erklärung'], … 3 bis 5],
    diagnose: [4 Fragen { q, options: [3 Antworten + 'Weiß ich noch nicht'], answer: Index, why, review }],
    erklaerung: 'HTML mit <h3>, mindestens einer <div class="merk"><b>Merke:</b> …</div>, Beispielen, ggf. SVG',
    entdecken: { html: '…Bedienelemente (range/select/button)…', init: function (root, done) { … done('Rückmeldung') nach 2 bis 3 Interaktionen } },
    beispiel: { title, q, steps: [4 bis 5 Schritte, letzter mit Kontrolle] },
    tasks: { gen: gen,
      plan: { G: [4 Schlüssel], S: [5 Schlüssel], E: [6 Schlüssel] },   // Format 'schluessel:level' (1 Grundlage, 2 Standard, 3 Knobeln)
      extra: 'schluessel',            // Weiterdenken-Aufgabe (anspruchsvoll, Transfer)
      test: [6 Schlüssel] },
    lerncheck: [4 Aussagen „Ich …“]
  };
})();
```

## Aufgabenobjekt (Rückgabe eines Generators)
```js
{ skill: 'Kurzname des Aufgabentyps (erscheint in der Lehrer-Auswertung)', level: 1|2|3 (optional),
  q: 'HTML der Aufgabe', inputs: [Eingabe, …],
  hints: [3 Tipps, gestuft: Idee → Teilschritt → fast Lösung],
  solution: 'HTML-Lösungsweg',
  mistakes: function (werte) { return 'gezielte Rückmeldung' oder null },   // optional, für typische Fehler
  src: 'Term der Aufgabe' (nur bei Term-Eingaben: unabhängige Kontrolle, dass die Lösung gleichwertig ist),
  verify: function () { return true oder 'Fehlertext' }   // EMPFOHLEN: unabhängige Nachrechnung
}
```
Eingabearten (`kind`):
- `num`: Zahl. `answer` Zahl, `tol` Toleranz (Standard exakt; Geld 0.005, gerundete Werte z. B. 0.05), `unit` z. B. '€', 'cm²', '°'
- `frac`: Bruch. `answer: {n,d}` (gekürzt!), `reduce: true` wenn vollständig gekürzt verlangt
- `term`: Term mit x (oder a, b …). `answer` als parsebarer String ('3x+12', '2x^2-5x', '(1/2)*x+3'). Optional `form: 'expanded'|'factored'|'simplified'`, `factor: '3'` (größter Faktor beim Ausklammern), `maxTerms`
- `mc`: Auswahl. `options: [HTML…]`, `answer: Index`. Optionen müssen sich im Text unterscheiden (Test prüft das)
- `text`: kurzes Wort, `answer` String oder Array erlaubter Schreibweisen (sparsam einsetzen)

Jedes Feld hat `label` (z. B. 'x =', 'Zinsen'), bei Bedarf `placeholder`.

## Qualitätsregeln
1. **Fachlich korrekt.** Kerncurriculum Mathematik Realschule Niedersachsen, Doppeljahrgang 9/10 (`../../kc/raw.txt`, Abschnitt 3.3.3 ab Zeile 2207). Niveau Oberschule Klasse 9, eher G/E-Mischung. Die Klasse-8-Inhalte (Terme, lineare Funktionen, Prismen, Baumdiagramme) dürfen vorausgesetzt werden.
2. **Zufallszahlen mit schönen Ergebnissen** (ganzzahlig oder einfache Brüche/Dezimalzahlen). Keine Grenzfälle wie Division durch 0, negative Längen, entartete Figuren.
3. **Unabhängige Kontrolle:** Wo möglich `verify()` schreiben, das das Ergebnis auf einem anderen Weg nachrechnet (z. B. Probe einsetzen, Fläche über Koordinaten statt Formel). Bei Termen `src` setzen.
4. **Zeichnungen** als inline-SVG, `class="viz"`, sinnvolles `viewBox`, maßstabsgetreu wenn Maße im Bild stehen, sonst Hinweis „Skizze nicht maßstabsgetreu“. Farben (Klasse 7, Petrol): Linie `#115e59`, Fläche `#e6f4f1`, Akzent `#d97706`, Hervorhebung `#1d4ed8`, zweite Farbe für Vergleichsgraphen `#0f766e`. Übernimmst du Code aus Klasse-8-Modulen, ersetze deren Violett-Töne (#3d2a73, #5b3fa0, #efeafb, #cfc2ee) durch diese Töne. Beschriftungen dürfen sich nicht überlappen.
5. **Sprache:** Deutsch, Schülerinnen und Schüler mit „du“ ansprechen, einfache klare Sätze. KEINE Gedankenstriche als Stilmittel (kein „ – “), stattdessen Punkt oder Komma. Zahlen mit Komma (M.fmtNum), Minuszeichen „−“ in Anzeigen, Einheiten mit Leerzeichen („12 cm²“).
6. **Tipps** helfen wirklich (konkret mit den Zahlen der Aufgabe), der Lösungsweg zeigt alle Rechenschritte.
7. **Typische Fehler** mit `mistakes` gezielt ansprechen, wo sinnvoll (mindestens in 2 Generatoren pro Modul).
8. **Mindestens 7 verschiedene Generatoren** pro Modul, Plan G/S/E und Test nutzen sie sinnvoll, `extra` ist eine echte Transferaufgabe.
9. Diagnose prüft Vorwissen (nicht das neue Thema), jede Frage mit Option 'Weiß ich noch nicht'.
10. Entdecken ist interaktiv und anschaulich (Schieberegler/Auswahl + SVG + Live-Rechnung) und ruft `done('…')` nach 2 bis 3 Interaktionen auf.

## Prüfen (Pflicht, bis alles fehlerfrei ist)
```
cd /home/claude/edmundbruns-homepage/tools/sol8
node test_module.js modules7/NNN.js 400          # muss "0 Fehler" melden
JG=7 python3 build.py NNN    # baut site/mathe/klasse-7/NNN/index.html
# eigener Webserver (Port je Helfer verschieden, siehe Auftrag), einmal starten:
(läuft schon auf Port 8790)
JG=7 python3 e2e.py NNN PORT S                       # Browser-Durchlauf, keine Fehler, "7 von 7"
JG=7 python3 e2e.py NNN PORT E                       # Lernweg E: "8 von 8"
```
Achtung: e2e.py speichert Bildschirmfotos als `/tmp/shots7/NNN_1280_*.png` und überschreibt dabei die gleichnamigen Klasse-8-Fotos, das ist in Ordnung. Danach Bildschirmfotos in `/tmp/shots7/NNN_1280_*.png` und `NNN_390_*.png` ansehen (Read-Werkzeug) und Darstellungsfehler beheben (Überlappungen, abgeschnittene SVGs, zu große Grafiken).
Zusätzlich einige Aufgaben stichprobenartig selbst lesen, z. B.:
```
node -e "const M=require('./mathlib.js');const vm=require('vm'),fs=require('fs');const c={M,Math};vm.createContext(c);vm.runInContext(fs.readFileSync('modules7/NNN.js','utf8')+';this.MODULE=MODULE',c);for(const k in c.MODULE.tasks.gen){const t=c.MODULE.tasks.gen[k](2);console.log(k,'|',t.q.replace(/<[^>]+>/g,' ').slice(0,200),'|',JSON.stringify(t.inputs.map(i=>i.answer)))}"
```
`pkill` NICHT verwenden.

## Abschlussbericht (kurz)
Je Modul: Titel, Generatoren, Ergebnis test_module (Anzahl Aufgaben, 0 Fehler), e2e S und E (Fortschritt, Fehler), gefundene und behobene Probleme, offene Punkte.

## Hinweis zum Browser-Durchlauf (e2e.py)
Der Durchlauf bedient „Ausprobieren“ automatisch so: Jedes `<select>` wird zweimal weitergeschaltet, jeder `<input type=range>` dreimal um `step` erhöht (Ereignis `input`), jeder `<button>` im Bereich zweimal geklickt. Dein `entdecken.init` muss dabei `done()` auslösen, sonst fehlt ein Pflichtschritt. Achte darauf, dass `value + 3*step` innerhalb von min/max liegt.
Der Durchlauf füllt alle Aufgaben mit der hinterlegten Lösung (`answer`) und erwartet „Richtig“. Bei `frac` wird `M.fstr(answer)` eingegeben, bei `num` die Zahl mit Komma, bei `term` der `answer`-String, bei `mc` der Index.


## Modulplan Klasse 7 (Titel und Lead so übernehmen, Lead darf sprachlich verbessert werden)
| Nr | bereich | title | Kern |
|---|---|---|---|
| 001 | Rationale Zahlen | Rationale Zahlen verstehen | negative Zahlen im Alltag (Temperatur, Kontostand, Höhe), Zahlengerade, Gegenzahl, Betrag |
| 002 | Rationale Zahlen | Rationale Zahlen vergleichen und ordnen | Ordnen auf der Zahlengeraden, < und >, auch Brüche und Dezimalzahlen mit Vorzeichen |
| 003 | Rationale Zahlen | Rationale Zahlen addieren und subtrahieren | Pfeilmodell, Regeln, Minus minus, Rechenausdrücke |
| 004 | Rationale Zahlen | Rationale Zahlen multiplizieren und dividieren | Vorzeichenregeln, Potenzen mit negativer Basis einfach, Mischaufgaben |
| 005 | Rechengesetze | Rechengesetze und Rechenvorteile | Kommutativ-, Assoziativ-, Distributivgesetz, Punkt vor Strich, geschickt rechnen |
| 006 | Terme | Terme verstehen | Variable als Platzhalter, Terme mit Zahlen belegen, Wertetabellen |
| 007 | Terme | Terme aufstellen | Texte, Muster (Streichholzfiguren) und Situationen in Terme übersetzen |
| 008 | Terme | Terme vereinfachen | gleichartige Glieder zusammenfassen, Produkte vereinfachen, einfache Klammern |
| 009 | Gleichungen | Gleichungen verstehen | Waage-Modell, Lösung durch Probieren und Einsetzen, Probe |
| 010 | Gleichungen | Gleichungen lösen | Äquivalenzumformungen, x auf beiden Seiten, Probe |
| 011 | Gleichungen | Sachaufgaben mit Gleichungen | Text, Variable festlegen, Gleichung, Lösen, Antwortsatz |
| 012 | Zuordnungen | Zuordnungen erkennen | Tabelle, Graph, Beschreibung, je mehr desto … |
| 013 | Zuordnungen | Proportionale Zuordnungen | Quotientengleichheit, Faktor, Ursprungsgerade |
| 014 | Zuordnungen | Dreisatz | proportionaler Dreisatz, Einkauf, Rezepte |
| 015 | Zuordnungen | Antiproportionale Zuordnungen | Produktgleichheit, Hyperbel, antiproportionaler Dreisatz, Unterscheidung |
| 016 | Prozent | Prozentrechnung verstehen | Prozent als Hundertstel, Bruch/Dezimal/Prozent, Grundbegriffe G, W, p |
| 017 | Prozent | Prozentwert berechnen | W = G · p %, Dreisatz und Formel |
| 018 | Prozent | Grundwert berechnen | G = W : p % |
| 019 | Prozent | Prozentsatz berechnen | p % = W : G |
| 020 | Flächen | Flächen von Dreiecken und Vierecken | Parallelogramm, Dreieck, Trapez, Zerlegen und Ergänzen |
| 021 | Geometrie | Winkel und Dreiecke | Winkelarten, Nebenwinkel, Scheitelwinkel, Winkelsumme im Dreieck |
| 022 | Flächen | Flächeninhalt und Umfang | Unterschied, zusammengesetzte Figuren, Einheiten umrechnen |
| 023 | Prozent | Rabatt, Preiserhöhung und Preissenkung | Veränderungsfaktor, vermehrter und verminderter Grundwert |
| 024 | Funktionen | Koordinatensystem und Graphen | vier Quadranten, Punkte ablesen und eintragen, Graphen beschreiben |
| 025 | Funktionen | Lineare Zusammenhänge | Wertetabelle, Gerade, Startwert und Zuwachs pro Schritt |
| 026 | Körper | Körper, Oberfläche und Volumen | Würfel und Quader, Netze, Oberfläche, Volumen, Einheiten |
| 027 | Daten | Daten erheben und auswerten | Strichliste, Häufigkeiten absolut und relativ, Mittelwert, Median, Spannweite |
| 028 | Daten | Diagramme lesen und erstellen | Säulen-, Balken-, Kreis-, Liniendiagramm, irreführende Diagramme |
| 029 | Zufall | Zufall und Wahrscheinlichkeit | Zufallsexperimente, Laplace, relative Häufigkeit und Wahrscheinlichkeit |

Achte darauf, dass dein Modul nicht wiederholt, was ein Nachbarmodul behandelt (z. B. 020 und 022, 017 bis 019 und 023).
