# Tema 64 · Dossier de consulta

*Circuits seqüencials: elements components i aplicacions característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Les portes ja les tens als temes 62 i 63. Aquí només s'hi afegeix una cosa: un cable que torna enrere.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: tres peces i tres obres.** Les **peces** són objectes que tens a mà: el **balancí** (RS), la **foto** (D) i el **boli** de clic (T). Les **obres** es fan ajuntant-ne moltes: la **cadena de galledes** (registre), el **comptaquilòmetres** (comptador) i l'**armari** amb calaixos (memòria). Entremig, el **rellotge**, que fa que tothom es mogui alhora.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_cicle_D.png){height=0.55cm} 1 · Introducció: el circuit que recorda ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un circuit combinacional respon, i un de seqüencial recorda.* La diferència és un sol cable: el que porta la sortida altra vegada a l'entrada. D'aquest cable surten els comptadors, els registres, la memòria i, al capdavall, l'ordinador.
:::

Prem l'interruptor del menjador i el llum s'encén. Deixa'l anar i continua encès. Ara prem el timbre de casa: sona mentre hi tens el dit i calla quan el treus. El timbre només sap què passa **ara**. L'interruptor sap què va passar **abans**. Aquesta és tota la diferència entre els dos grans grups de circuits digitals.

En un circuit **combinacional**, la sortida depèn només de les entrades d'aquell instant: mateixes entrades, mateixa sortida, sempre. És el tema 62. En un circuit **seqüencial**, la sortida depèn de les entrades **i de l'estat** en què el circuit havia quedat. Les mateixes entrades poden donar resultats diferents, perquè el circuit té història. Un ascensor que rep la crida del segon pis puja o baixa segons on era. Un pany de combinació no mira només quina xifra marques, sinó quines has marcat abans.

L'**estat** és el resum del passat que cal per decidir el futur. No cal recordar-ho tot. Un comptador no guarda a quina hora ha arribat cada pols: en té prou de saber quants n'hi ha hagut.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa conceptual del tema. A dalt hi ha la idea, la realimentació. Al mig, les tres peces que guarden un bit, als apartats 2 i 3. A baix, les tres obres que se'n fan: registres (apartat 4), comptadors (5) i memòries (6). L'apartat 6 també explica com es dissenya qualsevol màquina que segueixi uns passos.

## 1.1 Un segle de memòria

El juny del **1918**, William Eccles i Frank Jordan, de Londres, van patentar un circuit amb dues vàlvules, cadascuna connectada a l'altra. No pensaven en ordinadors, sinó en la ràdio: volien un relè sense peces mòbils (IEEE Spectrum, 2018). Es quedava en un de dos estats fins que un impuls el feia canviar. És el primer **biestable** electrònic, i durant vint anys gairebé ningú no hi va veure gran cosa.

El va rescatar la necessitat de comptar de pressa. Durant la Segona Guerra Mundial, el **Colossus** britànic el va fer servir per trencar missatges xifrats, i poc després l'ENIAC en va fer anells que comptaven de zero a nou. El transistor va encongir la peça (tema 60) i el circuit integrat la va fer barata. La sèrie 7400 (tema 63) va vendre biestables, comptadors i registres en càpsules de catorze i setze potes, i molts encara es fabriquen.

El 1967, Robert Dennard, d'IBM, va fer el pas que faltava per abaratir-la: guardar un bit en un condensador amb **un sol transistor**. És la DRAM. I als anys vuitanta, Fujio Masuoka, de Toshiba, va desenvolupar la memòria **flash**, que recorda sense corrent. La música que portes a la butxaca viu en aquesta última.

::: {custom-style="Memoria"}
**◆ Biestable, latch, flip-flop.** *Biestable* és el nom general: té dos estats estables. *Latch* (en català, bàscula o pestell) sol voler dir que obeeix un **nivell**: mentre la porta és oberta, passa tot. *Flip-flop* sol voler dir que obeeix un **flanc**: només mira un instant. No tots els llibres ho respecten, i val la pena dir-ho.
:::

# ![](img/ic_balanci_D.png){height=0.55cm} 2 · El biestable RS: el balancí ★

::: {custom-style="Clau"}
**★ En una línia:** dues portes que es vigilen l'una a l'altra tenen dos estats de repòs i es queden en el que els han deixat. **S** el posa a 1, **R** el posa a 0, i amb totes dues a 0 **recorda**.
:::

![](img/rs.png){width=16.5cm}

## 2.1 Dues portes que es mosseguen la cua ★

A la imatge hi ha dues NOR. La sortida de cadascuna és entrada de l'altra. Una NOR només dona 1 si les dues entrades són 0, i amb això n'hi ha prou per seguir-ne el funcionament.

**S = 1, R = 0.** La porta de baix rep un 1 i dona 0. La de dalt té ara dues entrades a 0 i dona 1. Q = 1: és el **set**.

**Es deixa anar S.** Totes dues entrades externes són 0. Però la porta de baix continua rebent l'1 que arriba de Q, i per això segueix donant 0. I com que dona 0, Q segueix valent 1. **La situació es manté sola.** El circuit ha recordat un botó que ja ningú no prem.

**R = 1, S = 0.** Passa el mateix al revés i Q = 0: és el **reset**.

És un balancí amb una pilota al damunt. Empeny un costat, baixa, i s'hi queda. Per tornar-lo a l'altra banda cal una empenta nova. Al mig hi ha una posició d'equilibri, però inestable, com una bola dalt d'un turó.

