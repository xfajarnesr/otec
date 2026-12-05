#!/usr/bin/env python3
"""Genera la web estàtica d'OTEC a _site/ a partir de contingut/TemaNN/*.md.

Ús:  python3 build.py        (cal tenir pandoc instal·lat)
"""
import html
import json
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path

ARREL = Path(__file__).parent
CONTINGUT = ARREL / "contingut"
SORTIDA = ARREL / "_site"
SECCIONS = [("guio", "Guió"), ("dossier", "Dossier"), ("fitxa", "Fitxa")]

KATEX = "static/katex/"


def pandoc(md: str, desplaca: int = 1) -> str:
    r = subprocess.run(
        ["pandoc", "-f", "markdown", "-t", "html5", "--katex", f"--shift-heading-level-by={desplaca}"],
        input=md, capture_output=True, text=True, check=True,
    )
    return r.stdout


def neteja_md(md: str):
    """Treu el títol principal (el posa la pàgina) i retorna (subtítol, cos)."""
    linies = md.splitlines()
    if linies and linies[0].startswith("# "):
        linies = linies[1:]
    cos = "\n".join(linies).lstrip("\n")
    subtitol = ""
    m = re.match(r"\*([^*\n].*?)\*\s*\n", cos)
    if m:
        subtitol, cos = m.group(1), cos[m.end():]
    cos = re.sub(r"```\{=openxml\}.*?```", "", cos, flags=re.S)
    return subtitol, cos


