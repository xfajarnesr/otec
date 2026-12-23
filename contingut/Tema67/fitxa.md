# Tema 67 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Elements comparadors en els circuits de control*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la família: palanca, cursor, nucli, sincro, xip, codi.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Un detector d'error i un comparador són el mateix?

::: {custom-style="Clau"}
**▶ Tots dos comparen, però el detector d'error diu quant falta, i el comparador electrònic, només qui guanya.**
:::

Un PID necessita l'error amb mida i signe. Un termòstat en té prou amb un sí o un no. Del primer es pot treure el segon, mirant-ne el signe. A l'inrevés, no.

### 2 · Per a què serveix la histèresi?

::: {custom-style="Clau"}
**▶ Perquè el soroll no faci canviar la sortida sense parar: un llindar per engegar i un altre per aturar.**
:::

A la simulació del tema, el mateix senyal fa 21 canvis amb un llindar i 3 amb dos. Es fa amb realimentació positiva. Ha de ser més gran que el soroll i més petita que l'error que podem tolerar.

### 3 · Puc fer servir un LM358 com a comparador?

::: {custom-style="Clau"}
**▶ Per a una cosa lenta, com una temperatura, sí. Si cal rapidesa, no: està fet per treballar realimentat.**
:::

Necessita més de deu microsegons per recórrer 5 V, i li costa sortir de la saturació. Un LM393 respon en cosa d'un microsegon, i la sortida en col·lector obert permet canviar de tensió o unir dues sortides. Cal recordar-ne la resistència.

### 4 · Els sincros encara es fan servir?

::: {custom-style="Clau"}
**▶ El sincro clàssic, poc. El seu descendent, el resolver, és a servomotors i a cotxes elèctrics.**
:::

No té electrònica a dins i aguanta calor, oli i vibracions. Dona el sinus i el cosinus, i un convertidor com l'AD2S1210 els passa a angle, amb fins a 16 bits. La resta amb la consigna ja la fa el programa.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Què en queda, d'aquest tema, a l'ESO?

::: {custom-style="Clau"}
**▶ La idea de comparar i de decidir quant és «prou». Els sincros, no: el decret no els demana.**
:::

A 1r i 2n hi ha la balança i el «si és més gran que». A 3r, un llindar amb codi. A 4t, la resta amb signe i la zona morta. L'LM393 calculat i el pont de potenciòmetres són de batxillerat.

### 6 · Si el panell mòbil perd energia, no és un projecte fallit?

::: {custom-style="Clau"}
**▶ Al contrari: la pregunta era si val la pena, i l'han contestada amb dades.**
:::

Un panell d'1 W guanya 1,25 Wh i la placa en gasta més de 2. Amb un de 100 W, surt a compte. Avaluo el criteri 2.3, justificar la solució, i una recomanació honesta puntua igual tant si és que sí com si és que no.

### 7 · Com ajudes l'equip que no entén per què tremola?

::: {custom-style="Clau"}
**▶ No li dono la solució: li faig llegir els dos números en veu alta mentre el servo es mou.**
:::

Veuen 540 i 543, després 544 i 541. Llavors pregunto: aquesta diferència, t'importa? El marge el proposen ells. Qui ho necessita té el codi amb blocs o amb buits i una barra que mostra cada llum.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Un comparador perfecte garanteix un control perfecte?

::: {custom-style="Clau"}
**▶ No. El llaç iguala la consigna amb la mesura, no pas amb la realitat.**
:::

Si el sensor marca dos graus de menys, l'error serà zero i farà dos graus de més. A més, hi ha el retard: al terrari, la làmpada s'apaga a 26 i encara escalfa una estona (tema 65).

### 9 · Què passa si es trenca el cable del sensor?

::: {custom-style="Clau"}
**▶ Que el comparador rep una mentida i actua amb tota seguretat. Per això cal un segon llindar.**
:::

Al terrari, 0 V vol dir molt de fred i la làmpada no s'apaga mai. Un segon comparador anul·la tot el que sigui per sota de 0,5 V. És la mateixa idea dels 4 mA en un bucle de 4-20 (tema 68).

### 10 · Com es compara dins d'un programa?

::: {custom-style="Clau"}
**▶ Amb una resta i un marge, i mai amb un «igual» exacte entre decimals.**
:::

Vigilo tres coses: els angles que passen de 359 a 1, les variables sense signe, on 3 menys 5 fa 65.533, i la coma flotant. Amb portes lògiques, la igualtat de dos bits és una XNOR (tema 62).

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria què hi ha a cada plat de la balança i què respon quan són gairebé iguals.» Serveix per a qualsevol comparador. I si la pregunta és d'aula: «els faria decidir a ells quina diferència no importa, i que ho defensessin amb dades».
:::
