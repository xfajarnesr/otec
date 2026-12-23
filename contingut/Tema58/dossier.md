# Tema 58 · Dossier de consulta

*Circuits electrònics analògics bàsics · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Aquí es parla de **circuits**: les peces (díode, transistor, condensador) són al tema 57; els comparadors, al 67; i l'adaptació de senyals de control, al 68.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «alimenta, amplifica, opera i oscil·la».** Pensa en un megàfon. La pila l'**alimenta**, el transistor **amplifica** la veu, l'operacional hi fa **operacions** (filtrar, sumar) i, si acostes massa el micròfon a l'altaveu, el conjunt **oscil·la**: xiula. Quatre verbs, quatre famílies de circuits. Si et perds, torna al megàfon.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció: el megàfon que xiula ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *tota l'electrònica analògica fa una sola cosa: agafa energia d'una font i li dona la forma d'un senyal.* Si el senyal ve de fora, és un **amplificador**. Si el circuit se'l dona a si mateix, és un **oscil·lador**. I la font que ho alimenta tot també és un circuit analògic.
:::

Tothom ha sentit xiular un micròfon en un acte. En aquell xiulet hi ha el tema sencer. Hi ha una font que alimenta l'equip, un amplificador que engrandeix el so i un so que surt per l'altaveu, torna a entrar pel micròfon i es torna a amplificar. Quan el camí de tornada és prou fort, el sistema ja no necessita que parli ningú.

Un senyal és **analògic** quan pot prendre qualsevol valor dins d'un marge. La tensió que surt d'un micròfon copia la pressió de l'aire, instant a instant. En un circuit **digital** (temes 62 a 64) només compten dos nivells. El món que mesurem és analògic: la temperatura, la llum, la veu. Per això, encara que el processador sigui digital, a l'entrada i a la sortida de qualsevol aparell sempre hi ha circuits com els d'aquest tema.

![](img/megafon.png){width=16.5cm}

La imatge és el mapa conceptual. Cada color és un apartat, i es llegeix com una frase: la font **alimenta**, el transistor **amplifica**, l'operacional **opera** i el camí de tornada fa que tot plegat **oscil·li**.

## 1.1 Una història amb dos invents bessons

Abans de les vàlvules ja hi havia sons elèctrics sense voler. Els fanals d'arc voltaic de finals del segle XIX xiulaven. L'enginyera **Hertha Ayrton** va explicar per què ho feien, i el 1899 va ser la primera dona admesa a la institució britànica d'enginyers elèctrics. Gairebé alhora, William Duddell va connectar a un arc una bobina i un condensador i va aconseguir que sonés una nota triada per ell: l'«arc cantaire», un avantpassat dels oscil·ladors.

Amb el tríode va arribar l'amplificador. Edwin Armstrong va veure cap al **1912** que, si es retornava una part de la sortida a l'entrada, el guany es disparava i, passat un punt, la vàlvula oscil·lava sola. La mateixa realimentació, però al revés, va donar l'altre gran invent. El **1927**, Harold Black, dels laboratoris Bell, buscava com eliminar la distorsió dels repetidors telefònics. Se li va acudir en el transbordador que el duia a la feina: **restar** una part de la sortida a l'entrada. Es perd guany, i a canvi es guanya estabilitat i fidelitat.

