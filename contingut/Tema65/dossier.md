# Tema 65 · Dossier de consulta

*Sistemes de control: elements components, variables, funció de transferència i diagrama funcional · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. A tot el tema, cada paper té el seu color: **consigna** blava, **error** vermell, **controlador** negre, **actuador** taronja, **procés** gris, **sensor** verd i **pertorbació** morada.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: dutxar-se en una casa que no és la teva.** Primer hi ha la **dutxa** (1). Decideixes si **toques l'aigua** o te'n refies (2). Tens un cap, una mà i una pell (3). Descobreixes **quant triga** a escalfar-se (4). Entens com estan **connectades les canonades** (5). Si no esperes, et **cremes i et geles** (6). I al final li **agafes el truc** (7). Són els set apartats de contingut, en aquest ordre.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_dutxa_D.png){height=0.55cm} 1 · Introducció: el dia que vas fer de regulador ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *controlar és mirar què ha passat i tornar-hi.* Un sistema de control mesura el resultat, el compara amb el que volia i corregeix la diferència. El perill és corregir **massa fort i massa tard**.
:::

Entres en una dutxa d'hotel. Vols l'aigua a 38 graus. Obres l'aixeta, hi poses la mà i surt gelada. Gires cap a la calenta. No passa res, i gires una mica més. Dos segons després arriba tota l'aigua calenta que has demanat, et cremes i gires de cop cap a l'altra banda. Dos segons més tard, et geles.

En vint segons has fet tot el tema 65. Tenies un objectiu, un sensor, un comparador, un controlador i un actuador. Hi havia un procés amb retard. Fins i tot has tingut un problema d'estabilitat.

![](img/mapa.png){width=16.5cm}

Un **sistema** és un conjunt d'elements relacionats que rep unes entrades i dona unes sortides. Un **sistema de control** és el que actua sobre un altre sistema, el **procés** o **planta**, perquè una de les seves sortides es comporti com volem. La paraula important és *malgrat*: malgrat que algú obri l'aixeta de la cuina, malgrat el fred, malgrat la pujada. Si no hi hagués pertorbacions ni sorpreses, no caldria controlar res. N'hi hauria prou amb ordenar.

## 1.1 De la clepsidra al 1868

Ningú no va inventar la realimentació de cop. Al segle III aC, Ctesibi d'Alexandria ja mantenia constant el nivell d'un rellotge d'aigua amb un **flotador**. És el mateix mecanisme de la cisterna del vàter. Al segle XVII, Cornelis Drebbel va fer una incubadora que tancava el tiratge quan feia massa calor.

El **1788**, James Watt va posar un **regulador de boles** a la màquina de vapor. Si la màquina corre massa, les boles s'obren i tanquen el vapor. La solució va tenir un èxit enorme, i també un defecte estrany. A vegades la màquina accelerava i frenava sense parar, sola, com si busqués alguna cosa. Els anglesos en deien *hunting*, caçar. Es calcula que el 1868 n'hi havia unes 75.000 en servei a Anglaterra.

Aquell any, **James Clerk Maxwell**, el de les equacions de l'electromagnetisme, va publicar *On Governors*. Va escriure les equacions diferencials del regulador i va demostrar que el problema no era de fabricació, sinó de matemàtiques. Tot depenia del signe d'unes arrels. És l'acta de naixement de la teoria de control. Edward Routh en va treure el 1877 un criteri que encara s'ensenya a batxillerat.

Al segle XX el tema es va accelerar. Nicolas Minorsky va descriure el control de tres termes el 1922, mirant com corregien el rumb els timoners. Harold Black va inventar l'amplificador realimentat el 1927. Nyquist i Bode hi van posar la freqüència, i Ziegler i Nichols, el 1942, les primeres receptes d'ajust.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_llacos_D.png){height=0.55cm} 2 · Obert o tancat? ★

::: {custom-style="Clau"}
**★ En una línia:** en **llaç obert**, el sistema ordena i se'n refia. En **llaç tancat**, mesura la sortida i corregeix. El primer és barat i no oscil·la mai per culpa seva. El segon aguanta les sorpreses, però es pot tornar inestable.
:::

![](img/obert_tancat.png){width=16.5cm}

## 2.1 La diferència és una sola fletxa ★

En un sistema de **llaç obert**, la sortida no influeix en l'acció de control. Una torradora amb temporitzador escalfa dos minuts, tant si el pa és fresc com si és de fa tres dies. Un reg automàtic per rellotge rega encara que plogui. El resultat depèn del **calibratge**, i de que res no canviï.

En un sistema de **llaç tancat**, la sortida es mesura i torna a l'entrada. Aquesta fletxa que va cap enrere es diu **realimentació**. Si es resta de la consigna és **negativa**, i tendeix a corregir. Si se suma és **positiva**, i tendeix a disparar-se: és el xiulet d'un micròfon massa a prop de l'altaveu.

La gràfica mostra per què val la pena la fletxa. Dos cotxes van a 90 km/h i troben una pujada del 4 %. El primer porta el pedal clavat. Perd 42 km/h. El segon mesura la velocitat i dona més gas. Baixa una mica, i al cap d'uns vint segons ja torna a ser gairebé a 90. Els números són a l'apartat 9.

::: {custom-style="Alerta"}
**⚠ «La rentadora és un llaç obert» és una mitja veritat.** Ho diuen tots els temaris antics. Respecte de la **netedat** sí que ho és, perquè no mira si la roba ha quedat neta. Però per dins hi ha llaços tancats: el nivell de l'aigua, la temperatura i la velocitat del tambor. La pregunta correcta no és si una màquina és de llaç obert, sinó **respecte de quina variable** ho és.
:::

## 2.2 Què guanyes i què pagues

| | Llaç obert | Llaç tancat |
|----------------|--------------------------|------------------------------|
| **Sensor** | No en cal | Imprescindible, i mana la precisió |
| **Pertorbacions** | No les veu | Les corregeix |
| **Si el procés canvia** | S'ha de recalibrar | S'hi adapta força |
| **Estabilitat** | La del procés | Es pot **perdre** si es corregeix massa |
| **Cost** | Baix | Més alt: peces, ajust i manteniment |

