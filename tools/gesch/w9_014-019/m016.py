# -*- coding: utf-8 -*-
from lib import *

m = Modul("016", "Wie endeten Krieg und NS-Herrschaft?", "Nationalsozialismus und Zweiter Weltkrieg",
          "Nationalsozialismus und Zweiter Weltkrieg · Modul 016",
          "Am 8. Mai 1945 endete der Krieg in Europa mit der bedingungslosen Kapitulation der Wehrmacht. Für die einen war das ein Tag der Niederlage, für andere die Rettung. In diesem Modul untersuchst du, wie es zum Ende kam und was danach geschah.",
          "Weiter geht es mit Modul 018: Wie erinnern wir verantwortlich an Verfolgung und Gewalt? Vorher steht die Lernreise zu den Emslandlagern (Modul 017) an.",
          ["Du ordnest die Wendepunkte des Krieges von 1941 bis 1945.", "Du erklärst, warum Deutschland den Krieg verlor.",
           "Du beschreibst das Kriegsende in Europa und im Emsland.", "Du vergleichst, wie unterschiedlich Menschen das Kriegsende erlebten.",
           "Du lernst, was die Alliierten nach dem Krieg beschlossen."])

m.section('mission', 'Die Mission', 'Der Auftrag', '''<div class="akte">
 <span class="stamp">Modul 016</span>
 <p><strong>Ausgangspunkt:</strong> Über den 8. Mai 1945 wird in Deutschland seit Jahrzehnten gestritten. War er ein Tag der Niederlage, ein Tag der Befreiung oder beides?</p>
 <p><strong>Dein Auftrag:</strong> Finde heraus, wie der Krieg zu Ende ging und wie verschiedene Menschen dieses Ende erlebten. Am Ende bildest du dir ein eigenes Urteil.</p>
</div>
<p><strong>Zum Einstieg:</strong> Viele Familien haben Erinnerungen an das Kriegsende: an Flucht, an Bomben, an die Rückkehr eines Vaters aus der Gefangenschaft oder an die Befreiung aus einem Lager. Vielleicht kennst du solche Geschichten aus deiner Familie.</p>
''' + chronos('Das Ende des Krieges war kein einzelner Moment. In manchen Orten endete er schon im Herbst 1944, im Emsland im April 1945, in Berlin erst Anfang Mai. Und in Asien ging der Krieg sogar noch weiter.') + '''
<p><strong>Leitfrage:</strong> Wie endeten Krieg und NS-Herrschaft?</p>''')

