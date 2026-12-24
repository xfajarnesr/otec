# Tema 67 · Dossier de consulta

*Elements comparadors en els circuits de control · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. El llaç sencer és al tema 65, el sensor al 66 i l'amplificador al 68. Aquí parlem d'un sol punt del llaç: el **cercle on es resten dues coses**.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: la família Balança.** Són sis generacions, i cadascuna pesa menys que l'anterior. La rebesàvia és una **palanca** de ferro. La següent és un **cursor** que frega. Després, un **nucli** que es mou unes dècimes. Un **sincro**, que només gira. Un **xip**, que no es mou gens. I la més jove és una línia de **codi**, que ja no pesa res. Totes fan la mateixa feina: dir quin plat baixa.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_balanci_D.png){height=0.55cm} 1 · Introducció: la balança que no sap res ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una balança de plats no sap quant pesa res. Només sap quin costat pesa més, i amb això n'hi ha prou.* Un sistema de control tampoc no necessita saber-ho tot. Necessita que algú posi el que **vol** en un plat i el que **té** a l'altre, i que digui cap on s'inclina.
:::

A la botiga d'abans, el botiguer posava una pesa d'un quilo en un plat i anava tirant cigrons a l'altre. No mirava cap número. Mirava si l'agulla era al mig. Mentre no hi era, n'afegia o en treia. Sense saber-ho, feia de regulador, i la balança feia de **comparador**.

En un llaç tancat (tema 65), el comparador és el cercle on arriben la **consigna** $r$ i la **mesura** $b$, i d'on surt l'**error**:

$$e=r-b$$

Sembla la peça més petita del diagrama, i ho és. Però sense ella no hi ha llaç: un sensor que ningú no compara amb res només informa. Per això també se'n diu **detector d'error**.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa del tema. A dalt hi ha les dues preguntes que es poden fer. A baix, les sis maneres de respondre-les, per ordre d'aparició.

## 1.1 Dues preguntes diferents ★

La paraula «comparador» s'utilitza per a dues coses, i confondre-les és l'error més habitual en aquest tema.

- **Quant falta?** El comparador **resta** i dona un error amb mida i signe: falten 3 graus, en sobren 2. El necessita qualsevol regulador que actuï en proporció, com un PID.
- **S'ha passat?** El comparador **decideix** i només diu sí o no. N'hi ha prou per a un termòstat, una alarma o un final de cursa. No sap si s'ha passat d'un grau o de vint.

El primer és un **detector d'error** en sentit estricte. El segon és el que un electrònic anomena comparador. La resposta del segon es pot treure de la del primer, mirant-ne el signe. A l'inrevés, no.

## 1.2 El que han de complir tots

- **Mateixa magnitud als dos plats.** No es poden restar graus i volts. Si la mesura arriba en mil·livolts, la consigna també ha de ser en mil·livolts, i amb la mateixa escala. D'això se n'ocupa l'adaptació (tema 68).
- **Un zero fiable.** Quan els dos costats són iguals, ha de sortir zero. Si no, el sistema s'atura amb tota tranquil·litat al lloc equivocat.
- **Signe.** S'ha de saber cap a quin costat falla, o el motor pot córrer en la direcció contrària.
- **Sensibilitat**: el canvi més petit que nota. **Rapidesa**: el temps que triga a dir-ho.
- **No molestar.** El comparador no pot frenar l'eix ni carregar el sensor que està mirant.

::: {custom-style="Memoria"}
**◆ Treballar a prop del zero té premi.** Quan el llaç funciona, l'error és gairebé nul. Per això un comparador es pot permetre ser poc precís lluny del centre. Si el zero és bo i el signe també, el llaç arregla la resta. És el mateix avantatge dels **mètodes de zero** del tema 42.
:::

# ![](img/ic_palanca_D.png){height=0.55cm} 2 · La palanca: comparar amb forces ★

::: {custom-style="Clau"}
**★ En una línia:** en un comparador mecànic, la consigna i la mesura **empenyen la mateixa peça** en sentits contraris. La posició on queda la peça és l'error, i sovint mou directament la vàlvula, sense cap cable.
:::

![](img/mecanics.png){width=16.5cm}

## 2.1 Els mecànics ★

**La palanca flotant.** És una barra articulada pels dos extrems. Un extrem el mou la consigna, i l'altre, la mesura, en sentit contrari. Si els dos es desplacen el mateix, el punt del mig no es mou. Si un es mou més que l'altre, el centre queda desplaçat, i aquest desplaçament és l'error, dividit per dos. Durant dècades s'ha fet servir en timons de vaixell i en comandaments d'avió: el pilot mou un extrem, la superfície de control mou l'altre, i la vàlvula hidràulica és al centre (tema 61).

**El regulador de Watt.** El 1788, James Watt va posar dues boles giratòries a la màquina de vapor. La **força centrífuga** les aixeca, i el **pes** les fa baixar. La posició on s'equilibren depèn de la velocitat, i una anella ho transmet a la vàlvula. La consigna no és enlloc com a número: és a la massa de les boles i a la llargada dels braços. És un sensor, un comparador i un actuador en una sola peça.

**La molla.** És la consigna més discreta de totes. En un regulador de pressió d'una bombona de gas, una membrana rep la pressió per una banda i la força d'una molla per l'altra. En girar el cargol, comprimeixes la molla i canvies la consigna. En una olla de pressió, el que hi ha a l'altra banda és un simple pes.

