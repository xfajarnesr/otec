# Tema 70 · Dossier de consulta

*Control programat: tipus, elements i característiques · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Els sensors són al tema 66, els actuadors al 69 i la teoria del llaç tancat al 65: aquí només se'n diu el que cal per entendre **qui decideix i com**.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «qui, què, com, en quina llengua i quan».** **Qui** decideix (els tipus), de **què** està fet (els elements), **com** treballa (el cicle), en **quina llengua** se li parla (els llenguatges) i **quan** convé cada un (les característiques i la tria). Si et quedes en blanc, dibuixa el cicle de scan: d'allà surt tota la resta.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *en el control programat, el comportament de la màquina no és als cables, sinó en un text que es pot llegir, corregir i copiar.* D'aquí surten tots els avantatges (flexibilitat, cost, comunicació) i també tots els perills (errors de codi, retards, ciberatacs).
:::

![](img/mapa.png){width=16.5cm}

**Controlar** és fer que una màquina o un procés es comporti com volem sense que ningú hi hagi d'estar a sobre. Tot sistema de control té tres peces: un **sensor** que mesura, un **controlador** que decideix i un **actuador** que fa. El tema es pregunta per la peça del mig quan qui decideix és un **programa**.

Una definició que pots dir tal qual: el **control programat** és aquell en què un dispositiu digital amb memòria llegeix unes entrades, executa una seqüència d'instruccions emmagatzemada i genera unes sortides, de manera que la funció es canvia **modificant el programa i no el circuit**.

## 1.1 De la lògica cablejada a la lògica programada ★

![](img/cablejada.png){width=16.5cm}

En la **lògica cablejada** la funció és el circuit. Si vull que un motor s'engegui amb un polsador i es pari amb un altre, connecto relés d'una manera concreta (tema 59), o portes lògiques (tema 62), o vàlvules pneumàtiques (tema 61). Funciona, és ràpida i es veu. Però si demà vull que, a més, s'aturi al cap de deu minuts, he d'obrir l'armari, afegir un temporitzador i recablejar.

En la **lògica programada** connecto cada polsador a una entrada i cada motor a una sortida, i prou. La relació entre tots dos la dona el programa. Els mateixos fils serveixen per a mil maniobres. Un **temporitzador**, un **comptador** o una **memòria**, que abans eren aparells que calia comprar, ara són línies de codi.

La cablejada no ha mort, i convé dir-ho. Es manté on la funció és molt senzilla i no canviarà (l'enllumenat d'un passadís) i on la seguretat depèn de no confiar en cap programa (apartat 6.3).

## 1.2 Una història de targetes, relés i xips

![](img/historia.png){width=16.5cm}

La idea de guardar una seqüència fora de la màquina és molt anterior a l'electrònica. El teler de **Jacquard** (1804) llegia el dibuix del teixit en **targetes perforades**: canviaves les targetes i la mateixa màquina teixia una altra cosa. En una terra de tradició tèxtil com la nostra, és un exemple que val la pena citar.

El salt industrial arriba als Estats Units. El **1968** la divisió Hydramatic de General Motors va demanar un substitut electrònic per als armaris de relés, que calia refer cada vegada que canviava el model de cotxe. Va guanyar una empresa petita, Bedford Associates, amb l'equip de **Dick Morley**. L'aparell es va dir **Modicon 084** perquè era el projecte número 84 de la casa, i es va construir el **1969** (Schneider Electric; ISA). Era el primer **PLC**. Es programava amb un dibuix que imitava els esquemes de relés, i això en va decidir l'èxit: els electricistes ja el sabien llegir.

El **microprocessador** (Intel 4004, 1971) va abaratir-ho tot. El 1993 la norma **IEC 61131-3** va unificar els llenguatges, i el 2005 **Arduino**, nascut a Ivrea (Itàlia) per a estudiants de disseny, va portar el control programat a les escoles. El 2025 ha sortit la quarta edició de la norma dels PLC.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** El 2025 es van superar els **5 milions de robots industrials** en funcionament al món (IFR, *World Robotics 2026*). I des del **20 de gener de 2027** s'aplica el nou **Reglament (UE) 2023/1230 de màquines**, que demana protegir els sistemes de control contra manipulacions, també informàtiques. El dia de l'examen ja serà vigent.
:::

# ![](img/ic_plc_D.png){height=0.55cm} 2 · Tipus de control programat ★

::: {custom-style="Clau"}
**★ En una línia:** els tipus es poden ordenar per **qui decideix** (microcontrolador, PLC, ordinador industrial, FPGA) o per **què decideix** (seqüències, regulació contínua o supervisió). Un sistema real gairebé sempre en combina uns quants.
:::

## 2.1 Segons el dispositiu ★

![](img/tipus.png){width=16.5cm}

**Microprocessador i microcontrolador.** Són la primera confusió que has de desfer. Un **microprocessador** és només la CPU: calcula molt bé, però necessita memòria i perifèrics a fora. És el cor d'un ordinador. Un **microcontrolador** posa la CPU, la memòria, els temporitzadors, els conversors i les entrades i sortides **en un sol xip**. Calcula molt menys, però amb un xip i una pila ja es governa una joguina, un termòmetre o el comandament del garatge. Una rentadora no necessita potència de càlcul: necessita que algú obri i tanqui vàlvules a l'hora exacta.

Les **plaques educatives** són microcontroladors muntats de manera còmoda. L'**Arduino UNO R3** porta un ATmega328P a 16 MHz, amb 14 pins digitals (6 amb PWM) i 6 entrades analògiques (Arduino). La **micro:bit** porta sensors i botons incorporats, i l'**ESP32** hi afegeix wifi i Bluetooth. No s'han de confondre amb una **Raspberry Pi**, que és un ordinador sencer amb sistema operatiu.

