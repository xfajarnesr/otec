# OTEC · Web d'estudi dels temes de Tecnologia

Web per estudiar els temes de l'adquisició de l'especialitat de Tecnologia (2027) des del navegador, al PC o al mòbil.

**Web:** https://xfajarnesr.github.io/otec/

## Què hi ha

- **Temes**: els 40 temes de la proposta per blocs. Cada tema preparat té tres pestanyes amb els colors dels documents impresos: **Guió** (vermellós-taronja), **Dossier** (blau) i **Fitxa** (verd). A la fitxa, cada pregunta es desplega per autoavaluar-se.
- **Seguiment**: domini de cada tema (1-5) i registre de repassos (dossier, guió, preguntes, assaig en veu alta). Diu què toca repassar segons el domini (2, 4, 8, 15 o 25 dies) i quina probabilitat hi ha de treure almenys un tema a nivell 4-5 entre els 5 de la bola.
- **Pràctic**: pla d'entrenament de 15 setmanes amb les tres sessions setmanals (qüestions prèvies, fora de PAU, SA). Properament: banc de PAU, estadístiques, generadors i simulacres de 3 h.
- **Simulacre**: treu 5 temes dels 71, en tries un i hi ha cronòmetre de 2 h / 20 min / 10 min.
- **Preguntes**: totes les preguntes del tribunal en targetes; marques si la sabies o l'has de repassar.
- **Cerca**: cerca a tots els temes alhora.

El progrés (temes repassats, preguntes sabudes, simulacres) es desa al navegador de cada dispositiu.

## Sincronització entre dispositius (full de Google)

El progrés es desa a cada navegador i, si ho configures, també en un full de Google que fa de base de dades. El codi del pont és a `apps-script/Codi.gs`, i les instruccions d'instal·lació són al principi del mateix fitxer. Després, a la web: **Pràctic → ⚙ Sincronització**, enganxes l'URL `/exec` i la clau. La clau no és al repositori. Els repassos es desen per tema (`seg:NN`) i es fusionen entre dispositius, de manera que no es perd res si apuntes coses al mòbil i al PC sense connexió.

## Com s'afegeix un tema

1. Copia `TECNO/_Claude_temes/TemaNN/src/` (els fitxers `guio.md`, `dossier.md`, `fitxa.md` i la carpeta `img/`) a `contingut/TemaNN/`.
2. Fes commit i push. GitHub Actions genera la web amb `build.py` (pandoc) i la publica en un parell de minuts.

Per provar-la en local: `python3 build.py` i obre `_site/index.html` amb un servidor (`python3 -m http.server -d _site`).