**El diferencial.** Un joc d'engranatges com el d'un cotxe (tema 45) pot restar dos girs: si un eix entra en un sentit i l'altre en sentit contrari, la caixa només gira quan van a velocitats diferents.

També són comparadors el **flotador** de la cisterna, que compara el nivell amb la seva pròpia posició, i la **làmina bimetàl·lica** d'un termòstat antic, que compara la seva curvatura amb un contacte que es pot acostar o allunyar amb la rodeta.

## 2.2 El pneumàtic: tovera i paleta

En el control pneumàtic, consigna i mesura són dues **pressions**, normalment entre 0,2 i 1 bar. Cadascuna infla una manxa, i les dues manxes empenyen una **paleta** des de costats oposats. Davant de la paleta hi ha una **tovera** per on surt aire.

Si la paleta s'acosta a la tovera, li tapa la sortida i la pressió de darrere puja. Si se n'allunya, baixa. Unes quantes **centèsimes de mil·límetre** n'hi ha prou per recórrer tot el camp de sortida: és un amplificador d'aire de molt de guany. Després, un relé pneumàtic hi posa el cabal.

Per què estudiar-lo encara? Perquè no fa espurnes, i en una refineria això val molt. També perquè els posicionadors de vàlvules (tema 69) encara en porten una versió a dins.

::: {custom-style="Alerta"}
**⚠ «Els comparadors mecànics són història.»** No. El regulador de gas, la vàlvula termostàtica d'un radiador i la cisterna del vàter funcionen avui, sense pila i sense actualitzacions. El seu límit és un altre: canviar la consigna vol dir anar-hi amb la mà, i la resta s'ha de fer allà on és la peça.
:::

# ![](img/ic_resistencia_D.png){height=0.55cm} 3 · El cursor: comparar posicions amb potenciòmetres ★

::: {custom-style="Clau"}
**★ En una línia:** dos potenciòmetres iguals, alimentats per la mateixa font, formen un **pont**. Un dona la posició que vols i l'altre la que tens. Entre els dos cursors hi ha una tensió proporcional a la **diferència d'angles**, amb signe.
:::

![](img/pots.png){width=16.5cm}

## 3.1 El pont de potenciòmetres ★

Un potenciòmetre **lineal** reparteix la tensió segons la posició del cursor. Si el recorregut total és $\theta_T$, la sortida és $V=V_T\,\theta/\theta_T$. Amb dos potenciòmetres:

$$V_e=\dfrac{V_T}{\theta_T}\,(\theta_r-\theta_c)=K_p\,(\theta_r-\theta_c)$$

La constant $K_p$ és la **sensibilitat**. Amb 10 V i 300 graus de recorregut, són 33 mV per grau. Si demanes 90 graus i l'eix és a 85, surten 167 mV. S'amplifiquen, mouen el motor, i quan l'eix arriba a lloc surt zero.

El pont té dues virtuts amagades. La primera és que el que compta és la **diferència**: si la font baixa de 10 a 9 V, els dos cursors baixen alhora i el zero no es mou. La segona és que la consigna es pot posar **lluny**, a l'altra punta de la nau, amb tres cables.

El servo d'aeromodelisme del tema 69 en porta mig: un potenciòmetre és a l'eix, i la consigna arriba com l'amplada d'un pols.

## 3.2 Què se'ls demana

- **Linealitat.** És la desviació màxima respecte de la recta que millor s'hi ajusta. En un d'una volta sol ser del 0,1 a l'1 %. En un de diverses voltes, del 0,01 al 0,1 %.
- **Resolució.** En un de **fil bobinat**, el cursor salta d'una espira a la següent. Amb 1.000 espires, el salt és del 0,1 %: en 300 graus, 0,3 graus. És el pas més petit que pot corregir, i si el guany és alt, el sistema es pot quedar saltant entre dues espires. Els de **pel·lícula** o de plàstic conductor no fan salts.
- **Poc fregament i poca inèrcia**, perquè l'eix no el noti.
- **Durada.** El cursor frega, i el que frega es gasta. És el seu gran defecte, i el motiu dels apartats 4 i 5.

## 3.3 Qui llegeix, torça la recta ★

Tot això val si pel cursor no surt corrent. Si s'hi connecta una resistència de càrrega $R_L$, i anomenem $\alpha=\theta/\theta_T$ la posició relativa i $R_p$ la resistència total:

$$\dfrac{V}{V_T}=\dfrac{\alpha}{1+\alpha(1-\alpha)\dfrac{R_p}{R_L}}$$

La recta es converteix en una corba amb panxa. L'error és zero als dos extrems, on $\alpha(1-\alpha)$ val zero, i és màxim cap als **dos terços** del recorregut. Amb una càrrega igual al potenciòmetre, a mig camí surt un 40 % en comptes d'un 50. Amb una càrrega **10 vegades** més gran, l'error màxim és de l'1,5 % del total. Amb **100 vegades**, del 0,15 %.

La solució és la del tema 68: un seguidor de tensió. Però fixa't que, en un pont amb els dos cursors igual de carregats, l'error de tots dos és el mateix quan són a la mateixa posició. **El zero continua sent zero.** És un altre premi de comparar en comptes de mesurar.

## 3.4 La mateixa idea amb velocitat

