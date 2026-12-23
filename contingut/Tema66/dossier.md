# Tema 66 · Dossier de consulta

*Elements transductors i captadors en els circuits de control · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Qui decideix amb aquestes dades és al tema 70, i qui actua, al 69. Aquí només parlem de **com se n'assabenta** la màquina.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: quatre preguntes a les fosques.** Imagina que entres en una habitació sense llum. Primer: **hi ha algú?** (presència). Després: **on és i cap on va?** (posició i velocitat). Si et toca: **quant empeny?** (força i pressió). I al final: **fa calor, hi ha llum?** (temperatura i llum). Abans de les preguntes, la **fitxa** del sensor. Després, els **cables** que el connecten.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_ull_D.png){height=0.55cm} 1 · Introducció: els sentits de la màquina ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un sensor no sap res del món: només canvia una mica quan el món canvia.* La resistència puja, la tensió baixa, una làmina es doblega. Mesurar és saber **traduir** aquest canvi, i controlar bé és saber **quan no te'l pots creure**.
:::

Tanca els ulls i posa la mà a prop d'una estufa. Saps que és calenta sense tocar-la. No has llegit cap número: la pell ha canviat, i el cervell ho ha interpretat. Una màquina fa el mateix. Un forn, un ascensor o un mòbil són cecs i sords fins que algú hi posa una peça que reaccioni a la calor, a la posició o a la llum.

En un sistema de **llaç tancat** aquesta peça és la que fa possible corregir. El controlador compara el que vol amb el que **li diuen** que passa. Si el sensor s'equivoca de tres graus, el millor regulador del món mantindrà el forn, amb una precisió admirable, tres graus lluny d'on tocava. Cap controlador no és millor que el seu sensor.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa del tema. A dalt hi ha el camí que fa sempre la informació. A sota, les quatre preguntes dels apartats 3 a 6. L'apartat 2 ensenya a llegir la fitxa d'un sensor, i el 7, a connectar-lo.

## 1.1 Sensor, transductor i captador ★

Són tres paraules que cada llibre reparteix a la seva manera. Aquesta versió és clara i es pot defensar:

- El **sensor** és l'element que toca la magnitud i hi reacciona: la membrana que s'enfonsa, el fil de platí que s'escalfa.
- El **transductor** converteix una forma d'energia o de senyal en una altra, gairebé sempre elèctrica: la membrana **més** la galga que tradueix la deformació a volts.
- El **captador** és el mateix aparell mirat des del circuit de control: el que recull la informació i la porta al controlador.

Si el senyal surt ja amplificat i normalitzat, per exemple de 4 a 20 mA, l'aparell es diu **transmissor**.

::: {custom-style="Alerta"}
**⚠ No en facis una guerra.** Alguns manuals diuen «transductor» al de la consigna i «captador» al de la realimentació. Un altre temari pensa que tot plegat és un sol aparell en dos llocs diferents, i té raó. Digues la teva definició, avisa que n'hi ha d'altres i continua. Al carrer i a l'aula, de tot això se'n diu **sensor**.
:::

## 1.2 Tres maneres de classificar-los

**Segons la magnitud:** presència, posició, força, temperatura, llum. És l'ordre que seguim, perquè és com es busca un sensor de veritat: primer saps què vols mesurar.

**Segons l'energia.** Els **passius**, o moduladors, necessiten alimentació: una resistència que canvia no dona cap tensió si no hi fas passar corrent. Els **actius**, o generadors, produeixen ells mateixos el senyal. N'hi ha quatre famílies: el termoparell, el piezoelèctric, la dinamo tacomètrica i la cèl·lula fotovoltaica.

**Segons la sortida.** Els de **tot o res** responen sí o no. Els **analògics** donen qualsevol valor dins d'un interval. Els **digitals** donen un número, en polsos, en codi Gray o per un bus com I²C. Un termòstat i un termòmetre miren la mateixa calor, però el primer només contesta «prou».

## 1.3 Una història de descobriments sense client

Gairebé tots els efectes es van descobrir molt abans que algú els necessités. Thomas Seebeck va veure el **1821** que dos metalls units i escalfats movien una brúixola: és el termoparell. Els germans Curie van trobar el **1880** que un quars premut dona tensió. I el **1938**, Edward Simmons i Arthur Ruge van arribar, cadascun pel seu compte, a la **galga extensomètrica**, un fil fi enganxat a la peça que es vol estudiar. El salt següent va ser fer-ho tot petit. Els **MEMS** són peces mòbils gravades en silici, i gràcies a ells un mòbil sap com l'agafes.

# ![](img/ic_diana_D.png){height=0.55cm} 2 · La fitxa del sensor: què li has de demanar ★

::: {custom-style="Clau"}
**★ En una línia:** quatre preguntes per a qualsevol sensor. Fins on arriba (**camp**), quant canvia (**sensibilitat**), quant s'equivoca (**exactitud**) i quant triga (**temps de resposta**).
:::

![](img/fitxa.png){width=16.5cm}

A l'esquerra hi ha la **corba de calibratge**: a l'eix horitzontal, la magnitud; al vertical, el que surt del sensor. Tot el que cal saber d'un sensor es veu en aquest dibuix.

