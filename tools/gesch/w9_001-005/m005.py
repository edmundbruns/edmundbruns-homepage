# -*- coding: utf-8 -*-
import math
from common import *

m = Modul("005", "Warum geriet die Republik in Krisen?", "Krisenjahre 1919 bis 1923",
          "Erster Weltkrieg und Weimarer Republik · Modul 005",
          "Kaum war die Republik gegründet, folgte eine Krise auf die nächste: ein harter Friedensvertrag, eine gefährliche Lüge über das Kriegsende, Putschversuche, politische Morde und eine Inflation, die die Ersparnisse von Millionen Menschen vernichtete. In diesem Modul untersuchst du die Krisenjahre 1919 bis 1923.",
          "Weiter geht es mit Modul 006: Wie veränderte die Weltwirtschaftskrise die Politik?",
          bereich="Erster Weltkrieg und Weimarer Republik")

# ---------- Diagramm Dollarkurs (logarithmisch) ----------
WERTE = [("Juli 1914", 4.2, "4,20 Mark"), ("Anfang 1922", 190, "etwa 190"), ("Anfang 1923", 18000, "etwa 18.000"),
         ("Juli 1923", 1e6, "etwa 1 Million"), ("Nov. 1923", 4.2e12, "4,2 Billionen")]
def diagramm():
    rows = []; y = 30
    for lab, v, txt in WERTE:
        w = 30 + (math.log10(v) - math.log10(1)) / 13 * 300
        rows.append(f'<text x="128" y="{y+26}" text-anchor="end" font-size="19" font-weight="700" fill="#1d1b22">{esc(lab)}</text>'
                    f'<rect x="138" y="{y+6}" width="{w:.0f}" height="30" rx="5" fill="#4a4458"/>'
                    f'<text x="{138+w+8:.0f}" y="{y+28}" font-size="19" font-weight="800" fill="#1d1b22">{esc(txt)}</text>')
        y += 52
    h = y + 40
    return (f'<div class="svgwrap"><svg class="pic" style="max-width:600px;margin:auto" viewBox="0 0 600 {h}" role="img" aria-label="Diagramm: Preis eines US-Dollars in Mark. Juli 1914: 4,20 Mark. Januar 1922: etwa 190 Mark. Januar 1923: etwa 18.000 Mark. Juli 1923: etwa 1 Million Mark. November 1923: 4,2 Billionen Mark.">'
            f'<rect width="600" height="{h}" fill="#f7f6fa"/>'
            '<text x="16" y="22" font-size="19" font-weight="800" fill="#4a4458">So viele Mark kostete ein US-Dollar</text>'
            + ''.join(rows) +
            f'<text x="16" y="{h-12}" font-size="16" fill="#4a4458">Logarithmische Darstellung: Die Balken wachsen viel langsamer als die Zahlen.</text></svg></div>')

ART231 = '''<div class="akte">
 <span class="stamp">Quelle 1</span>
 <p><strong>Versailler Vertrag, unterzeichnet am 28. Juni 1919, Artikel 231:</strong></p>
 <blockquote class="q"><p>„Die alliierten und assoziierten Regierungen erklären, und Deutschland erkennt an, daß Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind, die die alliierten und assoziierten Regierungen und ihre Staatsangehörigen infolge des ihnen durch den Angriff Deutschlands und seiner Verbündeten aufgezwungenen Krieges erlitten haben.“</p></blockquote>
 <p class="hint">Wörtlich zitiert nach der amtlichen deutschen Fassung. „Urheber“ heißt „Verursacher“. Der Artikel war die rechtliche Grundlage für die Reparationen. In Deutschland nannte man ihn bald den „Kriegsschuldartikel“.</p>
</div>'''

