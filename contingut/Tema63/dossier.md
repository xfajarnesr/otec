# Tema 63 · Dossier de consulta

*Construcció de portes lògiques amb diverses tecnologies · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Aquí la porta s'obre **per dins**: què fa cada porta i com se simplifica és al tema 62, i com commuta un transistor, al 60.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: quatre preguntes i quatre portes.** Les preguntes es fan a qualsevol porta, també a la de casa: **s'entén** si és oberta o tancada? **Quant empeny? Quant triga? Quant gasta?** I les portes van de la més vella a la més nova: la de **ferro** (relès), el **torniquet** (díodes), els **dos porters** (TTL) i la **giratòria** (CMOS).
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_porta_D.png){height=0.55cm} 1 · Introducció: de què està feta una porta? ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *la lògica diu què fa una porta, i la tecnologia diu quant li costa fer-ho.* La taula de veritat d'una NAND és la mateixa amb relès, amb díodes o amb silici. Canvien quatre coses: si s'entén, quant empeny, quant triga i quant gasta.
:::

La porta de casa pot ser de fusta, de ferro o de vidre. Totes fan la mateixa feina, i ningú no les confondria: pesen diferent, aïllen diferent i costen diferent. Amb les portes lògiques passa igual. El tema 62 les tracta com un símbol amb una taula. Aquí es desmunten.

Una **família lògica** és un conjunt de portes fetes amb la mateixa tecnologia i pensades per connectar-se entre elles sense afegir-hi res. Dins d'una família hi ha **sèries** amb compromisos diferents, unes més ràpides i altres més estalviadores. El nom ho porta escrit: en un **SN74HC00N**, SN és el fabricant (Texas Instruments), 74 és la gamma comercial, HC la tecnologia, 00 la funció (quatre NAND de dues entrades) i N l'encapsulat.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa conceptual del tema. A baix hi ha les quatre preguntes, que són l'apartat 2. A dalt, les quatre portes: les dues primeres són a l'apartat 3, la TTL al 4 i la CMOS al 5. L'apartat 6 ensenya a combinar-les i a triar.

## 1.1 Una història de vuitanta anys

El **1941**, Konrad Zuse va fer funcionar a Berlín la Z3, un ordinador amb més de dos mil **relès**. Cada relè feia de porta, i se'l sentia. Les vàlvules eren molt més ràpides, però es fonien. Amb el transistor i el circuit integrat arriben les famílies dels anys seixanta: la **RTL**, la **DTL** i, a partir d'una patent de James Buie, la **TTL**. Texas Instruments data el 1966 el **7400**, el primer xip de la sèrie que va omplir els tallers i els ordinadors de mig món (TI, *Logic Guide*, 2025).

Mentrestant, a Fairchild, Frank Wanlass va tenir el 1963 una idea que semblava un luxe: posar **dos** transistors complementaris on n'hi havia prou amb un. Gastava gairebé zero en repòs, però era lenta. RCA la va comercialitzar el 1968 amb la sèrie 4000. Durant anys va servir per a rellotges i calculadores. Avui és a tots els processadors del món.

::: {custom-style="Memoria"}
**◆ A la Lluna, amb una sola mena de porta.** L'ordinador de guiatge de l'Apollo tenia més de **5.000 portes NOR** de tres entrades, i cap altra (Hopkins, MIT). Cada una eren tres transistors i quatre resistències: RTL pura. Com que la NOR és universal (tema 62), en van tenir prou, i fabricar i provar milers de peces iguals les feia més fiables.
:::

# ![](img/ic_diana_D.png){height=0.55cm} 2 · Les quatre preguntes ★

::: {custom-style="Clau"}
**★ En una línia:** el full de dades d'una porta respon quatre preguntes. **S'entén?** Nivells i marge de soroll. **Empeny?** Fan-out. **Triga?** Retard de propagació. **Gasta?** Potència en repòs i en canviar.
:::

## 2.1 S'entén? Nivells i marge de soroll ★

Una porta no rep zeros i uns, rep volts. El fabricant dona quatre tensions, i convé llegir-les com un contracte. La sortida **promet** un 1 de com a mínim $V_{OH}$ i un 0 de com a màxim $V_{OL}$. L'entrada **accepta** com a 1 tot el que passi de $V_{IH}$ i com a 0 tot el que no arribi a $V_{IL}$. Entremig hi ha terra de ningú, on el fabricant no garanteix res.

El contracte funciona si la sortida promet més del que l'entrada demana. El que sobra és el **marge de soroll**, la pertorbació que es pot colar al cable sense que ningú s'equivoqui:

$$NM_H=V_{OH}-V_{IH}\;;\;\;NM_L=V_{IL}-V_{OL}$$

![](img/nivells.png){width=16.5cm}

Al 7400, els dos marges són de **0,4 V** (TI, SDLS025D). Al 74HC, les entrades demanen un 70 % i un 30 % de l'alimentació, i les sortides s'enganxen als extrems. A 5 V queden uns **1,4 V** per banda, més del triple. Per això el CMOS aguanta millor el soroll d'un motor o d'un cable llarg.

A la dreta de la imatge hi ha la conseqüència més preguntada. Una sortida TTL promet 2,4 V, i una entrada 74HC en demana 3,5. **No s'entenen**, encara que tots dos xips vagin a 5 V. A la inversa, sí. La solució és a l'apartat 6.