::: {custom-style="Memoria"}
**◆ Dues realimentacions, dos circuits.** La **negativa** s'oposa al canvi i fa **amplificadors** estables. La **positiva** reforça el canvi i fa **oscil·ladors**. És la mateixa idea del termòstat (que frena) i de l'allau (que s'alimenta sola). Aquesta frase enllaça els apartats 3, 4 i 5.
:::

# ![](img/ic_endoll_D.png){height=0.55cm} 2 · Alimenta: la font d'alimentació ★

::: {custom-style="Clau"}
**★ En una línia:** la xarxa dona 230 V alterns i els circuits volen pocs volts continus. La font lineal hi arriba en quatre passos: **transforma, rectifica, filtra i estabilitza**.
:::

![](img/font.png){width=16.5cm}

El **transformador** (tema 57) baixa la tensió segons la relació d'espires i, sobretot, **aïlla**: no hi ha cap cable que uneixi la xarxa amb la sortida. Aquesta separació és el que permet tocar el circuit sense perill.

## 2.1 Rectificar: posar tota l'ona al mateix costat ★

El díode condueix en un sol sentit. Segons quants en posem i com, aprofitem mitja ona o l'ona sencera.

![](img/rectif.png){width=16.5cm}

En el de **mitja ona** un únic díode deixa passar els semicicles positius i bloqueja els negatius. És el més senzill i el pitjor: es desaprofita la meitat de l'ona. El valor mitjà de la sortida és

$$V_m=\frac{V_p}{\pi}=0{,}318\,V_p$$

En el de **presa mitjana**, el secundari del transformador té una connexió al centre. Cada meitat treballa mig cicle, i la sortida té el doble de valor mitjà. A canvi, el transformador és més car i cada díode ha d'aguantar en inversa el **doble** de la tensió de pic.

El **pont de Graetz** fa el mateix amb quatre díodes i un secundari normal. En cada semicicle en condueixen **dos**, en diagonal, i el corrent travessa la càrrega sempre en el mateix sentit:

$$V_m=\frac{2V_p}{\pi}=0{,}637\,V_p$$

És el muntatge habitual, i es ven en una sola càpsula amb quatre potes. El seu cost és que cauen dos díodes en sèrie, uns **1,4 V**. En una font de 12 V és poc; en una de 3 V és gairebé la meitat, i llavors s'usen díodes Schottky o transistors MOSFET que fan de díode.

Per comparar rectificadors es fa servir el **factor d'arrissament**: el valor eficaz de l'ondulació dividit pel valor mitjà. Surt 1,21 en mitja ona i 0,48 en ona completa. En el primer cas hi ha, doncs, més ondulació que corrent continu.

::: {custom-style="Alerta"}
**⚠ El valor de pic no és el que hi ha escrit al transformador.** Un secundari de «9 V» dona 9 V **eficaços**, i el pic és $9\sqrt{2}=12{,}7$ V. El condensador es carrega fins al pic. Qui posa un condensador de 10 V a la sortida d'un transformador de 9 V el fa rebentar.
:::

## 2.2 Filtrar: omplir les valls ★

L'ona rectificada baixa a zero cent vegades per segon. Es posa un **condensador** electrolític en paral·lel amb la càrrega. A prop del pic, els díodes condueixen i el carreguen; quan l'ona baixa, els díodes es bloquegen i és ell qui alimenta la càrrega fins al pic següent. La funció és la d'un dipòsit d'aigua a la teulada.

Quant baixa entre dos pics? Si suposem que la càrrega demana un corrent constant $I$ durant tot el temps d'espera, la càrrega perduda és $I\,t$. Com que $\Delta V=\Delta Q/C$, surt, per a l'ona completa i per a la mitja ona respectivament:

$$\Delta V\approx\frac{I}{2fC}\;;\;\;\Delta V\approx\frac{I}{fC}$$

La fórmula és aproximada **per excés**, i va bé que ho sigui: calcula el pitjor cas. La gràfica següent mostra el comportament real amb mig ampere.

![](img/arris.png){width=16.5cm}

Amb 1.000 µF la fórmula dona 5 V i el valor real és de 3,7. Amb 2.200 µF, 2,3 i 1,9. Com més gran és el condensador, millor funciona l'aproximació. Es veu també que duplicar la capacitat redueix l'ondulació més o menys a la meitat.

I per què no posar-n'hi un d'enorme? Perquè els díodes només condueixen a la punta de l'ona, durant una estona molt curta, i en aquell instant han de tornar tota la càrrega de cop. Apareixen **pics de corrent** molt superiors al corrent mitjà, que escalfen el transformador i embruten la xarxa. Per això els aparells de més de 75 W han de corregir la forma del corrent que prenen. El factor de potència és al tema 56.

Hi ha filtres millors amb una **bobina** en sèrie, com el filtre LC o el filtre en π. La bobina s'oposa als canvis de corrent mentre el condensador s'oposa als de tensió. A 50 Hz les bobines són grosses i cares i gairebé no se'n veuen. A alta freqüència són petites, i són a totes les fonts commutades.

## 2.3 Estabilitzar: retallar el que sobra ★

Encara queda ondulació, i a més la tensió canvia si varia la xarxa o el consum. L'estabilitzador en fa una línia recta.

**El díode Zener** és el més simple: una resistència en sèrie i el Zener en paral·lel amb la càrrega. La resistència s'ha de calcular amb l'entrada mínima i el consum màxim:

$$R=\frac{V_{min}-V_Z}{I_L+I_{Zmin}}$$

Per exemple, amb 9 V d'entrada, un Zener de 5,1 V, 20 mA de càrrega i 5 mA de mínim al Zener surten 156 Ω, i es posa la de 150. Si algú desconnecta la càrrega, tots els 26 mA passen pel Zener, que dissipa 0,13 W. És un circuit que gasta el mateix sempre, tant si es fa servir com si no. Només serveix per a corrents petits o com a tensió de **referència**.

**El seguidor Zener** hi afegeix un transistor en sèrie que porta el corrent gros. El Zener només ha de fixar la tensió de la base, i la sortida queda uns 0,7 V per sota.

**El regulador integrat** ho porta tot a dins: referència, amplificador d'error, transistor de pas i proteccions contra curtcircuits i excés de temperatura. Els de la família **78xx** donen una tensió fixa positiva, indicada per les dues últimes xifres (7805, 5 V), i els **79xx**, negativa. L'**LM317** és ajustable amb dues resistències: $V_o=1{,}25\,(1+R_2/R_1)$.

El 7805 necessita que l'entrada sigui, com a mínim, uns **2 V** més alta que la sortida: 7 V. Si l'ondulació baixa d'aquí, la sortida també ondula. Els reguladors **LDO** (*low dropout*) es conformen amb unes dècimes de volt.

::: {custom-style="Memoria"}
**◆ El regulador lineal és una aixeta.** Deixa passar el cabal just, i la pressió que sobra es perd. Tot el corrent de la càrrega travessa el regulador, i la potència que s'hi queda és $P=(V_e-V_s)\,I$. Es converteix **en calor**. Per això molts reguladors porten un dissipador.
:::

## 2.4 La font commutada: la que tens a la butxaca

El carregador del mòbil no té un transformador pesant ni un 7805. Segueix un altre ordre: primer **rectifica** directament la xarxa, després un transistor **trosseja** aquesta tensió contínua a desenes o centenars de quilohertz, un transformador petit de ferrita la baixa, i es torna a rectificar i a filtrar. Un circuit de control mesura la sortida i ajusta l'estona que el transistor està conduint.

El guany és doble. El transistor treballa **obert o tancat**, i en cap dels dos estats dissipa gaire: el rendiment és del 80 al 95 %. I com que la freqüència és mil vegades més alta, el transformador i els condensadors poden ser molt més petits. El preu són les **interferències**, que cal filtrar, i un disseny difícil. Les fonts lineals encara s'usen on importa que no hi hagi soroll, com en instruments de mesura i en àudio.

# ![](img/ic_transistor_D.png){height=0.55cm} 3 · Amplifica: el transistor i la potència ★

::: {custom-style="Clau"}
**★ En una línia:** un amplificador **no crea energia**: modela la de la font perquè tingui la forma del senyal d'entrada. Es descriu pel **guany**, la **impedància** d'entrada i de sortida i l'**amplada de banda**, i es jutja per la **distorsió** i el **rendiment**.
:::

## 3.1 Les xifres d'un amplificador

El **guany de tensió** és $A_v=V_o/V_i$. Sovint es dona en decibels, $20\log A_v$: un guany de 10 són 20 dB, i un de 200, 46 dB. El logaritme té un avantatge pràctic: quan es connecten etapes en cadena els guanys es multipliquen, i els decibels se sumen.

La **impedància d'entrada** ha de ser alta, perquè el circuit no carregui el sensor o el micròfon. La **de sortida** ha de ser baixa, perquè la tensió no caigui quan s'hi connecta la càrrega. És un divisor de tensió amagat (tema 55).

L'**amplada de banda** és l'interval de freqüències entre els dos punts on el guany cau 3 dB, és a dir, fins a 0,707 del màxim. En aquests punts la **potència** s'ha reduït a la meitat. L'oïda humana va de 20 Hz a 20 kHz; per a la veu telefònica clàssica n'hi havia prou amb l'interval de 300 a 3.400 Hz.

Hi ha tres maneres de deformar un senyal. La distorsió **d'amplitud** apareix quan el transistor surt de la zona recta i retalla els pics. La **de freqüència**, quan no totes s'amplifiquen igual. La **de fase**, quan unes es retarden més que les altres.

## 3.2 L'emissor comú, peça a peça ★

És l'amplificador de tensió clàssic amb un sol transistor.

![](img/emissor.png){width=16.5cm}

La dificultat és que el senyal d'un micròfon és altern i de mil·livolts, i el transistor només treballa a partir de 0,6 V i en un sol sentit. La solució és **polaritzar-lo**: donar-li un corrent de repòs, perquè el senyal pugui pujar i baixar al voltant d'aquest punt. Cada peça hi fa una feina:

- **R1 i R2** fixen la tensió de la base, uns 1,6 V.
- **RE** estabilitza: si el corrent puja, la tensió de l'emissor puja, la unió base-emissor queda menys polaritzada i el corrent torna a baixar. És **realimentació negativa**.
- **RC** converteix les variacions de corrent en variacions de tensió.
- **C1 i C2** deixen passar el senyal i bloquegen el continu, perquè les etapes no es destorbin.
- **CE** fa de drecera per al senyal: RE hi és per al continu, i no per a l'altern.

El **punt de treball Q** ha de quedar cap al centre de la **recta de càrrega**. A la gràfica, 3,9 V i 0,89 mA. Si quedés a prop del tall o de la saturació, l'ona sortiria retallada per una banda.

Per què la sortida està **invertida**? Quan la base puja, el corrent creix, cau més tensió a RC i el col·lector baixa. El guany es calcula amb la resistència interna de l'emissor, $r_e\approx 26\ \text{mV}/I_C$:

$$A_v\approx-\frac{R_C}{r_e}=-\frac{4700}{29}\approx-160$$

Això sense càrrega connectada. Si traiem CE, el guany cau a $-R_C/R_E=-4{,}7$. Sembla un mal negoci, però aquest segon valor depèn només de dues resistències i no pas de la temperatura ni del transistor. És exactament el tracte de Harold Black.

::: {custom-style="Memoria"}
**◆ La prova que està ben dissenyat.** En la família BC547 la β va de 110 a 800. En aquest circuit, el corrent de repòs passa de **0,83 a 0,92 mA**. El transistor canvia set vegades i el circuit, un 10 %. Un bon disseny no confia en la peça, sinó en les resistències.
:::

## 3.3 Els altres muntatges i les etapes

En el **col·lector comú**, o seguidor d'emissor, la sortida es pren a l'emissor. El guany de tensió és gairebé 1, però l'entrada és d'alta impedància i la sortida, de baixa: no amplifica tensió, amplifica corrent. En la **base comuna**, l'entrada és per l'emissor, la impedància d'entrada és molt baixa i va bé en alta freqüència. La taula comparativa és a l'apartat 4.1 del tema 57.

Un sol transistor no dona prou guany i s'encadenen **etapes**: les primeres augmenten la tensió i l'última dona corrent. Un parell **Darlington** són dos transistors en cascada que es comporten com un de sol amb una β de milers.

## 3.4 L'etapa de potència i les seves classes ★

L'última etapa ha de moure un altaveu de 8 Ω. Ja no importa tant el guany com el **rendiment**: quina part de l'energia de la font arriba a la càrrega. Depèn de quanta estona condueix cada transistor.

![](img/classes.png){width=16.5cm}

La **classe A** condueix sempre, també en silenci. Té poca distorsió i un rendiment màxim teòric del 25 % amb càrrega resistiva, o del 50 % si la càrrega s'acobla amb un transformador. La **classe B** reparteix la feina entre dos transistors complementaris, un per a cada semicicle, en muntatge *push-pull*. El rendiment teòric puja al 78,5 %, però al voltant del zero cap dels dos condueix i apareix la **distorsió de creuament**.

La **classe AB** ho arregla donant un petit corrent de repòs a tots dos. La **classe C** condueix menys de mig cicle: deforma molt, i només es fa servir en ràdio, amb un circuit ressonant que en refà l'ona. La **classe D** transforma el senyal en impulsos d'amplada variable (PWM) i commuta; un filtre recupera el so. Arriba al 90 % i és a gairebé tots els altaveus portàtils.

::: {custom-style="Alerta"}
**⚠ La D no vol dir «digital».** És només la lletra que venia després de la C. L'entrada d'un amplificador de classe D pot ser del tot analògica, i l'amplada dels impulsos varia de manera contínua.
:::

# ![](img/ic_triangle_D.png){height=0.55cm} 4 · Opera: l'amplificador operacional ★

::: {custom-style="Clau"}
**★ En una línia:** és un amplificador integrat amb **dues entrades** i un guany immens. Sol no serveix per amplificar. Amb realimentació negativa, el guany el decideixen **dues resistències**, i pot sumar, restar, integrar i filtrar.
:::

El nom ve dels anys quaranta, quan aquests circuits feien **operacions** en calculadores analògiques: una tensió representava un nombre, i un muntatge resolia una equació diferencial. L'operacional es va fer petit amb Bob Widlar, que en va dissenyar els primers integrats a Fairchild als anys seixanta. El **µA741**, de Dave Fullagar (1968), va ser el primer realment fàcil d'usar. Mig segle llarg després encara es fabrica: Texas Instruments en va revisar el full de dades el **febrer del 2026**.

## 4.1 Ideal i real

| Paràmetre | Ideal | µA741 (1968) | Conseqüència |
|----------------------|-------------|----------------------|--------------------------------|
| **Guany en llaç obert** | Infinit | Uns 200.000 | Uns microvolts ja el saturen |
| **Impedància d'entrada** | Infinita | De l'ordre de 2 MΩ | No carrega el sensor |
| **Impedància de sortida** | Zero | Desenes d'ohms | Aguanta la càrrega |
| **Producte guany-banda** | Infinit | Cap a 1 MHz | Més guany, menys banda |
| **Velocitat de canvi** | Infinita | 0,5 V/µs | Deforma senyals ràpids i grans |

La sortida mai no pot superar l'alimentació. Un operacional clàssic es queda 1 o 2 V abans, i els de tipus ***rail-to-rail*** hi arriben gairebé del tot. Moltes aplicacions fan servir alimentació simètrica, per exemple +9 i −9 V, perquè la sortida pugui ser negativa.

El **producte guany-amplada de banda** és una limitació que els temaris obliden. Amb 1 MHz, un muntatge de guany 100 només arriba a 10 kHz. Si es necessita més, es reparteix el guany en dues etapes.

## 4.2 Dues regles que ho resolen tot ★

::: {custom-style="Memoria"}
**◆ Les dues regles d'or** (amb realimentació negativa i sense saturar). **1.** Per les entrades **no entra corrent**. **2.** La sortida fa el que calgui perquè les dues entrades estiguin a la **mateixa tensió**. Amb això i la llei d'Ohm es dedueix qualsevol muntatge.
:::

Vegem-ho amb l'**inversor**. L'entrada positiva és a massa, i per la regla 2 la negativa també és a 0 V sense tocar-la: és una **massa virtual**. Per R1 passa $I=V_i/R_1$. Per la regla 1, tot aquest corrent continua per R2, i la sortida ha de ser

$$V_o=-R_2\,I=-\frac{R_2}{R_1}\,V_i$$

En el **no inversor**, el senyal va a l'entrada positiva. Per la regla 2 la negativa també val $V_i$, i no pas zero. R1 i R2 són un divisor que surt de la sortida:

$$V_i=V_o\,\frac{R_1}{R_1+R_2}\;;\;\;V_o=\left(1+\frac{R_2}{R_1}\right)V_i$$

![](img/oper.png){width=16.5cm}

El **seguidor** és el no inversor amb guany 1. Sembla inútil, i és dels més usats: copia la tensió d'un sensor feble sense demanar-li corrent. El **sumador** aprofita la massa virtual: cada entrada hi envia el seu corrent sense notar les altres, i això és una taula de mescles. El **restador** amplifica només la diferència. Un cable llarg capta el brunzit de 50 Hz als dos conductors per igual, i en restar-los desapareix. La versió millorada, l'**amplificador d'instrumentació**, és el que llegeix el cor en un electrocardiograma, amb senyals d'un mil·livolt.

En l'**integrador**, un condensador ocupa el lloc de R2 i la sortida és la integral de l'entrada: una ona quadrada es torna triangular. El **derivador** té el condensador a l'entrada i fa el contrari, però amplifica el soroll d'alta freqüència i a la pràctica s'evita. Si a la realimentació s'hi posen díodes, s'obtenen rectificadors **de precisió**, que funcionen amb senyals de mil·livolts, molt per sota dels 0,7 V.

## 4.3 Sense realimentació: el comparador

Sense realimentació, el guany és tan gran que la sortida només té dos valors: a dalt si guanya l'entrada positiva i a baix si guanya la negativa. És un **comparador**, la frontera entre el món analògic i el digital: «fa més de 25 graus?». Si el senyal té soroll, la sortida tremola al voltant del llindar. Es resol amb una mica de realimentació **positiva**, que crea dos llindars separats: el **trigger de Schmitt**. El desenvolupament és al tema 67.

## 4.4 Filtres: triar freqüències

Un **filtre** deixa passar unes freqüències i n'atenua d'altres. El més simple és una resistència i un condensador. La **freqüència de tall** és

$$f_c=\frac{1}{2\pi RC}$$

Amb 1,6 kΩ i 100 nF, uns 1.000 Hz. Si la sortida es pren al condensador, passen les baixes: **passabaix**. Si es pren a la resistència, les altes: **passaalt**. Combinant-los surten el **passabanda** i l'**eliminabanda**, com el que treu els 50 Hz de la xarxa.

Un filtre només amb R, C i L és **passiu**: atenua i canvia segons la càrrega. Si s'hi afegeix un operacional és **actiu**: pot amplificar, no nota la càrrega i no necessita bobines. Els controls de greus i aguts d'un equip de música en són l'exemple clàssic. Abans de digitalitzar un senyal sempre hi ha d'haver un filtre passabaix, perquè les freqüències massa altes no apareguin disfressades de baixes.

# ![](img/ic_ona_D.png){height=0.55cm} 5 · Oscil·la: circuits que fan el seu propi senyal ★

::: {custom-style="Clau"}
**★ En una línia:** un oscil·lador és un **amplificador que s'escolta a si mateix**. Per mantenir-se, el senyal ha de donar la volta sencera i tornar **igual de gran** i **en fase** (criteri de Barkhausen). No té entrada, però sí alimentació.
:::

![](img/oscil.png){width=16.5cm}

El **criteri de Barkhausen** posa dues condicions al llaç, format per un amplificador de guany $A$ i una xarxa que en retorna una fracció $\beta$. La primera és que el producte valgui 1. La segona és que el desfasament total sigui zero o un múltiple de 360°. Com que la xarxa depèn de la freqüència, les dues condicions només es compleixen en **una**: aquesta és la nota que sona.

$$A\,\beta=1\;;\;\;\varphi=0\ \text{o}\ 2\pi$$

Dues preguntes que fa tothom. **Com arrenca?** Amb el soroll que hi ha en qualsevol circuit, que conté una mica de totes les freqüències. A l'inici el guany del llaç ha de ser una mica superior a 1, i la freqüència afavorida creix. **Com s'atura?** Quelcom ha de reduir el guany quan l'amplitud ja és bona. El 1939, William Hewlett ho va fer amb una **bombeta**: en escalfar-se, la seva resistència puja i el guany baixa. Va ser el primer producte de Hewlett-Packard.

::: {custom-style="Exemple"}
**▶ El xiulet del megàfon, amb números.** Si el so tarda 3 ms a anar de l'altaveu al micròfon, a un metre de distància, es reforcen les freqüències que hi caben un nombre enter de vegades: 333 Hz, 667 Hz, 1.000 Hz… D'aquestes, xiula la que l'equip amplifica més. Per aturar-lo es trenca una de les dues condicions: s'abaixa el volum, s'allunya el micròfon o es canvia l'orientació. Es coneix com a **efecte Larsen**.
:::

## 5.1 Les quatre famílies

**RC, per a baixes freqüències.** En l'oscil·lador **per desplaçament de fase**, un transistor inverteix (180°) i tres cèl·lules RC hi afegeixen els altres 180°. Com que cada cèl·lula carrega l'anterior, no fan 60° exactes cadascuna, i el càlcul complet dona

$$f=\frac{1}{2\pi\sqrt{6}\,RC}\;;\;\;A\geq 29$$

El **pont de Wien** és més estable: $f=1/(2\pi RC)$, amb un guany de només 3. Amb 1,6 kΩ i 100 nF fa un to d'uns 1.000 Hz.

**LC, per a ràdio.** Una bobina i un condensador s'intercanvien l'energia a la freqüència de **ressonància**, $f=1/(2\pi\sqrt{LC})$. El transistor només reposa el que es perd, com qui empeny un gronxador. En el **Colpitts** la presa es fa entre dos condensadors, i en el **Hartley**, entre dues bobines.

**Quars, per a precisió.** El quars és **piezoelèctric**: si se li aplica una tensió es deforma, i si es deforma genera una tensió. Un cristall tallat a mida vibra gairebé sempre a la mateixa freqüència. El dels rellotges ho fa a **32.768 Hz**, que és $2^{15}$: dividint per dos quinze vegades surt un impuls exacte cada segon. És una de les millors aplicacions de les potències de 2 que es poden portar a classe.

**De relaxació, per a ones quadrades.** Un condensador es carrega fins a un llindar i es descarrega fins a un altre, una vegada i una altra. El **555** en mode astable és el clàssic de l'aula:

$$f=\frac{1{,}44}{(R_1+2R_2)\,C}$$

Amb 1 kΩ, 10 kΩ i 100 nF dona uns 690 Hz, un so clar en un brunzidor. En mode **monoestable** dona un sol impuls de durada $t=1{,}1\,RC$, i serveix de temporitzador.

::: {custom-style="Memoria"}
**◆ Quin triar?** **So**, RC. **Ràdio**, LC. **Hora exacta**, quars. **Fer pampallugues**, 555.
:::

# ![](img/ic_xip_D.png){height=0.55cm} 6 · L'analògica avui

::: {custom-style="Clau"}
**★ En una línia:** l'electrònica digital s'emporta els titulars, però cada aparell necessita una font, uns sensors i una sortida analògics. La normativa europea els empeny a gastar menys.
:::

![](img/xifres_avui.png){width=16.5cm}

**Un mercat que no s'atura.** Els xips analògics sumaran uns **103.757 milions de dòlars** el 2026, un 19,9 % més que el 2025 (previsió de WSTS i ESIA, 1 de desembre de 2026). És el **5,8 %** d'un mercat que aquest any s'ha disparat per les memòries; el 2025 eren l'11 %. Han crescut força, i alhora han perdut pes: un bon exemple per treballar percentatges a classe.

**Carregadors més sobris.** Avui un carregador petit no pot gastar més de **0,10 W** quan està endollat sense carregar res (Reglament UE 2019/1782). El **14 de desembre de 2028** el substitueix el Reglament UE 2025/2052, que baixa el límit a **0,075 W** per als de fins a 49 W, puja els rendiments mínims i generalitza el port USB-C. La Comissió calcula que l'augment d'eficiència estalviarà uns **0,7 TWh** l'any cap al 2035.

**Una font lineal ja no passaria.** Per a una font externa de 2,5 W com la de l'exemple següent, la fórmula del reglament vigent exigeix un rendiment mitjà d'un 73 %. La nostra es queda al 43 %, encara sense comptar-hi el transformador. A l'aula continua sent la millor per **entendre**, perquè cada pas es pot mesurar per separat.

**L'altra direcció.** Un amplificador pot treballar amb senyals d'un mil·livolt del cor o de microvolts del cervell. Els audiòfons, els marcapassos i els polsioxímetres són electrònica analògica al servei de les persones, i és una vocació que val la pena mostrar a classe.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple resolt: una font de 5 V i mig ampere ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Volem alimentar una maqueta amb **5 V i 0,5 A** des d'un transformador amb secundari de **9 V eficaços**, 50 Hz. Tenim un condensador de **2.200 µF** i un **7805**, que necessita 7 V a l'entrada. **a)** Comprova si funciona amb un pont de díodes. **b)** I si la xarxa baixa un 10 %? **c)** I amb un sol díode? **d)** Cal dissipador? *(Cada díode, 0,7 V. Unió del 7805: màxim 125 °C, i 50 °C/W sense dissipador.)*
:::

