# Tema 59 · Dossier de consulta

*Circuits de commutació amb relès. Aplicacions i circuits típics de potència i control de motors · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Aquí el protagonista és el **circuit**: el motor per dins és als temes 48 i 49, i el transistor com a interruptor, al 60.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «separa, recorda, exclou, espera i protegeix».** Pensa en la persiana motoritzada d'un taller. El relè **separa** el botó del motor. **Recorda** que l'han premut, i la persiana puja fins a dalt. **Exclou** baixar mentre puja. El ventilador del costat **espera** uns segons abans d'anar a tota potència. I si alguna cosa s'encalla, el quadre **protegeix** el motor. Si et perds, torna a la persiana.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_persiana_D.png){height=0.55cm} 1 · Introducció: la persiana del taller ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un relè és un interruptor que prem un altre circuit.* D'aquí surt tot: si un circuit en pot prémer un altre, el feble mana el fort, i si un relè es prem a si mateix, recorda. Amb contactes i bobines es pot construir la lògica sencera d'una màquina.
:::

A primera hora, algú prem un botó de plàstic i una persiana de més de cent quilos comença a pujar. El botó treballa a 24 V i hi passa menys corrent que per una bombeta de llanterna. El motor en demana 400. Entre l'un i l'altre no hi ha cap fil comú, només una caixa que ha fet «clac». Aquest tema explica què hi ha dins de la caixa.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa conceptual. La banda blava, **separar**, és l'apartat 2. **Protegir** és al 3, amb els símbols. **Recordar**, **excloure** i **esperar** són els tres circuits bàsics de l'apartat 4, i l'apartat 5 els aplica als motors. Les dues caselles grises són la distinció que cal fer des del primer minut:

- El **circuit de força** (o de potència) porta l'energia al motor: fil gruixut, 400 V, pocs elements.
- El **circuit de comandament** (o de maniobra) decideix: fil prim, sovint 24 V, i tota la lògica.

## 1.1 Del telègraf a l'ordinador

La paraula ve dels **relleus** de cavalls de les postes. El nord-americà **Joseph Henry** va fer servir cap al **1835** un electroimant petit per obrir i tancar el circuit d'un de més gran. El telègraf en va fer un sistema: a cada estació, un senyal gairebé esgotat movia un relè, i el relè el tornava a enviar amb una bateria nova.

Un segle després, **Claude Shannon** va demostrar en el treball de màster (escrit el 1937 i publicat el 1938) que els circuits de relès obeeixen l'àlgebra de Boole. El **1941**, l'alemany Konrad Zuse va posar en marxa la **Z3**, un ordinador programable fet amb uns 2.600 relès. I el 9 de setembre de **1947**, l'equip del Harvard Mark II, on treballava **Grace Hopper**, va trobar una arna atrapada en un relè i la va enganxar al quadern amb cinta adhesiva: «primer cas real d'un *bug* trobat». La paraula ja existia, i ella en va popularitzar l'anècdota.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_rele_D.png){height=0.55cm} 2 · Separa: el relè i el contactor ★

::: {custom-style="Clau"}
**★ En una línia:** una **bobina** (A1-A2) atreu una peça de ferro, i la peça mou uns **contactes** que són d'un altre circuit. Si els contactes porten la càrrega d'un motor, amb tres pols i un sistema per apagar l'arc, se'n diu **contactor**.
:::

## 2.1 Com funciona ★

![](img/rele.png){width=16.5cm}

En **repòs**, una molla manté l'armadura separada del nucli. El contacte **comú** (11) toca el **normalment tancat** (NC, 12). Quan la bobina rep tensió, el nucli s'imanta, venç la molla i el comú passa al **normalment obert** (NA, 14). En treure la tensió, la molla ho torna tot al seu lloc. «Normalment» vol dir sempre **sense tensió a la bobina**, i no pas «com està habitualment».

La separació física entre bobina i contactes es coneix com a **aïllament galvànic**. És la raó per la qual una persona pot tocar un polsador de 24 V que governa una màquina de 400. I hi ha una segona conseqüència, l'**amplificació**: un contactor de 9 A manté tancat el pas amb una bobina que consumeix 7 VA (Schneider, LC1D09), i pot alimentar un motor de 4 kW, que en demana uns 5.500. Són gairebé **800 vegades** més.

Les magnituds que cal mirar en un catàleg són cinc: tensió de la bobina, corrent dels contactes, tensió màxima que poden tallar, nombre i tipus de contactes, i vida útil.

## 2.2 Contínua, alterna i l'espira d'ombra

Una bobina de **contínua** fa una força constant, i el seu corrent només depèn de la resistència. El nucli pot ser massís. En **alterna**, la força s'anul·la cent vegades per segon i l'armadura vibraria. Per evitar-ho, una part del nucli porta una **espira d'ombra**: un anell de coure en curtcircuit que hi endarrereix el flux. Quan un flux passa per zero, l'altre encara estira. El nucli es fa de **xapes** aïllades per limitar els corrents paràsits. Si un contactor brunz, gairebé sempre és pols entre les cares del nucli o una espira trencada.

