# Tema 68 · Dossier de consulta

*Amplificació i adaptació de senyals en els circuits de control · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. El sensor és al tema 66, i l'operacional per dins, al 58. Aquí parlem del **camí** entre el sensor i el programa, i del camí de tornada.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: un xiuxiueig en una festa.** Algú et diu un número a cau d'orella, enmig de la música. Què fas? T'hi acostes sense espantar-lo (**escolta**). Li demanes que ho digui més fort (**amplia**). Et tapes l'altra orella (**neteja**). Ho crides a un amic que és a l'altra punta (**envia**). Ell ho apunta (**anota**). I tot seguit actua (**respon**). Sis verbs, sis apartats.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_veu_D.png){height=0.55cm} 1 · Introducció: un xiuxiueig en una festa ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *entre el que diu el sensor i el que entén el programa hi ha un camí, i a cada pas es pot perdre el missatge.* Adaptar un senyal és portar-lo fins al final **sense canviar-ne el significat**. Fer-lo gran és la part fàcil. Que continuï sent veritat és la difícil.
:::

Una bàscula electrònica pesa una poma, i el sensor respon amb uns quants microvolts. Al mateix cable hi ha el brunzit de la xarxa elèctrica, que pot ser mil vegades més gran. A l'altre extrem espera un xip que només distingeix canvis de cinc mil·livolts. El sensor diu la veritat, el xip és capaç d'entendre-la, i tot i això no es poden parlar. Els falta algú al mig.

Aquest algú és el **circuit de condicionament**. Al camí de tornada passa el contrari: el programa decideix «obre la vàlvula», però una pota del microcontrolador dona uns quants mil·liamperes, i la vàlvula en vol mil. Allà també cal algú al mig, ara amb força.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa del tema. Les caixes fosques són les peces dels altres temes: el sensor (66), el controlador (70) i l'actuador (69). Les de colors són les nostres. Segueix les fletxes i tindràs un **llaç tancat** complet (tema 65).

## 1.1 Per què no connectar-ho directament? ★

Hi ha cinc motius, i cadascun demana una peça diferent:

- El senyal és **massa petit** o no omple el camp del receptor. Cal amplificar.
- El sensor és **massa feble**, i l'aparell que el mesura li roba la tensió. Cal adaptar la impedància.
- Hi ha **soroll** barrejat. Cal apantallar i filtrar.
- El senyal és **d'una altra mena**: una resistència, un corrent, una freqüència, una càrrega. Cal convertir-lo.
- El receptor parla en **números**. Cal un convertidor analògic-digital.

L'ordre importa, i més endavant veurem per què: qui amplifica abans de netejar, també amplifica la brutícia.

## 1.2 Una mica d'història

La indústria va fer la primera xarxa de senyals amb **aire**. Els controladors pneumàtics enviaven la mesura com una pressió d'entre 3 i 15 psi (de 0,2 a 1 bar). No començaven per zero, i això tenia una gràcia: si la pressió desapareixia del tot, s'havia rebentat un tub. El **4-20 mA** és la mateixa idea amb electrons.

Els números van arribar pel telèfon. El **1937**, l'enginyer Alec Reeves, que treballava a París, va imaginar que la veu es podia enviar com una llista de xifres i que el soroll del camí deixaria d'importar. La teoria de quantes xifres calen ja l'havia començat Harry **Nyquist** el 1928, i Claude **Shannon** la va tancar el 1949. La idea de Reeves va haver d'esperar el transistor, i avui és a cada trucada.

# ![](img/ic_orella_D.png){height=0.55cm} 2 · Escolta: adaptar impedàncies ★

::: {custom-style="Clau"}
**★ En una línia:** mesurar una tensió és connectar-hi una resistència, i això ja la canvia. Perquè el canvi no es noti, qui escolta ha de tenir una impedància d'entrada **cent vegades més gran** que la del sensor.
:::

![](img/impedancia.png){width=16.5cm}

Qualsevol sensor es pot dibuixar com una font ideal $V_s$ amb una resistència interna $R_s$ (Thévenin, tema 55). L'aparell que el llegeix té una resistència d'entrada $R_i$. Juntes formen un divisor de tensió que ningú no ha dibuixat a l'esquema:

$$V=V_s\cdot\dfrac{R_i}{R_s+R_i}$$

Si les dues valen el mateix, arriba **la meitat** del senyal. Amb un factor 10 encara se'n perd un 9 %. Amb un factor 100, un 1 %. D'aquí surt la regla del quadre.

El cas extrem és l'**elèctrode de pH**. Dona uns 59 mV per cada unitat de pH, que no és poc. Però és una membrana de vidre, i la seva resistència interna pot ser de cent milions d'ohms. Un multímetre corrent en té deu milions. Si hi poses les puntes, veus un 9 % de la tensió real. L'elèctrode no està espatllat: l'has fet callar en preguntar-li.

## 2.1 El seguidor: copiar sense tocar ★

La solució és un **seguidor de tensió**, un operacional amb la sortida connectada a l'entrada negativa (tema 58). El guany és 1 i sembla que no faci res. Però l'entrada no demana gairebé corrent, i la sortida en pot donar. És un intèrpret: escolta en veu baixa i repeteix en veu alta exactament el mateix. Amb transistors, aquesta feina la fa el **col·lector comú**.

