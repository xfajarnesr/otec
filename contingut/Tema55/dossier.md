# Tema 55 · Dossier de consulta

*Circuits elèctrics en sèrie, paral·lel i mixtos: càlcul de magnituds · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any. El tema 54 (lleis) és la base: aquí no es repeteix, s'aplica.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «S-F-M-M-A-A».** **S**èrie i paral·lel (les dues regles i els divisors) → **F**onts, bobines i condensadors (la mateixa idea amb altres elements) → **M**ixtos (reduir, estrella-triangle, Wheatstone) → **M**ètodes generals (malles, nusos, Thévenin) → **A**ltern (impedàncies) → **A**ula. És l'ordre en què creix la dificultat: de dues resistències a qualsevol xarxa, i de la CC a la CA.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** calcular un circuit és trobar el **corrent**, la **tensió** i la **potència** de cada element. Per fer-ho només calen dues coses: les **lleis de Kirchhoff** (que diuen com es connecten els elements) i la **relació tensió-corrent** de cada element (Ohm, en una resistència). La sèrie i el paral·lel són els dos casos en què Kirchhoff es resol «a mà», i la resta de mètodes són maneres ordenades d'aplicar el mateix.
:::

Si el tema 54 explica *per què* funcionen els circuits, aquest explica *com es calculen*. És el tema més pràctic de tot el bloc I: surt a tots els supòsits pràctics de l'especialitat, és el contingut central de l'electricitat de 2n i 3r d'ESO i de Tecnologia i Enginyeria a batxillerat, i és el que permet dimensionar qualsevol muntatge real, des d'una tira de LED fins al paquet de bateries d'un cotxe elèctric. També és un tema amb una gran càrrega didàctica: l'alumnat aprèn les fórmules de la resistència equivalent amb facilitat, però costa molt que entengui per què dues bombetes en sèrie fan menys llum que una de sola.

El títol té tres parts. **Sèrie** i **paral·lel** són les dues maneres elementals de connectar elements: un darrere l'altre (comparteixen el corrent) o entre els mateixos dos punts (comparteixen la tensió). Un circuit **mixt** combina totes dues, i n'hi ha que no es poden reduir només amb aquestes dues regles. El **càlcul de magnituds** inclou els mètodes sistemàtics (malles i nusos) i els teoremes que simplifiquen la feina (superposició, Thévenin i Norton). Tot s'aplica primer en **corrent continu** i després en **corrent altern**, on les resistències es converteixen en impedàncies complexes.

![](img/mapa_tema.png){width=16.5cm}

**Vocabulari que cal fixar abans de començar.** Un **nus** és un punt on es connecten tres o més conductors. Una **branca** és el tros de circuit entre dos nusos, i hi circula un sol corrent. Una **malla** és un camí tancat que no en conté cap altre a dins (les «finestres» d'un esquema pla). Dos elements estan **en sèrie** si comparteixen un nus on no arriba res més; estan **en paral·lel** si comparteixen els dos nusos. Aquestes dues definicions topològiques són les que s'han de fer servir per decidir, i no la posició al dibuix: dues resistències dibuixades «una al costat de l'altra» poden no estar en paral·lel.

# ![](img/ic_llamp_D.png){height=0.55cm} 2 · Sèrie i paral·lel de resistències ★

::: {custom-style="Clau"}
**★ En una línia:** en **sèrie**, el corrent és el mateix i les tensions se sumen: $R_{eq}=\sum R_i$ (més gran que la més gran). En **paral·lel**, la tensió és la mateixa i els corrents se sumen: $1/R_{eq}=\sum 1/R_i$ (més petita que la més petita). En sèrie dissipa més la resistència **gran**; en paral·lel, la **petita**.
:::

![](img/serie_paralel.png){width=16.5cm}

## 2.1 Associació en sèrie

Si diverses resistències estan connectades una darrere l'altra, sense cap derivació entre elles, per totes passa **el mateix corrent** (primera llei de Kirchhoff: la càrrega no s'acumula enlloc). La tensió de la font es reparteix entre elles (segona llei): $V=V_1+V_2+\dots+V_n$. Aplicant Ohm a cada una, $V=(R_1+R_2+\dots+R_n)\,I$, i el conjunt equival a una sola resistència:

$$R_{eq}=R_1+R_2+\dots+R_n\;\;;\;\;n\text{ iguals: }R_{eq}=nR$$

Tres conseqüències pràctiques. Primera: la resistència equivalent és sempre **més gran que la més gran** de les associades, i afegir-ne una altra en sèrie fa baixar el corrent. Segona: la tensió es reparteix **en proporció a cada resistència**, de manera que la més gran agafa més tensió i, com que $P=I^2R$ amb el mateix corrent, també **dissipa més potència**. Tercera: si un element s'obre (una bombeta es fon), el circuit s'interromp i tot s'apaga. Per això les antigues garlandes de Nadal en sèrie deixaven de funcionar senceres quan fallava una sola bombeta.

## 2.2 Associació en paral·lel

Si totes les resistències estan connectades entre els mateixos dos nusos, totes tenen **la mateixa tensió**, i el corrent total és la suma dels corrents de cada branca: $I=I_1+I_2+\dots+I_n$. Com que $I_i=V/R_i$:

$$\frac{1}{R_{eq}}=\frac{1}{R_1}+\frac{1}{R_2}+\dots+\frac{1}{R_n}\;\;;\;\;\text{dues: }R_{eq}=\frac{R_1R_2}{R_1+R_2}\;\;;\;\;n\text{ iguals: }\frac{R}{n}$$

Expressat en **conductàncies** ($G=1/R$, en siemens) queda més net: en paral·lel, $G_{eq}=\sum G_i$, igual que les resistències en sèrie. La resistència equivalent és sempre **més petita que la més petita**: cada branca nova és un camí més per al corrent. La branca de resistència més petita és la que porta més corrent i, com que $P=V^2/R$ amb la mateixa tensió, **dissipa més**. Si una branca s'obre, les altres continuen funcionant, i per això tots els receptors d'un habitatge es connecten en paral·lel a 230 V (tema 53). El preu és que, com més receptors s'endollen, més corrent total circula per la línia, i aquesta és la funció dels magnetotèrmics.

::: {custom-style="Memoria"}
**◆ Truc de comprovació:** la $R_{eq}$ d'un paral·lel ha de quedar per sota de la menor; si no, hi ha un error. I **el producte partit per la suma** només val per a **dues** resistències: per a tres, cal aplicar-lo dues vegades o fer servir les inverses.
:::