**Autòmat programable o PLC.** És un controlador dissenyat per a la indústria: aguanta vibracions, pols, temperatura i soroll elèctric; treballa amb senyals de **24 V**; es munta sobre un carril DIN i s'amplia amb mòduls. N'hi ha de **compactes**, amb tot en una sola caixa, i de **modulars**, on la CPU, la font i cada grup d'entrades i sortides són peces separades. Els més petits, els **relés programables**, són perfectes per a l'aula de batxillerat i per a un garatge.

**Ordinador industrial.** És un PC reforçat. Hi guanya en memòria, pantalles, bases de dades i visió artificial. El punt feble és el **temps real**: un sistema operatiu corrent no garanteix que atendrà un sensor en un temps màxim. Per això es fa servir amb un sistema de temps real o bé per damunt dels PLC, no en lloc seu.

**Lògica programable.** Un **PLD** o una **FPGA** no executa instruccions: el que es programa és la connexió interna de milers de blocs lògics. Tot passa **alhora**, i no per torns, de manera que respon en nanosegons. És maquinari que es descriu amb text (VHDL o Verilog, tema 62).

**Control numèric i robots.** El **CNC** d'una fresadora i el controlador d'un **robot** són control programat especialitzat en trajectòries: el programa diu per on ha de passar l'eina, i el sistema coordina uns quants motors perquè hi passi. La impressora 3D de l'aula n'és l'exemple més proper: el **codi G** és un programa.

## 2.2 Segons la funció: seqüència, regulació i supervisió

Una altra manera de classificar mira el tipus de decisió.

- **Control lògic o seqüencial.** Les variables són de tot o res i importa l'ordre: primer omple, després tapa, després etiqueta. És el terreny natural del PLC i del GRAFCET. Un semàfor, un ascensor i una rentadora en són exemples.
- **Regulació contínua.** Una variable analògica (temperatura, nivell, velocitat) s'ha de mantenir al voltant d'una **consigna** malgrat les pertorbacions. El programa calcula l'error i en deriva l'ordre, sovint amb un algorisme **PID** (tema 65). Quan és el computador qui tanca directament el llaç, els llibres en diuen **control digital directe** (DDC).
- **Supervisió.** El programa no mou res: ensenya l'estat de la planta, avisa, guarda dades i envia consignes als controladors de sota. Són els sistemes **SCADA** i les pantalles **HMI**.

La diferència entre **llaç obert** i **llaç tancat** val per a tots. Una torradora amb temporitzador és programable, però no mira si el pa es crema. Un forn amb sonda, sí.

![](img/regulacio.png){width=16.5cm}

La gràfica compara dos programes per al mateix dipòsit d'aigua, simulat amb un model senzill: constant de temps de 10 minuts i mig minut de retard entre l'ordre i la calor. El primer és **tot o res amb histèresi**: engega per sota de 59 °C i para per sobre de 61 °C. Com que la calor arriba tard, la temperatura real oscil·la entre 57 i 62 °C. El segon és un **PI**: afina la potència a cada pas i s'hi queda clavat. El maquinari pot ser el mateix; la diferència són vuit línies de codi. Això sí: el PI necessita un actuador que admeti valors intermedis.

## 2.3 Segons l'arquitectura: centralitzat o distribuït

![](img/piramide.png){width=16.5cm}

En el control **centralitzat** un sol equip ho governa tot. És barat i senzill, però si falla s'atura la fàbrica sencera i calen cables llarguíssims. En el control **distribuït** cada màquina té el seu controlador i tots es parlen per una **xarxa industrial** (Modbus, Profinet, EtherCAT). Una avaria queda localitzada.

La **piràmide de l'automatització** ordena aquesta jerarquia. A baix hi ha els sensors i actuadors, i a dalt la gestió de l'empresa. Com més amunt, més dades i més temps per decidir: un PLC decideix en mil·lisegons i qui planifica la producció, en hores o en dies. Avui la **internet de les coses** desdibuixa els graons, perquè un sensor pot enviar dades directament al núvol. Però la norma de sentit comú es manté: **la decisió urgent es pren a baix**. Un ascensor no pot dependre de la connexió a internet per obrir la porta.

::: {custom-style="Memoria"}
**◆ Tres preguntes per classificar qualsevol aparell:** quin dispositiu decideix? (xip, PLC, ordinador, FPGA) · què decideix? (seqüència, regulació o supervisió) · decideix sol o en xarxa? La teva rentadora: microcontrolador, seqüència amb una mica de regulació, i sola.
:::

# ![](img/ic_engranatge_D.png){height=0.55cm} 3 · Elements d'un control programat ★

::: {custom-style="Clau"}
**★ En una línia:** cinc blocs de maquinari (**entrades, CPU, memòria, sortides i alimentació**), units per un **bus** i oberts a les **comunicacions**; i un de programari, el **programa**. Arduino i un PLC tenen els mateixos blocs: canvia la robustesa.
:::

![](img/elements.png){width=16.5cm}

## 3.1 La CPU i la memòria

La **CPU** llegeix una instrucció de la memòria, l'interpreta, l'executa i passa a la següent. A dins té una **unitat de control**, que marca els passos; una **unitat aritmeticològica**, que calcula i compara; i uns **registres**, on té a mà les dades que està fent servir. Un **rellotge** en marca el ritme: a 16 MHz, un cicle dura 62,5 nanosegons.

Es comunica amb la resta per tres **busos**. El d'**adreces** diu on, el de **dades** porta el què i el de **control** diu si es llegeix o s'escriu. Amb $n$ línies d'adreça es distingeixen $2^n$ posicions: 8 línies en donen 256, i 16 en donen 65.536.

La **memòria** es reparteix segons el que ha de durar:

- **Flash**: guarda el programa i no s'esborra sense corrent. Un UNO en té 32 kB.
- **RAM**: guarda les variables mentre s'executa i es perd en apagar. En té 2 kB, i és el primer que s'acaba en un projecte d'aula.
- **EEPROM** o memòria retentiva: poques dades que han de sobreviure a un tall, com ara un comptador de peces o l'última consigna.

