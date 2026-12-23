# Tema 60 · Dossier de consulta

*Circuits de commutació mitjançant transistors. Aplicacions característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Aquí el transistor fa d'**interruptor**: com funciona per dins és al tema 57, com amplifica, al 58, i els relès, al 59.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «obre i tanca, recorda, espera, parpelleja i decideix».** Pensa en els llums d'una bicicleta. El transistor **obre i tanca** el pas del corrent. El botó **recorda** si estava encès. El llum de fre **espera** uns segons abans d'apagar-se. El del darrere **parpelleja**. I el far **decideix** si ja és prou fosc. Si et perds, torna a la bici.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bici_D.png){height=0.55cm} 1 · Introducció: els llums d'una bicicleta ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un transistor en commutació només té dos estats bons, obert i tancat, i tot l'art consisteix a no quedar-se al mig.* Amb un de sol es governa un motor. Amb dos que es vigilen l'un a l'altre surten circuits que recorden, esperen, parpellegen i decideixen.
:::

Fixem-nos en una bicicleta elèctrica de nit. Es prem un botó i el llum queda encès encara que se'n tregui el dit. El del darrere fa pampallugues sol. En frenar s'il·lumina més, i triga un moment a tornar enrere. El far s'encén quan es fa fosc, sense dubtar. I a l'eix, un motor de centenars de watts obeeix un senyal de pocs mil·liamperes. Són cinc comportaments diferents i una única peça repetida.

**Commutar** és passar d'un estat a un altre de manera ràpida i neta. Un circuit de commutació treballa amb dos nivells, i no amb tots els valors intermedis d'un circuit analògic (tema 58). L'interruptor ideal té resistència infinita quan és obert, zero quan és tancat, i canvia a l'instant. El transistor no compleix cap de les tres condicions exactament, però s'hi acosta molt, i hi afegeix tres avantatges que un interruptor mecànic no té: **no es desgasta**, el mou un **senyal elèctric** petit i pot canviar **milions de vegades per segon**.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa conceptual. La banda blava de baix és l'apartat 2, i aguanta tots els altres. Les caselles taronja, verda i lila són la família dels **multivibradors** (apartat 3), i la vermella és el **disparador de Schmitt** (apartat 4). Els usos en potència i en digital són a l'apartat 5.

## 1.1 Una història que comença amb vàlvules

Aquests circuits són més vells que el transistor. El **1918**, els britànics William Eccles i Frank Jordan van registrar un circuit amb dues vàlvules de buit que podia quedar-se en dos estats: el primer **biestable**. Gairebé alhora, durant la Primera Guerra Mundial, els francesos Henri Abraham i Eugène Bloch en van fer un que oscil·lava tot sol. El van anomenar **multivibrador**, perquè la seva ona quadrada contenia una munió d'harmònics i anava molt bé per calibrar freqüències. El tercer personatge arriba a través de la biologia. Otto **Schmitt** estudiava els nervis del calamar, que disparen un impuls només quan l'estímul supera un llindar, i el 1934 va imaginar un circuit que fes el mateix. El va publicar el 1938.

El **1945**, l'ordinador ENIAC comptava amb biestables de vàlvules: en tenia unes 18.000 en total, i s'espatllaven sovint. El van programar sis dones, entre elles Betty Snyder i Jean Jennings, connectant cables i commutadors a mà. Durant dècades ningú no en va dir els noms. El transistor, del **1947**, va oferir la mateixa funció sense filament ni escalfament, i va convertir una sala plena de vàlvules en un tros de silici.

::: {custom-style="Memoria"}
**◆ La diferència amb el tema 58 en una frase.** Amb realimentació **negativa** el transistor es queda al mig i amplifica. Amb realimentació **positiva** fuig del mig: qualsevol empenta el porta fins a un extrem. Tots els circuits dels apartats 3 i 4 viuen d'aquesta fugida.
:::

# ![](img/ic_interruptor_D.png){height=0.55cm} 2 · Obre i tanca: el transistor com a interruptor ★

::: {custom-style="Clau"}
**★ En una línia:** en **tall** no passa corrent; en **saturació** hi passa tot el que la càrrega demana, amb una caiguda d'uns 0,2 V. En tots dos casos el transistor gairebé no s'escalfa. A mig camí, crema.
:::

## 2.1 Els dos estats i el camí que els uneix ★

En el muntatge d'**emissor comú**, la càrrega es posa entre l'alimentació i el col·lector, i l'emissor va a massa. La malla de sortida dona sempre la mateixa equació, la **recta de càrrega**:

$$V_{CC}=I_C\,R_C+V_{CE}$$

![](img/recta.png){width=16.5cm}

En **tall**, la base no arriba als 0,6 V i les dues unions queden sense polaritzar en directa. Només circula un corrent de fuita de nanoamperes, i tota l'alimentació cau al transistor: $V_{CE}=V_{CC}$. En **saturació**, les **dues** unions estan en directa. El transistor ja no pot baixar més la tensió, que es queda en unes dècimes de volt, i el corrent el fixa la càrrega i no pas la base:

$$I_{C(sat)}=\frac{V_{CC}-V_{CE(sat)}}{R_C}\approx\frac{V_{CC}}{R_C}$$

