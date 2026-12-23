# Tema 43 · Dossier de consulta

*Esforços mecànics. Composició i representació d'esforços. Càlcul d'esforços en peces simples · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 25 minuts durant la preparació. Si vas just de temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «F-E-T-D-T».** **F**orces i equilibri (suports, reaccions, composició) → **E**sforços (tracció, compressió, tallant, flexió, torsió i vinclament) → **T**ensió i deformació (Hooke) → **D**iagrames de tallants i moments → **T**orsió i vinclament. Imagina el prestatge de casa: la paret el sosté (reaccions), els llibres el carreguen (esforços), la fusta es tensa (tensió), es corba al mig (diagrama) i, si fos un pilar prim, es vinclaria.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una peça no ha de ser forta: ha de ser prou forta, prou rígida i prou estable, amb el mínim material.* El càlcul d'esforços segueix sempre el mateix camí: **càrregues → reaccions → esforços interns → tensions → comprovació**. Les forces exteriors són fàcils de veure; el que trenca les peces és el que passa **a dins**.
:::

La **mecànica del sòlid rígid** suposa que els cossos no es deformen i n'estudia l'equilibri i el moviment. La **resistència de materials** fa un pas més: accepta que el sòlid es deforma i calcula quines forces interiors apareixen, quines tensions provoquen i quant es deforma la peça. És la disciplina que permet dissenyar una biga, un eix o un cargol perquè siguin **segurs, funcionals i econòmics**. La teoria de l'elasticitat estudia el mateix problema punt per punt; la resistència de materials ho fa per seccions i amb hipòtesis simplificadores, i per això és la que es fa servir al taller i al projecte.

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** Galileu va estudiar el 1638 la resistència d'una biga en voladís a *Dues noves ciències*, encara que va situar malament l'eix neutre. Robert Hooke va enunciar el 1678 la proporcionalitat entre força i allargament (*ut tensio, sic vis*). Leonhard Euler va calcular el 1744 la càrrega de vinclament de les columnes, i Thomas Young va definir el 1807 el mòdul que porta el seu nom. Claude-Louis Navier (1826) va sistematitzar la flexió de bigues, Barré de Saint-Venant (1855) la torsió i Otto Mohr (1882) la representació gràfica de les tensions. Avui el càlcul es fa amb normes d'estats límit (CTE i Eurocodis) i amb programes d'elements finits, però les fórmules de base són les mateixes.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** El 2025 es van produir **1.803,8 milions de tones d'acer brut** als 70 països que informen a worldsteel, que en representen prop del 98 %, i la Xina en va fer 960,8 (worldsteel, 2026). Cada persona del planeta «va consumir» **209 kg d'acer** en productes nous (worldsteel, 2026). Cada tona es converteix en una biga, un eix o un cargol que algú ha calculat. A l'aula, l'impressió 3D i la fusta de balsa permeten que l'alumnat dissenyi, calculi i trenqui les seves pròpies estructures.
:::

# ![](img/ic_vector_D.png){height=0.55cm} 2 · Forces, equilibri i composició ★

::: {custom-style="Clau"}
**★ En una línia:** una peça en repòs compleix $\sum F_x=0$, $\sum F_y=0$ i $\sum M=0$. Els **suports** hi aporten les **reaccions** (1, 2 o 3 segons el tipus) i les forces es **componen** amb la regla del paral·lelogram o del polígon.
:::

## 2.1 Càrregues i suports

Les **càrregues** es classifiquen pel lloc on actuen (**puntuals**, en N, o **repartides**, en N/m), pel temps (**permanents**, com el pes propi, o **variables**, com l'ús, la neu o el vent) i per com varien (**estàtiques**, **dinàmiques** o de **fatiga**, quan es repeteixen milers de vegades). Els **suports** o **lligams** uneixen la peça amb l'entorn. Al pla, un sòlid lliure té tres graus de llibertat (dos desplaçaments i un gir), i cada grau que el suport impedeix hi aporta una reacció: el **suport mòbil** dona una força perpendicular al recolzament; l'**articulació**, dues forces; i l'**encastament**, dues forces i un moment.

![](img/suports.png){width=16.5cm}

Al pla tenim **tres equacions d'equilibri**. Si hi ha tres reaccions desconegudes, l'estructura és **isostàtica** i la resol l'estàtica. Si n'hi ha més, és **hiperestàtica**: cal afegir equacions de deformació (com es mou o gira la peça als suports). Si n'hi ha menys, és **hipostàtica**: no és una estructura, sinó un mecanisme (tema 45). Les estructures reals sovint són hiperestàtiques perquè així tenen camins alternatius si un element falla.

## 2.2 Composició i representació de forces

Una força és un **vector**: té mòdul, direcció, sentit i punt d'aplicació. Dues forces concurrents es componen amb la **regla del paral·lelogram**; si són perpendiculars, $R=\sqrt{F_1^2+F_2^2}$. Amb moltes forces es dibuixen una darrere de l'altra (**polígon de forces**): si el polígon es tanca, la resultant és zero. Analíticament es descompon cada força en components, $F_x=F\cos\alpha$ i $F_y=F\sin\alpha$, i se sumen per separat. El **moment** d'una força respecte d'un punt és $M=F\cdot d$, amb $d$ la distància perpendicular; el **teorema de Varignon** diu que el moment de la resultant és la suma dels moments de les components. Dues forces iguals, paral·leles i de sentit contrari formen un **parell**: no desplacen, només fan girar.

**Un exemple de composició.** Un fanal penja de dos cables que formen 30° amb l'horitzontal i pesa 200 N. Al nus, les dues tensions s'han d'equilibrar amb el pes: $2T\sin30°=200$, i per tant $T=200$ N. Si els cables s'aplanen fins a 10°, la tensió puja a $T=200/(2\sin10°)=576$ N. És el mateix fenomen que fa que una corda d'estendre la roba molt tibada es trenqui amb poc pes, i una de les primeres coses que l'alumnat de batxillerat calcula amb trigonometria: **com més plana és la corda, més tensió suporta**. El polígon de forces ho fa veure sense números, perquè el triangle es fa cada vegada més llarg i prim.

## 2.3 De l'equilibri del pla al de l'espai

A l'espai, un sòlid té **sis graus de llibertat** (tres desplaçaments i tres girs) i hi ha **sis equacions d'equilibri**: $\sum F_x=\sum F_y=\sum F_z=0$ i $\sum M_x=\sum M_y=\sum M_z=0$. Una taula de quatre potes n'és l'exemple clàssic: té quatre reaccions verticals i, per a les forces verticals, només tres equacions útils (la de forces verticals i les dues de moments respecte dels eixos horitzontals). Per això és **hiperestàtica** i coixeja si el terra no és pla, mentre que un tamboret de tres potes sempre recolza bé. Al taller, la majoria de problemes es redueixen al pla buscant un **pla de simetria** (una biga, un pòrtic, una prestatgeria vista de cara), i aquesta simplificació s'ha de dir explícitament al tribunal.

::: {custom-style="Memoria"}
**◆ Recepta de les reaccions:** 1) dibuixa el **diagrama de cos lliure** (la peça sola, amb càrregues i reaccions); 2) pren **moments en un suport**, així n'eliminaràs dues incògnites; 3) acaba amb $\sum F_y=0$ i $\sum F_x=0$. Una càrrega repartida $q$ al llarg de $L$ equival a una puntual $qL$ al seu centre.
:::

