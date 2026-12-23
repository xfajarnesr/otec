# Tema 9 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Sistemes informàtics i programes*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la lletra A: teclat, CPU, memòria, programa i pantalla.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=13cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Què aporta l'arquitectura de Von Neumann i quina limitació té?

::: {custom-style="Clau"}
**▶ Guarda el programa a la mateixa memòria que les dades: canviar de feina és canviar de programa; la limitació és que CPU i memòria comparteixen camí.**
:::

Abans calia recablejar la màquina. El preu és el coll d'ampolla: la CPU espera la memòria. Es combat amb memòria cau, amb segmentació i separant dades i instruccions a la primera cau, com en l'arquitectura Harvard dels microcontroladors.

### 2 · Per què hi ha tants tipus de memòria?

::: {custom-style="Clau"}
**▶ Perquè cap memòria és alhora ràpida, gran i barata; la jerarquia ho fa semblar.**
:::

Funciona per la localitat: es tornen a demanar les dades recents i les veïnes. Amb un encert del 95 % a la cau, el temps mitjà és de 5 ns i no de 80. A escala humana, si un cicle fos un segon, la RAM serien gairebé cinc minuts i un disc dur, un any.

### 3 · Quina diferència hi ha entre un compilador i un intèrpret?

::: {custom-style="Clau"}
**▶ El compilador tradueix tot el programa abans d'executar-lo; l'intèrpret el va traduint mentre s'executa.**
:::

El compilat sol ser més ràpid, però cal un executable per a cada sistema: C o C++. L'interpretat és més còmode per provar: Python. Hi ha híbrids, com Java, amb màquina virtual. A l'Arduino, el botó «Puja» primer compila i després envia el codi a la placa.

### 4 · Programari lliure i gratuït és el mateix?

::: {custom-style="Clau"}
**▶ No: lliure vol dir que es pot usar, estudiar, compartir i millorar; gratuït només vol dir que no es paga.**
:::

LibreOffice és totes dues coses; moltes aplicacions de mòbil són gratuïtes i tancades. Dins del lliure, la GPL obliga a mantenir lliures les versions que es distribueixen i la MIT no. A l'aula ho treballo amb el criteri 6.2, que demana respectar llicències i drets d'autoria.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Cal ensenyar les peces d'un ordinador si caduquen?

::: {custom-style="Clau"}
**▶ Cal ensenyar-ne la funció, no el model: CPU, memòria, entrada i sortida són les mateixes des del 1945.**
:::

El criteri 6.1 demana analitzar els components per fer-ne un ús eficient i segur. Per això la meva rúbrica valora «què fa» i no «com es diu». I comparo aparells: mòbil, consola, servidor. L'alumnat ha de trobar les quatre peces a tots.

### 6 · I si el centre no té ordinadors per obrir?

::: {custom-style="Clau"}
**▶ Faig el teatre de la CPU: alumnes que fan de control, d'UAL i de comptador, i sobres a la paret que fan de memòria.**
:::

Executen a mà quatre instruccions i veuen que l'ordinador segueix ordres petites. També serveixen un equip avariat que passa de grup en grup, un simulador o les fotos d'un desmuntatge. El diagnòstic amb el gestor de tasques es pot fer a qualsevol ordinador que funcioni.

### 7 · Com atén la diversitat i la bretxa digital a la SA?

::: {custom-style="Clau"}
**▶ Amb peces reals, manual en text, vídeo o còmic, rols rotatius i cap tasca que demani tenir ordinador a casa.**
:::

El 86,8 % de les llars catalanes en tenen (Idescat, 2025): més d'una de cada deu, no. Per això tot es fa a classe. Els equips recuperats poden anar a famílies del centre, d'acord amb la direcció i esborrant abans els discos. El tornavís passa per totes les mans.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · En què es diferencia un ordinador d'un microcontrolador o d'un PLC?

::: {custom-style="Clau"}
**▶ L'estructura és la mateixa; canvien l'escala, el sistema operatiu i la feina, que en un cas és general i en l'altre, controlar un procés.**
:::

Un Arduino UNO té 2 kB de RAM i un sol programa, que comença a l'instant. Un PC en té milions de vegades més i reparteix el temps entre molts processos. El PLC afegeix robustesa i un cicle de lectura previsible (tema 70).

### 9 · Com enllaça amb les portes lògiques i les memòries?

::: {custom-style="Clau"}
**▶ La UAL és un circuit de portes, i els registres i la cau són biestables: els temes 62 a 64 són l'interior d'aquest.**
:::

Un sumador es fa amb XOR i AND. Un bit de cau es guarda en un biestable de sis transistors; un de DRAM, en un condensador diminut que cal refrescar molts cops per segon. Per això la DRAM és densa i barata, però més lenta.

### 10 · Quin impacte ambiental té la informàtica?

::: {custom-style="Clau"}
**▶ Molt material i poc visible: 62 milions de tones de residus electrònics el 2022, i només el 22,3 % consta com a reciclat.**
:::

La mesura més eficaç acostuma a ser allargar la vida dels equips. Windows 10 va perdre el suport ordinari l'octubre de 2025 i va deixar fora equips que funcionen. «Segona vida» respon amb el criteri 7.3, economia circular, i connecta amb el tema 4.

::: {custom-style="Memoria"}
**◆ Comodí.** «El primer que miraria és en quina capa passa: maquinari, sistema, aplicació o persona.» Serveix per a qualsevol pregunta sobre un problema informàtic, una compra o una tecnologia nova, i et dona deu segons per pensar.
:::
