# Tema 9 · Dossier de consulta

*Sistemes informàtics: estructura, elements components i la seva funció en el conjunt. Programes: tipus i característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Les portes lògiques són al tema 62 i els microcontroladors i autòmats, al 70: aquí es parla de l'**ordinador** i dels seus **programes**.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «mou, guarda, mana».** L'ordinador **mou** bits (estructura: CPU i busos), els **guarda** (components: memòries i discos) i algú **mana** què se'n fa (els programes). És exactament l'ordre del títol oficial: estructura, elements i programes. Si et perds, torna a la lletra A: tot el tema és el camí que fa des del teclat fins a la pantalla.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_ordinador_D.png){height=0.55cm} 1 · Introducció: què és un sistema informàtic ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un ordinador és una màquina que no està feta per a cap tasca concreta: el maquinari hi posa la capacitat i el programa hi posa la feina.* Una rentadora només renta. Un ordinador és una calculadora, un piano o un cinema segons el programa que hi ha a la memòria. Aquesta és la diferència que explica tot el tema.
:::

Un **sistema informàtic** és un conjunt de components físics, programes, dades i persones que treballen junts per tractar informació de manera automàtica. La paraula *informàtica* ve justament d'aquí: el francès Philippe Dreyfus va unir *information* i *automatique* el 1962. Tractar informació vol dir fer-hi quatre coses: **rebre-la, processar-la, guardar-la i comunicar-la**.

![](img/capes.png){width=16.5cm}

El sistema es pot llegir per **capes**, i cada una només parla amb la del costat:

- **Maquinari** (*hardware*): el que es pot tocar. Circuits, discos, pantalles, cables.
- **Sistema operatiu**: el programa que administra el maquinari i el reparteix.
- **Aplicacions**: els programes amb què fem coses.
- **Persones i dades**: qui l'usa, qui el manté i la informació que hi circula.

L'avantatge de les capes és pràctic. Qui programa un editor de textos no ha de saber quina marca de disc tens: demana al sistema operatiu «desa això» i ell s'ho fa. També ajuda a **diagnosticar**. Quan un ordinador falla, la primera pregunta és en quina capa: el cable, el sistema, l'aplicació o la persona?

## 1.1 Tot són bits

Un ordinador només distingeix dos estats elèctrics, que anomenem 0 i 1 (els nivells de tensió són al tema 62). Un **bit** és un d'aquests dígits i un **byte** en són vuit, de manera que un byte té $2^8=256$ combinacions. La resta és un acord sobre **què representa cada combinació**:

- **Text.** La lletra A és el nombre 65, que en binari s'escriu 0100 0001. L'estàndard actual és **Unicode**, codificat gairebé sempre en **UTF-8**: les lletres bàsiques ocupen 1 byte, la «ç», 2, i una emoticona sol ocupar-ne 4.
- **Imatge.** Una quadrícula de píxels, i cada píxel són tres nombres (vermell, verd i blau) d'un byte.
- **So.** Mostres de la pressió de l'aire: 44.100 per segon en un CD.
- **Instruccions.** També són nombres. Això és el que fa possible que un programa es guardi com qualsevol altra dada.

::: {custom-style="Alerta"}
**⚠ Dues trampes amb les unitats.** Primera: **1 kB són 1.000 bytes**, no 1.024. Els 1.024 són un **KiB** (kibibyte), un prefix que la Comissió Electrotècnica Internacional va definir el 1998 i que avui recull la norma IEC 80000-13. Segona: les connexions es mesuren en **bits** per segon (Mb/s) i els fitxers en **bytes** (MB). Una fibra de 300 Mb/s baixa com a màxim 37,5 MB cada segon.
:::

# ![](img/ic_xip_D.png){height=0.55cm} 2 · L'estructura: com s'organitza per dins ★

::: {custom-style="Clau"}
**★ En una línia:** gairebé tots els ordinadors segueixen l'**arquitectura de Von Neumann**: una **CPU** (que controla i calcula), una **memòria** on conviuen dades i instruccions, i unes unitats d'**entrada i sortida**, tot unit per **busos**. La CPU repeteix sense parar un cicle: busca, descodifica, executa i desa.
:::

## 2.1 El programa emmagatzemat

Els primers ordinadors electrònics es programaven canviant cables. L'**ENIAC**, presentat el 1946, tenia unes 18.000 vàlvules i preparar-hi un càlcul nou podia costar dies. Aquesta feina la feien sis matemàtiques: Kathleen McNulty, Betty Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas i Ruth Lichterman. Durant dècades les fotos es publicaven sense dir qui eren. És un exemple curt i molt potent per a l'aula.

La solució era guardar les instruccions a la mateixa memòria que les dades. **John von Neumann** la va descriure el 1945 en un informe sobre el successor de l'ENIAC, l'EDVAC, i per això porta el seu nom, tot i que la idea també era d'Eckert i Mauchly. La base teòrica venia d'**Alan Turing**, que el 1936 havia imaginat una màquina universal capaç d'imitar-ne qualsevol altra. El primer programa emmagatzemat es va executar a Manchester el 21 de juny de 1948.

![](img/vonneumann.png){width=16.5cm}

## 2.2 Les parts i la funció de cadascuna ★

**La CPU** o processador interpreta i executa les instruccions. A dins hi ha tres blocs:

- La **unitat de control** llegeix cada instrucció i dona ordres a la resta. És el director d'orquestra: no toca cap instrument.
- La **unitat aritmeticològica** (UAL o ALU) suma, resta, compara i fa operacions AND, OR o NOT.
- Els **registres** són unes poques caselles rapidíssimes per a les dades del moment. Dos tenen nom propi: el **comptador de programa**, que guarda l'adreça de la instrucció següent, i el **registre d'instrucció**, que guarda l'actual.

**La memòria principal** (RAM) és una llista enorme de caselles numerades. Cada casella té una **adreça** i un **contingut**, com una bústia té un número i unes cartes a dins.

**Les unitats d'entrada i sortida** connecten l'ordinador amb el món. Cada una té un **controlador**, un circuit que tradueix entre el dispositiu i el bus i que estalvia feina a la CPU.

**Els busos** són els camins compartits. El d'**adreces** diu *on*, el de **dades** porta *què* i el de **control** diu *si es llegeix o s'escriu*. Amb $n$ línies d'adreça es poden assenyalar $2^n$ caselles:

$$2^{32}=4\,294\,967\,296\ \text{bytes}=4\ \text{GiB}$$

Per això els sistemes de 32 bits es quedaven curts a partir dels 4 GiB de memòria, i per això avui són de **64 bits**.

::: {custom-style="Alerta"}
**⚠ La RAM no és dins la CPU.** Diversos temaris antics la compten com una part de la unitat central de procés. En l'esquema de Von Neumann són blocs diferents. El que sí que hi ha dins del xip del processador és la **memòria cau**, que és una altra cosa (apartat 3.2). I la caixa de l'ordinador tampoc no és «la CPU», encara que molta gent ho digui.
:::

## 2.3 El cicle d'instrucció ★

![](img/cicle.png){width=16.5cm}

Una instrucció sola és molt pobra: «porta aquesta dada», «suma», «compara», «salta a aquella adreça». Sumar dos nombres que són a la memòria ja en demana quatre:

| Instrucció | Què fa | Qui hi treballa |
|----------------|--------------------------------|----------------------------|
| CARREGA R1, 100 | Copia al registre R1 el que hi ha a l'adreça 100 | Busos i memòria |
| CARREGA R2, 101 | El mateix amb l'adreça 101, a R2 | Busos i memòria |
| SUMA R3, R1, R2 | Suma els dos registres i ho deixa a R3 | UAL |
| DESA R3, 102 | Copia el resultat a l'adreça 102 | Busos i memòria |

Fixa't que de quatre instruccions només una calcula. Les altres **mouen dades**. Els ordinadors passen bona part del temps portant coses amunt i avall, i d'aquí ve el nom de *coll d'ampolla de Von Neumann*: la CPU espera la memòria.

El ritme el marca el **rellotge**. A 3,5 GHz, un cicle dura

$$T=\frac{1}{f}=\frac{1}{3{,}5\cdot 10^{9}}=0{,}29\ \text{ns}$$

En aquest temps la llum recorre menys de 9 cm. És una dada que a classe deixa tothom callat, i a més explica una decisió de disseny: la memòria ràpida ha d'estar **físicament a prop** del processador.

## 2.4 Per què un processador és més ràpid que un altre

Els temaris antics ho resolen amb els GHz. No n'hi ha prou. La freqüència dels processadors d'escriptori fa vint anys que creix poc, perquè pujar-la dispara la potència que s'ha de dissipar en forma de calor. La millora ha vingut d'altres bandes:

- **Més nuclis.** Un processador de vuit nuclis són vuit CPU en un xip. Només ajuda si la feina es pot repartir.
- **Més instruccions per cicle.** Amb la **segmentació** (*pipeline*), mentre una instrucció s'executa la següent ja es descodifica. És una cadena de muntatge (tema 10). Una CPU moderna acaba **diverses** instruccions a cada cicle.
- **Més memòria cau**, per esperar menys.
- **Especialistes.** La **GPU** fa milers d'operacions senzilles alhora, ideal per a gràfics i per a intel·ligència artificial. La **NPU** està dedicada a executar xarxes neuronals gastant poc.

::: {custom-style="Memoria"}
**◆ La cuina.** La **CPU** és un xef: sap fer qualsevol plat, d'un en un i molt de pressa. La **GPU** són mil pinxos: només saben pelar patates, però en pelen mil alhora. La **RAM** és el taulell on tens els ingredients oberts, i el **disc**, el rebost. Un taulell petit fa anar i venir del rebost: això és un ordinador que va lent per falta de RAM.
:::

**x86 o ARM?** Són dos **jocs d'instruccions**, dos idiomes de màquina. El primer és el dels PC amb Intel o AMD; el segon, el de gairebé tots els mòbils i el dels ordinadors d'Apple des del 2020. Un programa compilat per a un no funciona directament a l'altre. N'hi ha un tercer, **RISC-V**, que és obert: qualsevol el pot fer servir sense pagar llicència, i Europa hi té posades expectatives.

Una variant important és l'**arquitectura Harvard**, que separa la memòria del programa de la de les dades. És la dels microcontroladors com el de l'Arduino UNO (tema 70). I els processadors actuals són un híbrid: Harvard per dins, a la primera memòria cau, i Von Neumann per fora.

# ![](img/ic_ram_D.png){height=0.55cm} 3 · Els elements i la seva funció ★

