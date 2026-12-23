# Tema 69 · Dossier de consulta

*Elements actuants en els circuits de control · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Com se n'assabenta la màquina és al tema 66, i qui decideix, al 70. Aquí parlem de **qui fa la feina**.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: obrir una caixa forta.** Primer algú t'ha de donar pas (l'**aixeta** de l'energia). Llavors **estires** el passador, **gires** la roda, **apuntes** al número exacte i **empenys** la porta. Al final tornes a mirar: s'ha obert de debò? Són els apartats 2 a 7, en aquest ordre.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_robot_D.png){height=0.55cm} 1 · Introducció: els músculs de la màquina ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *manar és barat i fer costa energia.* El controlador només dona una **ordre**, i l'actuador la converteix en un **fet** amb una energia que ve d'un altre lloc. Entre l'ordre i el fet hi pot passar de tot, i un bon control ho comprova.
:::

Prova de moure una cadira només pensant-hi. El cervell pot donar l'ordre perfecta, però qui aixeca la cadira és un múscul, i el múscul gasta el que has esmorzat, no el que has pensat. En una màquina passa igual. Un Arduino pot decidir en una mil·lèsima de segon que cal obrir una porta. Però de cadascun dels seus pins en surten uns 20 mA, i amb això no s'obre res. Cal algú que faci la feina.

Aquest algú és l'**actuador**: l'element final de la cadena de control, el que rep l'ordre i modifica el procés. Si el procés és un forn, l'actuador hi posa calor. Si és un dipòsit, obre l'aixeta. Si és un robot, mou el braç. Sense actuador, el millor regulador del món és un comentarista esportiu: explica molt bé què caldria fer, i no toca la pilota.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa del tema. A dalt, fixa't en el gruix de les fletxes. L'ordre és un fil prim, i l'energia és una canonada que entra pel costat. A sota hi ha els quatre gestos dels apartats 3 a 6. L'apartat 2 explica l'aixeta que ajunta les dues coses, i el 7, com es tria i què passa quan falla.

## 1.1 Actuador i preactuador ★

Són dues paraules que convé separar des del començament:

- El **preactuador** obre o tanca el pas de l'energia: un transistor, un contactor, una vàlvula distribuïdora. És l'aixeta.
- L'**actuador** converteix aquesta energia en l'efecte que volem: un motor, un cilindre, una resistència, una bombeta. És el que hi ha a l'altre costat de l'aixeta.

Així, en un cilindre pneumàtic manat per una electrovàlvula, l'electrovàlvula és el preactuador i el cilindre, l'actuador. I a dins mateix de l'electrovàlvula hi ha un electroimant petit, que és l'actuador de la vàlvula. Són nines russes: cada nivell amplifica l'anterior.

::: {custom-style="Alerta"}
**⚠ No donis la llista tancada.** Un dels temaris antics diu que hi ha dos actuadors: la vàlvula i el tiristor. El tiristor no mou ni escalfa res: deixa passar. És un preactuador. Hi ha autors que en diuen «actuador» del conjunt, i es pot acceptar si s'explica. El que no es pot fer és oblidar-se dels motors.
:::

## 1.2 Tres maneres de classificar-los

**Segons l'energia que fan servir.** Elèctrics, pneumàtics i hidràulics. Els elèctrics arriben arreu amb un cable. Els pneumàtics són ràpids i nets. Els hidràulics són els més forts.

**Segons el que fan.** Moviment lineal, gir, calor, llum o so. Aquest tema se centra en el moviment, que és el més ric, però una resistència de forn i un brunzidor també són actuadors.

**Segons com obeeixen.** Els de **tot o res** només saben dues posicions, com un electroimant. Els **proporcionals** poden quedar-se a mig camí, com una vàlvula de control o un motor amb velocitat variable. Un termòstat en té prou amb els primers. Un regulador PID (tema 65) necessita els segons.

En aquest dossier s'ordenen per **gestos**, perquè és com es busca un actuador de veritat. Ningú no comença preguntant-se si vol un motor de reluctància. Comença dient: «necessito que això pugi».

## 1.3 Dos segles buscant múscul

Durant mil·lennis, els actuadors van ser persones i animals, i després rodes de molí. L'electricitat ho va canviar en pocs anys. El **1825**, l'anglès William Sturgeon va enrotllar un fil a una ferradura i va fer el primer electroimant pràctic, capaç d'aixecar unes vint vegades el seu pes. A la dècada de 1830 ja hi havia motors. El **1888**, Nikola Tesla va presentar el motor d'inducció, que encara mou la majoria de les fàbriques. La mateixa idea, un corrent que fa un imant, serveix per a gairebé tot el que veurem.

# ![](img/ic_aixeta_D.png){height=0.55cm} 2 · L'aixeta: l'etapa de potència ★

::: {custom-style="Clau"}
**★ En una línia:** entre l'ordre i l'actuador sempre hi ha un interruptor fort manat per un senyal feble. Amb **un transistor** s'engega. Amb **quatre**, en **pont en H**, es pot invertir. I obrint i tancant de pressa, amb **PWM**, es dosifica.
:::

![](img/potencia.png){width=16.5cm}

## 2.1 Un transistor, i el díode que el salva ★

A l'esquerra de la imatge, un pin de 20 mA mana un motor d'1 A a través d'un **MOSFET** (tema 60). La porta del transistor gairebé no demana corrent. El motor el treu de la font de 12 V, i no de la placa. Les masses de les dues alimentacions han d'estar **unides**, o el transistor no sap què li manen.

