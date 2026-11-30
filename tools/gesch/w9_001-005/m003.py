# -*- coding: utf-8 -*-
from common import *

m = Modul("003", "Warum endete das Kaiserreich 1918?", "Revolution 1918",
          "Erster Weltkrieg und Weimarer Republik · Modul 003",
          "Im Herbst 1918 brach das Deutsche Kaiserreich innerhalb weniger Wochen zusammen. Matrosen meuterten, Arbeiter und Soldaten bildeten Räte, der Kaiser floh. In diesem Modul findest du heraus, warum ein Staat, der fast 50 Jahre bestanden hatte, so schnell endete.",
          "Weiter geht es mit Modul 004: Welche Chancen bot die Weimarer Demokratie?",
          bereich="Erster Weltkrieg und Weimarer Republik")

def P(lon, lat):
    return (round(60 + (lon - 5) * 40), round((55.5 - lat) * 60))

ORTE = [  # id, name, lon, lat, label, dx, dy, anchor
    ("oWHV", "Wilhelmshaven", 8.13, 53.52, "Wilhelmshaven", -12, -12, "end"),
    ("oKiel", "Kiel", 10.13, 54.32, "Kiel", 14, 6, "start"),
    ("oBer", "Berlin", 13.40, 52.52, "Berlin", 14, 7, "start"),
    ("oMuc", "München", 11.58, 48.14, "München", 14, 7, "start"),
    ("oSpa", "Spa in Belgien", 5.86, 50.49, "Spa (Belgien)", 12, 22, "start"),
    ("oNL", "Amerongen in den Niederlanden", 5.46, 52.00, "Amerongen (NL)", 12, 22, "start"),
]
def karte():
    parts = ['<rect width="520" height="500" fill="#f2f0ea"/>',
             '<path d="M0 0 H204 L206 80 L190 110 L150 118 L100 128 L60 140 L0 150 Z" fill="#cfe0ec"/>',
             '<path d="M284 0 H520 V40 L470 50 L420 60 L360 75 L300 78 L282 60 Z" fill="#cfe0ec"/>',
             '<text x="70" y="60" font-size="19" fill="#4a6a82" font-style="italic">Nordsee</text>',
             '<text x="400" y="30" font-size="19" fill="#4a6a82" font-style="italic">Ostsee</text>']
    rx, ry = P(7.27, 53.06)
    parts.append(f'<circle cx="{rx}" cy="{ry}" r="5" fill="#8f5a12"/><text x="{rx+9}" y="{ry+20}" font-size="17" fill="#8f5a12">Rhede</text>')
    for oid, name, lon, lat, lab, dx, dy, anc in ORTE:
        x, y = P(lon, lat)
        parts.append(f'<g id="{oid}" class="hot" data-task="karte" tabindex="0" role="button" aria-label="{esc(name)}">'
                     f'<circle cx="{x}" cy="{y}" r="11" fill="#4a4458" stroke="#fff" stroke-width="3"/>'
                     f'<text x="{x+dx}" y="{y+dy}" text-anchor="{anc}" font-size="22" font-weight="800" fill="#1d1b22">{esc(lab)}</text></g>')
    parts.append('<text x="508" y="490" text-anchor="end" font-size="16" fill="#4a4458">Schematisch, ohne Grenzen</text>')
    return ('<div class="svgwrap"><svg class="pic" style="max-width:560px;margin:auto" viewBox="0 0 520 500" role="img" aria-label="Schematische Karte mit Orten der Revolution 1918: Wilhelmshaven und Kiel an der Küste, Berlin, München, Spa in Belgien und Amerongen in den Niederlanden. Zur Orientierung ist Rhede eingezeichnet.">'
            + ''.join(parts) + '</svg></div>')