També el necessites davant d'un Arduino. L'entrada analògica carrega un condensador petit cada cop que llegeix, i el fabricant del xip recomana fonts de **10 kΩ o menys** (ATmega328P, full de dades). Amb un divisor de resistències d'un megaohm, la lectura es barreja amb la de l'entrada anterior. Molts projectes d'aula que «ballen» tenen aquest problema, i no cap avaria.

## 2.2 Quan sí que han de ser iguals

::: {custom-style="Alerta"}
**⚠ «Adaptar impedàncies» no vol dir sempre igualar-les.** Per transmetre **tensió**, l'entrada ha de ser molt més gran que la sortida. Per transmetre **corrent**, molt més petita. Només s'igualen quan es vol la màxima **potència** o quan el senyal és d'alta freqüència i el cable és llarg.
:::

La màxima transferència de potència es dona quan càrrega i font tenen la mateixa resistència, i llavors la meitat de l'energia es perd dins de la font. En una antena de televisió compensa, perquè el senyal és minúscul i no se'n vol perdre ni una engruna. A més, amb cables llargs i freqüències altes, una impedància diferent fa **rebotar** l'ona, com un eco. Per això el cable d'antena és de 75 Ω, i l'endoll també. En una bateria seria un desastre.

El **transformador** també adapta impedàncies, amb el quadrat de la relació d'espires, i a sobre aïlla. Però no deixa passar el corrent continu. Una temperatura que canvia un grau cada hora no hi passaria mai.

# ![](img/ic_triangle_D.png){height=0.55cm} 3 · Amplia: just el que cal ★

::: {custom-style="Clau"}
**★ En una línia:** el guany no es tria «ben gran», sinó dividint el camp que vol el receptor pel que dona el sensor. I amb sensors petits no s'amplifica una tensió, sinó una **diferència** entre dues.
:::

## 3.1 Quin guany necessito? ★

El guany és una divisió:

$$G=\dfrac{\Delta V_{receptor}}{\Delta V_{sensor}}$$

Si un sensor va de 0 a 50 mV i el convertidor admet de 0 a 5 V, el guany ideal és 100. Amb un guany de 20 només s'aprofita una cinquena part dels graons. Amb un de 200, a mig camp la sortida arriba al límit de l'alimentació i ja no es mou: està **saturada**. És pitjor, perquè el número que surt sembla normal. Per prudència es deixa un marge del 10 o el 20 %.

Moltes vegades el senyal no comença a zero. Un sensor pot donar d'1 a 3 V i el receptor voler de 0 a 5. Llavors cal **restar** primer i multiplicar després. Els tècnics en diuen ajustar el **zero** i l'**abast** (*span*). Als matemàtics els sona més $y=mx+n$: són l'ordenada a l'origen i el pendent d'una recta. És un dels llocs on la funció afí serveix de debò per a alguna cosa.

## 3.2 Els muntatges, en dues ratlles

El desenvolupament és al tema 58. Aquí només cal saber quin triar:

| Muntatge | Guany | Quan el trio |
|------------------|------------------------|------------------------------------------|
| **Seguidor** | $1$ | Sensor feble que no es pot carregar |
| **No inversor** | $1+\dfrac{R_2}{R_1}$ | Una sola tensió respecte de massa. No carrega el sensor |
| **Inversor** | $-\dfrac{R_2}{R_1}$ | Sumar senyals o convertir corrent en tensió. L'entrada val $R_1$ |
| **Diferencial** | $\dfrac{R_2}{R_1}$ | Restar dues tensions sense gaires exigències |
| **Instrumentació** | $1+\dfrac{2R}{R_G}$ | Ponts de galgues, termoparells, senyals del cos |

Amb l'inversor sense $R_1$ s'obté un convertidor de **corrent a tensió**: $V_o=-R\,I$. És el que hi ha darrere de cada fotodíode. Si a la realimentació s'hi posa un condensador, el circuit converteix **càrrega** en tensió, que és el que demana un sensor piezoelèctric.

## 3.3 L'amplificador d'instrumentació ★

Un pont de Wheatstone (tema 66) té dues sortides. Alimentat a 5 V, totes dues són a prop de 2,5 V, i la informació és la diferència: uns quants mil·livolts. La part comuna es diu **mode comú**, i no ens interessa gens. I el brunzit de la xarxa? Entra igual pels dos cables, i per tant també és mode comú.

![](img/instrumentacio.png){width=16.5cm}

Els dos operacionals d'entrada escolten sense carregar el pont, i el tercer resta. El resultat és

$$V_o=\left(1+\dfrac{2R}{R_G}\right)(V_2-V_1)$$

Amb un operacional sol també es pot restar, però té dos defectes. L'entrada carrega el sensor, i per canviar el guany s'han de tocar dues resistències alhora i mantenir-les idèntiques. Aquí n'hi ha prou amb **una**, $R_G$. Per això es ven fet en una càpsula de vuit potes, com l'**AD620** o l'**INA826**, amb les resistències internes ajustades a la fàbrica.

La qualitat es mesura amb el **rebuig del mode comú**:

$$CMRR=20\log\dfrac{A_d}{A_c}$$

on $A_d$ és el guany de la diferència, i $A_c$, el de la part comuna. Els números expliquen per què importa. Suposem 5 mV útils i 1 V de brunzit comú. Amb un restador fet amb resistències del calaix i un rebuig de 40 dB, el brunzit equival a **10 mV** a l'entrada: el doble que el senyal. Un AD620 amb guany 100 en garanteix **110 dB** com a mínim (Analog Devices, full de dades), i el brunzit queda en 3 µV. No hi ha gaires casos en què un xip de pocs euros millori una mesura tres mil vegades.

