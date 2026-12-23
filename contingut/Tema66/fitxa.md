# Tema 66 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Elements transductors i captadors en els circuits de control*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a l'habitació a les fosques: hi és, on és, quant empeny, quina calor?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre sensor, transductor i captador?

::: {custom-style="Clau"}
**▶ El sensor reacciona, el transductor converteix, i el captador és el mateix aparell vist des del circuit de control.**
:::

En un sensor de pressió, la membrana és l'element sensible, i membrana i galga juntes fan de transductor. Hi ha autors que en diuen captador només quan és a la realimentació. No és un error, és un altre conveni. Si a més dona 4-20 mA, és un transmissor.

### 2 · Un termòmetre amb dos decimals, és precís?

::: {custom-style="Clau"}
**▶ No necessàriament: els decimals són resolució, i encertar el valor és exactitud.**
:::

A la nevera del meu exemple, cada graó és de 0,1 °C i l'error, de prop d'1 °C. Ho arregla el calibratge, no un convertidor millor. Un got amb gel picat i aigua dona un zero gratuït, i a l'aula es fa en cinc minuts.

### 3 · Quin sensor de temperatura triaries?

::: {custom-style="Clau"}
**▶ NTC si vull sensibilitat i preu, Pt100 si vull exactitud, i termoparell si hi ha molta calor.**
:::

L'NTC canvia un 4,4 % per grau, però no és lineal. La Pt100 només un 0,385 %, i a canvi és estable i intercanviable. El termoparell K supera els 1.000 °C amb una punta minúscula, però necessita amplificador i compensar la unió freda.

### 4 · Per què cal un pont per a les galgues?

::: {custom-style="Clau"}
**▶ Perquè el canvi és d'una mil·lèsima, i el pont mesura només el canvi i anul·la la temperatura.**
:::

Una galga de 350 Ω varia 0,35 Ω. Amb quatre galgues, la sortida és zero en repòs i proporcional a la força. Si fa més calor, totes varien igual i no es nota. Després cal amplificar uns pocs mil·livolts.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Per què calibrar, si hi ha mòduls que ja donen el valor?

::: {custom-style="Clau"}
**▶ Perquè un mòdul dona una xifra, i calibrar ensenya quant te la pots creure.**
:::

A la meva proposta, l'alumnat compara el sensor amb una cinta mètrica a cinc distàncies i dibuixa la recta. És Matemàtiques aplicades. Després ja pot fer servir mòduls digitals, i en sabrà llegir la fitxa.

### 6 · No és arriscat fer un aparell per a una persona cega?

::: {custom-style="Clau"}
**▶ Ho seria si el presentéssim com un substitut del bastó: és un prototip, i ho diem des del primer dia.**
:::

La persona convidada és qui ens assessora. Les proves es fan en un espai buit i amb company. Treballem a 5 V. I la fitxa tècnica obliga a escriure què **no** veu l'aparell. Aquesta honestedat és el que més puntua.

### 7 · Com ho adaptes a qui es perd amb les fórmules?

::: {custom-style="Clau"}
**▶ Comença pel cos: la mà, el gel i l'eco es noten abans de calcular-los.**
:::

La NTC dins del puny fa moure l'agulla del tester. L'eco s'entén picant de mans davant d'una paret. Hi ha codi amb blocs, plantilla de la recta i rols rotatius. La fórmula arriba al final, quan ja saben què ha de sortir.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Què passa en un llaç tancat si el sensor falla?

::: {custom-style="Clau"}
**▶ Que el controlador obeeix una mentida, i ho fa amb tota l'energia que té.**
:::

És el cas del 737 MAX: el sistema llegia un sol sensor. Es combat amb redundància, amb límits de valors possibles i amb senyals com el 4-20 mA, on el zero vol dir cable trencat. Al programa cal un estat segur (tema 70).

### 9 · Per què un encoder absolut fa servir codi Gray?

::: {custom-style="Clau"}
**▶ Perquè entre posicions veïnes només canvia un bit, i un error de lectura mai no passa d'una posició.**
:::

Amb binari, de 3 a 4 canvien tres bits. Si un receptor va tard, es pot llegir un 0 o un 7. L'incremental no té aquest problema, perquè només compta polsos, però oblida on és quan se'n va la llum (tema 62).

### 10 · Es pot connectar una cèl·lula de càrrega a un Arduino?

::: {custom-style="Clau"}
**▶ Directament, no: dona 5 mV a plena càrrega, i el graó de l'Arduino és de 4,9.**
:::

Veuria un sol graó. Cal un amplificador de guany prop de 1.000 (tema 68), o un convertidor per a bàscules com l'HX711. És un bon exemple per a batxillerat: el sensor és el mateix, i tot depèn de com s'adapta el senyal.

::: {custom-style="Memoria"}
**◆ Comodí.** «Primer miraria què canvia, després com ho converteixo en tensió, i al final com sabria que m'enganya.» Serveix per a qualsevol sensor. I si la pregunta és d'aula: «els faria buscar la manera d'enganyar-lo, i que ho escrivissin a la fitxa».
:::
