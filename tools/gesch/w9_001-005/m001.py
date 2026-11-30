# -*- coding: utf-8 -*-
from common import *

m = Modul("001", "Warum begann 1914 ein Weltkrieg?", "Kriegsbeginn 1914",
          "Erster Weltkrieg und Weimarer Republik · Modul 001",
          "Im Sommer 1914 fielen in Sarajevo zwei Schüsse. Fünf Wochen später standen die großen Mächte Europas im Krieg. In diesem Modul untersuchst du, wie es dazu kam: Was war nur der Anlass, und was waren die tieferen Ursachen?",
          "Weiter geht es mit Modul 002: Wie veränderte der Krieg Front und Heimat?",
          bereich="Erster Weltkrieg und Weimarer Republik")

# ---------- Karte Europa 1914 (schematisch) ----------
MITTEL = '#8a7fa3'; ENTENTE = '#d9b77a'; NEUTRAL = '#d7d4cc'; ITAL = '#c9c2d8'
LAENDER = [
    ("lGB", "Großbritannien", ENTENTE, "M120 52 L178 44 L200 92 L210 150 L186 182 L132 178 L142 130 L118 96 Z", [("Groß-", 162, 106), ("britannien", 162, 130)]),
    ("lFR", "Frankreich", ENTENTE, "M168 214 L240 200 L282 214 L296 296 L262 350 L182 346 L160 292 L138 246 Z", [("Frankreich", 222, 282)]),
    ("lBE", "Belgien", NEUTRAL, "M232 172 L276 166 L290 196 L262 202 L236 198 Z", [("Belgien", 252, 190)]),
    ("lDE", "Deutsches Reich", MITTEL, "M296 150 L336 116 L394 112 L404 150 L398 218 L352 232 L306 228 L292 196 Z", [("Deutsches", 348, 166), ("Reich", 348, 192)]),
    ("lOU", "Österreich-Ungarn", MITTEL, "M356 240 L404 226 L474 234 L494 268 L460 300 L404 302 L360 284 Z", [("Österreich-", 424, 258), ("Ungarn", 424, 282)]),
    ("lSE", "Serbien", NEUTRAL, "M466 304 L500 300 L512 340 L480 352 Z", [("Serbien", 492, 374)]),
    ("lIT", "Italien", ITAL, "M298 296 L350 290 L362 314 L348 332 L384 372 L398 402 L378 408 L336 364 L310 334 Z", [("Italien", 300, 380)]),
    ("lRU", "Russland", ENTENTE, "M414 40 L590 30 L590 292 L516 262 L496 228 L410 214 L408 150 L400 108 Z", [("Russland", 512, 140)]),
]
def karte():
    g = []
    for lid, name, col, d, labels in LAENDER:
        t = ''.join(f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{(15 if lid=="lBE" else 18) if lid in ("lBE","lSE","lIT") else 21}" font-weight="700" fill="#1d1b22">{esc(s)}</text>' for s, x, y in labels)
        g.append(f'<g id="{lid}" class="hot" data-task="karte" tabindex="0" role="button" aria-label="{esc(name)}"><path d="{d}" fill="{col}" stroke="#4a4458" stroke-width="2"/>{t}</g>')
    return ('<div class="svgwrap"><svg class="pic" viewBox="100 22 500 400" role="img" aria-label="Schematische Karte der europäischen Großmächte 1914. Mittelmächte: Deutsches Reich und Österreich-Ungarn. Entente: Frankreich, Russland und Großbritannien. Dazu Belgien, Serbien und Italien. Sarajevo liegt im Süden Österreich-Ungarns.">'
            '<rect x="100" y="22" width="500" height="400" fill="#eef3f7"/>'
            + ''.join(g) +
            '<circle cx="452" cy="292" r="6" fill="#9b352d" stroke="#fff" stroke-width="2"/>'
            '<text x="444" y="328" text-anchor="end" font-size="18" font-weight="800" fill="#9b352d">Sarajevo</text>'
            '<text x="108" y="414" font-size="16" fill="#4a4458">Schematisch, ohne genaue Grenzen</text>'
            '</svg></div>'
            '<div class="legendlist" aria-hidden="true"><span style="background:#8a7fa3;color:#fff">Mittelmächte</span><span style="background:#d9b77a">Entente</span><span style="background:#c9c2d8">Italien: im Dreibund, 1914 neutral</span><span style="background:#d7d4cc">neutral oder kleinere Staaten</span></div>')

m.section("ursachen", "Tiefere Ursachen", "Ein Pulverfass: Europa vor 1914",
    '<p>Um 1900 waren die europäischen <strong>Großmächte</strong> reich und mächtig. Sie misstrauten sich aber gegenseitig. Historikerinnen und Historiker nennen vier große Spannungen, die Europa wie ein Pulverfass machten. Ein Funke konnte genügen.</p>'
    '<ul><li><strong>Imperialismus:</strong> Die Großmächte wollten Kolonien und Einfluss in der Welt.</li>'
    '<li><strong>Nationalismus:</strong> Viele hielten die eigene Nation für wertvoller als andere. Völker ohne eigenen Staat wollten einen eigenen Staat.</li>'
    '<li><strong>Wettrüsten:</strong> Armeen und Flotten wurden immer größer.</li>'
    '<li><strong>Bündnisse:</strong> Zwei Lager standen sich gegenüber. Ein Streit zwischen zwei Staaten konnte alle hineinziehen.</li></ul>'
    + m.zuord("ursachen",
        [("imp", "Imperialismus"), ("nat", "Nationalismus"), ("ruest", "Wettrüsten"), ("bund", "Bündnisse")],
        [("Die Großmächte streiten um Kolonien in Afrika und Asien.", "imp"),
         ("Das Deutsche Reich will auch eine Weltmacht mit Kolonien sein.", "imp"),
         ("Viele Menschen halten die eigene Nation für besser als andere.", "nat"),
         ("Serbische Nationalisten wollen alle Südslawen in einem Staat vereinen, auch die in Österreich-Ungarn.", "nat"),
         ("Das Deutsche Reich baut eine große Kriegsflotte, Großbritannien antwortet mit noch mehr Schlachtschiffen.", "ruest"),
         ("Die Armeen werden immer größer. Generäle planen schon im Frieden genau den nächsten Krieg.", "ruest"),
         ("Das Deutsche Reich und Österreich-Ungarn versprechen sich gegenseitige Hilfe.", "bund"),
         ("Frankreich, Russland und Großbritannien rücken in der Entente zusammen.", "bund")],
        "Alles richtig. Diese vier Spannungen erklären, warum aus einem Streit auf dem Balkan schnell ein großer Krieg werden konnte. Sie erklären aber noch nicht, warum er genau 1914 begann.",
        "Lies die Erklärungen über der Aufgabe noch einmal: Geht es um Kolonien, um das eigene Volk, um Waffen oder um Verbündete?",
        "Langfristige Ursachen", ["fachwissen", "ursachen_folgen"],
        hilfe="Kolonien und Weltmacht: Imperialismus. Das eigene Volk: Nationalismus. Flotte und Armee: Wettrüsten. Versprechen zwischen Staaten: Bündnisse.",
        intro='<p><strong>Auftrag:</strong> Ordne jede Karte der passenden Spannung zu.</p>'))

m.section("karte", "Die Bündnisse", "Zwei Lager in Europa",
    '<p>1914 standen sich in Europa zwei Lager gegenüber. Das Deutsche Reich und Österreich-Ungarn bildeten die <strong>Mittelmächte</strong>. Auf der anderen Seite stand die <strong>Entente</strong> aus Frankreich, Russland und Großbritannien. Italien war mit den Mittelmächten im Dreibund verbunden, blieb 1914 aber neutral. 1915 trat es auf der Seite der Entente in den Krieg ein. Russland sah sich als Schutzmacht Serbiens.</p>'
    + karte() +
    m.hot("karte",
        [("lSE", "Suche das Land, dem Österreich-Ungarn nach dem Attentat die Schuld gab.",
          "Richtig, Serbien. Der Attentäter Gavrilo Princip kam aus Bosnien. Er gehörte zu einer Gruppe, die von serbischen Offizieren unterstützt wurde."),
         ("lRU", "Suche die Großmacht, die Serbien beistand und am 30. Juli 1914 ihre ganze Armee mobil machte.",
          "Genau, Russland. Durch die Mobilmachung Russlands wurde aus dem Streit auf dem Balkan ein Krieg der Großmächte."),
         ("lBE", "Suche das neutrale Land, durch das deutsche Truppen im August 1914 nach Frankreich marschierten.",
          "Richtig, Belgien. Der deutsche Kriegsplan sah vor, Frankreich über Belgien schnell zu besiegen. Dafür brach das Deutsche Reich die Neutralität Belgiens."),
         ("lGB", "Suche die Großmacht, die dem Deutschen Reich am 4. August 1914 den Krieg erklärte, weil Belgien angegriffen worden war.",
          "Genau, Großbritannien. Großbritannien hatte die Neutralität Belgiens seit 1839 garantiert.")],
        [(l[0], l[1]) for l in LAENDER],
        "Alle vier Länder gefunden. Du siehst: Durch die Bündnisse waren am Ende fast alle Großmächte beteiligt.",
        "Bündniskarte 1914", ["zeit_raum", "fachwissen"], titel="Suchauftrag auf der Karte"))

m.section("julikrise", "Die Julikrise", "Fünf Wochen bis zum Krieg: die Julikrise",
    '<p>Am 28. Juni 1914 besuchten der österreichische Thronfolger <strong>Franz Ferdinand</strong> und seine Frau <strong>Sophie</strong> die Stadt Sarajevo in Bosnien. Bosnien gehörte damals zu Österreich-Ungarn. Der 19-jährige bosnische Serbe Gavrilo Princip erschoss beide. In den folgenden Wochen, der <strong>Julikrise</strong>, trafen Regierungen in Wien, Berlin, St. Petersburg, Paris und London wichtige Entscheidungen.</p>'
    + m.mc("blanko", "J1. Anfang Juli 1914 versprach die deutsche Regierung Österreich-Ungarn ihre volle Unterstützung, ganz gleich, wie es gegen Serbien vorgehen würde. Man nennt das den „Blankoscheck“. Was bedeutete das?",
        [("a", "Das Deutsche Reich schickte Österreich-Ungarn Geld für den Krieg."),
         ("b", "Österreich-Ungarn konnte hart gegen Serbien vorgehen und sich darauf verlassen, dass das Deutsche Reich auch gegen Russland an seiner Seite steht."),
         ("c", "Das Deutsche Reich verlangte von Österreich-Ungarn, Frieden mit Serbien zu schließen.")],
        "b",
        {"a": "Nicht ganz. Ein Blankoscheck ist eigentlich ein unterschriebener Scheck ohne Betrag. Hier ist das Bild gemeint: ein Versprechen ohne Grenzen. Es ging nicht um Geld.",
         "b": "Richtig. Mit dieser Zusage ermutigte die deutsche Regierung Österreich-Ungarn zu einem harten Kurs. Sie nahm dabei bewusst in Kauf, dass Russland eingreifen könnte.",
         "c": "Nein. Das Gegenteil war der Fall: Das Deutsche Reich drängte nicht zum Frieden, sondern stärkte Österreich-Ungarn den Rücken."},
        "Blankoscheck", ["ursachen_folgen", "fachwissen"], tag="Auswahl mit Erklärung")
    + m.order("julikrise",
        ["Attentat in Sarajevo auf Franz Ferdinand und Sophie",
         "Das Deutsche Reich sichert Österreich-Ungarn bedingungslose Unterstützung zu („Blankoscheck“).",
         "Österreich-Ungarn stellt Serbien ein Ultimatum mit sehr harten Forderungen.",
         "Österreich-Ungarn erklärt Serbien den Krieg.",
         "Russland macht seine gesamte Armee mobil.",
         "Das Deutsche Reich erklärt Russland und Frankreich den Krieg.",
         "Deutsche Truppen marschieren in Belgien ein. Großbritannien erklärt dem Deutschen Reich den Krieg."],
        "Richtig geordnet. Die Daten: 28. Juni, 5. und 6. Juli, 23. Juli, 28. Juli, 30. Juli, 1. und 3. August, 4. August 1914. Jeder Schritt war eine Entscheidung von Menschen. An mehreren Stellen hätte man anders handeln können.",
        "Denke an die Kette: Erst das Attentat, dann die Zusage aus Berlin, dann die Forderungen an Serbien, dann der Krieg auf dem Balkan, dann greifen die Großmächte ein.",
        "Ablauf der Julikrise", ["zeit_raum", "ursachen_folgen"], tag="Zeitleiste",
        intro='<p><strong>Auftrag:</strong> Bringe die Ereignisse der Julikrise in die richtige Reihenfolge. Das früheste Ereignis steht oben.</p>')
    + '<div class="merk"><b class="k">Merke</b>Das Attentat von Sarajevo war der <strong>Anlass</strong> des Krieges, also der Auslöser. Die <strong>Ursachen</strong> lagen tiefer: Imperialismus, Nationalismus, Wettrüsten und Bündnisse. Dazu kamen die Entscheidungen der Regierungen in der Julikrise.</div>')

m.section("sichten", "Wer sah was?", "Perspektivwechsel: Wie sahen die Regierungen die Lage?",
    '<p>Jede Regierung glaubte im Juli 1914, im Recht zu sein. Die folgenden Sätze sind keine Originalzitate. Sie fassen die Haltungen vereinfacht zusammen, so wie sie die Forschung heute beschreibt. Sie sind also eine <strong>Darstellung</strong>.</p>'
    + m.zuord("sichten",
        [("oe", "Regierung Österreich-Ungarns"), ("ru", "Regierung Russlands"), ("de", "Regierung des Deutschen Reichs"), ("gb", "Regierung Großbritanniens")],
        [("Serbien steckt hinter dem Mord. Wenn wir Serbien jetzt nicht bestrafen, verlieren wir unser Ansehen als Großmacht.", "oe"),
         ("Wir lassen Serbien nicht allein. Wir sind die Schutzmacht der slawischen Völker auf dem Balkan.", "ru"),
         ("Wir stehen zu unserem Verbündeten. Wenn Russland mobil macht, müssen wir sofort handeln, sonst geht unser Kriegsplan nicht auf.", "de"),
         ("Wer die Neutralität Belgiens verletzt, bekommt es mit uns zu tun.", "gb")],
        "Alles richtig. Jede Regierung handelte aus ihrer Sicht folgerichtig. Gerade deshalb wurde niemand gebremst. Wer Geschichte verstehen will, muss solche Sichtweisen kennen, auch wenn er sie nicht teilt.",
        "Überlege: Wer wurde angegriffen? Wer war Schutzmacht? Wer hatte einen Kriegsplan? Wer hatte Belgien Schutz versprochen?",
        "Sichtweisen der Regierungen", ["perspektivitaet"], tag="Perspektivwechsel",
        hilfe="Österreich-Ungarn hatte seinen Thronfolger verloren. Russland unterstützte Serbien. Das Deutsche Reich war mit Österreich-Ungarn verbündet. Großbritannien hatte die Neutralität Belgiens garantiert.",
        intro='<p><strong>Auftrag:</strong> Ordne jede Aussage der Regierung zu, deren Sicht sie wiedergibt.</p>'))

QUELLE = '''<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Kaiser Wilhelm II.: Aufruf „An das deutsche Volk“, 6. August 1914.</strong> Der Aufruf wurde in Zeitungen und auf Flugblättern im ganzen Reich verbreitet. 1918 sprach der Kaiser ihn für eine Tonaufnahme noch einmal ein. Auszug nach dieser Tonaufnahme:</p>
 <blockquote class="q">
  <p>„Seit der Reichsgründung ist es durch 43 Jahre mein und meiner Vorfahren heißes Bemühen gewesen, der Welt den Frieden zu erhalten und im Frieden unsere kraftvolle Entwicklung zu fördern. Aber die Gegner neiden uns den Erfolg unserer Arbeit. […] Nun aber will man uns demütigen. Man verlangt, daß wir mit verschränkten Armen zusehen, wie unsere Feinde sich zu tückischem Überfall rüsten. Man will nicht dulden, daß wir in entschlossener Treue zu unserem Bundesgenossen stehen […]. Es muß denn das Schwert nun entscheiden. Mitten im Frieden überfällt uns der Feind. Darum auf zu den Waffen! […] Vorwärts mit Gott, der mit uns sein wird, wie er mit den Vätern war!“</p>
 </blockquote>
 <p class="hint">Wörtlich zitiert, Auslassungen sind mit […] markiert. Worterklärungen: „neiden“ heißt „missgönnen“. „Bundesgenosse“ meint den Verbündeten Österreich-Ungarn. „Tückisch“ heißt „hinterhältig“.</p>
</div>'''

m.section("quelle", "Die Quelle", "Die Quelle: Der Kaiser ruft zum Krieg",
    '<p>Eine <strong>Quelle</strong> stammt aus der Zeit, um die es geht. Eine <strong>Darstellung</strong> ist später entstanden, zum Beispiel ein Schulbuch oder dieses Modul. Bei jeder Quelle fragst du: Wer spricht? Wann? Zu wem? Mit welcher Absicht?</p>'
    + QUELLE
    + '<div class="notice" data-lw="sicher"><strong>Hilfe zur Quellenarbeit:</strong> Wer? Kaiser Wilhelm II. · Wann? 6. August 1914, wenige Tage nach den Kriegserklärungen. · Für wen? Für alle Menschen im Deutschen Reich. · Warum? Er will sie für den Krieg gewinnen.</div>'
    + m.multi("s1", "Q1. Was behauptet der Kaiser in seinem Aufruf? Wähle alle zutreffenden Aussagen aus.",
        [("frieden", "Deutschland habe sich jahrzehntelang um Frieden bemüht."),
         ("ueberfall", "Die Feinde hätten Deutschland mitten im Frieden überfallen."),
         ("treue", "Deutschland müsse treu zu seinem Verbündeten stehen."),
         ("erklaert", "Deutschland habe Russland und Frankreich selbst den Krieg erklärt."),
         ("belgien", "Deutsche Truppen seien in das neutrale Belgien einmarschiert.")],
        ["frieden", "ueberfall", "treue"],
        "Richtig. Der Kaiser stellt Deutschland als friedliches Land dar, das angegriffen wird und sich nur verteidigt.",
        {"erklaert": "Das sagt der Kaiser gerade nicht. Tatsächlich hatte das Deutsche Reich Russland am 1. August und Frankreich am 3. August selbst den Krieg erklärt. Diese Tatsache verschweigt er.",
         "belgien": "Davon steht nichts im Aufruf. Der Einmarsch in Belgien passte nicht zum Bild vom Verteidigungskrieg."},
        "Aussagen der Quelle", ["quellenarbeit"], tipp="Achte nur darauf, was wirklich im Text steht.", tag="Quellenarbeit")
    + m.mc("s2", "Q2. Wie ordnest du diese Quelle ein?",
        [("a", "Sie ist ein sachlicher Bericht, der genau zeigt, wie der Krieg begann."),
         ("b", "Sie ist ein Aufruf mit klarer Absicht: Die Menschen sollen glauben, dass Deutschland sich nur verteidigt, und deshalb geschlossen in den Krieg ziehen."),
         ("c", "Sie ist eine Darstellung, die eine Historikerin heute geschrieben hat.")],
        "b",
        {"a": "Vorsicht. Der Kaiser war selbst beteiligt und wollte überzeugen. Was er verschweigt, zum Beispiel die eigenen Kriegserklärungen, ist genauso wichtig wie das, was er sagt.",
         "b": "Genau. Die Quelle zeigt, wie die Regierung den Krieg rechtfertigte. Sie zeigt nicht, wie der Krieg wirklich begann. Dafür müssen wir sie mit anderen Quellen vergleichen.",
         "c": "Nein. Der Text stammt vom Kaiser selbst aus dem Jahr 1914. Er ist also eine Quelle, keine Darstellung."},
        "Absicht der Quelle", ["quellenarbeit", "perspektivitaet"], tag="Quellenkritik")
    + m.zuord("qd",
        [("q", "Quelle (aus der Zeit selbst)"), ("d", "Darstellung (später entstanden)")],
        [("Aufruf des Kaisers vom 6. August 1914", "q"),
         ("Feldpostkarte eines Soldaten aus dem Jahr 1914", "q"),
         ("Zeitungsartikel vom 2. August 1914", "q"),
         ("Geschichtsbuch eines Historikers aus dem Jahr 2013", "d"),
         ("Dokumentarfilm zum 100. Jahrestag des Kriegsbeginns", "d"),
         ("Dieses Lernmodul", "d")],
        "Richtig unterschieden. Quellen stammen aus der Zeit selbst. Darstellungen deuten die Vergangenheit im Rückblick.",
        "Frage bei jeder Karte: Ist das 1914 entstanden oder viel später?",
        "Quelle oder Darstellung", ["quellenarbeit"], tag="Quelle oder Darstellung?",
        intro='<p><strong>Auftrag:</strong> Ist das eine Quelle oder eine Darstellung?</p>')
    + '<div class="notice warn" data-lw="weiter"><strong>Eine Streitfrage der Forschung:</strong> Wer trug die Verantwortung für den Krieg? Der Hamburger Historiker <strong>Fritz Fischer</strong> vertrat 1961 in seinem Buch „Griff nach der Weltmacht“ die These, die deutsche Führung habe die Hauptverantwortung getragen. Der australische Historiker <strong>Christopher Clark</strong> beschrieb 2012 in „Die Schlafwandler“, wie die Regierungen vieler Staaten Schritt für Schritt in den Krieg hineingingen. Er sieht die Verantwortung bei mehreren Staaten. Beide Bücher sind Darstellungen. Die Diskussion geht bis heute weiter.</div>'
    + m.text("kontro", "Weiterdenken: Fischer sieht die Hauptverantwortung beim Deutschen Reich, Clark bei mehreren Staaten. Welche Sicht überzeugt dich mehr? Begründe mit mindestens einem Ereignis aus der Julikrise.",
        "Mich überzeugt eher ..., weil ...",
        dict(min=70, worte=15, need=2, saetze=2, gruppen=[
            dict(w=["fischer", "clark", "schlafwand", "hauptverantwort", "mehrere", "alle staaten", "viele staaten"], miss="Beziehe dich ausdrücklich auf Fischer oder Clark."),
            dict(w=["blankoscheck", "ultimatum", "mobil", "kriegserkl", "belgien", "attentat", "serbien", "russland", "osterreich"], miss="Nenne ein Ereignis aus der Julikrise als Beleg.")],
            ok="Stark. Du beziehst Stellung und belegst sie mit einem Ereignis. Genau so arbeiten Historikerinnen und Historiker in einer Kontroverse."),
        "Weiterdenken Kontroverse", ["historisches_urteil"], tag="Weiterdenken · Kontroverse"))

mission = f'''<section class="card" id="mission">
<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 001</span>
 <p><strong>Ausgangspunkt:</strong> In einem Video im Netz heißt es: <em>„Zwei Schüsse in Sarajevo haben den Ersten Weltkrieg ausgelöst. Mehr muss man darüber nicht wissen.“</em></p>
 <p><strong>Dein Auftrag:</strong> Prüfe diese Aussage. Untersuche die Spannungen in Europa, die Bündnisse, die Julikrise und eine Quelle aus dem August 1914. Am Ende formulierst du ein eigenes, begründetes Urteil.</p>
</div>
<p><strong>Zum Einstieg:</strong> Anfang August 1914 hingen in allen Städten und Dörfern Plakate mit dem Befehl zur Mobilmachung. Auch aus dem Emsland und aus Ostfriesland zogen junge Männer in den Krieg. Viele glaubten, sie seien Weihnachten wieder zu Hause. Der Krieg dauerte über vier Jahre. Schätzungen zufolge starben etwa 17 Millionen Menschen, Soldaten und Zivilisten. In vielen Orten erinnern bis heute Denkmäler mit langen Namenslisten an die Toten.</p>
{chronos("Hinter jeder Zahl in diesem Modul stehen Menschen und Familien. Wir fragen heute nicht nach Schuldigen, um zu urteilen, wer gut und wer böse war. Wir wollen verstehen, wie es so weit kommen konnte.")}
<p><strong>Leitfrage:</strong> Warum begann 1914 ein Weltkrieg?</p>
</section>'''

diag = diag_section(m, [
    ("d1", "Vermutung", "D1. Wer wurde am 28. Juni 1914 in Sarajevo ermordet?",
     [("a", "Der österreichische Thronfolger Franz Ferdinand und seine Frau Sophie"), ("b", "Der deutsche Kaiser Wilhelm II."), ("c", "Der russische Zar")], "a"),
    ("d2", "Richtig oder falsch", "D2. Im August 1914 waren alle Menschen in Deutschland vom Krieg begeistert.",
     [("r", "Das stimmt"), ("f", "Das stimmt nicht")], "f"),
    ("d3", "Schätzfrage", "D3. Wie viele Menschen starben im Ersten Weltkrieg ungefähr, Soldaten und Zivilisten zusammen?",
     [("a", "Etwa 1 Million"), ("b", "Etwa 17 Millionen"), ("c", "Etwa 100 Millionen")], "b")],
    dict(alle="Drei von drei. Du hast schon gutes Vorwissen. Der Lernweg Weiterdenken bietet dir eine zusätzliche Aufgabe.",
         fast="Zwei von drei. Eine gute Grundlage. Im Modul vertiefst du dein Wissen.",
         wenig="Du hast # von drei getroffen. Das ist völlig in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir zusätzliche Hilfen.",
         extra=[dict(n="d2", v="r", m="Ein Hinweis vorab: Viele jubelten, vor allem in den Großstädten. Es gab aber auch Angst, Sorge und Ende Juli 1914 große Friedenskundgebungen. Auf dem Land war die Stimmung oft eher bedrückt.")]))

gloss = glossar_section([
    ("Anlass und Ursache", "Der Anlass ist der Auslöser eines Ereignisses, zum Beispiel das Attentat von Sarajevo. Ursachen sind die tieferen Gründe, die sich oft über Jahre aufgebaut haben."),
    ("Imperialismus", "Das Streben von Staaten, ihre Macht über andere Länder und Gebiete auszudehnen, zum Beispiel durch Kolonien."),
    ("Nationalismus", "Eine Haltung, die die eigene Nation über andere stellt. Auch der Wunsch eines Volkes nach einem eigenen Staat wird so bezeichnet."),
    ("Wettrüsten", "Staaten rüsten auf, weil sie Angst vor der Rüstung der anderen haben. Dadurch rüsten die anderen wieder weiter auf."),
    ("Mittelmächte und Entente", "Die beiden Lager im Ersten Weltkrieg. Mittelmächte: Deutsches Reich und Österreich-Ungarn, später auch das Osmanische Reich und Bulgarien. Entente: Frankreich, Russland und Großbritannien, später auch Italien, die USA und weitere Staaten."),
    ("Julikrise", "Die Wochen zwischen dem Attentat am 28. Juni und dem Kriegsbeginn Anfang August 1914."),
    ("Blankoscheck", "Die Zusage der deutschen Regierung an Österreich-Ungarn Anfang Juli 1914, es bei jedem Vorgehen gegen Serbien zu unterstützen."),
    ("Ultimatum", "Eine Forderung mit einer kurzen Frist. Wird sie nicht erfüllt, drohen schwere Folgen, zum Beispiel Krieg."),
    ("Mobilmachung", "Ein Staat bereitet seine Armee auf den Krieg vor: Soldaten werden einberufen, Truppen an die Grenzen gebracht."),
    ("Propaganda", "Gezielte Beeinflussung der Menschen durch Worte und Bilder, um sie von einer Sicht zu überzeugen."),
    ("Quelle und Darstellung", "Eine Quelle stammt aus der untersuchten Zeit. Eine Darstellung ist später entstanden und deutet die Vergangenheit.")],
    ["Wilhelm II., Aufruf „An das deutsche Volk“, 6. August 1914, Auszug nach der Tonaufnahme vom 10. Januar 1918 (Stiftung Deutsches Rundfunkarchiv), veröffentlicht in: German History in Documents and Images, Deutsches Historisches Institut Washington.",
     "Daten der Julikrise: Attentat 28. Juni 1914, deutsche Zusage 5. und 6. Juli, Ultimatum 23. Juli, Kriegserklärung Österreich-Ungarns an Serbien 28. Juli, russische Generalmobilmachung 30. Juli, deutsche Kriegserklärungen an Russland 1. August und an Frankreich 3. August, Einmarsch in Belgien und britische Kriegserklärung 4. August 1914.",
     "Zahl der Toten: Schätzungen reichen von etwa 15 bis 20 Millionen, oft genannt werden etwa 17 Millionen Soldaten und Zivilisten.",
     "Fritz Fischer: Griff nach der Weltmacht, 1961. Christopher Clark: Die Schlafwandler, englisch 2012, deutsch 2013. Die Zusammenfassungen der Thesen sind Darstellungen dieses Moduls.",
     "Die Aussagen im Perspektivwechsel sind vereinfachte Zusammenfassungen (Darstellung), keine Zitate. Die Karte ist eine eigene schematische Zeichnung ohne genaue Grenzen."])

lc = lerncheck_section(["Ich kann zwischen Anlass und Ursachen des Ersten Weltkriegs unterscheiden.",
                        "Ich kann den Ablauf der Julikrise mit wichtigen Entscheidungen beschreiben.",
                        "Ich kann den Aufruf des Kaisers als Quelle einordnen und seine Absicht erklären."])

absch = abschluss_section(m, "Abschlussmission: Dein Urteil",
    '<p>Die Aussage aus dem Video lautete: <em>„Zwei Schüsse in Sarajevo haben den Ersten Weltkrieg ausgelöst. Mehr muss man darüber nicht wissen.“</em></p>',
    "Wie beurteilst du diese Aussage?",
    [("a", "Die Aussage stimmt. Ohne das Attentat hätte es keinen Krieg gegeben, mehr gibt es nicht zu sagen."),
     ("b", "Die Aussage greift zu kurz. Das Attentat war der Anlass. Die Ursachen lagen tiefer, und in der Julikrise trafen Regierungen Entscheidungen, die den Krieg auslösten."),
     ("c", "Niemand trug Verantwortung. Der Krieg kam wie ein Unwetter über Europa.")],
    ["b"],
    {"a": "Das Attentat war wichtig, aber es erklärt nicht, warum daraus ein Krieg fast aller Großmächte wurde. Denk an die Bündnisse und an die Julikrise. Wähle noch einmal.",
     "b": "Gut begründet. Du unterscheidest Anlass und Ursachen und siehst die Verantwortung der Regierungen. Begründe das jetzt in A2.",
     "c": "Ein Krieg ist kein Naturereignis. Menschen haben Entscheidungen getroffen, zum Beispiel den Blankoscheck, das Ultimatum und die Kriegserklärungen. Wähle noch einmal."},
    "Erkläre in drei bis fünf Sätzen, warum 1914 ein Weltkrieg begann. Unterscheide Anlass und Ursachen und nenne mindestens eine Entscheidung aus der Julikrise.",
    "Der Anlass war ..., aber die Ursachen lagen tiefer, denn ...",
    "„Der Anlass für den Krieg war ...“ · „Tiefere Ursachen waren ..., weil ...“ · „In der Julikrise entschied ..., deshalb ...“",
    dict(min=90, worte=20, need=3, saetze=3, gruppen=[
        dict(w=["attentat", "sarajevo", "anlass", "franz ferdinand", "mord", "auslos"], miss="Nenne den Anlass des Krieges."),
        dict(w=["imperial", "nationalis", "wettrust", "rustung", "bundnis", "kolonie", "flotte", "ursache"], miss="Nenne mindestens eine tiefere Ursache, zum Beispiel Bündnisse oder Wettrüsten."),
        dict(w=["blankoscheck", "ultimatum", "mobil", "kriegserkl", "belgien", "julikrise", "entscheid"], miss="Nenne eine Entscheidung aus der Julikrise, zum Beispiel den Blankoscheck oder das Ultimatum.")],
        ok="Sehr gut. Du unterscheidest Anlass und Ursachen und verknüpfst sie mit Entscheidungen in der Julikrise. Das ist ein begründetes historisches Urteil."))

build(m, "Ermittlung starten",
      ["Du unterscheidest Anlass und Ursachen des Ersten Weltkriegs.",
       "Du lernst die Bündnisse von 1914 auf einer Karte kennen.",
       "Du ordnest die Ereignisse der Julikrise.",
       "Du vergleichst die Sichtweisen der Regierungen.",
       "Du untersuchst den Aufruf des Kaisers vom August 1914 als Quelle."],
      mission, diag, gloss, lc, absch,
      "Alles bereit. Es geht weiter mit dem Auftrag.")
