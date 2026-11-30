# -*- coding: utf-8 -*-
"""Baukasten fuer SOL-Geschichte Jahrgang 9 (Module 006, 007, 011, 012, 013).
Nimmt CSS, Sende-Helfer und Programmlogik aus klasse-9/008 und baut neue Inhalte."""
import json, html, os, re

BASE = '/home/claude/edmundbruns-homepage/'
TPL = open(BASE + 'site/geschichte/klasse-9/008/index.html', encoding='utf8').read()
ENDPOINT = re.search(r'"endpoint": "([^"]+)"', TPL).group(1)

HEAD_CSS = TPL[TPL.index('<style>'):TPL.index('</head>')]
ENGINE = TPL[TPL.index('const S={lernweg'):TPL.index('</script>\n</body>')]
ENGINE = ENGINE.replace('"SOL Geschichte 5, Modul "', '"SOL Geschichte 9, Modul "')
assert '"SOL Geschichte 9, Modul "' in ENGINE

CHRONOS_SVG = TPL[TPL.index('<div class="av">'):TPL.index('</div><div><p class="who">')] + '</div>'


def esc(s):
    return html.escape(s, quote=True)


def chronos(text):
    return ('<div class="chronos">' + CHRONOS_SVG + '<div><p class="who">Chronos, Hüter der Zeit</p><p>'
            + text + '</p></div></div>')