**S = 1 i R = 1.** Les dues sortides valen 0, i això ja contradiu el nom: Q i $\overline{Q}$ haurien de ser contràries. El problema de debò ve després. Si totes dues es deixen anar **alhora**, les dues portes volen pujar a 1, i guanya la que és uns nanosegons més ràpida. El resultat no es pot predir. Per això aquesta combinació es diu **prohibida**: no crema res, però no se sap com acaba.

El comportament cap en una equació, on $Q_{t+1}$ és el valor següent:

$$Q_{t+1}=S+\overline{R}\cdot Q_t\;;\;\;\text{amb } S\cdot R=0$$

Es llegeix amb paraules: valdrà 1 si m'ho manen, o si ja ho valia i ningú no m'ha dit que no. És exactament l'esquema de **marxa i parada** d'un contactor amb retenció (tema 59) i el graó que es programa en un PLC (tema 70). Ferro, silici o programa: el mateix biestable.

## 2.2 La versió amb NAND

Amb dues **NAND** surt el mateix circuit amb les ordres **actives a 0**. En repòs, les dues entrades són a 1. Un 0 a $\overline{S}$ posa la sortida a 1, i un 0 a $\overline{R}$ la posa a 0. La combinació prohibida és 0-0, i deixa les dues sortides a 1.

És la més pràctica al taller, per dues raons. Un sol 74HC00 en dona dos. I els polsadors es connecten a massa amb una resistència al positiu (*pull-up*), que és la manera habitual.

::: {custom-style="Alerta"}
**⚠ No barregis les dues taules.** Un temari diu que a la versió NAND les entrades són «actives amb 1» i a la frase següent explica que un 0 a S fa el *set*. Són actives amb **0**. Per això s'escriuen amb la ratlla al damunt: $\overline{S}$ i $\overline{R}$.
:::

## 2.3 Una aplicació de cada dia: treure els rebots ★

![](img/rebots.png){width=16.5cm}

Quan dos metalls es toquen, reboten, com una pilota que cau a terra. Tu prems una vegada i el circuit en veu unes quantes. Jack Ganssle va mesurar divuit polsadors, prement cadascun 300 vegades: van rebotar **1,6 ms** de mitjana i 6,2 ms com a màxim, si es deixen de banda dos casos estranys. Un d'aquells dos, un polsador vermell d'aspecte impecable, va arribar a **157 ms** (*A Guide to Debouncing*, rev. 2008).

Per a un llum, tant és. Per a un comptador, cada rebot és un pols de més. El biestable ho resol amb un polsador **commutat**, de tres potes, que va de $\overline{R}$ a $\overline{S}$. El primer contacte ja posa la sortida a 1. Mentre la làmina rebota, a estones no toca enlloc: totes dues entrades queden a 1, que és l'ordre de **recordar**, i la sortida ni es mou. N'hi ha prou que la làmina no torni fins a l'altre costat.

Amb un polsador corrent, de dues potes, hi ha dues sortides més. Una resistència i un condensador que aplanen el senyal, seguits d'una porta **Schmitt** (tema 60). O, en una placa programable, no fer cas de res durant uns 20 o 50 ms després del primer canvi.

# ![](img/ic_rellotge_D.png){height=0.55cm} 3 · El rellotge i la família de biestables ★

::: {custom-style="Clau"}
**★ En una línia:** el rellotge diu **quan** es pot canviar. Per nivell, mentre dura l'1. Per flanc, només a l'instant del canvi. Amb el flanc hi ha tres peces: la **D** copia, la **T** inverteix i la **JK** fa totes les funcions.
:::

## 3.1 Per què cal un rellotge

Els senyals no arriben mai alhora. Un ha travessat dues portes i un altre, cinc. Durant uns nanosegons, el circuit combinacional dona respostes falses (tema 62). Si darrere hi ha un biestable obert, la resposta falsa **es queda gravada**.

La solució és no mirar fins que tot s'ha calmat. Un oscil·lador reparteix a tothom un senyal quadrat, el **rellotge**, i els biestables només fan cas de les entrades quan ell ho diu. És el director de l'orquestra. Un circuit així es diu **síncron**. Si cada biestable canvia quan pot, **asíncron**.

Els biestables síncrons solen conservar dues entrades que no esperen ningú, **preset** i **clear**, gairebé sempre actives a 0. Serveixen per arrencar des d'un estat conegut. Sense elles, en connectar l'alimentació cada biestable cau cap on vol.

## 3.2 Nivell o flanc? ★

![](img/flanc.png){width=16.5cm}

A dalt hi ha el rellotge i una entrada D nerviosa. El biestable **per nivell**, el *latch*, és una **finestra**: mentre és oberta (franja rosa), hi passa tot, també els errors. Quan es tanca, conserva l'últim que ha vist. El biestable **per flanc** és una **càmera**: fa una foto en el moment exacte de la pujada (els punts) i ensenya aquella foto fins a la següent.

Compta els canvis de les dues sortides. Amb la mateixa entrada, la primera fa salts que ningú no volia. Per això gairebé tots els sistemes síncrons treballen per flanc.

