# Tema 54 · Dossier de consulta

*Fenòmens, magnituds i lleis fonamentals dels circuits elèctrics en corrent continu i altern · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «F-M-L-E-A-A».** **F**enòmens (càrrega, camp, inducció) → **M**agnituds (Q, I, V, R, P, E) → **L**leis (Ohm, Joule, Kirchhoff) → **E**lements (fonts, R, L, C) → **A**ltern (sinusoide, fasors, impedància) → **A**ula. És l'ordre en què es construeix un circuit: primer les càrregues, després el que mesurem, les regles, les peces i, finalment, l'endoll.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** un circuit és un camí tancat per on les càrregues transporten **energia** des d'una font fins a un receptor. Tres magnituds (**tensió, corrent i potència**) i **dues lleis de conservació** (de la càrrega i de l'energia, que són les lleis de Kirchhoff) expliquen qualsevol circuit, tant en corrent continu com en altern. El que canvia en altern és que hi apareix el **temps**, i amb ell el desfasament.
:::

Aquest tema és la base de tot el bloc d'electricitat. Els temes 55 (circuits sèrie i paral·lel), 56 (potència en CA), 53 (instal·lacions), 48-49 (màquines) i 57-60 (electrònica) donen per sabut el que s'hi explica. També és, probablement, el tema amb més concepcions errònies a l'aula: «el corrent es gasta a la bombeta», «la pila dona sempre el mateix corrent», «els electrons van a la velocitat de la llum». Per això el plantejament té dues cares: la física rigorosa que el tribunal espera d'un enginyer i la manera de fer-la entenedora a 2n d'ESO.

El títol té tres paraules clau. Els **fenòmens** són el que passa a la natura: les càrregues s'atreuen i es repel·leixen, els corrents creen camps magnètics i els camps variables creen corrents. Les **magnituds** són el que en mesurem, amb unitats del Sistema Internacional. I les **lleis** són les relacions entre magnituds que permeten calcular. Tot plegat s'aplica a dos tipus d'excitació: el **corrent continu** (CC), constant en el temps, i el **corrent altern** (CA) sinusoidal, que és el de la xarxa a 230 V i 50 Hz.

![](img/mapa_tema.png){width=16.5cm}

**La hipòtesi de partida: el circuit de paràmetres concentrats.** En teoria de circuits suposem que cada fenomen està concentrat en un element (la resistència dissipa, la bobina guarda energia magnètica, el condensador guarda energia elèctrica) i que els cables són ideals. Això és vàlid si el circuit és molt més petit que la longitud d'ona: a 50 Hz, $\lambda=c/f=3\cdot10^8/50=6.000$ km. Qualsevol circuit d'una aula o d'una casa compleix la hipòtesi de sobres. Per això les lleis de Kirchhoff, que són instantànies, hi funcionen. Una línia de transport de 600 km o un circuit de radiofreqüència ja no la compleixen, i cal la teoria de línies (tema 2).

# ![](img/ic_atom_D.png){height=0.55cm} 2 · Els fenòmens elèctrics i magnètics ★

::: {custom-style="Clau"}
**★ En una línia:** la càrrega està **quantitzada** i es **conserva**; crea un **camp elèctric** que exerceix forces i defineix un **potencial**. Si hi ha una diferència de potencial en un conductor, les càrregues es mouen (**corrent**). El corrent crea un **camp magnètic** (Ørsted) i un camp magnètic variable crea una **fem** (Faraday). D'aquí surten tots els **efectes** del corrent.
:::

![](img/carrega_efecte.png){width=16.5cm}

## 2.1 Càrrega, electrització i llei de Coulomb

La matèria és neutra perquè té tants protons com electrons. Un cos s'**electritza** quan guanya o perd electrons: per fregament (el globus i el cabell), per contacte o per inducció (un cos carregat que redistribueix les càrregues d'un conductor proper sense tocar-lo). Dues propietats són fonamentals. La càrrega està **quantitzada**: qualsevol càrrega és un múltiple de la càrrega elemental, $q=n\,e$, amb $e=1{,}602176634\cdot10^{-19}$ C exactament des de la revisió del SI del 2019 (BIPM, 2019). I la càrrega **es conserva**: no es crea ni es destrueix, només es transfereix. Aquesta segona propietat és la primera llei de Kirchhoff.

Dues càrregues puntuals s'atreuen o es repel·leixen amb una força proporcional al producte de les càrregues i inversament proporcional al quadrat de la distància (**llei de Coulomb**, 1785):

$$F=k\dfrac{q_1\,q_2}{r^2}\;\;;\;\;k=\dfrac{1}{4\pi\varepsilon_0}\approx8{,}99\cdot10^{9}\ \text{N·m}^2/\text{C}^2$$

En un medi material la força es divideix per la permitivitat relativa $\varepsilon_r$; aquest és el principi del dielèctric d'un condensador.

## 2.2 Camp, potencial i tipus de materials

El **camp elèctric** és la força per unitat de càrrega, $\vec E=\vec F/q$ (N/C o V/m), i es representa amb línies de camp que surten de les càrregues positives. El **potencial** és l'energia per unitat de càrrega, i la **diferència de potencial** entre dos punts, $V_{AB}=W_{AB}/q$, és el treball per moure-hi la unitat de càrrega: 1 V = 1 J/C. En un camp uniforme, $E=V/d$, i per això un condensador de plaques properes té un camp molt intens amb poca tensió.

