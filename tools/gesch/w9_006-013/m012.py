# -*- coding: utf-8 -*-
import sys; sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/gesch/w9_006-013')
from common import *

M = Modul('012', 'Welche Gruppen wurden außerdem verfolgt?', 'Nationalsozialismus und Zweiter Weltkrieg')

HILFE = ('<div class="notice privacy"><strong>Wenn dich das Thema beschäftigt:</strong> Die Lebensgeschichten in diesem Modul sind schwer zu lesen. '
         'Vielleicht fühlst du dich traurig, wütend oder hilflos. Das ist verständlich. Du kannst darüber mit deiner Lehrkraft, mit jemandem aus der '
         'Schulsozialarbeit oder mit einer Person sprechen, der du vertraust.</div>')

mission = '''<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Modul 012</span>
 <p><strong>Ausgangspunkt:</strong> In einer Diskussion sagt jemand: <em>„Wer im Nationalsozialismus verfolgt wurde, hatte bestimmt irgendetwas falsch gemacht.“</em></p>
 <p><strong>Dein Auftrag:</strong> Lerne Gruppen kennen, die neben den Jüdinnen und Juden verfolgt wurden, und Menschen aus diesen Gruppen. Untersuche, warum sie verfolgt wurden. Am Ende prüfst du die Aussage.</p>
</div>
<p><strong>Zum Einstieg:</strong> Die Nationalsozialisten wollten eine „Volksgemeinschaft“ schaffen. Wer nach ihrer Vorstellung nicht dazugehören sollte, wurde ausgegrenzt, eingesperrt und oft ermordet. Das traf Menschen wegen ihrer Herkunft, ihrer Krankheit, ihrer Überzeugung, ihres Glaubens oder ihrer Liebe. Auch hier bei uns im Emsland gab es Lager, in denen Verfolgte gequält wurden.</p>
''' + chronos('In diesem Modul begegnest du Menschen, denen großes Unrecht angetan wurde. Ich begleite dich ruhig und sachlich. Lies in deinem Tempo. Wenn dich etwas belastet, sprich mit deiner Lehrkraft oder der Schulsozialarbeit.') + '''
<p><strong>Leitfrage:</strong> Welche Gruppen wurden außerdem verfolgt?</p>'''

diag_html = diag_fragen([
    ('d1', 'Vorwissen', 'D1. Welche Gruppe wurde im Nationalsozialismus ebenfalls Opfer eines Völkermords?', [('a', 'Sinti und Roma'), ('b', 'Bäckerinnen und Bäcker'), ('c', 'Mitglieder der NSDAP')]),
    ('d2', 'Richtig oder falsch', 'D2. Im Emsland gab es ab 1933 Lager, in denen politische Gegner der Nationalsozialisten eingesperrt wurden.', [('r', 'Das stimmt'), ('f', 'Das stimmt nicht')]),
    ('d3', 'Vermutung', 'D3. Wurden auch Menschen mit Behinderungen und psychischen Erkrankungen ermordet?', [('a', 'Ja, Zehntausende'), ('b', 'Nein, sie waren geschützt'), ('c', 'Nur im Ausland')]),
])
diag = {"fragen": [{"n": "d1", "r": "a"}, {"n": "d2", "r": "r"}, {"n": "d3", "r": "a"}],
        "alle": "Du bringst schon Wissen mit. Im Modul lernst du die Hintergründe und einzelne Menschen kennen.",
        "fast": "Du bringst schon Wissen mit. Im Modul gehst du den Fragen genauer nach.",
        "wenig": "Du hast # von drei getroffen. Das ist in Ordnung. Viele dieser Geschichten sind wenig bekannt. Genau deshalb gibt es dieses Modul.",
        "extra": [{"n": "d3", "v": "b", "m": "Ein Hinweis vorab: Leider ist das Gegenteil wahr. Mehr als 200.000 Menschen mit Behinderungen und Erkrankungen wurden ermordet."}]}