**Com es fa una càmera amb finestres?** Posant-ne dues de seguides que no s'obrin mai alhora. És el muntatge **mestre-esclau**. Quan el rellotge és en un nivell, el mestre escolta i l'esclau no. Quan canvia, el mestre es tanca i passa el que té a l'esclau. És una **resclosa**: les dues comportes no s'obren mai a la vegada, i el vaixell avança un tram per cicle. En els esquemes, el **triangle** a l'entrada de rellotge vol dir flanc. Si a més hi ha una rodoneta, és el de baixada.

## 3.3 Quatre peces i les seves taules ★

![](img/biestables.png){width=16.5cm}

**D, la foto.** La sortida copia l'entrada al flanc i no té cap combinació prohibida. Sembla que no faci res, i és la més utilitzada: tots els registres, les FPGA i els processadors en són plens. El clàssic és el **7474**, amb dos biestables D, avui en versió 74HC74.

**JK, la que les fa totes.** És un RS on la combinació 1-1 ja no és prohibida: **inverteix**. J fa de *set* i K, de *reset*. Durant dècades va ser la preferida per dissenyar amb portes, perquè les seves equacions surten més curtes. Avui es veu sobretot als llibres i als exàmens.

**T, el boli.** Amb T = 1, cada clic canvia l'estat, com un bolígraf de molla. Amb T = 0, no passa res. No sol vendre's sola: es fa unint J i K, o portant $\overline{Q}$ a l'entrada D. Com que li calen **dos** clics per tornar on era, la seva sortida va a la **meitat** de freqüència. És la llavor de tots els comptadors.

::: {custom-style="Memoria"}
**◆ De l'una a l'altra.** JK amb un inversor entre J i K: és una D. JK amb les dues entrades unides: és una T. D amb la seva sortida negada a l'entrada: és una T que canvia sempre. Al tribunal, aquestes tres frases valen més que quatre taules.
:::

I les lletres? S i R venen de *set* i *reset*, D de *data*, T de *toggle*. De J i K se sol dir que són les inicials de Jack Kilby, l'inventor del circuit integrat. No n'hi ha proves, i és més prudent no afirmar-ho.

## 3.4 Una foto també demana que ningú es mogui ★

Per sortir bé, l'entrada ha d'estar quieta una estona **abans** del flanc i una mica **després**. Són el temps d'establiment (*setup*) i el de manteniment (*hold*). Després del flanc, la sortida triga un temps de propagació a aparèixer. Per al **SN74HC74** a 4,5 V i 25 °C, el fabricant dona **20 ns** d'establiment, **0 ns** de manteniment i **35 ns** de propagació com a màxim, i garanteix que accepta un rellotge de **31 MHz** (Texas Instruments, SCLS094F, 2021).

Amb portes entre dos biestables, el període ha de donar temps a tot:

$$T_{min}=t_p+t_{portes}+t_{su}$$

És la fórmula que decideix la velocitat de qualsevol xip digital. El camí més lent mana (tema 63).

I si l'entrada canvia **just** al flanc? El balancí es pot quedar un moment en equilibri al mig, sense decidir-se. Es diu **metastabilitat**. Dura poc, però no hi ha un límit garantit. Passa sempre que entra un senyal del món exterior, perquè un polsador no sap res del rellotge. No es pot eliminar. Es fa molt improbable passant el senyal per **dos** biestables D seguits: el segon mira quan el primer ja ha tingut temps de caure cap a un costat.

# ![](img/ic_galleda_D.png){height=0.55cm} 4 · Registres: la cadena de galledes ★

::: {custom-style="Clau"}
**★ En una línia:** un **registre** són n biestables D amb el mateix rellotge, i guarda una paraula de n bits. Si la sortida de cadascun va a l'entrada del següent, a cada clic la paraula **es desplaça** un lloc.
:::

El **registre d'emmagatzematge** és el més simple. Vuit biestables D, un sol rellotge: arriba un flanc i els vuit bits queden fotografiats. El processador fa les operacions entre registres com aquests (tema 9), i són la memòria més ràpida de l'ordinador.

En el **registre de desplaçament**, els veïns es passen els bits com els bombers d'abans es passaven galledes d'aigua:

![](img/registre.png){width=16.5cm}

Ha entrat, un darrere l'altre, 1, 1, 0 i 1. Al quart clic, la paraula sencera és als quatre biestables. Ha de ser per **flanc**. Amb finestres obertes, el primer bit travessaria tota la cadena en un sol cop.

## 4.1 Sèrie i paral·lel ★

Enviar vuit bits **en paral·lel** demana vuit fils i un instant. **En sèrie**, un fil i vuit instants. Combinant com entra i com surt la dada, hi ha quatre tipus:

| Entrada i sortida | Què fa | On es troba |
|------------------|-------------------------------|------------------------------|
| **Sèrie-sèrie** | Retarda un senyal n clics | Línies de retard, processament de so |
| **Sèrie-paral·lel** | Recull els bits i els ensenya tots | **74HC595**: 8 LED amb 3 pins d'Arduino |
| **Paral·lel-sèrie** | Ho llegeix tot i ho envia per un fil | 74HC165, teclats i comandaments |
| **Paral·lel-paral·lel** | Guarda sense desplaçar | Registres del processador |

El **74HC595** és el més útil a l'aula. Té un registre que desplaça i un altre que ensenya, amb rellotges separats. Així els LED no parpellegen mentre passen els bits. Encadenant-ne dos, setze LED amb els mateixos tres pins.

La sèrie ha guanyat gairebé a tot arreu: USB, SATA, HDMI, la xarxa. Sembla estrany, perquè envia els bits d'un en un. Però a gran velocitat els fils paral·lels no arriben alhora, i costa saber quins vuit bits van junts. Un sol parell de fils pot anar molt més de pressa. A cada extrem del cable hi ha un registre que fa la conversió.

