# -*- coding: utf-8 -*-
import sys; sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/gesch/w9_006-013')
from common import *

M = Modul('006', 'Wie veränderte die Weltwirtschaftskrise die Politik?', 'Erster Weltkrieg und Weimarer Republik')

mission = '''<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 006</span>
 <p><strong>Ausgangspunkt:</strong> In einem Erklärvideo heißt es: <em>„Die Weltwirtschaftskrise allein hat die Weimarer Republik zerstört.“</em></p>
 <p><strong>Dein Auftrag:</strong> Untersuche, wie aus einer Wirtschaftskrise eine Krise der Demokratie wurde. Am Ende beurteilst du die Aussage aus dem Video.</p>
</div>
<p><strong>Zum Einstieg:</strong> Stell dir vor, dein Vater oder deine Mutter verliert die Arbeit. Ein halbes Jahr später gibt es nur noch wenig Unterstützung vom Amt. Die Miete ist kaum zu bezahlen. Nach 1929 erlebten Millionen Familien in Deutschland genau das. Viele fragten: Wer hilft uns? Und viele verloren das Vertrauen in die Demokratie.</p>
''' + chronos('Ich begleite dich durch die Jahre 1929 bis 1932. Achte darauf, wie Wirtschaft und Politik zusammenhängen. Das ist der Schlüssel zu diesem Modul.') + '''
<p><strong>Leitfrage:</strong> Wie veränderte die Weltwirtschaftskrise die Politik?</p>'''

diag_html = diag_fragen([
    ('d1', 'Vermutung', 'D1. Wo begann die große Wirtschaftskrise im Herbst 1929?', [('a', 'An der Börse in New York (USA)'), ('b', 'In der Reichsbank in Berlin'), ('c', 'In den Kohlegruben im Ruhrgebiet')]),
    ('d2', 'Richtig oder falsch', 'D2. Eine Notverordnung des Reichspräsidenten galt auch ohne Zustimmung des Reichstags.', [('r', 'Das stimmt'), ('f', 'Das stimmt nicht')]),
    ('d3', 'Schätzfrage', 'D3. Wie viele Menschen waren in Deutschland Anfang 1932 als arbeitslos gemeldet?', [('a', 'Etwa 600.000'), ('b', 'Etwa 6 Millionen'), ('c', 'Etwa 60 Millionen')]),
])
diag = {"fragen": [{"n": "d1", "r": "a"}, {"n": "d2", "r": "r"}, {"n": "d3", "r": "b"}],
        "alle": "Drei von drei. Gute Vorkenntnisse. Der Lernweg Weiterdenken passt vielleicht zu dir.",
        "fast": "Zwei von drei. Gute Grundlage. Im Modul gehst du den Fragen genauer nach.",
        "wenig": "Du hast # von drei getroffen. Das ist in Ordnung, genau dafür ist das Modul da. Der Lernweg Sicher werden gibt dir mehr Hilfen.",
        "extra": [{"n": "d3", "v": "c", "m": "Ein Hinweis: Deutschland hatte damals etwa 65 Millionen Einwohner. 60 Millionen Arbeitslose wären fast alle Menschen gewesen."}]}

# Diagramm Arbeitslose
ALQ = [('1928', 1.4), ('1929', 1.9), ('1930', 3.1), ('1931', 4.5), ('1932', 5.6), ('1933', 4.8)]
bars = ''
for i, (j, v) in enumerate(ALQ):
    x = 52 + i * 56; h = v * 26; y = 210 - h
    bars += (f'<rect x="{x}" y="{y:.0f}" width="38" height="{h:.0f}" fill="#4a4458"/>'
             f'<text x="{x+19}" y="{y-6:.0f}" text-anchor="middle" font-size="13" font-weight="800" fill="#1d1b22">{str(v).replace(".", ",")}</text>'
             f'<text x="{x+19}" y="228" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d1b22">{j}</text>')
