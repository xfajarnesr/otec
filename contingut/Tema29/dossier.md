# Tema 29 · Dossier de consulta

*Propietats dels materials. Tècniques de mesura i d'assaig de les propietats · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 25 minuts durant la preparació. Si vas just de temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició:** «**P**rimer **T**iba, **D**esprés **C**olpeja, **F**atiga i **N**o trenquis». **P**ropietats → **T**racció → **D**uresa → **C**harpy → **F**atiga (i fluència lenta) → assaigs **N**o destructius. Imagina que tens un clip a la mà: l'estires, el ratlles, li dones un cop, el doblegues vint vegades i, al final, en mires un altre amb la lupa sense fer-li mal.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una propietat és una pregunta que fem al material, i un assaig és la manera normalitzada de fer-la.* Sense assaig no hi ha dada; sense norma, la dada no es pot comparar; i sense dada, triar un material és endevinar.
:::

Un clip es doblega una mica i torna a la seva forma. Si el dobleguem més, es queda doblegat. Si ho repetim vint vegades, es trenca, encara que cap dels plecs l'hagués trencat tot sol. És el mateix filferro i són tres respostes diferents: **elasticitat, plasticitat i fatiga**. Les **propietats** són això, el conjunt de respostes d'un material a les accions exteriors: forces, calor, corrent elèctric, aigua, llum. I els **assaigs** són els procediments que les converteixen en números comparables.

La ciència de materials ordena el tema amb una cadena de quatre baules: l'**estructura** (enllaç, xarxa cristal·lina, mida del gra, porus) depèn del **procés** de fabricació, i totes dues determinen les **propietats**, que decideixen les **prestacions** de la peça. Per això un mateix acer pot ser tou o molt dur segons com s'hagi refredat (tema 41), i una peça impresa en 3D és més feble entre capes que al llarg del filament.

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** Els artesans ja assajaven: el forjador escoltava el so de l'enclusa i el terrisser picava la gerra. Leonardo da Vinci va descriure un assaig de filferros carregats amb una cistella que s'omplia de sorra. Friedrich Mohs va proposar el 1812 la seva escala de duresa per ratllat. Amb el ferrocarril, els trencaments inesperats van fer dels assaigs una necessitat: August Wöhler va estudiar la fatiga dels eixos cap al 1860 i David Kirkaldy va obrir a Londres un laboratori comercial d'assaigs amb un lema famós, *Facts not opinions*. Johan August Brinell va presentar el seu mètode de duresa el 1900 i Georges Charpy va donar forma a l'assaig de xoc el 1901. Avui els procediments són normes ISO, i els resultats d'un laboratori de Barcelona i un de Seül es poden posar de costat.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** El 2025 es van produir **1.803,8 milions de tones d'acer brut** als 70 països que informen a worldsteel (2026), i cada lot es lliura amb un certificat d'assaig. A més, l'economia circular obliga a assajar de nou: per fer servir plàstic o formigó reciclat cal demostrar que les propietats encara són les que diem.
:::

# ![](img/ic_atom_D.png){height=0.55cm} 2 · Les propietats i com es mesuren ★

::: {custom-style="Clau"}
**★ En una línia:** hi ha cinc famílies de propietats: **físiques, químiques, mecàniques, tecnològiques i sensorials**. Les intrínseques (densitat, punt de fusió, $E$) gairebé no depenen del procés; les que depenen de l'estructura (límit elàstic, duresa, tenacitat) canvien amb els tractaments.
:::

## 2.1 Propietats físiques i la seva mesura

La **densitat** ($\rho=m/V$) es mesura amb una balança i un volum. Si la peça és irregular, es fa servir la **balança hidrostàtica**: es pesa a l'aire i submergida, i el principi d'Arquimedes dona el volum. En una peça de 158,0 g que submergida en aigua marca 137,9 g, l'aigua desplaçada pesa 20,1 g; el volum és de 20,1 cm³ i la densitat, $158{,}0/20{,}1=7{,}86$ g/cm³: compatible amb l'acer. En materials porosos (maó, formigó, fusta) cal distingir la densitat **aparent**, que compta els porus, de la **real**, que no els compta. La porositat és la fracció de volum buit, i en depenen la resistència, l'absorció d'aigua i el comportament davant les glaçades: l'aigua s'expandeix prop d'un 9 % quan es congela i esquerda les parets dels porus.

Les propietats **tèrmiques** són la **conductivitat** $\lambda$, la **calor específica** $c$, la **dilatació** $\alpha$ i la temperatura de fusió. La conductivitat es mesura fent passar un flux de calor conegut per una placa: $Q=\dfrac{\lambda\,S\,\Delta T\,t}{e}$. La dilatació es mesura amb un **dilatòmetre**, i la calor específica i les transicions, amb la **calorimetria diferencial** (DSC), que en els plàstics dona la temperatura de transició vítria: uns 60 °C en el PLA, i per això una peça de PLA es deforma dins d'un cotxe al sol.

![](img/fisiques.png){width=16.5cm}

Les propietats **elèctriques** es resumeixen en la resistivitat, $\rho=R\,S/L$. Entre un bon conductor i un bon aïllant hi ha més de vint ordres de magnitud, segurament el rang més ampli de totes les propietats. Es mesura amb el **mètode de quatre puntes**: dues porten el corrent i dues mesuren la tensió, i així la resistència dels contactes no falseja el resultat (tema 42). Els **semiconductors** són el cas intermedi, i la seva conductivitat es pot controlar amb impureses, temperatura o llum. Les propietats **magnètiques** separen els ferromagnètics (ferro, níquel, cobalt i molts aliatges) de la resta, i les **òptiques** (transparència, reflexió, color) es mesuren amb espectrofotòmetres.

![](img/aparells.png){width=16.5cm}

## 2.2 Propietats químiques