Segons com es mouen les càrregues dins seu, els materials són **conductors** (metalls: electrons lliures; electròlits: ions), **aïllants** (els electrons estan lligats), **semiconductors** (silici, germani: la conductivitat depèn de la temperatura, de la llum i de les impureses, i és la base dels temes 57-60) i **superconductors** (resistència nul·la per sota d'una temperatura crítica). La propietat que els distingeix és la resistivitat, que varia més de 30 ordres de magnitud (apartat 3).

## 2.3 Magnetisme i inducció

El 1820 **Ørsted** va veure que un fil amb corrent desviava una brúixola: **els corrents creen camps magnètics**. Ampère en va formular la llei, i la força sobre un conductor amb corrent dins d'un camp, $F=B\,I\,L\sin\alpha$, és el principi del **motor**. El 1831 **Faraday** va descobrir el fenomen invers: un flux magnètic **variable** indueix una fem, $\varepsilon=-N\,\dfrac{d\Phi}{dt}$. El signe negatiu és la **llei de Lenz** (1834): el corrent induït s'oposa a la causa que el produeix. La inducció és el principi de l'**alternador**, del **transformador** i de l'**autoinducció** d'una bobina, i explica per què el sistema elèctric és de corrent altern (temes 2 i 49). Maxwell ho va unificar tot el 1865.

## 2.4 Els efectes del corrent

![](img/efectes.png){width=16.5cm}

Els efectes són el motiu pel qual fem circular corrent. L'**efecte tèrmic** (Joule) és inevitable en qualsevol conductor real: és útil a l'estufa, al fusible i a la soldadora, i és una pèrdua a les línies i als motors. L'**efecte magnètic** mou motors, relés i electroimants, i l'**efecte d'inducció** genera i transforma l'energia elèctrica. L'**efecte químic** (electròlisi) s'aprofita en piles i bateries, en galvanoplàstia i en l'obtenció de l'alumini. L'**efecte lluminós** va de la incandescència (que és tèrmica) a la descàrrega en gasos i al LED, que és un fenomen de semiconductors. I l'**efecte fisiològic** és el que justifica tota la normativa de seguretat: el que fa mal és el **corrent** que travessa el cos, no la tensió per si sola.

**La llei d'Ohm aplicada al cos humà.** Si el que fa mal és el corrent, per què les normes parlen de tensions? Perquè el corrent el posa la tensió dividida per la resistència del cos, i aquesta resistència és força previsible. Amb la pell seca, d'una mà a l'altra, el cos humà presenta de l'ordre de **1.000 a 2.000 Ω** a 230 V, i molt menys si la pell és mullada o hi ha una ferida (IEC TS 60479-1). A 230 V, això vol dir entre 115 i 230 mA: molt per sobre del llindar de fibril·lació. A 50 V, el corrent baixa a unes desenes de mil·liamperes, i el temps de desconnexió de les proteccions el fa tolerable. Per això el REBT fixa **50 V** com a tensió de contacte límit en locals secs i **24 V** en locals humits (ITC-BT-24), i per això els muntatges de l'aula treballen a 12 V o menys. És un exemple rodó per a l'aula: la mateixa fórmula $I=V/R$ que serveix per a un LED explica per què no es toca un endoll.

![](img/cos_huma.png){width=16.5cm}

**Per què els ocells no s'electrocuten.** Un ocell parat sobre un sol fil d'alta tensió no rep cap descàrrega, perquè entre les seves dues potes no hi ha diferència de potencial: tot l'ocell està al mateix potencial que el fil. Si toqués alhora dos fils, o un fil i el pal connectat a terra, sí que hi hauria ddp. És la millor manera d'explicar que **la tensió és sempre entre dos punts** i que el perill és tancar un circuit a través del cos.

::: {custom-style="Alerta"}
**⚠ No diguis** que «el corrent va de positiu a negatiu perquè els electrons van així». El **sentit convencional** (de + a − per fora del generador) és el de les càrregues positives; els **electrons** dels metalls van al revés. Tampoc no diguis que «els electrons viatgen a la velocitat de la llum»: el que es propaga gairebé a $c$ és el **camp**; els electrons d'un fil de coure d'1 mm² amb 1 A es desplacen a uns **0,07 mm/s** (càlcul propi: $v=I/(n\,e\,S)$ amb $n=8{,}5\cdot10^{28}$ m⁻³).
:::

# ![](img/ic_llamp_D.png){height=0.55cm} 3 · Les magnituds i les seves unitats ★

::: {custom-style="Clau"}
**★ En una línia:** càrrega $Q$ (C), corrent $I=dq/dt$ (A), tensió o ddp $V=W/q$ (V), fem $\varepsilon$ (V), resistència $R=V/I$ (Ω) i resistivitat ρ (Ω·m), potència $P=V\,I$ (W) i energia $E=P\,t$ (J, o kWh a la factura). Totes s'han de dir amb la unitat SI i amb l'**instrument** que les mesura.
:::

## 3.1 Corrent, tensió i força electromotriu

La **intensitat de corrent** és la càrrega que travessa una secció per unitat de temps, $i=dq/dt$. La seva unitat, l'**ampere**, és una de les set unitats bàsiques del SI. Fins al 2019 es definia per la força entre dos fils paral·lels ($2\cdot10^{-7}$ N per metre a 1 m de distància); avui es defineix fixant el valor exacte de $e$, de manera que **1 A són $1/e\approx6{,}24\cdot10^{18}$ càrregues elementals per segon** (BIPM, 2019). La **densitat de corrent**, $J=I/S$ (A/mm²), és la que determina l'escalfament d'un cable i, per tant, la secció mínima (tema 53). El corrent es mesura amb l'**amperímetre**, sempre **en sèrie** i amb resistència interna molt petita, o amb una **pinça amperimètrica** sense obrir el circuit.

La **tensió** o diferència de potencial és l'energia que cada coulomb guanya o perd entre dos punts. Es mesura amb el **voltímetre**, sempre **en paral·lel** i amb resistència interna molt gran. Cal distingir-la de la **força electromotriu** (fem, $\varepsilon$), que és l'energia per unitat de càrrega que un generador transforma en elèctrica (química en una pila, mecànica en un alternador, lluminosa en una placa FV). Un generador real té resistència interna $r$, i la tensió als seus borns és $V=\varepsilon-r\,I$: baixa quan dona més corrent.

![](img/escala_corrents.png){width=16.5cm}

## 3.2 Resistència i resistivitat

La **resistència** és la relació entre la tensió aplicada i el corrent, $R=V/I$, i la seva inversa és la **conductància**, $G=1/R$, en siemens (S). Depèn del material i de la geometria del conductor:

$$R=\rho\,\dfrac{L}{S}\;\;;\;\;R_T=R_{20}\,\left[1+\alpha\,(T-20)\right]$$

La **resistivitat** ρ s'expressa en Ω·m en el SI, tot i que a la pràctica s'usa Ω·mm²/m (el coure té 0,0172 Ω·mm²/m). La seva inversa és la **conductivitat** σ, en S/m. En els metalls, ρ augmenta amb la temperatura (coeficient α positiu, uns 0,0039 °C⁻¹ per al coure): el filament de tungstè d'una làmpada incandescent té en calent unes 10-15 vegades la resistència que té en fred, i per això les làmpades es fonien en encendre-les. En els semiconductors i en les NTC passa el contrari. Aquesta dependència és la base dels sensors de temperatura (tema 66).

![](img/resistivitats.png){width=16.5cm}

## 3.3 Potència i energia

La **potència** és l'energia per unitat de temps. En qualsevol element, $p(t)=v(t)\,i(t)$; amb el conveni de signes de receptor, si $p>0$ l'element absorbeix energia i, si $p<0$, la lliura (es comporta com a generador). En una resistència, combinant-ho amb la llei d'Ohm, $P=VI=I^2R=V^2/R$. L'**energia** és $E=P\,t$; la unitat SI és el joule, però a la factura s'usa el **kWh**: $1\ \text{kWh}=3{,}6\cdot10^6$ J. La potència es mesura amb el **vatímetre** i l'energia, amb el **comptador**, que avui és digital i telegestionat.

::: {custom-style="Memoria"}
**◆ Truc de les unitats: «cada unitat és una divisió».** 1 A = 1 C/s · 1 V = 1 J/C · 1 Ω = 1 V/A · 1 W = 1 J/s = 1 V·A · 1 F = 1 C/V · 1 H = 1 V·s/A. Si una fórmula no quadra en unitats, és falsa. És una manera ràpida de comprovar un resultat davant del tribunal.
:::

::: {custom-style="Alerta"}
**⚠ Definicions antigues que no has de repetir:** «l'ampere és el corrent que diposita 1,118 mg de plata per segon» i «l'ohm és la resistència d'una columna de mercuri de 106,3 cm» són definicions del segle XIX, abandonades fa dècades. El «culombi equival a 6,3·10⁻¹⁸ electrons» dels temaris és un error: són **6,24·10¹⁸**. I «el voltio és la tensió que fa passar 1 A per 1 Ω» és una definició circular: el volt és **1 J/C** (o 1 W/A).
:::

# ![](img/ic_xarxa_D.png){height=0.55cm} 4 · Les lleis fonamentals ★

::: {custom-style="Clau"}
**★ En una línia:** **Ohm**, $V=R\,I$, és una llei de **material** (no tots els elements la compleixen). **Joule**, $Q=I^2Rt$, diu on va l'energia. **Kirchhoff** són dues lleis de **conservació** que es compleixen sempre: la suma de corrents en un nus és zero (càrrega) i la suma de tensions en una malla és zero (energia). **Thévenin** simplifica qualsevol xarxa lineal vista des de dos borns.
:::

## 4.1 Llei d'Ohm (1827)

En un conductor metàl·lic a temperatura constant, el corrent és proporcional a la tensió: $V=R\,I$. La gràfica $V$-$I$ és una recta que passa per l'origen, i el pendent és $R$. És una llei **empírica i de material**: la compleixen els metalls i les resistències, però no un díode, un LED o una làmpada de filament (la seva $R$ canvia amb la temperatura). Per això una de les millors pràctiques de l'ESO és traçar les corbes $V$-$I$ d'una resistència i d'un LED i veure que una és recta i l'altra no. En forma local, la llei d'Ohm és $\vec J=\sigma\,\vec E$.

## 4.2 Llei de Joule (1841)

L'energia elèctrica que es transforma en calor en una resistència és $Q=I^2R\,t$ (en joules). Antigament s'expressava en calories amb el factor 0,24 cal/J; avui es treballa en joules. La llei explica el funcionament dels escalfadors, el dels fusibles (el fil es fon quan $I^2R$ supera la calor que pot evacuar) i les pèrdues de les línies (per això es transporta a alta tensió, tema 2). La potència dissipada fixa la **potència nominal** d'una resistència electrònica (1/4 W, 1/2 W…), que és la dada que sovint s'oblida a l'aula.

## 4.3 Lleis de Kirchhoff (1845)

![](img/kirchhoff.png){width=16.5cm}

La **primera llei** (llei dels nusos) diu que, en tot instant, la suma algebraica dels corrents que concorren en un nus és zero, $\sum i=0$: el que entra és igual al que surt. És la conservació de la càrrega, perquè en un nus no se'n pot acumular. La **segona llei** (llei de les malles) diu que, en tot instant, la suma algebraica de les tensions al llarg d'un camí tancat és zero, $\sum v=0$; és a dir, la suma de les fem és igual a la suma de les caigudes de tensió. És la conservació de l'energia: una càrrega que fa la volta i torna al punt de partida té la mateixa energia que al principi.

Per resoldre un circuit de $r$ branques i $n$ nusos calen $r$ equacions independents: la primera llei s'aplica a $n-1$ nusos i la segona, a les $r-n+1$ malles independents (les «finestres» d'un circuit pla). Els mètodes sistemàtics, el de **corrents de malla** i el de **tensions de nus**, redueixen el nombre d'incògnites, i són la base dels simuladors com Tinkercad Circuits, Falstad o els programes SPICE.