m.section("versailles", "Versailles", "Der Friedensvertrag von Versailles",
    '<p>Die Siegermächte handelten den Friedensvertrag 1919 ohne Deutschland aus. Die deutsche Regierung durfte nur schriftlich Einwände machen. Als die Sieger mit einer Fortsetzung des Krieges drohten, stimmte die Nationalversammlung zu. Am 28. Juni 1919 wurde der Vertrag im Schloss von Versailles bei Paris unterschrieben. Deutschland verlor etwa ein Achtel seines Gebiets und alle Kolonien.</p>'
    + ART231
    + m.zuord("bestimm",
        [("gebiet", "Gebiete"), ("mil", "Militär"), ("geld", "Reparationen"), ("schuld", "Verantwortung")],
        [("Elsass-Lothringen kommt wieder an Frankreich.", "gebiet"),
         ("Große Teile von Posen und Westpreußen kommen an Polen.", "gebiet"),
         ("Das Heer darf höchstens 100.000 Soldaten haben.", "mil"),
         ("Deutschland darf keine Luftwaffe und keine U-Boote haben.", "mil"),
         ("1921 werden die Zahlungen auf 132 Milliarden Goldmark festgelegt.", "geld"),
         ("Deutschland und seine Verbündeten gelten als Urheber aller Schäden des Krieges.", "schuld")],
        "Richtig. Viele Deutsche empfanden den Vertrag als Demütigung. Besonders der Artikel 231 empörte sie.",
        "Frage bei jeder Karte: Geht es um Land, um Soldaten und Waffen, um Geld oder um die Verantwortung für den Krieg?",
        "Bestimmungen des Vertrags", ["fachwissen", "quellenarbeit"], tag="Zuordnen",
        hilfe="Länder und Provinzen: Gebiete. Heer und Waffen: Militär. Milliarden Goldmark: Reparationen. Urheber der Schäden: Verantwortung (Artikel 231).",
        intro='<p><strong>Auftrag:</strong> Ordne die Bestimmungen des Vertrags den vier Bereichen zu.</p>')
    + m.mc("vsicht", "V1. In Deutschland sprachen fast alle Parteien von einem „Diktatfrieden“. Wie sahen viele Menschen in Frankreich den Vertrag?",
        [("a", "Genauso, sie fanden ihn ungerecht hart gegenüber Deutschland."),
         ("b", "Viele fanden ihn eher zu mild. Im Norden Frankreichs waren ganze Landstriche, Städte und Bergwerke im Krieg zerstört worden. Sie wollten Entschädigung und Sicherheit vor einem neuen Angriff."),
         ("c", "Den Menschen in Frankreich war der Vertrag gleichgültig.")],
        "b",
        {"a": "Das war nicht die Haltung der meisten Menschen in Frankreich. Der Krieg war vor allem auf französischem und belgischem Boden geführt worden.",
         "b": "Richtig. Derselbe Vertrag wurde je nach Land ganz unterschiedlich beurteilt. Wer die Sicht der anderen Seite kennt, versteht die Konflikte besser.",
         "c": "Nein. In Frankreich wurde heftig über den Vertrag gestritten. Fast jede französische Familie hatte Tote zu beklagen."},
        "Sichtweisen auf Versailles", ["perspektivitaet"], tag="Perspektivwechsel"))

QUELLE2 = '''<div class="akte">
 <span class="stamp">Quelle 2</span>
 <p><strong>Paul von Hindenburg, Erklärung vor dem Untersuchungsausschuss der Nationalversammlung, 18. November 1919.</strong> Der Ausschuss sollte klären, warum Deutschland den Krieg verloren hatte. Hindenburg hatte bis 1918 zusammen mit Ludendorff die Oberste Heeresleitung geführt. Seine Erklärung hatte er vorher mit Ludendorff und Karl Helfferich abgesprochen. Auszug aus dem Stenografischen Bericht:</p>
 <blockquote class="q"><p>„Unsere wiederholten Anträge auf strenge Zucht und strenge Gesetzgebung wurden nicht erfüllt. So mußten unsere Operationen mißlingen, es mußte der Zusammenbruch kommen; die Revolution bildete nur den Schlußstein. […] Ein englischer General sagte mit Recht: ‚Die deutsche Armee ist von hinten erdolcht worden.‘ Den guten Kern des Heeres trifft keine Schuld. […] Wo die Schuld liegt, ist klar erwiesen.“</p></blockquote>
 <p class="hint">Wörtlich zitiert. „Erdolcht“ heißt „mit einem Dolch erstochen“. „Operationen“ meint die militärischen Unternehmungen. „Schlußstein“ ist der letzte Stein, der einen Bogen abschließt.</p>
</div>'''