svg_alq = ('<div class="svgwrap"><svg class="pic" style="max-width:600px;margin:auto" viewBox="0 0 400 262" role="img" aria-label="Säulendiagramm: '
           'Arbeitslose in Deutschland im Jahresdurchschnitt, in Millionen, gerundet. 1928: 1,4. 1929: 1,9. 1930: 3,1. 1931: 4,5. 1932: 5,6. 1933: 4,8.">'
           '<rect width="400" height="262" fill="#fbfaf9"/><text x="200" y="20" text-anchor="middle" font-size="15" font-weight="800" fill="#1d1b22">Arbeitslose in Deutschland</text>'
           '<text x="200" y="38" text-anchor="middle" font-size="12.5" fill="#1d1b22">Jahresdurchschnitt in Millionen, gerundet</text>'
           '<path d="M40 210 H390" stroke="#1d1b22" stroke-width="2"/>' + bars +
           '<text x="200" y="252" text-anchor="middle" font-size="12" fill="#5d5868">Höchststand Anfang 1932: über 6 Millionen gemeldete Arbeitslose</text></svg></div>'
           '<div class="legendlist" aria-hidden="true"><span>Diagramm: eigene Darstellung nach der amtlichen Statistik</span></div>')

# Diagramm Wahlen NSDAP und KPD
W = [('Mai 1928', 2.6, 10.6), ('Sept. 1930', 18.3, 13.1), ('Juli 1932', 37.3, 14.3), ('Nov. 1932', 33.1, 16.9)]
wb = ''
for i, (d, n, k) in enumerate(W):
    x = 50 + i * 88
    hn, hk = n * 3.6, k * 3.6
    wb += (f'<rect x="{x}" y="{200-hn:.0f}" width="30" height="{hn:.0f}" fill="#4a4458"/><text x="{x+15}" y="{194-hn:.0f}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d1b22">{str(n).replace(".", ",")}</text>'
           f'<rect x="{x+34}" y="{200-hk:.0f}" width="30" height="{hk:.0f}" fill="#b6483f"/><text x="{x+49}" y="{194-hk:.0f}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d1b22">{str(k).replace(".", ",")}</text>'
           f'<text x="{x+32}" y="218" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d1b22">{d}</text>')
svg_w = ('<div class="svgwrap"><svg class="pic" style="max-width:600px;margin:auto" viewBox="0 0 400 262" role="img" aria-label="Säulendiagramm: Stimmenanteile bei Reichstagswahlen in Prozent. '
         'NSDAP: Mai 1928 2,6; September 1930 18,3; Juli 1932 37,3; November 1932 33,1. KPD: Mai 1928 10,6; September 1930 13,1; Juli 1932 14,3; November 1932 16,9.">'
         '<rect width="400" height="262" fill="#fbfaf9"/><text x="200" y="20" text-anchor="middle" font-size="15" font-weight="800" fill="#1d1b22">Zwei Parteien gegen die Republik</text>'
         '<text x="200" y="38" text-anchor="middle" font-size="12.5" fill="#1d1b22">Stimmenanteil bei Reichstagswahlen in Prozent</text>'
         '<path d="M30 200 H390" stroke="#1d1b22" stroke-width="2"/>' + wb +
         '<rect x="90" y="236" width="14" height="14" fill="#4a4458"/><text x="110" y="248" font-size="12.5" fill="#1d1b22">NSDAP</text>'
         '<rect x="200" y="236" width="14" height="14" fill="#b6483f"/><text x="220" y="248" font-size="12.5" fill="#1d1b22">KPD</text></svg></div>'
         '<div class="legendlist" aria-hidden="true"><span>Diagramm: eigene Darstellung nach den amtlichen Wahlergebnissen</span></div>')