Entre els dos extrems hi ha la zona **activa**, on $I_C=\beta I_B$. És la bona per amplificar i la dolenta per commutar. La potència que es converteix en calor és $P=V_{CE}\,I_C$. Als extrems un dels dos factors és gairebé zero. Al centre de la recta, la tensió i el corrent valen la meitat del màxim, i la calor també arriba al seu màxim:

$$P_{max}=\frac{V_{CC}}{2}\cdot\frac{I_{C(sat)}}{2}=\frac{V_{CC}^2}{4R_C}$$

Amb una càrrega de 12 V i 2 A, són **6 W**. Per a un transistor sense dissipador és una condemna. És una paràbola de segon grau amb el vèrtex al mig, i un exercici d'optimització preciós per a 4t o 1r de batxillerat.

::: {custom-style="Alerta"}
**⚠ «Saturació» vol dir coses contràries en un bipolar i en un MOSFET.** El bipolar tancat treballa en **saturació**. El MOSFET tancat treballa en zona **òhmica** (o lineal), i la seva zona de saturació és la d'amplificar. És una pregunta de tribunal perfecta, i més d'un temari s'hi equivoca.
:::

## 2.2 Calcular la resistència de base ★

El disseny es fa **de la càrrega cap enrere**, en tres passos. Primer, el corrent que demana la càrrega. Segon, el corrent de base mínim, $I_C/\beta_{min}$, amb el valor **més baix** del full de dades. Tercer, un marge generós, perquè el guany baixa amb el fred i quan el transistor es va acostant a la saturació. La pràctica habitual és **sobreexcitar** la base i donar-li un desè del corrent de col·lector:

$$I_B\approx\frac{I_C}{10}\;;\;\;R_B=\frac{V_{in}-V_{BE}}{I_B}$$

La relació $I_C/I_B$ que s'imposa es coneix com a **β forçada**. Els fabricants garanteixen la tensió de saturació amb una β forçada concreta, sovint 10 o 20. Si la base i el col·lector pengen de la mateixa alimentació, la condició de saturació queda en una forma molt fàcil de recordar: $R_B<\beta_{min}\,R_C$. Servirà a l'apartat 3.

I si el pin que mana no pot donar aquest corrent? Hi ha dos camins. El **Darlington** són dos transistors en cascada amb una β de mil o més, com el TIP120. Té un preu: la tensió de saturació no baixa de prop d'1 V, i pot arribar a 2. L'altre camí és el MOSFET.

## 2.3 El MOSFET: l'interruptor d'avui ★

El **MOSFET** (tema 57) té la porta aïllada i el mana una **tensió**. Mentre està quiet no demana corrent. Quan condueix es comporta com una resistència molt petita, $R_{DS(on)}$, i la calor és

$$P=R_{DS(on)}\,I_D^2$$

L'IRLZ44N, un model corrent a les aules, té com a màxim **25 mΩ** amb 5 V a la porta (Infineon). Amb 2 A dissipa 0,1 W. Cal fixar-se en una lletra: la **L** de *logic level* indica que obre del tot amb 5 V. El seu germà IRFZ44N necessita 10 V, i governat des d'un Arduino es queda a mig obrir. El **llindar** del full de dades enganya, perquè és la tensió a què *comença* a conduir, amb 0,25 mA, i no pas la que cal per tancar del tot.

La porta, vista des de fora, és un petit condensador. Si es deixa a l'aire, queda carregada amb qualsevol cosa i el motor es pot engegar sol. Per això s'hi posa una resistència de 10 kΩ a massa, que l'assegura en repòs, i una altra de més petita, de 100 o 220 Ω, que limita el corrent de càrrega que se li demana al pin.

| Què compares | Bipolar (BJT) | MOSFET |
|------------------------|----------------------------------|----------------------------------|
| **Què el mana** | Un corrent, tota l'estona | Una tensió; corrent només en canviar |
| **Què hi cau tancat** | Uns 0,2 V (1-2 V en Darlington) | $R_{DS(on)}\cdot I$ |
| **En paral·lel** | Malament: el més calent en pren més | Bé: en escalfar-se, la resistència puja |
| **Punt feble** | Lent a obrir-se si està molt saturat | Porta sensible a l'electricitat estàtica |
| **On s'usa** | Càrregues petites, preu mínim | Gairebé tota la resta, inclosos els xips |

## 2.4 Canviar costa temps ★

La base d'un bipolar s'ha d'omplir i de buidar de càrrega, i això no és instantani. La imatge porta els valors màxims d'un **2N2222A** amb 150 mA (onsemi).

![](img/temps.png){width=16.5cm}

Tancar demana el temps de **retard** i el de **pujada**: 35 ns. Obrir demana el d'**emmagatzematge** i el de **baixada**: 285 ns, vuit vegades més. El culpable és l'emmagatzematge. Un transistor molt saturat té la base plena de portadors, i fins que no se'n van continua conduint encara que ja se li hagi dit que pari. Aquí apareix un **conflicte de disseny**: sobreexcitar la base assegura la saturació, però alenteix l'obertura.