sec_gruppen = '''<section class="card" id="gruppen">
<h2>Wer wurde verfolgt, und warum?</h2>
<p>Die Gründe der Verfolgung kamen aus der Ideologie der Nationalsozialisten. Sie teilten Menschen in „wertvoll“ und „minderwertig“ ein. Diese Einteilung war falsch und menschenverachtend. Trotzdem wurde sie zur Grundlage von Gesetzen und Mord.</p>
''' + M.zuord('wer', 'Zuordnen', 'Ordne jede Beschreibung der Gruppe zu, die sie betrifft.', [
    ('sinti', 'Sinti und Roma'), ('krank', 'Menschen mit Behinderungen und Erkrankungen'), ('pol', 'Politische Gegner'), ('glaube', 'Zeugen Jehovas')], [
    ('Sie wurden aus rassistischen Gründen verfolgt, wie die Jüdinnen und Juden.', 'sinti'),
    ('Ab 1943 wurden viele von ihnen nach Auschwitz-Birkenau deportiert.', 'sinti'),
    ('Die Nationalsozialisten nannten ihr Leben „lebensunwert“.', 'krank'),
    ('Ärzte und Pflegekräfte wählten sie aus Heil- und Pflegeanstalten zur Ermordung aus.', 'krank'),
    ('Kommunisten, Sozialdemokraten und Gewerkschafter kamen schon 1933 in die ersten Lager.', 'pol'),
    ('Sie verweigerten aus Glaubensgründen den Hitlergruß und den Dienst mit der Waffe.', 'glaube')],
    'Richtig zugeordnet. Die Gründe waren verschieden. Gemeinsam war allen: Der Staat sprach ihnen das Recht ab, so zu leben, wie sie waren oder wie sie dachten.',
    'Lies jede Karte genau: Geht es um Herkunft, Krankheit, Politik oder Glauben?', 'Verfolgte Gruppen', ['fachwissen'], zcls='z4',
    hilfe='„Rassistisch“ und „Auschwitz 1943“: Sinti und Roma. „Lebensunwert“ und „Pflegeanstalten“: Menschen mit Behinderungen. „1933“ und „Gewerkschafter“: politische Gegner. „Hitlergruß verweigert“: Zeugen Jehovas.') + '''
<p>Verfolgt wurden außerdem <strong>homosexuelle Männer</strong>. 1935 verschärften die Nationalsozialisten den Paragrafen 175 des Strafgesetzbuchs. Etwa 50.000 Männer wurden verurteilt, etwa 10.000 bis 15.000 kamen in Konzentrationslager. Tausende starben dort. Auch Menschen, die die Nationalsozialisten als „asozial“ abstempelten, wurden eingesperrt. Im Krieg kamen Millionen Zwangsarbeiterinnen und Zwangsarbeiter sowie Kriegsgefangene hinzu, besonders aus Polen und der Sowjetunion.</p>
''' + M.mc('p175', 'Nach 1945', 'G1. Der verschärfte Paragraf 175 galt in der Bundesrepublik noch bis 1969 weiter. Ganz gestrichen wurde er erst 1994. Was zeigt das?', [
    ('a', 'Für manche Verfolgte endete das Unrecht nicht 1945. Ihre Verfolgung wurde lange nicht als Unrecht anerkannt.'),
    ('b', 'Nach 1945 wurde sofort jedes NS-Unrecht wiedergutgemacht.'),
    ('c', 'Der Paragraf hatte mit dem Nationalsozialismus nichts zu tun.')], 'a', {
    'a': 'Genau. Erst 2017 hob der Bundestag die Urteile gegen homosexuelle Männer nach 1945 auf. Ähnlich lange dauerte es bei anderen Gruppen: Den Völkermord an den Sinti und Roma erkannte die Bundesregierung erst 1982 an.',
    'b': 'Leider nein. Viele Verfolgte warteten Jahrzehnte auf Anerkennung, manche vergeblich.',
    'c': 'Nein. Die Fassung von 1935 war eine Verschärfung durch die Nationalsozialisten.'}, 'Verfolgung nach 1945', ['ursachen_folgen', 'perspektivitaet']) + '''
</section>'''