def text_pla(fragment: str) -> str:
    t = re.sub(r"<span class=\"math[^\"]*\">\\[\(\[](.*?)\\[\)\]]</span>", r" \1 ", fragment, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def slug(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def index_h2(cos: str, prefix: str):
    """Afegeix id als <h2> i retorna (html, [(id, títol)])."""
    toc = []

    def subst(m):
        attrs, contingut = m.group(1), m.group(2)
        titol = text_pla(contingut)
        hid = f"{prefix}-{slug(titol)[:40] or len(toc)}"
        toc.append((hid, titol))
        attrs = re.sub(r'\sid="[^"]*"', "", attrs)
        return f'<h2 id="{hid}"{attrs}>{contingut}</h2>'

    return re.sub(r"<h2([^>]*)>(.*?)</h2>", subst, cos, flags=re.S), toc


def preguntes_de_fitxa(cos_html: str, num: int, titol: str):
    """Cada <h3> de la fitxa és una pregunta; la resposta és el que ve fins al següent h2/h3."""
    out = []
    parts = re.split(r"(?=<h[23][\s>])", cos_html)
    for p in parts:
        m = re.match(r"<h3[^>]*>(.*?)</h3>(.*)", p, flags=re.S)
        if not m:
            continue
        preg = text_pla(m.group(1))
        preg = re.sub(r"^\d+\s*·\s*", "", preg)
        resposta = m.group(2).strip()
        out.append({"id": f"{num}-{len(out) + 1}", "tema": num, "titolTema": titol,
                    "pregunta": preg, "resposta": resposta})
    return out


def fitxa_amb_desplegables(cos_html: str) -> str:
    """Converteix cada pregunta (h3 + resposta) en un <details> per autoavaluar-se."""
    parts = re.split(r"(?=<h[23][\s>])", cos_html)
    res = []
    for p in parts:
        m = re.match(r"<h3[^>]*>(.*?)</h3>(.*)", p, flags=re.S)
        if m:
            res.append(f'<details class="preg"><summary>{m.group(1)}</summary>'
                       f'<div class="resp">{m.group(2)}</div></details>')
        else:
            res.append(p)
    return "".join(res)


def pagina(titol: str, cos: str, arrel: str, extra_head: str = "", classe: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="ca">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titol)} · OTEC</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚙️</text></svg>">
<link rel="stylesheet" href="{arrel}{KATEX}katex.min.css">
<link rel="stylesheet" href="{arrel}static/style.css">
<link rel="manifest" href="{arrel}manifest.webmanifest">
<meta name="theme-color" content="#1d2b3a">
{extra_head}
</head>
<body class="{classe}">
<header class="barra">
  <a class="marca" href="{arrel}index.html">⚙️ OTEC</a>
  <nav>
    <a href="{arrel}index.html">Temes</a>
    <a href="{arrel}simulacre.html">Simulacre</a>
    <a href="{arrel}preguntes.html">Preguntes</a>
    <a href="{arrel}cerca.html" aria-label="Cerca">🔍</a>
  </nav>
</header>
<main>
{cos}
</main>
<script defer src="{arrel}{KATEX}katex.min.js"></script>
<script defer src="{arrel}static/app.js"></script>
</body>
</html>
"""


def main():
    temari = json.loads((ARREL / "temari.json").read_text(encoding="utf-8"))
    if SORTIDA.exists():
        shutil.rmtree(SORTIDA)
    SORTIDA.mkdir()
    shutil.copytree(ARREL / "static", SORTIDA / "static")
    (SORTIDA / ".nojekyll").write_text("")

    fets = {}
    totes_preguntes, cerca = [], []

    for carpeta in sorted(CONTINGUT.glob("Tema*")):
        num = int(carpeta.name[4:])
        primera = (carpeta / "guio.md").read_text(encoding="utf-8").splitlines()[0]
        titol = primera.split("·", 1)[1].strip() if "·" in primera else carpeta.name
        desti = SORTIDA / "tema" / f"{num:02d}"
        desti.mkdir(parents=True)
        if (carpeta / "img").exists():
            shutil.copytree(carpeta / "img", desti / "img")

        panells, tabs = [], []
        for clau, nom in SECCIONS:
            fitxer = carpeta / f"{clau}.md"
            if not fitxer.exists():
                continue
            subtitol, md = neteja_md(fitxer.read_text(encoding="utf-8"))
            cos = pandoc(md, 0 if clau == "fitxa" else 1)
            cos, toc = index_h2(cos, clau)
            if clau == "fitxa":
                totes_preguntes += preguntes_de_fitxa(cos, num, titol)
                cos = fitxa_amb_desplegables(cos)
            # índex per a la cerca: un bloc per apartat h2
            for tros in re.split(r"(?=<h2[\s>])", cos):
                mh = re.match(r'<h2 id="([^"]+)"[^>]*>(.*?)</h2>', tros, flags=re.S)
                cerca.append({"tema": num, "seccio": clau, "nomSeccio": nom,
                              "ancora": mh.group(1) if mh else clau,
                              "apartat": text_pla(mh.group(2)) if mh else nom,
                              "text": text_pla(tros)[:6000]})
            toc_html = ""
            if len(toc) > 2:
                toc_html = '<details class="toc"><summary>Índex</summary><ol>' + "".join(
                    f'<li><a href="#{i}">{html.escape(t)}</a></li>' for i, t in toc) + "</ol></details>"
            sub = f'<p class="subtitol">{html.escape(subtitol)}</p>' if subtitol else ""
            panells.append(f'<section id="{clau}" class="panell s-{clau}" data-nom="{nom}">'
                           f'{sub}{toc_html}<div class="contingut">{cos}</div></section>')
            tabs.append(f'<a class="tab t-{clau}" href="#{clau}" data-sec="{clau}">{nom}</a>')

        bloc = next((b for n, b, _ in temari["temes"] if n == num), "")
        cos_pag = f"""
<div class="cap-tema">
  <div class="num">Tema {num}</div>
  <h1>{html.escape(titol)}</h1>
  <div class="accions">
    <button class="btn" id="marca-repas" data-tema="{num}">☐ Repassat avui</button>
    <button class="btn" onclick="window.print()">🖨️ Imprimir secció</button>
  </div>
</div>
<nav class="tabs">{''.join(tabs)}</nav>
{''.join(panells)}
<nav class="peu-tema" data-tema="{num}"></nav>
"""
        (desti / "index.html").write_text(pagina(f"Tema {num}", cos_pag, "../../", classe=f"tema bloc-{bloc}"),
                                          encoding="utf-8")
        fets[num] = titol

    # dades per al JS
    dades = {"blocs": temari["blocs"],
             "temes": [{"n": n, "bloc": b, "titol": fets.get(n, t), "fet": n in fets}
                       for n, b, t in temari["temes"]]}
    (SORTIDA / "static" / "temari.json").write_text(json.dumps(dades, ensure_ascii=False), encoding="utf-8")
    (SORTIDA / "static" / "preguntes.json").write_text(json.dumps(totes_preguntes, ensure_ascii=False), encoding="utf-8")
    (SORTIDA / "static" / "cerca.json").write_text(json.dumps(cerca, ensure_ascii=False), encoding="utf-8")

    # pàgines generals
    inici = """
<section class="hero">
  <h1>Temes de Tecnologia</h1>
  <p class="estat" id="estat"></p>
  <div class="barra-progres"><div id="progres"></div></div>
</section>
<section id="blocs"></section>
"""
    (SORTIDA / "index.html").write_text(pagina("Temes", inici, "", classe="inici"), encoding="utf-8")

    simulacre = """
<h1>Simulacre d'examen</h1>
<p class="nota">Es treuen 5 temes a l'atzar dels 71 del temari. Tries el que vulguis i et prepares amb el material en paper: 2 h de preparació, 20 min d'exposició i fins a 10 min de preguntes.</p>
<button class="btn gran" id="tirar">🎲 Treure 5 temes</button>
<div id="bola"></div>
<div id="crono" hidden>
  <div class="fases">
    <button class="btn" data-min="120">Preparació · 2 h</button>
    <button class="btn" data-min="20">Exposició · 20 min</button>
    <button class="btn" data-min="10">Preguntes · 10 min</button>
  </div>
  <div class="rellotge" id="rellotge">--:--</div>
  <div class="fases"><button class="btn" id="pausa">⏸ Pausa</button><button class="btn" id="reset">↺ Reinicia</button></div>
</div>
<h2>Historial</h2>
<ul id="historial" class="historial"></ul>
"""
    (SORTIDA / "simulacre.html").write_text(pagina("Simulacre", simulacre, "", classe="simulacre"), encoding="utf-8")

    preguntes = """
<h1>Preguntes del tribunal</h1>
<div class="filtres">
  <select id="f-tema"><option value="">Tots els temes</option></select>
  <label><input type="checkbox" id="f-fallades"> Només les que he de repassar</label>
</div>
<p class="nota" id="p-estat"></p>
<div class="targeta" id="targeta">
  <div class="t-tema" id="t-tema"></div>
  <div class="t-preg" id="t-preg"></div>
  <div class="t-resp contingut" id="t-resp" hidden></div>
  <div class="t-botons">
    <button class="btn gran" id="mostra">Mostra la resposta</button>
    <button class="btn ok" id="bé" hidden>✓ La sabia</button>
    <button class="btn ko" id="malament" hidden>✗ Repassar</button>
  </div>
</div>
"""
    (SORTIDA / "preguntes.html").write_text(pagina("Preguntes", preguntes, "", classe="preguntes"), encoding="utf-8")

    cerca_pag = """
<h1>Cerca</h1>
<input id="q" type="search" placeholder="Busca a tots els temes (p. ex. Carnot, diferencial, cos φ…)" autofocus>
<ol id="resultats" class="resultats"></ol>
"""
    (SORTIDA / "cerca.html").write_text(pagina("Cerca", cerca_pag, "", classe="cerca"), encoding="utf-8")

    (SORTIDA / "manifest.webmanifest").write_text(json.dumps({
        "name": "OTEC · Temes de Tecnologia", "short_name": "OTEC", "start_url": "./index.html",
        "display": "standalone", "background_color": "#f6f4ef", "theme_color": "#1d2b3a",
        "icons": [{"src": "static/icona.svg", "sizes": "any", "type": "image/svg+xml"}]
    }, ensure_ascii=False), encoding="utf-8")

    print(f"Fet: {len(fets)} temes, {len(totes_preguntes)} preguntes, {len(cerca)} blocs de cerca.")


if __name__ == "__main__":
    main()