## 2.2 Empeny? Corrents i fan-out ★

Quan una sortida mana unes quantes entrades, ha de donar o empassar el corrent de totes. El **fan-out** és el nombre màxim d'entrades de la mateixa família que pot governar. Es calcula en els dos estats i mana el més petit:

$$N=\min\left(\frac{I_{OL}}{I_{IL}}\;,\;\frac{I_{OH}}{I_{IH}}\right)$$

En el 7400, la sortida baixa pot empassar 16 mA i cada entrada n'hi aboca fins a 1,6: deu entrades. En l'estat alt, 400 µA entre 40 µA: també deu. A la 74LS, amb 8 mA i 0,4 mA, són **vint**.

En CMOS la porta del transistor està aïllada i a l'entrada hi passa, com a màxim, un microampere. Dividint, el fan-out sortiria de **milers**. És un número enganyós, perquè el límit no és el corrent, sinó el temps. Cada entrada és un petit condensador, i com més n'hi ha, més triga la sortida a carregar-los tots. A la pràctica es compta la capacitat i no pas el corrent.

El **fan-in** és una altra cosa: el nombre d'entrades que té la porta. Una NAND de quatre entrades té un fan-in de 4.

## 2.3 Triga? El retard de propagació ★

El **retard de propagació** és el temps entre el canvi a l'entrada i el canvi a la sortida, mesurat a mig camí de cada flanc. N'hi ha dos, $t_{PLH}$ quan la sortida puja i $t_{PHL}$ quan baixa, i no tenen per què ser iguals: al 7400, com a màxim 22 i 15 ns.

Un nanosegon sembla res. Però les portes s'encadenen i els retards **se sumen**. Si un senyal travessa cinc portes de 22 ns, el resultat no és fiable fins al cap de 110 ns, i el circuit no pot anar a més d'uns 9 milions d'operacions per segon. El camí més lent posa el límit a tothom. És el **camí crític**, i explica per què un sumador gran es dissenya pensant en el ròssec.

## 2.4 Gasta? Repòs i canvi ★

Hi ha dues maneres de gastar. La potència **estàtica** es perd encara que no passi res, perquè hi ha algun camí obert entre el positiu i la massa. La **dinàmica** es perd en cada canvi, en carregar i descarregar les capacitats:

$$P=V_{CC}\,I_{CC}+C\,V_{CC}^2\,f$$

La primera domina en TTL i la segona en CMOS. Una comparació domèstica: la TTL és una aixeta que degota sempre, i la CMOS, una cisterna que només gasta aigua quan es buida.

Per comparar famílies es multiplica la potència pel retard, i surt una energia: el **producte potència-retard**, el cost d'una sola decisió. Al 7400 són 10 mW per uns 9 ns de mitjana, 90 picojoules. Al 74LS, 2 mW per 9,5 ns, 19 pJ. Gairebé la mateixa velocitat per la cinquena part de l'energia: per això la LS va jubilar la TTL original.

::: {custom-style="Alerta"}
**⚠ No diguis que la tensió dels processadors ha baixat «perquè no salti l'arc elèctric entre les pistes»**, com expliquen dos temaris. Ha baixat perquè a la fórmula hi va al **quadrat**, i perquè l'aïllant de la porta és tan prim que amb més volts es perforaria.
:::

# ![](img/ic_rele_D.png){height=0.55cm} 3 · Les primeres portes: contactes, díodes i resistències ★

::: {custom-style="Clau"}
**★ En una línia:** gairebé totes comparteixen esquelet: una **resistència a dalt**, que deixa la sortida a 1, i un **camí cap a massa** a baix, que la porta a 0. En sèrie, el camí fa una NAND. En paral·lel, una NOR.
:::

![](img/primeres.png){width=16.5cm}

## 3.1 Contactes: la porta de ferro

Amb dos contactes en sèrie entre la sortida i massa, la sortida només baixa si es tanquen tots dos: és una **NAND**. Amb els contactes en paral·lel, una **NOR**. Si es posen a dalt, entre el positiu i una bombeta, surten la I i la O de tota la vida. Els contactes poden ser d'un polsador o d'un **relè** (tema 59), i en aquest cas una porta ja en pot manar una altra.

Un relè triga uns 10 ms, un milió de vegades més que un 7400, i es desgasta. Però separa del tot el comandament de la potència. Per això la lògica de contactes segueix viva a les **parades d'emergència** i en els enclavaments dels ascensors, on importa més que falli bé que no pas que vagi de pressa. La mateixa idea existeix amb aire comprimit: la vàlvula de simultaneïtat és una I i la selectora, una O (tema 61).

## 3.2 Díodes: el torniquet

Un díode deixa passar el corrent en un sol sentit. Amb els càtodes a les entrades i una resistència al positiu, n'hi ha prou que una entrada estigui a 0 perquè estiri la sortida cap avall: porta **I**. Girant els díodes i posant la resistència a massa, porta **O**.

