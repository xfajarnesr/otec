# Tema 57 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Components electrònics i procediments de connexió*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna al llum de guàrdia: quina peça frena, guarda, tria o mana?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un LED necessita una resistència i una bombeta no?

::: {custom-style="Clau"}
**▶ Perquè el LED no limita el corrent: passat el seu llindar, una o dues dècimes de volt més el poden multiplicar per deu.**
:::

El filament té una resistència pròpia, que a més creix quan s'escalfa. El LED fixa la tensió (uns 2 V el vermell, 3 V el blanc) i algú altre ha de fixar el corrent. Amb 5 V i 220 Ω, el vermell es queda a 14 mA. És la recta de càrrega, i a l'aula es mesura amb un tester.

### 2 · El díode és un component actiu o passiu?

::: {custom-style="Clau"}
**▶ Depèn de la definició: no amplifica, i per això en sentit estricte és passiu; però molts llibres el posen amb els actius perquè és un semiconductor no lineal.**
:::

El criteri que faig servir és si pot lliurar al senyal més potència de la que rep, prenent-la de l'alimentació. El transistor pot i el díode corrent no. Cito sempre el criteri, perquè les dues classificacions circulen.

### 3 · Quan triaries un MOSFET i no un transistor bipolar?

::: {custom-style="Clau"}
**▶ Quan qui ha de donar l'ordre té poc corrent per oferir, com un sensor o un microcontrolador, o quan cal commutar molta potència amb poques pèrdues.**
:::

La porta del MOSFET està aïllada i només consumeix en commutar. En el meu exemple, un BC547 deixa el llum encès de dia i un 2N7000 el resol. El bipolar continua sent barat, robust i molt bo per a amplificadors senzills.

### 4 · Quina diferència hi ha entre soldadura tova i dura, i per què sense plom?

::: {custom-style="Clau"}
**▶ La tova fon per sota de 450 °C, i és la de l'electrònica; la dura, per sobre. Sense plom, perquè és tòxic per a la reproducció i la normativa el va traient.**
:::

L'aliatge clàssic d'estany i plom fonia a 183 °C; els actuals, entre 217 i 227 °C. El REACH no permet vendre al públic fil amb un 0,3 % o més de plom. I el fum que pica no és metall: és la resina del flux, que pot sensibilitzar.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Té sentit soldar a l'ESO si tot es pot simular?

::: {custom-style="Clau"}
**▶ Sí: el simulador ensenya com hauria d'anar un circuit, i la placa ensenya per què no va.**
:::

Els sabers parlen de circuits «físics o simulats». Faig totes dues coses i en aquest ordre: simular, protoboard, soldar. Una pota mal clavada o una soldadura freda no surten a cap simulador, i trobar-les és el que fa pensar.

### 6 · Com organitzes una sessió de soldadura amb trenta alumnes?

::: {custom-style="Clau"}
**▶ Per estacions: un terç solda amb extracció i ulleres, un terç verifica amb el tester i un terç documenta; roten.**
:::

Vuit o deu soldadors amb suport, zona marcada, cabells recollits i mans rentades en acabar. Abans, una placa de pràctica amb cinc juntes que avalua un company amb les fotos de referència. En grups desdoblats és més senzill, i ho demanaria.

### 7 · Com adaptes la SA a un alumne amb dificultats motrius o visuals?

::: {custom-style="Clau"}
**▶ Canvio el procediment de connexió, no l'aprenentatge: bornes, connectors de palanca o blocs magnètics en lloc de l'estany.**
:::

El criteri és que el circuit funcioni i que en sàpiga explicar cada peça. Hi ajuden la lupa amb llum, les franges de color llegides amb el mòbil o amb l'òhmetre, i els símbols grans plastificats. Qui no pot soldar pot dirigir la diagnosi.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Com calcules el temps d'un temporitzador amb un condensador?

::: {custom-style="Clau"}
**▶ Amb la descàrrega exponencial: $t=RC\ln(V/V_\text{th})$; amb 470 µF, 100 kΩ i un llindar de 2,1 V són uns 41 s.**
:::

El valor és orientatiu: el llindar del 2N7000 va de 0,8 a 3 V i el temps pot anar de 24 a 86 s. Per això els temporitzadors seriosos porten un comparador o un 555. Enllaça amb els temes 55, 58 i 67.

### 9 · Què té a veure aquest tema amb un ordinador?

::: {custom-style="Clau"}
**▶ Un processador és el mateix transistor, repetit milers de milions de cops i treballant només en tall i en conducció.**
:::

Amb quatre MOSFET es fa una porta NAND (temes 62 i 63). El 1971 un Intel 4004 en tenia 2.300; el 2024, un xip NVIDIA Blackwell, 208.000 milions. Canvia el procediment de connexió: les pistes es fan alhora que els components.

### 10 · Quin impacte ambiental té l'electrònica i què hi fas?

::: {custom-style="Clau"}
**▶ Molta barreja de materials i poca recuperació: el 22,3 % dels residus electrònics consta com a reciclat (ONU, 2024). La resposta de l'aula és reparar.**
:::

La SA inclou una fitxa de reparació amb l'esquema i la llista de peces, i la caixa va amb cargols. Els components de la protoboard tornen al calaix. És el criteri 6.1 de 4t i enllaça amb el tema 4.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria el full de dades: tensió màxima, corrent màxim i potència.» Serveix per a qualsevol component que no coneguis. I si la pregunta és d'aula: «ho mesuraria abans de discutir-ho».
:::