sec_moor = '''<section class="card" id="emsland">
<h2>Moorsoldaten: Lager im Emsland</h2>
<p>Schon 1933 entstanden im Emsland die ersten Konzentrationslager, zum Beispiel <strong>Börgermoor</strong> und <strong>Esterwegen</strong>. Die Gefangenen waren vor allem politische Gegner: Kommunisten, Sozialdemokraten, Gewerkschafter. Sie mussten bei jedem Wetter mit Spaten im Moor arbeiten und wurden von der Wachmannschaft geschlagen und gedemütigt. Später wurden die Emslandlager zu Straflagern und Kriegsgefangenenlagern. Mehr dazu erfährst du auf der Lernreise zu den Emslandlagern.</p>
<div class="task"><span class="tag">Lebensgeschichte</span><h3>Carl von Ossietzky (1889–1938)</h3>
<p>Carl von Ossietzky war Journalist und Herausgeber der Zeitschrift „Die Weltbühne“. Er warnte früh vor Hitler und vor einer heimlichen Aufrüstung. In der Nacht des Reichstagsbrandes am 28. Februar 1933 wurde er verhaftet. Ab 1934 war er Häftling im KZ <strong>Esterwegen</strong> im Emsland. Dort wurde er schwer misshandelt und erkrankte an Tuberkulose. Im November 1936 erhielt er den Friedensnobelpreis. Die Nationalsozialisten verboten ihm, nach Oslo zu reisen. Er starb am 4. Mai 1938 in Berlin unter Polizeiaufsicht an den Folgen der Haft.</p></div>
<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Liedtext:</strong> Häftlinge im KZ Börgermoor schrieben 1933 ein Lied. Den Text verfasste der Bergmann Johann Esser, Wolfgang Langhoff ergänzte ihn, die Melodie schrieb Rudi Goguel. Am 27. August 1933 sangen es die Gefangenen zum ersten Mal bei einem Lagerfest.</p>
 <p><strong>Inhalt in eigenen Worten:</strong> Die erste Strophe beschreibt die Landschaft rund um das Lager: Moor und Heide, so weit man sehen kann, kein Vogelgesang, kahle Bäume. Im Kehrreim nennen sich die Gefangenen selbst „Moorsoldaten“, die jeden Tag mit dem Spaten ins Moor ziehen müssen. Spätere Strophen erzählen von Wachen, Stacheldraht und Heimweh und enden mit der Hoffnung, dass auch dieser „Winter“ einmal vorbei ist.</p><p class="hint">Den vollständigen Liedtext findest du zum Beispiel in der Gedenkstätte Esterwegen oder im DIZ Emslandlager in Papenburg. Er ist noch urheberrechtlich geschützt und wird hier deshalb nicht abgedruckt.</p>
</div>
''' + M.mc('moor', 'Quellenarbeit', 'E1. Was erfährst du aus dem Lied, und was nicht?', [
    ('a', 'Das Lied beschreibt die trostlose Landschaft und die Zwangsarbeit im Moor aus Sicht der Gefangenen. Die Gewalt der Wachen nennt es nicht offen, vermutlich weil die Wachen zuhörten.'),
    ('b', 'Das Lied zeigt, dass die Gefangenen gerne im Moor arbeiteten.'),
    ('c', 'Das Lied ist ein Bericht der Wachmannschaft über das Lager.')], 'a', {
    'a': 'Genau. Die Gefangenen mussten vorsichtig sein. Doch jeder im Lager verstand, was gemeint war. Das Lied wurde später auf der ganzen Welt bekannt und ist heute ein Zeichen gegen Unterdrückung.',
    'b': 'Nein. Kahle Bäume, kein Vogelsang, nur Moor: Die Bilder zeigen Trostlosigkeit, nicht Freude.',
    'c': 'Nein. Das Lied stammt von den Gefangenen selbst. Es ist eine Quelle aus der Sicht der Verfolgten.'}, 'Moorsoldatenlied', ['quellenarbeit', 'perspektivitaet']) + '''
</section>'''

