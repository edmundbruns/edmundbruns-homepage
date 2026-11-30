# -*- coding: utf-8 -*-
from common import *

m = Modul("004", "Welche Chancen bot die Weimarer Demokratie?", "Weimarer Demokratie",
          "Erster Weltkrieg und Weimarer Republik · Modul 004",
          "1919 bekam Deutschland seine erste demokratische Verfassung. Zum ersten Mal durften Frauen wählen und gewählt werden. Grundrechte schützten die Menschen vor dem Staat. In diesem Modul prüfst du, welche Chancen diese Demokratie bot und welche Belastungen sie von Anfang an trug.",
          "Weiter geht es mit Modul 005: Warum geriet die Republik in Krisen?",
          bereich="Erster Weltkrieg und Weimarer Republik")

def box(id, name, x, y, w, h, l1, l2, col):
    return (f'<g id="{id}" class="hot" data-task="verf" tabindex="0" role="button" aria-label="{esc(name)}">'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{col}" stroke="#4a4458" stroke-width="2.5"/>'
            f'<text x="{x+w/2:.0f}" y="{y+h/2-4:.0f}" text-anchor="middle" font-size="26" font-weight="800" fill="#1d1b22">{esc(l1)}</text>'
            f'<text x="{x+w/2:.0f}" y="{y+h/2+24:.0f}" text-anchor="middle" font-size="19" fill="#2c2933">{esc(l2)}</text></g>')
def nr(n, x, y):
    return f'<circle cx="{x}" cy="{y}" r="15" fill="#aa6d18" stroke="#fff" stroke-width="2"/><text x="{x}" y="{y+6}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">{n}</text>'
A = 'stroke="#4a4458" stroke-width="3.5" fill="none" marker-end="url(#pf)"'
VERF_SVG = ('<div class="svgwrap"><svg class="pic" viewBox="0 0 600 440" role="img" aria-label="Schaubild der Weimarer Verfassung. Das Volk wählt den Reichstag und den Reichspräsidenten. Der Reichspräsident ernennt die Reichsregierung und kann den Reichstag auflösen. Der Reichstag kann der Regierung das Vertrauen entziehen. Der Reichsrat vertritt die Länder.">'
    '<defs><marker id="pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#4a4458"/></marker></defs>'
    '<rect width="600" height="440" fill="#f7f6fa"/>'
    f'<path d="M120 385 H16 V60 H30" {A}/><path d="M210 350 L178 268" {A}/><path d="M266 60 H328" {A}/>'
    f'<path d="M110 100 V184" {A}/><path d="M266 196 L350 104" {A}/><path d="M334 226 H272" {A}/>'
    + box("hRP", "Reichspräsident", 36, 20, 230, 80, "Reichspräsident", "Staatsoberhaupt", "#e3dcef")
    + box("hRG", "Reichsregierung", 334, 20, 250, 80, "Reichsregierung", "Kanzler und Minister", "#ecebf1")
    + box("hRT", "Reichstag", 36, 190, 230, 72, "Reichstag", "Parlament", "#f3e3c3")
    + box("hRR", "Reichsrat", 334, 190, 250, 72, "Reichsrat", "Vertretung der Länder", "#ecebf1")
    + box("hVolk", "Volk", 120, 350, 360, 72, "Volk", "Männer und Frauen ab 20", "#dcebdf")
    + nr(1, 196, 312) + nr(2, 16, 220) + nr(3, 298, 60) + nr(4, 110, 144) + nr(5, 306, 152) + nr(6, 302, 226)
    + '</svg></div>'
    '<ol class="wort" style="margin-top:8px">'
    '<li>Männer und Frauen ab 20 Jahren wählen den Reichstag für vier Jahre, nach Verhältniswahl.</li>'
    '<li>Das Volk wählt den Reichspräsidenten direkt, für sieben Jahre.</li>'
    '<li>Der Reichspräsident ernennt den Reichskanzler und auf dessen Vorschlag die Minister.</li>'
    '<li>Der Reichspräsident kann den Reichstag auflösen (Artikel 25). Bei einer Gefahr für Sicherheit und Ordnung kann er Notverordnungen erlassen (Artikel 48).</li>'
    '<li>Die Regierung braucht das Vertrauen des Reichstags. Entzieht der Reichstag es ihr, muss sie zurücktreten (Artikel 54).</li>'
    '<li>Der Reichstag beschließt die Gesetze, der Reichsrat wirkt dabei mit.</li></ol>')

