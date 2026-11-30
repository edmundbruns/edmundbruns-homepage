# -*- coding: utf-8 -*-
import sys; sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/gesch/w9_006-013')
from common import *

M = Modul('011', 'Wie wurden Jüdinnen und Juden verfolgt und ermordet?', 'Nationalsozialismus und Zweiter Weltkrieg')

HILFE = ('<div class="notice privacy"><strong>Wenn dich das Thema beschäftigt:</strong> Was du in diesem Modul liest, kann traurig, wütend oder sprachlos machen. '
         'Das ist eine angemessene Reaktion. Du musst damit nicht allein bleiben. Sprich mit deiner Lehrkraft, mit jemandem aus der Schulsozialarbeit '
         'oder mit einer Person, der du vertraust.</div>')

mission = '''<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 011</span>
 <p><strong>Ausgangspunkt:</strong> Nach 1945 sagten viele Deutsche: <em>„Davon haben wir nichts gewusst.“</em> Eine Schülerin fragt: „Ist der Holocaust plötzlich und ganz im Geheimen geschehen?“</p>
 <p><strong>Dein Auftrag:</strong> Untersuche, wie aus Ausgrenzung Schritt für Schritt Völkermord wurde. Lerne Menschen kennen, die verfolgt und ermordet wurden. Am Ende beantwortest du die Frage der Schülerin mit einem begründeten Urteil.</p>
</div>
<p><strong>Zum Einstieg:</strong> Etwa sechs Millionen Jüdinnen und Juden aus ganz Europa wurden zwischen 1941 und 1945 ermordet. Diese Zahl ist so groß, dass man sie kaum begreifen kann. Hinter jeder einzelnen Zahl steht ein Mensch: ein Kind, das zur Schule ging, eine Mutter, ein Großvater, ein Nachbar. In diesem Modul begegnest du einigen von ihnen.</p>
''' + chronos('In diesem Modul geht es um das größte Verbrechen der deutschen Geschichte. Ich begleite dich ruhig und sachlich. Nimm dir Zeit. Du darfst Pausen machen. Wenn dich etwas belastet, sprich mit deiner Lehrkraft oder der Schulsozialarbeit.') + '''
<p><strong>Leitfrage:</strong> Wie wurden Jüdinnen und Juden verfolgt und ermordet?</p>'''

diag_html = diag_fragen([
    ('d1', 'Vorwissen', 'D1. Was bedeutet das hebräische Wort „Shoah“?', [('a', 'Katastrophe, großes Unglück. Es bezeichnet den Völkermord an den europäischen Jüdinnen und Juden.'), ('b', 'Es ist der Name eines Konzentrationslagers.'), ('c', 'Es ist ein jüdischer Feiertag.')]),
    ('d2', 'Richtig oder falsch', 'D2. Die systematische Ermordung der Jüdinnen und Juden begann gleich 1933, als Hitler an die Macht kam.', [('r', 'Das stimmt'), ('f', 'Das stimmt nicht')]),
    ('d3', 'Vorwissen', 'D3. Ab wann mussten Jüdinnen und Juden in Deutschland einen gelben Stern an der Kleidung tragen?', [('a', 'Ab September 1941'), ('b', 'Ab Januar 1933'), ('c', 'Erst nach 1945')]),
])
diag = {"fragen": [{"n": "d1", "r": "a"}, {"n": "d2", "r": "f"}, {"n": "d3", "r": "a"}],
        "alle": "Du bringst schon Wissen mit. Im Modul vertiefst du es.",
        "fast": "Du bringst schon Wissen mit. Im Modul gehst du den Fragen genauer nach.",
        "wenig": "Du hast # von drei getroffen. Das ist in Ordnung. Genau dafür ist dieses Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
        "extra": [{"n": "d2", "v": "r", "m": "Ein Hinweis vorab: Ab 1933 wurden Jüdinnen und Juden ausgegrenzt, entrechtet und verfolgt. Der planmäßige Massenmord begann 1941. Wie es dazu kam, untersuchst du im Modul."}]}