## 2.3 Divisors de tensió i de corrent

![](img/divisors.png){width=16.5cm}

Dues resistències en sèrie formen un **divisor de tensió**: la tensió en una d'elles és $V_2=V\,R_2/(R_1+R_2)$. És el circuit més útil de l'electrònica bàsica: un potenciòmetre és un divisor variable; una LDR o una NTC amb una resistència fixa converteixen la llum o la temperatura en una tensió que llegeix l'entrada analògica d'un Arduino (tema 66). Atenció: la fórmula només val **en buit**. Si a la sortida s'hi connecta una càrrega, aquesta queda en paral·lel amb $R_2$ i la tensió baixa (és l'«efecte de càrrega»).

Dues resistències en paral·lel formen un **divisor de corrent**: $I_1=I\,R_2/(R_1+R_2)$. Fixa't que al numerador hi ha la resistència **de l'altra branca**: el corrent prefereix el camí fàcil. És el principi del ***shunt*** que amplia l'escala d'un amperímetre (tema 42): una resistència molt petita en paral·lel amb l'instrument es queda la major part del corrent.

**L'efecte de càrrega en números (pregunta probable).** Un divisor fet amb dues resistències d'1 MΩ a 10 V hauria de donar 5 V. Si el mesurem amb un voltímetre digital de 10 MΩ, aquest queda en paral·lel amb la resistència de baix: $1\parallel10=0{,}909$ MΩ, i el voltímetre llegeix $10\cdot0{,}909/1{,}909=4{,}76$ V, un 4,8 % menys (càlcul propi). Amb resistències de 10 kΩ, l'error baixa per sota de l'1 ‰. D'aquí surt una regla que el tribunal valora: **un voltímetre mesura bé si la seva resistència és molt més gran que la del tros de circuit que mesura**, i un amperímetre, si la seva és molt més petita. Per això el voltímetre va en paral·lel i ha de ser «gran», i l'amperímetre va en sèrie i ha de ser «petit». La mateixa idea explica per què el sensor d'un Arduino amb un divisor de 100 kΩ pot donar lectures estranyes perquè el full de dades del microcontrolador (ATmega328P) recomana que la font del senyal tingui una impedància de 10 kΩ o menys.

## 2.4 La mateixa terna, vuit resultats

![](img/req_barres.png){width=16.5cm}

Amb tres resistències de 2, 4 i 6 Ω es poden obtenir vuit resistències equivalents diferents (fent servir sempre totes tres), des d'1,09 Ω fins a 12 Ω. És una activitat excel·lent per a 3r d'ESO: es dona la terna, cada grup en munta una configuració, prediu la $R_{eq}$ i la comprova amb el multímetre (sense tensió). La gràfica fa visible la regla: una resistència en sèrie amb la resta posa un mínim, i una branca en paral·lel amb la resta posa un màxim. Per això 2 ∥ (4 + 6) = 1,67 Ω queda per sota de 2 Ω, encara que tingui una part en sèrie.

::: {custom-style="Alerta"}
**⚠ No diguis** que «en paral·lel la resistència equivalent és la suma de les inverses». És **la inversa** de la suma de les inverses. Tampoc no diguis que «en sèrie la tensió és la mateixa i el corrent es reparteix»: és al revés. I no confonguis «circuit obert» (interromput, sense continuïtat) amb «circuit tancat» (amb continuïtat); alguns temaris ho barregen.
:::

# ![](img/ic_bateria_D.png){height=0.55cm} 3 · Fonts, bobines i condensadors

::: {custom-style="Clau"}
**★ En una línia:** les **fonts en sèrie** sumen fem (i resistències internes); **en paral·lel** sumen corrent i capacitat (Ah), però només si són iguals. Les **bobines** s'associen com les resistències. Els **condensadors**, **al revés**: en sèrie, $1/C=\sum 1/C_i$; en paral·lel, $C=\sum C_i$.
:::

## 3.1 Associació de generadors

**En sèrie** es connecta el borne negatiu d'un amb el positiu del següent. La fem total és la suma de les fem, $\varepsilon=\sum\varepsilon_i$, i la resistència interna total, la suma de les internes, $r=\sum r_i$. Per tots passa el mateix corrent, i per això han de tenir el **mateix corrent nominal** (o la mateixa capacitat): la cel·la més feble limita el conjunt i, si es descarrega del tot, pot quedar polaritzada al revés. Si una font es connecta invertida, la seva fem es **resta**.

**En paral·lel** s'uneixen tots els borns positius i tots els negatius. La tensió és la d'una sola font, la resistència interna es divideix ($r/n$ si són iguals) i el corrent i la capacitat se sumen. La condició és estricta: **la mateixa fem i la mateixa resistència interna**. Si no, circula un **corrent de circulació** de la més carregada a la menys carregada, encara que no hi hagi cap càrrega connectada. Un exemple numèric ho fa evident: dues bateries de cotxe de 12,6 V i 11,8 V amb 10 mΩ de resistència interna cadascuna fan circular $0{,}8/0{,}02=40$ A entre elles (càlcul propi). Per això no es barregen piles noves i velles, ni de químiques diferents.

![](img/piles.png){width=16.5cm}

Els **paquets de bateries** reals són associacions mixtes, i es descriuen amb la notació *s* i *p*: un paquet **96s46p** té 96 grups en sèrie, i cada grup té 46 cel·les en paral·lel. La sèrie dona la tensió (96 × 3,6 V ≈ 350 V) i el paral·lel, la capacitat (46 × 5 Ah ≈ 233 Ah). És exactament la configuració del Tesla Model 3 Long Range, amb 4.416 cel·les (CleanTechnica, 2018). L'energia, en canvi, depèn només del nombre total de cel·les. Per pujar la tensió fins als 800 V (Porsche Taycan, 2019) cal posar-ne gairebé el doble en sèrie: amb la mateixa potència de càrrega, el corrent es redueix a la meitat, i els cables poden ser més prims. Cada grup en sèrie necessita un sistema de gestió (BMS) que n'equilibri la càrrega.