m.section("dolchstoss", "Die Dolchstoßlüge", "Eine gefährliche Lüge: der „Dolchstoß“",
    '<p>Viele Deutsche konnten nicht glauben, dass der Krieg verloren war. Bis zuletzt hatten Zeitungen von Siegen berichtet, und deutsche Truppen standen im November 1918 noch in Frankreich und Belgien. Rechte Politiker und Offiziere verbreiteten deshalb eine Erklärung, die die Republik schwer belastete.</p>'
    + QUELLE2
    + '<div class="notice" data-lw="sicher"><strong>Hilfe zur Quellenarbeit:</strong> Wer? Paul von Hindenburg, früherer Chef der Obersten Heeresleitung. · Wann? November 1919. · Vor wem? Vor Abgeordneten, die die Ursachen der Niederlage untersuchten. · Warum? Er will das Heer und sich selbst von Schuld freisprechen.</div>'
    + m.multi("s1", "Q1. Was behauptet Hindenburg? Wähle alle zutreffenden Aussagen aus.",
        [("heer", "Das Heer trägt keine Schuld an der Niederlage."),
         ("heimat", "Die Ursache lag in der Heimat, die Revolution war nur der letzte Schritt."),
         ("general", "Er beruft sich auf einen englischen General als Zeugen."),
         ("fehler", "Die Oberste Heeresleitung hat schwere Fehler gemacht."),
         ("geschlagen", "Das Heer war 1918 militärisch geschlagen.")],
        ["heer", "heimat", "general"],
        "Richtig. Hindenburg spricht das Heer frei und schiebt die Schuld auf die Heimat. Wen er meint, sagt er nicht offen. Gemeint waren die Revolution und die Politiker der Republik.",
        {"fehler": "Gerade das sagt er nicht. Eigene Fehler der Führung verschweigt die Erklärung.",
         "geschlagen": "Das gibt Hindenburg nicht zu. Er behauptet das Gegenteil."},
        "Aussagen Hindenburgs", ["quellenarbeit"], tipp="Prüfe jede Aussage am Text.", tag="Quellenarbeit")
    + m.mc("s2", "Q2. Warum sprechen Historikerinnen und Historiker von der „Dolchstoßlegende“ oder „Dolchstoßlüge“?",
        [("a", "Weil die Behauptung stimmt, aber schlecht erzählt wurde."),
         ("b", "Weil die Oberste Heeresleitung selbst am 29. September 1918 den Krieg für verloren erklärt hatte, also vor der Revolution. Hindenburg verschiebt die Verantwortung, und den englischen General gab er verfälscht wieder."),
         ("c", "Weil Hindenburg damals noch nicht wissen konnte, wie der Krieg endete.")],
        "b",
        {"a": "Nein. Die Behauptung widerspricht den Tatsachen. Die militärische Niederlage stand schon vor der Revolution fest.",
         "b": "Genau. Hindenburg war selbst beteiligt und wollte seinen Ruf retten. Die Legende traf die Demokraten, die den Frieden schließen mussten. Matthias Erzberger, der den Waffenstillstand unterschrieben hatte, wurde 1921 ermordet.",
         "c": "Doch, er wusste es. Er selbst hatte im September 1918 mit Ludendorff den Waffenstillstand verlangt."},
        "Legende und Wirklichkeit", ["quellenarbeit", "historisches_urteil"], tag="Quellenkritik"))