Hi ha tres remeis clàssics. Un condensador petit en paral·lel amb $R_B$, anomenat **d'acceleració**, que dona una empenta extra a cada canvi. Extreure el corrent de base en comptes de limitar-se a tallar-lo. I un **díode Schottky** entre base i col·lector, que desvia l'excés i evita la saturació profunda: és el truc que va fer ràpida la família lògica TTL Schottky (tema 63).

Mentre canvia, el transistor travessa la zona dolenta. Cada pas costa una mica d'energia, i la pèrdua creix amb la freqüència:

$$P_{com}\approx\frac{1}{2}\,V\,I\,(t_{on}+t_{off})\,f$$

Per això un mateix transistor pot anar fred a 500 Hz i cremar a 100 kHz.

## 2.5 Càrregues que es resisteixen: bobines i motors ★

![](img/carrega.png){width=16.5cm}

Un relè, un motor o una electrovàlvula són **bobines**, i una bobina no deixa que el corrent s'aturi de cop ($v=L\,di/dt$). Quan el transistor s'obre, la bobina puja la tensió tant com calgui perquè el corrent continuï. Són centenars de volts durant microsegons, i el transistor hi queda perforat. La solució val cèntims: un **díode en antiparal·lel** amb la càrrega. En marxa està en inversa i no fa res. En obrir, ofereix un camí circular al corrent fins que l'energia s'esgota, i la tensió no passa de l'alimentació més 0,7 V.

El díode allarga una mica el temps que el relè tarda a deixar-se anar. Si això importa, s'hi afegeix un Zener en sèrie, que buida la bobina més de pressa. Les **bombetes** d'incandescència i els **condensadors** són el problema invers: en connectar-los demanen un pic de corrent molt superior al normal.

El transistor NPN o de canal N es posa habitualment **a baix**, entre la càrrega i massa. Si cal tallar el positiu, es fa servir un PNP o un canal P **a dalt**, amb un petit transistor que l'adapti. I en tots els casos, si hi ha dues fonts, les masses han d'estar **unides**. És l'avaria més repetida a l'aula.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_quadrada_D.png){height=0.55cm} 3 · Recorda, espera i parpelleja: els multivibradors ★

::: {custom-style="Clau"}
**★ En una línia:** dos transistors en què la sortida de l'un mana l'entrada de l'altre: **sempre n'hi ha un de tancat i un d'obert**. El que canvia el comportament és com s'uneixen. Amb **resistències**, l'estat es manté. Amb **condensadors**, caduca.
:::

![](img/multi.png){width=16.5cm}

La taula de la imatge es pot reconstruir de memòria comptant condensadors: **zero, u, dos**. Una unió per resistència aguanta per sempre, i una unió per condensador s'acaba quan el condensador canvia de càrrega. Zero condensadors, dos estats estables. Un, un sol estat estable. Dos, cap.

El motor de tots tres és la **realimentació positiva**. Si T1 condueix una mica més, el seu col·lector baixa. Això treu corrent a la base de T2, el col·lector de T2 puja, i encara dona més corrent a la base de T1. L'empenta fa la volta i torna engrandida, com una bola dalt d'un turó. En microsegons, un acaba saturat i l'altre en tall.

## 3.1 Biestable: el circuit que recorda ★

Cada col·lector s'uneix a la base de l'altre amb una **resistència**. Quan un transistor està saturat, el seu col·lector és a 0,2 V, i amb això no n'hi ha prou per obrir l'altre, que segueix en tall. I com que l'altre està en tall, el seu col·lector és alt i manté saturat el primer. La situació se sosté ella mateixa **mentre hi hagi alimentació**.

Per canviar cal un **impuls** exterior. Amb dues entrades separades hi ha el biestable **RS**: una posa la sortida a 1 (*set*) i l'altra a 0 (*reset*). Amb una sola entrada i dos díodes que envien cada impuls al transistor que toca, cada toc inverteix l'estat. Llavors calen dos impulsos d'entrada per completar un cicle de sortida: el circuit **divideix la freqüència per dos**. Encadenant-ne uns quants surt un comptador binari (tema 64).

Quin transistor guanya en connectar la pila? No es pot saber: depèn de petites diferències entre peces. Per això els sistemes seriosos porten un circuit de *reset* que imposa l'estat inicial.

Un biestable guarda **un bit**. La memòria ràpida dels processadors, la **SRAM**, és exactament això: un biestable fet amb quatre transistors més dos que fan de porta d'entrada. Sis per bit. Un megabyte de memòria cau en són uns cinquanta milions, tots descendents del circuit d'Eccles i Jordan.

## 3.2 Monoestable: el circuit que espera ★

Aquí una de les unions és un **condensador**. En repòs, T2 està saturat perquè rep corrent de base a través d'una resistència $R$ connectada al positiu, i T1 està en tall. El condensador queda carregat gairebé a la tensió d'alimentació.

Arriba un impuls a la base de T1, que se satura, i el seu col·lector cau de cop fins a gairebé zero. Com que un condensador no pot canviar de tensió a l'instant, l'altra placa **baixa el mateix salt** i la base de T2 queda a uns quants volts **sota zero**. T2 es talla. A partir d'aquí el condensador es torna a carregar a poc a poc per $R$. Quan la base de T2 arriba a 0,6 V, torna a conduir, i el circuit salta a l'estat de repòs. La durada és

$$t=RC\,\ln 2\approx 0{,}69\,RC$$