**Un regal de l'aritmètica.** Desplaçar un número binari un lloc cap als bits de més pes el **multiplica per dos**. Cap a l'altra banda, el divideix. És el mateix que afegir un zero en decimal. Si el número té signe, en desplaçar a la dreta cal **repetir** el bit de signe: és el desplaçament *aritmètic*. El *lògic* hi posa zeros.

# ![](img/ic_odometre_D.png){height=0.55cm} 5 · Comptadors: el comptaquilòmetres ★

::: {custom-style="Clau"}
**★ En una línia:** n biestables donen fins a **2ⁿ estats**. En l'**asíncron**, cada biestable dona la sortida al rellotge del següent: és senzill i lent. En el **síncron**, tots reben el mateix rellotge i unes portes decideixen qui canvia.
:::

## 5.1 Asíncron: fitxes de dominó ★

![](img/comptador.png){width=16.5cm}

Tres biestables T amb l'entrada sempre a 1, que canvien al flanc de **baixada**. El primer rep els polsos. Cada un fa de rellotge del següent. Funciona com un comptaquilòmetres: quan la roda de les unitats passa de 9 a 0, empeny la de les desenes. En binari, quan un bit passa d'1 a 0, empeny el següent.

Llegeix el dibuix en vertical i trobaràs els números del 0 al 7. Llegeix-lo en horitzontal i veuràs que cada línia va a la **meitat** de freqüència que l'anterior. Un comptador i un **divisor de freqüència** són el mateix circuit mirat de dues maneres:

$$f_n=\frac{f_{CLK}}{2^n}$$

El nombre d'estats que recorre un comptador abans de repetir-se és el seu **mòdul**. Per arribar a un mòdul M cal que $2^n\geq M$. Per comptar fins a 60 estats, sis biestables. Per a un marcador de 0 a 9, quatre, i en sobren sis estats.

**I per comptar enrere?** Amb biestables de baixada, prenent $\overline{Q}$ com a rellotge del següent. Si són de pujada, com el 74HC74, és al revés: $\overline{Q}$ fa comptar endavant i Q, enrere. Val la pena fixar-se en el flanc abans de contestar.

## 5.2 El preu del dominó, i el comptador síncron ★

![](img/velocitat.png){width=16.5cm}

Per passar de 7 a 8 han de canviar els quatre bits, però ho fan **en fila**. A l'esquerra es veu el que hi ha a la sortida mentrestant: 6, 4 i 0. Són números falsos. Per encendre un llum no importa. Però si una porta espera el 0 per disparar alguna cosa, dispararà quan no toca.

A més, la cua creix. Amb 35 ns per biestable, un comptador de 16 bits triga 560 ns a dir la veritat, i no es pot llegir bé per sobre d'1,8 MHz.

El **comptador síncron** connecta tots els biestables al mateix rellotge. Unes portes miren l'estat i preparen, **abans** del flanc, què farà cadascun. En un comptador binari la regla és bonica: **un bit canvia quan tots els que té per sota valen 1**. És el mateix que fem en decimal, on les centenes només es mouen quan desenes i unitats són a 99.

$$T_0=1\;;\;\;T_1=Q_0\;;\;\;T_2=Q_1\cdot Q_0\;;\;\;T_3=Q_2\cdot Q_1\cdot Q_0$$

Tot canvia alhora i el temps no depèn de quants bits hi ha, sinó de les portes. Amb dues portes de 18 ns entremig, uns **11 MHz**. El preu són més portes i més cables, i quan hi ha molts bits, les portes també s'han de repartir per nivells.

**Quin trio?** Per dividir la freqüència d'un rellotge o comptar vianants, l'asíncron: barat i de poc consum. Si el número l'ha de llegir un altre circuit, el síncron, sempre.

## 5.3 Comptar fins on vulguis: mòdul M

Un comptador de quatre bits arriba a 15. Per a un marcador n'ha de fer deu, del 0 al 9: és la **dècada** o comptador BCD. Hi ha dues maneres.

**Tallar.** Una porta vigila l'estat 10 (1010) i, quan apareix, activa el *clear* i torna a 0. És fàcil i didàctic, però l'estat 10 existeix durant uns nanosegons, i si un biestable es reinicia abans que els altres, l'ordre d'esborrar desapareix a mitja feina.

**Dissenyar-lo.** Es fa la taula de l'estat actual i el següent, es simplifica amb Karnaugh i no hi ha cap estat fals. És el que farem a l'exemple.

Al catàleg ja hi són fets. El **7490** és la dècada asíncrona històrica. El **74HC393** porta dos comptadors asíncrons de quatre bits. El **74HC163** és síncron. El **CD4026** compta fins a deu i encén directament un visualitzador de set segments. Encadenant dues dècades s'arriba a 99, i amb tres a 999.

## 5.4 Comptadors en anell i Johnson

![](img/anells.png){width=16.5cm}

Un registre de desplaçament que es mossega la cua també compta. En l'**anell** hi circula un sol 1. Amb n biestables fa n estats, molt pocs, però no necessita descodificar res: cada sortida és un estat. És el **llum corredor** de les fires, i també la manera d'activar per torns les bobines d'un motor pas a pas.