# ![](img/ic_barra_D.png){height=0.55cm} 3 · Els esforços simples ★

::: {custom-style="Clau"}
**★ En una línia:** si tallem la peça per una secció, hi apareixen fins a quatre **esforços interns**: l'**axial** $N$ (tracció o compressió), el **tallant** $V$, el **moment flector** $M$ i el **moment torsor** $T$. Combinats, donen els cinc esforços clàssics més el **vinclament**, que és una inestabilitat.
:::

El **mètode de les seccions** és la clau de tot el tema. Imaginem que tallem la peça i n'estudiem un tros: perquè aquest tros continuï en equilibri, la part que hem tret hi ha d'exercir unes forces a la cara del tall. Aquestes forces són els **esforços interns**, que en una barra plana es redueixen a tres: $N$ (en la direcció de l'eix), $V$ (perpendicular a l'eix) i $M$ (moment que fa corbar la barra). En l'espai s'hi afegeix el torsor $T$.

![](img/esforcos.png){width=16.5cm}

En la **tracció**, les forces estiren la peça en la direcció del seu eix i l'allarguen: cables, tirants, cadenes. En la **compressió**, l'escurcen: pilars, potes de taula. El **tallant** o **cisallament** apareix quan dues forces paral·leles i molt properes intenten fer lliscar una secció sobre la del costat: és el que suporta un cargol que uneix dues xapes o el que fa una tisora. La **flexió** corba la peça: les fibres d'un costat s'allarguen i les de l'altre s'escurcen, i entremig hi ha la **fibra neutra**, que no canvia de longitud. La **torsió** fa girar una secció respecte de la del costat: és el cas d'un arbre de transmissió o d'una clau. El **vinclament** afecta les peces llargues i primes comprimides, que de sobte es dobleguen lateralment molt abans d'arribar a la tensió de trencament.

En la realitat els esforços es combinen: una biga treballa a **flexió simple** (moment i tallant), un pilar amb una càrrega descentrada treballa a **flexió composta** (moment i axial) i un arbre amb una politja treballa a flexió i torsió. El **principi de superposició** permet calcular cada esforç per separat i sumar-ne els efectes, sempre que el material sigui elàstic i les deformacions, petites.

![](img/casos_reals.png){width=16.5cm}

**Quin esforç mana en cada objecte.** Davant del tribunal és molt útil tenir una col·lecció de casos per a cada esforç. Els cables d'un pont penjant, la cadena d'una bicicleta i el tirant d'una encavallada treballen a **tracció**. Els pilars d'un edifici i les potes d'una cadira, a **compressió**, i si són prims, a més, poden vinclar. Un cargol que uneix dues xapes, el passador d'una frontissa i el ribet d'una sabata treballen a **tallant**. Un prestatge, una biga, un trampolí i la dent d'un engranatge (que és una biga en voladís diminuta) treballen a **flexió**. Un tornavís, l'arbre d'un motor i la clau d'un pany, a **torsió**. I un espagueti, una regla empesa per les puntes o el pilar d'una passarel·la massa alt, a **vinclament**. L'exercici de classificar objectes quotidians és una bona activitat d'inici a l'ESO, perquè obliga a imaginar la peça per dins.

## 3.1 Fatiga i concentració de tensions