La lògica de díodes (**DL**) té dos defectes que la fan insuficient. No sap **negar**, i sense negació no es pot construir qualsevol funció. I cada díode es queda uns 0,7 V: després de tres portes encadenades, el 0 ja no s'assembla a un 0. El senyal es degrada i ningú no el repara. Amb tot, un parell de díodes encara resol molts problemes petits. En un teclat matricial n'hi ha un per tecla, i eviten que tres tecles premudes en facin aparèixer una quarta.

## 3.3 RTL i DTL: arriba qui sap negar ★

El transistor aporta les dues coses que faltaven, **inverteix i regenera**. Rep un senyal tacat i en dona un de net. La **RTL** (resistències i transistors) posa una resistència a cada base. Amb els transistors en paral·lel, com a la imatge, fa la NOR de l'Apollo. És senzilla, però té poc marge de soroll i un fan-out petit, perquè les bases que ha de governar roben corrent a la sortida alta.

La **DTL** combina els díodes a l'entrada, que fan la I, amb un transistor a la sortida, que nega. El resultat és una **NAND**. Un díode addicional entre les dues parts apuja el llindar, i amb ell el marge de soroll. Té un problema: quan el transistor s'ha d'obrir, la càrrega acumulada a la base no té per on marxar de pressa. És el temps d'emmagatzematge del tema 60, i la fa lenta.

Totes tenen un altre punt feble, la **resistència de dalt**. Quan la sortida és a 0, hi passa corrent sense fer res útil. Si es posa gran per estalviar, la sortida triga a pujar, perquè l'ha de carregar a través seu. Velocitat o consum: amb una resistència no es poden tenir tots dos. Les dues famílies següents són dues respostes a aquest problema.

# ![](img/ic_transistor_D.png){height=0.55cm} 4 · TTL: la dels dos porters ★

::: {custom-style="Clau"}
**★ En una línia:** la TTL fa la I amb un **transistor de diversos emissors** i posa **dos transistors** a la sortida, un que empeny cap amunt i un altre que estira cap avall. La porta bàsica és la **NAND**. És ràpida i robusta, i gasta sempre.
:::

![](img/ttl.png){width=16.5cm}

## 4.1 Com funciona el 7400 per dins ★

La porta té tres parts. **T1**, amb un emissor per entrada, substitueix els díodes de la DTL. **T2** reparteix: quan condueix, el seu emissor puja i el seu col·lector baixa. **T3** i **T4** formen la sortida en **tòtem** (*totem-pole*), un damunt de l'altre com les figures d'un tòtem.

**Si alguna entrada és a 0**, el corrent que baixa per la resistència de 4 kΩ troba sortida fàcil per aquell emissor. És el corrent que ha d'empassar la porta anterior, i d'aquí surten els 1,6 mA del full de dades. La base de T2 es queda sense corrent, T2 i T4 s'obren, i T3 empeny la sortida cap amunt. No arriba a 5 V: pel camí es perden la unió base-emissor de T3 i el díode, 0,7 V cadascun. Per això un 1 TTL típic és de **3,4 V**.

**Si totes les entrades són a 1**, el corrent de T1 ja no pot sortir pels emissors i se'n va pel col·lector cap a T2. T2 satura, T4 satura i la sortida baixa a **0,2 V**. El díode assegura que T3 quedi ben obert. I hi ha un detall elegant: quan una entrada torna a 0, T1 condueix un instant i **aspira** la càrrega de la base de T2. És el remei que faltava a la DTL.

Amb el tòtem desapareix la resistència de dalt del recorregut principal, i la sortida puja i baixa amb força. Queda una feblesa. En el moment del canvi, T3 i T4 condueixen **alhora** durant uns nanosegons. La resistència de 130 Ω limita el pic, però no l'elimina. Per això, al costat de cada xip s'hi posa un **condensador de 100 nF** entre alimentació i massa, que proporciona aquest corrent sense fer tremolar els altres.

::: {custom-style="Exemple"}
**▶ Comprovat amb simulador.** He simulat el circuit de la imatge amb ngspice i un transistor genèric. La porta canvia a uns **1,5 V** i consumeix 1,1 mA amb la sortida alta i 3,1 amb la baixa. Multiplicat per les quatre portes del xip, són 4,4 i 12,4 mA. El full de dades del SN7400 diu 4 i 12. En el canvi hi ha un pic de 18 mA.
:::

## 4.2 Les sèries: buscar velocitat sense cremar-se

La TTL original satura els transistors, i un transistor saturat triga a obrir-se. El remei és un **díode Schottky** entre base i col·lector, que desvia el corrent sobrant i no deixa que se saturin del tot. N'hi ha prou amb això per explicar tota la família:

| Sèrie | Any | Què canvia | Retard màx. | Per porta |
|------------|--------|--------------------------------------|------------|----------|
| **7400** | 1966 | L'original | 22 ns | 10 mW |
| **74S** | 1969 | Schottky: no satura | 5 ns | 19 mW |
| **74LS** | 1971 | Schottky i resistències més grans | 15 ns | 2 mW |
| **74F, 74ALS, 74AS** | 1978-1982 | Les mateixes idees, més refinades | uns 4-11 ns | variable |

*(TI, SDLS025D i Logic Guide, 2025. Potència mitjana entre els dos estats, a 5 V.)*

La **74LS** va ser l'equilibri que va guanyar, i és la que surt als llibres de text i als calaixos dels instituts. Hi ha també una gamma **54**, idèntica en la funció, que treballa de −55 a 125 °C per a usos militars.