El **díode** en antiparal·lel no és un adorn. Un motor, un relè o un electroimant són bobines, i una bobina no accepta que el corrent s'aturi de cop. Quan el transistor obre, la tensió es dispara fins que troba una sortida, i la troba foradant el transistor. El díode li dona un camí tranquil perquè el corrent s'apagui sol.

## 2.2 Pont en H i PWM ★

Per fer girar un motor de contínua al revés, cal canviar la polaritat. El **pont en H** ho fa amb quatre interruptors. Amb S1 i S4 tancats, el corrent travessa el motor en un sentit. Amb S3 i S2, en l'altre. Els dos d'un mateix costat **no es poden tancar mai alhora**, perquè serien un curtcircuit. Els integrats hi afegeixen un petit temps mort per evitar-ho.

Per dosificar no es posa una resistència, que llençaria l'energia en forma de calor. S'obre i es tanca el pas milers de vegades per segon, i es canvia la fracció del temps que està obert, el **cicle de treball** D:

$$V_m=D\cdot V_{cc}$$

Amb 12 V i un 25 %, el motor es comporta com si en rebés 3. La seva bobina allisa el corrent, i la seva inèrcia, el gir. És la **modulació per amplada de polsos**, i és el que fa `analogWrite()` (tema 48).

## 2.3 I si la càrrega va a la xarxa?

Amb corrent altern hi ha tres camins:

- **Relè o contactor.** Contactes de metall, separació completa entre l'ordre i la potència, i desgast (tema 59). Per engegar i aturar.
- **Triac o tiristors.** Interruptors sense peces mòbils que s'apaguen sols quan el corrent passa per zero. Es poden disparar tard a cada semicicle, i així la càrrega rep només un tros de l'ona. Disparant a la meitat del semicicle (90°), passa el **50 %** de la potència. És un regulador de llum clàssic.
- **Variador de freqüència.** Rectifica la xarxa i en fabrica una de nova, amb la freqüència que es vol. És l'aixeta dels motors asíncrons (tema 49).

Retallar l'ona embruta la xarxa amb **harmònics**. Per això, en un forn, que és lent, s'hi fa una altra cosa: es deixen passar uns quants cicles sencers i se'n tallen uns altres. Si d'un segon en passen 0,3, el forn rep el 30 %. És un PWM molt lent, i la massa tèrmica fa de filtre.

::: {custom-style="Memoria"}
**◆ Fes servir la inèrcia de la càrrega.** Una bombeta es refreda en dècimes de segon i parpelleja si l'obres i la tanques a poc a poc. Un motor necessita centenars de polsos per segon. Un forn en té prou amb un cada pocs segons. Com més lent és el que mous, més a poc a poc pots commutar.
:::

# ![](img/ic_iman_D.png){height=0.55cm} 3 · Estira: l'electroimant ★

::: {custom-style="Clau"}
**★ En una línia:** una bobina atreu una peça de ferro, i una molla la torna. És l'actuador més senzill i el més ràpid, però té la mà curta: amb el **doble de distància**, estira la **quarta part**.
:::

![](img/imant.png){width=16.5cm}

A l'esquerra hi ha una **electrovàlvula**. En repòs, la molla empeny el nucli i tapa el pas. Quan circula corrent, el camp magnètic estira el nucli cap amunt i el fluid passa. N'hi ha a la rentadora, al reg automàtic i a cada distribuïdor pneumàtic d'una fàbrica. La que està tancada sense corrent es diu **normalment tancada** (NC), i la contrària, normalment oberta (NO).

La gràfica de la dreta és la que cal tenir al cap. Si l'aire que separa les dues peces de ferro, l'**entreferro**, és tota la dificultat del circuit magnètic, la força és

$$F=\dfrac{\mu_0\,(N\,I)^2\,A}{2\,g^2}$$

on $N\,I$ són les voltes per l'intensitat, $A$ la secció i $g$ la distància. Amb 1.000 ampere-voltes i 1 cm², a 1 mm surten **63 N**. A 2 mm, 16. A 1 cm, poc més de mig newton. Per això els electroimants fan recorreguts de mil·límetres, i quan en cal més s'hi posa una palanca o un cilindre.

La mateixa fórmula amaga un regal. Un cop el nucli ha arribat a baix, l'entreferro és gairebé zero i cal molt menys corrent per mantenir-lo. Els bons circuits donen un **cop** d'inici amb tot el corrent i després el redueixen amb PWM. La peça no se'n va, i la bobina no s'escalfa. És el que fan els injectors dels cotxes i molts relès.

**On n'hi ha.** Relès i contactors, panys elèctrics, timbres, frens de seguretat, grues de ferralla. El **fre** d'un ascensor és un cas bonic: l'electroimant no frena, sinó que **deixa anar**. Les sabates les premen unes molles, i el corrent les separa. Si se'n va la llum, l'ascensor queda frenat (tema 46). Aquesta manera de pensar tornarà a l'apartat 7.

**L'altaveu** és un cosí llunyà. Una bobina lleugera es mou dins del camp d'un imant fix, i la força és proporcional al corrent, també en signe ($F=B\,I\,l$). Per això pot seguir una veu, i un electroimant amb molla, no.

# ![](img/ic_motor_D.png){height=0.55cm} 4 · Gira: els motors ★

::: {custom-style="Clau"}
**★ En una línia:** en un motor de contínua, la **tensió** fa la velocitat i el **corrent** fa el parell. Si s'encalla, no gira, i tot el que entra és calor. A la xarxa, qui mana és l'**asíncron**, amb un variador al davant.
:::

