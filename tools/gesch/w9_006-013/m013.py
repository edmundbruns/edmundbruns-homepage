# -*- coding: utf-8 -*-
import sys; sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/gesch/w9_006-013')
from common import *

M = Modul('013', 'Wie sah Widerstand gegen den Nationalsozialismus aus?', 'Nationalsozialismus und Zweiter Weltkrieg')

mission = '''<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 013</span>
 <p><strong>Ausgangspunkt:</strong> Ein Schüler meint: <em>„Widerstand gegen Hitler war sinnlos. Er hat ja nichts gebracht, Hitler wurde nicht gestürzt.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche, welche Formen von Widerstand es gab, wer ihn leistete und welche Folgen er hatte. Am Ende beurteilst du die Aussage des Schülers.</p>
</div>
<p><strong>Zum Einstieg:</strong> Stell dir vor, in deiner Klasse wird jemand ständig ausgegrenzt. Die meisten schauen weg. Was braucht es, damit jemand etwas sagt oder hilft? Und was, wenn dafür nicht nur Ärger droht, sondern Gefängnis oder Tod? Im Nationalsozialismus stellten sich Menschen genau diese Frage.</p>
''' + chronos('Widerstand hatte viele Gesichter: ein verweigerter Gruß, ein Versteck für verfolgte Nachbarn, ein Flugblatt, eine Bombe. Achte darauf, was die Menschen riskierten und warum sie es trotzdem taten.') + '''
<p><strong>Leitfrage:</strong> Wie sah Widerstand gegen den Nationalsozialismus aus?</p>'''

diag_html = diag_fragen([
    ('d1', 'Vorwissen', 'D1. Wofür sind Sophie und Hans Scholl bekannt?', [('a', 'Sie verteilten als Studierende in München Flugblätter gegen das NS-Regime.'), ('b', 'Sie waren Minister in Hitlers Regierung.'), ('c', 'Sie erfanden das Radio.')]),
    ('d2', 'Richtig oder falsch', 'D2. Am 20. Juli 1944 versuchten Offiziere, Hitler mit einer Bombe zu töten.', [('r', 'Das stimmt'), ('f', 'Das stimmt nicht')]),
    ('d3', 'Vermutung', 'D3. Was drohte Menschen, die Widerstand leisteten?', [('a', 'Gefängnis, Konzentrationslager oder Todesstrafe'), ('b', 'Eine kleine Geldstrafe'), ('c', 'Gar nichts, es herrschte Meinungsfreiheit')]),
])
diag = {"fragen": [{"n": "d1", "r": "a"}, {"n": "d2", "r": "r"}, {"n": "d3", "r": "a"}],
        "alle": "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
        "fast": "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
        "wenig": "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
        "extra": [{"n": "d3", "v": "c", "m": "Ein Hinweis: Im NS-Staat gab es keine Meinungsfreiheit. Die Geheime Staatspolizei (Gestapo) verfolgte jede Kritik."}]}

sec_formen = '''<section class="card" id="formen">
<h2>Viele Formen von Widerstand</h2>
<p>Die meisten Deutschen passten sich an oder unterstützten das Regime. Nur eine kleine Minderheit leistete Widerstand. Historiker unterscheiden verschiedene Stufen: vom Nicht-Mitmachen im Alltag über Hilfe für Verfolgte und offenen Protest bis zum Versuch, das Regime zu stürzen. Je weiter jemand ging, desto größer war die Gefahr.</p>
''' + M.zuord('form', 'Zuordnen', 'Ordne jedes Beispiel einer Form des Widerstands zu.', [
    ('alltag', 'Nicht mitmachen im Alltag'), ('hilfe', 'Verfolgten helfen'), ('protest', 'Öffentlich protestieren'), ('sturz', 'Das Regime stürzen wollen')], [
    ('Jugendliche treffen sich lieber in eigenen Gruppen als in der Hitlerjugend, zum Beispiel die Edelweißpiraten.', 'alltag'),
    ('Jemand vermeidet den Hitlergruß und kauft weiter bei jüdischen Händlern.', 'alltag'),
    ('Eine Familie versteckt jüdische Nachbarn in ihrer Wohnung.', 'hilfe'),
    ('Der Unternehmer Oskar Schindler bewahrt über 1000 jüdische Zwangsarbeiter vor der Ermordung.', 'hilfe'),
    ('Bischof von Galen verurteilt 1941 in einer Predigt öffentlich den Mord an Kranken.', 'protest'),
    ('Studierende der „Weißen Rose“ verteilen Flugblätter.', 'protest'),
    ('Georg Elser baut 1939 eine Bombe gegen Hitler.', 'sturz'),
    ('Offiziere planen am 20. Juli 1944 einen Staatsstreich.', 'sturz')],
    'Richtig zugeordnet. Widerstand begann oft im Kleinen. Manche Grenzen sind fließend: Die Flugblätter der Weißen Rose riefen auch zum Sturz des Regimes auf.',
    'Frage dich: Geht es um das eigene Verhalten, um Hilfe für andere, um öffentliche Kritik oder um einen Umsturz?', 'Formen des Widerstands',
    ['fachwissen', 'perspektivitaet'], zcls='z4',
    hilfe='Verstecken und retten: Verfolgten helfen. Predigt und Flugblätter: öffentlich protestieren. Bombe und Staatsstreich: das Regime stürzen wollen.') + '''
</section>'''