::: {custom-style="Memoria"}
**◆ Dues persones en un vaixell.** Per saber qui és més alt no cal saber a quina altura és el mar. Les onades els pugen i els baixen a tots dos alhora. L'amplificador d'instrumentació mira només la diferència entre els dos caps.
:::

## 3.4 El que espatlla un bon amplificador

- **Offset.** Amb les dues entrades iguals, la sortida no és exactament zero. Un operacional corrent com l'LM358 té un error d'uns 2 mV a l'entrada. Amb un guany de 100, són 0,2 V a la sortida, sense que hi hagi cap senyal.
- **Deriva.** L'offset canvia amb la temperatura. Un offset fix es resta una vegada. Una deriva s'ha de tornar a restar cada dia.
- **Amplada de banda.** El producte del guany per la banda és constant (tema 58). Demanar molt guany vol dir renunciar a la rapidesa.
- **Soroll propi.** Qualsevol resistència en fa, i no hi ha manera d'evitar-lo del tot.

::: {custom-style="Clau"}
**★ La regla d'or de la cadena:** el guany multiplica tot el que hi ha **abans**. Un error petit a l'entrada de l'amplificador es fa gran, i el mateix error després del guany gairebé no compta. Per això el primer amplificador és el que ha de ser bo, i s'ha de posar **tan a prop del sensor com es pugui**.
:::

# ![](img/ic_filtre_D.png){height=0.55cm} 4 · Neteja: que no entri, i si entra, fora ★

::: {custom-style="Clau"}
**★ En una línia:** el millor filtre és no deixar entrar el soroll: **trenar, apantallar i una sola massa**. El que hagi entrat es treu amb un filtre, sempre que tingui una freqüència diferent de la del senyal. I tot filtre es paga amb **retard**.
:::

## 4.1 Per on entra el soroll ★

El soroll no apareix del no-res. Té una font, un camí i una víctima, i se'l pot aturar en qualsevol dels tres llocs.

- **Pel camp elèctric.** Dos cables propers formen un condensador. Es combat amb una **pantalla** metàl·lica connectada a massa.
- **Pel camp magnètic.** El corrent d'un motor crea un camp, i el camp indueix una tensió a l'espira que formen l'anada i la tornada del nostre cable. Es combat **trenant** els dos fils: a cada mitja volta el signe de la tensió s'inverteix, i els errors s'anul·len de dos en dos.
- **Per la massa.** Si el sensor i el controlador estan connectats a terra en dos punts diferents, entre els dos hi pot haver una petita tensió, i per la pantalla circula corrent. És el **bucle de massa**, el brunzit de tants equips de so. Es combat amb **un sol punt** de connexió a terra.
- **Per l'alimentació.** Quan un motor arrenca, la tensió de tota la placa baixa. Es combat amb fonts separades i un condensador petit al costat de cada xip.

Si res d'això no n'hi ha prou, queda l'**aïllament galvànic**. Un optoacoblador passa el senyal amb llum, i entre els dos costats no hi ha cap cable. És obligat quan a l'altra banda hi ha una persona, com en un electrocardiògraf.

## 4.2 El filtre passabaix ★

![](img/filtre.png){width=16.5cm}

La temperatura d'una sala o el pes d'un dipòsit canvien a poc a poc. El brunzit de la xarxa va i ve cinquanta vegades cada segon. Com que tenen velocitats tan diferents, es poden separar. Una resistència i un condensador en tenen prou:

$$f_c=\dfrac{1}{2\pi RC}\;;\;\;\dfrac{V_o}{V_i}=\dfrac{1}{\sqrt{1+(f/f_c)^2}}$$

A la **freqüència de tall** $f_c$ queda un 0,707 del senyal, que són −3 dB. Amb 10 kΩ i 10 µF, el tall és a **1,6 Hz**, i del brunzit de 50 Hz només en passa un **3 %**.

El preu es veu a l'esquerra de la imatge. La constant de temps $RC$ és de 0,1 s, i el filtre triga mig segon a creure's un canvi que ja ha passat. Si es volgués un tall deu vegades més baix, trigaria cinc segons. **Filtrar és esperar.** En una pantalla no passa res. Dins d'un llaç de control, un retard pot fer oscil·lar el sistema (tema 65). Un filtre exagerat no és prudència, és conduir mirant pel retrovisor.

## 4.3 Els altres tres, i els digitals

- **Passaalt.** Deixa passar els canvis ràpids i treu el continu. És el d'un micròfon.
- **Passabanda.** Només un interval. És el de sintonitzar una emissora.
- **Eliminabanda.** Ho deixa passar tot menys un interval. Serveix per treure els 50 Hz quan el senyal útil va més de pressa, com el del cor.

Un filtre **passiu** només té resistències, condensadors i bobines: és barat i no necessita alimentació, però atenua i es veu afectat pel que hi connectes. Un d'**actiu** hi afegeix un operacional: pot amplificar i no nota la càrrega. Cada condensador afegit fa el tall més sobtat, i per això se'n parla de filtres de primer **ordre**, de segon i així successivament.