En alterna hi ha un detall més. Amb el nucli obert, la reactància és petita i el corrent és alt. Quan es tanca, la reactància puja i el corrent baixa. El mateix contactor de 9 A demana **70 VA** en la crida i **7 VA** per mantenir-se. Si alguna cosa impedeix que el nucli es tanqui del tot, la bobina es crema.

## 2.3 L'enemic és l'arc ★

Tancar un circuit és fàcil. Obrir-lo, no tant. Quan els contactes se separen, l'aire s'ionitza i el corrent continua passant per un **arc elèctric** de milers de graus. En **alterna**, l'arc s'apaga amb més facilitat, perquè el corrent passa per zero cada 10 ms. En **contínua** no hi passa mai. Per això un relè de placa com el SRD-05VDC admet 10 A a 250 V d'alterna, però només fins a 30 V de contínua (Songle, full de dades).

Els contactors combaten l'arc amb **doble ruptura** (dos contactes en sèrie per pol), **cambres apagaespurnes** que el trossegen i el refreden, i imants que l'allarguen. Els contactes són d'aliatges de **plata**, que condueixen bé i costen de soldar.

L'arc també explica la **vida útil**. Sense càrrega, el contactor de 9 A aguanta 15 milions de maniobres; amb el corrent d'un motor, 2 milions. Al relè de placa, el fabricant li garanteix 10 milions en buit i només **100.000** a ple corrent. A una maniobra per minut, són 69 dies. A la mateixa cadència, el contactor duraria gairebé quatre anys.

::: {custom-style="Alerta"}
**⚠ «9 A» no vol dir res sense la categoria.** La norma IEC 60947-4-1 distingeix **AC-1** (resistències), **AC-3** (motors de gàbia que s'aturen en marxa) i **AC-4** (inversions i cops curts, que tallen el corrent d'arrencada). El mateix aparell és de **25 A en AC-1** i de **9 A en AC-3**. Triar-lo pel número gran és un error clàssic.
:::

## 2.4 Una família nombrosa

![](img/escala.png){width=16.5cm}

El **relè de làmina** (*reed*) són dues làmines de ferro dins d'una ampolla de vidre: es tanquen amb una bobina o amb un imant que s'hi acosta. És el sensor de moltes portes i finestres. El relè **de placa** és el del mòdul d'Arduino. L'**endollable**, amb dos o quatre contactes commutats, fa la lògica dels quadres. El **biestable** es queda en l'última posició sense consumir, i l'impuls següent el canvia: és el **telerruptor** que encén el llum d'un passadís des de molts punts (tema 53). El **temporitzat** retarda el canvi. I hi ha relès de **mesura**, que s'activen quan una tensió, una temperatura o l'ordre de les fases surten del que toca.

El **relè d'estat sòlid** no té peces mòbils. Un LED il·lumina un fotodetector, i aquest dispara un **triac** o dos tiristors (tema 57). No es desgasta, no fa soroll i, si és de pas per zero, tampoc genera interferències. A canvi, s'escalfa: hi cau prop d'1 V i, amb 10 A, són uns 10 W que cal evacuar. I quan és «obert» deixa passar un petit corrent de fuita. Per això **no serveix per garantir que un circuit està sense tensió**.

::: {custom-style="Memoria"}
**◆ El relè també necessita protecció.** La seva bobina és una inductància. Si la mana un transistor, cal el **díode en antiparal·lel** del tema 60. Si és d'alterna, s'hi posa una xarxa RC o un varistor. El motiu és sempre el mateix: una bobina no accepta que el corrent s'aturi de cop.
:::

# ![](img/ic_escut_D.png){height=0.55cm} 3 · Protegeix: símbols, números i avaries ★

::: {custom-style="Clau"}
**★ En una línia:** els esquemes es dibuixen **sense tensió i en repòs**, cada peça té una lletra i cada born un número. I cada protecció vigila una sola cosa: el **fusible**, el curtcircuit; el **tèrmic**, la sobrecàrrega.
:::

## 3.1 L'alfabet dels quadres ★

![](img/simbols.png){width=16.5cm}

La bobina i els contactes d'un mateix aparell es dibuixen separats, cadascun on treballa, i els uneix el nom. Si la bobina es diu KM1, tots els contactes KM1 es mouen alhora, encara que siguin a l'altra punta del full. Costa el primer dia, i després no es pot llegir d'altra manera.