Totes demanen una alimentació estricta: **5 V, amb un 5 % de tolerància** a la gamma 74. Una pila de 9 V les destrueix, i amb una de 4,5 ja són fora d'especificació.

::: {custom-style="Alerta"}
**⚠ L'entrada TTL a l'aire.** Es comporta com un 1, perquè per un emissor desconnectat no surt corrent. Que «funcioni» no vol dir que sigui correcte: queda a uns 1,5 V, just al llindar, i qualsevol soroll la pot fer canviar. Les entrades sobrants es connecten sempre.
:::

# ![](img/ic_giratoria_D.png){height=0.55cm} 5 · CMOS: la porta giratòria ★

::: {custom-style="Clau"}
**★ En una línia:** dues xarxes de transistors complementaris. La de dalt, de canal **P**, connecta la sortida al positiu; la de baix, de canal **N**, a massa. **Quan una és tancada, l'altra és oberta**, i en repòs no hi passa corrent.
:::

Els hotels posen portes giratòries per una raó tèrmica: s'hi pot passar sempre, però mai no queda un camí directe entre el carrer i el vestíbul, i la calor no s'escapa. El CMOS fa el mateix amb els electrons.

![](img/cmos.png){width=16.5cm}

## 5.1 Inversor, NAND i NOR ★

El MOSFET de canal **N** es tanca quan la porta és **alta**. El de canal **P**, quan és **baixa** (temes 57 i 60). A la imatge, la rodoneta marca el P, i es pot llegir com un «no». Als dos els cal superar una **tensió de llindar**, d'uns 0,7 V en els xips clàssics: no n'hi ha prou que la porta sigui una mica positiva.

En l'**inversor**, les dues portes van juntes. Amb l'entrada a 0 condueix el P i la sortida és exactament a l'alimentació. Amb un 1, condueix el N i la sortida és exactament a massa. No es perd cap 0,7 V pel camí.

La **NAND** posa els dos N en sèrie i els dos P en paral·lel. La sortida només baixa si condueixen tots dos N, és a dir, si les dues entrades són 1. La **NOR** és la figura capgirada: N en paral·lel i P en sèrie. Totes dues fan servir **quatre transistors**. Una I en necessita sis, perquè és una NAND seguida d'un inversor.

I per què la indústria prefereix la NAND? En silici, els electrons es mouen entre dues i tres vegades més bé que els forats. Els transistors P són, doncs, els lents, i posar-los en sèrie, com fa la NOR, encara els frena més. La NAND posa en sèrie els bons.

::: {custom-style="Memoria"}
**◆ La regla de les dues xarxes.** A baix: sèrie vol dir I, paral·lel vol dir O. A dalt, tot al revés. I el resultat sempre surt **negat**. Amb aquestes tres frases es dibuixa qualsevol porta CMOS sense memoritzar-ne cap.
:::

## 5.2 Per què gasta tan poc, i quan deixa de fer-ho ★

![](img/corbes.png){width=16.5cm}

Són dues simulacions fetes amb ngspice. La línia gruixuda és la tensió de sortida, i la zona taronja, el corrent que surt de la font. A la **TTL** hi ha corrent a tot arreu. A la **CMOS** només n'hi ha una muntanya al mig, i als dos extrems és zero. També es veu que el canvi és a la meitat justa, 2,5 V, i que la sortida toca els 5 i els 0.

Quan el senyal està quiet, doncs, no gasta res més que unes fuites minúscules. Quan canvia, gasta $C\,V^2$ a cada cicle, més el pic del mig. Com més de pressa canvia, més consumeix:

![](img/families.png){width=16.5cm}

La recta del 74HC surt de la capacitat interna de cada porta, 20 pF, a 5 V i sense comptar la càrrega (TI, SCLS181H). A 1 kHz consumeix mig microwatt, vint mil vegades menys que un 7400. Però el creuament existeix: a uns **4 MHz** iguala la 74LS i a uns **20 MHz**, el 7400. La frase «el CMOS no gasta» només és certa si no es mou.

En un processador amb milers de milions de portes, la fórmula mana. Per això treballa amb menys d'1 V, abaixa la freqüència quan no té feina i apaga blocs sencers. A 5 V, la mateixa activitat es multiplicaria per més de **vint-i-cinc**.

## 5.3 Les sèries CMOS i les seves manies ★

La **4000** admet de 3 a 18 V. És la més tolerant i la més lenta, fins a 250 ns a 5 V, i dona menys d'1 mA. La **74HC**, dels anys vuitanta, va igualar la velocitat de la LS amb la mateixa numeració i les mateixes potes, de 2 a 6 V. La **74HCT** és una HC amb els llindars d'entrada de la TTL. I la **74LVC** treballa d'1,65 a 5,5 V amb retards de pocs nanosegons, i es ven també amb una sola porta per xip.

Té tres manies que a l'aula surten de seguida:

**L'entrada a l'aire.** La porta és un condensador minúscul aïllat. Sense connectar, agafa qualsevol tensió: la de la mà que s'hi acosta, la dels 50 Hz de la paret. El xip canvia sol, o es queda al mig de la muntanya taronja, consumint i escalfant-se. Les entrades sobrants **s'han de connectar** a l'alimentació, a massa o a una resistència de 10 kΩ.

