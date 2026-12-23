# Tema 62 · Dossier de consulta

*Portes lògiques. Tècniques de disseny i simplificació de funcions lògiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «N-P-A-D-S».** **N**umeració (com s'escriu la informació amb 0 i 1) → **P**ortes (les operacions) → **À**lgebra (les regles per calcular-hi) → **D**isseny (de l'enunciat a la funció) → **S**implificació (de la funció al circuit més barat). Primer les paraules (bits i portes), després la gramàtica (Boole) i al final l'art d'escriure curt (simplificar).
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *qualsevol decisió que depèn de condicions de sí o no es pot escriure com una funció lògica, i qualsevol funció lògica es pot construir amb portes.* El camí sempre és el mateix: **problema → taula de veritat → funció → funció simplificada → circuit**. Simplificar no és un exercici d'estètica: cada terme que estalviem són portes, transistors, consum, diners i possibilitats d'error menys.
:::

Un **sistema digital** treballa amb senyals que només poden prendre un nombre finit de valors. En la pràctica en fem servir dos, 0 i 1, perquè és molt fàcil construir components amb dos estats ben diferenciats: un interruptor obert o tancat, un relé, un transistor en tall o en saturació, una tensió baixa o alta. Una **variable lògica** (o booleana) és la que només pot valer 0 o 1, i una **funció lògica** és la que relaciona unes variables d'entrada amb una sortida també binària. Les **portes lògiques** són els circuits que fan les operacions elementals d'aquestes funcions.