m.section("niederlage", "Die Niederlage", "Sommer 1918: Der Krieg ist verloren",
    '<p>Im Frühjahr 1918 griff das deutsche Heer im Westen noch einmal mit aller Kraft an. Die Angriffe scheiterten. Seit die <strong>USA</strong> 1917 in den Krieg eingetreten waren, kamen immer mehr frische amerikanische Soldaten an die Front. Die deutschen Truppen waren erschöpft. Im August 1918 begannen die Gegner eine große Gegenoffensive.</p>'
    '<p>Am 29. September 1918 erklärte die <strong>Oberste Heeresleitung</strong> (OHL), die militärische Führung unter Paul von Hindenburg und Erich Ludendorff, dem Kaiser: Der Krieg ist nicht mehr zu gewinnen. Sie verlangte, sofort um einen Waffenstillstand zu bitten. Gleichzeitig sollte eine neue Regierung gebildet werden, die sich auf die Parteien im Reichstag stützt.</p>'
    + m.mc("ohl", "N1. Warum wollte die Oberste Heeresleitung, dass Politiker aus dem Reichstag die neue Regierung bilden und den Waffenstillstand erbitten?",
        [("a", "Weil die Generäle plötzlich überzeugte Demokraten geworden waren."),
         ("b", "Weil die Militärführung die Verantwortung für die Niederlage nicht selbst tragen wollte. Sie sollte bei den Politikern liegen."),
         ("c", "Weil der Reichstag den Krieg gewonnen hatte.")],
        "b",
        {"a": "Das trifft nicht zu. Hindenburg und Ludendorff lehnten die Demokratie ab.",
         "b": "Richtig. So sah es nach außen aus, als hätten die Politiker den Krieg verloren. Diese Verschiebung der Verantwortung wurde später sehr gefährlich, wie du in Modul 005 siehst.",
         "c": "Nein. Der Krieg war verloren. Gerade das wollte die Militärführung nicht selbst eingestehen."},
        "Rolle der Obersten Heeresleitung", ["ursachen_folgen", "historisches_urteil"], tag="Auswahl mit Erklärung")
    + m.zuord("gruende",
        [("mil", "Militärische Lage"), ("not", "Not und Kriegsmüdigkeit"), ("pol", "Politische Forderungen")],
        [("Das Heer hat kaum noch Reserven, die USA schicken frische Truppen.", "mil"),
         ("Die Oberste Heeresleitung selbst hält den Krieg für verloren.", "mil"),
         ("Nach Jahren des Hungers wollen viele Menschen nur noch Frieden und Brot.", "not"),
         ("Matrosen wollen nicht in eine aussichtslose letzte Schlacht fahren.", "not"),
         ("Viele fordern, dass der Kaiser abdankt, weil er einem Frieden im Weg steht.", "pol"),
         ("Arbeiter und Soldaten fordern Mitbestimmung und ein Ende des Obrigkeitsstaates.", "pol")],
        "Alles richtig. Das Ende des Kaiserreichs hatte mehrere Ursachen, die zusammenwirkten: die militärische Niederlage, die Not der Menschen und der Wunsch nach politischer Veränderung.",
        "Frage bei jeder Karte: Geht es um das Heer, um die Not der Menschen oder um politische Ziele?",
        "Ursachen des Zusammenbruchs", ["ursachen_folgen", "fachwissen"], tag="Zuordnen",
        hilfe="Heer, Reserven und OHL: militärische Lage. Hunger und Angst vor dem Tod: Not und Kriegsmüdigkeit. Abdankung und Mitbestimmung: politische Forderungen.",
        intro='<p><strong>Auftrag:</strong> Ordne die Ursachen den drei Bereichen zu.</p>'))