**El mateix compromís, a escala de xarxa i d'indústria.** En una planta fotovoltaica, els mòduls es connecten en sèrie formant cadenes fins a la tensió màxima del sistema. Amb 1.000 V de límit hi caben 22 mòduls d'uns 45 V en circuit obert; si el límit puja a 1.500 V, n'hi caben 33, i això estalvia cablejat, caixes de connexió i inversors (IHS Markit, 2021). Per això **1.500 V en CC és avui l'estàndard de les plantes a escala de xarxa** (Politecnico di Torino, article tècnic al repositori IRIS). Als vehicles passa el mateix: a la Xina hi havia 13 models de turisme amb arquitectura de 800 V el 2022, 47 el 2024 i més de 70 a mitjan 2025 (ResearchInChina, 2025). L'argument sempre és el de $P=VI$: amb el doble de tensió, la mateixa potència demana la meitat de corrent, i les pèrdues $I^2R$ dels cables es divideixen per quatre. El preu és més aïllament, components de més tensió i un risc elèctric més gran per als tècnics, que és un bon matís per a la pregunta «llavors, per què no es fa tot a tensió molt alta?».

## 3.2 Bobines i condensadors

Les **bobines** s'associen com les resistències: en sèrie, $L=\sum L_i$; en paral·lel, $1/L=\sum 1/L_i$. Es dedueix igual, perquè $v=L\,di/dt$ és una relació proporcional com la d'Ohm. Hi ha un matís que els temaris ometen: si les bobines estan acoblades magnèticament, cal afegir la inductància mútua, $L=L_1+L_2\pm2M$.