**L'electricitat estàtica.** L'aïllant és tan prim que una descàrrega que ni es nota el pot perforar. Els xips porten díodes de protecció, però es manipulen pels extrems i es guarden en espuma conductora.

**El *latch-up*.** Si una entrada supera l'alimentació, es pot activar un tiristor paràsit que curtcircuita el xip. Primer s'alimenta, i després s'hi apliquen senyals.

# ![](img/ic_nodes_D.png){height=0.55cm} 6 · Combinar i triar ★

::: {custom-style="Clau"}
**★ En una línia:** per connectar dues portes, dues comprovacions: que el que l'una **promet** arribi al que l'altra **demana**, i que tingui prou **corrent**. Per triar, la pregunta que mana és on ha de treballar.
:::

## 6.1 Parlar entre famílies

**CMOS que mana TTL.** Les tensions van sobrades. Cal mirar el corrent: un 74HC empassa 4 mA, prou per a **deu** entrades LS o **dues** del 7400 original. Un 4011, amb mig miliampere garantit, pot amb una LS i prou.

**TTL que mana CMOS.** Falla la tensió, 2,4 contra 3,5 V. Hi ha dues solucions. Una **resistència de *pull-up*** d'uns quants kΩ entre la sortida i els 5 V, que acaba d'apujar el nivell quan T3 ja no pot més. O un **74HCT**, que accepta com a 1 qualsevol cosa per sobre de 2 V. La segona és més neta i més ràpida.

**Tensions diferents.** És el cas d'avui: un Arduino UNO a 5 V i una placa ESP32 a 3,3. De 3,3 a 5 cal un HCT. De 5 a 3,3 cal **abaixar**, amb un divisor de dues resistències o un xip adaptador, perquè una entrada que no toleri els 5 V es pot fer malbé.

## 6.2 Tres sortides per a tres situacions ★

![](img/sortides.png){width=16.5cm}

Dues sortides normals **no es poden unir**. Si l'una empeny i l'altra estira, hi ha un curtcircuit entre T3 i T4. La sortida de **col·lector obert** (en MOS, *drenador obert*) elimina el transistor de dalt i deixa que una resistència externa posi l'1. Llavors sí que se'n poden ajuntar tantes com calgui: amb una que estiri, la línia baixa. És la **I cablejada**, una porta feta amb un cable. Així funciona el bus **I²C**, que connecta pantalles i sensors a un Arduino amb només dos fils, un de dades i un de rellotge.

La sortida de **tres estats** pot valer 0, 1 o **alta impedància** (Z): es desconnecta, com si no hi fos. Una entrada d'habilitació diu qui parla. És la que permet que la memòria i els perifèrics comparteixin els mateixos fils en un **bus** (tema 9).

També hi ha entrades especials, les de **disparador de Schmitt**, amb dos llindars, per a senyals lents o bruts. El 74HC14 en té sis (tema 60).

## 6.3 I altres maneres de fer una porta

| Família | La idea | Virtut | Defecte |
|-------------|------------------------------|--------------------|---------------------|
| **ECL** | Bipolars que mai no se saturen | Retards d'1 ns o menys | Escalfa molt; marge petit |
| **BiCMOS** | Entrada CMOS, sortida bipolar | Molt corrent i ràpida | Cara de fabricar |
| **NMOS** | Només canal N | Pocs transistors | Gasta amb la sortida a 0 |
| **HTL** | DTL amb un Zener, a 15 V | Immune al soroll | Lenta, desapareguda |

L'**ECL** va moure els superordinadors dels setanta i vuitanta, refrigerats amb líquid. L'**NMOS**, els primers microprocessadors domèstics. Totes dues van perdre contra el CMOS per la mateixa raó: quan s'ajunten cent mil portes, qui gasta en repòs es fon.

## 6.4 Quantes n'hi caben: les escales d'integració

![](img/escala.png){width=16.5cm}

Els límits varien segons l'autor; aquests són els de Floyd. L'important és el salt. Amb SSI es compren **portes**. Amb MSI, **blocs**, com un sumador o un comptador. Amb LSI i VLSI, **sistemes**. I la potència per porta decideix fins on es pot pujar: un milió de portes TTL de 10 mW serien **10 kW** en un xip. Amb bipolars, la ULSI és impossible.

## 6.5 Llavors, quina trio?

Per a l'**aula** i per a un prototip, **74HC** a 5 V: barata, tolerant i sense les limitacions de corrent d'entrada de la TTL. Amb **piles** de 9 V, la **4000**. Per reparar un equip antic, la sèrie que ja hi havia, o una **HCT**. Per unir plaques de 3,3 V, la **74LVC**. Si s'ha de tallar un motor en una **emergència**, contactes de seguretat. I si calen més de deu o dotze xips, cap: un microcontrolador o una FPGA (temes 62 i 70).

# ![](img/ic_xip_D.png){height=0.55cm} 7 · Les portes avui

::: {custom-style="Clau"}
**★ En una línia:** la NAND CMOS del 1968 i la d'un mòbil tenen el mateix esquema de quatre transistors. El que ha canviat és la forma del transistor i quantes en caben en un mil·límetre.
:::

