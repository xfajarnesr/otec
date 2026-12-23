# Tema 58 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits electrònics analògics bàsics*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna al megàfon: això alimenta, amplifica, opera o oscil·la?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què s'usa un pont de quatre díodes si amb un ja es rectifica?

::: {custom-style="Clau"}
**▶ Perquè aprofita tot el cicle: el valor mitjà es duplica i el condensador s'ha d'esperar la meitat de temps.**
:::

Amb la mateixa capacitat, l'ondulació és aproximadament la meitat. En el meu exemple, amb la xarxa un 10 % baixa, el pont aguanta i el díode sol no arriba als 7 V del regulador. El preu són dues caigudes, uns 1,4 V, que en fonts de molt poca tensió ja pesen.

### 2 · D'on surt l'energia que amplifica un transistor?

::: {custom-style="Clau"}
**▶ De la font d'alimentació: el transistor no crea energia, dona a la de la font la forma del senyal.**
:::

És com una aixeta: la mà fa poca força i mou molta aigua, però l'aigua ve de la canonada. Per això hi ha rendiment. En classe A és com a màxim del 25 % amb càrrega resistiva; en classe D arriba a prop del 90 %, i els altaveus portàtils duren hores.

### 3 · Per què el guany d'un operacional depèn només de dues resistències?

::: {custom-style="Clau"}
**▶ Perquè el guany propi és tan gran que, amb realimentació negativa, la sortida s'ajusta fins que les dues entrades s'igualen.**
:::

Sacrifiquem un guany de 200.000, que és enorme però imprecís, per obtenir-ne un de 10, que és exacte i estable. Té un límit: el producte guany-banda. Amb 1 MHz, un guany de 100 només arriba a 10 kHz.

### 4 · Com pot oscil·lar un circuit que no té entrada?

::: {custom-style="Clau"}
**▶ Arrenca amb el soroll que hi ha en qualsevol circuit, i amplifica una vegada i una altra la freqüència que torna en fase.**
:::

És el criteri de Barkhausen: guany del llaç igual a 1 i desfasament de 0 o 360°. A l'inici ha de ser una mica més gran que 1. Després cal limitar l'amplitud: Hewlett ho va fer el 1939 amb una bombeta. No té entrada, però sí alimentació.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Val la pena ensenyar electrònica analògica si tot és digital?

::: {custom-style="Clau"}
**▶ Sí: la veu, la llum i la temperatura són analògiques, i cap aparell digital no funciona sense una font i uns sensors.**
:::

A més, és un saber explícit de Tecnologia de 4t: components electrònics analògics bàsics i circuits elementals. I té un avantatge didàctic: el resultat se sent i es veu. Una resistència canvia i la nota canvia. Després, l'Arduino s'entén molt més bé.

### 6 · Deixaries que l'alumnat construís una font connectada a 230 V?

::: {custom-style="Clau"}
**▶ No. La part de xarxa va sempre dins d'un transformador comercial tancat; l'alumnat treballa a partir de 9 o 12 V alterns.**
:::

Hi aprèn exactament el mateix: rectificar, filtrar i estabilitzar. Amb l'oscil·loscopi en veu l'ona a cada pas. A la SA faig servir piles. També vigilo la polaritat dels electrolítics, la temperatura del regulador i el volum, que comença sempre a zero.

### 7 · Com hi participa un alumne sord en una SA d'amplificar la veu?

::: {custom-style="Clau"}
**▶ De ple dret: el so es pot veure a l'oscil·loscopi i tocar a la membrana de l'altaveu.**
:::

El xiulet és una sinusoide que omple la pantalla, i es mesura igual amb els ulls que amb l'orella. A més, pot aportar el millor criteri d'usuari sobre què vol dir que no se't senti o no sentir. Ho pactaria abans amb ell i amb la família, sense convertir-lo en l'exemple.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Quina relació hi ha entre els 9 V del transformador i els 12,7 V del condensador?

::: {custom-style="Clau"}
**▶ Els 9 V són el valor eficaç i els 12,7, el de pic: es multiplica per arrel de dos.**
:::

El condensador es carrega fins al pic, menys la caiguda dels díodes: 11,3 V amb un pont. Per això el condensador ha de ser de 16 V o més. El valor eficaç és el d'una tensió contínua que escalfaria igual (temes 54 i 56).

### 9 · Quina diferència hi ha entre un amplificador i un comparador?

::: {custom-style="Clau"}
**▶ La realimentació: amb realimentació negativa amplifica; sense, la sortida només pot estar a dalt o a baix.**
:::

El comparador converteix una magnitud contínua en una decisió: és el pas de l'analògic al digital. Amb una mica de realimentació positiva té dos llindars i no tremola: és el trigger de Schmitt. Un termòstat funciona així. Es desenvolupa al tema 67.

### 10 · Com connectaries un sensor de temperatura a un Arduino?

::: {custom-style="Clau"}
**▶ Amb un amplificador no inversor de guany 10: l'LM35 dona 10 mV per grau i així s'aprofita tota l'escala de 5 V.**
:::

Sense amplificar, cada pas de 10 bits són 0,5 °C; amb guany 10, 0,05 °C. Vigilaria la saturació: un LM358 alimentat a 5 V s'encalla cap als 35 °C. Un filtre passabaix a l'entrada treu el soroll. Enllaça amb els temes 66, 68 i 70.

::: {custom-style="Memoria"}
**◆ Comodí.** «Miraria què torna de la sortida a l'entrada.» Serveix per a amplificadors, oscil·ladors, comparadors i fonts regulades. I si la pregunta és d'aula: «ho posaria a l'oscil·loscopi i que ho expliquessin ells».
:::