**a) Amb el pont.** El pic menys dos díodes, i després la caiguda del condensador:

$$V_{max}=9\sqrt{2}-1{,}4=11{,}3\ \text{V}\;;\;\;\Delta V=\frac{0{,}5}{2\cdot 50\cdot 0{,}0022}=2{,}3\ \text{V}\;;\;\;V_{min}=9{,}0\ \text{V}$$

Supera els 7 V. **Funciona.**

**b) Amb la xarxa un 10 % per sota.** El secundari dona 8,1 V, i el pic rectificat, 10,1 V. El mínim és $10{,}1-2{,}3=7{,}8$ V. **Encara funciona**, amb 0,8 V de marge.

**c) Amb un sol díode.** Es perd només una caiguda, però el condensador ha d'aguantar el doble de temps: $\Delta V=4{,}5$ V. Amb la xarxa normal, $12{,}0-4{,}5=7{,}5$ V: sembla que va. Amb un 10 % menys, $10{,}8-4{,}5=6{,}2$ V. **Falla.**

![](img/exemple.png){width=16.5cm}

La gràfica és la simulació exacta. Els mínims surten una mica més alts que a la fórmula, 8,2 i 6,8 V, perquè el condensador no s'espera el període sencer. La conclusió no canvia.

**d) La calor.** L'entrada mitjana és d'uns 10,2 V, i el regulador dissipa

