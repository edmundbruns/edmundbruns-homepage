# -*- coding: utf-8 -*-
from lib import *

m = Modul("019", "Lerncheck: Nationalsozialismus, Krieg und Erinnerung", "Erinnern und Verantwortung",
          "Lerncheck · Module 008 bis 018 · Modul 019",
          "In diesem Lerncheck wiederholst du die wichtigsten Inhalte der Module 008 bis 018: vom Weg in die Diktatur über Verfolgung, Widerstand und Krieg bis zur Erinnerung heute. Du siehst, was du schon sicher kannst und was du noch einmal ansehen solltest.",
          "Geschafft: Du hast die Reihe zu Nationalsozialismus, Krieg und Erinnerung abgeschlossen. Wiederhole bei Bedarf einzelne Module von 008 bis 018 und besprich offene Fragen mit deiner Lehrkraft.",
          ["Du ordnest die wichtigsten Ereignisse von 1933 bis 1945.", "Du ordnest Fachbegriffe den Themen der Reihe zu.",
           "Du erklärst Ursachen und Folgen.", "Du unterscheidest Quellen und Darstellungen.",
           "Du prüfst Merksätze und bildest ein begründetes Urteil."])

m.section('mission', 'Die Mission', 'Der Auftrag', '''<div class="akte">
 <span class="stamp">Lerncheck</span>
 <p><strong>Dein Auftrag:</strong> Zeige, was du in den Modulen 008 bis 018 gelernt hast. Die Aufgaben mischen alle Themen. Am Ende beurteilst du eine Aussage, die man immer wieder hört.</p>
 <p><strong>So gehst du vor:</strong> Arbeite in Ruhe. Wenn du bei einer Aufgabe unsicher bist, schau im Fachwörter-Abschnitt nach oder notiere dir, welches Modul du wiederholen möchtest.</p>
</div>
''' + chronos('Ein Lerncheck ist kein Test, vor dem du Angst haben musst. Er zeigt dir, wo du schon sicher bist. Die Themen sind ernst. Wenn dich etwas aus der Reihe noch beschäftigt, sprich mit deiner Lehrkraft oder der Schulsozialarbeit.') + '''
<p><strong>Leitfrage:</strong> Was weißt du über Nationalsozialismus, Krieg und Erinnerung?</p>''')

m.diagnose([
    ("d1", "Warmlaufen", "D1. Wann wurde Hitler Reichskanzler?", [("a", "Am 30. Januar 1933"), ("b", "Am 9. November 1918"), ("c", "Am 1. September 1939")], "a"),
    ("d2", "Warmlaufen", "D2. Wie viele Jüdinnen und Juden wurden im Holocaust ermordet?", [("a", "Etwa sechs Millionen"), ("b", "Etwa 60.000"), ("c", "Etwa 600.000")], "a"),
    ("d3", "Warmlaufen", "D3. Wo liegt die zentrale Gedenkstätte für die 15 Emslandlager?", [("a", "In Esterwegen"), ("b", "In Berlin"), ("c", "In Nürnberg")], "a"),
], "Drei von drei. Ein starker Start.",
   "Zwei von drei. Gute Grundlage. Im Lerncheck kannst du dein Wissen weiter festigen.",
   "Du hast # von drei getroffen. Kein Problem. Der Lerncheck zeigt dir, was du noch wiederholen solltest. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
   [], nav='Warmlaufen')

m.section('zeitleiste', 'Zeitleiste', 'Zeitleiste 1933 bis 1945', m.order('zeit', 'Bringe die Ereignisse in die richtige Reihenfolge.',
    ["30. Januar 1933: Hitler wird Reichskanzler.",
     "23. März 1933: Der Reichstag beschließt das Ermächtigungsgesetz.",
     "15. September 1935: Die Nürnberger Gesetze werden verkündet.",
     "9. und 10. November 1938: Novemberpogrom.",
     "1. September 1939: Die Wehrmacht überfällt Polen.",
     "22. Juni 1941: Deutschland überfällt die Sowjetunion.",
     "20. Januar 1942: Auf der Wannsee-Konferenz wird die Organisation des Völkermords an den europäischen Jüdinnen und Juden besprochen.",
     "8. Mai 1945: Die bedingungslose Kapitulation tritt in Kraft."],
    "Richtig. Du siehst, wie eng Diktatur, Verfolgung und Krieg zusammenhingen. Der Holocaust wurde während des Krieges zum systematischen Massenmord.",
    "Achte auf die Jahreszahlen. Bei 1933 entscheidet der Monat.", "Zeitleiste 1933 bis 1945", ["zeit_raum"],
    hilfe="Die Jahre lauten 1933, 1933, 1935, 1938, 1939, 1941, 1942, 1945. Januar kommt vor März."))