sec_stufen = '''<section class="card" id="stufen">
<h2>Von der Ausgrenzung zum Völkermord</h2>
<p>In Modul 010 hast du gesehen, wie Jüdinnen und Juden ab 1933 ausgegrenzt und entrechtet wurden. 1933 lebten etwa eine halbe Million Jüdinnen und Juden in Deutschland. Bis 1939 floh etwa die Hälfte von ihnen ins Ausland. Wer blieb, verlor Arbeit, Besitz und Rechte. Mit dem Krieg ab 1939 kamen Millionen Jüdinnen und Juden in den von Deutschland besetzten Ländern unter deutsche Herrschaft. Aus Verfolgung wurde Mord.</p>
''' + M.order('weg', 'Zeitleiste', 'Bringe die Schritte in die richtige zeitliche Reihenfolge.', [
    '1933: Boykott jüdischer Geschäfte und Entlassung jüdischer Beamter',
    '1935: Die Nürnberger Gesetze nehmen Jüdinnen und Juden die vollen Bürgerrechte.',
    'November 1938: Novemberpogrom. Synagogen brennen, Menschen werden ermordet und verschleppt.',
    'Ab 1939/40: In Polen werden Jüdinnen und Juden in Ghettos eingesperrt.',
    'Ab Juni 1941: Nach dem Überfall auf die Sowjetunion erschießen deutsche Einheiten Hunderttausende Jüdinnen und Juden.',
    'Ab Oktober 1941: Jüdinnen und Juden aus Deutschland werden in den Osten deportiert.',
    '20. Januar 1942: Auf der Wannsee-Konferenz besprechen hohe Beamte und SS-Führer die Organisation des Massenmords.',
    '27. Januar 1945: Soldaten der Roten Armee befreien die Überlebenden in Auschwitz.'],
    'Richtig. Die Verfolgung verschärfte sich Schritt für Schritt. Jeder Schritt war eine Entscheidung von Menschen, und an jedem Schritt waren viele beteiligt. Der 27. Januar ist heute in Deutschland der Tag des Gedenkens an die Opfer des Nationalsozialismus.',
    'Ordne nach Jahren. Bei 1941 hilft der Monat: Juni kommt vor Oktober.', 'Stufen der Verfolgung', ['zeit_raum', 'ursachen_folgen'],
    hilfe='Ausgrenzung (1933, 1935), Gewalt (1938), Ghettos (1939/40), Massenmord (1941, 1942), Befreiung (1945).') + '''
<div class="merk"><b class="k">Merke</b>Der Holocaust geschah nicht auf einmal. Ausgrenzung, Entrechtung, Raub, Vertreibung, Ghettos, Deportation und Mord folgten aufeinander. Historiker sprechen von einer schrittweisen Radikalisierung.</div>
</section>'''

sec_region = '''<section class="card" id="region">
<h2>Auch in unserer Region</h2>
<p>Im Frühjahr 1940 zwang die Gestapo die jüdischen Familien im Land Oldenburg und in Ostfriesland, ihre Heimat innerhalb weniger Wochen zu verlassen. Die Nationalsozialisten wollten die Region „judenfrei“ machen. Die meisten mussten nach Berlin oder Hamburg ziehen. Dort lebten sie eng zusammengedrängt in sogenannten „Judenhäusern“.</p>
<p>Ein Beispiel ist die Stadt Jever. Im Februar 1940 lebten dort noch 33 Menschen, die von der Vertreibung betroffen waren. Mitte März 1940 mussten die meisten mit dem Zug die Stadt verlassen. Am 19. März 1940 wurde ihr zurückgelassener Besitz öffentlich versteigert. Die Versteigerung war vorher in der Zeitung angekündigt worden. Von diesen 33 Menschen überlebten nur fünf. 26 starben im Ghetto Theresienstadt oder wurden in Vernichtungsstätten im Osten ermordet.</p>
''' + M.multi('jever', 'Perspektive', 'R1. Was zeigt das Beispiel Jever über die Verfolgung? Wähle alle richtigen Aussagen aus.', [
    ('offen', 'Die Vertreibung geschah vor aller Augen, nicht im Verborgenen.'),
    ('profit', 'Nachbarn konnten den Besitz der Vertriebenen günstig kaufen und profitierten so von der Verfolgung.'),
    ('folge', 'Die Vertreibung aus der Heimat war für viele der erste Schritt auf dem Weg in die Ermordung.'),
    ('freiwillig', 'Die jüdischen Familien zogen freiwillig in die Großstädte, weil es dort bessere Arbeit gab.')], ['offen', 'profit', 'folge'],
    'Richtig. Die Verfolgung fand mitten in der Gesellschaft statt. Wer die Anzeige in der Zeitung las oder zur Versteigerung ging, konnte sehen, was geschah.',
    {'freiwillig': 'Nein. Die Gestapo drohte mit Haft und Konzentrationslager. Von Freiwilligkeit kann keine Rede sein.'},
    'Lies den Text noch einmal: Wie erfuhren die Menschen von der Versteigerung?', 'Regionalbeispiel Jever', ['perspektivitaet', 'fachwissen']) + '''
</section>'''