sec_krise = '''<section class="card" id="krise">
<h2>Vom Börsenkrach zur Massenarbeitslosigkeit</h2>
<p>Im Oktober 1929 stürzten an der Börse in New York die Kurse ab. Viele Anleger verloren ihr Geld. Amerikanische Banken brauchten nun selbst dringend Geld. Sie forderten Kredite zurück, die sie nach 1924 nach Deutschland verliehen hatten. Die deutsche Wirtschaft hing stark an diesen Krediten. Deshalb traf die Krise Deutschland besonders hart.</p>
''' + svg_alq + M.order('kette', 'Ursache und Folge', 'Bringe die Kette in die richtige Reihenfolge: Was folgte woraus?', [
    'Oktober 1929: An der New Yorker Börse brechen die Aktienkurse ein.',
    'Amerikanische Banken fordern ihre Kredite aus Deutschland zurück.',
    'Deutschen Firmen fehlt Geld. Sie produzieren weniger und verkaufen weniger ins Ausland.',
    'Firmen entlassen Beschäftigte, viele gehen pleite. Die Arbeitslosigkeit steigt stark.',
    'Die Menschen haben weniger Geld zum Einkaufen. Der Staat nimmt weniger Steuern ein und muss mehr Arbeitslose unterstützen.'],
    'Richtig. So entstand ein Teufelskreis: Weniger Arbeit bedeutete weniger Kaufkraft, weniger Kaufkraft bedeutete noch weniger Arbeit. Gleichzeitig fehlte dem Staat Geld.',
    'Beginne in den USA und folge dem Geld: Börse, Banken, Firmen, Beschäftigte, Staat.', 'Ursache-Folge-Kette', ['ursachen_folgen'],
    hilfe='Der erste Schritt passiert an der Börse, der letzte betrifft den Staat und die Kaufkraft.') + M.mc('dia', 'Diagramm auswerten',
    'K1. Was zeigt das Diagramm zur Arbeitslosigkeit?', [
        ('a', 'Von 1929 bis 1932 hat sich die Zahl der Arbeitslosen fast verdreifacht.'),
        ('b', 'Die Zahl der Arbeitslosen blieb von 1928 bis 1933 ungefähr gleich.'),
        ('c', 'Schon 1928 war fast jeder Zweite arbeitslos.')], 'a', {
        'a': 'Richtig. Von etwa 1,9 Millionen im Jahr 1929 stieg die Zahl auf etwa 5,6 Millionen im Jahr 1932. Dazu kamen viele, die gar nicht mehr gemeldet waren.',
        'b': 'Sieh dir die Höhe der Säulen an. Sie wachsen von 1929 bis 1932 sehr stark.',
        'c': 'Nein. 1928 waren es etwa 1,4 Millionen. Das war schon viel, aber weit weniger als später.'},
    'Diagramm Arbeitslosigkeit', ['fachwissen', 'zeit_raum']) + '''
</section>'''

sec_alltag = '''<section class="card" id="alltag">
<h2>Not im Alltag: Wer war wie betroffen?</h2>
<p>Die Krise traf fast alle Gruppen der Gesellschaft, aber auf unterschiedliche Weise. Die Arbeitslosenversicherung gab es erst seit 1927. Sie war für so viele Arbeitslose nicht gemacht. Wer lange keine Arbeit fand, bekam bald nur noch wenig Unterstützung. Viele Familien hungerten.</p>
''' + M.zuord('gruppen', 'Perspektiven zuordnen', 'Ordne jede Erfahrung der Gruppe zu, die sie vor allem betraf.', [
    ('arb', 'Arbeiterinnen und Arbeiter'), ('land', 'Bauernfamilien'), ('mitte', 'Angestellte und Kaufleute'), ('jung', 'Jugendliche')], [
    ('Entlassung aus der Fabrik, nach einiger Zeit nur noch geringe Unterstützung', 'arb'),
    ('Schlange stehen beim Arbeitsamt, Stempeln als Nachweis', 'arb'),
    ('Preise für Vieh und Getreide fallen, die Schulden für den Hof bleiben', 'land'),
    ('Höfe werden zwangsversteigert, weil Kredite nicht bezahlt werden können', 'land'),
    ('Kundschaft bleibt aus, das kleine Geschäft macht Verluste', 'mitte'),
    ('Angst, den eigenen Platz in der Gesellschaft zu verlieren', 'mitte'),
    ('Nach der Schule gibt es keine Lehrstelle und keine Arbeit', 'jung')],
    'Gut zugeordnet. Die Krise traf viele Gruppen. Jede Gruppe hatte eigene Sorgen, und Parteien versuchten, genau diese Sorgen anzusprechen.',
    'Überlege: Wer arbeitet in der Fabrik, wer auf dem Hof, wer im Laden oder Büro, wer sucht den Einstieg in den Beruf?', 'Perspektiven der Krise',
    ['perspektivitaet'], hilfe='Fabrik und Arbeitsamt: Arbeiter. Vieh, Getreide, Hof: Bauern. Geschäft und Angst vor dem Abstieg: Angestellte und Kaufleute. Lehrstelle: Jugendliche.', zcls='z4') + '''
<div class="notice"><strong>Und bei uns?</strong> Auch in ländlichen Gegenden wie Ostfriesland und dem Emsland gerieten viele Bauernfamilien in Not, weil die Preise für ihre Erzeugnisse fielen. Im ganzen Norden Deutschlands protestierten Landwirte gegen Steuern und Zwangsversteigerungen.</div>
</section>'''