m.section("wahl", "Die erste Wahl", "19. Januar 1919: Alle dürfen wählen",
    '<p>Nach der Revolution setzte sich die Mehrheits-SPD mit ihrem Ziel durch: Eine gewählte <strong>Nationalversammlung</strong> sollte eine Verfassung ausarbeiten. Weil es in Berlin noch Kämpfe gab, trat sie ab Februar 1919 im ruhigen Weimar zusammen. Daher kommt der Name <strong>Weimarer Republik</strong>.</p>'
    + m.luecke("wahl",
        ["Am 19. Januar 1919 durften in Deutschland zum ersten Mal auch ",
         ("Frauen", ["Kinder", "Ausländer"]),
         " wählen. Wählen durfte, wer mindestens ",
         ("20", ["25", "16"]),
         " Jahre alt war. Die Wahlbeteiligung lag bei ",
         ("über 80 Prozent", ["etwa 30 Prozent", "genau 100 Prozent"]),
         ". In die Nationalversammlung wurden ",
         ("37", ["3", "200"]),
         " Frauen gewählt. Die erste Frau, die dort eine Rede hielt, war ",
         ("Marie Juchacz", ["Rosa Luxemburg", "Sophie Scholl"]),
         "."],
        "Alles richtig. Fast neun Prozent der Abgeordneten waren Frauen. Das war damals einer der höchsten Anteile der Welt. Im Bundestag wurde dieser Anteil erst 1983 wieder erreicht.",
        "Tipp: Die Wahlbeteiligung war sehr hoch. Die erste Rednerin war eine Sozialdemokratin.",
        "Wahl zur Nationalversammlung", ["fachwissen", "zeit_raum"], intro='<p><strong>Auftrag:</strong> Wähle in jeder Lücke das passende Wort.</p>'))

QUELLE = '''<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Marie Juchacz (SPD), Rede in der Nationalversammlung in Weimar, 19. Februar 1919.</strong> Es war die erste Rede einer Frau in einem deutschen Parlament. Juchacz war Schneiderin und Sozialpolitikerin. Im Dezember 1919 gründete sie die Arbeiterwohlfahrt (AWO). Auszug nach dem Stenografischen Bericht:</p>
 <blockquote class="q">
  <p>„Meine Herren und Damen! Es ist das erste Mal, dass in Deutschland die Frau als freie und gleiche im Parlament zum Volke sprechen darf […]. Was diese Regierung getan hat, das war eine Selbstverständlichkeit: Sie hat den Frauen gegeben, was ihnen bis dahin zu Unrecht vorenthalten worden ist.“</p>
 </blockquote>
 <p class="hint">Wörtlich zitiert nach dem Deutschen Bundestag. „Vorenthalten“ heißt „nicht gegeben, obwohl es einem zusteht“.</p>
</div>'''

m.section("quelle", "Die Quelle", "Die Quelle: Die erste Rede einer Frau",
    QUELLE
    + '<div class="notice" data-lw="sicher"><strong>Hilfe zur Quellenarbeit:</strong> Wer? Marie Juchacz, Abgeordnete der SPD. · Wann? 19. Februar 1919. · Für wen? Für die Abgeordneten und die Öffentlichkeit. · Warum? Sie will zeigen, dass Frauen gleiche Rechte zustehen.</div>'
    + m.multi("s1", "Q1. Was sagt Juchacz in diesem Auszug? Wähle alle zutreffenden Aussagen aus.",
        [("erst", "Zum ersten Mal spricht in Deutschland eine Frau als gleichberechtigte Abgeordnete im Parlament."),
         ("recht", "Das Wahlrecht stand den Frauen schon immer zu, es wurde ihnen nur zu Unrecht verweigert."),
         ("kein_dank", "Die Regierung hat damit nur das Selbstverständliche getan."),
         ("dank", "Die Frauen müssen der Regierung für ein großzügiges Geschenk dankbar sein."),
         ("maenner", "Männer sollen künftig nicht mehr wählen dürfen.")],
        ["erst", "recht", "kein_dank"],
        "Richtig. Juchacz betont: Das Frauenwahlrecht ist kein Geschenk, sondern ein Recht, das Frauen schon lange zustand.",
        {"dank": "Gerade das sagt sie nicht. Sie nennt es eine Selbstverständlichkeit, also nichts, wofür man besonders danken muss.",
         "maenner": "Davon ist keine Rede. Es geht um gleiche Rechte für alle."},
        "Aussagen der Rede", ["quellenarbeit"], tipp="Achte auf die Wörter „Selbstverständlichkeit“ und „zu Unrecht“.", tag="Quellenarbeit")
    + m.mc("s2", "Q2. Juchacz beginnt mit „Meine Herren und Damen!“. Was zeigt diese Anrede?",
        [("a", "Sie war unhöflich und kannte die üblichen Formen nicht."),
         ("b", "Im Parlament saßen fast nur Männer. Die neue Anrede machte sichtbar, dass jetzt auch Frauen dazugehören."),
         ("c", "Im Parlament saßen mehr Frauen als Männer.")],
        "b",
        {"a": "Nein. Die Anrede war bewusst gewählt. Bisher hatte man im Parlament nur „Meine Herren!“ gesagt.",
         "b": "Genau. Schon die Anrede ist eine Botschaft: Das Parlament gehört nun Männern und Frauen.",
         "c": "Nein. Nur etwa neun Prozent der Abgeordneten waren Frauen. Deshalb stehen die Herren zuerst."},
        "Bedeutung der Anrede", ["quellenarbeit", "perspektivitaet"], tag="Quellenkritik"))

