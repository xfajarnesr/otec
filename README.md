# OTEC · Web d'estudi dels temes de Tecnologia

Web per estudiar els temes de l'adquisició de l'especialitat de Tecnologia (2027) des del navegador, al PC o al mòbil.

**Web:** https://xfajarnesr.github.io/otec/

## Què hi ha

- **Temes**: els 40 temes de la proposta per blocs. Cada tema preparat té tres pestanyes amb els colors dels documents impresos: **Guió** (vermellós-taronja), **Dossier** (blau) i **Fitxa** (verd). A la fitxa, cada pregunta es desplega per autoavaluar-se.
- **Simulacre**: treu 5 temes dels 71, en tries un i hi ha cronòmetre de 2 h / 20 min / 10 min.
- **Preguntes**: totes les preguntes del tribunal en targetes; marques si la sabies o l'has de repassar.
- **Cerca**: cerca a tots els temes alhora.

El progrés (temes repassats, preguntes sabudes, simulacres) es desa al navegador de cada dispositiu.

## Com s'afegeix un tema

1. Copia `TECNO/_Claude_temes/TemaNN/src/` (els fitxers `guio.md`, `dossier.md`, `fitxa.md` i la carpeta `img/`) a `contingut/TemaNN/`.
2. Fes commit i push. GitHub Actions genera la web amb `build.py` (pandoc) i la publica en un parell de minuts.

Per provar-la en local: `python3 build.py` i obre `_site/index.html` amb un servidor (`python3 -m http.server -d _site`).