Els números també parlen. En un contacte auxiliar, la **segona xifra** diu el tipus: **1-2** és tancat, **3-4** és obert. La primera indica quin contacte és. Així, 13-14 és el primer, obert, i 21-22 el segon, tancat. Amb temporització, 5-6 i 7-8. El tèrmic sempre porta **95-96** (tancat) i 97-98 (obert, per a un pilot d'avís). Els pols de força van amb una sola xifra: 1/L1 i 2/T1.

Per a les lletres, l'ús tradicional és **KM** per als contactors, KA per als relès auxiliars, F per a les proteccions, S per als polsadors, H per als pilots i Q per als interruptors. La norma IEC 81346 proposa un altre codi, i en documentació nova es pot trobar un contactor com a QA.

## 3.2 Qui vigila què ★

![](img/proteccions.png){width=16.5cm}

El **relè tèrmic** són tres làmines bimetàl·liques escalfades pel corrent del motor. Es dobleguen més com més corrent hi passa i com més estona dura. Aquesta lentitud és volguda: un tèrmic de **classe 10** deixa passar una arrencada d'uns segons, però salta en minuts si el motor treballa un 50 % per sobre. També detecta la **falta d'una fase**, una de les causes més freqüents de motors cremats. Es regula al corrent nominal de la placa.

El **fusible** (tipus **aM** per a motors) o l'interruptor magnètic fan la feina contrària: ignoren l'arrencada i tallen en mil·lisegons quan hi ha milers d'amperes. Cap dels dos no substitueix l'altre. El **guardamotor** reuneix les dues proteccions en un sol aparell, i avui és la solució més habitual en motors petits.

::: {custom-style="Alerta"}
**⚠ El relè tèrmic no talla el motor.** Obre el seu contacte **95-96**, que és al circuit de comandament. La bobina perd la tensió i és el **contactor** qui talla. I no serveix contra un curtcircuit: quan la làmina es comencés a doblegar, el cable ja s'hauria fos.
:::

El tercer nivell és la **persona**. El **seccionador** permet treballar amb la màquina aturada i es pot bloquejar amb un cadenat. La **parada d'emergència**, vermella sobre fons groc, queda enclavada quan es prem. Una parada d'emergència no substitueix el seccionador, i un contactor obert tampoc: no garanteix l'absència de tensió.

# ![](img/ic_ram_D.png){height=0.55cm} 4 · Recorda, exclou, espera: els tres circuits bàsics ★

::: {custom-style="Clau"}
**★ En una línia:** un contacte **propi** en paral·lel amb el botó és **memòria**. Un contacte **de l'altre**, tancat i en sèrie, és **exclusió**. Un contacte amb **retard** és **temps**. Tota la resta són combinacions.
:::

## 4.1 Contactes que calculen

![](img/logica.png){width=16.5cm}

Dos contactes oberts en **sèrie** fan una **AND**: cal que es tanquin tots dos. En **paral·lel**, una **OR**. Un contacte **NC** fa la negació. Amb les tres operacions es pot construir qualsevol funció, i es simplifica amb Karnaugh com en el tema 62. Hi ha un avantatge didàctic enorme: la sèrie i el paral·lel ja es coneixen des de 1r d'ESO, i aquí es converteixen en lògica sense cap concepte nou.

Aquest dibuix, posat en horitzontal, és el **diagrama de contactes** (*ladder*) dels autòmats programables. No és casualitat. Els primers PLC, de finals dels anys seixanta, van adoptar el dibuix que els electricistes ja sabien llegir (tema 70).

## 4.2 La retenció: el relè que es prem a si mateix ★

Un polsador només està premut mentre hi ha un dit a sobre. Perquè la persiana continuï pujant cal que algú el substitueixi. Aquest algú és un contacte obert del mateix contactor, el 13-14, en **paral·lel** amb el polsador de marxa. L'equació ho diu tot:

$$KM=(S_2+KM)\cdot\overline{S_1}$$

La sortida $KM$ apareix als **dos costats**. L'estat depèn de com estava abans, i això és un biestable, el mateix del tema 60 fet amb ferro i coure. La **parada domina**: si es premen els dos botons alhora, el producte per $\overline{S_1}$ val zero i el motor no arrenca. Si es posés el polsador de marxa en paral·lel amb tota la sèrie de parada i retenció, dominaria la marxa, i en una màquina és inacceptable.

Per què el polsador de parada és **NC**? Perquè si un cable es talla o un born s'afluixa, el circuit s'obre i la màquina **s'atura**. Amb un NA, l'avaria quedaria amagada fins al dia que algú premés la parada i no passés res. És el principi de **seguretat positiva**: l'avaria ha de portar a l'estat segur.

La retenció té encara una virtut. Si cau la llum, s'oblida de tot, i quan torna el corrent la màquina **no arrenca sola**. El Reial decret 1215/1997, sobre equips de treball, exigeix precisament que la posada en marxa sigui una acció voluntària, també després d'una parada.

## 4.3 L'enclavament: dos que no poden ser alhora ★

Quan dues ordres són incompatibles, cada contactor posa un contacte **NC** en sèrie amb la bobina de l'altre. Si KM1 està tancat, el camí cap a KM2 està tallat, es premi el que es premi. És l'**enclavament elèctric**, i a l'apartat 5.2 evita un curtcircuit.

Als contactors s'hi afegeix un **enclavament mecànic**, un balancí que impedeix físicament que es tanquin tots dos. Per què calen els dos? Perquè protegeixen de coses diferents. L'elèctric evita que la segona bobina rebi tensió i es cremi intentant-ho. El mecànic actua si algú empeny un contactor amb la mà o si un cop el fa moure. I si un contacte de força s'ha quedat **soldat**, els auxiliars units mecànicament també ajuden: el NC no es tanca, i l'altre contactor ja no pot entrar.

## 4.4 La temporització: esperar

N'hi ha de dos tipus. Amb **retard a la connexió** (el més habitual, TON als autòmats), la bobina rep tensió i el contacte canvia al cap d'uns segons. Amb **retard a la desconnexió** (TOF), canvia de seguida i triga a tornar: és el ventilador que segueix girant uns minuts després d'apagar el forn, o el llum de l'escala. Abans es feia amb una petita cambra d'aire o un motoret. Avui és electrònic, amb un circuit que compta.

Un cinquè element, el **final de cursa**, fa de botó premut per la màquina mateixa. És el que atura la persiana quan arriba a dalt: un contacte NC en sèrie amb la bobina de pujar.

::: {custom-style="Memoria"}
**◆ El mateix contacte, tres frases.** «**Jo** em mantinc» (propi, NA, en paral·lel): retenció. «Si **tu** hi ets, jo no» (de l'altre, NC, en sèrie): enclavament. «**Després** hi aniré» (amb retard): temporització.
:::

# ![](img/ic_motor_D.png){height=0.55cm} 5 · Circuits típics de potència i control de motors ★

::: {custom-style="Clau"}
**★ En una línia:** **un** contactor per arrencar, **dos** per invertir el gir, **tres** per arrencar suaument en estrella-triangle. Es llegeix primer la força i després el comandament.
:::

## 5.1 Arrencada directa: marxa i parada ★

![](img/marxa.png){width=16.5cm}

Es llegeix de dalt a baix. A la força: fusibles, contactor, relè tèrmic i motor. Al comandament, un sol camí: tèrmic, parada, marxa amb la retenció en paral·lel i bobina. Els dos contactes que aturen van en **sèrie** al principi, i els que engeguen, en **paral·lel**. Si calen dos punts de comandament, la regla es manté: les parades noves, en sèrie; les marxes noves, en paral·lel.

És el circuit més barat i el que dona més parell. L'inconvenient és el corrent. Un motor de gàbia aturat demana de **5 a 8 vegades** el nominal (tema 49). La **ITC-BT-47** del Reglament electrotècnic per a baixa tensió limita aquesta relació a partir de 0,75 kW: 4,5 fins a 1,5 kW; **3 fins a 5 kW**; 2 fins a 15 kW, i 1,5 per sobre.

Una variant útil és la marxa **per impulsos** (*jog*): sense retenció, el motor només gira mentre algú prem. Serveix per posicionar una peça, i també quan és més segur que la màquina depengui d'un dit. Tornarà a sortir a l'aula.

## 5.2 Inversió del gir ★

![](img/inversio.png){width=16.5cm}

Per invertir un motor trifàsic n'hi ha prou amb **intercanviar dues fases**. KM1 les connecta en ordre i KM2 en creua dues. Si es tanquessin tots dos, L1 i L3 quedarien unides: un **curtcircuit entre fases** a 400 V. Per això aquí l'enclavament no és una millora, és obligat.

Per passar de pujar a baixar cal prémer abans la parada. Hi ha una versió més ràpida, amb **polsadors de doble cambra**: cada botó obre primer el circuit contrari i després tanca el seu. És còmoda, però imposa una frenada brusca, amb un corrent superior al de l'arrencada. Els contactors treballen en **AC-4** i duren molt menys. En una persiana o un muntacàrregues, cada bobina porta a més el seu final de cursa.

El relè tèrmic es posa **després** dels dos contactors, i així un de sol protegeix el motor en els dos sentits.

## 5.3 Arrencada estrella-triangle ★

![](img/estrella.png){width=16.5cm}

*(A l'esquema s'han omès els fusibles i el tèrmic per veure-hi clar el cablejat.)*

El motor ha de ser de **400/690 V**, és a dir, preparat per treballar en triangle a 400 V. KM1 i KM3 el connecten primer en **estrella**: cada bobina només rep 230 V. Al cap d'uns segons, el temporitzador obre KM3 i tanca KM2, i queda en **triangle**. L'efecte és doble:

$$I_Y=\frac{I_\Delta}{3}\;;\;\;T_Y=\frac{T_\Delta}{3}$$

El **3** surt de multiplicar dues vegades $\sqrt{3}$. La bobina rep $\sqrt{3}$ vegades menys tensió, i per tant menys corrent. I en triangle la línia porta $\sqrt{3}$ vegades el corrent de la bobina, mentre que en estrella porta el mateix. Però el parell també es divideix per tres. Va bé per a ventiladors, bombes i serres que arrenquen en buit. No serveix per a una cinta carregada o un muntacàrregues.

KM2 i KM3 han d'estar **enclavats**: junts farien un curtcircuit de les tres fases. A més, entre l'un i l'altre es deixen unes 50 mil·lèsimes de segon perquè l'arc s'apagui.

I quan s'ha de fer el canvi? He simulat un motor de 4 kW que mou un ventilador, amb el circuit equivalent del tema 49.

![](img/corbes.png){width=16.5cm}

La gràfica ensenya el que els esquemes callen. Si el temporitzador està a **2 s**, el motor només va a 870 min⁻¹ i, en passar a triangle, el corrent salta fins a **5,4 vegades** el nominal: s'ha pagat un sistema de tres contactors per gairebé no guanyar res. A **4 s** ja va a 1.310 i el salt es queda en 2,9. Esperar més no millora res, perquè en estrella el motor ja no accelera. El temps depèn de la **inèrcia** de la càrrega, i s'ajusta mirant la velocitat o l'amperímetre.

::: {custom-style="Exemple"}
**▶ Límits de la simulació.** És un model de règim permanent, amb una inèrcia triada per mi (0,45 kg·m²). El canvi real afegeix un pic elèctric molt breu que aquí no surt. Les conclusions qualitatives es mantenen; els números exactes depenen de cada màquina.
:::

## 5.4 Motors de contínua i arrencadors electrònics

En un motor de **contínua**, el gir s'inverteix canviant la polaritat de l'induït **o** la de l'excitació, però no totes dues. Amb relès, el muntatge és el pont en H del tema 48. L'arrencada clàssica intercala **resistències** en sèrie amb l'induït, que uns contactors temporitzats van curtcircuitant a mesura que el motor s'accelera i la força contraelectromotriu creix. Avui la mateixa feina la fa un convertidor electrònic amb PWM.

En els **monofàsics** amb condensador no hi ha fases per creuar: s'inverteix la connexió del bobinat auxiliar respecte al principal.

| Mètode | Corrent a la línia | Parell | Quan |
|----------------------|------------------------|------------------------|-------------------------------------|
| **Directa** | 5 a 8 $I_N$ | Tot | Motors petits |
| **Estrella-triangle** | Un terç | Un terç | Ventiladors, bombes, arrencada en buit |
| **Arrencador suau** (tiristors) | Regulable, típicament 3 a 4 $I_N$ | Baixa amb el quadrat de la tensió | Evitar cops: bombes, cintes lleugeres |
| **Variador de freqüència** | A prop d'$I_N$ | Fins al nominal o més | Si a més cal regular la velocitat |

El variador ha deixat l'estrella-triangle en segon pla. Fa la rampa, inverteix el gir sense creuar cap cable i estalvia energia en regular el cabal d'una bomba. Tot i això, sovint porta un contactor al davant, per poder desconnectar-lo.

# ![](img/ic_fabrica_D.png){height=0.55cm} 6 · Encara relès? El 2026 en xifres

::: {custom-style="Clau"}
**★ En una línia:** el relè ha perdut la **lògica**, que ara és dels autòmats, i ha guanyat la **frontera**: allà on un programa ha de tocar el món de debò, quasi sempre hi ha un contacte que fa «clac».
:::

![](img/xifres_avui.png){width=16.5cm}

**La lògica ja no hi és.** Canviar el comportament d'un armari amb cent relès volia dir recablejar-lo. En un PLC es canvia el programa. Amb més de quatre o cinc relès auxiliars, l'autòmat ja surt a compte. Però la seva sortida, de 24 V i mig amper, continua necessitant un contactor per moure un motor.

**La seguretat encara es cabla.** La parada d'emergència no es confia a un programa normal. Hi ha **relès de seguretat** amb contactes guiats, que es comproven a si mateixos, i autòmats de seguretat certificats. El **Reglament (UE) 2023/1230** de màquines substitueix la Directiva 2006/42/CE i s'aplica des del **20 de gener de 2027**, dos mesos abans de la prova.

**El cotxe elèctric en va ple.** La bateria queda aïllada de la resta del vehicle per **contactors de contínua**, oberts quan el cotxe està aparcat o després d'un xoc. El «clac» que se sent en engegar-lo són ells. Abans es tanca un relè amb una resistència, que carrega a poc a poc els condensadors de l'inversor. L'Agència Internacional de l'Energia preveu que el 2026 es venguin uns **23 milions** de cotxes elèctrics (*Global EV Outlook 2026*).

**I la xarxa canvia de gas.** En mitjana tensió, l'arc s'apagava sovint amb **SF₆**, un gas que escalfa el planeta més de 20.000 vegades més que el CO₂. Des de l'**1 de gener de 2026**, el Reglament (UE) 2024/573 prohibeix posar en servei cel·les noves amb gasos fluorats fins a **24 kV**, amb algunes excepcions. L'alternativa és el buit i l'aire sec.

**El reglament elèctric, en espera.** El REBT vigent continua sent el del 2002 (RD 842/2002). La reforma es va notificar a la Comissió Europea el 2025, i les fonts consultades la donen encara com a pendent d'aprovar. Convé comprovar-ho al BOE la setmana abans de la prova.

| Criteri | Relè o contactor | Transistor o estat sòlid |
|---------------------|----------------------------------|----------------------------------|
| **Aïllament** | Sí, per construcció | Cal un optoacoblador |
| **Quan és obert** | Obert de veritat | Té un corrent de fuita |
| **Velocitat** | De 5 a 20 ms | De nanosegons a mil·lisegons |
| **Vida** | De 100.000 a uns milions de maniobres | Sense desgast mecànic |
| **Calor tancat** | Molt poca | Cal comptar-la |
| **Millor per a** | Poques maniobres, aïllar, 230 i 400 V | Moltes maniobres, PWM, silenci |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_triangle_D.png){height=0.55cm} 7 · Exemple resolt: el ventilador del taller ★

::: {custom-style="Exemple"}
**▶ Enunciat.** El ventilador d'extracció d'un taller porta un motor trifàsic de **4 kW, 400/690 V**, rendiment del 88,6 % (IE3) i $\cos\varphi=0{,}82$. Arrencat directament, demana $7\,I_N$ i dona 2,3 vegades el parell nominal, a 1.450 min⁻¹. La xarxa és de 400 V. **a)** Quin és el corrent nominal? **b)** Es pot arrencar directament segons la ITC-BT-47? **c)** I en estrella-triangle? Té prou parell? **d)** Quin corrent passa per cada contactor? **e)** A quant es regula el tèrmic?
:::

