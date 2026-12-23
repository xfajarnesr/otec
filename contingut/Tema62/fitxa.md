# Tema 62 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Portes lògiques. Tècniques de disseny i simplificació de funcions lògiques*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple o una expressió. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa una taula de veritat o un mapa petit a la pissarra.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=13cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què es diu que la NAND és una porta universal?

::: {custom-style="Clau"}
**▶ Perquè amb NAND sola es poden fer la NOT, l'AND i l'OR, i aquestes tres ja permeten construir qualsevol funció.**
:::

La NOT surt unint les entrades: $\overline{A\cdot A}=\overline{A}$. L'AND és una NAND seguida d'una NAND d'inversor. L'OR és una NAND amb les entrades negades, per De Morgan: $\overline{\overline{A}\cdot\overline{B}}=A+B$. A la pràctica, una suma de productes passa a dos nivells de NAND sense canviar el dibuix. Amb la NOR passa el mateix, partint del producte de sumes.

### 2 · Què és una indiferència i per què ajuda a simplificar?

::: {custom-style="Clau"}
**▶ És una combinació d'entrades que no pot passar o que no ens importa; com que pot valer 0 o 1, la fem servir només si fa més gran un grup.**
:::

L'exemple típic és el BCD: les combinacions 10 a 15 no existeixen. En el detector de primers, $F=\Sigma m(2,3,5,7)$, sense indiferències queda $\overline{A}\,\overline{B}C+\overline{A}BD$; amb indiferències, $\overline{B}C+BD$. Es marquen amb X, mai amb un 0, que és un error dels temaris antics.

### 3 · La forma mínima d'una funció és única? I la canònica?

::: {custom-style="Clau"}
**▶ La canònica sí, perquè és la taula de veritat escrita; la mínima no sempre, perquè hi pot haver diverses cobertures amb el mateix cost.**
:::

Cada funció té una sola primera forma canònica (Σm) i una sola segona (ΠM). En canvi, al mapa hi pot haver implicants primers no essencials que es poden triar de maneres diferents, amb el mateix nombre de termes. A més, «mínim» depèn del criteri: menys portes, menys entrades o menys nivells (que vol dir més velocitat).

### 4 · Per què el mapa de Karnaugh s'ordena en codi Gray i fins a quantes variables serveix?

::: {custom-style="Clau"}
**▶ Perquè dues cel·les veïnes només difereixin en una variable i aquesta desaparegui en agrupar-les; és pràctic fins a 4 variables, i amb esforç fins a 5 o 6.**
:::

Amb Gray, $A\overline{B}+AB=A$ es veu com dos uns enganxats. Més enllà de 4 variables cal dibuixar diversos mapes superposats i les adjacències deixen de ser evidents. Llavors es fa servir Quine-McCluskey, que és tabular i programable, o programes heurístics com Espresso.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com introduiries l'àlgebra de Boole a 4t d'ESO sense espantar l'alumnat?

::: {custom-style="Clau"}
**▶ Començant pels interruptors i els llums que ja coneixen, i deixant l'àlgebra per al final, com a drecera.**
:::

Primer, interruptors en sèrie i en paral·lel i el commutat d'escala, amb un circuit real o simulat. Després, la taula de veritat com a «llista de tots els casos». El mapa de Karnaugh es presenta com un joc de fer grups. L'àlgebra arriba quan ja tenen la intuïció, i Logisim els permet veure al moment si dues expressions són equivalents.

### 6 · Simulador o protoboard?

::: {custom-style="Clau"}
**▶ Tots dos, i en aquest ordre: simular per pensar i corregir, i muntar per entendre que una porta és un xip amb alimentació i potes.**
:::

El simulador (Logisim-evolution, Tinkercad) dona retroacció immediata i evita les frustracions del cablejat. La protoboard ensenya el que el simulador amaga: alimentar el xip, les entrades CMOS que no poden quedar a l'aire, el patillatge i els errors reals. L'avaluació pot demanar les dues coses, i el muntatge només quan la simulació funciona.

### 7 · Si ja tenim Arduino, per què ensenyar portes lògiques?

::: {custom-style="Clau"}
**▶ Perquè una condició de codi és una funció lògica: qui entén portes i De Morgan escriu condicions correctes i curtes.**
:::

`if (!(A || B))` és el mateix que `if (!A && !B)`, i molts errors de programació són De Morgan mal aplicat. A més, les portes són més ràpides i no necessiten programa. A l'aula, la SA fa les dues coses: el circuit amb el 74HC00 i la mateixa funció programada, i l'alumnat compara cost, velocitat i flexibilitat.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 63) Com es construeix una NAND en CMOS i per què consumeix tan poc?

::: {custom-style="Clau"}
**▶ Amb quatre transistors: dos PMOS en paral·lel cap a l'alimentació i dos NMOS en sèrie cap a massa; en repòs, una de les dues branques sempre està tallada.**
:::

Si les dues entrades són 1, els NMOS condueixen i la sortida va a 0; si n'hi ha alguna a 0, algun PMOS connecta la sortida a l'alimentació. Com que no hi ha camí directe entre alimentació i massa, en repòs gairebé no hi passa corrent, i el consum apareix sobretot en les commutacions. Per això la NAND és la porta bàsica del CMOS.

### 9 · (Tema 64) Quina diferència hi ha entre un circuit combinacional i un de seqüencial?

::: {custom-style="Clau"}
**▶ En el combinacional la sortida només depèn de les entrades d'ara; en el seqüencial depèn també de l'estat anterior, és a dir, té memòria.**
:::

La memòria apareix quan una sortida torna a l'entrada. Amb dues NOR creuades es fa el biestable RS, la cel·la de memòria més simple. Tot el que hem vist en aquest tema (taula, Karnaugh) també serveix per dissenyar la lògica que calcula l'estat següent d'un comptador o d'un autòmat.

### 10 · (Temes 61 i 70) On apareixen portes lògiques fora de l'electrònica?

::: {custom-style="Clau"}
**▶ En pneumàtica (vàlvules selectora i de simultaneïtat), en els automatismes de contactes i en els PLC, que programen funcions lògiques.**
:::

La vàlvula selectora fa una O i la de simultaneïtat una I: el comandament bimanual d'una premsa és una AND. En un esquema de contactes, sèrie és AND i paral·lel és OR, igual que en el llenguatge de contactes (LD) dels PLC (IEC 61131-3). La lògica és la mateixa; només canvia el suport.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna a la idea central: *tota decisió de sí o no és una taula de veritat, i tota taula de veritat és un circuit*. Explica-ho amb la majoria de 3 del tribunal i acaba amb una connexió a l'aula.
:::
