# Tema 44 · Dossier de consulta

*Estructures resistents als esforços · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 20 minuts durant la preparació. Si vas just de temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Les bases (suports, diagrames, flexió i vinclament) són al tema 43: aquí no es repeteixen.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «T-T-G-M-B».** **T**ipus d'estructures → **T**riangle (gelosies i $b=2n-3$) → **G**rau d'hiperestatisme → **M**ètodes (nusos, Ritter, Cremona) → **B**igues i pòrtics. Imagina la teulada d'un magatzem: la forma (tipus), les encavallades triangulades (triangle), quants suports té (GH), quant estira cada barra (mètodes) i les bigues i els pilars que la sostenen (pòrtic).
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una estructura és el camí que segueixen les càrregues fins al terra, i el millor camí és el que fa treballar cada peça a tracció o a compressió pura.* Per això el triangle domina l'enginyeria: és l'única figura de barres articulades que no es deforma, i en una gelosia cada barra només estira o empeny.
:::

Una **estructura** és un conjunt d'elements units entre si que **suporta càrregues i les transmet als suports** mantenint la forma. No cal que sigui de barres rectes: una presa, un arc, un cable o una closca també ho són. Ha de complir tres condicions, les mateixes del tema 43: ser **resistent** (no trencar-se), **rígida** (no deformar-se massa) i **estable** (no bolcar ni vinclar). A més, s'hi demana que sigui **lleugera**, **econòmica** i fàcil de construir. Aquest tema estudia com es dissenyen i es calculen les estructures perquè facin la feina amb el mínim material: quines formes funcionen, com saber si l'estàtica n'hi ha prou per calcular-les i com es troba l'esforç de cada barra.

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** Els romans i els constructors gòtics feien treballar la pedra només a compressió, amb arcs i voltes. La Revolució Industrial va portar el ferro: el primer pont d'arc de ferro, l'Iron Bridge de Coalbrookdale, és del 1779. Les gelosies de ferrocarril van fer necessari calcular-les. Squire Whipple en va publicar el primer càlcul racional el 1847; August Ritter, el mètode de les seccions el 1862; James Clerk Maxwell, la regla de rigidesa i les figures recíproques el 1864; i Luigi Cremona, el mètode gràfic el 1872. Les patents de les gelosies Howe (1840), Pratt (1844) i Warren (1848) són d'aquells anys. La Torre Eiffel (1889) és el gran monument d'aquella època: una estructura de barres de ferro reblonades. Avui el càlcul es fa amb programes matricials i d'elements finits, però el model de barres i nusos és el mateix.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** El pont penjant de Çanakkale, a Turquia, té una llum central de **2.023 m**, la més gran del món, i es va inaugurar el 2022 (KGM, 2022; Guinness World Records, 2022). A l'aula, les estructures són el primer contacte de l'alumnat amb el disseny tècnic: un problema que es pot construir, carregar i trencar.
:::

# ![](img/ic_torre_D.png){height=0.55cm} 2 · Tipus d'estructures i elements

::: {custom-style="Clau"}
**★ En una línia:** cada tipus fa treballar el material d'una manera: les **massives** i els **arcs**, a compressió; les **penjades**, a tracció; els **entramats**, a flexió; les **de barres**, a tracció i compressió; i les **laminars**, com una membrana.
:::

![](img/tipus.png){width=16.5cm}

**Per la forma de treballar.** Les estructures **massives** resisteixen pel seu pes i pel volum de material (preses, murs de contenció, piràmides). Les d'**arc i volta** desvien la càrrega cap als costats i ho converteixen tot en compressió, per això la pedra i el maó hi funcionen; a canvi, empenyen cap enfora i necessiten contraforts o tirants. Les **entramades** o **reticulades** són pilars i bigues units: és l'edifici de formigó armat o d'acer, on les bigues treballen a flexió. Les **de barres** (gelosies, encavallades, torres) fan treballar cada barra a esforç axial. Les **penjades** (ponts penjants, cobertes de cables, carpes) aprofiten que l'acer resisteix molt bé a tracció i no pot vinclar. Les **laminars** són superfícies primes corbes (cúpules, closques, la closca d'un ou) on la forma reparteix la càrrega.

**La forma de l'arc: Gaudí i la catenària.** Una cadena que penja dels dos extrems adopta una corba, la **catenària**, en què tots els trams treballen només a tracció. Si s'inverteix aquesta forma, s'obté l'arc en què tots els trams treballen només a compressió, sense flexió: és l'arc ideal per a la pedra i el maó. Robert Hooke ja ho havia escrit el 1675, i Antoni Gaudí ho va convertir en mètode de disseny amb la **maqueta polifunicular** de l'església de la Colònia Güell, a Santa Coloma de Cervelló: un conjunt de cordills amb saquets de perdigons que, penjat del sostre i fotografiat cap per avall, donava directament la forma de les voltes i els pilars inclinats. És un exemple de casa que el tribunal sol valorar, i a l'aula es pot reproduir amb una cadeneta i una foto girada. Els arcs parabòlics dels ponts de formigó i les voltes catalanes de maó de pla treballen amb la mateixa idea.

**Per la mecànica**, la classificació clàssica distingeix tres famílies. Les **gelosies o armadures** tenen totes les barres sotmeses a dues forces iguals i oposades. Els **entramats o bastidors** tenen almenys un element amb tres o més forces, que per tant treballa a flexió. I les **màquines** tenen peces mòbils i transmeten forces (tema 45). Unes tenalles són una màquina; una grua torre, una gelosia.

**Elements.** Els **fonaments** reparteixen la càrrega sobre el terreny. Els **pilars** treballen sobretot a compressió i poden vinclar. Les **bigues** (i les jàsseres, que recullen altres bigues) treballen a flexió. Els **tirants** treballen a tracció i els **puntals**, a compressió. Els **arcs** salven llums treballant a compressió. Els **forjats** i les **lloses** reben la càrrega d'ús i la porten a les bigues. Els **perfils** buits o en doble T posen el material lluny de la fibra neutra (tema 43).

**Materials estructurals.** Cada tipus d'estructura té el seu material natural. La **pedra** i el **maó** només treballen bé a compressió i van amb arcs, voltes i murs. El **formigó** també és un material de compressió (un HA-25 té 25 MPa de resistència característica i a tracció només n'aguanta uns 2,6), i per això s'**arma** amb barres d'acer a les zones traccionades o es **pretesa**, comprimint-lo abans de carregar-lo perquè la tracció de l'ús no arribi a obrir-hi esquerdes (Codi Estructural, RD 470/2021). L'**acer** resisteix igual a tracció i a compressió i és el material de les gelosies, els pòrtics de les naus i els cables. La **fusta** és lleugera i treballa bé en la direcció de la fibra; la **fusta laminada encolada** i els panells de fusta contralaminada (CLT) han tornat a fer-la competitiva en edificis de diverses plantes. Explicar al tribunal que la tria del material i la de la forma van juntes és una manera elegant de connectar aquest tema amb els de materials (29-38).