Amb la velocitat es pot fer el mateix. Una **dinamo tacomètrica** dona una tensió proporcional a les voltes, i el signe diu el sentit de gir. Es resta d'una tensió de consigna, i el que en surt és l'error de velocitat.

::: {custom-style="Alerta"}
**⚠ Una dinamo tacomètrica no és un comparador.** És un sensor (tema 66). Tampoc no ho és un potenciòmetre sol. El comparador apareix quan n'hi ha **dos** posats en oposició, o quan un es resta d'una referència. Diversos temaris els posen a la mateixa llista, i el tribunal ho pot preguntar.
:::

# ![](img/ic_transformador_D.png){height=0.55cm} 4 · El nucli: el zero al mig ★

::: {custom-style="Clau"}
**★ En una línia:** per notar desplaçaments de dècimes o centèsimes de mil·límetre es fa una peça **simètrica**. Al centre, els dos costats s'anul·len. Qualsevol moviment trenca l'empat, i el que surt diu **quant** i, si es mira bé, **cap on**.
:::

![](img/zero.png){width=16.5cm}

## 4.1 El transformador en E ★

El nucli té forma de E. A la pota central hi ha una bobina alimentada amb corrent altern, i a cada pota exterior, una bobina igual que l'altra. Les dues estan connectades **en oposició**, i per tant la sortida és la resta de les dues tensions. Una barra de ferro tanca el circuit magnètic per dalt.

Amb la barra centrada, el flux es reparteix a parts iguals i la sortida és zero. Si la barra es mou cap a un costat, el flux passa més fàcilment per aquella pota, on la **reluctància** és menor. Una tensió puja, l'altra baixa, i la resta ja no és zero.

I el signe? La sortida és alterna, i un voltímetre d'alterna marca el mateix a dreta i a esquerra. La informació és a la **fase**: cap a un costat va a l'una amb l'alimentació, i cap a l'altre, just al revés, a 180 graus. Un rectificador normal la perdria. Cal un **detector sensible a la fase**, que multiplica la sortida per la referència i en fa la mitjana. És la corba verda de la imatge.

El **LVDT** és el mateix invent en forma de tub: un primari, dos secundaris en oposició i una vareta que llisca per dins sense tocar res. Com que no frega, pot durar molts anys.

## 4.2 Els cosins

Tots fan servir la mateixa trampa, dos costats iguals i una peça al mig, i només canvia el que es desequilibra:

- **Electromagnètic.** Una armadura mòbil canvia l'**entreferro** d'un circuit magnètic, i amb ell la reluctància.
- **Capacitiu.** Una placa mòbil entre dues de fixes. En acostar-se a una, augmenta una **capacitat** i disminueix l'altra. És petit i lleuger, i s'alimenta a alta freqüència. Molts acceleròmetres de mòbil funcionen així, amb plaques de micres tallades al silici.
- **Fotoelèctric.** Dues cèl·lules i una pantalla, un prisma o un mirall. Al centre reben la mateixa llum. Quan alguna cosa es desvia, l'una en rep més i l'altra menys. Un seguidor solar, o un robot que segueix una línia, són exactament això.
- **Silverstat.** Una espiga prem una fila de làmines de contacte i va **curtcircuitant** trossos de resistència d'un pont de Wheatstone. Detecta de l'ordre d'una dècima de mil·límetre. Avui és una peça de museu, però surt als temaris.
- **Galgues.** Dues d'enganxades a les cares oposades d'una làmina: en doblegar-la, una s'estira i l'altra s'escurça (tema 66).

::: {custom-style="Memoria"}
**◆ Els bessons.** La simetria té un regal: el que afecta els dos bessons alhora, com la calor, l'envelliment o un canvi en l'alimentació, es resta i desapareix. Només queda allò en què no s'assemblen. És el **mode comú** del tema 68, fet amb ferro, plaques o llum.
:::

# ![](img/ic_gir_D.png){height=0.55cm} 5 · El sincro: comparar angles a distància ★

::: {custom-style="Clau"}
**★ En una línia:** dues màquines petites, unides per **tres fils**, comparen la posició de dos eixos que poden estar lluny. La tensió que en surt és proporcional al **sinus de la diferència d'angles**. No tenen final de recorregut i gairebé no es gasten.
:::

![](img/sincro.png){width=16.5cm}

## 5.1 Com funciona ★

Un **sincro** sembla un motor petit, però és un **transformador giratori**. El rotor porta una bobina alimentada amb corrent altern, de 50, 60 o 400 Hz. L'estator en porta tres, separades 120 graus. En cadascuna s'indueix una tensió que depèn de l'angle del rotor. Mirant les tres juntes, se sap l'angle sense cap dubte.

::: {custom-style="Alerta"}
**⚠ Té tres bobines, però no és trifàsic.** Les tres tensions pugen i baixen **alhora**. El que canvia d'una a l'altra és l'amplitud i el signe, no el moment. L'alimentació és d'una sola fase.
:::

Si es connecten els tres fils a l'estator d'una segona màquina, hi apareix un camp magnètic amb la **mateixa direcció** que el primer rotor. És com si els fils transportessin una fletxa. A partir d'aquí hi ha dues opcions:

- **Sincrorepetidor** (transmissor i receptor). El segon rotor també s'alimenta, i com una brúixola s'orienta sol amb el camp. Serveix per moure una agulla, perquè la força és petita. **No compara: copia.**
- **Sincroconvertidor** (transmissor i transformador). El segon rotor **no s'alimenta**: està lligat a l'eix que es vol controlar i fa d'orella. Si està perpendicular al camp, no hi arriba flux i dona zero. Si se'n desvia, dona

$$V_e=V_{max}\,\sin(\theta_r-\theta_c)$$

Aquest sí que és el comparador. Per a errors petits, el sinus és gairebé una recta, i tot va com amb els potenciòmetres. El signe, un altre cop, és a la fase.

Hi ha una tercera peça, el **sincrodiferencial**, amb tres bobines també al rotor. Intercalat entre els altres dos, suma o resta un angle més. Per exemple, el rumb del vaixell a l'angle d'una antena.

## 5.2 El zero fals

El sinus val zero a 0 graus, i també a **180**. Vol dir que el sistema es pot quedar mirant enrere, convençut que ho fa bé? No s'hi queda. Al zero bo, si l'eix es desvia, l'error l'empeny cap al centre. Al zero fals, l'empeny cap enfora. És una pilota dalt d'un turó: la més petita vibració la fa caure cap al costat bo. En termes del tema 65, és un punt d'equilibri **inestable**.

## 5.3 D'on ve i on és ara

El 1914, les comportes del canal de Panamà ja es comandaven des d'una taula on uns indicadors, moguts per sincros, repetien la posició de cada comporta. Durant la Segona Guerra Mundial, vaixells i avions en van anar plens.

El seu descendent és el **resolver**, amb dues bobines d'estator a 90 graus en comptes de tres. Una dona el sinus de l'angle i l'altra, el cosinus. No té electrònica a dins ni vidre que es pugui embrutar, i aguanta calor, oli i vibracions. Per això és a molts servomotors industrials i als motors de **cotxes elèctrics**.

| | Potenciòmetres | Sincros i resolvers |
|--------------------|------------------------------|------------------------------|
| **Volta completa** | No: té topalls | Sí, tantes com vulguis |
| **Contacte** | El cursor frega i es gasta | Només els anells del rotor, o cap |
| **Alimentació** | Contínua, senzilla | Alterna, i cal detectar la fase |
| **Preu** | Baix | Alt |
| **On** | Servo petit, comandaments | Antenes, avions, motors industrials |

# ![](img/ic_triangle_D.png){height=0.55cm} 6 · El xip: restar o decidir ★

::: {custom-style="Clau"}
**★ En una línia:** amb realimentació **negativa**, un operacional **resta** i diu quant. Sense realimentació, **decideix** i diu qui guanya. I si el senyal tremola, cal una mica de realimentació **positiva**: dos llindars en comptes d'un.
:::

![](img/quant_qui.png){width=16.5cm}

## 6.1 El restador: quant falta ★

Amb quatre resistències i un operacional (tema 58) s'obté un amplificador diferencial. Si les quatre s'aparellen bé:

$$V_e=\dfrac{R_2}{R_1}\,(V_r-V_b)$$

Amb les quatre iguals, és la resta exacta. Amb $R_2$ més gran, ja surt amplificada. Si la mesura ve d'un sensor feble, es posa un amplificador d'instrumentació (tema 68). Molts reguladors analògics fan la resta i el control amb el mateix operacional.

## 6.2 El comparador: qui guanya ★

Si es treu la realimentació, el guany és tan gran que una diferència d'una fracció de mil·livolt porta la sortida a un extrem. A dalt si guanya l'entrada positiva, i a baix si guanya la negativa. A l'entrada hi ha un món continu, i a la sortida, un **bit**. És la frontera entre l'analògic i el digital.

Es pot fer amb un operacional qualsevol, però hi ha xips fets expressament, i el tribunal pot preguntar per què. L'**LM393** en porta dos, i es diferencia d'un operacional en tres coses:

- **És ràpid.** Respon en cosa d'**1 µs**. Un LM358 necessita més de deu microsegons només per recórrer 5 V, i a sobre ha de sortir de la saturació, on no està pensat per treballar.
- **Té la sortida en col·lector obert.** Només sap connectar la sortida a massa. Per tenir un nivell alt cal una **resistència** cap a l'alimentació. Sembla una nosa, però té premi: pot comparar a 12 V i donar la resposta a 5, i es poden unir les sortides de diversos comparadors amb un simple cable.
- **Té poc offset.** El de la versió B és de **0,37 mV** típics i 2,5 de màxim a 25 °C (Texas Instruments, 2025).

::: {custom-style="Memoria"}
**◆ Un comparador no diu mai «són iguals».** Els temaris parlen de tres sortides: més gran, igual o més petit. En analògic, la igualtat exacta no existeix: sempre hi ha una mica de soroll que desempata. Si vols un «prou iguals», has de dir **quant** és prou, i llavors calen dos comparadors.
:::

**El comparador de finestra** és justament això: dos comparadors, un llindar per dalt i un per baix. Amb els dos comparadors d'un LM393 i les sortides unides, la sortida és alta només quan el senyal és **dins** de la finestra. Vigila bateries, tensions d'alimentació i, com veurem, cables trencats.

**El convertidor flaix** porta la idea a l'extrem: 255 comparadors, cadascun amb el seu llindar, responen alhora i donen un número de 8 bits (tema 68).

