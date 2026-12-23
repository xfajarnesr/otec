# Tema 43 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Esforços mecànics, composició, representació i càlcul en peces simples*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una fórmula o un exemple quotidià. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa una biga amb dos triangles i una fletxa a la pissarra.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre esforç i tensió?

::: {custom-style="Clau"}
**▶ L'esforç és la força interna total en una secció; la tensió és aquesta força repartida per unitat de superfície, $\sigma=N/A$.**
:::

L'esforç es mesura en N o en N·m i no depèn del material ni de la secció; només de les càrregues i dels suports. La tensió es mesura en MPa (N/mm²) i és el que es compara amb la resistència del material. Dues barres que estiren la mateixa càrrega tenen el mateix esforç, però la prima té més tensió i es trenca abans. Per això primer es calculen els esforços, amb estàtica, i després les tensions.

### 2 · Per què una biga de cantell aguanta molt més que de pla?

::: {custom-style="Clau"}
**▶ Perquè el mòdul resistent $W=bh^2/6$ depèn del cantell al quadrat i el moment d'inèrcia $I=bh^3/12$, al cub.**
:::

A flexió, les fibres que treballen més són les més allunyades de la fibra neutra. Si posem el material lluny, la mateixa secció resisteix més. En l'exemple del prestatge, de 45 × 95 mm, de cantell $W$ és 2,1 vegades més gran i $I$, 4,5 vegades. Els perfils en doble T porten aquesta idea al límit: quasi tot el material és a les ales.

### 3 · Què és una estructura hiperestàtica i per què se'n fan?

::: {custom-style="Clau"}
**▶ La que té més reaccions que equacions d'equilibri (tres al pla); les reaccions no es poden calcular només amb l'estàtica.**
:::

Cal afegir condicions de deformació: per exemple, que un encastament no gira. Són més rígides, reparteixen millor els esforços i, si un element falla, la càrrega troba un altre camí, de manera que l'estructura no col·lapsa de cop. A canvi, són sensibles als assentaments i a les dilatacions, i el càlcul és més complex. A l'ESO es treballen les isostàtiques; a TiE II, la idea d'hiperestatisme.

### 4 · Per què un pilar prim pot fallar abans d'arribar al límit elàstic?

::: {custom-style="Clau"}
**▶ Perquè vincla: és una inestabilitat que depèn de $E$, de la inèrcia i de la longitud, no de la resistència del material.**
:::

La càrrega d'Euler és $P_{cr}=\pi^2EI/L_p^2$. Una barra d'acer de 20 mm i 1 m vincla amb 16 kN, quan per aixafar-la en caldrien 86. Per millorar-la cal més inèrcia (un tub o un perfil), menys longitud o suports més rígids. Un acer de més qualitat no hi ajuda. A l'aula es veu amb un espagueti: llarg, es doblega; curt, s'esmicola.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com faries entendre la flexió a alumnat de 2n d'ESO sense fórmules?

::: {custom-style="Clau"}
**▶ Amb una esponja rectangular amb línies dibuixades: en doblegar-la, les de dalt s'ajunten, les de baix se separen i al mig n'hi ha una que no canvia.**
:::

Les línies que s'ajunten mostren la compressió; les que se separen, la tracció; i la del mig és la fibra neutra. Després, el regle de pla i de cantell, i la pregunta «on posaríeu més material?». Amb paletes de gelat encolades i sense encolar es veu que la unió fa que treballin com una sola peça. La fórmula arriba al final, a 4t o al batxillerat, com a resum del que ja han vist.

### 6 · Com avaluaries la situació d'aprenentatge de la passarel·la?

::: {custom-style="Clau"}
**▶ Amb una rúbrica de la CE3 que valora el disseny justificat, el càlcul, el muntatge i l'explicació del trencament, no només la càrrega màxima.**
:::

L'eficiència (càrrega aguantada dividida per la massa del pont) premia el disseny i no la quantitat de cola. L'anàlisi del trencament és la part més valuosa: on s'ha trencat, per quin esforç i com ho millorarien. Hi afegiria coavaluació de l'exposició i un diari de taller. Per al DUA: simulador, fitxes amb tres nivells de bastida, rols rotatius i lliurament escrit, oral o en vídeo.

### 7 · Quins riscos té un assaig de trencament a l'aula i com els controles?

::: {custom-style="Clau"}
**▶ El principal és la projecció d'estelles i la caiguda de la càrrega: ulleres per a tothom, pantalla protectora, càrregues baixes i res a sota.**
:::

La fusta i els espaguetis es trenquen de sobte i poden saltar trossos. Les molles i gomes tensades també. Les càrregues es pengen a poca alçada, amb una safata, i ningú no posa els peus a sota. En el tall de la balsa, cúter de seguretat i regle metàl·lic. El marc és la Llei 31/1995, el RD 1215/1997 i les normes d'aula-taller (temes 17-19 i 71).

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Temes 29-38) Què ens diu l'assaig de tracció d'un material?

::: {custom-style="Clau"}
**▶ El mòdul de Young (rigidesa), el límit elàstic, la resistència màxima i la ductilitat, a partir del diagrama tensió-deformació.**
:::

La zona recta dona $E$; el final de la zona elàstica, $f_y$, que és la tensió de càlcul de l'acer; el màxim, $f_u$; i l'allargament de trencament mesura la ductilitat. Un material dúctil avisa abans de trencar-se; un de fràgil, no. Altres assaigs completen la informació: duresa, resiliència (Charpy) i fatiga.

### 9 · (Tema 44) Per què les gelosies dels ponts i les grues són triangulars?

::: {custom-style="Clau"}
**▶ Perquè el triangle és indeformable i, si les càrregues van als nusos, totes les barres treballen només a tracció o a compressió, no a flexió.**
:::

Un quadrat articulat es deforma en un rombe: és un mecanisme. Amb una diagonal, es converteix en dos triangles i es fa rígid. Com que la tracció i la compressió aprofiten tota la secció, i la flexió només les fibres extremes, la gelosia és molt eficient. Les barres comprimides llargues, però, s'han de comprovar a vinclament.

### 10 · (Temes 45-46) Com dimensionaries l'arbre d'un motor de 2,2 kW a 1.450 min⁻¹?

::: {custom-style="Clau"}
**▶ Calculant el parell, $T=9.550\,P/n=14{,}5$ N·m, i triant un diàmetre perquè $\tau=16T/(\pi d^3)$ quedi per sota de l'admissible.**
:::

Amb 20 mm, $\tau=9{,}2$ MPa: molt de marge. En un arbre real cal afegir la flexió que provoquen les politges o els engranatges, i combinar-les amb von Mises, $\sigma_{eq}=\sqrt{\sigma^2+3\tau^2}$. També cal pensar en la fatiga, perquè l'arbre gira i cada fibra passa de tracció a compressió a cada volta. Els canvis de secció i els xavetals concentren tensions.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna al camí: *càrregues → reaccions → esforços → tensions → comprovar resistència, rigidesa i estabilitat*. Explica-ho amb el regle de pla i de cantell i acaba amb una connexió a l'aula.
:::