sec_menschen = '''<section class="card" id="menschen">
<h2>Menschen, die sich entschieden</h2>
<div class="grid2">
 <div class="task"><span class="tag">Lebensgeschichte</span><h3>Georg Elser (1903–1945)</h3>
 <p>Georg Elser war Schreiner aus Württemberg. Er erkannte früh, dass Hitler einen Krieg wollte. Allein und ohne Hilfe baute er über Monate eine Zeitbombe in eine Säule des Münchner Bürgerbräukellers ein. Dort sprach Hitler jedes Jahr am 8. November. Am 8. November 1939 explodierte die Bombe um 21.20 Uhr. Hitler hatte den Saal 13 Minuten vorher verlassen. Acht Menschen starben. Elser wurde noch am selben Abend an der Grenze zur Schweiz festgenommen. Er war über fünf Jahre in Haft und wurde am 9. April 1945 im KZ Dachau ermordet.</p></div>
 <div class="task"><span class="tag">Lebensgeschichte</span><h3>Sophie Scholl (1921–1943)</h3>
 <p>Sophie Scholl studierte in München. Mit ihrem Bruder Hans und Freunden gehörte sie zur „Weißen Rose“. Die Gruppe schrieb sechs Flugblätter gegen das NS-Regime und den Krieg. Am 18. Februar 1943 legten Sophie und Hans Flugblätter in der Universität aus. Ein Hausmeister sah sie und rief die Gestapo. Am 22. Februar 1943 verurteilte der Volksgerichtshof sie zum Tod. Noch am selben Tag wurden Sophie, Hans und ihr Freund Christoph Probst hingerichtet. Sophie war 21 Jahre alt.</p></div>
</div>
<p>Am <strong>20. Juli 1944</strong> legte Oberst Claus Schenk Graf von Stauffenberg eine Bombe im Führerhauptquartier „Wolfsschanze“ in Ostpreußen. Hitler wurde nur leicht verletzt. Der Umsturzversuch scheiterte. Stauffenberg und weitere Beteiligte wurden noch in derselben Nacht in Berlin erschossen. In den folgenden Monaten wurden viele weitere Menschen hingerichtet.</p>
''' + M.order('zeit', 'Zeitleiste', 'Bringe die Ereignisse in die richtige Reihenfolge.', [
    'November 1936: Proteste im Oldenburger Münsterland gegen das Entfernen der Schulkreuze',
    '8. November 1939: Georg Elsers Bombe explodiert im Bürgerbräukeller.',
    '3. August 1941: Bischof von Galen predigt in Münster gegen den Mord an Kranken.',
    '22. Februar 1943: Sophie Scholl, Hans Scholl und Christoph Probst werden hingerichtet.',
    '20. Juli 1944: Das Attentat auf Hitler in der „Wolfsschanze“ scheitert.',
    '9. April 1945: Georg Elser wird im KZ Dachau ermordet.'],
    'Richtig. Widerstand gab es während der ganzen NS-Zeit. Die meisten Widerständler bezahlten mit Freiheit oder Leben.',
    'Ordne nach Jahren: 1936, 1939, 1941, 1943, 1944, 1945.', 'Zeitleiste Widerstand', ['zeit_raum'],
    hilfe='Der Protest in Oldenburg war vor dem Krieg. Elser kommt zweimal vor: 1939 und 1945.') + M.mc('warum', 'Ursachen', 'M1. Warum leisteten insgesamt nur wenige Menschen Widerstand? Welche Erklärung ist am vollständigsten?', [
    ('a', 'Viele stimmten dem Regime zu oder profitierten. Andere hatten Angst vor Gestapo, Konzentrationslager und Todesstrafe, auch um ihre Familien. Und wer widersprach, fühlte sich oft allein.'),
    ('b', 'Niemand wusste, was die Nationalsozialisten taten.'),
    ('c', 'Widerstand war verboten, und an Verbote hält man sich immer.')], 'a', {
    'a': 'Genau. Zustimmung, Angst und Vereinzelung wirkten zusammen. Umso bemerkenswerter ist der Mut derer, die trotzdem handelten.',
    'b': 'Nein. Verfolgung, Krieg und Terror waren für alle sichtbar. In Modul 011 hast du gesehen, wie viel öffentlich geschah.',
    'c': 'Nicht ganz. Gerade wenn ein Staat Unrecht befiehlt, kann es richtig sein, nicht zu gehorchen. Heute schützt das Grundgesetz in Artikel 20 sogar ein Widerstandsrecht gegen jeden, der die Demokratie beseitigen will.'},
    'Warum so wenig Widerstand', ['ursachen_folgen', 'perspektivitaet']) + '''
</section>'''