En un PLC s'hi afegeixen dues zones amb nom propi: la **imatge d'entrades** i la **imatge de sortides**, que són una còpia de l'estat del món en un instant. A l'apartat 4 es veu per què són tan importants. I hi ha les **marques**, bits interns que fan el paper dels antics relés auxiliars.

## 3.2 Entrades i sortides digitals ★

L'**entrada digital** respon a una pregunta de sí o no. En un PLC sol ser de 24 V de corrent continu: per sota de 5 V és un 0 i per sobre de 15 V, un 1. El forat del mig és deliberat, perquè el soroll no faci dubtar el controlador. Entre el cable i la CPU hi ha un **optoacoblador**, que passa la informació amb llum i manté separats els dos circuits, i un **filtre** d'uns mil·lisegons que elimina els rebots.

A Arduino no hi ha res d'això. Una entrada a l'aire **no val 0**: val qualsevol cosa. Per això cal una resistència de **pull-up** o de pull-down, o la interna que s'activa amb `INPUT_PULLUP`. I els rebots del polsador s'han de filtrar per programa.

La **sortida digital** dona l'ordre, no la potència. En un PLC pot ser de tres menes:

- **Relé**: serveix per a altern i per a continu i aïlla molt bé, però és lent (de l'ordre de 10 ms) i es desgasta.
- **Transistor**: només continu, molt ràpid i sense desgast. És la que cal per fer PWM o impulsos.
- **Triac**: només altern.

Un pin d'Arduino dona uns **20 mA**. N'hi ha per a un LED amb la seva resistència, i prou. Per a un motor cal una **etapa de potència**: un transistor amb díode de lliure circulació, un pont en H o un mòdul de relé (temes 59, 60 i 68).

## 3.3 Entrades i sortides analògiques: el conversor ★

![](img/adc.png){width=16.5cm}

El món és continu i el programa treballa amb nombres enters. El **conversor analògic-digital** (A/D) tradueix una tensió a un nombre en dos passos. Primer **mostreja**: pren una mesura cada cert temps. Després **quantifica**: l'arrodoneix al graó més proper per sota. Amb $n$ bits hi ha $2^n$ graons:

$$q=\dfrac{V_{ref}}{2^n}$$

A Arduino UNO, amb 10 bits i 5 V, són 1.024 graons de **4,9 mV**. Cada lectura triga unes 100 millonèsimes de segon.

La velocitat de mostreig també té un mínim. El **teorema de Nyquist-Shannon** diu que, per no perdre informació, cal mostrejar a més del **doble** de la freqüència més alta del senyal. Si es va massa lent apareix l'**àliasing**: el senyal sembla un altre, com les rodes que semblen girar enrere al cinema. En control es va molt més sobrat: entre deu i vint mostres durant el temps que triga a respondre el sistema.

A la indústria les magnituds analògiques viatgen sovint com un **corrent de 4 a 20 mA**. És corrent perquè no es perd amb la longitud del cable. I comença a 4 perquè un **0 vol dir cable trencat**, i no «temperatura mínima».

Per sortir cap al món hi ha el **conversor digital-analògic** (D/A) o, més barat, la **modulació per amplada de polsos** (PWM): s'obre i es tanca una sortida molt de pressa i el motor en nota la mitjana. A Arduino, `analogWrite(pin, 180)` vol dir encès un 71 % del temps, i equival a uns 3,5 V de mitjana.

## 3.4 Alimentació, comunicacions i eines de programació

La **font** converteix la xarxa en 24 V per a la indústria o en 5 o 3,3 V per a les plaques. Convé alimentar els motors a part i **unir les masses**: molts projectes d'aula «amb problemes de codi» són, en realitat, un motor que fa caure la tensió i reinicia la placa.

Les **comunicacions** connecten el controlador amb l'ordinador on es programa, amb pantalles i amb altres equips. A curta distància, sobre la mateixa placa, es fan servir **UART, I²C i SPI**. A la fàbrica, busos de camp i Ethernet industrial. I sense fils, wifi, Bluetooth o LoRa.

L'**entorn de programació** és el programa d'ordinador on s'escriu el codi, es tradueix a llenguatge màquina, es carrega i es **depura**. En un PLC es pot veure en directe quins contactes estan tancats. A Arduino, el monitor sèrie fa un paper semblant.

# ![](img/ic_gir_D.png){height=0.55cm} 4 · Com funciona: el cicle de scan ★

::: {custom-style="Clau"}
**★ En una línia:** el controlador **llegeix** totes les entrades, **executa** tot el programa amb aquella foto, **escriu** totes les sortides i torna a començar. No reacciona a l'instant: reacciona **a la volta següent**.
:::

![](img/scan.png){width=16.5cm}

## 4.1 Una foto, no un vídeo

El PLC no mira el món contínuament. Al principi de cada volta fa una **foto** de les entrades i la guarda a la imatge d'entrades. Durant l'execució consulta sempre la foto, encara que a fora alguna cosa hagi canviat. Els resultats els va apuntant a la imatge de sortides, i només al final els envia tots de cop.

Té una raó de ser. Si el programa consultés l'entrada real cada vegada, un sensor podria valer 1 a la línia 10 i 0 a la línia 200, i la lògica es contradiria. Amb la foto, tota la volta és **coherent**.

El preu és el retard. Si un senyal canvia just després de la foto, s'haurà d'esperar a la volta següent. El **temps de resposta** en el pitjor cas és:

$$t_{max}=t_{filtre}+2\,T_{scan}+t_{sortida}$$

I si un impuls dura menys que el filtre més una volta, **pot ser que no el vegi ningú**. A l'exemple de l'apartat 7 s'hi posen números.

A Arduino el cicle es diu `loop()`. La diferència és que no hi ha foto automàtica: cada `digitalRead` mira el pin en aquell moment. Llegir totes les entrades al principi de `loop()` i desar-les en variables és copiar el bon costum del PLC.

## 4.2 Temps real, interrupcions i gos guardià

**Temps real** no vol dir «molt ràpid», sinó **a temps i sempre**. Un regulador de calefacció que respon en un segon treballa en temps real si el segon es compleix cada vegada. Un ordinador que respon en un mil·lisegon però que una vegada de cada mil triga mig segon, no.

Quan cal més velocitat que la del cicle hi ha dos recursos. La **interrupció** atura el programa en el moment que arriba el senyal, executa una rutina curta i torna on era: és el que es fa amb un encoder o amb un sensor de pas molt breu. El **comptador ràpid** és un circuit a part que compta impulsos sense molestar la CPU.

El **gos guardià** (*watchdog*) és un temporitzador que el programa ha de rearmar a cada volta. Si el programa es penja en un bucle, ningú no el rearma, el temps s'esgota i el sistema es reinicia o passa a un **estat segur**, amb les sortides desactivades. És l'admissió, molt honesta, que el programari pot fallar.

::: {custom-style="Alerta"}
**⚠ No diguis** que un PLC «executa totes les línies alhora»: això ho fa una FPGA. Ni que una entrada sense connectar val 0. Ni que temps real vol dir instantani. Ni que `delay()` «espera»: `delay()` deixa el controlador **cec i sord**.
:::

# ![](img/ic_codi_D.png){height=0.55cm} 5 · El programa: llenguatges i mètode ★

::: {custom-style="Clau"}
**★ En una línia:** la norma **IEC 61131-3** fixa els llenguatges dels PLC: **contactes, blocs i text estructurat**, amb el **graf d'etapes** per organitzar seqüències. A l'aula hi afegim els blocs tipus Scratch i el C++ d'Arduino. La lògica és **la mateixa** en tots.
:::

## 5.1 El mateix programa en quatre maneres d'escriure'l ★

![](img/llenguatges.png){width=16.5cm}

L'exemple és el més clàssic de l'automatització: **marxa i parada** d'un motor. Es prem M i el motor arrenca; es deixa anar i continua; es prem P i s'atura. L'equació és

$$KM=(M+KM)\cdot P$$

El terme $KM$ de la dreta és la **memòria**: el motor continua en marxa perquè ja ho estava. És l'**autoalimentació** de tota la vida (tema 59), i també un biestable (tema 64).

Hi ha un detall que el tribunal agraeix. El polsador de parada es cableja amb un contacte **normalment tancat**. En repòs deixa passar corrent i l'entrada val **1**; quan es prem, val 0. Per això al programa P surt **sense negar**, cosa que desconcerta tothom la primera vegada. Per què es fa així? Perquè si el cable es trenca, l'entrada també passa a 0 i **el motor s'atura**. Amb un contacte normalment obert, un cable trencat deixaria la màquina en marxa i sense botó de parada. És el principi de **seguretat en cas de fallada**.

- **Contactes (LD).** És un esquema de relés estirat. Es llegeix d'esquerra a dreta, com si hi passés corrent. És ideal per a qui ve de l'electricitat.
- **Blocs funcionals (FBD).** Encadena portes, temporitzadors i reguladors. És el més còmode per a regulació i el més semblant a la lògica digital del tema 62.
- **Text estructurat (ST).** Recorda el Pascal. És el millor per a càlculs, bucles i dades, i el que creix més entre els professionals joves.
- **Graf d'etapes (SFC).** No descriu càlculs, sinó l'**ordre** en què passen les coses. Ve del GRAFCET (IEC 60848), que és el dibuix; l'SFC és la versió que s'executa.

La **llista d'instruccions** (IL), semblant a l'assemblador, surt a tots els temaris antics. Ja no hi és: es va declarar obsoleta el 2013 i la **quarta edició de la norma (maig del 2025) l'ha eliminada**. Encara la trobaràs en màquines velles.

## 5.2 GRAFCET: pensar per etapes ★

![](img/grafcet.png){width=16.5cm}

Un semàfor de vianants no es pensa amb condicions soltes, sinó amb **etapes**. En cada moment n'hi ha una d'activa, i es passa a la següent quan es compleix la condició de la **transició**. L'etapa inicial es dibuixa amb doble quadrat. Al tema 61 hi ha les regles completes d'evolució.

El que el fa tan útil a l'aula és que obliga a respondre dues preguntes ben separades: **què fa** la màquina en cada etapa i **què ha de passar** perquè en surti. La majoria d'errors de codi de l'alumnat són, en realitat, respostes barrejades a aquestes dues preguntes. A més, el diagrama es tradueix gairebé sol: una variable `etapa` i un `switch` amb un cas per a cada quadrat.

## 5.3 El programa d'Arduino i l'error del `delay()`

Tot programa d'Arduino té dues parts: `setup()`, que s'executa una vegada i configura, i `loop()`, que es repeteix sempre. És el cicle de scan amb un altre nom. Per esperar sense quedar-se cec, no es fa servir `delay()`, sinó que es mira el rellotge amb `millis()`:

![](img/espera.png){width=16.5cm}

La diferència és la mateixa que hi ha entre adormir-se amb un despertador i anar mirant el rellotge mentre es cuina. En tots dos casos passen tres segons, però en el segon t'adones que l'olla vessa.

La **programació per blocs** (Scratch, MakeCode, ArduinoBlocks) té la mateixa estructura i evita els errors de sintaxi. No és «de petits»: el FBD industrial també són blocs. El pas al text es fa quan el dibuix ja no cap a la pantalla.

## 5.4 Com es fa un bon programa

El mètode importa més que el llenguatge. Primer es **descriu** amb paraules què ha de fer la màquina, també quan alguna cosa va malament. Després es fa la **taula d'entrades i sortides**, amb nom, pin i estat en repòs. Tot seguit es dibuixa el **GRAFCET** o el diagrama de flux, i només llavors s'**escriu** el codi, per trossos que es poden provar. Es **simula**, es prova amb la potència desconnectada, es munta i es **documenta**.

Dos hàbits distingeixen qui en sap: noms que s'entenen (`nivellMaxim` i no `x2`) i comentaris que diuen **per què**, no què. Un controlador industrial pot funcionar vint anys, i qui l'haurà d'arreglar encara no treballa a l'empresa.

# ![](img/ic_check_D.png){height=0.55cm} 6 · Característiques i criteris de tria ★

::: {custom-style="Clau"}
**★ En una línia:** el control programat guanya en **flexibilitat, funcions, diagnòstic i comunicació**; perd en **temps de resposta i en dependència del programari**. I hi ha una feina que mai no se li confia sola: la **seguretat de les persones**.
:::

## 6.1 Avantatges i inconvenients, sense eslògans

| Característica | Lògica cablejada | Control programat |
|------------------|------------------------|--------------------------------|
| Canviar la funció | Obrir l'armari i recablejar | Carregar un altre programa |
| Temps de resposta | Immediat (relé, uns 10 ms; porta, ns) | Uns quants mil·lisegons, segons el cicle |
| Funcions complexes | Creix el nombre d'aparells | Creix el nombre de línies |
| Fer-ne cent còpies | Cent cablejats | Copiar un fitxer |
| Trobar una avaria | Tester i paciència | Diagnòstic en pantalla, si n'hi ha |
| Si falla | Falla una funció | Pot fallar tot alhora |
| Atacs informàtics | No n'hi pot haver | Cal protegir-lo |
| Qui ho manté | Electricista | Electricista amb formació de programació |

L'argument del **cost** s'ha d'explicar bé. Per a una maniobra amb dos relés, el cable és més barat. A partir de pocs temporitzadors i relés auxiliars, un relé programable ja surt a compte, perquè el preu del controlador gairebé no depèn de la complexitat. A la indústria, a més, el que costa més diners no és l'aparell, sinó les hores d'**enginyeria** i de línia **aturada**.

## 6.2 Quin trio?

![](img/tria.png){width=16.5cm}

La imatge ordena les preguntes per importància. La primera no és tècnica, sinó ètica: **si falla, es pot fer mal algú?** Després ve l'entorn, després la velocitat i, al final, la quantitat. Per a cent mil termòstats, estalviar dos euros per unitat justifica dissenyar una placa pròpia amb un microcontrolador. Per a una sola màquina d'envasar que ha de durar vint anys, aquests dos euros no importen gens: importa que d'aquí a deu anys es trobi un recanvi. Per això no s'hi posa un Arduino, encara que «funcioni igual».

## 6.3 El programari no protegeix les persones tot sol ★

L'exemple que cal conèixer és el **Therac-25**, una màquina de radioteràpia. Els models anteriors tenien **enclavaments físics** que impedien irradiar en una posició perillosa. En el nou, el fabricant els va treure i ho va confiar tot al programa. El programa tenia un error que només sortia si l'operadora teclejava molt de pressa. Entre el **1985 i el 1987** hi va haver almenys sis sobredosis greus i diverses persones van morir. L'error de codi va ser el detonant, però la causa de fons va ser treure la barrera cablejada.

D'aquí ve la regla: la **parada d'emergència** talla l'energia amb un circuit propi, amb un **relé de seguretat** o un **PLC de seguretat** certificat, que ho té tot duplicat i es comprova a si mateix. L'ordinari només se n'assabenta. Les normes de referència són la **ISO 13850** (parada d'emergència) i la **ISO 13849-1** (parts del sistema de comandament relatives a la seguretat). Rearmar la seta no pot tornar a engegar la màquina: cal una ordre de marxa nova.