m.section("verfassung", "Die Verfassung", "Die Weimarer Verfassung",
    '<p>Am 11. August 1919 unterschrieb Reichspräsident Friedrich Ebert die neue <strong>Verfassung</strong>. Ihr erster Artikel lautet: „Das Deutsche Reich ist eine Republik. Die Staatsgewalt geht vom Volke aus.“ Das Schaubild zeigt, wie die Macht verteilt war.</p>'
    + VERF_SVG +
    m.hot("verf",
        [("hVolk", "Wer wählt den Reichstag und den Reichspräsidenten?",
          "Richtig, das Volk. Alle Männer und Frauen ab 20 Jahren hatten eine Stimme. Davon geht in einer Demokratie die Macht aus."),
         ("hRT", "Welches Organ beschließt die Gesetze und kann die Regierung durch Misstrauen stürzen?",
          "Genau, der Reichstag. Er war das Parlament der Republik."),
         ("hRP", "Wer ernennt den Kanzler, kann den Reichstag auflösen und in einer Notlage Notverordnungen erlassen?",
          "Richtig, der Reichspräsident. Er hatte sehr viel Macht. Manche nannten ihn deshalb einen „Ersatzkaiser“."),
         ("hRR", "Wer vertritt die Länder, zum Beispiel Preußen, Bayern oder Oldenburg?",
          "Genau, der Reichsrat. Über ihn wirkten die Länder bei den Gesetzen mit.")],
        [("hVolk", "Volk"), ("hRT", "Reichstag"), ("hRP", "Reichspräsident"), ("hRG", "Reichsregierung"), ("hRR", "Reichsrat")],
        "Alles gefunden. Du kennst jetzt den Aufbau der Weimarer Verfassung.",
        "Schaubild der Verfassung", ["fachwissen"], tag="Schaubild", titel="Suchauftrag im Schaubild")
    + m.zuord("grundrechte",
        [("demo", "Demokratie und Wahlen"), ("gleich", "Gleichheit"), ("frei", "Freiheitsrechte")],
        [("Art. 1: „Die Staatsgewalt geht vom Volke aus.“", "demo"),
         ("Art. 22: Die Abgeordneten werden „in allgemeiner, gleicher, unmittelbarer und geheimer Wahl“ gewählt.", "demo"),
         ("Art. 109: „Männer und Frauen haben grundsätzlich dieselben staatsbürgerlichen Rechte und Pflichten.“", "gleich"),
         ("Art. 109: „Alle Deutschen sind vor dem Gesetze gleich.“", "gleich"),
         ("Art. 118: Jeder hat das Recht, „seine Meinung durch Wort, Schrift, Druck, Bild oder in sonstiger Weise frei zu äußern.“", "frei"),
         ("Art. 123: Alle haben das Recht, „sich ohne Anmeldung oder besondere Erlaubnis friedlich und unbewaffnet zu versammeln.“", "frei")],
        "Richtig. Die Verfassung von 1919 enthielt einen großen Teil mit Grundrechten. Viele davon findest du heute im Grundgesetz wieder.",
        "Frage: Geht es um Wahlen und Volk, um gleiche Rechte für alle oder um Freiheiten des Einzelnen?",
        "Grundrechte der Verfassung", ["quellenarbeit", "fachwissen"], tag="Verfassungstext",
        hilfe="Wahlen und Volk: Demokratie. „Gleich“ und Männer und Frauen: Gleichheit. Meinung und Versammlung: Freiheitsrechte.",
        intro='<p><strong>Auftrag:</strong> Die Karten enthalten wörtliche Auszüge aus der Verfassung. Ordne sie zu.</p>'))