També es pot filtrar **amb el programa**. La mitjana de $N$ lectures redueix el soroll aleatori en un factor $\sqrt{N}$: amb 100 lectures, deu vegades menys. I hi ha un truc bonic. Si les lectures es reparteixen al llarg de **20 ms exactes**, que és un cicle de la xarxa, el brunzit de 50 Hz suma tant per dalt com per baix i s'anul·la. Però hi ha un soroll que cap programa no pot treure, i és el de l'apartat 6.2.

# ![](img/ic_cable_D.png){height=0.55cm} 5 · Envia: que arribi lluny ★

::: {custom-style="Clau"}
**★ En una línia:** de prop, tensió. De lluny, **corrent**, perquè és el mateix a tot el cable. El bucle de **4-20 mA** porta la mesura, alimenta el sensor i avisa si el fil es trenca, tot amb **dos cables**.
:::

![](img/bucle.png){width=16.5cm}

## 5.1 Per què en corrent? ★

Una tensió que viatja per un cable arriba amb la caiguda del cable i amb tot el soroll que ha recollit. En canvi, en un circuit sèrie el corrent és igual a tot arreu (Kirchhoff). Si el transmissor en deixa passar 12 mA, al final n'hi ha 12, tant si el cable fa dos metres com dos-cents. Al receptor, una resistència de **250 Ω** el converteix en una tensió d'1 a 5 V.

La lectura és una recta. Per a un camp de mesura de $x_{min}$ a $x_{max}$:

$$I=4+16\cdot\dfrac{x-x_{min}}{x_{max}-x_{min}}\ \text{mA}$$

Fins on arriba? El transmissor necessita uns 10 V per funcionar, i la font en dona 24. Amb 20 mA, en queden per a 700 Ω. Se'n descompten els 250 del receptor, i n'hi ha 450 per al cable. Amb fil de coure de 0,5 mm², cada 100 metres d'anada i tornada són 7 Ω. Sobre el paper, més de **sis quilòmetres**.

## 5.2 El zero que no és zero ★

Com que la mesura més baixa val 4 mA, un corrent de 0 només pot voler dir una cosa: **avaria**. La recomanació **NAMUR NE 43**, que segueixen molts fabricants, ho concreta. De 3,8 a 20,5 mA és una mesura. Per sota de **3,6** o per sobre de **21**, l'aparell està dient que no funciona. L'interval del mig evita malentesos.

Els 4 mA de base tenen una segona utilitat: alimenten l'electrònica del transmissor. Per això en calen dos cables i no quatre.

::: {custom-style="Memoria"}
**◆ El silenci també ha de voler dir alguna cosa.** Si «tot va bé» i «m'he mort» sonen igual, el sistema és perillós. És la mateixa lliçó de l'abric invisible del tema 66 i de l'estat segur del 69.
:::

## 5.3 Normalitzar i convertir

Que tothom faci servir els mateixos camps té un avantatge enorme: un sensor de pressió d'una marca es pot connectar a un autòmat d'una altra. Els **senyals normalitzats** més habituals són 4-20 mA, 0-10 V i, en pneumàtica, de 0,2 a 1 bar. El pas d'un a l'altre el fan convertidors: tensió a corrent, corrent a pressió (els **I/P**, que encara mouen moltes vàlvules), freqüència a tensió.

Avui cada cop més sensors envien directament **números** per un bus. De curta distància, dins d'una placa: I²C o SPI. De llarga: RS-485, CAN o Ethernet industrial. Un número arriba bé o no arriba, i el soroll no el va desgastant pel camí. El bucle de corrent, però, no s'ha mort. El protocol **HART** hi suma un petit to digital: la mesura viatja en analògic, i el diagnòstic, a sobre del mateix fil.

# ![](img/ic_graons_D.png){height=0.55cm} 6 · Anota: del volt al número, i a l'inrevés ★

::: {custom-style="Clau"}
**★ En una línia:** un convertidor A/D fa dues trampes. Només mira **de tant en tant** (mostreig) i només pot dir **certs valors** (quantificació). La primera es domina mirant més de dues vegades per cicle, i la segona, amb més bits.
:::

![](img/adc.png){width=16.5cm}

## 6.1 Quants bits? ★

Amb $n$ bits hi ha $2^n$ graons. El número que surt és

$$N=\dfrac{V}{V_{ref}}\cdot 2^n\;;\;\;\Delta V=\dfrac{V_{ref}}{2^n}$$

arrodonit per sota. Cada bit nou **parteix el graó per la meitat**. Amb 5 V i 10 bits, com a l'Arduino UNO clàssic, són 4,9 mV. Amb 24 bits, 0,3 µV, però a aquesta escala el soroll del mateix circuit ja és més gran que el graó. Els últims bits existeixen, però només diuen soroll.

Mentre el convertidor treballa, l'entrada no s'ha de moure. D'això se n'ocupa el circuit de **mostreig i retenció**: un interruptor i un condensador que fan una foto de la tensió i la guarden fins que s'acaba el càlcul.

I què passa si el senyal surt del camp? El número es queda clavat al màxim, i de vegades el xip es crema. Si el que desborda és un nombre dins del programa, pot ser pitjor: així es va perdre el primer Ariane 5 (tema 70).

## 6.2 Cada quan? Nyquist i el brunzit disfressat ★

![](img/alias.png){width=16.5cm}

A les pel·lícules, les rodes d'una diligència sembla que girin enrere. La càmera fa 24 fotos per segon, i entre foto i foto la roda ha fet gairebé una volta. A un convertidor li passa el mateix. Si mira 45 vegades per segon un brunzit de 50 Hz, els punts dibuixen una ona perfecta de **5 Hz**, que no existeix. És l'**aliàsing**. El teorema del mostreig diu com evitar-ho:

$$f_{mostreig}>2\,f_{max}$$

::: {custom-style="Alerta"}
**⚠ L'aliàsing no es pot arreglar després.** Un cop mostrejat, els punts d'un brunzit de 50 Hz i els d'una ona de 5 Hz són **idèntics**. Cap programa no els pot distingir. Per això el filtre passabaix va **abans** del convertidor, i ha de ser analògic. En diuen filtre *antialiàsing*.
:::

El doble és el límit teòric. A la pràctica es mostreja entre cinc i deu vegades més de pressa. El so d'un disc compacte es mostreja a 44.100 Hz perquè hi sentim fins a 20.000, amb un petit marge per al filtre.

## 6.3 Quatre maneres de fer un número

- **Flaix.** Un comparador per a cada graó (tema 67). Respon a l'instant, però amb 8 bits en calen **255**. És als oscil·loscopis.
- **Aproximacions successives (SAR).** Juga a endevinar el número. És més gran que la meitat? I que tres quartes parts? Amb 10 bits, deu preguntes. És el de l'Arduino i el de gairebé tots els microcontroladors.
- **Doble rampa.** Carrega un condensador amb el senyal i cronometra com es descarrega. És lent i molt exacte, i si la càrrega dura un nombre enter de cicles de xarxa, anul·la els 50 Hz. És el dels multímetres.
- **Sigma-delta.** Mira amb pocs bits, però milers de vegades, i en fa la mitjana. És el de les bàscules i el de l'àudio.

La regla general és que **velocitat i resolució es paguen l'una amb l'altra**.

## 6.4 El camí de tornada: el D/A ★

El convertidor **digital-analògic** agafa un número i en fa una tensió: $V_o=V_{ref}\cdot N/2^n$. La manera evident és una resistència per a cada bit, cadascuna el doble que l'anterior, i sumar-ne els corrents. Amb 8 bits, però, la més gran ha de ser 128 vegades la més petita, i qualsevol tolerància ho fa malbé. La xarxa en escala **R-2R** ho resol amb només **dos valors**: cada graó de l'escala divideix el corrent per dos. És un d'aquells circuits que es demostren a la pissarra amb associacions de resistències, i sempre fan bona impressió.

La majoria de microcontroladors barats no porten D/A. Fan **PWM**, obren i tanquen molt de pressa, i un filtre RC o la mateixa inèrcia del motor en treu la mitjana.

# ![](img/ic_aixeta_D.png){height=0.55cm} 7 · Respon: donar força a l'ordre ★

::: {custom-style="Clau"}
**★ En una línia:** el senyal del controlador té la informació, però no la potència. L'amplificador final l'agafa d'una font i la dosifica. Pot fer-ho **mig obert**, amb fidelitat i calor, o **tot o res**, amb rendiment.
:::

![](img/potencia.png){width=16.5cm}

Al principi de la cadena no volíem gastar gens de corrent. Al final en volem molt. Una pota d'Arduino treballa bé fins a uns 20 mA, i un motoret en demana mil. Aquesta és l'altra meitat del títol del tema, i sovint s'oblida.

**Lineal.** El transistor treballa a mig obrir i es queda la tensió que sobra. Per donar 6 V i 1 A des d'una font de 12 V, crema tants watts com n'aprofita. La sortida és neta, i s'usa en so i en instruments (classes A i AB, tema 58).

**Commutat.** El transistor o està obert o està tancat, i la potència es regula amb el temps que passa en cada estat. Amb una caiguda de 0,2 V quan condueix, perd dues dècimes de watt mentre està encès. És el que hi ha en un variador, en un carregador i en la classe D. A canvi, commutar molt de pressa **fa soroll elèctric**, que torna a entrar per l'apartat 4.

**Amb què es fa?** Depèn de la càrrega. **MOSFET** o transistor per a corrent continu. **Relè** si s'ha d'obrir i tancar poques vegades. **Triac** o relè d'estat sòlid per a la xarxa. **Convertidor I/P i vàlvula** quan la força l'ha de fer l'aire. Els temaris clàssics hi afegeixen l'**amplificador magnètic**, una bobina amb nucli saturable que va governar màquines grans abans dels tiristors. El detall de cada un és als temes 59, 60 i 69.

::: {custom-style="Memoria"}
**◆ La cadena té forma de rellotge de sorra.** Als dos extrems hi ha el món, amb quilos i graus. Al coll, al mig, només hi passen números. A l'entrada es treballa amb microwatts i importa la **fidelitat**. A la sortida es treballa amb watts i importa el **rendiment**. Qui dissenya les dues puntes amb el mateix criteri s'equivoca en una.
:::

# ![](img/ic_xip_D.png){height=0.55cm} 8 · L'adaptació de senyals avui

::: {custom-style="Clau"}
**★ En una línia:** tota la cadena cap en un xip de mig centímetre. Muntar-la ja no és difícil. Saber **quina part t'has de creure** del número que en surt, sí.
:::

![](img/xifres_avui.png){width=16.5cm}

**La cadena en una sola càpsula.** Un xip com l'**ADS1220** porta el selector d'entrades, un amplificador de guany programable d'1 a **128**, la referència, el convertidor sigma-delta i un filtre digital que treu alhora els 50 i els 60 Hz. Es ven com a convertidor de **24 bits**, i el mateix fabricant n'anuncia fins a **20** d'efectius (Texas Instruments, revisió de maig del 2026). Els quatre que falten són soroll. És honest que ho digui, i convé llegir-ho.