**Estructures a la natura.** Els ossos llargs són tubs, com els bons pilars: posen el material lluny de l'eix i tenen l'interior esponjós i lleuger. La tija del blat és un tub amb nusos que la reforcen contra el vinclament, la closca d'un ou és una estructura laminar que aguanta molt bé la pressió des de fora i les teranyines treballen només a tracció. Aquest paral·lelisme (la **biònica**) és un bon recurs per a l'ESO, perquè l'alumnat descobreix que les solucions dels enginyers ja existien.

# ![](img/ic_gelosia_D.png){height=0.55cm} 3 · Estructures articulades: el triangle ★

::: {custom-style="Clau"}
**★ En una línia:** el **triangle** és indeformable; si les càrregues van als nusos, cada barra treballa **només a tracció o a compressió**. Una gelosia que creix afegint **2 barres i 1 nus** és rígida i compleix $b=2n-3$.
:::

![](img/triangle.png){width=16.5cm}

**Hipòtesis de càlcul.** Les barres són rectes i s'uneixen als extrems per **nusos articulats sense fregament**; les càrregues i els suports actuen **només als nusos**; i el pes propi es menysprea o es reparteix meitat i meitat als dos nusos de cada barra. Amb aquestes hipòtesis, cada barra rep només dues forces iguals i oposades en la seva direcció: treballa a **tracció** (tendeix a allargar-se; s'anomena **tirant**) o a **compressió** (tendeix a escurçar-se; és un **puntal** o un **cabiró**). A la realitat, els nusos són reblonats, cargolats o soldats, i transmeten una mica de moment, però és tan petit comparat amb l'axial que el model funciona.

**Per què el triangle.** Un quadrat de quatre barres articulades es deforma en un rombe amb qualsevol força lateral: és un **mecanisme**. Si hi afegim una diagonal, queda dividit en dos triangles i ja és rígid. La gelosia **simple** neix d'un triangle i creix afegint cada vegada **dues barres** unides a dos nusos diferents i **un nus** nou. Com que el triangle de partida té 3 barres i 3 nusos, sempre es compleix $b=2n-3$. A l'espai, la cèl·lula bàsica és el **tetraedre** (6 barres i 4 nusos), cada nus nou porta 3 barres i es compleix $b=3n-6$.

**Gelosies típiques.** En una biga en gelosia recolzada amb càrregues cap avall, el **cordó superior** sempre està comprimit i l'**inferior**, traccionat, com les fibres d'una biga a flexió. El que canvia és l'ànima. A la **Pratt**, les diagonals baixen cap al centre i treballen a tracció, i els muntants, a compressió: és la bona solució en acer, perquè les barres llargues (les diagonals) no vinclen. A la **Howe**, és al revés, i convé en fusta, que treballa bé a compressió i té problemes a les unions traccionades. La **Warren** només té diagonals alternes. Les **encavallades** de coberta (de pendoló, belga, anglesa, Polonceau) són gelosies amb el cordó superior inclinat.

