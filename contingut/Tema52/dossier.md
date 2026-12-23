# Tema 52 · Dossier de consulta

*Instal·lacions de calefacció: elements components i el seu funcionament. Circuits característics · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 30 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. El cicle de la bomba de calor és al tema 47, l'estalvi, al 3, i la teoria del termòstat, al 65.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: segueix la calor.** **P**èrdues, **G**enerador, **C**ircuit, **E**missor i **R**egulació: «**P**er **G**uanyar **C**alor, **E**stalvia **R**egulant». Comença per on marxa la calor, i no per la caldera. És l'ordre en què treballa qui ho calcula.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_galleda_D.png){height=0.55cm} 1 · Introducció: una galleda foradada ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una calefacció no escalfa la casa, sinó que reposa la calor que la casa perd.* La casa és una galleda amb forats i el generador és l'aixeta. Si en vols mantenir el nivell, pots obrir més l'aixeta o pots tapar forats. Un bon tècnic comença pels forats.
:::

Una **instal·lació de calefacció** és el conjunt d'equips que manté un local a una temperatura superior a la de l'exterior. Si, a més, controla la humitat, la qualitat de l'aire i el fred de l'estiu, parlem de **climatització**. L'aigua calenta de les aixetes, l'**ACS**, sovint surt del mateix generador, però és un altre servei.

Imagina la casa a 21 °C un matí de gener. La calefacció funciona, i la temperatura no puja. On va tota aquesta calor? Se'n va cap a fora, al mateix ritme que arriba. En règim estable, **potència aportada i potència perduda són iguals**. Tot el tema surt d'aquesta igualtat.

![](img/cami.png){width=16.5cm}

La calor es mou de tres maneres, i les tres surten a cada pas de la instal·lació:

- **conducció:** a través d'un sòlid, com la paret o el metall d'un radiador;
- **convecció:** amb un fluid que es mou, com l'aigua de les canonades o l'aire que puja damunt del radiador;
- **radiació:** en forma d'ones infraroges, sense necessitat d'aire. És el que notes a la cara davant d'una llar de foc.

## 1.1 De l'hipocaust al radiador

La idea de fer el foc en un lloc i gaudir-ne en un altre és antiga. L'**hipocaust** romà feia circular els gasos d'un forn sota un terra aixecat sobre pilars, i després per dins de les parets. És un terra radiant de fa dos mil anys. A Castella, la **glòria** va fer servir el mateix principi amb palla fins al segle XX. A Corea n'hi ha una versió pròpia, l'*ondol*.

La calefacció moderna arriba amb la màquina de vapor. Al segle XIX s'escalfen fàbriques i hivernacles amb vapor i amb aigua calenta. Cap al 1855, **Franz San Galli** fabrica a Sant Petersburg un dels primers radiadors de ferro colat. El 1877, Birdsill Holly posa en marxa a Lockport, als Estats Units, una xarxa de vapor per a tot un barri. I el 1938, l'ajuntament de Zúric s'escalfa amb una **bomba de calor** que treu la calor del riu Limmat. La tecnologia «nova» d'avui té, doncs, gairebé noranta anys.

::: {custom-style="Memoria"}
**◆ Si et demanen per una instal·lació que no t'has preparat** (una estufa de pèl·lets, una sala de calderes, el cotxe), fes-hi les cinc preguntes: quanta calor es perd, d'on surt la nova, com viatja, com es lliura i qui diu prou.
:::

# ![](img/ic_casa_D.png){height=0.55cm} 2 · Pèrdues: quanta calor cal? ★

::: {custom-style="Clau"}
**★ En una línia:** la **càrrega tèrmica** és la potència que cal per compensar les pèrdues el dia fred de càlcul: $P=\sum U\,A\,\Delta T+0{,}34\,n\,V\,\Delta T$. El primer terme són parets i vidres. El segon, l'aire que es renova.
:::

## 2.1 Què vol dir estar bé

El **confort** no depèn només de l'aire. El cos també intercanvia radiació amb les parets. Per això es fa servir la **temperatura operativa**, que en un local sense corrents d'aire és, aproximadament, la mitjana entre la de l'aire i la de les superfícies:

$$T_o\approx\frac{T_{aire}+T_{parets}}{2}$$

Aquí hi ha un fet que tothom ha viscut. Amb aire a 22 °C i una paret sense aïllar a 14 °C, la temperatura operativa és de 18 °C, i tens fred. Amb la paret aïllada a 20 °C, n'hi ha prou amb aire a 20 °C per estar millor. **Aïllar no tan sols estalvia: dona confort amb l'aire menys calent.**