m.section('begriffe', 'Begriffe', 'Begriffe ordnen', m.zuord('begriffe', 'Ordne jeden Begriff dem Thema zu, zu dem er gehört.',
    [("dikt", "Weg in die Diktatur (008 bis 010)"), ("verf", "Verfolgung und Widerstand (011 bis 013)"), ("krieg", "Krieg und Kriegsende (014 bis 016)")],
    [("Ermächtigungsgesetz", "dikt"), ("Gleichschaltung", "dikt"), ("Volksempfänger", "dikt"),
     ("Wannsee-Konferenz", "verf"), ("„Aktion T4“", "verf"), ("Weiße Rose", "verf"),
     ("Hitler-Stalin-Pakt", "krieg"), ("Kommissarbefehl", "krieg"), ("Bedingungslose Kapitulation", "krieg")],
    "Alles richtig zugeordnet. Du kennst die wichtigsten Fachbegriffe der Reihe.",
    "Wenn du unsicher bist, sieh im Fachwörter-Abschnitt nach.", "Begriffe zuordnen", ["fachwissen"],
    hilfe="„Aktion T4“ war der Mord an Menschen mit Behinderungen. Die Weiße Rose war eine Widerstandsgruppe. Der Kommissarbefehl gehört zum Krieg gegen die Sowjetunion.", zcls='z3'))

m.section('ursachen', 'Ursachen und Folgen', 'Ursachen und Folgen', m.luecke('kette', 'Wähle in jeder Lücke das passende Wort.',
    ["In der Weltwirtschaftskrise wurden Millionen Menschen arbeitslos. Davon profitierte die ", ("NSDAP",), ". Mit dem ", ("Ermächtigungsgesetz",),
     " konnte die Regierung ohne das Parlament Gesetze erlassen. Durch die ", ("Nürnberger Gesetze",), " verloren Jüdinnen und Juden ihre vollen Bürgerrechte. Der ",
     ("Hitler-Stalin-Pakt",), " ermöglichte den Überfall auf Polen ohne Angst vor einem Zweifrontenkrieg. Nach der ", ("Kapitulation",),
     " übernahmen die Alliierten die Regierungsgewalt in Deutschland."],
    ["NSDAP", "Ermächtigungsgesetz", "Nürnberger Gesetze", "Hitler-Stalin-Pakt", "Kapitulation", "Weimarer Verfassung", "Münchner Abkommen"],
    "Richtig. Jedes Ereignis hatte Folgen, die das nächste möglich machten. Wer Ursachen und Folgen kennt, versteht, dass nichts davon zwangsläufig war.",
    "Lies jeden Satz genau. Was passt zur Ursache, was zur Folge?", "Ursache-Folge-Kette", ["ursachen_folgen"],
    hilfe="Zwei Begriffe bleiben übrig: Weimarer Verfassung und Münchner Abkommen.")
  + m.mc('krieg', 'U2. Was war die Hauptursache des Zweiten Weltkriegs in Europa?',
         [("a", "Der Wille der NS-Führung, im Osten Lebensraum zu erobern, und die gezielte Aufrüstung dafür"),
          ("b", "Ein polnischer Angriff auf den Sender Gleiwitz"),
          ("c", "Die Appeasement-Politik Großbritanniens und Frankreichs")],
         "a", {"a": "Richtig. Das zeigt zum Beispiel die Aufzeichnung von General Liebmann aus dem Jahr 1933.",
               "b": "Nein. Der Überfall auf den Sender Gleiwitz war von der SS inszeniert. Er war nur ein Vorwand.",
               "c": "Appeasement machte es Hitler leichter. Die Ursache war aber der Wille der NS-Führung zum Krieg."},
         "Ursache des Krieges", ["ursachen_folgen", "fachwissen"], tag='Ursache'))

