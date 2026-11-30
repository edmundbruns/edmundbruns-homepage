# -*- coding: utf-8 -*-
from lib import *

m = Modul("014", "Warum begann der Zweite Weltkrieg?", "Nationalsozialismus und Zweiter Weltkrieg",
          "Nationalsozialismus und Zweiter Weltkrieg · Modul 014",
          "Am 1. September 1939 überfiel die deutsche Wehrmacht Polen. Damit begann in Europa der Zweite Weltkrieg. Kam dieser Krieg überraschend? In diesem Modul untersuchst du die Ziele der NS-Führung, die Schritte zum Krieg und die Rolle der anderen Staaten.",
          "Weiter geht es mit Modul 015: Was bedeutete der Vernichtungskrieg?",
          ["Du lernst die außenpolitischen Ziele der NS-Führung kennen.", "Du ordnest die Schritte zum Krieg von 1935 bis 1939.",
           "Du erklärst, was Appeasement und der Hitler-Stalin-Pakt bedeuteten.", "Du wertest eine Quelle aus dem Jahr 1933 aus.",
           "Du unterscheidest Ursache und Anlass und beurteilst die Verantwortung für den Kriegsbeginn."])

m.section('mission', 'Die Mission', 'Der Auftrag', '''<div class="akte">
 <span class="stamp">Modul 014</span>
 <p><strong>Ausgangspunkt:</strong> Am Morgen des 1. September 1939 sprach Adolf Hitler im Reichstag. Er behauptete, Polen habe Deutschland angegriffen. Sein bekanntester Satz an diesem Tag lautete: <em>„Seit 5 Uhr 45 wird jetzt zurückgeschossen!“</em></p>
 <p><strong>Dein Auftrag:</strong> Finde heraus, ob das stimmte. Untersuche, warum der Krieg begann und wer dafür verantwortlich war.</p>
</div>
<p><strong>Zum Einstieg:</strong> Stell dir vor, jemand behauptet nach einem Streit: „Der andere hat angefangen.“ Wie findest du heraus, ob das stimmt? Du fragst nach Beweisen, nach der Vorgeschichte und nach den Absichten. Genau so arbeiten Historikerinnen und Historiker.</p>
''' + chronos('Ich begleite dich durch die Jahre 1933 bis 1939. Achte besonders darauf, was die NS-Führung wollte und was sie öffentlich sagte. Das ist nicht immer dasselbe.') + '''
<p><strong>Leitfrage:</strong> Warum begann der Zweite Weltkrieg?</p>''')