En el **Johnson**, la cua torna **negada**. Els uns van entrant fins que ho omplen tot, i després entren els zeros. Fa **2n** estats, i entre un i el següent canvia **un sol bit**, com en el codi Gray (tema 62). Per això és tan net. El popular **CD4017**, que encén deu sortides una darrere l'altra, és per dins un Johnson de cinc biestables.

::: {custom-style="Alerta"}
**⚠ Anell i Johnson es poden perdre.** Si una interferència hi posa un estat que no toca, no en surten sols: donen voltes per una seqüència equivocada. Cal iniciar-los bé, amb *preset* i *clear*, o afegir-hi una porta que els corregeixi.
:::

# ![](img/ic_armari_D.png){height=0.55cm} 6 · Memòries i màquines d'estats ★

::: {custom-style="Clau"}
**★ En una línia:** una **memòria** és un armari: moltes caselles, cadascuna amb la seva **adreça**. Una **màquina d'estats** és la recepta general: portes que decideixen i biestables que recorden on som.
:::

## 6.1 L'armari dels bits ★

Amb milions de registres no es pot treure un fil de cadascun. La memòria els posa en una **quadrícula** i els dona número. Hi arriben tres grups de fils: el bus d'**adreces** diu quin calaix, el de **dades** porta el contingut, i el de **control** diu si es llegeix o s'escriu. Amb n fils d'adreça es trien $2^n$ calaixos: amb 10 fils, 1.024. Si cada calaix guarda 8 bits, és una memòria de 1.024 × 8.

![](img/memories.png){width=16.5cm}

La **SRAM** és un biestable de debò: dos inversors CMOS creuats i dos transistors d'accés, sis en total. Recorda mentre hi ha corrent i és molt ràpida, però ocupa lloc. Un megabyte en demana uns cinquanta milions. És la memòria cau.

La **DRAM** renuncia al biestable i guarda el bit com a càrrega d'un condensador minúscul. Ocupa molt menys, però la càrrega **fuig**. Abans que es perdi, algú ha de llegir cada fila i tornar-la a escriure: tot l'armari, cada **64 ms** a la DDR4 i cada **32 ms** a la DDR5. D'aquí ve la D, de *dinàmica*. És una galleda foradada que es reomple sense parar.

La **flash** atrapa electrons en una illa envoltada d'aïllant, i allà s'hi queden anys sense corrent. A canvi, s'esborra per blocs, és lenta d'escriure i es gasta. Les dues primeres són **volàtils**. La flash i la seva parenta, l'EEPROM, no.

Un Arduino UNO les porta gairebé totes en un xip: **32 kB de flash** per al programa, **2 kB de SRAM** per a les variables i **1 kB d'EEPROM** per al que ha de sobreviure a un tall de llum. És un bon exemple per a l'aula. La història de la ROM a l'EEPROM és al tema 9.

::: {custom-style="Alerta"}
**⚠ «RAM» no vol dir «volàtil».** Vol dir accés aleatori: es triga el mateix a llegir qualsevol casella. I la DRAM no «perd la informació cada mil·lisegon», com diu un temari. Aguanta desenes de mil·lisegons, i es refresca molt abans de perdre-la.
:::

## 6.2 La recepta general: la màquina d'estats ★

![](img/maquina.png){width=16.5cm}

A l'esquerra hi ha qualsevol circuit seqüencial, des d'un comptador fins a un processador. Les **portes** miren les entrades i l'estat actual, i decideixen l'estat següent. Els **biestables** el guarden quan arriba el rellotge. I l'estat torna a les portes: és el cable de l'apartat 1.

A la dreta, l'exemple més conegut. Un semàfor té tres colors, però aquí hi ha quatre estats, perquè el vermell en dura dos. Amb **dos** biestables n'hi ha prou. El circuit és un comptador de mòdul 4, i n'hi ha prou amb dues portes diminutes per encendre els llums: verd $\overline{Q_1}\cdot\overline{Q_0}$ i groc $\overline{Q_1}\cdot Q_0$. El vermell és directament $Q_1$, sense cap porta.

Si les sortides depenen **només de l'estat**, com aquí, és una màquina de **Moore**. Si depenen també de les entrades del moment, de **Mealy**: reacciona abans i sovint té menys estats, però deixa passar els sotracs de l'entrada.

**Els sis passos per dissenyar-ne una:** entendre el problema i dir-ne els estats; dibuixar el **diagrama** amb rodones i fletxes; donar un número binari a cada estat; fer la **taula** d'estat actual i següent; simplificar amb **Karnaugh**; i comprovar què passa amb els estats que sobren. L'últim pas és el que tothom oblida.

És la mateixa manera de pensar que el **GRAFCET** (tema 70): etapes i condicions per passar de l'una a l'altra. I és com es programen les coses que han d'esperar, amb una variable que diu «on soc». Una rentadora, un ascensor, un torn d'entrada o un personatge de videojoc són màquines d'estats.

# ![](img/ic_xip_D.png){height=0.55cm} 7 · Els circuits seqüencials avui

::: {custom-style="Clau"}
**★ En una línia:** ja gairebé ningú no compra biestables solts, però mai no se n'havien fabricat tants. El 2026, la memòria s'ha convertit en més de la meitat del negoci mundial dels xips.
:::

![](img/xifres_avui.png){width=16.5cm}