No sempre guanya el tancat. Si el resultat és previsible, o si mesurar-lo és car o impossible, l'obert és la bona solució. I sovint es combinen. Quan la pertorbació es pot mesurar **abans** que faci mal, s'hi afegeix una **acció anticipativa** (*feedforward*): la calefacció d'un edifici que mira la temperatura del carrer comença a escalfar abans que l'interior es refredi. L'anticipació fa la major part de la feina, i la realimentació corregeix el que queda.

## 2.3 Altres maneres de classificar-los

- **Segons què persegueixen.** Un **regulador** manté la sortida quieta en un valor (la nevera). Un **seguidor** o servosistema persegueix una consigna que es mou (el braç d'un robot, la direcció assistida). Un control **per programa** segueix un perfil escrit (el forn que puja, aguanta i baixa).
- **Segons el senyal.** **Analògic**, sempre atent, o **digital**, que mira de tant en tant. Si mira massa poc, el retard fa mal (tema 70).
- **Segons quantes variables.** D'una entrada i una sortida (**SISO**), que és el cas d'aquest tema, o de moltes (**MIMO**), com un dron.
- **Segons el model.** **Lineal** o no, i **invariant** en el temps o no. La funció de transferència de l'apartat 4 només val per a sistemes lineals i invariants.

# ![](img/ic_sumador_D.png){height=0.55cm} 3 · Les peces i les variables ★

::: {custom-style="Clau"}
**★ En una línia:** cinc peces (**comparador, controlador, actuador, procés i sensor**) i unes quantes variables amb nom propi. La consigna és el que *vols*, la sortida és el que *tens*, i l'error és el que *falta*.
:::

![](img/elements.png){width=15.5cm}

## 3.1 Els elements, un per un ★

La imatge és el **diagrama funcional** d'una calefacció. Aprèn-te'l de memòria, perquè la resta del tema surt d'aquí.

- **Generador de consigna.** Tradueix el que volem a un senyal comparable. És la rodeta del termòstat.
- **Comparador** o detector d'error. Resta. Pot ser un amplificador diferencial, una balança o una línia de codi (tema 67).
- **Controlador** o regulador. Rep l'error i decideix quant s'ha d'actuar. És on viuen el tot o res i el PID de l'apartat 7. En un aparell de veritat, sovint porta el comparador a dins (tema 70).
- **Actuador**, amb el seu amplificador de potència. Converteix una ordre feble en energia: una vàlvula, un motor, una resistència (tema 69).
- **Procés** o planta. És el que volem governar. No el podem triar, i té el seu caràcter: hi ha processos ràpids, lents, tossuts i amb retard.
- **Sensor**, **transductor** i **condicionador**. Mesuren la sortida i la tornen en un senyal que el comparador pugui entendre (temes 66 i 68).

Els senyals entre peces solen ser normalitzats, i per això es poden barrejar fabricants: **4-20 mA**, 0-10 V o, en pneumàtica, de 0,2 a 1 bar.

::: {custom-style="Memoria"}
**◆ Cap controlador no és millor que el seu sensor.** El llaç fa que el valor **mesurat** sigui igual a la consigna. Si el sensor marca tres graus de menys, l'habitació quedarà perfectament estable, tres graus massa calenta. La realimentació corregeix gairebé tots els errors, menys els del sensor.
:::

## 3.2 Les variables ★

| Variable | Nom | A la calefacció |
|---------|--------------------------------|------------------------------|
| $r$ | **Consigna** o referència | Els 21 °C que has demanat |
| $y$ | **Variable controlada**, la sortida | La temperatura de l'habitació |
| $b$ | **Realimentació**, la sortida mesurada | Els mil·livolts de la sonda |
| $e=r-b$ | **Error** o desviació | Els graus que falten |
| $u$ | **Senyal de control**, l'ordre | «Obre la vàlvula al 40 %» |
| $m$ | **Variable manipulada** | El cabal de gas, o la calor |
| $d$ | **Pertorbació** | Una finestra oberta, el sol, vint persones |

La confusió clàssica és entre la variable **controlada** i la **manipulada**. La controlada és la que t'importa. La manipulada és la que pots tocar. Ningú no vol un cabal de gas del 40 %: vol estar calent.

Hi ha un altre grup, més subtil: les **variables d'estat**. Són el mínim de dades que cal saber ara per predir el futur, si coneixes les entrades. En un cotxe, la posició i la velocitat. En un circuit, la tensió dels condensadors i el corrent de les bobines. Una regla pràctica: n'hi ha tantes com magatzems independents d'energia. No surten a la funció de transferència, que només mira la porta d'entrada i la de sortida. Són la base del **control modern**, que treballa amb matrius i va néixer cap al 1960 amb els ordinadors i la cursa espacial.

# ![](img/ic_corba_D.png){height=0.55cm} 4 · La funció de transferència ★

::: {custom-style="Clau"}
**★ En una línia:** $G(s)$ és el quocient entre la transformada de Laplace de la **sortida** i la de l'**entrada**, amb condicions inicials nul·les. És el carnet d'identitat del component: diu **fins on arriba** ($K$) i **quant triga** ($\tau$).
:::

## 4.1 Per què inventar una variable nova? ★

Els processos tenen memòria. L'habitació no salta de 15 a 21 graus: hi va. Per això les seves lleis no són fórmules, sinó **equacions diferencials**, on surt la velocitat de canvi. Si connectes tres components, tens tres equacions diferencials encadenades, i resoldre-les cansa.

La **transformada de Laplace** és un canvi d'idioma. Passa una funció del temps, $f(t)$, a una funció d'una variable complexa, $F(s)$:

$$F(s)=\int_0^{\infty}f(t)\,e^{-st}\,dt$$

No cal calcular gairebé mai la integral. El que importa és el regal que fa: en el nou idioma, **derivar és multiplicar per $s$** i **integrar és dividir per $s$**, si es parteix del repòs. L'equació diferencial es converteix en una d'algebraica, com les de secundària. Fa el mateix que els logaritmes, que converteixen productes en sumes. Surts del problema, el resols on és fàcil, i tornes.

| En el temps | En $s$ | Què és |
|-------------------------|-----------------|------------------------------|
| Esglaó unitari | $\dfrac{1}{s}$ | Algú encén de cop i ho deixa |
| Rampa $t$ | $\dfrac{1}{s^2}$ | Una consigna que puja a poc a poc |
| $e^{-at}$ | $\dfrac{1}{s+a}$ | Una cosa que es refreda |
| $\dfrac{df}{dt}$ | $s\,F(s)$ | Derivar (partint de zero) |
| $f(t-\theta)$ | $e^{-\theta s}\,F(s)$ | El retard de la canonada |

## 4.2 El sistema de primer ordre ★

![](img/primer.png){width=15cm}

La imatge fa el camí sencer. Una habitació rep una potència $u$ i s'escalfa $y$ graus per sobre del carrer. Com més calenta és, més en perd. El balanç d'energia dona la primera equació, i en tres passos surt

$$G(s)=\dfrac{Y(s)}{U(s)}=\dfrac{K}{\tau s+1}$$

Només hi ha dos números, i tots dos es veuen a la gràfica:

- $K$ és el **guany estàtic**: quant canvia la sortida, al final, per cada unitat d'entrada. S'obté posant $s=0$.
- $\tau$ és la **constant de temps**: després d'un temps $\tau$ s'ha fet el **63 %** del camí, i després de $3\tau$, el **95 %**. La recta que surt de l'origen amb el pendent inicial talla el valor final just a $\tau$.

::: {custom-style="Memoria"}
**◆ 63 i 95.** Un $\tau$, dues terceres parts escasses. Tres $\tau$, a la pràctica ja hi ets. I no depèn de la mida de l'esglaó: demanar més potència no fa la casa més ràpida, la fa arribar més amunt.
:::

El que fa bonica la funció de transferència és que **no li importa de què està fet el sistema**. Una casa, un condensador i un motor són el mateix dibuix amb números diferents:

| Sistema | Entrada → sortida | $K$ | $\tau$ |
|--------------------|---------------------|-----------------|------------------|
| Circuit RC | tensió → tensió al condensador | 1 | $R\,C$ |
| Habitació | potència → graus | $R_t$ | $R_t\,C_t$ |
| Cotxe a velocitat gairebé constant | força → velocitat | $\dfrac{1}{b}$ | $\dfrac{m}{b}$ |
| Motor de contínua petit | tensió → velocitat | $K_m$ | $\tau_m$ |

$R_t$ i $C_t$ són la resistència i la capacitat tèrmiques, $m$ la massa i $b$ el fregament viscós. Per això es pot assajar una calefacció amb una placa de proves, i per això aquest tema serveix per a tota l'especialitat.

## 4.3 Zeros, pols i segon ordre ★

En general, $G(s)$ és un quocient de dos polinomis:

$$G(s)=\dfrac{b_0s^m+b_1s^{m-1}+\dots+b_m}{a_0s^n+a_1s^{n-1}+\dots+a_n}=\dfrac{N(s)}{D(s)}$$

Les arrels del numerador són els **zeros**. Les del denominador són els **pols**, i l'equació $D(s)=0$ es diu **equació característica**. L'**ordre** del sistema és el grau de $D$. En un sistema físic, $n\ge m$: res no respon abans que li preguntin.

Amb dos magatzems d'energia que s'intercanvien, com una massa i una molla o una bobina i un condensador, apareix el **segon ordre**, i amb ell la possibilitat d'oscil·lar:

$$G(s)=\dfrac{K\,\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$$

$\omega_n$ és la **freqüència natural**, el ritme propi. $\zeta$ és l'**esmorteïment**, i decideix el caràcter:

- $\zeta>1$, **sobreesmorteït**: arriba sense passar-se, a poc a poc. Una porta amb el tancador massa dur.
- $\zeta=1$, **crític**: el més ràpid sense passar-se.
- $0<\zeta<1$, **subesmorteït**: es passa i torna. Amb $\zeta=0{,}5$ sobrepassa un **16 %**. Amb 0,2, un **53 %**.
- $\zeta=0$: no para mai.

La suspensió d'un cotxe és un bon exemple per explicar-ho amb les mans. Amb els amortidors gastats, $\zeta$ baixa, i després d'un sotrac el cotxe continua saltant.

::: {custom-style="Alerta"}
**⚠ Què no diu $G(s)$.** Només val si el sistema és **lineal**, **invariant** i parteix del **repòs**. Una vàlvula oberta del tot ja no es pot obrir més, i allà el model s'acaba. Tampoc no depèn de l'entrada: és una propietat del sistema. I no diu com és per dins, perquè dos aparells diferents poden tenir la mateixa $G(s)$.
:::

**I si no conec les equacions?** Es fa al revés, i és el que es fa gairebé sempre a la indústria. Es dona un esglaó a l'entrada, es grava la sortida i es llegeixen $K$, $\tau$ i el retard a la gràfica. Se'n diu **identificació**. L'alumnat de l'apartat 10 ho farà amb una pilota de ping-pong.

# ![](img/ic_bloc_D.png){height=0.55cm} 5 · El diagrama funcional i la seva àlgebra ★

::: {custom-style="Clau"}
**★ En una línia:** cada component és un **bloc** amb la seva $G(s)$, i cada fletxa, un senyal. Tres regles els ajunten tots: en sèrie es **multipliquen**, en paral·lel se **sumen**, i en realimentació, **G partit per 1 més GH**.
:::

## 5.1 Les tres regles ★

Un **diagrama funcional** o de **blocs** té quatre peces: el **bloc**, que multiplica; la **fletxa**, que porta un senyal en un sol sentit; el **punt de suma**, que suma o resta, i la **bifurcació**, que copia. Atenció amb aquesta última: el senyal **no es reparteix**, com el corrent en un nus. Totes les branques porten el valor sencer, perquè és informació i no energia.

![](img/blocs.png){width=14.5cm}

La tercera regla és la fórmula més important del tema, i cal saber-la deduir. El senyal d'error és $E=R-H\,Y$, i la sortida, $Y=G\,E$. Substituint:

$$Y=G\,(R-H\,Y)\;\;\Rightarrow\;\;Y\,(1+G\,H)=G\,R\;\;\Rightarrow\;\;\dfrac{Y}{R}=\dfrac{G}{1+G\,H}$$

$G$ és la funció de la **cadena directa**, $G\,H$ la de **llaç obert** i $1+G\,H=0$ l'**equació característica** del llaç tancat. Si el sensor és ideal, $H=1$, es parla de **realimentació unitària**. Si la realimentació és positiva, el signe del denominador canvia: $1-G\,H$.

::: {custom-style="Memoria"}
**◆ El secret de la realimentació.** Si $G\,H$ és molt gran, l'1 del denominador no hi pinta res, i $\dfrac{Y}{R}\approx\dfrac{1}{H}$. El resultat **ja no depèn de G**. És a dir, ni del motor gastat, ni de la càrrega, ni del fred. Només del sensor. És com un amplificador operacional aconsegueix un guany exacte de 10 amb dues resistències i un xip que ningú no sap ben bé quant amplifica (tema 58).
:::

## 5.2 Moure peces

A vegades els llaços s'encreuen i cap regla no hi encaixa. Llavors es desplaça un punt de suma o una bifurcació, amb la condició que **cap senyal no canviï**:

- Passar una bifurcació de **davant a darrere** d'un bloc $G$: la branca necessita un $1/G$, per desfer el que ara porta de més.
- Passar-la de **darrere a davant**: la branca necessita un $G$.
- Passar un punt de suma de **davant a darrere** d'un bloc $G$: el senyal que s'hi suma ha de passar per $G$.
- Passar-lo de **darrere a davant**: ha de passar per $1/G$.

Dos punts de suma seguits es poden intercanviar. Una suma i una bifurcació, no.

**Dues entrades alhora.** Com que el sistema és lineal, val la **superposició**. Es calcula la resposta a la consigna, com si no hi hagués pertorbació, després la resposta a la pertorbació, com si la consigna fos zero, i se sumen. Si la pertorbació $D$ entra entre el controlador $G_1$ i el procés $G_2$:

$$Y=\dfrac{G_1G_2}{1+G_1G_2H}\,R+\dfrac{G_2}{1+G_1G_2H}\,D$$

Mira els denominadors: són iguals. L'estabilitat és una propietat **del llaç**, i no de per on entres. I mira el segon numerador, on no hi ha $G_1$. Si el controlador té molt guany, el denominador creix i la pertorbació gairebé no es nota. Això és exactament el que volíem.

## 5.3 Un exercici de selectivitat ★

![](img/reduccio.png){width=14cm}

Es comença sempre pel llaç **de més endins**. El bloc $\dfrac{2}{s+1}$, realimentat amb 1, dona

$$\dfrac{\dfrac{2}{s+1}}{1+\dfrac{2}{s+1}}=\dfrac{2}{s+3}$$

Ara hi ha un 5 en sèrie: $\dfrac{10}{s+3}$. I el llaç de fora, amb $H=0{,}5$:

$$\dfrac{Y}{R}=\dfrac{\dfrac{10}{s+3}}{1+0{,}5\cdot\dfrac{10}{s+3}}=\dfrac{10}{s+8}=\dfrac{1{,}25}{0{,}125\,s+1}$$

El resultat explica una història. El procés tot sol tenia $\tau=1$ s. Amb els dos llaços, $\tau=0{,}125$ s: és **vuit vegades més ràpid**. El pol ha passat de $-1$ a $-8$. La realimentació no ha canviat la màquina, l'ha fet treballar més a prop dels seus límits.

::: {custom-style="Alerta"}
**⚠ Tres diagrames que no són el mateix.** El **diagrama de blocs** relaciona senyals. El **graf de flux de senyal** diu el mateix amb nodes i branques, i es resol amb la **regla de Mason**. El **diagrama de flux** o flujograma és l'ordre dels passos d'un **programa**, amb rombes per a les decisions. Dos dels temaris antics defineixen el tercer i després expliquen el segon.
:::

# ![](img/ic_oscil_D.png){height=0.55cm} 6 · S'està quiet? Estabilitat i qualitat ★

::: {custom-style="Clau"}
**★ En una línia:** un sistema és **estable** si a una entrada limitada respon amb una sortida limitada. Passa quan **tots els pols tenen la part real negativa**. Al llaç tancat, l'enemic és corregir amb molta força una informació que arriba **tard**.
:::

## 6.1 Tres persones a la dutxa ★

![](img/dutxa3.png){width=16.5cm}

Les tres gràfiques són una simulació de la mateixa dutxa. L'aigua triga dos segons a arribar de l'aixeta a la pell. L'única cosa que canvia és la **impaciència**: quant gira l'aixeta cada persona per cada grau que li falta.

La **poruga** la mou poc, i passa fred mentre espera. La que **sap esperar** la mou una mica més, i en dotze segons és a menys d'un grau del que volia. La **impacient** gira gairebé cinc vegades més de pressa. Quan nota l'aigua calenta, fa dos segons que n'està demanant massa. Corregeix cap a l'altra banda, també amb dos segons de retard, i ja no se'n surt. Cada una de les seves decisions era raonable. El que és inestable és **el llaç**.

Aquest és el fons de la qüestió. El retard fa que la correcció arribi quan ja no toca. Si l'ona es retarda mig cicle, el que havia de frenar **empeny**, com en un gronxador. I si a més empeny prou fort per compensar el que es perd, l'oscil·lació no s'apaga.

## 6.2 Els pols ho diuen tot ★

![](img/pols.png){width=16.5cm}

La resposta de qualsevol sistema lineal és una suma de trossos del tipus $e^{pt}$, un per cada pol $p$. Si $p$ és negatiu, el tros s'apaga. Si és positiu, creix. Si és complex, la part real decideix si s'apaga, i la imaginària, com de ràpid oscil·la. Per això n'hi ha prou de mirar **a quin costat de l'eix** són:

- Tots a l'**esquerra**: **estable**. Com més lluny de l'eix, més ràpid.
- Una parella simple **a sobre** de l'eix, i la resta a l'esquerra: oscil·la per sempre, sense créixer. És **marginalment estable**, i a la pràctica no serveix.
- Algun a la **dreta**: **inestable**.

## 6.3 Routh: saber-ho sense resoldre ★

Trobar les arrels d'un polinomi de quart grau a mà no és agradable. El **criteri de Routh** diu quantes n'hi ha a la dreta sense calcular-les. Primer es comprova que tots els coeficients de $D(s)$ hi siguin i tinguin el mateix signe. Si no, ja no és estable. Després es construeix una taula i es compten els canvis de signe de la **primera columna**: cada canvi és un pol a la dreta.

Per a tercer grau, la taula es resumeix en una frase que val la pena saber de memòria. El polinomi $a_3s^3+a_2s^2+a_1s+a_0$, amb tots els coeficients positius, és estable si

$$a_2\cdot a_1>a_3\cdot a_0$$

*Els de dins guanyen els de fora.* Exemple típic de les PAU: un procés $\dfrac{1}{s(s+1)(s+2)}$ amb un guany $K$ i realimentació unitària. L'equació característica és

$$s^3+3s^2+2s+K=0$$

Els de dins fan $3\cdot2=6$. Els de fora, $1\cdot K$. És estable amb $0<K<6$. Amb $K=6$, oscil·la amb $\omega=\sqrt{2}=1{,}41$ rad/s, un cicle cada 4,4 segons. Amb $K=7$, s'escapa.

Routh respon **sí o no**. No diu com d'a prop ets del precipici. Per a això hi ha la resposta en **freqüència**. Es fa entrar una sinusoide, es mira quant surt amplificada i quant retardada, i es dibuixa el **diagrama de Bode**. Hi ha dos marges:

- El **marge de guany**: quant es pot multiplicar el guany abans d'oscil·lar. Se'n solen demanar 6 dB o més, és a dir, el doble.
- El **marge de fase**: quants graus de retard hi caben encara. És habitual buscar-ne entre 45 i 60.

Amb un sistema normal, tots dos han de ser **positius**. A l'exemple anterior, amb $K=3$, el marge de guany és $6/3=2$: 6 dB justos.

## 6.4 Estable no vol dir bo ★

Un sistema pot ser estable i inútil. La qualitat es mira en dos temps.

En el **règim transitori**, mentre hi va, importen el **temps de pujada**, el **sobrepic** (quant es passa, en percentatge) i el **temps d'establiment**, fins que ja no surt d'una franja del 5 % o del 2 %. En el **règim permanent**, quan ja hi és, importa l'**error**: el que falta per sempre. Per saber-lo sense simular hi ha el **teorema del valor final**:

$$y(\infty)=\lim_{s\to0}\,s\,Y(s)$$

Amb un controlador de guany $K_p$ i un procés sense integrador de guany $K$, l'error davant d'un esglaó unitari és $\dfrac{1}{1+K_pK}$. No és mai zero. I aquí hi ha el dilema de tot el control: per reduir l'error cal més guany, i amb més guany s'acosta l'oscil·lació. **Precisió i estabilitat estiren la mateixa corda en sentits contraris.** L'apartat següent és la manera elegant de sortir-ne.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_plc_D.png){height=0.55cm} 7 · Qui decideix quant: del tot o res al PID ★

::: {custom-style="Clau"}
**★ En una línia:** el **P** mira el present, l'**I** recorda el passat i el **D** endevina el futur. El P fa la força, l'I esborra l'error que queda i el D frena abans d'hora.
:::

![](img/pid.png){width=16.5cm}

**Tot o res.** Si falta, tot. Si sobra, res. És el termòstat, la nevera, el compressor. És barat i robust, i en sistemes lents n'hi ha prou. Però no s'està mai quiet. Necessita una **histèresi**, una franja al voltant de la consigna on no canvia d'opinió. Sense franja, el relè petaria centenars de vegades cada hora (temes 59 i 70).

**Proporcional (P).** L'ordre és proporcional a l'error, $u=K_p\,e$. Quan falta molt, empeny molt. És intuïtiu i ràpid, però té un defecte de fàbrica: per empènyer **necessita** que hi hagi error. Si l'habitació perd calor, cal una ordre permanent, i l'ordre només existeix si falten graus. A la gràfica es queda al 75 % del que volíem. És l'**error permanent**.

**Integral (I).** Va sumant l'error al llarg del temps. Mentre quedi una mica d'error, la suma creix i l'ordre també. Només s'atura quan l'error és **exactament zero**, i llavors l'ordre es queda on era. A canvi, reacciona tard i afegeix oscil·lació.

**Derivatiu (D).** Mira la velocitat amb què canvia l'error. Si t'hi acostes molt de pressa, frena abans d'arribar-hi, com qui deixa anar l'accelerador abans del semàfor. Tot sol no serveix, perquè un error gran i quiet no el preocupa gens. I si el sensor té soroll, el D s'espanta de cada tremolor. Per això molts reguladors industrials el porten desactivat i són, de fet, un **PI**.

Tot junt:

$$u(t)=K_p\left(e+\dfrac{1}{T_i}\int e\,dt+T_d\,\dfrac{de}{dt}\right)\;;\;\;G_c(s)=K_p\left(1+\dfrac{1}{T_i\,s}+T_d\,s\right)$$

| Si augmentes... | Rapidesa | Sobrepic | Error permanent |
|--------------------------|----------------|----------------|--------------------------|
| $K_p$ | Puja | Puja | Baixa, però no s'anul·la |
| L'acció **integral** (baixant $T_i$) | Puja una mica | Puja | **S'anul·la** |
| L'acció **derivativa** (pujant $T_d$) | Canvia poc | **Baixa** | No el canvia |

**Com s'ajusta?** La recepta clàssica és de **Ziegler i Nichols** (1942). Es treballa només amb el P i es puja el guany fins que el sistema oscil·la sense créixer. S'apunten aquest guany, $K_u$, i el període, $T_u$. Llavors $K_p=0{,}6\,K_u$, $T_i=T_u/2$ i $T_d=T_u/8$. Dona un ajust nerviós, que després es retoca. No es pot fer en un procés on oscil·lar sigui perillós. Avui molts controladors porten un botó d'**autoajust** que fa la prova sola i amb més cura.

::: {custom-style="Alerta"}
**⚠ La integral que no para de menjar.** Si l'actuador ja és al màxim i l'error continua, la integral creix i creix sense servir de res. Quan per fi s'arriba a la consigna, cal buidar tot el que ha acumulat, i el sistema es passa de llarg. És el *windup*. La solució és una línia de codi: **si l'actuador està saturat, deixa de sumar**.
:::

I per sobre del PID? Hi ha el control **en cascada**, amb un llaç dins de l'altre, com el d'un servomotor (tema 69). El control **predictiu**, que simula el futur i tria la millor jugada. El **difús**, amb regles com «si fa una mica de fred, obre una mica». I els que aprenen amb dades. Gairebé tots acaben donant ordres a un PID que hi ha a sota.

# ![](img/ic_fabrica_D.png){height=0.55cm} 8 · Els sistemes de control avui

::: {custom-style="Clau"}
**★ En una línia:** el PID té més de cent anys i encara governa gairebé tota la indústria. El problema actual no és inventar llaços, sinó que els que hi ha estiguin **ben ajustats** i no es barallin entre ells.
:::

![](img/xifres_avui.png){width=16.5cm}

En un estudi amb més d'onze mil controladors de refineries, plantes químiques i papereres, el **97 %** feien servir un algorisme PID (Desborough i Miller, dades del 2000). Una fàbrica de paper mitjana té entre **3.000 i 5.000** llaços. Segons Åström i Hägglund (Universitat de Lund, 2020), la **meitat** funciona bé, una quarta part és poc eficaç i l'altra quarta part no fa el que hauria de fer. Són estudis de fa anys i d'uns sectors concrets, i cal dir-ho. Però la lliçó és bona: un llaç tancat no és una garantia, és una cosa que s'ha de mantenir.

A casa, el llaç més car és el termòstat. L'IDAE calcula que cada grau de més en la consigna augmenta el consum de calefacció al voltant d'un **7 %**. Canviar la consigna és gratis. Obrir la finestra perquè fa calor, amb la calefacció engegada, és afegir una pertorbació a un sistema que farà tot el possible per compensar-la.

**Quan els llaços es parlen massa.** El 28 d'abril de 2025, la península Ibèrica es va quedar sense llum. Mitja hora abans, la xarxa va **oscil·lar**: una primera oscil·lació de 0,63 Hz, atribuïda a l'electrònica dels convertidors, i una segona, més lenta, de 0,21 Hz, entre zones d'Europa. Les mesures que es van prendre per calmar-les van funcionar, però van tenir un efecte secundari: van fer pujar la tensió. L'informe final d'ENTSO-E (març de 2026) conclou que l'apagada va tenir **causes múltiples**, amb el control de tensió i de potència reactiva al centre, i no una de sola. És el millor exemple actual d'aquest tema: milers de llaços, cadascun raonable, formant un sistema que ningú no havia ajustat sencer (tema 2).

**Un debat per a l'aula.** Els cotxes, els edificis i les borses tenen cada cop més llaços tancats que decideixen sols. A favor: no es cansen, no es distreuen i reaccionen en mil·lèsimes. En contra: optimitzen només allò que mesuren. El control de velocitat manté els 90 km/h amb una fidelitat admirable, també quan hi ha boira. Triar la **consigna** continua sent feina de persones.

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple resolt: 90 km/h en una pujada ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un cotxe de **1.200 kg** circula a **90 km/h**. Al voltant d'aquesta velocitat, la resistència creix **40 N per cada m/s** (valor d'exemple). Arriba una pujada del **4 %**. **a)** Troba la funció de transferència entre la força i la velocitat. **b)** Quant perd amb el pedal clavat? **c)** I amb un control proporcional de $K_p=600$ N per m/s? **d)** I si s'hi afegeix una acció integral de $K_i=60$ N per m? **e)** El motor respon amb 0,5 s de retard: fins on es pot pujar $K_i$?
:::