El **RITE** (Reglament d'instal·lacions tèrmiques en els edificis, RD 1027/2007) dissenya per a l'hivern amb una temperatura operativa de **21 a 23 °C** i una humitat del **40 al 50 %**, i fixa **21 °C** per calcular la potència. En edificis administratius, comercials i de pública concurrència, si es fa servir energia convencional, l'aire no pot passar de 21 °C. Als llocs de treball sedentari, el RD 486/1997 demana entre 17 i 27 °C.

## 2.2 Per on marxa la calor ★

![Repartiment orientatiu en una casa unifamiliar antiga i sense aïllar. La resta, un 5-10 %, són ponts tèrmics.](img/perdues.png){width=16.5cm}

**Per transmissió**, a través de cada tancament. La **transmitància** $U$ diu quants watts travessen cada metre quadrat per cada grau de diferència:

$$P_t=U\cdot A\cdot(T_i-T_e) \;;\;\; U=\frac{1}{R_{si}+\sum\frac{e}{\lambda}+R_{se}}$$

El gruix $e$ i la conductivitat $\lambda$ de cada capa donen la seva resistència. $R_{si}$ i $R_{se}$ són les de les capes d'aire enganxades a la superfície, 0,13 i 0,04 m²K/W en una paret. Funciona com unes resistències en sèrie (tema 55): **la capa més resistent és la que mana**. Quatre centímetres d'aïllant valen més que mig metre de pedra.

**Per ventilació i infiltració**, perquè l'aire calent surt i n'entra de fred. Un metre cúbic d'aire necessita 0,34 Wh per pujar un grau. Si l'aire del local, de volum $V$, es renova $n$ vegades cada hora:

$$P_v=0{,}34\cdot n\cdot V\cdot(T_i-T_e)$$

No es pot fer zero: sense renovar l'aire hi ha humitat, floridura i CO₂. La sortida és un **recuperador de calor**, un bescanviador on l'aire que marxa escalfa el que entra.

| Tancament | U típica (W/m²K) |
|------------------------------|------------------------------|
| Finestra de vidre senzill i metall | 5,7 |
| Doble vidre antic | 3 |
| Finestra bona, amb trencament de pont tèrmic | 1,3-1,8 |
| Paret de maó sense aïllar | 1,4-1,8 |
| Mur, límit del CTE en zona C | **0,49** |
| Coberta, límit del CTE en zona C | **0,40** |

També hi ha **guanys gratuïts**: el sol, les persones (uns 100 W cadascuna) i els aparells. Una classe de trenta alumnes s'emporta de franc uns 3 kW. Per això, a mig matí, amb el radiador al màxim, algú obre la finestra.

::: {custom-style="Alerta"}
**⚠ No calculis la potència «a 100 W per metre quadrat».** Era una regla per a cases sense aïllar. En un pis nou en calen 30 o 40. Sobredimensionar no és inofensiu: el generador engega i para contínuament, rendeix menys i es fa malbé abans. **I tampoc no confonguis** la potència (W, per triar l'equip) amb la demanda (kWh, per pagar la factura).
:::

# ![](img/ic_flama_D.png){height=0.55cm} 3 · Generador: d'on surt la calor ★

::: {custom-style="Clau"}
**★ En una línia:** hi ha dues maneres d'obtenir calor. Una és **fer-la**, cremant un combustible o amb l'efecte Joule, i en treus com a màxim el que hi poses. L'altra és **portar-la** de fora amb una **bomba de calor**, i en treus tres o quatre vegades més.
:::

![Calor útil per cada kWh comprat. Valors típics, referits al PCS en el gas i a l'electricitat en la bomba de calor.](img/generadors.png){width=16.5cm}

## 3.1 La caldera: cremar i no llençar ★

Una **caldera** transfereix a un fluid la calor d'una combustió. Té quatre parts: el **cremador**, que barreja combustible i aire; la **llar**, on hi ha la flama; el **bescanviador**, on l'aigua recull la calor, i la **sortida de fums**. En el gas natural la reacció és:

$$\mathrm{CH_4}+2\,\mathrm{O_2}\longrightarrow \mathrm{CO_2}+2\,\mathrm{H_2O}+\text{calor}$$

El cremador pot ser **atmosfèric**, si agafa l'aire sense ajuda, o **de premescla**, amb un ventilador que dosifica l'aire. El de gasoil polvoritza el combustible a pressió. Per potència, n'hi ha de tot o res, de dues marxes i **modulants**, que ajusten la flama a la demanda.

**D'on agafa l'aire** és una qüestió de seguretat. Les de **cambra oberta** el prenen de l'habitació. Les **estanques** tenen un tub doble: per l'exterior entra l'aire del carrer i per l'interior surten els fums. El RITE prohibeix instal·lar calderes i escalfadors de gas de cambra oberta (tipus B) de fins a 70 kW, amb excepcions molt acotades.

**La caldera de condensació.** Els fums contenen vapor d'aigua, i en condensar deixa anar la calor latent. En el gas natural és un 11 % més. És la diferència entre el poder calorífic inferior (**PCI**), que no la compta, i el superior (**PCS**), que sí. Però només condensa si l'aigua que torna és més freda que el punt de rosada dels fums, uns **55 °C**. Per això una caldera de condensació amb els radiadors a 75 °C **no condensa**, encara que ho digui l'etiqueta. Cal, a més, un desguàs, perquè l'aigua condensada és una mica àcida.

::: {custom-style="Alerta"}
**⚠ «Aquesta caldera té un rendiment del 108 %.»** Ho posa als catàlegs i sembla que violi el primer principi. És un truc de referència: es divideix per un PCI que no compta la calor del vapor. Sobre el PCS, el màxim real ronda el **97 %**.
:::

**Altres maneres de classificar-les.** Per material: de fosa, molt duradores i pesants, d'acer o d'inox. Per col·locació: murals o de peu. Per servei: només calefacció o **mixtes**, amb ACS instantània o amb acumulador. Per combustible: gas natural, GLP, gasoil o **biomassa**. La de pèl·lets és la renovable més directa. Té tremuja, caragol sense fi i cendrer, i cal lloc per emmagatzemar i un manteniment més sovint. El carbó ja no es pot fer servir en instal·lacions tèrmiques d'edificis des del 2012.

En un edifici, quan la potència és gran, es posen diverses calderes **en cascada**. Als dies suaus en treballa una i als dies freds s'hi afegeixen les altres. Si la suma dels generadors passa de **70 kW**, el local es considera **sala de màquines** i ha de complir requisits de ventilació, accés i seguretat contra incendis.

## 3.2 La bomba de calor ★

És una nevera que refreda el carrer i escalfa la casa. Un compressor fa circular un refrigerant que **s'evapora** a fora i **es condensa** a dins (el cicle complet és al tema 47). El rendiment es diu **COP**, i la mitjana de tota la temporada, **SCOP**:

$$COP=\frac{Q_c}{W} \;;\;\; COP_{Carnot}=\frac{T_c}{T_c-T_f}$$

Les temperatures de la segona van en kelvin.

Aquesta fórmula diu el més important per a aquest tema: **com menys salt de temperatura, més COP**. Amb 5 °C a fora i aigua a 35 °C, el sostre teòric és $308/30=10{,}3$. Amb aigua a 55 °C, és $328/50=6{,}6$. Les màquines reals donen menys de la meitat, però la proporció es manté. La bomba de calor no té por del fred del carrer, sinó de l'aigua massa calenta.

Segons d'on treu la calor i a què la lliura, és **aire-aire** (l'split de paret), **aire-aigua** (l'aerotèrmia, que alimenta radiadors o terra radiant), **aigua-aigua** o **terra-aigua** (la geotèrmia, que aprofita que el subsòl és estable). Els models reversibles també refreden a l'estiu. Des de l'1 de gener del 2027, les partides aire-aigua de fins a 12 kW ja no poden dur refrigerants amb un potencial d'escalfament de 150 o més (Reglament (UE) 2024/573).

## 3.3 Electricitat directa i sol

L'**efecte Joule** converteix tota l'electricitat en calor: $Q=I^2Rt$. Convectors, radiadors d'oli, plafons i estufes de quars donen **exactament la mateixa calor per kWh**. Canvien la rapidesa, la inèrcia i el confort. Els **acumuladors** guarden calor en un nucli de totxo refractari escalfat a centenars de graus durant les hores barates.

La **solar tèrmica** escalfa aigua amb captadors plans o de tubs de buit. Va molt bé per a l'ACS. Per a calefacció només és un suport, perquè hi ha menys sol justament quan fa més fred. Avui sovint surt més a compte posar plaques fotovoltaiques i una bomba de calor.

::: {custom-style="Memoria"}
**◆ «Fer-la o portar-la.»** L'estufa elèctrica compra la calor al preu més car. La caldera la compra a granel. La bomba de calor en paga només el transport.
:::

# ![](img/ic_tub_D.png){height=0.55cm} 4 · Circuit: com viatja la calor ★

::: {custom-style="Clau"}
**★ En una línia:** l'aigua surt calenta, deixa la calor als emissors i torna més freda: $P=\dot m\,c_e\,\Delta T$. Els circuits característics són **monotub**, **bitub** (de retorn directe o invertit) i **col·lectors**. Un vas, una vàlvula i un purgador la mantenen a ratlla.
:::

## 4.1 El fluid i el cabal

Per moure calor convé un fluid amb molta capacitat calorífica. L'aigua és la millor: un metre cúbic guarda unes **3.500 vegades** més calor que un d'aire per al mateix salt de temperatura. Per això una canonada de dos dits fa la feina d'un conducte on hi cap una persona. El cabal, en litres per hora, surt d'una fórmula de butxaca:

$$q=\frac{P}{1{,}16\cdot(T_{anada}-T_{retorn})}$$

Per a 10 kW i un salt de 10 °C calen uns 860 L/h. Amb terra radiant, que treballa amb un salt de 5 °C, el doble.

## 4.2 La instal·lació, peça per peça ★

![És l'esquema que cal dibuixar a la pissarra. Va d'esquerra a dreta per dalt i torna per baix.](img/circuit.png){width=16.5cm}

**Circulador.** És una bomba centrífuga petita que venç el fregament de les canonades. No ha de «pujar» l'aigua: en un circuit tancat, la que baixa compensa la que puja. Els actuals són de velocitat variable. Com que la potència va aproximadament amb el **cub** de la velocitat, girar a la meitat vol dir gastar la vuitena part.

**Vas d'expansió.** Entre 10 i 80 °C, l'aigua es dilata gairebé un 3 %. L'aigua no es comprimeix, i sense lloc on anar rebentaria el circuit. El vas **tancat** té una membrana amb nitrogen o aire a l'altra banda, que cedeix com un coixí. Els antics eren **oberts**, a dalt de tot. S'hi evaporava aigua i hi entrava oxigen, que rovella el ferro. Es col·loca a l'aspiració de la bomba.

**Vàlvula de seguretat.** Si el vas falla, obre i deixa anar aigua. En una casa està tarada a **3 bar**. La pressió normal en fred és d'1 a 1,5 bar. Si has d'omplir sovint, hi ha una fuita o el vas ha perdut el gas. Afegir aigua nova cada setmana porta calç i oxigen.

**Purgadors.** L'aire es queda als punts alts i fa de tap. El senyal és un radiador calent per baix i fred per dalt. Si és al revés, el problema són els llots.

**Claus.** Cada radiador en té dues: la d'entrada, que pot ser **termostàtica**, i el **detentor** a la sortida, que serveix per equilibrar. La **vàlvula de tres vies** barreja o desvia, per exemple cap a l'acumulador d'ACS. El **separador hidràulic** permet que caldera i circuits tinguin cabals diferents.

**Canonades.** Acer negre en instal·lacions antigues, coure, i avui sobretot **PEX** i **multicapa**, amb barrera contra l'oxigen. Han d'anar **aïllades** quan passen per llocs sense calefacció: el RITE limita les pèrdues de la xarxa al 4 % de la potència que transporta.

::: {custom-style="Alerta"}
**⚠ No barregis metalls sense mirar.** Acer i coure en contacte amb aigua rica en oxigen fan una pila, i l'acer es corroeix. En un circuit tancat i sense reompliments el risc baixa molt, però cal inhibidor i, si pot ser, un separador magnètic de llots.
:::

## 4.3 Els circuits característics ★

![Els quatre circuits d'aigua. El color dels radiadors indica com de calents queden sense equilibrar.](img/tipus.png){width=16.5cm}

**Monotub.** Una sola canonada fa un anell i passa per tots els emissors. Una clau especial en desvia una part cap al radiador i la torna al mateix tub. Gasta poc material i és ràpid de muntar. El defecte és clar: cada radiador rep l'aigua una mica més freda, i els últims han de ser més grossos. Es recomana per a pocs emissors per anell, cinc o sis.

**Bitub de retorn directe.** Hi ha un tub d'anada i un de retorn, i cada radiador hi està connectat en **paral·lel**. Tots reben l'aigua a la mateixa temperatura. Però el primer té el camí més curt, amb menys resistència, i s'emporta massa cabal. Cal equilibrar amb els detentors.

**Bitub de retorn invertit** (o de Tichelmann). El primer radiador que rep aigua és l'últim que la torna. Així **tots els recorreguts fan la mateixa llargada** i el circuit s'equilibra gairebé sol. A canvi, demana més metres de canonada.

**Col·lectors.** De la caldera es va a una caixa amb un distribuïdor, i d'allà surt una parella de tubs per a cada emissor. No hi ha unions sota terra, i cada circuit es tanca o es regula per separat. És l'habitual en obra nova i **l'únic** per al terra radiant.

::: {custom-style="Memoria"}
**◆ Pensa en electricitat (tema 55).** El monotub s'assembla a una **sèrie**: el que passa al primer afecta l'últim. El bitub és un **paral·lel**: tots reben la mateixa «tensió», que aquí és la temperatura. El cabal fa de corrent i el detentor, de resistència ajustable.
:::

## 4.4 Edificis sencers i altres fluids

En un edifici amb **calefacció central**, la distribució antiga és per **muntants**: columnes verticals que travessen tots els pisos. No hi ha manera de tancar un pis sencer, i es paga per metres. La distribució moderna és per **anells**, amb un comptador a la porta. Quan no es pot refer la xarxa, es posen **repartidors de costos** a cada radiador. El RD 736/2020 obliga a comptar individualment el consum quan és tècnicament i econòmicament viable. Qui paga el que gasta, tanca la finestra.

A l'escala d'un barri hi ha les **xarxes de districte**, que porten aigua calenta per sota dels carrers i tenen una subestació amb bescanviador a cada edifici. A Barcelona, Districlima ho fa al Fòrum i al 22@ des del 2004, aprofitant la calor d'una planta de residus.

| Fluid | On es fa servir | Què cal saber |
|------------------|--------------------------|--------------------------------------|
| **Aire calent** | Gimnasos, naus, grans superfícies | Ràpid i permet filtrar i renovar. Conductes grossos i soroll. La calor es queda al sostre |
| **Vapor** | Indústria, hospitals antics | Cedeix la calor **latent**, 2.257 kJ/kg a 100 °C. Vol purgadors de condensat i pendent |
| **Aigua sobreescalfada** | Indústria, xarxes grans | Per sobre de 100 °C sense bullir, gràcies a la pressió |
| **Oli tèrmic** | Processos fins a uns 300 °C | Sense pressió alta. Risc d'incendi |

# ![](img/ic_radiador_D.png){height=0.55cm} 5 · Emissor: com es lliura la calor ★

::: {custom-style="Clau"}
**★ En una línia:** un emissor dona més calor si és més **gran** o si és més **calent**. Avui es trien **grans i tebis**, perquè així el generador rendeix més. El RITE ja obliga a calcular-los amb aigua a **60 °C** com a màxim.
:::

![Temperatura de l'aigua de cada emissor. Com més avall, millor per a la bomba de calor i per a la condensació.](img/emissors.png){width=16.5cm}

**Radiador.** Malgrat el nom, dona més de la meitat de la calor per **convecció**. N'hi ha de fosa (molta inèrcia), d'acer (en panell o tovalloler) i d'alumini (lleuger i ràpid). La potència es mesura segons la norma **UNE-EN 442** amb un salt de 50 °C entre l'aigua i l'aire. A qualsevol altra temperatura cal corregir-la:

$$P=P_{50}\left(\frac{\Delta T}{50}\right)^{1{,}3} \;;\;\; \Delta T=T_{aigua}-T_{aire}$$

$T_{aigua}$ és la mitjana entre l'entrada i la sortida. L'exponent és més gran que 1 perquè l'aigua més calenta també fa moure l'aire més de pressa. Conseqüència: a la meitat de salt no en surt la meitat, sinó un **41 %**.

**Per què van sota la finestra?** Perquè l'aire fred que baixa del vidre es troba amb el calent que puja. Sense radiador, aquest corrent arriba als peus. Amb finestres bones i terra radiant ja no cal. El que sempre és mala idea és tapar-los amb cortines, mobles o roba.

**Ventiloconvector** (*fan-coil*). És una bateria d'aletes amb un ventilador. Funciona amb aigua tèbia, escalfa en minuts i a l'estiu refreda amb aigua a 7 °C. A canvi, fa soroll i vol desguàs i filtres nets. L'**aeroterm** és el mateix, penjat del sostre d'una nau.

**Terra radiant.** És un serpentí de PEX a cada 10-20 cm, damunt d'una planxa aïllant i cobert de morter. Com que el terra és enorme, n'hi ha prou amb aigua a 30-40 °C. La superfície no ha de passar de **29 °C** a les zones habituals, cosa que limita la potència a uns 100 W/m². Reparteix bé la calor i no ocupa lloc. El preu és la inèrcia: triga hores a respondre, i no va bé en una casa de cap de setmana. Quan comparteix caldera amb radiadors, cal un **grup de barreja** que rebaixi l'aigua.

::: {custom-style="Alerta"}
**⚠ «El terra radiant fa mala circulació.»** Venia de les instal·lacions dels anys seixanta, amb terres per sobre dels 30 °C. Amb la superfície limitada a 29 °C no és el cas. **I tampoc no diguis** que el radiador «crema l'oxigen» o que «resseca»: la quantitat d'aigua a l'aire és la mateixa. El que baixa és la humitat **relativa**, perquè l'aire és més calent.
:::

# ![](img/ic_termometre_D.png){height=0.55cm} 6 · Regulació i seguretat: qui diu prou ★

::: {custom-style="Clau"}
**★ En una línia:** el **termòstat** mira a dins, la **sonda exterior** mira a fora i el **capçal termostàtic** mira cada habitació. Junts fan que s'aporti just el que es perd. Una combustió sense aire o sense sortida de fums pot matar: el **CO** no fa olor.
:::

## 6.1 Tres nivells de control ★

**Termòstat d'ambient.** Compara la temperatura amb la consigna i engega o atura el generador. Té **histèresi**: engega a 20,5 i para a 21,5, per exemple, perquè no estigui tot el dia canviant. És un llaç tancat de manual (tema 65). Els connectats hi afegeixen horaris, presència i anticipació.

**Capçal termostàtic.** Dins hi ha una càpsula amb líquid o cera que es dilata amb la calor i empeny l'agulla que tanca el pas d'aigua. És un regulador **proporcional**, sense piles ni cables. A l'habitació on hi ha el termòstat no se'n posa, perquè tots dos es barallarien.

**Sonda exterior i corba de calefacció.** Quan a fora fa 10 °C no cal enviar aigua a 70. La centraleta decideix la temperatura d'anada segons la de fora, seguint una recta:

![Dues corbes d'exemple. El pendent s'ajusta a cada casa: si passes fred només els dies molt freds, cal pujar-lo.](img/corba.png){width=16.5cm}

És una acció **anticipativa**: reacciona abans que la casa noti el canvi. I fa que la caldera condensi i la bomba de calor treballi amb un bon COP gairebé tot l'hivern.

**Zonificar i programar.** L'**IDAE** calcula que cada grau de més a la consigna augmenta el consum un **7 %**. Es pot demostrar amb la fórmula de l'apartat 2. Si la mitjana exterior de l'hivern és de 7 °C, passar de 21 a 22 °C fa créixer la diferència de 14 a 15: $1/14=7\,\%$.

::: {custom-style="Alerta"}
**⚠ «Surt més a compte no apagar-la mai.»** En general, no. Mentre la casa està més freda, perd menys. Recuperar la temperatura costa menys del que s'ha estalviat. L'excepció és la bomba de calor amb terra radiant. Li convé un descens petit, d'un o dos graus, perquè recuperar de pressa l'obligaria a treballar amb aigua massa calenta.
:::

## 6.2 Seguretat i manteniment ★

El **monòxid de carboni** es forma quan falta aire a la combustió. No té color ni olor, i ocupa el lloc de l'oxigen a la sang. A Espanya causa de mitjana unes **125 morts l'any**, segons el toxicòleg Antonio Dueñas (*El Español*, 2024). La flama ha de ser **blava i estable**. Si és groga, hi ha taques fosques o algú té mal de cap i nàusees, cal ventilar, sortir i trucar al **112**. Una instal·lació correcta es protegeix en cinc capes:

- caldera **estanca** i sortida de fums, com a norma general, **a la coberta**;
- reixetes de ventilació que ningú no tapa;
- termòstat de seguretat i detecció de flama, que tallen el gas;
- vàlvula de seguretat, vas i pressòstat;
- **detector de CO** i **revisió**: segons el RITE, les calderes murals de gas de fins a 70 kW es revisen cada dos anys.

**La legionel·la** no viu a la calefacció, que és un circuit tancat, sinó als acumuladors d'ACS tebis. Per això se'n puja la temperatura a 60 °C o més. És una de les preguntes amb trampa del tema.

# ![](img/ic_mesura_D.png){height=0.55cm} 7 · La calefacció avui ★

![](img/xifres_avui.png){width=16.5cm}

La calefacció és el **39,3 %** de l'energia que gasten les llars espanyoles. A la Unió Europea és el **63,4 %** (IDAE, *Odyssee-Mure*, 2025, dades del 2022). La diferència no és només el clima. Un **36 %** de les llars espanyoles declara que no té un sistema que escalfi tot l'habitatge (IDAE, 2025, dades del 2022). Hi ha qui no en necessita, a Canàries o a la costa sud. I hi ha qui passa fred.

Entre les que en tenen, el **54 %** crema gas natural i el **24 %** fa servir electricitat (IDAE, 2025). El mercat, però, es mou: el 2025 es van vendre a Espanya **227.524 bombes de calor**, un 14,9 % més que el 2024 (AFEC, 2026).

**Normativa.** El RITE vigent és el del 2007, amb la reforma de fons del RD 178/2021. El Ministeri va obrir a consulta una modificació nova el 2025, i a mitjan octubre del 2026 encara no s'havia publicat al BOE. La **Directiva (UE) 2024/1275** demana que els edificis nous siguin d'emissions zero el 2030, impedeix subvencionar calderes que només cremin combustibles fòssils des del 2025 i apunta a retirar-les cap al 2040.

::: {custom-style="Exemple"}
**▶ Debat: cal prohibir la caldera de gas?** **A favor de posar data:** una caldera dura vint anys, i la que s'instal·la avui encara cremarà el 2045. La bomba de calor redueix emissions i dependència exterior. **En contra, o amb reserves:** la inversió inicial és alta, en molts pisos no hi ha lloc per a la unitat exterior i el preu de l'electricitat fa allargar el retorn. El sector defensa les solucions **híbrides**. Presenta-ho com un debat obert. On hi ha acord és en l'ordre: **primer aïllar**.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple numèric resolt: em serveixen els radiadors vells? ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una sala d'estar de Caldes fa 25 m² i 2,5 m d'alçada. Té 10 m² de paret exterior ($U=1{,}6$) i 3 m² de vidre senzill ($U=5{,}7$), i la resta toca a espais calents. L'aire es renova 0,8 vegades per hora. Es calcula amb 21 °C a dins i 0 °C a fora, i un 15 % de marge per arrencada. Cada element de radiador dona 120 W amb un salt de 50 °C. **a)** Quina potència cal? **b)** Quants elements, amb aigua a 70 °C de mitjana? I a 50 °C? **c)** Si s'aïlla ($U=0{,}49$ i $1{,}8$, amb $n=0{,}5$), a quina temperatura poden treballar els radiadors vells?
:::

**a) Pèrdues.** El volum és de 62,5 m³ i la diferència, de 21 °C:

$$P_t=(10\cdot 1{,}6+3\cdot 5{,}7)\cdot 21=695\;\text{W} \;;\;\; P_v=0{,}34\cdot 0{,}8\cdot 62{,}5\cdot 21=357\;\text{W}$$

$$P=(695+357)\cdot 1{,}15=1210\;\text{W}$$

Fixa't que 3 m² de vidre perden més que 10 m² de paret.

**b) Elements.** Amb aigua a 70 °C, el salt és de 49 °C:

$$P_{el}=120\left(\frac{49}{50}\right)^{1{,}3}=117\;\text{W} \;;\;\; N=\frac{1210}{117}=10{,}4$$

Es posen **11 elements**.

Amb aigua a 50 °C, el salt és de 29 °C, i cada element dona només 59 W. En calen **21**, gairebé el doble.

**c) Aïllant primer.** Les pèrdues baixen a 216 W per transmissió i 223 W per ventilació. Amb el marge, són **505 W**, un 58 % menys. Repartits entre els 11 elements de sempre, surten a 46 W cadascun:

$$\Delta T=50\left(\frac{46}{120}\right)^{1/1{,}3}=24\;\text{°C} \;;\;\; T_{aigua}=21+24=45\;\text{°C}$$

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** aïllant, **els mateixos radiadors** funcionen amb aigua a 45 °C. A aquesta temperatura una caldera condensa i una bomba de calor treballa bé. No cal llençar res ni aixecar el terra. És la galleda: qui tapa els forats en té prou amb un raig petit. El cabal també és modest: amb un salt de 10 °C, els 1.210 W inicials demanen $1210/(1{,}16\cdot 10)=104$ L/h.
:::

**Variant per a l'ESO.** Una habitació perd 60 W per cada grau de diferència. A fora fa 5 °C. Quina potència cal per estar a 20 °C? $60\cdot 15=900$ W. I a 23 °C? $60\cdot 18=1080$ W. Tres graus de més són **un 20 % més** de potència. No calen exponents, només una recta que passa per zero.