$$P=(10{,}2-5)\cdot 0{,}5=2{,}6\ \text{W}\;;\;\;T=25+50\cdot 2{,}6=155$$

Són 155 °C a l'interior del xip, i el màxim és de 125: el xip es protegirà i tallarà. **Cal dissipador.** Per a un ambient de 40 °C dins la caixa, la resistència tèrmica total ha de ser inferior a $(125-40)/2{,}6=33$ °C/W.

::: {custom-style="Clau"}
**★ Conclusió:** amb la xarxa a 230 V les dues fonts funcionen, i al banc de proves semblen iguals. Les separa el **pitjor cas**. I de cada 5,8 W que entren al rectificador, 2,6 escalfen el regulador i 0,7 els díodes: el rendiment és del **43 %**. Aquí s'entén per què el món s'ha passat a les fonts commutades.
:::

**Variant per a l'ESO (4t): l'amplificador de veu.** Un micròfon dona 10 mV de pic i un LM386 els multiplica per 200. Quina tensió arriba a l'altaveu de 8 Ω, i quina potència? Surten $0{,}010\cdot 200=2$ V de pic i

$$P=\frac{V_p^2}{2R}=\frac{2^2}{2\cdot 8}=0{,}25\ \text{W}$$

Sembla poc, i de prop se sent molt bé: l'oïda és molt sensible i respon de manera logarítmica.