m.diagnose([
    ("d1", "Vermutung", "D1. Wann begann der Zweite Weltkrieg in Europa?", [("a", "Am 1. September 1939"), ("b", "Am 1. August 1914"), ("c", "Am 8. Mai 1945")], "a"),
    ("d2", "Richtig oder falsch", "D2. Polen hat Deutschland 1939 zuerst angegriffen.", [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
    ("d3", "Vermutung", "D3. Was meinten die Nationalsozialisten mit „Lebensraum im Osten“?", [("a", "Die Eroberung von Gebieten in Osteuropa und die Verdrängung der Menschen dort"), ("b", "Neue Wohnungen für Familien in Ostdeutschland"), ("c", "Einen Handelsvertrag mit Polen")], "a"),
], "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
   "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
   "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
   [dict(n="d2", v="r", m="Ein Hinweis vorab: Genau das behauptete die NS-Propaganda. In diesem Modul prüfst du, ob es stimmte.")])

m.section('ziele', 'Ziele der NS-Führung', 'Was wollte die NS-Führung?', '''<p>Hitler hatte seine Ziele schon in den 1920er-Jahren in seinem Buch „Mein Kampf“ beschrieben. Drei Ziele hingen eng zusammen:</p>
<ul><li><strong>Den Vertrag von Versailles rückgängig machen:</strong> Deutschland sollte wieder eine große Armee haben und verlorene Gebiete zurückbekommen.</li>
<li><strong>Aufrüsten:</strong> Wehrmacht und Wirtschaft sollten in wenigen Jahren „kriegsfähig“ werden.</li>
<li><strong>„Lebensraum im Osten“ erobern:</strong> Nach der rassistischen NS-Ideologie sollten Deutsche Gebiete in Polen und der Sowjetunion besiedeln. Die Menschen dort sollten verdrängt, unterdrückt oder getötet werden.</li></ul>
<p>Öffentlich sprach Hitler in den ersten Jahren oft vom Frieden. Er wollte das Ausland beruhigen, bis die Wehrmacht stark genug war.</p>
''' + m.zuord('ziele', 'Ordne jede Karte dem Ziel zu, zu dem sie am besten passt.',
              [("vers", "Versailles rückgängig machen"), ("aufr", "Aufrüsten für den Krieg"), ("leb", "„Lebensraum im Osten“ erobern")],
              [("März 1936: Deutsche Soldaten marschieren in das Rheinland ein. Dort durfte nach dem Vertrag kein Militär stehen.", "vers"),
               ("März 1938: Österreich wird an das Deutsche Reich „angeschlossen“. Der Vertrag hatte das verboten.", "vers"),
               ("März 1935: Die allgemeine Wehrpflicht wird wieder eingeführt.", "aufr"),
               ("Der Staat gibt riesige Summen für Panzer, Flugzeuge und Waffen aus und macht dafür Schulden.", "aufr"),
               ("Hitler will Gebiete in Polen und der Sowjetunion erobern und dort Deutsche ansiedeln.", "leb"),
               ("Die Menschen in Osteuropa gelten in der NS-Ideologie als „minderwertig“. Sie sollen verdrängt werden.", "leb")],
              "Alles richtig. Die drei Ziele bauten aufeinander auf: Erst brach Hitler den Vertrag von Versailles, dann rüstete er auf. Das eigentliche Ziel war ein Eroberungskrieg im Osten.",
              "Frage dich: Geht es um einen Bruch des Vertrags, um Waffen und Soldaten oder um Eroberung im Osten?",
              "Ziele der NS-Außenpolitik", ["fachwissen", "ursachen_folgen"],
              hilfe="Rheinland und Österreich: Versailles. Wehrpflicht und Rüstung: Aufrüsten. Polen, Sowjetunion und Ansiedlung: Lebensraum.", zcls='z3'))

m.section('weg', 'Schritte zum Krieg', 'Schritt für Schritt zum Krieg', '''<p>Zwischen 1935 und 1939 testete Hitler immer wieder, wie weit er gehen konnte. Großbritannien und Frankreich protestierten, griffen aber nicht ein. Jeder Erfolg machte den nächsten Schritt leichter.</p>
''' + m.order('weg', 'Bringe die Ereignisse in die richtige Reihenfolge.',
              ["März 1935: Deutschland führt die allgemeine Wehrpflicht wieder ein.",
               "März 1936: Die Wehrmacht besetzt das entmilitarisierte Rheinland.",
               "März 1938: Österreich wird an das Deutsche Reich angeschlossen.",
               "September 1938: Im Münchner Abkommen erlauben Großbritannien, Frankreich und Italien die Abtretung des Sudetenlandes an Deutschland.",
               "März 1939: Deutsche Truppen besetzen Prag und den Rest des tschechischen Landesteils.",
               "23. August 1939: Deutschland und die Sowjetunion schließen den Hitler-Stalin-Pakt.",
               "1. September 1939: Die Wehrmacht überfällt Polen."],
              "Richtig. Du siehst ein Muster: Auf jeden Vertragsbruch folgte der nächste, größere Schritt. Mit der Besetzung Prags im März 1939 zeigte Hitler, dass es ihm nicht nur um deutschsprachige Gebiete ging.",
              "Achte auf die Jahreszahlen und bei gleichem Jahr auf den Monat.", "Schritte zum Krieg", ["zeit_raum", "ursachen_folgen"],
              hilfe="Die Jahre lauten 1935, 1936, 1938, 1938, 1939, 1939, 1939. Im Jahr 1939 kommt März vor August und September."))

m.section('appeasement', 'Appeasement', 'Warum gaben die anderen Staaten nach?', '''<p>Großbritannien und Frankreich verfolgten bis 1939 eine Politik des <strong>Appeasement</strong> (sprich: e-pies-ment, deutsch etwa „Beschwichtigung“). Sie gaben Hitlers Forderungen nach, um einen Krieg zu vermeiden. Nach dem Münchner Abkommen sagte der britische Premierminister Neville Chamberlain am 30. September 1938, er glaube, es sei <em>„peace for our time“</em> („Frieden für unsere Zeit“).</p>
<p>Nach der Besetzung Prags im März 1939 änderten Großbritannien und Frankreich ihre Politik. Sie gaben Polen eine Garantie: Wird Polen angegriffen, helfen sie.</p>
<div class="notice"><strong>Darstellung:</strong> Die folgenden Sätze sind keine Zitate. Sie fassen vereinfacht zusammen, wie die Regierungen 1938 und 1939 dachten.</div>
''' + m.zuord('sicht', 'Wer sah die Lage so? Ordne die Sichtweisen den Staaten zu.',
              [("west", "Großbritannien und Frankreich"), ("su", "Sowjetunion"), ("pl", "Polen")],
              [("Wir wollen um fast jeden Preis einen neuen Weltkrieg vermeiden. Die Erinnerung an 1914 bis 1918 ist noch frisch.", "west"),
               ("Unsere Armeen sind für einen großen Krieg noch nicht bereit. Wir brauchen Zeit.", "west"),
               ("Ein Pakt mit Deutschland bringt uns Zeit und Gebiete in Osteuropa.", "su"),
               ("Wir fürchten, dass die Westmächte uns allein gegen Deutschland kämpfen lassen.", "su"),
               ("Wir geben Danzig und Gebiete an unserer Grenze nicht an Deutschland ab.", "pl"),
               ("Wir verlassen uns auf die Garantie aus London und Paris.", "pl")],
              "Richtig. Jeder Staat handelte aus eigenen Interessen und Ängsten. Das erklärt, warum Hitler lange kaum gestoppt wurde. Den Krieg begonnen hat aber Deutschland.",
              "Lies genau: Wer hatte Angst vor einem neuen Weltkrieg, wer wollte Gebiete gewinnen, wer wurde direkt bedroht?",
              "Sichtweisen der Staaten", ["perspektivitaet"], tag='Perspektivwechsel')
          + m.mc('appease', 'P2. Was war das Ziel der Appeasement-Politik?',
                 [("a", "Hitler durch Zugeständnisse zufriedenzustellen und so einen Krieg zu verhindern"), ("b", "Deutschland so schnell wie möglich anzugreifen"), ("c", "Mit Deutschland gemeinsam Polen zu erobern")],
                 "a", {"a": "Richtig. Die Hoffnung war: Wenn Hitler bekommt, was er fordert, gibt er Ruhe. Diese Hoffnung erwies sich spätestens im März 1939 als Irrtum.",
                       "b": "Nein. Großbritannien und Frankreich wollten einen Krieg gerade vermeiden.",
                       "c": "Nein. Das trifft eher auf den Pakt zwischen Deutschland und der Sowjetunion zu, nicht auf Großbritannien und Frankreich."},
                 "Appeasement erklären", ["fachwissen"]))

KARTE = '''<div class="svgwrap"><svg class="pic" style="max-width:620px;margin:auto" viewBox="0 0 400 300" role="img" aria-label="Schematische Karte von Mitteleuropa im September 1939. Im Westen liegt das Deutsche Reich, im Norden die Ostsee, östlich davon Polen und dahinter die Sowjetunion. Ostpreußen gehört zu Deutschland. Eine gestrichelte Linie teilt Polen in einen westlichen und einen östlichen Teil.">
<rect width="400" height="300" fill="#eef3f7"/>
<text x="120" y="30" font-size="14" fill="#4f6b85" font-style="italic">Ostsee</text>
<path d="M30 80 L172 66 L182 88 L190 168 L206 206 L176 228 L142 262 L58 252 L22 170Z" fill="#d9d6df" stroke="#4a4458" stroke-width="2"/>
<path d="M214 60 L284 54 L292 94 L226 98Z" fill="#d9d6df" stroke="#4a4458" stroke-width="2"/>
<path d="M182 88 L196 70 L214 72 L226 98 L292 94 L304 100 L314 198 L262 240 L206 206 L190 168Z" fill="#f4efe2" stroke="#7a6a3a" stroke-width="2"/>
<path d="M304 100 L304 46 L396 40 L396 276 L276 276 L262 240 L314 198Z" fill="#e6e0d0" stroke="#7a6a3a" stroke-width="2"/>
<path d="M276 96 L272 236" stroke="#9b352d" stroke-width="2.5" stroke-dasharray="7 5"/>
<text x="64" y="160" font-size="14" font-weight="800" fill="#2c2933">Deutsches Reich</text>
<text x="226" y="82" font-size="11" fill="#2c2933">Ostpreußen</text>
<text x="212" y="150" font-size="14" font-weight="800" fill="#5c4a1a">Polen</text>
<text x="326" y="160" font-size="13" font-weight="800" fill="#5c4a1a">Sowjet-</text>
<text x="326" y="176" font-size="13" font-weight="800" fill="#5c4a1a">union</text>
<circle cx="140" cy="122" r="4" fill="#2c2933"/><text x="112" y="140" font-size="12" fill="#2c2933">Berlin</text>
<g id="kGleiwitz" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort A im Südosten des Deutschen Reiches an der Grenze zu Polen"><circle cx="196" cy="214" r="16" fill="#fff" fill-opacity=".01"/><circle cx="196" cy="214" r="8" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="192" y="218" font-size="10" font-weight="800" fill="#fff">A</text></g>
<g id="kDanzig" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort B an der Ostseeküste zwischen Deutschem Reich und Ostpreußen"><circle cx="206" cy="74" r="16" fill="#fff" fill-opacity=".01"/><circle cx="206" cy="74" r="8" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="202" y="78" font-size="10" font-weight="800" fill="#fff">B</text></g>
<g id="kWarschau" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort C in der Mitte Polens"><circle cx="246" cy="128" r="16" fill="#fff" fill-opacity=".01"/><circle cx="246" cy="128" r="8" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="242" y="132" font-size="10" font-weight="800" fill="#fff">C</text></g>
<g id="kOstpolen" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Gebiet D im Osten Polens, östlich der gestrichelten Linie"><path d="M278 100 L302 102 L310 196 L276 226Z" fill="#9b352d" fill-opacity=".14"/><circle cx="292" cy="160" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="288" y="164" font-size="10" font-weight="800" fill="#fff">D</text></g>
<text x="12" y="290" font-size="11" fill="#5b6660">Schematische Karte, nicht maßstabsgetreu. Grenzen Ende August 1939.</text>
</svg></div>
<div class="legendlist" aria-hidden="true"><span>Grau: Deutsches Reich</span><span>Hell: Polen</span><span>Rot gestrichelt: Teilungslinie aus dem geheimen Zusatzprotokoll (vereinfacht)</span></div>'''

m.section('pakt', 'Pakt und Überfall', 'Der Pakt und der Überfall auf Polen', '''<p>Am 23. August 1939 schlossen die beiden Diktaturen Deutschland und Sowjetunion einen <strong>Nichtangriffspakt</strong>. Das überraschte die Welt, denn die Nationalsozialisten hatten den Kommunismus immer als Feind dargestellt. In einem <strong>geheimen Zusatzprotokoll</strong> teilten Hitler und Stalin Osteuropa in Interessengebiete auf. Für Hitler bedeutete der Pakt: Er musste keinen Krieg an zwei Fronten fürchten.</p>
<p>Am Abend des 31. August 1939 überfielen SS-Männer in polnischen Uniformen den deutschen Radiosender in Gleiwitz. Der Überfall war <strong>inszeniert</strong>. Er sollte als Vorwand dienen. Am nächsten Morgen griff die Wehrmacht Polen an.</p>
''' + KARTE + m.hot('karte',
    [dict(z="kGleiwitz", tipp="Hier inszenierte die SS am 31. August 1939 einen angeblichen polnischen Überfall auf einen deutschen Radiosender.", ok="Richtig, das ist Gleiwitz in Oberschlesien. Der Überfall war gefälscht und sollte den deutschen Angriff rechtfertigen."),
     dict(z="kDanzig", tipp="Hier fielen am frühen Morgen des 1. September 1939 die ersten Schüsse. Das Schulschiff Schleswig-Holstein beschoss die polnische Westerplatte.", ok="Richtig, das ist Danzig mit der Westerplatte. Danzig war eine Freie Stadt unter Aufsicht des Völkerbunds."),
     dict(z="kWarschau", tipp="Die polnische Hauptstadt wurde wochenlang belagert und bombardiert. Sie kapitulierte Ende September 1939.", ok="Richtig, das ist Warschau. Viele Tausend Zivilisten starben bei den Angriffen."),
     dict(z="kOstpolen", tipp="Dieses Gebiet besetzte ab dem 17. September 1939 die Rote Armee, wie im geheimen Zusatzprotokoll vereinbart.", ok="Richtig, das ist Ostpolen. Polen wurde zwischen Deutschland und der Sowjetunion aufgeteilt.")],
    [dict(id="kGleiwitz", n="A: Gleiwitz"), dict(id="kDanzig", n="B: Danzig"), dict(id="kWarschau", n="C: Warschau"), dict(id="kOstpolen", n="D: Ostpolen")],
    "Alle Orte gefunden. Polen wurde von zwei Seiten angegriffen und aufgeteilt.", "Kartenarbeit Kriegsbeginn", ["zeit_raum"])
  + m.luecke('kette', 'Wähle in jeder Lücke das passende Wort.',
             ["Am 23. August 1939 schlossen Deutschland und die ", ("Sowjetunion",), " einen Nichtangriffspakt. In einem ", ("geheimen Zusatzprotokoll",),
              " teilten sie Osteuropa auf. Der Überfall auf den Sender Gleiwitz war ein ", ("Vorwand",), ". Am 1. September 1939 griff die ", ("Wehrmacht",),
              " Polen an. Am 3. September erklärten ", ("Großbritannien und Frankreich",), " Deutschland den Krieg."],
             ["Sowjetunion", "geheimen Zusatzprotokoll", "Vorwand", "Wehrmacht", "Großbritannien und Frankreich", "Italien", "Friedensvertrag"],
             "Richtig. Aus dem Angriff auf Polen wurde ein europäischer Krieg, weil Großbritannien und Frankreich ihre Garantie einhielten. Ab 1941 weitete er sich zum Weltkrieg aus.",
             "Lies den Text oben noch einmal genau.", "Lückentext Kriegsbeginn", ["fachwissen", "ursachen_folgen"],
             hilfe="Zwei Wörter bleiben übrig: Italien und Friedensvertrag."))

m.section('quelle', 'Die Quelle', 'Die Quelle: ein Plan von 1933?', quelle('Textquelle: Notizen eines Generals vom 3. Februar 1933.', '''<p>Vier Tage nach seiner Ernennung zum Reichskanzler sprach Hitler bei einem Abendessen vor den höchsten Befehlshabern von Heer und Marine. Die Rede war nicht öffentlich. Generalleutnant Curt Liebmann schrieb in Stichworten mit, was Hitler sagte. Über die Frage, wie die Macht später genutzt werden solle, notierte er:</p>
''' + zitat('„[…] Eroberung neuen Lebensraums im Osten u. dessen rücksichtslose Germanisierung.“', 'Aufzeichnung von Generalleutnant Curt Liebmann über Hitlers Rede vom 3. Februar 1933, Auszug (Archiv des Instituts für Zeitgeschichte München)') + '''
 <p class="hint">„Germanisierung“ bedeutet hier: Die dort lebenden Menschen sollten verdrängt werden, damit Deutsche das Land besiedeln.</p>''')
  + m.mc('wer', 'S1. Was für eine Quelle ist das?',
         [("a", "Ein Zeitungsbericht für die Öffentlichkeit"), ("b", "Stichwortartige Notizen eines Zuhörers bei einer geheimen Rede vor Generälen"), ("c", "Ein Schulbuchtext von heute")],
         "b", {"a": "Nein. Die Rede war nicht öffentlich. Die Bevölkerung erfuhr davon nichts.",
               "b": "Genau. Liebmann war dabei und schrieb mit. Es ist also keine wörtliche Mitschrift, aber eine zeitnahe Quelle aus erster Hand.",
               "c": "Nein. Ein Schulbuchtext wäre eine Darstellung. Diese Notizen stammen aus dem Jahr 1933, sie sind eine Quelle."},
         "Quellenart bestimmen", ["quellenarbeit"], tag='Quellenarbeit')
  + m.multi('s1', 'S2. Was kannst du aus der Quelle schließen? Wähle alle zutreffenden Aussagen.',
            [("frueh", "Hitler sprach schon 1933 vor der Armeeführung von Eroberungen im Osten."),
             ("geheim", "Öffentlich sprach Hitler vom Frieden, vor den Generälen von Eroberung."),
             ("plan", "Die Quelle beweist, dass Datum und Ablauf des Krieges 1933 schon genau feststanden."),
             ("frieden", "Hitler wollte die Grenzen von 1933 dauerhaft anerkennen.")],
            ["frueh", "geheim"],
            "Richtig. Die Quelle zeigt ein frühes Ziel, keinen fertigen Zeitplan. Historikerinnen und Historiker sehen darin einen wichtigen Beleg, dass der Krieg im Osten von Anfang an gewollt war.",
            {"plan": "Vorsicht. Die Notiz zeigt ein Ziel. Wann und wie der Krieg kommen sollte, steht dort nicht. Eine Quelle beweist nur, was in ihr steht.",
             "frieden": "Nein. Wer Lebensraum im Osten erobern will, erkennt die Grenzen nicht an."},
            "Achte darauf, was in der Quelle steht und was nicht.", "Quelle auswerten", ["quellenarbeit", "ursachen_folgen"], tag='Quellenkritik')
  + m.mc('qd', 'S3. Ein Schulbuch von 2020 schreibt: „Der Zweite Weltkrieg wurde von Deutschland begonnen.“ Ist dieser Satz eine Quelle oder eine Darstellung?',
         [("q", "Eine Quelle, weil er über 1939 berichtet"), ("d", "Eine Darstellung, weil er später auf der Grundlage von Quellen geschrieben wurde")],
         "d", {"q": "Nein. Quellen stammen aus der Zeit selbst. Der Schulbuchsatz ist viel später entstanden.",
               "d": "Richtig. Eine Darstellung deutet die Vergangenheit im Nachhinein. Gute Darstellungen stützen sich auf Quellen wie die Notizen von Liebmann."},
         "Quelle und Darstellung", ["quellenarbeit"], tag='Quelle oder Darstellung')
  + m.text('q2', 'Q2. Erkläre, warum Hitlers Satz „Seit 5 Uhr 45 wird jetzt zurückgeschossen!“ eine Lüge war und welchen Zweck er hatte. Beziehe den Sender Gleiwitz ein.',
           'Der Satz war eine Lüge, weil ...',
           kr([(["gleiwitz", "sender", "inszen", "gefalscht", "falsch", "vorgetausch", "ss"], "Erkläre, was in Gleiwitz wirklich geschah."),
               (["angegriffen", "angriff", "uberfall", "wehrmacht", "deutschland hat", "begonnen"], "Stelle klar, wer tatsächlich angegriffen hat."),
               (["zweck", "rechtfert", "vorwand", "bevolkerung", "propaganda", "uberzeug", "verteidig"], "Nenne den Zweck: Der Angriff sollte als Verteidigung erscheinen.")],
              "Sehr gut. Du erkennst, wie Propaganda einen Angriffskrieg als Verteidigung ausgab. Übrigens begann der Angriff auf die Westerplatte schon um 4.45 Uhr.", need=2),
           "Weiterdenken Kriegslüge", ["quellenarbeit"]))

m.section('glossar', 'Fachwörter', 'Fachwörter', gloss([
    ("Vertrag von Versailles", "Friedensvertrag nach dem Ersten Weltkrieg (1919). Er begrenzte unter anderem die deutsche Armee und verbot Militär im Rheinland."),
    ("„Lebensraum im Osten“", "Ziel der NS-Ideologie: Eroberung von Gebieten in Osteuropa und Verdrängung der dort lebenden Menschen."),
    ("Appeasement", "Englisch für Beschwichtigung. Politik Großbritanniens und Frankreichs, Hitler durch Zugeständnisse von einem Krieg abzuhalten."),
    ("Münchner Abkommen", "Vertrag vom 29. und 30. September 1938. Die Tschechoslowakei musste das Sudetenland an Deutschland abtreten, ohne selbst gefragt zu werden."),
    ("Hitler-Stalin-Pakt", "Nichtangriffsvertrag zwischen Deutschland und der Sowjetunion vom 23. August 1939 mit geheimem Zusatzprotokoll zur Aufteilung Osteuropas."),
    ("Ursache und Anlass", "Die Ursache ist der tiefere Grund für ein Ereignis. Der Anlass ist der Auslöser, oft nur ein Vorwand."),
    ("Wehrmacht", "Name der deutschen Streitkräfte von 1935 bis 1945."),
]) + nachweise([
    "Aufzeichnung von Generalleutnant Curt Liebmann über Hitlers Ausführungen vor den Befehlshabern des Heeres und der Marine am 3. Februar 1933. Archiv des Instituts für Zeitgeschichte München, Nr. 167/51, Bl. 39; abgedruckt bei Thilo Vogelsang in: Vierteljahrshefte für Zeitgeschichte 2 (1954), Heft 4, S. 434 f.; online bei German History in Documents and Images (DHI Washington).",
    "Adolf Hitler, Rede vor dem Reichstag am 1. September 1939 (Auszug). Der Angriff auf die Westerplatte begann um 4.45 Uhr.",
    "Neville Chamberlain, Erklärung in London am 30. September 1938 („peace for our time“).",
    "Daten: Wehrpflicht 16. März 1935; Rheinland 7. März 1936; Anschluss Österreichs 12. und 13. März 1938; Münchner Abkommen 29. und 30. September 1938; Besetzung Prags 15. März 1939; britisch-französische Garantie für Polen 31. März 1939; Hitler-Stalin-Pakt 23. August 1939; Überfall auf den Sender Gleiwitz 31. August 1939; Kriegserklärungen 3. September 1939; sowjetischer Einmarsch in Ostpolen 17. September 1939.",
    "Karte und Sichtweisen der Staaten: eigene vereinfachte Darstellung.",
]))

m.lerncheck(["Ich kann die außenpolitischen Ziele der NS-Führung nennen.",
             "Ich kann die wichtigsten Schritte zum Krieg von 1935 bis 1939 in die richtige Reihenfolge bringen.",
             "Ich kann erklären, warum Appeasement und der Hitler-Stalin-Pakt den Kriegsbeginn erleichterten."])

m.abschluss('<div class="akte"><span class="stamp">Zu prüfen</span><p>Jemand behauptet: <em>„Der Zweite Weltkrieg ist eher zufällig ausgebrochen. Großbritannien und Frankreich haben ihn verursacht, weil sie Hitler zu lange nachgegeben haben.“</em></p></div>',
            'A1. Wie beurteilst du diese Aussage?',
            [("a", "Sie stimmt. Ohne das Appeasement hätte es keinen Krieg gegeben."),
             ("b", "Sie stimmt nicht. Die NS-Führung wollte einen Eroberungskrieg und bereitete ihn gezielt vor. Appeasement und Hitler-Stalin-Pakt machten den Krieg leichter, aber sie waren nicht seine Ursache."),
             ("c", "Sie stimmt nicht, denn Polen hat den Krieg begonnen.")],
            ["b"],
            {"a": "Denk an die Quelle von 1933 und an die Aufrüstung. Nachgeben war ein Fehler, aber wer hat den Krieg gewollt und begonnen? Wähle noch einmal.",
             "b": "Gut unterschieden. Du trennst die Ursache, den Willen zum Krieg, von Umständen, die ihn erleichterten. Begründe das jetzt in A2.",
             "c": "Nein. Das war die Lüge der NS-Propaganda. Denk an Gleiwitz. Wähle noch einmal."},
            'A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens ein Ziel der NS-Führung und einen Schritt zum Krieg. Gehe auch auf die Rolle der anderen Staaten ein.',
            'Die Aussage stimmt nicht, weil ...',
            '„Die NS-Führung wollte ...“ · „Das zeigt zum Beispiel ...“ · „Großbritannien und Frankreich ...“ · „Deshalb ...“',
            kr([(["lebensraum", "eroberung", "aufrust", "versailles", "ziel", "liebmann", "1933", "wehrpflicht"], "Nenne ein Ziel der NS-Führung, zum Beispiel Lebensraum im Osten oder Aufrüstung."),
                (["rheinland", "osterreich", "munchen", "sudeten", "prag", "pakt", "polen", "gleiwitz", "uberfall"], "Nenne einen konkreten Schritt zum Krieg."),
                (["appeasement", "nachgegeben", "nachgeben", "grossbritannien", "frankreich", "chamberlain", "stalin", "sowjetunion", "erleichter"], "Gehe auf die Rolle der anderen Staaten ein.")],
               "Sehr gut begründet. Du zeigst, dass die Hauptverantwortung bei der NS-Führung lag, und ordnest die Rolle der anderen Staaten ein.", minc=80, worte=18))

m.build()