![](img/xifres_avui.png){width=16.5cm}

**Una porta que envolta el canal.** Els transistors plans perdien corrent quan es feien massa petits. Primer es van aixecar com una aleta (FinFET), i ara són làmines envoltades per la porta pels quatre costats (**GAA**). TSMC va començar la producció en volum del seu primer node amb aquesta estructura, l'N2, a finals del **2025**. TechInsights n'estima la densitat en **313 milions de transistors per mil·límetre quadrat**. A quatre per porta, són uns 78 milions de NAND on el 7400 en tenia quatre en tot el xip. I el nom «2 nm» és comercial: cap peça del transistor no fa aquesta mida.

**Un mercat que creix.** L'organització WSTS preveu que les vendes de circuits lògics s'acostin als **700.000 milions de dòlars** el 2027, un 49 % més que el 2026 (previsió de l'1 de desembre de 2026). Hi compta sobretot processadors i acceleradors d'intel·ligència artificial, no pas portes soltes.

**I el 7400?** Texas Instruments encara el té al catàleg gairebé seixanta anys després, i la mateixa empresa va publicar el setembre de 2026 el full de dades d'una doble NAND nova per a automòbils, la SN74LVC2G00-Q1. En una placa plena de xips intel·ligents sempre falta una porta per ajuntar dos senyals.

**La cara ambiental.** Fabricar xips demana aigua ultrapura, molta energia i gasos d'efecte hivernacle potents. Un aparell que es repara canviant un xip de pocs cèntims n'estalvia tot un altre. És un bon argument per ensenyar a mirar dins (tema 4).

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple resolt: el marcador del pavelló ★

::: {custom-style="Exemple"}
**▶ Enunciat.** El marcador d'un pavelló, dels anys vuitanta, fa servir portes **7400**. Se n'ha espatllat una, i al calaix només hi ha **74HC00**. **a)** Quantes entrades pot manar cada 7400? **b)** Podem posar el 74HC al seu lloc? **c)** Si no, com ho arreglem? **d)** Un senyal travessa cinc portes: a quina freqüència pot anar? **e)** Si en fem una versió portàtil amb una bateria de 2.000 mAh a 5 V, quant dura amb cada tecnologia?
:::

**a) Fan-out.** En estat baix, $16/1{,}6=10$. En estat alt, $0{,}4/0{,}04=10$. **Deu entrades** en tots dos casos.

**b) El recanvi.** S'han de mirar els dos costats. **A l'entrada** del 74HC hi arriba un 7400 que promet 2,4 V, i el 74HC en demana $0{,}7\cdot 5=3{,}5$. El marge és negatiu, −1,1 V: **no és segur**. **A la sortida**, el 74HC promet de sobres els 2 V, però només empassa 4 mA: $4/1{,}6=2{,}5$, és a dir, **dues** entrades. Al taller potser funcionaria, perquè un 7400 típic dona 3,4 V. És la pitjor mena d'avaria, la que surt un dia de calor.

**c) L'arranjament.** El més net és comprar un **74HCT00**, que accepta 2 V, si no ha de manar més de dues entrades. Si s'ha d'aprofitar el HC, una resistència de *pull-up* a l'entrada. El mínim el posa el corrent que pot empassar el 7400, i triem un valor molt més gran:

$$R_{min}=\frac{5-0{,}4}{0{,}016}=288\ \Omega\;;\;\;\text{triem } 2{,}2\ \text{kΩ}$$

Amb uns 150 pF de cables i entrades, la resistència ha de portar el nivell de 2,4 a 3,5 V:

$$t=RC\,\ln\frac{5-2{,}4}{5-3{,}5}=0{,}33\cdot 0{,}55=0{,}18\ \mu\text{s}$$

És vuit vegades el retard d'una porta. Per a un marcador, tant és. Per a un ordinador, no.

**d) Velocitat.** Cinc portes de 22 ns fan 110 ns: uns **9 MHz**. Amb la sèrie 4000 serien 1,25 µs, i 0,8 MHz. Un marcador canvia un cop per segon. **La velocitat, aquí, no decideix res.**

**e) Autonomia.** El corrent mitjà d'un xip 7400 és $(4+12)/2=8$ mA, i el del 74LS00, 1,6. El 74HC00, en repòs, 20 µA com a màxim, i si les quatre portes canvien a 1 kHz amb 50 pF de càrrega s'hi afegeix:

$$I=4\,(C_{pd}+C_L)\,V f=4\cdot 70\cdot 10^{-12}\cdot 5\cdot 10^{3}=1{,}4\ \mu\text{A}$$

![](img/exemple.png){width=16.5cm}

Dividint, 250 hores, 1.250 hores i més de 93.000. El 74HC duraria més de deu anys: la bateria es moriria abans de vella. A la realitat, el que gastarà seran els LED dels números.

::: {custom-style="Clau"}
**★ Conclusió:** la taula de veritat del 7400 i la del 74HC00 són idèntiques, i les potes també. Tot i així **no són intercanviables** sense comprovar nivells i corrents. I si l'aparell va amb bateria, la família decideix si dura deu dies o deu anys.
:::

