# Tema 48 · Dossier de consulta

*Màquines elèctriques de corrent continu: constitució, funcionament i aplicacions característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «L-C-F-G-M-A».** **L**leis (Faraday i Laplace) → **C**onstitució (estator, rotor i col·lector) → **F**uncionament (fem, parell i commutació) → **G**eneradors (quatre excitacions) → **M**otors (arrencada, regulació, gir i frenada) → **A**vui i **A**ula. Imagina que desmuntes un motor de joguina: primer veus els imants, després el rotor i el col·lector, i al final el connectes a una pila i a un Arduino.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *la màquina de corrent continu és una sola màquina reversible: si li fem girar l'eix, dona corrent (dinamo); si hi fem passar corrent, gira (motor).* Dues lleis la governen, la de Faraday i la de Laplace, i dues equacions la resumeixen: **la fem és proporcional a la velocitat ($E=k\Phi\omega$) i el parell és proporcional al corrent ($T=k\Phi I$)**. Aquesta proporcionalitat tan directa és el que l'ha feta la màquina de referència per regular la velocitat.
:::

Una **màquina elèctrica** és un convertidor d'energia que funciona per inducció electromagnètica. Les **rotatives** converteixen energia mecànica en elèctrica (**generadors**) o elèctrica en mecànica (**motors**); el **transformador** és una màquina estàtica que només canvia la tensió i el corrent d'un sistema altern. La **màquina de corrent continu** (CC) és una màquina rotativa que treballa amb corrent continu als borns exteriors, encara que, com veurem, a dins el corrent dels conductors de l'induït és altern. La peça que fa possible aquesta conversió és el **col·lector de delgues**, un rectificador mecànic que gira amb el rotor.