El **logaritme de 2** surt perquè la base ha de recórrer la meitat del camí: surt de $-V_{CC}$, s'encamina cap a $+V_{CC}$ i s'atura a prop de zero. Amb 47 kΩ i 100 µF són 3,3 s, prou per al llum de fre.

::: {custom-style="Exemple"}
**▶ Fórmula i realitat.** He simulat aquest circuit amb ngspice, a 4,5 V i amb un model de BC547. L'impuls dura **3,6 s** i no 3,3. La fórmula menysprea els 0,6 V de la base, que amb 4,5 V d'alimentació ja no són tan petits. I un electrolític pot tenir una tolerància del 20 %. A l'aula, la fórmula serveix per triar el valor, i el cronòmetre, per saber la veritat.
:::

Serveix de **temporitzador** (el llum de l'escala), per donar una durada fixa a impulsos irregulars i per **eliminar els rebots** d'un polsador, que en prémer-lo fa i desfà contacte unes quantes vegades en pocs mil·lisegons.

## 3.3 Astable: el circuit que parpelleja ★

Amb **dos condensadors** cap estat no dura. Cada transistor passa una estona tallat, amb la base sota zero, mentre el seu condensador es recarrega. Quan acaba, es tanca i envia l'altre a tall. El resultat és una **ona quadrada** a cada col·lector, l'una al contrari de l'altra.

![](img/astable.png){width=16.5cm}

El període és la suma de les dues esperes. Si el circuit és simètric:

$$T=0{,}69\,(R_{B1}C_1+R_{B2}C_2)\approx 1{,}39\,R_BC\;;\;\;f\approx\frac{0{,}72}{R_BC}$$

Amb 47 kΩ i 10 µF surten 0,65 s, és a dir, 1,5 parpelleigs per segon; la simulació de la imatge en dona 0,69. Si es posen valors diferents a cada banda, el llum està més estona apagat que encès, i la pila dura més. La proporció de temps encès dins del període és el **cicle de treball**.

Hi ha dues condicions de disseny. Per saturar, $R_B$ ha de ser més petita que $\beta_{min}R_C$. I a la gràfica es veu una pujada arrodonida al col·lector: és el condensador recarregant-se per $R_C$, i demana que $R_C$ sigui prou petita comparada amb $R_B$.

::: {custom-style="Alerta"}
**⚠ El parany de la pila de 9 V.** La base baixa fins a prop de $-V_{CC}$. La unió base-emissor d'un **BC547** només suporta **6 V** en inversa. Amb 4,5 V arriba a −3,8 i no passa res. Amb 9 V se supera el límit: la unió entra en ruptura, el ritme no surt com es calculava i el transistor es degrada. S'alimenta a 5 V o menys, o s'hi posa un díode en sèrie amb cada base. Gairebé cap temari ho avisa.
:::

**I el 555?** És el circuit integrat que fa de monoestable o d'astable amb dues resistències i un condensador (tema 58). Per a un producte real es tria el 555 o un microcontrolador. Per **entendre** el que passa, els dos transistors són insubstituïbles, perquè cada fil es pot mesurar.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_histeresi_D.png){height=0.55cm} 4 · Decideix: el disparador de Schmitt ★

::: {custom-style="Clau"}
**★ En una línia:** converteix un senyal lent o brut en una decisió neta, amb **dos llindars** en comptes d'un. Es tanca quan l'entrada passa del llindar alt, i no s'obre fins que baixa del llindar baix. La distància entre tots dos és la **histèresi**.
:::

El sol es pon a poc a poc. Un núvol, un arbre o un fanal fan que la llum pugi i baixi una mica. Amb un sol transistor, el far trigaria minuts a decidir-se: primer a mitja llum, amb el transistor calent, i després tremolant. El problema no és el valor del llindar. És que n'hi hagi **només un**.

![](img/schmitt.png){width=16.5cm}

El circuit són dos transistors amb una **resistència d'emissor compartida**. Amb l'entrada baixa, T1 està en tall i T2 saturat. El corrent de T2 passa per $R_E$ i n'aixeca la tensió, posem fins a 1 V. Per obrir-se pas, l'entrada ha de superar aquesta tensió més els 0,6 V de la unió: aquest és el **llindar alt**. Quan T1 comença a conduir, treu corrent a T2, la tensió de $R_E$ baixa, T1 encara condueix més, i el canvi és sobtat. Ara el corrent que passa per $R_E$ és més petit, i per tornar enrere l'entrada ha de baixar molt més: és el **llindar baix**.

$$V_H=V_{alt}-V_{baix}$$

Amb els valors del dibuix, la simulació dona **1,62 V** en pujar i **0,84 V** en baixar: 0,78 V d'histèresi. El soroll que sigui més petit que aquesta distància no pot fer canviar la sortida. A la imatge, el mateix senyal provoca **20 canvis** amb un llindar i **2** amb Schmitt.

La paraula ve del grec i vol dir «retard». És la mateixa idea que la histèresi magnètica d'un transformador: la sortida depèn de l'entrada **i del camí** que s'ha seguit. En el fons, l'Schmitt té memòria. Entre els dos llindars es comporta com un biestable, i fora d'ells, no.

**On es fa servir.** En un **termòstat**, que engega a 19 °C i para a 21 perquè la caldera no s'engegui i s'aturi contínuament. En els **fanals** del carrer. Per **reconstruir impulsos** digitals deformats per un cable llarg. A les **entrades digitals** d'un Arduino, que ja en porten un de sèrie. I per fer un oscil·lador de tres peces: un inversor de Schmitt, una resistència i un condensador. El **74HC14** en porta sis en un sol xip. La versió amb operacional és al tema 67.

::: {custom-style="Memoria"}
**◆ La porta d'un bar.** Amb un sol llindar, la porta automàtica s'obre i es tanca cada vegada que algú dubta al davant. Amb Schmitt, s'obre quan t'acostes a un metre i no es tanca fins que ets a tres. La distància entre l'un i el tres és la histèresi.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_engranatge_D.png){height=0.55cm} 5 · Aplicacions característiques ★

::: {custom-style="Clau"}
**★ En una línia:** el transistor en commutació fa dues feines al món: **processar informació**, amb milers de milions de transistors diminuts, i **governar energia**, amb uns quants de grossos. El principi és el mateix.
:::

![](img/aplica.png){width=16.5cm}

## 5.1 Informació: les portes lògiques

Un transistor en emissor comú ja és una porta **NO**: entrada alta, sortida baixa. Si s'hi posen dos transistors en paral·lel amb la mateixa resistència de col·lector, n'hi ha prou que una entrada sigui alta perquè la sortida baixi, i s'obté una **NOR**. En sèrie, una **NAND**. Aquesta és la lògica **RTL** dels anys seixanta. Després van venir la DTL, amb díodes a l'entrada, i la **TTL**, amb un transistor de diversos emissors.

Totes tenen el mateix defecte: amb la sortida baixa, la resistència de col·lector gasta sempre. El **CMOS** la substitueix per un segon transistor de tipus contrari. Quan l'un és obert, l'altre és tancat, i en repòs no hi ha camí entre el positiu i la massa. Només es gasta energia **en canviar**, quan es carrega i es descarrega la petita capacitat de la sortida:

$$P=C\,V^2f$$

La fórmula explica per què els processadors treballen a prop d'1 V i no a 5: el voltatge hi entra al **quadrat**. Les famílies es comparen al tema 63 i el disseny amb portes, al 62.

## 5.2 Energia: PWM, pont en H i fonts commutades ★

Com es regula la velocitat d'un motor sense malbaratar energia? Amb una resistència en sèrie, o amb un transistor a mig obrir, la potència que sobra es perd en calor. El **PWM** (modulació per amplada de polsos) obre i tanca del tot, moltes vegades per segon, i varia la proporció de temps encès, $D$. El motor té inèrcia i en nota la mitjana:

$$V_{mitjana}=D\,V_{CC}$$

Amb 12 V i un 60 %, 7,2 V. L'ull també fa la mitjana, i així es regula la llum d'un LED. A l'Arduino, la majoria de pins PWM treballen a uns 490 Hz.

El **pont en H** són quatre interruptors al voltant del motor (tema 48). Tancant S1 i S4 gira en un sentit, i tancant S3 i S2, en l'altre. Si es tanquen alhora els dos d'una mateixa branca, la font queda **curtcircuitada**. I com que obrir és més lent que tancar, entre un canvi i l'altre s'hi deixa un **temps mort**: aquí els nanosegons de l'apartat 2.4 deixen de ser teoria. Amb tres branques en comptes de dues s'obté l'inversor trifàsic que mou un cotxe elèctric, un ascensor o el compressor d'una bomba de calor.

La **font commutada** (tema 58) trosseja una tensió contínua i l'allisa amb una bobina i un condensador. Si la freqüència és alta, aquestes peces poden ser petites. És el carregador del mòbil, i també la classe D dels altaveus portàtils.

## 5.3 I què queda per al relè?

El transistor guanya en velocitat, vida útil, silenci i preu. El **relè** (tema 59) conserva tres virtuts: **aïlla** del tot el comandament de la potència, commuta igual alterna que contínua i, quan és obert, ho és de veritat. Moltes vegades treballen junts: un transistor mana la bobina i el relè, la xarxa. Per a la xarxa de 230 V sense peces mòbils hi ha el **relè d'estat sòlid**, amb un optoacoblador i un triac a dins.

| Criteri | Transistor | Relè |
|--------------------|--------------------------------|----------------------------------|
| **Velocitat** | De nanosegons a microsegons | Uns 5-15 ms |
| **Desgast** | Cap de mecànic | Els contactes s'acaben gastant |
| **Aïllament** | No (cal un optoacoblador) | Sí, entre bobina i contactes |
| **Tipus de corrent** | Continu | Altern o continu |

# ![](img/ic_xip_D.png){height=0.55cm} 6 · La commutació avui

::: {custom-style="Clau"}
**★ En una línia:** dues curses alhora: fer interruptors **més petits**, per calcular, i fer-ne de **més eficients**, per moure cotxes i alimentar centres de dades.
:::

![](img/xifres_avui.png){width=16.5cm}

**Més petits.** El 25 de juny de 2026, IBM va presentar un prototip de xip amb gairebé **100.000 milions de transistors** en la superfície d'una ungla, el doble que el que havia ensenyat el 2021. Ja no n'hi ha prou amb fer-los més prims: els apila en **dues capes**. És un xip de laboratori, no pas un producte que es pugui comprar, i el nom comercial «0,7 nm» no correspon a la mida de cap peça.

**Més eficients.** El silici té competidors en potència. El **carbur de silici** (SiC) aguanta més tensió i s'imposa en els inversors dels cotxes. El **nitrur de gal·li** (GaN) commuta més de pressa i fa petits els carregadors. El 2026, més del **80 %** dels cotxes elèctrics encara treballava a 400 V, i s'espera que els sistemes de 800 V o més passin de la meitat cap al 2031 (Yole Group, a PCIM, 2026). Doblar la tensió redueix a la meitat el corrent per a la mateixa potència, i els cables s'escalfen quatre vegades menys.

**Els solts també creixen.** Les vendes de semiconductors discrets, que són els transistors i díodes d'un en un, pujaran un **16 %** el 2026 (WSTS, previsió de l'1 de desembre de 2026). Aplicat als 30.700 milions de dòlars del 2025, són uns 35.600 milions: al voltant del 2 % d'un mercat total d'1,8 bilions.