![](img/exemple.png){width=16.5cm}

**a) El model.** Treballem amb les **variacions** respecte dels 90 km/h. La segona llei de Newton diu $m\,\dfrac{dv}{dt}=f-b\,v$. Passant a Laplace:

$$G(s)=\dfrac{V(s)}{F(s)}=\dfrac{1}{1200\,s+40}=\dfrac{0{,}025}{30\,s+1}$$

El guany és de 0,025 m/s per newton, i la constant de temps, $\tau=30$ s. És un procés lent i mansuet.

**b) Pedal clavat (llaç obert).** La pujada estira enrere amb

$$P\cdot\sin\alpha\approx1200\cdot9{,}81\cdot0{,}04=471\ \text{N}$$

La velocitat baixa $471\cdot0{,}025=11{,}8$ m/s, que són **42 km/h**. Al cap de $3\tau$, un minut i mig, el cotxe ja va gairebé a 48. A la realitat el model lineal no aguanta tan lluny de 90, però l'ordre de magnitud és bo.

**c) Control P.** La pertorbació entra a la planta, i la superposició de l'apartat 5.2 dona

$$\dfrac{V}{D}=\dfrac{G}{1+K_pG}=\dfrac{1}{1200\,s+40+600}=\dfrac{1}{1200\,s+640}$$

