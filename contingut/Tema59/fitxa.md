# Tema 59 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits de commutació amb relès*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la persiana: això separa, recorda, exclou, espera o protegeix?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre un relè i un contactor?

::: {custom-style="Clau"}
**▶ El principi és el mateix; el contactor està fet per tallar la potència d'un motor i apagar-ne l'arc.**
:::

Té tres pols de força, doble ruptura, cambres apagaespurnes i contactes auxiliars. El relè fa lògica o mana càrregues petites. Al catàleg, el contactor es tria per categoria: el mateix aparell és de 25 A amb resistències (AC-1) i de 9 A amb motors (AC-3).

### 2 · Per què costa més tallar corrent continu que altern?

::: {custom-style="Clau"}
**▶ Perquè l'arc d'alterna s'apaga quan el corrent passa per zero, cada 10 ms, i el de contínua no hi passa mai.**
:::

Un relè de placa admet 10 A a 250 V d'alterna, però només a 30 V de contínua. Per això els contactors de la bateria d'un cotxe elèctric porten imants que estiren l'arc i cambres segellades. I per a bobines petites, un díode en antiparal·lel.

### 3 · Si ja hi ha un relè tèrmic, per què calen fusibles?

::: {custom-style="Clau"}
**▶ Perquè el tèrmic és lent a propòsit: vigila la sobrecàrrega, i un curtcircuit s'ha de tallar en mil·lisegons.**
:::

El tèrmic ha de deixar passar l'arrencada, de 5 a 8 vegades el nominal. A més, no talla ell: obre el 95-96 i fa caure el contactor, que tampoc no està pensat per obrir un curtcircuit. El guardamotor reuneix les dues funcions en un sol aparell.

### 4 · Quan no faria servir l'estrella-triangle?

::: {custom-style="Clau"}
**▶ Quan la càrrega demana parell des del primer moment, perquè en estrella només en queda un terç.**
:::

Una cinta plena o un muntacàrregues no arrencarien. Tampoc si el motor és de 230/400 V en una xarxa de 400, ni si el límit de la ITC-BT-47 és massa baix: amb 4 kW compleix, i amb 11 kW no. Llavors, arrencador suau o variador.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Té sentit ensenyar relès a l'ESO, si hi ha l'Arduino?

::: {custom-style="Clau"}
**▶ Sí, perquè el relè es veu, se sent i es toca: la lògica hi és a la vista, sense programa.**
:::

Primer el circuit cablejat, i després el mateix comandament amb una placa. Comparar-los és l'activitat bona: quants cables desapareixen, i què passa si el programa es penja. A més, l'Arduino necessita un relè per manar qualsevol cosa seriosa.

### 6 · Com garanteix la seguretat en un projecte amb motors?

::: {custom-style="Clau"}
**▶ Amb 6 V o menys, la parada a mà i la norma que cap alumne no connecta un relè a 230 V.**
:::

El risc que més es menysprea és el mecànic: engranatges i dits. I el tèrmic: un motor encallat escalfa els cables, i per això hi ha un fusible rearmable. Els quadres a 400 V són per a cicles, cablejats sense tensió. La maqueta no puja persones.

### 7 · Com avaluaria que entenen el circuit i no l'han copiat?

::: {custom-style="Clau"}
**▶ Amb una avaria: desconnecto un cable d'amagat i han de dir què esperen mesurar abans de mesurar-ho.**
:::

Qui ha copiat un esquema prova cables a l'atzar. Qui l'entén talla el problema per la meitat. Ho completo amb una explicació oral d'un membre triat a l'atzar i amb la justificació de si la plataforma ha de portar retenció o no.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Quan triaria un transistor en comptes d'un relè?

::: {custom-style="Clau"}
**▶ Quan hi ha moltes maniobres, cal PWM o es vol silenci; el relè, quan cal aïllar o tallar 230 i 400 V.**
:::

A una maniobra per minut, un relè de placa a ple corrent té garantits 69 dies. El transistor no es desgasta, però s'escalfa i, obert, té fuites. Sovint van junts: el transistor mana la bobina, amb el seu díode. És el tema 60.

### 9 · Què té a veure un quadre de relès amb un PLC?

::: {custom-style="Clau"}
**▶ El llenguatge de contactes del PLC és el dibuix dels quadres de relès, posat en horitzontal.**
:::

La sèrie és una AND, el paral·lel una OR, i la retenció, un biestable. El PLC guanya quan hi ha més de quatre o cinc relès auxiliars, perquè canviar el programa no demana recablejar. Però la força continua passant per un contactor. Temes 62 i 70.

### 10 · Hi ha relès en un habitatge?

::: {custom-style="Clau"}
**▶ Molts: el telerruptor del passadís, l'automàtic de l'escala, el contactor de l'acumulador i els dels electrodomèstics.**
:::

El telerruptor és un relè biestable: cada impuls canvia l'estat, i amb polsadors en paral·lel s'encén des de tants punts com es vulgui, sense commutadors de creuament. És més fàcil d'ampliar i surt al tema 53. El termòstat també en porta un.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria què passa si es talla un cable.» Serveix per a gairebé qualsevol pregunta d'aquest tema: si la màquina s'atura, el circuit està ben pensat. I si la pregunta és d'aula: «els ho faria tocar i escoltar abans de dibuixar-ho».
:::