## 6.3 La histèresi: dos llindars en comptes d'un ★

![](img/histeresi.png){width=16.5cm}

La imatge ve d'una simulació. La temperatura d'una habitació puja i baixa a poc a poc, i el sensor hi afegeix una mica de soroll. Amb un sol llindar a 25 graus, l'ordre canvia **21 vegades** en una hora: cada cop que la mitjana passa per 25, el soroll la fa anar i venir. Amb dos llindars, a 24 i 26, canvia **3**.

Entre 24 i 26 el circuit no opina: **es queda com estava**. Per saber-ne la sortida no n'hi ha prou de mirar l'entrada, cal saber d'on ve. És una memòria petita, i és el **disparador de Schmitt** del tema 60. Amb un comparador es fa tornant una part de la sortida a l'entrada **positiva**. Així, el mateix fet de canviar mou el llindar un pas enrere, i el soroll ja no hi arriba.

Quanta histèresi? Més gran que el soroll, i més petita que l'error que es pot tolerar. Massa poca fa que el relé petarrellegi. Massa fa que passis fred abans no s'engega.

# ![](img/ic_binari_D.png){height=0.55cm} 7 · El codi: comparar números ★

::: {custom-style="Clau"}
**★ En una línia:** avui la majoria de comparadors són una línia de programa, `error = consigna - mesura`. No es gasta, no té offset i es canvia sense soldador. Però només compara **de tant en tant**, i té tres trampes que cal conèixer.
:::

## 7.1 Amb portes lògiques

Comparar dos bits és molt fàcil (tema 62). $A$ guanya quan $A=1$ i $B=0$. Són iguals quan ho diu una porta **XNOR**:

$$(A>B)=A\cdot\overline{B}\;;\;\;(A<B)=\overline{A}\cdot B\;;\;\;(A=B)=\overline{A\oplus B}$$

Per comparar nombres de diversos bits es fa com ho fem nosaltres amb 4.812 i 4.795: es comença per la xifra de **més pes**, i la primera diferència decideix. El **74HC85** compara dos nombres de 4 bits, i té tres entrades per rebre el resultat del xip anterior i anar-ne encadenant. Aquí sí que hi ha una sortida d'«iguals», perquè els números enters poden ser idèntics.

Una porta **XOR** sola també compara: aplicada a dues ones quadrades, la seva sortida està més estona a 1 com més **desfasades** van. És un comparador de fase, i és al cor dels circuits que sintonitzen una emissora.

## 7.2 Tres trampes del programa ★

- **La volta sencera.** Si demanes 1 grau i ets a 359, la resta dona −358, i el motor fa gairebé tota la volta per arribar a un lloc que tenia al costat. S'ha de corregir per quedar-se sempre entre −180 i 180. És curiós: el sincro ho feia bé tot sol, perquè el sinus de −358 graus és el de 2.
- **La resta que no pot ser negativa.** En un Arduino UNO, si les dues variables són `unsigned int`, 3 menys 5 fa **65.534**. El motor surt disparat. No és un cas rar: és una de les primeres coses que passen a l'aula.
- **La igualtat amb decimals.** En coma flotant, 0,1 + 0,2 no és exactament 0,3. Una condició `if (mesura == consigna)` pot no complir-se mai. S'ha de preguntar si la diferència és més petita que un marge, i ja tornem a ser a la **finestra** de l'apartat 6.

La histèresi en codi són dues condicions: si és menor que 24, engega; si és major que 26, atura. I **cap més**. L'alumnat sempre vol afegir-hi un `else`, i aquell `else` és el que la fa malbé.

::: {custom-style="Memoria"}
**◆ El xip mira sempre, el codi mira de tant en tant.** Un programa que compara cada 100 ms no veu un pic de 2. Per això les proteccions contra sobrecorrent les fa un comparador de debò, encara que hi hagi un microcontrolador al costat.
:::

# ![](img/ic_xip_D.png){height=0.55cm} 8 · Els comparadors avui

::: {custom-style="Clau"}
**★ En una línia:** la resta s'ha mudat al programa, però **la decisió ràpida i la protecció** continuen sent de maquinari. I el sincro no ha mort: ha canviat de nom i viatja dins dels cotxes elèctrics.
:::

![](img/xifres_avui.png){width=16.5cm}