En règim permanent, la caiguda és $471/640=0{,}74$ m/s: **2,6 km/h**. De 42 a 2,6, setze vegades menys. La constant de temps també baixa, de 30 a **1,9 s**. Però es queda a 87,4 per sempre. Per vèncer la pujada calen newtons, i un P només en fabrica si hi ha error.

**d) Control PI.** Ara el controlador és $K_p+\dfrac{K_i}{s}$, i surt

$$\dfrac{V}{D}=\dfrac{s}{1200\,s^2+640\,s+60}$$

Hi ha una $s$ al numerador. Amb un esglaó i el teorema del valor final, l'error és **zero**. La simulació ho confirma: baixa fins a 87,7 km/h i al cap d'uns vint segons ja torna a ser a menys de mig quilòmetre per hora de 90. L'esmorteïment és $\zeta=\dfrac{640}{2\sqrt{1200\cdot60}}=1{,}19$, i per tant torna sense passar-se.

**e) El límit.** Amb el motor al llaç, $\dfrac{1}{0{,}5s+1}$, l'equació característica puja a tercer grau:

$$600\,s^3+1220\,s^2+640\,s+K_i=0$$

Els de dins han de guanyar els de fora: $1220\cdot640>600\,K_i$, i per tant $K_i<1.301$. En fem servir 60, **vint vegades menys**. Anem ben tranquils. Sense el retard del motor, el model diria que qualsevol $K_i$ és bo. És una mentida perillosa: **el retard que no poses al model és el que et farà oscil·lar**.

