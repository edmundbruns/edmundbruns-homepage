# -*- coding: utf-8 -*-
"""Baukasten fuer SOL Geschichte 9, Module 014 bis 019.
Nutzt Kopf (CSS, ebSend) und Skript-Engine aus klasse-9/010 als Vorlage."""
import json, os, re, html

BASE = '/home/claude/edmundbruns-homepage/'
TPL = open(BASE + 'site/geschichte/klasse-9/010/index.html', encoding='utf-8').read()
LINES = TPL.split('\n')
HEAD = '\n'.join(LINES[:173])          # bis einschliesslich </head>
ERGEBNIS = '\n'.join(LINES[321:350])  # <section id="ergebnis"> ... </section>
ENGINE = '\n'.join(LINES[363:])       # ab const S=...
ENGINE = ENGINE.replace('"SOL Geschichte 5, Modul "', '"SOL Geschichte 9, Modul "')
assert 'SOL Geschichte 9, Modul' in ENGINE
ENDPOINT = re.search(r'"endpoint": "([^"]+)"', TPL).group(1)
CHRONOS_SVG = re.search(r'<div class="av">(<svg.*?</svg>)</div>', TPL, re.S).group(1)

ESC = html.escape


def chronos(text):
    return ('<div class="chronos"><div class="av">' + CHRONOS_SVG + '</div><div><p class="who">Chronos, Hüter der Zeit</p>'
            + ''.join('<p>' + t + '</p>' for t in (text if isinstance(text, list) else [text])) + '</div></div>')


def fbdiv(i):
    return f'<div class="fb" id="{i}Fb" role="status" aria-live="polite"></div>'


def radios(name, legend, opts, typ='radio'):
    o = ''.join(f'<label><input type="{typ}" name="{name}" value="{v}"><span>{t}</span></label>' for v, t in opts)
    return f'<fieldset style="border:0;padding:0;margin:0"><legend class="legend">{legend}</legend><div class="opts">{o}</div></fieldset>'


