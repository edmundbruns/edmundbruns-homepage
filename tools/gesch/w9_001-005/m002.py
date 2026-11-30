# -*- coding: utf-8 -*-
from common import *

m = Modul("002", "Wie veränderte der Krieg Front und Heimat?", "Front und Heimat",
          "Erster Weltkrieg und Weimarer Republik · Modul 002",
          "Der Erste Weltkrieg war anders als alle Kriege davor. An der Front gruben sich Millionen Soldaten in Gräben ein. Zu Hause hungerten die Menschen, Frauen übernahmen neue Arbeiten. In diesem Modul untersuchst du, wie der Krieg das Leben an der Front und in der Heimat veränderte.",
          "Weiter geht es mit Modul 003: Warum endete das Kaiserreich 1918?",
          bereich="Erster Weltkrieg und Weimarer Republik")

T = 'font-size="24" font-weight="800" fill="#1d1b22" text-anchor="middle"'
def g(id, name, inner):
    return f'<g id="{id}" class="hot" data-task="graben" tabindex="0" role="button" aria-label="{name}">{inner}</g>'

GRABEN_SVG = ('<div class="svgwrap"><svg class="pic" viewBox="0 0 600 320" role="img" aria-label="Schematischer Querschnitt durch eine Frontlinie im Stellungskrieg. Von links nach rechts: Artillerie hinter der Front, der eigene Schützengraben mit einem Unterstand tief in der Erde, Stacheldraht, das Niemandsland mit Granattrichtern, wieder Stacheldraht und der gegnerische Graben.">'
    '<rect width="600" height="320" fill="#e9ecef"/><rect y="122" width="600" height="198" fill="#9c8466"/>'
    + g("hArt", "Artillerie",
        '<rect x="8" y="58" width="118" height="70" fill="#e9ecef" opacity="0.01"/>'
        '<path d="M40 104 L104 70" stroke="#3d3a45" stroke-width="9" stroke-linecap="round"/><circle cx="46" cy="110" r="13" fill="#5d5868" stroke="#1d1b22" stroke-width="2"/>'
        '<rect x="22" y="104" width="44" height="12" fill="#3d3a45"/>'
        f'<text x="66" y="40" {T}>Artillerie</text>')
    + g("hGraben", "Schützengraben",
        '<path d="M138 122 L138 196 L204 196 L204 122 Z" fill="#4a3b2a"/>'
        '<path d="M130 122 q8 -10 16 0 q8 -10 16 0 M196 122 q8 -10 16 0" fill="#c9b48e" stroke="#6b5534" stroke-width="2"/>'
        '<rect x="150" y="160" width="40" height="8" fill="#7a6345"/>'
        '<text x="214" y="180" font-size="24" font-weight="800" fill="#fff">Schützengraben</text>')
    + g("hUnter", "Unterstand",
        '<path d="M150 196 L140 236" stroke="#4a3b2a" stroke-width="12"/><rect x="110" y="236" width="140" height="54" rx="4" fill="#4a3b2a"/>'
        '<text x="180" y="271" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">Unterstand</text>')
    + g("hDraht", "Stacheldraht",
        '<path d="M222 120 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16" fill="none" stroke="#2d2a33" stroke-width="2.5"/>'
        '<path d="M222 112 H310" stroke="#2d2a33" stroke-width="1.5"/>'
        '<path d="M266 48 V100" stroke="#2d2a33" stroke-width="1.5" stroke-dasharray="3 3"/>'f'<text x="266" y="40" {T}>Stacheldraht</text>')
    + g("hNiemand", "Niemandsland",
        '<rect x="318" y="104" width="148" height="30" fill="#9c8466" opacity="0.01"/>'
        '<ellipse cx="350" cy="126" rx="22" ry="8" fill="#6f5b40"/><ellipse cx="410" cy="128" rx="30" ry="10" fill="#6f5b40"/><ellipse cx="452" cy="125" rx="14" ry="6" fill="#6f5b40"/>'
        '<path d="M380 122 l4 -14 M386 122 l-3 -10" stroke="#3d3a45" stroke-width="3"/>'
        f'<text x="408" y="90" {T}>Niemandsland</text>')
    + g("hFeind", "Gegnerischer Graben",
        '<path d="M474 120 l7 -14 l7 14 l7 -14 l7 14 l7 -14 l7 14" fill="none" stroke="#2d2a33" stroke-width="2.5"/>'
        '<path d="M524 122 L524 196 L580 196 L580 122 Z" fill="#4a3b2a"/>'
        '<text x="530" y="226" text-anchor="middle" font-size="21" font-weight="800" fill="#1d1b22">Graben der</text>'
        '<text x="530" y="252" text-anchor="middle" font-size="21" font-weight="800" fill="#1d1b22">Gegenseite</text>')
    + '<text x="430" y="306" text-anchor="middle" font-size="17" fill="#f3efe7">Schematisch, nicht maßstabsgetreu</text>'
    '</svg></div>')