sec_region = '''<section class="card" id="region">
<h2>Protest aus dem katholischen Nordwesten</h2>
<p>Im November 1936 ordnete der Kultusminister des Landes Oldenburg an, die Kreuze aus den Schulen zu entfernen. Im katholischen Oldenburger Münsterland, rund um Cloppenburg und Vechta, protestierten daraufhin Tausende Menschen. Sie schrieben Briefe, sammelten Unterschriften und versammelten sich. Noch im selben Monat nahm die Regierung den Erlass zurück. Dieser „Kreuzkampf“ zeigt: Öffentlicher Protest konnte das Regime zum Nachgeben zwingen, wenn sehr viele mitmachten. Allerdings ging es dabei um die eigene Kirche, nicht um die Verfolgung anderer.</p>
<p>Auch Clemens August Graf von Galen stammte aus dem Oldenburger Münsterland. Er wurde 1878 in Dinklage geboren und war ab 1933 Bischof von Münster. Am 3. August 1941 predigte er in Münster gegen die Ermordung von Kranken und Menschen mit Behinderungen.</p>
<div class="akte">
 <span class="stamp">Quelle</span>
 <blockquote class="q"><p>„Wenn man den Grundsatz aufstellt und anwendet, dass man den ‚unproduktiven‘ Mitmenschen töten darf, dann wehe uns allen, wenn wir alt und altersschwach werden!“</p></blockquote>
 <p class="hint">Clemens August Graf von Galen, Predigt in der Lambertikirche in Münster, 3. August 1941. Auszug, Rechtschreibung angepasst.</p>
</div>
''' + M.mc('galen', 'Quellenarbeit', 'R1. Mit welchem Gedanken versucht Galen seine Zuhörer zu erreichen?', [
    ('a', 'Er macht deutlich: Wenn man Menschen nach ihrem „Nutzen“ bewertet, kann es jeden treffen, auch die Zuhörer selbst im Alter.'),
    ('b', 'Er fordert, dass nur kranke Menschen geschützt werden, andere nicht.'),
    ('c', 'Er lobt die Regierung für ihre Politik.')], 'a', {
    'a': 'Genau. Galen setzt das Wort „unproduktiv“ in Anführungszeichen und zeigt, wie gefährlich dieser Gedanke ist. Abschriften der Predigt wurden heimlich im ganzen Reich verbreitet. Kurz darauf wurde die „Aktion T4“ offiziell beendet.',
    'b': 'Nein. Galen verteidigt den Wert jedes menschlichen Lebens.',
    'c': 'Nein. Die Predigt ist eine scharfe öffentliche Kritik. Das war sehr gefährlich, auch für einen Bischof.'}, 'Galen-Predigt', ['quellenarbeit']) + '''
</section>'''