**I a l'aula.** L'Arduino UNO R4 ha passat dels 10 bits de sempre a un convertidor de fins a **14**, i hi ha afegit un D/A de **12** bits i un **operacional** intern (Arduino, full de dades). Per defecte continua llegint a 10 bits, perquè els programes antics funcionin. Amb una sola placa de classe es pot recórrer tot aquest tema.

**Val la pena, doncs, ensenyar-ne les peces?** Qui diu que no recorda que ningú no fa ja un amplificador d'instrumentació amb tres operacionals, i que el temps d'aula és escàs. Qui diu que sí respon que el xip fa la cadena, però no la tria: el guany, el filtre i la velocitat els decideix algú, i si ho fa malament, el número surt igualment amb tots els decimals. Una sortida raonable és muntar-la **una vegada** per entendre-la, i després fer servir el mòdul sabent què hi ha a dins.

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple resolt: la bàscula del rusc ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una apicultora vol saber el pes d'un rusc sense obrir-lo. En floració guanya quilos, i si marxa un eixam, en perd de cop. Tenim una cèl·lula de càrrega de **100 kg i 2 mV/V**, alimentada a 5 V; un amplificador INA826, amb $G=1+49{,}4\ \text{k}\Omega/R_G$; un transmissor de 4-20 mA, i un Arduino UNO (5 V, 10 bits) a la caseta, a 50 metres. **a)** Quin senyal dona la cèl·lula, i què veuria l'Arduino directament? **b)** Quin guany cal per tenir 4 V a plena càrrega, i quina $R_G$? **c)** Amb 10 kΩ i 100 µF, què queda del brunzit? **d)** Quin corrent i quin número surten amb 35 kg? **e)** Quina resolució i quin error tenim? **f)** Com sap el programa que un senglar s'ha menjat el cable?
:::

**a) El senyal.** A plena càrrega, 2 mV per cada volt: $2\cdot 5=10$ mV. És **0,1 mV per quilo**. Els graons de l'Arduino són de 4,9 mV, i en tot el camp en veuria **dos**. Per a ell, el rusc pesaria 0, 49 o 98 kg.

**b) El guany.** Es divideix el camp que volem pel que tenim, i s'aïlla $R_G$ de la fórmula de l'enunciat. Es divideix per 399, i no per 400, perquè l'1 de la fórmula hi és sempre:

$$G=\dfrac{4}{0{,}010}=400\;;\;\;R_G=\dfrac{49400}{399}=124\ \Omega$$

El valor normalitzat de 124 Ω dona un guany de 399, i l'error es corregeix en calibrar. Deixem lliure l'últim volt, perquè un rusc ple i mullat no saturi.

**c) El filtre.** La freqüència de tall és $1/(2\pi\cdot 10^4\cdot 10^{-4})=0{,}16$ Hz. A 50 Hz en queda menys d'una **tres-centèsima part**. El retard és d'uns 5 segons, i a les abelles els és igual.

**d) Fins al número.** Amb 35 kg, la cèl·lula dona 3,5 mV i l'amplificador, 1,4 V. El transmissor converteix de 0 a 4 V en 4-20 mA:

$$I=4+16\cdot\dfrac{35}{100}=9{,}6\ \text{mA}\;;\;\;V=0{,}0096\cdot 250=2{,}4\ \text{V}\;;\;\;N=\dfrac{2{,}4}{5}\cdot 1024\approx 491$$

El programa desfà el camí: $m=100\,(V-1)/4=35$ kg.

![](img/exemple.png){width=16.5cm}

**e) Resolució i error.** Cent quilos són 4 V al receptor, i cada graó val $100\cdot 0{,}00488/4=0{,}12$ kg. N'hi ha prou per veure el nèctar d'un bon dia. Ara mirem l'error. L'INA826 pot tenir un offset de fins a **150 µV** a l'entrada (Texas Instruments). A 0,1 mV per quilo, són **1,5 kg**: dotze graons. Si els mateixos 150 µV entressin **després** del guany, serien 4 grams. És la regla d'or de l'apartat 3.4, amb números.

Com es corregeix? Amb una **tara**: es llegeix el valor sense el rusc i es resta. L'offset fix desapareix. Queda la deriva amb la temperatura, que pot confondre una nit freda amb una mala collita. Per això es comparen lectures fetes a la **mateixa hora**, millor de matinada, quan totes les abelles són a casa.

**f) El senglar.** Amb el cable tallat arriben 0 mA, i el número és 0. El llindar d'avaria de 3,6 mA correspon a 0,9 V, és a dir, un **184**. Qualsevol lectura inferior no és un rusc que pesa poc: és una alarma. I un detall de seguretat: si el transmissor assenyala avaria per dalt, amb 21 mA, a la resistència de 250 Ω hi ha **5,25 V**, més del que admet l'entrada. Cal una de 220 Ω o una protecció.

::: {custom-style="Clau"}
**★ Conclusió:** la mateixa cèl·lula passa de veure 49 quilos per graó a veure'n una vuitena part d'un. No s'ha canviat el sensor, sinó el camí. I la peça que decideix si el resultat és cert no és l'última, amb els bits, sinó la primera, l'amplificador que toca el pont.
:::