- **Camp de mesura.** L'interval on el fabricant garanteix el resultat. Més enllà, la corba s'aplana (**saturació**) o el sensor es fa malbé.
- **Sensibilitat.** El pendent: quant canvia la sortida per cada unitat d'entrada. Un LM35 dona 10 mV per grau, i un termoparell K, 0,041. El primer es connecta directament a un Arduino. El segon, no.

$$S=\dfrac{\Delta y}{\Delta x}$$

- **Linealitat.** Si la corba és una recta, un sol número l'explica tota. Si no ho és, cal una fórmula o una taula al programa.
- **Resolució.** El canvi més petit que es nota.
- **Exactitud i repetibilitat.** Encertar el valor i donar sempre el mateix són dues coses diferents (tema 42). Un sensor que sempre s'equivoca d'un grau és bo: se li resta un grau.
- **Histèresi.** Pujant i baixant no passa pel mateix lloc. En una balança és un defecte. En un termòstat, una virtut (tema 60).

A la dreta hi ha el **temps de resposta**. Un termòmetre dins del cafè no marca 70 °C de cop. S'hi acosta de pressa al principi i a poc a poc al final. La **constant de temps** τ és el que triga a fer el **63 %** del camí, i al cap de cinc constants hi és pràcticament del tot. És la mateixa corba que carrega un condensador (tema 54), perquè omplir de calor una sonda i omplir de càrrega un condensador són el mateix problema.

Per a un control, un sensor lent és perillós. Quan avisa que el forn ja és a 200 °C, potser fa mig minut que hi era. El controlador no ho sap i continua escalfant.

::: {custom-style="Memoria"}
**◆ Resolució no és exactitud.** Un rellotge digital que va cinc minuts endarrerit ensenya els segons amb tota tranquil·litat. Té una resolució magnífica i una exactitud dolenta. És l'error més habitual a l'aula: creure's els decimals de la pantalla.
:::

# ![](img/ic_detector_D.png){height=0.55cm} 3 · Hi és? Detectors de presència ★

::: {custom-style="Clau"}
**★ En una línia:** responen sí o no. Si es pot **tocar**, final de cursa. Si és **metall**, inductiu. Si és **qualsevol cosa** a prop, capacitiu. Si és **lluny**, òptic. Si hi puc posar un **imant**, Reed o Hall.
:::

![](img/presencia.png){width=16.5cm}

**Final de cursa.** Una palanca o un rodet mou un contacte. És barat, robust i es veu si funciona. A canvi, es desgasta, rebota (tema 64) i no pot anar gaire de pressa. És el que atura la porta del garatge i el que avisa la impressora 3D que ha arribat al zero. En versió petita es diu **microruptor**.

**Magnètic.** El contacte **Reed** són dues làmines dins d'una ampolla de vidre, i un imant les ajunta. No gasta res i funciona a través del plàstic: és el de les finestres amb alarma i el dels comptaquilòmetres de bicicleta. El sensor d'efecte **Hall** fa el mateix sense cap peça mòbil. Un corrent travessa un semiconductor, i el camp magnètic desvia les càrregues cap a un costat. Aguanta milions de cicles, i per això compta les voltes de les rodes en un ABS.

**Inductiu.** Una bobina crea un camp altern. Quan s'hi acosta un metall, s'hi indueixen **corrents paràsits** (tema 49), que roben energia a l'oscil·lador. El circuit ho nota i commuta. Aguanta oli, pols i cops, i és el rei de la fàbrica. Però arriba a pocs mil·límetres i només veu **metall**.

**Capacitiu.** La cara del sensor és una placa de condensador. Qualsevol cosa que s'hi posi al davant en canvia la capacitat: aigua, gra, cartró, un dit. Detecta el nivell d'un líquid **a través** de la paret d'un dipòsit de plàstic. La humitat i la brutícia l'enganyen, i s'ha d'ajustar.

## 3.1 Els òptics i els seus tres muntatges ★

![](img/optics.png){width=16.5cm}

Un LED emet llum, normalment infraroja i polsant perquè el sol no la confongui, i un fototransistor la rep. Els tres muntatges de l'esquerra canvien l'abast i el que es pot veure:

- **Barrera:** emissor i receptor cara a cara. Arriba més lluny que cap altre i és el més segur, però s'han de cablejar els dos costats.
- **Reflex:** tots dos junts i un mirallet al davant. És el de les portes de garatge. Un objecte molt brillant pot fer de mirall i passar per invisible.
- **Difús:** l'objecte mateix retorna la llum. És el més còmode i el de menys abast, i depèn del color. És el sensor dels robots que segueixen una línia negra.

## 3.2 No tots els metalls es veuen igual

A la dreta de la imatge hi ha els **factors de correcció** d'un detector inductiu. La distància del catàleg es mesura amb una placa d'acer. Amb acer inoxidable s'ha de multiplicar per 0,7, amb llautó per 0,5, amb alumini per 0,4 i amb coure per 0,3 (ifm, catàleg en línia, consultat el 2026). Un sensor de 8 mm veu una llauna d'alumini a **3,2 mm**. És una errada clàssica: el prototip funciona amb una peça de ferro i la màquina falla amb les de veritat. Hi ha models de «factor 1» que ho corregeixen, i costen més.