## 4.1 El motor de corrent continu ★

![](img/corba.png){width=16.5cm}

La construcció i les lleis són al tema 48. Aquí interessa com es comporta quan algú el mana. Les dues equacions són

$$T=k\cdot I\;;\;\;V=k\cdot\omega+R\cdot I$$

En buit gira de pressa i gairebé no gasta. Quan la càrrega demana parell, el corrent puja en proporció i la velocitat baixa una mica. I si l'eix s'atura del tot, la força contraelectromotriu és zero i només queda la resistència del bobinat: el corrent és **màxim** ($I=V/R$) i la potència útil, cap. Un motor de robot pot passar de 0,2 a més d'1 A en aquell moment. El driver s'ha de triar per al corrent **encallat**, no per al de treball.

La potència màxima és a la meitat de la corba. És una temptació, i una trampa, perquè allà la meitat de l'energia o més es perd. El bon lloc és la franja verda, amb un 10 o un 15 % del parell màxim.

**La reductora.** Els motors petits giren a milers de voltes i fan poca força. Un tren d'engranatges canvia una cosa per l'altra (tema 45). Si a més és un **vis sens fi**, hi ha un premi: normalment l'eix de sortida no pot fer girar el motor. La càrrega s'aguanta **sola**, sense gastar res. És el que fa que un elevavidres no baixi quan hi repenges el braç.

**Els dos comandaments clàssics.** Es pot variar la tensió de l'induït, amb el camp fix, o es pot variar el camp. Avui gairebé sempre es fa el primer, amb imants permanents i PWM. Un temari antic diu que controlar pel camp és més ràpid. És al revés: el bobinat del camp té molta inductància, i el corrent hi triga a canviar.

## 4.2 El motor asíncron amb variador

És el múscul de la indústria: robust, barat i sense escombretes. Però connectat directament a la xarxa només sap una velocitat, la que marca la freqüència:

$$n_s=\dfrac{60\,f}{p}$$

amb $p$ parells de pols. Amb 50 Hz i dos parells, 1.500 voltes per minut, una mica menys pel lliscament (tema 49). Com a actuador de control era un tot o res. El **variador** el va convertir en proporcional: canvia la freqüència i, alhora, la tensió, perquè el flux no se saturi.

El cas on es nota més són les **bombes i els ventiladors**. La potència que demanen va amb el **cub** de la velocitat. Si gira al 80 %, consumeix $0{,}8^3=0{,}51$, és a dir, la meitat. Abans es regulava el cabal fent anar la bomba a tota velocitat contra una vàlvula mig tancada. Era com conduir amb l'accelerador a fons i frenar amb el peu esquerre.

# ![](img/ic_diana_D.png){height=0.55cm} 5 · Apunta: moure's i aturar-se al lloc ★

::: {custom-style="Clau"}
**★ En una línia:** el **pas a pas** compta: cada pols és un angle fix, i ningú no comprova si s'ha mogut. El **servo** mira: porta un sensor a dins i empeny fins que hi arriba. El primer es refia, el segon no.
:::

## 5.1 El motor pas a pas ★

![](img/passos.png){width=16.5cm}

A l'estator hi ha bobines al voltant, i al mig, un rotor amb imant. S'alimenta la bobina A i el rotor s'hi encara. S'apaga A, s'encén B, i fa un quart de volta. Qui fa girar el motor és **l'ordre** en què s'encenen, i la velocitat és el ritme:

$$\alpha=\dfrac{360}{N}\;;\;\;n=\dfrac{60\,f}{N}$$

amb $N$ passos per volta i $f$ polsos per segon. El de la imatge fa quatre passos per volta. Els de veritat tenen el rotor i l'estator dentats, i en fan **200**, d'**1,8°** cadascun. N'hi ha tres famílies: d'imant permanent, de reluctància variable, amb un rotor de ferro dentat sense imant, i **híbrids**, que combinen les dues idees i són els de les impressores 3D.

Encenent dues bobines veïnes alhora, el rotor es queda al mig: és el **mig pas**. Dosificant el corrent de cada una amb PWM, s'atura a qualsevol punt intermedi. Són els **micropassos**: amb 16 per pas, 3.200 per volta, i un gir suau i silenciós.

Segons com es connecten les bobines, hi ha dues versions. L'**unipolar** té una presa al mig de cada bobina i en té prou amb quatre transistors. El **bipolar** fa servir tota la bobina, dona més parell i necessita dos ponts en H.

**Les tres febleses.** La primera: gasta el màxim **quan està quiet**. Un NEMA 17 típic, amb 1,7 A i 1,5 Ω per fase (MotionKing, full de dades), dissipa quasi **9 W** sense moure res. La segona: perd parell amb la velocitat, perquè el corrent no té temps d'entrar a les bobines. La tercera és la important. Si la càrrega el supera, **se salta passos**, i el controlador no se n'assabenta. Continua comptant com si res.

## 5.2 El servomotor ★

![](img/servo.png){width=16.5cm}

Un **servo** d'aeromodelisme com l'SG90 pesa 9 grams i porta a dins un sistema de control sencer. Hi ha un motor de contínua, una reductora de plàstic, un **potenciòmetre** enganxat a l'eix i un circuit que compara. Li demanes un angle amb l'amplada d'un pols, que es repeteix cada 20 ms: 1 ms és un extrem, 1,5 el centre i 2 ms l'altre. El circuit mira on és, i mentre no hi ha arribat fa girar el motor cap al costat que toca.