**Gelosies espacials i unions.** Quan les barres no són en un mateix pla, la gelosia és **espacial**: les torres de les línies d'alta tensió, els braços de les grues torre, les estructures de les estacions espacials i les **malles espacials** de les cobertes de pavellons i aeroports, fetes de tetraedres i piràmides que repeteixen milers de vegades la mateixa barra i el mateix nus. Les unions han canviat amb el temps: els **reblons** de la Torre Eiffel, posats en calent perquè en refredar-se premessin les xapes; els **cargols** d'alta resistència, que permeten muntar en obra sense calor; i la **soldadura**, que fa nusos més rígids però exigeix control de qualitat. A l'aula, els nusos de cola de les maquetes de canyetes són exactament el punt feble que l'alumnat ha d'aprendre a cuidar: la majoria de maquetes es trenquen per un nus, no per una barra.

::: {custom-style="Memoria"}
**◆ Truc de les barres de força nul·la.** En un nus **sense càrrega**: si només hi arriben **dues barres no alineades**, totes dues valen zero; si n'hi arriben **tres i dues estan alineades**, la tercera val zero. A la gelosia Pratt de l'esquema, el muntant central no fa res amb aquestes càrregues, però hi és per subjectar el cordó i per si la càrrega canvia.
:::

# ![](img/ic_biga_D.png){height=0.55cm} 4 · Isostàtiques i hiperestàtiques ★

::: {custom-style="Clau"}
**★ En una línia:** el **grau d'hiperestatisme** compara incògnites i equacions. Gelosia plana: $GH=b+r-2n$. Biga: $GH=r-3-a$ ($a$ = ròtules internes). Si $GH<0$, és un mecanisme; si $GH=0$, és **isostàtica** i la resol l'estàtica; si $GH>0$, és **hiperestàtica** i cal la deformació.
:::

![](img/hiper.png){width=16.5cm}

**El recompte.** En una gelosia plana, cada nus aïllat dona **2 equacions** ($\sum F_x=0$, $\sum F_y=0$): en total, $2n$. Les incògnites són els esforços de les $b$ barres i les $r$ reaccions. Per tant, $GH=b+r-2n$. Si la gelosia és simple ($b=2n-3$) i està ben subjectada ($r=3$), $GH=0$. Es pot separar en **hiperestatisme exterior** (sobren reaccions, $r>3$, com una biga contínua) i **interior** (sobren barres, $b>2n-3$, com un quadrat amb les dues diagonals, que no es tallen formant nus).

**La condició no és suficient.** $GH=0$ és necessari, però no n'hi ha prou: les barres han d'estar ben repartides (no sobrar en una zona i faltar en una altra) i les tres reaccions no poden ser **paral·leles** ni **concurrents** en un punt, perquè llavors l'estructura pot desplaçar-se o girar. Per això sempre s'ha de mirar el dibuix, no només comptar.

**Avantatges i inconvenients.** Les **isostàtiques** es calculen només amb l'estàtica, no es veuen afectades pels assentaments dels suports ni per les dilatacions, i els esforços no depenen del material. Però si una barra falla, el conjunt cau. Les **hiperestàtiques** tenen **camins alternatius** per a la càrrega, són més rígides i solen tenir moments més petits; a canvi, el càlcul necessita les deformacions ($E$, $I$, $A$) i es carreguen d'esforços si el terreny s'assenta o la temperatura canvia. Les **bigues Gerber** són un terme mitjà: una biga contínua amb ròtules internes, que la tornen isostàtica sense perdre gaire rigidesa.

**Tres casos per practicar el recompte.** Una biga contínua sobre tres suports (una articulació i dos suports mòbils) té $r=4$ i cap ròtula: $GH=4-3=1$, hiperestàtica de grau 1. Un quadrat amb les dues diagonals té $b=6$ i $n=4$, i amb $r=3$, $GH=6+3-8=1$: sobra una barra (hiperestatisme interior). I un pòrtic d'una sola planta amb els dos peus encastats té 6 reaccions i cap ròtula, de manera que és hiperestàtic de grau 3; si els peus fossin articulats i s'hi posés una ròtula al centre de la biga, seria el **pòrtic triarticulat**, isostàtic, molt usat en naus de fusta laminada.

## 4.1 El que ensenyen els col·lapses

![](img/collapses.png){width=16.5cm}