**Els barats.** L'LM393 és a la venda des de fa més de quatre dècades, i el fabricant n'ha tret una versió nova, la B, que entra al mateix sòcol amb menys offset i menys consum (Texas Instruments, revisió d'abril del 2025).

**Els ràpids.** El **TLV3801** respon en **225 ps**, i el mateix fabricant ja n'ofereix un de 125, el TLV3901 (Texas Instruments, consulta de desembre del 2026). En 225 ps la llum fa menys de 7 centímetres. Es fan servir en els làsers que mesuren distàncies, perquè allà comparar tard és mesurar malament.

**Dins del microcontrolador.** El de l'Arduino UNO clàssic té un comparador analògic a les potes 6 i 7, i gairebé ningú no ho sap. Als xips nous no tots són iguals: la documentació de l'**ESP32-P4** avisa que el seu **no** mira contínuament, sinó al ritme d'un rellotge (Espressif, 2026). Convé llegir-ho abans de confiar-li una protecció.

**Els angles.** Un convertidor com l'**AD2S1210** alimenta el resolver, en llegeix el sinus i el cosinus i dona l'angle amb fins a **16 bits** i un error d'uns **2,5 minuts d'arc** més un graó (Analog Devices, full de dades). A dins hi ha un petit llaç tancat: endevina un angle, el **compara** amb el que arriba i el corregeix. Un comparador per fer funcionar un comparador.

**Cal, doncs, explicar encara el Silverstat i el sincrodiferencial?** Hi ha qui diu que no: ningú no en trobarà cap, i les hores són poques. Hi ha qui respon que en aquelles peces la resta **es veu**, i en una línia de codi, no. Una sortida raonable és ensenyar la idea amb una balança i una peça de museu, i dedicar el temps de taller al xip i al programa.

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple resolt: el terrari de la tortuga ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una tortuga necessita que el seu terrari estigui entre 24 i 26 °C. Tenim una NTC de 10 kΩ a 25 °C ($B=3950$ K), una resistència de 10 kΩ, un LM393 a 5 V i una làmpada de calor de 12 V i 20 W amb un MOSFET. La NTC va dels 5 V al punt de mesura, i la resistència, del punt de mesura a massa. **a)** Quina tensió hi ha a 24 i a 26 °C? **b)** Quines resistències donen aquests dos llindars? **c)** Quant soroll aguanta? **d)** Què limita l'exactitud? **e)** Què passa si es trenca el cable de la NTC? Com s'evita?
:::

**a) El sensor.** La resistència d'una NTC és $R=R_0\,e^{B(1/T-1/T_0)}$, amb $T$ en kelvins. A 24 °C surten 10,46 kΩ, i a 26, 9,57 kΩ. Amb el divisor:

$$V_{24}=5\cdot\dfrac{10}{10{,}46+10}=2{,}44\ \text{V}\;;\;\;V_{26}=5\cdot\dfrac{10}{9{,}57+10}=2{,}56\ \text{V}$$

La tensió **puja amb la temperatura**, uns 55 mV per grau.

**b) Els dos llindars.** El sensor va a l'entrada negativa. La sortida és alta quan fa fred, i la làmpada s'encén. A l'entrada positiva hi ha un divisor amb dues resistències de 10 kΩ, que donaria 2,5 V, i una tercera, $R_3$, que ve de la sortida. Les dues de 10 equivalen a una de 5 kΩ connectada a 2,5 V. Quan la sortida passa de 0 a 5 V, el llindar es mou

$$\Delta V=5\cdot\dfrac{5}{5+R_3}$$

Volem 0,111 V, que és la diferència sense arrodonir. Surt $5+R_3=225$, i per tant $R_3=220$ kΩ, que és un valor normalitzat. Els llindars queden a **2,556 V** amb la làmpada encesa i a **2,444 V** amb la làmpada apagada: 26 i 24 graus. Falta la resistència de sortida cap als 5 V, perquè l'LM393 és de col·lector obert. Una d'1 kΩ és petita al costat dels 220 i no hi influeix.

![](img/exemple.png){width=16.5cm}

**c) El soroll.** Perquè la sortida canviï per error, el soroll hauria de saltar d'un llindar a l'altre: **111 mV**, el doble del que fa un grau. Amb un sol llindar, 10 mV de brunzit ja fan ballar la làmpada durant els 0,2 graus del voltant.

**d) L'exactitud.** Un offset de 2,5 mV, el pitjor cas de l'LM393B, són **0,05 graus**: no és el problema. Una resistència del divisor que s'aparti un 1 % mou el llindar uns 12 mV, **0,2 graus**. I una NTC amb una tolerància del 5 % es pot equivocar **més d'un grau**. El comparador és la peça més bona de la cadena. Es corregeix canviant una de les resistències per un potenciòmetre petit i ajustant-lo amb un termòmetre de confiança.

Hi ha un altre límit que no surt als càlculs. La làmpada encara és calenta quan s'apaga, i el terrari pot arribar a 27. Els llindars manen sobre **l'ordre**, no sobre la temperatura (tema 65).

**e) El cable trencat.** Sense NTC, el punt de mesura queda connectat només a massa: **0 V**. Per al comparador, això és un fred polar. Encén la làmpada i no l'apaga mai més. La tortuga es cou, i el circuit funciona exactament com l'hem dissenyat.

Es resol amb el segon comparador que l'LM393 ja porta a dins. Li fem dir «alt» només si el sensor dona **més de 0,5 V**, i unim les dues sortides amb un cable. Com que són de col·lector obert, n'hi ha prou que una digui que no perquè la làmpada s'apagui. Els 0,5 V correspondrien a **−17 °C**, i dins d'una casa això no és fred: és una avaria. Hem fet un comparador de **finestra**, sense gastar cap xip més.

::: {custom-style="Clau"}
**★ Conclusió:** tres resistències decideixen quan s'encén, i un cable entre dues potes decideix si la tortuga sobreviu a una avaria. La pregunta que ha de fer qui dissenya un comparador no és només «on poso el llindar?», sinó **«què contestarà quan li arribi una mentida?»**.
:::

**Variant per a l'ESO (3r o 4t): mesurar una pila sense tocar-la.** Un potenciòmetre connectat a 5 V dona una tensió que podem triar. Entre el cursor i el pol positiu d'una pila desconeguda, amb les masses unides, hi posem un voltímetre. Girem fins que marqui **zero**. Llavors el cursor és a la mateixa tensió que la pila, i no en surt gens de corrent. El valor es llegeix en una escala de paper enganxada a la rodeta. És el mètode que Poggendorff va proposar el 1841, i és una balança: dos plats i una agulla al mig.