El fabricant li dona 1,8 kgf·cm de parell, que són **0,18 N·m**, i 0,1 s per fer 60° (Tower Pro, full de dades). El recorregut és d'uns 180°. A la pràctica, els polsos extrems van de 0,5 a 2,4 ms, i cal ajustar-los.

::: {custom-style="Alerta"}
**⚠ El pols d'un servo no és un PWM de potència.** Tots dos són ones quadrades, i per això es confonen. En un motor, l'amplada és **energia**. En un servo, és un **missatge**: 1,5 ms vol dir «90 graus», tant si hi ha molta càrrega com si no n'hi ha gens. Per això `analogWrite()` no serveix, i cal la llibreria Servo.
:::

I un matís honest. El servo sap on és, però **no ho diu a ningú**. Si algú li aguanta el braç, ell empeny i s'escalfa, i l'Arduino no se n'assabenta. El llaç es tanca a dins, no al teu programa.

## 5.3 El servo gran i el motor sense escombretes

A la indústria, la paraula **servomotor** vol dir una altra mida. És un motor **sense escombretes** (*brushless*): els imants són al rotor i les bobines a l'estator, i un controlador electrònic les encén segons la posició. Un **encoder** (tema 66) li diu on és milers de vegades per volta. El variador porta tres llaços, l'un dins de l'altre: el del corrent, que és el parell; el de la velocitat, i el de la posició.

No perd passos, només gasta el que cal i pot fer durant un moment dues o tres vegades el seu parell nominal. És el motor dels robots, de les màquines de control numèric i, sense la part de posició, dels patinets i els drons. L'inconvenient és el preu del conjunt i que s'ha d'ajustar: un llaç mal regulat vibra (tema 65).

::: {custom-style="Memoria"}
**◆ Refiar-se o mirar.** El pas a pas és qui puja a les fosques comptant graons: si en compta bé vint, arriba al replà. Però si un dia ensopega, continua comptant, i cau al vint-i-u. El servo puja amb el llum encès.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_pisto_D.png){height=0.55cm} 6 · Empeny: aire, oli i vàlvules ★

::: {custom-style="Clau"}
**★ En una línia:** la força d'un cilindre és **pressió per àrea**, i la velocitat, **cabal entre àrea**. L'aire és ràpid i tou. L'oli és lent, fort i rígid. I quan el que cal moure és el mateix fluid, l'actuador és una **vàlvula de control**.
:::

## 6.1 Cilindres ★

![](img/cilindre.png){width=16.5cm}

Al tema 61 hi ha tots els tipus i els circuits. Aquí n'hi ha prou amb la idea. En el de **simple efecte**, l'aire empeny i una molla torna. En el de **doble efecte**, l'aire empeny en tots dos sentits, i una vàlvula 5/2 decideix per on entra.

$$F_{av}=p\cdot\dfrac{\pi D^2}{4}\cdot\eta\;;\;\;F_{ret}=p\cdot\dfrac{\pi\,(D^2-d^2)}{4}\cdot\eta$$

Un cilindre de 32 mm amb tija de 12, a 6 bar i amb un rendiment de 0,9, empeny amb **434 N** i torna amb **373**. És com aixecar 44 kg amb un tub que cap a la mà. Cap electroimant d'aquesta mida s'hi acosta.

El punt feble de l'aire és que es **comprimeix**. Per anar d'un extrem a l'altre és imbatible. Per aturar-se a mig camí, no: si la càrrega canvia, la tija es mou, com un coixí. L'oli no es comprimeix gairebé gens, treballa a pressions d'entre 100 i 350 bar i aguanta la posició. Per això les excavadores són hidràuliques i les màquines d'embalar, pneumàtiques.

**Motors, pinces i ventoses.** Un **motor pneumàtic** gira amb aire i es pot encallar tot el dia sense cremar-se: és el de les claus d'impacte dels tallers. Un **motor hidràulic** dona molt parell a poca velocitat, i mou les rodes de les màquines d'obres. Les **pinces** agafen, i les **ventoses** aguanten pel buit: amb un 60 % de buit, una de 50 mm de diàmetre fa uns 119 N teòrics, i se n'aprofita la meitat o menys per seguretat.

## 6.2 La vàlvula de control ★

![](img/valvula.png){width=16.5cm}

En una planta química, una depuradora o una calefacció gran, el que es controla és gairebé sempre un **cabal**. L'actuador típic és el de l'esquerra. L'aire infla una **membrana**, que venç una **molla** i mou la **tija**. Al final hi ha l'**obturador**, que tapa més o menys el pas. El senyal clàssic va de 3 a 15 psi, uns **0,2 a 1 bar**. El controlador l'envia en 4-20 mA, i un **convertidor I/P** el tradueix a pressió. Torna a haver-hi un zero viu: 3 psi vol dir tancada, i 0 vol dir que alguna cosa s'ha trencat.

La forma de l'obturador decideix la **característica** de la vàlvula, a la dreta:

- **Obertura ràpida.** De seguida passa gairebé tot. Per a tot o res.
- **Lineal.** Meitat d'obertura, meitat de cabal. Per a nivells.
- **Isopercentual.** Cada increment multiplica el cabal pel mateix factor. A mitja obertura només en passa un **14 %** (amb un marge de regulació de 50). Sembla absurda, i és la més utilitzada. A la instal·lació real, la canonada també frena quan el cabal és gran, i les dues corbes es compensen. El conjunt queda gairebé recte, que és el que un PID agraeix.

El **posicionador** és un petit llaç tancat muntat sobre la vàlvula. Mesura on és la tija i afegeix la pressió que calgui per vèncer el fregament. És exactament la idea del servo, amb aire.