El tema té dues meitats. La primera és el **llenguatge**: com representem nombres i informació amb bits, quines operacions tenim (les portes) i quines regles segueixen (l'àlgebra de Boole). La segona és el **mètode**: com passem d'un enunciat a un circuit i com el fem mínim (formes canòniques, Karnaugh, Quine-McCluskey).

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** George **Boole** va publicar *An Investigation of the Laws of Thought* el 1854: una àlgebra per al raonament lògic, sense cap aplicació tècnica. Vuitanta anys més tard, Claude **Shannon** va demostrar (1938) que els circuits de relés i interruptors es podien analitzar i dissenyar amb aquesta àlgebra: va néixer el disseny lògic. El **transistor** (Bell Labs, 1947) i el **circuit integrat** (Kilby, 1958; Noyce, amb el procés planar, 1959) van fer-lo petit i barat. Maurice **Karnaugh** va publicar el seu mapa el 1953, i Quine (1952) i McCluskey (1956), el mètode tabular. Als anys seixanta van arribar les famílies de portes integrades (TTL 74xx i CMOS 4000), el 1971 el primer microprocessador comercial, l'Intel 4004, amb uns 2.300 transistors (Intel, 1971), i el 1985 la primera FPGA. Avui un sol xip d'IA en porta **208.000 milions** (NVIDIA, 2024).

![](img/historia.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Ningú no dissenya un processador amb mapes de Karnaugh, però **tot el que és digital funciona amb aquestes regles**: el mòbil, el cotxe, el PLC d'una fàbrica o l'Arduino de l'aula. A més, el tema és la porta d'entrada a la **programació**: una condició `if (B && D)` és una porta AND, i les lleis de De Morgan s'apliquen igual en un circuit que en una línia de codi. És **pensament computacional** pur.
:::

**Relació amb el currículum.** És saber explícit de Tecnologia de 4t d'ESO (circuits electrònics digitals) i de Tecnologia i Enginyeria II de batxillerat (electrònica digital combinacional, àlgebra de Boole i simplificació). En parlem a l'apartat 9.

# ![](img/ic_binari_D.png){height=0.55cm} 2 · Sistemes de numeració i codis ★

::: {custom-style="Clau"}
**★ En una línia:** un nombre en base $b$ és una suma de xifres per potències de la base. El **binari** (base 2) és el que entén el circuit; l'**hexadecimal** (base 16) i l'**octal** (base 8) són abreviatures del binari, perquè 16 = 2⁴ i 8 = 2³. Els **codis** (BCD, Gray, ASCII, paritat) diuen *què* significa cada combinació de bits.
:::

## 2.1 Sistemes posicionals

En un sistema posicional de base $b$, cada xifra $a_i$ val $a_i\cdot b^i$ segons la seva posició:

$$N=a_n b^n+\dots+a_1 b^1+a_0 b^0+a_{-1}b^{-1}+\dots \;;\;\; 101101_2=32+8+4+1=45$$

- **Binari** (xifres 0 i 1). Cada xifra és un **bit**. 8 bits fan un **byte**.
- **Octal** (0-7). Cada xifra equival exactament a 3 bits.
- **Hexadecimal** (0-9 i A-F). Cada xifra equival a 4 bits (un *nibble*). És el que veiem a les adreces de memòria, als colors web (#1F4E79) o a les adreces MAC.

**Conversions.** De decimal a binari, per **divisions successives per 2** i llegint els residus de baix a dalt (part entera), o per multiplicacions successives per 2 (part fraccionària). De binari a hexadecimal o octal, n'hi ha prou d'**agrupar els bits** de 4 en 4 o de 3 en 3 des de la coma.

![](img/numeracio.png){width=16.5cm}

**Operacions.** La suma binària segueix la taula 0+0 = 0, 0+1 = 1, 1+1 = 10 (és a dir, 0 i me'n porto 1). La resta es fa sumant el **complement a 2** (inverteixo tots els bits i sumo 1): és la manera com els processadors representen els nombres negatius, i per això un circuit sumador serveix també per restar. Fixa't que la xifra de la suma d'un bit, sense el ròssec, és exactament una **XOR**, i el ròssec és una **AND**: és el **semisumador**, que retrobarem al tema 63.

## 2.2 Codis binaris

- **BCD natural (8421).** Cada xifra decimal es codifica amb 4 bits: 45 = 0100 0101. Se'n fan servir 10 combinacions de les 16 possibles; les altres sis (1010-1111) no poden aparèixer, i això dona **indiferències** per simplificar (apartat 6). Variants: **Aiken 2421** i **Excés 3** (BCD + 3), autocomplementaris.
- **Gray.** Entre dos valors consecutius només canvia **un bit**. S'usa als encoders de posició (un error de lectura només desplaça una posició) i és l'ordre de les files i les columnes del **mapa de Karnaugh**. Del binari al Gray: el primer bit es copia i cada un dels altres és la XOR del bit binari i el de la seva esquerra.
- **ASCII.** Codi alfanumèric de 7 bits (128 caràcters): «A» = 65 = 1000001. Avui el text es codifica en **Unicode** (UTF-8), compatible amb l'ASCII als primers 128 caràcters.
- **Codis detectors i correctors d'errors.** El **bit de paritat** fa que el nombre d'uns sigui parell (o senar): detecta un error simple, i es calcula amb una cadena de XOR. El **codi de Hamming** afegeix diversos bits de paritat i permet corregir-lo.

![](img/potencies.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Truc de les potències:** 2¹⁰ = 1.024 ≈ mil. Per tant, 20 bits ≈ un milió, 30 bits ≈ mil milions i 32 bits ≈ 4.300 milions. Cada bit més **duplica** les combinacions: amb $n$ variables la taula de veritat té $2^n$ files.
:::

# ![](img/ic_porta_D.png){height=0.55cm} 3 · Portes lògiques ★

::: {custom-style="Clau"}
**★ En una línia:** hi ha tres operacions bàsiques, **NOT** (negació), **AND** (producte lògic: surt 1 si *totes* les entrades són 1) i **OR** (suma lògica: surt 1 si *alguna* entrada és 1), i quatre de derivades, **NAND**, **NOR**, **XOR** i **XNOR**. La NAND i la NOR són **universals**: amb una sola d'elles es pot fer qualsevol circuit.
:::

## 3.1 Les set portes

Cada porta es defineix per la seva **expressió** i la seva **taula de veritat**, que dona la sortida per a totes les combinacions de les entrades. Els símbols de forma distintiva són els de la norma **ANSI/IEEE Std 91-1984**; la norma europea **IEC 60617** fa servir rectangles amb un signe a dins (& per a l'AND, ≥1 per a l'OR, =1 per a la XOR i 1 per a l'inversor) i un cercle o un triangle a la sortida negada. A l'aula convé ensenyar els dos, perquè els llibres i els simuladors fan servir l'un o l'altre.

![](img/portes.png){width=16.5cm}

- **NOT** (inversor): $S=\overline{A}$. Una sola entrada.
- **AND**: $S=A\cdot B$. És 1 només si totes les entrades són 1. Funciona com una **condició de seguretat**: la premsa baixa només si l'operari prem els dos polsadors.
- **OR**: $S=A+B$. És 1 si almenys una entrada és 1. És la lògica de l'**alarma**: sona si s'obre qualsevol porta o finestra.
- **NAND** i **NOR**: la negació de l'AND i de l'OR. Tenen sentit propi perquè són les portes més simples de fabricar en CMOS (4 transistors una NAND de dues entrades) i perquè són universals.
- **XOR** (O exclusiva): $S=A\oplus B=\overline{A}B+A\overline{B}$. Val 1 quan les entrades són **diferents**. Amb més de dues entrades val 1 quan el nombre d'uns és **senar**: és un generador de **paritat**.
- **XNOR**: $S=\overline{A\oplus B}$. Val 1 quan les entrades són **iguals**: és un **comparador** d'un bit.

Totes, excepte la NOT, es poden fer amb més de dues entrades (els xips comercials en tenen de 2, 3, 4 i 8).

## 3.2 Portes i interruptors: l'analogia de Shannon

Shannon va veure que dos interruptors **en sèrie** fan una AND i **en paral·lel** fan una OR. Un polsador **normalment tancat** fa una NOT, i el **commutat d'escala** que tenim a casa (dos commutadors que encenen el mateix llum) és una **XOR**: cada vegada que canviem un dels dos, el llum canvia d'estat. És la millor entrada per a l'alumnat d'ESO, perquè connecta el tema amb els circuits elèctrics que ja coneix.

![](img/interruptors.png){width=16.5cm}

## 3.3 Nivells lògics: el 0 i l'1 són intervals de tensió

Una porta no rep «0» i «1», sinó tensions. Cada família lògica defineix quina tensió **garanteix** a la sortida i quina **accepta** a l'entrada. En la família TTL a 5 V, la sortida dona un 1 de com a mínim 2,4 V i un 0 de com a màxim 0,4 V, i l'entrada llegeix com a 1 qualsevol tensió de 2 V o més i com a 0 qualsevol de 0,8 V o menys (Texas Instruments, full de dades SN7400/SN74LS00, 2017). La diferència, 0,4 V, és el **marge de soroll**: és el que fa robust el digital. En **lògica positiva** l'1 és el nivell alt (H); en **lògica negativa**, el baix.

![](img/nivells.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Errors que no has de dir.** La XOR **no** està limitada a dues entrades (és la paritat). Les famílies CMOS **no** treballen «entre 0 i 3 V» o «entre 0 i 15 V» segons la velocitat: la sèrie 4000 admet de 3 a 18 V i la 74HC de 2 a 6 V, i les entrades CMOS **no es poden deixar a l'aire**. El detall de les famílies és del tema 63.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 4 · Àlgebra de Boole ★

::: {custom-style="Clau"}
**★ En una línia:** és l'àlgebra de dos valors amb tres operacions (+, · i negació). S'assembla a la dels nombres, però té regles pròpies: $A+A=A$, $A+1=1$ i la distributiva **funciona en els dos sentits**. La regla clau és **De Morgan**: negar una suma dona el producte dels negats, i a l'inrevés.
:::

## 4.1 Postulats i principi de dualitat

Una **àlgebra de Boole** és un conjunt amb dues operacions, + i ·, que compleixen els **postulats de Huntington** (1904): són commutatives; cada una és distributiva respecte de l'altra; hi ha dos elements neutres, 0 per a la suma i 1 per al producte; i cada element $A$ té un **complement** $\overline{A}$ tal que $A+\overline{A}=1$ i $A\cdot\overline{A}=0$. L'àlgebra de commutació, la dels circuits, és el cas de dos elements.

**Principi de dualitat.** Si una igualtat és certa, també ho és la que s'obté **canviant + per · i 0 per 1** (les variables no es neguen). Per això totes les lleis van per parelles, com a la figura. Quan dualitzem una expressió amb parèntesis, cal respectar l'ordre de les operacions: el dual de $A+BC$ és $A(B+C)$.

![](img/lleis.png){width=16.5cm}

## 4.2 Teoremes de De Morgan

$$\overline{A+B}=\overline{A}\cdot\overline{B} \;;\;\; \overline{A\cdot B}=\overline{A}+\overline{B}$$

Es generalitzen a qualsevol nombre de variables. La regla pràctica és: **per negar una expressió, canvia cada + per ·, cada · per + i nega cada variable**. Es demostren per **inducció perfecta**, és a dir, repassant totes les files de la taula de veritat, que és el mètode de demostració propi de l'àlgebra de Boole perquè les variables només tenen dos valors.

Gràficament, De Morgan diu que una NAND és el mateix que una OR amb les entrades negades, i que una NOR és una AND amb les entrades negades. Per això en els esquemes es parla de «moure les bombolles».

**De Morgan en una línia de codi.** La llei és la mateixa en un circuit que en un programa. La condició `!(porta && clau)` és exactament `!porta || !clau`, i `!(sensor1 || sensor2)` és `!sensor1 && !sensor2`. A l'aula es veu clarament quan l'alumnat programa un robot que s'ha d'aturar «si no és cert que els dos sensors estiguin lliures»: la versió negada sencera i la versió amb De Morgan fan el mateix, però la segona es llegeix millor i, en un circuit, es construeix amb menys portes. És un bon moment per remarcar que l'àlgebra de Boole és la gramàtica comuna de l'electrònica i de la programació.

**L'error més freqüent** és creure que la barra llarga «es reparteix» sense canviar l'operació: $\overline{AB}$ **no** és $\overline{A}\,\overline{B}$. Es comprova amb una sola fila de la taula: si $A=1$ i $B=0$, $\overline{AB}=1$, però $\overline{A}\,\overline{B}=0$. L'alumnat ho entén de seguida amb els interruptors: «no estan tots dos tancats» no vol dir el mateix que «tots dos estan oberts».

::: {custom-style="Exemple"}
**▶ Pregunta probable: «Demostri un teorema de De Morgan a la pissarra.»** La manera més ràpida és la **inducció perfecta**: una taula de quatre files amb les columnes $A$, $B$, $A+B$, $\overline{A+B}$, $\overline{A}$, $\overline{B}$ i $\overline{A}\cdot\overline{B}$. Les columnes quarta i setena coincideixen fila a fila (1, 0, 0, 0), i això és una demostració completa, perquè les variables només poden prendre aquests valors. Si el tribunal la vol algebraica, es demostra que $\overline{A}\cdot\overline{B}$ és el complement de $A+B$: la suma de tots dos dona 1 i el producte dona 0.
:::

## 4.3 Universalitat de la NAND i de la NOR

Amb NAND sola es pot fer una NOT (unint les entrades), una AND (NAND seguida d'una NAND d'inversor) i una OR (NAND amb les entrades negades, per De Morgan). Com que NOT, AND i OR són un conjunt complet, la NAND també ho és. El mateix passa amb la NOR. A la indústria vol dir **un sol tipus de porta**, i a l'aula, que amb un sol xip 74HC00 es poden muntar moltes funcions.

![](img/universal.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Regla per passar a NAND:** escriu la funció mínima com a **suma de productes**, nega-la dues vegades i aplica De Morgan a la negació interior: $F=AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$. Resultat: dos nivells de NAND, exactament amb el mateix dibuix que l'AND-OR. Per a NOR, parteix del **producte de sumes**.
:::

# ![](img/ic_llapis_D.png){height=0.55cm} 5 · Disseny de funcions lògiques

::: {custom-style="Clau"}
**★ En una línia:** el disseny segueix sis passos: **enunciat → variables → taula de veritat → forma canònica → simplificació → circuit**. La taula de veritat és la definició completa de la funció, i la forma canònica la tradueix a una expressió de manera mecànica.
:::

![](img/disseny.png){width=16.5cm}

## 5.1 De l'enunciat a la taula

El pas més difícil, i el que més s'ha de treballar a l'aula, és el primer: **identificar les variables** i decidir què vol dir 1 per a cada una («1 = porta oberta», «1 = sensor actiu»). Amb $n$ entrades, la taula té $2^n$ files, ordenades en binari natural; cada fila té un número decimal, el del seu **minterm**. Si hi ha combinacions que no poden passar mai o que no ens importen, les marquem amb **X** (indiferència o *don't care*).

## 5.2 Formes canòniques

Qualsevol funció es pot escriure de dues maneres canòniques, en què cada terme conté **totes** les variables:

- **Primera forma canònica o suma de productes (Σm).** Una suma de **minterms**, un per cada fila amb sortida 1. En el minterm, la variable va directa si val 1 i negada si val 0. Exemple: la fila 5 (101) és $A\overline{B}C$.
- **Segona forma canònica o producte de sumes (ΠM).** Un producte de **maxterms**, un per cada fila amb sortida 0. En el maxterm, la variable va directa si val 0 i negada si val 1. Exemple: la fila 5 és $(\overline{A}+B+\overline{C})$.

La notació compacta és $F=\Sigma m(3,5,6,7)$ o, el que és el mateix, $F=\Pi M(0,1,2,4)$. Les dues contenen exactament la mateixa informació que la taula.

Per passar a canònica una expressió que no ho és, es multiplica cada terme incomplet per $(X+\overline{X})=1$ de cada variable que hi falta. Per exemple, en 3 variables, $A=A(B+\overline{B})(C+\overline{C})$, que dona quatre minterms.

::: {custom-style="Exemple"}
**▶ Exemple ràpid.** Funció **majoria de 3**: un tribunal de tres membres declara apte si almenys dos voten sí. Les files amb sortida 1 són la 3 (011), la 5 (101), la 6 (110) i la 7 (111): $S=\Sigma m(3,5,6,7)=\overline{A}BC+A\overline{B}C+AB\overline{C}+ABC$. Simplificada (apartat 6): $S=AB+AC+BC$.
:::

# ![](img/ic_karnaugh_D.png){height=0.55cm} 6 · Simplificació de funcions lògiques ★

::: {custom-style="Clau"}
**★ En una línia:** simplificar és trobar l'expressió equivalent amb **menys termes i menys variables per terme**. Hi ha tres mètodes clàssics: l'**algebraic** (lleis de Boole), el **gràfic** (mapa de Karnaugh, fins a 4-5 variables) i el **tabular** (Quine-McCluskey, programable). Avui ho fan els programes, però el criteri és el mateix.
:::

![](img/metodes.png){width=16.5cm}

## 6.1 Mètode algebraic

S'apliquen les lleis de l'apartat 4: treure factor comú, $X+\overline{X}=1$, absorció i De Morgan. Exemple:

$$F=\overline{A}BC+A\overline{B}C+AB\overline{C}+ABC=BC(\overline{A}+A)+AC(\overline{B}+B)+AB(\overline{C}+C)=BC+AC+AB$$

Per arribar-hi, el terme $ABC$ s'ha fet servir **tres vegades** (es pot, perquè $ABC=ABC+ABC$). Aquest és el problema del mètode: no hi ha cap procediment que digui quins termes cal duplicar ni que garanteixi que el resultat sigui mínim. Va bé per a funcions petites i per demostrar teoremes.

## 6.2 Mapes de Karnaugh

El mapa és la taula de veritat **dibuixada en una graella** de $2^n$ cel·les, amb les files i les columnes ordenades en **codi Gray** (00, 01, 11, 10). Així, dues cel·les veïnes només es diferencien en una variable, i quan ajuntem dos uns veïns aquesta variable desapareix: $A\overline{B}+AB=A$. Les vores oposades també són veïnes (el mapa es tanca com un tor).

![](img/kmap_regles.png){width=16.5cm}

**Procediment.**

1. Posem un 1 a la cel·la de cada minterm (i X a les indiferències).
2. Agrupem els uns en **rectangles de 1, 2, 4, 8… cel·les** (potències de 2), tan grans com es pugui. Un grup de $2^k$ cel·les elimina $k$ variables.
3. Fem servir el **mínim nombre de grups** que cobreixi tots els uns. Els grups es poden **solapar**, i les X s'inclouen només si fan créixer un grup.
4. Cada grup dona un terme amb les variables que **no canvien** dins el grup. La funció és la suma dels termes.

Si agrupem els **zeros**, obtenim directament el **producte de sumes** mínim. Els grups que són imprescindibles perquè cobreixen un 1 que cap altre grup no cobreix s'anomenen **implicants primers essencials**. La solució mínima no sempre és única.

## 6.3 Mètode de Quine-McCluskey

És la versió **tabular** del mateix principi, pensada per a moltes variables i per a l'ordinador:

1. S'agrupen els minterms pel **nombre d'uns** que tenen.
2. Es comparen els termes de grups veïns: si es diferencien en **un sol bit** (la diferència és una potència de 2), es combinen i aquell bit es marca amb un guió.
3. Es repeteix fins que no es pot combinar res. Els termes que no s'han combinat són els **implicants primers**.
4. Amb una **taula de cobertura** (implicants primers en files, minterms en columnes) es trien els essencials i, després, el mínim nombre d'implicants que cobreixen la resta.

El nombre de passos creix molt de pressa amb el nombre de variables. Per això els programes de síntesi reals fan servir mètodes **heurístics** com **Espresso** (Berkeley, anys vuitanta), que donen solucions gairebé mínimes en molt poc temps. A l'aula, **Logisim-evolution** genera la taula, el mapa i l'expressió mínima a partir d'un circuit, i a l'inrevés.

::: {custom-style="Alerta"}
**⚠ Errors que no has de dir.** Les indiferències **no** es representen amb un «0» (es fan servir X o guions). El mètode és de **Quine-McCluskey** (no «Maccluskey»). El dual d'una expressió **no** és «canviar zeros per uns» només: cal canviar també + per ·.
:::

## 6.4 Quan el circuit mínim no és el millor: els *hazards*

Fins aquí hem suposat que les portes responen a l'instant. En realitat, cada porta té un **retard de propagació** de nanosegons, i això pot fer que la sortida faci un pols fals breu (un *glitch*) quan una entrada canvia, encara que la taula de veritat digui que la sortida no s'hauria de moure. És el que s'anomena un **hazard estàtic**.

![](img/glitch.png){width=16.5cm}

L'exemple clàssic és $S=A\overline{B}+BC$ amb $A=C=1$. Sobre el paper, $S=\overline{B}+B=1$ sempre. Però quan $B$ passa d'1 a 0, el terme $BC$ cau de seguida, mentre que $A\overline{B}$ triga a pujar perquè el senyal ha de travessar l'inversor. Durant aquest instant cap dels dos termes val 1 i la sortida cau a 0. Al mapa de Karnaugh es reconeix fàcilment: els dos grups són **veïns però no se solapen**. La solució és afegir el **terme de consens** $AC$, el grup que uneix les dues cel·les frontereres. El circuit deixa de ser mínim, però deixa de fer falses alarmes.

::: {custom-style="Memoria"}
**◆ Regla per al tribunal: «dos grups que es toquen sense solapar-se, un glitch en potència».** El remei és el grup que fa de pont, el consens. En un circuit síncron, amb rellotge, no cal: les sortides només es llegeixen quan ja s'han estabilitzat. És un bon enllaç amb el tema 64.
:::

El cas té una conseqüència didàctica interessant. A la situació d'aprenentatge de l'apartat 9.2, el grup $A\overline{C}$ que l'alumnat descarta perquè «sobra» és justament el consens dels altres dos. Si l'alarma de l'armari fes un xiulet curt cada vegada que algú gira la clau, aquest seria el motiu, i afegir el grup sobrer el resoldria. Explicar-ho mostra que la simplificació és una eina, no un dogma.

# ![](img/ic_diana_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un dau electrònic mostra xifres de 0 a 9 codificades en **BCD** ($A$ és el bit de més pes, $D$ el de menys). Volem un LED que s'encengui quan la xifra és un **nombre primer** (2, 3, 5 o 7). **a)** Escriu la funció en forma canònica. **b)** Simplifica-la amb Karnaugh, primer sense indiferències i després amb indiferències. **c)** Implementa-la només amb NAND de dues entrades. **d)** Compara el cost del circuit canònic i el del mínim.
:::

**a) Forma canònica.** Els primers 2, 3, 5 i 7 són 0010, 0011, 0101 i 0111. Les combinacions 1010-1111 (10 a 15) no existeixen en BCD, així que són **indiferències**:

$$F=\Sigma m(2,3,5,7)+d(10,11,12,13,14,15)=\overline{A}\,\overline{B}C\overline{D}+\overline{A}\,\overline{B}CD+\overline{A}B\overline{C}D+\overline{A}BCD$$

**b) Karnaugh.** Sense indiferències (X = 0), els uns només formen dos grups de dues cel·les: $F=\overline{A}\,\overline{B}C+\overline{A}BD$. Si fem servir les X com a uns, cada grup creix fins a quatre cel·les: el vermell (files 00 i 10, que són veïnes perquè la fila de dalt toca la de baix) dona $\overline{B}C$, i el verd, $BD$.

![](img/karnaugh.png){width=16.5cm}

$$F=\overline{B}C+BD \;;\;\; \text{en producte de sumes:}\;\; F=(B+C)(\overline{B}+D)$$

**c) Només amb NAND.** Doble negació i De Morgan:

$$F=\overline{\overline{\overline{B}C}\cdot\overline{BD}}$$

Calen quatre NAND de dues entrades: una per fer $\overline{B}$ (entrades unides), dues per als productes i una per a la suma. És exactament **un xip 74HC00**, que en té quatre.

![](img/exemple.png){width=16.5cm}

**d) Cost.** El circuit canònic necessita quatre AND de 4 entrades, una OR de 4 entrades i quatre inversors: 9 portes. En CMOS, si comptem cada AND4 com una NAND4 més un inversor (8 + 2 transistors), igual per a l'OR4, i 2 transistors per inversor, en surten unes $4\cdot10+10+4\cdot2=58$. El mínim amb NAND en fa servir $4\cdot4=16$: unes **3,6 vegades menys**. Les tres expressions donen la mateixa sortida a les deu xifres del BCD.

::: {custom-style="Clau"}
**★ Conclusió:** les **indiferències** valen or. La mateixa funció passa de dos termes de tres variables a dos termes de dues, i el circuit cap en un sol xip. **Simplificar és estalviar silici, consum i errors.**
:::

*Variant per a 4t d'ESO (la majoria de 3):* tres membres d'un jurat premen un polsador si voten sí, i un LED verd indica «apte» si n'hi ha almenys dos. L'alumnat fa la taula de 8 files, troba al mapa els tres grups de dos ($S=AB+AC+BC$) i ho munta amb tres AND i una OR de tres entrades, o al simulador. Després es pot comparar amb tres interruptors i un llum (sèrie i paral·lel), cosa que lliga amb l'apartat 3.2.

## 7.1 Segon exemple (2n de batxillerat): quatre variables, per Karnaugh i per Quine-McCluskey ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Simplifica $F(A,B,C,D)=\Sigma m(0,1,2,5,6,7,8,9,10,14)$ pel mètode de Quine-McCluskey, comprova-ho amb el mapa de Karnaugh i digues quants circuits integrats estalvia la solució mínima respecte de la canònica.
:::

**Pas 1: agrupar per nombre d'uns.** Amb cap u, el 0 (0000). Amb un, l'1, el 2 i el 8. Amb dos, el 5, el 6, el 9 i el 10. Amb tres, el 7 i el 14.

**Pas 2: combinar grups veïns.** Es comparen els termes d'un grup amb els del següent i es combinen els que es diferencien en un sol bit. Surten tretze parelles, com 0-1 (000-), 0-2 (00-0), 0-8 (-000) o 6-14 (-110). Es repeteix amb les parelles i surten tres quaternes: 0-1-8-9 (-00-), 0-2-8-10 (-0-0) i 2-6-10-14 (--10). No es pot combinar res més.

**Pas 3: implicants primers.** Són els termes que no s'han pogut combinar: les tres quaternes, que donen $\overline{B}\,\overline{C}$, $\overline{B}\,\overline{D}$ i $C\overline{D}$, i tres parelles que han quedat soles, $\overline{A}\,\overline{C}D$ (1-5), $\overline{A}BD$ (5-7) i $\overline{A}BC$ (6-7).

![](img/quine.png){width=16.5cm}

**Pas 4: taula de cobertura.** El minterm 9 només el cobreix $\overline{B}\,\overline{C}$, i el 14 només $C\overline{D}$: són **essencials**. Entre tots dos cobreixen el 0, l'1, el 2, el 6, el 8, el 9, el 10 i el 14. Falten el 5 i el 7, i un sol implicant els cobreix tots dos, $\overline{A}BD$. El resultat és:

$$F=\overline{B}\,\overline{C}+C\overline{D}+\overline{A}BD$$

Al mapa de Karnaugh es veu el mateix: el grup vermell fa la volta de dalt a baix, el verd és la columna sencera de $CD=10$ i el violeta és la parella del centre. El grup $\overline{B}\,\overline{D}$ de les quatre cantonades (en gris) és un implicant primer, però **sobra**: totes les seves cel·les ja estan cobertes. És la lliçó de l'exemple: no n'hi ha prou de trobar els grups més grans, cal triar-ne el mínim nombre.

**Cost.** La forma canònica té deu minterms de quatre variables: deu AND de 4 entrades, una OR de 10 i quatre inversors: uns vuit xips o més. La forma mínima es fa amb tres productes i una suma; amb NAND, $F=\overline{\overline{\overline{B}\,\overline{C}}\cdot\overline{C\overline{D}}\cdot\overline{\overline{A}BD}}$, cap en tres xips 74HC (un d'inversors, un de NAND de 2 i un de NAND de 3).

::: {custom-style="Clau"}
**★ Conclusió:** Quine-McCluskey i Karnaugh donen el mateix resultat; el primer és més lent a mà, però és un **algorisme** que es pot programar, i el segon és més ràpid, però només serveix fins a 4 o 5 variables. El punt clau, en tots dos, és la **taula de cobertura**: un implicant primer pot no ser necessari.
:::

# ![](img/ic_xip_D.png){height=0.55cm} 8 · Les portes avui: del 7400 a la FPGA

![](img/xifres_avui.png){width=16.5cm}

Les portes es poden fer amb **relés**, amb **vàlvules pneumàtiques** (la vàlvula selectora fa una O i la de simultaneïtat una I, tema 61), amb **díodes i resistències** o amb **transistors**. Avui gairebé tot es fa amb transistors **CMOS**: una NAND de dues entrades n'és només quatre i, en repòs, gairebé no consumeix. El salt d'escala és enorme: dels 2.300 transistors de l'Intel 4004 (Intel, 1971) als 208.000 milions d'un xip d'IA actual (NVIDIA, 2024).

![](img/implementacio.png){width=16.5cm}

Hi ha quatre maneres de construir una funció lògica:

- **Lògica cablejada** amb xips estàndard, com els de la sèrie 74HC (el 74HC00 té quatre NAND i funciona de 2 a 6 V, Texas Instruments) o la 4000. És la que es munta a l'aula, en protoboard.
- **Lògica programable** (PLD, CPLD i **FPGA**): xips amb milers o milions de blocs lògics que es configuren. La funció no es dibuixa: es **descriu** en un llenguatge de descripció de maquinari (**VHDL** o **Verilog**), i un programa de **síntesi** fa la simplificació i la tria de portes.
- **Microcontrolador** (Arduino, ESP32, micro:bit): la funció es **programa** amb condicions (`if (!B && C || B && D)`). És la solució més flexible i barata per a poques unitats, però més lenta que una porta.
- **ASIC**: xip dissenyat a mida per a grans sèries.

Els **blocs combinacionals** (codificadors, descodificadors, multiplexors, comparadors i sumadors) són funcions lògiques ja fetes i integrades; un **multiplexor** de $2^n$ entrades permet implementar qualsevol funció de $n+1$ variables sense simplificar. Els tractem al tema 63, i els circuits amb memòria, al 64.

![](img/casos_reals.png){width=15cm}

**Tres casos reals per citar.** El primer és l'**ordinador de guiatge de l'Apollo** (AGC), que va portar els astronautes a la Lluna: el seu processador estava fet **només amb portes NOR** (Shirriff, 2019), en xips de dues NOR de tres entrades fabricats per Philco amb disseny de Fairchild, i cada ordinador en portava diversos milers (Smithsonian, NASM). Es va triar una sola porta per la mateixa raó que diem a classe: si només fabriques un tipus de xip, el pots provar a fons i fer-lo molt fiable. És la demostració històrica de la universalitat de la NOR. El segon és l'**error FDIV del Pentium** (1994): unes poques cel·les d'una taula de consulta del divisor havien quedat buides i, en casos rars, les divisions donaven decimals equivocats. Intel va acabar substituint els processadors amb un cost d'uns 475 milions de dòlars. La lliçó per a l'aula és clara: una taula de veritat incompleta és un circuit equivocat. El tercer és la **FPGA**: per dins no té portes fixes, sinó **taules de consulta (LUT)** de 6 entrades que guarden directament una taula de veritat de 64 files. La més gran de la seva generació, l'AMD Versal Premium VP1902, té 18,5 milions de cel·les lògiques i 8,46 milions de LUT (AMD, 2023). Per això una FPGA no «simplifica» com fem a la pissarra: la síntesi parteix la funció en trossos que caben en LUT, i el criteri de cost ja no és el nombre de portes, sinó el nombre de LUT i el retard.

::: {custom-style="Memoria"}
**◆ La frase de les xifres: «dos-tres-quatre».** **2.300** transistors el 1971, **4** transistors per NAND, i **208.000 milions** el 2024. Entre mig, la mateixa àlgebra del 1854.
:::

## 8.1 Preguntes probables del tribunal, amb la resposta

**«Per què el mapa de Karnaugh s'ordena en codi Gray i no en binari?»** Perquè així dues cel·les veïnes només es diferencien en una variable, i ajuntar-les aplica de manera visual la regla $X+\overline{X}=1$. Si l'ordre fos 00, 01, 10, 11, les cel·les 01 i 10 serien veïnes al dibuix però es diferenciarien en dues variables, i el grup seria fals.

**«Quan agruparia els zeros en lloc dels uns?»** Quan hi ha menys zeros que uns, o quan vull implementar la funció amb portes NOR, perquè agrupant zeros obtinc directament el producte de sumes. En l'exemple del dau, $F=(B+C)(\overline{B}+D)$ surt de dos grups de zeros.

**«Per què la porta més habitual en CMOS és la NAND i no l'AND?»** Perquè una NAND de dues entrades es fa amb quatre transistors, i una AND necessita una NAND més un inversor, sis transistors. A més, en CMOS la NAND és més ràpida que la NOR, perquè els seus transistors en sèrie són els de canal n, que condueixen millor. Per això els dissenys es tradueixen a NAND (tema 63).

**«Quina diferència hi ha entre un circuit combinacional i un de seqüencial?»** En un circuit combinacional la sortida depèn només de les entrades d'aquell moment; en un de seqüencial depèn també de l'estat anterior, perquè té memòria (biestables). Tot el que hem fet en aquest tema és combinacional; el biestable RS, que es fa amb dues NOR realimentades, obre el tema 64.

**«Com ho ensenyaria a un alumnat que encara no ha fet àlgebra?»** Començant per allò que toquen: interruptors en sèrie i en paral·lel, i les condicions «i» i «o» dels blocs de programació. La taula de veritat és, al principi, una llista de casos; la funció és una manera curta d'escriure-la. L'àlgebra arriba al final, quan ja saben què volen simplificar i per què.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «L'armari que vigila» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o maquetes aplicant estructures, mecanismes, electricitat i electrònica, amb seguretat | Bloc *Procés de resolució de problemes i de projectes*. Les portes no hi surten explícitament: s'hi arriba amb interruptors en sèrie i en paral·lel i amb les condicions dels blocs de programació |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE4**, **criteri 4.1**: «dissenyar, construir, controlar i/o simular sistemes automàtics programables i robots». **CE2**, **criteri 2.2**: fabricar productes i solucions tecnològiques fent ús del disseny assistit | Bloc *Operadors tecnològics*: representació, anàlisi, disseny, simulació i muntatge de **circuits electrònics digitals senzills** i la seva aplicació |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022, consolidat amb el Decret 103/2026) | **CE4**, **criteri 4.5**: dissenyar i experimentar circuits combinacionals i seqüencials, físics o simulats, aplicant els fonaments de l'electrònica digital | Bloc *Sistemes elèctrics i electrònics*: **electrònica digital combinacional, disseny i simplificació**; aplicació de l'àlgebra de Boole i simplificació d'expressions i circuits; electrònica digital seqüencial |

**Interdisciplinarietat:** Matemàtiques (lògica proposicional, sistemes de numeració, conjunts i diagrames de Venn), Tecnologia i Enginyeria I (programació i control) i Digitalització (representació de la informació). A Tecnologia i Enginyeria I l'electrònica és analògica i de corrent continu: el digital és de segon.

## 9.2 Mini situació d'aprenentatge: «L'armari que vigila» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 7 sessions):** l'armari de les eines del taller s'ha de controlar. Una alarma ha de sonar si s'obre la porta (A) sense haver girat la clau (B), o si algú gira la clau fora de l'horari lectiu (C = 1 en horari lectiu); un LED verd indica «tot en ordre». L'alumnat ha de dissenyar la lògica, simular-la, muntar-la amb portes i comparar-la amb la mateixa solució programada en Arduino.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Debat sobre què ha de passar en cada cas; definició de les variables (1 = porta oberta, 1 = clau girada, 1 = horari lectiu) | Comprensió del problema |
| 2 Taula | Taula de veritat de 8 files: $S=\Sigma m(2,4,5,6)$; discussió de casos dubtosos | Circuits digitals |
| 3 Karnaugh | Mapa de 3 variables: $S=A\overline{B}+B\overline{C}$ (el grup $A\overline{C}$ sobra) i pas a NAND amb De Morgan | Disseny i simplificació |
| 4 Simular | Logisim-evolution o Tinkercad Circuits: es prova la taula fila a fila | CE4 · crit. 4.1 |
| 5 Muntar | Protoboard amb dos 74HC00 (5 NAND), LED i brunzidor a 5 V; la mateixa lògica en Arduino; vídeo i fitxa tècnica | CE2 · crit. 2.2 |

**Avaluació:** rúbrica de la CE4 (taula, mapa, funció i simulació), llista de control del muntatge i coavaluació de la presentació. Una pregunta final de transferència: «I si hi afegim un sensor de moviment?». **DUA:** interruptors reals i targetes amb els símbols per manipular, simulador amb colors que mostren els nivells, plantilles de mapa en blanc i rols al grup (disseny, muntatge, programació i documentació); ampliació: fer-ho tot només amb NAND o calcular quants xips estalvia la simplificació. **Context local:** els instituts de Caldes de Montbui tenen taller i aula d'informàtica; el repte surt d'un problema real del mateix taller, i l'alumnat en pot presentar el prototip al departament.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** alimentació de **5 V** amb una font limitada en corrent o un port USB, mai directament de la xarxa. Els xips CMOS són sensibles a l'**electricitat estàtica**: es manipulen pels extrems, amb la placa sense tensió, i les entrades que no es fan servir es connecten a 0 o a 5 V. Cal mirar la **polaritat** abans de connectar, i cap sortida no es connecta directament a una altra ni a massa. Si es solda, ulleres, suport per al soldador, extracció de fums i estany sense plom. **Marc:** Llei 31/1995 de prevenció de riscos laborals i normes de l'aula-taller (temes 17-19).
:::

## 9.4 Idees prèvies i progressió per cursos

Les idees prèvies d'aquest tema vénen sobretot de l'aritmètica i del llenguatge quotidià. L'alumnat llegeix $1+1$ com a 2 i no com a 1 (o «10» en binari), interpreta la «o» de la llengua com a exclusiva («o vens o te'n vas»), quan la OR lògica és inclusiva, i creu que la barra de negació es reparteix com un parèntesi. També confon el 0 lògic amb «no hi ha res», quan en realitat és un nivell de tensió que es pot mesurar. I, quan es passa al circuit, oblida que una entrada a l'aire no és un 0. El que funciona millor és fer **predir i comprovar**: escriure què farà el LED abans de prémer els polsadors i, si no encerten, buscar a la taula quina fila han llegit malament.

![](img/progressio.png){width=16.5cm}

La **progressió** comença lluny de les portes. A 1r i 2n d'ESO, interruptors en sèrie i en paral·lel i condicions «si... i...» en blocs. A 3r, condicions compostes en codi i amb sensors. A 4t, el tema propi: portes, taula de veritat, Karnaugh de tres variables i muntatge, amb el criteri 4.1. A 1r de batxillerat la lògica es treballa des del control i la programació, i a 2n arriba la formalització completa: àlgebra de Boole, Karnaugh de quatre variables, formes canòniques i circuits seqüencials, amb el criteri 4.5.

::: {custom-style="Memoria"}
**◆ Frase per a l'aula: «primer el cas, després la taula, al final la fórmula».** És l'ordre en què l'alumnat entén la lògica, i és el mateix ordre del mètode de disseny.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Les portes lògiques són les paraules del llenguatge digital, i l'àlgebra de Boole n'és la gramàtica. Amb tres operacions (NOT, AND i OR), o fins i tot amb una de sola (NAND o NOR), es pot construir qualsevol decisió automàtica. El mètode és sempre el mateix: llegir bé l'enunciat, fer la taula de veritat, escriure la funció i simplificar-la, perquè cada terme estalviat són portes, transistors i errors menys. Que avui ho facin els programes de síntesi no canvia el fons: qui entén un mapa de Karnaugh entén què fa una FPGA o un `if`.
:::

A l'aula, el tema és un pont entre l'electricitat (interruptors), les matemàtiques (lògica i numeració) i la programació (condicions): és el lloc ideal per fer que l'alumnat **pensi abans de muntar**.

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Fonts originals:** Boole, G., *An Investigation of the Laws of Thought* (1854) · Shannon, C. E., «A Symbolic Analysis of Relay and Switching Circuits», *Transactions of the AIEE*, 57 (1938) · Karnaugh, M., «The Map Method for Synthesis of Combinational Logic Circuits», *Transactions of the AIEE*, part I, 72 (1953) · Quine, W. V., «The Problem of Simplifying Truth Functions», *American Mathematical Monthly*, 59 (1952) · McCluskey, E. J., «Minimization of Boolean Functions», *Bell System Technical Journal*, 35 (1956).

**Dades i normativa (consultades el desembre del 2026):** Texas Instruments, full de dades *SNx400, SNx4LS00 and SNx4S00 Quadruple 2-Input Positive-NAND Gates* (SDLS025D, 2017) i fitxa del SN74HC00 · NVIDIA, presentació de l'arquitectura Blackwell (2024) · Intel, Intel 4004 (1971) · ANSI/IEEE Std 91-1984 i IEC 60617 (símbols lògics).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Llibres:** Floyd, T. L., *Fundamentos de sistemas digitales* (Pearson) · Mandado, E., *Sistemas electrónicos digitales* (Marcombo) · Harris, D. M. i Harris, S. L., *Digital Design and Computer Architecture* (Morgan Kaufmann) · Wakerly, J. F., *Digital Design: Principles and Practices* (Pearson) · llibres de text de Tecnologia de 4t d'ESO i de Tecnologia i Enginyeria II.

**Recursos per a l'aula:** Logisim-evolution (programari lliure) · Tinkercad Circuits · simulador Falstad · xips 74HC00, 74HC08, 74HC32 i 74HC86 · Arduino o micro:bit.

**Material base:** Oposinet T6/Tema 62, contrastat amb T1/Tema 62, T5/Tema 62 i la versió catalana (Tema 62-1).

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El dual s'obté «canviant els zeros per uns i els uns per zeros» (T6) | També cal canviar + per ·; les variables no es neguen |
| La XOR i la XNOR «només tenen dues entrades» (T6) | N'hi ha de més entrades: la XOR de $n$ entrades és la funció paritat |
| Transistor «el 1950» i circuit integrat «descobert el 1960» (T6, T5) | Transistor: 1947. Circuit integrat: Kilby, 1958; Noyce, 1959 |
| CMOS «entre 0 i 3 V a poca velocitat o entre 0 i 15 V a molta» (T6) | Sèrie 4000: de 3 a 18 V; 74HC: de 2 a 6 V. Més tensió, més velocitat i més consum |
| Les indiferències es representen amb un «0» (T6) | Amb X o guió; poden valer 0 o 1 segons convingui |
| «Quine-Maccluskey» (T6) | Quine-McCluskey |
| Distributives amb els noms intercanviats (T5) | $A(B+C)=AB+AC$ és la del producte respecte de la suma; $A+BC=(A+B)(A+C)$, la de la suma respecte del producte |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **63 Construcció de portes** | Nivells lògics i marges de soroll (3.3) · NAND CMOS de 4 transistors (8) · semisumador (2.1) |
| **64 Circuits seqüencials** | NAND i NOR universals (4.3): el biestable RS es fa amb dues NOR · codi Gray (2.2) |
| **61 Pneumàtica** | Vàlvules selectora (O) i de simultaneïtat (I) com a portes (8) |
| **70 Control programat** | Funcions lògiques en PLC i Arduino (8) · De Morgan en les condicions `if` (4.2) · encaix de 4t i TiE II (9.1) |