**Variant per a batxillerat: el vas d'expansió.** Una instal·lació té 120 L d'aigua, que es dilata un 2,87 % en escalfar-se. El vas s'infla a 1 bar i la pressió màxima admesa és de 2,5 bar, tots dos relatius. La dilatació són 3,44 L. El gas compleix la llei de Boyle, amb pressions **absolutes** de 2 i 3,5 bar:

$$V=\frac{\Delta V\cdot p_f}{p_f-p_i}=\frac{3{,}44\cdot 3{,}5}{3{,}5-2}=8{,}0\;\text{L}$$

Es tria la mida comercial següent, **12 L**. L'error habitual és posar-hi les pressions relatives: surt 5,7 L, i la vàlvula de seguretat degotarà cada vespre.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (a 4t, **crit. 6.2** i **4.1**; a batxillerat, **CE6**, amb les instal·lacions de l'habitatge) → la SA «La caixa que no es refreda» → avaluació i DUA → seguretat. L'alumnat no estudia una caldera: construeix una casa petita i mesura què li costa mantenir-la calenta.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE7**: ús sostenible de la tecnologia i valoració del seu impacte | *Tecnologia sostenible*: eficiència i consum responsable |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE6**, **crit. 6.2**: beneficis de l'arquitectura bioclimàtica i les energies renovables. **CE4**, **crit. 4.1**: construir i controlar sistemes automàtics | *Tecnologia sostenible*: **estalvi energètic en edificis** |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE6**: sistemes energètics, eficiència i ús sostenible | *Tecnologia sostenible*: **instal·lacions en habitatges (climatització)**, aerotèrmia i geotèrmia |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE6**, **crit. 6.1**: analitzar les **instal·lacions d'un habitatge** des de l'eficiència energètica. **CE4**, **crit. 4.2**: màquines tèrmiques | *Sistemes mecànics*: bomba de calor |