m.section("revolution", "Die Revolution", "Von der Küste nach Berlin: die Revolution",
    '<p>Ende Oktober 1918 wollte die Seekriegsleitung die Hochseeflotte gegen die britische Flotte auslaufen lassen, obwohl schon über einen Waffenstillstand verhandelt wurde. Auf Schiffen vor <strong>Wilhelmshaven</strong> verweigerten Matrosen den Befehl. Etwa 1.000 von ihnen wurden verhaftet. In <strong>Kiel</strong> demonstrierten Matrosen und Arbeiter für ihre Freilassung. Am 3. November schoss eine Militärstreife in die Menge, sieben Menschen starben. Danach breitete sich der Aufstand in wenigen Tagen über ganz Deutschland aus. Überall bildeten sich <strong>Arbeiter- und Soldatenräte</strong>.</p>'
    + karte() +
    m.hot("karte",
        [("oWHV", "Suche den Hafen in Niedersachsen, vor dem Matrosen Ende Oktober 1918 den Befehl zum Auslaufen verweigerten.",
          "Richtig, Wilhelmshaven. Die Stadt liegt nicht weit von Rhede entfernt. Auch dort übernahm Anfang November ein Soldatenrat die Macht."),
         ("oKiel", "Suche die Stadt, in der am 3. November 1918 Demonstranten erschossen wurden und danach Matrosen die Stadt übernahmen.",
          "Genau, Kiel. Von hier aus fuhren Matrosen in andere Städte und trugen die Revolution weiter."),
         ("oMuc", "Suche die Stadt, in der am 7. und 8. November 1918 der bayerische König gestürzt und ein „Freistaat“ ausgerufen wurde.",
          "Richtig, München. Bayern wurde schon vor Berlin zur Republik."),
         ("oSpa", "Suche den Ort, an dem sich der Kaiser im November 1918 im Hauptquartier des Heeres aufhielt.",
          "Genau, Spa in Belgien. Hier erfuhr Wilhelm II., dass das Heer nicht mehr hinter ihm stand."),
         ("oNL", "Suche den Ort, an den der Kaiser am 10. November 1918 ins Exil floh.",
          "Richtig, Amerongen in den Niederlanden. Später lebte Wilhelm II. bis zu seinem Tod 1941 in Doorn, ebenfalls in den Niederlanden.")],
        [(o[0], o[1]) for o in ORTE],
        "Alle Orte gefunden. Die Revolution begann an der Küste und erreichte in wenigen Tagen ganz Deutschland.",
        "Orte der Revolution", ["zeit_raum"], titel="Suchauftrag auf der Karte")
    + m.order("ablauf",
        ["Die deutschen Großangriffe im Westen scheitern, immer mehr US-Soldaten kommen an die Front.",
         "Die Oberste Heeresleitung erklärt den Krieg für verloren und verlangt Waffenstillstandsverhandlungen.",
         "Prinz Max von Baden wird Reichskanzler. Die Regierung stützt sich jetzt auf die Mehrheit im Reichstag.",
         "Matrosen vor Wilhelmshaven verweigern den Befehl zum Auslaufen der Flotte.",
         "In Kiel schießen Soldaten auf Demonstranten. Danach übernimmt ein Arbeiter- und Soldatenrat die Stadt.",
         "In vielen Städten bilden sich Räte. In München wird der König gestürzt.",
         "Die Abdankung des Kaisers wird verkündet, Philipp Scheidemann ruft die Republik aus.",
         "Der Kaiser flieht in die Niederlande, Deutschland unterzeichnet den Waffenstillstand."],
        "Richtig geordnet. Die Daten: Frühjahr und Sommer 1918, 29. September, 3. Oktober, Ende Oktober, 3. und 4. November, 7. und 8. November, 9. November, 10. und 11. November 1918. Den Waffenstillstand unterschrieb mit Matthias Erzberger ein Politiker, kein General.",
        "Beginne mit der Lage an der Front. Dann folgen die Entscheidungen in Berlin, dann die Revolution von der Küste aus, am Ende der 9. und 11. November.",
        "Ablauf Herbst 1918", ["zeit_raum", "ursachen_folgen"], tag="Zeitleiste",
        intro='<p><strong>Auftrag:</strong> Bringe die Ereignisse vom Frühjahr bis November 1918 in die richtige Reihenfolge.</p>'))