**Variant per a l'ESO (3r o 4t): endevina el número en deu preguntes.** Un alumne pensa un número del 0 al 1.023. L'altre només pot preguntar «és igual o més gran que...?». Qui comença per 512 i va partint per la meitat l'encerta **sempre en deu**. És exactament el que fa el convertidor de l'Arduino, i les respostes, posades en fila com a uns i zeros, són el número en binari. Després ho fan amb un potenciòmetre i un multímetre: mesuren 3,2 V, prediuen un 655 i ho comproven a la pantalla.

**Variant de batxillerat: un D/A amb una resistència i un condensador.** L'Arduino treu PWM a 490 Hz i 5 V, i volem una tensió llisa. Amb un cicle de treball $D$, l'ondulació és aproximadament

$$\Delta V\approx\dfrac{V\,D\,(1-D)}{f\,RC}$$

Amb $D=0{,}5$, 10 kΩ i 1 µF surten **0,26 V**, massa. Amb 10 µF, 0,026 V, gairebé un graó de 8 bits. Però la resposta passa de 50 ms a mig segon. L'alumnat dibuixa les dues corbes i ha de triar segons l'ús: un voltímetre d'agulla o un so? És el mateix pacte de l'apartat 4.2, net o ràpid, i ara l'han calculat ells.

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «El menjador que parla baix» → avaluació i DUA → seguretat. L'alumnat de 4t fa una columna de llum que mostra el soroll, i descobreix que mirar una ona **un sol instant** no diu res.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes amb fonaments d'electricitat i electrònica. **CE5**, crit. 5.3: sistemes de control | Muntatge de circuits, físics o simulats · Sistemes de control programat |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1: sistemes automàtics. **CE5**, crit. 5.4 | *Operadors tecnològics*: electrònica **analògica bàsica** · *Automatització i robòtica*: controladors, sensors i actuadors |
| **Tecnologia i Enginyeria I i II, batxillerat** (Decret 171/2022) | **I:** CE4, crit. 4.3 (circuits electrònics) i CE5, crit. 5.1 (control). **II:** CE5, crit. 5.1 (llaç obert i tancat) | *Sistemes elèctrics i electrònics* · *Automatització* |