tbl = '''<p class="hint"><strong>Arbeit des Reichstags und Notverordnungen 1930 bis 1932</strong></p><div class="tblwrap"><table class="tbl">
<thead><tr><th>Jahr</th><th class="n">Gesetze des Reichs&shy;tags</th><th class="n">Not&shy;verord&shy;nungen</th><th class="n">Sitzungs&shy;tage</th></tr></thead>
<tbody><tr><td>1930</td><td class="n">98</td><td class="n">5</td><td class="n">94</td></tr><tr><td>1931</td><td class="n">34</td><td class="n">44</td><td class="n">41</td></tr><tr><td>1932</td><td class="n">5</td><td class="n">66</td><td class="n">13</td></tr></tbody></table></div>'''

sec_politik = '''<section class="card" id="politik">
<h2>Vom Parlament zum Präsidenten</h2>
<p>Die Krise kostete den Staat viel Geld. Im März 1930 stritten die Parteien der Regierung darüber, wer die steigenden Kosten der Arbeitslosenversicherung bezahlen sollte. Die SPD wollte höhere Beiträge, die wirtschaftsnahe DVP lehnte das ab. Am 27. März 1930 zerbrach die Regierung unter Reichskanzler Hermann Müller (SPD). Es war die letzte Regierung der Weimarer Republik mit einer Mehrheit im Reichstag.</p>
<p>Reichspräsident Paul von Hindenburg ernannte am 30. März 1930 Heinrich Brüning (Zentrum) zum Reichskanzler. Brüning regierte vor allem mit <strong>Notverordnungen</strong> des Reichspräsidenten. Er sparte hart: Gehälter und Unterstützungen wurden gekürzt, Steuern erhöht. Als der Reichstag im Juli 1930 eine Notverordnung aufheben wollte, löste Hindenburg den Reichstag auf. Solche Regierungen nennt man <strong>Präsidialkabinette</strong>.</p>
''' + tbl + M.multi('tab', 'Tabelle auswerten', 'P1. Welche Aussagen kannst du aus der Tabelle ablesen? Wähle alle richtigen aus.', [
    ('gesetze', 'Die Zahl der Gesetze des Reichstags sank von 98 auf 5.'),
    ('nv', 'Die Zahl der Notverordnungen stieg stark an.'),
    ('sitz', '1932 tagte der Reichstag nur noch an 13 Tagen.'),
    ('mehr', 'Der Reichstag wurde ab 1930 immer wichtiger.')], ['gesetze', 'nv', 'sitz'],
    'Richtig. Die Macht wanderte vom gewählten Parlament zum Reichspräsidenten. Die Demokratie wurde ausgehöhlt, schon bevor Hitler an die Macht kam.',
    {'mehr': 'Nein, das Gegenteil stimmt. Der Reichstag verlor an Bedeutung.'}, 'Vergleiche die Zahlen von 1930 und 1932 in jeder Spalte.',
    'Tabelle Notverordnungen', ['fachwissen', 'ursachen_folgen']) + M.luecke('mech', 'Lückentext', 'Wie funktionierte ein Präsidialkabinett? Wähle die passenden Wörter.',
    'Der {0} ernannte den Reichskanzler. Der Kanzler regierte mit {1}, die nach Artikel {2} der Verfassung ohne den Reichstag galten. Verlangte der Reichstag, eine Notverordnung aufzuheben, konnte der Reichspräsident den Reichstag {3}. Dann gab es {4}.',
    [('Reichspräsident', ['Reichspräsident', 'Reichstag', 'Kaiser']), ('Notverordnungen', ['Notverordnungen', 'Volksabstimmungen', 'Gerichtsurteilen']),
     ('48', ['48', '1', '231']), ('auflösen', ['auflösen', 'verbieten', 'verlängern']), ('Neuwahlen', ['Neuwahlen', 'keine Wahlen mehr', 'einen Kaiser'])],
    'Richtig. So konnte der Reichspräsident am Parlament vorbei regieren. Gedacht war Artikel 48 für echte Notfälle, nicht als Dauerlösung.',
    'Denke an die Rollen: Wer ernennt, womit wird regiert, was passiert mit dem Reichstag?', 'Präsidialkabinett erklären', ['fachwissen'],
    hilfe='Artikel 48 ist der Notstandsartikel. Nach einer Auflösung des Reichstags wird neu gewählt.') + '''
</section>'''