::: {custom-style="Alerta"}
**⚠ Vàlvula de control, servovàlvula i electrovàlvula no són el mateix.** L'**electrovàlvula** normal obre o tanca. La **vàlvula de control** regula el cabal d'un procés. La **servovàlvula** és una distribuïdora hidràulica proporcional, molt precisa, que governa un cilindre. Els temaris antics les barregen.
:::

# ![](img/ic_balanci_D.png){height=0.55cm} 7 · Triar bé, i què passa si falla ★

::: {custom-style="Clau"}
**★ En una línia:** tria per la **força**, el **recorregut** i la **precisió**, i després fes-te dues preguntes que gairebé ningú no fa: *quant gasta quan està quiet?* i *on es queda si se'n va la llum?*
:::

## 7.1 Qui fa bé què ★

![](img/tria.png){width=16.5cm}

La taula és orientativa, i cada punt es pot discutir. Però ordena la conversa. Els passos són aquests:

1. **Quin moviment** cal, lineal o de gir, i de quin recorregut.
2. **Quina força o quin parell**, amb el fregament i un marge. Sovint es busca el doble.
3. **Quina velocitat.** Força per velocitat dona la **potència**, i la potència mana la font.
4. **On s'ha d'aturar**, als extrems o a qualsevol lloc.
5. **Quant temps ha d'aguantar** quiet.
6. **On ha de viure:** aigua, pols, atmosfera explosiva, soroll.

El cinquè pas és el que més sorprèn. Moure una porta gasta energia uns segons. Aguantar-la en pot gastar tot el dia si l'actuador és un electroimant o un pas a pas, i no en gasta gens si és un vis sens fi. L'exemple de l'apartat 9 hi posa números.

## 7.2 L'ordre no és el fet ★

![](img/ordre.png){width=16.5cm}

El 28 de març de 1979, a la central nuclear de **Three Mile Island**, als Estats Units, es va obrir una vàlvula d'alleujament per abaixar la pressió. Era el que havia de fer. Quan la pressió va baixar, el control li va ordenar que es tanqués, i un llum del tauler ho va confirmar. Però la vàlvula s'havia **encallat oberta**. Els instruments indicaven que era tancada, i els operadors no van saber que l'aigua del reactor s'escapava (NRC). Una part del nucli es va fondre.

El llum no mentia. Estava connectat a l'**ordre**, no a la vàlvula (Comissió Kemeny, 1979). Deia «li he manat que es tanqui», i tothom hi va llegir «és tancada». No va ser l'única causa: també hi va haver errors de formació i de disseny de la sala.

La lliçó cap en una línia de codi. Després de donar una ordre, **espera el sensor un temps raonable, i si no arriba, avisa**. El sensor pot ser un final de cursa d'un euro. És la diferència entre un programa que creu que la porta és oberta i un que ho sap.

## 7.3 Quina posició agafa sense energia? ★

Tot actuador es quedarà un dia sense llum o sense aire. La pregunta s'ha de contestar **abans**:

| Actuador | Sense energia ha de... | Per què |
|------------------------|----------------------|--------------------------------------|
| Vàlvula de **gas** d'una caldera | **Tancar** | Si queda oberta, hi ha gas sense flama |
| Vàlvula d'aigua de **refrigeració** | **Obrir** | Si es tanca, el reactor s'escalfa |
| **Fre** d'un ascensor | **Frenar** | La molla frena, i el corrent deixa anar |
| **Porta d'emergència** amb retenció magnètica | **Alliberar** | La gent ha de poder sortir |

La solució gairebé sempre és una **molla**. No necessita corrent, ni aire, ni programa. A les vàlvules de control es tria amb el muntatge: si l'aire obre, la molla tanca, i a l'inrevés. No hi ha una posició segura universal. Depèn de què hi ha a l'altre costat.

I una paraula per a la **parada d'emergència**. Ha de tallar l'energia dels actuadors perillosos per un camí que no depengui del programa (tema 70). Amb la pneumàtica cal anar amb compte: tallar el corrent no buida els cilindres, i un cilindre amb pressió es pot moure quan el toques.

# ![](img/ic_fabrica_D.png){height=0.55cm} 8 · Els actuadors avui

::: {custom-style="Clau"}
**★ En una línia:** més de la meitat de l'electricitat del món acaba fent girar un motor. Per això l'actuador és també una qüestió d'**energia**, i no només de control.
:::

![](img/xifres_avui.png){width=16.5cm}

El 2023, els sistemes amb motor elèctric van consumir **13.462 TWh**, el **53 %** de l'electricitat mundial. A la indústria la proporció puja al **72 %** (IEA 4E EMSA, 2025). La mateixa plataforma calcula que amb tecnologies que ja existeixen es podria reduir aquesta demanda entre un 20 i un 30 %. Bona part no surt de motors millors, sinó de fer-los girar només tant com cal.

A les fàbriques del món hi ha **5,08 milions de robots** industrials, i el 2025 se'n van instal·lar **603.000**, un 11 % més que l'any anterior (IFR, *World Robotics 2026*). Si cada un tingués sis eixos, que és el més típic, serien uns trenta milions de servomotors.

**Aire o electricitat?** Hi ha un debat obert. A favor de l'aire: és senzill, ràpid, aguanta l'encallament i no fa espurnes. A favor de l'elèctric: es col·loca on vols i gasta molt menys, perquè només un 10-15 % de l'energia del compressor acaba fent treball (dades al tema 61). La resposta sol ser mixta: aire per als moviments curts i repetits, i electricitat per als que s'han de regular.