m.section("front", "Die Front", "Die Front: Leben im Schützengraben",
    '<p>Der deutsche Plan, Frankreich in wenigen Wochen zu besiegen, scheiterte im September 1914 an der Marne. Danach gruben sich die Armeen ein. Von der Nordsee bis zur Schweiz zog sich bald ein Netz aus Gräben, etwa 700 Kilometer lang. Man spricht vom <strong>Stellungskrieg</strong>. Die Soldaten lebten monatelang in Schlamm, Kälte und Lärm, zwischen Ratten und Läusen. Angriffe über das <strong>Niemandsland</strong> brachten oft nur wenige hundert Meter Geländegewinn und kosteten Tausende Leben.</p>'
    + GRABEN_SVG +
    m.hot("graben",
        [("hUnter", "Wo suchten die Soldaten Schutz vor dem Beschuss? Der Raum lag mehrere Meter tief in der Erde.",
          "Richtig, der Unterstand. Hier schliefen und warteten die Soldaten. Bei schwerem Beschuss konnten Unterstände aber auch verschüttet werden."),
         ("hNiemand", "Wo lag der gefährliche Streifen zwischen den beiden Frontlinien, voller Granattrichter?",
          "Genau, das Niemandsland. Wer es bei einem Angriff überqueren musste, war Maschinengewehren und Granaten schutzlos ausgesetzt."),
         ("hDraht", "Was sollte angreifende Soldaten vor dem Graben aufhalten?",
          "Richtig, der Stacheldraht. Angreifer blieben darin hängen und wurden zum leichten Ziel."),
         ("hArt", "Von wo aus wurden die Gräben der Gegner mit Granaten beschossen, oft tagelang?",
          "Genau, die Artillerie. Die meisten Soldaten im Ersten Weltkrieg starben oder wurden verwundet durch Granaten der Artillerie.")],
        [("hArt", "Artillerie"), ("hGraben", "Schützengraben"), ("hUnter", "Unterstand"), ("hDraht", "Stacheldraht"), ("hNiemand", "Niemandsland"), ("hFeind", "Gegnerischer Graben")],
        "Alle vier gefunden. Du kennst jetzt den Aufbau einer Frontlinie im Stellungskrieg.",
        "Querschnitt durch die Front", ["fachwissen", "zeit_raum"], tag="Bildarbeit", titel="Suchauftrag im Querschnitt")
    + m.luecke("verdun",
        ["Im Februar 1916 griff die deutsche Armee die französische Festungsstadt ",
         ("Verdun", ["Paris", "Tannenberg"]),
         " an. Bis Dezember 1916 starben dort auf beiden Seiten zusammen ",
         ("etwa 300.000", ["etwa 3.000", "etwa 3 Millionen"]),
         " Soldaten. Weil die Armeen Millionen Granaten verschossen, nennt man solche Schlachten ",
         ("Materialschlachten", ["Seeschlachten", "Reiterschlachten"]),
         ". Seit 1915 setzten beide Seiten auch ",
         ("Giftgas", ["Atombomben", "Raketen"]),
         " ein. Am Ende war die Front kaum verschoben."],
        "Alles richtig. Soldaten nannten Verdun eine „Blutpumpe“ oder „Knochenmühle“. Hinter den Zahlen stehen junge Männer, die oft kaum älter waren als Schülerinnen und Schüler der Oberstufe heute.",
        "Lies den Text über der Grafik noch einmal. Bei der Zahl hilft dir: Es waren mehrere hunderttausend Tote.",
        "Materialschlacht Verdun", ["fachwissen"], intro='<p><strong>Auftrag:</strong> Wähle in jeder Lücke das passende Wort.</p>'))