::: {custom-style="Clau"}
**★ Conclusió:** la mateixa pujada costa **42 km/h** sense mirar, **2,6** mirant i **zero** mirant i recordant. Els tres cotxes tenen el mateix motor. L'única diferència és una fletxa que torna enrere i una suma.
:::

**Variant per a l'ESO (3r o 4t): la constant de temps d'una tassa.** S'escalfa aigua fins a 70 °C en una aula a 20 °C, i s'apunta la temperatura cada dos minuts. Al principi hi ha 50 graus de diferència. Quan en queden 18,5, que és el 37 %, ha passat un $\tau$: el termòmetre marca **38,5 °C**. Es repeteix amb un got de paper, una tassa i un termo. Tres materials, tres $\tau$, la mateixa forma de corba. No cal dir la paraula Laplace per entendre què és un sistema de primer ordre.

**Variant de batxillerat: quant guany hi cap?** Un procés $\dfrac{2}{(s+1)(s+4)}$ es controla amb un P i realimentació unitària. L'equació característica és $s^2+5s+4+2K_p=0$. Amb $K_p=1{,}125$, el discriminant és zero i l'esmorteïment, crític. Amb $K_p=10$, $\omega_n=\sqrt{24}=4{,}9$ rad/s i $\zeta=\dfrac{5}{2\cdot4{,}9}=0{,}51$: es passa un 16 %. L'error permanent baixa del 64 % al 17 %. Es demana a l'alumnat que triï i que ho defensi. No hi ha resposta única, i aquest és el punt.

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «La pilota que flota» → avaluació i DUA → seguretat. L'alumnat fa primer de **regulador humà**, oscil·la, i després entén per què.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE5**, crit. 5.3: automatitzar processos i objectes amb robots i sistemes de control | *Pensament computacional, programació i robòtica*: sistemes de control programat |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE4**, crit. 4.1: dissenyar, construir, controlar o simular sistemes automàtics. **CE5**, crit. 5.4 | *Pensament computacional, automatització i robòtica*: controladors, sensors i actuadors |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE5**, crit. 5.1 i 5.2: controlar sistemes i automatitzar robots amb programació | *Automatització*: sistemes de control senzills |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE5**, crit. 5.1: interpretar i simular **sistemes automàtics de llaç obert i tancat** | *Automatització*: **àlgebra de blocs i estabilitat** |