::: {custom-style="Memoria"}
**◆ Els signes, sense por.** Tria un sentit per a cada corrent i un sentit de recorregut per a cada malla abans de començar. Si un corrent surt negatiu, no t'has equivocat: només vol dir que va al revés del que havies suposat. És el missatge que cal donar a l'alumnat de batxillerat.
:::

**Exemple 2 (batxillerat): dues bateries en paral·lel.** Una bateria de 12 V amb resistència interna de 0,5 Ω i una altra de 10 V amb 1 Ω, connectades en paral·lel, alimenten una càrrega de 4 Ω. Quin corrent dona cada bateria?

![](img/exemple2.png){width=16.5cm}

Per Kirchhoff, amb $V$ la tensió als borns comuns i tots els corrents suposats sortint de les bateries: $I_1=(12-V)/0{,}5$, $I_2=(10-V)/1$ i $I_1+I_2=V/4$. Resolent (o directament amb Millman):

$$V=\dfrac{12/0{,}5+10/1}{1/0{,}5+1/1+1/4}=\dfrac{34}{3{,}25}\approx10{,}46\ \text{V}$$

D'aquí, $I_1=3{,}08$ A, $I_L=2{,}62$ A i $I_2=-0{,}46$ A. El signe negatiu de $I_2$ no és un error: vol dir que **la bateria de 10 V no dona corrent, en rep**. La bateria de 12 V alimenta la càrrega i, a més, carrega l'altra, i ho fa malbaratant energia en les dues resistències internes. És el motiu pel qual no es connecten en paral·lel bateries de tensions o d'estats de càrrega diferents, i és la millor manera de fer veure a l'alumnat que el signe d'un corrent és informació, no una errada.