class Modul:
    def __init__(self, nr, titel, bereich, eyebrow, intro, nxt, lernziele):
        self.nr, self.titel, self.bereich, self.eyebrow, self.intro, self.nxt = nr, titel, bereich, eyebrow, intro, nxt
        self.lernziele = lernziele
        self.tasks = []
        self.sections = []  # (id, navtitel, html)
        self.diag = None
        self.abs = None
        self.lc = []

    # ---------- Aufgaben ----------
    def _add(self, t, html_):
        self.tasks.append(t)
        return html_

    def mc(self, id, legend, opts, richtig, fbs, name, komp, tag='Auswahl', zusatz=False, lw=None):
        t = dict(id=id, typ='mc', richtig=richtig, fb=fbs, name=name, komp=komp, zusatz=zusatz)
        lwattr = f' data-lw="{lw}"' if lw else ''
        h = (f'<div class="task"{lwattr}><span class="tag">{tag}</span>' + radios(id, legend, opts)
             + f'<button class="btn" type="button" id="{id}Check">Prüfen</button>' + fbdiv(id) + '</div>')
        return self._add(t, h)

    def multi(self, id, legend, opts, richtig, ok, hinweis, tipp, name, komp, tag='Mehrfachauswahl'):
        t = dict(id=id, typ='multi', richtig=richtig, ok=ok, hinweis=hinweis, fehlt='Es fehlen noch # zutreffende Antworten. ',
                 tipp=tipp, name=name, komp=komp)
        h = (f'<div class="task"><span class="tag">{tag}</span>' + radios(id, legend, opts, 'checkbox')
             + f'<button class="btn" type="button" id="{id}Check">Prüfen</button><button class="btn sec" type="button" id="{id}Reset">Zurücksetzen</button>'
             + fbdiv(id) + '</div>')
        return self._add(t, h)

    def zuord(self, id, auftrag, zones, pieces, ok, hint, name, komp, hilfe=None, tag='Zuordnen', zcls='z3'):
        ps = [dict(k=f'{id}k{i+1}', t=p[0], z=p[1]) for i, p in enumerate(pieces)]
        t = dict(id=id, typ='zuord', pieces=ps, ok=ok, hint=hint, name=name, komp=komp, zones=[z for z, _ in zones])
        zh = ''.join(f'<div class="zone" data-task="{id}" data-zone="{z}" tabindex="0" role="button" aria-label="Ablegen bei {ESC(n)}"><h4>{n}</h4><div class="drop"></div></div>' for z, n in zones)
        h = (f'<div class="task"><span class="tag">{tag}</span><p><strong>Auftrag:</strong> {auftrag}</p>'
             '<p class="hint">Tippe eine Karte an und danach das passende Feld. Mit der Maus kannst du die Karten auch ziehen. Eine falsch abgelegte Karte kannst du wieder antippen und neu ablegen.</p>'
             f'<div class="chips" id="{id}Pieces" aria-label="Karten zum Zuordnen"></div><div class="zones {zcls}">{zh}</div>'
             f'<button class="btn" type="button" id="{id}Check">Zuordnung prüfen</button><button class="btn sec" type="button" id="{id}Reset">Zurücksetzen</button>'
             + fbdiv(id) + (f'<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> {hilfe}</div>' if hilfe else '') + '</div>')
        return self._add(t, h)

    def order(self, id, auftrag, items, ok, hint, name, komp, hilfe=None, tag='Zeitleiste'):
        t = dict(id=id, typ='order', items=items, ok=ok, hint=hint, name=name, komp=komp)
        h = (f'<div class="task"><span class="tag">{tag}</span><p><strong>Auftrag:</strong> {auftrag}</p>'
             f'<div class="order" id="{id}List" aria-label="Liste zum Ordnen"></div>'
             f'<button class="btn" type="button" id="{id}Check">Reihenfolge prüfen</button><button class="btn sec" type="button" id="{id}Reset">Neu mischen</button>'
             + fbdiv(id) + (f'<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> {hilfe}</div>' if hilfe else '') + '</div>')
        return self._add(t, h)

    def luecke(self, id, auftrag, parts, optionen, ok, hint, name, komp, hilfe=None, tag='Lückentext'):
        """parts: Liste aus Text und ('richtiges Wort') abwechselnd; optionen: gemeinsame Auswahlliste."""
        richtig = []
        out = ''
        for p in parts:
            if isinstance(p, tuple):
                i = len(richtig)
                richtig.append(p[0])
                o = '<option value="">bitte wählen</option>' + ''.join(f'<option value="{ESC(x)}">{x}</option>' for x in optionen)
                out += f'<select id="{id}_{i}" aria-label="Lücke {i+1}">{o}</select>'
            else:
                out += p
        t = dict(id=id, typ='luecke', richtig=richtig, ok=ok, hint=hint, name=name, komp=komp)
        h = (f'<div class="task"><span class="tag">{tag}</span><p><strong>Auftrag:</strong> {auftrag}</p><p class="cloze">{out}</p>'
             f'<button class="btn" type="button" id="{id}Check">Lücken prüfen</button>' + fbdiv(id)
             + (f'<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> {hilfe}</div>' if hilfe else '') + '</div>')
        return self._add(t, h)

    def text(self, id, legend, placeholder, krit, name, komp, zusatz=True, tag='Weiterdenken', lw='weiter', hilfe=None):
        t = dict(id=id, typ='text', krit=krit, name=name, komp=komp, zusatz=zusatz)
        lwattr = f' data-lw="{lw}"' if lw else ''
        h = (f'<div class="task"{lwattr}><span class="tag">{tag}</span><label class="legend" for="{id}">{legend}</label>'
             f'<textarea id="{id}" placeholder="{ESC(placeholder)}"></textarea>'
             + (f'<p class="hint" data-lw="sicher"><strong>Satzanfänge:</strong> {hilfe}</p>' if hilfe else '')
             + '<p class="hint">Offene Antworten werden zusätzlich von der Lehrkraft gelesen.</p>'
             f'<button class="btn" type="button" id="{id}Check">Antwort prüfen</button>' + fbdiv(id) + '</div>')
        return self._add(t, h)

    def hot(self, id, finds, alle, done, name, komp, tag='Kartenarbeit', anweisung='Tippe in der Karte auf den gesuchten Ort oder wähle ihn unten aus.'):
        t = dict(id=id, typ='hot', finds=finds, alle=alle, done=done, name=name, komp=komp)
        h = (f'<div class="task"><span class="tag">{tag}</span><h3>Suchauftrag</h3><p class="hint">{anweisung}</p><p id="{id}Task"></p>'
             f'<div class="chips" id="{id}Alt" aria-label="Orte auswählen, gleichwertig zum Antippen in der Karte"></div>'
             f'<button class="btn sec" type="button" id="{id}Reset">Aufgabe zurücksetzen</button>' + fbdiv(id) + '</div>')
        return self._add(t, h)

    # ---------- Seitenteile ----------
    def section(self, id, nav, h2, body):
        self.sections.append((id, nav, f'<section class="card" id="{id}">\n<h2>{h2}</h2>\n{body}\n</section>'))

    def diagnose(self, fragen, alle, fast, wenig, extra=None, nav='Was glaubst du?'):
        """fragen: (name, tag, legend, opts, richtig)"""
        body = '<p>Drei kurze Fragen zum Einstieg. Sie werden nicht benotet und helfen dir nur bei der Einschätzung.</p>'
        for n, tag, leg, opts, r in fragen:
            body += f'<div class="task"><span class="tag">{tag}</span>' + radios(n, leg, opts) + '</div>'
        body += '<button class="btn" type="button" id="dCheck">Einschätzung auswerten</button><div class="fb" id="dFb" role="status" aria-live="polite"></div>'
        self.diag = dict(fragen=[dict(n=f[0], r=f[4]) for f in fragen], alle=alle, fast=fast, wenig=wenig, extra=extra or [])
        self.section('diagnose', nav, 'Was glaubst du?', body)

    def lerncheck(self, aussagen):
        body = '<p>Wähle für jede der drei Aussagen genau eine Antwort. Das ist keine Note, sondern deine eigene Einschätzung.</p><div id="selfcheck">'
        for i, a in enumerate(aussagen, 1):
            body += (f'<div class="task"><fieldset style="border:0;padding:0;margin:0"><legend class="legend">{a}</legend><div class="scale">'
                     + ''.join(f'<label><input type="radio" name="lc{i}" value="{v}">{v}</label>' for v in ['Noch unsicher', 'Geht schon', 'Sicher'])
                     + '</div></fieldset></div>')
        body += ('</div>\n<div class="grid2">\n <div class="field"><label for="rCan">Das habe ich heute verstanden</label><textarea id="rCan"></textarea></div>\n'
                 ' <div class="field"><label for="rHard">Das fiel mir noch schwer</label><textarea id="rHard"></textarea></div>\n</div>\n'
                 '<div class="field"><label for="rOpen">Diese Frage ist bei mir noch offen</label><textarea id="rOpen"></textarea></div>\n'
                 '<p class="hint">Schreibe hier nichts Privates. Es geht nur um dein Lernen im Fach Geschichte.</p>')
        self.section('lerncheck', 'Lerncheck', 'Mein Lerncheck', body)

    def abschluss(self, akte, legend, opts, ok, fbs, a2legend, a2placeholder, satzanfaenge, krit, nachsatz=''):
        body = akte
        body += ('<div class="task">\n <span class="tag">Entscheidung</span>\n ' + radios('a1', legend, opts)
                 + '\n <button class="btn" type="button" id="a1Check">Entscheidung prüfen</button>\n <div class="fb" id="a1Fb" role="status" aria-live="polite"></div>\n</div>\n'
                 '<div class="task">\n <span class="tag">Begründung</span>\n'
                 f' <label class="legend" for="a2">{a2legend}</label>\n <textarea id="a2" placeholder="{ESC(a2placeholder)}"></textarea>\n'
                 f' <p class="hint" data-lw="sicher"><strong>Satzanfänge:</strong> {satzanfaenge}</p>\n'
                 ' <p class="hint">Offene Antworten werden zusätzlich von der Lehrkraft gelesen.</p>\n'
                 ' <button class="btn gold" type="button" id="a2Check">Begründung prüfen</button>\n <div class="fb" id="a2Fb" role="status" aria-live="polite"></div>\n</div>' + nachsatz)
        self.abs = dict(ok=ok, fb=fbs, krit=krit)
        self.section('abschluss', 'Abschlussmission', 'Abschluss: dein Urteil', body)

    # ---------- Ausgabe ----------
    def build(self):
        nr, titel = self.nr, self.titel
        head = HEAD
        head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="SOL Geschichte Jahrgang 9, Modul {nr}: {ESC(titel)}">', head)
        head = re.sub(r'<title>.*?</title>', f'<title>SOL Geschichte 9 | Modul {nr} | {ESC(titel, quote=False)}</title>', head)
        start = self.sections_start()
        order = ['start'] + [s[0] for s in self.sections]
        nav = '<a href="#start">Start</a>\n' + ''.join(f' <a href="#{i}">{n}</a>\n' for i, n, _ in self.sections) + ' <a href="#ergebnis">Ergebnis</a>'
        pflicht = [t for t in self.tasks if not t.get('zusatz')]
        nsteps = 2 + len(pflicht) + 2
        cfg = {"modul": nr, "titel": titel, "bereich": self.bereich, "version": "1.0.0", "key": f"sol-geschichte-9-{nr}",
               "endpoint": ENDPOINT, "next": self.nxt, "badges": [], "startOk": "Alles bereit. Es geht weiter mit dem Auftrag."}
        J = lambda o: json.dumps(o, ensure_ascii=False)
        script = ('<script>\n"use strict";\nconst $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];\n'
                  f'const CFG={J(cfg)};\nconst TASKS={J(self.tasks)};\nconst DIAG={J(self.diag)};\nconst ABS={J(self.abs)};\n' + ENGINE)
        erg = ERGEBNIS
        body = f'''<body class="lw-standard">
<header>
 <div class="shell">
  <div class="topline">
   <div>SOL Geschichte 9 · Oberschule Niedersachsen</div>
   <div class="tools" aria-label="Lesehilfen">
    <button type="button" id="easyBtn" aria-pressed="false">Leichter lesen</button>
    <button type="button" id="speakBtn">Vorlesen</button>
    <button type="button" id="stopBtn">Stopp</button>
   </div>
  </div>
  <div class="hero">
   <div>
    <div class="eyebrow">{self.eyebrow}</div>
    <h1>{titel}</h1>
    <p>{self.intro}</p>
   </div>
   <div class="badge"><span>Modul</span><strong>{nr}</strong><span>45 bis 60 Minuten</span></div>
  </div>
 </div>
</header>
<div class="progress"><div class="shell"><div class="track" role="progressbar" aria-label="Lernfortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="pbar"><div class="bar" id="pfill"></div></div><div class="ptext" id="ptext">0 von {nsteps} Schritten</div></div></div>
<div class="layout">
<aside class="side no-print"><nav aria-label="Modulabschnitte">
 {nav}
</nav></aside>
<main id="content">

{start}

{chr(10).join(s[2] for s in self.sections)}

{erg}

</main></div>
<footer>SOL Geschichte 9 · Modul {nr} · Keine Cookies, kein Tracking · © Dr. Edmund Bruns · CC BY-NC 4.0 · <a href="../../../datenschutz/index.html">Datenschutz</a> · <a href="../../../impressum/index.html">Impressum</a></footer>
<form name="sol-geschichte-9" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
 <input name="form-name" value="sol-geschichte-9"><input name="bot-field">
 <input name="payload"><input name="modul_id"><input name="name"><input name="klasse"><input name="email"><input name="lernweg"><input name="punkte"><input name="zusammenfassung">
</form>
{script}'''
        out = head + '\n' + body
        if not out.rstrip().endswith('</html>'):
            out = out.rstrip() + '\n</html>\n'
        # Pruefungen
        for bad in [' – ', ' — ']:
            assert bad not in out, f'Gedankenstrich gefunden: {out[out.index(bad)-60:out.index(bad)+60]}'
        for t in self.tasks:
            for suf in ['Fb']:
                assert f'id="{t["id"]}{suf}"' in out, t['id']
        p = BASE + f'site/geschichte/klasse-9/{nr}/index.html'
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w', encoding='utf-8').write(out)
        print(p, len(out.encode()), 'Bytes,', len(self.tasks), 'Aufgaben,', nsteps, 'Schritte')

    def sections_start(self):
        lz = ''.join(f'<li>{x}</li>' for x in self.lernziele)
        return f'''<section class="card" id="start">
<h2>Bevor du beginnst</h2>
<div class="grid2">
 <div class="field"><label for="name">Name oder Lerncode</label><input type="text" id="name" autocomplete="name" maxlength="80" required><span class="hint">Wenn du deinen Namen nicht eingeben möchtest, nutze deinen Lerncode.</span></div>
 <div class="field"><label for="klasse">Klasse</label><input type="text" id="klasse" maxlength="30" required placeholder="zum Beispiel 9a"><span class="hint">Möglich sind zum Beispiel 9a, Klasse 9a, R9a oder nur 9.</span></div>
 <div class="field"><label for="email">E-Mail-Adresse</label><input type="email" id="email" autocomplete="email" maxlength="120" required><span class="hint">An diese Adresse kann deine Rückmeldung gehen.</span></div>
 <fieldset class="field" style="border:0;padding:0;margin:0;grid-column:1/-1"><legend class="legend">Mein Lernweg</legend>
  <div class="chips" role="radiogroup" aria-label="Lernweg wählen">
   <button type="button" class="chip" data-lwbtn="sicher" aria-pressed="false">Sicher werden</button>
   <button type="button" class="chip" data-lwbtn="standard" aria-pressed="true">Standard</button>
   <button type="button" class="chip" data-lwbtn="weiter" aria-pressed="false">Weiterdenken</button>
  </div>
  <p class="hint" id="lwInfo">Standard: ausgewogene Mischung aus Erklärung und eigener Arbeit.</p>
 </fieldset>
</div>
<h3>Das lernst du in diesem Modul</h3>
<ul>{lz}</ul>
<div class="notice privacy"><strong>Datenschutz:</strong> Deine Eingaben werden nur auf diesem Gerät gespeichert, damit du später weiterarbeiten kannst. Erst wenn du am Ende auf „Ergebnis an die Lehrkraft senden“ tippst, werden die angezeigten Angaben übertragen. Es gibt keine Werbung, kein Tracking und keine Weitergabe an Dritte. Mit „Gespeicherten Stand löschen“ entfernst du alles wieder von diesem Gerät.</div>
<button class="btn" type="button" id="startBtn">Modul starten</button>
<button class="btn danger" type="button" id="clearBtn">Gespeicherten Stand löschen</button>
<div class="fb" id="startFb" role="status" aria-live="polite"></div>
</section>'''


def kr(gruppen, ok, minc=60, worte=12, need=None, saetze=2, nover=False):
    d = dict(min=minc, worte=worte, need=need or len(gruppen), saetze=saetze, gruppen=[dict(w=w, miss=m) for w, m in gruppen], ok=ok)
    if nover:
        d['nover'] = True
    return d


def quelle(titel, inhalt, stamp='Quelle'):
    return f'<div class="akte">\n <span class="stamp">{stamp}</span>\n <p><strong>{titel}</strong></p>\n{inhalt}\n</div>'


def zitat(text, nachweis):
    return f'<blockquote style="margin:10px 0;padding:10px 14px;background:#fff;border-radius:10px">{text}<br><span class="hint">{nachweis}</span></blockquote>'


def gloss(items):
    return ''.join(f'<details class="gloss"><summary>{a}</summary><div class="body">{b}</div></details>' for a, b in items)


def nachweise(liste):
    return ('<h3>Woher stammen die Texte?</h3><details class="gloss"><summary>Nachweise der Quellen und Zahlen</summary><div class="body"><ul>'
            + ''.join(f'<li>{x}</li>' for x in liste) + '</ul></div></details>')
