# Tema 63 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Construcció de portes lògiques amb diverses tecnologies*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a les quatre preguntes: s'entén, empeny, triga, gasta?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què el CMOS ha desplaçat la TTL?

::: {custom-style="Clau"}
**▶ Perquè en repòs gairebé no gasta, i això és el que permet posar milions de portes en un xip.**
:::

Amb el senyal quiet, les dues xarxes mai no condueixen alhora, com una porta giratòria. Un milió de portes TTL de 10 mW serien 10 kW. A més, té més marge de soroll. El consum, però, creix amb la freqüència: a uns 20 MHz, un 74HC iguala el 7400.

### 2 · Què fa el tòtem a la sortida d'una TTL?

::: {custom-style="Clau"}
**▶ Substitueix la resistència de dalt per un transistor: un empeny cap a 1 i l'altre estira cap a 0.**
:::

Així la sortida és ràpida en tots dos sentits. El preu és un pic de corrent en cada canvi, quan condueixen tots dos, i per això es posa un condensador de 100 nF per xip. I dues sortides tòtem no es poden unir: seria un curtcircuit.

### 3 · Què és el fan-out i quant val?

::: {custom-style="Clau"}
**▶ El nombre màxim d'entrades que pot governar una sortida: deu al 7400 i vint a la 74LS.**
:::

Es calcula en els dos estats i mana el més petit: 16 entre 1,6 mA, i 400 entre 40 µA. En CMOS sortirien milers, perquè l'entrada està aïllada, però cada una afegeix capacitat i alenteix el circuit. El límit deixa de ser el corrent i passa a ser el temps.

### 4 · Per què és més habitual la NAND que la NOR?

::: {custom-style="Clau"}
**▶ Perquè en CMOS la NOR posa en sèrie els transistors P, que són els lents.**
:::

Els electrons es mouen entre dues i tres vegades millor que els forats. Totes dues fan servir quatre transistors i són universals. L'ordinador de l'Apollo es va fer només amb NOR, però eren RTL, on és la més fàcil de construir.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Té sentit ensenyar portes per dins si ja hi ha l'Arduino?

::: {custom-style="Clau"}
**▶ Sí, perquè és on l'alumnat veu que un ordinador són interruptors, i no màgia.**
:::

No els faria memoritzar la TTL. Els faria mesurar la mateixa NAND amb polsadors, relès, transistors i un xip. Els circuits digitals senzills són un saber de Tecnologia de 4t. I per programar un `if` amb seguretat ajuda haver-ne tocat un.

### 6 · Quines precaucions prens amb els xips a l'aula?

::: {custom-style="Clau"}
**▶ 5 V limitats en corrent, cap entrada a l'aire, cap sortida contra una altra i xips agafats pels extrems.**
:::

L'estàtica pot perforar l'aïllant d'un CMOS, i un xip posat al revés crema els dits. A les portes gegants, a més, el públic són nens: cantons arrodonits i res que es pugui empassar. Mai no es treballa amb 230 V.

### 7 · Què fas si un circuit s'encén sol quan l'alumne hi acosta la mà?

::: {custom-style="Clau"}
**▶ No el toco: demano a l'equip què tenen connectat i què no, perquè és la millor pregunta del projecte.**
:::

És una entrada CMOS a l'aire, i la mà hi porta els 50 Hz de la instal·lació. Amb transistors bipolars no passa, i comparar-los ensenya la diferència. Se soluciona amb 10 kΩ. A la rúbrica, explicar l'error val tant com no tenir-lo.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Com connectaries una placa de 5 V amb una de 3,3 V?

::: {custom-style="Clau"}
**▶ De 3,3 a 5, amb un 74HCT, que accepta 2 V com a 1; de 5 a 3,3, amb un divisor o un adaptador.**
:::

És el mateix problema de fa quaranta anys entre TTL i CMOS: el que una promet ha d'arribar al que l'altra demana. Passa cada curs quan algú uneix un Arduino UNO i un ESP32. Enllaça amb els temes 62 i 70.

### 9 · Encara es fa lògica amb relès?

::: {custom-style="Clau"}
**▶ Sí, on importa més que falli de manera segura que no pas que vagi de pressa.**
:::

Una parada d'emergència és una sèrie de contactes tancats: si es trenca un cable, la màquina es para. Triga uns 10 ms, un milió de vegades més que una porta TTL, però aïlla el comandament de la potència. És el tema 59.

### 10 · Quina relació hi ha entre aquestes portes i la memòria?

::: {custom-style="Clau"}
**▶ Dues portes creuades, amb la sortida de l'una a l'entrada de l'altra, ja recorden un bit.**
:::

Amb dues NAND o dues NOR surt un biestable, el principi del tema 64. La memòria ràpida del processador en fa la versió mínima, amb dos inversors CMOS i dos transistors d'accés: sis en total. I les sortides de tres estats deixen que tothom comparteixi el bus.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria què promet la sortida i què demana l'entrada, en volts i en corrent.» Serveix per a qualsevol connexió. I si la pregunta és d'aula: «els faria fer la mateixa porta de dues maneres i comparar-les».
:::