**a) Corrent nominal.** Els 4 kW són la potència a l'eix, i cal dividir pel rendiment:

$$I_N=\frac{4.000}{\sqrt{3}\cdot 400\cdot 0{,}886\cdot 0{,}82}=7{,}95\ \text{A}$$

**b) Directa.** $I_{arr}=7\cdot 7{,}95=55{,}6$ A. Entre 1,5 i 5 kW, el límit és $3\cdot 7{,}95=23{,}8$ A. **No compleix.**

**c) Estrella-triangle.** La placa diu 400/690 V i la xarxa és de 400: es pot fer. El corrent baixa a $55{,}6/3=18{,}5$ A, que són $2{,}33\,I_N$. **Compleix.** El parell nominal i el d'arrencada en estrella són:

$$T_N=\frac{4.000}{2\pi\cdot 1.450/60}=26{,}3\ \text{N·m}\;;\;\;T_Y=\frac{2{,}3\cdot 26{,}3}{3}=20{,}2\ \text{N·m}$$

Un ventilador aturat gairebé no oposa resistència, perquè el seu parell creix amb el quadrat de la velocitat. Hi ha marge de sobres. Una cinta transportadora plena, que demana el parell nominal des de zero, **no es mouria**.

![](img/exemple.png){width=14.5cm}