::: {custom-style="Clau"}
**★ En una línia:** la **placa base** ho connecta tot; la **memòria** s'organitza en una jerarquia perquè no existeix cap memòria que sigui alhora ràpida, gran i barata; i els **perifèrics** tradueixen entre els bits i el món.
:::

## 3.1 La placa base, el mapa de l'ordinador

![](img/placa.png){width=16.5cm}

La **placa base** és el circuit imprès on es connecta la resta. Hi trobes el **sòcol** del processador, les ranures de la **RAM**, el **joc de xips** (*chipset*), que gestiona els ports, les ranures **PCIe** per a targetes i el connector **M.2** per al disc. En un portàtil, sovint la CPU i la RAM estan soldades i no es poden canviar: és un detall que convé mirar **abans** de comprar-lo.

La **font d'alimentació** transforma els 230 V alterns de la xarxa en les tensions contínues que necessiten els circuits (12 V, 5 V i 3,3 V). I la **refrigeració** (dissipador, pasta tèrmica i ventilador) treu la calor. Quan falla, el processador baixa la freqüència ell sol per protegir-se. Un ordinador «vell i lent» de vegades només és un ordinador ple de pols.

La placa porta també una memòria flash amb el microprogramari d'arrencada, l'**UEFI**, successor de l'antiga BIOS. En prémer el botó, comprova els components, troba el disc i hi busca el sistema operatiu, que es carrega a la RAM. Aquesta seqüència, l'**arrencada**, és un bon resum del tema: maquinari, després sistema, després aplicacions.

## 3.2 La jerarquia de memòria ★

![](img/jerarquia.png){width=16.5cm}

El truc que fa que tot plegat funcioni es diu **localitat**: els programes tornen a demanar sovint les dades que acaben d'usar i les del costat. Si aquestes són a la **memòria cau**, la CPU gairebé mai no espera. Amb un exemple: si la cau respon en 1 ns, la RAM en 80 ns més i la dada és a la cau el 95 % de les vegades,

$$t=1+0{,}05\cdot 80=5\ \text{ns}$$

Setze vegades més ràpid que anar sempre a la RAM, amb una memòria cau minúscula. Pujar l'encert al 98 % baixa el temps mitjà a 2,6 ns. Per això el fabricant s'hi gasta tants transistors.

La gràfica fa servir **escala humana**: si un cicle de CPU durés un segon, anar a buscar una dada a la RAM serien gairebé cinc minuts, a un SSD, quatre dies, i a un disc dur mecànic, **un any**. És la imatge que has de recordar del tema.

| | RAM | Emmagatzematge |
|----------------|-----------------------------|-----------------------------|
| Què hi ha | El que s'està fent servir ara | Tot el que s'ha de conservar |
| En apagar | **S'esborra** (volàtil) | Es conserva |
| Mida habitual | 8 a 32 GB | 256 GB a 2 TB |
| Tecnologia | DRAM (DDR4, DDR5) | Flash (SSD) o magnètica (HDD) |

**ROM i companyia.** La ROM clàssica venia escrita de fàbrica i era inalterable; la PROM es podia gravar una vegada; l'EPROM s'esborrava amb llum ultraviolada, i l'**EEPROM**, elèctricament. La descendent d'aquesta última és la **memòria flash**, que avui ho ocupa gairebé tot: el microprogramari de la placa, els SSD, els llapis USB i els mòbils.

## 3.3 L'emmagatzematge

**Disc dur (HDD).** Plats magnètics que giren i un capçal que hi vola per sobre sense tocar-los. A 7.200 voltes per minut, una volta dura 8,3 ms, i de mitjana cal esperar-ne mitja. És mecànica: es pot millorar poc i es trenca amb els cops. A canvi, el gigabyte surt barat, i per això continua viu als centres de dades i a les còpies de seguretat.

**Unitat d'estat sòlid (SSD).** Xips de memòria flash, sense res que es mogui. Els que es connecten per **SATA** arriben a uns 550 MB/s; els **NVMe**, que van directes al PCIe, passen de 3.000. Tenen un desgast: cada cel·la aguanta un nombre limitat d'escriptures, que el controlador reparteix. Per a un ús normal no és un problema.

**Cinta magnètica.** No és una peça de museu. És lenta de trobar-hi res, però molt barata per guardar arxius durant anys, i una cinta desconnectada no la pot xifrar cap atacant.

::: {custom-style="Clau"}
**★ La regla 3-2-1 de les còpies de seguretat:** **tres** còpies de les dades, en **dos** suports diferents i **una** fora de l'edifici. Un disc al costat de l'ordinador no protegeix d'un incendi, d'un robatori ni d'un programa de segrest que ho xifra tot. I una còpia que no s'ha provat mai de restaurar encara no és una còpia.
:::

## 3.4 Els perifèrics

Es classifiquen pel **sentit de la informació**, mirat sempre des de l'ordinador:

- **D'entrada:** teclat, ratolí, micròfon, càmera, escàner, lector de codis, sensors.
- **De sortida:** pantalla, altaveus, impressora, impressora 3D, projector.
- **D'entrada i sortida:** pantalla tàctil, targeta de xarxa, auriculars amb micròfon, comandament amb vibració.

La pantalla dona un càlcul útil. Una imatge de 1.920 × 1.080 píxels amb 3 bytes per píxel són 6,2 MB. A 60 imatges per segon surten **373 MB cada segon**, només per a la pantalla. S'entén de seguida per què hi ha una GPU.

