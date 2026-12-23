# Tema 65 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Sistemes de control*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una fórmula. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la dutxa: què vull, què noto, què giro i quant triga a arribar?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Què hi guanyem, exactament, amb la realimentació?

::: {custom-style="Clau"}
**▶ Que el resultat depengui del sensor i gairebé no depengui del procés ni de les pertorbacions.**
:::

En un llaç, $Y/R=G/(1+GH)$. Si $GH$ és gran, queda $1/H$. És com un operacional dona un guany exacte (tema 58). El preu és que el sensor ha de ser bo i que el llaç es pot tornar inestable.

### 2 · Per què es fa servir Laplace i no directament les equacions diferencials?

::: {custom-style="Clau"}
**▶ Perquè derivar passa a ser multiplicar per *s*, i connectar components, multiplicar i sumar fraccions.**
:::

És un canvi d'idioma, com els logaritmes. Només val per a sistemes lineals i invariants que parteixen del repòs. I a més els pols, les arrels del denominador, diuen si el sistema és estable sense tornar al temps.

### 3 · Per què un control proporcional no arriba mai a la consigna?

::: {custom-style="Clau"}
**▶ Perquè per donar una ordre necessita que hi hagi error: si l'error fos zero, no empenyeria.**
:::

Al meu cotxe, la pujada demana 471 N, i el P els fabrica quedant-se 2,6 km/h curt. La integral recorda l'error passat i manté l'ordre amb error zero. Hi ha una excepció: si el procés ja porta un integrador, com un dipòsit que s'omple, davant d'un esglaó de consigna l'error és nul.

### 4 · Com sap si un sistema és estable?

::: {custom-style="Clau"}
**▶ Miro si tots els pols del llaç tancat tenen part real negativa, i amb Routh ho sé sense calcular-los.**
:::

A tercer grau, amb coeficients positius, els de dins han de guanyar els de fora: $s^3+3s^2+2s+K$ és estable si $K<6$. Routh diu sí o no. Per saber com d'a prop soc del límit, els marges de guany i de fase de Bode.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com ho explicaria a l'ESO, sense Laplace?

::: {custom-style="Clau"}
**▶ Amb la dutxa, cinc alumnes amb un cartell i una corda, i una pregunta: aquesta màquina mira o no mira?**
:::

A 3r i 4t, dibuixen el llaç d'un termòstat i en posen el nom a les peces. Després mesuren com es refreda una tassa: el 63 % del camí és la constant de temps. És el mateix concepte, amb un termòmetre.

### 6 · Per què fer oscil·lar un alumne abans d'explicar res?

::: {custom-style="Clau"}
**▶ Perquè la inestabilitat s'entén amb el cos molt abans que amb els pols.**
:::

Amb la pantalla retardada mig segon, la mateixa persona que ho feia bé no se'n surt. Diu «quan ho veig ja ha passat», i ha definit el retard. La fórmula arriba després i posa nom a una cosa viscuda.

### 7 · Quins riscos hi ha a la pràctica de la pilota?

::: {custom-style="Clau"}
**▶ Pocs: un ventilador de 12 V amb reixeta. El que ensenyo és que un llaç oscil·lant es mou quan no t'ho esperes.**
:::

Interruptor a mà, cabells recollits, ulleres amb guany alt i cap motor penjat d'un pin. I una idea per endur-se: el PID no és la seguretat. Cal un límit independent que talli.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · (Temes 66 i 67) Què passa si falla el sensor d'un llaç tancat?

::: {custom-style="Clau"}
**▶ Que el llaç obeeix una mentida, i pot portar l'actuador al màxim.**
:::

Una sonda trencada que marca zero fa escalfar sense parar. Per això s'utilitzen senyals amb zero viu (4-20 mA), comprovacions de rang, sensors duplicats i un tall independent. En llaç obert, aquest risc no existeix.

### 9 · (Tema 69) Un servo d'aeromodelisme és un sistema de control?

::: {custom-style="Clau"}
**▶ Sí, sencer: consigna en forma de pols, potenciòmetre, comparador, motor i braç, en 9 grams.**
:::

És un seguidor de posició de llaç tancat. Però tanca el seu llaç, no el nostre. El programa no sap si el braç ha arribat. En un servo industrial hi ha tres llaços, l'un dins de l'altre: corrent, velocitat i posició.

### 10 · (Tema 70) Hi ha diferència entre fer el PID amb un xip analògic o amb un Arduino?

::: {custom-style="Clau"}
**▶ La teoria és la mateixa, però el programa mira de tant en tant, i cada espera és un retard.**
:::

Si mostreja molt més de pressa que el procés, no es nota. Si no, el llaç s'acosta a l'oscil·lació. La integral es converteix en una suma, la derivada en una resta, i un `delay()` mal posat desajusta el regulador.

::: {custom-style="Memoria"}
**◆ Comodí.** «Primer dibuixaria el llaç i hi posaria els noms, després preguntaria quant triga cada peça, i al final miraria què passa si falla el sensor.» Serveix per a qualsevol sistema. I si la pregunta és d'aula: «els faria fer de regulador, amb els ulls tapats».
:::