**Variant de batxillerat: la comporta i els dos potenciòmetres.** Una comporta es controla amb un pont de potenciòmetres de 300 graus a 10 V. Amb un error de 12 graus, $V_e=12\cdot 10/300=0{,}4$ V. Si el potenciòmetre de la mesura té una càrrega de només 10 vegades la seva resistència, i és a 200 graus, el cursor hauria de donar 6,67 V i en dona

$$V=\dfrac{6{,}67}{1+\dfrac{2}{3}\cdot\dfrac{1}{3}\cdot\dfrac{1}{10}}=6{,}52\ \text{V}$$

Hi falten 145 mV, que són més de **4 graus**. L'alumnat ha de trobar en quina posició l'error és màxim. És un problema d'optimització amb una funció racional, i serveix a Matemàtiques. Després descobreix que, si es carrega **també** l'altre cursor, l'error a l'equilibri desapareix.

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «El gira-sol» → avaluació i DUA → seguretat. L'alumnat de 4t fa un panell que segueix el sol comparant dues llums, i descobreix que **voler encertar-la sempre surt car**.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes amb fonaments d'electricitat i electrònica. **CE5**, crit. 5.3: sistemes de control | Muntatge de circuits, físics o simulats · Sistemes de control programat |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1: sistemes automàtics. **CE5**, crit. 5.4 | *Operadors tecnològics*: electrònica **analògica bàsica** i digital · *Automatització i robòtica*: controladors, sensors i actuadors |
| **Tecnologia i Enginyeria I i II, batxillerat** (Decret 171/2022) | **I:** CE4, crit. 4.3 (circuits electrònics) i CE5, crit. 5.1 (control). **II:** CE5, crit. 5.1 (llaç obert i tancat) | *Sistemes elèctrics i electrònics* · *Automatització* |