**Variant de batxillerat: el sensor i el trencaclosques de la saturació.** Un LM35 dona 10 mV per grau i volem llegir de 0 a 50 °C amb un Arduino de 5 V i 10 bits. Connectat directament, cada pas de 4,9 mV són **0,5 °C**. Amb un no inversor de guany 10 ($R_1=10$ kΩ i $R_2=90$ kΩ), cada pas és de **0,05 °C**. L'alumnat el munta amb un LM358 alimentat a 5 V i, passats uns 35 °C, la lectura s'encalla. Per què? Perquè la sortida d'aquest xip es queda aproximadament 1,5 V per sota de l'alimentació. Amb 9 V arriba als 5, però llavors cal protegir l'entrada de l'Arduino.

# ![](img/ic_alumnes_D.png){height=0.55cm} 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Que se'm senti» → avaluació i DUA → seguretat. L'alumnat construeix un amplificador de veu portàtil per a algú que ho necessita, i aprèn a dominar-ne el xiulet.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes aplicant fonaments d'**electricitat i electrònica**, amb seguretat | Muntatge d'esquemes i circuits elèctrics o electrònics, físics o simulats |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE5**, crit. 5.2: simuladors. **CE6**, crit. 6.1 i 6.3: ús responsable i servei | *Operadors tecnològics*: components electrònics **analògics bàsics** i simbologia; anàlisi i muntatge, físic i simulat, de circuits elementals |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.3: experimentar, mesurar i resoldre problemes de circuits electrònics | *Sistemes elèctrics i electrònics*: interpretació i representació d'esquemes de circuits electrònics analògics |

