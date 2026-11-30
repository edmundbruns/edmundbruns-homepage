# -*- coding: utf-8 -*-
from lib import *

HINWEIS = ('<div class="notice"><strong>Ein Hinweis zu diesem Modul:</strong> Hier geht es um Massenmord, Hunger und Gewalt gegen Millionen Menschen. '
           'Es ist normal, wenn dich das bedrückt oder wütend macht. Du kannst jederzeit eine Pause machen. '
           'Wenn dich etwas beschäftigt, sprich mit deiner Lehrkraft oder mit der Schulsozialarbeit an deiner Schule.</div>')

m = Modul("015", "Was bedeutete der Vernichtungskrieg?", "Nationalsozialismus und Zweiter Weltkrieg",
          "Nationalsozialismus und Zweiter Weltkrieg · Modul 015",
          "Am 22. Juni 1941 überfiel Deutschland die Sowjetunion. Dieser Krieg war von Anfang an anders geplant als andere Kriege: als Krieg zur Vernichtung von Menschen. In diesem Modul erfährst du, was das bedeutete und wer dafür Verantwortung trug.",
          "Weiter geht es mit Modul 016: Wie endeten Krieg und NS-Herrschaft?",
          ["Du erklärst, was den Krieg gegen die Sowjetunion zu einem Vernichtungskrieg machte.", "Du lernst Befehle kennen, die schon vor dem Angriff Verbrechen erlaubten.",
           "Du lernst Opfer als Menschen mit Namen kennen.", "Du wertest zwei Quellen aus: die Sicht der Täter und die Sicht eines Opfers.",
           "Du beurteilst die Rolle der Wehrmacht."])

m.section('mission', 'Die Mission', 'Der Auftrag', '''<div class="akte">
 <span class="stamp">Modul 015</span>
 <p><strong>Ausgangspunkt:</strong> Nach 1945 hörte man in Deutschland lange Zeit eine bestimmte Erzählung: Die Wehrmacht habe im Osten „anständig“ gekämpft. Für die Verbrechen seien nur SS und Polizei verantwortlich gewesen.</p>
 <p><strong>Dein Auftrag:</strong> Untersuche, was im Krieg gegen die Sowjetunion geschah. Prüfe am Ende, ob diese Erzählung stimmt.</p>
</div>
''' + chronos(['In diesem Modul begegnest du sehr schweren Ereignissen. Wir sehen genau hin, weil die Menschen, denen das geschah, nicht vergessen werden sollen.',
               'Hinter jeder Zahl stehen Menschen mit Namen, Familien und Lebensgeschichten.']) + HINWEIS + '''
<p><strong>Leitfrage:</strong> Was bedeutete der Vernichtungskrieg?</p>''')