QUELLE1 = '''<div class="akte">
 <span class="stamp">Quelle 1</span>
 <p><strong>Feldpostbrief von Paul Diekmann an seine Frau Luise, 3. März 1916.</strong> Diekmann war Offizier in einem Infanterieregiment an der Westfront in Nordfrankreich. Er schrieb fast täglich nach Hause. Seine Enkel haben die Briefe im Lebendigen Museum Online (LeMO) des Deutschen Historischen Museums veröffentlicht. Auszug:</p>
 <blockquote class="q">
  <p>„Bei solchen Sprengungen entstehen Erdtrichter, in denen unser ganzes Haus bequem verschwinden könnte. Solche Trichter werden dann vom Gegner sofort besetzt, und es kostet meistens viel Blut, ihn wieder zu vertreiben. Versucht wirds aber stets, u. sehr häufig endet die Sache so, daß den einen Rand des Trichters die Engländer besetzt halten und den andern wir. Das gibt natürlich schlechte Nachbarschaft.“</p>
 </blockquote>
 <p class="hint">Wörtlich zitiert. Gemeint sind Sprengungen unter der Erde: Beide Seiten gruben Stollen unter die gegnerischen Gräben und sprengten sie in die Luft. „u.“ ist die Abkürzung für „und“.</p>
</div>'''

m.section("quelle", "Quelle: Feldpost", "Quelle 1: Ein Brief von der Front",
    '<p>Zwischen Front und Heimat wurden während des Krieges viele Milliarden Briefe und Karten verschickt. Diese <strong>Feldpost</strong> war oft die einzige Verbindung zwischen Soldaten und ihren Familien.</p>'
    + QUELLE1
    + '<div class="notice" data-lw="sicher"><strong>Hilfe zur Quellenarbeit:</strong> Wer? Paul Diekmann, Offizier. · Wann? März 1916. · Für wen? Für seine Frau zu Hause. · Was? Er beschreibt die Kämpfe um einen Sprengtrichter.</div>'
    + m.multi("s1", "Q1. Was erfährst du aus diesem Brief? Wähle alle zutreffenden Aussagen aus.",
        [("trichter", "Durch Sprengungen entstanden riesige Trichter in der Erde."),
         ("blut", "Die Kämpfe um solche Trichter kosteten meist viele Menschenleben."),
         ("nah", "Die Gegner lagen manchmal nur wenige Meter voneinander entfernt."),
         ("zahl", "Wie viele Soldaten genau bei diesen Kämpfen starben."),
         ("frau", "Was seine Frau über den Krieg dachte.")],
        ["trichter", "blut", "nah"],
        "Richtig. Diekmann beschreibt die Trichter, die blutigen Kämpfe und dass Deutsche und Briten am Rand desselben Trichters lagen.",
        {"zahl": "Genaue Zahlen nennt der Brief nicht. Er spricht nur von „viel Blut“.",
         "frau": "Darüber sagt der Brief nichts. Dafür bräuchten wir ihre Antwortbriefe."},
        "Aussagen des Feldpostbriefs", ["quellenarbeit"], tipp="Prüfe jede Aussage am Text.", tag="Quellenarbeit")
    + m.mc("s2", "Q2. Diekmann nennt das Leben am Trichterrand „schlechte Nachbarschaft“. Warum schreibt er wohl so harmlos über das Grauen?",
        [("a", "Weil es an der Front gar nicht so schlimm war."),
         ("b", "Weil er seine Frau vielleicht nicht beunruhigen wollte und weil Briefe von der Militärzensur gelesen werden konnten."),
         ("c", "Weil er den Brief erst nach dem Krieg geschrieben hat.")],
        "b",
        {"a": "Der Brief selbst spricht von „viel Blut“. Das Leben an der Front war für die meisten Soldaten schrecklich.",
         "b": "Gut überlegt. Feldpost ist eine wertvolle Quelle, aber sie zeigt nicht alles. Viele Soldaten verschwiegen das Schlimmste, und die Zensur strich manche Stellen. Deshalb vergleichen wir Briefe mit anderen Quellen.",
         "c": "Nein, der Brief ist auf den 3. März 1916 datiert. Er ist mitten im Krieg entstanden."},
        "Feldpost einordnen", ["quellenarbeit", "perspektivitaet"], tag="Quellenkritik"))