La més important a la tècnica és la resistència a la **corrosió**, el deteriorament d'un material per reacció amb l'ambient. Hi ha **oxidació directa** (a temperatura alta, a tota la superfície) i **corrosió electroquímica**, que necessita un electròlit: es formen piles, l'**ànode** es dissol i el **càtode** queda protegit. Per això un cargol d'acer en una planxa gran de coure es corroeix molt de pressa (ànode petit, càtode gran) i, en canvi, el zinc del galvanitzat se sacrifica per protegir l'acer. S'assaja amb la **cambra de boira salina** (ISO 9227), que serveix per comparar recobriments, però no per predir quants anys durarà una peça al carrer. En els plàstics, l'equivalent és l'**envelliment accelerat** amb llum ultraviolada i humitat.

La **composició** es determina amb espectrometria d'emissió òptica o amb **fluorescència de raigs X**. Aquesta darrera cap en un aparell portàtil com una pistola, i es fa servir a les plantes de reciclatge per separar aliatges d'alumini en segons.

El comportament davant del **foc** també s'assaja. Els productes de construcció es classifiquen en **euroclasses**, de l'A1 (no combustible) a la F, segons la norma EN 13501-1, amb indicacions de fum (s) i de gotes inflamades (d). El formigó és A1; la fusta sense tractar sol ser D.

## 2.3 Propietats mecàniques: les parelles que es confonen

Les propietats mecàniques descriuen la resposta a les forces, i el tribunal hi buscarà la precisió de les paraules. La **rigidesa** és l'oposició a la deformació elàstica i es mesura amb el mòdul $E$. La **resistència** és la tensió que suporta abans de deformar-se per sempre o de trencar-se. L'**elasticitat** és la capacitat de recuperar la forma; la **plasticitat**, la de conservar la deformació. Si aquesta deformació permanent s'aconsegueix estirant, parlem de **ductilitat** (fils); si s'aconsegueix comprimint, de **mal·leabilitat** (làmines). La **duresa** és una propietat de la superfície: oposició a ser ratllada o penetrada. La **tenacitat** és l'energia que absorbeix fins a trencar-se, i el contrari de tenaç és **fràgil**.