QUELLE = '''<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Philipp Scheidemann (SPD), Rede aus einem Fenster des Reichstagsgebäudes in Berlin, 9. November 1918, am frühen Nachmittag.</strong> Vor dem Gebäude standen tausende Menschen. Es gab keine Tonaufnahme. Der Journalist Ernst Friedegg schrieb die Rede mit. Seine Mitschrift wurde 1919 im „Deutschen Revolutions-Almanach“ gedruckt. Auszug:</p>
 <blockquote class="q">
  <p>„Das deutsche Volk hat auf der ganzen Linie gesiegt. Das alte Morsche ist zusammengebrochen; der Militarismus ist erledigt! Die Hohenzollern haben abgedankt! Es lebe die deutsche Republik! Der Abgeordnete Ebert ist zum Reichskanzler ausgerufen worden. […] Ruhe, Ordnung und Sicherheit, das ist das, was wir jetzt brauchen!“</p>
 </blockquote>
 <p class="hint">Wörtlich zitiert. „Die Hohenzollern“ ist die Familie des Kaisers. „Morsch“ bedeutet „verfault“, wie altes Holz. Mit „gesiegt“ meint Scheidemann nicht den Krieg, sondern das Volk, das sich gegen den alten Staat durchgesetzt hat.</p>
</div>'''

m.section("quelle", "Die Quelle", "Die Quelle: „Es lebe die deutsche Republik!“",
    QUELLE
    + '<div class="notice" data-lw="sicher"><strong>Hilfe zur Quellenarbeit:</strong> Wer? Philipp Scheidemann, SPD-Politiker. · Wann? 9. November 1918. · Für wen? Für die Menschenmenge vor dem Reichstag. · Warum? Er will die Republik ausrufen und die Menschen beruhigen.</div>'
    + m.multi("s1", "Q1. Was sagt Scheidemann in diesem Auszug? Wähle alle zutreffenden Aussagen aus.",
        [("alt", "Die alte Ordnung des Kaiserreichs ist zusammengebrochen."),
         ("rep", "Deutschland soll eine Republik sein."),
         ("ruhe", "Jetzt sind Ruhe, Ordnung und Sicherheit am wichtigsten."),
         ("krieg", "Deutschland hat den Krieg militärisch gewonnen."),
         ("raete", "Alle Macht soll künftig bei den Arbeiter- und Soldatenräten liegen.")],
        ["alt", "rep", "ruhe"],
        "Richtig. Scheidemann verkündet das Ende der Monarchie, ruft die Republik aus und fordert Ruhe und Ordnung.",
        {"krieg": "Vorsicht, eine Falle. „Gesiegt“ meint hier das Volk gegen den alten Staat. Der Krieg war verloren.",
         "raete": "Das fordert Scheidemann nicht. Er nennt Ebert als Reichskanzler. Eine Herrschaft der Räte wollte der Spartakusbund."},
        "Aussagen der Rede", ["quellenarbeit"], tipp="Lies genau, was im Auszug steht.", tag="Quellenarbeit")
    + m.mc("s2", "Q2. Von dieser Rede gibt es mehrere Fassungen. Scheidemann selbst gab sie Jahre später in seinen Erinnerungen in etwas anderem Wortlaut wieder. Wie gehst du damit um?",
        [("a", "Die Fassung aus den Erinnerungen ist am besten, denn Scheidemann wusste am genauesten, was er gesagt hat."),
         ("b", "Die Mitschrift aus dem Jahr 1918 ist näher am Ereignis. Spätere Erinnerungen können sich verändern oder etwas verschönern. Am besten vergleicht man mehrere Fassungen."),
         ("c", "Wenn es mehrere Fassungen gibt, ist die Rede wertlos und man kann nichts über sie sagen.")],
        "b",
        {"a": "Nicht unbedingt. Erinnerungen, die Jahre später aufgeschrieben werden, können ungenau sein. Manchmal will der Verfasser sich auch gut darstellen.",
         "b": "Genau. Die zeitnahe Mitschrift ist meist zuverlässiger, aber auch ein Journalist kann sich verhören. Wichtig ist: Der Kern stimmt überein. Scheidemann rief die Republik aus.",
         "c": "Das wäre zu streng. Die Fassungen stimmen im Kern überein. Durch den Vergleich wissen wir sogar besser, was sicher ist."},
        "Fassungen einer Rede vergleichen", ["quellenarbeit"], tag="Quellenkritik"))