m.section("heimat", "Die Heimatfront", "Die Heimat im Krieg",
    '<p>Der Krieg dauerte viel länger, als alle erwartet hatten. Er wurde zu einem Krieg der ganzen Gesellschaft. Weil Millionen Männer an der Front waren, arbeiteten <strong>Frauen</strong> in Munitionsfabriken, bei der Straßenbahn oder auf den Höfen. Kinder sammelten in der Schule Metall, Knochen und Altpapier für die Kriegswirtschaft. Die Regierung nannte das alles die <strong>Heimatfront</strong>.</p>'
    '<p>Großbritannien blockierte mit seiner Flotte die Häfen. Deutschland konnte kaum noch Lebensmittel und Dünger einführen. 1915 wurden Lebensmittel <strong>rationiert</strong>: Brot gab es nur noch auf Lebensmittelkarte. Im Winter 1916/17 fiel die Kartoffelernte nur halb so groß aus wie üblich. Statt Kartoffeln gab es Steckrüben, morgens, mittags und abends. Vor dem Krieg aß ein Erwachsener im Durchschnitt rund 3.000 Kalorien am Tag. 1917 waren es oft weniger als 1.000.</p>'
    + m.order("kette",
        ["Großbritannien blockiert die deutschen Häfen mit seiner Flotte (Seeblockade).",
         "Es kommen kaum noch Lebensmittel und Dünger ins Land.",
         "Lebensmittel werden rationiert und gibt es nur noch auf Lebensmittelkarte.",
         "Nach der schlechten Kartoffelernte 1916 müssen die Menschen im „Steckrübenwinter“ von Rüben leben.",
         "Viele Menschen sind unterernährt und werden krank. Es kommt zu Hungerprotesten und Streiks."],
        "Richtig. Das ist eine Ursache-Folge-Kette. Schätzungen gehen davon aus, dass in Deutschland während des Krieges mehrere hunderttausend Menschen an den Folgen von Hunger und Unterernährung starben, nach manchen Angaben bis zu 700.000.",
        "Frage bei jedem Schritt: Was muss vorher passiert sein, damit es dazu kommt?",
        "Ursache-Folge-Kette Hunger", ["ursachen_folgen"], tag="Ursache-Folge-Kette",
        intro='<p><strong>Auftrag:</strong> Bringe die Kette in die richtige Reihenfolge. Oben steht die erste Ursache, unten die letzte Folge.</p>')
    + '<div class="akte"><span class="stamp">Quelle 2</span><p><strong>Alfred Grotjahn, Arzt in Berlin, Tagebuch, 20. Februar 1917:</strong></p>'
      '<blockquote class="q"><p>„Die Allgemeinsterblichkeit steigt jetzt stark. […] Langsam aber sicher gleiten wir in eine zur Zeit allerdings noch wohlorganisierte Hungersnot hinein“</p></blockquote>'
      '<p class="hint">Wörtlich zitiert nach dem Lebendigen Museum Online (LeMO). „Allgemeinsterblichkeit“ meint, wie viele Menschen insgesamt sterben.</p></div>'
    + m.mc("s3", "Q3. Was meint Grotjahn mit einer „wohlorganisierten Hungersnot“?",
        [("a", "Es gibt genug zu essen, nur die Verteilung ist schlecht organisiert."),
         ("b", "Die Behörden verteilen die Lebensmittel genau nach Plan mit Karten. Trotzdem reicht es nicht, und die Menschen hungern."),
         ("c", "Die Regierung hat die Hungersnot absichtlich herbeigeführt.")],
        "b",
        {"a": "Nein. Grotjahn beschreibt keinen Überfluss, sondern eine Hungersnot.",
         "b": "Genau. Er drückt sich bitter aus: Alles ist ordentlich organisiert, und trotzdem hungern die Menschen. Als Arzt sieht er die Folgen an den steigenden Todeszahlen.",
         "c": "Das sagt Grotjahn nicht. Die Hungersnot hatte Ursachen wie die Seeblockade und die schlechte Ernte."},
        "Tagebuch eines Arztes", ["quellenarbeit", "fachwissen"], tag="Quellenarbeit"))