m.section("gewalt", "Gewalt und Putsche", "Angriffe auf die Republik von links und rechts",
    '<p>In den ersten Jahren kämpften Gegner der Republik von links und von rechts mit Gewalt. Von links wollten Kommunisten eine Räterepublik erzwingen. Von rechts wollten Nationalisten, frühere Offiziere und Freikorps die Republik beseitigen. Politische Morde erschütterten das Land. Der Statistiker Emil Julius Gumbel zählte für die Jahre 1919 bis 1922 über 350 Morde von rechts und 22 von links. Rechte Täter wurden von den Gerichten oft sehr mild bestraft.</p>'
    + m.order("gewalt",
        ["Beim Spartakusaufstand in Berlin wollen Kommunisten die Regierung stürzen. Rosa Luxemburg und Karl Liebknecht werden von Freikorps-Soldaten ermordet.",
         "Deutschland unterschreibt den Versailler Vertrag.",
         "Beim Kapp-Putsch besetzen rechte Truppen Berlin. Ein Generalstreik der Arbeiter bringt den Putsch nach wenigen Tagen zum Scheitern.",
         "Matthias Erzberger, der den Waffenstillstand unterschrieben hatte, wird von Rechtsextremisten ermordet.",
         "Außenminister Walther Rathenau wird in Berlin von Rechtsextremisten erschossen.",
         "Französische und belgische Truppen besetzen das Ruhrgebiet, weil Deutschland mit den Reparationen im Rückstand ist.",
         "Adolf Hitler versucht in München einen Putsch. Die Polizei stoppt ihn."],
        "Richtig geordnet. Die Daten: Januar 1919, Juni 1919, März 1920, August 1921, Juni 1922, Januar 1923, November 1923. Die Republik überstand diese Angriffe, aber sie hinterließen tiefe Spuren.",
        "Zwei Hinweise: Der Spartakusaufstand und der Vertrag fallen ins Jahr 1919. Die Ruhrbesetzung und der Hitlerputsch ins Jahr 1923.",
        "Krisen 1919 bis 1923", ["zeit_raum", "fachwissen"], tag="Zeitleiste",
        intro='<p><strong>Auftrag:</strong> Bringe die Ereignisse in die richtige Reihenfolge. Das früheste steht oben.</p>')
    + '<div class="merk"><b class="k">Erinnern an die Opfer</b>Walther Rathenau war Unternehmer, Schriftsteller und Außenminister. Er war Jude, und die Hetze gegen ihn war auch antisemitisch. Am 24. Juni 1922 wurde er auf dem Weg zu seinem Ministerium erschossen. Hunderttausende Menschen demonstrierten danach in ganz Deutschland für die Republik.</div>')