sec_wahlen = '''<section class="card" id="wahlen">
<h2>Radikale Parteien gewinnen</h2>
<p>Bei den Neuwahlen im September 1930 wurde die NSDAP auf einen Schlag zweitstärkste Partei. Auch die kommunistische KPD gewann. Beide Parteien lehnten die Weimarer Demokratie ab, wenn auch mit ganz unterschiedlichen Zielen. Die NSDAP versprach Arbeit, Ordnung und „nationale Größe“ und hetzte gegen Juden und Demokraten. Die KPD wollte eine Revolution nach sowjetischem Vorbild.</p>
''' + svg_w + M.mc('neg', 'Diagramm auswerten', 'W1. Im Juli 1932 hatten NSDAP und KPD zusammen 51,6 Prozent der Stimmen. Was bedeutete das für den Reichstag?', [
    ('a', 'Die demokratischen Parteien konnten keine Mehrheit mehr bilden. NSDAP und KPD konnten zusammen jede Regierung im Reichstag stürzen, wollten aber nie zusammen regieren.'),
    ('b', 'NSDAP und KPD bildeten gemeinsam eine stabile Regierung.'),
    ('c', 'Das Ergebnis hatte keine Folgen, weil der Reichstag ohnehin nicht wichtig war.')], 'a', {
    'a': 'Genau. Historiker sprechen von einer „negativen Mehrheit“. Die Feinde der Republik hatten gemeinsam die Mehrheit, aber nur, um zu blockieren. Der Weg zu einer Regierung mit Reichstagsmehrheit war versperrt.',
    'b': 'Nein. NSDAP und KPD waren erbitterte Gegner. Sie stimmten nur gegen andere, nie für eine gemeinsame Regierung.',
    'c': 'Nicht ganz. Gerade weil keine Mehrheit möglich war, blieb es bei Präsidialkabinetten. Das stärkte den Reichspräsidenten und seine Berater.'},
    'Negative Mehrheit verstehen', ['ursachen_folgen', 'fachwissen']) + '''
<div class="merk"><b class="k">Merke</b>Die Wirtschaftskrise führte zu Not und Angst. Die Regierung hatte keine Mehrheit mehr und regierte mit Notverordnungen. Radikale Parteien gewannen Wählerinnen und Wähler. So wurde aus der Wirtschaftskrise eine Staatskrise.</div>
</section>'''