sec_menschen = '''<section class="card" id="menschen">
<h2>Menschen mit Namen und Geschichte</h2>
<p>Die Täter wollten die Ermordeten zu Nummern machen. Wir erinnern an sie als Menschen. Lies die beiden Lebensgeschichten.</p>
<div class="grid2">
 <div class="task"><span class="tag">Lebensgeschichte</span><h3>Anne Frank (1929–1945)</h3>
 <p>Anne wurde am 12. Juni 1929 in Frankfurt am Main geboren. 1934 floh die Familie vor den Nationalsozialisten nach Amsterdam. Nachdem deutsche Truppen die Niederlande besetzt hatten, versteckte sich die Familie ab dem 6. Juli 1942 in einem Hinterhaus. Dort schrieb Anne Tagebuch. Sie wollte Schriftstellerin werden. Am 4. August 1944 wurde das Versteck verraten. Anne wurde nach Auschwitz und dann in das Konzentrationslager <strong>Bergen-Belsen</strong> in Niedersachsen verschleppt. Dort starb sie im Februar oder März 1945 mit 15 Jahren, wenige Wochen vor der Befreiung des Lagers. Ihr Vater Otto Frank überlebte und veröffentlichte 1947 ihr Tagebuch.</p></div>
 <div class="task"><span class="tag">Lebensgeschichte</span><h3>Petr Ginz (1928–1944)</h3>
 <p>Petr wurde am 1. Februar 1928 in Prag geboren. Er las viel, malte und schrieb Romane. Im Oktober 1942 wurde er mit 14 Jahren in das Ghetto Theresienstadt deportiert. Dort gab er mit anderen Jungen heimlich eine Zeitschrift heraus. Sie hieß „Vedem“, auf Deutsch „Wir führen“. Er malte auch ein Bild der Erde, wie man sie vom Mond aus sieht. Im September 1944 wurde Petr nach Auschwitz-Birkenau gebracht und dort ermordet. Er wurde 16 Jahre alt. Seine Schwester Eva überlebte und bewahrte seine Tagebücher.</p></div>
</div>
''' + M.multi('leben', 'Lebensgeschichten auswerten', 'L1. Was zeigen die beiden Lebensgeschichten? Wähle alle richtigen Aussagen aus.', [
    ('kinder', 'Auch Kinder und Jugendliche wurden verfolgt und ermordet, nur weil sie jüdisch waren.'),
    ('europa', 'Die Verfolgung betraf Jüdinnen und Juden in ganz Europa, nicht nur in Deutschland.'),
    ('plaene', 'Beide hatten Begabungen, Pläne und Träume, die ihnen genommen wurden.'),
    ('schuld', 'Beide wurden verfolgt, weil sie gegen Gesetze verstoßen hatten.')], ['kinder', 'europa', 'plaene'],
    'Richtig. Anne und Petr wurden verfolgt, weil die Nationalsozialisten sie als Juden einstuften. Sie hatten nichts getan. Ihre Tagebücher und Bilder erzählen bis heute von ihnen.',
    {'schuld': 'Nein. Sie hatten nichts getan. Der einzige „Grund“ war die rassistische Ideologie der Nationalsozialisten.'},
    'Denke daran, woher Anne und Petr stammten und wie alt sie waren.', 'Lebensgeschichten', ['perspektivitaet', 'fachwissen']) + '''
</section>'''

