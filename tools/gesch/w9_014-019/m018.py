# -*- coding: utf-8 -*-
from lib import *

m = Modul("018", "Wie erinnern wir verantwortlich an Verfolgung und Gewalt?", "Erinnern und Verantwortung",
          "Erinnern und Verantwortung · Modul 018",
          "Die Verbrechen der NS-Zeit liegen über 80 Jahre zurück. Die meisten Zeitzeuginnen und Zeitzeugen sind gestorben. Wie können wir trotzdem erinnern, genau, würdevoll und mit Bezug zu heute? In diesem Modul untersuchst du Formen der Erinnerung, auch hier im Emsland.",
          "Weiter geht es mit Modul 019: Lerncheck: Nationalsozialismus, Krieg und Erinnerung.",
          ["Du lernst die Emslandlager und die Gedenkorte in deiner Region kennen.", "Du unterscheidest verschiedene Formen der Erinnerung.",
           "Du erklärst, wie sich die Erinnerung in Deutschland seit 1945 verändert hat.", "Du wertest das Moorsoldatenlied als Quelle aus.",
           "Du beurteilst, was verantwortliches Erinnern heute bedeutet."])

m.section('mission', 'Die Mission', 'Der Auftrag', '''<div class="akte">
 <span class="stamp">Modul 018</span>
 <p><strong>Ausgangspunkt:</strong> Nur wenige Kilometer von deiner Schule entfernt lag zwischen 1933 und 1945 eines von 15 Lagern: das Lager Brual-Rhede. Heute erinnern die Gedenkstätte Esterwegen und das Dokumentations- und Informationszentrum (DIZ) Emslandlager in Papenburg an die Menschen, die dort gelitten haben.</p>
 <p><strong>Dein Auftrag:</strong> Finde heraus, wie an Verfolgung und Gewalt erinnert wird. Entwickle ein eigenes Urteil: Was heißt verantwortlich erinnern?</p>
</div>
''' + chronos(['In diesem Modul geht es um Orte des Leidens in unserer Nähe. Erinnern heißt nicht, sich schuldig zu fühlen. Es heißt, genau hinzusehen und die Menschen nicht zu vergessen.',
               'Wenn dich etwas daran berührt oder belastet, darfst du jederzeit mit deiner Lehrkraft oder der Schulsozialarbeit darüber sprechen.']) + '''
<p><strong>Leitfrage:</strong> Wie erinnern wir verantwortlich an Verfolgung und Gewalt?</p>''')