sec_quelle = '''<section class="card" id="quelle">
<h2>Die Quelle: ein Flugblatt der Weißen Rose</h2>
<p>Im Januar 1943 verteilte die Weiße Rose ihr fünftes Flugblatt mit dem Titel „Aufruf an alle Deutsche!“. Mehrere tausend Exemplare wurden in München und in anderen Städten verteilt, oft heimlich in Briefkästen gelegt oder per Post verschickt. Hier einige Sätze daraus:</p>
<div class="akte">
 <span class="stamp">Quelle</span>
 <blockquote class="q"><p>„Hitler kann den Krieg nicht gewinnen, nur noch verlängern!“</p>
 <p>„Zerreißt den Mantel der Gleichgültigkeit, den Ihr um Euer Herz gelegt!“</p>
 <p>„Wollt Ihr und Eure Kinder dasselbe Schicksal erleiden, das den Juden widerfahren ist?“</p>
 <p>„Freiheit der Rede, Freiheit des Bekenntnisses, Schutz des einzelnen Bürgers vor der Willkür verbrecherischer Gewaltstaaten, das sind die Grundlagen des neuen Europa.“</p></blockquote>
 <p class="hint">Fünftes Flugblatt der „Weißen Rose“, „Aufruf an alle Deutsche!“, Januar 1943, verfasst von Hans Scholl und Alexander Schmorell, überarbeitet von Kurt Huber. Auszüge.</p>
</div>
''' + M.multi('wr', 'Quellenarbeit', 'S1. Was wollten die Verfasser mit dem Flugblatt erreichen? Wähle alle richtigen Aussagen aus.', [
    ('wach', 'Die Leserinnen und Leser sollten aufhören, gleichgültig zu sein.'),
    ('krieg', 'Sie sollten erkennen, dass der Krieg verloren war und nur weiter Opfer forderte.'),
    ('juden', 'Das Flugblatt erinnert an das Verbrechen an den Jüdinnen und Juden.'),
    ('ziel', 'Es nennt Ziele für die Zeit danach: Freiheit und Schutz vor staatlicher Willkür.'),
    ('hitler', 'Es ruft dazu auf, Hitler bis zum Sieg zu unterstützen.')], ['wach', 'krieg', 'juden', 'ziel'],
    'Richtig. Das Flugblatt will wachrütteln, informieren und eine Zukunft zeigen. Die Ziele der Weißen Rose, Freiheit der Rede und Schutz vor Willkür, finden sich heute in unserem Grundgesetz.',
    {'hitler': 'Nein, das Gegenteil steht in der Quelle. „Hitler kann den Krieg nicht gewinnen.“'}, 'Lies jeden Satz einzeln und frage: Was sollen die Leser denken oder tun?',
    'Flugblatt auswerten', ['quellenarbeit']) + M.mc('wr2', 'Quellenkritik', 'S2. Warum ist das Flugblatt eine besonders wertvolle Quelle?', [
    ('a', 'Es stammt direkt aus der Zeit und zeigt, was mutige Menschen 1943 wussten und dachten. Es beweist, dass man das Unrecht erkennen konnte.'),
    ('b', 'Weil es von einem Historiker nach dem Krieg geschrieben wurde.'),
    ('c', 'Weil es die Meinung der meisten Deutschen im Jahr 1943 wiedergibt.')], 'a', {
    'a': 'Genau. Ein Flugblatt von 1943 ist eine Quelle. Ein Schulbuchtext über die Weiße Rose wäre dagegen eine Darstellung.',
    'b': 'Nein. Dann wäre es eine Darstellung. Das Flugblatt ist eine Quelle aus dem Jahr 1943.',
    'c': 'Nein. Die Weiße Rose war eine kleine Minderheit. Das Flugblatt zeigt gerade, dass sie anders dachte als die meisten.'}, 'Quelle und Darstellung', ['quellenarbeit', 'perspektivitaet']) + M.text('q2', 'Weiterdenken · Kontroverse',
    'Q2. Einige Offiziere des 20. Juli 1944 hatten Hitler anfangs unterstützt, manche teilten auch nationalistische oder judenfeindliche Ansichten. Sind sie trotzdem Vorbilder? Wäge ab und begründe.',
    'Einerseits ... Andererseits ... Ich finde, ... weil ...', {"min": 60, "worte": 14, "need": 2, "saetze": 2, "gruppen": [
        {"w": ["einerseits", "andererseits", "aber", "trotzdem", "jedoch", "zwar"], "miss": "Wäge ab: Nenne eine Seite und eine Gegenseite, zum Beispiel mit „einerseits“ und „andererseits“."},
        {"w": ["weil", "denn", "deshalb", "mut", "leben", "riskier", "unterstutz", "vorbild"], "miss": "Begründe dein Urteil mit „weil“ oder „denn“."}],
        "ok": "Gut abgewogen. Auch die Forschung sieht die Männer des 20. Juli heute differenziert: Sie riskierten ihr Leben gegen Hitler, waren aber keine Demokraten im heutigen Sinn. Ein Vorbild muss nicht perfekt sein, man darf es kritisch betrachten."},
    'Weiterdenken 20. Juli', ['historisches_urteil']) + '''
</section>'''