m.section('menschen', 'Verfolgung und Widerstand', 'Verfolgung und Widerstand', m.multi('gruppen', 'V1. Welche Menschen wurden im Nationalsozialismus verfolgt und ermordet? Wähle alle zutreffenden aus.',
    [("juden", "Jüdinnen und Juden"), ("sinti", "Sinti und Roma"), ("behind", "Menschen mit Behinderungen oder psychischen Erkrankungen"),
     ("gegner", "Politische Gegner, zum Beispiel Kommunisten und Sozialdemokraten"), ("sowjet", "Sowjetische Kriegsgefangene"),
     ("keiner", "Niemand, der sich an die Gesetze hielt, musste etwas befürchten.")],
    ["juden", "sinti", "behind", "gegner", "sowjet"],
    "Richtig. Die Verfolgung traf viele Gruppen. Die Nationalsozialisten machten das Unrecht selbst zum Gesetz. Wer sich „an die Gesetze hielt“, war deshalb nicht geschützt.",
    {"keiner": "Nein. Die Nürnberger Gesetze zeigen: Unrecht wurde zum Gesetz gemacht. Verfolgt wurde, wer nach der NS-Ideologie nicht dazugehören sollte."},
    "Es gibt fünf richtige Antworten.", "Verfolgte Gruppen", ["fachwissen", "perspektivitaet"])
  + m.mc('widerstand', 'V2. Wer verübte am 8. November 1939 ganz allein ein Bombenattentat auf Hitler im Münchner Bürgerbräukeller?',
         [("a", "Georg Elser, ein Schreiner aus Württemberg"), ("b", "Claus Schenk Graf von Stauffenberg"), ("c", "Sophie Scholl")],
         "a", {"a": "Richtig. Hitler verließ den Saal früher als geplant und überlebte. Elser wurde verhaftet und im April 1945 im KZ Dachau ermordet.",
               "b": "Nein. Stauffenberg verübte das Attentat vom 20. Juli 1944 im Führerhauptquartier Wolfsschanze.",
               "c": "Nein. Sophie Scholl verteilte mit der Weißen Rose 1943 Flugblätter in München. Sie wurde im Februar 1943 hingerichtet."},
         "Widerstand", ["fachwissen"], tag='Widerstand'))

m.section('quellen', 'Quellen erkennen', 'Quellen erkennen', m.multi('quellen', 'Q1. Welche dieser Texte sind Quellen aus der Zeit selbst? Wähle alle Quellen aus.',
    [("nuernberg", "Die Nürnberger Gesetze im Reichsgesetzblatt von 1935"), ("tanja", "Das Notizbuch von Tanja Sawitschewa aus Leningrad, 1941 und 1942"),
     ("lied", "Das Lied der Moorsoldaten aus dem KZ Börgermoor, 1933"), ("schulbuch", "Ein Schulbuchtext über den Kriegsbeginn aus dem Jahr 2020"),
     ("doku", "Ein Dokumentarfilm über die Emslandlager aus dem Jahr 2015")],
    ["nuernberg", "tanja", "lied"],
    "Richtig. Quellen stammen aus der Zeit selbst. Schulbuchtexte und Dokumentarfilme sind Darstellungen. Sie deuten die Vergangenheit im Nachhinein und stützen sich dabei auf Quellen.",
    {"schulbuch": "Ein Schulbuchtext von 2020 ist eine Darstellung, keine Quelle.", "doku": "Ein Dokumentarfilm von heute ist eine Darstellung. Er kann aber Quellen zeigen, zum Beispiel alte Fotos."},
    "Achte auf das Jahr, in dem der Text entstand.", "Quelle oder Darstellung", ["quellenarbeit"], tag='Quellen erkennen')
  + m.mc('perspektive', 'Q2. Halders Tagebuch und Tanjas Notizbuch stammen beide aus dem Krieg. Was unterscheidet sie?',
         [("a", "Halder schreibt aus der Sicht der Täter, die den Vernichtungskrieg planten. Tanja schreibt aus der Sicht eines Opfers."),
          ("b", "Beide zeigen genau dieselbe Sicht."),
          ("c", "Beide sind Darstellungen von Historikern.")],
         "a", {"a": "Richtig. Quellen haben immer eine Perspektive. Um ein Ereignis zu verstehen, braucht man verschiedene Blickwinkel.",
               "b": "Nein. Ein General, der Befehle vorbereitet, und ein hungerndes Kind in einer eingeschlossenen Stadt sehen den Krieg ganz unterschiedlich.",
               "c": "Nein. Beide entstanden während des Krieges. Sie sind Quellen."},
         "Perspektive von Quellen", ["quellenarbeit", "perspektivitaet"], tag='Perspektive'))