sec_orte = '''<section class="card" id="orte">
<h2>Wie der Massenmord organisiert wurde</h2>
<p>Ab dem Überfall auf die Sowjetunion im Juni 1941 zogen hinter der Front sogenannte <strong>Einsatzgruppen</strong> der SS und Polizeieinheiten durch die eroberten Gebiete. Oft halfen Soldaten der Wehrmacht und einheimische Helfer. Sie erschossen jüdische Männer, Frauen und Kinder. Allein in der Schlucht von Babyn Jar bei Kiew ermordeten sie am 29. und 30. September 1941 mehr als 33.000 Menschen.</p>
<p>Ab Ende 1941 errichtete die SS im besetzten Polen <strong>Vernichtungslager</strong>: Chełmno, Bełżec, Sobibór und Treblinka. Hier wurden Menschen kurz nach der Ankunft mit Gas ermordet. Im Lagerkomplex <strong>Auschwitz</strong> wurden mehr als eine Million Menschen ermordet, die meisten von ihnen Jüdinnen und Juden aus ganz Europa. Insgesamt schätzt die Forschung die Zahl der ermordeten Jüdinnen und Juden auf etwa 5,6 bis 6 Millionen.</p>
''' + M.zuord('formen', 'Begriffe zuordnen', 'Ordne jede Beschreibung dem passenden Begriff zu.', [
    ('ghetto', 'Ghetto'), ('schuss', 'Massenerschießungen'), ('lager', 'Vernichtungslager')], [
    ('Abgesperrte Stadtviertel, in denen Menschen auf engstem Raum hungern mussten', 'ghetto'),
    ('Viele Menschen starben dort an Hunger, Kälte und Krankheiten, zum Beispiel in Warschau und Łódź.', 'ghetto'),
    ('Einsatzgruppen und Polizeibataillone ermorden Menschen in der Nähe ihrer Wohnorte.', 'schuss'),
    ('Babyn Jar bei Kiew, September 1941', 'schuss'),
    ('Orte, die nur zum Ermorden von Menschen gebaut wurden, zum Beispiel Treblinka', 'lager'),
    ('Menschen werden mit Zügen dorthin deportiert und kurz nach der Ankunft mit Gas ermordet.', 'lager')],
    'Richtig zugeordnet. Der Massenmord war arbeitsteilig organisiert. Beamte, Polizisten, Soldaten, Eisenbahner und viele andere waren beteiligt.',
    'Ghetto: Wohnen unter Zwang. Erschießungen: vor allem in der Sowjetunion ab 1941. Vernichtungslager: Tötung mit Gas nach Deportation.', 'Formen des Massenmords',
    ['fachwissen'], hilfe='Achte auf Signalwörter: „Stadtviertel“ und „Hunger“ beim Ghetto, „erschießen“ und „Einsatzgruppen“, „Gas“ und „Züge“ beim Vernichtungslager.') + '''
</section>'''