**Progressió.** A 1r i 2n, la balança i la condició «si és més gran que». A 3r, un llindar amb codi. A 4t, la resta amb signe i la zona morta. A batxillerat, l'LM393 amb els dos llindars calculats i el pont de potenciòmetres. **Interdisciplinarietat:** Matemàtiques (desigualtats, valor absolut, cosinus), Física (moment d'una força, llum) i Biologia (com un gira-sol jove segueix el sol: creix més per un costat que per l'altre).

## 10.2 Mini situació d'aprenentatge: «El gira-sol» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** el centre es planteja un banc solar al pati per carregar mòbils. Val la pena que el panell **segueixi el sol**, o és millor deixar-lo quiet? Cada equip en construeix un de petit que es mou i ha de recomanar, amb dades, una opció o l'altra.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Observar (1 s) | Marquen l'ombra d'un pal cada deu minuts. Quants graus es mou el sol en una hora? | CE1 · 1.1 |
| 2 Dos ulls (2 s) | Dues LDR separades per un cartró. Quan una és a l'ombra, cap on s'ha de girar? | CE2 · 2.2 |
| 3 Decidir (2 s) | Codi de la resta i servo. Primer, sense marge | CE5 · 5.4 |
| 4 Calmar (1 s) | Zona morta, i mirar cada deu minuts en comptes de sempre | CE4 · 4.1 |
| 5 Provar (2 s) | Panell fix contra panell mòbil. Energia guanyada i energia gastada | CE2 · 2.3 |

**Els números del repte.** El sol es desplaça **15 graus per hora**. Un panell desviat un angle rep la llum multiplicada pel **cosinus**, i a prop de zero el cosinus gairebé no baixa. Amb 10 graus d'error es perd un **1,5 %**. És la dreta de la imatge, i és una sorpresa per a tothom.

![](img/clau.png){width=16.5cm}

**El moment clau** és a la fase 3. El programa diu: si l'esquerra és més gran, gira a l'esquerra; si no, gira a la dreta. El panell apunta al sol, i es posa a **tremolar** sense parar. Ningú no li ha dit què ha de fer quan són iguals, i de fet no ho són mai. Els equips busquen un cable fluix. La solució és d'una altra mena: decidir quina diferència **no importa**. Hi posen un marge i el servo calla. És la histèresi de l'apartat 6, o més ben dit la seva cosina, la **zona morta**.

**La segona sorpresa** ve de les LDR. Dues de la mateixa bossa, amb la mateixa llum, donen 512 i 560. El panell queda torçat i jura que apunta bé. Abans de comparar cal **igualar els plats buits**: es tapen totes dues amb el mateix paper blanc, s'apunta la diferència i es resta. És la tara d'una balança.

**La tercera** és la conclusió. Un panell d'1 W dona uns 5 Wh en un bon dia, i seguint el sol, potser un 25 % més: **1,25 Wh**. L'Arduino, encès deu hores, ja en gasta més de 2. El gira-sol **perd energia**. Han fracassat? Gens. Fan el càlcul amb un panell de 100 W, on el guany són 125 Wh i la despesa és la mateixa, i allà sí que surt a compte. La resposta depèn de la mida, i ho han demostrat ells.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: muntatge i calibratge, codi, prova amb dades i **recomanació argumentada** al centre. «No val la pena, i us ensenyem per què» puntua igual que un sí. Pregunta final individual: «què passa si la zona morta és de 40 graus? I si és de mig grau?».

**DUA.** Hi ha el codi amb blocs, amb text i amb buits. La comparació es treballa primer amb el cos: dues persones amb els ulls tancats han de dir de quin costat ve una llanterna. El valor de cada LDR es veu amb un número i amb una barra. Els rols giren. **Ampliació:** un segon eix, o fer-ho sense programa, amb un LM393 i dos llindars.

**Context local.** El càlcul es fa amb la radiació de Caldes de Montbui, que es pot consultar al web europeu PVGIS. La recomanació es presenta de debò a la direcció o al consell escolar.

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ El sol no es mira mai directament**, ni un moment, ni a través d'un forat o d'un vidre fosc. S'orienta amb l'ombra. **Elèctrica:** 5 V i panells petits. El servo s'alimenta a part, amb les masses unides, i cap muntatge es connecta a la xarxa. **Mecànica:** dits fora del braç del servo i base que no bolqui amb el vent. **Calor:** aigua i ombra a les sessions de pati. **Soldadura:** ulleres, suport i ventilació. **I sempre la pregunta de l'exemple:** si es desconnecta un sensor, on se'n va el panell? Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Comparar és la peça més petita d'un llaç de control i la que li dona sentit. En dos segles i mig ha passat de la **palanca** al **cursor**, al **nucli**, al **sincro**, al **xip** i al **codi**, i sempre respon una de dues preguntes: **quant falta** o **qui guanya**. Necessita un zero bo, un signe i saber quines diferències no importen. A l'aula, un panell que tremola davant del sol ensenya que decidir bé també és saber quan **no** cal moure's.
:::

Connecta amb els temes 42 (mètodes de zero), 45 (palanques i diferencial), 58 (operacional), 60 (Schmitt), 61 (pneumàtica), 62 (portes i bits), 65 (llaç tancat i error), 66 (sensors i galgues), 68 (mode comú i seguidor), 69 (servos i vàlvules), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Texas Instruments, full de dades i fitxa de producte de l'LM393B (SLCS005AH, abril de 2025) i de la família TLV3801 i TLV3901 · Analog Devices, full de dades de l'AD2S1210 i article d'*Analog Dialogue* 48-03 (2014) sobre resolvers en vehicles elèctrics · Espressif, documentació de l'ESP32-P4 (comparador analògic).

**Valors de manual, sense consulta nova:** linealitat dels potenciòmetres, velocitat de l'LM358, sensibilitat del Silverstat, comparador de l'Arduino UNO i dates històriques (Watt, Poggendorff, Panamà). El guany del 25 % en seguir el sol, el consum de l'Arduino i les lectures de les LDR són valors d'exemple.

**Càlcul i simulació propis:** corbes de càrrega, nombre de canvis amb un llindar i amb dos, pèrdua pel cosinus i llindars del terrari.

**Llibres de consulta:** Ogata, *Ingeniería de control moderna* · Creus, *Instrumentación industrial* · Horowitz i Hill, *The Art of Electronics*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T1/Tema 67, contrastat amb T2/Tema 67 i amb la versió en català (Tcat/Tema 67-1). Dels temes ja fets s'aprofiten el diagrama del llaç (65), l'Schmitt (60), el divisor amb NTC i les galgues (66), el mode comú i el seguidor (68) i el servo (69).

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| La dinamo tacomètrica és un element comparador (T1) | És un **sensor**. Compara quan es resta d'una referència |
| Les cèl·lules de seleni que generen tensió són «conductives» (T1, T2, Tcat) | Són **fotovoltaiques**. Les fotoconductives són les de sulfur de cadmi |
| Un comparador de tensions té tres sortides: <, = i > (T1) | L'analògic en té **dues**. La igualtat només existeix en digital |
| $V_{S1}=V_{S3}=V_{S2}/2$ al sincro (T1) | En valor. El signe és **contrari**, perquè cos 120° = −1/2 |
| El tacòmetre «de CA» dona tensió positiva o negativa segons el gir (T1) | Això ho fa el de **contínua**. En alterna canvia la fase |
| La fórmula del potenciòmetre carregat porta $R_i$ (T1, T2) | És la resistència de **càrrega**, $R_L$ |
| Amb dues cèl·lules no es pot saber el sentit de l'error (Tcat) | Sí: el diu el **signe** de la resta |
| Comparador «Silverstad» (T1, T2, Tcat) | **Silverstat**, com surt al glossari del mateix T1 |
| Cap menció de la histèresi ni de la finestra (T1, T2 i Tcat) | Apartats 6.2 i 6.3 |
| El sincro és el comparador d'angles més utilitzat (T1, T2) | Avui, **encoders i resolvers** amb la resta feta en codi |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **65 Control** | Detector d'error (1) · zero estable i inestable (5.2) |
| **60 Commutació** | Schmitt amb comparador (6.3 i 9) |
| **66 Captadors** | LVDT (4.1) · resolver (5.3) · cable trencat (9) |
| **69 Actuadors** | Pont de potenciòmetres (3.1) · tovera i paleta (2.2) |
| **70 Control programat** | Trampes de la resta en codi (7.2) · zona morta (10.2) |
| **Part pràctica** | Llindars amb histèresi (9) · potenciòmetre carregat (3.3) · comparador digital (7.1) |