glossar = [
    ('Widerstand', 'Handlungen gegen das NS-Regime, vom Nicht-Mitmachen im Alltag über Hilfe für Verfolgte und offenen Protest bis zum Versuch, Hitler zu stürzen.'),
    ('Gestapo', 'Geheime Staatspolizei. Sie überwachte die Bevölkerung, verhaftete Gegner und folterte sie.'),
    ('Volksgerichtshof', 'Ein Sondergericht für politische Fälle. Er verhängte Tausende Todesurteile, oft nach kurzen Scheinprozessen.'),
    ('Weiße Rose', 'Widerstandsgruppe von Studierenden und einem Professor in München, 1942 und 1943. Sie verfasste sechs Flugblätter.'),
    ('20. Juli 1944', 'Gescheiterter Umsturzversuch von Offizieren und Zivilisten um Claus Schenk Graf von Stauffenberg.'),
    ('Edelweißpiraten', 'Jugendliche, vor allem im Rheinland, die sich der Hitlerjugend entzogen und eigene Gruppen bildeten. Manche leisteten auch aktiven Widerstand.'),
    ('Kreuzkampf', 'Proteste im Oldenburger Münsterland im November 1936 gegen das Entfernen der Kreuze aus den Schulen.'),
    ('Retter', 'Menschen, die Verfolgte versteckten oder ihnen zur Flucht verhalfen. Die Gedenkstätte Yad Vashem ehrt sie als „Gerechte unter den Völkern“.'),
    ('Widerstandsrecht', 'Artikel 20 Absatz 4 des Grundgesetzes gibt allen Deutschen das Recht zum Widerstand gegen jeden, der die demokratische Ordnung beseitigen will, wenn andere Abhilfe nicht möglich ist.'),
]
nachweise = [
    'Fünftes Flugblatt der „Weißen Rose“, Januar 1943, Auszüge; Wortlaut nach German History in Documents and Images.',
    'Clemens August Graf von Galen, Predigt vom 3. August 1941 in St. Lamberti, Münster, Auszug; Wortlaut nach dem Textarchiv der Universität Innsbruck, Rechtschreibung angepasst.',
    'Georg Elser: Anschlag am 8. November 1939, Explosion 21.20 Uhr, Hitler hatte den Saal etwa 13 Minuten vorher verlassen, acht Tote (LeMO, Deutsches Historisches Museum); ermordet am 9. April 1945 im KZ Dachau.',
    'Weiße Rose: Festnahme am 18. Februar 1943, Hinrichtung von Sophie Scholl, Hans Scholl und Christoph Probst am 22. Februar 1943.',
    'Kreuzkampf im Oldenburger Münsterland, November 1936: nach der landesgeschichtlichen Literatur; der Erlass wurde nach den Protesten im selben Monat zurückgenommen.',
    'Grundgesetz, Artikel 20 Absatz 4.',
]
lerncheck = ['Ich kann verschiedene Formen von Widerstand unterscheiden und Beispiele nennen.', 'Ich kann von Menschen erzählen, die Widerstand leisteten, und erklären, was sie riskierten.', 'Ich kann ein Flugblatt der Weißen Rose als Quelle auswerten.']