**La memòria mana.** L'organització WSTS preveu que el 2026 es tanqui amb **1,02 bilions de dòlars** en vendes de memòria, un 345 % més que el 2025. Seria la primera vegada que passa del bilió, i el **56,7 %** de tot el mercat de semiconductors (previsió de l'1 de desembre de 2026). Hi pesa sobretot la intel·ligència artificial, que necessita memòria molt ràpida enganxada al processador, i també la pujada de preus. És una previsió, i no tothom creu que el ritme continuï el 2027.

**Les FPGA.** Són xips amb milers de caselles, cadascuna amb una petita taula de veritat i un biestable D. Es programen descrivint el circuit amb un llenguatge com VHDL o Verilog. És el mateix que hem vist, a l'engròs: portes, biestable i rellotge.

**El programa en lloc del circuit.** Per a un comptador d'aula o un petit electrodomèstic, avui surt més a compte un microcontrolador. La variable `voltes = voltes + 1` fa la feina d'uns quants xips. Però per dins hi ha un registre, un sumador i un rellotge. El circuit no ha desaparegut: ha quedat a sota.

**El consum del tic-tac.** En un processador, el rellotge arriba a tots els biestables i canvia sempre, encara que no hi hagi feina. És una part important del consum (tema 63). Per això els xips actuals **tanquen el rellotge** de les zones que descansen. Fer callar el director estalvia bateria.

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple resolt: el cronòmetre de la cursa ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Per a la cursa de l'institut volem un cronòmetre fet amb biestables. **a)** Un cristall de quars oscil·la a **32.768 Hz**: quants biestables calen per tenir un pols per segon? **b)** Les desenes de segon van de 0 a 5: quants biestables, i quants estats sobren? **c)** Resol-ho tallant el compte. **d)** Dissenya'l síncron, amb biestables D. **e)** A quina freqüència pot anar cada versió?
:::

**a) Del quars al segon.** Cada biestable T divideix per dos, i $32.768=2^{15}$. En calen **quinze**, i surt exactament 1 Hz. No és casualitat: es fabrica el cristall amb aquesta freqüència per poder fer això. El retard del dominó, $15\cdot 35=525$ ns, no té cap importància davant d'un segon.

**b) Les desenes.** Sis estats. Com que $2^2<6\leq 2^3$, calen **tres** biestables, i en sobren dos: el 6 i el 7.

**c) Tallant.** Un comptador asíncron de tres bits arriba al 6 (110). Una NAND amb $Q_2$ i $Q_1$ dona un 0 just en aquest moment i activa el *clear*. Funciona, però el 6 existeix durant unes desenes de nanosegons. En un visualitzador no es veu. Si aquest senyal ha de fer avançar els minuts, pot donar problemes.

**d) Síncron.** Fem la taula. L'estat següent és el que ha d'haver-hi a les entrades D:

| Estat | $Q_2Q_1Q_0$ | $D_2D_1D_0$ | Va a |
|----------|--------------|--------------|----------|
| 0 | 000 | 001 | 1 |
| 1 | 001 | 010 | 2 |
| 2 | 010 | 011 | 3 |
| 3 | 011 | 100 | 4 |
| 4 | 100 | 101 | 5 |
| 5 | 101 | 000 | 0 |

Amb Karnaugh, fent servir el 6 i el 7 com a indiferents:

$$D_0=\overline{Q_0}\;;\;\;D_1=\overline{Q_2}\cdot\overline{Q_1}\cdot Q_0+Q_1\cdot\overline{Q_0}\;;\;\;D_2=Q_1\cdot Q_0+Q_2\cdot\overline{Q_0}$$

![](img/exemple.png){width=16.5cm}

**L'últim pas, el que s'oblida.** I si en engegar surt un 6? Substituint, el 6 va al 7 i el 7 va al 4. Al cap de dos passos ja és dins de la roda. El disseny **es corregeix sol**. Si no ho fes, caldria tornar als indiferents i triar-los millor.

**e) Velocitat.** La versió asíncrona de tres bits necessita $3\cdot 35=105$ ns, uns 9,5 MHz. La síncrona, amb dues portes de 18 ns en sèrie:

$$T_{min}=35+2\cdot 18+20=91\ \text{ns}\;;\;\;f_{max}=\frac{1}{91\cdot 10^{-9}}=11\ \text{MHz}$$

Amb tres bits gairebé empaten. Amb setze, la síncrona és sis vegades més ràpida. Per a un cronòmetre, totes dues van sobradíssimes: **la raó per triar la síncrona no és la velocitat, sinó que no diu mai un número fals**.

::: {custom-style="Clau"}
**★ Conclusió:** un rellotge de polsera és el tema sencer en miniatura. Un oscil·lador, quinze fitxes de dominó que divideixen per dos, i uns comptadors de mòdul 10, 6 i 24. I abans de donar un disseny per bo, cal preguntar què fa si s'equivoca.
:::

**Variant per a l'ESO (4t): el polsador que no es descompta.** Dues NAND d'un 74HC00 a 5 V, creuades. Un polsador commutat amb el comú a massa i dues resistències de 10 kΩ al positiu. Un LED amb 330 Ω a la sortida. L'alumnat omple la taula, desconnecta un fil i comprova que el LED **continua encès**. Després hi connecta un comptador, primer directament des del polsador i després des del biestable, i apunta quant marca cadascun després de vint pulsacions. La diferència són els rebots. La pregunta bona: on és guardada la informació, si ningú no toca res?