El mateix resultat surt per **Thévenin** vist des de la càrrega: $V_{Th}=(24+10)/(2+1)=11{,}33$ V i $R_{Th}=0{,}5\parallel1=0{,}33$ Ω, de manera que $I_L=11{,}33/(0{,}33+4)=2{,}62$ A. Tres mètodes, un sol resultat: és el tipus de comprovació que dona seguretat davant del tribunal.

## 4.4 Teoremes de xarxes

En un circuit **lineal** es pot aplicar la **superposició**: la resposta a diverses fonts és la suma de les respostes a cada font per separat (anul·lant les altres: les de tensió en curtcircuit i les de corrent en circuit obert). El **teorema de Thévenin** (1883) diu que qualsevol xarxa lineal vista des de dos borns equival a una font de tensió $V_{Th}$ (la tensió en buit) en sèrie amb una resistència $R_{Th}$ (la que es veu entre els borns amb les fonts anul·lades). El de **Norton** (1926) és el dual: una font de corrent en paral·lel amb la mateixa resistència. El **teorema de Millman** dona la tensió entre dos nusos amb diverses branques en paral·lel. Un corol·lari útil és el de la **màxima transferència de potència**: una càrrega rep la potència màxima quan $R_L=R_{Th}$, amb un rendiment del 50 %. Per això en electrònica es busca l'adaptació d'impedàncies, i en potència no. El càlcul detallat de circuits sèrie, paral·lel i mixtos és el tema 55.

# ![](img/ic_bateria_D.png){height=0.55cm} 5 · Els elements del circuit

::: {custom-style="Clau"}
**★ En una línia:** **elements actius** (fonts de tensió i de corrent, ideals o reals) que lliuren energia, i **elements passius** que la dissipen (**R**) o la guarden en un camp magnètic (**L**) o elèctric (**C**). En CC permanent, la bobina és un curtcircuit i el condensador, un circuit obert; entre un estat i l'altre hi ha un **transitori** amb constant de temps $\tau$.
:::

## 5.1 Fonts ideals i reals

Una **font de tensió ideal** manté la seva tensió sigui quin sigui el corrent: la seva característica $V$-$I$ és una recta horitzontal. Una **font real** es modela amb una font ideal en sèrie amb una resistència interna, i la tensió cau quan augmenta el corrent: és el que passa amb una pila gastada, que dona 1,5 V en buit però no pot encendre un motor. La **font de corrent ideal** dona el mateix corrent sigui quina sigui la tensió, i la real es modela amb una resistència en paral·lel. Una cèl·lula fotovoltaica s'hi assembla molt: dona un corrent proporcional a la irradiància. Hi ha també **fonts dependents** (controlades per una altra magnitud del circuit), que són el model del transistor i de l'amplificador operacional (temes 58 i 60).

## 5.2 Resistència, bobina i condensador

![](img/rlc.png){width=16.5cm}

La **resistència** dissipa energia i compleix $v=Ri$ en tot instant. La **bobina** (inductància $L$, en henrys) guarda energia en el camp magnètic, $E=\frac12LI^2$, i la seva tensió depèn de la **variació** del corrent, $v=L\,di/dt$: s'oposa als canvis de corrent, com una inèrcia. Per això, si s'obre de cop un circuit amb una bobina (un relé, un motor), apareix una sobretensió que pot fer saltar una espurna, i a l'electrònica es posa un **díode de lliure circulació**. El **condensador** (capacitat $C=Q/V$, en farads) guarda energia en el camp elèctric, $E=\frac12CV^2$, i compleix $i=C\,dv/dt$: s'oposa als canvis de tensió. La capacitat d'un condensador pla és $C=\varepsilon\,S/d$, i depèn de la superfície de les plaques, de la distància i del dielèctric.

## 5.3 El règim transitori

![](img/rc.png){width=16.5cm}

Quan es connecta una font de CC a un circuit RC, el condensador no es carrega de cop. La tensió segueix una exponencial, $u_C(t)=V\,(1-e^{-t/\tau})$, amb **$\tau=RC$**. Al cap d'una constant de temps arriba al 63 % de la tensió final, i al cap de **5τ** ja és pràcticament el 100 %: és el **règim permanent**, en què el condensador no deixa passar corrent. En un circuit RL passa el mateix amb el corrent, amb $\tau=L/R$. La resposta total d'un circuit és, doncs, la suma d'una **resposta natural** (que depèn només del circuit i s'esvaeix) i d'una **resposta forçada** (que depèn de l'excitació i es manté). Aplicacions: temporitzadors (el circuit 555), el flaix d'una càmera, el filtrat d'una font d'alimentació o l'antirebot d'un polsador d'Arduino.