m.section("vergleich", "Front und Heimat", "Front, Heimat oder beides?",
    '<p>Front und Heimat waren eng verbunden. Die Heimat lieferte Soldaten, Waffen und Nahrung. Die Front schickte Feldpost, Verwundete und Todesnachrichten. Fast jede Familie bangte um einen Vater, Sohn oder Bruder.</p>'
    + m.zuord("ort",
        [("front", "Vor allem an der Front"), ("heimat", "Vor allem in der Heimat"), ("beides", "Front und Heimat")],
        [("Leben im Schützengraben zwischen Schlamm und Ratten", "front"),
         ("Angriffe mit Giftgas", "front"),
         ("Schlangestehen für Brot mit der Lebensmittelkarte", "heimat"),
         ("Frauen arbeiten in Munitionsfabriken", "heimat"),
         ("Hunger und Mangel an warmer Kleidung", "beides"),
         ("Warten auf Feldpost und Angst um geliebte Menschen", "beides")],
        "Richtig. Der Krieg veränderte beide Lebenswelten, und beide hingen voneinander ab. Auch die Soldaten litten unter Mangel, und auch in der Heimat starben Menschen an den Folgen des Krieges.",
        "Frage bei jeder Karte: Betraf das nur die Soldaten, nur die Menschen zu Hause oder beide?",
        "Front und Heimat vergleichen", ["fachwissen", "zeit_raum"], tag="Vergleich",
        hilfe="Gräben und Gas gab es nur an der Front. Lebensmittelkarten und Fabrikarbeit der Frauen gehören zur Heimat. Hunger und Sorge um andere Menschen gab es an beiden Orten.",
        intro='<p><strong>Auftrag:</strong> Ordne die Karten zu.</p>')
    + m.mc("sicht", "P1. Im Jahr 1917 lebten in derselben Stadt eine Arbeiterin, deren Mann an der Front war, und ein Fabrikbesitzer, der Granaten für das Heer herstellte. Wie erlebten die beiden den Krieg wahrscheinlich?",
        [("a", "Beide gleich, denn alle Deutschen litten gleich stark unter dem Krieg."),
         ("b", "Sehr unterschiedlich: Die Arbeiterin litt unter Hunger, schwerer Arbeit und Angst um ihren Mann. Der Fabrikbesitzer konnte am Krieg gut verdienen und sich auf dem Schwarzmarkt mehr Essen leisten."),
         ("c", "Der Fabrikbesitzer litt mehr, weil er mehr Verantwortung hatte.")],
        "b",
        {"a": "Nicht ganz. Der Krieg traf die Menschen sehr ungleich. Wer Geld hatte, konnte auf dem Schwarzmarkt teure Lebensmittel kaufen.",
         "b": "Richtig. Die Menschen nannten solche Leute „Kriegsgewinnler“. Die Ungleichheit machte viele wütend. Das spielte am Ende des Krieges eine große Rolle, wie du im nächsten Modul siehst.",
         "c": "Das ist unwahrscheinlich. Unternehmen, die für das Heer produzierten, verdienten oft gut. Arbeiterfamilien litten dagegen besonders unter dem Hunger."},
        "Unterschiedliche Erfahrungen", ["perspektivitaet"], tag="Perspektivwechsel")
    + m.text("heute", "Weiterdenken: Warum bezeichnen Historikerinnen und Historiker den Ersten Weltkrieg als ersten „totalen Krieg“ oder „industriellen Krieg“? Erkläre mit Beispielen von der Front und aus der Heimat.",
        "Man spricht von einem totalen Krieg, weil ...",
        dict(min=70, worte=15, need=2, saetze=2, gruppen=[
            dict(w=["granat", "material", "fabrik", "industr", "maschinengewehr", "gas", "artillerie", "waffe", "munition"], miss="Nenne ein Beispiel für die Rolle von Industrie und Technik."),
            dict(w=["heimat", "frau", "hunger", "zivil", "kinder", "gesellschaft", "alle", "lebensmittel"], miss="Erkläre auch, dass der Krieg die Menschen in der Heimat einbezog.")],
            ok="Sehr gut. Du erkennst: Der Krieg wurde mit der ganzen Industrie und der ganzen Gesellschaft geführt. Front und Heimat waren nicht mehr zu trennen."),
        "Weiterdenken totaler Krieg", ["ursachen_folgen"], tag="Weiterdenken"))