## 6.4 Dos errors famosos més i la ciberseguretat

L'**Ariane 5** va explotar el 4 de juny de 1996, uns 40 segons després d'enlairar-se. Un programa reaprofitat de l'Ariane 4 intentava posar en un enter de 16 bits un nombre massa gran, perquè el coet nou accelerava més. El codi era correcte per a l'altre coet. És el mateix desbordament que pateix un alumne quan `millis()` es desa en un `int` i el semàfor es torna boig al cap de 32 segons.

**Stuxnet** (2010) va ser el primer codi maliciós conegut fet expressament per sabotejar uns PLC: canviava la velocitat de les centrifugadores d'una planta nuclear iraniana mentre a les pantalles tot semblava normal. Va demostrar que una fàbrica es pot espatllar des d'un llapis de memòria.

Des de llavors la **ciberseguretat** forma part del tema. Mesures bàsiques: xarxa de fàbrica separada de la d'oficines, contrasenyes canviades, accés remot només quan cal, còpies del programa i actualitzacions. El **Reglament (UE) 2023/1230** ho incorpora a la seguretat de les màquines, i el **Reglament de ciberresiliència** (UE 2024/2847) ho exigirà als productes amb elements digitals, amb les obligacions principals a partir de l'11 de desembre de 2027.

## 6.5 Preguntes probables del tribunal, respostes