Els **condensadors** fan el contrari. En **paral·lel** tenen la mateixa tensió i les càrregues se sumen, $Q=\sum Q_i$, de manera que $C=\sum C_i$: és com fer més gran la superfície de les plaques. En **sèrie** tots tenen **la mateixa càrrega** (la que entra per una placa és la que surt per l'altra del condensador veí) i les tensions se sumen, de manera que $1/C=\sum 1/C_i$: és com allunyar les plaques. Una conseqüència important és que, en sèrie, la tensió es reparteix **al revés** de la capacitat ($V_i=Q/C_i$): el condensador **més petit** suporta més tensió. Per això, quan es posen supercondensadors en sèrie per arribar a una tensió més alta, cal un circuit d'equilibrat.

![](img/dualitat.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Regla de la dualitat:** «la C va al revés». R i L: sèrie suma, paral·lel inverses. C: paral·lel suma, sèrie inverses. Si dubtes, pensa en l'element en CA: $X_L=\omega L$ creix amb $L$ (com R), però $X_C=1/(\omega C)$ decreix amb $C$. Les reactàncies sempre s'associen com les resistències.
:::

# ![](img/ic_xarxa_D.png){height=0.55cm} 4 · Circuits mixtos i no reduïbles ★

::: {custom-style="Clau"}
**★ En una línia:** un circuit mixt es redueix **de dins a fora**, començant per la part més allunyada de la font, fins a una sola $R_{eq}$; després es **desfà el camí** per trobar cada corrent i cada tensió. Si hi ha un **pont**, no es pot reduir: cal la transformació **estrella-triangle** (Kennelly) o un mètode general.
:::

## 4.1 Circuits reduïbles: el mètode

![](img/reduccio.png){width=16.5cm}

El procediment té dues fases. A l'**anada**, es busquen grups que siguin clarament en sèrie o en paral·lel, se substitueixen per la seva equivalent i es redibuixa el circuit, fins que només queda una resistència connectada a la font: aleshores $I=V/R_{eq}$. A la **tornada**, es recorre el camí a l'inrevés: el corrent total dona la tensió de la resistència en sèrie amb la font; la tensió restant és la del paral·lel; i amb Ohm es troba el corrent de cada branca. Al final es comprova que la suma de potències és igual a la potència de la font. L'exemple de l'apartat 7 segueix exactament aquests passos.

Tres consells que eviten la majoria d'errors. **Etiquetar els nusos** amb lletres abans de començar: tots els punts units per un fil sense elements són el mateix nus, i això permet redibuixar el circuit amb seguretat. **Un fil sense resistència en paral·lel** amb un element el curtcircuita: aquell element no porta corrent i es pot treure. I **una branca oberta** (amb un interruptor obert o un fil tallat) no porta corrent, i les seves resistències no tenen caiguda de tensió.

## 4.2 Circuits no reduïbles: estrella-triangle

![](img/ydelta.png){width=16.5cm}

Hi ha circuits en què cap parella d'elements és en sèrie ni en paral·lel. El cas típic és el **pont**: cinc resistències en forma de rombe amb una diagonal. Per resoldre'l sense un mètode general es fa servir la **transformació estrella-triangle**, publicada per A. E. Kennelly el 1899: tres resistències en triangle (Δ) entre tres nusos són equivalents a tres en estrella (Y) amb un nus central, si la resistència vista entre cada parella de borns és la mateixa. D'aquesta condició surten les fórmules de la imatge. Per al pas **Δ → Y**: cada resistència de l'estrella és el producte de les dues del triangle que toquen el seu vèrtex, dividit per la suma de les tres. Per al pas **Y → Δ**: cada resistència del triangle és la suma dels productes de dues en dues, dividida per la de l'estrella que queda al davant. Si les tres són iguals, $R_Y=R_\Delta/3$. Aquest factor 3 és el mateix que apareix en la connexió de motors i càrregues trifàsiques (temes 49 i 56).

## 4.3 El pont de Wheatstone

El pont de Wheatstone (descrit per Christie el 1833 i popularitzat per Wheatstone el 1843) està **en equilibri** quan per la diagonal no passa corrent. Això passa si els dos divisors de tensió donen la mateixa tensió, és a dir, si $R_1R_4=R_2R_3$. Aleshores la diagonal es pot treure i el circuit sí que és reduïble. Té dues aplicacions principals: **mesurar una resistència desconeguda** comparant-la amb tres de conegudes (el mètode de zero, molt precís perquè no depèn de l'exactitud de l'instrument) i **llegir sensors resistius**, com les galgues extensomètriques de les bàscules o les PT100, en què la petita variació de la resistència desequilibra el pont (temes 42 i 66).

::: {custom-style="Memoria"}
**◆ Truc de la simetria:** si un circuit és simètric respecte d'un eix, els punts simètrics estan al mateix potencial, i la resistència que els uneix no porta corrent. És el mateix que el pont equilibrat, i resol molts exercicis «trampa» de cubs i xarxes de resistències.
:::

## 4.4 El pont desequilibrat i les galgues: un cas real

Quan el pont **no** està equilibrat, la pregunta típica és quin corrent passa per la diagonal. Hi ha tres camins: la transformació Y-Δ, el mètode de malles (tres equacions) o, el més elegant, **Thévenin des de la diagonal**. Prenem 10 V, $R_1=R_3=100\ \Omega$ al costat esquerre, $R_2=100\ \Omega$ i $R_4=110\ \Omega$ al dret, i un galvanòmetre de 50 Ω a la diagonal. Traient el galvanòmetre, cada costat és un divisor: el punt esquerre queda a 5 V i el dret a $10\cdot110/210=5{,}238$ V, de manera que $V_{Th}=0{,}238$ V. Amb la font en curtcircuit, les dues parelles queden en paral·lel i en sèrie entre elles: $R_{Th}=100\parallel100+100\parallel110=50+52{,}4=102{,}4\ \Omega$. Aleshores $I_g=0{,}238/(102{,}4+50)=1{,}56$ mA (càlcul propi). Amb Y-Δ surt el mateix, però amb el triple de càlcul: és un bon argument per defensar Thévenin davant el tribunal.

![](img/pont_galga.png){width=16.5cm}

**On es fa servir de debò: la bàscula.** Una cèl·lula de càrrega és una peça metàl·lica amb quatre **galgues extensomètriques** enganxades i connectades en pont sencer. Quan la peça es deforma, dues galgues s'allarguen (la seva resistència puja) i dues s'escurcen (baixa). La variació és minúscula: amb un factor de galga de 2 i una deformació de $10^{-3}$, la resistència canvia un 0,2 %. Els fabricants donen la sensibilitat en **mV/V**: una cèl·lula típica de 350 Ω per branca dona 2 mV per cada volt d'alimentació a plena càrrega, és a dir, **20 mV si s'alimenta a 10 V** (Beckhoff, documentació tècnica; Rice Lake, 2024). Amb una sola galga activa (quart de pont) el senyal seria quatre vegades més petit. Per això calen amplificadors específics: a l'aula, el mòdul HX711 amb Arduino llegeix aquests mil·livolts amb un convertidor de 24 bits (tema 66). El pont té, a més, una virtut que el tribunal pot preguntar: **compensa la temperatura**. Si totes quatre galgues s'escalfen igual, totes canvien igual i el pont continua equilibrat; només el desequilibri provocat per la força apareix a la sortida.

# ![](img/ic_engranatge_D.png){height=0.55cm} 5 · Mètodes generals i teoremes ★

::: {custom-style="Clau"}
**★ En una línia:** quan no es pot reduir, s'apliquen les lleis de Kirchhoff de manera **sistemàtica**: **corrents de malla** (una incògnita per malla) o **tensions de nus** (una incògnita per nus menys un). Els **teoremes** estalvien feina: **superposició** (una font cada vegada) i **Thévenin/Norton** (qualsevol xarxa lineal vista des de dos borns = font + resistència).
:::

![](img/metodes.png){width=16.5cm}

## 5.1 Quantes equacions calen

Un circuit amb $b$ branques té $b$ corrents desconeguts. La primera llei de Kirchhoff dona $n-1$ equacions independents ($n$ = nombre de nusos) i la segona, $b-n+1$, que és exactament el nombre de malles d'un circuit pla. El mètode «directe» de Kirchhoff (el que expliquen els temaris: triar un corrent per branca, aplicar la primera llei a $n-1$ nusos i la segona a totes les malles) és correcte, però dona sistemes grans. Els dos mètodes sistemàtics redueixen el nombre d'incògnites.

## 5.2 Mètode dels corrents de malla

S'assigna a cada malla un **corrent de malla** fictici, tots en el mateix sentit (horari, per conveni), i s'aplica la segona llei a cada malla. El corrent real d'una branca compartida és la diferència dels dos corrents de malla. El sistema té una estructura que es pot escriure directament, sense deduir-lo:

$$[R]\,[I]=[E]\;\;;\;\;R_{kk}=\text{suma de les R de la malla }k\;\;;\;\;R_{kj}=-\text{(R comuna)}$$

La matriu és **simètrica**, amb les sumes a la diagonal i les resistències compartides, amb signe menys, fora de la diagonal. El terme independent de cada malla és la suma de les fem que hi ha, positives si afavoreixen el sentit triat. Amb dues o tres malles es resol per **Cramer**; és un exemple magnífic per lligar Tecnologia i Enginyeria amb Matemàtiques II (matrius i determinants).

## 5.3 Mètode de les tensions de nus

Es tria un **nus de referència** (massa, 0 V) i les incògnites són les tensions dels altres nusos. S'aplica la primera llei a cada nus, expressant cada corrent com a $(V_a-V_b)/R$. El sistema és $[G][V]=[I]$, també simètric, amb conductàncies. Convé quan hi ha **menys nusos que malles** i quan hi ha fonts de corrent. Una variant seva (l'anàlisi nodal modificada) és la que fan servir internament SPICE i la majoria de simuladors de circuits. Un cas particular útil és el **teorema de Millman**: si diverses branques (font en sèrie amb resistència) van a parar als mateixos dos nusos, la tensió entre ells és $V=\sum(\varepsilon_i/R_i)\big/\sum(1/R_i)$.

## 5.4 Superposició, Thévenin i Norton

En un circuit **lineal**, la resposta a diverses fonts és la suma de les respostes a cada font actuant sola (**superposició**). Per anul·lar una font, les de tensió es substitueixen per un **curtcircuit** i les de corrent, per un **circuit obert**. Serveix per a corrents i tensions, però **no per a potències**, perquè la potència és quadràtica. També explica com conviuen en un mateix circuit un senyal i una polarització, o diverses freqüències.

![](img/thevenin.png){width=16.5cm}

El **teorema de Thévenin** (1883) diu que qualsevol xarxa lineal, vista des de dos borns A i B, equival a una font $V_{Th}$ en sèrie amb una resistència $R_{Th}$. $V_{Th}$ és la tensió **en buit** entre A i B, i $R_{Th}$ és la resistència que es veu entre A i B **amb les fonts anul·lades**. El de **Norton** (1926) és el dual: una font de corrent $I_N=V_{Th}/R_{Th}$ (el corrent de curtcircuit) en paral·lel amb la mateixa resistència. Passar d'un a l'altre és la **transformació de fonts**, que també permet simplificar circuits pas a pas. Thévenin és l'eina ideal quan només interessa **una branca** que canvia (una càrrega variable): es calcula l'equivalent una sola vegada i després $I_L=V_{Th}/(R_{Th}+R_L)$ per a cada càrrega. D'aquí surt el **teorema de la màxima transferència de potència**: la càrrega rep la potència màxima quan $R_L=R_{Th}$, i aleshores el rendiment és només del 50 %. Per això s'aplica en electrònica de senyal (adaptació d'impedàncies: antenes, altaveus) i no en sistemes de potència, on interessa el rendiment.

::: {custom-style="Alerta"}
**⚠ No diguis** que la superposició serveix «per a qualsevol circuit»: només val per a circuits **lineals** (no amb díodes, LED ni transistors en commutació) i no serveix per sumar **potències**. Tampoc no diguis que el corrent negatiu que surt d'un sistema és un error: només vol dir que el sentit real és el contrari del que s'havia suposat.
:::

## 5.5 Segon exemple (batxillerat): dues fonts, tres mètodes

::: {custom-style="Exemple"}
**▶ Enunciat.** Una font $E_1=12$ V amb $R_1=2\ \Omega$ i una font $E_2=6$ V amb $R_3=3\ \Omega$ alimenten una resistència central $R_2=6\ \Omega$ connectada entre el nus A i massa (totes dues fonts amb el borne positiu cap a A). Calcula els corrents per malles, comprova-ho per nusos (Millman) i per superposició, i fes el balanç de potències. Què li passa a $E_2$?
:::

![](img/malles_cramer.png){width=16.5cm}

**Malles (sentit horari).** La malla *a* conté $E_1$, $R_1$ i $R_2$; la malla *b*, $R_2$, $R_3$ i $E_2$, que en el sentit horari es travessa de + a −, i per això porta signe menys. Escrivint la matriu directament: $8I_a-6I_b=12$ i $-6I_a+9I_b=-6$. El determinant val $72-36=36$, i per Cramer $I_a=(12\cdot9-6\cdot6)/36=2$ A i $I_b=(8\cdot(-6)+6\cdot12)/36=0{,}67$ A. Per $R_2$ hi passa $I_a-I_b=1{,}33$ A.

**Nusos (Millman).** Només hi ha un nus desconegut, A: $V_A=(12/2+6/3)/(1/2+1/6+1/3)=8/1=8$ V. Aleshores $I_1=(12-8)/2=2$ A, $I_2=8/6=1{,}33$ A i $I_3=(6-8)/3=-0{,}67$ A. El signe menys vol dir que el corrent **entra** per la borna positiva de $E_2$. Amb una equació n'hi ha prou: és l'argument per triar nusos quan hi ha menys nusos que malles.

**Superposició.** Amb $E_1$ sola, $R_2\parallel R_3=2\ \Omega$ i $V_A=12\cdot2/4=6$ V. Amb $E_2$ sola, $R_1\parallel R_2=1{,}5\ \Omega$ i $V_A=6\cdot1{,}5/4{,}5=2$ V. La suma dona 8 V ✓.

**Potències.** $E_1$ lliura $12\cdot2=24$ W. Les resistències dissipen $8+10{,}7+1{,}3=20$ W, i $E_2$ **absorbeix** $6\cdot0{,}67=4$ W: es comporta com una càrrega. És exactament el que passa quan un alternador o un panell solar carrega una bateria, i respon una pregunta que el tribunal fa sovint: *una font sempre dona potència?* No: depèn del sentit del corrent respecte de la seva fem.

::: {custom-style="Clau"}
**★ Conclusió:** tres mètodes, un sol resultat. Les **malles** donen un sistema simètric que es resol per Cramer (lligam directe amb Matemàtiques II), els **nusos** guanyen quan hi ha pocs nusos, i la **superposició** explica què aporta cada font. El **balanç de potències** és la comprovació que no falla.
:::

## 5.6 Preguntes probables del tribunal, respostes

**Per què la matriu de malles és simètrica?** Perquè la resistència compartida per dues malles hi apareix dues vegades: a l'equació de la malla *k* com a $R_{kj}$ i a la de la malla *j* com a $R_{jk}$, i és el mateix element. Això només falla si hi ha fonts dependents (transistors modelitzats), que trenquen la simetria.

**Malles o nusos?** Es compten les incògnites: malles = $b-n+1$; nusos = $n-1$. Es tria el que en dona menys. Les fonts de corrent afavoreixen els nusos, i les de tensió, les malles. Els simuladors fan servir nusos perquè s'automatitzen millor.

**Thévenin val per a qualsevol circuit?** Només per a xarxes **lineals** vistes des de dos borns. Si hi ha un LED o un díode, s'aplica a la part lineal i el component no lineal es resol a part (recta de càrrega, tema 57).

![](img/max_potencia.png){width=16.5cm}

**Per què no adaptem sempre la càrrega per treure'n la potència màxima?** Perquè amb $R_L=R_{Th}$ el rendiment és del 50 %: la meitat de l'energia es perd a dins la font. És el que interessa en una antena o un altaveu, on el senyal és feble i l'energia, barata. En una central o en una bateria passa el contrari: es busca $R_L\gg R_{Th}$, per això les fonts de potència tenen una resistència interna tan petita com sigui possible. La gràfica ho fa veure amb les dades de l'exemple 7: el màxim de potència (16,2 W) cau just on el rendiment encara és baix.

**Què passa si el resultat d'un corrent surt negatiu?** Res de greu: el sentit real és el contrari del suposat. L'error seria canviar-lo de signe a mitja resolució.

# ![](img/ic_ona_D.png){height=0.55cm} 6 · Circuits en corrent altern

::: {custom-style="Clau"}
**★ En una línia:** en CA sinusoïdal tot el que s'ha dit val igual si es treballa amb **fasors** i **impedàncies complexes**: en sèrie, $\mathbf Z=\sum\mathbf Z_i$; en paral·lel, $\mathbf Y=\sum\mathbf Y_i$ (amb $\mathbf Y=1/\mathbf Z$). Se sumen **complexos, no mòduls**. Quan les reactàncies es compensen hi ha **ressonància**: en sèrie, Z mínima; en paral·lel, Z màxima.
:::

## 6.1 Associació d'impedàncies

Cada element té una impedància complexa: $R$, $jX_L=j\omega L$ o $-jX_C=-j/(\omega C)$ (tema 54). En **sèrie**, el corrent és comú i les tensions se sumen com a fasors, de manera que $\mathbf Z=\mathbf Z_1+\mathbf Z_2+\dots$: se sumen per separat les parts reals (resistències) i les imaginàries (reactàncies, amb el seu signe). En **paral·lel**, la tensió és comuna i els corrents se sumen com a fasors; és molt més còmode treballar amb **admitàncies**, $\mathbf Y=G+jB$ (en siemens), perquè aleshores $\mathbf Y=\mathbf Y_1+\mathbf Y_2+\dots$. Els circuits mixtos es redueixen igual que en continu, i també s'hi apliquen malles, nusos, Thévenin i la transformació estrella-triangle; només canvia que els números són complexos.

Un exemple curt mostra la diferència. Una resistència de 30 Ω en paral·lel amb una bobina de $X_L=40\ \Omega$, a 230 V: $I_R=7{,}67$ A i $I_L=5{,}75$ A (desfasat 90°). El corrent total **no** és 13,42 A, sinó $\sqrt{7{,}67^2+5{,}75^2}=9{,}58$ A, i la impedància del conjunt és $Z=230/9{,}58=24\ \Omega$ (càlcul propi). La suma aritmètica dels mòduls és l'error més freqüent dels alumnes de 2n de batxillerat.

## 6.2 Ressonància en sèrie i en paral·lel

![](img/ca_ressonancia.png){width=16.5cm}

En un **RLC sèrie**, la reactància total $X_L-X_C$ s'anul·la a $f_0=1/(2\pi\sqrt{LC})$. La impedància és mínima (només $R$) i el corrent, màxim i en fase amb la tensió. Les tensions de la bobina i del condensador poden ser **moltes vegades** la tensió aplicada (factor de qualitat $Q=X_L/R$): és la **ressonància de tensions**. En un **LC paral·lel** ideal passa el contrari: les susceptàncies es compensen, l'admitància és mínima i la impedància, màxima. El corrent de línia és mínim, però entre la bobina i el condensador circula un corrent intern que pot ser molt més gran: és la **ressonància de corrents**, el principi del circuit tanc d'un oscil·lador i dels filtres de rebuig. La compensació del factor de potència amb condensadors en paral·lel amb un motor és, de fet, acostar-se a aquesta ressonància a 50 Hz (tema 56), i per això cal vigilar que no coincideixi amb un harmònic.

::: {custom-style="Alerta"}
**⚠ No diguis** que «el mòdul de la impedància és $(X_L+X_C)/R$» (error d'un temari): el mòdul és $\sqrt{R^2+(X_L-X_C)^2}$ i l'argument és $\arctan[(X_L-X_C)/R]$. Tampoc no diguis que les bobines i els condensadors «dissipen energia»: la **guarden** i la tornen, i només dissipa la part resistiva.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una font de 24 V (ideal) alimenta $R_1=4\ \Omega$ en sèrie amb un paral·lel format per $R_2=12\ \Omega$ i una branca amb $R_3=2\ \Omega$ i $R_4=4\ \Omega$ en sèrie. Calcula la resistència equivalent, tots els corrents, totes les tensions i les potències. Comprova el corrent de $R_4$ amb Thévenin. Quina resistència hauria de tenir $R_4$ per rebre la potència màxima?
:::

**Anada (reducció):** $R_{34}=2+4=6\ \Omega$ $\;\;;\;\;$ $R_2\parallel R_{34}=\dfrac{12\cdot6}{12+6}=4\ \Omega$ $\;\;;\;\;$ $R_{eq}=4+4=8\ \Omega$ $\;\;;\;\;$ $I=\dfrac{24}{8}=3$ A.

**Tornada:** $V_1=4\cdot3=12$ V, i al paral·lel li queden $24-12=12$ V. $I_2=12/12=1$ A i $I_{34}=12/6=2$ A (suma: 3 A ✓). $V_3=2\cdot2=4$ V i $V_4=4\cdot2=8$ V (suma: 12 V ✓).

**Potències:** $P_1=36$ W, $P_2=12$ W, $P_3=8$ W, $P_4=16$ W; en total, 72 W, igual que la font: $24\cdot3=72$ W ✓.

![](img/exemple.png){width=16.5cm}

**Thévenin des de $R_4$.** Es treu $R_4$: per $R_3$ ja no passa corrent i la tensió en buit és la del divisor $R_1$-$R_2$: $V_{Th}=24\cdot12/16=18$ V. Amb la font en curtcircuit, $R_{Th}=R_3+R_1\parallel R_2=2+3=5\ \Omega$. Aleshores $I_4=18/(5+4)=2$ A ✓. La potència màxima a $R_4$ s'obtindria amb $R_4=5\ \Omega$: $P_{màx}=V_{Th}^2/(4R_{Th})=16{,}2$ W.

::: {custom-style="Clau"}
**★ Conclusió:** el càlcul es fa en dos sentits (reduir i desfer) i es valida amb **dues comprovacions independents**: Kirchhoff a cada nus i a cada malla, i el **balanç de potències**. Thévenin dona el mateix resultat per un altre camí i, a més, respon preguntes que la reducció no respon (què passa si canvio la càrrega).
:::

**Variant per a l'ESO: les dues bombetes.** Dues bombetes iguals de 6 V i 3 W ($R\approx12\ \Omega$ en calent) amb una pila de 6 V. **En sèrie**: $R_{eq}=24\ \Omega$, $I=0{,}25$ A i cada bombeta rep 3 V i 0,75 W, la **quarta part** de la potència nominal: fan poca llum. **En paral·lel**: cada una rep 6 V i 0,5 A, i fa 3 W: brillen al màxim, però la pila dona 1 A, **quatre vegades** més que en sèrie, i es gasta quatre vegades més de pressa. Si se'n treu una, en sèrie s'apaga l'altra i en paral·lel l'altra continua igual. És la millor activitat de predicció-observació del tema (amb un matís per als més grans: la resistència del filament baixa quan està més fred, i en sèrie la llum és una mica més que la quarta part).

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El tema avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Paquet de bateries d'un VE | **96s46p**: 4.416 cel·les; 96 en sèrie (≈ 350 V nominals) i 46 en paral·lel (≈ 233 Ah) | CleanTechnica, desmuntatge del Tesla Model 3 LR (2018) |
| Arquitectura de 800 V | Porsche Taycan, primer cotxe de sèrie a 800 V (610-835 V); la majoria de VE treballen a 400 V | Porsche Newsroom (2019, 2021) |
| Valors normalitzats | Sèries E3 a E192: **E12** = 12 valors per dècada (±10 %), **E24** = 24 (±5 %); codi de colors a la IEC 60062 | IEC 60063:2015 (3a ed.) |
| Aïllament de la instal·lació | Circuits fins a 500 V: **≥ 0,5 MΩ** (assaig a 500 V en CC) | REBT, ITC-BT-19 (RD 842/2002) |
| Instruments | Voltímetre digital ≈ **10 MΩ** d'impedància d'entrada: error de càrrega negligible en circuits de baixa impedància | Fulls tècnics de fabricants (valor típic) |
| Plantes fotovoltaiques | Tensió de sistema de **1.500 V CC** com a estàndard a escala de xarxa: 33 mòduls per cadena en lloc de 22 a 1.000 V | IHS Markit (2021); Politecnico di Torino (repositori IRIS) |
| Arquitectura de 800 V a la Xina | **13** models de turisme el 2022, **47** el 2024 i **més de 70** a mitjan 2025 | ResearchInChina (2025) |
| Cèl·lules de càrrega | Sensibilitat típica **2 mV/V** amb galgues de 350 Ω en pont sencer: 20 mV a plena càrrega amb 10 V | Rice Lake, fulls tècnics (2024); Beckhoff, documentació tècnica |

![](img/escala_resistencies.png){width=16.5cm}

**Sèrie o paral·lel: un debat de disseny actual.** Les tires de LED de 12 V són associacions mixtes: trams de tres LED en sèrie amb una resistència, i tots els trams en paral·lel. Les plaques solars es connecten en **cadenes** (*strings*) en sèrie per arribar a la tensió de l'inversor, i les cadenes es posen en paral·lel. En tots dos casos, la sèrie redueix el corrent (cables més prims i menys pèrdues $I^2R$), però fa que un element ombrejat o avariat limiti tota la cadena; el paral·lel dona robustesa, però demana més corrent. Per això les plaques porten **díodes de bypass** i hi ha **microinversors** i **optimitzadors**. És un bon debat per a batxillerat: no hi ha una connexió «millor», sinó un compromís entre tensió, corrent, pèrdues i fiabilitat.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 a l'ESO; Decret 171/2022 a batxillerat, **CE4, crit. 4.3**) → la SA «La tira de LED que no s'apaga» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: solucions tecnològiques amb fonaments d'electricitat i electrònica (crit. 3.1) | Magnituds bàsiques, llei d'Ohm, **circuits sèrie, paral·lel i mixtos**, muntatge i simulació |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en el càlcul i en els projectes | Electricitat i electrònica analògica, instal·lacions de l'habitatge |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, **criteri 4.3**: «experimentar, mesurar, interpretar i resoldre problemes associats a sistemes de circuits electrònics i d'instal·lacions elèctriques, tot aplicant els fonaments dels circuits de corrent continu» | Bloc *Sistemes elèctrics i electrònics*: circuits de CC, càlcul, Kirchhoff, simbologia normalitzada, experimentació física o simulada |
| **Tecnologia i Enginyeria II, 2n de batx.** | La mateixa CE4, amb criteris de 2n (comprova'n el número) | Bloc *Sistemes elèctrics i electrònics*: **circuits de corrent altern** (associació d'impedàncies, potències) |

**Interdisciplinarietat:** Matemàtiques (proporcionalitat inversa i fraccions a l'ESO; **sistemes d'equacions, matrius i Cramer** a batxillerat, amb el mètode de malles com a context real; nombres complexos per a la CA) i Física i Química (Kirchhoff i energia). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «La tira de LED que no s'apaga» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 7 sessions):** un comerç de Caldes de Montbui vol il·luminar l'aparador per Nadal amb una tira de LED feta per l'alumnat i alimentada a 12 V. Té dues condicions: si un LED falla, no es pot apagar tota la tira, i no es pot cremar cap LED. Cada grup ha de dissenyar un tram, calcular-ne la resistència i el consum, i justificar la connexió triada.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Una garlanda antiga en sèrie s'apaga sencera quan es fon una bombeta. Per què? Predicció escrita: dues bombetes en sèrie fan més o menys llum que una? | Concepcions prèvies |
| 2 Investigació | Muntar dues bombetes en sèrie i en paral·lel, mesurar tensions i corrents, i treure una bombeta en cada cas. Trobar les dues regles | CE3, crit. 3.1. Kirchhoff |
| 3 Disseny | Tram de 3 LED blancs (≈ 3 V, 20 mA) en sèrie a 12 V: $R=(12-9)/0{,}02=150\ \Omega$ (valor E12), 0,06 W. Trams en paral·lel. Simulació a Tinkercad Circuits | Ohm, Kirchhoff, circuit mixt |
| 4 Construcció | Muntatge a la placa i a l'aparador. Mesurar el corrent de cada tram i comprovar que la suma és el total; treure un LED d'un tram | Primera llei de Kirchhoff |
| 5 Comunicació | Fitxa tècnica (esquema normalitzat, càlculs, consum: 30 trams × 20 mA = 0,6 A i 7,2 W) i presentació al comerç | Comunicació |

**Avaluació:** rúbrica de la CE3 (muntatge, mesura, càlcul i justificació), diari de laboratori amb les prediccions i les mesures, i coavaluació de la fitxa tècnica. La prova de veritat és la tira: si cap LED no es crema i, en treure'n un, només s'apaga el seu tram, el disseny és correcte. **DUA:** guia de muntatge amb fotos i esquemes amb codi de colors, calculadora de resistències en full de càlcul com a bastida, rols rotatius i producte final escrit, oral o en vídeo. Per a l'alumnat d'alt rendiment: resoldre la tira amb el mètode de malles o calcular què passa si un tram té un LED en curtcircuit (els altres dos reben més corrent). **Context local:** el comerç de proximitat de Caldes i la il·luminació de Nadal donen sentit al repte i permeten parlar del consum energètic.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** sempre **molt baixa tensió** (piles i fonts de ≤ 12 V); mai la xarxa de 230 V. Les fonts de laboratori, amb **limitació de corrent**. No es curtcircuiten piles ni bateries de liti, i no es connecten en paral·lel piles diferents (corrents de circulació, escalfament). En un circuit mixt, un error de muntatge pot curtcircuitar una branca: es comprova l'esquema abans de connectar. Amb el multímetre, l'amperímetre **mai en paral·lel** amb una font, i les resistències es mesuren **sense tensió**. **Marc:** Llei 31/1995, RD 614/2001 (risc elèctric), REBT i normes d'aula-taller (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Tot el càlcul de circuits es redueix a dues idees: **Kirchhoff** (la càrrega i l'energia es conserven) i la **relació tensió-corrent** de cada element. La **sèrie** comparteix el corrent i reparteix la tensió; el **paral·lel** comparteix la tensió i reparteix el corrent. Els circuits **mixtos** es redueixen de dins a fora, i els que no es poden reduir es resolen amb **estrella-triangle**, **malles** o **nusos**. **Thévenin** converteix qualsevol xarxa en una font i una resistència. En **corrent altern**, tot igual amb impedàncies complexes. I tot resultat es valida amb el **balanç de potències**.
:::

A l'aula, el tema és l'oportunitat de passar de memoritzar fórmules a **predir i comprovar**: què passarà si afegeixo una bombeta, per què la tira no s'apaga, per què la pila dura menys. Connecta amb els temes 54 (lleis), 53 (instal·lació d'habitatge), 56 (potència en CA), 42 (mesura), 49 (motors i Y-Δ), 57-60 (electrònica) i 66 (sensors en pont).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i normativa (consultades el novembre del 2026):** IEC 60063:2015, *Preferred number series for resistors and capacitors* (3a ed.) · IEC 60062, codis de marcatge de resistències i condensadors · RD 842/2002 (REBT), ITC-BT-19 · CleanTechnica, *Tesla Model 3 & Chevy Bolt battery packs examined* (2018) · Porsche Newsroom, *The battery: sophisticated thermal management, 800-volt system voltage* (2019; actualitzat 2021) · IHS Markit, *Higher Voltage Standards Help Reduce LCOE for PV Systems* (2021) · Politecnico di Torino, article sobre sistemes FV per sobre de 1.500 V CC (postprint al repositori IRIS) · ResearchInChina, *New Energy Vehicle 800-1000V High-Voltage Architecture Report* (2025) · Rice Lake Weighing Systems, fulls tècnics de cèl·lules de càrrega (2024) · Beckhoff, manual d'entrades analògiques per a galgues extensomètriques · Llei 31/1995 i RD 614/2001 · Decret 175/2022 i Decret 171/2022.