**Variant per a l'ESO (4t): una NAND amb dos BC547.** Dos transistors en sèrie, 1 kΩ a dalt, 10 kΩ a cada base i 5 V. Amb les dues entrades a 1, la sortida baixa a 0,07 V a la simulació i la font dona 4,9 mA, uns 25 mW. Amb qualsevol entrada a 0, puja a 5 V. L'alumnat omple la taula amb el multímetre, i després hi posa volts en comptes de zeros i uns. La pregunta que val la pena: un 74HC00 fa el mateix en repòs amb menys de 0,1 mW. On ha anat la resta?

**Variant de batxillerat: dissenyar una porta que no surt al catàleg.** Es vol $S=\overline{A\cdot B+C}$. Amb portes soltes farien falta una I (6 transistors) i una NOR (4): deu. Pensant directament en les dues xarxes, sis:

![](img/recepta.png){width=16.5cm}

És la porta **AOI**, que els programes de disseny fan servir contínuament. Els alumnes veuen que De Morgan no és un truc de paper: la xarxa de dalt és, literalment, la **negació** de la de baix.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Portes obertes» → avaluació i DUA → seguretat. L'alumnat de 4t construeix portes lògiques gegants perquè les toquin els nens i nenes de primària, i descobreix que una de les seves portes està encantada.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes aplicant fonaments d'**electricitat i electrònica**, amb seguretat | Muntatge de circuits, físics o simulats: les portes, amb interruptors en sèrie i en paral·lel |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE5**, crit. 5.2: simuladors | *Operadors tecnològics*: components electrònics, simbologia i **circuits digitals senzills** |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.3: experimentar, mesurar i resoldre problemes de circuits electrònics | *Sistemes elèctrics i electrònics*: el transistor i la resistència de *pull-up* |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE4**, crit. 4.5: circuits **combinacionals** i seqüencials, físics o simulats | Electrònica digital combinacional: nivells, famílies i portes CMOS |

**Progressió.** A 2n d'ESO, dos interruptors en sèrie. A 4t, la NAND amb transistors i el 74HC00. A 2n de batxillerat, nivells, fan-out i disseny amb les dues xarxes. **Interdisciplinarietat:** Matemàtiques (lògica i De Morgan, escales logarítmiques, potències de deu), Física (càrrega del condensador, electrostàtica) i Llengua (escriure un cartell que entengui algú d'onze anys).

## 9.2 Mini situació d'aprenentatge: «Portes obertes» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** a la jornada de portes obertes vindran famílies amb nens i nenes de 6è de primària. Cada equip construeix una **porta lògica gegant**, amb polsadors grossos i un llum, feta amb una **tecnologia diferent**. Totes han de fer el mateix, i qui la visita ha d'endevinar què.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Trucar (1 s) | Entrevisten una mestra i un grup de 6è: què entenen per «porta»? Què els agrada tocar? | CE1 · 1.1 |
| 2 Obrir (2 s) | Munten i mesuren una NAND amb polsadors, amb dos relès, amb dos BC547 i amb un 74HC00. Taula en volts i en mil·liamperes | *Operadors tecnològics* · CE5 · 5.2 |
| 3 Construir (2 s) | Cada equip fa la gegant d'una tecnologia, amb la part interna **a la vista** | CE2 · 2.2 |
| 4 Caçar (2 s) | Resolen la «porta fantasma», proven amb usuaris i escriuen la fitxa | CE2 · 2.3 |
| 5 Convidar (1 s) | Fan de guies. Els visitants omplen la taula de veritat amb gomets | CE1 · 1.1 |

**El moment clau** és a la fase 4. A l'equip del 74HC00 el llum se li encén sol quan algú s'acosta, sense tocar res. Repassen el muntatge i no hi troben cap error. Aviat hi ha rotllana, i algú diu que la porta està **encantada**. La causa és un cable que no van connectar: l'entrada CMOS és a l'aire, i la mà hi fa arribar els 50 Hz de la instal·lació. L'equip dels transistors prova el mateix i no li passa. Aquí hi ha la diferència entre les dues tecnologies, l'una demana corrent i l'altra gairebé no res, i ho han descobert sols. Després decideixen: ho arreglen amb una resistència de 10 kΩ, o en fan l'estrella de l'exposició? N'hi ha que fan totes dues coses, amb un interruptor que connecta el fantasma.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: **mesures** i comparació de les quatre tecnologies, qualitat i seguretat del muntatge, **explicació** a algú de primària i treball d'equip. L'evidència més valuosa és la fitxa del visitant: si el nen omple bé la taula de veritat sense ajuda, l'explicació era bona. Una pregunta final individual: «per què no pots canviar un 7400 per un 74HC sense mirar res més?».