Les fórmules dels apartats següents donen **tensions nominals**, repartides de manera ordenada. Però on la secció canvia de cop (un forat, una osca, un canvi de diàmetre, la rosca d'un cargol) les línies de tensió s'amunteguen i la tensió real és més gran: és la **concentració de tensions**. En una placa ampla amb un forat circular petit, la tensió al costat del forat és unes **tres vegades** la nominal ($K_t\approx3$). Amb càrregues estàtiques i materials dúctils, el material plastifica una mica en aquell punt i reparteix la càrrega; amb càrregues que es repeteixen, en canvi, la punta de tensió hi fa néixer una esquerda que creix a cada cicle. És la **fatiga**: August Wöhler la va estudiar als eixos de ferrocarril cap al 1860 i va descobrir que una peça pot trencar-se amb tensions molt per sota del límit elàstic si es carrega milions de vegades. Els avions de Havilland Comet, els primers reactors comercials, van caure el 1954 per esquerdes de fatiga nascudes a les cantonades de les finestres quadrades de la cabina pressuritzada; des d'aleshores les finestres dels avions són arrodonides. A l'aula, un clip que es trenca doblegant-lo endavant i enrere és la demostració més senzilla de la fatiga.

::: {custom-style="Alerta"}
**⚠ No confonguis esforç i tensió.** L'**esforç** és la força interna total en una secció (N, kN·m). La **tensió** és com es reparteix per unitat de superfície (MPa = N/mm²). Dues barres amb el mateix esforç i seccions diferents tenen tensions diferents. I en castellà antic «esfuerzo» es feia servir per a totes dues coses: en català, millor distingir-les.
:::

# ![](img/ic_molla_D.png){height=0.55cm} 4 · Tensió, deformació i llei de Hooke ★

::: {custom-style="Clau"}
**★ En una línia:** la **tensió normal** és $\sigma=N/A$; la **deformació unitària**, $\varepsilon=\Delta L/L$; i a la zona elàstica són proporcionals, $\sigma=E\cdot\varepsilon$ (**llei de Hooke**). La peça és segura si la tensió de càlcul no supera la resistència de càlcul del material.
:::

## 4.1 L'assaig de tracció

Una proveta normalitzada s'estira en una màquina mentre es mesuren la força i l'allargament. El diagrama tensió-deformació té una **zona elàstica** recta (si es descarrega, la proveta torna a la longitud inicial), un **límit elàstic** $f_y$, una zona de **fluència** i **enduriment** (deformació permanent), una **resistència màxima** $f_u$ i, finalment, l'**estricció**: la secció s'aprima en un punt i la proveta es trenca. Els materials **dúctils** (acer, alumini, coure) avisen abans de trencar-se; els **fràgils** (fosa, vidre, formigó a tracció) es trenquen gairebé sense deformar-se.

![](img/sigma_eps.png){width=16.5cm}

## 4.2 Hooke, Young i Poisson

A la zona elàstica, $\sigma=E\cdot\varepsilon$, i per a una barra $\Delta L=\dfrac{N\,L}{E\,A}$. El **mòdul de Young** $E$ mesura la rigidesa del material, no la seva resistència: l'acer té $E=210.000$ N/mm² (CTE DB SE-A, 2006), i la fusta C24, 11.000 N/mm² en la direcció de la fibra (EN 338, 2016). Quan una barra s'allarga, també s'aprima: el **coeficient de Poisson** $\nu$ (0,3 per a l'acer) relaciona la contracció transversal amb l'allargament. En el tallant, la llei equivalent és $\tau=G\cdot\gamma$, on $\gamma$ és l'angle de lliscament i $G=\dfrac{E}{2(1+\nu)}$ (81.000 N/mm² per a l'acer).

![](img/moduls.png){width=16.5cm}

**Exemple ràpid.** Un tirant d'acer de 10 mm de diàmetre i 2 m de llarg estira 10 kN. $A=78{,}5$ mm², $\sigma=10.000/78{,}5=127$ MPa (per sota dels 275 MPa de l'S275) i $\Delta L=\dfrac{127\cdot2.000}{210.000}=1{,}21$ mm.

## 4.3 Seguretat: de la tensió admissible als estats límit