m.section('merksaetze', 'Merksätze prüfen', 'Merksätze prüfen', m.multi('merk', 'M1. Welche Merksätze stimmen? Wähle alle richtigen aus.',
    [("macht", "Hitler kam nicht durch eine absolute Mehrheit an die Macht. Konservative Politiker holten ihn in die Regierung."),
     ("offen", "Die Ausgrenzung der Jüdinnen und Juden geschah öffentlich und Schritt für Schritt."),
     ("osten", "Der Krieg gegen die Sowjetunion war von Anfang an als Vernichtungskrieg geplant."),
     ("ende", "Für die Verfolgten bedeutete das Kriegsende 1945 die Befreiung."),
     ("polen", "Polen hat den Zweiten Weltkrieg begonnen."),
     ("emsland", "Im Emsland gab es in der NS-Zeit keine Lager.")],
    ["macht", "offen", "osten", "ende"],
    "Richtig. Diese vier Merksätze fassen zentrale Ergebnisse der Reihe zusammen.",
    {"polen": "Nein. Das war die Lüge der NS-Propaganda. Die Wehrmacht überfiel Polen am 1. September 1939.",
     "emsland": "Nein. Im Emsland und in der Grafschaft Bentheim gab es 15 Lager, darunter Börgermoor, Esterwegen und Brual-Rhede."},
    "Es gibt vier richtige Merksätze.", "Merksätze prüfen", ["fachwissen", "historisches_urteil"], tag='Merksätze')
  + m.text('q2', 'M2. Wähle zwei Ereignisse aus den Jahren 1933 bis 1945. Erkläre, wie das erste das zweite möglich gemacht hat.',
           'Das erste Ereignis ist ... Es machte ... möglich, weil ...',
           kr([(["1933", "1935", "1938", "1939", "1941", "1942", "1945", "gesetz", "pakt", "pogrom", "uberfall", "machtubertragung", "reichskanzler", "kapitulation"], "Nenne zwei konkrete Ereignisse mit Jahr."),
               (["ermoglich", "dadurch", "deshalb", "folge", "fuhrte", "weil", "konnte"], "Erkläre den Zusammenhang mit Wörtern wie „dadurch“ oder „deshalb“.")],
              "Sehr gut. Du erklärst Geschichte als Zusammenhang von Ursachen und Folgen.", need=2, nover=True),
           "Weiterdenken Zusammenhänge", ["ursachen_folgen"]))

m.section('glossar', 'Fachwörter', 'Fachwörter zum Nachschlagen', gloss([
    ("Ermächtigungsgesetz", "Gesetz vom 23. März 1933. Die Regierung durfte nun ohne den Reichstag Gesetze erlassen. Es war ein entscheidender Schritt in die Diktatur."),
    ("Gleichschaltung", "Ausrichtung aller Länder, Parteien, Verbände und Vereine auf die NS-Ideologie. Andere Parteien wurden verboten."),
    ("Nürnberger Gesetze", "Gesetze vom 15. September 1935, die Jüdinnen und Juden die vollen Bürgerrechte nahmen."),
    ("Holocaust und Shoah", "Der Völkermord an etwa sechs Millionen europäischen Jüdinnen und Juden. Shoah ist das hebräische Wort für „Katastrophe“."),
    ("Wannsee-Konferenz", "Besprechung hoher Beamter und SS-Führer am 20. Januar 1942 in Berlin über die Organisation des Völkermords an den europäischen Jüdinnen und Juden."),
    ("„Aktion T4“", "Deckname für die Ermordung von mehr als 70.000 Menschen mit Behinderungen oder psychischen Erkrankungen in den Jahren 1940 und 1941. Danach ging das Morden auf andere Weise weiter."),
    ("Weiße Rose", "Widerstandsgruppe um die Geschwister Hans und Sophie Scholl in München. Sie verteilte Flugblätter gegen das NS-Regime und wurde 1943 entdeckt."),
    ("Vernichtungskrieg", "Krieg, der auf die Ermordung, Aushungerung und Vertreibung großer Teile der Bevölkerung zielt, wie der deutsche Krieg gegen die Sowjetunion."),
    ("Erinnerungskultur", "Die Art, wie eine Gesellschaft mit ihrer Vergangenheit umgeht, zum Beispiel durch Gedenkstätten wie Esterwegen."),
]) + nachweise([
    "Die Aufgaben wiederholen Inhalte und Quellen der Module 008 bis 018. Die Nachweise der einzelnen Quellen findest du in den jeweiligen Modulen.",
    "Daten: 30. Januar 1933; Ermächtigungsgesetz 23. März 1933; Nürnberger Gesetze 15. September 1935; Novemberpogrom 9. und 10. November 1938; Attentat Georg Elsers 8. November 1939; Wannsee-Konferenz 20. Januar 1942; Hinrichtung von Hans und Sophie Scholl 22. Februar 1943; Attentat vom 20. Juli 1944; Kapitulation 8. Mai 1945.",
    "Zahlen: etwa sechs Millionen ermordete Jüdinnen und Juden; über 70.000 Opfer der „Aktion T4“ 1940 und 1941.",
]))

