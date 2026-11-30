# -*- coding: utf-8 -*-
import sys; sys.path.insert(0, '/home/claude/edmundbruns-homepage/tools/gesch/w9_006-013')
from common import *

M = Modul('007', 'Lerncheck: Erster Weltkrieg und Weimarer Republik', 'Erster Weltkrieg und Weimarer Republik')

mission = '''<h2>Der Auftrag</h2>
<div class="akte">
 <span class="stamp">Lerncheck</span>
 <p><strong>Ausgangspunkt:</strong> Du hast die Module 001 bis 006 bearbeitet: vom Beginn des Ersten Weltkriegs 1914 bis zur Weltwirtschaftskrise. Jetzt prüfst du, was du sicher weißt.</p>
 <p><strong>Dein Auftrag:</strong> Löse fünf gemischte Aufgaben zu Zeit, Begriffen, Ursachen, Quellen und Merksätzen. Am Ende beantwortest du eine große Frage: War die Weimarer Republik von Anfang an zum Scheitern verurteilt?</p>
</div>
<p><strong>Zum Einstieg:</strong> Zwischen 1914 und 1933 liegen nur 19 Jahre. In dieser kurzen Zeit erlebten die Menschen in Deutschland einen Weltkrieg, eine Revolution, die erste Demokratie, eine riesige Inflation und eine Weltwirtschaftskrise. Eine Großmutter, die 1914 ein Kind war, hätte das alles selbst erlebt.</p>
''' + chronos('Ein Lerncheck ist kein Test, vor dem du Angst haben musst. Er zeigt dir, was schon sitzt und was du noch einmal ansehen solltest. Bei jeder Aufgabe steht dabei, in welchem Modul du nachlesen kannst.') + '''
<p><strong>Leitfrage:</strong> Lerncheck: Erster Weltkrieg und Weimarer Republik</p>'''

diag_html = diag_fragen([
    ('d1', 'Warmlaufen', 'D1. In welchem Jahr endete der Erste Weltkrieg?', [('a', '1918'), ('b', '1914'), ('c', '1923')]),
    ('d2', 'Warmlaufen', 'D2. In der Weimarer Republik durften Frauen zum ersten Mal in Deutschland wählen.', [('r', 'Das stimmt'), ('f', 'Das stimmt nicht')]),
    ('d3', 'Warmlaufen', 'D3. Wer war ab 1925 Reichspräsident der Weimarer Republik?', [('a', 'Paul von Hindenburg'), ('b', 'Friedrich Ebert'), ('c', 'Gustav Stresemann')]),
])
diag = {"fragen": [{"n": "d1", "r": "a"}, {"n": "d2", "r": "r"}, {"n": "d3", "r": "a"}],
        "alle": "Drei von drei. Gut aufgewärmt. Der Lernweg Weiterdenken passt vielleicht zu dir.",
        "fast": "Zwei von drei. Gute Grundlage für den Lerncheck.",
        "wenig": "Du hast # von drei getroffen. Kein Problem. Der Lernweg Sicher werden gibt dir Hilfen bei jeder Aufgabe.",
        "extra": [{"n": "d3", "v": "b", "m": "Hinweis: Friedrich Ebert war der erste Reichspräsident. Er starb 1925, danach wurde Hindenburg gewählt."}, {"n": "d1", "v": "b", "m": "Hinweis: 1914 begann der Krieg. Er endete mit dem Waffenstillstand am 11. November 1918."}]}

sec_zeit = '''<section class="card" id="zeitleiste">
<h2>1. Zeitleiste: von 1914 bis 1933</h2>
<p class="hint">Wiederholung aus den Modulen 001 bis 006.</p>
''' + M.order('zeit', 'Zeitleiste', 'Bringe die Ereignisse in die richtige zeitliche Reihenfolge.', [
    '28. Juni 1914: Attentat von Sarajevo auf den österreichischen Thronfolger',
    '1916: Schlacht um Verdun, Hunderttausende Soldaten sterben',
    '9. November 1918: Ausrufung der Republik in Berlin',
    '28. Juni 1919: Unterzeichnung des Versailler Vertrags',
    '1923: Inflation, Ruhrbesetzung und Hitlerputsch',
    'Oktober 1929: Börsenkrach in New York, Beginn der Weltwirtschaftskrise',
    '30. März 1930: Brüning wird Kanzler des ersten Präsidialkabinetts'],
    'Richtig. Du hast den Weg von 1914 bis 1930 im Blick. Präge dir besonders die Jahre 1914, 1918, 1919, 1923 und 1929 ein.',
    'Ordne zuerst nach Jahren. Bei 1919 und 1918 hilft der Monat.', 'Zeitleiste 1914 bis 1930', ['zeit_raum'],
    hilfe='Krieg (1914, 1916), Ende und Neubeginn (1918, 1919), Krisenjahr (1923), Weltwirtschaftskrise (1929, 1930).') + '''
</section>'''