**Per què importa a casa.** Cada watt que un transistor no perd és un watt que no s'ha de generar ni de refrigerar. El control de velocitat amb transistors és a la rentadora, a la bomba de calor i al metro, que gràcies a això pot **recuperar energia** en frenar.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple resolt: un Arduino que mana un ventilador ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Volem governar un ventilador de contínua de **12 V i 2 A** des d'un pin d'Arduino, que dona 5 V i uns **20 mA**. **a)** Es pot connectar directament? **b)** Funciona amb un bipolar TIP31C (β mínima de 10 a corrents alts)? **c)** I amb un Darlington TIP120 (fins a 2 V en saturació, 2,5 V a la base)? **d)** I amb un MOSFET IRLZ44N (25 mΩ)? **e)** Com el fem anar al 60 %? *(Ambient de 25 °C, 62,5 °C/W sense dissipador, màxim de 150 °C al TIP120.)*
:::

**a) Directe, no.** Falta tensió, i el pin dona cent vegades menys corrent del que cal.

**b) TIP31C.** Demana a la base $2/10=0{,}2$ A, que són 200 mA. El pin en dona 20. **No satura**: es quedaria a la zona activa, que és el pitjor lloc possible.

**c) TIP120.** El fabricant garanteix la saturació amb una relació de 250 entre corrents. En calen 8 mA, i el pin hi arriba:

$$R_B=\frac{5-2{,}5}{0{,}008}=312\ \Omega\;;\;\;\text{triem } 270\ \Omega\;;\;\;P=2\cdot 2=4\ \text{W}$$

La temperatura seria de $25+62{,}5\cdot 4=275$ °C. **Commuta, però es crema** si no té dissipador. Per a un ambient de 40 °C dins la caixa, la resistència tèrmica total hauria de ser inferior a $(150-40)/4=27$ °C/W. A més, al ventilador només li arriben 10 V.

**d) IRLZ44N.** Amb 5 V a la porta queda ben obert:

$$P=0{,}025\cdot 2^2=0{,}1\ \text{W}\;;\;\;T=25+62{,}5\cdot 0{,}1=31\ °\text{C}$$

**Funciona, i gairebé ni s'escalfa.** En calent la resistència puja, posem que fins al doble, i encara seria 0,2 W.

![](img/exemple.png){width=16.5cm}

A la imatge hi ha també el cas del transistor mig obert, amb els 6 W de l'apartat 2.1. Els 400 °C són el resultat del càlcul: a la realitat s'hauria destruït molt abans.

**e) Al 60 %.** Amb PWM, `analogWrite(pin, 153)`, perquè $0{,}6\cdot 255=153$. La tensió mitjana és de 7,2 V. Si cada canvi dura uns 2 µs, la pèrdua per commutació a 490 Hz és

$$P_{com}=\frac{1}{2}\cdot 12\cdot 2\cdot 4\cdot 10^{-6}\cdot 490=0{,}02\ \text{W}$$

Inapreciable. Però a **100 kHz** serien 4,8 W, i caldria un circuit que carregués la porta molt més de pressa que el pin. I no s'ha d'oblidar el **díode** en antiparal·lel ni la massa comuna entre les dues fonts.

::: {custom-style="Clau"}
**★ Conclusió:** els tres transistors «aguanten 2 A» segons el catàleg, i només un serveix sense afegir-hi res. El que decideix és **què pot donar qui mana** i **quanta calor queda dins**. El MOSFET en perd quaranta vegades menys que el Darlington.
:::

**Variant per a l'ESO (4t): el relè i el BC547.** Una bobina de 5 V i 70 Ω demana $5/70=71$ mA. El BC547 en suporta 100. El full de dades garanteix la saturació amb una relació de 20, i surten 3,6 mA a la base: $R_B=(5-0{,}7)/0{,}0036=1.190\ \Omega$, i es posa la d'**1,2 kΩ**. La pregunta que cal fer: què passa si algú s'oblida del díode? Que el primer dia funciona, i potser l'últim també.