**«Un Arduino és un PLC?»** No. Tenen la mateixa arquitectura i el mateix cicle, però al primer li falten l'aïllament galvànic, les entrades de 24 V, la immunitat al soroll, la certificació i el diagnòstic. Hi ha versions industrials que ho afegeixen, i llavors la frontera es fa prima. A l'aula serveix per aprendre el concepte; a la fàbrica, la pregunta és qui respon si falla.

**«La intel·ligència artificial substituirà el PLC?»** Fa una altra feina. Una xarxa neuronal reconeix si una poma està tocada, i això no se sap programar amb regles. Però no garanteix ni el temps ni el resultat. El repartiment sensat és que la IA **proposi** (hi ha una poma dolenta) i el control clàssic **executi** amb límits fixos. Les plaques noves ja van per aquí: l'**Arduino UNO Q** (octubre del 2025) porta un microprocessador amb Linux i un microcontrolador al costat, un per pensar i l'altre per actuar a temps.

**«Es perden llocs de feina?»** És un debat obert. Hi ha tasques que desapareixen, sobretot les repetitives, i n'apareixen de manteniment i programació, però no sempre per a les mateixes persones ni al mateix lloc. Els qui hi confien més recorden que els països més robotitzats mantenen molta indústria; els crítics, que els guanys no es reparteixen sols. A l'aula val més presentar les dues mirades que donar un veredicte.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un PLC governa una embotelladora. Les ampolles fan 60 mm de diàmetre i passen cada 100 mm sobre una cinta a 0,8 m/s. Una fotocèl·lula les detecta i una electrovàlvula ha d'actuar. **Dades (valors d'exemple):** filtre d'entrada, 3 ms; lectura i escriptura d'E/S, 0,5 ms; programa de 4.000 instruccions a 0,5 µs cadascuna; comunicacions i diagnòstic, 1,5 ms; la vàlvula triga 10 ms a obrir. Troba: (a) el temps de scan; (b) el temps de resposta màxim i mínim, i l'error de posició; (c) si el PLC veu totes les ampolles; (d) què passaria amb un `delay(1000)`.
:::