**Els ports.** L'**USB** es va crear per substituir una col·lecció de connectors incompatibles. El connector **USB-C** és reversible i pot portar dades, vídeo i energia pel mateix cable. A la Unió Europea és obligatori per carregar mòbils i tauletes des del 28 de desembre de 2024, i **portàtils des del 28 d'abril de 2026** (Directiva UE 2022/2380). Compte amb el matís: la forma del connector no diu la velocitat. Dos cables USB-C idèntics poden anar a 480 Mb/s o a 40 Gb/s.

::: {custom-style="Memoria"}
**◆ Una mateixa estructura, moltes formes.** Busca sempre les quatre peces: **CPU, memòria, entrada, sortida**. Un mòbil les té totes en un sol **SoC** (sistema en un xip). Un servidor no té pantalla, però sí targeta de xarxa. Una consola té una GPU enorme. Un rellotge intel·ligent, una bateria que ho condiciona tot. El tribunal et pot posar qualsevol aparell al davant: comença per aquí.
:::

# ![](img/ic_finestra_D.png){height=0.55cm} 4 · Els programes: tipus i característiques ★

::: {custom-style="Clau"}
**★ En una línia:** un **programa** és un algorisme escrit en un llenguatge que l'ordinador pot executar. Se'n distingeixen tres famílies: **de sistema** (fan anar la màquina), **de programació** (serveixen per fer altres programes) i **d'aplicació** (fan la feina de l'usuari).
:::

![](img/programari.png){width=16.5cm}

Convé separar tres paraules. L'**algorisme** és el mètode, i es pot escriure en un paper: una recepta, la divisió, el diagrama de flux d'un semàfor. El **programa** és l'algorisme traduït a un llenguatge concret. I el **programari** (*software*) és el conjunt de programes amb la documentació i les dades que els acompanyen.

## 4.1 El sistema operatiu: el gerent ★

És el programa que arrenca primer i es queda sempre en marxa. Té cinc feines:

1. **Gestionar els processos.** Reparteix el temps de CPU entre els programes oberts, amb torns de pocs mil·lisegons. Sembla que tot passi alhora.
2. **Gestionar la memòria.** Dona a cada programa el seu tros i impedeix que en toqui un altre. Si la RAM s'acaba, en trasllada una part al disc, la **memòria virtual**, i tot s'alenteix.
3. **Gestionar els fitxers.** Converteix milions de blocs numerats en carpetes i noms.
4. **Gestionar els dispositius**, mitjançant els **controladors** (*drivers*).
5. **Donar una interfície i protegir.** Finestres o línia d'ordres, usuaris, permisos i actualitzacions.

El centre del sistema és el **nucli** (*kernel*), que s'executa en un mode privilegiat. Les aplicacions van en mode usuari: si una falla, es tanca i prou. Si falla alguna cosa dins del nucli, cau tot.

::: {custom-style="Exemple"}
**▶ Cas real: 19 de juliol de 2024.** L'empresa de seguretat CrowdStrike va enviar una actualització defectuosa a un component seu que treballava **a dins del nucli** de Windows. Uns **8,5 milions d'ordinadors** van quedar amb la pantalla blava (Microsoft, 2024): aeroports, hospitals i bancs. No era cap atac. Era un fitxer de configuració mal provat en el pitjor lloc possible. Explica millor que cap definició què vol dir «mode nucli» i per què una actualització es prova primer amb pocs equips.
:::

Els sistemes més coneguts són **Windows** (Microsoft), **macOS** i **iOS** (Apple), **Android** i **ChromeOS** (Google) i les distribucions de **GNU/Linux**, com ara Ubuntu, Debian o Linkat, la que promou el Departament d'Educació per als centres. Android i ChromeOS també tenen a dins el nucli de Linux, que Linus Torvalds va publicar el 1991. És a dir, el sistema «que no fa servir ningú» és a la majoria de butxaques.

## 4.2 Llenguatges: de la màquina a les persones ★

L'ordinador només entén **codi màquina**, nombres binaris propis de cada processador. L'**assemblador** posa un nom a cada instrucció (`ADD`, `MOV`), però continua lligat al xip. Els **llenguatges d'alt nivell** s'acosten a les persones i serveixen per a màquines diferents: per exemple, C, Java, Python o JavaScript. Els **blocs** de Scratch també són alt nivell, amb l'avantatge que no permeten errors de sintaxi.

Algú ha de fer la traducció. La idea és de **Grace Hopper**, que el 1952 va presentar l'A-0, considerat el primer compilador. Li deien que un ordinador només podia fer aritmètica. Cinc anys més tard, el Fortran d'IBM ja era un llenguatge d'ús general entre científics.

![](img/traductors.png){width=16.5cm}

| | Compilat | Interpretat |
|----------------|-----------------------------|-----------------------------|
| Quan es tradueix | **Abans**, tot sencer | **Durant** l'execució |
| Què reps | Un executable per a cada sistema | El codi i un intèrpret |
| Velocitat | Més alta | Més baixa |
| Errors | El compilador en detecta molts abans | Molts surten en executar |
| Exemples | C, C++, Rust, Fortran, Pascal | Python, JavaScript, Bash |

La frontera s'ha desdibuixat. Java es compila a un codi intermedi que executa una **màquina virtual**, i els navegadors compilen el JavaScript sobre la marxa. L'Arduino és compilat: quan l'alumne prem «Puja», primer es tradueix tot a l'ordinador i després s'envia a la placa.

## 4.3 Les aplicacions