![](img/parelles.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Compte amb «resiliència».** En els llibres de text, *resiliència* és l'energia de trencament per unitat de secció a l'assaig de xoc (J/cm²). En ciència de materials, el **mòdul de resiliència** és una altra cosa: l'energia **elàstica** per unitat de volum que pot recuperar un material, $U_r=R_e^2/(2E)$. Digues quin dels dos sentits fas servir. I no diguis que «un material dur és resistent als cops»: sovint és al contrari.
:::

## 2.4 Propietats tecnològiques i sensorials

Les propietats **tecnològiques** diuen com es deixa treballar un material: **colabilitat** (omplir un motlle), **forjabilitat**, **mecanitzabilitat**, **soldabilitat** i **templabilitat**. Són propietats compostes: en depenen diverses de les anteriors i també el procés. La soldabilitat d'un acer, per exemple, s'estima amb el **carboni equivalent**, $CE=C+\dfrac{Mn}{6}+\dfrac{Cr+Mo+V}{5}+\dfrac{Ni+Cu}{15}$: per sota d'un 0,4 % aproximadament, se solda sense gaires precaucions; per sobre, cal preescalfar perquè no surtin esquerdes. Les **sensorials** o organolèptiques (color, textura, brillantor, so, olor) es valoren amb els sentits o amb instruments, com el rugosímetre o el colorímetre, i manen en el disseny de producte (tema 28).

**Isòtrop o anisòtrop.** Un acer laminat té pràcticament les mateixes propietats en totes direccions. La fusta, no: és molt més resistent al llarg de la fibra que perpendicularment. Els compostos de fibra de carboni i les peces impreses en 3D també són **anisòtrops**. Per això una dada mecànica sense direcció no és completa.

## 2.5 Triar un material: els índexs

Els assaigs tenen sentit quan serveixen per **decidir**. Michael Ashby va proposar comparar materials amb **índexs** que combinen propietats segons la funció de la peça. Per a un tirant rígid i lleuger, l'índex és $E/\rho$; per a una biga rígida i lleugera de secció quadrada, $\sqrt{E}/\rho$. El resultat sorprèn: estirant, l'acer, l'alumini i la fusta empaten. Doblegant, la fusta guanya de llarg. No és casualitat que els primers avions fossin de fusta.

![](img/index.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Truc del 26:** acer 210/7,85; alumini 70/2,70; fusta C24 11/0,42. Les tres divisions donen **unes 26 unitats**. És una dada que el tribunal recorda, i demostra que l'alumini no és «més rígid per al seu pes»: només ho és quan la forma o l'esforç de flexió hi ajuden.
:::

# ![](img/ic_proveta_D.png){height=0.55cm} 3 · Els assaigs i l'assaig de tracció ★

::: {custom-style="Clau"}
**★ En una línia:** l'**assaig de tracció** (ISO 6892-1) estira una proveta fins a trencar-la i en treu cinc dades: rigidesa $E$, límit elàstic $R_{eH}$ o $R_{p0{,}2}$, resistència $R_m$, allargament $A$ i estricció $Z$. És l'assaig que dona més informació per euro.
:::

## 3.1 Classificació dels assaigs

Un **assaig** és una prova normalitzada sobre una mostra (**proveta**) o sobre la peça mateixa. Es classifiquen amb quatre criteris. Segons la **finalitat**, són de **control** (ràpids, a la fàbrica) o **científics** (precisos, al laboratori). Segons l'**efecte** sobre la peça, **destructius** o **no destructius**. Segons la **velocitat** de la càrrega, **estàtics** (tracció, compressió, duresa), **dinàmics** (xoc, fatiga) o de **llarga durada** (fluència lenta). I segons la **naturalesa**, químics, físics, metal·logràfics, mecànics i tecnològics.

La **norma** fixa la forma de la proveta, la velocitat, la temperatura i la manera d'expressar el resultat. Les sigles que cal conèixer són **ISO** (internacional), **EN** (europea), **UNE** (espanyola) i **ASTM** (americana). Una norma «UNE-EN ISO» val alhora als tres nivells.

## 3.2 Com es fa l'assaig de tracció

La proveta té una part central de secció constant i dos caps més gruixuts per subjectar-la. En una proveta cilíndrica proporcional, la **longitud calibrada** és $L_0=5\,d_0$ (en general, $L_0=5{,}65\sqrt{S_0}$). La **màquina universal** separa les mordasses a velocitat controlada, una **cèl·lula de càrrega** mesura la força i un **extensòmetre**, l'allargament. De força i allargament es passa a magnituds que no depenen de la mida de la proveta:

$$\sigma=\frac{F}{S_0} \;;\;\; \varepsilon=\frac{\Delta L}{L_0} \;;\;\; E=\frac{\sigma}{\varepsilon}$$

![](img/traccio.png){width=16.5cm}

La corba té quatre trams. **1. Zona elàstica:** recta, amb pendent $E$ (llei de Hooke); si descarreguem, la proveta torna a la longitud inicial. **2. Fluència:** l'acer dolç s'allarga gairebé sense augmentar la força; el valor superior és el límit elàstic $R_{eH}$. **3. Enduriment:** el material es deforma i, alhora, es fa més resistent, fins al màxim $R_m$. **4. Estricció:** la secció s'aprima en un punt, la força necessària baixa i la proveta es trenca.

**I si no hi ha graó de fluència?** L'alumini, el coure o els acers trempats passen de la recta a la corba sense avisar. Aleshores es pren el **límit elàstic convencional** $R_{p0{,}2}$: la tensió que deixa una deformació permanent del 0,2 %. Gràficament, es traça una paral·lela a la zona recta des de $\varepsilon=0{,}2$ % i es busca on talla la corba.

**Ductilitat i tenacitat.** Un cop trencada, s'ajunten els dos trossos i es mesura: $A=\dfrac{L_u-L_0}{L_0}\cdot100$ i $Z=\dfrac{S_0-S_u}{S_0}\cdot100$. Un acer estructural S355 garanteix un allargament mínim del 22 % (EN 10025-2, 2019, gruixos petits); una fosa grisa no arriba a l'1 %. L'**àrea sota la corba** és l'energia absorbida per unitat de volum: la tenacitat estàtica. Un vidre pot tenir un $E$ com el de l'alumini i, tot i això, gairebé cap àrea.

**La paradoxa de l'estricció.** Per què baixa la tensió si el material s'està endurint? Perquè dividim per la secció **inicial**. Si dividíssim per la secció real de cada instant (**tensió vertadera**), la corba pujaria fins al final. És una pregunta clàssica de tribunal, i es respon amb aquesta frase.

## 3.3 Compressió, flexió i cisallament

La **compressió** es reserva per als materials que treballen així. El cas més important és el **formigó**: es trenquen provetes cilíndriques de 150 mm de diàmetre i 300 mm d'alçada als **28 dies** (EN 12390-3), i el resultat dona nom al material, de manera que un HA-25 té una resistència característica de 25 MPa. La **flexió** en tres o quatre punts es fa servir amb la ceràmica, la fusta i els plàstics, perquè les mordasses de tracció els trencarien. En l'assaig de tres punts, $\sigma=\dfrac{3\,F\,L}{2\,b\,h^2}$, una fórmula que surt directament del tema 43 ($M=FL/4$ i $W=bh^2/6$) i que es pot aplicar a l'aula amb un llistó, dos suports i pesos. El **cisallament** s'aplica a cargols, reblons, xavetes i juntes encolades.

**Cada material, la seva manera de trencar-se.** Llegir una ruptura és part de l'assaig. En un metall dúctil estirat, la superfície és mat i té forma de **copa i con**: els extrems encaixen com una tassa i la seva base. En un material fràgil, la ruptura és plana, perpendicular a l'esforç i brillant. A compressió, un cilindre de formigó es trenca formant dos cons, i la fosa, per un pla inclinat uns 45°, perquè és el tallant el que la fa lliscar. A torsió passa una cosa molt visual: una barra d'acer dolç es trenca per un pla recte, i un guix de pissarra, per una hèlix a 45°, perquè és feble a tracció. Agafa un guix, gira'l amb els dits davant del tribunal i ho tindràs demostrat en dos segons.

**Plàstics i temperatura.** En els polímers, la corba de tracció depèn molt de la **temperatura** i de la **velocitat**: el mateix plàstic pot ser fràgil si l'estirem de pressa i dúctil si ho fem a poc a poc. Per això la seva norma (ISO 527) no és la dels metalls, i per això una bossa que aguanta la compra es trenca si l'estirem d'una estrebada. A més, els polímers són **viscoelàstics**: amb una càrrega constant continuen allargant-se, i amb una deformació constant la tensió baixa. És el que passa amb una goma que es queda estirada mesos al voltant d'una carpeta.

::: {custom-style="Alerta"}
**⚠ No diguis que un material «és elàstic» perquè s'estira molt.** Elàstic vol dir que **recupera** la forma. L'acer és més elàstic que un xiclet. I tampoc no diguis que $E$ mesura la resistència: dos acers, un de S235 i un de molt més resistent, tenen el mateix $E=210$ GPa.
:::

# ![](img/ic_duresa_D.png){height=0.55cm} 4 · Assaigs de duresa ★

::: {custom-style="Clau"}
**★ En una línia:** es prem un penetrador molt dur contra la superfície i es mesura l'empremta: **Brinell** (bola, diàmetre), **Vickers** (piràmide, diagonal) i **Rockwell** (con o bola, fondària). És ràpid, barat i gairebé no fa malbé la peça.
:::

## 4.1 De ratllar a penetrar

L'escala de **Mohs** ordena deu minerals, del talc (1) al diamant (10): cadascun ratlla els anteriors. És **ordinal**, no proporcional: el diamant no és «deu vegades» més dur que el talc, sinó moltíssim més. Serveix per a minerals, ceràmica i pantalles de mòbil. A la indústria metal·lúrgica es fan servir els assaigs de **penetració**.

![](img/duresa.png){width=16.5cm}

**Brinell (ISO 6506-1).** Una bola de metall dur (carbur de tungstè) de diàmetre $D$ es prem amb una força $F$, i es mesura el diàmetre $d$ de l'empremta. La duresa és la força dividida per l'àrea del casquet esfèric:

$$HBW=0{,}102\cdot\frac{2F}{\pi D\left(D-\sqrt{D^2-d^2}\right)}$$

amb $F$ en newtons i les longituds en mil·límetres. El factor 0,102 passa de newtons a quilograms-força i manté els valors històrics. El **grau de càrrega** $0{,}102\,F/D^2$ és 30 per a l'acer, i més petit per als materials més tous, de manera que l'empremta quedi entre $0{,}24\,D$ i $0{,}6\,D$. L'expressió **156 HBW 10/3000/15** es llegeix així: duresa 156, bola de 10 mm, 3.000 kgf i 15 segons. L'empremta gran fa la mitjana de materials heterogenis, com la fosa, però deixa marca i no serveix per a acers molt durs (el límit és de 650 HBW).

**Vickers (ISO 6507-1).** Una piràmide de diamant de base quadrada amb 136° entre cares. Es mesura la mitjana de les dues diagonals amb un microscopi i $HV=0{,}1891\,F/d^2$. La mateixa escala val per a materials tous i durs, i amb càrregues petites (**microduresa**) permet mesurar una capa cementada o un sol gra. És el mètode més versàtil i també el més lent.

**Rockwell (ISO 6508-1).** No mesura una àrea, sinó una **fondària**, i el resultat surt directament a la pantalla. S'aplica una **precàrrega** de 98 N (10 kgf), després la càrrega total i es torna a la precàrrega; $h$ és la penetració permanent. A l'escala **C** (con de diamant de 120°, 1.471 N en total), $HRC=100-h/0{,}002$; a l'escala **B** (bola de 1,5875 mm, 980,7 N), $HRBW=130-h/0{,}002$, amb $h$ en mil·límetres. Cada punt són, doncs, 2 micròmetres. És el mètode dels tallers: un tornavís bo ronda els 58 HRC.

**Shore (durímetre).** Per a gomes i plàstics, una agulla amb molla dona un valor de 0 a 100: **Shore A** per als tous (una goma de cotxe, uns 65) i **Shore D** per als rígids. Els filaments flexibles d'impressora 3D es venen amb aquesta dada: el TPU 95A.

## 4.2 Per què la duresa val tant

En els acers, la duresa i la resistència a la tracció són gairebé proporcionals: $R_m\approx3{,}4\cdot HBW$ (en MPa). És una aproximació, i les taules de conversió són a la norma ISO 18265, però permet estimar la resistència d'una peça acabada **sense trencar-la**. També serveix per comprovar un tractament tèrmic i per preveure el desgast. La **llima** és la versió de taller: si rellisca sobre l'acer, la peça és més dura que ella, prop dels 60 HRC.

**On es fa servir cada mètode.** El bloc de fosa d'un motor es controla amb **Brinell**, perquè la fosa té làmines de grafit i cal una empremta gran que en faci la mitjana. La dent d'un engranatge cementat, dura per fora i tenaç per dins, es talla, es poleix i s'hi fa una filera d'empremtes **Vickers** cada dècima de mil·límetre, i així es dibuixa com baixa la duresa cap endins. Les claus i els tornavisos que surten del forn de tremp es comproven amb **Rockwell C** un darrere l'altre, a peu de màquina, en pocs segons cadascun. I la sola d'una sabata o una junta de rentadora, amb **Shore A**.

**Condicions per mesurar bé.** La superfície ha de ser plana, neta i polida; la peça, prou gruixuda perquè no es marqui per sota; i les empremtes, prou separades, perquè cadascuna endureix el material del voltant. Es fan almenys tres mesures i se'n dona la mitjana.

::: {custom-style="Memoria"}
**◆ Per no barrejar-los:** **B**rinell = **B**ola i es mira l'amplada; **V**ickers = **V** de piràmide i es mira la diagonal; **R**ockwell = **R**àpid i es mira la fondària. Els números de dues escales no es comparen directament: 60 HRC equival a uns 700 HV.
:::

# ![](img/ic_pendol_D.png){height=0.55cm} 5 · Xoc, fatiga i fluència lenta ★

::: {custom-style="Clau"}
**★ En una línia:** hi ha tres maneres de trencar-se per sota de $R_m$: **d'un cop** (Charpy), **a poc a poc i moltes vegades** (fatiga) i **amb calor i temps** (fluència lenta). La tracció no les veu; per això calen assaigs propis.
:::

## 5.1 L'assaig de xoc Charpy

Un pèndol de massa $m$ cau des d'una alçada $H$, trenca d'un sol cop una proveta de 10 × 10 × 55 mm amb una **entalla en V** de 2 mm i puja fins a una alçada $h$. L'energia que falta és la que ha absorbit la proveta: $K=m\,g\,(H-h)$, en joules. Es designa **KV₂** (entalla en V, percussor de 2 mm de radi) segons la ISO 148-1. Els llibres de batxillerat la divideixen per la secció sota l'entalla (0,8 cm²) i en diuen **resiliència**, $KCV=K/S$, en J/cm². L'assaig **Izod** és semblant, però la proveta es subjecta com un voladís.

L'entalla no és un caprici: concentra la tensió i impedeix que el material es deformi, i així reprodueix les pitjors condicions. L'assaig es repeteix a diverses temperatures, perquè molts acers tenen una **transició dúctil-fràgil**: calents absorbeixen molta energia i freds es trenquen com el vidre. L'alumini, el coure i els acers inoxidables austenítics no la tenen, i per això s'hi fan els dipòsits criogènics.

![](img/impacte.png){width=16.5cm}

**El cas del Titanic.** L'acer del buc complia de sobres a tracció: 193 MPa de límit elàstic, 417 MPa de resistència i un 29 % d'allargament. Però a l'assaig Charpy arribava als 20 J a **32 °C** en la direcció longitudinal i a **56 °C** en la transversal, mentre que un A36 modern ho fa a **−27 °C**; i l'aigua era a **−2 °C** (Felkins, Leighly i Jankovic, *JOM*, 1998). La causa era una composició amb molt sofre i poc manganès. Ara bé, cal explicar-ho amb matisos: era un acer correcte **per a l'època**, i l'estudi del NIST (Foecke, 1998) apunta que la fragilitat va pesar més en el trencament final que en l'impacte, i que els **reblons**, amb massa escòria, són el factor metal·lúrgic més probable. És un exemple perfecte de debat científic obert.

::: {custom-style="Memoria"}
**◆ Com es llegeix S355J2:** **S** = acer estructural; **355** = límit elàstic mínim en MPa; **J2** = absorbeix com a mínim **27 J a −20 °C**. JR vol dir 27 J a 20 °C, i J0, a 0 °C (EN 10025-2, 2019). El nom de l'acer és el resultat de dos assaigs.
:::

## 5.2 Fatiga

La **fatiga** és el trencament per càrregues repetides, fins i tot per sota del límit elàstic. Té tres fases: s'**inicia** una esquerda en un defecte o un canvi de secció, es **propaga** una mica a cada cicle i, quan la secció que queda ja no pot amb la càrrega, es produeix la **ruptura final**, de cop. A la superfície trencada es distingeixen les dues zones: una de llisa, amb marques com les d'una petxina, i una de granelluda. Els manuals la citen com la causa més freqüent de trencament de peces metàl·liques en servei.

![](img/fatiga.png){width=16.5cm}

L'assaig clàssic és el de **flexió rotativa**: una proveta gira sota una càrrega i cada fibra passa de tracció a compressió a cada volta. Amb moltes provetes i tensions diferents es dibuixa la **corba de Wöhler** o S-N. En els acers, la corba es fa gairebé horitzontal a partir d'uns $10^6$-$10^7$ cicles: és el **límit de fatiga**, d'aproximadament la meitat de $R_m$ en provetes polides. L'alumini no té un límit tan clar, i per això les peces d'avió tenen una **vida** en cicles i es revisen o se substitueixen. El 1954, els accidents dels reactors **Comet** es van explicar per esquerdes de fatiga nascudes a les obertures de la cabina pressuritzada. A la pràctica, es millora amb superfícies polides, arestes arrodonides i tensions de compressió a la superfície (granallat).

**Quants cicles són molts cicles?** Fer el càlcul en veu alta ajuda a entendre la fatiga. L'eix d'un motor que gira a 1.450 voltes per minut fa $1.450\cdot60\cdot24\approx2{,}1$ milions de cicles **cada dia**: arriba a la zona horitzontal de la corba en una jornada. La roda d'un cotxe que recorre 200.000 km, amb uns 2 m de perímetre, fa 100 milions de voltes. En canvi, la cabina d'un avió només es pressuritza una vegada per vol, i en tota la seva vida en farà unes desenes de milers: són pocs cicles, però amb tensions altes. El disseny és diferent en cada cas, i la corba de Wöhler diu a quina part de la gràfica som.

## 5.3 Fluència lenta

La **fluència lenta** (termofluència, o *creep* en anglès) és la deformació progressiva sota una càrrega constant. És important quan la temperatura absoluta supera aproximadament el **40 % de la de fusió**. Per a l'acer, això és per sobre d'uns 400 °C (calderes, turbines); per al plom i molts plàstics, a **temperatura ambient**: les canonades antigues de plom es corben amb els anys, i un prestatge de plàstic carregat, també. L'assaig manté càrrega i temperatura constants durant milers d'hores i mesura la deformació en tres etapes: primària, secundària (velocitat constant) i terciària, que acaba en trencament.

La mecànica de la fractura completa el quadre amb la **tenacitat a la fractura** $K_{Ic}$, que diu quina mida d'esquerda pot tolerar una peça. És el fonament del disseny aeronàutic actual: no se suposa que la peça és perfecta, sinó que té una esquerda que encara no hem vist.

# ![](img/ic_lupa_D.png){height=0.55cm} 6 · Assaigs tecnològics, no destructius i fiabilitat

::: {custom-style="Clau"}
**★ En una línia:** els assaigs **tecnològics** diuen si el material aguantarà el procés (sí o no); els **no destructius** (NDT) busquen defectes en la peça acabada; i cap assaig dona un valor exacte, sinó una **distribució**.
:::

## 6.1 Assaigs tecnològics

Reprodueixen l'operació de taller. El **plegat** (ISO 7438) doblega una proveta al voltant d'un mandrí i comprova si la cara exterior s'esquerda; es demana sempre a les soldadures i a l'acer d'armar. L'**embotició** o assaig Erichsen (ISO 20482) empeny un punxó esfèric contra una xapa fins que surt la primera esquerda, i la fondària en mil·límetres és el resultat: és el que interessa a qui fabrica llaunes o portes de cotxe. L'assaig **Jominy** (ISO 642) refreda una proveta per un extrem i en mesura la duresa al llarg per saber la **templabilitat**. La **prova de l'espurna** identifica acers pel dibuix de les espurnes a l'esmeriladora. I en plàstics, l'**índex de fluïdesa** (ISO 1133) diu quants grams surten per un forat en 10 minuts, dada essencial per injectar o per fer filament reciclat.

La **metal·lografia** també forma part de la caracterització: es talla una mostra, es poleix fins que és un mirall, s'ataca amb un àcid suau i s'observa al microscopi. S'hi veuen els grans, les fases (ferrita, perlita, martensita) i les inclusions, i s'hi llegeix la història tèrmica de la peça (temes 38 i 41).

## 6.2 Assaigs no destructius

Un NDT no dona una propietat, sinó una resposta: **hi ha un defecte, és aquí i fa aquesta mida**. Els **líquids penetrants** són el mètode més econòmic: s'aplica un líquid vermell, s'eixuga, s'hi posa un revelador blanc i l'esquerda sagna. Les **partícules magnètiques** s'amunteguen on el camp s'escapa per una esquerda, però només en ferromagnètics. Els **corrents induïts** detecten canvis en conductors i són l'eina habitual en fuselatges. La **radiografia** mostra porus i soldadures defectuoses; exigeix protecció radiològica i personal autoritzat. Els operadors es certifiquen per nivells segons la norma ISO 9712.

![](img/ndt.png){width=16cm}

Els **ultrasons** funcionen com el sonar: s'envia un pols i es mesura quant triga a tornar l'eco. Si $v$ és la velocitat del so al material, la fondària és $e=\dfrac{v\,t}{2}$. En acer, amb $v\approx5.900$ m/s, l'eco del fons d'una planxa de 20 mm torna en 6,8 μs; si en surt un altre a 3,4 μs, hi ha un defecte a 10 mm. És el mateix principi que el sensor HC-SR04 que l'alumnat fa servir amb Arduino, amb una freqüència molt més alta.

## 6.3 Quant ens podem refiar d'una dada?

Si assagem deu provetes «iguals», sortiran deu resultats. La dispersió ve del material, de la preparació de la proveta, de la màquina i de l'operador. Per això els valors de càlcul no són mitjanes, sinó **valors característics**: el que supera el **95 %** de les provetes. Si els resultats segueixen una distribució normal, $f_k=f_m-1{,}645\,s$, on $f_m$ és la mitjana. Un formigó amb una mitjana de 33 MPa i una desviació estàndard de 4,9 MPa té $f_{ck}=33-1{,}645\cdot4{,}9=25$ MPa: és un C25. En ceràmica i vidre, on mana el defecte més gros, la dispersió és tan alta que s'utilitza la distribució de **Weibull**, la de l'anella més feble de la cadena.

**Exemple de tria de l'assaig.** Un taller rep una remesa d'eixos i sospita que no han estat trempats. No cal trencar-ne cap: una mesura Rockwell C de 20 segons ho aclareix. Si, en canvi, el que es vol saber és si un eix en servei té una esquerda, la duresa no hi diu res i calen partícules magnètiques o ultrasons. I si el client demana un certificat de resistència, cal una proveta de tracció de la mateixa colada. **La pregunta decideix l'assaig**, i no al revés.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Arriba al laboratori una barra d'acer sense certificat i sospitem que és un S355J2. Fem tres assaigs. **Tracció:** proveta de $d_0=10$ mm i $L_0=50$ mm; a 15,7 kN l'extensòmetre marca 0,0476 mm; la fluència comença a 28,3 kN; la força màxima és de 41,6 kN; després de trencar-la, $L_u=63$ mm i $d_u=6{,}2$ mm. **Brinell:** bola de 10 mm, 29.420 N, empremta de 4,8 mm. **Charpy a −20 °C:** pèndol de 22 kg que cau des d'1,39 m i puja fins a 0,93 m. Calcula les propietats i digues si l'acer és compatible amb l'S355J2: $R_{eH}\ge355$ MPa, $R_m$ entre 470 i 630 MPa, $A\ge22$ % i $KV_2\ge27$ J a −20 °C (EN 10025-2, 2019).
:::

**(a) Tracció.** Secció: $S_0=\dfrac{\pi\cdot10^2}{4}=78{,}54$ mm². Rigidesa: $\sigma=\dfrac{15.700}{78{,}54}=199{,}9$ MPa, $\varepsilon=\dfrac{0{,}0476}{50}=9{,}52\cdot10^{-4}$ i $E=\dfrac{\sigma}{\varepsilon}=210.000$ MPa: és acer. Límit elàstic: $R_{eH}=\dfrac{28.300}{78{,}54}=360$ MPa. Resistència: $R_m=\dfrac{41.600}{78{,}54}=530$ MPa. Allargament: $A=\dfrac{63-50}{50}=26$ %. Estricció: $Z=1-\dfrac{6{,}2^2}{10^2}=61{,}6$ %.

**(b) Brinell.** $HBW=\dfrac{0{,}102\cdot2\cdot29.420}{\pi\cdot10\,(10-\sqrt{100-4{,}8^2})}=156$. Estimació de la resistència: $3{,}4\cdot156\approx530$ MPa, que coincideix amb la tracció.

**(c) Charpy.** $K=22\cdot9{,}81\cdot(1{,}39-0{,}93)=99$ J. La resiliència és $KCV=99/0{,}8=124$ J/cm². La velocitat d'impacte, $v=\sqrt{2gH}=5{,}2$ m/s.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** l'acer és **compatible** amb un S355J2, i ho sabem per tres camins independents. Però «compatible» no vol dir «certificat»: el límit elàstic hi passa just (360 enfront de 355 MPa) i una sola proveta no és una mostra. Caldria assajar-ne més i fer una anàlisi química.
:::

**Variant per a l'ESO (la tira de bossa).** Es talla una tira de bossa de plàstic de 20 mm d'ample i 0,05 mm de gruix. La secció és $20\cdot0{,}05=1$ mm², i aquí hi ha la gràcia: **cada newton de càrrega és un megapascal de tensió**. S'hi penja una galleda i s'hi afegeix aigua de 100 en 100 mL (prop d'1 N cada vegada), i s'anota la longitud. Si una tira de 100 mm arriba a 135 mm just abans de trencar-se amb 1,4 kg, l'alumnat calcula una resistència d'uns 14 MPa i un allargament del 35 %, i dibuixa la gràfica. (Les xifres són d'exemple: cada bossa donarà les seves.)

**Variant per a batxillerat (Vickers i energia).** Una peça assajada amb 30 kgf (294,2 N) deixa una empremta amb diagonals de 0,42 i 0,44 mm. La mitjana és 0,43 mm i $HV=\dfrac{0{,}1891\cdot294{,}2}{0{,}43^2}=301$: s'escriu **301 HV 30**. Tornant a l'acer de l'exemple, l'energia elàstica que pot retornar és $U_r=\dfrac{360^2}{2\cdot210.000}=0{,}31$ MJ/m³. La que absorbeix fins a trencar-se, aproximant l'àrea per un trapezi, és $\dfrac{360+530}{2}\cdot0{,}26=116$ MJ/m³: **unes 375 vegades més**. Aquesta és la diferència entre una molla, que ha de retornar energia, i la zona deformable d'un cotxe, que l'ha d'absorbir.

**I per dissenyar?** Amb aquest acer volem penjar una càrrega d'un tirant de 20 mm de diàmetre i 2 m de llarg, amb un coeficient de seguretat 2 respecte del límit elàstic. La tensió admissible és de 180 MPa, la càrrega màxima, $F=180\cdot314{,}2=56{,}5$ kN, i l'allargament, $\Delta L=\dfrac{180\cdot2.000}{210.000}=1{,}7$ mm. Així es tanca el cercle: l'assaig dona la dada, i la dada, la mida de la peça (tema 43).

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · Els assaigs avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Acer brut produït el 2025 | **1.803,8 Mt** als 70 països que informen | worldsteel (2026) |
| Norma de tracció | **ISO 6892-1:2019**, revisada i confirmada el 2025 | ISO (2025) |
| Norma Charpy | **ISO 148-1:2016**; la nova edició era en fase d'esborrany final l'agost del 2026 | ISO (2026) |
| Norma Brinell | **ISO 6506-1:2014**, vigent i marcada per revisar | ISO (2026) |
| Acer S355J2 | $R_{eH}\ge355$ MPa (fins a 16 mm); $KV_2\ge27$ J a −20 °C | EN 10025-2 (2019) |
| Acer del Titanic | 20 J a **32 °C** (longitudinal) i **56 °C** (transversal); A36 modern, a −27 °C | Felkins i altres, *JOM* (1998) |

El missatge per al tribunal és que les fórmules són centenàries, però la manera d'assajar canvia. Les màquines controlen la velocitat de deformació en llaç tancat; la **correlació digital d'imatges** segueix amb una càmera un patró de punts pintat sobre la proveta i en dibuixa el mapa de deformacions; la **tomografia** de raigs X permet veure els porus interiors d'una peça impresa en 3D; i els sensors instal·lats en ponts i aerogeneradors converteixen l'estructura sencera en un assaig continu. A l'aula, una bàscula de maleta digital i la càmera lenta d'un mòbil ja permeten fer una versió modesta d'aquestes tècniques.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «La bossa a prova» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE1**, **crit. 1.2**: analitzar productes d'ús habitual. **CE3**, **crit. 3.1**: fabricar objectes conformant materials, amb instruments de mesura i seguretat; **crit. 3.2**: avaluar el resultat amb observació i mesura. **CE7**, **crit. 7.3**: valorar l'economia circular | Bloc *Procés de resolució de problemes i de projectes*: característiques dels materials d'ús tecnològic i el seu impacte ambiental; eines i tècniques de manipulació i mecanització |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE2**, **crit. 2.2**: comparar i seleccionar materials, tradicionals o nous, segons les característiques tècniques i la sostenibilitat | Bloc *Materials i fabricació*: materials tècnics i nous materials, classificació, selecció i aplicacions |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE2**, **crit. 2.1**: analitzar la idoneïtat dels materials a partir de l'estructura interna, les propietats i els tractaments de millora | Bloc *Materials i fabricació*: **estructura interna, propietats i procediments d'assaig** |

A 2n de batxillerat, doncs, el tema és currículum literal, i l'assaig de tracció i les dureses són exercicis habituals de les PAU. **Interdisciplinarietat:** Matemàtiques (pendent, àrea sota una corba, mitjana i desviació, distribució normal), Física i Química (energia potencial, enllaç, oxidació) i Llengua (l'informe tècnic).

## 9.2 Mini situació d'aprenentatge: «La bossa a prova» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 6 sessions):** les parades del mercat de Caldes volen triar una sola bossa. Quina recomanaries: plàstic convencional, plàstic reciclat, compostable o paper? Cada grup construeix una màquina de tracció casolana, assaja els quatre materials i redacta un informe amb dades.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|------------|------------------------------------------------|----------------|
| 1 Repte | Recullen bosses, en llegeixen els símbols i decideixen què vol dir «bona bossa» | CE1, crit. 1.2 |
| 2 Observar | Descriuen propietats amb els sentits, mesuren el gruix (10 capes amb el peu de rei) i escriuen una predicció | CE1, crit. 1.2 |
| 3 Construir | Munten el suport de fusta amb pinces, regle i galleda; acorden la «norma» de la classe (amplada, llargada, ritme) | CE3, crit. 3.1 |
| 4 Assajar | Trenquen 5 provetes per material, en sec i en humit; full de càlcul, mitjana, rang i gràfica | CE3, crit. 3.2 |
| 5 Decidir | Informe d'una pàgina que combina resistència, preu, reutilització i residu, i presentació | CE7, crit. 7.3 |

El moment clau és la fase 3: quan dos grups obtenen resultats molt diferents amb la mateixa bossa, descobreixen que un havia tallat les tires amb les vores esquinçades o hi abocava l'aigua de cop. Aleshores **són ells qui demanen una norma**. A més, si tallen tires en les dues direccions de la bossa, veuran que el plàstic no resisteix igual: és l'anisotropia, sense haver-ne dit el nom.

**Avaluació:** rúbrica de les CE1 i CE3 (qualitat del muntatge, repetició de les mesures, gràfica i justificació de la tria), coavaluació del protocol i un diari de taller. No s'avalua si «l'encerten», perquè no hi ha una única resposta: una bossa molt resistent pot ser una mala tria si es llença després d'un sol ús. **DUA:** protocol amb fotografies, plantilla de full de càlcul amb tres nivells de bastida, rols rotatius (muntatge, mesura, registre, portaveu) i informe escrit, oral o en vídeo. **Ampliació:** provetes impreses en 3D dretes i ajagudes per comparar l'adherència entre capes, o un pèndol de xoc amb un transportador d'angles.

**Concepcions alternatives que cal fer aflorar.** Molt alumnat pensa que «dur», «fort» i «resistent» són sinònims; que el que s'estira molt és «més elàstic»; que un material més gruixut és un material més resistent, sense separar la peça del material; i que una mesura única és «la bona». La fase 2 les fa sortir amb les prediccions, i la divisió per la secció, amb la tira d'1 mm², ajuda a entendre que la **tensió** parla del material i la **força**, de la peça.

**Progressió per cursos.** A 1r i 2n d'ESO es classifiquen materials i es comparen propietats amb proves senzilles (ratllar, flotar, conduir, doblegar). A 3r es quantifica la força i l'allargament. A 4t (Tecnologia) es trien materials per a un producte i s'analitza el seu cicle de vida. A Tecnologia i Enginyeria II es formalitzen la corba tensió-deformació, les dureses i la resiliència, amb problemes de tipus PAU. Per a un grup amb interès matemàtic, l'àrea sota la corba és una bona excusa per parlar d'integrals amb sentit.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** tot el que es trenca sota tensió pot saltar: **ulleres de protecció** per a tothom, pantalla transparent si s'assagen fils metàl·lics o llistons, i la galleda a pocs centímetres de terra, amb els peus lluny. Els assaigs amb vidre o ceràmica es veuen en vídeo, no es fan. Aigua lluny dels endolls i terra eixut. Els assaigs amb flama per identificar plàstics **no** es fan a classe: desprenen gasos tòxics. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball) i normes d'aula-taller del centre (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Una propietat és una resposta del material i un assaig és la pregunta ben feta. La **tracció** diu com es deforma i quan cedeix; la **duresa**, com resisteix la superfície; el **Charpy**, si aguanta un cop en fred; la **fatiga** i la **fluència lenta**, si aguantarà el pas del temps; i els **no destructius**, si la peça que tenim a les mans té un defecte. No hi ha materials bons o dolents: hi ha materials **adequats** a una funció, i ho sabem perquè els hem assajat.
:::

El tema connecta amb gairebé tot el temari: amb els esforços i les estructures (43 i 44), que necessiten $E$ i el límit elàstic; amb els materials concrets (30-41), que es descriuen amb aquestes propietats; amb la mesura i l'error (42); i amb el disseny i el control de qualitat (10). I, sobretot, dona a l'alumnat una eina de ciutadania: demanar la dada i preguntar com s'ha obtingut.

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** worldsteel, nota de premsa del 23/01/2026 sobre la producció d'acer del 2025 · K. Felkins, H. P. Leighly i A. Jankovic, «The Royal Mail Ship *Titanic*: Did a Metallurgical Failure Cause a Night to Remember?», *JOM*, 50 (1), 1998 (tms.org) · T. Foecke, *Metallurgy of the RMS Titanic*, NIST-IR 6118 (1998) · ISO, fitxes de les normes 6892-1, 148-1 i 6506-1 (iso.org).

**Normes:** ISO 6892-1:2019 (tracció) · ISO 6506-1:2014 (Brinell) · ISO 6507-1 (Vickers) · ISO 6508-1 (Rockwell) · ISO 18265 (conversió de dureses) · ISO 148-1:2016 (Charpy) · ISO 7438 (plegat) · ISO 20482 (Erichsen) · ISO 642 (Jominy) · ISO 527 i ISO 1133 (plàstics) · ISO 9227 (boira salina) · ISO 9712 (personal d'NDT) · EN 12390-3 (formigó) · EN 13501-1 (foc) · EN 10025-2:2019 (acers estructurals) · UNE-EN 338:2016 (fusta).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Llibres:** Callister i Rethwisch, *Ciencia e ingeniería de los materiales* (Reverté) · Ashby, *Materials Selection in Mechanical Design* (Butterworth-Heinemann) · Askeland, *Ciencia e ingeniería de los materiales* (Cengage) · J. E. Gordon, *The New Science of Strong Materials* (divulgació) · llibres de text de Tecnologia i Enginyeria II · TERMCAT, vocabularis de materials.

**Material base:** Oposinet T1/Tema 29, contrastat amb T4/Tema 29 i T5/Tema 29.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Brinell amb «bola d'acer trempat» i símbol HB (T1, T5) | La bola és de **metall dur** (carbur de tungstè) i el símbol és **HBW** (ISO 6506-1) |
| Rockwell: primera càrrega «de 70 kg» (T1) | La precàrrega és de **10 kgf** (98,07 N); les totals són 100 (B) i 150 kgf (C) |
| La resiliència és l'«energia potencial del xoc» dividida per la secció (T1) | És l'energia **absorbida**: la diferència $m\,g\,(H-h)$, no tota la del pèndol |
| Resultats en kp/cm² i kg/mm² (tots) | Sistema tècnic, fora d'ús legal: **MPa** = N/mm² (1 kgf/mm² = 9,81 MPa) |
| Una espelma és «autoextingible» (T1) | L'espelma continua cremant sola. Avui es fan servir les **euroclasses** A1-F (EN 13501-1) |
| L'assaig Shore és el rebot d'un percussor i s'aplica a plàstics (T5) | Barreja dos assaigs: l'**escleroscopi** (rebot, metalls) i el **durímetre** Shore A/D (penetració amb molla, gomes i plàstics) |
| Calor latent: $Q=C_e\,m\,(T_f-T_i)$ (T5) | Aquesta és la calor **sensible**. La latent és $Q=m\,L_f$, a temperatura constant |
| La xarxa transmet la calor per «fotons» (T4) | Per **fonons**, les vibracions de la xarxa |
| Els materials fràgils «són poc interessants per a la indústria» (T4) | Ceràmica, vidre, formigó i fosa són fràgils i imprescindibles: es fan treballar a **compressió** |

## 12.2 Reaprofitament per a altres temes

**38:** designacions com S355J2, transició dúctil-fràgil i carboni equivalent. **41:** dureses, Jominy i cadena estructura-procés-propietats. **30, 32, 34 i 36:** famílies de propietats, parelles i la SA de la bossa. **42:** aparells i valor característic. **43 i 44:** corba de tracció. Icones noves al kit: proveta, duresa, pèndol i lupa.