sec_begr = '''<section class="card" id="begriffe">
<h2>2. Fachbegriffe sicher nutzen</h2>
<p class="hint">Wiederholung aus den Modulen 002 bis 006.</p>
''' + M.luecke('begr', 'Lückentext', 'Setze die passenden Fachbegriffe ein.',
    'Im Ersten Weltkrieg kämpften die Soldaten im Westen jahrelang aus Schützengräben. Das nennt man {0}. Zu Hause hungerten die Menschen, besonders im {1} 1916/17. Im November 1918 begann mit dem Aufstand der Matrosen in Kiel die {2}. Die neue Verfassung von 1919 gab dem {3} viel Macht. 1923 verlor das Geld durch die {4} fast jeden Wert. Ab 1930 regierten Kanzler mit {5}.',
    [('Stellungskrieg', ['Stellungskrieg', 'Blitzkrieg', 'Seekrieg']), ('Steckrübenwinter', ['Steckrübenwinter', 'Goldenen Winter', 'Kaiserwinter']),
     ('Novemberrevolution', ['Novemberrevolution', 'Machtübertragung', 'Ruhrbesetzung']), ('Reichspräsidenten', ['Reichspräsidenten', 'Kaiser', 'Papst']),
     ('Hyperinflation', ['Hyperinflation', 'Dolchstoßlegende', 'Reparation']), ('Notverordnungen', ['Notverordnungen', 'Volksentscheiden', 'Feldpostbriefen'])],
    'Alle Begriffe sitzen. Fachbegriffe helfen dir, Geschichte genau zu erklären.', 'Lies den Satz um die Lücke herum genau. Welches Wort passt zu Zeit und Ort?',
    'Fachbegriffe', ['fachwissen'], hilfe='Schützengräben: Stellungskrieg. Hunger 1916/17: Steckrübenwinter. Kiel: Novemberrevolution. Geldentwertung: Hyperinflation.') + '''
</section>'''

sec_urs = '''<section class="card" id="ursachen">
<h2>3. Belastungen der Republik</h2>
<p class="hint">Wiederholung aus den Modulen 003 bis 006.</p>
<p>Die Weimarer Republik hatte es von Anfang an schwer. Manche Belastungen stammten aus dem Krieg, andere kamen später hinzu.</p>
''' + M.zuord('bel', 'Ursachen ordnen', 'Ordne jede Belastung dem Bereich zu, zu dem sie gehört.', [
    ('erbe', 'Erbe von Krieg und Kriegsende'), ('feinde', 'Gegner der Demokratie'), ('wirt', 'Wirtschaftliche Krisen')], [
    ('Der Versailler Vertrag mit Gebietsverlusten und Reparationen', 'erbe'),
    ('Die Dolchstoßlegende: die Lüge, das Heer sei „im Felde unbesiegt“ und von der Heimat verraten worden', 'erbe'),
    ('Kapp-Putsch 1920 und Hitlerputsch 1923', 'feinde'),
    ('Politische Morde, zum Beispiel an Außenminister Walther Rathenau 1922', 'feinde'),
    ('Hyperinflation 1923: Ersparnisse werden wertlos', 'wirt'),
    ('Massenarbeitslosigkeit nach 1929', 'wirt')],
    'Richtig. Die Republik trug ein schweres Erbe aus dem Krieg, hatte von Anfang an Feinde und erlebte zwei schwere Wirtschaftskrisen.',
    'Frage dich: Stammt es aus dem Kriegsende, ist es ein Angriff auf die Demokratie, oder geht es um Geld und Arbeit?', 'Belastungen ordnen',
    ['ursachen_folgen'], hilfe='Versailles und Dolchstoßlegende gehören zum Kriegsende. Putsche und Morde sind Angriffe von Gegnern. Inflation und Arbeitslosigkeit sind Wirtschaft.') + M.mc('chance', 'Gegenprobe', 'U1. Die Republik hatte nicht nur Probleme. Welche Aussage beschreibt eine Chance der Weimarer Demokratie richtig?', [
    ('a', 'Frauen erhielten 1919 das Wahlrecht, und die Verfassung garantierte Grundrechte wie Meinungs- und Versammlungsfreiheit.'),
    ('b', 'Der Kaiser blieb an der Macht und regierte mit dem Reichstag zusammen.'),
    ('c', 'Es gab nur noch eine Partei, deshalb stritt niemand mehr.')], 'a', {
    'a': 'Richtig. Die Weimarer Verfassung brachte Grundrechte und das Wahlrecht für Frauen. Von 1924 bis 1929 gab es außerdem ruhigere Jahre.',
    'b': 'Nein. Kaiser Wilhelm II. dankte im November 1918 ab und ging ins Exil in die Niederlande.',
    'c': 'Nein. In der Republik gab es viele Parteien. Das ist in einer Demokratie normal.'}, 'Chancen der Demokratie', ['fachwissen', 'perspektivitaet']) + '''
</section>'''