**Un número per a l'antirebot.** Els contactes d'un polsador reboten durant uns pocs mil·lisegons quan es premen, i l'Arduino pot llegir-ho com diverses pulsacions. Amb $R=10$ kΩ i $C=1\ \mu$F, $\tau=RC=10$ ms: la tensió del condensador no pot seguir els rebots, que són més ràpids, i en uns 50 ms (5τ) arriba al valor final. Els alumnes poden comprovar-ho amb l'oscil·loscopi o amb el monitor sèrie, i veure que la mateixa exponencial explica per què un flaix triga uns segons a carregar-se: el condensador és molt més gran.

::: {custom-style="Alerta"}
**⚠ Error greu dels temaris antics:** diversos diuen que «un condensador impedeix el pas del corrent altern, però no el del continu». **És al revés.** En CC permanent el condensador és un **circuit obert**; en CA deixa passar corrent, i tant més com més alta és la freqüència ($X_C=1/\omega C$). Per això els condensadors serveixen per **bloquejar el continu** i deixar passar el senyal.
:::

# ![](img/ic_ona_D.png){height=0.55cm} 6 · El corrent altern sinusoidal ★

::: {custom-style="Clau"}
**★ En una línia:** $u(t)=U_m\sin(\omega t+\varphi)$, amb $\omega=2\pi f$. El valor **eficaç** és $U=U_m/\sqrt2$ (230 V eficaços són 325 V de pic). Cada sinusoide es representa amb un **fasor** (mòdul = valor eficaç, angle = fase), i cada element, amb una **impedància** complexa $Z=R+jX$. Amb fasors i impedàncies, **Ohm i Kirchhoff funcionen igual que en CC**, però amb nombres complexos.
:::

## 6.1 Per què altern i per què sinusoidal

Les formes d'ona poden ser **unidireccionals** (corrent continu constant o pulsatori, com la sortida d'un rectificador) o **bidireccionals** (corrent altern). De corrents alterns n'hi ha de quadrats, triangulars o en dent de serra, però el sistema elèctric fa servir la **sinusoide** per tres raons: és la que genera de manera natural un alternador que gira a velocitat constant; és l'única forma que es manté igual quan passa per resistències, bobines i condensadors (la seva derivada és una altra sinusoide); i qualsevol senyal periòdic es pot descompondre en sinusoides (sèrie de Fourier), la qual cosa permet estudiar els harmònics. El corrent altern guanya al continu per una raó tècnica: el **transformador**, que només funciona en CA, permet canviar de tensió amb rendiments del 99 % (tema 2).

![](img/cc_ca.png){width=16.5cm}

## 6.2 Els valors de la sinusoide

![](img/sinusoide.png){width=16.5cm}

El **període** $T$ és el temps d'un cicle i la **freqüència**, $f=1/T$, el nombre de cicles per segon (Hz): a Europa, **50 Hz** i $T=20$ ms; a gran part d'Amèrica, 60 Hz. La **pulsació** és $\omega=2\pi f$ (rad/s). El **valor instantani** és $u(t)$; el **valor màxim** o de pic, $U_m$; i el **valor de pic a pic**, $2U_m$. El **valor mitjà** d'una sinusoide en un període complet és zero, i per això es defineix en un semiperíode: $U_{mitjà}=2U_m/\pi\approx0{,}637\,U_m$. El més important és el **valor eficaç**: el valor d'un corrent continu que, en la mateixa resistència, produiria la mateixa calor. Matemàticament és l'arrel de la mitjana del quadrat (RMS):

$$U=\sqrt{\dfrac1T\int_0^T u^2\,dt}=\dfrac{U_m}{\sqrt2}\approx0{,}707\,U_m$$

Els 230 V de casa són eficaços, i la tensió de pic és $230\sqrt2=325$ V. Els multímetres barats mesuren el valor mitjà i el multipliquen pel factor de forma (1,11); només els «*true RMS*» mesuren bé l'eficaç d'ones no sinusoidals, com les dels variadors o les fonts commutades.

## 6.3 Fasors i impedància

Una sinusoide de freqüència coneguda queda definida per dos números: el valor eficaç i la fase. Es pot representar com un **fasor**, un vector que gira a velocitat $\omega$ i que, en notació complexa, és $\underline U=U\angle\varphi$. El **desfasament** entre tensió i corrent és l'angle entre els seus fasors. Amb aquesta representació, derivar és multiplicar per $j\omega$, i les equacions diferencials del circuit es converteixen en equacions algebraiques amb nombres complexos.

Cada element passa a tenir una **impedància** complexa, $\underline Z=\underline U/\underline I$: $R$ per a la resistència, $jX_L=j\omega L$ per a la bobina i $-jX_C=-j/(\omega C)$ per al condensador. En general, $\underline Z=R+jX$, amb mòdul $Z=\sqrt{R^2+X^2}$ i argument $\varphi=\arctan(X/R)$. La inversa és l'**admitància**, $\underline Y=G+jB$, en siemens. Si $X>0$, el circuit és **inductiu** i el corrent va endarrerit; si $X<0$, és **capacitiu** i el corrent va avançat. La **llei d'Ohm generalitzada** és $\underline U=\underline Z\,\underline I$, i les **lleis de Kirchhoff** es compleixen amb els fasors: la suma de fasors de corrent en un nus és zero, i la de fasors de tensió en una malla també.

![](img/triangles.png){width=16.5cm}

**Ressonància.** En un circuit sèrie RLC, la reactància total $X=X_L-X_C$ s'anul·la a la freqüència $f_0=\dfrac{1}{2\pi\sqrt{LC}}$. Allà la impedància és mínima (només $R$), el corrent és màxim i està en fase amb la tensió, i les tensions a la bobina i al condensador poden ser molt més grans que la tensió aplicada. És el principi de la sintonia d'una ràdio i dels filtres, i també un perill en les instal·lacions amb condensadors de compensació.

## 6.4 Potències i sistemes trifàsics

En CA la potència instantània oscil·la, i se'n defineixen tres: la **potència activa** $P=UI\cos\varphi$ (W), que és la que fa treball útil; la **reactiva** $Q=UI\sin\varphi$ (var), que va i ve entre la font i els camps de les bobines i dels condensadors; i l'**aparent** $S=UI$ (VA), que és la que dimensiona cables i transformadors. Formen el **triangle de potències**, i $\cos\varphi$ és el **factor de potència**. El seu càlcul i la seva correcció són el tema 56.

