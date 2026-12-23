# Tema 68 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Amplificació i adaptació de senyals en els circuits de control*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la festa: escolta, amplia, neteja, envia, anota, respon.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un amplificador d'instrumentació i no un operacional sol?

::: {custom-style="Clau"}
**▶ Perquè no carrega el sensor, rebutja molt millor el que és comú i el guany es canvia amb una sola resistència.**
:::

Un pont dona dues tensions properes a 2,5 V i una diferència de mil·livolts. Amb 40 dB de rebuig, un brunzit d'1 V equival a 10 mV, més que el senyal. Amb els 110 dB d'un AD620, són 3 µV.

### 2 · Adaptar impedàncies és fer-les iguals?

::: {custom-style="Clau"}
**▶ Només si vull la màxima potència o si el cable és llarg i la freqüència alta. Per mesurar tensió, com més diferents, millor.**
:::

Sensor i aparell formen un divisor. Iguals, es perd la meitat. Amb una entrada cent vegades més gran, un 1 %. A l'antena sí que s'igualen, a 75 Ω, perquè l'ona no reboti. Si el sensor és feble, hi poso un seguidor.

### 3 · Per què 4-20 mA i no 0-20?

::: {custom-style="Clau"}
**▶ Perquè així un cable trencat no es confon amb una mesura de zero.**
:::

És el zero viu. Els 4 mA, a més, alimenten el transmissor, i n'hi ha prou amb dos fils. La recomanació NAMUR NE 43 fixa l'avaria per sota de 3,6 i per sobre de 21 mA. I és corrent, perquè no canvia al llarg del cable.

### 4 · Més bits vol dir millor mesura?

::: {custom-style="Clau"}
**▶ No sempre: els bits fan el graó més petit, però no treuen ni el soroll ni l'error de l'amplificador.**
:::

Un ADS1220 té 24 bits, i el fabricant n'anuncia fins a 20 d'efectius. A la bàscula del rusc, el graó era de 0,12 kg i l'offset podia ser d'1,5. Primer milloro l'entrada i faig la tara.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · No és massa difícil per a 4t d'ESO?

::: {custom-style="Clau"}
**▶ El càlcul complet, sí. La idea, no: l'operacional és una caixa amb un botó de volum.**
:::

A 4t ajusten el guany d'oïda i veuen quan satura. El decret hi demana components analògics bàsics i sensors. El mostreig entra jugant a endevinar un número en deu preguntes. El càlcul arriba a batxillerat.

### 6 · Un micròfon al menjador no envaeix la intimitat?

::: {custom-style="Clau"}
**▶ No, si només es desa un número per segon i no es grava cap so, i si tothom ho sap.**
:::

El programa calcula el volum i llença la resta. Ho escrivim a la caixa i en parlem abans amb l'equip directiu. És una ocasió per treballar la minimització de dades: agafar només el que cal. Treballem amb 5 i 12 V de fonts comercials.

### 7 · Què avalues, si la columna no fa baixar el soroll?

::: {custom-style="Clau"}
**▶ El procés, la cadena de mesura i l'honestedat de la conclusió, no pas que el menjador calli.**
:::

Hi ha tres dies apagada i dos encesa, i un gràfic. Si els companys criden per veure el vermell, és una dada, i justifica un redisseny. Avaluo els criteris 2.2, 2.3 i 4.1, i cada alumne respon una pregunta individual.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Un filtre molt fort millora un llaç de control?

::: {custom-style="Clau"}
**▶ Neteja la mesura, però l'endarrereix, i un retard pot fer oscil·lar el sistema.**
:::

Amb una constant de temps de 0,1 s, triga mig segon a creure's un canvi. En un dipòsit no importa. En un dron, cau. És el cas de la dutxa: qui corregeix amb informació vella, corregeix massa (tema 65).

### 9 · Com connectes un motor a la sortida d'un Arduino?

::: {custom-style="Clau"}
**▶ Amb un MOSFET, un díode i una font a part. La pota dona l'ordre, i no pas la potència.**
:::

Una pota treballa bé fins a uns 20 mA, i un motoret demana un ampere. Commutant amb PWM es perden dècimes de watt, i en lineal, sis. El díode absorbeix el cop de la bobina (temes 60 i 69).

### 10 · Què és l'aliàsing, i es pot corregir per programa?

::: {custom-style="Clau"}
**▶ És una ona ràpida que, mirada pocs cops, sembla lenta. Un cop mostrejada, ja no es pot corregir.**
:::

És la roda que gira enrere a les pel·lícules. Un brunzit de 50 Hz mirat 45 vegades per segon es veu com un de 5 Hz. Cal un filtre analògic abans del convertidor i mostrejar a més del doble de la freqüència màxima.

::: {custom-style="Memoria"}
**◆ Comodí.** «Seguiria el senyal pas a pas i miraria on és més petit, perquè és allà on un error fa més mal.» Serveix per a qualsevol circuit. I si la pregunta és d'aula: «els faria mesurar a cada punt de la cadena, i que trobessin on es perd el missatge».
:::
