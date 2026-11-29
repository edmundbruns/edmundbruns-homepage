"""Stellt Übersicht und Lernpfad Klasse 7 von den alten externen Adressen auf die neuen Module um.
Aufruf: python3 umstellen7.py  (nur Module, die unter site/mathe/klasse-7/NNN/ existieren)"""
import os, re
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(HERE, '..', '..', 'site', 'mathe', 'klasse-7'))
MAP = {'rationale-zahlen-verstehen-001': '001', 'rationale-zahlen-modul-002': '002', 'rationale-zahlen-modul-003': '003', 'rationale-zahlen-modul-004': '004'}
def nr(host):
    if host in MAP: return MAP[host]
    m = re.match(r'(\d{3})', host); return m.group(1) if m else None
for rel, pre in (('index.html', ''), ('lernpfad/index.html', '../')):
    p = os.path.join(SITE, rel); s = open(p, encoding='utf-8').read(); n = 0
    def rep(m):
        global n
        k = nr(m.group(1))
        if k and os.path.exists(os.path.join(SITE, k, 'index.html')):
            n += 1; return 'href="%s%s/index.html"' % (pre, k)
        return m.group(0)
    s = re.sub(r'href="https://([a-z0-9-]+)\.(?:pages\.dev|netlify\.app)/?"', rep, s)
    s = re.sub(r'(<a[^>]*href="(?:\.\./)?\d{3}/index\.html")([^>]*?)\s*target="_blank"( rel="noopener(?: noreferrer)?")?', r'\1\2', s)
    open(p, 'w', encoding='utf-8').write(s); print(rel, n, 'Links umgestellt')
