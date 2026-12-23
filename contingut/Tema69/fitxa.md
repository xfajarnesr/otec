# Tema 69 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Elements actuants en els circuits de control*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb un exemple d'aula, una dada o una norma. Per acabar, si escau, una connexió amb el currículum. Calcula uns 45-60 segons per resposta. Si et quedes en blanc, torna a la caixa forta: qui obre l'aixeta, qui estira, gira, apunta o empeny, i qui ho comprova?
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15.2cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Un transistor és un actuador?

::: {custom-style="Clau"}
**▶ No: és un preactuador, l'aixeta que deixa passar l'energia cap a l'actuador.**
:::

Actuador és qui la converteix en moviment, calor o llum. Hi ha autors que anomenen actuador el conjunt, i s'accepta si s'explica. En una electrovàlvula hi ha els dos nivells: l'electroimant mou la vàlvula, i la vàlvula deixa passar l'aire que mou el cilindre.

### 2 · Per què es crema un motor quan s'encalla?

::: {custom-style="Clau"}
**▶ Perquè sense gir no hi ha força contraelectromotriu, i el corrent només el frena la resistència.**
:::

El corrent és màxim i la potència útil, zero: tot és calor. Per això el driver es tria per al corrent encallat. Al meu exemple, 2 A i no 0,29. Es protegeix amb un temps màxim, un límit de corrent o un fusible.

### 3 · Pas a pas o servo: quan triaries cadascun?

::: {custom-style="Clau"}
**▶ Pas a pas si la càrrega és coneguda i lleugera, i servo si pot canviar o si perdre un pas és greu.**
:::

El pas a pas és senzill i precís, però es refia: si perd passos, no ho sap. A més, gasta el màxim aturat. El servo mesura i corregeix, i només gasta el que cal. A canvi, és més car i s'ha d'ajustar. Una impressora 3D porta el primer, i un robot soldador, el segon.

### 4 · Per què s'utilitza tant la vàlvula isopercentual?

::: {custom-style="Clau"}
**▶ Perquè la seva corba compensa la de la canonada, i el conjunt surt gairebé recte.**
:::

A mitja obertura només deixa passar un 14 %. Però a la instal·lació, amb molt cabal, les pèrdues de la canonada creixen i a la vàlvula li queda menys pressió. Una corba puja quan l'altra baixa. Un PID treballa millor amb un procés lineal (tema 65).

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Per què fer encallar el projecte dels alumnes a propòsit?

::: {custom-style="Clau"}
**▶ Perquè fins que no falla, l'alumnat creu que la pantalla explica la realitat.**
:::

Veuen «servit» amb el disc quiet, i entenen sols per a què serveix un sensor. L'error es busca, no es castiga: a la rúbrica, un menjador que falla i avisa puntua més que un que falla i calla.

### 6 · Quins riscos té aquesta activitat?

::: {custom-style="Clau"}
**▶ Pocs, perquè treballem a 5 V i amb la placa lluny de l'aigua. El risc que més vigilem és el dels animals.**
:::

Es prova sobre una safata, i no es deixa sol fins que un adult l'ha vist funcionar una setmana. Hi ha interruptor a mà, cabells recollits, i cap motor encallat més d'un segon. Amb pneumàtica hi afegiria ulleres i despressuritzar abans de tocar.

### 7 · Com ho adaptes a nivells diferents?

::: {custom-style="Clau"}
**▶ El repte és el mateix per a tothom, i canvien les ajudes i fins on s'arriba.**
:::

Codi amb blocs, amb text o amb buits. Quatre companys fan de bobines i un cinquè gira. Qui vol anar més enllà corregeix l'error de la reductora, de 4.096 a 4.076 passos, o calcula l'energia que s'estalvia apagant les bobines.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Connexió amb altres temes

### 8 · Per què cal un díode al costat d'un relè o d'un motor?

::: {custom-style="Clau"}
**▶ Perquè una bobina no accepta que el corrent s'aturi de cop, i faria un pic que destrueix el transistor.**
:::

El díode, en antiparal·lel, li dona un camí per apagar-se (tema 60). En corrent altern no es pot posar un díode, i s'hi posa una xarxa RC o un varistor (tema 59).

### 9 · Per què a la indústria encara hi ha tant aire comprimit, si és tan car?

::: {custom-style="Clau"}
**▶ Perquè per anar i tornar de pressa és senzill, robust i es pot encallar sense cremar-se.**
:::

Un cilindre de 32 mm fa 434 N i costa poc. Però només un 10-15 % de l'energia del compressor arriba a fer treball (tema 61). Per a moviments curts, aire. Per posicionar o regular, motor elèctric. Per a grans forces, oli.

### 10 · Amb un sensor a l'actuador ja tenim un llaç tancat?

::: {custom-style="Clau"}
**▶ Tanquem el llaç de l'actuador, però no pas el del procés.**
:::

Saber que la vàlvula és oberta no vol dir saber que el dipòsit s'omple. Són dos llaços, l'un dins de l'altre, com en un servo industrial (temes 65 i 66). A Three Mile Island va fallar la informació del primer, i els operadors van interpretar malament el segon.

::: {custom-style="Memoria"}
**◆ Comodí.** «Primer miraria quin moviment cal i quanta força, després quant gasta quan està quiet, i al final on es queda si se'n va la llum.» Serveix per a qualsevol actuador. I si la pregunta és d'aula: «els faria encallar-lo, i que la pantalla digués la veritat».
:::