**(a) Temps de scan.** $T=0{,}5+4000\cdot0{,}0005+1{,}5=4$ ms. El PLC fa **250 voltes per segon**.

**(b) Temps de resposta.** En el pitjor cas, l'ampolla arriba just després de la foto i s'esperen dues voltes: $t_{max}=3+2\cdot4+10=21$ ms. En el millor, n'hi ha prou amb una: $t_{min}=3+4+10=17$ ms.

![](img/temps.png){width=16.5cm}

En 21 ms la cinta avança $0{,}8\cdot21=16{,}8$ mm, i en 17 ms, 13,6 mm. Hi ha dues coses diferents. El **retard** es pot compensar: es col·loca el sensor uns 15 mm abans i ja està. La **variació** de 3,2 mm, no, perquè depèn de l'atzar. Per això, en control, un retard constant molesta menys que un de variable.

**(c) Es veuen totes?** L'ampolla tapa el sensor durant $60/0{,}8=75$ ms i el forat entre dues dura $40/0{,}8=50$ ms. Per garantir la lectura cal que cada estat duri més que el filtre i una volta, és a dir, 7 ms. **Es veuen totes, amb molt de marge.** El límit teòric seria una cinta a $40/7=5{,}7$ m/s. Però si l'error variable no pot passar de 5 mm, la velocitat màxima baixa a $5/4=1{,}25$ m/s. Mana la precisió, no la detecció.

**(d) Amb `delay(1000)`** el cicle passa a durar un segon. En aquest temps la cinta avança 800 mm i passen vuit ampolles.