El tribunal espera tres capes ben ordenades: la **constitució** (què hi ha dins i per a què serveix cada part), el **funcionament** (les lleis, les equacions de la fem i del parell, la reacció d'induït i la commutació) i les **aplicacions**, separant les dels generadors, avui gairebé desapareguts, de les dels motors, que continuen presents a milions d'aparells. A més, el tema s'ha de llegir en clau actual: els motors de CC petits d'imants permanents són a les joguines, els cotxes i els kits de robòtica, i la seva evolució electrònica, el **motor sense escombretes** (*brushless*), mou els drons, les bicicletes elèctriques i els ventiladors dels ordinadors.

![](img/historia.png){width=16.5cm}

La història del tema és la història de l'electricitat aplicada. **Faraday** va fer girar un fil amb corrent al voltant d'un imant el 1821 i va descobrir la inducció el 1831 amb el seu disc de coure. Un any després, **Hippolyte Pixii** va construir la primera dinamo amb un commutador. **Moritz Jacobi** va fer navegar una barca amb motor elèctric pel riu Neva el 1838, alimentada amb piles. El gran salt va ser el **principi dinamoelèctric** de **Werner von Siemens** (1866): la màquina es pot excitar a si mateixa amb el magnetisme romanent, sense imants ni piles. **Zénobe Gramme** en va fer la primera dinamo industrial fiable (1871), i a l'Exposició de Viena de 1873 **Hippolyte Fontaine** va connectar per error dues màquines Gramme i va veure que la segona girava com a motor: la **reversibilitat** feta espectacle. El 1882 la central de **Pearl Street** d'Edison va començar a subministrar CC a Nova York, fins que la «guerra dels corrents» la va fer perdre davant del corrent altern, que es pot transformar.

![](img/mapa.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Tres debats d'avui passen per aquest tema. Els **imants permanents**: els motors petits de CC i els *brushless* depenen d'imants de neodimi, i la Xina en fabricava el **94 %** dels sinteritzats el 2024, cosa que va fer que les restriccions d'exportació de l'abril del 2025 aturessin línies de producció d'automòbils (IEA, 2026). La **micromobilitat**: a la UE i el Regne Unit es van vendre **5,1 milions** de bicicletes elèctriques el 2023, cadascuna amb un motor de CC sense escombretes (CONEBI, 2024). I l'**eficiència**: el Reglament (UE) 2019/1781 fixa una classe mínima (IE2, IE3 o IE4, segons la potència) per als motors d'inducció de 0,12 a 1.000 kW, però no inclou els motors de CC amb col·lector (Comissió Europea, 2024).
:::

# ![](img/ic_iman_D.png){height=0.55cm} 2 · Principis electromagnètics ★

::: {custom-style="Clau"}
**★ En una línia:** un conductor que **es mou** dins un camp magnètic té una **fem induïda** ($e=B\,l\,v$, llei de Faraday); un conductor **amb corrent** dins un camp magnètic rep una **força** ($F=B\,I\,l$, llei de Laplace). Totes dues passen alhora a qualsevol màquina, i la **llei de Lenz** diu que cadascuna s'oposa a la causa de l'altra.
:::

![](img/lleis.png){width=16.5cm}

## 2.1 Inducció: la llei de Faraday-Lenz

Quan varia el flux magnètic que travessa una espira, s'hi indueix una força electromotriu: $e=-N\dfrac{d\Phi}{dt}$. El signe menys és la **llei de Lenz**: el corrent induït crea un camp que s'oposa a la variació que l'ha produït. En una màquina rotativa és més útil la forma per a un conductor rectilini de longitud activa $l$ que es mou amb velocitat $v$ perpendicular a un camp $B$:

$$e=B\,l\,v$$

El sentit es troba amb la **regla de la mà dreta** (Fleming): el polze indica el moviment, l'índex el camp (de N a S) i el cor el sentit de la fem. Aquest és el principi del **generador**.

## 2.2 Força electromagnètica: la llei de Laplace

Un conductor recorregut per un corrent $I$ dins d'un camp $B$ rep una força $\vec F=I\,\vec l\times\vec B$, de mòdul $F=B\,I\,l\sin\alpha$, màxima quan el conductor és perpendicular al camp. És la mateixa força de Lorentz sobre cada electró ($\vec F=q\,\vec v\times\vec B$), sumada per a tots els portadors del fil. El sentit es troba amb la **regla de la mà esquerra**. Si els conductors són a la perifèria d'un cilindre de radi $r$, la força dona un **parell** $T=F\,r$. Aquest és el principi del **motor**.

## 2.3 Reversibilitat i fcem

En un motor que gira, els conductors es mouen dins el camp: per tant, també s'hi indueix una fem. Per Lenz, aquesta fem s'oposa a la tensió aplicada i se'n diu **força contraelectromotriu** (fcem). En un generador que dona corrent, aquest corrent rep una força que s'oposa al gir: és el **parell resistent** que ha de vèncer la turbina o el motor que l'arrossega. Generador i motor són, doncs, la mateixa màquina amb el flux d'energia en sentit contrari, i el balanç és simètric:

$$\text{Generador: } V=E-I_a R_a\;\;\;\;\;\;\text{Motor: } V=E+I_a R_a$$

::: {custom-style="Alerta"}
**⚠ No diguis** que en un motor «no hi ha inducció»: la fcem és la que limita el corrent quan el motor gira, i la seva absència explica el pic de corrent de l'arrencada. Tampoc no confonguis la mà dreta (generador) amb l'esquerra (motor): si dubtes, deriva-ho del producte vectorial.
:::

# ![](img/ic_engranatge_D.png){height=0.55cm} 3 · Constitució

::: {custom-style="Clau"}
**★ En una línia:** l'**estator** (fix) fa el camp: és l'**inductor**. El **rotor** (que gira) rep el camp i hi té la fem i el parell: és l'**induït**. El **col·lector** i les **escombretes** connecten el bobinat que gira amb el circuit exterior i rectifiquen el corrent. Entre l'estator i el rotor hi ha l'**entreferro**, d'1 a 3 mm.
:::

![](img/constitucio.png){width=16.5cm}

**L'estator** té una **culata** o carcassa d'acer que tanca el circuit magnètic i fa d'estructura. A dins hi ha els **pols principals**, en nombre parell i alternant nord i sud, amb unes **expansions polars** que reparteixen el flux per l'entreferro. Al voltant de cada pol hi ha la **bobina inductora** o d'excitació, alimentada amb CC; en les màquines petites, els pols són directament **imants permanents** (ferrita o neodimi). Entre els pols principals hi ha els **pols auxiliars o de commutació**, més estrets, connectats en sèrie amb l'induït, i en les màquines grans, el **bobinat de compensació**, allotjat en ranures de les expansions polars.

**El rotor** és un cilindre de **xapes de ferro al silici** de 0,35 a 0,5 mm, aïllades entre elles amb vernís per reduir les **corrents de Foucault**. A les ranures de la perifèria hi ha el **bobinat de l'induït**, un bobinat tancat de doble capa que pot ser **imbricat** (molts camins en paral·lel, per a molt corrent i poca tensió) o **ondulat** (només dos camins, per a més tensió). Sobre el mateix eix hi ha el **col·lector**: un cilindre de **delgues** de coure aïllades amb mica, amb tantes delgues com bobines elementals. Hi freguen les **escombretes** de grafit (o de grafit i coure), premudes per unes molles dins dels portaescombretes. El grafit és conductor, lubricant i més tou que el coure: el que s'ha de gastar és l'escombreta, no el col·lector.

Completen la màquina els **coixinets**, el **ventilador** solidari a l'eix i la **placa de borns**. La nomenclatura normalitzada dels borns (UNE-EN 60034-8) és A1-A2 per a l'induït, B1-B2 per als pols de commutació, D1-D2 per al camp sèrie i E1-E2 per al camp derivació; F1-F2 és per a l'excitació independent.

::: {custom-style="Memoria"}
**◆ Inductor = estator = camp; induït = rotor = fem i parell.** En les màquines de CC sempre és així. En els alternadors grans és al revés (el camp és al rotor): no ho barregis quan comparis amb el tema 49.
:::

# ![](img/ic_ona_D.png){height=0.55cm} 4 · Funcionament: fem, parell i commutació ★

::: {custom-style="Clau"}
**★ En una línia:** una espira que gira dins el camp té una fem **alterna**; el **col·lector** la inverteix cada mitja volta i a les escombretes surt **contínua**. Amb moltes bobines repartides, l'ondulació quasi desapareix. La màquina queda descrita per **$E=k\Phi\omega$** i **$T=k\Phi I_a$**, amb la mateixa constant $k$.
:::

## 4.1 El col·lector: un rectificador que gira

![](img/colector.png){width=16.5cm}

Si una sola espira gira a velocitat constant dins un camp uniforme, el flux que la travessa és $\Phi\cos\omega t$ i la fem és sinusoidal: la de l'alternador elemental, amb dos **anells** de fregament. Si en comptes d'anells hi posem un anell partit en dues **delgues**, cada escombreta passa d'una banda a l'altra de l'espira just quan la fem canvia de signe, a la **línia neutra**. A l'exterior, la fem és pulsatòria però sempre del mateix signe. Amb moltes bobines desfasades i moltes delgues, les fems se sumen i la tensió és pràcticament constant; l'ondulació residual és de l'ordre d'un 1 % en màquines industrials. Per això es diu que **el col·lector és un convertidor de freqüència**: rep una fem de freqüència $f=p\,n/60$ als conductors i en treu una de freqüència zero.

## 4.2 Les dues equacions fonamentals ★

Sumant la fem de tots els conductors en sèrie d'un camí de l'induït s'obté la **fem de la màquina**:

$$E=\dfrac{p\,N}{60\,a}\,n\,\Phi=k\,\Phi\,\omega\;\;\;\;\;\;\text{amb}\;\;k=\dfrac{p\,N}{2\pi\,a}$$

on $p$ és el nombre de **parells de pols**, $N$ el nombre de **conductors** actius de l'induït, $a$ el nombre de **parells de camins en paral·lel** (1 en l'ondulat, $p$ en l'imbricat simple), $n$ la velocitat en min⁻¹, $\omega=2\pi n/60$ en rad/s i $\Phi$ el flux per pol en Wb. Per a una màquina donada, $p$, $N$ i $a$ són fixos i tot queda en $E=k\Phi\omega$ (molts llibres escriuen $E=k'\Phi n$, amb $n$ en min⁻¹).

El **parell electromagnètic** s'obté sumant les forces de Laplace o, més ràpid, amb el balanç de potència: la potència elèctrica que es converteix a l'entreferro, $E\,I_a$, és igual a la mecànica, $T\,\omega$. D'aquí:

$$E\,I_a=T\,\omega\;\;\Rightarrow\;\;T=k\,\Phi\,I_a$$

::: {custom-style="Memoria"}
**◆ Dues frases i una constant.** *La tensió diu la velocitat; el corrent diu el parell.* Amb el flux constant, $E\propto\omega$ i $T\propto I_a$, i la constant és la mateixa a les dues fórmules (en el SI, V·s/rad = N·m/A). Si el tribunal et pregunta quin parell fa un motor, mira l'amperímetre; si et pregunta a quina velocitat gira, mira el voltímetre.
:::

## 4.3 Reacció d'induït

Quan l'induït porta corrent, crea el seu propi camp, perpendicular al dels pols (camp **transversal**). Sumat al principal, el **deforma**: el reforça a una punta de cada expansió polar i l'afebleix a l'altra, i desplaça la **línia neutra magnètica** respecte de la geomètrica (en el sentit del gir en un generador i en sentit contrari en un motor). Com que el ferro se satura a la punta reforçada, el **flux útil per pol disminueix**: la tensió d'un generador cau amb la càrrega, i un motor tendeix a accelerar-se. A més, les escombretes, que eren a la línia neutra en buit, deixen de ser-hi en càrrega i espurnegen. Les solucions són el **decalatge de les escombretes** (només serveix per a una càrrega), els **pols de commutació** i, en les màquines grans o de servei dur, el **bobinat de compensació**, que anul·la el camp transversal sota els pols.

## 4.4 La commutació

Durant el temps que una escombreta toca dues delgues, la bobina que hi ha entre elles queda en **curtcircuit** i el seu corrent ha de passar de $+I$ a $-I$ en mil·lèsimes de segon. La bobina té inductància, i la fem d'autoinducció ($L\,di/dt$) s'oposa al canvi: si el corrent no s'ha invertit del tot quan la delga se separa, salta una **espurna**. Una bona commutació depèn de la **resistència de contacte** de l'escombreta (per això són de grafit) i, sobretot, dels **pols de commutació**: com que estan en sèrie amb l'induït, creen a la zona neutra un camp proporcional al corrent, que indueix en la bobina commutada una fem igual i contrària a la d'autoinducció, sigui quina sigui la càrrega.

::: {custom-style="Alerta"}
**⚠ No diguis** que el col·lector «converteix l'altern de la xarxa en continu» com un rectificador de díodes: la màquina rep o dona CC a l'exterior, i el col·lector rectifica la CA que hi ha **dins** dels conductors de l'induït. Tampoc no diguis que les escombretes són de coure: són de grafit perquè han de lubricar, limitar el corrent de commutació i gastar-se abans que el col·lector.
:::

# ![](img/ic_llamp_D.png){height=0.55cm} 5 · Excitació i generadors

::: {custom-style="Clau"}
**★ En una línia:** segons com s'alimenta l'inductor hi ha quatre excitacions: **independent**, **sèrie**, **derivació** (*shunt*) i **composta** (*compound*). En els generadors, l'excitació decideix com cau la tensió en càrrega; en els motors, com cau la velocitat quan augmenta el parell.
:::

![](img/excitacio.png){width=16.5cm}

En l'**excitació independent**, el camp s'alimenta des d'una font a part (una bateria, un rectificador): el flux no depèn de la càrrega. En les màquines **autoexcitades**, el camp s'alimenta de la mateixa màquina. En la **sèrie**, la bobina inductora és de poques espires de fil gruixut i la recorre tot el corrent de l'induït: $I_a=I_e=I$. En la **derivació**, és de moltes espires de fil fi, connectada en paral·lel amb l'induït, i hi passa entre l'1 i el 5 % del corrent nominal: en un generador, $I_a=I+I_e$; en un motor, $I=I_a+I_e$. En la **composta** hi ha totes dues bobines; si els seus fluxos se sumen és **additiva** i, si es resten, **diferencial**, i la connexió pot ser de derivació **curta** (el camp derivació a les escombretes) o **llarga** (als borns, després del camp sèrie).

## 5.1 L'autoexcitació

Un generador autoexcitat arrenca gràcies al **magnetisme romanent** dels pols: en girar, aquest petit flux dona una fem petita, que fa passar un petit corrent per l'inductor, que augmenta el flux, i així fins que la saturació del ferro l'estabilitza. És el principi dinamoelèctric de Siemens. Perquè s'«encebi», cal que hi hagi romanència, que l'inductor estigui connectat de manera que reforci el flux romanent (i no l'anul·li) i que la resistència del circuit d'excitació sigui més petita que un valor crític. Si una màquina ha perdut la romanència, es torna a magnetitzar connectant un moment el camp a una bateria.

## 5.2 Característiques dels generadors

![](img/generadors.png){width=16.5cm}

La **característica externa** és la tensió en borns en funció del corrent de càrrega, a velocitat constant. En el d'**excitació independent**, la tensió cau una mica per la resistència de l'induït i la reacció d'induït. En el de **derivació**, cau més, perquè quan baixa la tensió també baixa l'excitació; si es curtcircuita, es desexcita sol, cosa que el fa segur. El **sèrie** té una tensió que puja amb la càrrega: és inestable com a font i gairebé no s'ha fet servir mai, excepte com a elevador de tensió en línies llargues de tramvia. El **compost additiu** compensa la caiguda i dona una tensió gairebé plana (o fins i tot creixent, si és *hipercompost*), i el **diferencial** té una tensió que s'enfonsa amb el corrent, ideal per a la **soldadura per arc**, on convé un corrent gairebé constant.

**Aplicacions històriques i actuals.** Les dinamos van alimentar les primeres xarxes d'enllumenat, la galvanoplàstia, l'electròlisi industrial i les excitatrius dels alternadors. Avui gairebé totes aquestes funcions les fan **rectificadors electrònics**, més eficients i sense manteniment. El funcionament com a generador continua viu sobretot en dos usos: la **frenada regenerativa** dels motors (el mateix motor torna energia a la bateria o a la catenària) i la **tacodinamo**, un petit generador d'imants que dona una tensió proporcional a la velocitat per tancar el llaç de control.

::: {custom-style="Alerta"}
**⚠ No diguis** que la dinamo de la bicicleta és un generador de corrent continu: és un **alternador d'imants permanents** que dona CA (per això els llums antics feien pampallugues a poca velocitat). Tampoc no posis la pila, l'acumulador o el panell solar dins la classificació de les màquines elèctriques: són generadors de CC, però no són màquines electromecàniques.
:::

# ![](img/ic_motor_D.png){height=0.55cm} 6 · El motor de corrent continu ★

::: {custom-style="Clau"}
**★ En una línia:** el motor compleix $V=E+I_aR_a$. A l'arrencada no hi ha fcem i el corrent seria enorme: cal limitar-lo. Un cop en marcha, la velocitat és **$n\propto(V-I_aR_a)/\Phi$**: es regula amb la **tensió** (el millor mètode), amb una **resistència** (el pitjor) o amb el **flux** (per anar per sobre de la nominal).
:::

![](img/circuit.png){width=16.5cm}

## 6.1 Característiques mecàniques segons l'excitació ★

Combinant les equacions s'obté la **característica mecànica**, velocitat en funció del parell. Per a un motor d'excitació independent o derivació, amb $\Phi$ constant:

$$\omega=\dfrac{V}{k\Phi}-\dfrac{R_a}{(k\Phi)^2}\,T$$

És una recta poc inclinada: de buit a plena càrrega la velocitat cau només un 3-8 %. És un motor de **velocitat quasi constant**, autoregulat: si augmenta el parell resistent, baixa una mica la velocitat, baixa la fcem, puja el corrent i puja el parell motor fins a equilibrar-se.

En el motor **sèrie**, el flux és proporcional al corrent (mentre no se satura), de manera que $T\propto I^2$ i $\omega\propto 1/\sqrt{T}$: una hipèrbola. Dona un **parell d'arrencada molt gran** i la velocitat s'adapta a la càrrega, cosa que el fa ideal per a la tracció (puja les rampes lent i amb força, i va ràpid en pla). La contrapartida és greu: **en buit, el flux tendeix a zero i la velocitat a infinit**: el motor **s'embala** i es pot destruir. Per això un motor sèrie mai no s'acobla amb corretja ni s'engega sense càrrega. El **compost** és entremig: té bon parell d'arrencada i una velocitat en buit limitada pel camp derivació.

![](img/corbes.png){width=16.5cm}

## 6.2 Arrencada

En el moment de connectar, $\omega=0$ i, per tant, $E=0$: el corrent només el limita la resistència de l'induït, que és molt petita (dècimes d'ohm). El corrent d'arrencada directa pot ser de 15 a 30 vegades el nominal, cosa que crema el col·lector, provoca un cop mecànic i una caiguda de tensió a la xarxa. Excepte en motors molt petits, cal limitar-lo a 1,5-2,5 vegades el nominal. El mètode clàssic és el **reòstat d'arrencada** en sèrie amb l'induït, que es va retirant per passos a mesura que el motor s'accelera i apareix la fcem. El modern és arrencar amb una **tensió que creix des de zero**, amb un convertidor electrònic (rampa d'arrencada), sense pèrdues. En el motor derivació, durant l'arrencada el reòstat de camp ha d'estar **curtcircuitat** (flux màxim), perquè el parell sigui màxim amb el mínim corrent.

## 6.3 Regulació de la velocitat ★

![](img/regulacio.png){width=16.5cm}

De $n\propto(V-I_aR_a)/\Phi$ surten tres maneres de canviar la velocitat. **Variant la tensió de l'induït**: les rectes es desplacen paral·leles, la velocitat va de zero a la nominal, el parell disponible és el nominal a totes les velocitats (**regulació a parell constant**) i gairebé no hi ha pèrdues. Abans es feia amb el **grup Ward-Leonard** (un motor d'alterna que arrossega una dinamo d'excitació regulable); avui, amb un **rectificador controlat** de tiristors o un **convertidor CC-CC (chopper)** amb modulació **PWM**. **Afegint resistència en sèrie** amb l'induït: les rectes s'inclinen i la velocitat depèn molt de la càrrega; és senzill però malbarata energia per efecte Joule, i només s'usa en motors petits o de manera temporal. **Afeblint el flux** amb el reòstat de camp: la velocitat puja per sobre de la nominal i, com que el corrent màxim no canvia, el parell disponible baixa: és una **regulació a potència constant**. Un accionament complet fa servir les dues zones: tensió fins a la velocitat base i debilitament de camp per sobre.

::: {custom-style="Alerta"}
**⚠ Seguretat:** **no obris mai el circuit d'excitació** d'un motor derivació en marcha. Si el flux cau al romanent, la velocitat es dispara (per $n\propto1/\Phi$) i el corrent de l'induït també. Els arrencadors clàssics porten una bobina de mínima tensió que desconnecta el motor si falla l'excitació.
:::

![](img/zones.png){width=16.5cm}

**Variant de batxillerat: per sobre de la velocitat base.** Tornem al motor de l'apartat 8 ($V=230$ V, $R_a=0{,}5\ \Omega$, $k\Phi=1{,}40$ V·s/rad, 1.500 min⁻¹ amb 20 A). Si amb el reòstat de camp reduïm el flux al **80 %** i mantenim el corrent de l'induït al seu valor nominal (20 A, el límit tèrmic), la fcem continua sent de 220 V, però ara $k\Phi'=0{,}8\cdot1{,}40=1{,}12$ V·s/rad. La nova velocitat és $\omega'=\dfrac{220}{1{,}12}=196{,}4$ rad/s, és a dir, **1.875 min⁻¹** (exactament 1.500/0,8). El parell disponible baixa a $T'=1{,}12\cdot20=22{,}4$ N·m, i la potència interna, $E\,I_a=220\cdot20=4.400$ W, **no canvia**. Aquesta és la definició de la regulació a potència constant: guanyem velocitat i perdem parell en la mateixa proporció. La figura resumeix les dues zones d'un accionament complet, i és la mateixa forma que tenen els motors dels cotxes elèctrics, encara que siguin de CA (tema 49): parell màxim fins a la velocitat base i potència constant per sobre.

::: {custom-style="Exemple"}
**▶ Pregunta probable del tribunal: «Per què no es pot afeblir el flux indefinidament per anar més ràpid?»** Per tres raons: la velocitat creix com $1/\Phi$ i arriba un moment en què els límits mecànics (força centrífuga al col·lector i als bobinats) fan perillós continuar; la reacció d'induït pesa més com més feble és el camp principal i la commutació empitjora (espurnes); i el parell disponible cau tant que el motor ja no pot moure la càrrega. A la pràctica, el debilitament de camp s'acostuma a limitar a 2-3 vegades la velocitat base.
:::

## 6.4 Inversió del gir i frenada

El sentit del parell depèn del sentit del camp **i** del corrent de l'induït. Per invertir el gir cal invertir **només un** dels dos, normalment l'induït (té menys inductància i el camp no es perd). Si s'inverteix la polaritat de l'alimentació d'un motor derivació o sèrie, s'inverteixen tots dos i el motor **continua girant cap al mateix costat**. En els motors d'imants, en canvi, n'hi ha prou amb canviar la polaritat, perquè el camp és fix: és el que fa el **pont H**.

La frenada aprofita la reversibilitat. En la **frenada dinàmica o reostàtica**, l'induït es desconnecta de la xarxa i es connecta a una resistència: la màquina fa de generador i l'energia cinètica es converteix en calor. En la **regenerativa**, la màquina torna l'energia a la xarxa o a la bateria; passa sola quan la càrrega arrossega el motor per sobre de la velocitat de buit (un tren que baixa un pendent), perquè llavors $E>V$ i el corrent s'inverteix. En la **frenada a contracorrent**, s'inverteix l'alimentació de l'induït amb el motor girant; frena molt ràpid, però el corrent és altíssim i cal una resistència en sèrie.

## 6.5 Pèrdues i rendiment

La potència absorbida es perd en tres llocs: el **coure** (efecte Joule a l'induït, a l'inductor i al contacte de les escombretes), el **ferro** (histèresi i corrents de Foucault al rotor, que gira dins el camp) i les **pèrdues mecàniques** (fregament de coixinets i escombretes i ventilació). El rendiment és $\eta=P_u/P_{abs}$. En màquines industrials mitjanes arriba al 85-95 %; en els micromotors de joguina sovint és del 50-70 %, perquè les pèrdues per fregament del col·lector hi pesen molt. L'exemple de l'apartat 8 fa el balanç complet.

# ![](img/ic_xip_D.png){height=0.55cm} 7 · Màquines especials i control electrònic

::: {custom-style="Clau"}
**★ En una línia:** avui els motors de CC més habituals són d'**imants permanents** i es controlen amb un **pont H** (sentit de gir) i **PWM** (velocitat). El seu successor, el **brushless**, substitueix el col·lector per una commutació electrònica, i hi guanya en rendiment, vida útil i potència per quilo.
:::

![](img/especials.png){width=16.5cm}

**Motor d'imants permanents (PMDC).** És un motor d'excitació independent amb el flux fix: les equacions són les de l'apartat 4 amb $k\Phi$ constant. És el motor dels joguets, els elevavidres, els retrovisors i els eixugaparabrises, els raspalls de dents i els kits de robòtica. És barat i lineal, però els imants es poden desmagnetitzar amb corrents excessius o temperatures altes. El **motor d'arrencada** dels cotxes és, en canvi, un motor sèrie (o d'imants amb reductor) pel gran parell que necessita.

**Motor universal.** És un motor sèrie amb l'estator de xapa que també funciona amb CA: quan el corrent canvia de sentit, canvien alhora el camp i el corrent de l'induït, i el parell no canvia de signe. Gira molt de pressa (10.000-30.000 min⁻¹) i és el de les eines elèctriques, els robots de cuina i les aspiradores. Les escombretes en són el punt feble i produeixen interferències.

**Motor sense escombretes (BLDC).** Gira el revés de la màquina clàssica: els **imants són al rotor** i el **bobinat a l'estator**, i el col·lector se substitueix per un **controlador electrònic** que alimenta les fases segons la posició del rotor, detectada amb sensors Hall o amb la mateixa fcem. Funcionalment es comporta com un motor de CC (velocitat proporcional a la tensió, parell proporcional al corrent), però sense fregament ni espurnes. És el dels drons, les bicicletes i els patinets elèctrics, els discs durs, els ventiladors d'ordinador i moltes eines amb bateria. **Motors pas a pas** i **servomotors** completen la família del control de posició: impressores 3D, CNC, robòtica educativa i maquetes.

## 7.1 Pont H i PWM ★

![](img/pont_pwm.png){width=16.5cm}

Un **pont H** són quatre interruptors electrònics (transistors MOSFET o integrats com el L298N o el DRV8833) disposats en forma d'H al voltant del motor. Tancant S1 i S4, el corrent travessa el motor en un sentit; tancant S3 i S2, en l'altre. Mai no s'han de tancar alhora els dos d'una mateixa branca, perquè es curtcircuitaria la font. La **velocitat** es regula amb **PWM** (modulació per amplada de pols): els interruptors s'obren i es tanquen milers de vegades per segon, i la tensió mitjana és $V_{mitj}=D\cdot V_{cc}$, on $D$ és el cicle de treball. La inductància del bobinat allisa el corrent i el motor «veu» la tensió mitjana. És la regulació per tensió de l'apartat 6.3, però sense pèrdues, i és exactament el que fa `analogWrite()` en un Arduino.

::: {custom-style="Memoria"}
**◆ Pont H = sentit; PWM = velocitat; corrent = parell.** Amb aquestes tres idees l'alumnat d'ESO pot programar un robot seguidor de línia i entendre per què el motor s'escalfa quan es queda encallat: sense gir no hi ha fcem, i el corrent es dispara.
:::

## 7.2 Del paper al taller: motors i drivers a l'aula

![](img/drivers.png){width=16.5cm}

Quan l'alumnat munta un robot amb motors de CC petits (els grocs amb reductora de 3-6 V són els més habituals), les equacions de l'apartat 4 es fan visibles en forma de problemes reals, i val la pena anticipar-los. El primer és que **un pin d'Arduino no pot alimentar un motor**: dona com a màxim uns 20-40 mA, i un motor petit en pot demanar centenars a l'arrencada. Sempre cal un **driver** (pont H) i una alimentació a part, amb el **GND comú** amb la placa. El segon és la tria del driver. El clàssic **L298N** és bipolar i perd uns 2 V en els transistors, de manera que un motor de 6 V alimentat amb 6 V en rep menys de 4 i va lent; els drivers de **MOSFET** com el DRV8833 o el TB6612FNG gairebé no tenen caiguda i s'escalfen menys. El tercer és la freqüència del PWM: a l'Arduino Uno, `analogWrite()` treballa a uns **490 Hz** (980 Hz als pins 5 i 6), audible com un xiulet al motor; a cicles de treball baixos el motor no arrenca, perquè la tensió mitjana no venç el fregament estàtic, i cal programar un valor mínim.

Hi ha dos detalls més que el tribunal pot valorar com a bona pràctica: un **condensador ceràmic de 100 nF** soldat als borns del motor redueix les interferències que provoquen les escombretes (i que poden reiniciar la placa), i els drivers porten **díodes de lliure circulació** perquè, quan el transistor s'obre, la inductància del bobinat no generi un pic de tensió ($L\,di/dt$) que el destrueixi. Explicar per què hi ha aquest díode és una manera elegant de lligar el motor amb la llei de Faraday-Lenz de l'apartat 2.

**I la tracció?** Durant un segle, els tramvies, els metros i els trens elèctrics van fer servir motors sèrie de CC, alimentats per catenària de CC. A Espanya, la xarxa convencional es va normalitzar a **3.000 V de CC** amb el Pla General d'Electrificació de 1946, i l'alta velocitat va a 25 kV de CA (Técnica Industrial, 2013). Avui la catenària continua sent de CC, però els trens moderns porten **inversors i motors d'inducció o síncrons d'imants**: la CC s'ha quedat a la xarxa i ha marxat del motor. Els motors de CC amb col·lector resisteixen en accionaments antics, en aplicacions de baixa tensió amb bateria (automòbil, nàutica) i en l'educació.

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un motor de CC d'excitació independent té l'induït a $V=230$ V, $R_a=0{,}5\ \Omega$, i absorbeix $I_a=20$ A a $n=1.500$ min⁻¹. L'inductor, alimentat també a 230 V, consumeix 1 A, i les pèrdues al ferro i mecàniques són de 300 W. Calcula: (a) la fcem; (b) la constant $k\Phi$ i el parell intern; (c) el balanç de potències i el rendiment; (d) el corrent d'arrencada directa i la resistència d'arrencada per limitar-lo a 2·$I_n$; (e) la velocitat si la tensió de l'induït baixa a 115 V amb el mateix parell.
:::

**(a)** $E=V-I_aR_a=230-20\cdot0{,}5=220$ V.

**(b)** $\omega=\dfrac{2\pi\cdot1.500}{60}=157{,}1$ rad/s; $k\Phi=\dfrac{E}{\omega}=\dfrac{220}{157{,}1}=1{,}40$ V·s/rad; $T=k\Phi\,I_a=1{,}40\cdot20=28{,}0$ N·m.

**(c)** $P_{abs}=230\cdot20+230\cdot1=4.830$ W; Cu de l'induït: $I_a^2R_a=200$ W; Cu de l'inductor: 230 W; $P_{int}=E\,I_a=4.400$ W; $P_u=4.400-300=4.100$ W; $\eta=\dfrac{4.100}{4.830}=84{,}9\ \%$. El parell útil a l'eix és $4.100/157{,}1=26{,}1$ N·m.

![](img/balanc.png){width=16.5cm}

**(d)** $I_{arr}=\dfrac{V}{R_a}=\dfrac{230}{0{,}5}=460$ A, **23 vegades** el nominal. Per limitar-lo a 40 A: $R_{total}=\dfrac{230}{40}=5{,}75\ \Omega$, i $R_{arr}=5{,}75-0{,}5=5{,}25\ \Omega$.

![](img/arrencada.png){width=15cm}

**(e)** Amb el mateix parell i el mateix flux, el corrent continua sent de 20 A: $E'=115-10=105$ V, i $n'=n\cdot\dfrac{E'}{E}=1.500\cdot\dfrac{105}{220}=716$ min⁻¹. A la meitat de tensió, una mica menys de la meitat de velocitat.

::: {custom-style="Clau"}
**★ Conclusió:** la fcem és el que limita el corrent d'un motor en marcha: sense ella (arrencada o rotor bloquejat), el corrent seria 23 vegades el nominal. I la regulació per tensió és tan lineal que, amb el mateix parell, la velocitat segueix la tensió amb un error de només la caiguda a $R_a$. És el que aprofita un chopper o un pont H amb PWM.
:::

**Variant per a l'ESO (el motor de joguina).** Un motor de 6 V té una resistència de 2 Ω. Si l'encallem amb el dit, $I=6/2=3$ A i tota la potència, 18 W, es converteix en calor. Girant en buit consumeix 0,3 A: la fcem és $E=6-0{,}3\cdot2=5{,}4$ V. Conclusió per a l'alumnat: **un motor encallat no «fa força» gratis: es crema**.

# ![](img/ic_rellotge_D.png){height=0.55cm} 9 · Les màquines de CC avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Imants permanents | La Xina va fer el **94 %** dels imants sinteritzats de terres rares el 2024 (el 50 % el 2005) i el 91 % del refinatge | IEA, *Rare earth elements*, 2026 |
| Controls d'exportació | Abril del 2025: la Xina restringeix l'exportació de 7 terres rares pesants i d'imants; alguns fabricants de cotxes aturen línies | IEA, 2025 |
| Bicicletes elèctriques | **5,1 milions** venudes el 2023 a la UE i el Regne Unit; Alemanya, 2,05 milions el 2024 | CONEBI, 2024; ZIV, 2025 |
| Ecodisseny de motors | El Reglament (UE) 2019/1781 cobreix motors d'inducció de **0,12 a 1.000 kW**; des de l'1/7/2023, IE4 per als de 75-200 kW. Els motors de CC no hi són | Comissió Europea, 2024; ABB, 2023 |
| Tracció ferroviària | Xarxa convencional espanyola a **3 kV CC** (des del pla de 1946); alta velocitat a 25 kV CA; la meitat de l'electrificació ferroviària mundial encara és en CC | Técnica Industrial, 2013 |

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Un muntacàrregues per al taller» → avaluació i DUA → seguretat.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: construir solucions tecnològiques amb electricitat i mecanismes; **CE5**: programar sistemes de control i robòtica (comprova el número del criteri) | Electricitat bàsica i mecanismes; *Pensament computacional, programació i robòtica*: control d'actuadors (motors) amb una placa programable |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment amb càlcul i projecte | Electricitat i electrònica, control i robòtica |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**: analitzar sistemes mecànics, elèctrics i electrònics (verifica el criteri) | Bloc *Sistemes elèctrics i electrònics*: circuits de CC, potència i rendiment; bloc *Sistemes mecànics*: transmissió del moviment i parell |
| **Tecnologia i Enginyeria II, 2n de batx.** | Anàlisi i control de sistemes automàtics (verifica el número de la CE) | Bloc *Sistemes automàtics*: actuadors i control en llaç tancat (tacodinamo o encoder); comprova si el bloc de sistemes elèctrics hi inclou les màquines elèctriques |

**Interdisciplinarietat:** Física i Química (camp magnètic, Faraday i Lorentz, energia), Matemàtiques (proporcionalitat directa i inversa, funció afí $\omega(T)$, hipèrbola del motor sèrie, valor mitjà en el PWM) i Història (Revolució Industrial i guerra dels corrents). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 10.2 Mini situació d'aprenentatge: «Un muntacàrregues per al taller» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 7 sessions):** el departament de Tecnologia vol una maqueta de muntacàrregues que pugi i baixi peces entre dos prestatges del taller, sense que el motor s'escalfi i amb una velocitat suau a l'arribada. L'alumnat l'ha de construir, mesurar-ne el comportament i programar-ne el control.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Desmunten un motor de joguina i en dibuixen les parts; predicció escrita: «si hi poso més pes, què li passa a la velocitat i al corrent?» | Pensament crític |
| 2 Investigació | Faraday i Laplace amb un imant i un fil; $V\to$ velocitat, $I\to$ parell; motor elemental de clip i pila | CE3 |
| 3 Mesura | Amb un multímetre i un tacòmetre del mòbil, mesuren $n$ i $I$ amb càrregues creixents; gràfica $n(I)$ en un full de càlcul | Mesura i incertesa |
| 4 Control | Pont H (L298N) i PWM amb Arduino: pujar, baixar, rampa d'arrencada i parada amb finals de cursa | CE5 i matemàtiques |
| 5 Comunicació | Prova pública al taller i informe tècnic breu amb la gràfica i les millores | Comunicació |

**Avaluació:** rúbrica de la CE3 (construcció i funcionament) i de la CE5 (programa comentat i funcional), diari de taller i coavaluació de la prova pública. **DUA:** fitxa de muntatge amb fotos, codi base amb comentaris com a bastida, rols rotatius (muntatge, programació, mesura, documentació) i lliurament de l'informe escrit, oral o en vídeo. Ampliació amb el càlcul de $k\Phi$ a partir de la gràfica. **Context local:** les bicicletes elèctriques que pugen de Caldes de Montbui cap a Sant Sebastià de Montmajor porten un motor *brushless*; com a tancament, l'alumnat pot explicar per què la bici «demana» més corrent a la pujada ($T\propto I$).

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** es treballa a **molt baixa tensió** (piles o fonts de 6-12 V). Els motors encallats s'escalfen: cal un fusible o un limitador de corrent a la font. Les **bateries de liti** no es curtcircuiten ni es punxen. El col·lector i les escombretes fan espurnes: res d'inflamable a prop. Les parts que giren (corrioles, cordes, engranatges) es protegeixen i no es manipulen amb el motor alimentat, i els cabells llargs van recollits. **Fora de l'aula:** un motor sèrie mai no s'engega en buit, i el circuit d'excitació d'un motor derivació no s'obre en marcha. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball) i normes d'aula-taller (temes 17-19).
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
La màquina de corrent continu és la demostració més clara de la reversibilitat electromecànica: una mateixa estructura (inductor, induït i col·lector) fa de generador o de motor, i dues equacions, $E=k\Phi\omega$ i $T=k\Phi I_a$, n'expliquen tot el comportament. Com a generador ha cedit el lloc als alternadors i als rectificadors; com a motor, la seva facilitat de regulació la va fer reina de la tracció i la indústria durant un segle. Avui l'electrònica n'ha heretat la lògica: el pont H, el PWM i el *brushless* són la màquina de CC amb un col·lector de silici.
:::

A l'aula, el tema permet passar de «el motor fa força» a «el corrent fa el parell i la tensió fa la velocitat», i connecta directament amb la robòtica i la programació de l'ESO. Connecta amb els temes 49 (màquines de CA), 54 (lleis de l'electromagnetisme), 45 (mecanismes i reductors), 59-60 (relès i transistors) i 69 (actuadors).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** IEA, *Rare earth elements* (2026) i *With new export controls on critical minerals, supply concentration risks become reality* (2025) · CONEBI, *European Bicycle Industry and Market Profile* (2024) · ZIV, *Market data 2024* (2025) · Comissió Europea, fitxa de producte *Electric motors* (Reglament (UE) 2019/1781) · ABB, *EU Ecodesign Regulation for motors and drives* · *Técnica Industrial*, article de revisió sobre l'electrificació ferroviària (2013).

**Normativa d'aula i currículum:** Decret 175/2022 (ESO) i Decret 171/2022 (batxillerat) · UNE-EN 60034-1 i 60034-8 (màquines elèctriques rotatives: característiques i marcatge de borns) · Llei 31/1995 i RD 1215/1997.

**Llibres:** Fraile Mora, *Máquinas eléctricas* (McGraw-Hill) · Chapman, *Máquinas eléctricas* (McGraw-Hill) · Sanz Feito, *Máquinas eléctricas* (Prentice Hall) · Roldán Viloria, *Motores eléctricos: accionamiento de máquinas* (Paraninfo) · Hughes i Drury, *Electric motors and drives* (Newnes) · llibres de text de Tecnologia i Enginyeria I i II · TERMCAT, *Diccionari d'electrotècnia*.

**Recursos per a l'aula:** Tinkercad Circuits (motor de CC, L298N i Arduino) · PhET Colorado, *Faraday's Electromagnetic Lab* i *Generator* · motor elemental de pila, imant i clip.

**Material base:** Oposinet T1/Tema 48, contrastat amb T2/Tema 48, T3/Tema 48 i T5/Tema 48.

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| La pila, l'acumulador i el panell solar, dins la classificació de les màquines de CC (T2) | Són generadors de CC, però **no són màquines electromecàniques** |
| «Intensificant el camp augmenta la velocitat» i «reduint la tensió augmenta la velocitat» (T2) | **Al revés**: $n\propto(V-I_aR_a)/\Phi$; més flux o menys tensió, **menys** velocitat |
| La tacodinamo dona una tensió «independent del sentit de gir» (T2) | La polaritat **s'inverteix** amb el gir: per això també indica el sentit |
| La dinamo de bicicleta com a exemple de magneto de CC (T5) | És un **alternador d'imants** que dona CA |
| Rendiment «$P_{útil}-P_{absorbida}\cdot100$» (T5) | $\eta=P_u/P_{abs}$ (en %, multiplicat per 100) |
| Per invertir el gir «no es canvia la polaritat; s'actua sobre l'induït amb el reòstat d'arrencada» (T2, T5) | S'inverteix el corrent de l'induït **o** el del camp, no tots dos; el reòstat només limita el pic de corrent |
| Fórmula del parell amb el símbol $E$ i una constant diferent de la de la fem (T1) | Amb les mateixes definicions, la constant és **la mateixa**: $E=k\Phi\omega$ i $T=k\Phi I_a$ |
| Receptors: «l'energia mecànica que reben la converteixen…» (T1) | Un receptor (motor) rep energia **elèctrica** i la converteix en mecànica |
| El motor derivació té velocitat «constant independentment de la càrrega» (T1) | **Quasi** constant: cau un 3-8 % de buit a plena càrrega |
| Regular «a parell constant» amb el reòstat de camp (T1) | El debilitament de camp és a **potència constant**; a parell constant és la regulació per tensió |
| «Els motors de CC són els únics que permeten regular la velocitat» (T1, T2, T3) | Avui els **variadors de freqüència** amb motors d'inducció o síncrons ho fan igual de bé i dominen la tracció |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **49 Màquines de CA** | Lleis i reversibilitat (2) · constitució comparada (3) · alternador elemental i col·lector (4.1) · pèrdues i rendiment (6.5) |
| **54 Lleis de l'electromagnetisme** | Faraday, Lenz i Laplace (2) · infografia de les dues lleis |
| **45 Mecanismes** | Parell i velocitat a l'eix, reductors del muntacàrregues (6 i 10.2) |
| **59-60 Relès i transistors** | Pont H, PWM i inversió del gir (7.1) |
| **69-70 Actuadors i control programat** | PMDC, servo, pas a pas i *brushless* (7) · tacodinamo (5.2) · SA (10.2) |
| **1-2 Producció i transport d'energia** | Història de la dinamo i guerra dels corrents (1) · tracció a 3 kV CC (7.1) |
| **Comú** | Introducció històrica (1), encaix al currículum (10.1), bibliografia (12) i la infografia del pont H |
