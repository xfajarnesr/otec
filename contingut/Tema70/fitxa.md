# Tema 70 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Control programat: tipus, elements i característiques*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si la pregunta va de codi, dibuixa el cicle de scan: gairebé sempre la resposta és allà.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=13cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre un microprocessador i un microcontrolador?

::: {custom-style="Clau"}
**▶ El microprocessador és només la CPU; el microcontrolador hi suma memòria, entrades i sortides en un sol xip.**
:::

El primer és el cor d'un ordinador: molt càlcul, però necessita suport a fora. El segon governa una rentadora amb un xip i poca cosa més. A l'aula: Arduino UNO és un microcontrolador, Raspberry Pi és un ordinador. L'UNO Q del 2025 porta tots dos: un per pensar i l'altre per actuar a temps.

### 2 · Per què no fem servir un Arduino a la fàbrica?

::: {custom-style="Clau"}
**▶ Perquè el cicle és el mateix, però li falten aïllament, entrades de 24 V, immunitat al soroll, diagnòstic i certificació.**
:::

Un PLC s'ha de poder reparar d'aquí a vint anys i algú n'ha de respondre. Hi ha versions industrials d'Arduino que ho afegeixen. La tria comença sempre per una pregunta: si falla, es pot fer mal algú? Si és que sí, relé o PLC de seguretat.

### 3 · Un sensor s'activa durant 2 ms. El PLC el veurà?

::: {custom-style="Clau"}
**▶ No és segur: l'impuls ha de durar més que el filtre d'entrada i una volta de scan.**
:::

Amb un filtre de 3 ms i un scan de 4 ms en calen 7. El PLC fa una foto a cada volta, i el que passa entre dues fotos no existeix. Solucions: una entrada ràpida amb interrupció, un comptador ràpid o un sensor que allargui el senyal. Mai «fer el programa més curt» i confiar-hi.

### 4 · Per què la parada es cableja amb un contacte normalment tancat?

::: {custom-style="Clau"}
**▶ Perquè si es trenca el cable, l'entrada passa a 0 i el motor s'atura: la fallada porta a l'estat segur.**
:::

Per això al programa surt sense negar: $KM=(M+KM)\cdot P$. La mateixa idea explica que un sensor de 4-20 mA comenci a 4: un 0 vol dir avaria. I compte: això és la parada normal. La d'**emergència** talla l'energia per un circuit propi (ISO 13850).

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Blocs o text? Què faries servir i quan?

::: {custom-style="Clau"}
**▶ Tots dos: blocs per entrar-hi i text quan el dibuix ja no cap a la pantalla. El que s'avalua és la lògica, no la sintaxi.**
:::

Començo amb MakeCode a 1r i 2n, barrejo a 3r i passo a text a 4t. Els blocs no són infantils: el FBD industrial també ho és. En un mateix grup poden conviure les dues versions del semàfor, i això ja és DUA. Abans de qualsevol codi, un GRAFCET en paper.

### 6 · Com avalues un programa que l'alumne ha pogut treure d'una IA?

::: {custom-style="Clau"}
**▶ Avaluo el que hi ha abans i després del codi: el GRAFCET, la taula de proves i l'explicació davant de la maqueta.**
:::

Demano canvis en directe: «fes que el verd duri 14 segons» o «què passa si desconnecto el polsador?». Qui ho ha entès ho resol en un minut. La IA es pot fer servir si es declara, i sovint és un bon exercici: proposa codi amb `delay()` i l'alumne ha de trobar per què el polsador no respon.

### 7 · I si al centre no hi ha plaques per a tothom?

::: {custom-style="Clau"}
**▶ Es treballa en simulador i es munta per torns: la seqüència no depèn de tenir una placa per alumne.**
:::

El GRAFCET es fa en paper i amb persones que fan de cotxe i de vianant. El codi es prova a Tinkercad o Wokwi, que són gratuïts. Amb sis o set plaques n'hi ha prou per a un grup, amb rols rotatius: disseny, codi, muntatge i proves.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · (Tema 62) Si tot es pot programar, per què ensenyar portes lògiques?

::: {custom-style="Clau"}
**▶ Perquè la condició d'un `if` és una funció lògica: qui sap Boole escriu condicions curtes i correctes.**
:::

De Morgan explica per què `!(a && b)` és el mateix que `!a || !b`, un error clàssic a 4t. A més, les portes continuen sent la solució quan cal respondre en nanosegons, com en una FPGA. L'armari del tema 62 es fa de les dues maneres i es comparen.

### 9 · (Tema 61) Com passes una seqüència pneumàtica a un PLC?

::: {custom-style="Clau"}
**▶ Amb el GRAFCET: cada etapa activa una electrovàlvula i cada final de cursa és una transició.**
:::

La seqüència A+ B+ B− A− són quatre etapes més la inicial. El problema del senyal permanent, que en pneumàtica pura demana una cascada, aquí desapareix, perquè cada etapa només mira la seva transició. Canviar l'ordre és canviar el programa, no els tubs.

### 10 · (Tema 65) Un termòstat programat, és llaç obert o tancat?

::: {custom-style="Clau"}
**▶ Tancat, si mesura la temperatura i corregeix. Que sigui programat no hi té res a veure.**
:::

Un reg amb horari és programat i de llaç obert: rega encara que plogui. A la simulació del dossier, un tot o res oscil·la entre 57 i 62 °C per a una consigna de 60, i un PI s'hi queda. El maquinari pot ser el mateix; el PI, això sí, necessita potència graduable.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** que un `delay(1000)` fa perdre set ampolles de cada vuit; que el Modicon es deia 084 perquè era el projecte 84; que el Therac-25 va fallar per haver tret la barrera física; i que el 2025 les instal·lacions de robots van créixer un 11 % al món i van baixar un 11 % a la Unió Europea.
:::