**Músculs nous.** Els **piezoelèctrics** s'allarguen micròmetres quan reben tensió, però ho fan amb molta força i en microsegons: són als injectors dièsel i als capçals d'algunes impressores. Els **aliatges amb memòria de forma**, com el nitinol, recuperen la seva forma quan s'escalfen, i un fil prim pot estirar centenars de vegades el seu pes, a poc a poc. I la **robòtica tova** fa servir cambres de silicona que s'inflen. Agafen un tomàquet sense saber-ne la mida, i són fàcils de fer a l'aula amb un motlle i una xeringa.

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple resolt: la porta del galliner ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un galliner té una porta de guillotina d'**1,5 kg** que s'ha d'obrir **40 cm** a l'alba i tancar al vespre. L'estira una corda enrotllada en un tambor de **15 mm** de radi. El fregament de les guies és de 5,3 N (valor d'exemple). Hi ha una bateria de 12 V i 7 Ah. **a)** Quin parell cal? **b)** Quin actuador trio? **c)** Quant triga i quin corrent demana? **d)** Quanta energia gasta al dia, i quanta en gastaria aguantar la porta amb un electroimant? **e)** Què passa si s'encalla? **f)** I si s'acaba la bateria?
:::

![](img/exemple.png){width=16.5cm}

**a) El parell.** La força és el pes més el fregament: $1{,}5\cdot9{,}81+5{,}3=20$ N. Amb el tambor de 15 mm:

$$T=F\cdot r=20\cdot0{,}015=0{,}30\ \text{N·m}$$

**b) La tria.** Els tres primers candidats són els del calaix del taller, i no serveixen:

- **Pas a pas 28BYJ-48:** 0,034 N·m. Li falta fer **nou vegades** més força.
- **Servo SG90:** 0,18 N·m, i encallat. A més, amb mitja volta només puja 4,7 cm.
- **NEMA 17:** 0,40 N·m aturat (full de dades). Hi arribaria just, i menys en moviment.
- **Motoreductor de 12 V amb vis sens fi.** Dades d'exemple: 33 voltes per minut en buit, 3 N·m i 2 A encallat, 0,1 A en buit. Treballa al **10 %** del seu màxim. És aquest.

**c) Temps i corrent.** La corba és una recta. Amb un 10 % del parell, perd un 10 % de velocitat: 29,7 voltes per minut, que són 3,11 rad/s. La corda puja a $3{,}11\cdot0{,}015=0{,}047$ m/s i triga **8,6 s**. El corrent és

$$I=0{,}1+0{,}10\cdot(2-0{,}1)=0{,}29\ \text{A}$$

La potència elèctrica és de 3,5 W i la mecànica, de 0,93. El rendiment és del **27 %**, normal en un vis sens fi. Però fixa't en el driver: ha d'aguantar els **2 A** de l'encallament, i no els 0,29.

**d) L'energia.** Una maniobra són $3{,}5\cdot8{,}6=30$ J. Amb dues al dia, comptant que baixar costa el mateix, 60 J: **0,017 Wh**. Un electroimant de 12 V i 0,5 A que aguantés la porta oberta durant 12 hores en gastaria **72**, unes **4.300 vegades més**. Buidaria la bateria, que en té 84, en poc més d'un dia. El vis sens fi l'aguanta de franc.

I ara la sorpresa. Un Arduino UNO encès a 12 V consumeix uns 50 mA (valor típic): 0,6 W, que són **14,4 Wh** al dia. El múscul no gasta gairebé res. Qui buida la bateria en sis dies és el **cervell despert**, que mira tot el dia si ja és de nit. La solució és fer-lo dormir i que es desperti una estona cada pocs minuts.

**e) S'encalla.** Pujant, si una branca bloqueja la porta, el motor pot fer $3/0{,}015=200$ N, i alguna cosa es trencarà. Per això hi ha un **temps màxim**: si en 12 segons no toca el final de cursa, atura i avisa. Baixant, la corda és un gran invent, perquè no pot empènyer. Sobre una gallina despistada només hi cau el pes de la porta, uns **15 N**. Amb una cremallera rígida, serien 200. La seguretat ja és al disseny, abans del programa.

**f) S'acaba la bateria.** Amb el vis sens fi, la porta es queda **on era**. És bo? Si queda oberta de nit, entra la guineu. Si queda tancada de dia, les gallines no beuen. Amb electroimant, cauria de cop: 1,5 kg des de 40 cm arriben a 2,8 m/s. La resposta raonable és avisar abans, quan la tensió baixa, i aturar-se amb la porta tancada i aigua a dins.

::: {custom-style="Clau"}
**★ Conclusió:** el parell tria el motor, però el que de debò decideix el projecte són les hores que no fa res. *Moure* costa 0,017 Wh, *aguantar* en costaria 72 i *pensar*, 14. I entre l'ordre i el fet hi ha sempre un final de cursa i un cronòmetre.
:::

**Variant per a l'ESO (3r o 4t): quant rendeix el motor groc?** Amb un motoreductor de robòtica s'aixeca una ampolla de 200 g a 1 m d'alçada. Es cronometren 4 s i es mesuren 5 V i 0,25 A. La potència que entra és 1,25 W, i la que surt, $0{,}2\cdot9{,}8\cdot1/4=0{,}49$ W: un **39 %**. Després s'atura l'eix amb els dits **un sol segon** i es torna a llegir el corrent: es dispara. L'alumnat veu amb els ulls per què un robot encallat crema el driver.