A la indústria, aquests detectors solen portar **tres fils**: marró al positiu, blau al zero i negre per al senyal. Si en detectar treuen el positiu, són **PNP**, els més habituals a Europa. Si connecten a massa, **NPN**.

# ![](img/ic_encoder_D.png){height=0.55cm} 4 · On és i com va? Posició i velocitat ★

::: {custom-style="Clau"}
**★ En una línia:** el **potenciòmetre** converteix la posició en tensió. L'**encoder** la converteix en polsos que es compten. L'**ultrasò** la converteix en temps. I la velocitat és posició dividida per temps, o la tensió d'una petita dinamo.
:::

## 4.1 Posició contínua

El **potenciòmetre** és un divisor de tensió amb una peça mòbil: $V=V_{cc}\cdot x/L$. És barat i dona la posició **absoluta**: en engegar, ja sap on és. El contacte es desgasta. En tens un dins de cada servomotor.

L'**LVDT** és un transformador amb el nucli mòbil. El primari és al mig i hi ha dos secundaris als costats, connectats en oposició. Amb el nucli centrat, les dues tensions s'anul·len. Quan es desplaça, en guanya una: el valor diu quant, i la fase, cap a quin costat. No hi ha fregament i arriba a micròmetres.

## 4.2 L'encoder: comptar ratlles ★

![](img/encoder.png){width=16.5cm}

Un disc amb ranures gira entre un LED i un receptor. Cada ranura és un pols. Amb N polsos per volta, l'angle és

$$\theta=\dfrac{360}{N}\cdot n\;;\;\;v=\dfrac{\pi D}{N}\cdot \dfrac{n}{t}$$

on $n$ són els polsos comptats i $D$, el diàmetre de la roda. Una roda de robot de 65 mm amb un disc de 20 ranures avança **10,2 mm per pols**.

Amb un sol receptor no se sap **cap on** gira. Se n'hi posa un segon, desplaçat un quart de període. Si A puja abans que B, va endavant. Si és B qui s'avança, enrere. És la **quadratura**, i té un regal: comptant tots els flancs dels dos canals, la resolució es multiplica per quatre. El mateix disc passa a 2,6 mm.

Aquest encoder és **incremental**: només sap quant s'ha mogut. Si se'n va la llum, ho oblida, i la màquina ha d'anar a buscar un final de cursa per saber on és el zero. Per això una impressora 3D fa aquell passeig cada cop que l'engegues.

L'encoder **absolut** porta un codi escrit al disc, i cada posició és un número diferent. S'hi fa servir el codi **Gray** (tema 62), perquè entre dues posicions veïnes només canvia un bit. Amb binari corrent, en passar de 3 a 4 (011 a 100) canvien tres bits, i si un arriba tard el control llegeix una posició disbaratada.

## 4.3 Mesurar amb el temps: ultrasons i làser ★

L'**HC-SR04** de l'aula fa com els ratpenats: envia un crit de 40 kHz i cronometra l'eco.

$$d=\dfrac{v\cdot t}{2}$$

El 2 hi és perquè el so va i torna. Un obstacle a un metre dona un eco al cap de **5,8 ms**. El fabricant li dona un camp de 2 cm a 4 m, 3 mm de precisió i un con de 15° (full de dades). Els detalls de temperatura i calibratge són al tema 42. El **LIDAR** fa el mateix amb llum, que és gairebé un milió de vegades més ràpida i molt més difícil de cronometrar. El **radar** hi afegeix l'efecte **Doppler**, que dona directament la velocitat.

Un sensor d'eco té un defecte que cal conèixer: si l'eco no torna, **no diu que no ho sap**. A l'aula se'n treu molt de suc (apartat 10).

## 4.4 Velocitat i acceleració

La **dinamo tacomètrica** és un motor petit que treballa de generador. Dona una tensió proporcional a la velocitat, de l'ordre de 5 a 10 V per cada 1.000 voltes per minut, i el signe indica el sentit. Avui la substitueixen gairebé sempre un encoder o un Hall que compten polsos.

L'**acceleròmetre** és una massa minúscula penjada de molles de silici. Quan el conjunt accelera, la massa es queda enrere i canvia la capacitat entre unes pintes. També nota la gravetat: quiet sobre la taula marca **1 g cap amunt**, i així el mòbil sap com està inclinat. Va entrar als cotxes per disparar l'**airbag**, on ha de distingir un xoc d'un sot en pocs mil·lisegons.

# ![](img/ic_galga_D.png){height=0.55cm} 5 · Quant empeny? Força, pressió i nivell ★

::: {custom-style="Clau"}
**★ En una línia:** la força no es mesura mai directament. Es deixa que **deformi** alguna cosa i es mesura la deformació. Per això una bàscula, un manòmetre i un sensor de nivell tenen a dins la mateixa idea.
:::

![](img/galgues.png){width=16.5cm}

## 5.1 La galga i el pont ★

Una **galga** és un fil metàl·lic molt prim, en ziga-zaga, enganxat a la peça. Si la peça s'estira, el fil s'allarga i s'aprima, i la resistència puja ($R=\rho\,l/S$). La relació és proporcional:

$$\dfrac{\Delta R}{R}=K\cdot\varepsilon$$