class Modul:
    def __init__(self, nr, titel, bereich):
        self.nr, self.titel, self.bereich = nr, titel, bereich
        self.tasks = []

    # ---------- Aufgabenformen ----------
    def _fs(self, name, legend, opts, typ):
        h = '<fieldset style="border:0;padding:0;margin:0"><legend class="legend">' + legend + '</legend><div class="opts">'
        for v, t in opts:
            h += '<label><input type="' + typ + '" name="' + name + '" value="' + v + '"><span>' + t + '</span></label>'
        return h + '</div></fieldset>'

    def _wrap(self, tag, inner, lw=None):
        a = ' data-lw="' + lw + '"' if lw else ''
        return '<div class="task"' + a + '><span class="tag">' + tag + '</span>' + inner + '</div>'

    def mc(self, id, tag, legend, opts, richtig, fb, name, komp, zusatz=False, lw=None, extra=''):
        self.tasks.append(dict(id=id, typ='mc', richtig=richtig, fb=fb, name=name, komp=komp, zusatz=zusatz))
        inner = self._fs(id, legend, opts, 'radio') + '<button class="btn" type="button" id="' + id + 'Check">Prüfen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>' + extra
        return self._wrap(tag, inner, lw)

    def multi(self, id, tag, legend, opts, richtig, ok, hinweis, tipp, name, komp, zusatz=False, lw=None, extra=''):
        self.tasks.append(dict(id=id, typ='multi', richtig=richtig, ok=ok, hinweis=hinweis,
                               fehlt='Es fehlen noch # zutreffende Antworten. ', tipp=tipp, name=name, komp=komp, zusatz=zusatz))
        inner = (self._fs(id, legend, opts, 'checkbox') + '<button class="btn" type="button" id="' + id + 'Check">Prüfen</button>'
                 '<button class="btn sec" type="button" id="' + id + 'Reset">Zurücksetzen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>' + extra)
        return self._wrap(tag, inner, lw)

    def zuord(self, id, tag, auftrag, zones, pieces, ok, hint, name, komp, hilfe=None, zcls='z3', zusatz=False, lw=None):
        ps = [dict(k=id + 'k' + str(i + 1), t=t, z=z) for i, (t, z) in enumerate(pieces)]
        self.tasks.append(dict(id=id, typ='zuord', pieces=ps, ok=ok, hint=hint, name=name, komp=komp,
                               zones=[z for z, _ in zones], zusatz=zusatz))
        h = ('<p><strong>Auftrag:</strong> ' + auftrag + '</p><p class="hint">Tippe eine Karte an und danach das passende Feld. '
             'Mit der Maus kannst du die Karten auch ziehen. Eine falsch abgelegte Karte kannst du wieder antippen und neu ablegen.</p>'
             '<div class="chips" id="' + id + 'Pieces" aria-label="Karten zum Zuordnen"></div><div class="zones ' + zcls + '">')
        for z, t in zones:
            h += ('<div class="zone" data-task="' + id + '" data-zone="' + z + '" tabindex="0" role="button" aria-label="Ablegen bei '
                  + esc(t) + '"><h4>' + t + '</h4><div class="drop"></div></div>')
        h += ('</div><button class="btn" type="button" id="' + id + 'Check">Zuordnung prüfen</button><button class="btn sec" type="button" id="'
              + id + 'Reset">Zurücksetzen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>')
        if hilfe:
            h += '<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> ' + hilfe + '</div>'
        return self._wrap(tag, h, lw)

    def order(self, id, tag, auftrag, items, ok, hint, name, komp, hilfe=None, zusatz=False, lw=None):
        self.tasks.append(dict(id=id, typ='order', items=items, ok=ok, hint=hint, name=name, komp=komp, zusatz=zusatz))
        h = ('<p><strong>Auftrag:</strong> ' + auftrag + '</p><div class="order" id="' + id + 'List" aria-label="Liste zum Ordnen"></div>'
             '<button class="btn" type="button" id="' + id + 'Check">Reihenfolge prüfen</button><button class="btn sec" type="button" id="'
             + id + 'Reset">Neu mischen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>')
        if hilfe:
            h += '<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> ' + hilfe + '</div>'
        return self._wrap(tag, h, lw)

    def luecke(self, id, tag, auftrag, text, luecken, ok, hint, name, komp, hilfe=None, zusatz=False, lw=None):
        """text enthaelt {0}, {1} ...; luecken = [(richtig, [optionen])]"""
        self.tasks.append(dict(id=id, typ='luecke', richtig=[r for r, _ in luecken], ok=ok, hint=hint, name=name, komp=komp, zusatz=zusatz))
        sels = []
        for i, (r, opts) in enumerate(luecken):
            s = '<select id="' + id + '_' + str(i) + '" aria-label="Lücke ' + str(i + 1) + '"><option value="">wählen</option>'
            s += ''.join('<option value="' + esc(o) + '">' + o + '</option>' for o in opts) + '</select>'
            sels.append(s)
        h = ('<p><strong>Auftrag:</strong> ' + auftrag + '</p><p class="cloze">' + text.format(*sels) + '</p>'
             '<button class="btn" type="button" id="' + id + 'Check">Lücken prüfen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>')
        if hilfe:
            h += '<div class="notice" data-lw="sicher"><strong>Hilfe:</strong> ' + hilfe + '</div>'
        return self._wrap(tag, h, lw)

    def text(self, id, tag, legend, placeholder, krit, name, komp, zusatz=True, lw='weiter', hilfe=None):
        self.tasks.append(dict(id=id, typ='text', krit=krit, name=name, komp=komp, zusatz=zusatz))
        h = ('<label class="legend" for="' + id + '">' + legend + '</label><textarea id="' + id + '" placeholder="' + esc(placeholder) + '"></textarea>')
        if hilfe:
            h += '<p class="hint" data-lw="sicher"><strong>Satzanfänge:</strong> ' + hilfe + '</p>'
        h += ('<p class="hint">Offene Antworten werden zusätzlich von der Lehrkraft gelesen.</p><button class="btn" type="button" id="' + id
              + 'Check">Antwort prüfen</button><div class="fb" id="' + id + 'Fb" role="status" aria-live="polite"></div>')
        return self._wrap(tag, h, lw)

    # ---------- Seite ----------
    def build(self, *, intro, ziele, nav, mission, diag_html, diag, sections, glossar, nachweise, lerncheck,
              abs_html, abs_cfg, abs_hint, next_text, eyebrow=None, ergebnis_extra='', minuten='45 bis 60 Minuten'):
        nr, titel = self.nr, self.titel
        cfg = {"modul": nr, "titel": titel, "bereich": self.bereich, "version": "1.0.0", "key": "sol-geschichte-9-" + nr,
               "endpoint": ENDPOINT, "next": next_text, "badges": [], "startOk": "Alles bereit. Es geht weiter mit dem Auftrag."}
        navh = '\n'.join(' <a href="#' + a + '">' + t + '</a>' for a, t in
                         [("start", "Start"), ("mission", "Die Mission"), ("diagnose", "Was glaubst du?")] + nav +
                         [("glossar", "Fachwörter"), ("lerncheck", "Lerncheck"), ("abschluss", "Abschlussmission"), ("ergebnis", "Ergebnis")])
        lc = ''.join('<div class="task"><fieldset style="border:0;padding:0;margin:0"><legend class="legend">' + s + '</legend><div class="scale">'
                     + ''.join('<label><input type="radio" name="lc' + str(i + 1) + '" value="' + v + '">' + v + '</label>' for v in ("Noch unsicher", "Geht schon", "Sicher"))
                     + '</div></fieldset></div>' for i, s in enumerate(lerncheck))
        gl = ''.join('<details class="gloss"><summary>' + a + '</summary><div class="body">' + b + '</div></details>' for a, b in glossar)
        nw = '<h3>Woher stammen die Texte?</h3><details class="gloss"><summary>Nachweise der Quellen und Zahlen</summary><div class="body"><ul>' + ''.join('<li>' + n + '</li>' for n in nachweise) + '</ul></div></details>'
        body = f'''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#4a4458">
<meta name="description" content="SOL Geschichte Jahrgang 9, Modul {nr}: {esc(titel)}">
<title>SOL Geschichte 9 | Modul {nr} | {esc(titel)}</title>
{HEAD_CSS}</head>
<body class="lw-standard">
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
    <div class="eyebrow">{eyebrow or self.bereich} · Modul {nr}</div>
    <h1>{titel}</h1>
    <p>{intro}</p>
   </div>
   <div class="badge"><span>Modul</span><strong>{nr}</strong><span>{minuten}</span></div>
  </div>
 </div>
</header>
<div class="progress"><div class="shell"><div class="track" role="progressbar" aria-label="Lernfortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="pbar"><div class="bar" id="pfill"></div></div><div class="ptext" id="ptext">0 Schritte</div></div></div>
<div class="layout">
<aside class="side no-print"><nav aria-label="Modulabschnitte">
{navh}
</nav></aside>
<main id="content">

<section class="card" id="start">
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
<ul>{''.join('<li>' + z + '</li>' for z in ziele)}</ul>
<div class="notice privacy"><strong>Datenschutz:</strong> Deine Eingaben werden nur auf diesem Gerät gespeichert, damit du später weiterarbeiten kannst. Erst wenn du am Ende auf „Ergebnis an die Lehrkraft senden“ tippst, werden die angezeigten Angaben übertragen. Es gibt keine Werbung, kein Tracking und keine Weitergabe an Dritte. Mit „Gespeicherten Stand löschen“ entfernst du alles wieder von diesem Gerät.</div>
<button class="btn" type="button" id="startBtn">Modul starten</button>
<button class="btn danger" type="button" id="clearBtn">Gespeicherten Stand löschen</button>
<div class="fb" id="startFb" role="status" aria-live="polite"></div>
</section>

<section class="card" id="mission">
{mission}
</section>

<section class="card" id="diagnose">
<h2>Was glaubst du?</h2>
<p>Drei kurze Fragen zum Einstieg. Sie werden nicht benotet und helfen dir nur bei der Einschätzung.</p>{diag_html}<button class="btn" type="button" id="dCheck">Einschätzung auswerten</button><div class="fb" id="dFb" role="status" aria-live="polite"></div>
</section>

{sections}

<section class="card" id="glossar">
<h2>Fachwörter</h2>
{gl}{nw}
</section>

<section class="card" id="lerncheck">
<h2>Mein Lerncheck</h2>
<p>Wähle für jede der drei Aussagen genau eine Antwort. Das ist keine Note, sondern deine eigene Einschätzung.</p><div id="selfcheck">{lc}</div>
<div class="grid2">
 <div class="field"><label for="rCan">Das habe ich heute verstanden</label><textarea id="rCan"></textarea></div>
 <div class="field"><label for="rHard">Das fiel mir noch schwer</label><textarea id="rHard"></textarea></div>
</div>
<div class="field"><label for="rOpen">Diese Frage ist bei mir noch offen</label><textarea id="rOpen"></textarea></div>
<p class="hint">Schreibe hier nichts Privates. Es geht nur um dein Lernen im Fach Geschichte.</p>
</section>

<section class="card" id="abschluss">
<h2>Abschluss: dein Urteil</h2>
{abs_html}
<div class="task">
 <span class="tag">Begründung</span>
 <label class="legend" for="a2">{abs_cfg['a2legend']}</label>
 <textarea id="a2" placeholder="{esc(abs_cfg['a2ph'])}"></textarea>
 <p class="hint" data-lw="sicher"><strong>Satzanfänge:</strong> {abs_hint}</p>
 <p class="hint">Offene Antworten werden zusätzlich von der Lehrkraft gelesen.</p>
 <button class="btn gold" type="button" id="a2Check">Begründung prüfen</button>
 <div class="fb" id="a2Fb" role="status" aria-live="polite"></div>
</div>
</section>

<section class="card" id="ergebnis">
<h2>Dein Ergebnis</h2>
<p class="notice"><strong>So gibst du ab:</strong> Schritt 1: „Ergebnis erstellen“. Danach erscheint deine Auswertung und der Knopf zum Senden (Schritt 2).</p>
<button class="btn" type="button" id="buildBtn">Ergebnis erstellen</button>
<div class="fb" id="buildFb" role="status" aria-live="polite"></div>
<div class="result" id="resultPanel">
 <div class="score">
  <div class="ring" id="ring"><i id="ringTxt">0 / 0</i></div>
  <div>
   <p><span class="lamp" id="lamp"></span><strong id="lampTxt">Noch nicht ausgewertet</strong></p>
   <p id="empfehlung"></p>
  </div>
 </div>
 <h3>Aufgabenüberblick</h3>
 <ul id="analyse"></ul>
 <h3>Zusammenfassung für die Lehrkraft</h3>
 <div class="pay" id="summary"></div>
 <div class="no-print">
  <button class="btn sec" type="button" id="copyBtn">Zusammenfassung kopieren</button>
  <button class="btn sec" type="button" id="printBtn">Drucken</button>
 </div>
 <h3>Welche Daten werden gesendet?</h3>
 <p>Zeitstempel, Name oder Lerncode, Klasse, E-Mail, Modulnummer und Modultitel, Themenbereich, Lernweg, Fortschritt, die Ergebnisse aller Aufgaben, deine Freitexte, der Lerncheck, die Gesamtpunktzahl und Hinweise auf Auffälligkeiten. Keine versteckten Gerätedaten.</p>
 <button class="btn gold" type="button" id="sendBtn">Ergebnis an die Lehrkraft senden</button>
 <button class="btn sec" type="button" id="retryBtn" hidden>Erneut senden</button>
 <div class="fb" id="sendFb" role="status" aria-live="polite"></div>
</div>
{ergebnis_extra}
</section>

</main></div>
<footer>SOL Geschichte 9 · Modul {nr} · Keine Cookies, kein Tracking · © Dr. Edmund Bruns · CC BY-NC 4.0 · <a href="../../../datenschutz/index.html">Datenschutz</a> · <a href="../../../impressum/index.html">Impressum</a></footer>
<form name="sol-geschichte-9" method="POST" data-netlify="true" netlify-honeypot="bot-field" hidden>
 <input name="form-name" value="sol-geschichte-9"><input name="bot-field">
 <input name="payload"><input name="modul_id"><input name="name"><input name="klasse"><input name="email"><input name="lernweg"><input name="punkte"><input name="zusammenfassung">
</form>
<script>
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const CFG={json.dumps(cfg, ensure_ascii=False)};
const TASKS={json.dumps(self.tasks, ensure_ascii=False)};
const DIAG={json.dumps(diag, ensure_ascii=False)};
const ABS={json.dumps({k: v for k, v in abs_cfg.items() if k in ('ok', 'fb', 'krit')}, ensure_ascii=False)};
{ENGINE}</script>
</body>
</html>
'''
        body = body.replace('</script>\n</body>', '</script>\n</body>')
        out = BASE + f'site/geschichte/klasse-9/{nr}/index.html'
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w', encoding='utf8').write(body)
        # Selbstkontrolle
        for bad in (' – ', ' — '):
            if bad in re.sub(r'<[^>]+>', ' ', body):
                print('WARNUNG Gedankenstrich gefunden')
        ids = re.findall(r'id="([^"]+)"', body)
        dup = {i for i in ids if ids.count(i) > 1}
        if dup:
            print('WARNUNG doppelte IDs:', dup)
        print(out, len(body.encode('utf8')) // 1024, 'KB')


def diag_fragen(fragen):
    """fragen = [(name, tag, legend, [(v,t)])]"""
    h = ''
    for n, tag, leg, opts in fragen:
        h += ('<div class="task"><span class="tag">' + tag + '</span><fieldset style="border:0;padding:0;margin:0"><legend class="legend">' + leg
              + '</legend><div class="opts">' + ''.join('<label><input type="radio" name="' + n + '" value="' + v + '"><span>' + t + '</span></label>' for v, t in opts)
              + '</div></fieldset></div>')
    return h


def a1_html(akte, legend, opts):
    return ('<div class="akte"><span class="stamp">Zu prüfen</span>' + akte + '</div><div class="task"><span class="tag">Entscheidung</span>'
            '<fieldset style="border:0;padding:0;margin:0"><legend class="legend">' + legend + '</legend><div class="opts">'
            + ''.join('<label><input type="radio" name="a1" value="' + v + '"><span>' + t + '</span></label>' for v, t in opts)
            + '</div></fieldset><button class="btn" type="button" id="a1Check">Entscheidung prüfen</button><div class="fb" id="a1Fb" role="status" aria-live="polite"></div></div>')