El que l'usuari vol fer. Es poden ordenar de dues maneres. **Per la funció:** ofimàtica (textos, càlcul, presentacions), bases de dades, disseny i CAD, multimèdia, comunicació, educació, jocs, simulació. **Per com s'obtenen:** **estàndard**, iguals per a tothom, o **a mida**, fetes per a una sola organització, que hi encaixen millor i costen molt més de mantenir.

Avui cal afegir-hi una tercera classificació, **on s'executen**:

- **D'escriptori:** instal·lades. Funcionen sense connexió i aprofiten bé la màquina.
- **Mòbils:** es baixen d'una botiga i demanen permisos.
- **Web:** al navegador, sense instal·lar res i sempre actualitzades. Les dades són al servidor d'algú altre.

## 4.4 De qui és el programa: les llicències ★

Un programa està protegit per la **propietat intel·lectual** (text refós aprovat pel RDL 1/1996), igual que una novel·la. En «comprar-lo» s'obté una **llicència d'ús**.

- **Propietari.** L'autor no dona el codi i en limita l'ús i la còpia. Exemples: Windows, AutoCAD.
- **Lliure.** Dona quatre llibertats, definides per Richard Stallman i la Free Software Foundation: **usar-lo, estudiar-lo, compartir-lo i millorar-lo**. Exemples: Linux, LibreOffice, FreeCAD.
- **Gratuït** (*freeware*). No es paga, però el codi és tancat.

Dins del programari lliure hi ha dues grans famílies. Les llicències **amb copyleft**, com la GPL, obliguen que les versions derivades que es distribueixin també siguin lliures. Les **permissives**, com la MIT, deixen incorporar el codi en productes tancats.

::: {custom-style="Alerta"}
**⚠ Lliure no vol dir gratuït, ni gratuït vol dir lliure.** Es pot cobrar per programari lliure, i moltes aplicacions gratuïtes són tancades i es paguen amb dades o publicitat. Tampoc no diguis que el lliure és «més segur» sense matisos: el codi obert es **pot** revisar, però algú ho ha de fer.
:::

**És millor el programari lliure a l'escola?** És un debat real. A favor: estalvi en llicències, allargar la vida dels equips, transparència i independència d'un sol proveïdor. En contra: cal formació i manteniment, algunes eines professionals no hi tenen equivalent complet i les plataformes al núvol integrades resolen moltes coses de cop. Una postura equilibrada és ensenyar **funcions** (què és un estil, què és una referència absoluta) i no menús d'una marca.

## 4.5 Com ha de ser un bon programa

El títol demana «característiques». La norma **ISO/IEC 25010** ordena la qualitat del programari, i amb sis paraules en tens prou:

- **Adequat:** fa el que ha de fer, i ho fa bé.
- **Eficient:** no malgasta temps, memòria ni bateria.
- **Fiable:** aguanta errors i entrades inesperades.
- **Usable:** la gent l'entén, també qui té una discapacitat visual o motriu.
- **Segur:** protegeix les dades i els accessos.
- **Mantenible:** un altre el pot llegir, corregir i ampliar.

L'última és la que l'alumnat menys valora i la que més costa diners. Un programa s'escriu una vegada i es llegeix moltes. Per això puntuem els noms de les variables i els comentaris, encara que «ja funcioni».

::: {custom-style="Memoria"}
**◆ Tres parelles que no s'han de confondre.** **Maquinari i programari:** el que pots colpejar i el que només pots maleir. **Sistema i aplicació:** el que fa anar la màquina i el que et fa anar la feina. **Compilar i interpretar:** traduir un llibre sencer o fer traducció simultània.
:::

# ![](img/ic_nodes_D.png){height=0.55cm} 5 · Connectats: xarxes, núvol i situació actual

::: {custom-style="Clau"}
**★ En una línia:** un ordinador aïllat ja és l'excepció. Una **xarxa** permet compartir recursos i informació, i el **núvol** és fer servir per internet els ordinadors d'algú altre.
:::

## 5.1 La xarxa, en cinc idees

- **Abast.** Una **LAN** és local, com la de casa o la de l'institut. Una **WAN** cobreix grans distàncies. Internet és una **xarxa de xarxes**.
- **Aparells.** El **commutador** (*switch*) uneix els equips d'una LAN. L'**encaminador** (*router*) uneix xarxes diferents. El **punt d'accés** hi afegeix el wifi. L'aparell de casa sol ser tots tres alhora.
- **Adreces.** Cada equip té una **adreça IP**. El **DNS** és l'agenda que tradueix un nom, com ara xtec.cat, en una IP.
- **Paquets.** La informació es trosseja, cada tros viatja pel seu compte i el protocol **TCP** els torna a ordenar i reclama els que falten.
- **Papers.** En el model **client-servidor**, el navegador demana i el servidor respon. En el model **entre iguals** (P2P), tothom fa les dues coses.

**El núvol** es ven a tres nivells: màquines (**IaaS**), plataformes per a qui programa (**PaaS**) i aplicacions acabades (**SaaS**), com el correu o els documents compartits. Els avantatges són l'escala i la col·laboració. Els inconvenients, la dependència de la connexió i del proveïdor, i la pregunta que sempre s'ha de fer: **on són les dades i qui hi pot accedir?** En un centre educatiu això no és filosofia, és protecció de dades.

## 5.2 Els ordinadors avui

![](img/xifres_avui.png){width=16.5cm}