sec_quelle = '''<section class="card" id="quelle">
<h2>Die Quelle: die Sprache der Täter</h2>
<p>Am 20. Januar 1942 trafen sich 15 hohe Beamte aus Ministerien und Führer der SS in einer Villa am Wannsee in Berlin. Leiter war Reinhard Heydrich. Sie besprachen, wie die Ermordung der europäischen Jüdinnen und Juden organisiert werden sollte. Adolf Eichmann schrieb das Protokoll. Von 30 Abschriften blieb nur eine erhalten. Sie wurde 1947 in Akten des Auswärtigen Amts gefunden.</p>
<p>Diese Quelle ist ein Dokument der Täter. Wir lesen sie, um ihre Planung und ihre Tarnsprache zu durchschauen. Wir übernehmen ihre Sprache nicht.</p>
<div class="akte">
 <span class="stamp">Quelle</span>
 <blockquote class="q"><p>„Im Zuge dieser Endlösung der europäischen Judenfrage kommen rund 11 Millionen Juden in Betracht […].“</p>
 <p>„Unter entsprechender Leitung sollen im Zuge der Endlösung die Juden in geeigneter Weise im Osten zum Arbeitseinsatz kommen. […] wobei zweifellos ein Großteil durch natürliche Verminderung ausfallen wird. Der allfällig endlich verbleibende Restbestand wird, da es sich bei diesem zweifellos um den widerstandsfähigsten Teil handelt, entsprechend behandelt werden müssen […].“</p></blockquote>
 <p class="hint">Protokoll der Besprechung vom 20. Januar 1942 („Wannsee-Konferenz“), verfasst von Adolf Eichmann. Politisches Archiv des Auswärtigen Amts. Gekürzt.</p>
</div>
''' + M.zuord('tarn', 'Tarnsprache entschlüsseln', 'Was meinten die Täter wirklich? Ordne jedes Tarnwort seiner tatsächlichen Bedeutung zu.', [
    ('mord', 'Bedeutet: Ermordung'), ('tod', 'Bedeutet: Tod durch Zwangsarbeit, Hunger und Erschöpfung'), ('dep', 'Bedeutet: Verschleppung')], [
    ('„Endlösung der Judenfrage“', 'mord'),
    ('„entsprechend behandelt“', 'mord'),
    ('„natürliche Verminderung“', 'tod'),
    ('„im Osten zum Arbeitseinsatz kommen“', 'dep')],
    'Richtig entschlüsselt. Die Täter benutzten harmlos klingende Wörter. So sollten die Verbrechen verschleiert werden, und die Beteiligten mussten das Morden nicht beim Namen nennen.',
    'Überlege: Was geschieht mit Menschen, die „ausfallen“? Was bedeutet „behandelt“ für die Überlebenden der Zwangsarbeit?', 'Tarnsprache', ['quellenarbeit'], zcls='z3',
    hilfe='„Arbeitseinsatz im Osten“ beschreibt die Deportation. „Natürliche Verminderung“ meint das Sterben bei der Zwangsarbeit. „Endlösung“ und „entsprechend behandelt“ meinen Mord.') + M.mc('s2', 'Quellenkritik', 'S2. Was kann uns dieses Protokoll zeigen, und was nicht?', [
    ('a', 'Es zeigt, dass Ministerien und SS den Mord an Millionen Menschen gemeinsam planten und verwalteten. Es zeigt nicht das Leid der Opfer. Dafür brauchen wir Zeugnisse der Verfolgten.'),
    ('b', 'Es zeigt alles, was man über den Holocaust wissen muss.'),
    ('c', 'Es zeigt, dass die Juden tatsächlich nur arbeiten sollten.')], 'a', {
    'a': 'Genau. Täterquellen zeigen Planung und Denken der Täter. Die Stimmen der Opfer, etwa Tagebücher wie das von Anne Frank oder Petr Ginz, und Berichte von Überlebenden ergänzen das Bild.',
    'b': 'Nein. Das Protokoll zeigt nur die Sicht der Täter. Die Opfer kommen darin nur als Zahlen vor.',
    'c': 'Nein. Das ist genau die Tarnsprache. Lies den Satz mit „entsprechend behandelt“ noch einmal.'}, 'Quellenkritik Wannsee', ['quellenarbeit', 'perspektivitaet']) + '''
<div class="notice"><strong>Quelle oder Darstellung?</strong> Das Protokoll von 1942 ist eine <strong>Quelle</strong>: Es stammt aus der Zeit selbst. Die Lebensgeschichten von Anne Frank und Petr Ginz in diesem Modul sind <strong>Darstellungen</strong>: Sie wurden später aus Quellen wie Tagebüchern, Briefen und Akten zusammengestellt. Annes und Petrs Tagebücher selbst sind Quellen.</div>
''' + M.text('q2', 'Weiterdenken · Erinnern heute',
    'Q2. In vielen Orten, auch in Niedersachsen, liegen „Stolpersteine“ im Gehweg. Auf jedem steht der Name eines Menschen, der im Nationalsozialismus verfolgt wurde, vor seinem letzten frei gewählten Wohnort. Warum ist es wichtig, an einzelne Menschen mit Namen zu erinnern und nicht nur an Zahlen? Begründe.',
    'Es ist wichtig, an Menschen mit Namen zu erinnern, weil ...', {"min": 60, "worte": 14, "need": 2, "saetze": 2, "gruppen": [
        {"w": ["name", "mensch", "person", "geschichte", "leben", "zahl", "nachbar", "familie", "wohn", "ort"], "miss": "Gehe auf den Unterschied zwischen Namen und Zahlen ein."},
        {"w": ["weil", "denn", "deshalb", "damit", "dadurch", "sodass"], "miss": "Begründe deine Gedanken mit „weil“, „denn“ oder „damit“."}],
        "ok": "Ein nachdenklicher Gedanke. Namen und Lebensgeschichten zeigen, dass die Opfer Nachbarn waren, mitten unter uns. Erinnern bedeutet, ihnen etwas von ihrer Würde zurückzugeben."},
    'Weiterdenken Erinnern', ['historisches_urteil']) + '''
</section>'''