sec_euth = '''<section class="card" id="euthanasie">
<h2>Mord an Kranken und Menschen mit Behinderungen</h2>
<p>Schon 1933 erließen die Nationalsozialisten ein Gesetz, nach dem Menschen gegen ihren Willen unfruchtbar gemacht werden konnten. Ab 1939 wurden Menschen mit Behinderungen und psychischen Erkrankungen ermordet. Die Täter nannten das beschönigend „Euthanasie“, also „guter Tod“. Bei der sogenannten <strong>„Aktion T4“</strong> wurden 1940 und 1941 etwa 70.000 Menschen aus Heil- und Pflegeanstalten in Tötungsanstalten wie Hadamar, Bernburg, Hartheim oder Pirna-Sonnenstein gebracht und mit Gas ermordet. Nach öffentlichem Protest, unter anderem von Bischof Clemens August Graf von Galen aus Münster, wurde die Aktion im August 1941 offiziell beendet. Doch das Morden ging heimlich weiter, mit Medikamenten und durch Hunger. Insgesamt wurden in Europa etwa 200.000 bis 300.000 Menschen Opfer dieser Morde.</p>
<div class="task"><span class="tag">Lebensgeschichte</span><h3>Ernst Lossa (1929–1944)</h3>
<p>Ernst wurde am 1. November 1929 in Augsburg geboren. Seine Familie gehörte zu den Jenischen, einer Gruppe von Fahrenden, die als Händler durch das Land zogen. Die Behörden nannten die Familie „asozial“. Ernst kam als kleines Kind in Heime. Dort hatte er Heimweh und wurde schlecht behandelt. Weil er anderen Kindern kleine Dinge wegnahm, kam er im April 1942 in die Heil- und Pflegeanstalt Kaufbeuren, obwohl er weder körperlich noch geistig krank war. Am 9. August 1944 wurde er dort mit einer Giftspritze ermordet. Er war 14 Jahre alt.</p></div>
<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Textquelle:</strong> Schreiben Adolf Hitlers an Philipp Bouhler, den Leiter seiner Kanzlei, und an seinen Begleitarzt Karl Brandt. Hitler unterschrieb es im Oktober 1939, datierte es aber auf den 1. September 1939 zurück, den Tag des Kriegsbeginns:</p>
 <blockquote class="q"><p>„Reichsleiter Bouhler und Dr. med. Brandt sind unter Verantwortung beauftragt, die Befugnisse namentlich zu bestimmender Ärzte so zu erweitern, dass nach menschlichem Ermessen unheilbar Kranken bei kritischster Beurteilung ihres Krankheitszustandes der Gnadentod gewährt werden kann.“</p></blockquote>
 <p class="hint">Adolf Hitler, Ermächtigungsschreiben, datiert auf den 1. September 1939. Nürnberger Dokument 630-PS. Rechtschreibung angepasst.</p>
</div>
''' + M.multi('ermaecht', 'Quellenkritik', 'S1. Was erkennst du, wenn du die Quelle genau untersuchst? Wähle alle richtigen Aussagen aus.', [
    ('tarn', 'Das Wort „Gnadentod“ verschleiert, dass Menschen gegen ihren Willen ermordet wurden.'),
    ('kein', 'Das Schreiben ist kein Gesetz. Der Mord geschah ohne gesetzliche Grundlage, nur auf Befehl Hitlers.'),
    ('arzt', 'Ärzte sollten auswählen, wer getötet wird. Ärzte wurden so zu Tätern.'),
    ('wunsch', 'Die Kranken hatten selbst um ihren Tod gebeten.')], ['tarn', 'kein', 'arzt'],
    'Richtig. Die Quelle ist kurz, aber sie zeigt viel: Tarnsprache, Willkür ohne Gesetz und die Beteiligung von Ärzten. Ernst Lossa war nicht einmal krank. Das zeigt, wie willkürlich die Auswahl war.',
    {'wunsch': 'Nein. Niemand wurde gefragt. Das Wort „Gnadentod“ soll genau diesen falschen Eindruck erwecken.'},
    'Überlege: Wer entscheidet in der Quelle, und wer wird gefragt?', 'Ermächtigungsschreiben auswerten', ['quellenarbeit']) + '''
<div class="notice"><strong>Quelle oder Darstellung?</strong> Das Schreiben von 1939 und das Lied von 1933 sind <strong>Quellen</strong>: Sie stammen aus der Zeit selbst, einmal aus der Sicht der Täter, einmal aus der Sicht der Verfolgten. Die Lebensgeschichten in diesem Modul sind <strong>Darstellungen</strong>: Sie wurden später aus Akten, Briefen und Erinnerungen zusammengestellt.</div>
</section>'''