m.section("inflation", "Die Inflation", "1923: Als das Geld nichts mehr wert war",
    '<p>Deutschland hatte den Krieg vor allem mit Schulden bezahlt. Nach dem Krieg ließ der Staat immer mehr Geld drucken, das Geld verlor ständig an Wert. Das nennt man <strong>Inflation</strong>. Als 1923 das Ruhrgebiet besetzt wurde, rief die Regierung zum passiven Widerstand auf: Die Arbeiter streikten, und der Staat bezahlte ihre Löhne mit frisch gedrucktem Geld. Jetzt raste die Inflation. Man spricht von <strong>Hyperinflation</strong>. Im November 1923 kostete ein Brot 201 Milliarden Mark. Löhne wurden täglich ausgezahlt, damit man sie sofort ausgeben konnte.</p>'
    + diagramm()
    + m.zuord("gewinner",
        [("verl", "Verloren durch die Inflation"), ("gew", "Gewannen durch die Inflation")],
        [("Eine Witwe, die von ihren Ersparnissen auf dem Sparbuch lebt", "verl"),
         ("Ein Rentner mit einer festen Rente in Mark", "verl"),
         ("Eine Arbeiterfamilie, deren Lohn langsamer steigt als die Preise", "verl"),
         ("Ein Bauer, der seinen Hof mit einem Kredit gekauft hat und ihn mit wertlosem Geld zurückzahlt", "gew"),
         ("Ein Unternehmer, der Fabriken und Grundstücke besitzt", "gew"),
         ("Der Staat, dessen Kriegsschulden in Mark fast nichts mehr wert sind", "gew")],
        "Richtig. Die Inflation traf besonders die Mittelschicht, die gespart hatte. Viele verloren alles und gaben der Republik die Schuld. Dieses Misstrauen blieb, auch als die Krise vorbei war.",
        "Frage bei jeder Karte: Hat die Person Geld gespart oder Geld geschuldet? Besitzt sie Sachen, die ihren Wert behalten?",
        "Gewinner und Verlierer", ["perspektivitaet", "ursachen_folgen"], tag="Perspektivwechsel",
        hilfe="Wer Geld gespart hatte, verlor. Wer Schulden hatte oder Dinge wie Land und Fabriken besaß, gewann.",
        intro='<p><strong>Auftrag:</strong> Ordne zu: Wer verlor, wer gewann durch die Inflation?</p>')
    + '<p>Im November 1923 führte die Regierung eine neue Währung ein, die <strong>Rentenmark</strong>. Eine Rentenmark war eine Billion alte Mark wert. Die Preise beruhigten sich. Ab 1924 regelte der Dawes-Plan die Reparationen neu, und es begannen ruhigere Jahre.</p>'
    + m.text("ueberlebt", "Weiterdenken: 1923 war das schlimmste Krisenjahr. Trotzdem überstand die Republik es. Erkläre, was ihr geholfen hat, und warum trotzdem Schäden blieben.",
        "Die Republik überstand 1923, weil ...",
        dict(min=70, worte=15, need=2, saetze=2, gruppen=[
            dict(w=["rentenmark", "wahrung", "dawes", "generalstreik", "polizei", "stresemann", "gestoppt", "gescheitert"], miss="Nenne etwas, das der Republik geholfen hat, zum Beispiel die Rentenmark."),
            dict(w=["misstrau", "erspar", "vertrau", "wut", "mittelschicht", "verlor", "feind", "gegner", "legende"], miss="Erkläre auch, welche Schäden blieben, zum Beispiel Misstrauen.")],
            ok="Sehr gut. Du erkennst: Die Republik war widerstandsfähig, aber viele Menschen hatten das Vertrauen verloren. Das wird in der Weltwirtschaftskrise wichtig."),
        "Weiterdenken 1923", ["historisches_urteil"], tag="Weiterdenken"))

mission = f'''<section class="card" id="mission">
<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 005</span>
 <p><strong>Ausgangspunkt:</strong> In einer Diskussion sagt jemand: <em>„Die Republik geriet nur in Krisen, weil die Siegermächte Deutschland mit dem Versailler Vertrag ruiniert haben.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche die Krisen der Jahre 1919 bis 1923. Prüfe, welche Ursachen von außen kamen und welche aus Deutschland selbst. Am Ende beurteilst du die Aussage.</p>
</div>
<p><strong>Zum Einstieg:</strong> Im Herbst 1923 gingen Menschen mit Waschkörben voller Geldscheine einkaufen. Am Abend war das Geld oft nur noch die Hälfte wert. Kinder bauten aus wertlosen Scheinen Drachen. Großeltern, die ihr Leben lang gespart hatten, standen vor dem Nichts.</p>
{chronos("In diesem Modul geht es auch um Gewalt und Mord. Die Opfer hatten Namen und Familien. Wir sehen genau hin, um zu verstehen, wie eine Demokratie unter Druck gerät.")}
<p><strong>Leitfrage:</strong> Warum geriet die Republik in Krisen?</p>
</section>'''