m.lerncheck(["Ich kann die wichtigsten Ereignisse von 1933 bis 1945 in eine Zeitleiste einordnen.",
             "Ich kann Ursachen und Folgen von Diktatur, Verfolgung und Krieg erklären.",
             "Ich kann erklären, warum wir uns heute noch mit der NS-Zeit beschäftigen."])

m.abschluss('<div class="akte"><span class="stamp">Zu prüfen</span><p>Man hört immer wieder: <em>„Die NS-Verbrechen waren das Werk eines einzigen Mannes: Hitler. Die anderen konnten nichts dafür.“</em></p></div>',
            'A1. Wie beurteilst du diese Aussage?',
            [("a", "Sie stimmt. Hitler allein war verantwortlich."),
             ("b", "Sie stimmt nicht. Hitler hatte die Hauptverantwortung, aber die Verbrechen wurden von vielen Menschen geplant, ausgeführt und unterstützt: von Ministerien, Wehrmacht, SS, Polizei, Behörden und Nachbarn. Viele schauten weg. Der Widerstand zeigt, dass es auch andere Möglichkeiten gab."),
             ("c", "Sie stimmt nicht, denn Hitler hatte mit den Verbrechen gar nichts zu tun.")],
            ["b"],
            {"a": "Denk an die Wannsee-Konferenz, den Kommissarbefehl und die Nürnberger Gesetze. Wer hat daran mitgewirkt? Wähle noch einmal.",
             "b": "Gut abgewogen. Du siehst Hitlers Hauptverantwortung und zugleich die vielen Beteiligten. Begründe das jetzt in A2.",
             "c": "Nein. Hitler war der wichtigste Verantwortliche. Die Frage ist, ob er der einzige war. Wähle noch einmal."},
            'A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens zwei Beispiele aus verschiedenen Modulen. Gehe auch auf den Widerstand oder auf die Erinnerung heute ein.',
            'Die Aussage stimmt nicht, weil ...',
            '„Hitler trug die Hauptverantwortung, aber ...“ · „Ein Beispiel ist ...“ · „Der Widerstand zeigt ...“ · „Deshalb ...“',
            kr([(["wehrmacht", "ss", "polizei", "beamte", "wannsee", "behord", "kommissar", "halder", "einsatzgrupp", "nachbarn", "mitlaufer", "tater"], "Nenne Beteiligte außer Hitler, zum Beispiel Wehrmacht, SS, Behörden oder die Wannsee-Konferenz."),
                (["nurnberg", "gesetz", "boykott", "pogrom", "wegschau", "offentlich", "zuschau", "propaganda", "wahl", "ermachtigung"], "Nenne ein Beispiel dafür, dass viele mitmachten oder wegschauten."),
                (["widerstand", "elser", "scholl", "weisse rose", "stauffenberg", "erinner", "verantwort", "esterwegen", "heute", "moglichkeit"], "Gehe auf den Widerstand oder auf die Erinnerung heute ein.")],
               "Sehr gut begründet. Du verbindest Wissen aus mehreren Modulen zu einem eigenen Urteil. Das ist historisches Denken auf hohem Niveau.", minc=80, worte=18),
            nachsatz='\n<div class="notice"><strong>Zum Schluss der Reihe:</strong> Du hast dich mit sehr schweren Themen beschäftigt. Wenn dich etwas daraus noch beschäftigt, sprich mit deiner Lehrkraft, mit deiner Familie oder mit der Schulsozialarbeit.</div>')

m.build()