sec_quelle = '''<section class="card" id="quelle">
<h2>Die Quelle: der Notstandsartikel</h2>
<p>Eine Verfassung ist eine Quelle: Sie wurde 1919 von der Nationalversammlung in Weimar beschlossen und galt für das ganze Reich. Lies zwei Artikel, die ab 1930 besonders wichtig wurden.</p>
<div class="akte">
 <span class="stamp">Quelle</span>
 <blockquote class="q"><p><strong>Artikel 48, Absatz 2:</strong> „Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die zur Wiederherstellung der öffentlichen Sicherheit und Ordnung nötigen Maßnahmen treffen, nötigenfalls mit Hilfe der bewaffneten Macht einschreiten. […]“</p>
 <p><strong>Artikel 48, Absatz 3:</strong> „[…] Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.“</p>
 <p><strong>Artikel 25, Absatz 1:</strong> „Der Reichspräsident kann den Reichstag auflösen, jedoch nur einmal aus dem gleichen Anlaß.“</p></blockquote>
 <p class="hint">Verfassung des Deutschen Reichs vom 11. August 1919 (Weimarer Reichsverfassung), Artikel 48 und 25. Gekürzt.</p>
</div>
''' + M.mc('s1', 'Quellenarbeit', 'S1. Wer? Wann? Für wen? Welche Angabe zur Quelle stimmt?', [
    ('a', 'Die Nationalversammlung beschloss 1919 diese Regeln für alle Bürgerinnen und Bürger und alle Staatsorgane des Reiches.'),
    ('b', 'Heinrich Brüning schrieb diese Regeln 1930, um selbst regieren zu können.'),
    ('c', 'Ein Historiker schrieb den Text im Jahr 2000 als Zusammenfassung.')], 'a', {
    'a': 'Richtig. Die Verfassung ist eine Quelle aus dem Jahr 1919. Die Väter und Mütter der Verfassung dachten dabei an Notfälle wie Aufstände, nicht an ein Regieren über Jahre.',
    'b': 'Nein. Die Artikel standen schon seit 1919 in der Verfassung. Brüning und Hindenburg nutzten sie nur auf neue Weise.',
    'c': 'Nein. Ein Text von heute wäre eine Darstellung. Die Verfassung selbst stammt aus der Zeit, also ist sie eine Quelle.'},
    'Quelle einordnen', ['quellenarbeit']) + M.multi('s2', 'Quellenkritik', 'S2. Was sagt die Quelle, und was sagt sie nicht? Wähle alle richtigen Aussagen aus.', [
    ('stark', 'Die Artikel gaben dem Reichspräsidenten in Notlagen große Macht.'),
    ('kontrolle', 'Der Reichstag konnte Notverordnungen aufheben lassen.'),
    ('kreis', 'Zusammen mit Artikel 25 konnte der Reichspräsident diese Kontrolle umgehen: Er löste den Reichstag einfach auf.'),
    ('wirtschaft', 'In der Quelle steht, dass Notverordnungen für Wirtschaftskrisen gedacht sind.')], ['stark', 'kontrolle', 'kreis'],
    'Richtig. Die Verfassung sah eine Kontrolle durch den Reichstag vor. Doch mit der Auflösung des Reichstags ließ sich diese Kontrolle umgehen. Das Grundgesetz von 1949 hat aus dieser Erfahrung gelernt und gibt dem Bundespräsidenten keine solche Macht.',
    {'wirtschaft': 'Das steht dort nicht. Von Wirtschaft ist in Artikel 48 keine Rede. Es geht um „Sicherheit und Ordnung“. Brüning legte den Artikel sehr weit aus.'},
    'Lies Absatz 3 und Artikel 25 noch einmal genau.', 'Quellenkritik Verfassung', ['quellenarbeit', 'ursachen_folgen']) + '''
<div class="notice"><strong>Quelle oder Darstellung?</strong> Die Verfassung von 1919 ist eine <strong>Quelle</strong>: Sie stammt aus der Zeit selbst. Die Tabelle und die Diagramme in diesem Modul sind <strong>Darstellungen</strong>: Sie wurden später aus Zahlen der Zeit zusammengestellt.</div>
''' + M.text('q2', 'Weiterdenken · Kontroverse', 'Q2. Historikerinnen und Historiker streiten bis heute: Hätte Brüning anders handeln können, zum Beispiel mit staatlichen Arbeitsprogrammen statt harter Sparpolitik? Nimm Stellung und begründe deine Meinung.',
    'Ich denke, Brüning hätte ..., weil ...', {"min": 60, "worte": 14, "need": 2, "saetze": 2, "gruppen": [
        {"w": ["spar", "arbeitsprogramm", "kredit", "geld", "schulden", "reparation", "kurz", "ausgaben", "investi", "hilfe", "steuer"], "miss": "Gehe auf die Sparpolitik oder auf mögliche Alternativen ein, zum Beispiel Arbeitsprogramme oder Kredite."},
        {"w": ["weil", "denn", "deshalb", "dadurch", "sonst", "aber"], "miss": "Begründe deine Meinung mit „weil“, „denn“ oder „deshalb“."}],
        "ok": "Gut durchdacht. Manche Forscher meinen, Brüning hatte kaum Spielraum, weil Deutschland kaum Kredite bekam und Reparationen zahlen musste. Andere meinen, er hätte früher gegensteuern können. Wichtig ist: Du begründest deine Sicht."},
    'Weiterdenken Brüning', ['historisches_urteil']) + '''
</section>'''

