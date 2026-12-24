# Tema 45 · Dossier de consulta

*Mecanismes de transmissió i transformació de moviments · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 30 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «M-P-T-T-E-A».** **M**agnituds (i, parell, potència) → **P**alanques i politges → **T**ransmissió circular (corretja, cadena, engranatges, sense fi) → **T**ransformació (cremallera, cargol, biela, lleva) → **E**xemple (la porta corredissa) → **A**vui i **A**ula. Imagina una bicicleta: el pedal és una palanca, la cadena transmet, el canvi fa de tren i el fre és una palanca que estira un cable.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un mecanisme no crea energia: només canvia la manera com arriba.* Entre el motor i el receptor, el mecanisme **adapta el moviment** (velocitat, sentit, tipus) i **adapta la força** (parell), amb una regla que no falla: si la potència es conserva, $P=T\cdot\omega$, el que guanyes en força ho perds en velocitat.
:::

Un **mecanisme** és un conjunt d'elements rígids o flexibles, units entre ells, que transmet moviment i força des d'un **element motor** (el que rep l'energia: una mà, un pedal, un motor elèctric o tèrmic) fins a un **element receptor** (el que fa la feina: una roda, una broca, un èmbol). Una **màquina** és el conjunt més gran: inclou el motor, els mecanismes, l'estructura que els suporta i, avui, el control. Els motors gairebé sempre donen el mateix tipus de moviment, un gir ràpid i amb poc parell; els receptors en demanen de molt diversos. Els mecanismes fan de traductor entre tots dos.

Hi ha dues grans famílies. Els mecanismes de **transmissió** porten el moviment d'un lloc a un altre sense canviar-ne el tipus: de gir a gir (engranatges, corretges, cadenes) o de desplaçament a desplaçament (palanques i politges). Els de **transformació** canvien el tipus de moviment: de gir a rectilini (pinyó-cremallera, cargol-femella), de gir a vaivé (biela-manovella, lleva, excèntrica) o de gir continu a gir a batzegades (creu de Malta). Aquesta classificació és la columna vertebral de l'exposició.

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** Arquimedes (s. III aC) ja va estudiar la palanca, el polipast i el cargol. El **mecanisme d'Anticitera** (s. II-I aC), trobat en un naufragi grec, és un calculador astronòmic amb desenes de rodes dentades. A l'edat mitjana, els molins i els rellotges mecànics van popularitzar els engranatges. Leonardo da Vinci en va dibuixar centenars de variants. James Watt va patentar el 1781 l'engranatge **sol i planeta** per convertir el vaivé de la màquina de vapor en gir, i el segle XIX va convertir l'estudi dels mecanismes en ciència: Franz Reuleaux en va publicar la cinemàtica teòrica (1875) i Franz Grashof hi va afegir la regla dels quadrilàters (1883). Avui, el disseny és digital: els engranatges es calculen amb normes ISO i es fabriquen amb impressió 3D en una aula de secundària.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Cada robot industrial porta un reductor a cada articulació, i el 2024 se'n van instal·lar **542.076** al món, més del doble que deu anys abans (IFR, 2025). El cotxe elèctric ha canviat la caixa de canvis per **un sol reductor fix de 9,03:1** (Tesla, 2026). I un aerogenerador clàssic necessita una **multiplicadora de 97:1** per passar de 12 voltes per minut del rotor a més de 1.100 al generador (NREL, 2009). Els mecanismes no són una cosa antiga: són a l'interior de tota la tecnologia que movem.
:::

# ![](img/ic_gir_D.png){height=0.55cm} 2 · Magnituds bàsiques i relació de transmissió ★

::: {custom-style="Clau"}
**★ En una línia:** la **relació de transmissió** és $i=n_1/n_2$ (entrada entre sortida). Si $i>1$ el mecanisme és **reductor** (surt més lent i amb més parell); si $i<1$ és **multiplicador**. En un mecanisme ideal la potència es conserva: $T_2=T_1\cdot i$.
:::

## 2.1 Moviment, velocitat i parell

En un gir es treballa amb la **velocitat angular** $\omega$ (rad/s) o amb la **velocitat de rotació** $n$ (min⁻¹, el que el carrer anomena rpm), relacionades per $\omega=\dfrac{2\pi n}{60}$. Un punt a distància $r$ de l'eix es mou amb una **velocitat lineal** $v=\omega\,r$. La «força» d'un gir és el **parell** o moment, $T=F\cdot r$ (N·m), i la **potència** és el producte de parell i velocitat angular:

$$P=T\cdot\omega \;;\;\; P=F\cdot v \;;\;\; \eta=\frac{P_\text{sortida}}{P_\text{entrada}}$$

## 2.2 La relació de transmissió

Quan dues rodes estan en contacte sense lliscar, el punt de contacte té la mateixa velocitat lineal a les dues: $\omega_1 r_1=\omega_2 r_2$. D'aquí surten totes les fórmules del tema:

$$i=\frac{n_1}{n_2}=\frac{D_2}{D_1}=\frac{z_2}{z_1} \;;\;\; T_2=T_1\cdot i\cdot\eta$$

En un **tren** de diverses etapes, les relacions es multipliquen: $i_\text{total}=i_1\cdot i_2\cdots i_k$, i els rendiments també: $\eta_\text{total}=\eta_1\cdot\eta_2\cdots\eta_k$. És el mateix «producte de rendiments» de les cadenes energètiques del tema 1.

**On va la potència perduda.** En un mecanisme real, la diferència entre la potència d'entrada i la de sortida es converteix en **calor**, i una mica en soroll i vibració: fregament entre dents, a les rodes de fricció i als coixinets, histèresi de la goma de les corretges i batuda de l'oli. No és un detall: un reductor de sense fi de 2 kW amb un rendiment del 70 % ha de dissipar 600 W, com una estufa petita, i per això porta aletes i de vegades un ventilador. Quan el rendiment és baix, el problema no és només el consum, sinó l'escalfament de la caixa i la degradació del lubricant.

**Inèrcia i arrencada.** Les fórmules anteriors són de règim permanent. Per accelerar, el motor ha de donar, a més, el parell necessari per vèncer la **inèrcia** de les peces que giren, $T=J\,\alpha$. Un reductor fa que el motor «vegi» la inèrcia de la càrrega dividida pel quadrat de la relació, $J/i^2$: per això un motor petit amb un reductor gran arrenca amb facilitat una càrrega pesant. És el mateix motiu pel qual una bicicleta arrenca millor en una marxa curta.

::: {custom-style="Alerta"}
**⚠ Compte amb la convenció.** Alguns llibres de text d'ESO defineixen la relació al revés, $i=n_2/n_1$ (sortida entre entrada), i llavors un reductor té $i<1$. Totes dues són correctes si es diuen. Al tribunal, **defineix-la abans de fer-la servir** i no la canviïs a mitja exposició.
:::

![](img/escala.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Truc per no equivocar-se mai:** la roda **petita** sempre gira **més de pressa**, i la **gran** sempre fa **més parell**. Si un resultat diu el contrari, el càlcul està malament. I el producte $n\cdot z$ (o $n\cdot D$) és el mateix a les dues rodes.
:::

# ![](img/ic_palanca_D.png){height=0.55cm} 3 · Transmissió lineal: palanques i politges

::: {custom-style="Clau"}
**★ En una línia:** la **palanca** equilibra moments respecte del fulcre, $F\cdot b_F=R\cdot b_R$, i té tres gèneres segons quin element queda al mig; les **politges** canvien la direcció (fixa) o divideixen la força (mòbil), i un polipast amb $n$ politges mòbils redueix la força a $R/2n$.
:::

## 3.1 La palanca

La palanca és una barra rígida que gira al voltant d'un punt fix, el **fulcre**. Si està en equilibri, el moment de la força aplicada iguala el de la resistència: $F\cdot b_F=R\cdot b_R$, on $b$ és el braç (distància perpendicular al fulcre). L'**avantatge mecànic** és $R/F=b_F/b_R$. El preu, sempre: l'extrem de la força recorre una distància més gran en la mateixa proporció, de manera que el treball $F\cdot s$ és el mateix a totes dues bandes. Això és la llei de conservació de l'energia en versió de taller.

![](img/palanques.png){width=16.5cm}

Els tres **gèneres** depenen de què queda al mig. En el **primer** gènere (fulcre al mig: balança, tisores, alicates, balancí) la palanca pot multiplicar o reduir la força segons els braços. En el **segon** (resistència al mig: carretó, trencanous, obreampolles) sempre multiplica la força. En el **tercer** (força al mig: pinces de depilar, el braç humà, una canya de pescar) sempre la redueix, però amplifica el recorregut i la velocitat. Moltes eines són **palanques dobles** articulades (tisores, alicates), i el cos humà n'és un catàleg: el colze és de tercer gènere, i posar-se de puntetes és de segon. Un exemple numèric fa veure el preu del tercer gènere: el bíceps s'insereix a uns 4 cm del colze i la mà és a uns 35 cm. Per aguantar una bossa de 50 N amb l'avantbraç horitzontal, el múscul ha de fer $50\cdot35/4\approx440$ N, gairebé nou vegades més. A canvi, la mà es mou nou vegades més de pressa que el punt on estira el múscul, i això és el que permet llançar una pilota. És un bon exemple per a l'ESO, perquè connecta la tecnologia amb el propi cos i amb l'Educació Física.

## 3.2 Politges, polipasts i torns

Una **politja fixa** només canvia la direcció de la força: $F=R$, però és més còmode estirar cap avall. Una **politja mòbil** penja de dos trams de corda, cadascun en suporta la meitat i $F=R/2$; a canvi, la corda corre el doble. El **polipast** combina politges fixes i mòbils: amb $n$ mòbils, $F=R/2n$ en el cas ideal, i en general la força és el pes dividit pel nombre de trams que sostenen la càrrega. El **torn** és una palanca que gira: una manovella de radi $R_m$ i un tambor de radi $r$, $F\cdot R_m=R\cdot r$. És el principi del cabrestant, del pou i de la grua de taller. Les grues torre de les obres combinen totes dues idees: el carro porta un polipast de diversos ramals per multiplicar la força, i el cable s'enrotlla en un torn mogut per un motor i un reductor. Quan la grua treballa amb molta càrrega, el gruista passa a més ramals i la càrrega puja més a poc a poc, exactament com prediu la conservació del treball.

::: {custom-style="Alerta"}
**⚠ No diguis que el polipast «estalvia energia».** Estalvia força, no treball. A més, cada politja té fregament: un polipast real de quatre trams no divideix la força per 4, sinó per una mica menys.
:::

# ![](img/ic_engranatge_D.png){height=0.55cm} 4 · Transmissió de gir a gir ★

::: {custom-style="Clau"}
**★ En una línia:** per contacte directe (**rodes de fricció**, **engranatges**) o per un element intermedi (**corretja**, **cadena**). Els de fricció i la corretja llisquen una mica i fan de fusible; la cadena, la corretja dentada i els engranatges són **síncrons** i mantenen la relació exacta.
:::

## 4.1 Rodes de fricció

Dues rodes que es toquen i s'arrosseguen pel fregament. La força tangencial màxima que poden transmetre és $F_t\le\mu\,N$: depèn de com les premem ($N$) i del material ($\mu$). Són silencioses i, si la càrrega és excessiva, llisquen sense trencar res, però la relació no és exacta i carreguen molt els coixinets. Es fan servir en dinamos de bicicleta, en alguns variadors de velocitat (de disc o de cons) i en trens de rodets de transport. Les rodes **acanalades** i les **còniques** milloren l'adherència o permeten eixos que es tallen. Les dues rodes giren en sentit **contrari**.

## 4.2 Corretges i politges

La **corretja** transmet el gir entre eixos allunyats. La relació és $i=D_2/D_1$ i, amb corretja oberta, totes dues politges giren en el **mateix sentit**; si es creua, s'inverteix el gir. La longitud aproximada d'una corretja oberta amb distància entre centres $C$ és:

$$L\approx 2C+\frac{\pi(D_1+D_2)}{2}+\frac{(D_2-D_1)^2}{4C}$$

Les corretges **planes** van bé a distàncies grans; les **trapezials** (en V) s'encaixen a la gola, fan més força normal i transmeten més potència en menys espai; les **dentades** (síncrones) no llisquen i es fan servir quan cal sincronisme, com la distribució d'un motor de cotxe o els eixos d'una impressora 3D. La corretja absorbeix vibracions i protegeix contra sobrecàrregues, però necessita **tensor** i acaba allargant-se. El **con de politges esglaonades** del trepant de columna és el canvi de velocitat més senzill de l'aula-taller. El pas següent és el **variador continu** (CVT): dues politges de gola en V amb les galtes mòbils, que en apropar-se o separar-se canvien el diàmetre efectiu on treballa la corretja. Com que la corretja manté la longitud, quan una politja creix l'altra s'encongeix i la relació varia sense salts. És el sistema dels escúters i d'alguns cotxes amb canvi automàtic.

## 4.3 Cadenes

La **cadena** de rodets combina la distància de la corretja amb la relació exacta de l'engranatge, $i=z_2/z_1$ (dents dels pinyons). Transmet parells grans, aguanta brutícia i calor, però és sorollosa, necessita lubricació i té un petit efecte de polígon (la velocitat oscil·la en cada dent). És l'estrella de la bicicleta, la moto i les cintes transportadores.

## 4.4 Engranatges

Un **engranatge** són dues rodes dentades que encaixen. No hi ha lliscament, la relació és exacta i el rendiment per etapa és molt alt. Totes les rodes que engranen han de tenir el mateix **mòdul** $m$, que és la «mida» del dent:

$$d=m\cdot z \;;\;\; p=\pi\,m \;;\;\; d_e=m(z+2) \;;\;\; a=\frac{m(z_1+z_2)}{2}$$

on $d$ és el diàmetre primitiu, $p$ el pas, $d_e$ el diàmetre exterior i $a$ la distància entre centres. El perfil dels dents és l'**evolvent de cercle**, que manté constant la relació de velocitats encara que la distància entre eixos variï una mica; l'**angle de pressió** normalitzat és de 20°. Dues rodes exteriors giren en sentit **contrari**; una **roda intermèdia** (boja) no canvia la relació però inverteix el sentit.

![](img/engranatges.png){width=16.5cm}

Segons la posició dels eixos, hi ha engranatges **cilíndrics** (eixos paral·lels), de dents rectes o **helicoïdals** (més silenciosos, però fan força axial; els de doble hèlix la compensen); **cònics** (eixos que es tallen, com el diferencial del cotxe o el trepant de mà); i de **cargol sense fi i roda** (eixos que es creuen a 90°). En el sense fi, cada volta del cargol avança tantes dents com **entrades** $e$ té, i per això $i=z/e$: amb un cargol d'una entrada i una roda de 40 dents, $i=40$ en una sola etapa. Si l'angle d'hèlix és petit, el mecanisme és **irreversible** (autoblocant): la roda no pot fer girar el cargol. Per això es fa servir en clavilles de guitarra, portes motoritzades i elevadors. Hi ha una regla pràctica que convé saber: un sense fi és autoblocant, aproximadament, quan la tangent de l'angle d'avanç és més petita que el coeficient de fregament, i en aquest cas el seu rendiment és **inferior al 50 %**. No es pot tenir un sense fi irreversible i eficient alhora.

**Trens d'engranatges.** En un **tren simple** (rodes en fila) només compten la primera i l'última: les intermèdies són boges. En un **tren compost**, dues rodes solidàries en el mateix eix multipliquen les relacions: $i=\dfrac{z_2}{z_1}\cdot\dfrac{z_4}{z_3}$. Els **trens epicicloïdals** (planetaris) tenen un sol, uns satèl·lits, una corona i un portasatèl·lits; bloquejant un d'aquests elements s'obtenen relacions diferents, i són a les caixes de canvi automàtiques, als tornavisos sense fil, a la primera etapa de les multiplicadores eòliques i al **diferencial**, que deixa girar les rodes d'un cotxe a velocitats diferents a les corbes.

**Reductors per a robots.** Els braços robòtics necessiten relacions molt grans (de 50 a 160) en poc espai i sense joc, perquè qualsevol holgura es converteix en error de posició a l'extrem del braç. Els **reductors harmònics**, inventats per C. W. Musser als anys cinquanta, tenen una corona rígida amb dents interiors, una roda flexible amb **dues dents menys** i un generador d'ona el·líptic que la deforma; a cada volta del generador, la roda flexible endarrereix dues dents. Amb 200 dents a la roda flexible, la relació és $200/2=100$ en una sola etapa. Els **reductors cicloïdals** fan una cosa semblant amb un disc de perfil ondulat que rodola dins d'un anell de rodets, i aguanten millor els cops. Són el cor de cada articulació dels robots industrials de l'apartat 7.

![](img/rendiments.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Taula mental de sentits de gir:** fricció i engranatge exterior → **inverteixen**; corretja oberta, cadena i engranatge interior → **mantenen**; roda boja → inverteix, però **no canvia** la relació. Compta les rodes: amb un nombre parell d'engranatges exteriors en fila, l'última gira al revés que la primera.
:::

## 4.5 Quin mecanisme triar

![](img/seleccio.png){width=16.5cm}

La tria d'un mecanisme de transmissió és sempre un compromís entre **distància entre eixos**, **exactitud de la relació**, **potència**, **soroll**, **manteniment** i **cost**. Si els eixos són lluny i no cal sincronisme, la **corretja trapezial** és barata, silenciosa i protegeix el motor contra els cops. Si cal sincronisme amb eixos allunyats (una impressora 3D, la distribució d'un motor), la **corretja dentada**. Si la potència és gran i l'ambient és brut, la **cadena**. Si els eixos són a prop i cal una relació exacta amb molta potència, els **engranatges**, que són els més compactes i eficients però també els més cars de fabricar i els més sorollosos si no són helicoïdals. I si cal una relació molt gran en un sol pas, o que el mecanisme s'aguanti sol, el **sense fi**, a costa del rendiment. Al tribunal, presentar-ho com un problema de disseny amb criteris, i no com un catàleg, és el que distingeix una bona exposició.

**Com fallen els engranatges.** Cada dent és una **biga en voladís** que rep la força tangencial a la punta: si el mòdul és massa petit, el dent es trenca per flexió a la base (és el càlcul de Lewis, de 1892, base de les normes ISO 6336 actuals). Si la pressió de contacte és massa alta, la superfície es fatiga i hi apareixen petits cràters (**pitting**). I si falla la lubricació, els dents es desgasten o s'encolen. Per això els engranatges de potència són d'acer tractat tèrmicament i treballen en bany d'oli, i els de plàstic o impresos en 3D de l'aula només serveixen per a parells petits. Connecta directament amb el tema 43, on la dent és un dels exemples de flexió.

**La bicicleta com a caixa de canvis.** Una bicicleta de carretera amb dos plats (50 i 34 dents) i un pinyó de 11 a 32 dents ofereix relacions de multiplicació entre $50/11=4{,}5$ i $34/32=1{,}06$: la més llarga és més de quatre vegades la més curta. El canvi no modifica la potència que fa el ciclista, sinó com es reparteix entre parell i cadència, i permet mantenir les cames a 80-90 pedalades per minut, on el cos humà és més eficient. És el mateix problema que resol la caixa de canvis d'un cotxe tèrmic, i el que el cotxe elèctric s'estalvia gràcies al parell del motor elèctric a baixa velocitat.

# ![](img/ic_biela_D.png){height=0.55cm} 5 · Transformació del moviment ★

::: {custom-style="Clau"}
**★ En una línia:** **pinyó-cremallera** i **cargol-femella** passen de gir a rectilini continu; **biela-manovella**, **lleva** i **excèntrica**, de gir a vaivé; la **creu de Malta** i el **trinquet**, a moviment intermitent o en un sol sentit.
:::

## 5.1 De gir a rectilini

En el **pinyó-cremallera**, un pinyó de diàmetre primitiu $d$ engrana amb una barra dentada. Cada volta avança la cremallera una longitud $\pi d=z\,p$, i la velocitat és $v=\omega\cdot d/2$. És **reversible**: si empenyem la cremallera, el pinyó gira. Es troba a la direcció dels cotxes, a les portes corredisses, al trepant de columna (per baixar la broca) i a les vies de cremallera, com la de Montserrat i la de Núria.

En el **cargol-femella** (també anomenat **cargol i rosca**), cada volta avança el **pas** $p$ multiplicat pel nombre d'entrades $e$: $a=p\cdot e$. Com que el pas és petit, la reducció és enorme i la força axial, molt gran: és el gat del cotxe, el cargol de banc, el torn i el **cargol de boles** de les màquines CNC i les impressores 3D, que redueix el fregament. Sol ser irreversible, i per això el gat aguanta el cotxe sense frenar. El càlcul surt d'igualar treballs en una volta: $F\cdot a=2\pi\,T\,\eta$. Amb una manovella de 25 cm on es fan 100 N ($T=25$ N·m), un cargol d'una entrada i 4 mm de pas i un rendiment del 30 %, la força que aixeca és $F=2\pi\cdot25\cdot0{,}30/0{,}004\approx11{,}8$ kN, més d'una tona. El rendiment baix és el preu de la irreversibilitat. El **cargol de boles** substitueix el fregament de lliscament per rodolament i supera el 90 %, però llavors és reversible i la màquina necessita un fre.

## 5.2 De gir a vaivé: la biela-manovella

La **manovella** (de radi $r$) gira al voltant d'un eix; la **biela** (de longitud $l$) l'uneix amb un **èmbol** o corredora que es mou endavant i enrere. La **cursa** és $2r$, entre el punt mort superior (PMS) i el punt mort inferior (PMI). Funciona en els dos sentits: en un **motor** d'explosió l'èmbol empeny i la manovella (el cigonyal) gira; en un **compressor** o una bomba, el motor fa girar la manovella i l'èmbol comprimeix. La posició de l'èmbol no és una sinusoide pura: s'hi acosta més com més llarga és la biela. La **velocitat mitjana de l'èmbol** és $v_m=2\,s\,n/60$, amb $s$ la cursa: un motor de moto amb 80 mm de cursa a 6.000 min⁻¹ té $v_m=16$ m/s, i el pistó s'atura i canvia de sentit dues vegades a cada volta. Aquestes acceleracions tan grans són les que limiten la velocitat dels motors alternatius i les que fan que els pistons siguin lleugers.

![](img/biela.png){width=16.5cm}

Variant del mateix mecanisme són el **quadrilàter articulat** (quatre barres articulades), que segons les longituds pot fer manovella-balancí, doble manovella o doble balancí. La **llei de Grashof** diu que hi ha almenys una barra que dona voltes completes si la més curta ($s$) i la més llarga ($l$) compleixen $s+l\le p+q$. És el mecanisme dels eixugaparabrises, de les bicicletes el·líptiques i de molts robots de joguina.

## 5.3 Lleves, excèntriques i intermitents

Una **lleva** és un disc de perfil irregular que, en girar, empeny un **seguidor** (palpador). El perfil decideix la llei de moviment: quant puja, quant s'atura i quan baixa. Les més conegudes obren les vàlvules d'un motor. L'**excèntrica** és la lleva més simple: un disc circular que gira al voltant d'un punt desplaçat una distància $e$ del centre, i dona una cursa de $2e$. La **creu de Malta** converteix un gir continu en girs de 90° separats per aturades (projectors de cinema antics, taules divisores), i el **trinquet** deixa girar en un sentit i bloqueja l'altre (el pinyó lliure de la bicicleta, la clau de carraca). El perfil d'una lleva es dissenya a partir del **diagrama de desplaçament**: un gràfic que diu, per a cada angle de gir, a quina alçada ha d'estar el seguidor. Els trams de pujada, de repòs i de baixada es dibuixen primer i després s'enrotllen al voltant del disc. És un exercici de dibuix tècnic molt adequat per a 4t d'ESO o 1r de batxillerat, i es pot comprovar tallant la lleva amb una talladora làser o imprimint-la en 3D. Als autòmats musicals i a les joguines mecàniques, un conjunt de lleves sobre el mateix eix programa tota una seqüència de moviments: és l'avantpassat mecànic del programa d'un autòmat.

![](img/transformacio.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Error freqüent:** dir que la biela-manovella «transforma l'energia». La transforma en el motor tèrmic (tema 47); el mecanisme només transforma el **tipus de moviment**. I la cremallera no «multiplica la força» per si sola: el que importa és el radi del pinyó.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 6 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una porta corredissa de taller es mou amb un motor de 370 W a 1.400 min⁻¹. El motor mou una corretja trapezial amb politges de 80 i 200 mm ($\eta=0{,}95$), la politja gran fa girar un cargol sense fi d'una entrada que engrana amb una roda de 20 dents ($\eta=0{,}70$), i a l'eix de la roda hi ha un pinyó de 20 dents i mòdul 4 que mou la cremallera de la porta. Calcula: (a) la relació total i la velocitat de cada eix; (b) la velocitat de la porta; (c) el parell al motor i al pinyó, i la força màxima a la cremallera; (d) la longitud de la corretja si els eixos són a 300 mm.
:::

**(a)** Corretja: $i_1=200/80=2{,}5$, $n_2=1.400/2{,}5=560$ min⁻¹. Sense fi: $i_2=20/1=20$, $n_3=560/20=28$ min⁻¹. Total: $i=2{,}5\cdot20=50$.

**(b)** Pinyó: $d=m\cdot z=4\cdot20=80$ mm. $\omega_3=\dfrac{2\pi\cdot28}{60}=2{,}93$ rad/s; $v=\omega_3\cdot\dfrac{d}{2}=2{,}93\cdot0{,}040=0{,}117$ m/s, uns **12 cm/s**.

**(c)** Al motor, $T_1=\dfrac{P}{\omega_1}=\dfrac{370}{146{,}6}=2{,}52$ N·m. Rendiment total: $\eta=0{,}95\cdot0{,}70=0{,}665$, i la potència que arriba al pinyó és $P_3=370\cdot0{,}665=246$ W. Al pinyó, $T_3=T_1\cdot i\cdot\eta=2{,}52\cdot50\cdot0{,}665=83{,}9$ N·m. Força a la cremallera: $F=\dfrac{P_3}{v}=\dfrac{246}{0{,}117}\approx2.100$ N.

**(d)** $L\approx2\cdot300+\dfrac{\pi(80+200)}{2}+\dfrac{(200-80)^2}{4\cdot300}=600+439,8+12,0\approx1.052$ mm.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** el motor fa només 2,5 N·m, però la porta rep 2.100 N perquè la relació de 50 multiplica el parell (i divideix la velocitat). El sense fi en fa la major part de la reducció, però s'hi perd un 30 % de la potència. I amb aquest rendiment **no és autoblocant**: si la porta ha de quedar travada, cal un fre o un sense fi irreversible, que rendiria menys del 50 %. És el compromís típic de disseny: seguretat i compacitat contra rendiment.
:::

**Variant per a l'ESO (la bicicleta).** Un plat de 44 dents i un pinyó d'11 donen $i=11/44=0{,}25$: el mecanisme és **multiplicador** i la roda fa 4 voltes per pedalada. Amb una roda de 0,7 m de diàmetre, cada pedalada avança $4\cdot\pi\cdot0{,}7\approx8{,}8$ m. En una pujada es passa a un plat petit i un pinyó gran: menys metres per pedalada, però menys força a les cames. Conclusió per a l'alumnat: **el canvi no fa més fàcil la pujada; reparteix l'esforç en més pedalades**.

**Variant per a batxillerat (el tren epicicloïdal).** Un tren planetari té un sol de $z_s=20$ dents, tres satèl·lits i una corona de $z_c=60$ dents. La relació entre les velocitats la dona la **fórmula de Willis**, que s'obté mirant el tren des del portasatèl·lits:

$$\frac{n_s-n_p}{n_c-n_p}=-\frac{z_c}{z_s}$$

Si es bloqueja la corona ($n_c=0$) i s'entra pel sol, $n_s-n_p=3\,n_p$, i per tant $n_s=4\,n_p$: el portasatèl·lits gira **4 vegades més a poc a poc**, en el mateix sentit, i $i=1+z_c/z_s=4$. Si es bloqueja el sol i s'entra pel portasatèl·lits, la corona surt multiplicada per $1+z_s/z_c=1{,}33$. I si es bloqueja el portasatèl·lits, el tren es comporta com un d'ordinari: la corona gira 3 vegades més a poc a poc, però en sentit contrari. Amb un sol tren i frens que bloquegen un element o un altre, s'obtenen tres relacions diferents: és el principi de la caixa de canvis automàtica.

![](img/planetari.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió de la variant:** el planetari reparteix el parell entre diversos satèl·lits i és molt compacte, amb l'entrada i la sortida en el mateix eix. Per això es troba a la primera etapa de les multiplicadores eòliques, als tornavisos sense fil i als cotxes híbrids, on combina el motor tèrmic i l'elèctric.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 7 · Els mecanismes avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Robots industrials | **542.076** instal·lats el 2024, més del doble que deu anys abans; el 54 % a la Xina | IFR, *World Robotics 2025* (2025) |
| Robots en servei | **4.664.000** el 2024 (+9 %); cada articulació porta un reductor | IFR, 2025 |
| Cotxe elèctric | Transmissió d'**una sola velocitat**, relació fixa **9,03:1** (Model 3) | Tesla, manual del propietari (2026) |
| Aerogenerador de referència | Rotor a **12,1 min⁻¹**, generador a 1.173,7 min⁻¹: multiplicadora de **97:1** | NREL, Jonkman *et al.* (2009) |
| Rendiments típics | Engranatge cilíndric 97-99 % per etapa; sense fi 40-90 % | Budynas i Nisbett (2015); Norton (2020) |

El missatge per al tribunal és que el mecanisme clàssic no ha desaparegut amb l'electrònica, sinó que s'hi ha fusionat. El cotxe elèctric no necessita caixa de canvis perquè el motor dona parell des de zero voltes, però continua necessitant un reductor; els aerogeneradors més grans tendeixen a eliminar la multiplicadora amb generadors de molts pols (*direct drive*), a canvi d'imants de terres rares (tema 49); i els robots i els cobots depenen de reductors compactes de relacions molt grans, com els harmònics i els cicloïdals. A l'aula, el canvi també és d'eines: qualsevol programa de CAD té un generador d'engranatges que, a partir del mòdul i el nombre de dents, dibuixa el perfil d'evolvent, i una impressora 3D el fabrica en una hora. Amb mòduls d'1,5 o 2 mm i PLA, els engranatges impresos funcionen bé en maquetes amb motors petits, i permeten que l'alumnat dissenyi una relació de transmissió concreta en lloc de triar-la d'un kit tancat.

# ![](img/ic_alumnes_D.png){height=0.55cm} 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Una grua per al taller» → avaluació i DUA → seguretat.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o models amb materials, instruments, eines i màquines adequats, aplicant els fonaments d'estructures, **mecanismes**, electricitat i electrònica, amb seguretat. **Criteri 3.2**: avaluar el resultat d'una construcció contrastant-lo amb els requeriments tècnics | Bloc *Procés de resolució de problemes i de projectes*: «anàlisi i disseny de sistemes mecànics bàsics; muntatges físics i/o ús de simuladors» |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE4**, **criteri 4.1**: dissenyar, construir, controlar i/o simular sistemes automàtics programables i robots | Bloc *Operadors tecnològics*: components que compleixen una funció en un mecanisme o una màquina; elements mecànics, electrònics i pneumàtics |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022, consolidat amb el Decret 103/2026) | **CE4**, **criteri 4.1**: experimentar, mesurar, interpretar i resoldre problemes de sistemes d'instal·lacions mecàniques aplicant els fonaments de **mecanismes de transmissió i transformació del moviment**. **Criteri 4.2**: el mateix per als sistemes de suport i d'unió fixos i mòbils | Bloc *Sistemes mecànics*: mecanismes de transmissió i transformació de moviments; suports i unió d'elements mecànics; disseny, càlcul, muntatge i experimentació física o simulada; aplicació pràctica a projectes |

A **Tecnologia i Enginyeria II** els criteris de la CE4 tracten estructures, màquines tèrmiques, pneumàtica, oleohidràulica i electrònica digital: els mecanismes hi arriben com a coneixement previ. **Interdisciplinarietat:** Matemàtiques (proporcionalitat directa i inversa, escala logarítmica, funcions trigonomètriques en la biela), Física i Química (moment d'una força, treball i potència, moviment circular uniforme) i Educació Física (el cos humà com a sistema de palanques). El Decret 103/2026 no modifica les competències ni els criteris de Tecnologia i Enginyeria.

## 8.2 Mini situació d'aprenentatge: «Una grua per al taller» ★

::: {custom-style="Clau"}
**★ Repte (2n d'ESO, 7 sessions):** la grua de joguina del departament no pot aixecar 1 kg: el motor de 6 V s'encalla. L'alumnat ha de dissenyar i construir un tren reductor (i, si cal, un polipast) perquè la grua aixequi la càrrega a una velocitat raonable, i justificar-ho amb càlculs.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Proven la grua i mesuren què passa; predicció escrita: «què cal canviar, el motor o el mecanisme?» | Pensament crític |
| 2 Investigar | Estacions amb palanques, politges i engranatges de LEGO o impresos en 3D; compten voltes i mesuren forces amb un dinamòmetre | CE3, crit. 3.1 |
| 3 Calcular | Relació de transmissió, parell i velocitat; full de càlcul amb diferents combinacions de rodes | Matemàtiques |
| 4 Construir | Tren reductor compost o sense fi, tambor i, si cal, politja mòbil; muntatge a l'aula-taller | CE3, crit. 3.1 |
| 5 Provar | Cronometren la pujada, comparen amb la predicció, milloren i exposen | CE3, crit. 3.2 |

**Avaluació:** rúbrica de la CE3 (funcionament, càlcul justificat, qualitat del muntatge), diari de taller i coavaluació de la prova final, en què la millor grua és la que puja 1 kg un metre amb el millor compromís entre temps i consum. **DUA:** maquetes manipulables i simulador (GeoGebra o un simulador d'engranatges) per a qui necessita veure-ho abans de calcular-ho, fitxes amb tres nivells de bastida, rols rotatius (muntatge, càlcul, mesura, comunicació) i lliurament escrit, oral o en vídeo. Ampliació: dissenyar un engranatge amb CAD i imprimir-lo en 3D.

**Concepcions alternatives que cal fer aflorar.** L'alumnat sol pensar que una roda més gran «va més de pressa», que un mecanisme que multiplica la força «dona energia» i que, si una grua no pot aixecar un pes, la solució sempre és un motor més potent. La fase 1 de la SA les posa sobre la taula amb una predicció escrita, i les estacions de la fase 2 les fan trontollar: compten voltes de rodes de mides diferents, mesuren la força i la distància en una politja mòbil i comproven que el producte $F\cdot s$ es manté. El moment clau és quan descobreixen que la grua aixeca el pes amb el mateix motor, però més a poc a poc.

**Progressió per cursos.** A 1r i 2n d'ESO, palanques, politges i relació de transmissió amb rodes i engranatges, sempre amb maquetes. A 3r, trens d'engranatges i mecanismes de transformació en projectes amb motor. A 4t (Tecnologia), mecanismes integrats en robots i sistemes automàtics programables. A Tecnologia i Enginyeria I, càlcul formal de relacions, parells, potències i rendiments, trens compostos i epicicloïdals, i simulació. La mateixa grua pot servir de fil conductor en diversos cursos, canviant la profunditat del càlcul. **Context local:** la comarca té tradició tèxtil, i les fàbriques funcionaven amb un arbre de transmissió i corretges que repartien el moviment d'una sola màquina de vapor. Una visita al **mNACTEC** de Terrassa, a mitja hora de Caldes de Montbui, permet veure-ho en funcionament.

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** els mecanismes tenen **punts d'atrapament** (on una corretja entra a la politja o dos engranatges es troben): es protegeixen amb carcasses i no es manipulen mai amb el motor alimentat. Cabells recollits, sense mocadors, polseres ni màniga ampla a prop de parts que giren. Les molles i les gomes tensades poden saltar: ulleres de protecció. Les càrregues de prova, petites i a poca alçada. Les màquines del taller amb transmissions (trepant de columna, torn) tenen la tapa de les corretges tancada i s'aturen abans de canviar de velocitat. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball) i normes d'aula-taller del centre (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 9 · Conclusió ★

::: {custom-style="Clau"}
Els mecanismes són el traductor entre el motor i el receptor. N'hi ha que **transmeten** el moviment sense canviar-ne el tipus (palanques, politges, corretges, cadenes, engranatges) i n'hi ha que el **transformen** (cremallera, cargol, biela, lleva). Tots obeeixen la mateixa regla: si la potència es conserva, $P=T\cdot\omega$, la relació de transmissió reparteix l'esforç entre força i velocitat, i el rendiment diu quant se'n perd pel camí. Avui són a l'interior dels robots, dels cotxes elèctrics i dels aerogeneradors.
:::

A l'aula, el tema és la porta d'entrada a la tecnologia «que es mou». Permet treballar la proporcionalitat amb les mans, construir i calcular abans de programar, i entendre per què un motor petit pot aixecar molt de pes si se li dona temps. Connecta amb els temes 43-44 (esforços i estructures), 46 (retenció i lubricació d'eixos), 47-49 (màquines tèrmiques i elèctriques) i 69 (actuadors).

# ![](img/ic_llibre_D.png){height=0.55cm} 10 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** IFR, *World Robotics 2025 – Industrial Robots* i nota de premsa del 25/09/2025 · Tesla, *Model 3 Owner's Manual*, especificacions de la transmissió (edició consultada el 2026) · Jonkman, J. *et al.*, *Definition of a 5-MW Reference Wind Turbine for Offshore System Development*, NREL/TP-500-38060 (2009).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, consolidat amb el Decret 103/2026.

**Normes:** ISO 6336, *Càlcul de la capacitat de càrrega d'engranatges cilíndrics* · ISO 53, *Perfil de referència normalitzat (angle de pressió de 20°)*.

**Llibres:** Budynas i Nisbett, *Diseño en ingeniería mecánica de Shigley* (McGraw-Hill, 2015) · Norton, *Diseño de máquinas* (Pearson, 2020) · Mabie i Reinholtz, *Mecanismos y dinámica de maquinaria* (Limusa) · Reuleaux, *Theoretische Kinematik* (1875) · llibres de text de Tecnologia i Digitalització i de Tecnologia i Enginyeria I · TERMCAT, *Diccionari de l'automoció* i *Vocabulari de mecànica*.

**Recursos per a l'aula:** GeoGebra (biela-manovella i quadrilàter animats) · Tinkercad i qualsevol CAD amb generador d'engranatges per imprimir en 3D · maquetes de LEGO Technic o Meccano · dinamòmetres i tacòmetre del mòbil.

**Material base:** Oposinet T2/Tema 45, contrastat amb T4/Tema 45 (el de T5 és un fitxer buit).

# ![](img/ic_alerta_D.png){height=0.55cm} 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «Teorema de Gashof» (T2) | **Grashof** (Franz Grashof, 1883). I és una condició, no un teorema de classificació complet: $s+l\le p+q$ |
| La corretja és «contacte directe mitjançant òrgans flexibles» (T2, primer paràgraf de l'apartat 2) | És contacte **indirecte**: hi ha un element intermedi. El mateix temari ho diu bé al títol |
| La corretja trapezial «no rellisca» (T2) | Rellisca menys que la plana, però **rellisca**. Només la dentada i la cadena són síncrones |
| «Espesor del diente: suma de la altura del pie y de la cabeza» (T2, repetit) | Això és l'**altura** del dent. L'espessor és l'arc de la circumferència primitiva ocupat pel dent, $s\approx p/2$ |
| El sense fi «només es pot transmetre del cargol a la roda» (T2) | Només si l'angle d'hèlix és prou petit; amb diverses entrades pot ser **reversible** |
| L'índex no inclou palanques, pinyó-cremallera ni cargol-femella (T2, T4) | Són part del tema i surten al currículum d'ESO: s'han d'explicar |
| Sense relació amb la potència ni el rendiment (T2, T4) | El fil del tema és $P=T\cdot\omega$ i $\eta_\text{total}=\prod\eta_k$ |
| Sense cap referència a l'aula (T2, T4) | Cal l'encaix LOMLOE (apartat 8) i una situació d'aprenentatge |

## 11.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **43 Esforços mecànics** | Moment d'una força i palanca (3.1) · dents com a biga en voladís (4.4) |
| **46 Retenció, acoblament i lubricació** | Arbre i eix · trinquet (5.3) · rendiments i fregament (4) · seguretat (8.3) |
| **47 Màquines tèrmiques** | Biela-manovella, cursa, PMS i PMI (5.2) · lleves de distribució (5.3) |
| **48-49 Màquines elèctriques** | $P=T\omega$ (2) · reductors per a motors · multiplicadora eòlica (7) |
| **69 Elements actuants** | Motor + reductor + cremallera o cargol de boles (5.1) · exemple de la porta (6) |
| **71 Treballs pràctics** | Seguretat amb parts mòbils (8.3) · maquetes de mecanismes |