m.section("bilanz", "Chancen und Belastungen", "Chancen und Belastungen",
    '<p>Die junge Republik brachte vielen Menschen neue Rechte. Schon im November 1918 wurde der <strong>Achtstundentag</strong> eingeführt. 1920 erhielten Beschäftigte in größeren Betrieben gewählte <strong>Betriebsräte</strong>. 1927 kam die <strong>Arbeitslosenversicherung</strong>. Die Republik trug aber auch schwere Lasten: die Folgen des verlorenen Krieges und viele Gegner im eigenen Land. Auch die Verfassung hatte Schwachstellen.</p>'
    + m.zuord("chancen",
        [("chance", "Chance für die Demokratie"), ("last", "Belastung oder Schwachstelle")],
        [("Frauen dürfen wählen und gewählt werden.", "chance"),
         ("Grundrechte schützen Meinungs- und Versammlungsfreiheit.", "chance"),
         ("Achtstundentag, Betriebsräte und Arbeitslosenversicherung verbessern das Leben vieler Arbeiter.", "chance"),
         ("Der Reichspräsident kann mit Notverordnungen am Parlament vorbei regieren.", "last"),
         ("Ohne Mindestanteil für den Einzug ins Parlament sitzen sehr viele kleine Parteien im Reichstag. Mehrheiten sind schwer zu finden.", "last"),
         ("Viele Richter, Beamte und Offiziere aus dem Kaiserreich lehnen die Republik ab.", "last")],
        "Richtig. Die Republik bot echte Chancen, hatte aber auch Schwachstellen. Ob die Chancen genutzt wurden, hing davon ab, wie die Menschen und Politiker handelten.",
        "Frage bei jeder Karte: Stärkt das die Demokratie und die Rechte der Menschen, oder macht es sie verwundbar?",
        "Chancen und Belastungen", ["ursachen_folgen", "historisches_urteil"], tag="Abwägen",
        intro='<p><strong>Auftrag:</strong> Ordne jede Karte zu.</p>')
    + m.mc("sicht", "P1. Wie sahen wohl eine junge Arbeiterin in einer Textilfabrik und ein ehemaliger Offizier des kaiserlichen Heeres die neue Republik im Jahr 1919?",
        [("a", "Beide waren gleich begeistert, denn alle wollten die Demokratie."),
         ("b", "Die Arbeiterin konnte zum ersten Mal wählen und hatte kürzere Arbeitszeiten. Sie sah vielleicht Chancen. Der Offizier hatte Ansehen und oft seine Stelle verloren, das Heer wurde verkleinert. Er lehnte die Republik vielleicht ab."),
         ("c", "Die Arbeiterin lehnte die Republik ab, weil Frauen nicht wählen durften.")],
        "b",
        {"a": "Nicht ganz. Die Republik hatte begeisterte Anhänger, aber auch viele Gegner. Wer im Kaiserreich viel Ansehen hatte, verlor oft.",
         "b": "Genau. Wie Menschen die Republik sahen, hing auch davon ab, was sie gewannen oder verloren. Wichtig: Das sind wahrscheinliche Sichtweisen, keine festen Regeln. Es gab auch Offiziere, die die Republik unterstützten.",
         "c": "Das stimmt nicht. Frauen durften seit 1918 wählen. Das Wahlrecht wurde im November 1918 eingeführt."},
        "Sichtweisen auf die Republik", ["perspektivitaet"], tag="Perspektivwechsel")
    + m.text("gg", "Weiterdenken: Das Grundgesetz von 1949 hat aus Weimar gelernt. Es gibt zum Beispiel eine Fünf-Prozent-Hürde, und der Bundespräsident hat kein Notverordnungsrecht. Erkläre, welche Schwachstelle von Weimar damit jeweils vermieden werden soll.",
        "Die Fünf-Prozent-Hürde soll verhindern, dass ...",
        dict(min=70, worte=15, need=2, saetze=2, gruppen=[
            dict(w=["partei", "splitter", "mehrheit", "zersplitter", "kleine"], miss="Erkläre, was die Fünf-Prozent-Hürde mit den vielen kleinen Parteien zu tun hat."),
            dict(w=["notverordnung", "artikel 48", "art. 48", "prasident", "parlament vorbei", "ohne parlament", "macht"], miss="Erkläre auch, warum der Bundespräsident keine Notverordnungen mehr erlassen darf.")],
            ok="Sehr gut. Du verbindest Weimar mit unserer Gegenwart. Die Mütter und Väter des Grundgesetzes haben genau diese Lehren gezogen."),
        "Weiterdenken Grundgesetz", ["historisches_urteil"], tag="Weiterdenken · Gegenwartsbezug"))