**Progressió.** A 1r i 2n, conducció, convecció i radiació amb experiments, i termòmetre a l'aula. A 3r, factura i termòstat. A 4t, la caixa. A 1r de batxillerat, càrrega tèrmica d'una habitació pròpia. A 2n, COP, vas d'expansió i comparació de sistemes. **Interdisciplinarietat:** Física (calor i temperatura), Matemàtiques (funció lineal, potències), Biologia (CO i sang), Història (termes i hipocaust) i Economia. *El Decret 171/2022 es va modificar el 2026: comprova'n la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «La caixa que no es refreda» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 7 sessions):** una caixa de cartró ha d'estar a **10 °C per sobre** de l'aula durant 20 minuts, gastant **la mínima energia possible**. Cada equip té la mateixa resistència i 5 € de pressupost. En què els gastaríeu?
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Predir (1 s) | Mesuren la caixa i calculen $U\cdot A\cdot\Delta T$. Aposten quants watts caldran | CE6 · 6.2 |
| 2 Muntar (2 s) | Resistència, sensor de temperatura, relé i Arduino. Programen un termòstat amb histèresi | CE4 · 4.1 |
| 3 Mesurar (1 s) | Compten el temps encesa i el temps apagada, i en treuen la potència mitjana | CE4 · 4.1 |
| 4 Tapar (1 s) | Gasten els 5 €: porexpan, cinta, doble finestra d'acetat. Tornen a mesurar | CE6 · 6.2 |
| 5 Decidir (2 s) | Escriuen a una família real, o al centre, una recomanació amb ordre de prioritats | CE6 · 6.2 |