mission = f'''<section class="card" id="mission">
<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 002</span>
 <p><strong>Ausgangspunkt:</strong> Jemand sagt: <em>„Krieg ist das, was die Soldaten an der Front erleben. Zu Hause lief das Leben 1914 bis 1918 im Grunde weiter wie vorher.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche das Leben an der Front und in der Heimat. Arbeite mit einem Feldpostbrief und einem Tagebuch. Am Ende beurteilst du die Aussage.</p>
</div>
<p><strong>Zum Einstieg:</strong> Stell dir eine Familie im Emsland im Jahr 1916 vor. Der älteste Sohn liegt in einem Graben in Frankreich. Die Mutter führt den Hof jetzt allein, die jüngeren Kinder helfen bei der Ernte. Jeden Tag wartet die Familie auf den Briefträger. Ein Brief bedeutet: Er lebt. Kein Brief bedeutet Angst.</p>
{chronos("In diesem Modul geht es um Leid und Tod. Nimm dir Zeit für die Quellen. Es sind die Worte echter Menschen, die diese Zeit erlebt haben.")}
<p><strong>Leitfrage:</strong> Wie veränderte der Krieg Front und Heimat?</p>
</section>'''

diag = diag_section(m, [
    ("d1", "Vermutung", "D1. Was bedeutet „Stellungskrieg“?",
     [("a", "Die Armeen bewegen sich schnell über weite Strecken."), ("b", "Die Armeen liegen sich lange in festen Gräben gegenüber und kommen kaum voran."), ("c", "Der Krieg wird nur auf dem Meer geführt.")], "b"),
    ("d2", "Richtig oder falsch", "D2. Während des Ersten Weltkriegs arbeiteten in Deutschland viele Frauen in Fabriken, auch in der Rüstungsindustrie.",
     [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "r"),
    ("d3", "Vermutung", "D3. Was war der „Steckrübenwinter“?",
     [("a", "Ein besonders kalter Winter, in dem nur Steckrüben wuchsen"), ("b", "Der Hungerwinter 1916/17, in dem Steckrüben die fehlenden Kartoffeln ersetzen mussten"), ("c", "Ein Fest, bei dem man Rüben schnitzt")], "b")],
    dict(alle="Drei von drei. Du hast gutes Vorwissen. Der Lernweg Weiterdenken bietet dir eine zusätzliche Aufgabe.",
         fast="Zwei von drei. Eine gute Grundlage. Im Modul vertiefst du dein Wissen.",
         wenig="Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir zusätzliche Hilfen."))

gloss = glossar_section([
    ("Stellungskrieg", "Kriegsführung, bei der sich die Armeen in festen Gräben gegenüberliegen und die Front sich kaum bewegt."),
    ("Schützengraben", "Ein in die Erde gegrabener Graben, in dem Soldaten Schutz vor Beschuss suchten."),
    ("Niemandsland", "Der Streifen zwischen den Gräben der Gegner, den keine Seite beherrschte."),
    ("Materialschlacht", "Eine Schlacht, in der riesige Mengen an Granaten und Waffen eingesetzt werden, um den Gegner zu zermürben, zum Beispiel Verdun 1916."),
    ("Giftgas", "Chemische Kampfstoffe wie Chlorgas. Am 22. April 1915 setzte die deutsche Armee bei Ypern erstmals in großem Umfang Chlorgas ein. Später nutzten alle Seiten Gas."),
    ("Feldpost", "Briefe und Pakete zwischen Soldaten an der Front und ihren Angehörigen in der Heimat."),
    ("Zensur", "Staatliche Kontrolle von Briefen, Zeitungen und Büchern. Unerwünschte Inhalte werden gestrichen oder verboten."),
    ("Heimatfront", "Begriff für die Bevölkerung im eigenen Land, die mit Arbeit, Verzicht und Geld den Krieg unterstützen sollte."),
    ("Seeblockade", "Eine Flotte sperrt die Häfen eines Landes, damit keine Waren mehr hinein oder hinaus gelangen."),
    ("Rationierung", "Knappe Waren werden in festen, kleinen Mengen zugeteilt, zum Beispiel mit Lebensmittelkarten."),
    ("Kriegsgewinnler", "Abwertende Bezeichnung für Menschen, die am Krieg viel Geld verdienten, während andere Not litten.")],
    ["Paul Diekmann, Feldpostbrief an seine Frau Luise, 3. März 1916, veröffentlicht von seinen Enkeln in: LeMO Zeitzeugen, Deutsches Historisches Museum (Paul Diekmann, Feldpostbriefe aus dem Ersten Weltkrieg, Teil II).",
     "Alfred Grotjahn, Tagebuch, 20. Februar 1917, zitiert nach: LeMO, Deutsches Historisches Museum, Kapitel „Der Kohlrübenwinter 1916/17“ (dort als „Grotejahn“ geschrieben). Dort auch: Kartoffelernte 1916 etwa die Hälfte des Durchschnitts, Kalorien rund 3.000 (1913) und meist unter 1.000 (1917), bis zu etwa 700.000 Hungertote (Schätzung).",
     "Verdun 1916: Schätzungen gehen von insgesamt etwa 300.000 Toten auf deutscher und französischer Seite aus, dazu mehrere hunderttausend Verwundete.",
     "Westfront: Gräben von der Nordseeküste bis zur Schweizer Grenze, etwa 700 Kilometer.",
     "Der Querschnitt durch die Front ist eine eigene schematische Zeichnung. Die Szene im Auftrag und der Fall der Arbeiterin und des Fabrikbesitzers sind erdachte Beispiele (Darstellung)."])

lc = lerncheck_section(["Ich kann beschreiben, wie Soldaten im Stellungskrieg lebten und kämpften.",
                        "Ich kann erklären, wie der Krieg das Leben in der Heimat veränderte, zum Beispiel durch Hunger und Frauenarbeit.",
                        "Ich kann einen Feldpostbrief als Quelle auswerten und seine Grenzen benennen."])

absch = abschluss_section(m, "Abschlussmission: Dein Urteil",
    '<p>Die Aussage lautete: <em>„Krieg ist das, was die Soldaten an der Front erleben. Zu Hause lief das Leben 1914 bis 1918 im Grunde weiter wie vorher.“</em></p>',
    "Wie beurteilst du diese Aussage?",
    [("a", "Sie stimmt. Gekämpft und gestorben wurde nur an der Front."),
     ("b", "Sie stimmt nicht. Der Krieg veränderte auch die Heimat tief: Hunger, Frauenarbeit, Angst um Angehörige und Tote durch Unterernährung. Front und Heimat hingen eng zusammen."),
     ("c", "Sie stimmt nur umgekehrt: In der Heimat war es schlimmer als an der Front.")],
    ["b"],
    {"a": "Denk an den Steckrübenwinter und an die Frauen in den Fabriken. Wähle noch einmal.",
     "b": "Gut entschieden. Der Krieg erfasste die ganze Gesellschaft. Begründe das jetzt in A2.",
     "c": "Ein solcher Vergleich ist schwierig und wird keiner Gruppe gerecht. Die Soldaten erlebten das Töten und Sterben an der Front unmittelbar. Wähle noch einmal."},
    "Erkläre in drei bis fünf Sätzen, wie der Krieg Front und Heimat veränderte. Nenne je ein Beispiel für die Front und für die Heimat.",
    "An der Front ... In der Heimat ..., deshalb ...",
    "„An der Front erlebten die Soldaten ...“ · „In der Heimat veränderte sich ..., weil ...“ · „Deshalb stimmt die Aussage nicht, denn ...“",
    dict(min=90, worte=20, need=2, saetze=3, gruppen=[
        dict(w=["graben", "stellungskrieg", "front", "granat", "gas", "verdun", "artillerie", "niemandsland", "materialschlacht"], miss="Nenne ein Beispiel für die Front."),
        dict(w=["hunger", "steckrub", "lebensmittel", "frau", "fabrik", "heimat", "rationier", "blockade", "karte"], miss="Nenne ein Beispiel für die Heimat.")],
        ok="Sehr gut. Du zeigst mit Beispielen, dass der Krieg Front und Heimat veränderte. Das ist ein begründetes Urteil."))

build(m, "Untersuchung starten",
      ["Du lernst den Aufbau einer Front im Stellungskrieg kennen.",
       "Du erfährst, was eine Materialschlacht wie Verdun bedeutete.",
       "Du wertest einen Feldpostbrief und ein Tagebuch als Quellen aus.",
       "Du erklärst die Hungerkrise in der Heimat als Ursache-Folge-Kette.",
       "Du vergleichst, wie unterschiedlich Menschen den Krieg erlebten."],
      mission, diag, gloss, lc, absch,
      "Alles bereit. Es geht weiter mit dem Auftrag.")
