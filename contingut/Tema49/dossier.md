# Tema 49 · Dossier de consulta

*Màquines elèctriques de corrent altern: constitució, funcionament i aplicacions característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «C-T-A-S-R-A».** **C**amp giratori (els principis) → **T**ransformador (la màquina quieta) → **A**síncron (el motor que persegueix el camp) → **S**íncron (l'alternador que hi va enganxat) → **R**endiment (pèrdues i eficiència) → **A**ula. Imagina el viatge de l'electricitat al revés: el motor de la bomba que tens davant, el transformador del carrer i, al final, l'alternador de la central.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *totes les màquines de corrent altern funcionen amb un camp magnètic que canvia.* En el **transformador** el camp és quiet en l'espai però varia en el temps, i això permet canviar la tensió sense cap peça mòbil. En les màquines **rotatives**, tres bobines alimentades amb trifàsica creen un **camp que gira** a la velocitat de sincronisme $n_s=60f/p$: el **motor asíncron** el persegueix sense atrapar-lo mai i la **màquina síncrona** hi gira enganxada.
:::

Una **màquina elèctrica** és un convertidor d'energia que funciona per inducció i en què almenys una de les energies és elèctrica. Les de **corrent altern** (CA) poden ser **estàtiques**, el **transformador**, que canvia la tensió i el corrent sense canviar la freqüència, o **rotatives** i reversibles, **generadors** o **motors**. Entre les rotatives, les **asíncrones o d'inducció** giren una mica més lentes que el camp i són el motor industrial per excel·lència, i les **síncrones** hi giren exactament i són els alternadors de totes les centrals. El **motor universal** funciona amb CA però és un motor sèrie de col·lector (tema 48).

El tribunal espera, per a cada màquina, tres capes ordenades: **constitució**, **funcionament** i **aplicacions**, amb els problemes pràctics de l'arrencada, la regulació de la velocitat i el rendiment. I llegides en clau actual: el **variador de freqüència** ha fet del motor d'inducció un motor de velocitat variable, i el cotxe elèctric ha portat el **motor síncron d'imants** a milions de llars.

![](img/historia.png){width=16.5cm}

La història del tema és la de la «guerra dels corrents». La **inducció** de **Faraday** (1831) les explica totes, però el corrent altern no va ser pràctic fins que es va poder transformar: després del «generador secundari» de **Gaulard i Gibbs** (1882), els hongaresos **Zipernowsky, Bláthy i Déri** (ZBD) van patentar el 1885 el transformador de **nucli tancat**. El mateix any **Galileo Ferraris** va descobrir el **camp giratori**; **Tesla** va patentar el motor polifàsic el 1888 i **Dolivo-Dobrovolski** (AEG) va fer el motor **trifàsic de gàbia** el 1889. La línia **Lauffen-Frankfurt** (1891, 175 km) i la central del **Niàgara** (1895) van donar la victòria al corrent altern.

![](img/mapa.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Els **sistemes amb motor elèctric** van consumir el **53 %** de l'electricitat mundial el 2023, i el 72 % de la de la indústria (IEA 4E EMSA, 2025). Per això la UE obliga des del juliol del 2021 que els motors de 0,75 a 1.000 kW siguin com a mínim **IE3**, i des del 2023 **IE4** els de 75 a 200 kW (Reglament (UE) 2019/1781). El **cotxe elèctric** ja és més d'una cinquena part dels cotxes venuts al món (IEA, 2025), i més del 75 % porta motors síncrons d'imants (IDTechEx, 2023). I l'apagada del 28 d'abril de 2025 va recordar que els grans alternadors síncrons aporten **inèrcia** i **control de tensió** a la xarxa (ENTSO-E, 2026).
:::

# ![](img/ic_gir_D.png){height=0.55cm} 2 · Principis: inducció i camp giratori ★

::: {custom-style="Clau"}
**★ En una línia:** un flux que varia indueix una fem ($e=-N\,d\Phi/dt$, Faraday-Lenz) i un corrent dins un camp rep una força ($F=B\,I\,l$, Laplace). Si alimentem **tres bobines desplaçades 120°** amb **tres corrents desfasats 120°**, el camp resultant té **mòdul constant** i **gira** a la velocitat de sincronisme $n_s=60f/p$.
:::

![](img/camp_giratori.png){width=16.5cm}

## 2.1 Les lleis de sempre

Les lleis de **Faraday**, **Lenz** i **Laplace** són les del tema 48. El que canvia és d'on surt la variació del flux: al transformador, el flux varia **sense moviment**; a les màquines rotatives, és **el camp el que gira** respecte dels conductors. Si el flux és sinusoïdal, la fem eficaç d'una bobina de $N$ espires és:

$$E=4{,}44\,f\,N\,\Phi_{max}$$

És l'equació bàsica del transformador: per a una tensió i una freqüència donades, el flux màxim queda fixat. Un transformador de 60 Hz connectat a 50 Hz té un 20 % més de flux, se satura i s'escalfa.

## 2.2 El camp magnètic giratori

Una sola bobina alimentada amb CA crea un camp **pulsant**: té sempre la mateixa direcció i canvia de valor i de sentit. Si en canvi posem tres bobines iguals a l'estator, desplaçades 120° en l'espai, i les alimentem amb un sistema **trifàsic**, els tres camps sumats donen un vector de **mòdul constant**, igual a 1,5 vegades el màxim d'una sola fase, que **gira** a velocitat uniforme. És el teorema de **Ferraris**. A la figura, en quatre instants successius el vector resultant és igual però apunta en direccions diferents. Amb una parella de pols ($p=1$), el camp fa una volta per cada període: $3.000$ min⁻¹ a 50 Hz. Si el bobinat es repeteix per fer $p$ parelles de pols, el camp gira $p$ vegades més lent:

$$n_s=\dfrac{60\,f}{p}\;\;[\text{min}^{-1}]$$

A 50 Hz, les velocitats possibles són 3.000, 1.500, 1.000, 750 min⁻¹… Per **invertir el sentit** del camp n'hi ha prou amb **intercanviar dues fases**: la seqüència passa de U-V-W a U-W-V. Amb monofàsica no hi ha camp giratori i cal un truc per arrencar (apartat 4.7).

::: {custom-style="Alerta"}
**⚠ No confonguis** $p$ (parelles de pols) amb el nombre de pols ($2p$). Un motor de «4 pols» té $p=2$ i $n_s=1.500$ min⁻¹. Molts problemes de llibre surten malament per aquest error. Tampoc no diguis que el camp giratori «necessita un rotor que giri»: el crea l'estator, quiet, gràcies al desfasament dels corrents.
:::

# ![](img/ic_transformador_D.png){height=0.55cm} 3 · El transformador ★

::: {custom-style="Clau"}
**★ En una línia:** dues bobines (primari i secundari) al voltant d'un **nucli de xapa magnètica** comú. El flux altern del primari indueix una fem al secundari. Les tensions són proporcionals a les espires i els corrents, inversament proporcionals: **$u_1/u_2=N_1/N_2=m$**. La potència i la freqüència es mantenen, i el rendiment dels grans supera el 99 %.
:::

![](img/trafo.png){width=16.5cm}

## 3.1 Constitució

El **nucli** forma el circuit magnètic. És de **xapa d'acer al silici de gra orientat**, laminada en fred i aïllada per una cara, d'unes dècimes de mil·límetre de gruix: el silici redueix les pèrdues per histèresi, i la laminació, les de corrents de Foucault. Les parts on van els bobinats són les **columnes**, i les que les uneixen, les **culates**. N'hi ha **de columnes** (més fàcils d'aïllar) i **cuirassats** (bobinats a la columna central, de doble secció; menys dispersió).

Els **bobinats**, de coure o d'alumini, solen ser **concèntrics**, amb el de baixa tensió a dins perquè és més fàcil d'aïllar. La **refrigeració** és en **sec** (aire o resina, on hi ha risc d'incendi) o en **bany d'oli** dins una cuba amb radiadors; l'oli aïlla i refrigera (mineral, de silicona o èsters vegetals). Completen la màquina els **passatapes** (més alts com més tensió), el **dipòsit d'expansió**, el **relé Buchholz** (detecta els gasos d'un defecte intern) i el **canviador de preses**, que ajusta la relació uns pocs per cent per compensar les caigudes de tensió.

## 3.2 Funcionament

En el **transformador ideal** no hi ha pèrdues ni dispersió, i el nucli no necessita corrent per magnetitzar-se. El mateix flux travessa les dues bobines, i per Faraday:

$$\dfrac{u_1}{u_2}=\dfrac{N_1}{N_2}=m\;\;\;\;\;\;\dfrac{i_1}{i_2}=\dfrac{N_2}{N_1}=\dfrac{1}{m}\;\;\;\;\;\;S_1=U_1I_1=U_2I_2=S_2$$

Si $m>1$ és **reductor** i, si $m<1$, **elevador**. La càrrega del secundari «es veu» des del primari multiplicada per $m^2$, i per això el transformador també serveix per **adaptar impedàncies** (un altaveu a un amplificador de tubs). Com que funciona per la **variació** del flux, **amb CC no transforma**: el flux seria constant, no hi hauria fem i el primari, amb una resistència de pocs ohms, es cremaria.

El **transformador real** té resistència als bobinats, flux de dispersió, corrent magnetitzant i pèrdues al ferro, i es caracteritza amb dos assajos. En el **de buit** (secundari obert, tensió nominal) el corrent és d'uns pocs per cent del nominal i la potència absorbida són les **pèrdues al ferro**. En el **de curtcircuit** (secundari curtcircuitat) es puja la tensió fins al corrent nominal: aquesta tensió és la $u_{cc}$, uns pocs per cent de la nominal, i la potència són les **pèrdues al coure**. La $u_{cc}$ fixa la caiguda de tensió en càrrega i el corrent de curtcircuit, $I_n\cdot100/u_{cc}(\%)$. El rendiment és màxim quan les pèrdues al coure (variables amb $I^2$) igualen les del ferro (fixes).

## 3.3 Transformadors trifàsics i especials

Un **transformador trifàsic** té tres columnes, amb un primari i un secundari a cadascuna, que es poden connectar en estrella (Y), triangle (D) o ziga-zaga (z). El **grup de connexió** indica les connexions i el desfasament entre primari i secundari en múltiples de 30°. El més habitual en distribució és el **Dyn11**: triangle a alta, estrella amb neutre a baixa (per tenir 230 V entre fase i neutre i 400 V entre fases) i 330° de desfasament. Els transformadors de distribució de la UE han de complir uns límits màxims de pèrdues en buit i en càrrega des del 2015 i més estrictes des del juliol del 2021 (Reglament (UE) 548/2014).

Entre els **especials** hi ha l'**autotransformador** (un sol bobinat amb una presa: més petit i barat si $m$ és a prop d'1, però sense aïllament entre primari i secundari), els **de mesura** (de tensió, que donen 110 V, i d'intensitat, amb el primari en sèrie amb la línia i 5 A o 1 A al secundari), els **d'aïllament i de seguretat** (separació galvànica; 24 V o menys a l'aula), els de **soldadura** i els **d'alimentació**, avui gairebé tots commutats d'alta freqüència.

::: {custom-style="Alerta"}
**⚠ Seguretat:** **mai no s'obre el secundari d'un transformador d'intensitat en servei.** Sense corrent al secundari que compensi el del primari, tot el corrent de la línia magnetitza el nucli: el secundari pot assolir milers de volts i el nucli es sobreescalfa. Abans de treure l'amperímetre, cal curtcircuitar els borns del secundari.
:::

## 3.4 Per què 400 kV?

![](img/trafo_xarxa.png){width=16.5cm}

Les pèrdues d'una línia són $P_J=R\,I^2$ i, per a una mateixa potència, el corrent és inversament proporcional a la tensió: **multiplicar la tensió per 10 divideix les pèrdues per 100**. Per això l'alternador genera a uns 20 kV, un elevador la puja a 400 o 220 kV, les subestacions la baixen a mitja tensió i els centres de transformació la deixen a 400/230 V. Aquest esglaonament només és possible amb CA: és el motiu pel qual va guanyar la guerra dels corrents (temes 1 i 2).

::: {custom-style="Memoria"}
**◆ Tres frases per al transformador:** *les tensions van amb les espires; els corrents, al revés; la potència no canvia.* I una quarta per a les preguntes trampa: *amb continu no funciona, perquè sense variació de flux no hi ha inducció.*
:::

## 3.5 Variant de batxillerat: el transformador del barri

::: {custom-style="Exemple"}
**▶ Enunciat.** El centre de transformació que alimenta l'institut té un transformador de **630 kVA**, 25 kV/420 V, Dyn11, amb $u_{cc}=4$ %, pèrdues en buit $P_0=0{,}8$ kW i pèrdues al coure a plena càrrega $P_{cc}=6{,}5$ kW (valors típics de catàleg). Calcula el corrent nominal del secundari, el corrent de curtcircuit i la càrrega de rendiment màxim.
:::

El corrent nominal al costat de baixa és $I_{2n}=\dfrac{S}{\sqrt{3}\,U_2}=\dfrac{630.000}{\sqrt{3}\cdot420}=866$ A. El corrent de curtcircuit franc als borns del secundari és $I_{cc}=\dfrac{I_{2n}\cdot100}{u_{cc}}=\dfrac{866\cdot100}{4}=21.650$ A: uns **22 kA**, i per això els interruptors del quadre general de l'edifici necessiten poders de tall de desenes de kA, molt més que els 4.500 A del quadre d'un pis, que ja queda lluny i darrere de molts metres de cable (tema 53).

Les pèrdues al coure van amb el quadrat de l'índex de càrrega $x=S/S_n$; el rendiment és màxim quan $x^2P_{cc}=P_0$, és a dir, $x=\sqrt{\dfrac{0{,}8}{6{,}5}}=0{,}35$. El transformador treballa al millor rendiment amb un **35 %** de càrrega, uns 220 kVA. Amb $\cos\varphi=1$, el rendiment a plena càrrega és $\eta=\dfrac{630}{630+0{,}8+6{,}5}=98{,}9$ %, i al 35 % puja al 99,3 %. No és casualitat: un transformador de distribució està connectat les 8.760 hores de l'any però gairebé mai a plena càrrega, de manera que el fabricant el dissenya amb **poques pèrdues al ferro**, que es paguen totes les hores, encara que això encareixi el coure.

::: {custom-style="Clau"}
**★ Conclusió:** el rendiment del transformador és altíssim a qualsevol càrrega raonable; el que el tribunal vol sentir és el **criteri de disseny** ($P_{Cu}=P_{Fe}$) i la conseqüència pràctica de la $u_{cc}$: limita el corrent de curtcircuit i obliga a dimensionar el poder de tall de les proteccions.
:::

# ![](img/ic_motor_D.png){height=0.55cm} 4 · El motor asíncron o d'inducció ★

::: {custom-style="Clau"}
**★ En una línia:** l'estator crea un camp giratori; el camp indueix corrents a les barres del rotor, i aquests corrents, dins el camp, fan parell. El rotor gira **una mica més lent que el camp** (si el pogués atrapar, no hi hauria inducció ni parell): la diferència relativa és el **lliscament**, $s=(n_s-n)/n_s$, d'un 2-5 % a plena càrrega. És robust, barat i quasi sense manteniment.
:::

![](img/asincron.png){width=16.5cm}

## 4.1 Constitució

L'**estator** és un paquet de xapes ranurades dins una **carcassa** amb aletes, amb el **bobinat trifàsic** a les ranures i els sis extrems a la **caixa de borns**: U1, V1, W1 (principis) i U2, V2, W2 (finals), desplaçats perquè amb tres plaquetes es connecti en **estrella** o en **triangle**. Una placa de **400/690 V** vol dir: a 400 V, **triangle**; a 690 V, estrella. És la condició per poder arrencar-lo en estrella-triangle a 400 V.

El **rotor de gàbia d'esquirol** té barres d'alumini injectat (o de coure) unides per dos anells, sense cap connexió exterior: és el més habitual. El **de rotor bobinat** (o d'anells) porta un bobinat trifàsic connectat a tres anells amb escombretes, per afegir resistències i arrencar amb més parell i menys corrent; avui només es veu en grues, molins i accionaments especials. L'**entreferro** és de dècimes de mil·límetre, perquè el corrent magnetitzant sigui baix.

## 4.2 Funcionament i lliscament

El camp giratori talla les barres del rotor aturat i hi indueix fems; com que són en curtcircuit, hi circulen corrents que, dins el camp, reben forces de Laplace i arrosseguen el rotor en el sentit del camp (Lenz: el rotor «intenta» reduir la velocitat relativa). A mesura que s'accelera, la velocitat relativa i el corrent baixen fins que el parell iguala el de la càrrega. El rotor **no pot arribar mai a $n_s$**: sense moviment relatiu no hi hauria corrent ni parell. Per això és **asíncron**.

$$s=\dfrac{n_s-n}{n_s}\;\;\;\;\;\;f_2=s\,f\;\;\;\;\;\;P_{Cu2}=s\,P_a$$

La freqüència dels corrents del rotor és $f_2=s\,f$, només uns quants hertz en marxa, i per això les pèrdues al ferro del rotor són petites. La tercera fórmula és la clau del balanç de potències: de la potència que travessa l'entreferro, $P_a$, una fracció $s$ es perd per efecte Joule al rotor i la resta, $(1-s)P_a$, es converteix en potència mecànica. Un motor que treballa amb molt lliscament escalfa el rotor i malbarata energia.

![](img/corba_parell.png){width=16.5cm}

## 4.3 La corba parell-velocitat ★

La corba té tres punts que cal saber dibuixar: el **parell d'arrencada** ($n=0$, típicament 1,5-2,5 $T_n$ en motors de gàbia), el **parell màxim** o de bolcada (2-3 $T_n$, a un 10-20 % de lliscament) i el **punt nominal**, a pocs per cent de $n_s$ (ordres de magnitud de catàleg; Fraile Mora, 2008). Entre el màxim i $n_s$ hi ha la **zona estable**: si la càrrega augmenta, el motor perd una mica de velocitat i guanya parell fins a equilibrar-se. Per això és un motor de **velocitat quasi constant**. Si la càrrega supera el parell màxim, el motor es «bolca», s'atura i absorbeix el corrent d'arrencada: cal una protecció tèrmica. El parell va amb el **quadrat de la tensió**: un 10 % menys de tensió és un 19 % menys de parell.

En bombes i ventiladors, les **lleis d'afinitat** diuen que la potència va amb el **cub** de la velocitat (és la corba de parell resistent de la figura). Passar de 1.460 a 1.160 min⁻¹ deixa la potència en $(1.160/1.460)^3=0{,}50$: la meitat. És l'estalvi dels variadors.

## 4.4 L'arrencada ★

A l'arrencada el rotor està aturat ($s=1$), el moviment relatiu és màxim i el motor es comporta com un transformador amb el secundari en curtcircuit: el corrent és de **5 a 8 vegades el nominal** en motors de gàbia (Fraile Mora, 2008). Això provoca caigudes de tensió a la xarxa i esforços als bobinats. Per això la **ITC-BT-47** del Reglament electrotècnic per a baixa tensió obliga, en general, que els motors de més de 0,75 kW tinguin dispositius que limitin la relació entre el corrent d'arrencada i el de plena càrrega (REBT, 2002):

| Potència del motor de CA | 0,75-1,5 kW | 1,5-5 kW | 5-15 kW | Més de 15 kW |
|-------------------|------------|------------|------------|------------|
| $I_{arr}/I_n$ màxim | 4,5 | 3 | 2 | 1,5 |

![](img/arrencada.png){width=16.5cm}

Els mètodes d'arrencada són aquests:

- **Directe**: el més senzill i el de més parell; només per a motors petits o si la xarxa ho admet.
- **Estrella-triangle (Y-Δ)**: arrenca en estrella i un temporitzador el passa a triangle; **el corrent de línia i el parell es divideixen per 3**. Cal un motor de 400/690 V i una càrrega lleugera a l'arrencada.
- **Autotransformador**: tensió reduïda (per exemple, el 65 %); corrent de línia i parell baixen amb el quadrat de la tensió.
- **Resistències rotòriques**: només en rotor bobinat; menys corrent i més parell.
- **Arrencador suau**: tiristors que pugen la tensió en rampa.
- **Variador de freqüència**: arrenca a freqüència baixa amb el parell nominal i un corrent proper al nominal, i a més regula la velocitat.

::: {custom-style="Memoria"}
**◆ Estrella-triangle, «divideix per tres».** En estrella, cada bobina té $1/\sqrt3$ de la tensió i hi passa $1/\sqrt3$ del corrent; i el corrent de línia en triangle és $\sqrt3$ vegades el de fase. El producte dona $1/3$. El parell, que va amb el quadrat de la tensió, també baixa a $1/3$.
:::

## 4.5 Inversió del gir i frenada

Per **invertir el gir** n'hi ha prou amb **intercanviar dues fases** qualssevol a l'alimentació: el camp giratori canvia de sentit. En un quadre, es fa amb dos contactors amb **enclavament** elèctric i mecànic perquè no es tanquin mai tots dos alhora (curtcircuit entre fases): és el circuit clàssic d'inversió del tema 59. Per **frenar**, es pot fer a **contracorrent** (invertint dues fases fins que s'atura, amb un corrent molt alt), per **injecció de CC** a l'estator (crea un camp fix que frena el rotor) o de manera **regenerativa** amb un variador, retornant energia a la xarxa o a la bateria quan la càrrega arrossega el motor per sobre de $n_s$, que llavors funciona com a generador asíncron.

## 4.6 Regulació de la velocitat

De $n=\dfrac{60f}{p}(1-s)$ surten tres maneres de canviar la velocitat. **Canviar el nombre de pols** dona velocitats fixes (motor **Dahlander**, 1.500/3.000 min⁻¹, en ventiladors de dues velocitats). **Augmentar el lliscament** amb resistències rotòriques o reduint la tensió és senzill però malbarata energia ($P_{Cu2}=sP_a$). **Canviar la freqüència** amb un **variador** és el mètode actual: un rectificador i un **inversor d'IGBT** amb PWM donen una trifàsica de freqüència i tensió variables. Fins a la freqüència nominal es manté $U/f$ constant (**parell constant**); per sobre, la tensió ja no creix i el motor treballa a **potència constant**, com en el debilitament de camp de la màquina de CC (tema 48).

## 4.7 Motors monofàsics

Una sola bobina fa un camp pulsant, sense parell d'arrencada: cal un segon camp desfasat. Al **motor de fase partida amb condensador**, un bobinat auxiliar a 90° amb un condensador en sèrie crea el desfasament; el condensador pot ser només d'arrencada o permanent. És el motor de rentadores, compressors domèstics i bombes petites. Al **motor d'espira de sombra**, una espira de coure en curtcircuit en part de cada pol retarda el flux: és barat i de rendiment baix, per a ventiladors i extractors petits, i no es pot invertir.

::: {custom-style="Alerta"}
**⚠ No diguis** que el lliscament és $(n_s-n)/n$: el denominador és $n_s$. Ni que els motors d'inducció «no es poden regular»: era cert fa quaranta anys; avui el variador de freqüència els regula millor que un motor de CC i domina la indústria i la tracció. Tampoc no diguis que el corrent d'arrencada és alt «perquè el motor és pesat»: és alt perquè, aturat, el lliscament és 1 i el motor és un transformador en curtcircuit.
:::

## 4.8 Llegir la placa de característiques

![](img/placa.png){width=16.5cm}

A l'aula i al tribunal, la placa és la manera més ràpida de demostrar que es domina el motor. Les dades d'una placa típica d'un motor de 7,5 kW i 4 pols s'han de saber «llegir en veu alta». **400/690 V Δ/Y** vol dir que cada bobina suporta 400 V: a la xarxa de 400 V es connecta en triangle, i això permet l'arrencada estrella-triangle. **7,5 kW** és la potència **útil a l'eix**, no l'elèctrica absorbida: amb un rendiment del 90,4 % (el mínim IE3 per a aquesta potència, IEC 60034-30-1) i $\cos\varphi=0{,}82$, el corrent de línia és $I=\dfrac{7.500}{\sqrt{3}\cdot400\cdot0{,}904\cdot0{,}82}=14{,}6$ A. **1.455 min⁻¹** delata els 4 pols ($n_s=1.500$) i un lliscament del 3 %. **IP55** indica protecció contra la pols i els raigs d'aigua, i la **classe F** d'aïllament admet fins a 155 °C. Si a la placa hi apareix «S1», el motor està pensat per a servei continu; un «S3 40 %», per a servei intermitent, com el d'un pont grua.

L'error típic d'un alumne (i d'un candidat nerviós) és dividir la potència de la placa per $\sqrt{3}\,U$ i obtenir 10,8 A: s'oblida que la placa dona la potència mecànica i que cal passar per $\eta$ i per $\cos\varphi$ per arribar a la potència elèctrica.

# ![](img/ic_turbina_D.png){height=0.55cm} 5 · Màquines síncrones

::: {custom-style="Clau"}
**★ En una línia:** el **rotor** és un electroimant alimentat amb **corrent continu** (o un imant permanent) i l'**estator**, un bobinat trifàsic com el del motor asíncron. El rotor gira **exactament** a $n_s=60f/p$, enganxat al camp. Com a **alternador** genera gairebé tota l'electricitat del món; com a **motor** dona velocitat constant i un factor de potència regulable.
:::

![](img/sincrona.png){width=16.5cm}

## 5.1 Constitució

En les síncrones grans, el **camp** (inductor) és al **rotor** i l'**induït**, a l'**estator**, al revés que a la màquina de CC: així el corrent alt de l'induït, a milers de volts, surt per connexions fixes, i al rotor només cal portar-hi el corrent continu d'excitació, petit, per dos anells o amb una **excitatriu sense escombretes** (un petit alternador al mateix eix amb díodes giratoris).

El rotor de **pols llisos** (*turboalternador*) és un cilindre massís, llarg i estret, que gira a 3.000 o 1.500 min⁻¹ arrossegat per turbines de vapor o de gas: centrals tèrmiques, nuclears i de cicle combinat. El de **pols sortints** té molts pols, gran diàmetre i poca longitud, i gira lent: centrals **hidràuliques** i aerogeneradors de **transmissió directa**. Molts porten un **bobinat amortidor** (barres en curtcircuit als pols) que esmorteeix oscil·lacions i permet arrencar com a asíncron.

## 5.2 L'alternador i la xarxa

El rotor excitat que gira indueix a l'estator tres fems desfasades 120°, de freqüència $f=p\,n/60$. En una central aïllada, la **freqüència** la manté el **regulador de velocitat** de la turbina i la **tensió**, el **regulador d'excitació**. Connectat a una xarxa gran, la velocitat i la tensió les imposa la xarxa: obrir la vàlvula de la turbina dona més **potència activa**, i augmentar l'excitació, més **reactiva**, que és el que sosté la tensió (tema 56).

Per connectar un alternador a la xarxa (**acoblament en paral·lel** o **sincronització**) s'han de complir quatre condicions alhora. Si es tanca l'interruptor sense complir-les, els corrents i els parells són enormes:

![](img/sincronitzacio.png){width=16.5cm}

Abans es feia amb un **sincronoscopi** i làmpades; avui ho fa un **sincronitzador automàtic**. Les grans masses que giren als alternadors guarden energia cinètica: és la **inèrcia** del sistema, que frena la caiguda de la freqüència si es perd generació i dona segons de marge per actuar. La generació eòlica i la fotovoltaica es connecten amb inversors i, per defecte, no n'aporten; és un dels debats que va obrir l'apagada del 2025 (tema 2).

## 5.3 El motor síncron

Connectat a la xarxa, el rotor excitat queda «enganxat» al camp i gira a $n_s$ fins a un parell màxim; si se supera, **perd el sincronisme**. **No té parell d'arrencada**: cal arrencar-lo com a asíncron amb el bobinat amortidor, amb un motor auxiliar o amb un variador. El gran avantatge és que, regulant l'excitació, treballa amb $\cos\varphi=1$ o fins i tot **capacitiu** i compensa la reactiva de la fàbrica: és el **compensador síncron**, que torna a interessar per estabilitzar xarxes amb molta renovable. S'usa en grans compressors, molins i bombes de centrals de **bombeig** (el mateix alternador fa de motor) i allà on la velocitat ha de ser exacta.

## 5.4 Síncrones d'imants permanents i de reluctància

Amb **imants permanents** de neodimi-ferro-bor al rotor no cal excitació ni anells i no hi ha pèrdues al coure del rotor. Alimentat per un inversor que segueix la posició del rotor és el **motor síncron d'imants permanents** (PMSM), germà del *brushless* del tema 48: el de la majoria de **cotxes elèctrics**, de molts **aerogeneradors** de transmissió directa, de rentadores i de servomotors. El punt feble són les terres rares, i alguns fabricants tornen al **síncron de rotor bobinat** sense imants.

::: {custom-style="Alerta"}
**⚠ No diguis** que l'alternador «genera la freqüència que vol»: connectat a la xarxa europea, gira a la velocitat que imposa la freqüència de 50 Hz. Ni que el motor síncron «arrenca sol»: sense ajuda, en connectar-lo vibra i no gira. Ni que la dinamo de la bicicleta és de CC: és un petit alternador d'imants.
:::

## 5.5 El generador asíncron i l'eòlica

La màquina d'inducció també és reversible: si una turbina arrossega el rotor **per sobre** de $n_s$, el lliscament es fa negatiu i la màquina retorna potència activa a la xarxa, tot i que continua consumint la reactiva que necessita per magnetitzar-se. Els primers aerogeneradors «danesos» dels anys vuitanta i noranta eren exactament això: un generador de gàbia acoblat directament a la xarxa a través d'una multiplicadora, a velocitat gairebé constant. Després s'hi va imposar el **generador asíncron doblement alimentat** (DFIG): un rotor bobinat connectat a la xarxa a través d'un convertidor electrònic que només ha de gestionar una part de la potència (al voltant d'un terç) i que permet treballar a velocitat variable i regular la reactiva. Avui conviu amb els síncrons d'imants permanents de l'apartat 5.4, sobretot en l'eòlica marina de gran potència. És un bon exemple per explicar a batxillerat que la mateixa màquina pot ser motor o generador segons el signe del lliscament.

# ![](img/ic_termometre_D.png){height=0.55cm} 6 · Pèrdues, rendiment i eficiència

::: {custom-style="Clau"}
**★ En una línia:** tota màquina perd energia en forma de calor en tres llocs: el **coure** (efecte Joule, $RI^2$), el **ferro** (histèresi i corrents de Foucault) i les **parts mecàniques** (fregament i ventilació; el transformador no en té). El rendiment és $\eta=P_u/P_{abs}$, i la UE en fixa uns mínims per als motors (classes **IE**) i per als transformadors.
:::

Les **pèrdues al coure** depenen del quadrat del corrent i, per tant, de la càrrega. Les **pèrdues al ferro** depenen de la tensió i de la freqüència i són pràcticament constants: les de **histèresi** són l'energia que costa girar els dominis magnètics a cada cicle i es redueixen amb acer al silici; les de **corrents de Foucault** són corrents induïts dins el mateix nucli i es redueixen amb xapes primes i aïllades. Les **mecàniques** depenen de la velocitat. Totes acaben en calor, i la **classe tèrmica** dels aïllaments (F, H…) limita la potència. La placa recull potència útil, tensions i connexió, corrent, $\cos\varphi$, velocitat, rendiment i classe IE, grau IP i classe d'aïllament.

![](img/ie_classes.png){width=16.5cm}

Ordres de magnitud (Fraile Mora, 2008): un **transformador** de potència supera el 99 % i un de petit queda sovint per sota del 90 %; un **motor d'inducció** industrial va del 85 al 95 %; un **alternador** gran supera el 98 %. La norma **IEC 60034-30-1** defineix les classes **IE1** a **IE4**: per a un motor d'11 kW i 4 pols, del 87,6 % al 92,6 %. Sembla poca cosa, però a 6.000 h/any són uns 4.000 kWh de diferència. El **Reglament (UE) 2019/1781** exigeix IE3 de 0,75 a 1.000 kW des del juliol del 2021 i IE4 de 75 a 200 kW des del juliol del 2023, i fixa requisits per als variadors.

::: {custom-style="Memoria"}
**◆ El que més estalvia no és el motor, és el sistema.** Passar d'IE3 a IE4 guanya un o dos punts de rendiment. Posar un **variador** a una bomba que treballava amb una vàlvula mig tancada pot reduir-ne el consum a la meitat, per la llei del cub ($P\propto n^3$). Per això la IEA calcula el potencial d'estalvi sobre el **sistema motor** sencer, no sobre el motor sol.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un motor asíncron trifàsic de gàbia de 4 pols, de 400/690 V i 50 Hz, s'alimenta a 400 V. A plena càrrega absorbeix 20,4 A amb $\cos\varphi=0{,}85$ i gira a 1.460 min⁻¹. Les pèrdues al coure de l'estator són de 420 W, les del ferro de 300 W i les mecàniques de 150 W. Calcula: (a) la connexió, la velocitat de sincronisme, el lliscament i la freqüència del rotor; (b) el balanç de potències i el rendiment; (c) el parell útil; (d) el corrent d'arrencada directa si $I_{arr}=7\,I_n$ i amb estrella-triangle, i si compleix la ITC-BT-47; (e) la potència que demanaria una bomba que absorbís tota la potència útil a 1.460 min⁻¹ si un variador baixa la freqüència a 40 Hz.
:::

**(a)** A 400 V un motor de 400/690 V es connecta en **triangle**. Amb 4 pols, $p=2$: $n_s=\dfrac{60\cdot50}{2}=1.500$ min⁻¹; $s=\dfrac{1.500-1.460}{1.500}=0{,}0267=2{,}67\ \%$; $f_2=s\,f=0{,}0267\cdot50=1{,}33$ Hz.

**(b)** $P_{abs}=\sqrt3\cdot400\cdot20{,}4\cdot0{,}85=12.014$ W. A l'entreferre arriba $P_a=12.014-420-300=11.294$ W. Les pèrdues al coure del rotor són $P_{Cu2}=s\,P_a=0{,}0267\cdot11.294=301$ W, la potència mecànica interna és $P_{mi}=11.294-301=10.992$ W i la útil, $P_u=10.992-150=10.842$ W. El rendiment és $\eta=\dfrac{10.842}{12.014}=90{,}3\ \%$.

![](img/balanc.png){width=16.5cm}

**(c)** $\omega=\dfrac{2\pi\cdot1.460}{60}=152{,}9$ rad/s; $T_u=\dfrac{P_u}{\omega}=\dfrac{10.842}{152{,}9}=70{,}9$ N·m.

**(d)** Arrencada directa: $I_{arr}=7\cdot20{,}4=143$ A. Amb estrella-triangle, el corrent de línia es divideix per 3: $47{,}6$ A, és a dir, $2{,}33\,I_n$. El motor té uns 11 kW: la ITC-BT-47 admet com a màxim $2\,I_n$ entre 5 i 15 kW. **Ni l'arrencada directa ni l'estrella-triangle compleixen el límit**: cal un arrencador suau ajustat o un variador, tret que la distribuïdora ho autoritzi. A més, en estrella el parell d'arrencada baixa a 1/3: si era $2{,}2\,T_n$, queda en $0{,}73\,T_n$, prou per a una bomba, però no per a una càrrega pesada.

**(e)** A 40 Hz, $n_s=\dfrac{60\cdot40}{2}=1.200$ min⁻¹. Amb el mateix lliscament absolut, de 40 min⁻¹, el motor gira a uns 1.160 min⁻¹. Per les lleis d'afinitat, la bomba demana $P=10{,}84\cdot\left(\dfrac{1.160}{1.460}\right)^3=10{,}84\cdot0{,}50=5{,}4$ kW: **la meitat de la potència amb un 20 % menys de velocitat**.

::: {custom-style="Clau"}
**★ Conclusió:** el motor perd el 9,7 % de la potència i, d'aquesta, el lliscament ja en «delata» una part (la del rotor, $s\,P_a$). L'arrencada és el punt crític: amb 11 kW, ni l'estrella-triangle compleix el reglament. I el càlcul (e) és el gran argument dels variadors: un 20 % menys de velocitat estalvia la meitat de l'energia.
:::

**Variant per a l'ESO.** (1) Un carregador antic transformava de 230 a 5 V. Amb 2.300 espires al primari, el secundari en tenia $2.300\cdot5/230=50$. Per què s'escalfava sense res connectat? Per les pèrdues al ferro, que no depenen de la càrrega. (2) Per què la placa d'un ventilador de 4 pols diu 1.400 min⁻¹ i no 1.500? Perquè el rotor ha d'anar més lent que el camp perquè hi hagi inducció.

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · Les màquines de CA avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Consum dels motors | Els sistemes amb motor elèctric fan servir el **53 %** de l'electricitat mundial (13.462 TWh el 2023): el 72 % a la indústria, el 36 % als edificis | IEA 4E EMSA, *Policy Brief 9*, 2025 |
| Estalvi potencial | Ja el 2011 la IEA estimava que el 25 % de l'electricitat dels sistemes motor es podia estalviar de manera rendible | IEA, *Energy-efficiency policy opportunities for EMDS*, 2011 |
| Ecodisseny de motors | IE3 per a 0,75-1.000 kW des de l'1/7/2021; IE4 per a 75-200 kW des de l'1/7/2023 | Reglament (UE) 2019/1781 |
| Cotxe elèctric | Més d'una cinquena part dels cotxes venuts al món el 2024 eren elèctrics; entre el 2015 i el 2022, més del 75 % portaven motors d'imants permanents | IEA, 2025; IDTechEx, 2023 |

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Quant gasta la bomba de la piscina?» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o maquetes aplicant estructures, mecanismes, electricitat i electrònica, amb seguretat. **CE7**: ús sostenible de la tecnologia | Bloc *Procés de resolució de problemes i de projectes*: muntatge d'esquemes i circuits elèctrics. Bloc *Tecnologia sostenible*: l'energia com a factor clau |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022, consolidat amb el Decret 103/2026) | **CE4**, **criteri 4.3**: circuits i instal·lacions «tot aplicant els fonaments dels circuits de corrent continu, així com de les màquines elèctriques rotatives». **CE6**, **criteri 6.1**: sistemes de generació i distribució d'energia elèctrica | Bloc *Sistemes elèctrics i electrònics*: circuits i màquines elèctriques (els sabers parlen de CC; les de CA hi entren pel criteri 4.3 i per la CE6). Bloc *Tecnologia sostenible* |
| **Tecnologia i Enginyeria II, 2n de batx.** | Els criteris 4.1-4.5 de 2n no inclouen les màquines elèctriques. **CE6**, **criteri 6.1**: instal·lacions de l'habitatge amb criteris d'eficiència energètica | Bloc *Sistemes elèctrics i electrònics*: **circuits de corrent altern**, potències i triangle de potències (base de la trifàsica) |

**Interdisciplinarietat:** Física (inducció i camp magnètic), Matemàtiques (funcions trigonomètriques i suma de sinusoides desfasades, funció potència $P\propto n^3$, percentatges) i Història (la guerra dels corrents i la Segona Revolució Industrial). El Decret 103/2026 reescriu la introducció dels sabers de totes les matèries i en canvia els horaris, però no toca les competències ni els criteris de Tecnologia i Enginyeria.

## 9.2 Mini situació d'aprenentatge: «Quant gasta la bomba de la piscina?» ★

::: {custom-style="Clau"}
**★ Repte (1r de batxillerat, Tecnologia i Enginyeria I, 6 sessions):** la bomba de recirculació d'una piscina funciona moltes hores al dia a velocitat fixa. L'alumnat ha de calcular quant consumeix, estudiar què passaria si s'hi posés un variador de freqüència i presentar una proposta argumentada amb dades, com si l'hagués de llegir l'ajuntament.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Fotografien o reben la placa d'un motor real i en llegeixen les dades; predicció: «si gira un 20 % més lent, quant estalvia?» | Pensament crític |
| 2 Investigació | Camp giratori (simulador), $n_s$, lliscament i corba T-n; per què la placa diu 1.460 i no 1.500 | CE4 · crit. 4.3 |
| 3 Mesura | Banc del departament: motor trifàsic petit amb variador i ventilador o bomba; el docent opera, l'alumnat llegeix la potència a 50, 40 i 30 Hz | Mesura i incertesa |
| 4 Model | Full de càlcul: potència en funció de la velocitat, ajust a $P\propto n^3$, kWh i euros a l'any | Matemàtiques i CE6 |
| 5 Informe | Proposta tècnica d'una pàgina amb gràfica, cost, retorn de la inversió i impacte | Comunicació i CE6 · crit. 6.1 |

**Avaluació:** rúbrica de la CE4 (placa, $n_s$, $s$ i potència) i de la CE6 (argumentació energètica), full de càlcul i coavaluació. **DUA:** simulador i vídeo, plantilla del full de càlcul com a bastida, rols al grup i lliurament escrit o oral; ampliació: retorn d'un motor IE4 davant d'un IE3. **Context local:** a Caldes de Montbui, amb l'aigua termal, piscines i safareigs són part del paisatge; l'informe es pot adreçar a l'ajuntament.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** el banc de motor i variador funciona a 230/400 V: **només el manipula el docent**, i l'alumnat llegeix les dades a la pantalla del variador o d'un analitzador de xarxa, amb el quadre tancat. El motor gira darrere d'una protecció i no es toca fins que s'ha aturat i desconnectat. Un variador manté tensió als condensadors uns minuts després de desconnectar-lo. A l'ESO, només **molt baixa tensió** (transformadors de seguretat de 12-24 V i motors petits). Mai no s'obre el secundari d'un transformador d'intensitat. **Marc:** REBT (ITC-BT-47 per als motors), Llei 31/1995 de prevenció de riscos laborals, RD 614/2001 (risc elèctric) i normes d'aula-taller (temes 17-19).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Les màquines de corrent altern són tres variacions d'una mateixa idea: un camp magnètic que canvia. El **transformador** el fa variar sense moure's i, amb $u_1/u_2=N_1/N_2$, ha fet possible la xarxa elèctrica. El **motor asíncron** persegueix un camp que gira a $60f/p$ sense atrapar-lo mai, i aquest petit lliscament li dona el parell; és el motor més robust i més usat del món. La **màquina síncrona** hi gira enganxada: genera gairebé tota l'electricitat i, amb imants, mou el cotxe elèctric. Avui el repte ja no és fer-les funcionar, sinó fer-les **eficients**: classes IE, variadors i sistemes ben dimensionats.
:::

Connecta amb els temes 48 (CC), 54 (electromagnetisme), 56 (potències en CA), 1-2 (energia i xarxa), 59 (control de motors) i 69 (actuadors).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** IEA 4E EMSA, *Policy Brief 9 – Electric motor systems: why are they important?* (2025) · IEA, *Energy-efficiency policy opportunities for electric motor-driven systems* (2011) · IEA, *What next for the global car industry* (2025) · IDTechEx, *Electric Motors for Electric Vehicles 2024-2034* (2023) · ENTSO-E, informe final de l'apagada del 28 d'abril de 2025 (2026) · Reglament (UE) 2019/1781 (motors i variadors) · Reglament (UE) 548/2014 (transformadors) · REBT, RD 842/2002, ITC-BT-47 · IEC 60034-30-1:2014 (classes IE).

**Currículum:** Decret 175/2022 (ESO), annex de Tecnologia i Digitalització · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Llibres:** Fraile Mora, *Máquinas eléctricas*, 6a ed. (McGraw-Hill, 2008) · Chapman, *Máquinas eléctricas* (McGraw-Hill) · Sanz Feito, *Máquinas eléctricas* (Prentice Hall) · Roldán Viloria, *Motores eléctricos: accionamiento de máquinas* (Paraninfo) · Hughes i Drury, *Electric motors and drives* (Newnes) · llibres de text de Tecnologia i Enginyeria I i II · TERMCAT, *Diccionari d'electrotècnia*.

**Recursos per a l'aula:** simuladors del camp giratori i del transformador (PhET, *Faraday's Electromagnetic Lab*; Falstad) · catàlegs tècnics de motors i variadors (plaques reals) · transformador desmuntable de laboratori de molt baixa tensió.

**Material base:** Oposinet T3/Tema 49, contrastat amb T1/Tema 49, T2/Tema 49 i T5/Tema 49.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Lliscament $s=(n_1-n)/n$ (T3) | $s=(n_s-n)/n_s$: el denominador és la velocitat de **sincronisme** |
| «L'arrencada directa només es permet fins a 5,5 kW» (T3) | La ITC-BT-47 no fixa aquest llindar: limita la relació $I_{arr}/I_n$ per trams a partir de 0,75 kW (4,5; 3; 2; 1,5) |
| El motor d'inducció «és difícil de regular» i cedeix la tracció al de CC (T3) | Era cert abans de l'electrònica de potència; avui el **variador** el regula i domina la tracció |
| «Motors síncrons d'imants permanents fins a 10 kW» (T3) | Avui n'hi ha de centenars de kW (cotxes elèctrics) i de MW (aerogeneradors de transmissió directa) |
| Faraday: la tensió induïda és «proporcional al temps» (T3) | És proporcional a la **rapidesa amb què varia** el flux: $e=-N\,d\Phi/dt$ |
| El motor universal com a «màquina síncrona amb col·lector» (T2) | És un **motor sèrie de col·lector** que funciona amb CA; no és síncron (tema 48) |
| Transformadors refrigerats «amb pyraleno» (T2) | Els PCB (piralè) estan prohibits; es fan servir olis minerals, de silicona o èsters (RD 1378/1999) |
| Per regular la velocitat «el més normal és canviar el nombre de pols» (T5) | Avui el més normal és el **variador de freqüència**; el canvi de pols dona velocitats fixes (Dahlander) |
| Motor síncron: cal «un motor auxiliar per arrencar» (T3) | També arrenca com a asíncron amb el bobinat amortidor o, avui, amb un variador |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **48 Màquines de CC** | Constitucions comparades (5.1) · PMSM i *brushless* (5.4) · pèrdues (6) |
| **54 Electromagnetisme** | Faraday-Lenz, $E=4{,}44fN\Phi_{max}$ i camp giratori (2) |
| **56 Potències en CA** | Trifàsica, $\cos\varphi$ i compensador síncron (5.3) · balanç (7) |
| **1-2 Producció i transport** | Alternador i acoblament (5.2) · per què 400 kV (3.4) · inèrcia |
| **59 i 69-70 Control i actuadors** | Inversió de gir i Y-Δ (4.4-4.5) · variador, servos i PMSM (4.6, 5.4) |
| **50 Electrodomèstics** | Motors monofàsics (4.7) · transformadors d'alimentació (3.3) |
| **Comú** | Encaix (9.1), seguretat (9.3), bibliografia (11) i les infografies del camp giratori i de la corba T-n |