on ε és la deformació unitària (tema 43) i **K val prop de 2** en les metàl·liques. El problema són les quantitats. Una deformació normal de l'acer, de 500 milionèsimes, canvia una galga de 350 Ω en **0,35 Ω**. Un multímetre d'aula gairebé no ho veu, i un canvi de temperatura fa el mateix efecte.

La solució és el **pont de Wheatstone**: dues parelles de resistències i una mesura entre els dos punts mitjans. En repòs, les dues branques donen la mateixa tensió i la diferència és **zero**. Així no es mesura un valor gran que canvia molt poc, sinó només el canvi. Amb quatre galgues, dues que s'estiren i dues que s'encongeixen:

$$V_o=V_{cc}\cdot K\cdot\varepsilon$$

Hi ha un segon avantatge. Si puja la temperatura, les quatre canvien igual i el pont **no se n'adona**. Tot el conjunt, en una barra d'alumini amb un forat al mig, és una **cèl·lula de càrrega**, i en tens una a la bàscula de la cuina.

## 5.2 Piezoelèctrics: només per a cops

Un cristall de quars o una ceràmica dona càrrega elèctrica quan el prems. És rapidíssim i no necessita alimentació, i és ideal per a vibracions, cops i sons. Però la càrrega **s'escapa** en pocs segons. Si hi deixes un pes a sobre, el senyal torna a zero. Una bateria electrònica en porta, i una bàscula no en pot portar.

## 5.3 Pressió, nivell i cabal