sec_quelle = '''<section class="card" id="quelle">
<h2>4. Quelle oder Darstellung?</h2>
<p class="hint">Wiederholung der Quellenarbeit aus allen Modulen.</p>
<p><strong>Quellen</strong> stammen aus der Zeit selbst. <strong>Darstellungen</strong> wurden später über die Zeit geschrieben oder gestaltet.</p>
''' + M.zuord('qd', 'Quellen erkennen', 'Ordne zu: Quelle oder Darstellung?', [('q', 'Quelle'), ('d', 'Darstellung')], [
    ('Brief eines Soldaten von der Front 1916', 'q'),
    ('Ein Geldschein über eine Milliarde Mark aus dem Jahr 1923', 'q'),
    ('Der Text der Weimarer Verfassung von 1919', 'q'),
    ('Ein Schulbuchtext über die Novemberrevolution aus dem Jahr 2020', 'd'),
    ('Ein Spielfilm über das Krisenjahr 1923', 'd'),
    ('Ein Diagramm zur Arbeitslosigkeit, heute aus alten Zahlen erstellt', 'd')],
    'Richtig. Achte immer auf die Entstehungszeit: aus der Zeit selbst ist eine Quelle, später entstanden ist eine Darstellung.',
    'Frage bei jeder Karte: Wann ist das entstanden?', 'Quelle oder Darstellung', ['quellenarbeit'], zcls='') + '''
<div class="akte">
 <span class="stamp">Quelle</span>
 <p><strong>Textquelle:</strong> Artikel 231 des Versailler Vertrags, unterzeichnet am 28. Juni 1919:</p>
 <blockquote class="q"><p>„Die alliierten und assoziierten Regierungen erklären, und Deutschland erkennt an, dass Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind, die die alliierten und assoziierten Regierungen und ihre Staatsangehörigen infolge des ihnen durch den Angriff Deutschlands und seiner Verbündeten aufgezwungenen Krieges erlitten haben.“</p></blockquote>
 <p class="hint">Versailler Vertrag vom 28. Juni 1919, Artikel 231, amtliche deutsche Fassung (Rechtschreibung angepasst).</p>
</div>
''' + M.mc('s231', 'Quellenarbeit', 'S1. Warum empörte gerade dieser Artikel viele Deutsche?', [
    ('a', 'Er gab Deutschland und seinen Verbündeten die Verantwortung für den Krieg und seine Schäden. Er war die Grundlage für die Reparationen. Viele sprachen deshalb vom „Kriegsschuldartikel“.'),
    ('b', 'Er schaffte den Kaiser ab.'),
    ('c', 'Er erlaubte Deutschland, eine große Armee aufzubauen.')], 'a', {
    'a': 'Richtig. Nationalistische Gegner der Republik nutzten den Artikel, um gegen den Vertrag und gegen die Demokraten zu hetzen, die ihn unterschreiben mussten.',
    'b': 'Nein. Der Kaiser hatte schon im November 1918 abgedankt.',
    'c': 'Nein. Der Vertrag begrenzte das deutsche Heer auf 100.000 Mann.'}, 'Kriegsschuldartikel', ['quellenarbeit', 'ursachen_folgen']) + '''
</section>'''