Aquest és el resultat que esperem, amb les xifres de càlcul:

![Resultats previstos per a una caixa de 30 × 20 × 20 cm amb una resistència de 21 W.](img/caixa.png){width=16.5cm}

**Els números del repte.** La caixa té 0,32 m² de superfície. El cartró de 4 mm té una $U$ d'uns 4,2 W/m²K. Per mantenir 10 °C de diferència calen, doncs, $4{,}2\cdot 0{,}32\cdot 10=13{,}5$ W. Una resistència de 6,8 Ω a 12 V en dona 21, i ha d'estar encesa el **64 %** del temps. Amb 2 cm de porexpan, la $U$ baixa a 1,3 i n'hi ha prou amb 4 W: el **19 %**. Els resultats reals s'allunyen dels càlculs, sobretot per les juntes, i això dona conversa.

**El moment clau** és a la fase 4. Algun equip es gasta tots els diners en una segona resistència, perquè «així escalfarà més». La posa en marxa, la caixa arriba abans als 30 °C, i el consum… és el mateix. Fins i tot una mica pitjor. Al costat, l'equip que només ha comprat cinta per segellar les juntes ja en gasta menys. Aquell dia deixa de caldre explicar la galleda.

**La segona sorpresa** són dos forats. Es demana a un equip que ja ha aïllat que obri dues finestretes de 4 × 4 cm, una a baix i una a dalt. El consum pot pujar més de la meitat (estimació pròpia). Surt sol el dilema de les cases de veritat: cal renovar l'aire, i cada renovació costa calor.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: predicció raonada, muntatge i codi segurs, mesures ben fetes i recomanació coherent amb les dades. **No puntua qui gasta menys**, sinó qui sap explicar per què. Pregunta individual de tancament: «Uns veïns tenen 6.000 € i dubten entre finestres i caldera. Què els preguntaries abans de respondre?».