**d) Contactors.** Quan el motor treballa en triangle, KM1 i KM2 són en sèrie amb les bobines, i no amb la línia: $7{,}95/\sqrt{3}=4{,}6$ A. KM3 només treballa en estrella, amb un terç: $7{,}95/3=2{,}65$ A. Un contactor de 9 A en AC-3 va sobrat en tots tres casos.

**e) Relè tèrmic.** Depèn d'on es posi. Just després de KM1 veu el corrent de la bobina, i es regula a **4,6 A**. A la línia general, a 7,95. Si es posa després de KM1 i es deixa a 7,95, el motor pot treballar indefinidament amb una sobrecàrrega del 70 % sense que salti res.

::: {custom-style="Clau"}
**★ Conclusió:** amb 4 kW, l'estrella-triangle **compleix** el reglament i la directa no. Amb els 11 kW del tema 49, no complia cap de les dues, perquè el límit baixa a 2. Es calcula el corrent, es mira el **límit** i es comprova que el **parell** arribi.
:::

**Variant per a l'ESO (4t): la taula de la memòria.** Es dona l'equació $K=(M+K)\cdot\overline{P}$ i es demana què passa si $M$ i $P$ valen 0. Surt $K=K$: l'estat **es queda com estava**. No és que l'equació no digui res: diu que el circuit recorda. Després es comprova quin botó guanya si es premen tots dos.