La xarxa és **trifàsica**: tres tensions de la mateixa freqüència i el mateix valor eficaç, desfasades 120°. En una connexió en **estrella**, la tensió de línia és $\sqrt3$ vegades la de fase ($400=\sqrt3\cdot230$), i si la càrrega és equilibrada el neutre no porta corrent. En **triangle**, és el corrent de línia el que és $\sqrt3$ vegades el de fase. La potència és $P=\sqrt3\,U_L I_L\cos\varphi$. El trifàsic aprofita millor els conductors i crea el camp giratori dels motors d'inducció (tema 49).

::: {custom-style="Alerta"}
**⚠ No diguis** que «el fasor té de mòdul el valor màxim» sense aclarir-ho: és un conveni, i en enginyeria elèctrica el mòdul és el **valor eficaç**. Tampoc no confonguis **inductància** ($L$, en henrys) amb **reactància inductiva** ($X_L$, en ohms), ni diguis «capacitància» per $X_C$: és **reactància capacitiva**. La unitat de l'admitància és el siemens (S), no «S⁻¹».
:::

## 6.5 Preguntes probables del tribunal

![](img/preguntes.png){width=16.5cm}

**«Les lleis de Kirchhoff es compleixen en CA?»** Sí, sempre: en valors **instantanis** i en **fasors**, perquè són conservació de càrrega i d'energia. El que no es compleix és la suma dels **valors eficaços**: a l'exemple de l'apartat 7, $215+253+171$ no dona 230. Si un alumne suma mòduls i no li quadra, és un bon moment per introduir els fasors.

**«La llei d'Ohm és una llei universal?»** No: és una llei **de material**, i molts elements no la compleixen (díodes, LED, làmpades de filament, arcs elèctrics). En canvi, la definició $R=V/I$ sempre es pot calcular; el que no sempre és constant és el resultat. Al tribunal convé distingir la definició de la llei.

**«Per què 230 V i no 325 V?»** Perquè el valor que importa per a l'energia és l'**eficaç**: una estufa de 230 V en CA escalfa igual que en CC de 230 V. Els 325 V de pic, però, importen per a l'aïllament i per triar els condensadors de les fonts d'alimentació.

**«Per què el diferencial és de 30 mA?»** Perquè per sota d'aquest corrent, i amb el temps de desconnexió del diferencial, el risc de fibril·lació és molt baix (IEC TS 60479-1). El diferencial no mesura la tensió: compara el corrent que surt per la fase amb el que torna pel neutre, i si falten més de 30 mA és que s'escapen per algun lloc, potser per una persona. És Kirchhoff (primera llei) convertit en protecció.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un circuit sèrie amb $R=40\ \Omega$, $L=0{,}15$ H i $C=100\ \mu$F es connecta a la xarxa de 230 V i 50 Hz. Calcula la impedància, el corrent, el desfasament, les tensions de cada element i les potències. A quina freqüència entraria en ressonància?
:::

**Reactàncies:** $X_L=\omega L=2\pi\cdot50\cdot0{,}15=47{,}1\ \Omega$ $\;\;;\;\;$ $X_C=\dfrac{1}{\omega C}=\dfrac{1}{2\pi\cdot50\cdot10^{-4}}=31{,}8\ \Omega$ $\;\;;\;\;$ $X=15{,}3\ \Omega$ (inductiu).

**Impedància i corrent:** $Z=\sqrt{40^2+15{,}3^2}=42{,}8\ \Omega$ $\;\;;\;\;$ $I=\dfrac{230}{42{,}8}=5{,}37$ A $\;\;;\;\;$ $\varphi=\arctan\dfrac{15{,}3}{40}=20{,}9°$ (el corrent va endarrerit).

**Tensions:** $U_R=215$ V, $U_L=253$ V, $U_C=171$ V. **Potències:** $P=I^2R=1.154$ W, $Q=I^2X=441$ var, $S=UI=1.235$ VA i $\cos\varphi=0{,}934$.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** la tensió a la bobina (253 V) és **més gran que la de la xarxa** (230 V). No és cap error: en CA les tensions se sumen com a **fasors** i no com a mòduls, i les de la bobina i el condensador estan en oposició i es compensen en part. La comprovació és Kirchhoff en forma complexa: $\sqrt{215^2+(253-171)^2}=230$ V. A $f_0=1/(2\pi\sqrt{LC})=41{,}1$ Hz, $X=0$ i el corrent seria màxim, 5,75 A.
:::

**Variant per a l'ESO (la maqueta de la SA).** Volem encendre un LED vermell (tensió directa ≈ 2 V, corrent nominal 20 mA) amb una pila de 9 V. Per Kirchhoff, la resistència en sèrie ha de suportar $9-2=7$ V, i per Ohm, $R=7/0{,}020=350\ \Omega$. Triem el valor normalitzat superior, **390 Ω** (sèrie E12), i el corrent queda en $I=7/390=17{,}9$ mA. La resistència dissipa $P=7\cdot0{,}0179=0{,}13$ W, de manera que n'hi ha prou amb una de **1/4 W**. Si la pila té uns 500 mAh, el LED pot estar encès unes **28 hores** (500/17,9). Sense resistència, el LED es cremaria: és la primera predicció de la SA.

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El tema avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Càrrega elemental | $e=1{,}602176634\cdot10^{-19}$ C, **exacta**; 1 A ≈ 6,24·10¹⁸ e/s. El volt i l'ohm, lligats a $h$ i $e$ (efectes Josephson i Hall quàntic) | BIPM, revisió del SI en vigor des del 20 de maig de 2019 |
| Tensió de xarxa | **230/400 V, 50 Hz**; tolerància de ±10 % (EN 50160); a Espanya, ±7 % per a la distribuïdora | UNE-EN 50160; RD 1955/2000 |
| Efectes del corrent (50 Hz) | Percepció **≈ 0,5 mA**; no poder deixar anar **≈ 10 mA**; fibril·lació ≈ 30 mA durant 1 s o 500 mA durant 30 ms | IEC TS 60479-1:2005 + A1:2016 |
| Protecció de les persones | Diferencial de **30 mA** (alta sensibilitat) als circuits de l'habitatge | REBT, RD 842/2002, ITC-BT-24 i 25 |
| Corrent continu als aparells | **USB-C PD 3.1**: fins a **240 W** (48 V × 5 A); abans, 100 W (20 V × 5 A) | USB-IF, maig del 2021 |
| Carregador comú | USB-C obligatori en mòbils i petits aparells a la UE des del desembre del 2024 | Directiva (UE) 2022/2380 |