**DUA.** Hi ha tres versions del codi: completa, amb buits i des de zero. El consum es pot llegir en una gràfica, en una taula o amb un LED que s'encén quan la resistència treballa. Els rols (energia, muntatge, dades i portaveu) roten. La recomanació pot ser escrita, en àudio o en cartell. **Ampliació:** comparar histèresis d'1 i de 3 °C, o ajustar la corba de refredament a una exponencial. **Sense Arduino:** termòstat bimetàl·lic i cronòmetre.

**Context local.** Caldes té la calefacció a sota terra. A la Font del Lleó, l'aigua brolla a uns **74 °C**, i les termes romanes, al costat, es van construir per aprofitar-la. A Roma calia cremar llenya per escalfar els banys; aquí el problema era refredar-la. L'alumnat pot visitar-les i calcular quantes habitacions escalfaria un litre per segon que baixés de 74 a 40 °C. Surten uns **142 kW**, més de cent sales com la de l'exemple. Per què no es fa? Hi ha dret d'aigües, minerals que incrusten i un patrimoni per protegir. És un bon debat.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Resistència:** a **12 V**, mai connectada a la xarxa, amb font limitada a 3 A i fusible. És la d'encapsulat d'alumini, cargolada a una planxa, sense tocar **ni cartró ni porexpan**. S'hi posa un termofusible i el programa talla a 45 °C. **No es deixa mai sola** i es toca quan és freda. **Tall:** cúter amb regle metàl·lic i guant. **Combustió:** a l'aula no se'n fa cap, ni espelmes dins de la caixa. **Sala de calderes del centre:** només es visita amb la persona de manteniment, i ningú no toca claus. **A casa:** l'encàrrec inclou mirar si hi ha detector de CO, però no obrir la caldera. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Una calefacció és una resposta a cinc preguntes: quanta calor es perd, d'on en traiem de nova, per on viatja, com es lliura i qui diu prou. Durant un segle hem anat obrint l'aixeta: calderes més grosses i aigua més calenta. Ara el camí és el contrari. Tapem forats, baixem la temperatura de l'aigua, i llavors la condensació i la bomba de calor poden fer bé la seva feina.
:::