**Variant de batxillerat: el díode que fa mandrós el relè.** Un relè de 5 V i 70 Ω es deixa anar quan el corrent baixa al 10 % del nominal: de 71 a 7 mA. Amb un díode en antiparal·lel, la bobina es descarrega contra 0,7 V. Amb un Zener de 12 V en sèrie, contra 12,7. Dividint per 70 Ω, el corrent «vol anar» cap a −10 i −181 mA, i l'exponencial dona, en unitats de $\tau=L/R$:

$$\ln\frac{71+10}{7+10}=1{,}56\;;\;\;\ln\frac{71+181}{7+181}=0{,}29$$

Amb el Zener, el corrent s'esgota **cinc vegades més de pressa**, sigui quina sigui la inductància.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Pujar a l'escenari» → avaluació i DUA → seguretat. L'alumnat construeix la maqueta d'una plataforma elevadora i descobreix que la retenció, de vegades, no s'ha de posar.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes aplicant fonaments d'**electricitat i electrònica**, amb seguretat | Muntatge d'esquemes i circuits elèctrics o electrònics, físics o simulats |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions per a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1: construir o simular **sistemes automàtics**. **CE5**, crit. 5.2: simuladors. **CE6**, crit. 6.3: servei | *Operadors tecnològics*: components, simbologia i muntatge de circuits elementals. *Automatització*: sensors i actuadors |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.3: circuits i instal·lacions, amb els fonaments de les **màquines elèctriques rotatives** | *Sistemes elèctrics i electrònics*: interpretació d'esquemes i màquines elèctriques |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE4**, crit. 4.5: circuits combinacionals i seqüencials. **CE5**, crit. 5.1: interpretar i simular **sistemes automàtics** | Electrònica digital i automatització |

