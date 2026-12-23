# Tema 44 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Estructures resistents als esforços*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un recompte, una fórmula o un exemple quotidià. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa un triangle amb les barres en vermell i blau a la pissarra.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què les gelosies es fan amb triangles?

::: {custom-style="Clau"}
**▶ Perquè el triangle és l'única figura de barres articulades indeformable: amb càrregues als nusos, cada barra treballa només a tracció o a compressió.**
:::

Un quadrat articulat es deforma en un rombe: és un mecanisme. Amb una diagonal es divideix en dos triangles i queda rígid. Si la gelosia creix afegint dues barres i un nus cada vegada, sempre compleix $b=2n-3$. L'esforç axial aprofita tota la secció, mentre que la flexió només treballa a les fibres extremes: per això la gelosia salva llums grans amb poc material.

### 2 · Què vol dir que una estructura és hiperestàtica?

::: {custom-style="Clau"}
**▶ Que té més incògnites (reaccions o barres) que equacions d'equilibri: $GH=b+r-2n>0$, i cal fer servir les deformacions.**
:::

En una gelosia hi ha dues equacions per nus. Si sobren reaccions, és hiperestàtica exteriorment (biga contínua); si sobren barres, interiorment (quadrat amb dues diagonals). Té camins alternatius per a la càrrega i és més rígida, però pateix amb els assentaments i les dilatacions. $GH=0$ és necessari, però no suficient: les reaccions no poden ser paral·leles ni concurrents.

### 3 · Quan faries servir el mètode dels nusos i quan el de Ritter?

::: {custom-style="Clau"}
**▶ Els nusos, per calcular totes les barres; Ritter, quan només en vull una o dues, perquè amb un tall i un moment ben triat la tinc directament.**
:::

Als nusos, cal començar per un nus amb dues incògnites i anar avançant; un error a l'inici s'arrossega. A Ritter es talla per tres barres i es prenen moments respecte del punt on se'n tallen dues. A l'encavallada de l'exemple, el tirant surt de $R_A\cdot3=N_{AD}\cdot2$, és a dir, 10,5 kN, en una sola línia.

### 4 · Quina diferència hi ha entre una gelosia i un pòrtic?

::: {custom-style="Clau"}
**▶ A la gelosia, els nusos s'idealitzen articulats i les barres només tenen axial; al pòrtic, els nusos són rígids i les barres treballen a flexió.**
:::

El nus rígid manté l'angle entre la biga i el pilar, de manera que el moment de la biga passa al pilar segons la rigidesa de cadascun, $K=4EI/L$. Gràcies a això, el pòrtic resisteix les forces horitzontals sense diagonals, i per això es fa servir a les naus i els edificis amb grans obertures. La gelosia és més lleugera; el pòrtic, més lliure.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com introduiries les estructures a 1r d'ESO?

::: {custom-style="Clau"}
**▶ Amb un repte manipulatiu: un quadrat i un triangle de tires de cartró amb encaixos, perquè descobreixin per ells mateixos que el triangle no es deforma.**
:::

Després surten al pati o miren fotos del poble per trobar triangles a grues, torres i cobertes. Amb una goma elàstica entre dos nusos veuen si la barra s'estira (tracció) o s'escurça (compressió). Les fórmules arriben més tard. El fil conductor és el projecte: la grua o el pont que hauran de construir al final.

### 6 · Com avaluaries la SA de la grua del taller?

::: {custom-style="Clau"}
**▶ Amb una rúbrica de la CE3 que valori el disseny justificat amb triangles, la qualitat dels nusos, l'eficiència i l'explicació de la fallada, no només la càrrega aguantada.**
:::

L'eficiència (càrrega dividida per massa) premia el disseny i no la quantitat de cola. La part que més aprèn l'alumnat és explicar per què s'ha trencat i com ho millorarien. Hi afegiria un diari de taller i coavaluació de l'exposició. Per al DUA: simulador, fitxes amb tres nivells de bastida, rols rotatius i lliurament en el format que triïn.

### 7 · Quins errors fa l'alumnat en calcular gelosies?

::: {custom-style="Clau"}
**▶ Sobretot, barrejar el sentit de les forces: confondre la força de la barra sobre el nus amb la del nus sobre la barra, i perdre els signes.**
:::

La solució és un conveni únic: totes les barres a tracció i el signe del resultat ho diu tot. Altres errors: oblidar les reaccions, començar per un nus amb tres incògnites i no comprovar l'últim nus. Un full de càlcul o un simulador permeten contrastar-ho, i el dinamòmetre a la maqueta fa veure que el número és real.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 43) Per què el cabiró necessita més secció que el tirant si porten esforços semblants?

::: {custom-style="Clau"}
**▶ Perquè la barra comprimida pot vinclar: la seva capacitat depèn de $EI/L^2$, no només de l'àrea i del límit elàstic.**
:::

A l'exemple, el tirant de 10,5 kN en té prou amb un rodó de Ø8, però aquest rodó, de 3,61 m i comprimit, vincla amb 32 N. Cal un tub de 50 × 3, amb nou vegades més massa. Per això els dissenys eficients posen les barres llargues a tracció (gelosia Pratt) i els ponts penjants arriben als 2 km de llum.

### 9 · (Temes 29-38) Quin material triaries per a cada tipus d'estructura?

::: {custom-style="Clau"}
**▶ Cal fer coincidir el material amb l'esforç: pedra, maó i formigó, a compressió; acer, a tracció i a flexió; fusta, per a estructures lleugeres i cobertes.**
:::

Els arcs i les voltes funcionen amb pedra perquè només comprimeixen. El formigó armat combina el formigó, que va bé a compressió, amb l'acer, que resisteix la tracció. Els cables dels ponts penjants són d'acer d'alta resistència. La fusta laminada permet grans encavallades amb poc pes i bon comportament davant del foc.

### 10 · (Matemàtiques) Què té a veure el mètode dels nusos amb l'àlgebra lineal?

::: {custom-style="Clau"}
**▶ Plantejat de cop, és un sistema lineal de $2n$ equacions amb $b+r$ incògnites: si la matriu és quadrada i invertible, l'estructura és isostàtica.**
:::

Si $b+r<2n$, falten incògnites i el sistema no té solució per a qualsevol càrrega: és un mecanisme. Si $b+r>2n$, hi ha infinites solucions d'equilibri i cal afegir equacions de deformació. Els programes de càlcul fan exactament això amb matrius. A 2n de batxillerat es pot resoldre amb GeoGebra o amb un full de càlcul.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna al triangle: *quadrat que es deforma, diagonal que el fa rígid, cada barra estira o empeny, i la tracció és barata*. Acaba amb una connexió a l'aula.
:::