sec_sinti = '''<section class="card" id="sinti">
<h2>Völkermord an den Sinti und Roma</h2>
<p>Sinti und Roma lebten seit Jahrhunderten in Europa, viele Sinti seit über 600 Jahren im deutschen Sprachraum. Die Nationalsozialisten verfolgten sie aus rassistischen Gründen. Am 16. Dezember 1942 befahl Heinrich Himmler, die Sinti und Roma aus dem Deutschen Reich in ein Konzentrationslager zu bringen. Ab März 1943 wurden über 20.000 Menschen nach Auschwitz-Birkenau deportiert, in einen eigenen Lagerteil. In der Nacht vom 2. auf den 3. August 1944 ermordete die SS die letzten Menschen dieses Lagerteils, Männer, Frauen und Kinder. Insgesamt wurden nach Schätzungen 220.000 bis 500.000 Sinti und Roma in Europa ermordet. In ihrer Sprache Romanes heißt dieser Völkermord „Porajmos“.</p>
<div class="task"><span class="tag">Lebensgeschichte</span><h3>Johann „Rukeli“ Trollmann (1907–1944)</h3>
<p>Johann Trollmann wurde 1907 geboren und wuchs in der Altstadt von <strong>Hannover</strong> auf. Er war Sinto und ein begabter Boxer mit schneller Beinarbeit. Im Juni 1933 wurde er Deutscher Meister im Halbschwergewicht. Nur acht Tage später nahmen ihm die Funktionäre den Titel ab. Sein Boxstil sei „undeutsch“. Beim nächsten Kampf trat er mit blond gefärbten Haaren und weiß gepudertem Gesicht an. Das war ein stiller Protest gegen den Rassenwahn. 1942 wurde er in Hannover verhaftet und in das KZ Neuengamme gebracht. 1944 wurde er im Außenlager Wittenberge ermordet.</p></div>
''' + M.luecke('sinti', 'Lückentext', 'Fasse zusammen. Wähle die passenden Wörter.',
    'Sinti und Roma wurden aus {0} Gründen verfolgt. Im Dezember 1942 befahl {1} ihre Deportation. Viele wurden in {2} ermordet. Heute erinnert der {3} als Europäischer Holocaust-Gedenktag an sie. Johann Trollmann aus {4} verlor seinen Meistertitel, weil er Sinto war.',
    [('rassistischen', ['rassistischen', 'religiösen', 'politischen']), ('Himmler', ['Himmler', 'Hindenburg', 'Brüning']),
     ('Auschwitz-Birkenau', ['Auschwitz-Birkenau', 'Börgermoor', 'Weimar']), ('2. August', ['2. August', '9. November', '1. Mai']),
     ('Hannover', ['Hannover', 'Berlin', 'München'])],
    'Richtig. Der 2. August erinnert an die Nacht im Jahr 1944, in der die letzten Gefangenen des Lagerteils in Auschwitz-Birkenau ermordet wurden.',
    'Lies den Text über den Völkermord und die Lebensgeschichte noch einmal.', 'Sinti und Roma', ['fachwissen', 'zeit_raum'],
    hilfe='Der Befehl kam vom Reichsführer SS. Der Gedenktag liegt im Sommer. Trollmann wuchs in Niedersachsen auf.') + M.text('q2', 'Weiterdenken · Gegenwart',
    'Q2. Viele Verfolgte, etwa Sinti und Roma oder Menschen, die als „asozial“ galten, wurden nach 1945 lange nicht als Opfer anerkannt. Manche wurden weiter benachteiligt. Warum ist Anerkennung für Betroffene und ihre Familien wichtig? Begründe.',
    'Anerkennung ist wichtig, weil ...', {"min": 60, "worte": 14, "need": 2, "saetze": 2, "gruppen": [
        {"w": ["anerkenn", "unrecht", "wurde", "erinner", "familie", "entschad", "gerecht", "vorurteil", "benachteilig", "opfer"], "miss": "Gehe darauf ein, was Anerkennung für Betroffene bedeutet, zum Beispiel Würde, Gerechtigkeit oder Erinnerung."},
        {"w": ["weil", "denn", "deshalb", "damit", "dadurch", "sodass"], "miss": "Begründe deine Gedanken mit „weil“, „denn“ oder „damit“."}],
        "ok": "Ein wichtiger Gedanke. Anerkennung gibt Betroffenen ein Stück Würde zurück und zeigt, dass das Unrecht nicht vergessen wird. Vorurteile gegen Sinti und Roma gibt es leider bis heute."},
    'Weiterdenken Anerkennung', ['historisches_urteil']) + '''
</section>'''