m.diagnose([
    ("d1", "Vermutung", "D1. Was ist ein Stolperstein?", [("a", "Eine kleine Messingplatte im Gehweg, die an einen Menschen erinnert, der in der NS-Zeit verfolgt wurde"), ("b", "Ein Hindernis auf einem Sportplatz"), ("c", "Ein Grenzstein aus dem Mittelalter")], "a"),
    ("d2", "Vermutung", "D2. Woran erinnert der Gedenktag am 27. Januar?", [("a", "An die Befreiung des Lagers Auschwitz 1945 und an alle Opfer des Nationalsozialismus"), ("b", "An die Gründung der Bundesrepublik"), ("c", "An das Ende des Ersten Weltkriegs")], "a"),
    ("d3", "Richtig oder falsch", "D3. Im Emsland gab es in der NS-Zeit keine Lager.", [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
], "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
   "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
   "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
   [dict(n="d3", v="r", m="Ein Hinweis vorab: Im Emsland und in der Grafschaft Bentheim gab es 15 Lager. Eines davon lag in Brual bei Rhede.")])

def ort(x, y, name, lx, ly, anchor='start'):
    return f'<circle cx="{x}" cy="{y}" r="4" fill="#2c2933"/><text x="{lx}" y="{ly}" font-size="11" fill="#2c2933" text-anchor="{anchor}">{name}</text>'

def hp(id, x, y, buchst, aria):
    return (f'<g id="{id}" class="hot" data-task="karte" tabindex="0" role="button" aria-label="{aria}"><circle cx="{x}" cy="{y}" r="16" fill="#fff" fill-opacity=".01"/>'
            f'<circle cx="{x}" cy="{y}" r="9" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="{x-4}" y="{y+4}" font-size="10" font-weight="800" fill="#fff">{buchst}</text></g>')

KARTE = ('''<div class="svgwrap"><svg class="pic" style="max-width:560px;margin:auto" viewBox="0 0 400 320" role="img" aria-label="Schematische Karte des Emslands. Die Ems fließt von Süden nach Norden. Westlich liegt die Grenze zu den Niederlanden. Markiert sind fünf Orte A bis E sowie Meppen, Versen und Dalum.">
<rect width="400" height="320" fill="#f2f4ee"/>
<rect x="0" y="0" width="62" height="320" fill="#e6e0d0"/>
<path d="M62 0 L62 320" stroke="#7a6a3a" stroke-width="2" stroke-dasharray="6 5"/>
<text x="31" y="160" font-size="11" fill="#5c4a1a" text-anchor="middle" transform="rotate(-90 31 160)">Niederlande</text>
<path d="M176 320 Q186 280 168 240 Q150 200 160 160 Q172 120 160 90 Q150 60 170 30 L176 0" fill="none" stroke="#4f6b85" stroke-width="4"/>
<text x="196" y="190" font-size="12" fill="#4f6b85" font-style="italic">Ems</text>
''' + ort(196, 260, "Meppen", 204, 264) + ort(138, 264, "Versen", 130, 268, 'end') + ort(192, 284, "Dalum", 200, 288)
 + hp("lPapenburg", 190, 48, "A", "Ort A im Norden an der Ems")
 + hp("lBrual", 120, 56, "B", "Ort B nordwestlich, nahe der Grenze")
 + hp("lBoergermoor", 252, 60, "C", "Ort C östlich von Ort A")
 + hp("lEsterwegen", 330, 84, "D", "Ort D weiter im Osten")
 + hp("lOberlangen", 136, 150, "E", "Ort E an der Ems, südlich von Ort B")
 + '''<rect x="63" y="302" width="337" height="18" fill="#fff"/><text x="66" y="315" font-size="11" fill="#5b6660">Schematische Karte, nicht maßstabsgetreu. Nur einige der 15 Lager sind eingezeichnet.</text>
</svg></div>''')

m.section('emsland', 'Die Emslandlager', 'Die Emslandlager in unserer Region', '''<p>Zwischen 1933 und 1945 gab es im Emsland und in der Grafschaft Bentheim <strong>15 Lager</strong>. Die ersten, Börgermoor, Esterwegen und Neusustrum, entstanden 1933 als Konzentrationslager. Dort waren vor allem politische Gegner der Nationalsozialisten eingesperrt. Der bekannteste Häftling war der Journalist <strong>Carl von Ossietzky</strong>. Er war von 1934 bis 1936 in Esterwegen inhaftiert. Schwer krank und weiter bewacht, erhielt er im November 1936 den Friedensnobelpreis für 1935. Er starb 1938 an den Folgen der Haft.</p>
<p>Später wurden die Lager Strafgefangenenlager der Justiz, auch das Lager Brual-Rhede. Ab 1939 dienten sechs Lager als Kriegsgefangenenlager. Die Gefangenen mussten unter harten Bedingungen das Moor kultivieren. Insgesamt waren nach unterschiedlichen Angaben weit über 100.000 Menschen in den Emslandlagern inhaftiert. Bis zu 30.000 Menschen starben, die meisten von ihnen sowjetische Kriegsgefangene.</p>
''' + KARTE + m.hot('karte',
    [dict(z="lEsterwegen", tipp="Hier lag eines der ersten Konzentrationslager. Seit Ende Oktober 2011 ist hier die zentrale Gedenkstätte für alle 15 Emslandlager.", ok="Richtig, das ist Esterwegen. Hier war auch Carl von Ossietzky inhaftiert."),
     dict(z="lPapenburg", tipp="Hier gründeten engagierte Bürgerinnen und Bürger zusammen mit ehemaligen Häftlingen ein Dokumentationszentrum. Es wurde 1985 eröffnet.", ok="Richtig, das ist Papenburg mit dem DIZ Emslandlager. Lange bevor der Staat eine Gedenkstätte baute, kümmerten sich hier Menschen aus der Region um die Erinnerung."),
     dict(z="lBoergermoor", tipp="Hier dichteten und komponierten Häftlinge 1933 ein Lied, das später auf der ganzen Welt bekannt wurde.", ok="Richtig, das ist Börgermoor. Das Lied heißt „Die Moorsoldaten“. Du lernst es gleich als Quelle kennen."),
     dict(z="lBrual", tipp="Dieses Strafgefangenenlager lag ganz in der Nähe deiner Schule in Rhede.", ok="Richtig, das ist das Lager Brual-Rhede. Geschichte ist nicht nur weit weg passiert, sondern auch hier."),
     dict(z="lOberlangen", tipp="Dieses Kriegsgefangenenlager wurde am 12. April 1945 von polnischen Soldaten befreit.", ok="Richtig, das ist Oberlangen. Dort waren zuletzt polnische Soldatinnen aus dem Warschauer Aufstand gefangen.")],
    [dict(id="lPapenburg", n="A: Papenburg"), dict(id="lBrual", n="B: Brual-Rhede"), dict(id="lBoergermoor", n="C: Börgermoor"), dict(id="lEsterwegen", n="D: Esterwegen"), dict(id="lOberlangen", n="E: Oberlangen")],
    "Alle Orte gefunden. Die Lager lagen über die ganze Region verteilt, mitten zwischen den Dörfern.", "Kartenarbeit Emslandlager", ["zeit_raum", "fachwissen"]))

m.section('formen', 'Formen der Erinnerung', 'Wie wird erinnert?', '''<p>Erinnerung hat viele Formen. Manche sind an einen Ort gebunden, andere begegnen uns im Alltag, wieder andere finden an bestimmten Tagen statt.</p>
''' + m.zuord('formen', 'Ordne jede Form der Erinnerung zu.',
              [("ort", "Gedenkorte"), ("alltag", "Zeichen im Alltag"), ("tag", "Gedenktage und Feiern")],
              [("Gedenkstätte Esterwegen auf dem Gelände des früheren Lagers", "ort"),
               ("Denkmal für die ermordeten Juden Europas in Berlin, eröffnet 2005", "ort"),
               ("Stolpersteine vor den Häusern, in denen Verfolgte zuletzt freiwillig wohnten", "alltag"),
               ("Straßen und Schulen, die nach Menschen aus dem Widerstand benannt sind", "alltag"),
               ("Der 27. Januar als Gedenktag für die Opfer des Nationalsozialismus, seit 1996", "tag"),
               ("Eine Gedenkstunde der Schule am 9. November zur Erinnerung an das Novemberpogrom", "tag")],
              "Richtig. Jede Form hat ihre Stärke: Gedenkorte zeigen, wo etwas geschah. Zeichen im Alltag holen die Erinnerung vor die eigene Haustür. Gedenktage bringen viele Menschen zur gleichen Zeit zusammen.",
              "Frage dich: Ist das ein fester Ort, ein Zeichen, an dem man im Alltag vorbeikommt, oder ein bestimmter Tag?",
              "Formen der Erinnerung", ["fachwissen"],
              hilfe="Alles mit einem Datum oder Tag gehört zu den Gedenktagen. Steine und Namen auf der Straße sind Zeichen im Alltag."))

m.section('wandel', 'Erinnerung im Wandel', 'Erinnerung hat eine Geschichte', '''<p>Nach 1945 wollten viele Menschen in Deutschland über die NS-Zeit nicht sprechen. Auch im Emsland wurden die Lager lange kaum beachtet. Auf dem Gelände des Lagers Esterwegen richtete die Bundeswehr 1963 ein Depot ein. Erst nach und nach setzten sich Überlebende, Bürgerinitiativen, Schulen und Fachleute für die Erinnerung ein.</p>
''' + m.order('wandel', 'Bringe die Schritte der Erinnerung in die richtige Reihenfolge.',
              ["1963 bis 1965: Im Frankfurter Auschwitz-Prozess stehen Täter vor einem deutschen Gericht.",
               "1979: Die Fernsehserie „Holocaust“ wird in der Bundesrepublik gezeigt. Millionen Menschen sehen zu.",
               "1981: Ein Aktionskomitee beginnt, ein Dokumentationszentrum für die Emslandlager aufzubauen.",
               "1985: Das DIZ Emslandlager in Papenburg öffnet in einem alten Fehnhaus.",
               "1996: Der 27. Januar wird in Deutschland zum Gedenktag für die Opfer des Nationalsozialismus.",
               "2005: Das Denkmal für die ermordeten Juden Europas in Berlin wird eröffnet.",
               "2011: Die Gedenkstätte Esterwegen wird eröffnet."],
              "Richtig. Erinnerung war nicht einfach da. Sie musste erkämpft werden, oft gegen Widerstand. Viele Gedenkorte gibt es erst seit wenigen Jahrzehnten.",
              "Achte auf die Jahreszahlen.", "Wandel der Erinnerung", ["zeit_raum", "ursachen_folgen"],
              hilfe="Die Jahre lauten 1963, 1979, 1981, 1985, 1996, 2005, 2011."))

m.section('verantwortung', 'Verantwortung', 'Was heißt verantwortlich erinnern?', m.mc('schuld', 'V1. Tragen Jugendliche heute Schuld an den Verbrechen der NS-Zeit?',
         [("a", "Ja, alle Deutschen tragen bis heute persönliche Schuld."),
          ("b", "Nein, Schuld haben nur Menschen, die selbst etwas getan haben. Aber wir tragen Verantwortung dafür, wie wir mit der Erinnerung umgehen und dass so etwas nicht wieder geschieht."),
          ("c", "Nein, und deshalb geht uns das Thema nichts mehr an.")],
         "b", {"a": "Nein. Schuld ist persönlich. Wer damals nicht gelebt hat, kann nicht schuldig sein.",
               "b": "Genau. Man unterscheidet Schuld und Verantwortung. Verantwortung heißt: erinnern, genau hinsehen und heute gegen Ausgrenzung und Hass eintreten.",
               "c": "Das stimmt nur zur Hälfte. Schuld haben wir nicht, aber eine Verantwortung für die Gegenwart und die Zukunft."},
         "Schuld und Verantwortung", ["historisches_urteil", "perspektivitaet"], tag='Unterscheiden')
  + m.multi('regeln', 'V2. Welche Grundsätze gehören zu verantwortlichem Erinnern? Wähle alle zutreffenden aus.',
            [("namen", "Die Opfer als Menschen mit Namen und Lebensgeschichte zeigen, nicht nur als Zahlen."),
             ("genau", "Genau bleiben: Quellen prüfen und nichts übertreiben oder verharmlosen."),
             ("taeter", "Auch Täter, Mitläufer und Zuschauer benennen und fragen, warum sie so handelten."),
             ("heute", "Fragen, was die Geschichte für unser Handeln heute bedeutet."),
             ("spass", "Gedenkorte als Kulisse für lustige Fotos und Videos nutzen."),
             ("still", "Das Thema möglichst nicht mehr ansprechen, weil es unangenehm ist.")],
            ["namen", "genau", "taeter", "heute"],
            "Richtig. Diese vier Grundsätze leiten auch die Arbeit der Gedenkstätten. Gedenkorte sind Friedhöfe und Orte des Leidens. Dort verhält man sich respektvoll.",
            {"spass": "Nein. Gedenkorte sind Orte, an denen Menschen gelitten haben und gestorben sind. Das verlangt Respekt.",
             "still": "Nein. Schweigen hilft niemandem. Gerade schwierige Geschichte braucht Gespräche."},
            "Es gibt vier richtige Antworten.", "Grundsätze der Erinnerung", ["perspektivitaet", "historisches_urteil"]))

m.section('quelle', 'Die Quelle', 'Die Quelle: das Lied der Moorsoldaten', quelle('Liedquelle: „Die Moorsoldaten“, KZ Börgermoor, 1933.', '''<p>Im Sommer 1933 schrieben die Häftlinge Johann Esser, ein Bergmann, und Wolfgang Langhoff, ein Schauspieler, den Text. Der Häftling Rudi Goguel komponierte die Melodie. Im August 1933 sangen Häftlinge das Lied zum ersten Mal bei einer Veranstaltung im Lager. Die Wachmannschaften verboten es bald. Doch entlassene Häftlinge trugen es weiter. Später wurde es in vielen Sprachen gesungen.</p>
<p><strong>Inhalt in eigenen Worten:</strong> Die erste Strophe beschreibt die Landschaft rund um das Lager: Moor und Heide, so weit man sehen kann, kein Vogelgesang, kahle Bäume. Im Kehrreim nennen sich die Gefangenen selbst „Moorsoldaten“, die jeden Tag mit dem Spaten ins Moor ziehen müssen. Spätere Strophen erzählen von Wachen, Stacheldraht und Heimweh und enden mit der Hoffnung, dass auch dieser „Winter“ einmal vorbei ist.</p><p class="hint">Den vollständigen Liedtext findest du zum Beispiel in der Gedenkstätte Esterwegen oder im DIZ Emslandlager in Papenburg. Er ist noch urheberrechtlich geschützt und wird hier deshalb nicht abgedruckt.</p>''')
  + m.mc('s1', 'S1. Wer hat diese Quelle geschaffen, und für wen?',
         [("a", "Häftlinge des Lagers, zuerst für sich selbst und ihre Mitgefangenen"), ("b", "Die SS als Propagandalied für das Radio"), ("c", "Ein Historiker im Jahr 2011 für die Gedenkstätte")],
         "a", {"a": "Richtig. Das Lied entstand im Lager selbst. Es ist eine Quelle aus der Sicht der Verfolgten. Es gab den Häftlingen Kraft und Zusammenhalt.",
               "b": "Nein. Die Wachmannschaften verboten das Lied sogar, weil sie seine Botschaft verstanden.",
               "c": "Nein. Dann wäre es eine Darstellung. Das Lied stammt aus dem Jahr 1933 und ist damit eine Quelle."},
         "Herkunft der Quelle", ["quellenarbeit"], tag='Quellenarbeit')
  + m.multi('s2', 'S2. Was sagt das Lied, und was sagt es nicht? Wähle alle zutreffenden Aussagen.',
            [("moor", "Es beschreibt die Zwangsarbeit im Moor und die trostlose Umgebung."),
             ("hoffnung", "Es drückt das Gefühl der Gefangenen aus, eingesperrt und von der Welt abgeschnitten zu sein."),
             ("zahlen", "Es nennt genaue Zahlen über alle Häftlinge der 15 Lager bis 1945."),
             ("spaeter", "Es berichtet vom Schicksal der sowjetischen Kriegsgefangenen ab 1941.")],
            ["moor", "hoffnung"],
            "Richtig. Das Lied zeigt die Erfahrung der ersten Häftlinge 1933. Über die späteren Jahre, etwa die vielen Toten unter den Kriegsgefangenen, sagt es nichts. Dafür brauchen wir andere Quellen.",
            {"zahlen": "Nein. Das Lied ist ein Gedicht und keine Statistik.",
             "spaeter": "Nein. Das Lied entstand 1933. Die Kriegsgefangenen kamen erst ab 1939 in die Emslandlager."},
            "Überlege, wann das Lied entstand und was ein Lied leisten kann.", "Was die Quelle sagt", ["quellenarbeit", "perspektivitaet"], tag='Quellenkritik')
  + '<div class="akte" data-lw="weiter"><span class="stamp">Zweite Quelle</span><p><strong>Bundespräsident Richard von Weizsäcker, Rede im Bundestag, 8. Mai 1985:</strong></p>'
  + zitat('„Wer aber vor der Vergangenheit die Augen verschließt, wird blind für die Gegenwart.“', 'Richard von Weizsäcker, Rede vom 8. Mai 1985, Auszug') + '</div>'
  + m.text('q2', 'Q2. Erkläre Weizsäckers Satz mit eigenen Worten. Nenne ein Beispiel aus der Gegenwart, bei dem Erinnerung an die NS-Zeit helfen kann, genauer hinzusehen.',
           'Der Satz bedeutet, dass ...',
           kr([(["vergangenheit", "erinner", "geschichte", "fruher", "damals"], "Erkläre, was der Blick auf die Vergangenheit bedeutet."),
               (["gegenwart", "heute", "jetzt", "aktuell"], "Stelle einen Bezug zu heute her."),
               (["ausgrenz", "hass", "rassismus", "antisemit", "mobbing", "hetze", "propaganda", "diskrimin", "menschenwurde", "beispiel"], "Nenne ein konkretes Beispiel, etwa Hass im Netz, Rassismus oder Antisemitismus.")],
              "Sehr gut. Wer weiß, wie Ausgrenzung früher anfing, erkennt Warnzeichen heute schneller. Das ist der Kern verantwortlicher Erinnerung.", need=2),
           "Weiterdenken Gegenwartsbezug", ["historisches_urteil"]))

m.section('glossar', 'Fachwörter', 'Fachwörter', gloss([
    ("Emslandlager", "15 Lager im Emsland und in der Grafschaft Bentheim zwischen 1933 und 1945: Konzentrationslager, Strafgefangenenlager und Kriegsgefangenenlager."),
    ("Gedenkstätte", "Ein Ort, an dem an Verbrechen und an ihre Opfer erinnert wird, oft am historischen Ort selbst. Gedenkstätten informieren und laden zum Nachdenken ein."),
    ("DIZ Emslandlager", "Dokumentations- und Informationszentrum Emslandlager in Papenburg. Es wurde von einem Verein aufgebaut, 1985 eröffnet und 1993 neu gestaltet."),
    ("Stolpersteine", "Kleine Gedenksteine mit Messingplatte, die der Künstler Gunter Demnig seit den 1990er-Jahren verlegt. Sie nennen Namen und Schicksal eines verfolgten Menschen."),
    ("Erinnerungskultur", "Die Art, wie eine Gesellschaft mit ihrer Vergangenheit umgeht, zum Beispiel durch Gedenktage, Denkmäler, Unterricht und Gedenkstätten."),
    ("Schuld und Verantwortung", "Schuld trägt, wer selbst Unrecht getan hat. Verantwortung tragen auch Spätere: für den Umgang mit der Geschichte und für die Gegenwart."),
    ("Zeitzeugin, Zeitzeuge", "Ein Mensch, der eine Zeit selbst erlebt hat und davon berichtet."),
]) + nachweise([
    "„Die Moorsoldaten“, Text Johann Esser und Wolfgang Langhoff, Musik Rudi Goguel, KZ Börgermoor 1933. Kurze Auszüge zur Quellenarbeit.",
    "Richard von Weizsäcker, Rede vor dem Deutschen Bundestag am 8. Mai 1985, Auszug.",
    "Emslandlager: 15 Lager von 1933 bis 1945, sechs Kriegsgefangenenlager ab 1939 (Bundeszentrale für politische Bildung, Gedenkstättenportal). Angaben zur Zahl der Häftlinge schwanken je nach Quelle zwischen etwa 180.000 und über 260.000 Menschen; bis zu 30.000 Tote, überwiegend sowjetische Kriegsgefangene (Gedenkstätte Esterwegen, Schätzung).",
    "Gedenkstätte Esterwegen: eröffnet am 31. Oktober 2011 (Presse- und Informationsamt der Bundesregierung). Nutzung des Geländes durch die Bundeswehr von 1963 bis 2001.",
    "DIZ Emslandlager, Papenburg: Aktionskomitee gegründet 1981, provisorische Eröffnung 1985, Neubau 1993 (Bundeszentrale für politische Bildung).",
    "Carl von Ossietzky: Häftling in Esterwegen 1934 bis 1936, Friedensnobelpreis für 1935 (verliehen 1936), gestorben am 4. Mai 1938.",
    "Weitere Daten: Frankfurter Auschwitz-Prozess 1963 bis 1965; Fernsehserie „Holocaust“ in der Bundesrepublik im Januar 1979; Gedenktag 27. Januar seit 1996; Denkmal für die ermordeten Juden Europas 2005.",
    "Karte: eigene schematische Darstellung.",
]))

m.lerncheck(["Ich kann Gedenkorte zu den Emslandlagern in meiner Region nennen.",
             "Ich kann verschiedene Formen der Erinnerung unterscheiden und erklären, wie sich die Erinnerung seit 1945 verändert hat.",
             "Ich kann den Unterschied zwischen Schuld und Verantwortung erklären."])

m.abschluss('<div class="akte"><span class="stamp">Zu prüfen</span><p>Jemand sagt: <em>„Das ist alles über 80 Jahre her. Es ist Zeit für einen Schlussstrich. Wir sollten nicht mehr daran erinnern.“</em></p></div>',
            'A1. Wie beurteilst du diese Forderung?',
            [("a", "Sie ist richtig. Nach so langer Zeit muss man nicht mehr erinnern."),
             ("b", "Sie überzeugt nicht. Wir tragen keine Schuld, aber Verantwortung: Die Opfer dürfen nicht vergessen werden, auch hier im Emsland. Erinnerung hilft, Ausgrenzung und Hass heute früh zu erkennen."),
             ("c", "Sie überzeugt nicht, denn alle Jugendlichen sind persönlich schuld an den Verbrechen.")],
            ["b"],
            {"a": "Denk an die Menschen in den Emslandlagern und an Weizsäckers Satz über die Gegenwart. Wähle noch einmal.",
             "b": "Gut begründet. Du unterscheidest Schuld und Verantwortung. Begründe das jetzt in A2.",
             "c": "Nein. Schuld ist persönlich. Aber es gibt eine Verantwortung. Wähle noch einmal."},
            'A2. Begründe dein Urteil in drei bis fünf Sätzen. Beziehe dich auf ein Beispiel aus der Region und erkläre, wie verantwortliches Erinnern aussehen kann.',
            'Ich halte die Forderung für falsch, weil ...',
            '„Ich halte die Forderung für ..., weil ...“ · „In unserer Region ...“ · „Verantwortlich erinnern heißt ...“ · „Deshalb ...“',
            kr([(["esterwegen", "papenburg", "emsland", "borgermoor", "rhede", "brual", "oberlangen", "diz", "moorsoldat", "region"], "Nenne ein Beispiel aus der Region, zum Beispiel die Gedenkstätte Esterwegen oder das DIZ in Papenburg."),
                (["verantwort", "schuld", "opfer", "namen", "nicht vergessen", "wurde", "respekt"], "Erkläre, was verantwortliches Erinnern bedeutet, etwa Verantwortung statt Schuld oder Opfer mit Namen zeigen."),
                (["heute", "gegenwart", "zukunft", "ausgrenz", "hass", "wieder", "rassismus", "antisemit", "demokratie"], "Stelle einen Bezug zu heute her.")],
               "Sehr gut begründet. Du verbindest Geschichte aus deiner Region mit einem klaren Verständnis von Verantwortung und mit der Gegenwart.", minc=80, worte=18),
            nachsatz='\n<div class="notice"><strong>Zum Schluss:</strong> Die Beschäftigung mit Verfolgung und Gewalt kann Gefühle auslösen, auch noch nach dem Unterricht. Wenn dich etwas beschäftigt, sprich mit deiner Lehrkraft, mit deiner Familie oder mit der Schulsozialarbeit. Ein Besuch in der Gedenkstätte Esterwegen oder im DIZ Emslandlager in Papenburg ist eine gute Möglichkeit, mehr über die Menschen zu erfahren.</div>')

m.build()