**Variant de batxillerat: l'intermitent que corre massa.** Un astable amb 47 kΩ i 10 µF hauria de fer 1,5 parpelleigs per segon. L'alumnat posa els LED, amb 330 Ω, al lloc de les $R_C$, i en compta gairebé 2. Per què? Perquè el LED es queda uns 1,5 V, el col·lector ja no puja fins a 4,5 V sinó fins a uns 3, i el salt que rep l'altra base és més petit. Surt de més amunt i arriba abans. Amb la llei exponencial es calcula sense misteri:

$$t=R_BC\,\ln\frac{V_{CC}+|V_{min}|}{V_{CC}-V_{BE}}$$

Amb un mínim de −2,2 V, $t=0{,}47\cdot\ln(6{,}7/3{,}8)=0{,}27$ s per banda. La simulació en dona 0,25. El model simple no era fals: tenia una hipòtesi que ja no es compleix.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Fes-te veure» → avaluació i DUA → seguretat. L'alumnat construeix un llum per a la motxilla de qui torna a casa de nit, i descobreix que decidir és més difícil que encendre.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes aplicant fonaments d'**electricitat i electrònica**, amb seguretat | Muntatge d'esquemes i circuits elèctrics o electrònics, físics o simulats |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE5**, crit. 5.2: simuladors. **CE6**, crit. 6.1 i 6.3: ús responsable i servei | *Operadors tecnològics*: components electrònics **analògics bàsics** i simbologia; anàlisi i muntatge de circuits elementals; **circuits digitals senzills** |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.3: experimentar, mesurar i resoldre problemes de circuits electrònics | *Sistemes elèctrics i electrònics*: interpretació i representació d'esquemes de circuits electrònics |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE4**, crit. 4.5: circuits combinacionals i **seqüencials**, físics o simulats | Electrònica digital combinacional i seqüencial: el biestable |

**Progressió.** A 3r, un transistor que encén un brunzidor des d'una placa programable. A 4t, l'astable i la condició de saturació. A 1r de batxillerat, la recta de càrrega i la paràbola de potència. A 2n, el biestable com a memòria. **Interdisciplinarietat:** Matemàtiques (paràbola, exponencial i logaritme, valor mitjà), Física (càrrega del condensador) i Educació Física (sortides en bicicleta).

## 8.2 Mini situació d'aprenentatge: «Fes-te veure» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** a l'hivern, qui surt d'entrenar o de l'escola de música torna a casa de nit. Cada equip dissenya un **llum per a la motxilla** que es vegi a 50 metres, que parpellegi i que s'encengui sol quan es fa fosc. Ha de ser per a algú concret i s'ha de poder reparar.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Mirar (1 s) | Comproven a quina distància es veu una persona amb roba fosca, amb reflectant i amb llum. Entrevisten qui el portarà | CE1 · 1.1 |
| 2 Commutar (2 s) | Mesuren un BC547 en tall, a mig camí i en saturació. Fan la taula de $V_{CE}$ i $I_C$ i en dibuixen la potència | *Operadors tecnològics* |
| 3 Parpellejar (2 s) | Simulen l'astable, trien $R$ i $C$ per a un ritme d'1 a 2 per segon i el munten a la protoboard, amb 4,5 V | CE5 · 5.2 · CE2 · 2.3 |
| 4 Decidir (2 s) | Hi afegeixen la LDR, comproven què passa al capvespre, hi posen un Schmitt i solden | CE2 · 2.2 · CE6 · 6.1 |
| 5 Rodar (1 s) | Prova real al pati, ajustos i entrega amb l'esquema i una fitxa de reparació | CE6 · 6.3 |

**El moment clau** és la fase 4. L'equip connecta la LDR a un sol transistor, abaixa la persiana i el llum s'encén, però a mitja intensitat, i no passa d'aquí. No hi ha cap error de muntatge: el LED il·lumina la seva pròpia LDR, el circuit creu que és de dia i es frena. Està **mirant-se a si mateix**. Hi ha dues solucions, i calen totes dues: tapar la LDR perquè no vegi el LED, i posar-hi dos llindars perquè la decisió sigui neta. És realimentació, és histèresi, i ho han vist abans de tenir-ne el nom.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: explicació dels **dos estats** del transistor amb mesures pròpies, càlcul del ritme i comparació amb el cronòmetre, qualitat del muntatge i utilitat per a la persona. Un altre equip mesura la distància de visibilitat. Si el ritme no surt com s'havia calculat i l'equip sap dir per què, pot treure la nota màxima en aquella fila.

**DUA.** L'astable es pot fer **molt lent**, amb condensadors de 100 µF, i seguir-lo amb el dit sobre l'esquema: ara condueix aquest, ara aquest altre. També es pot representar amb dues persones que s'aixequen i s'asseuen per torns. Per a qui no hi veu bé, un brunzidor en comptes d'un dels LED. Mòduls premuntats o connectors per a qui no pot soldar. **Ampliació:** el botó biestable, o el ritme asimètric que allarga la vida de la pila. **Perspectiva de gènere:** les programadores de l'ENIAC obren la fase 2, i les tasques de muntatge, mesura i relació amb la persona usuària roten.