glossar = [
    ('Volksgemeinschaft', 'Leitbild der Nationalsozialisten. Dazu gehören sollte nur, wer nach ihrer Ideologie „deutsch“, gesund und angepasst war. Alle anderen wurden ausgegrenzt.'),
    ('Sinti und Roma', 'Eine Minderheit, die seit Jahrhunderten in Europa lebt. Sinti leben seit über 600 Jahren im deutschen Sprachraum. Sie sind heute in Deutschland eine anerkannte nationale Minderheit.'),
    ('Porajmos', 'Wort aus dem Romanes für den Völkermord an den Sinti und Roma.'),
    ('„Euthanasie“ und Aktion T4', 'Beschönigende Begriffe der Täter für den Mord an Menschen mit Behinderungen und Erkrankungen. „T4“ kommt von der Adresse der Zentrale in Berlin, Tiergartenstraße 4.'),
    ('Jenische', 'Eine Gruppe, deren Familien früher oft als Händler und Handwerker umherzogen. Auch sie wurden verfolgt.'),
    ('Konzentrationslager (KZ)', 'Lager, in denen Menschen ohne Gerichtsurteil eingesperrt, misshandelt, zur Arbeit gezwungen und oft ermordet wurden.'),
    ('Emslandlager', 'Insgesamt 15 Lager im Emsland und in der Grafschaft Bentheim, zuerst Konzentrationslager wie Börgermoor und Esterwegen, später Straf- und Kriegsgefangenenlager.'),
    ('Winkel', 'Farbige Stoffdreiecke auf der Häftlingskleidung in den KZ. Sie zeigten, aus welchem Grund jemand eingesperrt war, zum Beispiel rot für politische Häftlinge, lila für Zeugen Jehovas, rosa für homosexuelle Männer.'),
    ('Paragraf 175', 'Strafgesetz gegen Homosexualität unter Männern. 1935 von den Nationalsozialisten verschärft, 1994 ganz abgeschafft.'),
]
nachweise = [
    'Adolf Hitler, Ermächtigungsschreiben an Bouhler und Brandt, datiert auf den 1. September 1939, Nürnberger Dokument 630-PS; Wortlaut nach German History in Documents and Images, Rechtschreibung angepasst.',
    '„Lied der Moorsoldaten“, KZ Börgermoor 1933, Text Johann Esser und Wolfgang Langhoff, Melodie Rudi Goguel, erste Aufführung 27. August 1933 (nach ORT Music and the Holocaust). Liedtext nach der verbreiteten Fassung.',
    'Aktion T4: etwa 70.000 Ermordete bis August 1941; insgesamt etwa 200.000 bis 300.000 Opfer der „Euthanasie“-Morde in Europa (Bundeszentrale für politische Bildung, 2019).',
    'Sinti und Roma: Auschwitz-Erlass vom 16. Dezember 1942, Deportation von über 20.000 Menschen ab März 1943, Ermordung der letzten Gefangenen in der Nacht vom 2. auf den 3. August 1944; Schätzungen 220.000 bis 500.000 Opfer (LeMO, Deutsches Historisches Museum).',
    'Paragraf 175: etwa 50.000 Verurteilte, 10.000 bis 15.000 in Konzentrationslagern (LeMO); Streichung 1994; Aufhebung der Urteile 2017.',
    'Lebensgeschichten: Carl von Ossietzky (LeMO-Biografie); Ernst Lossa (Stiftung Denkmal für die ermordeten Juden Europas, Gedenkort T4); Johann Trollmann (Gedenkstätte Deutscher Widerstand).',
]
lerncheck = ['Ich kann mehrere Gruppen nennen, die im Nationalsozialismus verfolgt wurden, und die Gründe erklären.', 'Ich kann von einzelnen Verfolgten erzählen, auch aus unserer Region.', 'Ich kann die Tarnsprache in der Quelle zur „Euthanasie“ erkennen.']