abs_html = a1_html('<p>Der Schüler meint: <em>„Widerstand gegen Hitler war sinnlos. Er hat ja nichts gebracht, Hitler wurde nicht gestürzt.“</em></p>',
    'A1. Wie beurteilst du die Aussage?', [
        ('a', 'Sie stimmt. Was keinen Erfolg hat, ist sinnlos.'),
        ('b', 'Sie stimmt nicht. Der Sturz gelang zwar nicht, aber Widerstand rettete Menschenleben, erzwang manchmal ein Nachgeben und zeigte, dass man sich gegen Unrecht entscheiden konnte. Er ist bis heute ein Vorbild für unsere Demokratie.'),
        ('c', 'Sie stimmt nicht, denn der Widerstand hat Hitler 1944 gestürzt.')])
abs_cfg = {"ok": ["b"], "fb": {
    "a": "Denk an die Menschen, die von Rettern versteckt wurden, und an den Kreuzkampf. War das sinnlos? Wähle noch einmal.",
    "b": "Gut abgewogen. Du misst Widerstand nicht nur am Umsturz. Begründe das jetzt in A2.",
    "c": "Nein. Hitler überlebte das Attentat vom 20. Juli 1944. Er nahm sich am 30. April 1945 das Leben. Wähle noch einmal."},
    "krit": {"min": 80, "worte": 18, "need": 3, "saetze": 2, "gruppen": [
        {"w": ["elser", "scholl", "weisse rose", "stauffenberg", "20. juli", "galen", "schindler", "edelweiss", "kreuzkampf", "flugblatt"], "miss": "Nenne ein konkretes Beispiel für Widerstand aus dem Modul."},
        {"w": ["gerettet", "retten", "rettete", "leben", "zuruckgenommen", "nachgeben", "beendet", "vorbild", "zeichen", "gewissen", "grundgesetz"], "miss": "Erkläre, was Widerstand bewirkt hat, auch ohne Umsturz."},
        {"w": ["aber", "zwar", "trotzdem", "weil", "deshalb", "scheiterte", "gescheitert", "risiko", "riskier"], "miss": "Wäge ab, zum Beispiel: Der Umsturz scheiterte, aber ... Nutze „aber“, „weil“ oder „deshalb“."}],
        "ok": "Sehr gut begründet. Du zeigst, dass Widerstand mehr war als ein gescheiterter Umsturz. Die Menschen im Widerstand bewiesen, dass es auch in einer Diktatur eine Wahl gab."},
    "a2legend": "A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens ein Beispiel für Widerstand und erkläre, was Widerstand bewirkt hat.",
    "a2ph": "Die Aussage stimmt nicht, weil ..."}

M.build(intro='Ein verweigerter Gruß, ein Versteck, eine Predigt, ein Flugblatt, eine Bombe: Widerstand hatte viele Formen. Nur wenige Menschen wagten ihn, und viele bezahlten mit dem Leben. In diesem Modul lernst du Formen, Menschen und Folgen des Widerstands kennen.',
        ziele=['Du unterscheidest Formen von Widerstand.', 'Du lernst Georg Elser, Sophie Scholl und die Männer des 20. Juli kennen.', 'Du erklärst, warum nur wenige Widerstand leisteten.', 'Du lernst Protest aus unserer Region kennen.', 'Du wertest ein Flugblatt der Weißen Rose aus.'],
        nav=[('formen', 'Formen'), ('menschen', 'Menschen'), ('region', 'Unsere Region'), ('quelle', 'Die Quelle')],
        mission=mission, diag_html=diag_html, diag=diag, sections='\n\n'.join([sec_formen, sec_menschen, sec_region, sec_quelle]),
        glossar=glossar, nachweise=nachweise, lerncheck=lerncheck, abs_html=abs_html, abs_cfg=abs_cfg,
        abs_hint='„Der Sturz Hitlers ist zwar gescheitert, aber ...“ · „Zum Beispiel ...“ · „Deshalb ist der Widerstand bis heute ...“',
        next_text='Weiter geht es mit Modul 014: Warum begann der Zweite Weltkrieg?')
