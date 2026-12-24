# OTEC · Web d'estudi dels temes de Tecnologia

Web per estudiar els temes de l'adquisició de l'especialitat de Tecnologia (2027) des del navegador, al PC o al mòbil.

**Web:** https://xfajarnesr.github.io/otec/

## Què hi ha

- **Avui** (inici): el tema que toca, què pots fer segons el temps que tens, el mapa dels temes per nivell, la probabilitat si l'examen fos avui i la setmana del pràctic.
- **Temes**: els 71 temes oficials en l'ordre de preparació (40 de la selecció, 8 de reserva, 11 en versió curta i, al final, els 12 que queden fora), que es pot canviar arrossegant. Cada tema té un nivell de 0 (per elaborar) a 6 estrelles (1 = elaborat, posat automàticament). La vista **Facilitat** els ordena segons la valoració de `facilitat.json` (nota general 1-10 ± mig punt pel perfil). Mostra la probabilitat acumulada: 1 − C(71−k,5)/C(71,5).
- **Cada tema**: pestanyes **Guió**, **Dossier** i **Fitxa**, amb cronòmetre d'assaig de 20 min i les estrelles al final per apuntar el repàs amb un toc.
- **Pràctic**: pla d'entrenament de 15 setmanes amb les tres sessions setmanals (qüestions prèvies, fora de PAU, SA). Properament: banc de PAU, estadístiques, generadors i simulacres de 3 h.
- **Exàmens**: 10 preguntes tancades per tema sobre el que segur que s'ha de dir a l'exposició (tria, ordena o escriu una xifra). S'aprova amb un 8. Cada intent queda desat (`ex:NN`), i cada error enllaça l'apartat del dossier. Torna a tocar al cap de 2 dies (suspès), 7 (aprovat) o 21 (dos aprovats seguits). El banc de cada tema és a `contingut/TemaNN/examen.json`: a `tria`, la primera opció és la correcta; `on` és l'àncora del dossier, i `build.py` comprova que existeix.
- **Simulacre**: treu 5 temes dels 71, en tries un i hi ha cronòmetre de 2 h / 20 min / 10 min.
- **Preguntes**: rondes de 10 preguntes del tribunal; surten més sovint les noves i les fallades.
- **Cerca**: cerca a tots els temes alhora.

El progrés (temes repassats, preguntes sabudes, simulacres) es desa al navegador de cada dispositiu.

## Sincronització entre dispositius (full de Google)

El progrés es desa a cada navegador i, si ho configures, també en un full de Google que fa de base de dades. El codi del pont és a `apps-script/Codi.gs`, i les instruccions d'instal·lació són al principi del mateix fitxer. Després, a la web: **Pràctic → ⚙ Sincronització**, enganxes l'URL `/exec` i la clau. La clau no és al repositori. Els repassos es desen per tema (`seg:NN`) i es fusionen entre dispositius, de manera que no es perd res si apuntes coses al mòbil i al PC sense connexió.

## Com s'afegeix un tema

1. Copia `TECNO/_Claude_temes/TemaNN/src/` (els fitxers `guio.md`, `dossier.md`, `fitxa.md` i la carpeta `img/`) a `contingut/TemaNN/`.
2. Fes commit i push. GitHub Actions genera la web amb `build.py` (pandoc) i la publica en un parell de minuts.

Per provar-la en local: `python3 build.py` i obre `_site/index.html` amb un servidor (`python3 -m http.server -d _site`).