m.section("lager", "Zwei Republiken?", "Ein Tag, zwei Ausrufungen",
    '<p>Am selben 9. November rief am späten Nachmittag auch <strong>Karl Liebknecht</strong> vom Spartakusbund eine Republik aus, vor dem Berliner Schloss. Er wollte eine „freie sozialistische Republik“, in der die Arbeiter- und Soldatenräte herrschen. Die Mehrheits-SPD um <strong>Friedrich Ebert</strong> wollte dagegen eine parlamentarische Demokratie mit einer gewählten Nationalversammlung. Die Anhänger des Kaisers lehnten beides ab. Die folgenden Aussagen sind vereinfachte Zusammenfassungen, keine Zitate.</p>'
    + m.zuord("lager",
        [("spd", "Mehrheits-SPD (Ebert, Scheidemann)"), ("spa", "Spartakusbund (Liebknecht, Luxemburg)"), ("mon", "Anhänger der Monarchie")],
        [("Eine gewählte Nationalversammlung soll über die neue Verfassung entscheiden.", "spd"),
         ("Wir müssen jetzt vor allem Ruhe und Ordnung sichern.", "spd"),
         ("Alle Macht den Arbeiter- und Soldatenräten! Wir wollen eine sozialistische Räterepublik.", "spa"),
         ("Die Revolution muss weitergehen, bis Fabriken und Banken dem Volk gehören.", "spa"),
         ("Die Revolution ist Verrat am Kaiser und am Heer.", "mon"),
         ("Ohne Kaiser verliert Deutschland seine Ordnung und seine Ehre.", "mon")],
        "Richtig zugeordnet. Schon am ersten Tag der Republik war umstritten, wie sie aussehen sollte. Dieser Streit führte in den folgenden Monaten zu blutigen Kämpfen.",
        "Überlege: Wer wollte ein Parlament? Wer wollte Räte? Wer wollte den Kaiser zurück?",
        "Politische Lager 1918", ["perspektivitaet"], tag="Perspektivwechsel",
        hilfe="Nationalversammlung und Ordnung: SPD. Räte und Sozialismus: Spartakusbund. Kaiser, Heer und Ehre: Anhänger der Monarchie.",
        intro='<p><strong>Auftrag:</strong> Ordne jede Aussage dem passenden Lager zu.</p>')
    + m.text("zwei", "Weiterdenken: Die Militärführung trug die Verantwortung für die Niederlage, aber den Waffenstillstand unterschrieben Politiker. Welche Folgen konnte das für die neue Republik haben?",
        "Das konnte gefährlich werden, weil ...",
        dict(min=70, worte=15, need=2, saetze=2, gruppen=[
            dict(w=["schuld", "verantwort", "vorwurf", "vorgeworfen", "beschuldig", "verrat", "dolchstoss", "verloren"], miss="Erkläre, wem man später die Niederlage vorwerfen konnte."),
            dict(w=["republik", "demokrat", "politiker", "spd", "regierung", "parteien", "erzberger"], miss="Beziehe dich auf die Politiker oder die junge Republik.")],
            ok="Stark gedacht. Gegner der Republik behaupteten bald, die Politiker hätten das unbesiegte Heer verraten. Das war falsch, aber wirksam. Mehr dazu in Modul 005."),
        "Weiterdenken Verantwortung", ["historisches_urteil"], tag="Weiterdenken"))