sec_merk = '''<section class="card" id="merksaetze">
<h2>5. Merksätze prüfen</h2>
<p>Nicht jeder Merksatz stimmt. Prüfe genau.</p>
''' + M.multi('merk', 'Merksätze', 'M1. Welche Merksätze sind richtig? Wähle alle richtigen aus.', [
    ('jubel', 'Bei Kriegsbeginn 1914 gab es in manchen Städten Jubel, doch viele Menschen auf dem Land und in Arbeiterfamilien waren besorgt.'),
    ('heimat', 'Im Ersten Weltkrieg mussten Frauen in der Heimat viele Arbeiten übernehmen, zum Beispiel in Fabriken.'),
    ('dolch', 'Das deutsche Heer war 1918 unbesiegt und wurde nur von der Heimat verraten.'),
    ('golden', 'Zwischen 1924 und 1929 erholte sich die Wirtschaft, auch mit Krediten aus den USA.'),
    ('mehrheit', 'Die NSDAP gewann 1932 in einer freien Wahl die absolute Mehrheit.')], ['jubel', 'heimat', 'golden'],
    'Richtig. Du kannst wahre Aussagen von Legenden und Fehlern unterscheiden.',
    {'dolch': 'Vorsicht, das ist die Dolchstoßlegende. Die Oberste Heeresleitung selbst hatte im Herbst 1918 einen Waffenstillstand verlangt, weil der Krieg militärisch verloren war.',
     'mehrheit': 'Nein. Das beste freie Ergebnis der NSDAP lag im Juli 1932 bei 37,3 Prozent.'},
    'Denke an die Dolchstoßlegende und an die Wahlergebnisse.', 'Merksätze prüfen', ['fachwissen', 'perspektivitaet']) + M.text('q2', 'Weiterdenken · Vergleich',
    'Q2. Vergleiche: Was unterscheidet unser Grundgesetz von 1949 von der Weimarer Verfassung? Nenne einen Unterschied und erkläre, welche Lehre man aus Weimar gezogen hat.',
    'Im Grundgesetz ... Das ist eine Lehre aus Weimar, weil ...', {"min": 60, "worte": 14, "need": 2, "saetze": 2, "gruppen": [
        {"w": ["prasident", "notverordnung", "artikel 48", "funf", "5 prozent", "misstrauensvotum", "verfassungsgericht", "menschenwurde", "grundrecht", "verbot", "wehrhaft", "kanzler"], "miss": "Nenne einen konkreten Unterschied, zum Beispiel die geringere Macht des Bundespräsidenten, die Fünf-Prozent-Hürde oder das konstruktive Misstrauensvotum."},
        {"w": ["weil", "denn", "deshalb", "damit", "dadurch", "sodass"], "miss": "Erkläre die Lehre mit „weil“, „damit“ oder „deshalb“."}],
        "ok": "Sehr gut. Das Grundgesetz wurde bewusst als Antwort auf das Scheitern von Weimar geschrieben. Man spricht von einer „wehrhaften Demokratie“."},
    'Weiterdenken Grundgesetz', ['historisches_urteil']) + '''
</section>'''

glossar = [
    ('Stellungskrieg', 'Kriegsform im Ersten Weltkrieg: Die Armeen standen sich jahrelang in Schützengräben gegenüber, ohne dass sich die Front stark bewegte.'),
    ('Steckrübenwinter', 'Der Hungerwinter 1916/17. Weil Kartoffeln fehlten, aßen viele Menschen fast nur Steckrüben.'),
    ('Novemberrevolution', 'Der Umsturz im November 1918. Er begann mit dem Aufstand der Matrosen in Kiel und führte zum Ende der Monarchie.'),
    ('Versailler Vertrag', 'Friedensvertrag nach dem Ersten Weltkrieg, unterzeichnet am 28. Juni 1919. Deutschland verlor Gebiete und musste Reparationen zahlen.'),
    ('Reparationen', 'Zahlungen als Wiedergutmachung für Kriegsschäden.'),
    ('Dolchstoßlegende', 'Die Lüge, das deutsche Heer sei 1918 unbesiegt gewesen und von Demokraten und Revolutionären in der Heimat „von hinten erdolcht“ worden.'),
    ('Hyperinflation', 'Extreme Geldentwertung. 1923 kostete ein Brot zeitweise Milliarden Mark.'),
    ('Präsidialkabinett', 'Regierung ab 1930, die sich auf den Reichspräsidenten und seine Notverordnungen stützte, nicht auf eine Mehrheit im Reichstag.'),
    ('Quelle und Darstellung', 'Eine Quelle stammt aus der untersuchten Zeit. Eine Darstellung wurde später über diese Zeit verfasst.'),
]
nachweise = [
    'Versailler Vertrag vom 28. Juni 1919, Artikel 231, amtliche deutsche Fassung, Rechtschreibung angepasst.',
    'Daten nach den Modulen 001 bis 006 und dem LeMO-Portal des Deutschen Historischen Museums: Attentat von Sarajevo 28. Juni 1914; Ausrufung der Republik 9. November 1918; Waffenstillstand 11. November 1918; Weimarer Verfassung 11. August 1919; Mord an Walther Rathenau 24. Juni 1922; Hitlerputsch 9. November 1923; Ernennung Brünings 30. März 1930.',
    'Reichstagswahl Juli 1932: NSDAP 37,3 Prozent.',
]
lerncheck = ['Ich kann die wichtigsten Ereignisse von 1914 bis 1933 zeitlich ordnen.', 'Ich kann erklären, welche Belastungen die Weimarer Republik hatte.', 'Ich kann Quellen und Darstellungen unterscheiden.']