**Progressió.** A 3r, un 555 que fa sonar un brunzidor: es canvia una resistència i canvia la nota. A 4t, l'amplificador amb un integrat, com una caixa amb guany. A batxillerat, la font pas a pas amb l'oscil·loscopi i l'operacional amb les dues regles d'or. **Interdisciplinarietat:** Matemàtiques (funció sinus, valor absolut com a rectificador, logaritmes, potències de 2), Física (ones i ressonància) i Música (freqüència i timbre).

## 8.2 Mini situació d'aprenentatge: «Que se'm senti» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** hi ha persones a qui no se sent: qui té poca veu, qui fa de guia a l'aire lliure, qui es posa nerviós en públic. Cada equip dissenya un **amplificador de veu portàtil** per a una persona concreta del centre o del poble. Ha de funcionar amb pila, s'ha d'entendre a cinc metres i **no pot xiular**.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Escoltar (1 s) | Entrevisten la persona, proven a quina distància se la sent i pacten mida, pes i manera de portar-lo | CE1 · 1.1 |
| 2 Mesurar (1 s) | Veuen la seva veu a l'oscil·loscopi, o en un de virtual, i calculen el guany que cal | *Operadors tecnològics* |
| 3 Amplificar (2 s) | Simulen i munten a la protoboard micròfon, LM386 i altaveu de 8 Ω. Comparen guany 20 i guany 200 | CE5 · 5.2 · CE2 · 2.3 |
| 4 Domar (3 s) | Mesuren a quina distància xiula segons el volum, en fan la gràfica, trien la forma de la caixa i solden | CE2 · 2.2 · CE6 · 6.1 |
| 5 Parlar (1 s) | Prova real amb la persona usuària i lliurament amb esquema i fitxa de reparació | CE6 · 6.3 |