La **pressió** també es mesura amb una deformació. Els elements clàssics són el **tub de Bourdon**, que es desenrotlla com un matasogres, la **membrana** i la **manxa**. Avui el més comú és una membrana de silici amb galgues gravades a sobre. Cal saber respecte de què es mesura: **absoluta** (respecte del buit), **relativa** (respecte de l'atmosfera) o **diferencial** (entre dos punts). Un **pressòstat** només diu si s'ha passat d'un valor, com el del compressor del taller (tema 61).

El **nivell** es pot deduir de la pressió al fons: $p=\rho\,g\,h$. Amb aigua, cada metre són 9,8 kPa, i la forma del dipòsit no hi té res a veure. També es mesura amb un flotador, amb ultrasons des de dalt o amb un detector capacitiu.

El **cabal** té tres camins habituals: una turbina que fa polsos, un estrenyiment que provoca una caiguda de pressió, on el cabal va amb l'**arrel quadrada**, o la tensió que indueix un líquid conductor quan travessa un camp magnètic.

# ![](img/ic_termometre_D.png){height=0.55cm} 6 · Quina calor i quina llum? ★

::: {custom-style="Clau"}
**★ En una línia:** per a la temperatura, tres noms. **NTC**, barata i molt sensible. **Pt100**, exacta i lineal. **Termoparell**, per a molta calor. Per a la llum, l'**LDR** és lenta i senzilla, i el **fototransistor**, ràpid i sense cadmi.
:::

![](img/temperatura.png){width=16.5cm}

## 6.1 Tres maneres de mesurar la temperatura ★

**NTC.** És un semiconductor: amb la calor s'alliberen càrregues i la resistència **baixa**. La corba és exponencial, i les temperatures s'hi han de posar en **kelvins**:

$$R=R_{25}\cdot e^{\beta\left(\dfrac{1}{T}-\dfrac{1}{298}\right)}$$

Amb una β de 3.950 K, canvia un **4,4 % per grau** a prop de 25 °C. És més de deu vegades el que canvia el platí. És als termòmetres clínics, a les bateries i al motor del cotxe. La seva parenta **PTC** puja de cop en arribar a una temperatura, i per això protegeix motors: quan s'escalfen massa, talla ella sola.

**Pt100.** Un fil o una pel·lícula de platí que val **100 Ω a 0 °C** i 138,5 a 100 °C. Entre aquests dos punts, n'hi ha prou amb una recta:

$$R=R_0\,(1+0{,}00385\cdot T)$$

Està normalitzada (IEC 60751): se'n pot canviar una per una altra sense recalibrar. La classe A s'equivoca com a màxim en **±0,15 °C** a 0 °C, i la B, en ±0,3. El punt feble són els cables. Com que canvia només 0,385 Ω per grau, un cable d'anada i tornada d'1 Ω hi afegeix **2,6 °C** falsos. Per això es connecta amb tres o quatre fils.

**Termoparell.** Dos metalls diferents units per una punta donen una tensió petita, uns 41 µV per grau en el tipus **K** (cromel i alumel). La punta pot ser minúscula, ràpida i aguantar més de 1.000 °C. És als forns, a les calderes i a l'aixeta de gas de la cuina, on manté oberta la vàlvula mentre hi ha flama.

::: {custom-style="Alerta"}
**⚠ El termoparell no mesura una temperatura, sinó una diferència** entre la punta calenta i l'altre extrem, la unió **freda**. Si els borns són a 25 °C i no es compensa, un forn a 800 °C es llegirà uns 25 graus per sota. Per això l'aparell porta sempre un segon sensor a dins, sovint una NTC. I l'efecte es diu **Seebeck**: el de Peltier és el contrari, el que fa fred quan hi passa corrent.
:::

Quan no es pot tocar, com en una peça que gira o en un malalt, hi ha els **infrarojos** (tema 42). I si només cal un sí o un no, la làmina **bimetàl·lica** d'un termòstat antic encara fa la feina sense cap electrònica: dos metalls que es dilaten diferent la fan doblegar fins que obre un contacte.

## 6.2 La llum

L'**LDR** és una pastilla que deixa passar més corrent com més llum rep. Pot anar de centenars de kΩ a les fosques a uns quants centenars d'ohms al sol. És fàcil d'entendre, però lenta (desenes de mil·lisegons), i no serveix per comunicar res.

Hi ha un detall que gairebé cap temari no diu. La majoria d'LDR són de **sulfur de cadmi**, i el cadmi està restringit als aparells elèctrics que es venen a la Unió Europea per la directiva **RoHS** (2011/65/UE). Els fabricants recomanen substituir-les per un **fototransistor**, i sovint n'hi ha prou amb canviar una resistència del circuit (Vishay, nota 84754). A l'aula, les que ja tenim s'aprofiten i, quan es trenquen, van al punt verd.

El **fotodíode** treballa en inversa i deixa passar un corrent minúscul, exactament proporcional a la llum. És el més ràpid, i el que hi ha al final de cada fibra òptica. El **fototransistor** hi afegeix amplificació. Si al fotodíode no li apliques tensió i li poses una càrrega, dona energia: és una **cèl·lula solar**. Els detectors de moviment dels passadissos (**PIR**) no veuen llum visible, sinó els canvis en la calor que irradia un cos. Si et quedes quiet, s'apaga el llum.

# ![](img/ic_resistencia_D.png){height=0.55cm} 7 · Del sensor al controlador ★

::: {custom-style="Clau"}
**★ En una línia:** un controlador només entén **tensió**. Una resistència que canvia necessita un **divisor**; un canvi molt petit, un **pont i un amplificador**; un cable llarg, **4-20 mA**. I un sensor sol, si hi va la vida, necessita **un company**.
:::

## 7.1 El divisor, i com es tria la resistència ★

![](img/divisor.png){width=16.5cm}

El sensor es posa en sèrie amb una resistència fixa i es llegeix el punt mitjà:

$$V=V_{cc}\cdot\dfrac{R}{R+R_{NTC}}$$

Amb la NTC a dalt, més temperatura vol dir més tensió. Si s'intercanvien, passa el contrari. I quina R hi poso? A la dreta hi ha la mateixa NTC amb tres resistències. Amb 1 kΩ, la tensió es mou poc i enganxada a baix. Amb 100 kΩ, enganxada a dalt. Amb **10 kΩ**, igual que el sensor al mig del camp, recorre **2,5 V** i surt gairebé recta. La regla és aquesta: **la resistència fixa ha de valdre el mateix que el sensor al punt que t'interessa.** És la pregunta que més surt en projectes d'Arduino, i gairebé ningú no la sap justificar.

## 7.2 La resta de la cadena

Una galga o un termoparell donen mil·livolts, i cal un **amplificador** (temes 58 i 68). El soroll es treu amb un filtre o fent la mitjana de moltes lectures. El **convertidor A/D** ho fa número: a l'Arduino UNO, 1.024 graons de 4,9 mV (tema 70). Molts sensors actuals ja ho porten tot dins de la mateixa càpsula, i envien la xifra per un bus. És còmode, però amaga justament el que aquest tema vol ensenyar.

A distància, el corrent de **4 a 20 mA** no es perd pel cable, i té una virtut més: com que el mínim és 4, un **0 vol dir cable trencat**. És un sensor que sap dir «no hi soc».

## 7.3 Quan el sensor menteix ★

El 29 d'octubre de 2018 es va estavellar un **Boeing 737 MAX** a Indonèsia, i el 10 de març de 2019, un altre a Etiòpia. Hi van morir **346 persones**. L'avió duia dos sensors de l'angle amb què l'aire troba l'ala. Però el sistema automàtic que baixava el morro **només en llegia un**. A Indonèsia, aquell sensor donava un angle fals. El programa va fer exactament el que li havien manat, una vegada i una altra, i els pilots no van poder dominar-lo (KNKT, informe final, 2019). La correcció posterior compara els dos sensors i, si no coincideixen, no actua. No va ser l'única causa: els informes també assenyalen la formació, el manteniment i la certificació.

La lliçó val per a qualsevol control. Amb **un** sensor no saps si menteix. Amb **dos**, saps que algú menteix. Amb **tres**, saps qui, i pots continuar: és la votació «dos de tres». A petita escala, n'hi ha prou amb una pregunta al programa: **aquest valor és possible?** Una habitació a −273 °C no és freda: té un cable desconnectat.

## 7.4 Quin sensor trio?

Un ordre que funciona: **què** vull saber (n'hi ha prou amb un sí o un no?); **on** ha de viure (aigua, pols, vibració, distància); **amb quina exactitud i rapidesa**; **què passa si falla**; i, al final, el preu, comptant-hi l'electrònica que necessita. Una galga costa pocs euros, però sense amplificador no serveix de res.

# ![](img/ic_xip_D.png){height=0.55cm} 8 · Els sensors avui

::: {custom-style="Clau"}
**★ En una línia:** el sensor s'ha tornat petit, barat i digital, i n'hi ha pertot arreu. La dificultat ja no és mesurar, sinó decidir **què cal mesurar**, i de qui són les dades.
:::

![](img/xifres_avui.png){width=16.5cm}

El 2025 es van vendre uns **33.000 milions de dispositius MEMS**, per 17.100 milions de dòlars, un 7,6 % més que l'any anterior (Yole Group, 2026). Són unes quatre peces per cada habitant de la Terra, i surten a mig dòlar cadascuna. No tots són sensors: també hi ha capçals d'impressora i filtres de ràdio. Però acceleròmetres, micròfons i sensors de pressió en són una bona part. La mateixa consultora preveu uns 24.000 milions de dòlars el 2031.

**Fusió de sensors.** Un sensor sol és mediocre, i uns quants junts es corregeixen. El mòbil barreja acceleròmetre, giroscopi, brúixola i GPS per saber cap on mires. Els cotxes amb ajuda a la conducció combinen càmera i radar, perquè la boira que cega l'una no molesta l'altre.

**Mantenir abans que es trenqui.** Un acceleròmetre enganxat a un motor nota que el rodament comença a vibrar diferent, setmanes abans d'una avaria (tema 46).

**I la privacitat?** Un sensor de CO₂ a l'aula diu si cal obrir la finestra, però també si hi ha gent. Els que hi són favorables hi veuen salut i estalvi. Els que hi tenen recança recorden que les dades es guarden i es creuen. Una pregunta que ajuda: puc resoldre el mateix problema amb un sensor que sàpiga **menys**? Per encendre un llum, un PIR. No cal cap càmera.

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple resolt: la nevera de les vacunes ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una nevera de vacunes ha d'estar entre **2 i 8 °C**. Hi volem una alarma amb una NTC de 10 kΩ a 25 °C (β = 3.950 K, tolerància del 5 %), una resistència de 10 kΩ i un Arduino UNO (5 V, 10 bits). **a)** Quant val la NTC a 2, 5 i 8 °C? **b)** Quina tensió i quin número llegim? **c)** Quina resolució tenim? **d)** I quin error? **e)** Com el corregim, i on posem els límits? **f)** On s'ha de col·locar la sonda?
:::

**a) La resistència.** En kelvins, 5 °C són 278,15. Aplicant la fórmula de l'apartat 6.1 surten **30,2 kΩ** a 2 °C, **25,9 kΩ** a 5 °C i **22,3 kΩ** a 8 °C.

**b) Tensió i número.** Amb la NTC a dalt, a 5 °C:

$$V=5\cdot\dfrac{10}{10+25{,}9}=1{,}39\ \text{V}\;;\;\;N=\dfrac{1{,}39}{5}\cdot 1024\approx 285$$

A 2 °C surten 1,24 V i un 254. A 8 °C, 1,55 V i un 317. Tot el que ens importa passa entre el 254 i el 317.

**c) Resolució.** Són 63 graons per a 6 graus: cada graó és **0,1 °C**. Sembla excel·lent.

**d) Error.** Un 5 % de tolerància a la resistència, amb una NTC que en aquesta zona canvia un 5,1 % per grau, és un error de prop d'**1 °C**. La pantalla pot dir 7,6 quan són 8,6 i les vacunes ja es fan malbé. Tenim deu vegades més resolució que exactitud. A més, la NTC s'escalfa ella mateixa: hi circulen 0,14 mA i dissipa mig mil·liwatt. Si en l'aire puja un grau per cada 2 mW (valor d'exemple), són **0,25 °C** més.

![](img/exemple.png){width=16.5cm}

**e) Correcció.** Un got amb gel picat i aigua és un patró gratuït: **0 °C**, i a prop d'on treballem. S'hi posa la sonda, s'apunta la resistència mesurada, i el programa la fa servir com a punt de partida de la fórmula, amb 273 K, en lloc dels 10 kΩ a 298 K del catàleg. L'error de la tolerància gairebé desapareix. L'autoescalfament es redueix alimentant el divisor només quan es llegeix. Amb un marge de mig grau per al que quedi, l'alarma ha de saltar a **2,5 i a 7,5 °C**, i no a 2 i a 8.

**f) On va la sonda?** Si és a l'aire, a tocar de la porta, saltarà cada cop que algú obri. Volem la temperatura de les **vacunes**. Per això les sondes professionals van dins d'un flascó amb glicol: triguen a escalfar-se el mateix que un vial. Aquí un sensor lent és **millor**. El millor sensor és el que respon com el que vols protegir.

::: {custom-style="Clau"}
**★ Conclusió:** els decimals els posa el convertidor, i la veritat, el calibratge. Un got de gel ha fet més per aquest termòmetre que un convertidor de 16 bits. I cal una última línia de codi: si el número és 0 o 1.023, no fa ni fred ni calor. S'ha trencat un cable, i també és una alarma.
:::

**Variant per a l'ESO (3r o 4t): el termòmetre del got de gel.** Amb la mateixa NTC i un multímetre, l'alumnat mesura la resistència en gel, a l'aire i dins del puny, amb un termòmetre de referència al costat. Dibuixa els punts i descobreix que **no fan una recta**. Després munta el divisor amb 1 kΩ, 10 kΩ i 100 kΩ, i apunta quant es mou la tensió entre el gel i la mà. Tria la millor sense haver sentit la paraula «sensibilitat», i llavors se li dona nom.