glossar = [
    ('Weltwirtschaftskrise', 'Schwere wirtschaftliche Krise ab Oktober 1929, die von den USA ausging. Firmenpleiten, Bankenkrisen und Massenarbeitslosigkeit in vielen Ländern.'),
    ('Börse', 'Ein Markt, auf dem Aktien gehandelt werden. Aktien sind Anteile an Firmen.'),
    ('Kredit', 'Geld, das man sich leiht und später mit Zinsen zurückzahlen muss.'),
    ('Arbeitslosenversicherung', 'Seit 1927 in Deutschland. Beschäftigte und Arbeitgeber zahlen Beiträge, Arbeitslose bekommen eine Unterstützung.'),
    ('Notverordnung', 'Eine Anordnung des Reichspräsidenten nach Artikel 48 der Weimarer Verfassung, die ohne Zustimmung des Reichstags galt.'),
    ('Präsidialkabinett', 'Eine Regierung ab 1930, die sich nicht auf eine Mehrheit im Reichstag stützte, sondern auf das Vertrauen des Reichspräsidenten.'),
    ('Sparpolitik (Deflationspolitik)', 'Brünings Politik: Der Staat gab weniger aus, kürzte Löhne und Unterstützungen und erhöhte Steuern. Das verschärfte die Not vieler Menschen.'),
    ('Negative Mehrheit', 'Parteien, die die Demokratie ablehnen, haben zusammen mehr als die Hälfte der Sitze. Sie können Regierungen stürzen, aber keine gemeinsame bilden.'),
    ('KPD', 'Kommunistische Partei Deutschlands. Sie lehnte die Weimarer Republik ab und wollte eine Revolution nach dem Vorbild der Sowjetunion.'),
]
nachweise = [
    'Verfassung des Deutschen Reichs vom 11. August 1919, Artikel 25 Absatz 1 und Artikel 48 Absatz 2 und 3, gekürzt.',
    'Arbeitslose im Jahresdurchschnitt (gerundet, in Millionen): 1928: 1,4; 1929: 1,9; 1930: 3,1; 1931: 4,5; 1932: 5,6; 1933: 4,8. Anfang 1932 über 6 Millionen gemeldete Arbeitslose (nach der amtlichen Statistik; vgl. LeMO, Deutsches Historisches Museum).',
    'Gesetze, Notverordnungen und Sitzungstage 1930 bis 1932: nach Karl Dietrich Bracher, Die Auflösung der Weimarer Republik, oft wiedergegeben in Schulbüchern und Lexika.',
    'Reichstagswahlen: NSDAP 2,6 / 18,3 / 37,3 / 33,1 Prozent; KPD 10,6 / 13,1 / 14,3 / 16,9 Prozent (Mai 1928, September 1930, Juli 1932, November 1932).',
    'Daten: Bruch der Großen Koalition am 27. März 1930, Ernennung Brünings am 30. März 1930, Auflösung des Reichstags im Juli 1930, Wahl am 14. September 1930.',
    'Diagramme und Tabelle: eigene Darstellung.',
]
lerncheck = ['Ich kann erklären, wie die Krise von den USA nach Deutschland kam.', 'Ich kann erklären, wie ein Präsidialkabinett mit Notverordnungen regierte.', 'Ich kann beschreiben, wie die Krise radikale Parteien stärkte.']

