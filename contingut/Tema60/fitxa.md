# Tema 60 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits de commutació mitjançant transistors*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la bici: això obre i tanca, recorda, espera, parpelleja o decideix?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un transistor en commutació s'escalfa menys que un que amplifica?

::: {custom-style="Clau"}
**▶ Perquè la calor és tensió per corrent, i als dos extrems un dels dos factors és gairebé zero.**
:::

En tall no hi ha corrent; en saturació hi cauen unes dècimes de volt. El màxim és al mig de la recta de càrrega: amb 12 V i 2 A, 6 W. Per això es travessa de pressa. Com més vegades per segon es creua, més es perd: és el límit de la freqüència.

### 2 · Vol dir el mateix «saturació» en un bipolar i en un MOSFET?

::: {custom-style="Clau"}
**▶ No, és gairebé el contrari: el bipolar tancat està en saturació, i el MOSFET tancat està en zona òhmica.**
:::

En el bipolar, saturar és que les dues unions estiguin en directa i la tensió quedi en uns 0,2 V. En el MOSFET, la zona de saturació és la que es comporta com una font de corrent, i serveix per amplificar. Quan fa d'interruptor és una resistència de mil·liohms.

### 3 · Per què cal un díode quan el transistor governa un relè o un motor?

::: {custom-style="Clau"}
**▶ Perquè la bobina no deixa que el corrent s'aturi de cop, i sense camí de sortida genera centenars de volts.**
:::

El díode, en antiparal·lel, no fa res en marxa i dona un camí circular al corrent quan el transistor s'obre. La tensió no passa de l'alimentació més 0,7 V. Per a la bobina d'un relè n'hi ha prou amb un 1N4148 o un 1N4007.

### 4 · Quina diferència hi ha entre els tres multivibradors?

::: {custom-style="Clau"}
**▶ Els condensadors de la unió: amb zero, dos estats estables; amb un, un de sol; amb dos, cap.**
:::

La resistència aguanta l'estat, i el condensador el fa caducar. El biestable és una memòria d'un bit; el monoestable, un temporitzador; l'astable, un rellotge. En tots tres hi ha un transistor tancat i un d'obert, i la realimentació positiva fa el salt.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Per què muntar un astable amb transistors si hi ha el 555 i l'Arduino?

::: {custom-style="Clau"}
**▶ Per a un producte triaria el 555 o l'Arduino; per entendre què passa a dins, els dos transistors.**
:::

Cada nus es pot mesurar, i l'alumnat veu un condensador que es carrega i decideix quan canvia el llum. Després l'Arduino deixa de ser màgia. És un saber explícit de Tecnologia de 4t: anàlisi i muntatge de circuits elementals, també amb simulador.

### 6 · Quins riscos té un projecte amb llum intermitent?

::: {custom-style="Clau"}
**▶ El menys visible és l'epilèpsia fotosensible: no passo mai de tres llampades per segon, i pregunto abans.**
:::

És el límit de les pautes WCAG, i el nostre llum va d'1 a 2. La resta són els habituals: piles de 4,5 V i mai 230 V, polaritat dels electrolítics, soldador al suport. I deixo clar que el llum no substitueix els reglamentaris de la bicicleta.

### 7 · Què faries si el muntatge d'un equip no parpelleja com havia calculat?

::: {custom-style="Clau"}
**▶ No el corregiria: els demanaria que mesuressin i que em diguessin quina hipòtesi de la fórmula no es compleix.**
:::

Amb els LED al col·lector, l'astable va una quarta part més ràpid, perquè el LED es queda part de la tensió. Un electrolític, a més, pot tenir un 20 % de tolerància. A la rúbrica, un ritme diferent ben explicat pot tenir la nota màxima.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Quan triaries un relè i quan un transistor?

::: {custom-style="Clau"}
**▶ Transistor si cal rapidesa, silenci o molts cicles; relè si cal aïllar o governar corrent altern.**
:::

El PWM és impossible amb un relè, que tarda uns 10 ms i es desgasta. Però per connectar un aparell de 230 V, el relè separa del tot la part de comandament. Sovint van junts: el transistor mana la bobina. Són els temes 59 i 69.

### 9 · Què té a veure un biestable amb la memòria d'un ordinador?

::: {custom-style="Clau"}
**▶ Tot: cada bit de la memòria ràpida del processador és un biestable de quatre transistors, més dos d'accés.**
:::

Manté l'estat mentre hi ha alimentació, i per això és volàtil. La memòria principal, la DRAM, guarda cada bit en un condensador i l'ha de refrescar. El primer biestable, d'Eccles i Jordan, és del 1918 i anava amb vàlvules. Enllaça amb els temes 9 i 64.

### 10 · Per què un termòstat no pot tenir un sol llindar?

::: {custom-style="Clau"}
**▶ Perquè qualsevol oscil·lació petita al voltant d'aquell valor engegaria i pararia la caldera contínuament.**
:::

El disparador de Schmitt en té dos: per exemple, engega a 19 °C i para a 21. En el circuit que he explicat són 1,62 i 0,84 V. El mateix senyal amb soroll fa 20 canvis amb un llindar i només 2 amb dos. El tema 67 el fa amb un operacional.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria en quin dels dos estats està cada transistor, i què el fa canviar.» Serveix per a qualsevol circuit d'aquest tema. I si la pregunta és d'aula: «ho faria tan lent que es pogués seguir amb el dit».
:::