La història de les estructures també s'escriu amb els accidents, i cada un va deixar una regla. Hi ha quatre casos que convé saber explicar en un minut cadascun. El **pont de Quebec** (Canadà) es va esfondrar durant la construcció el 1907 perquè els cordons inferiors comprimits, prop dels pilars, van **vinclar**: el pes propi s'havia infravalorat i no es va recalcular (Comissió reial d'investigació, 1908). El **pont de Tacoma Narrows** (Estats Units) va caure el 1940, pocs mesos després d'inaugurar-se, amb vents d'uns 60 km/h: el tauler, molt prim i flexible, va entrar en una **oscil·lació aeroelàstica** de torsió; des de llavors els ponts es proven al túnel de vent. A **Ronan Point** (Londres, 1968), una explosió de gas en un pis va fer caure un panell de façana, i amb ell tota una cantonada de l'edifici, perquè no hi havia camins alternatius per a les càrregues: és l'origen del concepte de **robustesa** i del rebuig del **col·lapse progressiu**, que avui recullen el CTE i els Eurocodis. I el **pont Morandi** (Gènova, 2018) es va esfondrar amb 43 morts; la investigació va assenyalar la corrosió dels cables d'acer dels tirants, amagats dins del formigó, i un manteniment insuficient. El missatge per al tribunal és que una estructura **isostàtica** no té marge si una peça falla, i que el càlcul no acaba quan l'obra s'inaugura: cal **inspeccionar i mantenir**. A l'aula, aquests casos funcionen molt bé com a estudi de cas: cada grup n'investiga un, identifica quin esforç o quin fenomen va fallar i proposa quina comprovació l'hauria evitat. Treballa la competència de pensament crític, connecta amb la responsabilitat professional de l'enginyeria i dona sentit a les fórmules, perquè cada accident es pot relacionar amb un apartat concret del tema 43 o d'aquest.

# ![](img/ic_vector_D.png){height=0.55cm} 5 · Càlcul de gelosies: nusos, Ritter i Cremona ★

::: {custom-style="Clau"}
**★ En una línia:** primer, les **reaccions** amb la gelosia sencera. Després, el **mètode dels nusos** (2 equacions per nus) per calcular-les totes, el de les **seccions de Ritter** (un tall per 3 barres i tres moments) per a una barra concreta, o el **gràfic de Cremona** per fer-ho a escala.
:::

![](img/metodes.png){width=16.5cm}

**Mètode dels nusos.** 1) Es calculen les reaccions amb les tres equacions de la gelosia sencera. 2) Es comença per un nus on només hi hagi **dues barres desconegudes** i s'hi planteja $\sum F_x=0$ i $\sum F_y=0$. 3) Es continua pels nusos on, amb el que ja se sap, només quedin dues incògnites. El conveni més còmode és suposar que **totes les barres estiren el nus** (tracció): si el resultat surt negatiu, la barra està comprimida. Les dues últimes equacions sobren i serveixen de comprovació. Al tribunal es pot afegir que, plantejat de cop, és un **sistema lineal** de $2n$ equacions, i que és el que resolen els programes de càlcul.

**Mètode de les seccions (Ritter, 1862).** Es talla la gelosia per una línia que creui **només tres barres** no concurrents, es pren un dels trossos i s'hi apliquen les equacions d'equilibri en forma de **moments respecte del punt on es tallen dues de les barres**: cada equació dona directament una incògnita. Si dues barres són paral·leles, el tercer moment es canvia per una suma de forces verticals. És el millor mètode quan només interessa una barra (per exemple, la més carregada, al centre de la gelosia).

**Mètode de Cremona (1872).** És la versió gràfica del mètode dels nusos. En cada nus, les forces formen un **polígon tancat**; com que cada barra és comuna a dos nusos, els polígons es dibuixen encadenats en una sola figura, el **diagrama de Cremona**, i els esforços es mesuren a escala. Si la fletxa de la força va cap al nus, la barra està comprimida. Avui té valor didàctic, perquè fa veure que l'equilibri vol dir que el polígon tanca; a l'aula, un simulador o un full de càlcul fan la feina.

**Quin mètode triar.** Si es demanen tots els esforços d'una gelosia petita, el mètode dels nusos és el més sistemàtic. Si només interessa la barra més carregada (el cordó al centre de la llum, o la diagonal al costat dels suports), Ritter hi arriba amb un sol tall. Si la gelosia és gran, cap dels dos es fa a mà: el programa planteja la **matriu de rigidesa** i resol el sistema en un instant. Una bona resposta al tribunal reconeix tots tres i explica que a l'aula es fan a mà els casos de 3-5 nusos perquè l'alumnat entengui què fa el programa.

**Un ordre de magnitud útil.** En una biga en gelosia recolzada, els cordons es comporten com les fibres extremes d'una biga: el moment flector $M$ de la biga equivalent, dividit pel cantell $h$ de la gelosia, dona l'esforç del cordó al mateix punt, $N\approx M/h$. Les diagonals fan el paper del tallant. És una manera ràpida de comprovar un resultat i de veure per què una gelosia més alta té cordons més prims.

::: {custom-style="Alerta"}
**⚠ Error freqüent:** confondre la força de la barra sobre el nus amb la del nus sobre la barra. Una barra comprimida **empeny** els seus nusos (la fletxa hi entra); una de traccionada **n'estira** (la fletxa en surt). Si no es manté un sol conveni de principi a fi, els signes surten girats.
:::

# ![](img/ic_portic_D.png){height=0.55cm} 6 · Bigues i pòrtics

::: {custom-style="Clau"}
**★ En una línia:** amb la mateixa càrrega i la mateixa llum, **encastar** els extrems redueix el moment màxim i, sobretot, la fletxa. En un **pòrtic**, el nus rígid passa el moment de la biga als pilars, i el repartiment depèn de la rigidesa $K=4EI/L$ de cada peça.
:::

![](img/bigues.png){width=16.5cm}

**Càlcul de bigues.** Una biga **isostàtica** (recolzada o en voladís) es calcula com al tema 43: reaccions, lleis de tallants i moments, i comprovació de $\sigma=M/W$ i de la fletxa. Els tres casos que cal saber de memòria, amb càrrega repartida $q$ i llum $L$, són: voladís $M=qL^2/2$ i $f=qL^4/(8EI)$; recolzada $M=qL^2/8$ i $f=5qL^4/(384EI)$; i biencastada $M=qL^2/12$ als encastaments, $qL^2/24$ al centre i $f=qL^4/(384EI)$. La biencastada té una fletxa **cinc vegades** més petita que la recolzada. A l'edifici, les bigues són **contínues** sobre diversos pilars: són hiperestàtiques i es calculen amb prontuaris o amb programes.