glossar = [
    ('Holocaust und Shoah', 'Bezeichnungen für den Völkermord an den europäischen Jüdinnen und Juden. „Shoah“ ist hebräisch und bedeutet „Katastrophe“. „Holocaust“ kommt aus dem Griechischen.'),
    ('Antisemitismus', 'Feindschaft gegen Jüdinnen und Juden. Die Nationalsozialisten verbanden ihn mit einer falschen „Rassenlehre“.'),
    ('Deportation', 'Erzwungene Verschleppung von Menschen an einen anderen Ort, hier meist in Ghettos und Lager im Osten.'),
    ('Ghetto', 'Abgesperrtes Wohngebiet, in das Jüdinnen und Juden zwangsweise ziehen mussten. Viele starben dort an Hunger und Krankheiten.'),
    ('Einsatzgruppen', 'Mordeinheiten aus SS und Polizei, die ab 1941 hinter der Front vor allem Jüdinnen und Juden erschossen.'),
    ('Vernichtungslager', 'Lager, die zur Ermordung von Menschen errichtet wurden, etwa Treblinka, Sobibór, Bełżec, Chełmno und Auschwitz-Birkenau.'),
    ('Konzentrationslager (KZ)', 'Lager, in denen Menschen ohne Gerichtsurteil eingesperrt, misshandelt, zur Arbeit gezwungen und oft ermordet wurden, zum Beispiel Bergen-Belsen.'),
    ('Wannsee-Konferenz', 'Besprechung am 20. Januar 1942 in Berlin, bei der Beamte und SS-Führer die Zusammenarbeit beim Massenmord organisierten.'),
    ('Stolpersteine', 'Kleine Gedenktafeln aus Messing im Gehweg, ein Projekt des Künstlers Gunter Demnig. Sie erinnern an einzelne Verfolgte vor ihrem letzten Wohnort.'),
]
nachweise = [
    'Protokoll der Wannsee-Konferenz vom 20. Januar 1942, Politisches Archiv des Auswärtigen Amts, Inland IIg 177; Wortlaut nach German History in Documents and Images, gekürzt.',
    'Zahl der ermordeten Jüdinnen und Juden: Schätzungen der Forschung zwischen etwa 5,6 und 6 Millionen (vgl. LeMO, Deutsches Historisches Museum; Holocaust-Enzyklopädie des USHMM). Auschwitz: mehr als eine Million Ermordete.',
    'Babyn Jar: 29. und 30. September 1941, nach dem Bericht der Täter 33.771 Ermordete (vgl. Bundeszentrale für politische Bildung, 2021).',
    'Jever 1940: nach dem Beitrag „Zwangsvertreibung und Auktion im März 1940“ des Schlossmuseums Jever (33 Betroffene, Auktion am 19. März 1940, fünf Überlebende).',
    'Anne Frank: LeMO-Biografie, Deutsches Historisches Museum. Petr Ginz: Yad Vashem und Holocaust-Enzyklopädien (geboren 1. Februar 1928, Theresienstadt ab Oktober 1942, ermordet in Auschwitz-Birkenau im September 1944).',
    'Erste Deportationen aus Deutschland ab Oktober 1941; Kennzeichnungspflicht mit dem „Judenstern“ ab September 1941.',
]
lerncheck = ['Ich kann die Schritte von der Ausgrenzung bis zum Völkermord in eine Reihenfolge bringen.', 'Ich kann von Menschen erzählen, die verfolgt und ermordet wurden.', 'Ich kann die Tarnsprache der Täter in einer Quelle erkennen.']

