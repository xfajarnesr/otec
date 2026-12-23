# Tema 29 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Propietats dels materials i tècniques de mesura i d'assaig*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una fórmula o un objecte quotidià. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa la corba de tracció: serveix per a la meitat de les preguntes.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre rigidesa, resistència, duresa i tenacitat?

::: {custom-style="Clau"}
**▶ Rigidesa és no deformar-se ($E$); resistència, no cedir ni trencar-se ($R_e$, $R_m$); duresa, no deixar-se penetrar; i tenacitat, absorbir energia abans de trencar-se.**
:::

A la corba de tracció es veuen tres de cop: el pendent és la rigidesa, l'altura és la resistència i l'àrea és la tenacitat. Una llima és molt dura i poc tenaç: ratlla l'acer, però es trenca si cau. Dos acers de resistència ben diferent tenen el mateix $E$, 210 GPa, perquè la rigidesa depèn de l'enllaç i no del tractament.

### 2 · Per què baixa la corba de tracció després del màxim, si el material s'endureix?

::: {custom-style="Clau"}
**▶ Perquè dividim la força per la secció inicial, i a l'estricció la secció real s'ha reduït molt.**
:::

A partir de $R_m$ la deformació es concentra en un coll. La força necessària baixa perquè hi ha menys àrea, no perquè el material sigui més feble. Amb la tensió vertadera, calculada amb la secció real, la corba puja fins al trencament. En enginyeria es fa servir la nominal perquè és fàcil de mesurar i queda del costat de la seguretat.

### 3 · Quin assaig de duresa triaries en cada cas?

::: {custom-style="Clau"}
**▶ Brinell per a foses i metalls tous; Rockwell C per a acer trempat i control ràpid; Vickers per a capes primes i precisió; Shore per a gomes i plàstics.**
:::

Brinell deixa una empremta gran que fa la mitjana de materials heterogenis. Rockwell mesura fondària i dona el valor en segons, sense microscopi. Vickers val per a totes les dureses i, amb càrregues petites, per a una capa cementada. En els acers, a més, la duresa estima la resistència: $R_m\approx3{,}4\cdot HBW$.

### 4 · Es va enfonsar el Titanic perquè l'acer era dolent?

::: {custom-style="Clau"}
**▶ No era dolent per a l'època, però en fred era fràgil: arribava als 20 J a 32 °C, i l'aigua era a −2 °C (Felkins, 1998).**
:::

A tracció complia, amb 417 MPa. L'assaig que ho hauria mostrat, el Charpy a baixa temperatura, no era habitual el 1912. El NIST (Foecke, 1998) apunta que els reblons, amb massa escòria, van poder pesar més que les planxes en l'impacte. I la causa principal va ser xocar amb un iceberg navegant de pressa. És un bon exemple per no reduir un accident a una sola causa.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com faries un assaig de tracció sense màquina universal?

::: {custom-style="Clau"}
**▶ Amb tires de bossa d'1 mm² de secció, una pinça i una galleda on aboquem aigua: cada newton és un megapascal.**
:::

Una tira de 20 mm d'ample i 0,05 mm de gruix fa exactament 1 mm². S'hi afegeix aigua de 100 en 100 mL i es mesura l'allargament amb un regle. En surten una gràfica, una resistència i un allargament. És la base de la SA «La bossa a prova», i serveix per descobrir per què calen normes: si cada grup talla la tira a la seva manera, els resultats no es poden comparar.

### 6 · Com avaluaries aquesta situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ Amb una rúbrica de les CE1 i CE3 que valora el protocol, la repetició de les mesures, la gràfica i la justificació de la tria, no «encertar» la bossa.**
:::

No hi ha una única resposta bona: una bossa molt resistent d'un sol ús pot ser pitjor que una de modesta que es reutilitza. Valoro que la decisió surti de les dades i que incorpori el criteri 7.3, d'economia circular. Per al DUA: protocol amb fotografies, plantilles amb tres nivells de bastida, rols rotatius i informe escrit, oral o en vídeo.

### 7 · Quins errors conceptuals esperes i com els treballes?

::: {custom-style="Clau"}
**▶ Que «dur», «fort» i «resistent» són el mateix, i que elàstic vol dir que s'estira molt; els treballo amb prediccions abans de cada prova.**
:::

L'alumnat escriu què creu que passarà i després ho comprova. Amb un clip, una goma, un guix i un tros de plastilina es poden separar elàstic, plàstic, fràgil i dúctil en deu minuts. L'altra confusió habitual és entre la peça i el material: dividir per la secció ajuda a veure que una bossa més gruixuda no és un plàstic millor.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Temes 38 i 41) Què vol dir S355J2 i com canvia la duresa amb un tractament?

::: {custom-style="Clau"}
**▶ Acer estructural amb 355 MPa de límit elàstic mínim i 27 J a −20 °C; trempar-lo puja la duresa i baixa la tenacitat.**
:::

El tremp forma martensita, molt dura i fràgil, i el reveniment recupera part de la tenacitat. $E$ no canvia. En acers amb poc carboni, com l'S355, el tremp té poc efecte; per això les eines es fan amb més carboni. La duresa Rockwell C és la manera ràpida de comprovar que el tractament ha sortit bé.

### 9 · (Temes 43 i 44) Quines dades d'assaig necessites per calcular una biga?

::: {custom-style="Clau"}
**▶ El límit elàstic, per comprovar que no cedeix ($\sigma=M/W$), i el mòdul $E$, per comprovar que la fletxa no és excessiva.**
:::

Si la biga suporta càrregues repetides, hi afegeixo la fatiga; si treballa en fred i és d'acer, el Charpy. Per a la fusta, el valor característic i la direcció de la fibra. I per triar el material més lleuger a flexió faig servir l'índex $\sqrt{E}/\rho$, on la fusta (7,9) guanya l'alumini (3,1) i l'acer (1,8).

### 10 · (Tema 42) Quantes provetes has d'assajar per refiar-te d'un resultat?

::: {custom-style="Clau"}
**▶ Mai una de sola: cal una sèrie, amb mitjana i desviació, i per calcular es fa servir el valor característic, que supera el 95 % de les provetes.**
:::

La dispersió ve del material, de la proveta, de la màquina i de l'operador. Amb una distribució normal, $f_k=f_m-1{,}645\,s$: un formigó de 33 MPa de mitjana i 4,9 de desviació és un C25. En materials fràgils la dispersió és més gran, perquè mana el defecte més gros, i calen més provetes. A l'aula, cinc per material ja permeten parlar de mitjana i de rang.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna a la idea central: *quina propietat ens interessa → quin assaig la mesura → quina norma el fixa → quina decisió ens permet prendre*. Explica-ho amb el clip i acaba amb una connexió a l'aula.
:::