**Pòrtics.** Un **pòrtic** és un conjunt de pilars i bigues units amb **nusos rígids**: quan es deforma, l'angle entre les peces no canvia. Pot estar **articulat** o **encastat** a la base. Si la biga fos infinitament rígida, treballaria com a recolzada i els pilars només rebrien compressió; si els pilars fossin infinitament rígids, la biga treballaria com a biencastada i els pilars rebrien tot el moment. La realitat és entremig, i el repartiment depèn de la **rigidesa** de cada barra, $K=4EI/L$ (si l'altre extrem és encastat; si és articulat, $3EI/L$). Per això els pòrtics de les naus industrials tenen bigues de molt cantell i nusos reforçats. A més, el pòrtic resisteix les **forces horitzontals** (vent, sisme) sense diagonals, que és el que el fa útil en edificis amb grans obertures.

**Arriostrament.** Quan no es volen nusos rígids, les forces horitzontals es porten a terra amb **creus de Sant Andreu** (dues diagonals en aspa, de les quals només treballa la traccionada, i per això poden ser cables o rodons prims), amb **pantalles** de formigó o amb el nucli de les escales i els ascensors. A les naus industrials és habitual veure els pòrtics en una direcció i les creus de Sant Andreu a les façanes i a la coberta en l'altra. És una aplicació directa del triangle: el rectangle de pilars i bigues articulats és un mecanisme, i la diagonal el converteix en dos triangles.

**Fonaments.** L'estructura acaba al terreny, que és el seu suport real. Les **sabates** aïllades o corregudes reparteixen la càrrega dels pilars sobre una superfície prou gran perquè el terreny ho suporti (sovint entre 100 i 300 kPa en terrenys habituals, segons l'estudi geotècnic que exigeix el CTE DB SE-C, 2006); les **lloses** fan el mateix sota tot l'edifici; i els **pilons** porten la càrrega fins a capes profundes més resistents. Un assentament desigual dels fonaments carrega d'esforços les estructures hiperestàtiques, i per això el tipus de fonament i el d'estructura s'han de decidir junts.

::: {custom-style="Memoria"}
**◆ Regla de 12-3-2 i 48-5-1.** Amb la mateixa $q$ i la mateixa $L$, els moments màxims del voladís, la recolzada i la biencastada són com **12 : 3 : 2**, i les fletxes, com **48 : 5 : 1**. Un voladís és car: per això els balcons són curts i molt cantelluts a l'arrel.
:::

# ![](img/ic_diana_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** L'encavallada d'un cobert és un triangle de 6 m de llum i 2 m d'alçada (encavallada de pendoló): nusos A (0, 0) i C (6, 0) als suports (articulació i suport mòbil), B (3, 2) al carener i D (3, 0) al mig del tirant. Barres: AB, BC, AD, DC i el pendoló BD. Càrregues de càlcul (ja majorades): 10 kN al carener i 4 kN penjats a D (una politja de manteniment). (a) Classifica l'estructura. (b) Calcula els esforços. (c) Torna a calcular la barra AD amb Ritter. (d) Dimensiona el tirant i el cabiró amb acer S275 ($f_y=275$ MPa, $\gamma_{M0}=1{,}05$, $E=210.000$ MPa; CTE DB SE-A, 2006).
:::

**(a)** $b=5$, $n=4$, $r=3$: $GH=5+3-8=0$ i $b=2n-3$. Isostàtica i rígida.

**(b)** Per simetria, $R_A=R_C=\dfrac{10+4}{2}=7$ kN. L'angle del cabiró és $\alpha=\arctan(2/3)=33{,}7°$, amb $\sin\alpha=0{,}555$ i $\cos\alpha=0{,}832$. Nus D: $N_{BD}=4$ kN (tracció: el pendoló penja la càrrega). Nus A: $\sum F_y=0\Rightarrow 7+N_{AB}\sin\alpha=0\Rightarrow N_{AB}=-12{,}6$ kN (**compressió**). $\sum F_x=0\Rightarrow N_{AD}+N_{AB}\cos\alpha=0\Rightarrow N_{AD}=+10{,}5$ kN (**tracció**). Per simetria, $N_{BC}=-12{,}6$ kN i $N_{DC}=+10{,}5$ kN. Comprovació al nus B: $2\cdot12{,}6\cdot0{,}555=14$ kN, que és la suma de 10 i 4.

**(c)** Tallem per AB i AD i prenem moments respecte de B (on es tallen AB i BD): $R_A\cdot3-N_{AD}\cdot2=0\Rightarrow N_{AD}=10{,}5$ kN. Coincideix.