**Variant de batxillerat: comptar fins a sis sense cap porta.** Tres biestables D en Johnson: $D_0=\overline{Q_2}$, $D_1=Q_0$, $D_2=Q_1$. Començant per 000, la seqüència $Q_0Q_1Q_2$ és 000, 100, 110, 111, 011, 001, i torna a començar. Sis estats, zero portes, i a cada pas canvia un sol bit. És millor que el nostre? No del tot. Els dos estats que falten, 010 i 101, van l'un a l'altre **per sempre**. Si hi cau, no en surt. A més, per ensenyar un 3 en un visualitzador cal traduir el codi. L'alumnat compara els dos dissenys i n'ha de defensar un: és una discussió d'enginyeria de veritat, amb arguments a banda i banda.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Cada volta compta» → avaluació i DUA → seguretat. L'alumnat de 4t construeix els comptavoltes d'una cursa solidària, i descobreix que la primera corredora ha fet quatre voltes en un segon.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE5**, crit. 5.3: automatitzar processos i objectes amb la programació de sistemes de control | *Pensament computacional, programació i robòtica*: la variable que compta i recorda. No s'hi anomenen els biestables |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1: sistemes automàtics. **CE5**, crit. 5.2: simuladors | *Operadors tecnològics*: simbologia i **circuits digitals senzills** |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE4**, crit. 4.5: experimentar i dissenyar circuits combinacionals i **seqüencials**, físics i simulats | *Sistemes elèctrics i electrònics*: **electrònica digital seqüencial**, amb disseny, representació, aplicació i experimentació en simuladors |

És a **2n de batxillerat** on el tema té nom propi. A les PAU, els sistemes seqüencials i combinacionals consten entre els continguts de Tecnologia i Enginyeria (presentació de la coordinació, octubre de 2025).