**Variant de batxillerat: l'eix d'una impressora 3D.** Un pas a pas de 200 passos amb 16 micropassos mou una corretja amb una politja de 20 dents i 2 mm de pas. Cada volta són 40 mm i 3.200 polsos: **80 polsos per mil·límetre**. Per imprimir a 100 mm/s calen 8.000 polsos per segon, un cada 125 µs. Aquí un `delay` no té lloc, i es fan amb un temporitzador del microcontrolador. I si el capçal ensopega i perd 10 passos sencers? Són $10\cdot16/80=2$ mm. La resta de la peça surt desplaçada, i la impressora l'acaba amb tota la bona fe. La pregunta de debat: val la pena posar-hi un encoder?

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Vacances a l'aquari» → avaluació i DUA → seguretat. L'alumnat de 4t construeix un menjador automàtic, i descobreix que la pantalla diu «servit» amb el disc **encallat**.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE5**, crit. 5.3: automatitzar processos i objectes amb robots i sistemes de control | *Pensament computacional, programació i robòtica*: sistemes de control programat, físics o simulats |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE4**, crit. 4.1 i 4.2: sistemes automàtics, amb sentit crític. **CE5**, crit. 5.4 | *Pensament computacional, automatització i robòtica*: controladors, sensors i **actuadors** |
| **Tecnologia i Enginyeria I i II, batxillerat** (Decret 171/2022) | **I:** CE4, crit. 4.3 (circuits i màquines elèctriques) i CE5, crit. 5.1 i 5.2 (control i robòtica). **II:** CE5, crit. 5.1 (llaç obert i tancat) | *Automatització* · *Sistemes elèctrics i electrònics* |

Igual que els sensors, els actuadors surten amb el seu nom a **4t d'ESO**. **Progressió.** A 1r i 2n, un motor o un servo amb blocs. A 3r, pont en H i velocitat. A 4t, pas a pas, finals de cursa i consum. A batxillerat, corbes, dimensionament i llaç tancat. **Interdisciplinarietat:** Matemàtiques (proporcionalitat, divisibilitat, error acumulat), Física (treball i potència) i Biologia (els músculs només estiren, i per això en tenim de dos en dos).

## 10.2 Mini situació d'aprenentatge: «Vacances a l'aquari» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** arriben les vacances, i algú ha de donar menjar als peixos. Cada equip construeix un **menjador automàtic** que serveixi una ració diària durant **set dies**, i que **avisi si no ho ha pogut fer**. El destinatari és l'aquari del centre, si n'hi ha, o el d'una família.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Observar (1 s) | Pregunten a qui té peixos quant mengen i què passa si en mengen massa. Pesen una ració | CE1 · 1.1 |
| 2 Comptar (2 s) | Fan girar un pas a pas amb el driver. Passos per volta, graus per casella i error | *Automatització*: actuadors |
| 3 Construir (2 s) | Disc de vuit caselles sobre una base amb un forat, suport i codi | CE2 · 2.2 · CE5 · 5.4 |
| 4 Encallar (2 s) | Cada equip **encalla** el menjador d'un altre. Hi afegeixen el microruptor i un temps màxim | CE2 · 2.3 · CE4 · 4.1 |
| 5 Confiar (1 s) | Prova accelerada de set «dies» i entrega amb una fitxa d'ús | CE4 · 4.2 |

![](img/disc.png){width=16.5cm}

**Els números del repte.** El motor és el **28BYJ-48**, amb una reductora 1:64 i un parell de 34 mN·m (full de dades). La documentació habitual diu 4.096 mitjos passos per volta. Entre vuit caselles són **512**, i dona gust que surti exacte. Però la reductora de veritat no és 64, sinó 63,68: calen **4.076**. Cada volta el disc s'avança **1,8°**. Sembla poca cosa, i en uns tres mesos ja s'ha desplaçat mitja casella. La marca de zero a cada volta ho arregla.

La força també es calcula. A la vora d'un disc de 4 cm de radi, el motor empeny amb $0{,}034/0{,}04=0{,}86$ N, el pes de **87 grams**. Un gra mal col·locat el pot aturar.

**El moment clau** és a la fase 4. Tot funciona, i l'equip està orgullós de la seva pantalla: «Dilluns: servit». Llavors un company hi posa una boleta de paper. El motor brunzeix, el disc no es mou, i a la pantalla surt «Dimarts: servit». «Dimecres: servit». Ningú no ha programat una mentida. Simplement, la línia que escriu «servit» ve després de la que envia els polsos, i **no pregunta res a ningú**. És el llum de Three Mile Island, fet amb cartró. La solució és un microruptor que toca una dent a cada casella. Si en tres segons no ha fet clic, la pantalla diu «encallat!» i sona l'avís.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: càlcul dels passos i de l'error, construcció, resposta a l'encallament i fitxa d'ús. Un menjador que falla i **avisa** val més que un que falla i calla. Pregunta final individual: «la pantalla diu *servit*: què en saps, de debò?».

**DUA.** El codi es dona amb blocs i amb text, i amb una versió amb buits. El disc es pot dibuixar amb compàs, amb plantilla o en 3D. La seqüència de bobines es pot **representar**: quatre companys fan de bobines, aixequen la mà per torns, i un cinquè, al mig, s'hi va encarant. Els rols giren. L'avís és alhora de llum i de so. **Ampliació:** apagar les bobines entre racions i calcular quanta energia s'estalvia, o servir només si l'aigua és a la temperatura correcta.