mission = f'''<section class="card" id="mission">
<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 003</span>
 <p><strong>Ausgangspunkt:</strong> Ein Mitschüler meint: <em>„Das Kaiserreich ist 1918 nur untergegangen, weil ein paar Matrosen keine Lust mehr hatten.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche die Lage im Herbst 1918, den Weg der Revolution und die Ausrufung der Republik. Am Ende beurteilst du die Aussage.</p>
</div>
<p><strong>Zum Einstieg:</strong> Am Morgen des 9. November 1918 war Wilhelm II. noch Kaiser. Am Abend gab es in Berlin gleich zwei Ausrufungen einer Republik, und der Kaiser saß im Hauptquartier in Belgien und wusste nicht mehr weiter. Wie konnte ein ganzes Kaiserreich an einem Tag enden?</p>
{chronos("Revolutionen fallen nicht vom Himmel. Meistens hat sich lange vorher viel angestaut. Lass uns sehen, was sich bis 1918 angestaut hatte.")}
<p><strong>Leitfrage:</strong> Warum endete das Kaiserreich 1918?</p>
</section>'''

diag = diag_section(m, [
    ("d1", "Vermutung", "D1. An welchem Tag wurde in Deutschland die Republik ausgerufen?",
     [("a", "Am 9. November 1918"), ("b", "Am 1. August 1914"), ("c", "Am 30. Januar 1933")], "a"),
    ("d2", "Richtig oder falsch", "D2. Kaiser Wilhelm II. blieb nach dem Ende des Kaiserreichs in Deutschland.",
     [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
    ("d3", "Vermutung", "D3. Wo begann im Herbst 1918 der Aufstand, der zur Revolution führte?",
     [("a", "Bei Matrosen der Flotte in Wilhelmshaven und Kiel"), ("b", "Bei Bauern in Bayern"), ("c", "Bei Studenten in Berlin")], "a")],
    dict(alle="Drei von drei. Du hast gutes Vorwissen. Der Lernweg Weiterdenken bietet dir eine zusätzliche Aufgabe.",
         fast="Zwei von drei. Eine gute Grundlage. Im Modul vertiefst du dein Wissen.",
         wenig="Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir zusätzliche Hilfen."))

gloss = glossar_section([
    ("Oberste Heeresleitung (OHL)", "Die oberste militärische Führung im Ersten Weltkrieg, ab 1916 unter Paul von Hindenburg und Erich Ludendorff. Sie hatte zuletzt großen Einfluss auch auf die Politik."),
    ("Waffenstillstand", "Eine Vereinbarung, die Kämpfe einzustellen. Der Waffenstillstand vom 11. November 1918 beendete die Kämpfe des Ersten Weltkriegs."),
    ("Meuterei", "Soldaten oder Matrosen verweigern gemeinsam den Befehl ihrer Vorgesetzten."),
    ("Revolution", "Ein schneller, grundlegender Umsturz der politischen Ordnung, oft gegen die bisherigen Herrscher."),
    ("Arbeiter- und Soldatenrat", "Von Arbeitern und Soldaten gewählte Gruppe, die im November 1918 in vielen Städten die Macht übernahm."),
    ("Abdankung", "Ein Herrscher gibt sein Amt auf. Wilhelm II. unterschrieb seine Abdankung erst am 28. November 1918 in den Niederlanden."),
    ("Republik", "Ein Staat ohne König oder Kaiser. Die Staatsgewalt geht vom Volk aus."),
    ("Parlamentarische Demokratie", "Eine Staatsform, in der das gewählte Parlament die Gesetze beschließt und die Regierung kontrolliert."),
    ("Räterepublik", "Eine Staatsform, in der gewählte Räte von Arbeitern und Soldaten direkt herrschen sollen."),
    ("Spartakusbund", "Linke Gruppe um Karl Liebknecht und Rosa Luxemburg. Aus ihr ging Ende 1918 die KPD hervor."),
    ("Exil", "Leben außerhalb des eigenen Landes, meist weil man fliehen musste.")],
    ["Philipp Scheidemann, Rede vom 9. November 1918, stenografische Mitschrift von Ernst Friedegg, gedruckt in: Deutscher Revolutions-Almanach 1919, S. 72; wiedergegeben vom Deutschen Bundestag (Gedenkstunde 9. November 2018).",
     "Matrosenaufstand: etwa 1.000 verhaftete Matrosen vor Wilhelmshaven, sieben Tote in Kiel am 3. November 1918, nach: LeMO, Deutsches Historisches Museum, „Matrosenaufstand 1918“.",
     "Daten: Forderung der OHL nach Waffenstillstand 29. September 1918; Max von Baden Reichskanzler 3. Oktober; Umsturz in München 7. und 8. November; Ausrufung der Republik und Liebknechts Ausrufung 9. November; Flucht des Kaisers 10. November; Waffenstillstand von Compiègne 11. November 1918.",
     "Die Aussagen der politischen Lager sind vereinfachte Zusammenfassungen (Darstellung), keine Zitate. Die Karte ist eine eigene schematische Zeichnung."])

lc = lerncheck_section(["Ich kann mehrere Ursachen für das Ende des Kaiserreichs nennen und erklären.",
                        "Ich kann den Ablauf der Revolution vom Herbst 1918 beschreiben.",
                        "Ich kann die Ziele von SPD und Spartakusbund im November 1918 unterscheiden."])

absch = abschluss_section(m, "Abschlussmission: Dein Urteil",
    '<p>Die Aussage lautete: <em>„Das Kaiserreich ist 1918 nur untergegangen, weil ein paar Matrosen keine Lust mehr hatten.“</em></p>',
    "Wie beurteilst du diese Aussage?",
    [("a", "Sie stimmt. Ohne die Matrosen gäbe es heute noch einen Kaiser."),
     ("b", "Sie greift zu kurz. Der Matrosenaufstand war der Auslöser. Die Ursachen waren die militärische Niederlage, die die OHL selbst eingestand, die Not nach Jahren des Krieges und der Wunsch vieler Menschen nach Frieden und Demokratie."),
     ("c", "Das Kaiserreich endete, weil die Siegermächte den Kaiser abgesetzt haben.")],
    ["b"],
    {"a": "Die Matrosen waren wichtig, aber denk an die Erklärung der OHL vom 29. September und an den Hunger. Wähle noch einmal.",
     "b": "Gut begründet. Du unterscheidest den Auslöser von den Ursachen. Begründe das jetzt in A2.",
     "c": "Nein. Die Siegermächte forderten zwar Veränderungen, aber gestürzt wurde der Kaiser durch die Revolution im eigenen Land. Wähle noch einmal."},
    "Erkläre in drei bis fünf Sätzen, warum das Kaiserreich 1918 endete. Nenne mindestens zwei Ursachen und den Auslöser.",
    "Das Kaiserreich endete, weil ...",
    "„Eine Ursache war ..., denn ...“ · „Dazu kam ...“ · „Ausgelöst wurde die Revolution durch ...“",
    dict(min=90, worte=20, need=2, saetze=3, gruppen=[
        dict(w=["niederlage", "verloren", "ohl", "heeresleitung", "ludendorff", "hindenburg", "usa", "front", "waffenstillstand"], miss="Nenne die militärische Niederlage als Ursache."),
        dict(w=["hunger", "not", "kriegsmud", "frieden", "demokrat", "abdank", "mitbestimm", "rate"], miss="Nenne auch eine Ursache aus der Heimat, zum Beispiel Hunger oder den Wunsch nach Frieden."),
        dict(w=["matrose", "meuter", "kiel", "wilhelmshaven", "aufstand", "revolution", "auslos"], miss="Nenne den Auslöser, also den Aufstand der Matrosen.")],
        ok="Sehr gut. Du verknüpfst Ursachen und Auslöser zu einer Erklärung. Das ist ein begründetes historisches Urteil."))

build(m, "Untersuchung starten",
      ["Du erklärst, warum der Krieg im Herbst 1918 verloren war.",
       "Du verfolgst den Weg der Revolution von Wilhelmshaven und Kiel bis Berlin.",
       "Du ordnest die Ereignisse vom Herbst 1918.",
       "Du untersuchst die Rede Philipp Scheidemanns als Quelle.",
       "Du vergleichst die Ziele der politischen Lager im November 1918."],
      mission, diag, gloss, lc, absch,
      "Alles bereit. Es geht weiter mit dem Auftrag.")