**Progressió.** A 2n i 3r d'ESO, una variable que compta, amb blocs. A 4t, el biestable RS amb dues NAND i un comptador ja fet. A 2n de batxillerat, taules, diagrama d'estats i disseny amb biestables D o JK. **Interdisciplinarietat:** Matemàtiques (binari, potències de dos, residus: un comptador de mòdul 6 és l'aritmètica del rellotge), Educació Física (la cursa i les dades), Física (oscil·lacions del quars) i Història (Colossus i el xifratge).

## 9.2 Mini situació d'aprenentatge: «Cada volta compta» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** en una cursa solidària, cada família aporta uns cèntims per cada volta que fa el seu corredor. Comptar a mà amb pals en un paper acaba en discussions. Cada equip construeix un **comptavoltes** amb un polsador gros que el corredor pica en passar. Ha de marcar fins a 99, s'ha de llegir de lluny i **ha de ser just**.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Escalfar (1 s) | Cursa de prova al pati, amb dos comptadors humans per corredor. Quants cops coincideixen? | CE1 · 1.1 |
| 2 Recordar (2 s) | El biestable humà, el simulador i el RS amb un 74HC00. Taula i cronograma | *Operadors tecnològics* · CE5 · 5.2 |
| 3 Comptar (2 s) | Trien: dues dècades amb visualitzador, o una placa amb programa. Caixa i polsador gros | CE2 · 2.2 · CE4 · 4.1 |
| 4 Caçar (2 s) | Prova amb corredors de veritat. Troben els rebots, els resolen i escriuen l'**acta de fiabilitat** | CE2 · 2.3 |
| 5 Córrer (1 s) | El dia de la cursa, cada equip s'encarrega d'un corredor o d'un carril | CE1 · 1.1 |

**El moment clau** és a la fase 4. La primera corredora fa una volta, pica el polsador, i el marcador diu **quatre**. Algú crida que fa trampes. Ella diu que només l'ha tocat un cop, i té raó. Repassen el circuit i no hi troben cap error, perquè no n'hi ha: és el metall, que rebota. Ho veuen gravant el senyal amb una placa o amb l'oscil·loscopi. Els equips del circuit ho arreglen amb el biestable de la fase 2, que fins aleshores semblava un exercici. Els del programa, ignorant el polsador durant uns mil·lisegons. I surt la pregunta seriosa: quants? Si són massa pocs, rebota. Si són massa, dos corredors que arriben junts compten com un.

**La segona trampa.** A mitja prova es desconnecta la bateria, i el marcador torna a zero. Ningú no havia pensat que un biestable és volàtil. Alguns equips ho guarden a l'EEPROM, i altres decideixen apuntar el número cada cinc minuts en un paper. Totes dues solucions són bones si s'expliquen.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: comprensió de la **memòria** (taula i cronograma), qualitat del muntatge, **fiabilitat** demostrada i treball d'equip. L'evidència central és l'acta: cent pulsacions, quantes n'ha comptat i què s'ha canviat. Un comptador que falla dos cops de cada cent amb l'acta honesta val més que un de «perfecte» sense proves. Pregunta final individual: «per què una porta I no pot comptar?».

**DUA.** El **biestable humà** ho fa entendre a tothom: dues persones cara a cara i una regla, «si l'altre té la mà alçada, jo l'abaixo». Es toca una espatlla i la parella es queda en el nou estat. El comptador binari es fa amb quatre persones en fila que s'aixequen i s'asseuen. Hi ha plantilles amb el circuit mig muntat, cronogrames amb cel·les per pintar i rols rotatius. Els tres llocs de treball, circuit, programa i caixa, permeten entrar-hi per camins diferents. El comptavoltes ha de sonar i vibrar, a més d'encendre's, i l'ha de poder picar algú que vagi en cadira de rodes. **Ampliació:** cronòmetre amb un cristall de 32.768 Hz i un 4060, que només divideix fins a $2^{14}$: quin biestable hi falta? **Perspectiva de gènere:** el Colossus l'operaven sobretot dones del servei naval, i van haver de callar durant dècades.

**Context local.** Es pot vincular a una cursa solidària del centre o d'una entitat de Caldes de Montbui. L'encàrrec té data, públic i conseqüències: si el comptador s'equivoca, algú paga de més.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Elèctrica:** 5 V d'un port USB o una bateria protegida, mai 230 V, i encara menys a l'aire lliure o amb les mans suades. **Bateries de liti:** sense curtcircuits ni cops, dins d'una caixa. **Xips:** cap entrada a l'aire, 100 nF per xip i agafats pels extrems (tema 63). **Soldadura:** ulleres, suport i ventilació, amb estany sense plom. **La cursa:** polsador sense cantons vius, a l'alçada del pit i **fora** de la línia de pas; cables coberts o recollits perquè ningú no hi ensopegui. **Dades:** el marcador porta un número de dorsal, no el nom. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Tot surt d'un cable que torna enrere. Amb ell, dues portes passen de respondre a **recordar**. El balancí, la foto i el boli guarden un bit cadascun. Amb un rellotge comú, en fan paraules, comptes i armaris sencers. I amb unes portes que decideixin el pas següent, es fa qualsevol màquina que segueixi un ordre, del semàfor al processador. A l'aula, el dia que el marcador diu quatre i la corredora diu una, s'entén de cop per què una màquina també ha de saber què ha passat abans.
:::

Connecta amb els temes 62 (Karnaugh i codi Gray), 63 (famílies i retards), 60 (multivibradors amb transistors), 59 (retenció amb contactor), 9 (memòria de l'ordinador), 70 (GRAFCET i PLC), 49 i 69 (motors pas a pas) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Fulls de dades (Texas Instruments):** SN74HC74 (SCLS094F, 2021), per als temps · SN74HC00 (SCLS181H, 2021), per al retard de les portes. Els altres xips esmentats (74HC595, 74HC165, 74HC393, 74HC163, CD4017, CD4026 i 4060) són de catàleg: consulta'n el full abans de muntar-los.

**Dades (consultades el desembre del 2026):** WSTS, previsió de tardor de l'1 de desembre de 2026, recollida per VLSI Korea i J-Core Research · J. Ganssle, *A Guide to Debouncing* (rev. 3, 2008) · *HiRA* (arXiv 2209.10198, 2022), per al refresc de la DDR4 i la DDR5 · «Re-creating the First Flip-Flop», *IEEE Spectrum* (2018) · Coordinació de les PAU de Tecnologia i Enginyeria, presentació als centres (22 d'octubre de 2025).

**Llibres de consulta:** Floyd, *Fundamentos de sistemas digitales* · Tocci, *Sistemas digitales* · Mano, *Diseño digital* · Horowitz i Hill, *The Art of Electronics*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Material base:** Oposinet T6/Tema 64, contrastat amb T2, T5 i la versió en català (Tcat/Tema 64-1). Dels temes ja fets s'aprofiten Karnaugh i el codi Gray (62), els retards i la cel·la CMOS (63) i el biestable amb transistors (60).

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El RS amb NAND té entrades «actives amb 1» (T6) | Actives amb **0**, com ell mateix explica tot seguit |
| Per comptar m estats cal $2^n>m$ (T6) | $2^n\geq m$: amb 3 biestables se'n compten 8 |
| Els comptadors asíncrons «divideixen per múltiples de 2» (T5) | Per **potències** de 2: 2, 4, 8, 16 |
| En els síncrons no hi ha «temps de retard» (T5) | N'hi ha un, que **no creix** amb els bits si les portes són les mateixes |
| Desplaçament lògic amb bit de signe i aritmètic sense (T2) | Al revés: l'**aritmètic** conserva el signe |
| El biestable D és sempre per flanc (T2) | També hi ha el D **per nivell** (*latch*) |
| JK: «J (S), K (S)» (Tcat) | K fa de **R** (*reset*) |
| La DRAM perd la informació «cada ms» (Tcat) | Es refresca cada **32 o 64 ms** |
| La família amb més comptadors és la TTL (T2 i T6) | Avui es fan servir versions **CMOS** (74HC) o programables |
| Connectar $\overline{Q}$ o Q decideix si compta endavant (T5) | Depèn també de si el flanc és de **pujada o de baixada** |
| Cap menció de la metastabilitat, de Moore i Mealy ni de les FPGA | Apartats 3.4, 6.2 i 7 |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **65 i 67 Control i comparadors** | Rebots (2.3) · memòria d'un estat (2.1) |
| **66 Captadors** | Comptar polsos d'un encoder i filtrar-los (2.3 i 5) |
| **68 Adaptació de senyals** | Comptadors dins dels convertidors A/D (5) · metastabilitat (3.4) |
| **69 Actuadors** | Comptador en anell per a motors pas a pas (5.4) |
| **70 Control programat** | Màquina d'estats i GRAFCET (6.2) · volàtil o no (6.1) |
| **9 Sistemes informàtics** | Registres i cel·les de memòria (4 i 6.1) |
| **Part pràctica** | Disseny d'un comptador de mòdul 6 amb Karnaugh (8) · cronogrames (3.2 i 5.1) |