![](img/delay.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** el control programat treballa **a salts**, i la pregunta de disseny és sempre la mateixa: *el meu salt és prou petit per al que passa a fora?* Amb 4 ms, sí. Amb un `delay` d'un segon es perden set ampolles de cada vuit, i el programa «funciona» perfectament.
:::

**I si calgués més precisió?** Amb una interrupció i una sortida de transistor, la part electrònica baixaria de 11 ms com a màxim a unes dècimes de mil·lisegon. Quedarien els 10 ms de la vàlvula, que són mecànics. És una bona lliçó d'enginyeria: millorar el programa quan el coll d'ampolla és l'actuador no serveix de gaire.

::: {custom-style="Exemple"}
**▶ Variant per a l'ESO: el ventilador que no parpelleja.** Un sensor LM35 dona 10 mV per grau i es connecta a l'entrada analògica d'un Arduino (10 bits, 5 V). El programa llegeix **51**. Quina temperatura hi ha? $V=\dfrac{51\cdot5}{1023}=0{,}249$ V, és a dir, **24,9 °C**. Cada unitat de lectura són 0,49 °C: no té sentit escriure «24,93 °C» a la pantalla. Si el ventilador s'engega a partir de 25 °C i s'atura per sota de 25 °C, una lectura que balla entre 51 i 52 el farà parpellejar. Solució: engegar amb **53** (25,9 °C) i aturar amb **49** (23,9 °C). Això és la **histèresi**.
:::

(Molts llibres hi posen 1.023 i altres 1.024. La diferència és d'una mil·lèsima, molt per sota de l'error del sensor.)

**Variant de batxillerat: un nivell en 4-20 mA.** Un transmissor mesura el nivell d'un dipòsit de 0 a 5 m i dona de 4 a 20 mA. El PLC converteix aquest interval en un nombre de 0 a 27.648, una escala habitual en PLC comercials. Si arriben 10,4 mA, el nivell és

$$h=\dfrac{10{,}4-4}{20-4}\cdot5=2{,}0\;\text{m}$$

i el programa hi llegeix $0{,}4\cdot27648\approx11059$. Cada unitat equival a $5000/27648=0{,}18$ mm. Si el corrent baixa de cop a 0 mA, el programa no ha d'entendre que el dipòsit és buit i engegar la bomba: ha d'entendre que **s'ha trencat el cable** i donar l'alarma. Un zero viu a 4 mA evita una inundació.

El segon pas és el **PI discret** de la gràfica de l'apartat 2.2. Cada $T=5$ s el programa calcula l'error $e_k$ i la potència

$$u_k=K_p\,e_k+\dfrac{K_p\,T}{T_i}\sum_{j\le k} e_j$$

amb $K_p=0{,}15$ per grau i $T_i=600$ s. Amb un error de 4 °C, la part proporcional val 0,60, i la integral hi suma 0,005 a cada mostra. La integral de les fórmules s'ha convertit en una **suma dins d'un bucle**. És un pont perfecte amb la matèria de Matemàtiques: aquí una suma de Riemann escalfa aigua.

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El control programat avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|--------------------------------|--------------------------------|----------------------|
| Robots industrials en funcionament al món, 2025 | **5.079.078** (+9 %) | IFR, *World Robotics 2026* |
| Robots instal·lats al món el 2025 | **603.307** (+11 %) | IFR, *World Robotics 2026* |
| Robots en funcionament a la UE, 2025 | 712.000 | IFR, 2026 |
| Robots instal·lats a la UE el 2025 | 60.500 (**−11 %**) | IFR, 2026 |
| Robots instal·lats a Espanya el 2025 | uns **4.300**; el 43 % a l'automoció | IFR, 2026 |
| Usuaris de la comunitat Arduino | més de **33 milions** | Qualcomm, 2025 |
| Llenguatges dels PLC | IEC 61131-3, **4a edició** | IEC, maig del 2025 |
| Reglament (UE) 2023/1230 de màquines | s'aplica des del **20 de gener de 2027** | DOUE, 2023 |

Dues lectures d'aquestes dades. La primera: el món s'automatitza de pressa, però **no pas a tot arreu igual**. El 2025 les instal·lacions van créixer un 11 % al món i van caure un 11 % a la Unió Europea. La segona: a Espanya l'automatització depèn molt del **cotxe**, exactament el sector on va néixer el PLC. Les fàbriques d'automoció de l'àrea de Barcelona i els seus proveïdors en són el cas més proper.

**Un matís que dona seguretat.** El robot és la part que es veu i es compta. De PLC n'hi ha moltíssims més, en depuradores, ascensors, forns de pa o piscines, però no n'he trobat cap recompte públic fiable. Si te'n pregunten la xifra, digues-ho així.

I una notícia per a l'aula: l'octubre del 2025 l'empresa de xips **Qualcomm** va anunciar la compra d'**Arduino**, amb el compromís de mantenir-ne l'esperit obert. Hi ha qui ho veu com una injecció de recursos i qui tem per un projecte que era de tothom. És un bon punt de partida per parlar de **maquinari lliure** i de dependència tecnològica.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «El pas que t'espera» → avaluació i DUA → seguretat. L'alumnat programa un semàfor i descobreix que cada nombre del codi és una **decisió sobre persones**.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE5**, crit. 5.3: automatitzar processos, màquines i objectes amb la construcció i programació de robots i sistemes de control | *Pensament computacional, programació i robòtica*: sistemes de control programat, muntatge físic o simulat, internet de les coses |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE4**, crit. 4.1: dissenyar, construir, controlar o simular sistemes automàtics programables i robots; crit. 4.2: integrar-hi IoT, dades i IA amb sentit crític. **CE5**, crit. 5.4: configurar programes per al control d'automatismes | *Pensament computacional, automatització i robòtica*: controladors, sensors i actuadors; telecomunicacions en el control |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE5**, que esmenta el **control programat**. Crit. 5.1: controlar sistemes tecnològics i robòtics amb llenguatges de programació; crit. 5.2: automatitzar i programar robots | *Automatització*: programació textual i gràfica, sistemes de control senzills, IA, telemetria |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE5**, crit. 5.1: interpretar i simular sistemes automàtics de llaç obert i tancat | *Automatització*: àlgebra de blocs, estabilitat |

És un dels pocs temes de l'especialitat que surt a **totes** les matèries, de 1r d'ESO a 2n de batxillerat. La progressió natural és aquesta: blocs a 1r i 2n, blocs i primer text a 3r, text i GRAFCET a 4t, regulació i PLC simulat a batxillerat. **Interdisciplinarietat:** Matemàtiques (funcions a trossos, proporcionalitat, lògica), Física (velocitat, circuits) i Valors Cívics (accessibilitat, decisions automàtiques).

## 9.2 Mini situació d'aprenentatge: «El pas que t'espera» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 9 sessions):** una àvia amb bastó i un alumne que fa tard creuen el mateix pas de vianants. Quants segons de verd són justos? L'equip dissenya, programa i construeix la maqueta d'un **semàfor amb polsador** que doni prou temps a tothom, que s'entengui també sense veure-hi i que **quedi en un estat segur si alguna cosa falla**.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|--------------|------------------------------------------------|----------------|
| 1 Repte (2 s) | Observen un pas a prop del centre i cronometren, des de la vorera i sense gravar ningú. Calculen velocitats i el temps que cal | Definir el problema |
| 2 Etapes (1 s) | GRAFCET en paper, amb un company que fa de cotxe i un altre de vianant. Taula d'entrades i sortides | CE4 · crit. 4.1 |
| 3 Simulació (2 s) | Codi al simulador (Tinkercad o Wokwi): primer amb `delay()`, després amb `millis()`. Descobreixen per què el polsador «no feia cas» | CE5 · crit. 5.4 |
| 4 Muntatge (2 s) | Placa, LED, polsador, brunzidor i maqueta. Prova per parts | CE4 · crit. 4.1 |
| 5 Prova (2 s) | Proves de fallada: es desconnecta el polsador, es reinicia la placa. Demostració a gent gran o a un grup de 1r | CE4 · crit. 4.2 |

**Els números del repte.** El carrer fa 7 m. A 1,2 m/s es creua en 5,8 s; a 0,5 m/s, amb un bastó, en **14 s**. El GRAFCET de l'apartat 5.2 en dona 10 de verd fix i 4 d'intermitent: 14 en total. Quant costa als cotxes? Amb el pas demanat contínuament, el cicle dura $20+3+2+14+2=41$ s i els cotxes tenen verd el **49 %** del temps. Si es programés per a vianants ràpids, amb 6 s, el cicle seria de 33 s i els cotxes tindrien verd el **61 %**. Són dotze punts de fluïdesa a canvi que l'àvia arribi a l'altra banda. **Qui ho decideix?** No pas l'Arduino.

Aquí hi ha el moment clau de la SA. L'alumnat entén que l'algorisme no és neutral: algú ha escrit aquell 14. I de seguida apareixen idees millors, com ara un sensor que allarga el verd només si encara hi ha algú creuant.

**Avaluació:** rúbrica compartida des del primer dia (GRAFCET coherent, codi sense `delay()`, muntatge net, justificació dels temps); **taula de proves** amb el resultat esperat i l'obtingut; i coavaluació de la demostració. Un programa que falla, amb la fallada ben explicada, puntua més que un que funciona i ningú no sap per què.

**DUA:** el codi es pot fer amb **blocs o amb text**, i es dona una base amb buits per omplir a qui la necessiti; targetes d'etapes per ordenar amb les mans; rols rotatius (disseny, codi, muntatge, proves); i explicació oral, escrita o en vídeo. El mateix producte ha de ser accessible: color, **posició**, so i vibració, perquè hi ha qui no distingeix el vermell del verd. **Ampliació:** detector de presència que allargui el verd, o el mateix GRAFCET en un PLC simulat.

**Context local:** es pot estudiar un pas real de Caldes de Montbui a prop de l'institut i enviar a l'Ajuntament un informe amb les mesures i la proposta. Un destinatari de debò canvia la qualitat de la feina.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** es treballa a **5 V per USB o amb piles**, i a 24 V de font aïllada si hi ha PLC. **Cap projecte de l'alumnat no commuta 230 V** amb mòduls de relé. Es munta i es canvia el cablejat amb l'alimentació desconnectada, cada LED porta la seva resistència i cap motor penja directament d'un pin. Les bateries de liti, amb protecció i mai sense vigilància. Quan un braç robòtic o una maqueta es mou, dits fora i un **interruptor físic** que talli l'energia. A la sortida, armilla, vorera i el docent al davant. Si la placa es connecta a internet, no s'hi recullen dades personals. **Marc:** Llei 31/1995, normes de l'aula-taller (temes 17, 18, 19 i 71).
:::

# ![](img/ic_diana_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
El control programat trasllada la decisió **del cable al codi**. Els **tipus** canvien de mida, del xip d'una joguina a la xarxa d'una fàbrica, però els **elements** són sempre els mateixos: entrades, CPU, memòria, sortides i programa. La seva **característica** essencial és el cicle: llegir, decidir, actuar i tornar-hi. Per això és flexible i, per això mateix, té retards i pot tenir errors. Saber-ne vol dir escriure bon codi i també saber quan no n'hi ha prou amb el codi. I a l'aula vol dir una cosa més: que l'alumnat descobreixi que darrere de cada màquina que decideix hi ha una persona que ha decidit abans.
:::

Connecta amb els temes 59 (relés), 60 (transistors), 61 (GRAFCET i electropneumàtica), 62 i 64 (lògica i memòria), 65 (sistemes de control), 66 (captadors), 68 (adaptació de senyals), 69 (actuadors) i 71 (treballs pràctics).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** International Federation of Robotics, *World Robotics 2026 – Industrial Robots*, resum executiu i notes de premsa del 24 de setembre de 2026 · Qualcomm, nota sobre l'acord de compra d'Arduino (7 d'octubre de 2025) · Arduino, documentació de l'UNO R3 i de l'UNO Q.

**Història i casos:** Schneider Electric, *About Modicon* · International Society of Automation, *Top Tech: 75 Years of Automation Milestones* · Leveson i Turner, «An Investigation of the Therac-25 Accidents» (*Computer*, 1993) · Lions i altres, *Ariane 501 Inquiry Board Report* (1996).

**Normes i legislació:** IEC 61131-3:2025 (llenguatges de PLC) · IEC 61131-2 (entrades i sortides) · IEC 60848 (GRAFCET) · ISO 13850 i ISO 13849-1 (seguretat) · Reglament (UE) 2023/1230 de màquines · Reglament (UE) 2024/2847 de ciberresiliència · Llei 31/1995.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Recursos per a l'aula:** simuladors Tinkercad Circuits i Wokwi · MakeCode per a micro:bit · ArduinoBlocks · OpenPLC (editor lliure de PLC).

**Material base:** Oposinet T3/Tema 70A, contrastat amb T3/Tema 70B (control per computador i mostreig) i amb les versions en català (Tcat/Tema 70-1 i T4/Tema 70). Dels temes 61 i 62 s'aprofiten el GRAFCET, l'equació lògica i l'encaix de 4t d'ESO.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| General Motors va desenvolupar el primer autòmat amb Digital (T3) | El primer va ser el **Modicon 084**, de Bedford Associates (1969) |
| «GRAFECT» (T3) | **GRAFCET**, IEC 60848; la versió executable és l'SFC |
| Amb 8 bits d'adreces, 128 posicions (T3) | $2^8=256$ posicions |
| Els pulsadors i finals de cursa són «actuadors» (T3) | Són **captadors**: entrades del sistema |
| Les sortides de relé són per a corrent altern (T3) | El relé serveix per a **altern i continu**; el triac, només altern |
| FPGA: «matriu de rellotges lògics» (T3) | CLB vol dir **blocs lògics configurables** |
| La llista d'instruccions és un llenguatge normalitzat | Eliminada de la IEC 61131-3 el **2025** |
| La memòria del PLC necessita una pila per no perdre el programa (Tcat) | El programa és en **flash**; la pila, si n'hi ha, és per al rellotge o les dades |
| Consoles de programació amb pantalla de raigs catòdics (T3) | Ordinador amb l'entorn del fabricant i depuració en línia |
| Cap referència a Arduino, seguretat funcional ni ciberseguretat | Apartats 2.1, 6.3 i 6.4 |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **65 Sistemes de control** | Tot o res i PI, amb la gràfica (2.2) · PI discret (7) · piràmide (2.3) |
| **66 Captadors** | Entrades digitals i analògiques (3.2 i 3.3) · 4-20 mA i LM35 (7) |
| **67 i 68 Comparadors i adaptació** | Histèresi (7) · conversor A/D (3.3) · etapa de potència (3.2) |
| **69 Actuadors** | Tipus de sortida i PWM (3.2 i 3.3) |
| **59 i 64 Relés i seqüencials** | Marxa i parada amb autoalimentació (5.1) |
| **9 Sistemes informàtics** | CPU, busos i memòria (3.1) |
| **Tot el bloc M** | Encaix al currículum (9.1) · SA «El pas que t'espera» (9.2) |