**A casa.** El 86,8 % de les llars catalanes tenien algun tipus d'ordinador el 2025, i el 99,6 %, telèfon mòbil (Idescat, 2026). La bretxa digital, doncs, ja no és tant tenir connexió com tenir un aparell adequat i saber-lo fer servir. A Espanya, el 54,8 % de la població de 16 a 74 anys ha usat eines d'IA generativa els últims tres mesos (INE, 2026).

![](img/quota_so.png){width=16.5cm}

**Al món.** Si es compten totes les pantalles, el sistema més usat és **Android** i no Windows. Les dades surten de les visites a pàgines web, de manera que mesuren **ús** i no pas ordinadors venuts. A més, durant el 2026 StatCounter ha tingut mesos amb una part important de trànsit sense identificar: són bones per veure l'ordre de magnitud, no pas per discutir dècimes.

**Dalt de tot.** El superordinador més potent de la llista TOP500 és el xinès **LineShine**, amb 2,198 exaflops: més de dos trilions d'operacions per segon (TOP500, novembre de 2026). Si cada persona del planeta fes una operació per segon, la humanitat trigaria uns **nou anys** a fer el que ell fa en un segon. A Barcelona tenim el MareNostrum 5, que s'usa per simular clima, fàrmacs i materials.

**El preu de la memòria.** La demanda de servidors per a IA ha deixat curta la producció de xips. Per al darrer trimestre del 2026 es preveia que la DRAM pugés entre un 10 % i un 15 % més respecte del trimestre anterior, i la flash, entre un 15 % i un 20 % (TrendForce, 2026). Ara el component humil del qual ningú no parlava decideix el preu d'un portàtil. I una conseqüència per a l'aula: **aprofitar els equips que ja tenim** val més que mai.

**El rastre material.** El 2022 es van generar **62 milions de tones** de residus electrònics al món, i només en consta com a ben recollit i reciclat el **22,3 %** (ONU, *Global E-waste Monitor*, 2024). Un exemple proper: Windows 10 va deixar de tenir suport ordinari el **14 d'octubre de 2025**, i molts equips que funcionaven bé no compleixen els requisits de Windows 11. El novembre de 2026, encara era a un de cada quatre ordinadors amb Windows (StatCounter). Llençar-los o donar-los una segona vida? D'aquí surt la situació d'aprenentatge.

# ![](img/ic_formula_D.png){height=0.55cm} 6 · Exemple resolt: per què va lent aquest ordinador? ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un ordinador de l'aula triga molt a obrir un projecte de vídeo de **4 GB**. El disc dur llegeix a **120 MB/s** i, un cop carregat, el processador necessita **6 s** per preparar-lo. Tenim diners per a **una** millora: a) un processador el doble de ràpid o b) un SSD SATA de 500 MB/s. Quina convé? *(Velocitats típiques; dades d'exemple.)*
:::

**Situació inicial.** Sumem el temps de llegir i el de calcular:

$$t_0=\frac{4000\ \text{MB}}{120\ \text{MB/s}}+6=33{,}3+6=39{,}3\ \text{s}$$

El disc s'emporta el 85 % del temps. Ja sabem on mirar.

$$t_a=33{,}3+\frac{6}{2}=36{,}3\ \text{s}\;;\;\;t_b=\frac{4000}{500}+6=8+6=14\ \text{s}$$

![](img/exemple.png){width=16.5cm}

El processador nou estalvia un 8 % del temps; l'SSD, un **64 %**. L'acceleració és $39{,}3/14=2{,}8$. Encara que el disc sigui unes quatre vegades més ràpid, l'ordinador no ho és quatre vegades, perquè els 6 s de càlcul segueixen allà. És la **llei d'Amdahl** (1967). Si la part millorada ocupa una fracció $p$ del temps i s'accelera $s$ vegades,

$$S=\frac{1}{(1-p)+\dfrac{p}{s}}=\frac{1}{0{,}153+\dfrac{0{,}847}{4{,}17}}=2{,}8$$

::: {custom-style="Clau"}
**★ Conclusió:** primer es mesura on se'n va el temps i després es compra. Un processador **infinitament** ràpid deixaria l'espera en 33,3 s. Val per als ordinadors i per a qualsevol sistema tècnic: millorar el que no és coll d'ampolla gairebé no serveix de res.
:::

**Variant per a l'ESO (3r).** Només proporcions. Quant triga a copiar-se un fitxer de 4 GB amb cada disc? I a baixar-lo amb una fibra de 300 Mb/s? Aquí hi ha la trampa dels bits:

$$t=\frac{4\cdot 10^{9}\cdot 8\ \text{bits}}{300\cdot 10^{6}\ \text{bits/s}}=107\ \text{s}$$

Qui s'oblida del 8 obté 13 s. I una pregunta que sempre surt: per què el disc de «500 GB» en mostra 465? Perquè Windows divideix per $2^{30}$ i ho escriu com si fossin GB: $500\cdot 10^{9}/2^{30}=465{,}7$ GiB. No t'han enganyat.

**Variant de batxillerat.** Trobar $S$ en funció de $s$ i estudiar-ne el límit quan $s$ tendeix a infinit: $1/(1-p)=6{,}6$. És una hipèrbola amb una asímptota que vol dir alguna cosa. Es pot representar en un full de càlcul i comparar amb un SSD NVMe de 3.500 MB/s, que deixa el temps en 7,1 s.