**Variant de batxillerat: pesar un gram.** Una cèl·lula de càrrega de 5 kg dona **1 mV per volt** d'alimentació a plena càrrega. Amb 5 V, són 5 mV per a 5 kg: **1 µV per gram**. L'Arduino, amb graons de 4,9 mV, veu un sol graó en tot el camp. Cal un guany d'uns 1.000 per aprofitar-lo, i llavors cada graó val 5 g. Amb un convertidor de bàscula com l'HX711, de 24 bits i amb un soroll d'uns 50 nV segons el fabricant, el límit baixa a unes **centèsimes de gram** sobre el paper. A la pràctica manen la deriva i el fregament de la taula. La pregunta de debat: per què anunciar 24 bits si els últims només són soroll?

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Abans del cop» → avaluació i DUA → seguretat. L'alumnat de 4t construeix un avisador d'obstacles, i descobreix que un abric penjat és **invisible**.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE5**, crit. 5.3: automatitzar processos i objectes amb robots i sistemes de control | *Pensament computacional, programació i robòtica*: sistemes de control programat, físics o simulats |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1 i 4.2: sistemes automàtics, amb sentit crític. **CE5**, crit. 5.4 | *Pensament computacional, automatització i robòtica*: controladors, **sensors** i actuadors |
| **Tecnologia i Enginyeria I i II, batxillerat** (Decret 171/2022) | **I:** CE4, crit. 4.3 (circuits) i CE5, crit. 5.1 i 5.2 (control i robòtica). **II:** CE5, crit. 5.1 (llaç obert i tancat) | *Automatització* · *Sistemes elèctrics i electrònics* |

És a **4t d'ESO** on el decret posa els sensors pel seu nom. **Progressió.** A 1r i 2n, sensors de sí o no amb blocs. A 3r, valors analògics i llindars. A 4t, calibratge i fiabilitat. A batxillerat, pont, amplificador i llaç tancat. **Interdisciplinarietat:** Matemàtiques (la recta de calibratge, l'exponencial de la NTC), Física (ones, resistència) i Biologia (els receptors de la pell són transductors).

## 10.2 Mini situació d'aprenentatge: «Abans del cop» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** el bastó blanc troba el que hi ha a terra, però no una finestra oberta ni una branca a l'alçada de la cara. Cada equip construeix un **avisador per portar al pit** que vibri més de pressa com més a prop és l'obstacle, i l'entrega amb una **fitxa tècnica honesta**: què veu i què no.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Escoltar (1 s) | Conversa amb una persona cega o amb baixa visió. Què li fa nosa? Què no vol? | CE1 · 1.1 |
| 2 Calibrar (2 s) | HC-SR04 davant d'una paret a cinc distàncies. Recta de calibratge i error | *Automatització*: sensors |
| 3 Construir (2 s) | Codi amb llindars i mitjana, motor de vibració amb transistor, caixa i corretja | CE2 · 2.2 · CE5 · 5.4 |
| 4 Enganyar (2 s) | Cada equip busca com **enganyar** l'avisador d'un altre. Milloren el codi | CE2 · 2.3 · CE4 · 4.1 |
| 5 Entregar (1 s) | Demostració a la persona convidada, amb la fitxa tècnica | CE4 · 4.2 |

**Els números del repte.** Caminant a 1,2 m/s, si avisa a 1,5 m, queden 1,25 s per aturar-se. El fabricant demana uns 60 ms entre mesures, i en aquest temps s'avancen 7 cm: va sobrat. A 1,5 m, el con de 15° fa uns **40 cm** d'ample. Cobreix el pit, però no els dos costats.

![](img/eco.png){width=16.5cm}

**El moment clau** és a la fase 4. Davant de la paret, l'avisador és perfecte. Llavors algú hi penja un abric de llana i el motor **calla**. La roba s'ha menjat el so. Un altre equip hi posa un cartró inclinat i passa el mateix: l'eco ha rebotat cap al sostre. Miren el codi i troben la línia culpable: «si no hi ha eco, distància màxima». És a dir, camí lliure. El sensor deia «no ho sé», i el programa ho havia traduït per «endavant». Els equips hi afegeixen un **tercer estat**, amb una vibració diferent. És el mateix zero viu del 4-20 mA, i la mateixa lliçó del 737 MAX, amb un abric.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: calibratge (taula, recta i error), construcció, resposta a les proves d'engany i **honestedat de la fitxa tècnica**. Un avisador que falla amb la roba i ho diu val més que un que falla i ho calla. Pregunta final individual: «el sensor marca 400 cm: digues dues coses que poden estar passant».

**DUA.** Hi ha dues versions del codi, amb blocs i amb text, i una base amb buits. La recta es pot fer a mà o amb full de càlcul. Els rols giren: sensor, codi, caixa i proves. L'avisador s'ajusta a cossos diferents i es fa servir sense veure-hi. **Ampliació:** corregir la velocitat del so amb una NTC, o afegir-hi un segon sensor i decidir què fer quan no coincideixen.