**DUA.** La porta es pot **tocar**, **veure** (llum) i **sentir** (el relè fa clic, i s'hi pot afegir un brunzidor). La versió humana ajuda molt: dues persones són els transistors en sèrie i una pilota ha d'arribar a terra. Hi ha plantilles d'esquema, connectors ràpids en comptes de soldadura i rols rotatius. Els cartells porten pictogrames i lletra gran, i es fan en les llengües de les famílies. **Ampliació:** construir la porta AOI amb sis MOSFET, o una O exclusiva només amb NAND. **Perspectiva de gènere:** que la guia de cada estació roti, i que nenes i nens de 6è vegin noies explicant electrònica.

**Context local.** La jornada de portes obertes de l'institut de Caldes de Montbui és un encàrrec real, amb data i públic. Les portes gegants es poden deixar després en préstec a les escoles del poble.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Elèctrica:** 5 V d'un port USB o d'una font limitada en corrent, mai 230 V. Els relès de la mostra només commuten 5 V. **Xips:** es manipulen pels extrems i sense tensió; un 74HC posat al revés crema els dits. **Muntatge:** cap sortida directa a una altra ni a massa, i un condensador de 100 nF per xip. **Soldadura:** ulleres, suport i ventilació, amb estany sense plom. **Visitants:** cantons arrodonits, res que es pugui empassar i cables fora de l'abast. **Tacte:** la porta fantasma es fa **acostant** la mà a un cable aïllat, mai a la instal·lació. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
La lògica d'una porta és eterna i la tecnologia que la fa canvia. Els **relès** aïllen, els **díodes** decideixen però no neguen, la **TTL** empeny i estira a canvi de gastar sempre, i el **CMOS** només gasta quan canvia. Quatre preguntes serveixen per a totes: s'entén, empeny, triga, gasta. I a l'aula n'hi ha prou amb obrir una porta perquè un nen d'onze anys entengui que un ordinador, per dins, són interruptors que es posen d'acord.
:::

Connecta amb els temes 62 (funcions i simplificació), 57 i 60 (transistors), 59 (relès), 61 (lògica pneumàtica), 64 (circuits seqüencials), 9 (ordinador i busos), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Fulls de dades (Texas Instruments):** SN7400, SN74LS00 i SN74S00 (SDLS025D, 2017) · SN74HC00 (SCLS181H, 2021) · SN74HCT00 (SCLS062F, 2022) · CD4011B · SN74LVC2G00-Q1 (setembre de 2026) · *Logic Guide* (SDYU001AC, novembre de 2025). CD4011BMS (Renesas), per al retard i el corrent a 5 V.

**Dades (consultades el desembre del 2026):** WSTS, previsió de tardor de l'1 de desembre de 2026 · TSMC, inici de producció de l'N2 el quart trimestre de 2025, recollit per *Tom's Hardware* · TechInsights, densitat estimada de l'N2, recollida per *Tom's Hardware* · A. Hopkins, article sobre l'electrònica de l'Apollo (MIT).

**Simulacions pròpies:** NAND TTL, inversor CMOS i NAND amb BC547, amb ngspice 42 i models genèrics.

**Llibres de consulta:** Floyd, *Fundamentos de sistemas digitales* · Tocci, *Sistemas digitales* · Horowitz i Hill, *The Art of Electronics* · Mandado, *Sistemas electrónicos digitales*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Material base:** Oposinet T1/Tema 63, contrastat amb T2 i T3. Dels temes ja fets s'aprofiten els nivells lògics i la NAND universal (62) i la commutació del transistor (60).

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| La tensió baixa perquè no salti l'arc entre pistes (T1 i T3) | Perquè $P=CV^2f$ i perquè l'aïllant és molt prim |
| El MOSFET N condueix si $U_{GS}>0$ (T1) | Ha de superar la **tensió de llindar** |
| A la NOR CMOS, n'hi ha prou amb un transistor **de dalt** (T1) | De **baix**, els N, que són en paral·lel |
| Immunitat al soroll CMOS de 0,55·VCC (T1) | Al voltant de **0,3·VCC** |
| La sèrie 4000 dona 95 mA (T1) | Uns **0,5 mA** garantits a 5 V |
| El 7414 commuta amb un nivell i el 7404 amb dos (T1) | Al revés: el **7414** és el Schmitt |
| En col·lector obert, un sol 1 imposa l'1 (T1) | Un sol **0** imposa el 0 |
| Es poden deixar entrades TTL a l'aire (T1) | Es llegeixen com a 1, però sense marge: es connecten |
| SSI és *Short Scale* (T1 i T3) | ***Small*-Scale Integration** |
| RTL i DCTL són el mateix (T2) | La DCTL **no** té resistències de base |
| L'NMOS és el procés més complex (T2) | Ho és el **CMOS**, que fa els dos tipus |
| El CMOS és lent i serveix per a aparells portàtils (T2) | Avui és la tecnologia de tots els processadors |
| Porta Josephson de 30 W (T2) | **Microwatts** |
| Cap avís sobre 3,3 V, HCT, LVC ni condensadors de desacoblament | Apartats 4.1, 5.3 i 6.1 |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **64 Circuits seqüencials** | Famílies i retards (2.3 i 5) · NAND i NOR CMOS per fer un biestable (5.1) |
| **65 a 69 Control** | Nivells i adaptació de 5 a 3,3 V (2.1 i 6.1) · entrada Schmitt (6.2) |
| **9 Sistemes informàtics** | Busos i tres estats (6.2) · escales d'integració (6.4) |
| **62 Portes lògiques** | Dues xarxes i AOI (5.1 i 8) |
| **59 Commutació amb relès** | La lògica de contactes i per què encara es fa servir (3.1) |
| **Part pràctica** | Fan-out, *pull-up* i consum (8) · taula en volts d'una NAND amb BC547 (8) |