abs_html = a1_html('<p>Im Erklärvideo heißt es: <em>„Die Weltwirtschaftskrise allein hat die Weimarer Republik zerstört.“</em></p>',
    'A1. Wie beurteilst du die Aussage?', [
        ('a', 'Sie stimmt. Ohne die Krise wäre alles gut gegangen, Politiker hatten keinen Einfluss.'),
        ('b', 'Sie stimmt nur zum Teil. Die Krise brachte Not und stärkte radikale Parteien. Aber Politiker entschieden, ohne Reichstag mit Notverordnungen zu regieren. Andere Länder hatten die gleiche Krise und blieben Demokratien.'),
        ('c', 'Sie stimmt nicht. Die Krise hatte mit der Politik nichts zu tun.')])
abs_cfg = {"ok": ["b"], "fb": {
    "a": "Denk an den März 1930: Die Parteien zerstritten sich, Hindenburg setzte ein Präsidialkabinett ein. Das waren Entscheidungen von Menschen. Wähle noch einmal.",
    "b": "Gut abgewogen. Die Krise war ein Auslöser, aber nicht die einzige Ursache. Begründe das jetzt in A2.",
    "c": "Nicht ganz. Die Arbeitslosigkeit und die Wahlergebnisse zeigen, dass die Krise die Politik stark verändert hat. Wähle noch einmal."},
    "krit": {"min": 80, "worte": 18, "need": 3, "saetze": 2, "gruppen": [
        {"w": ["arbeitslos", "not", "krise", "hunger", "pleite", "wirtschaft"], "miss": "Gehe auf die wirtschaftliche Not ein."},
        {"w": ["notverordnung", "prasidial", "hindenburg", "bruning", "reichstag", "artikel 48", "parlament"], "miss": "Erkläre, wie sich die Regierungsweise veränderte (Notverordnungen, Präsidialkabinett)."},
        {"w": ["nsdap", "kpd", "radikal", "wahl", "stimmen", "partei", "negative mehrheit"], "miss": "Gehe auf die Wahlergebnisse und die radikalen Parteien ein."}],
        "ok": "Sehr gut begründet. Du verbindest wirtschaftliche Not, die Entscheidungen der Politiker und die Wahlergebnisse. Genau so arbeiten Historikerinnen und Historiker: Sie suchen mehrere Ursachen und gewichten sie."},
    "a2legend": "A2. Begründe dein Urteil in drei bis fünf Sätzen. Gehe auf die Not der Menschen, die Notverordnungen und die Wahlergebnisse ein.",
    "a2ph": "Die Aussage stimmt nur zum Teil, weil ..."}

M.build(intro='Ab 1929 verloren Millionen Menschen ihre Arbeit. Gleichzeitig regierte der Reichspräsident immer öfter am Parlament vorbei, und radikale Parteien gewannen Wahlen. Du untersuchst, wie die Krise die Politik der Weimarer Republik veränderte.',
        ziele=['Du erklärst, wie die Krise von den USA nach Deutschland kam.', 'Du wertest ein Diagramm zur Arbeitslosigkeit aus.', 'Du vergleichst, wie verschiedene Gruppen die Krise erlebten.', 'Du erklärst, wie Präsidialkabinette mit Notverordnungen regierten.', 'Du untersuchst Artikel 48 der Verfassung als Quelle.'],
        nav=[('krise', 'Die Krise'), ('alltag', 'Not im Alltag'), ('politik', 'Notverordnungen'), ('wahlen', 'Wahlergebnisse'), ('quelle', 'Die Quelle')],
        mission=mission, diag_html=diag_html, diag=diag, sections='\n\n'.join([sec_krise, sec_alltag, sec_politik, sec_wahlen, sec_quelle]),
        glossar=glossar, nachweise=nachweise, lerncheck=lerncheck, abs_html=abs_html, abs_cfg=abs_cfg,
        abs_hint='„Die Krise führte dazu, dass ...“ · „Außerdem regierte ...“ · „Deshalb stimmt die Aussage nur zum Teil, weil ...“',
        next_text='Weiter geht es mit Modul 007: Lerncheck: Erster Weltkrieg und Weimarer Republik.')