**(d)** Tirant: $A\geq\dfrac{N\,\gamma_{M0}}{f_y}=\dfrac{10.500\cdot1{,}05}{275}=40{,}1$ mm²; un rodó de **Ø8** (50,3 mm²) n'hi ha prou, i pesa 0,39 kg/m. Cabiró: fa 3,61 m i està comprimit. El mateix rodó de Ø8 vincla, segons Euler, amb **32 N** (uns 3 kg). Amb un tub de **50 × 3 mm** ($A=443$ mm², $I=122.812$ mm⁴): $P_{cr}=\dfrac{\pi^2EI}{L^2}=19{,}6$ kN, i amb el coeficient de reducció $\chi=0{,}147$ (corba a, tub acabat en calent) resisteix $N_{b,Rd}=\chi\,A\,f_y/\gamma_{M0}=17{,}1\ \text{kN}>12{,}6\ \text{kN}$. Compleix al 74 %, però pesa 3,48 kg/m.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** el tirant i el cabiró porten esforços semblants (10,5 i 12,6 kN), però la barra comprimida necessita **9 vegades més massa** per culpa del vinclament. És la gran lliçó de les estructures de barres: **la tracció és barata i la compressió és cara**. Per això els ponts penjants arriben als 2 km de llum i els dissenys eficients posen les barres llargues a tracció (gelosia Pratt). La barra és molt esvelta; en un projecte real es triaria un tub més gran per rigidesa i per evitar vibracions.
:::

**Variant per a l'ESO (el triangle i el dinamòmetre).** Dos llistons units al vèrtex amb un cargol i un fil a la base fan un triangle. Hi pengem 20 N al vèrtex i mesurem la tensió del fil amb un dinamòmetre. Amb 45° de pendent, el fil marca 10 N ($H=P/(2\tan\alpha)$) i cada llistó comprimeix 14,1 N. Si aplanem el triangle a 30°, el fil puja a 0,87 vegades la càrrega; a 15°, a 1,87 vegades: **com més plana és la coberta, més s'estira el tirant**. És una manera de descobrir la trigonometria sense fórmules.

**Variant per a batxillerat (una barra concreta amb Ritter).** Una passarel·la en gelosia Pratt de 8 m de llum i 2 m de cantell té quatre panells de 2 m, amb les diagonals a 45° baixant cap al centre. Rep 10 kN a cadascun dels tres nusos inferiors interiors. Per simetria, $R_A=R_B=15$ kN. Tallem pel segon panell, que creua el cordó superior, la diagonal i el cordó inferior. Moments respecte del nus inferior situat a 4 m (on es tallen la diagonal i el cordó inferior): $15\cdot4-10\cdot2=40$ kN·m, i el cordó superior val $N_s=-40/2=-20$ kN (**compressió**). Moments respecte del nus superior situat a 2 m: $15\cdot2=30$ kN·m, i el cordó inferior val $N_i=+30/2=+15$ kN (**tracció**). Suma de forces verticals: el tallant del panell és $15-10=5$ kN, i la diagonal val $N_d=5/\sin45°=+7{,}1$ kN (**tracció**, com correspon a una Pratt).

![](img/pratt_ritter.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió de la variant:** tres equacions, tres incògnites i cap nus calculat abans. El cordó superior del centre (20 kN) és el més carregat, i coincideix amb $M/h$: el moment de la biga equivalent al centre, $40$ kN·m, dividit pel cantell de 2 m. La diagonal porta el tallant i treballa a tracció, que és el que fa la Pratt eficient en acer.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · Les estructures avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|------------------|--------------------------------------|----------------------|
| Torre Eiffel | **18.038** peces de ferro, **2,5 milions** de reblons i **7.300 t** de ferro | Société d'exploitation de la tour Eiffel, web oficial (consulta 2026) |
| Pont penjant de Çanakkale 1915 | Llum central de **2.023 m**, la més gran del món, per davant de l'Akashi Kaikyo (Japó, 1998); inaugurat el 18/03/2022 | KGM, Direcció General de Carreteres de Turquia (2022); Guinness World Records (2022) |
| Sobrecàrrega d'ús | Habitatges (A1): **2 kN/m²**; zones amb taules i cadires, com una aula (C1): **3 kN/m²** | CTE DB SE-AE, taula 3.1 (2006, mod. 2009) |
| Coberta lleugera sobre corretges | **0,4 kN/m²** de sobrecàrrega d'ús | CTE DB SE-AE, taula 3.1 (2006, mod. 2009) |
| Acer S275 | $f_y=275$ MPa (fins a 16 mm); $E=210.000$ N/mm²; $\gamma_{M0}=1{,}05$ | EN 10025-2 (2019); CTE DB SE-A (2006) |

El missatge per al tribunal és que els mètodes clàssics continuen vigents, però han canviat les eines. Les càrregues que cal considerar les fixa el **CTE DB SE-AE**, el càlcul es fa per estats límit (DB SE, SE-A, SE-M i Eurocodis) i els programes resolen milers de barres amb el mateix sistema d'equacions del mètode dels nusos. Un exemple d'ordre de magnitud: una biga de 6 m d'una aula, amb 3 m de franja de forjat, rep només de sobrecàrrega d'ús $q=9$ kN/m, i un moment $qL^2/8=40{,}5$ kN·m, abans de majorar i sense comptar el pes propi.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «La grua del taller» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o models amb instruments, eines i màquines adequades, posant en pràctica els fonaments d'**estructures**, mecanismes, electricitat i electrònica, seguint les normes de seguretat i de salut | Bloc *Procés de resolució de problemes i de projectes*: «anàlisi i disseny d'estructures per a la construcció de models» |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022, versió consolidada) | **CE4**, **criteri 4.2**: experimentar, mesurar, interpretar i resoldre problemes dels sistemes mecànics de **suport i d'unió**, fixos i mòbils | Bloc *Sistemes mecànics*: suports i unions; disseny, càlcul, muntatge i experimentació, física o simulada |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022, versió consolidada) | **CE4**, **criteri 4.1**: calcular, simular i experimentar amb **estructures senzilles**, analitzant i valorant els tipus de càrregues i avaluant-ne els esforços i l'estabilitat | Bloc *Sistemes mecànics*: estructures senzilles, tipus de càrregues, estabilitat, càlculs bàsics, simulació i experimentació |