**Progressió.** A 2n d'ESO, el relè com a interruptor que prem un altre circuit. A 4t, la inversió d'un motor i la retenció. A 1r de batxillerat, el circuit de força i el càlcul del corrent. A 2n, l'equació lògica i el pas a un autòmat. **Interdisciplinarietat:** Matemàtiques (lògica, exponencial), Física (electroimant) i Educació en Valors (accessibilitat).

## 8.2 Mini situació d'aprenentatge: «Pujar a l'escenari» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 9 sessions):** el dia de la graduació, tothom puja quatre graons a recollir el diploma. I qui va en cadira de rodes? Cada equip construeix la maqueta, amb motor i comandament de relès, d'una **plataforma elevadora** per a l'escenari, i la defensa davant de la direcció del centre.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Mirar (1 s) | Mesuren l'escenari. Calculen la rampa que caldria i veuen que no hi cap. Parlen amb algú que faci servir cadira | CE1 · 1.1 |
| 2 Separar (2 s) | Obren un relè, l'escolten i mesuren bobina i contactes. Un circuit de 5 V en mana un de 3 V, i comproven que no hi ha continuïtat entre els dos | *Operadors tecnològics* |
| 3 Invertir (3 s) | Simulen i munten dos relès commutats, el motoreductor i dos finals de cursa | CE5 · 5.2 · CE2 · 2.2 |
| 4 Qui prem? (2 s) | Hi afegeixen la retenció, hi posen una mà de cartró a sota i decideixen si s'hi queda | CE4 · 4.1 · CE2 · 2.3 |
| 5 Pujar (1 s) | Prova amb pes, i presentació amb l'esquema i el pressupost | CE6 · 6.3 |

![](img/aula.png){width=16.5cm}

El muntatge de la imatge té un regal amagat. Cada relè connecta **un born del motor** al positiu o al negatiu, i el contacte commutat no pot tocar els dos alhora. Si es premen els dos botons, el motor té el mateix potencial a cada costat i es queda quiet. L'enclavament hi és **de naixement**. Val la pena que ho descobreixin ells, provant el botó «prohibit».

**El moment clau** és la fase 4. L'equip acaba d'aprendre la retenció i, naturalment, la vol posar: un toc i la plataforma puja sola. Llavors hi col·loquen la mà de cartró, premen el botó, i la plataforma l'aixafa mentre tothom busca la parada. La pregunta cau pel seu propi pes. En una plataforma de persones sense cabina tancada, la normativa de màquines demana **polsació mantinguda**: només es mou mentre algú prem. Treuen el cable que els havia costat una sessió. Aprendre una tècnica és també saber quan no s'ha de fer servir.

**Avaluació.** Rúbrica compartida amb quatre files: lectura de l'esquema (un membre triat a l'atzar explica quin contacte fa què), muntatge, decisió raonada sobre la retenció i qualitat de l'escolta a la persona usuària. Hi ha una prova d'**avaria**: el docent desconnecta un cable d'amagat i l'equip l'ha de trobar amb el polímetre, dient abans què espera mesurar.

**DUA.** El circuit es pot **representar**: una persona fa de bobina, una altra de contacte, i s'aixequen quan toca. Esquema amb un color per funció, i també en relleu. El relè **se sent i es nota amb els dits**, un avantatge real per a qui no hi veu bé. Mòduls amb connectors per a qui té dificultats motrius. **Ampliació:** el mateix comandament amb un Arduino, comparant quants cables desapareixen i què passa si el programa es penja. **Perspectiva de gènere:** Grace Hopper i l'arna obren la fase 2, i els rols de muntatge i de portaveu roten.