**El retorn del corrent continu.** La «guerra dels corrents» la va guanyar l'altern, però avui el continu torna a créixer: les plaques fotovoltaiques i les bateries treballen en CC, tota l'electrònica s'alimenta en CC, els cotxes elèctrics carreguen ràpid en CC, els enllaços llargs i submarins es fan en HVDC (tema 2) i la càrrega pel USB-C ha arribat als 240 W. És un bon debat per a batxillerat: per què encara no tenim un endoll de continu a casa? Arguments a favor: menys conversions i menys pèrdues amb autoconsum i bateries. Arguments en contra: el parc instal·lat, el cost de les proteccions en CC (l'arc no s'extingeix sol perquè el corrent no passa per zero) i la falta de normativa.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 a l'ESO; Decret 171/2022 a batxillerat, **CE4, crit. 4.3**) → la SA «Il·luminem la Font del Lleó» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: solucions tecnològiques amb fonaments d'electricitat i electrònica (crit. 3.1) | Magnituds bàsiques ($V$, $I$, $R$, $P$), llei d'Ohm, circuits sèrie i paral·lel, muntatge i simulació |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en el càlcul i en els projectes | Electricitat i electrònica analògica, instal·lacions de l'habitatge |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, **criteri 4.3**: «experimentar, mesurar, interpretar i resoldre problemes associats a sistemes de circuits electrònics i d'instal·lacions elèctriques, tot aplicant els fonaments dels circuits de corrent continu» | Bloc *Sistemes elèctrics i electrònics*: circuits de CC, interpretació d'esquemes amb simbologia normalitzada, càlcul, muntatge i experimentació física o simulada |
| **Tecnologia i Enginyeria II, 2n de batx.** | La mateixa CE4, amb criteris de 2n (comprova'n el número) | Bloc *Sistemes elèctrics i electrònics*: **circuits de corrent altern, triangle de potències** |

**Interdisciplinarietat:** Física i Química (camp, potencial, electromagnetisme: el mateix contingut des d'un altre angle; convé coordinar notacions), Matemàtiques (proporcionalitat directa i inversa a l'ESO; trigonometria, nombres complexos i exponencials a batxillerat: la sinusoide i el transitori RC són exemples ideals) i Ciències Naturals (efectes del corrent en el cos humà). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «Il·luminem la Font del Lleó» ★

::: {custom-style="Clau"}
**★ Repte (2n d'ESO, 7 sessions):** el centre vol exposar a la jornada de portes obertes una maqueta de la **Font del Lleó** de Caldes de Montbui, il·luminada amb LED i alimentada amb piles. Cada grup ha de dissenyar el circuit d'un sector de la maqueta, calcular-ne les resistències, demostrar que no es cremarà cap LED i dir quantes hores aguantarà encès.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Predicció escrita: què passa si connecto un LED directament a una pila de 9 V? I una bombeta de 3,5 V? Detectar concepcions: «el corrent es gasta», «la pila dona sempre el mateix corrent» | Pensament crític |
| 2 Investigació | Mesurar $V$ i $I$ amb el multímetre (voltímetre en paral·lel, amperímetre en sèrie) i traçar la corba $V$-$I$ d'una resistència i d'un LED | CE3, crit. 3.1. Ohm és una llei de material |
| 3 Disseny | Calcular la resistència de cada LED; decidir si van en sèrie o en paral·lel; simular-ho a Tinkercad Circuits | Kirchhoff i Ohm |
| 4 Construcció | Muntar el circuit a la placa de proves i a la maqueta; mesurar els corrents de cada branca i comprovar que la suma és el corrent total | Primera llei de Kirchhoff |
| 5 Comunicació | Fitxa tècnica del sector (esquema normalitzat, càlculs, consum i durada de la pila) i presentació a l'exposició | Comunicació |

**Avaluació:** rúbrica de la CE3 (muntatge, mesura i càlcul), diari de laboratori amb les mesures, i coavaluació de la fitxa tècnica. La prova de veritat és la maqueta: si cap LED no es crema i la durada prevista s'acosta a la real, el disseny és bo. **DUA:** guia de muntatge amb fotos i esquemes amb codi de colors, calculadora de resistències en full de càlcul com a bastida, rols rotatius (muntatge, mesura, càlcul, comunicació) i producte final escrit, oral o en vídeo. Per a l'alumnat d'alt rendiment, ampliació amb un LDR que encengui la maqueta quan es fa fosc (enllaç amb el tema 66). **Context local:** Caldes és una vila termal, i la Font del Lleó (amb aigua a uns 74 °C) dona peu a parlar de per què l'aigua termal condueix l'electricitat millor que la destil·lada: hi ha ions dissolts.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** l'alumnat treballa sempre amb **molt baixa tensió** (piles i fonts de ≤ 12 V, mai la xarxa de 230 V). Les piles de 9 V i les bateries de liti no s'han de curtcircuitar: s'escalfen i poden cremar o explotar. Els **condensadors electrolítics** tenen polaritat i, si es connecten al revés, poden rebentar. Amb el multímetre, l'amperímetre **mai en paral·lel** amb una font (és un curtcircuit), i es comença sempre per l'escala més alta. **⚠ El risc elèctric:** el que fa mal és el **corrent** que passa pel cos; amb la pell mullada, la resistència del cos baixa molt i 230 V poden fer passar un corrent mortal. Per això a casa hi ha el **diferencial de 30 mA**. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 614/2001 (risc elèctric), REBT i normes d'aula-taller (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Tota l'electricitat d'un circuit es pot explicar amb molt poques idees: la càrrega es conserva i crea camps; una diferència de potencial fa circular corrent; i el corrent transporta energia que els receptors transformen. Les **lleis de Kirchhoff** són les dues lleis de conservació que no fallen mai; la **llei d'Ohm** descriu un tipus de material, i **Joule** ens diu on va l'energia. En **corrent altern** apareix el temps: les bobines i els condensadors desfasen el corrent, i els **fasors** i la **impedància** permeten calcular com si fos continu. Entendre-ho bé és la base de les instal·lacions, de les màquines i de l'electrònica.
:::

A l'aula, el tema és l'oportunitat de passar de «el corrent es gasta a la bombeta» a «el corrent es conserva; el que es transforma és l'energia», i de fer-ho amb mesures, no amb fórmules. Connecta amb els temes 2 (transport), 42 (mesura), 48-49 (màquines), 53 (instal·lacions), 55 (càlcul de circuits), 56 (potència en CA) i 57-60 (electrònica).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i normativa (consultades el novembre del 2026):** BIPM, *The International System of Units (SI Brochure)*, 9a ed., i *Information for users about the redefinition of the SI* (2019) · IEC TS 60479-1:2005 + A1:2016, *Effects of current on human beings and livestock* · UNE-EN 50160, característiques de la tensió subministrada · RD 1955/2000 (qualitat del subministrament) · RD 842/2002 (REBT) · USB-IF, *USB Power Delivery Specification Revision 3.1* (2021) · Directiva (UE) 2022/2380 (carregador comú) · Llei 31/1995 i RD 614/2001 · Decret 175/2022 i Decret 171/2022.

**Llibres:** Fraile Mora, *Circuitos eléctricos* (Pearson) · Edminister, *Circuitos eléctricos* (Schaum, McGraw-Hill) · Hayt, Kemmerly i Durbin, *Análisis de circuitos en ingeniería* (McGraw-Hill) · Tipler i Mosca, *Física per a la ciència i la tecnologia* (Reverté) · llibres de text de Tecnologia i Digitalització i de Tecnologia i Enginyeria I i II · Lide (ed.), *CRC Handbook of Chemistry and Physics* (resistivitats) · TERMCAT, *Diccionari d'electrotècnia*.

**Recursos per a l'aula:** Tinkercad Circuits (simulació amb Arduino) · simulador de circuits de Falstad · PhET Colorado, *Circuit Construction Kit: DC* i *AC*.

**Material base:** Oposinet T1/Tema 54 (teoria de circuits, fasors i trifàsica), contrastat amb T5 i T6 (fenòmens, magnituds i elements), i consultats T2, T3 i T4.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «Un condensador impedeix el pas del corrent altern, però no el del continu» (T5, T6) | **Al revés**: en CC permanent és un circuit obert; en CA hi passa corrent, més com més alta és la freqüència |
| «Si hi ha continuïtat, el circuit s'anomena obert» (T5, T6) | Amb continuïtat el circuit és **tancat**; obert vol dir interromput |
| «1 C equival a 6,3·10⁻¹⁸ electrons» (T5, T6) | **6,24·10¹⁸** electrons (1/e) |
| Ampere definit per l'electròlisi de plata (1,118 mg/s); ohm per una columna de mercuri | Definicions del segle XIX. Des del 2019, l'ampere es defineix fixant **e** (BIPM) |
| Resistivitat en «Ω·mm²/mm»; conductivitat en «mho·m»; admitància en «S⁻¹» | ρ en **Ω·m** (o Ω·mm²/m); σ en **S/m**; admitància en **S** |
| «Capacitància» i «inductància» per a $X_C$ i $X_L$ | **Reactància** capacitiva i inductiva (Ω); inductància és $L$ (H) |
| Joule «en calories, $Q=0{,}24\,I^2Rt$» | Energia en **joules**; la caloria no és del SI |
| «En corrent continu la variació del corrent fa que la bobina…» (T5, apartat de CA) | És en **altern**; en CC permanent la bobina és un curtcircuit |
| «L'energia elèctrica es mesura en vatihora» com a unitat | La unitat SI és el **joule**; el kWh és d'ús comercial (1 kWh = 3,6 MJ) |
| «El volt és la tensió que fa circular 1 A per 1 Ω» | Definició circular: **1 V = 1 J/C = 1 W/A** |
| Valor mitjà «d'una corrent alterna» sense dir el període | En un període complet és **zero**; es defineix en un semiperíode ($2U_m/\pi$) |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **55 Circuits sèrie, paral·lel i mixtos** | Kirchhoff i els signes (4.3) · Thévenin i superposició (4.4) · fonts reals (5.1) · variant ESO del LED (7) · la SA sencera (9.2) |
| **56 Potència en CA** | Valor eficaç (6.2) · fasors i impedància (6.3) · triangle de potències i trifàsica (6.4) · l'exemple RLC (7) |
| **53 Instal·lacions d'habitatge** | Efectes fisiològics, diferencial i IEC 60479 (8, 9.3) · densitat de corrent (3.1) |
| **42 Mesura** | Amperímetre, voltímetre, vatímetre, *true RMS* (3, 6.2) |
| **48-49 Màquines** | Ørsted, Faraday-Lenz, força sobre un conductor (2.3) · trifàsica (6.4) |
| **57-60 Electrònica** | Semiconductors (2.2) · elements no òhmics i corbes V-I (4.1) · transitori RC i díode de lliure circulació (5.2-5.3) |
| **66 Transductors** | Resistivitat i temperatura (NTC, PTC), LDR (3.2) |
| **Comú del bloc I** | Introducció i hipòtesi de paràmetres concentrats (1) · encaix al currículum (9.1) · bibliografia (11) · infografies de Kirchhoff, R-L-C i sinusoide |