abs_html = a1_html('<p>Ein Mitschüler behauptet: <em>„Die Weimarer Republik war von Anfang an zum Scheitern verurteilt. Da konnte niemand etwas machen.“</em></p>',
    'A1. Wie beurteilst du die Aussage?', [
        ('a', 'Sie stimmt. Bei so vielen Belastungen hatte die Republik keine Chance.'),
        ('b', 'Sie stimmt so nicht. Die Republik hatte schwere Belastungen, aber auch Chancen und ruhigere Jahre. Ihr Ende war nicht vorherbestimmt: Menschen trafen Entscheidungen, etwa für Präsidialkabinette.'),
        ('c', 'Sie stimmt nicht, denn die Republik hatte gar keine Probleme.')])
abs_cfg = {"ok": ["b"], "fb": {
    "a": "Denk an die Jahre 1924 bis 1929 und an die Rechte der Verfassung. Und denk an die Entscheidungen ab 1930. Wähle noch einmal.",
    "b": "Gut abgewogen. Historikerinnen und Historiker betonen heute: Das Scheitern war nicht unvermeidlich. Begründe das in A2.",
    "c": "Nicht ganz. Versailles, Inflation und Wirtschaftskrise waren schwere Belastungen. Wähle noch einmal."},
    "krit": {"min": 80, "worte": 18, "need": 3, "saetze": 2, "gruppen": [
        {"w": ["versailles", "inflation", "krise", "arbeitslos", "dolchsto", "putsch", "reparation", "belast"], "miss": "Nenne mindestens eine Belastung der Republik."},
        {"w": ["chance", "wahlrecht", "frauen", "grundrecht", "verfassung", "1924", "golden", "stabil", "erhol"], "miss": "Nenne auch eine Chance oder eine ruhigere Phase der Republik."},
        {"w": ["entscheid", "hindenburg", "notverordnung", "prasidial", "politiker", "nicht unvermeidlich", "anders", "weil", "deshalb"], "miss": "Erkläre, warum das Scheitern nicht vorherbestimmt war, und verbinde deine Gedanken mit „weil“ oder „deshalb“."}],
        "ok": "Sehr gut begründet. Du wägst Belastungen und Chancen ab und zeigst, dass Menschen Verantwortung trugen. Das ist ein echtes historisches Urteil."},
    "a2legend": "A2. Begründe dein Urteil in drei bis fünf Sätzen. Nenne mindestens eine Belastung, eine Chance und eine Entscheidung von Menschen.",
    "a2ph": "Die Aussage stimmt so nicht, weil ..."}

M.build(intro='Von 1914 bis 1933: Weltkrieg, Revolution, erste Demokratie und schwere Krisen. In diesem Lerncheck wiederholst du die Module 001 bis 006 mit gemischten Aufgaben und fällst am Ende ein eigenes Urteil.',
        ziele=['Du ordnest wichtige Ereignisse von 1914 bis 1930 auf einer Zeitleiste.', 'Du wendest Fachbegriffe richtig an.', 'Du ordnest Belastungen der Republik.', 'Du unterscheidest Quellen und Darstellungen.', 'Du prüfst Merksätze und erkennst Legenden.'],
        nav=[('zeitleiste', 'Zeitleiste'), ('begriffe', 'Fachbegriffe'), ('ursachen', 'Belastungen'), ('quelle', 'Quelle oder Darstellung'), ('merksaetze', 'Merksätze')],
        mission=mission, diag_html=diag_html, diag=diag, sections='\n\n'.join([sec_zeit, sec_begr, sec_urs, sec_quelle, sec_merk]),
        glossar=glossar, nachweise=nachweise, lerncheck=lerncheck, abs_html=abs_html, abs_cfg=abs_cfg,
        abs_hint='„Die Republik hatte schwere Belastungen, zum Beispiel ...“ · „Aber sie hatte auch Chancen, denn ...“ · „Ab 1930 entschieden ...“',
        next_text='Weiter geht es mit Modul 008: Wie gelangten die Nationalsozialisten an die Macht?')