A segon de batxillerat, el tema surt gairebé amb el mateix títol. **Progressió.** A 1r i 2n, distingir si una màquina mira o no mira. A 3r i 4t, termòstat amb histèresi i dibuix del llaç amb les seves peces. A 1r de batxillerat, control P amb codi. A 2n, funció de transferència, reducció de blocs i Routh. **Interdisciplinarietat:** Matemàtiques (exponencial, equacions de segon grau, derivada i integral amb un sentit que es toca), Física (segona llei de Newton), Biologia (la temperatura del cos i la glucosa són llaços tancats) i Economia (tipus d'interès i inflació, un llaç amb un retard de mesos).

## 10.2 Mini situació d'aprenentatge: «La pilota que flota» ★

::: {custom-style="Clau"}
**★ Repte (2n de batxillerat, Tecnologia i Enginyeria II, 6 sessions):** una pilota de ping-pong ha de flotar a **20 cm** dins d'un tub transparent, damunt d'un ventilador, i **tornar-hi sola** quan algú li tapi una mica l'aire. Cada equip ha de defensar els números que ha triat davant d'un grup de 4t d'ESO.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 A mà (1 s) | Un alumne regula el ventilador amb un potenciòmetre. Després, mirant una pantalla amb mig segon de retard | Llaç tancat i retard |
| 2 Mesurar (1 s) | Esglaó de potència, gràfica i lectura de $K$, retard i $\tau$ | *Àlgebra de blocs* |
| 3 Tot o res (1 s) | Primer codi. La pilota puja i baixa sense parar | CE5 · 5.1 |
| 4 P i PI (2 s) | Diagrama de blocs, simulació, codi i ajust. Busquen el guany que la fa oscil·lar | CE5 · 5.1 · *estabilitat* |
| 5 Pertorbar (1 s) | Un cop de mà a l'entrada d'aire, i defensa davant de 4t | CE5 · 5.1 |

![](img/pilota.png){width=16.5cm}

**Els números del repte.** Una pilota pesa 2,7 g i fa 40 mm de diàmetre. Per aguantar-la a l'aire lliure cal un corrent d'uns 8 o 9 m/s. Dins del tub, menys, perquè l'aire no se'n pot anar pels costats. Suposem que el ventilador l'aguanta amb un valor de PWM de 140 sobre 255. Amb un control P de 10 unitats per centímetre, per fabricar aquests 140 fa falta un error de **14 cm**. La pilota no flota a 20, sinó a **6**. L'alumnat puja el guany a 20, i l'error baixa a 7, però la pilota comença a tremolar. Han topat amb el dilema de l'apartat 6.4 sense que ningú no els l'expliqués.

Hi ha dues sortides. Una és sumar 140 fixos a l'ordre, i funciona fins que algú canvia la pilota o la font s'escalfa. L'altra és una línia més de codi, que va sumant l'error. La integral **descobreix sola** els 140.

**El moment clau** és a la primera sessió. El voluntari més hàbil aconsegueix aguantar la pilota força bé mirant-la. Llavors se li tapa la vista i se li dona la imatge d'una pantalla que va mig segon tard. La mateixa persona, amb les mateixes mans, la fa volar fins a dalt i caure fins a baix. La classe riu, i ell protesta: «és que quan ho veig ja ha passat!». Aquesta frase es queda escrita a la pissarra tota la setmana. És la definició d'inestabilitat per retard.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: diagrama de blocs amb les variables ben anomenades, model i gràfica de l'esglaó, ajust justificat i defensa. Es puntua **per què** s'ha triat un guany, i no que la pilota estigui immòbil. Pregunta final individual, d'estil PAU: reduir un diagrama i trobar el marge de $K$ estable.

**DUA.** Hi ha tres entrades al mateix repte: codi complet amb els guanys per triar, codi amb buits o codi des de zero. El llaç es pot **representar** amb cinc persones i una corda, cadascuna amb el cartell del seu color. La gràfica en directe acompanya sempre la fórmula. Els rols giren: mans, codi, gràfiques i portaveu. **Ampliació:** acció derivativa, *windup* o el mateix procés en un simulador. **Versió per a 4t:** només fases 1, 3 i 5, amb blocs.

**Context local.** A la Font del Lleó de Caldes de Montbui l'aigua brolla a uns **74 °C**. Ningú no s'hi pot banyar directament. Es pot demanar a un balneari del poble, o a Thermalia, com la porten a la temperatura del bany i com l'hi mantenen, i dibuixar-ne el diagrama amb les peces de l'apartat 3. Qui és el sensor? Què passa si falla?

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Un llaç oscil·lant és una màquina que es mou quan no te l'esperes.** El ventilador, de **12 V** com a màxim, amb **reixeta** a l'entrada i a la sortida, i un interruptor a mà. Cabells recollits i ulleres en les proves de guany alt. El tub, fixat a la taula. El motor no penja mai d'un pin: transistor i díode (tema 60). Mai 230 V. En qualsevol sistema real, el PID **no és** la seguretat: cal un límit independent que talli l'energia si la variable se'n va, com el termòstat de seguretat d'un escalfador. Més detall, als temes 17 a 19 i 70.
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Controlar és mirar què ha passat i tornar-hi. Amb **cinc peces** i una fletxa que va enrere, una màquina aguanta les sorpreses. La **funció de transferència** diu com és cada peça, el **diagrama funcional** com es connecten, i els **pols**, si el conjunt s'estarà quiet. El PID és la manera més senzilla de tenir en compte el present, el passat i el futur. I la dutxa recorda el que cap fórmula no hauria de fer oblidar: tan important com saber corregir és **saber esperar**.
:::

Connecta amb els temes 2 (regulació de la xarxa), 58 (amplificador operacional realimentat), 59 i 60 (termòstat i commutació), 66 (sensors), 67 (comparadors), 68 (adaptació de senyals), 69 (actuadors i servos), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Desborough i Miller, *Increasing Customer Value of Industrial Control Performance Monitoring* (CPC VI), per al 97 % · Åström i Hägglund, *PID Control*, Universitat de Lund (2020), per als llaços d'una paperera i el seu estat · IDAE, *Guía práctica de la energía*, per al 7 % per grau (citada per Endesa i Repsol) · ENTSO-E, informe final sobre l'apagada del 28 d'abril de 2025 (20 de març de 2026), amb les freqüències segons el resum de *POWER Magazine* i la presentació de J. Bialek · *IEEE Control Systems Magazine* (octubre de 2016), sobre Watt, Maxwell i els 75.000 reguladors · Diputació de Barcelona, *Mapes de Patrimoni Cultural*, per als 74 °C de la Font del Lleó.

**Valors de manual, sense consulta nova:** la resta de dates històriques · propietats de la transformada de Laplace · regles de Ziegler i Nichols · marges habituals de guany i de fase · massa i diàmetre de la pilota. Les gràfiques de la dutxa, del cotxe i dels controladors són simulacions pròpies. El fregament del cotxe, els guanys i el PWM de la pilota són valors d'exemple.

**Llibres de consulta:** Ogata, *Ingeniería de control moderna* · Dorf i Bishop, *Sistemas de control moderno* · Kuo, *Sistemas de control automático* · Åström i Murray, *Feedback Systems* (en obert).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T3/Tema 65, contrastat amb T5/Tema 65 i amb la versió en català (Tcat/Tema 65-1). Dels temes ja fets s'aprofiten els sensors (66), els actuadors (69), el control programat i el quadre curricular (70).

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El sistema és estable si els pols són al semiplà **positiu** (Tcat) | És exactament al revés: part real **negativa** |
| $s^3+2s^2+s+2=0$ «es pot considerar estable» (T3) | Té dos pols a $\pm j$: oscil·la per sempre. És **marginal** ($2\cdot1=1\cdot2$) |
| El marge de fase ha d'estar «per sobre de −180°» (T3, T5) | El marge ha de ser **positiu**. El que ha de quedar per sobre de −180° és la **fase**, quan el guany val 1 |
| Un flujograma és l'ordre de les etapes d'un programa, i tot seguit nodes i guanys (T3, T5) | Són dues coses: **diagrama de flux** i **graf de flux de senyal** |
| La sortida en paral·lel és $V_1\cdot V_2$ (T3) | És la **suma**, $V_1+V_2$ |
| L'acció derivativa es combina «amb el controlador diferencial» (T3, T5) | Amb el **proporcional** |
| El PID millora només una mica el PD (T3, T5) | Hi afegeix la integral, que **anul·la l'error permanent** |
| El tot o res es desconnecta quan l'error és zero (T3, T5) | Cal **histèresi**, o commutaria sense parar |
| Les variables internes no afecten el control (T5) | Les **variables d'estat** determinen la resposta futura |
| La teoria clàssica neix a la Segona Guerra Mundial (T3) | Ve de Maxwell (**1868**) i Routh. La guerra la va accelerar |
| La rentadora és un llaç obert, sense matisos (T3, T5, Tcat) | Ho és respecte de la netedat, no de l'aigua ni de la temperatura |
| Cap menció del retard, del *windup* ni de l'ajust | Apartats 6 i 7 |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **67 Comparadors** | Diagrama amb el detector d'error (3) · tot o res i histèresi (7) |
| **68 Adaptació de senyals** | Senyals normalitzats (3.1) · guany realimentat, $1/H$ (5.1) |
| **70 Control programat** | PID, *windup* i retard de mostreig (7) |
| **52 Calefacció** | Diagrama de la calefacció (3) · anticipació amb sonda exterior (2.2) |
| **2 Xarxa elèctrica** | Oscil·lacions del 28 d'abril (8) |
| **Part pràctica** | Reducció de blocs (5.3) · Routh (6.3) · constant de temps (4.2) |