**Context local.** Es pot provar en un carrer de Caldes de Montbui amb tendals i terrasses, i enviar a l'Ajuntament un mapa dels obstacles a l'alçada del cap. La visita es pot demanar a una entitat de persones cegues.

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ No substitueix el bastó.** És un prototip escolar i es diu des del primer dia. **Ningú no camina amb els ulls tapats** per provar-lo si no és en un espai buit, amb un company al costat i sense escales. **Elèctrica:** 5 V per USB o amb una bateria protegida, mai 230 V. El motor va amb transistor i díode, no directament al pin. **Calor:** les proves amb NTC es fan amb gel i aigua tèbia, no bullent. **Soldadura:** ulleres, suport i ventilació. **LDR amb cadmi:** no es llimen ni es trenquen, i van al punt verd. **Dades:** no es grava ningú. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Un sensor canvia, i nosaltres ho traduïm. Amb quatre preguntes, **hi és?, on és?, quant empeny?, quina calor i quina llum?**, es recorren gairebé tots. Amb un divisor, un pont o un corrent de 4 a 20 mA, el canvi arriba al controlador. Però la part difícil no és als catàlegs. És saber quant s'equivoca, quant triga i què diu quan no en sap res. A l'aula, el dia que un abric de llana fa callar l'avisador, l'alumnat aprèn a desconfiar d'una pantalla. I això serveix molt més enllà de la tecnologia.
:::

Connecta amb els temes 42 (mesura i error), 57 i 58 (components i amplificació), 62 (codi Gray), 64 (rebots i comptadors), 65 (llaç tancat), 67 i 68 (comparadors i adaptació), 69 (actuadors), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Yole Group, *Status of the MEMS Industry 2026* · ifm electronic, factors de correcció dels detectors inductius · IEC 60751, toleràncies de la Pt100, a través de TC Direct i RS · full de dades de l'HC-SR04 · Vishay, nota d'aplicació 84754, i Directiva 2011/65/UE (RoHS), per a les LDR de cadmi · KNKT (Indonèsia), informe final del vol JT610 (octubre de 2019), a través de la premsa.

**Valors de manual, sense consulta nova:** corba del termoparell K, factor K de les galgues, sensibilitat de la dinamo tacomètrica i de l'LM35, soroll de l'HX711. Els valors de la NTC són calculats amb la fórmula. L'interval de 2 a 8 °C és l'habitual per a vacunes refrigerades. La dissipació de 2 mW per grau és un valor d'exemple.

**Llibres de consulta:** Pallàs Areny, *Sensores y acondicionadores de señal* · Creus, *Instrumentación industrial* · Horowitz i Hill, *The Art of Electronics*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T5/Tema 66, contrastat amb T1 i amb la versió en català (Tcat/Tema 66-1). Dels temes ja fets s'aprofiten la mesura i l'error (42), les resistències variables (57), el codi Gray (62), els rebots (64) i les entrades del controlador (70).

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El termoparell es basa en els efectes Peltier i Thomson (T1 i T5) | L'efecte que es mesura és el de **Seebeck** |
| La tensió del termoparell és proporcional «a la temperatura» (T1 i Tcat) | Depèn de la **diferència** amb la unió freda |
| Si s'aplica tensió a un termoparell hi ha «transferència de tensió» (Tcat) | Hi ha transferència de **calor**: és l'efecte Peltier |
| RTD vol dir *resistance temperature control* (Tcat) | *Resistance temperature **detector*** |
| Els capacitius són «poc utilitzats i poc fiables» (Tcat) | Són a cada **pantalla tàctil** i a molts acceleròmetres |
| La radiació òptica té d'1 a 10 mm de longitud d'ona (T1) | La visible va de **0,38 a 0,75 µm**. L'infraroig comença tot seguit |
| Les fotocèl·lules industrials porten una LDR (T1) | Porten **fotodíode o fototransistor**: l'LDR és massa lenta |
| L'encoder incremental dona codi Gray o BCD (T1) | El Gray és de l'**absolut**. L'incremental dona polsos |
| Sincros i resolvers són «els més emprats» (T5) | Ho són els **encoders**. El resolver queda per a ambients durs |
| El varistor surt a la llista de transductors (Tcat) | Depèn de la tensió: és una **protecció** |
| Cap menció dels MEMS, dels sensors amb bus, del cadmi ni de la redundància | Apartats 4.4, 6.2, 7 i 8 |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **65 Sistemes de control** | El sensor al llaç tancat (1) · retard del sensor (2) · redundància (7.3) |
| **67 Comparadors** | Divisor amb NTC (7.1) · pont de Wheatstone (5.1) |
| **68 Adaptació de senyals** | Galgues i cèl·lula de càrrega (5.1 i 9) · 4-20 mA (7.2) |
| **69 Actuadors** | Potenciòmetre del servo i encoder (4.1 i 4.2) |
| **52 Calefacció** | Termòstat bimetàl·lic, NTC i Pt100 (6.1) |
| **50 Electrodomèstics** | Bàscula, pressòstat i termoparell de la cuina (5 i 6) |
| **Part pràctica** | Divisor amb NTC (7.1 i 9) · pont de galgues (5.1) · encoder (4.2) |