El mètode clàssic dividia la tensió de fluència entre un **coeficient de seguretat** global per obtenir una **tensió admissible**. El CTE (2006) i els Eurocodis apliquen el mètode dels **estats límit**: es multipliquen les càrregues per coeficients (per exemple, 1,5 per a les variables, segons el CTE DB SE, 2006) i es divideix la resistència del material entre un coeficient parcial $\gamma_M$ (1,05 per a l'acer i 1,30 per a la fusta massissa, segons el DB SE-A, 2006, i el DB SE-M, 2009). Es comproven dos tipus d'estat: l'**últim** (que no es trenqui ni vincli) i el **de servei** (que no es deformi ni vibri massa). Per exemple, la fletxa d'una biga ha de ser inferior a $L/300$ per «aparença de l'obra» (CTE DB SE, 2006).

## 4.4 Tensions tèrmiques

Una barra que s'escalfa s'allarga $\Delta L=\alpha\,L\,\Delta T$, on $\alpha$ és el **coeficient de dilatació** ($1{,}2\cdot10^{-5}$ °C⁻¹ per a l'acer, segons el CTE DB SE-A, 2006). Si la barra és lliure, no hi apareix cap tensió. Si els extrems estan fixats, la dilatació impedida es converteix en una compressió $\sigma=E\,\alpha\,\Delta T$, que **no depèn ni de la longitud ni de la secció**. Un carril soldat d'acer que s'escalfa 40 °C per sobre de la temperatura de muntatge rep $\sigma=210.000\cdot1{,}2\cdot10^{-5}\cdot40=100{,}8$ MPa de compressió, més d'un terç del límit elàstic de l'S275, i per això les vies tenen juntes o es munten pretesades a una temperatura de referència. Als ponts, les **juntes de dilatació** i els suports mòbils resolen el mateix problema: per això una biga recolzada en un suport fix i un de mòbil és isostàtica i no pateix si canvia la temperatura, mentre que una de biencastada sí.

## 4.5 Materials comparats

El material no es tria només per la resistència, sinó per la relació entre resistència, rigidesa, pes i preu. L'acer té un límit elàstic alt i és molt rígid, però és pesant (7.850 kg/m³). L'alumini pesa un terç i és tres vegades menys rígid ($E\approx70.000$ MPa). La fusta C24 pesa una mica més de 400 kg/m³ i, en relació amb el seu pes, resisteix tant o més que l'acer a flexió, però és unes vint vegades menys rígida que l'acer i el seu comportament depèn de la direcció de la fibra i de la humitat. El formigó resisteix bé a compressió (un HA-25 té una resistència característica de 25 MPa), però a tracció només n'aguanta uns 2,6, i per això s'**arma** amb barres d'acer a la zona traccionada (Codi Estructural, RD 470/2021). Aquesta comparació connecta directament amb els temes de materials (29-38) i justifica decisions que l'alumnat pot veure a l'edifici de l'institut.

# ![](img/ic_biga_D.png){height=0.55cm} 5 · Diagrames d'esforços i flexió ★

::: {custom-style="Clau"}
**★ En una línia:** els **diagrames** representen $V(x)$ i $M(x)$ al llarg de la biga; on el tallant és zero, el moment és màxim. A flexió, $\sigma=M/W$, i per a una secció rectangular $W=bh^2/6$: posar la peça **de cantell** és la millor decisió de disseny.
:::

## 5.1 Com es fan els diagrames

Es calculen les reaccions, es talla la biga a una distància $x$ i s'escriu l'equilibri del tros de l'esquerra. Així s'obtenen les **lleis d'esforços**. Tres relacions permeten dibuixar-los sense fer equacions: el tallant és la derivada del moment, $V=\dfrac{dM}{dx}$; la càrrega repartida és la derivada del tallant canviada de signe, $q=-\dfrac{dV}{dx}$; i, per tant, el canvi de moment entre dos punts és l'**àrea** del diagrama de tallants. Amb càrregues puntuals, el tallant fa esglaons i el moment és lineal a trossos; amb càrrega repartida, el tallant és lineal i el moment, una paràbola.

![](img/diagrames.png){width=16.5cm}

**Conveni de signes.** L'axial és positiu a tracció. El moment positiu deixa la biga **amb la concavitat cap amunt** (tracció a les fibres de baix), i molts autors el dibuixen al costat traccionat, com a l'esquema. El signe del tallant depèn de l'autor: el que importa és **dir-lo i mantenir-lo**. Els tres casos per memoritzar són la biga recolzada amb una càrrega al centre ($M_{\text{màx}}=PL/4$), la recolzada amb càrrega repartida ($M_{\text{màx}}=qL^2/8$) i el voladís amb una càrrega a l'extrem ($M_{\text{màx}}=PL$, a l'encastament).

## 5.2 Tensions de flexió

En flexió, les tensions varien linealment des de la fibra neutra (zero) fins a les fibres extremes (màxim). És la **llei de Navier**, que surt de la hipòtesi de les **seccions planes** de Bernoulli:

$$\sigma=\frac{M\,y}{I} \;;\;\; \sigma_{\text{màx}}=\frac{M}{W} \;;\;\; W=\frac{I}{y_{\text{màx}}}=\frac{b\,h^2}{6} \;;\;\; I=\frac{b\,h^3}{12}$$

El **moment d'inèrcia** $I$ controla la rigidesa (la fletxa) i el **mòdul resistent** $W$, la resistència. Com que $h$ va al quadrat (o al cub), doblar el cantell multiplica la resistència per 4 i la rigidesa per 8. Per això les bigues d'acer són en forma de doble T (perfils IPE i HEB): posen el material lluny de la fibra neutra, on treballa més, i n'estalvien al centre. La fletxa d'una biga recolzada amb càrrega repartida és $f=\dfrac{5\,q\,L^4}{384\,E\,I}$.

**Perfils comercials.** Els perfils d'acer es trien en taules on ja figuren $A$, $I$ i $W$. Un **IPE 200** té 28,5 cm² de secció, $I_y=1.943$ cm⁴ i $W_y=194$ cm³, i pesa 22,4 kg/m (taules de perfils de l'EN 10365, 2017). Una barra quadrada massissa amb la mateixa secció faria 53 mm de costat i tindria un mòdul resistent de només 25 cm³: amb el mateix acer i el mateix pes, el perfil en doble T resisteix gairebé **vuit vegades** més a flexió. El preu és que el perfil és molt més feble en l'altra direcció i pot tòrcer-se lateralment (vinclament lateral) si l'ala comprimida no està subjectada, per exemple pel forjat que s'hi recolza.

**Flexió composta.** Si un pilar rep una càrrega $N$ amb una excentricitat $e$, hi apareix un moment $M=N\,e$, i les tensions se sumen: $\sigma=\dfrac{N}{A}\pm\dfrac{M}{W}$. En una secció rectangular, la cara més allunyada continua comprimida mentre l'excentricitat no passa de $h/6$: és el **nucli central**. Els constructors de murs de pedra i de maó, que no poden suportar tracció, ho aplicaven sense fórmules quan feien que la resultant de les càrregues caigués dins del terç central del mur.

::: {custom-style="Memoria"}
**◆ Truc del regle:** un regle de plàstic de 30 × 3 mm de pla es doblega amb un dit; de cantell, no. El mòdul resistent és 10 vegades més gran ($30/3$) i la rigidesa, 100 vegades ($10^2$). És la millor demostració de l'aula, i és gratis.
:::

# ![](img/ic_gir_D.png){height=0.55cm} 6 · Tallant, torsió i vinclament

::: {custom-style="Clau"}
**★ En una línia:** al **tallant** pur, $\tau=V/A$; a la **torsió** d'un arbre massís, $\tau_{\text{màx}}=T/W_t$ amb $W_t=\pi d^3/16$; i una barra comprimida **vincla** amb la càrrega d'Euler $P_{cr}=\dfrac{\pi^2EI}{L_p^2}$, on $L_p=\beta L$ depèn dels suports.
:::

**Tallant.** En unions amb cargols o reblons, la tensió mitjana és $\tau=V/A$ per a cada secció tallada; si el cargol uneix tres xapes, treballa en **doble tallant** i aguanta el doble. En una biga rectangular, la tensió tangencial no és uniforme: és màxima a la fibra neutra i val $1{,}5\,V/A$. Per relacionar tallant i tracció, el **criteri de von Mises** dona una tensió equivalent $\sigma_{eq}=\sqrt{\sigma^2+3\tau^2}$, i d'aquí surt que un acer cedeix a tallant amb $\tau\approx f_y/\sqrt{3}\approx0{,}58\,f_y$.

**Torsió.** En un arbre circular, la tensió tangencial creix linealment des del centre fins a la superfície: $\tau=T\,r/J$, amb $J=\pi d^4/32$ (moment polar). L'angle de torsió és $\theta=\dfrac{T\,L}{G\,J}$. El parell que transmet un arbre és $T=P/\omega$; en unitats de taller, $T(\text{N·m})=9.550\,P(\text{kW})/n(\text{min}^{-1})$. Com que el centre gairebé no treballa, un **tub** resisteix quasi el mateix que una barra massissa amb molt menys pes: per això els arbres de transmissió dels cotxes són buits. Un arbre de 20 mm que transmet 2,2 kW a 1.450 min⁻¹ porta $T=14{,}5$ N·m i $\tau_{\text{màx}}=9{,}2$ MPa. La comparació amb números convenç: un arbre massís de 30 mm té $W_t=5.301$ mm³; un tub de 40 mm d'exterior i 26,5 mm d'interior té la **mateixa secció**, i per tant el mateix pes, però $W_t=10.160$ mm³. Amb el mateix material, el tub aguanta gairebé el **doble** de parell.

![](img/torsio_vinclament.png){width=16.5cm}

**Vinclament.** Una barra esvelta comprimida no falla perquè el material arribi a $f_y$, sinó perquè deixa de ser **estable**. La càrrega crítica d'Euler depèn d'$E$ i de la geometria, no de la resistència del material. La **longitud de vinclament** $L_p=\beta L$ val $2L$ en un voladís, $L$ si els dos extrems estan articulats, $0{,}7L$ si un està encastat i l'altre articulat, i $0{,}5L$ si tots dos estan encastats. L'**esveltesa** $\lambda=L_p/i$, amb $i=\sqrt{I/A}$ (radi de gir), diu si la peça és curta (falla per compressió) o llarga (vincla). Una barra d'acer de 20 mm i 1 m de llarg, biarticulada, té $\lambda=200$ i vincla amb 16,3 kN, quan per aixafar-la en caldrien 86. El CTE (DB SE-A, 2006) aplica aquesta idea amb un **coeficient de reducció** $\chi$ que depèn de l'esveltesa.

**Unions.** Bona part de les fallades reals no són a les barres, sinó a les unions. En una unió **cargolada**, el cargol pot fallar a tallant, la xapa es pot esquinçar pel forat o es pot aixafar contra la tija del cargol (**aixafament**), i cal comprovar els tres mecanismes. Els cargols d'**alta resistència pretesats** treballen d'una altra manera: premen tan fort les xapes que la càrrega passa per fregament i el cargol gairebé no rep tallant. En una unió **soldada**, el cordó d'angle treballa a tallant al llarg de la seva gola. A l'aula, això es pot veure amb dues tires de cartró grapades: la tira s'esquinça pel forat de la grapa molt abans que la grapa es trenqui.

::: {custom-style="Alerta"}
**⚠ No diguis que un pilar vincla perquè «el material no aguanta».** Vincla perquè és **inestable**, i amb un acer més resistent no es guanya res: cal més inèrcia (un tub o un perfil més ample) o suports més rígids. I recorda: a l'Euler hi va el moment d'inèrcia **mínim**, perquè la barra vincla cap al costat més feble.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un prestatge del taller és un llistó de pi de classe resistent C24 de 45 × 95 mm, recolzat a 2 m de distància. La càrrega d'ús (eines i caixes) és de 1,0 kN/m, que en el càlcul de resistència es multiplica per 1,5. Dades de la fusta C24: $f_{m,k}=24$ MPa i $E=11.000$ MPa (EN 338, 2016); per a càrregues de durada mitjana a l'interior, $k_{mod}=0{,}8$ i $\gamma_M=1{,}3$ (CTE DB SE-M, 2009). Calcula: (a) les reaccions i els esforços màxims; (b) la tensió de flexió si el llistó es posa de cantell i si es posa de pla; (c) la fletxa instantània en tots dos casos, comparada amb $L/300$.
:::

**(a)** Càrrega de càlcul: $q_d=1{,}5\cdot1{,}0=1{,}5$ kN/m. Per simetria, $R_A=R_B=\dfrac{q_d L}{2}=1{,}5$ kN, que és també el tallant màxim. Moment màxim al centre: $M=\dfrac{q_dL^2}{8}=\dfrac{1{,}5\cdot2^2}{8}=0{,}75$ kN·m.

**(b)** Resistència de càlcul: $f_{m,d}=\dfrac{k_{mod}\,f_{m,k}}{\gamma_M}=\dfrac{0{,}8\cdot24}{1{,}3}=14{,}8$ MPa. De cantell: $W=\dfrac{45\cdot95^2}{6}=67.688$ mm³ i $\sigma=\dfrac{750.000}{67.688}=11{,}1$ MPa: **compleix** (75 %). De pla: $W=\dfrac{95\cdot45^2}{6}=32.063$ mm³ i $\sigma=23{,}4$ MPa: **no compleix** (158 %).

**(c)** Amb la càrrega sense majorar, $f=\dfrac{5\,q\,L^4}{384\,E\,I}$. De cantell, $I=3.215.156$ mm⁴ i $f=5{,}9$ mm, per sota de $L/300=6{,}7$ mm. De pla, $I=721.406$ mm⁴ i $f=26{,}3$ mm: quatre vegades el límit. La tensió tangencial màxima, $1{,}5\,V/A=0{,}53$ MPa, és molt petita en tots dos casos.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** la mateixa fusta, girada 90°, passa de complir amb marge a trencar-se. De cantell, $W$ és 2,1 vegades més gran i $I$, 4,5 vegades. El problema és doble: cal calcular la **resistència** i la **rigidesa**, i sovint la que mana és la segona. El pes propi del llistó (uns 20 N/m) no canvia la conclusió.
:::

**Variant per a l'ESO (el regle i les paletes).** Amb un regle de 30 × 3 mm recolzat en dos llibres, pengem monedes al centre i mesurem quant baixa, primer de pla i després de cantell. L'alumnat descobreix que la «mateixa» peça és unes 100 vegades més rígida de cantell. Després, en una biga de paletes de gelat, veu que dues paletes **encolades l'una sobre l'altra** aguanten molt més que dues de soltes posades igual: encolades, treballen com una sola secció de doble cantell. Conclusió per a l'alumnat: **la forma importa tant com el material**.

**Variant per a batxillerat (el puntal i els suports).** Un puntal de tub d'acer S275 de 40 × 2 mm i 2 m de llarg ha de suportar una compressió de càlcul de 15 kN. Dades: $A=239$ mm², $I=43.216$ mm⁴, $i=13{,}5$ mm, $f_y=275$ MPa i $\gamma_{M1}=1{,}05$; per a tubs acabats en calent, corba de vinclament *a* ($\alpha=0{,}21$, CTE DB SE-A, 2006). Si el tub no vinclés, aguantaria $N_{pl}=A\,f_y=65{,}7$ kN. Amb els dos extrems articulats, $L_p=2$ m, $\lambda=149$ i $P_{cr}=22{,}4$ kN; l'esveltesa reduïda és $\bar\lambda=\sqrt{N_{pl}/P_{cr}}=1{,}71$, d'on surt $\chi=0{,}30$ i $N_{b,Rd}=\chi\,A\,f_y/\gamma_{M1}=18{,}5$ kN: **compleix** (81 %). El mateix tub en voladís (un pal clavat a terra) només n'aguanta 5,0, i biencastat, 47,7.

![](img/vinclament_batx.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió de la variant:** amb el mateix tub, canviar els suports multiplica per **nou** la càrrega que aguanta. El vinclament no es resol amb un acer més bo, sinó amb **geometria**: més inèrcia, menys longitud o suports més rígids. És la mateixa lliçó del regle, ara a compressió.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · Els esforços avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Acer brut produït el 2025 | **1.803,8 Mt** als 70 països que informen (prop del 98 % del total mundial), un 2 % menys que el 2024 | worldsteel, nota de premsa del 23/01/2026 (2026) |
| Producció de la Xina | **960,8 Mt** el 2025 (−4,4 %), més de la meitat del total | worldsteel (2026) |
| Consum aparent d'acer | **209 kg per persona** el 2025 | worldsteel, *World Steel in Figures 2026* (2026) |
| Acer estructural | $E=$ **210.000 N/mm²**, $G=81.000$ N/mm², $\nu=0{,}3$; $\gamma_{M0}=1{,}05$ | CTE DB SE-A (2006) |
| Acer S275 | Límit elàstic **275 MPa** (gruixos fins a 16 mm) | EN 10025-2 (2019) |
| Fusta C24 | $f_{m,k}=24$ MPa, $E_{0,mean}=11.000$ MPa | UNE-EN 338 (2016) |
| Fletxes | $L/300$ per aparença; $L/500$ amb envans fràgils | CTE DB SE, 4.3.3 (2006) |

El missatge per al tribunal és que el càlcul d'esforços no ha canviat en les fórmules, sinó en el mètode i les eines. Les normes antigues espanyoles (les NBE-MV, amb tensions admissibles en kg/cm²) van ser substituïdes pel CTE el 2006 i conviuen amb els Eurocodis. El càlcul a mà es reserva per a peces simples i per comprovar resultats, i els programes d'elements finits (fins i tot gratuïts, o integrats als programes de CAD) mostren les tensions en colors. A l'aula, això permet simular abans de construir. Un pas més enllà és l'**optimització topològica**: el programa parteix d'un bloc de material, elimina el que no treballa i deixa formes que recorden ossos o arrels. Combinada amb la fabricació additiva, permet fer suports i peces d'avió o de bicicleta molt més lleugeres. A l'aula, és una manera visual de demostrar que el material s'ha de posar on hi ha tensió, la mateixa idea que explica el perfil en doble T i el tub.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Una passarel·la sobre la riera» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o models amb instruments, eines i màquines, aplicant els fonaments d'**estructures**, mecanismes, electricitat i electrònica, amb seguretat. **Criteri 3.2**: avaluar la construcció contrastant-la amb els requeriments tècnics | Bloc *Procés de resolució de problemes i de projectes*: «anàlisi i disseny d'estructures per a la construcció de models» |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, **criteri 4.2**: experimentar, mesurar, interpretar i resoldre problemes dels sistemes mecànics de **suport i d'unió** fixos i mòbils | Bloc *Sistemes mecànics*: disseny, càlcul, muntatge i experimentació física o simulada de sistemes mecànics |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022, consolidat amb el Decret 103/2026) | **CE4**, **criteri 4.1**: calcular, simular i experimentar amb **estructures senzilles**, analitzant els tipus de càrregues i l'estabilitat | Bloc *Sistemes mecànics*: estructures senzilles, tipus de càrregues, estabilitat i càlculs bàsics, simulació. Bloc *Materials i fabricació*: propietats i assaigs |

**Interdisciplinarietat:** Matemàtiques (vectors i trigonometria per compondre forces; la derivada i l'àrea en els diagrames: és un context excel·lent per a la $V=dM/dx$ de 2n de batxillerat), Física (equilibri, moment d'una força, llei de Hooke amb molles) i Educació Visual i Plàstica (estructures a l'arquitectura i al disseny).

## 9.2 Mini situació d'aprenentatge: «Una passarel·la sobre la riera» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 6 sessions):** l'Ajuntament vol una passarel·la per a vianants sobre la riera de Caldes. Cada grup ha de dissenyar, calcular i construir una maqueta de 50 cm de llum, amb fusta de balsa i cola, que aguanti 2 kg al centre amb la mínima massa possible.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Fotografien ponts i passarel·les del poble i identifiquen on hi ha tracció, compressió i flexió | Observació, CE3 |
| 2 Investigar | Esponja amb línies dibuixades (flexió), regle de pla i de cantell, espaguetis que vinclen | Esforços, Hooke |
| 3 Simular | Simulador de ponts en línia i càlcul de reaccions i moment màxim amb el full de càlcul | Matemàtiques |
| 4 Construir | Gelosies triangulades amb balsa, plantilla a escala i cola blanca | CE3, crit. 3.1 |
| 5 Assajar | Càrrega progressiva fins al trencament; eficiència = càrrega/massa; anàlisi del punt de trencament | CE3, crit. 3.2 |

**Avaluació:** rúbrica de la CE3 (disseny justificat amb esforços, càlcul, qualitat del muntatge i explicació del trencament), diari de taller i una taula de classe amb l'eficiència de cada pont. **DUA:** maquetes i simulador per veure-ho abans de calcular-ho, fitxes de càlcul amb tres nivells de bastida, rols rotatius (disseny, càlcul, construcció, comunicació) i lliurament escrit, oral o en vídeo de l'assaig. Ampliació: dissenyar la passarel·la en un programa de CAD amb anàlisi d'esforços.

**Concepcions alternatives que cal fer aflorar.** L'alumnat sol pensar que una peça «més gruixuda» sempre és millor, sense distingir entre gruixuda de pla i de cantell; que el material «aguanta o no aguanta», sense idea de deformació; que una taula quieta «no fa força» sobre el terra; i que el pilar que vincla «és de mal material». La fase 2 de la SA està pensada per fer-les explícites: cada grup escriu una predicció abans de provar el regle de pla i de cantell, abans de comprimir un espagueti curt i un de llarg i abans de penjar pes a la passarel·la. El contrast entre la predicció i el resultat és el que fa aprendre, i el diari de taller el registra.

**Progressió per cursos.** A 1r i 2n d'ESO, els esforços es reconeixen i es nomenen en objectes i maquetes, i el triangle s'introdueix com a peça rígida. A 3r, s'hi afegeix el càlcul de reaccions amb moments i la comparació d'eficiències (càrrega/massa). A Tecnologia i Enginyeria II, es formalitzen $\sigma=N/A$, Hooke, els diagrames de tallants i moments i el vinclament d'Euler, i es poden fer assajos de tracció amb un dinamòmetre i gomes o fil de pescar per obtenir una corba tensió-deformació real. Aquesta progressió és la que el tribunal vol sentir quan pregunta com s'adapta el tema a cada nivell. **Context local:** Caldes de Montbui és travessada per la riera de Caldes: el repte parteix d'un lloc que l'alumnat coneix, i els ponts que la creuen serveixen de casos reals per observar on treballa cada peça.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** els assajos fins al trencament projecten estelles: **ulleres de protecció** per a tothom i una pantalla transparent o una caixa al voltant de la maqueta. Les càrregues, penjades a poca alçada, amb una safata a sota i ningú amb els peus a sota. Si es fan servir molles o gomes tensades, poden saltar. El tall de la balsa es fa amb cúter de seguretat i regle metàl·lic, cap a fora del cos, i la cola calenta, amb pistola de baixa temperatura. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball) i normes d'aula-taller del centre (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
El càlcul d'esforços respon a una pregunta senzilla: aguantarà? Per contestar-la, el camí sempre és el mateix: **càrregues, reaccions, esforços interns, tensions i comprovació**. Els esforços simples (tracció, compressió, tallant, flexió i torsió) es calculen amb fórmules de dues línies, i els diagrames mostren on és el punt crític. Però una peça segura ha de complir tres condicions alhora: **resistència**, **rigidesa** i **estabilitat**. I la forma és tan important com el material.
:::

A l'aula, el tema és ideal perquè es pot tocar: una esponja, un regle o un espagueti ensenyen més que deu fórmules, i la prova de trencament és un moment que l'alumnat recorda. Connecta amb el tema 44 (estructures resistents), amb els temes 29-38 (materials i assaigs), amb el 45 (mecanismes, on cada dent d'engranatge és una biga en voladís) i amb el 46 (arbres i eixos, que treballen a flexió i torsió).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** worldsteel, nota de premsa «December 2025 crude steel production and 2025 global crude steel production totals» (23/01/2026) i *World Steel in Figures 2026* (2026).

**Normes:** Codi Tècnic de l'Edificació, DB SE (Seguretat estructural), DB SE-A (Acer) i DB SE-M (Fusta), Ministeri d'Habitatge (2006, amb modificacions posteriors) · UNE-EN 338:2016, *Fusta estructural. Classes resistents* · Codi Estructural (RD 470/2021) · EN 10365:2017, *Perfils d'acer laminats en calent* · UNE-EN 10025-2, *Productes laminats en calent d'acers estructurals* · Eurocodis EN 1992, 1993, 1995 i 1999.

**Currículum:** Decret 175/2022 (ESO), annex de Tecnologia i Digitalització · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, consolidat amb el Decret 103/2026.

**Llibres:** Gere i Goodno, *Mecánica de materiales* (Cengage) · Ortiz Berrocal, *Resistencia de materiales* (McGraw-Hill) · Cervera i Blanco, *Mecánica de estructuras. Libro 1. Resistencia de materiales* (Edicions UPC, 2001) · Timoshenko, *History of Strength of Materials* (1953) · llibres de text de Tecnologia i Digitalització i de Tecnologia i Enginyeria II · TERMCAT, vocabularis de construcció i de mecànica.

**Recursos per a l'aula:** simuladors de ponts en línia · GeoGebra per als diagrames de tallants i moments · CAD amb anàlisi d'esforços · fusta de balsa, paletes, espaguetis, esponges, regles i dinamòmetres.

**Material base:** Oposinet T3/Tema 43A, contrastat amb T3/Tema 43B i T5/Tema 43.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Les tres equacions d'equilibri al pla són $\sum R_x=0$, $\sum R_y=0$, $\sum R_z=0$ (43A) | Són $\sum F_x=0$, $\sum F_y=0$ i $\sum M=0$: la tercera és de **moments**, no de forces |
| $E$ de l'acer = 2.100.000 kg/cm²; $\sigma_{adm}=1.400$ kg/cm² (43A) | Unitats del sistema tècnic, avui fora d'ús: **210.000 N/mm²** (210 GPa). I la tensió admissible ha estat substituïda pels estats límit del CTE |
| $\tau_{adm}=0{,}8\,\sigma_{adm}$ (43A) | Regla de les normes antigues. Amb el criteri de von Mises, l'acer cedeix a tallant amb $\tau\approx f_y/\sqrt{3}\approx0{,}58\,f_y$ |
| Vinclament amb el coeficient $\omega$ de la norma NBE-MV 103 (T5) | Norma derogada pel CTE (2006). Avui es fa servir el coeficient de reducció $\chi$ del DB SE-A o de l'Eurocodi 3 |
| $M_T=7.162\cdot P/n$ en kg·m, amb $P$ en CV (T5) | Hi sobra un zero: és $716{,}2\cdot P/n$ en kgf·m. En unitats SI: $T=9.550\,P/n$, amb $T$ en N·m, $P$ en kW i $n$ en min⁻¹ |
| Hooke va establir la seva llei «el 1676» (43A) | El 1676 en va publicar un anagrama; la solució, *ut tensio, sic vis*, és del 1678 |
| «Principi de Bernoulli»: les seccions planes continuen planes, però «no sempre és vàlid perquè no respon a la realitat» (43A) | És la **hipòtesi de Navier-Bernoulli**. Val per a peces esveltes i lluny de les càrregues puntuals (Saint-Venant); falla en bigues molt cantelludes |
| Al sistema hipostàtic «les equacions són superabundants» (43A) | Correcte, però cal dir-ne la conseqüència: és un **mecanisme**, no una estructura |
| «El material sufre la planificación» (43A) | Errata: **plastificació** |

## 12.2 Reaprofitament per a altres temes

El **tema 44** (estructures resistents) aprofita sencers els apartats 2 i 5 (suports, isostàtic o hiperestàtic, diagrames, perfils en doble T) i la SA de la passarel·la, que es pot ampliar amb gelosies i el mètode dels nusos. Els **temes 29-38** (materials) aprofiten l'apartat 4 i les infografies de l'assaig de tracció i dels mòduls de Young. El **tema 45** (mecanismes) i el **46** (arbres i eixos) aprofiten la torsió, la fórmula $T=9.550\,P/n$ i l'exemple de l'arbre. Les icones noves **vector**, **barra**, **molla** i **biga** ja són al kit. La targeta «resistència, rigidesa, estabilitat» serveix per obrir qualsevol tema de disseny de producte (temes 10-11).