Connecta amb els temes 1 a 4 (energia, consum i impacte), 17 a 19 (seguretat), 47 (bomba de calor), 50 (electrodomèstics), 53 (instal·lació elèctrica), 55 (sèrie i paral·lel), 65 (control) i 71 (treballs pràctics).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** IDAE, *Tendencias y políticas de eficiencia energética en España* (Odyssee-Mure, febrer del 2025, dades del 2022) · IDAE, *Estudio de consumo y gasto energético de los hogares españoles* (setembre del 2025, dades del 2022) · AFEC, *Informe de mercado 2025* (edició d'agost del 2026), via IFEMA · *El Español*, entrevista a A. Dueñas (gener del 2024), morts per CO.

**Normativa:** RD 1027/2007 (RITE), consultat en una versió consolidada: IT 1.1.4.1.2, 1.2.4.1.2.1, 1.2.4.2.1, 1.3.4 i 3.8 · RD 178/2021 · RD 736/2020 · RD 486/1997 · CTE DB-HE · Directiva (UE) 2024/1275 · Reglament (UE) 2024/573 (tema 47) · UNE-EN 442. **Currículum:** Decret 175/2022 (ESO) i Decret 171/2022 (batxillerat), annexos de Tecnologia i de Tecnologia i Enginyeria.

**Dels temes anteriors:** bomba de calor (tema 47), 7 % per grau i Font del Lleó (tema 65) i límits d'aïllament (tema 3).

**Valors de manual, sense consulta nova:** repartiment de pèrdues d'una casa antiga, transmitàncies típiques, rendiments i COP de l'apartat 3, temperatures d'emissors, dates històriques, Districlima, periodicitat de revisió i calendari de la directiva. Els números de l'exemple i de la caixa són càlculs propis.

**Material base:** Oposinet T4/Tema 52, contrastat amb T1/Tema 52.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|------------------------------------|------------------------------------|
| Es regeix per les IT.IC (T4) | Derogades. Avui, **RITE**, RD 1027/2007 i reformes |
| Cal sala de calderes a partir de 50 kW (T4) | A partir de **70 kW** |
| Fums a més de 100 °C a la sortida (T4) | Només en calderes convencionals. Les de condensació, per sota d'uns **55-60 °C** |
| $T_{sr}=T_p+T_a/2$ (T4) | Falta el parèntesi: $(T_p+T_a)/2$ |
| Les canonades són d'acer o de coure; el plàstic, només per a radiació (T4) | **PEX i multicapa** són habituals en qualsevol circuit |
| El gas ciutat és un combustible actual (T4) | Substituït pel **gas natural** |
| L'electricitat és cara i només per a instal·lacions individuals (T4) | No compta la **bomba de calor** |
| Les calderes de circuit obert es poden posar fora de dormitoris i banys (T1) | Tipus B **prohibides** fins a 70 kW, amb excepcions |
| La bomba de calor produeix diverses vegades l'energia que consumeix (T1) | La **trasllada**: $Q_c=Q_f+W$ |
| La vàlvula de seguretat es tara a 3 kg/cm³ (T1) | La pressió va en **bar** o en kg/cm². Són uns 3 bar |
| Els acumuladors aprofiten la tarifa nocturna (T1) | Avui, període **vall** de la tarifa 2.0TD |
| La fotovoltaica no serveix per a calefacció (T1) | Amb **bomba de calor**, sí |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **3 Consum i estalvi** | Pèrdues d'una casa (2.2) · aïllar abans que canviar (8) |
| **47 Màquines tèrmiques** | Temperatura d'emissors i COP (3.2 i 5) |
| **50 Electrodomèstics** | Efecte Joule i bomba de calor (3.2 i 3.3) |
| **51 Instal·lacions d'aigua** | Circulador, vas, vàlvules i materials (4.2) |
| **65 i 66 Control i sensors** | Termòstat, capçal i corba (6.1) |
| **71 Treballs pràctics** | La caixa que no es refreda (9.2) |
| **Part pràctica** | Càrrega tèrmica, COP, cabal i vas d'expansió (8) |