**Interdisciplinarietat:** Matemàtiques (trigonometria per descompondre forces; sistemes d'equacions lineals i matrius en el mètode dels nusos, que a 2n de batxillerat es poden resoldre amb GeoGebra o un full de càlcul), Física (equilibri del sòlid rígid, moments) i Educació Visual i Plàstica (estructures a l'arquitectura, de l'arc romà a la Torre Eiffel).

## 9.2 Mini situació d'aprenentatge: «La grua del taller» ★

::: {custom-style="Clau"}
**★ Repte (2n d'ESO, 6 sessions):** el taller necessita una grua de maqueta que aixequi **500 g a 40 cm del màstil** sense bolcar, amb la mínima massa possible. Cada grup la dissenya, la construeix amb canyetes de paper i cola, i la prova.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Fotografien grues, torres elèctriques i cobertes del poble i hi marquen els triangles | Observació, CE3 |
| 2 Investigar | Quadrat i triangle de tires de cartró amb encaixos: quin es deforma? Afegeixen una diagonal | Estabilitat, rigidesa |
| 3 Dissenyar | Esbós a escala, comprovació de $b=2n-3$ i prova en un simulador de ponts o grues | Matemàtiques, CE3 |
| 4 Construir | Canyetes de paper enrotllat, nusos amb cola i plantilla a escala 1:1 | CE3, crit. 3.1 |
| 5 Assajar | Càrrega progressiva; eficiència = càrrega/massa; on falla i per quin esforç; millora i exposició | CE3, crit. 3.1 |

**Avaluació:** rúbrica de la CE3 (disseny justificat amb triangles i esforços, qualitat dels nusos, eficiència i explicació del punt de fallada), diari de taller i un mur de classe amb les eficiències. **DUA:** maquetes i simulador abans de les fórmules, fitxes amb tres nivells de bastida, rols rotatius (disseny, construcció, assaig, comunicació) i lliurament escrit, oral o en vídeo. **Ampliació a TiE II:** resoldre la grua pel mètode dels nusos amb un full de càlcul i comparar-ho amb les mesures d'un dinamòmetre i amb el simulador. **Context local:** a Caldes de Montbui i al Vallès hi ha naus industrials amb encavallades i línies elèctriques amb torres de gelosia que l'alumnat veu cada dia; fotografiar-les és la manera de començar.

**Concepcions alternatives que cal fer aflorar.** L'alumnat sol pensar que una estructura és més resistent com més material té, que totes les barres d'una gelosia «aguanten pes» de la mateixa manera i que el que trenca una maqueta és sempre la càrrega, no el disseny. La fase 2 de la SA (el quadrat i el triangle de cartró) i la prova de trencament de la fase 5 les posen a prova: cada grup prediu per on trencarà la seva grua i després ho compara amb el resultat. També és útil que identifiquin quines barres podrien ser fils (les traccionades) i quines no: la idea que «un fil aguanta tracció però no compressió» és la porta d'entrada a la tracció barata i la compressió cara.

**Progressió per cursos.** A 1r i 2n d'ESO, es reconeixen els tipus d'estructures i els esforços, i es descobreix el triangle construint. A 3r, s'hi afegeixen el recompte $b=2n-3$, el càlcul de reaccions i l'eficiència càrrega/massa. A Tecnologia i Enginyeria II, es resolen gelosies petites pel mètode dels nusos amb un full de càlcul o amb matrius, es classifiquen estructures pel grau d'hiperestatisme i es comparen els resultats amb un simulador. La mateixa maqueta pot servir als tres nivells canviant la profunditat del càlcul. Com a activitat curta d'inici, la cadeneta penjada i fotografiada cap per avall (la «maqueta de Gaudí») funciona a tots els nivells: a l'ESO, com a descoberta; a batxillerat, per comparar la catenària amb una paràbola amb GeoGebra.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** les càrregues es pengen a poca alçada, amb una safata a sota i ningú amb els peus a sota. Durant l'assaig, **ulleres de protecció**, perquè les canyetes i la fusta salten quan es trenquen. El tall es fa amb cúter de seguretat i regle metàl·lic, cap a fora del cos, i la cola calenta, amb pistola de baixa temperatura i suport. La grua s'assaja sobre una base fixada a la taula perquè no bolqui. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball) i normes d'aula-taller del centre (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Una estructura és el camí que segueixen les càrregues fins al terra. Els tipus es distingeixen per com fan treballar el material, i el **triangle** és la peça clau, perquè és indeformable i deixa cada barra a tracció o a compressió pura. Abans de calcular, cal classificar: el **grau d'hiperestatisme** diu si n'hi ha prou amb l'estàtica. Després, **nusos**, **Ritter** o **Cremona** donen l'esforç de cada barra, i les **bigues** i els **pòrtics** completen el quadre. I la lliçó final és de disseny: **la tracció és barata i la compressió és cara**.
:::

A l'aula, el tema és ideal per començar el projecte tècnic: un quadrat de cartró que es deforma i un triangle que no ho fa expliquen més que una pàgina de teoria. Connecta amb el tema 43 (esforços, tensions i vinclament), amb els temes 29-38 (materials), amb el 45 (mecanismes, on les màquines són estructures amb peces mòbils) i amb els temes 10 i 14 (projecte tècnic).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Société d'exploitation de la tour Eiffel, web oficial, «Origins and construction of the Eiffel Tower» · KGM (Karayolları Genel Müdürlüğü), fitxa del projecte 1915 Çanakkale Bridge (2022) · Guinness World Records, «Longest suspension bridge span» (2022).

**Normes:** Codi Tècnic de l'Edificació: DB SE (Seguretat estructural), DB SE-AE (Accions en l'edificació), DB SE-A (Acer) i DB SE-C (Fonaments), Ministeri d'Habitatge (2006; el DB SE-AE, modificat el 2009) · Codi Estructural (RD 470/2021) · UNE-EN 10025-2, *Productes laminats en calent d'acers estructurals* · Eurocodi 3 (EN 1993-1-1).

**Currículum:** Decret 175/2022 (ESO), annex de Tecnologia i Digitalització · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, versió consolidada.

**Col·lapses:** Royal Commission, *Quebec Bridge Inquiry Report* (1908) · Ammann, von Kármán i Woodruff, *The Failure of the Tacoma Narrows Bridge* (1941) · Griffiths *et al.*, *Report of the Inquiry into the Collapse of Flats at Ronan Point* (1968) · Ministeri d'Infraestructures i Transports d'Itàlia, informe de la comissió d'inspecció sobre el pont Morandi (2018).

**Llibres:** Beer, Johnston i Mazurek, *Mecánica vectorial para ingenieros. Estática* (McGraw-Hill) · Hibbeler, *Ingeniería mecánica. Estática* (Pearson) · Cervera i Blanco, *Mecánica de estructuras. Libro 1* (Edicions UPC, 2001) · Timoshenko, *History of Strength of Materials* (1953) · llibres de text de Tecnologia i Digitalització i de Tecnologia i Enginyeria II · TERMCAT, vocabularis de construcció.

**Recursos per a l'aula:** simuladors de ponts i de gelosies en línia · GeoGebra o full de càlcul per al mètode dels nusos · canyetes de paper, fusta de balsa, tires de cartró amb encaixos, dinamòmetres.

**Material base:** Oposinet T1/Tema 44, contrastat amb T3/Tema 44.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «Estructures són les parts d'una construcció compostes per elements rectilinis units pels extrems» (T1) | Definició massa estreta: arcs, cables, closques i preses també són estructures. Millor: conjunt d'elements que suporta càrregues i les transmet als suports |
| «Càlcul de tensions en les estructures» (T3) | El que calculen els nusos i Ritter són **esforços** axials (kN). La **tensió** ($\sigma=N/A$, en MPa) ve després, en dimensionar |
| Isostàtic exteriorment si $r=3$ (T1) | Necessari, no suficient: les tres reaccions no poden ser paral·leles ni concurrents en un punt |
| Rigidesa d'un element: $K=4EI/L$ (T1) | És la rigidesa a gir d'una barra amb l'altre extrem **encastat**; si l'altre extrem és articulat, $3EI/L$ |
| Cremona com a mètode de càlcul principal (T1 i T3) | Avui té valor didàctic. El càlcul real és matricial (el mateix sistema del mètode dels nusos) i es fa amb programes |
| Terminologia castellana: *cercha*, *celosía*, *jácena*, *pórtico* | En català: **encavallada**, **gelosia**, **jàssera**, **pòrtic**; *tirante* és **tirant** i *par* (de la coberta), **cabiró** |

## 12.2 Reaprofitament per a altres temes

El **tema 43** (esforços) i el 44 es complementen: el 43 aporta suports, diagrames, flexió i vinclament; el 44, els tipus, el triangle, el grau d'hiperestatisme i els mètodes. L'exemple de l'encavallada, amb el contrast tracció barata i compressió cara, serveix per a qualsevol pregunta de vinclament. L'apartat 4.1 (col·lapses) serveix per a qualsevol pregunta sobre seguretat, normativa o ètica professional, i la catenària de Gaudí, per a preguntes d'història de la tècnica. Els **temes 29-38** (materials) poden fer servir la idea que l'acer va bé a tracció i el formigó o la pedra, a compressió. La SA de la grua és reutilitzable als **temes 10 i 14** (projecte tècnic) i el triangle de cartró, al **tema 71** (treball pràctic). Les icones noves **gelosia** i **portic** ja són al kit.