**Progressió.** A 3r, un transistor que encén un llum gros amb un senyal petit. A 4t, la cadena sencera, amb l'amplificador com una caixa amb guany. A batxillerat, l'operacional calculat, el filtre i el mostreig. **Interdisciplinarietat:** Matemàtiques (funció afí, potències de 2, mitjana i dispersió), Física (ones, so) i Biologia (l'orella és un amplificador mecànic, amb tres ossets).

## 10.2 Mini situació d'aprenentatge: «El menjador que parla baix» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** al menjador, tothom crida perquè tothom crida. Hi ha companys que hi pateixen de debò. Cada equip construeix una **columna de llum** que ensenyi el nivell de soroll, i ha de demostrar amb dades si serveix d'alguna cosa.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Escoltar (1 s) | Entrevisten monitores i companys. On, quan i a qui molesta? | CE1 · 1.1 |
| 2 Amplificar (2 s) | Micròfon i operacional, primer simulat i després real. Ajusten el guany parlant i cridant | CE2 · 2.2 |
| 3 Llegir (2 s) | Codi de lectura. Per què ballen les xifres? | CE5 · 5.4 |
| 4 Respondre (1 s) | Tira de LED de 12 V amb un MOSFET. Llindars i caixa | CE4 · 4.1 |
| 5 Provar (2 s) | Una setmana al menjador: tres dies apagada i dos encesa. Gràfic i conclusió | CE2 · 2.3 |

**Els números del repte.** Una veu a prop del micròfon dona uns 10 mV. Amb un guany de 100, és 1 V, i un crit cinc vegades més fort arriba just al límit dels 5. Si un equip hi posa un guany de 500, la veu normal ja satura, i parlar i cridar donen **el mateix color**. El senyal d'un so puja i baixa al voltant de zero, i l'Arduino no llegeix tensions negatives. Per això se li suma un valor fix de 2,5 V: és l'ajust del zero de l'apartat 3.1. Amb aquest mig camp, el guany bo baixa a **50**.

![](img/finestra.png){width=16.5cm}

**El moment clau** és a la fase 3. El circuit funciona, l'oscil·loscopi ensenya una ona magnífica, i a la pantalla surten xifres a l'atzar: algú crida i surt un 512, ningú no diu res i surt un 530. Culpen el micròfon, el cable i l'Arduino. Fins que un equip dibuixa l'ona i hi marca els punts on llegeix. Una ona que crida també passa pel mig, i si la mires justament llavors, sembla silenci. Ho arreglen llegint durant **50 ms**, unes cinc-centes lectures, i restant la més petita de la més gran. Han descobert el valor de pic a pic, i que un senyal no és un punt, sinó una **forma**.

**La segona sorpresa** és a la fase 5. El primer dia, les taules competeixen a veure qui aconsegueix el vermell. La columna no abaixa el soroll: el puja. És un llaç amb realimentació **positiva**, i les persones en formen part. Molts equips giren la idea: la columna s'omple de verd mentre hi ha calma, i es buida quan es crida. La tecnologia és la mateixa. El que canvia és què premia.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: cadena (senyals mesurats a cada pas, amb un croquis), codi, construcció i **conclusió honesta** amb les dades de la setmana. «No ha funcionat, i creiem que és per això» puntua igual que un èxit. Pregunta final individual: «si dupliques el guany, millora la mesura? Quan sí i quan no?».

**DUA.** El guany es pot ajustar amb un potenciòmetre i d'oïda, sense fórmula. Hi ha el codi amb blocs, amb text i amb buits. El resultat es veu amb llum i també es pot notar amb vibració, i així hi participa qui no hi sent bé. Els colors van sempre acompanyats de l'altura de la columna, per a qui no els distingeix. Els rols giren. **Ampliació:** passar a decibels amb un logaritme i comparar-ho amb una aplicació de mòbil.

**Context local.** La columna es pot deixar a la biblioteca o en una escola de Caldes de Montbui, amb les dades de la prova. L'equip hi va a explicar-la i a escoltar si els fa nosa.

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Mesurem volum, no converses.** El programa només desa un número cada segon i no grava cap so. Es diu a tothom i s'escriu a la caixa. **Elèctrica:** 5 i 12 V de fonts comercials amb aïllament, mai 230 V oberts. La massa de les dues fonts es connecta, i la tira de LED no surt mai directament d'una pota. **Oïda:** les proves de crits són curtes i lluny de les orelles. **Soldadura:** ulleres, suport i ventilació. **Cos humà:** cap elèctrode sobre la pell amb aparells casolans connectats a la xarxa, encara que internet ho ensenyi. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Un sensor xiuxiueja, i un programa només entén números. Entre els dos hi ha sis feines: **escoltar** sense molestar, **ampliar** just el que cal, **netejar**, **enviar**, **anotar** i, al final, **respondre** amb força. Cap no crea informació. La millor cadena és la que en perd menys, i es decideix al primer pas, allà on el senyal és més petit. A l'aula, el dia que un crit surt a la pantalla com un silenci, l'alumnat aprèn que mesurar bé no és mirar, sinó saber quant de temps s'ha de mirar.
:::

Connecta amb els temes 42 (mesura i error), 55 (divisor i Thévenin), 58 (operacional, filtres i classes), 62 (binari), 65 (llaç tancat i retard), 66 (sensors i pont), 67 (comparadors), 69 (actuadors), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Texas Instruments, fulls de dades de l'ADS1220 (SBAS501D, maig de 2026) i de l'INA826 (SBOS562G) · Analog Devices, full de dades de l'AD620 (rev. H) · Arduino, full de dades de l'UNO R4 Minima (ABX00080) · NAMUR NE 43, a través de Beckhoff i Vaisala.

**Valors de manual, sense consulta nova:** 59 mV per unitat de pH i resistència de l'elèctrode, offset de l'LM358, impedància recomanada per a l'ATmega328P, tensió mínima d'un transmissor de dos fils i dates històriques. El rebuig de 40 dB, la caiguda de 0,2 V i els 10 mV del micròfon són valors d'exemple.

**Llibres de consulta:** Pallàs Areny, *Sensores y acondicionadores de señal* · Creus, *Instrumentación industrial* · Horowitz i Hill, *The Art of Electronics*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T3/Tema 68, contrastat amb la versió en català (Tcat/Tema 68-1). Dels temes ja fets s'aprofiten els muntatges i els filtres (58), el llaç i el retard (65), el pont i les galgues (66), l'etapa de potència (69) i el conversor A/D (70).

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Els filtres passius tenen entrada alta, sortida baixa i es connecten bé en cascada (T3) | Això és propi dels **actius**: les dues llistes estan girades |
| A l'inversor, l'entrada negativa «no val zero» i alhora és massa virtual (T3) | L'entrada positiva és a massa, i la negativa val **zero** |
| Distorsió «d'amplitud o **lineal**» (T3) | La d'amplitud és la **no lineal**. Les de freqüència i fase són les lineals |
| L'operacional treballa «de 0 Hz a 1 MHz» (T3) | Només amb guany **1**. Amb guany 100, fins a uns 10 kHz |
| Entre etapes, el més usat és el transformador de guany 1 (T3) | Avui, l'acoblament **directe** i el seguidor. El transformador no passa el continu |
| L'operacional elimina «les interferències i sorolls» (Tcat) | Només rebutja els que són **comuns** a les dues entrades |
| Guany en llaç obert d'un milió, amb el 741 d'exemple (Tcat) | El 741 en té uns **200.000** |
| La transmissió en sèrie és més lenta que en paral·lel (Tcat) | L'USB, l'Ethernet i els discos actuals van en **sèrie** |
| Cap menció del 4-20 mA ni del rebuig aplicat a sensors (T3) | Apartats 3.3 i 5 |
| Cap menció de Nyquist, de l'aliàsing ni del sigma-delta (T3 i Tcat) | Apartats 6.2 i 6.3 |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **67 Comparadors** | Mode comú i amplificador diferencial (3.3) · convertidor flaix (6.3) |
| **70 Control programat** | Mostreig i aliàsing (6.2) · 4-20 mA (5) · PWM amb filtre (9) |
| **58 Electrònica analògica** | Instrumentació i rebuig (3.3) · lineal o commutat (7) |
| **8 Comunicacions** | Reeves, Nyquist i Shannon (1.2 i 6.2) |
| **42 Mesura** | Efecte de càrrega (2) · offset i tara (9) |
| **Part pràctica** | Guany i cadena (3.1 i 9) · filtre RC (4.2) · A/D (6.1) · 4-20 mA (5.1) |