**El moment clau** és la fase 4. Apareix el xiulet, i el primer impuls és pensar que alguna cosa està trencada. No ho està: l'amplificador s'ha convertit en un oscil·lador. L'alumnat anota la distància a què comença a xiular per a cada posició del volum, i descobreix que hi ha una frontera. Per a aquesta edat, el criteri de Barkhausen és això: una corba feta amb una cinta mètrica i un potenciòmetre.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: explicació de la **funció** de cada bloc, càlcul i mesura del guany, qualitat del muntatge i utilitat per a la persona. La intel·ligibilitat es mesura de debò: algú llegeix deu paraules a cinc metres i es compten les que s'han entès. Un amplificador que no arriba a cinc metres, amb la causa ben explicada, pot treure la nota màxima en les altres files.

**DUA.** El so es pot **veure** a l'oscil·loscopi i **tocar** posant els dits a l'altaveu, de manera que un alumne sord hi pot participar del tot: el xiulet és una sinusoide que omple la pantalla. Esquema per blocs de colors per a qui li costa el simbòlic, mòduls premuntats per a qui no pot soldar, i paper de portaveu voluntari, mai imposat. **Ampliació:** un preamplificador amb BC547, o un filtre passabanda per a la veu. **Perspectiva de gènere:** Hertha Ayrton i els arcs que xiulaven obren la fase 4, i les tasques de muntatge i de documentació roten.

**Context local.** Es pot provar en una visita guiada a la Font del Lleó de Caldes de Montbui, on alumnat de 4t fa de guia a grups de primària: hi ha soroll d'aigua i de gent, i és una prova honesta. Cal acordar-ho abans amb les escoles.