m.diagnose([
    ("d1", "Vermutung", "D1. Wann griff Deutschland die Sowjetunion an?", [("a", "Am 22. Juni 1941"), ("b", "Am 1. September 1939"), ("c", "Im Mai 1945")], "a"),
    ("d2", "Richtig oder falsch", "D2. Der Krieg im Osten wurde nach denselben Regeln geführt wie der Krieg gegen Frankreich.", [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
    ("d3", "Schätzfrage", "D3. Wie viele Menschen aus der Sowjetunion starben nach heutigen Schätzungen durch den Krieg?", [("a", "Etwa 27 Millionen"), ("b", "Etwa eine Million"), ("c", "Etwa 100.000")], "a"),
], "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
   "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
   "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
   [dict(n="d3", v="b", m="Ein Hinweis vorab: Die Zahl ist viel höher. Etwa 27 Millionen Menschen aus der Sowjetunion starben, mehr als die Hälfte davon Zivilisten.")])

m.section('planung', 'Geplante Verbrechen', 'Ein Krieg, der anders geplant war', '''<p>Der Krieg gegen die Sowjetunion hatte den Decknamen <strong>„Unternehmen Barbarossa“</strong>. Über drei Millionen deutsche Soldaten griffen am 22. Juni 1941 an. Die NS-Führung wollte nicht nur Gebiete erobern. Nach ihrer Ideologie sollten Jüdinnen und Juden ermordet, der Kommunismus vernichtet und die Bevölkerung als Arbeitskräfte ausgebeutet oder verdrängt werden.</p>
<p>Dafür wurden schon <strong>vor dem Angriff</strong> Befehle erlassen, die das Kriegsvölkerrecht bewusst brachen. Das Kriegsvölkerrecht schützt zum Beispiel Gefangene und Zivilisten.</p>
''' + m.zuord('plan', 'Was wurde vor dem Angriff geplant, was geschah im Krieg? Ordne zu.',
              [("vor", "Geplant vor dem Angriff"), ("im", "Verbrechen im Krieg")],
              [("13. Mai 1941: Ein Erlass bestimmt, dass Soldaten für Verbrechen an Zivilisten meist nicht bestraft werden müssen.", "vor"),
               ("6. Juni 1941: Der „Kommissarbefehl“ ordnet an, politische Offiziere der Roten Armee nach der Gefangennahme zu erschießen.", "vor"),
               ("Planer im Frühjahr 1941 rechnen damit, dass viele Millionen Menschen verhungern, wenn Lebensmittel für Wehrmacht und Deutschland weggenommen werden.", "vor"),
               ("Einsatzgruppen von SS und Polizei erschießen hinter der Front Jüdinnen und Juden: Männer, Frauen und Kinder.", "im"),
               ("Sowjetische Kriegsgefangene sterben in Lagern der Wehrmacht massenhaft an Hunger, Kälte und Seuchen.", "im"),
               ("Die Wehrmacht schließt Leningrad ein und schneidet die Stadt von Lebensmitteln ab.", "im")],
              "Richtig. Die Verbrechen waren kein Zufall und kein Ausrutscher einzelner Soldaten. Sie wurden von der Staats- und Militärführung vorbereitet und dann umgesetzt.",
              "Achte auf die Daten: Was geschah vor dem 22. Juni 1941?",
              "Planung und Verbrechen", ["fachwissen", "ursachen_folgen"],
              hilfe="Alles mit einem Datum vor dem 22. Juni 1941 oder mit „rechnen damit“ gehört zur Planung.", zcls=''))

m.section('menschen', 'Die Opfer', 'Menschen, nicht nur Zahlen', '''<h3>Babyn Jar bei Kiew</h3>
<p>Am 29. und 30. September 1941 ermordeten ein Kommando der Einsatzgruppe C, Polizeieinheiten und Helfer in der Schlucht Babyn Jar am Rand von Kiew 33.771 Jüdinnen und Juden. Die Wehrmacht hatte Kiew wenige Tage zuvor besetzt und half bei der Vorbereitung. Eine der wenigen Überlebenden war die Schauspielerin <strong>Dina Pronitschewa</strong>. Sie ließ sich in die Schlucht fallen, stellte sich tot und konnte in der Nacht fliehen. Nach dem Krieg sagte sie als Zeugin vor Gericht aus.</p>
<h3>Die Blockade von Leningrad</h3>
<p>Von September 1941 bis Januar 1944 schloss die Wehrmacht die Großstadt Leningrad (heute Sankt Petersburg) ein. Die Stadt sollte nicht erobert, sondern ausgehungert werden. Nach Schätzungen starben etwa eine Million Bewohnerinnen und Bewohner, die meisten an Hunger und Kälte.</p>
<h3>Sowjetische Kriegsgefangene</h3>
<p>Etwa 5,3 bis 5,7 Millionen Soldaten der Roten Armee gerieten in deutsche Gefangenschaft. Rund drei Millionen von ihnen starben, die Schätzungen reichen von 2,6 bis 3,3 Millionen. Auch im Emsland, in den Lagern Oberlangen, Wesuwe, Versen, Fullen, Groß Hesepe und Dalum, waren sowjetische Kriegsgefangene untergebracht. Nach Angaben der Gedenkstätte Esterwegen starben dort bis zu 26.000 sowjetische Gefangene.</p>
''' + m.multi('opfer', 'M1. Wer wurde im Vernichtungskrieg gezielt zum Opfer? Wähle alle zutreffenden Antworten.',
              [("juden", "Jüdinnen und Juden in den besetzten Gebieten"), ("kgf", "Sowjetische Kriegsgefangene"),
               ("zivil", "Die Zivilbevölkerung, zum Beispiel durch Hunger in Leningrad"), ("nur", "Nur Soldaten, die im Kampf standen")],
              ["juden", "kgf", "zivil"],
              "Richtig. Die meisten Opfer waren keine Soldaten im Kampf. Sie wurden ermordet, ausgehungert oder ließ man in Lagern sterben.",
              {"nur": "Nein. Gerade das unterscheidet einen Vernichtungskrieg: Er richtet sich gezielt gegen Wehrlose."},
              "Lies die drei Abschnitte oben noch einmal.", "Opfergruppen", ["fachwissen", "perspektivitaet"])
  + m.mc('kgf', 'M2. Warum starben so viele sowjetische Kriegsgefangene?',
         [("a", "Die Wehrmacht versorgte sie bewusst kaum mit Nahrung und Unterkunft, weil ihr Leben nach der NS-Ideologie wenig zählte."),
          ("b", "Sie starben fast alle bei Kämpfen nach ihrer Gefangennahme."),
          ("c", "Es gab im Deutschen Reich nicht genug Platz.")],
         "a", {"a": "Richtig. Britische oder französische Gefangene wurden meist nach den Regeln des Kriegsvölkerrechts behandelt. Bei sowjetischen Gefangenen missachtete die Wehrmacht diese Regeln bewusst.",
               "b": "Nein. Gefangene kämpfen nicht mehr. Sie starben in den Lagern an Hunger, Kälte und Krankheiten oder wurden erschossen.",
               "c": "Nein. Es ging nicht um Platz, sondern um eine Entscheidung. Die Gefangenen sollten nicht versorgt werden."},
         "Kriegsgefangene", ["ursachen_folgen"], tag='Ursache erklären'))

m.section('verlauf', 'Verlauf', 'Der Verlauf des Krieges im Osten', '''<p>Die Wehrmacht kam 1941 schnell voran. Vor Moskau wurde sie im Dezember 1941 gestoppt. Die Schlacht von Stalingrad 1942 und 1943 gilt als Wendepunkt. Danach drängte die Rote Armee die Wehrmacht Schritt für Schritt zurück. Auf dem Rückzug zerstörten deutsche Truppen oft Dörfer und Städte.</p>
''' + m.order('zeit', 'Bringe die Ereignisse in die richtige Reihenfolge.',
              ["22. Juni 1941: Deutschland überfällt die Sowjetunion.",
               "September 1941: Die Blockade von Leningrad beginnt.",
               "29. und 30. September 1941: Massenmord in Babyn Jar bei Kiew.",
               "Dezember 1941: Die Rote Armee stoppt die Wehrmacht vor Moskau.",
               "2. Februar 1943: Die letzten deutschen Truppen in Stalingrad ergeben sich.",
               "27. Januar 1944: Die Blockade von Leningrad ist beendet."],
              "Richtig. Der Vernichtungskrieg dauerte von 1941 bis 1944 auf sowjetischem Gebiet und endete erst mit der Niederlage Deutschlands 1945.",
              "Achte auf Jahr und Monat. Babyn Jar und der Beginn der Blockade liegen beide im September 1941. Die Blockade begann früher im Monat.",
              "Verlauf im Osten", ["zeit_raum"],
              hilfe="Reihenfolge der Jahre: 1941, 1941, 1941, 1941, 1943, 1944."))

m.section('quelle', 'Die Quellen', 'Zwei Quellen, zwei Blickwinkel', quelle('Quelle 1: Aus dem Tagebuch von Generalstabschef Franz Halder, 30. März 1941.', '''<p>Knapp drei Monate vor dem Angriff sprach Hitler vor hohen Offizieren der Wehrmacht über den kommenden Krieg. Der Chef des Generalstabs des Heeres, Franz Halder, hielt die Rede in Stichworten in seinem Diensttagebuch fest:</p>
''' + zitat('„Der Kommunist ist vorher kein Kamerad und nachher kein Kamerad. Es handelt sich um einen Vernichtungskampf.“', 'Franz Halder, Kriegstagebuch, Eintrag vom 30. März 1941, Auszug') + '''
 <p class="hint">„Kamerad“ meint hier: Ein gefangener Gegner wird als Soldat geachtet und nach den Regeln behandelt.</p>''')
  + m.multi('s1', 'S1. Was zeigt diese Quelle? Wähle alle zutreffenden Aussagen.',
            [("vorher", "Die Wehrmachtführung wusste schon vor dem Angriff, dass ein Vernichtungskrieg geführt werden sollte."),
             ("regeln", "Gegner sollten nicht nach den üblichen Regeln des Krieges behandelt werden."),
             ("oeffent", "Die Rede wurde öffentlich im Radio übertragen."),
             ("widerspruch", "Die Quelle zeigt, dass die Offiziere die Rede einstimmig ablehnten.")],
            ["vorher", "regeln"],
            "Richtig. Die Quelle ist ein wichtiger Beleg: Die militärische Führung war eingeweiht. Es gab kaum Widerspruch, die Befehle wurden ausgearbeitet und weitergegeben.",
            {"oeffent": "Nein. Die Rede fand vor ausgewählten Offizieren statt. Halders Tagebuch war ein dienstliches Dokument.",
             "widerspruch": "Nein. Davon steht in der Quelle nichts. Eine Quelle zeigt nur, was in ihr steht."},
            "Achte darauf, wer zuhörte und was über die Gegner gesagt wird.", "Täterquelle auswerten", ["quellenarbeit", "ursachen_folgen"], tag='Quellenarbeit')
  + quelle('Quelle 2: Das Tagebuch von Tanja Sawitschewa, Leningrad 1941 und 1942.', '''<p>Tanja Sawitschewa wurde am 23. Januar 1930 in Leningrad geboren. Während der Blockade schrieb sie, damals elf und zwölf Jahre alt, in ein kleines Notizbuch, wann ihre Angehörigen starben: ihre Schwester Schenja, ihre Großmutter, ihr Bruder Ljoka, zwei Onkel und zuletzt ihre Mutter. Die letzten Seiten lauten in deutscher Übersetzung:</p>
''' + zitat('„Die Sawitschews sind gestorben. Alle sind gestorben. Nur Tanja ist geblieben.“', 'Tagebuch von Tanja Sawitschewa, Mai 1942, deutsche Übersetzung') + '''
 <p>Tanja wurde 1942 aus der Stadt gebracht. Sie war schwer krank und starb am 1. Juli 1944 mit 14 Jahren. Dass eine ältere Schwester und ein Bruder überlebt hatten, erfuhr sie nicht mehr.</p>''', stamp='Quelle')
  + m.mc('s2', 'S2. Was für eine Quelle ist Tanjas Notizbuch, und was kann es zeigen?',
         [("a", "Ein persönliches Zeugnis eines Kindes. Es zeigt, was die Blockade für eine einzelne Familie bedeutete."),
          ("b", "Eine Statistik der Stadtverwaltung über alle Toten in Leningrad"),
          ("c", "Ein Bericht der Wehrmacht über die Belagerung")],
         "a", {"a": "Genau. Solche Selbstzeugnisse nennt man Ego-Dokumente. Sie zeigen keine Gesamtzahlen, aber sie machen sichtbar, was Hunger und Tod für Menschen bedeuteten.",
               "b": "Nein. Tanja schrieb nur über ihre eigene Familie. Gesamtzahlen stehen nicht darin.",
               "c": "Nein. Das Notizbuch stammt von einem Mädchen, das in der eingeschlossenen Stadt lebte. Es zeigt die Sicht der Opfer."},
         "Opferquelle einordnen", ["quellenarbeit", "perspektivitaet"], tag='Quellenarbeit')
  + m.text('q2', 'Q2. Vergleiche die beiden Quellen. Was zeigt die Quelle von Halder, was das Notizbuch von Tanja? Warum braucht man beide Blickwinkel?',
           'Die Quelle von Halder zeigt ...',
           kr([(["halder", "tater", "plan", "befehl", "fuhrung", "offizier", "wehrmacht"], "Erkläre, was die Quelle von Halder zeigt."),
               (["tanja", "opfer", "familie", "hunger", "kind", "leningrad", "gestorben"], "Erkläre, was Tanjas Notizbuch zeigt."),
               (["beide", "zusammen", "vergleich", "blickwinkel", "perspektive", "sicht", "ganze"], "Erkläre, warum man beide Blickwinkel braucht.")],
              "Sehr gut. Täterquellen zeigen, wie die Verbrechen geplant und gerechtfertigt wurden. Opferquellen zeigen, was sie für Menschen bedeuteten. Erst beide zusammen ergeben ein vollständiges Bild.", need=2),
           "Weiterdenken Quellenvergleich", ["perspektivitaet"]))

m.section('glossar', 'Fachwörter', 'Fachwörter', gloss([
    ("Vernichtungskrieg", "Ein Krieg, der nicht nur militärische Ziele hat, sondern auf die Ermordung, Aushungerung und Vertreibung großer Teile der Bevölkerung zielt."),
    ("„Unternehmen Barbarossa“", "Deckname für den deutschen Überfall auf die Sowjetunion am 22. Juni 1941."),
    ("Kriegsvölkerrecht", "Regeln, die auch im Krieg gelten, zum Beispiel zum Schutz von Gefangenen, Verwundeten und Zivilisten."),
    ("Kommissarbefehl", "Befehl vom 6. Juni 1941, politische Offiziere (Kommissare) der Roten Armee nach der Gefangennahme zu erschießen."),
    ("Einsatzgruppen", "Mordeinheiten aus SS, Sicherheitspolizei und Sicherheitsdienst. Sie ermordeten hinter der Front vor allem Jüdinnen und Juden."),
    ("Blockade", "Einschließung einer Stadt, sodass keine Lebensmittel und kein Nachschub mehr hineinkommen."),
    ("Ego-Dokument", "Eine Quelle, in der ein Mensch über sich selbst und sein Erleben schreibt, zum Beispiel ein Tagebuch oder ein Brief."),
]) + nachweise([
    "Franz Halder, Kriegstagebuch, Band 2, Eintrag vom 30. März 1941 (Aufzeichnung einer Rede Hitlers vor Befehlshabern der Wehrmacht), Auszug. Zitiert nach Bundeszentrale für politische Bildung, Aus Politik und Zeitgeschichte.",
    "Tagebuch von Tanja Sawitschewa (1930 bis 1944), Leningrad 1941 und 1942, deutsche Übersetzung der letzten Einträge. Das Original wird in einem Museum in Sankt Petersburg aufbewahrt.",
    "Babyn Jar: 33.771 Ermordete am 29. und 30. September 1941 nach der Ereignismeldung UdSSR Nr. 101 der Einsatzgruppen. Zeugenaussage von Dina Pronitschewa unter anderem im Kiewer Prozess 1946.",
    "Sowjetische Kriegsgefangene: etwa 5,3 bis 5,7 Millionen Gefangene, davon etwa 2,6 bis 3,3 Millionen Tote (Angaben nach Bundeszentrale für politische Bildung und Forschungsstand). Leningrad: Blockade vom 8. September 1941 bis 27. Januar 1944, Schätzungen von etwa 800.000 bis über eine Million Toten.",
    "Emslandlager: Kriegsgefangenenlager Oberlangen, Wesuwe, Versen, Fullen, Groß Hesepe und Dalum (Dokumentations- und Informationszentrum Emslandlager); bis zu 26.000 sowjetische Tote nach Angaben der Gedenkstätte Esterwegen (Schätzung).",
    "Kriegsgerichtsbarkeitserlass vom 13. Mai 1941; Kommissarbefehl vom 6. Juni 1941; Stalingrad 2. Februar 1943. Etwa 27 Millionen Tote der Sowjetunion nach heutigen Schätzungen.",
]))

m.lerncheck(["Ich kann erklären, was einen Vernichtungskrieg von anderen Kriegen unterscheidet.",
             "Ich kann Opfergruppen nennen und Beispiele wie Babyn Jar oder die Blockade von Leningrad beschreiben.",
             "Ich kann eine Täterquelle und eine Opferquelle unterscheiden und auswerten."])

m.abschluss('<div class="akte"><span class="stamp">Zu prüfen</span><p>Nach 1945 hieß es lange: <em>Die Wehrmacht habe im Osten „anständig“ gekämpft. Die Verbrechen hätten nur SS und Polizei begangen.</em></p></div>',
            'A1. Wie beurteilst du diese Erzählung?',
            [("a", "Sie stimmt. Die Wehrmacht hatte mit den Verbrechen nichts zu tun."),
             ("b", "Sie stimmt nicht. Die Wehrmachtführung bereitete verbrecherische Befehle mit vor, Kriegsgefangene starben in ihren Lagern, sie belagerte Leningrad und unterstützte die Einsatzgruppen. Das heißt nicht, dass jeder einzelne Soldat ein Verbrecher war."),
             ("c", "Sie stimmt nicht, denn jeder deutsche Soldat hat persönlich Morde begangen.")],
            ["b"],
            {"a": "Denk an Halders Tagebuch, den Kommissarbefehl und die Kriegsgefangenenlager. Wähle noch einmal.",
             "b": "Gut abgewogen. Du erkennst die Verantwortung der Wehrmacht als Institution und unterscheidest zugleich zwischen einzelnen Menschen. Begründe das jetzt in A2.",
             "c": "Das ist zu pauschal. Die Wehrmacht als Institution war tief verstrickt. Für jeden einzelnen Soldaten muss man aber genau hinsehen, was er getan hat. Wähle noch einmal."},
            'A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens zwei Belege aus diesem Modul.',
            'Die Erzählung stimmt nicht, weil ...',
            '„Die Erzählung stimmt nicht, weil ...“ · „Ein Beleg ist ...“ · „Außerdem ...“ · „Deshalb ...“',
            kr([(["kommissar", "befehl", "erlass", "halder", "fuhrung", "geplant", "vorher"], "Nenne einen Beleg aus der Planung, zum Beispiel den Kommissarbefehl oder Halders Tagebuch."),
                (["gefangen", "leningrad", "blockade", "einsatzgrupp", "babyn", "kiew", "hunger", "lager"], "Nenne ein Verbrechen, an dem die Wehrmacht beteiligt war."),
                (["weil", "deshalb", "daher", "nicht jeder", "einzeln", "verantwort", "beteiligt", "mitschuld"], "Verbinde deine Belege mit einer Schlussfolgerung über die Verantwortung.")],
               "Sehr gut begründet. Du stützt dein Urteil auf Belege und unterscheidest zwischen der Institution Wehrmacht und einzelnen Menschen. Genau so arbeitet die Geschichtswissenschaft.", minc=80, worte=18),
            nachsatz='\n<div class="notice"><strong>Zum Schluss:</strong> Die Ereignisse in diesem Modul sind schwer auszuhalten. Wenn dich etwas daran beschäftigt oder belastet, sprich mit deiner Lehrkraft, mit jemandem aus deiner Familie oder mit der Schulsozialarbeit. Du musst damit nicht allein bleiben.</div>')

m.build()