# ![](img/ic_alumnes_D.png){height=0.55cm} 7 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Segona vida» → avaluació i DUA → seguretat. L'alumnat obre ordinadors retirats, en troba el coll d'ampolla i els torna a posar en marxa per a algú que els necessita.
:::

## 7.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE6**, crit. 6.1: ús eficient i segur dels dispositius, **analitzant-ne els components** i els sistemes de comunicació; crit. 6.2: crear continguts respectant les llicències; crit. 6.3: organitzar i emmagatzemar la informació amb seguretat. **CE5**, crit. 5.1 i 5.2: algorismes i programació d'aplicacions senzilles. **CE7**, crit. 7.3: economia circular | *Digitalització de l'entorn personal d'aprenentatge*: maquinari i programari, resolució de problemes tècnics, còpies de seguretat. *Pensament computacional, programació i robòtica* |
| **Digitalització, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1 a 1.4: connectar dispositius i xarxes, gestionar el sistema operatiu, resoldre problemes tècnics i fer-ne un ús responsable. **CE3**, crit. 3.2: mesures de protecció | *Dispositius digitals, sistemes operatius i de comunicació*: elements, muntatge i configuració, reutilització |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE5**, crit. 5.1: resoldre tasques amb la configuració d'aplicacions i eines digitals. **CE4**, crit. 4.2: IoT, *big data* i IA amb sentit crític | Aplicacions per a ordinador i mòbil, telecomunicacions |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE5**, crit. 5.1: controlar sistemes tecnològics amb llenguatges de programació i tecnologies emergents | *Automatització*: programació, protocols de comunicació, IoT i *big data* |

La resposta curta per al tribunal: el lloc natural del tema és la **CE6 de Tecnologia i Digitalització**, i la matèria **Digitalització** de 4t la desenvolupa. La progressió: a 1r i 2n, identificar components i ordenar fitxers; a 3r, diagnosticar i programar; a 4t, muntar, configurar i protegir; a batxillerat, l'ordinador com a peça d'un sistema de control. **Interdisciplinarietat:** Matemàtiques (potències, binari, hipèrbola), Física (calor, corrent), Valors Cívics (bretxa digital) i Història (dones a la informàtica).

## 7.2 Mini situació d'aprenentatge: «Segona vida» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, Tecnologia i Digitalització, 8 sessions):** el centre té portàtils arraconats perquè «van lents» o perquè el sistema ja no s'actualitza. Cada equip n'adopta un, en descobreix el coll d'ampolla, el recupera amb programari lliure i l'entrega **amb un manual** a algú que el farà servir.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|--------------|------------------------------------------------|----------------|
| 1 Diagnosticar (1 s) | Cronometren l'arrencada i l'obertura d'un document. Miren al gestor de tasques si va al límit la CPU, la RAM o el disc | CE6 · crit. 6.1 |
| 2 Obrir (2 s) | Desmunten un equip d'escriptori avariat, fotografien cada pas i en fan el mapa amb la funció de cada peça | CE6 · crit. 6.1 |
| 3 Recuperar (2 s) | Netegen, canvien el disc o la RAM si n'hi ha, proven un Linux des d'un llapis USB i l'instal·len | CE6 · 6.1 i 6.2 |
| 4 Mesurar (1 s) | Repeteixen les mateixes proves, fan el gràfic d'abans i després i calculen l'acceleració | CE5 · 5.1 · Matemàtiques |
| 5 Entregar (2 s) | Manual d'una pàgina, demostració a l'usuari i fitxa del que s'ha estalviat en residus | CE6 · 6.2 · CE7 · 7.3 |

**El moment clau** és la sessió 4. Alguns equips hauran millorat molt i d'altres gens. Qui hagi posat més RAM en un ordinador que tenia el problema al disc ho veurà en el gràfic. Aleshores la frase «primer mesura, després compra» ja no la diu el professor.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: diagnòstic justificat amb dades, mapa de components amb la **funció** (no només el nom), rigor de la mesura (tres repeticions i mitjana) i claredat del manual. El manual el prova una persona que no sap informàtica: si se'n surt sola, és bo. Un ordinador que no arrenca, amb el diagnòstic ben raonat, pot treure la nota màxima.

**DUA.** Les peces reals es toquen i es classifiquen, amb etiquetes amb imatge i nom en les llengües de l'aula. El manual es pot fer en text, vídeo o còmic. Rols rotatius: mans, mesura, documentació i usuari. Per a qui ho necessiti, una llista de passos amb fotos. **Ampliació:** ordres bàsiques de terminal, o un petit programa en Python que cronometri la lectura d'un fitxer. **Perspectiva de gènere:** el tornavís passa per totes les mans, i la sessió 2 s'obre amb la foto de les programadores de l'ENIAC.

**Context local.** Els equips recuperats es poden destinar a famílies del centre, a la biblioteca o a una entitat de Caldes de Montbui. Cal parlar-ne abans amb la direcció i la coordinació digital: els ordinadors són en un **inventari** i no es poden regalar sense tràmit.

**Sense ordinadors per obrir?** Hi ha una versió desendollada que funciona a qualsevol aula: el **teatre de la CPU**. Un alumne és el comptador de programa, un altre la unitat de control, un altre la UAL, i la memòria són vint sobres numerats enganxats a la paret. Executen a mà les quatre instruccions de l'apartat 2.3. Amb deu minuts entenen que l'ordinador no «pensa»: segueix ordres petites, molt de pressa.