**Sense oscil·loscopi?** Hi ha aplicacions gratuïtes de mòbil i d'ordinador que mostren l'ona captada pel micròfon propi. No s'hi connecta cap cable: només s'escolta el so.

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Elèctrica:** piles, o una font de laboratori comercial amb la sortida limitada. **L'alumnat no munta mai la part de 230 V**: el rectificador s'estudia a partir d'un transformador tancat i homologat de 9 o 12 V, amb fusible. **Oscil·loscopi:** la pinça de massa va a terra, i connectar-la a un circuit de xarxa pot provocar un curtcircuit. **Tèrmica:** el regulador i el seu dissipador cremen. **Condensadors:** polaritat i tensió nominal revisades, i ulleres. **Acústica:** el volum sempre comença a zero, ningú no s'acosta l'altaveu a l'orella i res d'auriculars en les proves del xiulet. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 9 · Conclusió ★

::: {custom-style="Clau"}
Els circuits analògics bàsics són quatre verbs. **Alimentar** és transformar, rectificar, filtrar i estabilitzar. **Amplificar** és modelar l'energia de la font amb la forma d'un senyal petit. **Operar** és fer matemàtiques amb tensions, amb un xip i dues resistències. **Oscil·lar** és amplificar-se a si mateix. La realimentació ho uneix tot: si frena, estabilitza; si empeny, fa sonar. El món digital comença i acaba en aquests circuits, i a l'aula n'hi ha prou amb un micròfon que xiula per obrir la porta.
:::

Connecta amb els temes 55 i 56 (càlcul i corrent altern), 57 (components), 59 i 60 (commutació), 66 a 68 (sensors, comparadors i adaptació de senyals), 62 (digital) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 10 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** WSTS i ESIA, previsió de tardor (1 de desembre de 2026) · Reglament (UE) 2019/1782, d'1 d'octubre, fonts d'alimentació externes · Reglament (UE) 2025/2052, de 13 d'octubre (DOUE del 24 de novembre de 2025), aplicable a partir del 14 de desembre de 2028.

**Fulls de dades:** µA741 (Texas Instruments, SLOS094H, febrer de 2026) · LM386 i LM358 (Texas Instruments) · L7805 (STMicroelectronics) · BC547 (onsemi) · LM35 i NE555 (Texas Instruments).

**Llibres de consulta:** Malvino i Bates, *Principios de electrónica* · Boylestad i Nashelsky, *Electrónica: teoría de circuitos* · Horowitz i Hill, *The Art of Electronics* · Sedra i Smith, *Microelectronic Circuits*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T1/Tema 58, contrastat amb T3/Tema 58A. Del tema 57 s'aprofiten el díode, el Zener, la recta de càrrega i els muntatges del transistor; del 55, el divisor de tensió; del 56, els valors eficaç i de pic.

# ![](img/ic_alerta_D.png){height=0.55cm} 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| La xarxa europea és de 220 V (T1) o de «200 a 380 V» (T3) | **230 V** eficaços, i 400 V entre fases |
| L'electrolític té un **àcid** com a dielèctric (T1) | El dielèctric és una capa d'**òxid** d'alumini |
| Mitja ona: «121 % **més** d'altern que de continu» (T1) | L'altern és el 121 % **del** continu: un 21 % més |
| L'operacional té terminal de **massa** (T1) | No en té: la massa és la referència del circuit |
| En el no inversor, l'entrada negativa val zero (T1) | Val **$V_i$**; zero és a l'inversor |
| Sumador: $V_o=V_1+V_2$ (T1) | $V_o=-(V_1+V_2)$ |
| L'amplada de banda «és el guany» segons la freqüència (T1) | És l'**interval** entre les dues freqüències de tall |
| Al tall, el guany baixa un 20 % (T3) | Baixa un **29 %** (0,707); la potència, un 50 % |
| El seguidor és un «amplificador de corrent» amb R1 infinita (T3) | És un amplificador de **tensió** de guany 1, que adapta impedàncies |
| Cada cèl·lula RC desfasa 60° i $f=1/(2\pi\sqrt{3}RC)$ (T3) | Es carreguen entre elles: **$\sqrt{6}$** i guany 29 |
| Oscil·lador de «Harley», pont de «Graez» (T3) | **Hartley** i **Graetz** |
| En 5RC el condensador té tota la càrrega (T3) | En té el **99,3 %** |
| L'ajust de l'offset del 741 es fa amb dues potes (T1) | Als fulls del 2026, TI ha **eliminat** aquesta funció |
| Cap menció a la classe D ni al producte guany-banda | Apartats 3.4 i 4.1 |

## 11.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **60 Commutació amb transistors** | Classe D i font commutada (2.4 i 3.4) · 555 (5.1) |
| **67 Comparadors** | Operacional sense realimentació i Schmitt (4.3) |
| **68 Amplificació i adaptació de senyals** | Guany, impedància, muntatges i filtres (3.1 i 4) · LM35 (7) |
| **65 Sistemes de control** | Realimentació negativa i positiva (1.1 i 5) |
| **64 Circuits seqüencials** | Rellotge de quars i 555 (5.1) |
| **69 Elements actuants** | Etapes de potència (3.4) |
| **Part pràctica** | Font de 5 V amb pitjor cas (7) · fórmules de l'operacional (4.2) |