**Context local.** Es parteix de l'escenari o del desnivell real del centre, a Caldes de Montbui. El recull de barreres, amb mesures i fotografies, es pot fer arribar a l'Ajuntament.

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Elèctrica:** tot el projecte va a **6 V o menys**. Cap alumne no connecta el mòdul de relès a 230 V, encara que la placa digui que els aguanta: té els borns a l'aire. **Mecànica:** engranatges i cables atrapen dits; el motor es prova sense càrrega i amb la parada a mà. **Tèrmica:** un motor encallat escalfa el cable i la pila; s'hi posa un fusible rearmable. **Quadre didàctic a 400 V:** només en cicles formatius, sense tensió mentre es cabla i amb personal qualificat (RD 614/2001). **La maqueta no puja persones.** Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 9 · Conclusió ★

::: {custom-style="Clau"}
Un relè és un interruptor que prem un altre circuit. **Separa** qui mana de qui treballa. Si es prem a si mateix, **recorda**. Si talla el pas a un altre, **exclou**. Si triga, **espera**. I amb un fusible i un tèrmic, **protegeix**. Amb un contactor s'arrenca un motor, amb dos s'inverteix i amb tres s'arrenca suaument. L'autòmat li ha pres la lògica, però l'últim gest, el que obre de veritat, encara és seu.
:::

Connecta amb els temes 48 i 49 (motors), 53 (instal·lacions), 57 i 60 (díode, triac i transistor), 62 i 64 (lògica i memòria), 69 i 70 (actuadors i autòmats) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 10 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** Reglament (UE) 2023/1230, de màquines · Reglament (UE) 2024/573, de gasos fluorats, i fitxa de l'Umweltbundesamt (setembre de 2026) · REBT, RD 842/2002, ITC-BT-47 · RD 1215/1997 (equips de treball) i RD 614/2001 (risc elèctric) · IEA, *Global EV Outlook 2026*, dada recollida per Transparency Market Research.

**Fulls de dades:** contactor LC1D09 (Schneider Electric) · relè SRD-05VDC-SL-C (Songle).

**Normes tècniques:** IEC 60947-4-1 (contactors) · IEC 60617 (símbols) · IEC 81346 (designació) · IEC 60204-1 (equip elèctric de màquines) · IEC 60034-30-1 (rendiments).

**Simulació pròpia:** arrencada d'un motor de 4 kW, fitxer `sim_arrencada.py`.

**Llibres de consulta:** Fraile Mora, *Máquinas eléctricas* · Roldán Viloria, *Automatismos y cuadros eléctricos* · Kosow, *Control de máquinas eléctricas*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Material base:** Oposinet T6/Tema 59-1, contrastat amb T1/Tema 59. Dels temes ja fets s'aprofiten el díode de protecció i la comparació amb el transistor (60), el triac (57) i l'arrencada i la ITC-BT-47 (49).

# ![](img/ic_alerta_D.png){height=0.55cm} 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| L'espira d'ombra desfasa el flux 120° (T6) | Menys de **90°**; n'hi ha prou perquè la força no s'anul·li |
| La marxa es fa amb un «interruptor M» (T6) | Amb un **polsador**: si fos un interruptor, no caldria retenció i arrencaria sol en tornar la llum |
| El tèrmic actua sobre la parada, i aquesta sobre la marxa (T6) | El tèrmic obre **95-96** i deixa la bobina sense tensió |
| L'arrencada directa s'ha de fer sempre que la línia ho aguanti (T6) | A més, hi ha els límits de la **ITC-BT-47** |
| L'estrella-triangle redueix la punta a un terç (T6) | També redueix a un terç el **parell**, i no ho diu |
| El canvi a triangle es fa al 75 % de la velocitat (T6) | Al 75 % el salt encara és de més de 4 $I_N$ (simulació). Millor per sobre del **85-90 %** |
| La retenció manté els contactes «encara que s'elimini l'alimentació» (T1) | Al contrari: si cau la tensió, **s'obren**. Qui ho manté és el relè biestable |
| El triac s'obre reduint la tensió de la porta (T1) | S'obre quan el corrent **principal** passa per zero |
| El relè d'estat sòlid no genera interferències (T1) | Només si és de **pas per zero** |
| Cap menció de categories AC-3 i AC-4, numeració de borns, variador ni normativa | Apartats 2.3, 3.1, 5.4 i 6 |

## 11.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **69 Elements actuants** | Relè, contactor i estat sòlid (2) · inversió (5.2 i 8.2) |
| **65 Sistemes de control** | Comandament i força (1) · retenció com a memòria (4.2) |
| **63 i 64 Digital** | Lògica de contactes (4.1) · biestable RS amb parada dominant (4.2) |
| **66 Transductors i captadors** | Final de cursa i relè de làmina (2.4 i 4.4) |
| **70 Control programat** | Diagrama de contactes, TON i TOF (4) |
| **49 Màquines de CA** | Simulació de l'estrella-triangle (5.3) · cas de 4 kW (7) |
| **Part pràctica** | Corrent nominal, límit de la ITC-BT-47 i calibre dels contactors (7) |