## 7.3 Seguretat i protecció de dades

::: {custom-style="Alerta"}
**⚠ Amb l'electricitat:** es treballa amb l'equip **desendollat i sense bateria**, i **la font d'alimentació no s'obre mai**, perquè els condensadors poden mantenir una tensió perillosa després de desconnectar-la. Una **bateria inflada** no es toca ni es punxa: s'aparta i es porta a la deixalleria. **Amb les peces:** vores metàl·liques tallants, i descàrregues electrostàtiques que poden fer malbé els xips (es toca abans un metall connectat a terra). **Amb les dades:** abans de cedir un equip se n'**esborra el disc de manera segura**, no n'hi ha prou de buidar la paperera. **Amb el cos:** pantalla a l'alçada dels ulls, pauses i llum lateral (RD 488/1997, temes 17 a 19).
:::

# ![](img/ic_check_D.png){height=0.55cm} 8 · Conclusió ★

::: {custom-style="Clau"}
Un sistema informàtic és una màquina de propòsit general que **mou, guarda i transforma bits** segons el que li **mana** un programa. L'estructura és la que es va descriure el 1945: CPU, memòria, entrada, sortida i busos. Els elements han canviat de mida i de preu, i s'organitzen en una jerarquia per amagar que la memòria és lenta. Els programes formen capes, del nucli del sistema a l'aplicació, i tenen un autor, una llicència i uns errors. A l'aula no es tracta d'aprendre noms de peces que caducaran, sinó de saber **mesurar, diagnosticar i decidir**, i de fer que un ordinador que anava a la deixalleria torni a servir.
:::

Connecta amb els temes 4 (residus), 8 (comunicacions), 10 (automatització de la producció), 14 (IA i llicències), 62 a 64 (portes i memòries) i 70 (control programat).

# ![](img/ic_llibre_D.png){height=0.55cm} 9 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Idescat, *Enquesta sobre equipament i ús de TIC a les llars 2025* (30 de gener de 2026) · INE, *Encuesta TIC-Hogares 2026* (11 de novembre de 2026) · StatCounter Global Stats, sistemes operatius i versions de Windows (novembre de 2026) · TOP500, 68a llista (16 de novembre de 2026) · TrendForce, previsió de preus de memòria (30 de setembre de 2026) · ITU i UNITAR, *Global E-waste Monitor 2024* · Microsoft, cicle de vida de Windows 10, i nota sobre la incidència de CrowdStrike (juliol de 2024).

**Història:** Turing, «On Computable Numbers» (1936) · Von Neumann, *First Draft of a Report on the EDVAC* (1945) · Amdahl, «Validity of the Single Processor Approach» (1967) · ENIAC Programmers Project.

**Llibres de consulta:** Patterson i Hennessy, *Computer Organization and Design* · Tanenbaum, *Structured Computer Organization* i *Modern Operating Systems*.

**Normes i legislació:** IEC 80000-13 (prefixos binaris) · ISO/IEC 25010 (qualitat del programari) · Directiva (UE) 2022/2380 (carregador comú) · RDL 1/1996 (propietat intel·lectual) · RD 488/1997 (pantalles de visualització).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització, de Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T5/Tema 9, contrastat amb T3/Tema 9. Del tema 70 s'aprofiten la CPU i els busos; del 62, la representació binària.

# ![](img/ic_alerta_D.png){height=0.55cm} 10 · Annexos

## 10.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| La CPU inclou la memòria principal (T3, T5) | Són blocs **separats**; dins del xip hi ha la memòria **cau** |
| 1 kilobyte = 1.024 bytes (T3, T5) | 1 kB = 1.000 bytes; **1 KiB = 1.024** (IEC 80000-13) |
| Els discos durs tenen un accés de microsegons (T3, T5) | De **mil·lisegons**; els microsegons són dels SSD |
| La càmera web és un perifèric de sortida (T5) | És d'**entrada** |
| Pascal és un llenguatge interpretat (T5) | És, normalment, **compilat** |
| Entre pols i pols de rellotge només hi ha una acció (T5) | Segmentació i diversos nuclis: **moltes** alhora |
| Com més GHz, més ràpid (T5) | Depèn també de nuclis, instruccions per cicle i memòria cau |
| La ROM guarda «programes d'ús molt freqüent» (T5) | Guarda el microprogramari d'**arrencada**; avui és **flash** |
| Sistemes d'exemple: MS-DOS, OS/2, Windows XP (T5) | Windows 11, macOS, Linux, Android, iOS i ChromeOS |
| Disquet, CD-ROM i mòdem com a elements habituals | SSD, USB-C, wifi i núvol (apartats 3 i 5) |
| Cap referència a GPU, llicències, núvol ni IA | Apartats 2.4, 4.4 i 5 |

## 10.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **70 Control programat** | Harvard i Von Neumann (2.4) · compilar i pujar (4.2) |
| **62 a 64 Electrònica digital** | Bits i codis (1.1) · tipus de memòria (3.2) |
| **4 Impacte ambiental** | Residus electrònics i obsolescència (5.2) · SA «Segona vida» |
| **14 Avaluació d'idees** | Mesurar abans de decidir: coll d'ampolla (6) |
| **17 a 19 Seguretat** | Font d'alimentació, bateries i pantalles (7.3) |
| **Part pràctica** | Traductors i Arduino (4.2) · taula d'encaix (7.1) |