abs_html = a1_html('<p>Die Aussage aus der Diskussion lautet: <em>„Wer im Nationalsozialismus verfolgt wurde, hatte bestimmt irgendetwas falsch gemacht.“</em></p>',
    'A1. Wie beurteilst du die Aussage?', [
        ('a', 'Sie stimmt. Der Staat verfolgte nur Menschen, die gegen Gesetze verstoßen hatten.'),
        ('b', 'Sie stimmt nicht. Die meisten wurden verfolgt wegen ihrer Herkunft, einer Krankheit, ihres Glaubens oder ihrer Liebe, also dafür, wer sie waren. Politische Gegner nutzten Rechte, die jeder Mensch hat. Die „Gesetze“ dagegen waren selbst Unrecht.'),
        ('c', 'Sie stimmt nicht, weil es außer Jüdinnen und Juden keine Verfolgten gab.')])
abs_cfg = {"ok": ["b"], "fb": {
    "a": "Denk an Ernst Lossa oder Johann Trollmann. Was hatten sie getan? Wähle noch einmal.",
    "b": "Gut begründet. Du zeigst, dass die Verfolgung auf der menschenverachtenden Ideologie beruhte, nicht auf Schuld. Begründe das jetzt in A2.",
    "c": "Nicht ganz. In diesem Modul hast du viele weitere verfolgte Gruppen kennengelernt. Wähle noch einmal."},
    "krit": {"min": 80, "worte": 18, "need": 3, "saetze": 2, "gruppen": [
        {"w": ["sinti", "roma", "behinder", "krank", "zeugen jehovas", "homosex", "politisch", "kommunist", "sozialdemokrat", "jenisch"], "miss": "Nenne mindestens eine verfolgte Gruppe."},
        {"w": ["lossa", "trollmann", "ossietzky", "rukeli", "ernst", "carl", "johann"], "miss": "Nenne ein Beispiel für einen verfolgten Menschen aus dem Modul."},
        {"w": ["ideologie", "rassis", "volksgemeinschaft", "lebensunwert", "herkunft", "nichts getan", "unschuldig", "unrecht", "weil", "deshalb"], "miss": "Erkläre den wirklichen Grund der Verfolgung, etwa die Ideologie der Volksgemeinschaft, und verbinde mit „weil“ oder „deshalb“."}],
        "ok": "Sehr gut begründet. Du widerlegst die Aussage mit Gruppen, mit einzelnen Lebensgeschichten und mit den wirklichen Gründen der Verfolgung. So bekommen die Verfolgten ihre Würde zurück."},
    "a2legend": "A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens eine verfolgte Gruppe, einen Menschen aus dem Modul und den wirklichen Grund der Verfolgung.",
    "a2ph": "Die Aussage stimmt nicht, weil ..."}

M.build(intro='Neben den Jüdinnen und Juden verfolgten die Nationalsozialisten viele weitere Menschen: Sinti und Roma, Kranke und Menschen mit Behinderungen, politische Gegner, Zeugen Jehovas, homosexuelle Männer und andere. In diesem Modul lernst du die Gruppen und einzelne Menschen kennen.',
        ziele=['Du nennst verfolgte Gruppen und die Gründe ihrer Verfolgung.', 'Du lernst die frühen Konzentrationslager im Emsland kennen.', 'Du erklärst den Mord an Kranken und Menschen mit Behinderungen.', 'Du beschreibst den Völkermord an den Sinti und Roma.', 'Du untersuchst Quellen von Tätern und Verfolgten.'],
        nav=[('gruppen', 'Verfolgte Gruppen'), ('emsland', 'Lager im Emsland'), ('euthanasie', '„Euthanasie“-Morde'), ('sinti', 'Sinti und Roma')],
        mission=mission, diag_html=diag_html, diag=diag, sections='\n\n'.join([sec_gruppen, sec_moor, sec_euth, sec_sinti]),
        glossar=glossar, nachweise=nachweise, lerncheck=lerncheck, abs_html=abs_html + HILFE, abs_cfg=abs_cfg,
        abs_hint='„Verfolgt wurden zum Beispiel ...“ · „Ernst Lossa / Johann Trollmann hatte nichts getan, ...“ · „Der wirkliche Grund war ...“',
        next_text='Weiter geht es mit Modul 013: Wie sah Widerstand gegen den Nationalsozialismus aus?',
        ergebnis_extra=HILFE.replace('notice privacy', 'notice privacy" style="margin-top:16px'))