**Llibres:** Fraile Mora, *Circuitos eléctricos* (Pearson) · Edminister i Nahvi, *Circuitos eléctricos* (Schaum, McGraw-Hill) · Hayt, Kemmerly i Durbin, *Análisis de circuitos en ingeniería* (McGraw-Hill) · Alexander i Sadiku, *Fundamentos de circuitos eléctricos* (McGraw-Hill) · llibres de text de Tecnologia i Digitalització i de Tecnologia i Enginyeria I i II · TERMCAT, *Diccionari d'electrotècnia*. Història: A. E. Kennelly, «Equivalence of triangles and three-pointed stars in conducting networks», *Electrical World and Engineer* (1899).

**Recursos per a l'aula:** Tinkercad Circuits · simulador de circuits de Falstad · PhET Colorado, *Circuit Construction Kit: DC* i *AC* · LTspice (batxillerat).

**Material base:** Oposinet T3/Tema 55B (estructura neta, CC i CA), contrastat amb T1/Tema 55 (deduccions de L i C, Y-Δ i malles) i T5/Tema 55 (règims i circuits RLC), i consultats T2 i T3/55A.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «La inductància i la capacitat són components passius que **dissipen** energia» (T1) | L i C **guarden** energia (camp magnètic i elèctric) i la tornen; només R dissipa |
| Transformació estrella-triangle atribuïda al «teorema de Rosen» (T3B) | La Y-Δ és de **Kennelly (1899)**; Rosen (1924) la va generalitzar a estrella-malla |
| Mòdul de la impedància RLC «$X_L+X_C$ entre $R$» (T5) | $Z=\sqrt{R^2+(X_L-X_C)^2}$; $\varphi=\arctan[(X_L-X_C)/R]$ |
| «Si l'excitació varia amb el temps, la resposta varia de la mateixa forma» (T5) | Només en règim **sinusoïdal permanent** d'un circuit lineal; una ona quadrada en un RC no dona una ona quadrada |
| Generadors en paral·lel: «tots subministren la mateixa intensitat» (T3B) | Només si són **idèntics**; si no, el corrent es reparteix segons fem i $r$, i hi pot haver corrent de circulació |
| Fasor de $v(t)=\cos(100t+30°)$ amb mòdul $10/\sqrt2$ (T3B) | Incoherent: si l'amplitud és 1, el fasor és $(1/\sqrt2)\angle30°$ |
| Bobines en sèrie: $L=\sum L_i$ sense cap matís (T1, T3, T5) | Només si no estan acoblades: $L=L_1+L_2\pm2M$ |
| «En CA, les fonts proporcionen corrents i intensitats variables» (T3B) | **Tensions** i corrents variables |
| «Capacitància» i «inductància» per a $X_C$ i $X_L$ (diversos) | **Reactància** capacitiva i inductiva (Ω) |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **54 i 57** | Dues fonts, malles, Millman i superposició; font que absorbeix potència (5.5) · preguntes resoltes (5.6) |
| **54 Lleis dels circuits** | Vocabulari de nus, branca i malla (1) · Thévenin i superposició (5.4) · l'exemple de les bombetes (7) |
| **56 Potència en CA** | Associació d'impedàncies i admitàncies (6.1) · ressonància paral·lel i compensació (6.2) · Y-Δ amb el factor 3 (4.2) |
| **53 Instal·lacions d'habitatge** | Receptors en paral·lel i proteccions en sèrie (2.2) · aïllament mínim (8) |
| **42 Mesura** | *Shunt* i divisor de corrent (2.3) · pont de Wheatstone (4.3) · error de càrrega del voltímetre (8) |
| **48-49 Màquines** | Connexió estrella-triangle (4.2) |
| **1-3 Energia** | Paquets de bateries s/p i cadenes fotovoltaiques (3.1, 8) |
| **57-60 i 66 Electrònica i sensors** | Divisor de tensió amb LDR i NTC (2.3) · pont amb galgues (4.3) · LED en sèrie amb resistència (9.2) |
| **Comú del bloc I** | Encaix al currículum (9.1) · bibliografia (11) · infografies de sèrie-paral·lel, reducció i mètodes |