abs_html = a1_html('<p>Die Frage der Schülerin lautet: <em>„Ist der Holocaust plötzlich und ganz im Geheimen geschehen?“</em></p>',
    'A1. Wie beantwortest du die Frage?', [
        ('a', 'Ja. Niemand in Deutschland konnte etwas von der Verfolgung bemerken.'),
        ('b', 'Nein. Die Verfolgung verschärfte sich über Jahre und geschah oft öffentlich: Gesetze, Pogrom, Stern, Vertreibung, Versteigerungen. Den Mord in den Lagern versuchten die Täter zu verbergen, doch sehr viele Menschen waren beteiligt, und Nachrichten verbreiteten sich.'),
        ('c', 'Nein. Alle Deutschen kannten jede Einzelheit der Vernichtungslager.')])
abs_cfg = {"ok": ["b"], "fb": {
    "a": "Denk an das Beispiel Jever und an die Zeitleiste. Vieles geschah vor aller Augen. Wähle noch einmal.",
    "b": "Gut abgewogen. Du unterscheidest zwischen dem, was öffentlich war, und dem, was die Täter verbergen wollten. Begründe das jetzt in A2.",
    "c": "Das ist zu pauschal. Die Täter versuchten, die Morde zu tarnen. Was die Einzelnen wussten, war sehr unterschiedlich. Wähle noch einmal."},
    "krit": {"min": 80, "worte": 18, "need": 3, "saetze": 2, "gruppen": [
        {"w": ["schritt", "1933", "1935", "1938", "gesetz", "pogrom", "boykott", "jahre", "stern"], "miss": "Gehe darauf ein, dass die Verfolgung Schritt für Schritt über Jahre geschah."},
        {"w": ["offentlich", "jever", "versteiger", "zeitung", "nachbar", "sehen", "vor aller augen", "deportation", "bahnhof"], "miss": "Nenne ein Beispiel dafür, dass Verfolgung öffentlich sichtbar war, etwa Jever."},
        {"w": ["tarn", "geheim", "verberg", "verschleier", "osten", "lager", "beteilig", "aber", "weil", "deshalb"], "miss": "Erkläre, was die Täter verbergen wollten, und verbinde deine Gedanken mit „aber“, „weil“ oder „deshalb“."}],
        "ok": "Sehr gut begründet. Du zeigst, dass der Holocaust ein langer Prozess mitten in der Gesellschaft war. Die Täter tarnten den Mord, aber viele wussten oder ahnten mehr, als sie nach 1945 zugaben."},
    "a2legend": "A2. Begründe dein Urteil in drei bis fünf Sätzen. Gehe auf die Schritte der Verfolgung, auf ein Beispiel für öffentliche Verfolgung und auf die Tarnung der Täter ein.",
    "a2ph": "Der Holocaust geschah nicht plötzlich, weil ..."}

M.build(intro='Von der Ausgrenzung über Vertreibung und Ghettos bis zum Massenmord: Etwa sechs Millionen Jüdinnen und Juden wurden ermordet. In diesem Modul untersuchst du, wie das geschah, und begegnest Menschen, die verfolgt wurden.',
        ziele=['Du ordnest die Stufen der Verfolgung von 1933 bis 1945.', 'Du lernst ein Beispiel aus unserer Region kennen.', 'Du erzählst von Menschen, die verfolgt und ermordet wurden.', 'Du erklärst, wie der Massenmord organisiert wurde.', 'Du entschlüsselst die Tarnsprache in einer Täterquelle.'],
        nav=[('stufen', 'Stufen der Verfolgung'), ('region', 'In unserer Region'), ('menschen', 'Menschen mit Namen'), ('orte', 'Der Massenmord'), ('quelle', 'Die Quelle')],
        mission=mission, diag_html=diag_html, diag=diag, sections='\n\n'.join([sec_stufen, sec_region, sec_menschen, sec_orte, sec_quelle]),
        glossar=glossar, nachweise=nachweise, lerncheck=lerncheck, abs_html=abs_html + HILFE, abs_cfg=abs_cfg,
        abs_hint='„Die Verfolgung begann schon 1933 mit ...“ · „Zum Beispiel in Jever ...“ · „Die Täter versuchten aber, ...“',
        next_text='Weiter geht es mit Modul 012: Welche Gruppen wurden außerdem verfolgt?',
        ergebnis_extra=HILFE.replace('notice privacy', 'notice privacy" style="margin-top:16px'))