diag = diag_section(m, [
    ("d1", "Vermutung", "D1. In welchem Jahr wurde der Versailler Vertrag unterschrieben?",
     [("a", "1914"), ("b", "1919"), ("c", "1933")], "b"),
    ("d2", "Richtig oder falsch", "D2. Im Jahr 1923 konnte ein einziges Brot Milliarden Mark kosten.",
     [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "r"),
    ("d3", "Vermutung", "D3. Was ist ein Putsch?",
     [("a", "Ein Versuch, die Regierung mit Gewalt zu stürzen"), ("b", "Eine Wahl, bei der eine Partei gewinnt"), ("c", "Ein Streik in einer Fabrik")], "a")],
    dict(alle="Drei von drei. Du hast gutes Vorwissen. Der Lernweg Weiterdenken bietet dir eine zusätzliche Aufgabe.",
         fast="Zwei von drei. Eine gute Grundlage. Im Modul vertiefst du dein Wissen.",
         wenig="Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir zusätzliche Hilfen."))

gloss = glossar_section([
    ("Versailler Vertrag", "Friedensvertrag zwischen Deutschland und den Siegermächten, unterzeichnet am 28. Juni 1919 in Versailles bei Paris."),
    ("Reparationen", "Zahlungen und Lieferungen, die ein besiegter Staat als Wiedergutmachung für Kriegsschäden leisten muss."),
    ("Kriegsschuldartikel", "Deutsche Bezeichnung für Artikel 231 des Versailler Vertrags."),
    ("Dolchstoßlegende", "Die falsche Behauptung, das deutsche Heer sei im Ersten Weltkrieg unbesiegt gewesen und nur durch Verrat in der Heimat verloren."),
    ("Putsch", "Ein Versuch einer kleinen Gruppe, die Regierung mit Gewalt zu stürzen."),
    ("Freikorps", "Freiwillige Truppen aus ehemaligen Soldaten nach 1918. Viele waren nationalistisch und republikfeindlich."),
    ("Generalstreik", "Ein Streik von Beschäftigten in fast allen Bereichen gleichzeitig."),
    ("Ruhrbesetzung", "Besetzung des Ruhrgebiets durch französische und belgische Truppen ab Januar 1923."),
    ("Inflation und Hyperinflation", "Inflation heißt: Das Geld verliert an Wert, die Preise steigen. Bei der Hyperinflation steigen die Preise rasend schnell, zum Teil mehrmals am Tag."),
    ("Rentenmark", "Neue Währung ab November 1923. Eine Rentenmark entsprach einer Billion alter Mark."),
    ("Antisemitismus", "Feindschaft gegen Jüdinnen und Juden.")],
    ["Versailler Vertrag vom 28. Juni 1919, Artikel 231, amtliche deutsche Fassung (gemeinfrei, zum Beispiel bei documentArchiv.de).",
     "Paul von Hindenburg, Erklärung vom 18. November 1919, in: Stenographischer Bericht über die öffentlichen Verhandlungen des 15. Untersuchungsausschusses der verfassungsgebenden Nationalversammlung, Bd. 2, Berlin 1920, S. 700 f.; veröffentlicht in: German History in Documents and Images, Deutsches Historisches Institut Washington. Dort auch der Hinweis auf die verfälschende Wiedergabe der Äußerungen des britischen Generals Frederick Maurice.",
     "Dollarkurs: 4,20 Mark (1914), etwa eine Million Mark (Juli 1923), 4,2 Billionen Mark (November 1923), Brotpreis 201 Milliarden Mark, nach: Deutscher Bundestag, „Hyperinflation“ (100 Jahre Weimar). Die Werte für Januar 1922 und Januar 1923 sind gerundete Monatsdurchschnitte (Statistisches Reichsamt, „Wirtschaft und Statistik“).",
     "Emil Julius Gumbel: Vier Jahre politischer Mord, Berlin 1922 (Zählung politischer Morde 1919 bis 1922).",
     "Daten: Spartakusaufstand und Mord an Luxemburg und Liebknecht Januar 1919; Kapp-Putsch 13. bis 17. März 1920; Mord an Erzberger 26. August 1921; Mord an Rathenau 24. Juni 1922; Ruhrbesetzung ab 11. Januar 1923; Hitlerputsch 8. und 9. November 1923; Rentenmark 15. November 1923.",
     "Die Beispielpersonen bei Gewinnern und Verlierern sind erdachte Beispiele (Darstellung). Das Diagramm ist eine eigene Zeichnung."])

lc = lerncheck_section(["Ich kann wichtige Bestimmungen des Versailler Vertrags nennen und erklären, warum er umstritten war.",
                        "Ich kann erklären, warum die Dolchstoßlegende eine Lüge war und der Republik schadete.",
                        "Ich kann die Ursachen und Folgen der Inflation von 1923 beschreiben."])

absch = abschluss_section(m, "Abschlussmission: Dein Urteil",
    '<p>Die Aussage lautete: <em>„Die Republik geriet nur in Krisen, weil die Siegermächte Deutschland mit dem Versailler Vertrag ruiniert haben.“</em></p>',
    "Wie beurteilst du diese Aussage?",
    [("a", "Sie stimmt. Alle Krisen kamen allein von außen."),
     ("b", "Sie greift zu kurz. Der Versailler Vertrag und die Reparationen belasteten die Republik schwer. Aber auch Ursachen im Inneren spielten eine große Rolle: die Dolchstoßlüge, Gewalt und Putsche von Republikfeinden und die Finanzierung des Krieges mit Schulden."),
     ("c", "Der Versailler Vertrag spielte überhaupt keine Rolle.")],
    ["b"],
    {"a": "Denk an Hindenburgs Erklärung und an die Morde an Erzberger und Rathenau. Das waren Angriffe aus dem Inneren. Wähle noch einmal.",
     "b": "Gut abgewogen. Du unterscheidest äußere und innere Ursachen. Begründe das jetzt in A2.",
     "c": "Das ist zu einfach. Die Reparationen und die Ruhrbesetzung hatten große Folgen. Wähle noch einmal."},
    "Erkläre in drei bis fünf Sätzen, warum die Republik in den Jahren 1919 bis 1923 in Krisen geriet. Nenne mindestens eine Ursache von außen und eine aus dem Inneren.",
    "Eine Ursache von außen war ... Im Inneren ...",
    "„Von außen belastete ... die Republik, weil ...“ · „Im Inneren ...“ · „Deshalb ...“",
    dict(min=90, worte=20, need=2, saetze=3, gruppen=[
        dict(w=["versailles", "vertrag", "reparation", "ruhr", "sieger", "artikel 231", "kriegsschuld"], miss="Nenne eine Ursache von außen, zum Beispiel den Versailler Vertrag."),
        dict(w=["dolchstoss", "legende", "luge", "putsch", "mord", "rathenau", "erzberger", "gewalt", "hindenburg", "gegner", "schulden", "inflation", "freikorps", "kapp", "hitler"], miss="Nenne auch eine Ursache aus dem Inneren, zum Beispiel die Dolchstoßlüge oder politische Morde.")],
        ok="Sehr gut. Du verknüpfst äußere und innere Ursachen. Das ist ein begründetes historisches Urteil."))

build(m, "Untersuchung starten",
      ["Du lernst die Bestimmungen des Versailler Vertrags kennen.",
       "Du entlarvst die Dolchstoßlegende mit einer Quelle.",
       "Du ordnest Putsche und politische Morde der Jahre 1919 bis 1923.",
       "Du erklärst die Hyperinflation von 1923 und ihre Gewinner und Verlierer.",
       "Du unterscheidest äußere und innere Ursachen der Krisen."],
      mission, diag, gloss, lc, absch,
      "Alles bereit. Es geht weiter mit dem Auftrag.")