m.diagnose([
    ("d1", "Vermutung", "D1. Wann trat die bedingungslose Kapitulation der Wehrmacht in Kraft?", [("a", "Am 8. Mai 1945"), ("b", "Am 9. November 1918"), ("c", "Am 30. Januar 1933")], "a"),
    ("d2", "Vermutung", "D2. Wer befreite am 27. Januar 1945 das Lager Auschwitz?", [("a", "Die Rote Armee"), ("b", "Amerikanische Truppen"), ("c", "Britische Truppen")], "a"),
    ("d3", "Richtig oder falsch", "D3. Mit der deutschen Kapitulation war der Zweite Weltkrieg überall auf der Welt zu Ende.", [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
], "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
   "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
   "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
   [dict(n="d3", v="r", m="Ein Hinweis vorab: In Asien kämpfte Japan weiter. Der Krieg endete dort erst mit der Kapitulation Japans am 2. September 1945.")])

m.section('wende', 'Wendepunkte', 'Die Wende im Krieg', '''<p>Bis 1941 eroberte die Wehrmacht große Teile Europas. Dann wendete sich das Blatt. Nach dem japanischen Angriff auf Pearl Harbor erklärte Deutschland am 11. Dezember 1941 den USA den Krieg. Nun kämpfte Deutschland gegen die drei größten Mächte der Welt: die USA, die Sowjetunion und Großbritannien.</p>
''' + m.order('wende', 'Bringe die Wendepunkte und Ereignisse in die richtige Reihenfolge.',
              ["11. Dezember 1941: Deutschland erklärt den USA den Krieg.",
               "2. Februar 1943: Die deutschen Truppen in Stalingrad ergeben sich.",
               "6. Juni 1944: Alliierte Truppen landen in der Normandie in Frankreich.",
               "20. Juli 1944: Das Attentat auf Hitler scheitert.",
               "27. Januar 1945: Die Rote Armee befreit das Lager Auschwitz.",
               "30. April 1945: Hitler tötet sich in Berlin selbst.",
               "8. Mai 1945: Die bedingungslose Kapitulation tritt in Kraft."],
              "Richtig. Ab 1943 war der Krieg militärisch kaum noch zu gewinnen. Trotzdem ging er noch über zwei Jahre weiter. In dieser Zeit starben mehr Menschen als in den Jahren davor.",
              "Achte auf die Jahreszahlen und bei gleichem Jahr auf den Monat.", "Wendepunkte ordnen", ["zeit_raum"],
              hilfe="Die Jahre lauten 1941, 1943, 1944, 1944, 1945, 1945, 1945. Juni kommt vor Juli.")
  + m.multi('warum', 'W1. Warum verlor Deutschland den Krieg? Wähle alle zutreffenden Gründe.',
            [("macht", "Die Alliierten hatten zusammen viel mehr Soldaten, Rohstoffe und Fabriken."),
             ("front", "Deutschland musste an mehreren Fronten gleichzeitig kämpfen."),
             ("luft", "Die Alliierten beherrschten ab 1944 den Luftraum über Deutschland."),
             ("zuviel", "Die Wehrmacht hatte zu viele Panzer und wusste nicht, wohin damit.")],
            ["macht", "front", "luft"],
            "Richtig. Die Übermacht der Alliierten wurde mit jedem Kriegsjahr größer. Die NS-Führung führte den Krieg trotzdem weiter, bis Deutschland vollständig besetzt war.",
            {"zuviel": "Nein. Gerade Panzer, Treibstoff und Flugzeuge fehlten der Wehrmacht immer mehr."},
            "Denk an die Zahl der Gegner und an die Fronten.", "Gründe der Niederlage", ["ursachen_folgen"], tag='Ursachen'))

KARTE = '''<div class="svgwrap"><svg class="pic" style="max-width:620px;margin:auto" viewBox="0 0 400 300" role="img" aria-label="Schematische Karte von Deutschland und Nordostfrankreich im Frühjahr 1945. Pfeile zeigen den Vormarsch der Westalliierten von Westen und der Roten Armee von Osten. Vier Orte sind mit A bis D markiert.">
<rect width="400" height="300" fill="#eef3f7"/>
<path d="M0 120 L70 110 L96 150 L92 240 L60 290 L0 290Z" fill="#e6e0d0" stroke="#7a6a3a" stroke-width="1.5"/>
<text x="10" y="276" font-size="12" font-weight="800" fill="#5c4a1a">Frankreich</text>
<path d="M110 70 L170 52 L250 58 L300 72 L310 140 L300 200 L262 250 L200 276 L140 262 L110 200 L96 150Z" fill="#d9d6df" stroke="#4a4458" stroke-width="2"/>
<text x="124" y="236" font-size="13" font-weight="800" fill="#2c2933">Deutsches Reich</text>
<path d="M168 64 Q200 100 226 150 Q244 190 266 236" fill="none" stroke="#4f6b85" stroke-width="2.5"/>
<text x="160" y="104" font-size="11" fill="#4f6b85" font-style="italic">Elbe</text>
<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M40 160 L118 150" stroke="#1d6b4f"/><path d="M60 225 L130 205" stroke="#1d6b4f"/><path d="M392 110 L318 112" stroke="#9b352d"/><path d="M392 190 L310 178" stroke="#9b352d"/></g>
<path d="M118 150 l-10 -8 l2 16Z M130 205 l-11 -6 l4 15Z" fill="#1d6b4f"/><path d="M318 112 l10 -8 l0 16Z M310 178 l10 -6 l-2 16Z" fill="#9b352d"/>
<text x="14" y="146" font-size="11" fill="#1d6b4f" font-weight="700">Westalliierte</text>
<text x="324" y="100" font-size="11" fill="#9b352d" font-weight="700">Rote Armee</text>
<g id="eEmsland" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort A im Nordwesten Deutschlands"><circle cx="128" cy="96" r="16" fill="#fff" fill-opacity=".01"/><circle cx="128" cy="96" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="124" y="100" font-size="10" font-weight="800" fill="#fff">A</text></g>
<g id="eBerlin" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort B im Nordosten Deutschlands"><circle cx="270" cy="112" r="16" fill="#fff" fill-opacity=".01"/><circle cx="270" cy="112" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="266" y="116" font-size="10" font-weight="800" fill="#fff">B</text></g>
<g id="eTorgau" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort C an der Elbe in der Mitte Deutschlands"><circle cx="226" cy="152" r="16" fill="#fff" fill-opacity=".01"/><circle cx="226" cy="152" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="222" y="156" font-size="10" font-weight="800" fill="#fff">C</text></g>
<g id="eReims" class="hot" data-task="karte" tabindex="0" role="button" aria-label="Ort D in Nordostfrankreich"><circle cx="50" cy="196" r="16" fill="#fff" fill-opacity=".01"/><circle cx="50" cy="196" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="46" y="200" font-size="10" font-weight="800" fill="#fff">D</text></g>
<text x="150" y="292" font-size="11" fill="#5b6660">Schematische Karte, nicht maßstabsgetreu.</text>
</svg></div>
<div class="legendlist" aria-hidden="true"><span>Grüne Pfeile: Westalliierte</span><span>Rote Pfeile: Rote Armee</span><span>Blau: Elbe</span></div>'''

m.section('ende', 'Kriegsende', 'Das Ende in Europa und im Emsland', '''<p>In den letzten Kriegsmonaten starben Hunderttausende Menschen. Städte wurden bombardiert. Häftlinge wurden auf <strong>Todesmärsche</strong> getrieben. Millionen Deutsche flohen aus den Ostgebieten vor der Roten Armee oder wurden später vertrieben. Wer von Kapitulation sprach, konnte von Standgerichten zum Tod verurteilt werden.</p>
<p>Im <strong>Emsland</strong> rückten im April 1945 kanadische, britische und polnische Truppen vor. Am 12. April 1945 befreiten Soldaten der 1. Polnischen Panzerdivision das Kriegsgefangenenlager Oberlangen. Dort waren über tausend Frauen gefangen, die 1944 im Warschauer Aufstand gekämpft hatten. Nach dem Krieg verwalteten polnische Soldaten einige Jahre das Gebiet um Haren. Die Stadt hieß von 1945 bis 1948 Maczków.</p>
''' + KARTE + m.hot('karte',
    [dict(z="eEmsland", tipp="Hier befreiten polnische Soldaten am 12. April 1945 das Lager Oberlangen.", ok="Richtig, das ist das Emsland. Hier endete der Krieg schon Mitte April 1945."),
     dict(z="eTorgau", tipp="Hier an der Elbe trafen sich am 25. April 1945 zum ersten Mal amerikanische und sowjetische Soldaten.", ok="Richtig, das ist Torgau. Das Deutsche Reich war nun in zwei Teile getrennt."),
     dict(z="eBerlin", tipp="Hier tötete sich Hitler am 30. April 1945. In der Nacht vom 8. auf den 9. Mai wurde hier die Kapitulation noch einmal unterzeichnet.", ok="Richtig, das ist Berlin. Die Unterzeichnung fand im Stadtteil Karlshorst statt."),
     dict(z="eReims", tipp="Hier im Hauptquartier der Westalliierten unterzeichnete ein deutscher General am 7. Mai 1945 die erste Kapitulationsurkunde.", ok="Richtig, das ist Reims in Frankreich. Die Sowjetunion bestand auf einer zweiten Unterzeichnung in Berlin.")],
    [dict(id="eEmsland", n="A: Emsland"), dict(id="eBerlin", n="B: Berlin"), dict(id="eTorgau", n="C: Torgau"), dict(id="eReims", n="D: Reims")],
    "Alle Orte gefunden. Der Krieg endete an verschiedenen Orten zu verschiedenen Zeiten.", "Kartenarbeit Kriegsende", ["zeit_raum", "fachwissen"]))

m.section('erleben', 'Wie erlebt?', 'Wie erlebten Menschen das Kriegsende?', '''<p>Das Ende des Krieges bedeutete für Menschen sehr Unterschiedliches. Manche erlebten auch beides zugleich: Erleichterung, dass der Krieg vorbei war, und Not, Trauer oder Angst vor der Zukunft.</p>
<div class="notice"><strong>Darstellung:</strong> Die folgenden Karten beschreiben typische Erfahrungen. Es sind keine Zitate.</div>
''' + m.zuord('erleben', 'Ordne jede Erfahrung zu. Bedeutete das Kriegsende für diese Menschen vor allem Befreiung oder vor allem Verlust und Not?',
              [("bef", "Vor allem Befreiung"), ("not", "Vor allem Verlust und Not")],
              [("Ein Häftling im Konzentrationslager wird von alliierten Soldaten befreit.", "bef"),
               ("Eine Zwangsarbeiterin aus der Ukraine muss nicht mehr in einer deutschen Fabrik arbeiten.", "bef"),
               ("Eine jüdische Familie, die sich jahrelang versteckt hatte, kann wieder auf die Straße gehen.", "bef"),
               ("Eine Familie aus Ostpreußen hat auf der Flucht alles verloren und weiß nicht, wo sie wohnen soll.", "not"),
               ("Ein deutscher Soldat kommt in Kriegsgefangenschaft und weiß nicht, wann er nach Hause darf.", "not"),
               ("Eine Frau in einer zerbombten Stadt sucht in den Trümmern nach Angehörigen.", "not")],
              "Richtig zugeordnet. Für die Verfolgten war das Kriegsende die Rettung. Viele Deutsche erlebten es als Zusammenbruch. Wichtig ist aber: Auch sie wurden von der NS-Diktatur befreit, auch wenn viele das damals nicht so sahen.",
              "Frage dich: War dieser Mensch ein Opfer der NS-Herrschaft, das nun frei wurde, oder verlor er durch das Kriegsende vor allem etwas?",
              "Erfahrungen des Kriegsendes", ["perspektivitaet"], tag='Perspektivwechsel', zcls=''))

m.section('danach', 'Nach dem Krieg', 'Was beschlossen die Sieger?', '''<p>Deutschland wurde in vier <strong>Besatzungszonen</strong> aufgeteilt: eine amerikanische, eine britische, eine französische und eine sowjetische. Das Emsland gehörte zur britischen Zone. Auf der Potsdamer Konferenz im Sommer 1945 berieten die USA, die Sowjetunion und Großbritannien über die Zukunft Deutschlands. Ab November 1945 standen in Nürnberg führende Nationalsozialisten vor einem internationalen Gericht.</p>
''' + m.luecke('danach', 'Wähle in jeder Lücke das passende Wort.',
               ["Nach der Kapitulation übernahmen die ", ("Alliierten",), " die Regierungsgewalt in Deutschland. Das Land wurde in vier ", ("Besatzungszonen",),
                " aufgeteilt. Auf der ", ("Potsdamer Konferenz",), " im Sommer 1945 beschlossen die Sieger unter anderem: Deutschland sollte entmilitarisiert und ",
                ("entnazifiziert",), " werden. Im ", ("Nürnberger Prozess",), " wurden führende Nationalsozialisten vor Gericht gestellt."],
               ["Alliierten", "Besatzungszonen", "Potsdamer Konferenz", "entnazifiziert", "Nürnberger Prozess", "Bundesländer", "Wiener Kongress"],
               "Richtig. Entnazifizierung bedeutete: Nationalsozialisten sollten aus wichtigen Ämtern entfernt und zur Verantwortung gezogen werden. Viele kamen allerdings später wieder in Ämter zurück.",
               "Lies den Text oben noch einmal genau.", "Nach dem Krieg", ["fachwissen"],
               hilfe="Zwei Begriffe bleiben übrig: Bundesländer und Wiener Kongress."))

m.section('quelle', 'Die Quelle', 'Die Quelle: die Kapitulationsurkunde', quelle('Textquelle: Urkunde über die militärische Kapitulation, Berlin, 8. Mai 1945.', '''<p>Die Urkunde wurde in Berlin-Karlshorst kurz vor Mitternacht unterschrieben. Für die Wehrmacht unterzeichneten Generalfeldmarschall Wilhelm Keitel, Admiral Hans-Georg von Friedeburg und Generaloberst Hans-Jürgen Stumpff. Für die Alliierten unterzeichneten der sowjetische Marschall Georgi Schukow und der britische Luftmarschall Arthur Tedder. Die wichtigsten Punkte, <strong>vereinfacht wiedergegeben</strong>:</p>
''' + zitat('Die Unterzeichner erklären im Namen des Oberkommandos der Wehrmacht die bedingungslose Kapitulation aller deutschen Streitkräfte zu Lande, zu Wasser und in der Luft. Alle Kampfhandlungen sind am 8. Mai 1945 um 23.01 Uhr mitteleuropäischer Zeit einzustellen. Die Truppen bleiben, wo sie sind, und geben ihre Waffen ab. Schiffe, Flugzeuge und Ausrüstung dürfen nicht zerstört werden.', 'Kapitulationsurkunde vom 8. Mai 1945, Artikel 1 und 2, vereinfacht wiedergegeben'))
  + m.mc('s1', 'S1. Was bedeutet „bedingungslose Kapitulation“?',
         [("a", "Deutschland ergibt sich vollständig und kann keine Forderungen mehr stellen."), ("b", "Deutschland und die Alliierten handeln einen fairen Kompromiss aus."), ("c", "Nur die Truppen im Westen hören auf zu kämpfen.")],
         "a", {"a": "Richtig. Die Alliierten hatten schon 1943 festgelegt, dass sie nur eine bedingungslose Kapitulation annehmen. Anders als 1918 sollte niemand später behaupten können, Deutschland sei nicht wirklich besiegt worden.",
               "b": "Nein. Es gab nichts mehr auszuhandeln. Die Alliierten bestimmten die Bedingungen allein.",
               "c": "Nein. Die Kapitulation galt für alle deutschen Streitkräfte. Genau deshalb bestand die Sowjetunion auf der Unterzeichnung in Berlin."},
         "Bedingungslose Kapitulation", ["quellenarbeit", "fachwissen"], tag='Quellenarbeit')
  + m.multi('s2', 'S2. Prüfe die Quelle. Welche Aussagen stimmen?',
            [("militaer", "Die Urkunde wurde von Militärs unterzeichnet, nicht von einer gewählten Regierung."),
             ("alle", "Vertreter der Westalliierten und der Sowjetunion unterzeichneten gemeinsam."),
             ("darstellung", "Die Urkunde ist eine Darstellung, die Historiker nach dem Krieg geschrieben haben."),
             ("frieden", "Die Urkunde ist ein Friedensvertrag mit genauen neuen Grenzen.")],
            ["militaer", "alle"],
            "Richtig. Die Urkunde beendete die Kämpfe. Einen Friedensvertrag gab es zunächst nicht. Die Fragen zur Zukunft Deutschlands klärten die Sieger später, etwa in Potsdam.",
            {"darstellung": "Nein. Die Urkunde entstand 1945 und war selbst Teil des Geschehens. Sie ist eine Quelle.",
             "frieden": "Nein. Von Grenzen steht in der Urkunde nichts. Sie regelt nur das Ende der Kämpfe."},
            "Achte darauf, wer unterzeichnete und was geregelt wird.", "Kapitulationsurkunde prüfen", ["quellenarbeit"], tag='Quellenkritik')
  + '<div class="akte" data-lw="weiter"><span class="stamp">Zweite Quelle</span><p><strong>Bundespräsident Richard von Weizsäcker, Rede im Bundestag zum 40. Jahrestag des Kriegsendes, 8. Mai 1985:</strong></p>'
  + zitat('„Der 8. Mai war ein Tag der Befreiung. Er hat uns alle befreit von dem menschenverachtenden System der nationalsozialistischen Gewaltherrschaft.“', 'Richard von Weizsäcker, Rede vom 8. Mai 1985, Auszug') + '</div>'
  + m.text('q2', 'Q2. Viele Menschen in Westdeutschland hatten den 8. Mai lange vor allem als Niederlage gesehen. Warum war Weizsäckers Rede 1985 so wichtig? Erkläre in zwei bis vier Sätzen.',
           'Weizsäckers Rede war wichtig, weil ...',
           kr([(["befrei", "diktatur", "gewaltherrschaft", "nationalsozial"], "Erkläre, wovon die Deutschen nach Weizsäcker befreit wurden."),
               (["niederlage", "sicht", "perspektive", "veranderung", "anders", "neu", "lange"], "Erkläre, wie sich die Sicht auf den 8. Mai veränderte."),
               (["opfer", "erinner", "verantwort", "bundesprasident", "offentlich", "alle"], "Erkläre, warum es wichtig war, dass ein Bundespräsident das öffentlich sagte.")],
              "Sehr gut. Weizsäcker sagte öffentlich, dass auch die Deutschen selbst von der NS-Diktatur befreit wurden. Er verband das mit dem Gedenken an alle Opfer. Die Rede veränderte die Erinnerungskultur in Deutschland.", need=2),
           "Weiterdenken Weizsäcker", ["perspektivitaet", "historisches_urteil"]))

m.section('glossar', 'Fachwörter', 'Fachwörter', gloss([
    ("Alliierte", "Die verbündeten Gegner Deutschlands im Zweiten Weltkrieg, vor allem die USA, die Sowjetunion, Großbritannien und Frankreich."),
    ("Bedingungslose Kapitulation", "Vollständige Aufgabe ohne Verhandlungen. Der Sieger bestimmt alle Bedingungen."),
    ("Todesmärsche", "Gewaltmärsche, auf die die SS in den letzten Kriegsmonaten Häftlinge aus Lagern trieb. Viele Tausend Menschen starben dabei."),
    ("Besatzungszonen", "Die vier Gebiete, in die Deutschland nach 1945 aufgeteilt wurde. Jede Zone wurde von einer Siegermacht verwaltet."),
    ("Potsdamer Konferenz", "Treffen der USA, der Sowjetunion und Großbritanniens vom 17. Juli bis 2. August 1945 über die Zukunft Deutschlands."),
    ("Entnazifizierung", "Maßnahmen der Alliierten, um Nationalsozialisten aus Ämtern zu entfernen und die NS-Ideologie zu beseitigen."),
    ("Nürnberger Prozess", "Prozess vor einem internationalen Militärgericht gegen führende Nationalsozialisten vom 20. November 1945 bis 1. Oktober 1946."),
]) + nachweise([
    "Urkunde über die militärische Kapitulation, Berlin, 8. Mai 1945, Artikel 1 und 2, vereinfacht wiedergegeben nach der deutschen Fassung (CVCE, Universität Luxemburg). Erste Unterzeichnung in Reims am 7. Mai 1945.",
    "Richard von Weizsäcker, Rede zum 40. Jahrestag des Endes des Krieges in Europa und der nationalsozialistischen Gewaltherrschaft, Deutscher Bundestag, 8. Mai 1985, Auszug.",
    "Daten: Kriegserklärung an die USA 11. Dezember 1941; Stalingrad 2. Februar 1943; Normandie 6. Juni 1944; 20. Juli 1944; Auschwitz 27. Januar 1945; Torgau 25. April 1945; Hitlers Tod 30. April 1945; Kapitulation Japans 2. September 1945.",
    "Emsland: Befreiung des Lagers Oberlangen durch die 1. Polnische Panzerdivision am 12. April 1945 (Institut für Nationales Gedenken, Polen; Dokumentations- und Informationszentrum Emslandlager). Haren hieß von 1945 bis 1948 Maczków.",
    "Karte und Erfahrungskarten: eigene vereinfachte Darstellung.",
]))

m.lerncheck(["Ich kann die Wendepunkte des Krieges von 1941 bis 1945 in die richtige Reihenfolge bringen.",
             "Ich kann erklären, warum Deutschland den Krieg verlor und wie er in Europa endete.",
             "Ich kann beschreiben, wie unterschiedlich Menschen das Kriegsende erlebten."])

m.abschluss('<div class="akte"><span class="stamp">Zu prüfen</span><p>Jemand sagt: <em>„Der 8. Mai 1945 war für die Deutschen ein Tag der Niederlage, sonst nichts.“</em></p></div>',
            'A1. Wie beurteilst du diese Aussage?',
            [("a", "Sie stimmt. Deutschland hatte den Krieg verloren, mehr ist dazu nicht zu sagen."),
             ("b", "Sie greift zu kurz. Der Tag war die militärische Niederlage des NS-Staates und für viele Deutsche eine Zeit der Not. Zugleich befreite er die Verfolgten und auch die Deutschen selbst von der NS-Diktatur und machte einen Neuanfang möglich."),
             ("c", "Sie stimmt nicht, denn alle Deutschen haben am 8. Mai 1945 gefeiert.")],
            ["b"],
            {"a": "Denk an die Häftlinge in den Lagern, an die Zwangsarbeiterinnen und an Weizsäckers Rede. Wähle noch einmal.",
             "b": "Gut abgewogen. Du siehst mehrere Perspektiven zugleich. Begründe das jetzt in A2.",
             "c": "Nein. Viele Deutsche erlebten das Kriegsende mit Angst, Trauer und Not. Wähle noch einmal."},
            'A2. Begründe dein Urteil in drei bis fünf Sätzen. Gehe auf mindestens zwei verschiedene Perspektiven ein.',
            'Die Aussage greift zu kurz, weil ...',
            '„Für die Verfolgten ...“ · „Für viele Deutsche ...“ · „Aber ...“ · „Deshalb ...“',
            kr([(["befrei", "verfolgt", "haftling", "lager", "zwangsarbeit", "rettung", "diktatur"], "Gehe auf die Perspektive der Verfolgten oder auf die Befreiung von der Diktatur ein."),
                (["niederlage", "not", "flucht", "trummer", "gefangenschaft", "zerstor", "angst", "vertrieb"], "Gehe auf die Erfahrungen vieler Deutscher ein, zum Beispiel Flucht oder Zerstörung."),
                (["aber", "zugleich", "beides", "deshalb", "neuanfang", "demokratie", "einerseits", "andererseits"], "Verbinde die Perspektiven und ziehe eine Schlussfolgerung.")],
               "Sehr gut begründet. Du zeigst, dass ein Ereignis aus verschiedenen Perspektiven unterschiedlich erlebt wurde, und kommst trotzdem zu einem klaren Urteil.", minc=80, worte=18))

m.build()