**Context local.** Es pot fer amb una escola bressol o de primària de Caldes de Montbui que tingui aquari, tortugues o gallines, i que l'alumnat hi vagi a escoltar què necessiten i a entregar el prototip.

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Els animals no són un banc de proves.** El menjador s'assaja sobre una safata, i no es deixa mai sol amb animals fins que una persona adulta l'ha vist funcionar una setmana. Massa menjar també els mata. **Elèctrica:** 5 V, i la placa i els cables sempre **fora i lluny de l'aigua**. Mai 230 V. Cap motor directament a un pin. **Mecànica:** dits, cabells i cordons lluny d'engranatges i corretges, i un interruptor a mà. Amb un motor encallat, un segon i prou. **Tèrmica:** un pas a pas aturat crema. **Pneumàtica:** 3 o 4 bar a l'aula, ulleres, i es buida la pressió abans de tocar res. Més detall, als temes 17 a 19 i 61.
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Un controlador mana i un actuador fa. Entre tots dos hi ha una **aixeta** d'energia: un transistor, un relè, una vàlvula. Després, quatre gestos: **estirar, girar, apuntar i empènyer**. Cada un té el seu actuador, i cada actuador, un preu quan treballa i un altre quan s'està quiet. Però un sistema de control no s'acaba quan l'ordre surt. S'acaba quan algú comprova que s'ha complert. Ho va ensenyar una vàlvula encallada el 1979, i ho pot tornar a ensenyar, cada curs, una boleta de paper en un menjador de peixos.
:::

Connecta amb els temes 45 i 46 (reductores i frens), 48 i 49 (motors), 59 i 60 (relès i transistors), 61 (pneumàtica i hidràulica), 65 (llaç tancat), 66 (finals de cursa, potenciòmetre i encoder), 68 (amplificació), 70 (control programat) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** IEA 4E EMSA, *Policy Brief 9* (desembre de 2025), per al 53 % i el 72 %, i *Policy Brief 0*, per a l'estalvi possible · International Federation of Robotics, *World Robotics 2026* (24 de setembre de 2026) · U.S. Nuclear Regulatory Commission, *Backgrounder on the Three Mile Island Accident* · fulls de dades del 28BYJ-48 (Kiatronics), del 17HS4401 (MotionKing) i de l'SG90 (Tower Pro). La relació 63,68:1 del 28BYJ-48 no surt al full de dades: és el recompte de dents que recullen diversos tutorials.

**Valors de manual, sense consulta nova:** el detall del llum connectat a l'ordre és de l'informe de la Comissió Kemeny (1979) · història de Sturgeon i Tesla · característiques de les vàlvules de control · marge de regulació de 50 · pressions hidràuliques · consum de l'Arduino UNO · piezoelèctrics i nitinol. Les forces de l'electroimant, del cilindre i de la ventosa són calculades. Les dades del motoreductor i el fregament són valors d'exemple.

**Llibres de consulta:** Creus, *Instrumentación industrial* · Ogata, *Ingeniería de control moderna* · Horowitz i Hill, *The Art of Electronics*.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T5/Tema 69, contrastat amb la versió en català (Tcat/Tema 69-1). Dels temes ja fets s'aprofiten els motors (48 i 49), els relès (59), els transistors (60), els cilindres (61), els sensors de posició (66) i les sortides del controlador (70).

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| L'actuador és una vàlvula o un tiristor (Tcat) | El tiristor és un **preactuador**. Hi falten motors, electroimants i cilindres |
| El parell depèn de la «intensitat de l'inductor» (T5) | Depèn del **flux** i de la intensitat de l'**induït** |
| El control pel camp respon més de pressa que el control per l'induït (T5) | És **més lent**: el camp té molta inductància |
| La velocitat del pas a pas és $60f/p$, amb els pols (T5) | És $60f/N$, amb els **passos per volta** |
| Tots els pas a pas tenen rotor d'imant permanent (T5) | També n'hi ha de **reluctància variable** i **híbrids** |
| El triac es bloqueja quan s'inverteix la tensió (T5) | Condueix en **tots dos sentits**. S'apaga quan el **corrent** cau gairebé a zero |
| «Vàlvula de control o servovàlvula» (T5) | Són aparells diferents (apartat 6.2) |
| Un convertidor I/P és un «servomotor electrònic» (Tcat) | És un **traductor de senyal**, de mA a pressió |
| Amb el control de fase, la potència és proporcional al temps de conducció (Tcat) | **No és lineal**: depèn de l'angle, perquè l'ona és una sinusoide |
| La vàlvula té un «diagrama» que es mou amb l'aire (Tcat) | És un **diafragma**, o membrana |
| Cap menció del PWM, del pont en H, del servo ni del motor sense escombretes | Apartats 2 i 5 |
| Cap menció de què passa sense energia, ni de comprovar l'ordre | Apartat 7 |

## 13.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **65 Sistemes de control** | Servo com a llaç tancat (5.2) · vàlvula i posicionador (6.2) · ordre i fet (7.2) |
| **67 Comparadors** | El comparador de dins del servo (5.2) |
| **68 Adaptació de senyals** | Etapa de potència i PWM (2) · convertidor I/P (6.2) |
| **52 Calefacció** | Vàlvula de control i posició segura (6.2 i 7.3) · variador en bombes (4.2) |
| **50 Electrodomèstics** | Electrovàlvula, triac i motors (2.3, 3 i 4) |
| **Part pràctica** | Parell i potència d'un motor (9) · força d'un cilindre (6.1) · passos per volta (5.1 i 9) |
