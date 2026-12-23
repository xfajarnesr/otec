# Tema 64 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits seqüencials: elements components i aplicacions*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a les peces: balancí, foto o boli?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre combinacional i seqüencial?

::: {custom-style="Clau"}
**▶ El combinacional depèn només de les entrades d'ara; el seqüencial, també de l'estat en què havia quedat.**
:::

La diferència física és un cable: la sortida torna a l'entrada. Un timbre és combinacional, i un ascensor, seqüencial: davant la mateixa crida, puja o baixa segons on és. Tot circuit seqüencial es pot dibuixar com unes portes que decideixen i uns biestables que recorden.

### 2 · Què passa si S i R valen 1 alhora?

::: {custom-style="Clau"}
**▶ Amb NOR, les dues sortides es posen a 0; el problema ve en deixar-les anar juntes, perquè no se sap qui guanya.**
:::

No es fa malbé res. Però les dues portes volen pujar alhora i decideix una diferència de nanosegons. Amb NAND les entrades són actives a 0, i la combinació prohibida és 0-0. El JK ho resol: amb 1-1, inverteix.

### 3 · Per què és millor un comptador síncron?

::: {custom-style="Clau"}
**▶ Perquè tots els bits canvien alhora i no mostra mai números falsos.**
:::

En l'asíncron, de 7 a 8 es passa per 6, 4 i 0. Amb 16 bits a 35 ns triga 560 ns, i no es llegeix bé per sobre d'1,8 MHz. El síncron arriba a uns 11 MHz, a canvi de més portes. Per dividir la freqüència d'un rellotge, l'asíncron és perfecte.

### 4 · Per què un ordinador té dues menes de RAM?

::: {custom-style="Clau"}
**▶ Perquè la SRAM és ràpida però ocupa sis transistors per bit, i la DRAM en té prou amb un i un condensador.**
:::

La DRAM és densa i barata, però la càrrega fuig i cal refrescar-la cada 64 ms, o cada 32 a la DDR5. Per això la SRAM fa de memòria cau i la DRAM, de principal. Totes dues ho obliden tot sense corrent. La flash, no.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Per què fer-ho amb xips si amb Arduino és una línia?

::: {custom-style="Clau"}
**▶ Perquè la línia fa servir la memòria, i el circuit ensenya què és recordar.**
:::

A la meva proposta conviuen: cada equip tria circuit o programa, i tots dos topen amb els mateixos rebots. Comparar les dues solucions és el més valuós. El currículum de 4t demana circuits digitals senzills i també sistemes programables.

### 6 · Quins riscos té l'activitat de la cursa?

::: {custom-style="Clau"}
**▶ Més els de la pista que els elèctrics: ensopegar amb un cable o picar contra un cantó.**
:::

Treballem a 5 V amb bateria protegida, mai a 230 V. El polsador va fora de la línia de pas i sense cantons, i els cables, recollits. Hi ha una prova prèvia amb pocs corredors. I el marcador identifica dorsals, no noms.

### 7 · Com ho fas entendre a qui es perd amb les taules?

::: {custom-style="Clau"}
**▶ Amb el cos: dues persones i una regla, «si l'altre té la mà alçada, jo l'abaixo».**
:::

Toques una espatlla i la parella canvia d'estat i s'hi queda. És el RS. Amb quatre persones en fila es fa un comptador binari, i es veu el dominó. Després passem al simulador, amb cronogrames per pintar, i només al final a l'equació.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Com dissenyaries un comptador de 0 a 5?

::: {custom-style="Clau"}
**▶ Tres biestables, la taula d'estat actual i següent, Karnaugh, i comprovar què fan el 6 i el 7.**
:::

Amb biestables D, el 6 i el 7 són indiferents i simplifiquen (tema 62). Al meu disseny, el 6 va al 7 i el 7 al 4: torna sol. També hi ha la via ràpida, detectar el 6 i esborrar, però deixa un 6 fals durant uns nanosegons.

### 9 · Hi ha biestables sense electrònica?

::: {custom-style="Clau"}
**▶ Sí: el contactor amb retenció, la vàlvula 5/2 de doble pilotatge o un interruptor de paret.**
:::

La marxa-parada d'un motor té la mateixa equació que el RS (tema 59). En pneumàtica, la 5/2 biestable es queda on l'ha deixada l'últim senyal (tema 61). Hi ha una diferència important: en tallar l'energia, el contactor s'obre, i la vàlvula i l'interruptor es queden on eren.

### 10 · Què tenen a veure amb el GRAFCET?

::: {custom-style="Clau"}
**▶ És el mateix: cada etapa és un estat, i cada transició, la condició per passar al següent.**
:::

En un circuit, l'etapa activa és en uns biestables. En un PLC, en uns bits de memòria (tema 70). Un semàfor de quatre estats en necessita dos, o quatre si es fa servir un bit per etapa. Canvia l'eina, i es pensa igual.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria què ha de recordar i quan pot canviar.» La primera part dona el nombre de biestables, i la segona, el rellotge. I si la pregunta és d'aula: «els faria comptar amb i sense biestable, i que expliquessin la diferència».
:::