mission = f'''<section class="card" id="mission">
<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 004</span>
 <p><strong>Ausgangspunkt:</strong> Weil die Weimarer Republik 1933 endete, hört man oft: <em>„Die Weimarer Demokratie war von Anfang an zum Scheitern verurteilt. Sie hatte nie eine Chance.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche die erste Wahl, die Verfassung, die erste Rede einer Frau im Parlament und die Lasten der Republik. Am Ende beurteilst du die Aussage.</p>
</div>
<p><strong>Zum Einstieg:</strong> Am Sonntag, dem 19. Januar 1919, standen vor vielen Wahllokalen lange Schlangen. Darunter waren Millionen Frauen, die zum ersten Mal in ihrem Leben wählen durften. Für deine Urgroßmütter oder Ururgroßmütter war das ein historischer Tag.</p>
{chronos("Achtung, Denkfalle: Wer das Ende einer Geschichte kennt, hält es leicht für unvermeidlich. Die Menschen 1919 kannten das Ende nicht. Für sie war die Zukunft offen.")}
<p><strong>Leitfrage:</strong> Welche Chancen bot die Weimarer Demokratie?</p>
</section>'''

diag = diag_section(m, [
    ("d1", "Vermutung", "D1. Warum heißt die erste deutsche Demokratie „Weimarer Republik“?",
     [("a", "Weil die Nationalversammlung 1919 in der Stadt Weimar tagte"), ("b", "Weil der erste Präsident Weimar hieß"), ("c", "Weil Weimar die Hauptstadt war")], "a"),
    ("d2", "Richtig oder falsch", "D2. In der Weimarer Republik durften Frauen wählen.",
     [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "r"),
    ("d3", "Vermutung", "D3. Wer war der erste Reichspräsident der Weimarer Republik?",
     [("a", "Paul von Hindenburg"), ("b", "Friedrich Ebert"), ("c", "Wilhelm II.")], "b")],
    dict(alle="Drei von drei. Du hast gutes Vorwissen. Der Lernweg Weiterdenken bietet dir eine zusätzliche Aufgabe.",
         fast="Zwei von drei. Eine gute Grundlage. Im Modul vertiefst du dein Wissen.",
         wenig="Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir zusätzliche Hilfen.",
         extra=[dict(n="d3", v="a", m="Hindenburg wurde erst 1925 Reichspräsident, nach dem Tod Friedrich Eberts.")]))

gloss = glossar_section([
    ("Nationalversammlung", "Das 1919 gewählte Parlament, das die Verfassung der Weimarer Republik ausarbeitete."),
    ("Verfassung", "Das wichtigste Gesetz eines Staates. Sie regelt, wer welche Macht hat und welche Rechte die Menschen haben."),
    ("Grundrechte", "Rechte, die jeder Mensch gegenüber dem Staat hat, zum Beispiel Meinungsfreiheit."),
    ("Frauenwahlrecht", "Das Recht von Frauen, zu wählen und gewählt zu werden. In Deutschland eingeführt im November 1918."),
    ("Verhältniswahl", "Jede Partei bekommt so viele Sitze, wie es ihrem Anteil an den Stimmen entspricht."),
    ("Reichspräsident", "Staatsoberhaupt der Weimarer Republik, direkt vom Volk für sieben Jahre gewählt."),
    ("Notverordnung (Artikel 48)", "Eine Anordnung des Reichspräsidenten in einer Notlage, die ohne Beschluss des Reichstags gilt."),
    ("Misstrauen", "Der Reichstag erklärt, dass er der Regierung nicht mehr vertraut. Dann muss sie zurücktreten."),
    ("Sozialstaat", "Ein Staat, der Menschen gegen Risiken wie Arbeitslosigkeit, Krankheit und Alter absichert."),
    ("Fünf-Prozent-Hürde", "Regel im heutigen Bundestagswahlrecht: Eine Partei braucht in der Regel mindestens fünf Prozent der Stimmen, um ins Parlament zu kommen.")],
    ["Marie Juchacz, Rede in der Nationalversammlung, 19. Februar 1919, zitiert nach: Deutscher Bundestag, Textarchiv „19. Februar 1919: Marie Juchacz“.",
     "Verfassung des Deutschen Reiches vom 11. August 1919, Artikel 1, 22, 25, 48, 54, 109, 118, 123, wörtlich zitiert (amtlicher Text, gemeinfrei, zum Beispiel bei documentArchiv.de).",
     "Wahl vom 19. Januar 1919: Wahlbeteiligung 82,3 Prozent der Frauen und 82,4 Prozent der Männer; 37 Frauen gewählt (8,7 Prozent), mit Nachrückerinnen 41; nach: Bundeszentrale für politische Bildung, „Die Auswirkungen des Frauenwahlrechts in der Weimarer Republik“.",
     "Achtstundentag November 1918, Betriebsrätegesetz 1920, Gesetz über Arbeitsvermittlung und Arbeitslosenversicherung 1927.",
     "Das Schaubild ist eine eigene vereinfachte Zeichnung. Die Sichtweisen im Perspektivwechsel sind erdachte Beispiele (Darstellung)."])

lc = lerncheck_section(["Ich kann den Aufbau der Weimarer Verfassung mit Reichstag, Reichspräsident und Volk erklären.",
                        "Ich kann neue Rechte nennen, die die Weimarer Republik brachte.",
                        "Ich kann Chancen und Schwachstellen der Weimarer Demokratie gegeneinander abwägen."])

absch = abschluss_section(m, "Abschlussmission: Dein Urteil",
    '<p>Die Aussage lautete: <em>„Die Weimarer Demokratie war von Anfang an zum Scheitern verurteilt. Sie hatte nie eine Chance.“</em></p>',
    "Wie beurteilst du diese Aussage?",
    [("a", "Sie stimmt. Die Republik hatte nur Schwächen und keine Stärken."),
     ("b", "Sie stimmt so nicht. Die Republik bot echte Chancen: Wahlrecht für alle, Grundrechte und soziale Fortschritte. Sie hatte aber auch Belastungen und Schwachstellen. Ihr Scheitern war nicht vorherbestimmt."),
     ("c", "Die Republik war perfekt. Sie ist nur durch Zufall gescheitert.")],
    ["b"],
    {"a": "Denk an das Frauenwahlrecht und die Grundrechte. Wähle noch einmal.",
     "b": "Gut abgewogen. Du siehst Chancen und Belastungen. Begründe das jetzt in A2.",
     "c": "Auch das ist zu einfach. Denk an Artikel 48 und an die vielen Gegner der Republik. Wähle noch einmal."},
    "Beurteile in drei bis fünf Sätzen, welche Chancen die Weimarer Demokratie bot. Nenne mindestens zwei Chancen und eine Belastung oder Schwachstelle.",
    "Die Weimarer Demokratie bot Chancen, zum Beispiel ...",
    "„Eine große Chance war ..., weil ...“ · „Außerdem ...“ · „Eine Schwachstelle war jedoch ..., deshalb ...“",
    dict(min=90, worte=20, need=2, saetze=3, gruppen=[
        dict(w=["frauenwahl", "frauen", "wahlrecht", "grundrecht", "meinungsfrei", "versammlung", "achtstunden", "betriebsrat", "arbeitslosenversicherung", "gleich", "wahlen"], miss="Nenne mindestens zwei Chancen, zum Beispiel das Frauenwahlrecht oder die Grundrechte."),
        dict(w=["artikel 48", "art. 48", "notverordnung", "prasident", "partei", "gegner", "richter", "beamte", "offizier", "schwach", "belast", "versailles", "krieg"], miss="Nenne auch eine Belastung oder Schwachstelle, zum Beispiel Artikel 48.")],
        ok="Sehr gut. Du wägst Chancen und Schwachstellen ab und kommst zu einem begründeten Urteil."))

build(m, "Untersuchung starten",
      ["Du lernst die erste demokratische Wahl in Deutschland kennen.",
       "Du wertest die erste Rede einer Frau im Parlament als Quelle aus.",
       "Du erklärst den Aufbau der Weimarer Verfassung.",
       "Du arbeitest mit Grundrechten im Wortlaut der Verfassung.",
       "Du wägst Chancen und Schwachstellen der Republik ab."],
      mission, diag, gloss, lc, absch,
      "Alles bereit. Es geht weiter mit dem Auftrag.")