**Context local.** Es pot provar en un tram fosc de camí entre els equipaments esportius i el centre de Caldes de Montbui, amb el grup acompanyat i els permisos corresponents. Les dades de visibilitat, amb un mapa de punts foscos, es poden fer arribar a l'Ajuntament.

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Llum intermitent:** hi ha persones amb **epilèpsia fotosensible**. Les pautes d'accessibilitat web WCAG fixen un màxim de **tres llampades per segon**, i és un bon límit per a l'aula: el nostre projecte va d'1 a 2. Es pregunta abans, amb discreció. **Elèctrica:** piles de 4,5 V, mai muntatges a 230 V, i cap bateria de liti solta dins d'una motxilla. **Tèrmica:** un transistor a mig camí crema els dits; es mesura amb corrents petits i poca estona. **Muntatge:** polaritat dels electrolítics, ulleres i soldador al suport. **Ús:** el llum **no substitueix** els reglamentaris de la bicicleta. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 9 · Conclusió ★

::: {custom-style="Clau"}
Un transistor en commutació és un interruptor sense peces mòbils: **tall** o **saturació**, i el mig, com més de pressa millor. Dos transistors que es manen mútuament **recorden** si els uneixen resistències, **esperen** si hi ha un condensador i **parpellegen** si n'hi ha dos. Si comparteixen l'emissor, **decideixen**. Amb aquestes quatre conductes es fan des del llum d'una bicicleta fins a un processador, i a l'aula n'hi ha prou amb dos transistors de pocs cèntims per veure-ho parpellejar.
:::

Connecta amb els temes 57 i 58 (el transistor i l'amplificació), 59 (relès), 48 i 69 (motors i actuadors), 62 a 64 (digital), 66 i 67 (sensors i comparadors), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 10 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** WSTS, previsió de tardor (1 de desembre de 2026) i de primavera (juny de 2026, dada del 2025) · IBM, anunci del 25 de juny de 2026, recollit per *MIT Technology Review* · PCIM Magazine i Yole Group, mercat del SiC (2026) · W3C, WCAG 2.2, criteri 2.3.1.

**Fulls de dades:** IRLZ44N (Infineon) · P2N2222A i BC547 (onsemi) · TIP120 i TIP31C (onsemi, STMicroelectronics) · 74HC14 (Texas Instruments).

**Simulacions pròpies:** astable, monoestable i Schmitt amb ngspice 42 i un model aproximat de BC547.

**Llibres de consulta:** Malvino i Bates, *Principios de electrónica* · Boylestad i Nashelsky, *Electrónica: teoría de circuitos* · Horowitz i Hill, *The Art of Electronics* · Mandado, *Sistemas electrónicos digitales*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Material base:** Oposinet T6/Tema 60, contrastat amb T3 i T2. Dels temes ja fets s'aprofiten les zones del transistor i el MOSFET (57), la font commutada, la classe D i el 555 (58) i el pont en H (48).

# ![](img/ic_alerta_D.png){height=0.55cm} 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| En commutació, el col·lector està en inversa (T6) | En **saturació** les dues unions estan en directa |
| L'impuls porta el transistor «de la conducció a la saturació» (T6) | Del **tall** a la saturació |
| Els usos en commutació són de «funcionament lineal» (T6) | És just el contrari: tot o res |
| Per tallar cal $V_{BE}<-0{,}1$ V (T6) | Era el criteri del **germani**. En silici n'hi ha prou amb menys d'uns 0,5 V |
| Multivibrador «estable» (T6, T2 i T3) | **Astable**: no té cap estat estable |
| El biestable necessita una segona bateria negativa (T2) | Amb silici no cal: 0,2 V no obren l'altra base |
| $I_B=I_C+I_E$ (T3) | $I_E=I_B+I_C$ |
| Anomena $t_r$ tant la pujada com la baixada (T3) | Pujada, $t_r$; baixada, **$t_f$** |
| La PTC augmenta la resistència quan baixa la temperatura (T3) | Quan **puja** |
| A l'inversor CMOS, les portes unides formen la sortida (T3) | Formen l'**entrada**; la sortida són els drenadors |
| Amb entrada baixa, els transistors «es posen en curt» (T3) | Es posen en **tall** |
| La base arriba a $V_{CC}$ en carregar-se el condensador (T3) | S'atura a uns **0,7 V**: la unió condueix |
| Família «ETL» (T6) | **ECL**, d'emissors acoblats |
| Cap avís del límit de 6 V de la base, ni del díode de les bobines, ni del PWM | Apartats 3.3, 2.5 i 5.2 |

## 11.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **59 Commutació amb relès** | Transistor que mana la bobina i díode (2.5) · comparació (5.3) · variant del BC547 (7) |
| **63 Construcció de portes** | RTL, TTL, CMOS i $P=CV^2f$ (5.1) · temps de commutació (2.4) |
| **64 Circuits seqüencials** | Els tres multivibradors (3) · divisió per dos i SRAM (3.1) |
| **67 Comparadors** | Schmitt i histèresi (4) |
| **69 Elements actuants** | PWM, pont en H i tria del transistor (5.2 i 7) |
| **66 Sensors** | LDR amb dos llindars (4 i 8.2) |
| **Part pràctica** | Càlcul de $R_B$ (2.2) · períodes RC (3) · escalfament (7) |
