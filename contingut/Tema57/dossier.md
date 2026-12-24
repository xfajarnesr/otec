# Tema 57 · Dossier de consulta

*Circuits electrònics: elements components i el seu funcionament. Procediments de connexió · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Aquí es parla de les **peces** i de **com s'uneixen**: els circuits que se'n fan són als temes 58 (analògics), 59 (relès), 60 (transistors en commutació) i 62 a 64 (digitals).
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «frena, guarda, tria, mana i uneix».** La resistència **frena**, el condensador i la bobina **guarden**, el díode **tria** el sentit, el transistor **mana** i la soldadura **uneix**. Els quatre primers verbs són els «elements components» del títol, i el cinquè, els «procediments de connexió». Si et perds, torna al llum de guàrdia: hi són tots cinc.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció: un circuit és un equip ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *cada component sap fer una sola cosa, i la fa sempre igual. La gràcia no és en les peces, és en com s'uneixen.* Amb quatre peces es fa un llum que s'encén sol quan es fa fosc. Amb unes quantes més, una ràdio. Per això el títol oficial té dues meitats, els components i la connexió, i totes dues pesen igual.
:::

On s'acaba l'electricitat i comença l'electrònica? Una estufa i un amplificador obeeixen les mateixes lleis (tema 54). La diferència és el propòsit. En un circuit elèctric interessa sobretot **l'energia**: que la bombeta faci llum i que el motor giri. En un d'electrònic interessa també **la informació**: el corrent representa alguna cosa, com una veu, una temperatura o un número. Aquesta magnitud que porta informació es diu **senyal**.

Un senyal és **analògic** quan pot prendre qualsevol valor dins d'un marge, com la tensió que dona un micròfon. És **digital** quan només compten dos nivells. Els mateixos transistors serveixen per a tots dos mons; el que canvia és com els fem treballar.

![](img/equip.png){width=16.5cm}

El llum de guàrdia de la imatge és el fil de tot el tema. Es llegeix d'esquerra a dreta. La **LDR** i la resistència R1 converteixen la llum en una tensió: és l'**entrada**. El transistor Q compara aquesta tensió amb el seu llindar i decideix: és el **procés**. El LED, protegit per R2, fa la feina: és la **sortida**. El condensador C manté estable l'**alimentació**. Aquests quatre blocs surten en qualsevol aparell, d'un timbre a un satèl·lit.

## 1.1 Passius i actius

Els components s'acostumen a dividir en dues famílies:

- **Passius:** no poden donar al senyal més potència de la que reben. Resistències, condensadors, bobines, transformadors.
- **Actius:** amb l'energia de la font, controlen un corrent gran a partir d'un senyal petit. Transistors, circuits integrats, i abans les vàlvules.

::: {custom-style="Alerta"}
**⚠ I el díode, on va?** És la pregunta trampa. No amplifica i, per tant, en sentit estricte és **passiu**, encara que no sigui lineal. Però molts llibres i tots els temaris consultats el posen amb els actius perquè és un **semiconductor**. No diguis que un dels dos criteris és fals: digues quin fas servir. Aquí farem un grup propi, el dels qui «trien».
:::

## 1.2 Una història en quatre salts

La primera peça que va triar el sentit del corrent va ser un cristall. El 1874, Ferdinand Braun va observar que un contacte entre un metall i un sulfur conduïa millor en un sentit que en l'altre. Ningú no sabia per què.

El primer salt industrial va ser la **vàlvula de buit**. John Ambrose Fleming va patentar el díode el **1904**, basat en els electrons que es desprenen d'un filament calent. Lee De Forest hi va afegir un tercer elèctrode, la reixeta, el 1906. Amb el tríode, un senyal petit en podia governar un de gran: la telefonia a llarga distància i la ràdio van ser possibles. Les vàlvules, però, eren grans, gastaven molt i es fonien.

El segon salt té dia exacte. El **16 de desembre de 1947**, John Bardeen i Walter Brattain van fer funcionar el primer **transistor** als laboratoris Bell. William Shockley, cap del grup, en va idear poc després la versió d'unió, molt més fàcil de fabricar. Van compartir el Nobel de Física del 1956.

El tercer és el **circuit integrat**. Jack Kilby (1958) i Robert Noyce (1959) van entendre que, si transistors, resistències i pistes es podien fer amb el mateix material, no calia fabricar-los per separat i soldar-los després. El quart salt és de mètode. A finals dels setanta, **Lynn Conway** i Carver Mead van simplificar les regles de disseny dels xips fins al punt que els podien dissenyar estudiants universitaris. El seu llibre, del 1980, va obrir l'ofici a milers de persones.

![](img/escala.png){width=16.5cm}

De l'un als 208.000 milions en menys de vuitanta anys. Cap altra tècnica humana no ha fet un camí com aquest. A l'aula funciona dir-ho així: si cada transistor d'aquell xip fos un gra d'arròs de 0,02 g, el xip pesaria més de 4.000 tones.

# ![](img/ic_resistencia_D.png){height=0.55cm} 2 · Els que frenen i els que guarden: components passius ★

::: {custom-style="Clau"}
**★ En una línia:** la **resistència** limita el corrent i transforma l'energia en calor; el **condensador** guarda energia en un camp elèctric i s'oposa als canvis de tensió; la **bobina** la guarda en un camp magnètic i s'oposa als canvis de corrent.
:::

## 2.1 La resistència ★

La seva equació és la llei d'Ohm, $V=R\,I$. Als circuits electrònics fa tres feines. **Limita** el corrent, com la que protegeix un LED. **Reparteix** la tensió, com en un divisor (tema 55). I **fixa** un nivell quan una entrada es quedaria a l'aire, com les resistències de *pull-up* dels polsadors d'un Arduino.

Per triar-ne una calen tres dades, i la tercera és la que tothom oblida:

1. **Valor nominal**, en ohms. No existeixen tots els valors: es fabriquen en sèries normalitzades (IEC 60063). La sèrie **E12** té dotze valors per dècada: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68 i 82.
2. **Tolerància**, el marge d'error de fabricació. Les de pel·lícula de carbó solen ser del 5 %, i les de pel·lícula metàl·lica, de l'1 %.
3. **Potència** que pot dissipar sense cremar-se. Les habituals a l'aula són d'**1/4 W**.

![](img/colors.png){width=16.5cm}

El codi de colors és a la norma IEC 60062. Amb quatre franges, les dues primeres són xifres, la tercera multiplica i la quarta és la tolerància. Amb cinc franges n'hi ha tres de xifres. Les resistències de muntatge superficial porten el valor escrit amb la mateixa lògica: «472» són 47 seguit de dos zeros, 4.700 Ω.

I la potència? Una resistència de 100 Ω connectada directament a 5 V en dissipa $P=V^2/R=0{,}25$ W, just el màxim. Funcionarà, però cremarà els dits. Per prudència es treballa a la meitat de la potència nominal.

**Les que canvien.** Un **potenciòmetre** té un cursor que es mou sobre la pista, i amb tres terminals fa de divisor regulable. Hi ha resistències que depenen d'una magnitud física, i això les converteix en sensors:

| Component | Què la fa canviar | Com canvia | On en trobes |
|---------------|----------------------|---------------------------|-----------------------------|
| **LDR** | La llum | Més llum, menys resistència | Llums automàtics, robots |
| **NTC** | La temperatura | Més calor, menys resistència | Termòmetres, bateries |
| **PTC** | La temperatura | Més calor, més resistència | Proteccions de motors |
| **VDR** (varistor) | La tensió | A tensió alta, baixa de cop | Regletes amb protecció |

El sensor transforma, i el circuit aprofita. Els detalls són al tema 66.

## 2.2 El condensador ★

Dues làmines conductores separades per un aïllant, el **dielèctric**. La capacitat és $C=Q/V$ i es mesura en farads, una unitat tan gran que a la pràctica treballem en microfarads (µF), nanofarads (nF) i picofarads (pF). Quan es connecta a una font contínua es carrega i, un cop ple, deixa de passar corrent. En altern es carrega i es descarrega contínuament, i per això el corrent sí que hi circula.

Té quatre feines típiques: **allisar** la sortida d'una font, **filtrar** freqüències, **deixar passar** l'altern bloquejant el continu, i **comptar temps**. L'última es basa en la constant $\tau=RC$ (tema 54). Un condensador de 470 µF amb una resistència de 100 kΩ dona 47 s.

- **Ceràmics:** petits, ràpids i sense polaritat. El codi «104» vol dir 10 seguit de quatre zeros, en picofarads: 100 nF. És el valor que es posa al costat de cada xip per absorbir pics.
- **De pel·lícula** (polièster, polipropilè): estables i sense polaritat.
- **Electrolítics:** molta capacitat en poc espai, d'1 µF a milers. Tenen **polaritat**, marcada amb una franja clara al costat del negatiu.
- **Supercondensadors:** farads sencers. S'usen on cal molta potència durant uns segons, com en alguns autobusos i tramvies que recuperen l'energia de la frenada.

::: {custom-style="Alerta"}
**⚠ Un electrolític al revés pot rebentar.** El dielèctric és una capa d'òxid finíssima que només aguanta en un sentit. Amb la polaritat canviada es perfora, l'electròlit bull i el pot s'obre per la creu que porta a dalt, feta expressament perquè cedeixi. A l'aula: ulleres, revisar la franja abans de donar tensió i triar-lo d'una **tensió nominal** folgada, per exemple 16 V en un circuit de 5 V.
:::

## 2.3 La bobina, el relé i el transformador

Un fil enrotllat crea un camp magnètic quan hi passa corrent. La **inductància** es mesura en henrys, i la tensió depèn de com varia el corrent: $v=L\,di/dt$. Per això una bobina reacciona contra qui li vol tallar el corrent de cop, i ho fa amb una **sobretensió** que pot destruir el transistor que la governa. S'hi posa un díode en antiparal·lel, que dona un camí de sortida a aquesta energia.

El **relé** és una bobina que mou un contacte: un circuit petit n'obre o en tanca un de gran, sense cap unió elèctrica entre tots dos (tema 59). El **transformador** són dues bobines que comparteixen nucli i canvien la tensió alterna segons la relació d'espires. A la xarxa de 50 Hz el nucli és de xapa d'acer al silici. A les fonts commutades, que treballen a desenes o centenars de quilohertz, és de ferrita i molt més petit. És el motiu pel qual el carregador del mòbil ja no pesa.

::: {custom-style="Memoria"}
**◆ Condensador i bobina, dos germans contraris.** El **condensador** és un dipòsit d'aigua: el nivell (tensió) no pot saltar de cop. La **bobina** és un volant pesant: la velocitat (corrent) no es pot aturar de cop. En continu estable, el condensador és un circuit obert i la bobina, un cable.
:::

# ![](img/ic_diode_D.png){height=0.55cm} 3 · El que tria: el díode ★

::: {custom-style="Clau"}
**★ En una línia:** el díode és una **unió PN** que condueix en un sentit i bloqueja en l'altre. En directa cauen uns **0,7 V** si és de silici. Canviant el material o el dopatge surt una família sencera: LED, Zener, Schottky, fotodíode.
:::

## 3.1 Per dins: silici amb impureses

El silici pur condueix molt poc. Té quatre electrons de valència, i tots estan ocupats en enllaços amb els veïns. El truc és el **dopatge**: afegir-hi una quantitat minúscula d'un altre element.

- Amb **fòsfor**, que té cinc electrons, en sobra un de mòbil: és el tipus **N**.
- Amb **bor**, que en té tres, en falta un. Aquest lloc buit, el **forat**, es desplaça com si fos una càrrega positiva: és el tipus **P**.

Tots dos materials són elèctricament **neutres**: cada electró de més ve amb un protó de més al nucli. Quan es posen en contacte, els electrons de la frontera omplen els forats i hi apareix una zona sense portadors, la **zona de càrrega espacial**, amb una barrera d'uns 0,7 V.

![](img/diode.png){width=16.5cm}

**En directa**, amb el positiu a l'ànode, la font empeny els portadors cap a la barrera i, superats uns 0,6 o 0,7 V, el corrent creix de cop. **En inversa**, la barrera s'eixampla i només passa un corrent de fuita, de nanoamperes en un díode petit de silici. Si la tensió inversa supera el màxim del full de dades, la unió entra en ruptura, i si ningú no limita el corrent es destrueix.

## 3.2 Per què no serveix la llei d'Ohm ★

El corrent d'un díode no és proporcional a la tensió, sinó **exponencial**: en un de silici ideal, cada 60 mV més multipliquen el corrent per deu. Per això la corba sembla una paret. Per trobar el punt on treballa es dibuixa la **recta de càrrega**, que és el que imposen la font i la resistència:

$$I=\frac{V-V_D}{R}$$

El punt de treball és l'encreuament de la recta amb la corba. A la gràfica, la mateixa font de 5 V i la mateixa resistència de 220 Ω donen 19 mA amb un díode de silici, 14 amb un LED vermell i 9 amb un de blanc. S'entén d'un cop d'ull per què no es poden posar dos LED de colors diferents en paral·lel amb una sola resistència: el vermell s'endú gairebé tot el corrent i el blanc no s'encén.

## 3.3 La família dels díodes

**Rectificador.** Converteix l'altern en pulsatori. L'1N4007 aguanta 1 A i 1.000 V inversos. L'1N4148 és petit i ràpid, per a senyal.

**LED.** Quan un electró cau en un forat allibera energia, i en certs semiconductors ho fa en forma de **llum**. El color depèn del material, no pas del plàstic: com més energia té el fotó, més tensió demana. Un vermell en necessita uns 2 V i un blau, uns 3. El LED vermell visible és de Nick Holonyak (1962). El blau eficient va costar trenta anys més, i Isamu Akasaki, Hiroshi Amano i Shuji Nakamura van rebre el Nobel de Física del 2014 per aconseguir-lo. Sense blau no hi hauria LED **blancs**, que són un xip blau recobert d'un fòsfor groc.

**Zener.** Està fet per treballar en la ruptura inversa, on la seva tensió gairebé no varia. Serveix de referència o de protecció. Sempre va amb una resistència en sèrie.

**Schottky.** Unió d'un metall i un semiconductor. Cauen només uns 0,3 V i commuta molt de pressa. És a la majoria de carregadors.

**Fotodíode.** Treballa al revés que un LED: la llum hi genera corrent. Una **cèl·lula fotovoltaica** és un fotodíode enorme pensat per donar energia (tema 1).

::: {custom-style="Exemple"}
**▶ Experiment de dos minuts.** Connecta un LED vermell transparent a un multímetre en l'escala de mil·livolts i enfoca'l amb una llanterna potent. La lectura puja: el LED fa de cèl·lula solar. És la millor manera de fer veure que emetre i captar llum són el mateix fenomen en dos sentits, i no costa ni un euro.
:::

# ![](img/ic_transistor_D.png){height=0.55cm} 4 · El que mana: transistors, tiristors i xips ★

::: {custom-style="Clau"}
**★ En una línia:** el transistor té **tres terminals**, i el senyal d'un governa el corrent entre els altres dos. En el **bipolar** mana un corrent; en el **MOSFET**, una tensió. Pot fer d'**amplificador** (zona activa) o d'**interruptor** (tall i saturació).
:::

![](img/mana.png){width=16.5cm}

## 4.1 El transistor bipolar (BJT)

Tres capes alternades, NPN o PNP, amb una base central molt prima i poc dopada. En un NPN, quan la unió base-emissor es polaritza en directa, l'emissor hi injecta electrons. Com que la base és tan prima, gairebé cap no hi troba un forat, i la gran majoria travessen fins al col·lector. Un corrent de base petit en controla un de gran:

$$I_C=\beta\,I_B\;;\;\;I_E=I_C+I_B$$

El guany $\beta$ (als fulls de dades, $h_{FE}$) varia moltíssim d'un exemplar a un altre. En la família BC547 va de 110 a 800. Un circuit ben dissenyat **no pot dependre** del valor exacte.

**Les tres zones.** En **tall**, la base no arriba als 0,6 V i no passa corrent. En **activa**, el col·lector reprodueix la base ampliada, i això és un amplificador. En **saturació**, el transistor ja dona tot el corrent que la càrrega permet: $V_{CE}$ baixa a uns 0,2 V i apujar la base no hi afegeix res. Per assegurar la saturació es dona a la base **unes deu vegades més** corrent que el mínim teòric.

**Els tres muntatges** reben el nom del terminal comú a l'entrada i a la sortida:

| Muntatge | Guany de tensió | Entrada i sortida | Per a què serveix |
|---------------------|----------------------|--------------------------|------------------------|
| **Emissor comú** | Alt, i inverteix el senyal | Mitjana i alta | L'amplificador habitual |
| **Col·lector comú** | Gairebé 1 | Alta i baixa | Adaptar: seguidor d'emissor |
| **Base comuna** | Alt, sense invertir | Baixa i alta | Alta freqüència |

Les columnes d'entrada i sortida es refereixen a la **impedància**. El desenvolupament és al tema 58.

## 4.2 El MOSFET ★

És el transistor més fabricat del món: els xips en van plens. La **porta** està separada del silici per una capa aïllant. Quan rep prou tensió, atreu càrregues i forma un **canal** que uneix el drenador i el sortidor. Es va demostrar als laboratoris Bell el 1959, amb Mohamed Atalla i Dawon Kahng.

El seu avantatge és la porta: com que és aïllada, **no consumeix corrent** en repòs. Quan condueix es comporta com una resistència petita, $R_{DS(on)}$, de mil·liohms en els de potència. El risc és el mateix aïllant, tan prim que una **descàrrega electrostàtica** el pot perforar. Per això aquests components viatgen en bosses antiestàtiques, i abans d'agafar-los es toca una peça metàl·lica connectada a terra.

L'**IGBT** combina la porta del MOSFET amb la capacitat de corrent del bipolar i és habitual en variadors de motors grans i trens. Els MOSFET de **carbur de silici** (SiC) i els transistors de **nitrur de gal·li** (GaN) aguanten més tensió o commuten més ràpid que els de silici. Són als inversors dels cotxes elèctrics i als carregadors petits de molta potència.

## 4.3 Tiristor, triac i optoacoblador

El **tiristor** (SCR, General Electric, 1957) és un díode que espera permís. No condueix fins que rep un impuls a la **porta**, i un cop engegat **ja no es pot apagar des d'allà**: cal que el corrent principal baixi per sota d'un valor mínim, el de manteniment. En altern això passa sol a cada pas per zero.

El **triac** fa el mateix en els dos sentits i és el cor de molts reguladors de llum. El **diac** s'hi posa al davant per donar-li un impuls net. L'**optoacoblador** tanca un LED i un fototransistor dins la mateixa càpsula: el senyal passa en forma de llum, i les dues bandes queden **aïllades elèctricament**. És la frontera segura entre un Arduino i la xarxa.

## 4.4 El circuit integrat

Un xip conté l'equip sencer sobre una placa de silici. Els de l'aula són pocs i es recorden: el **555** (temporitzador), el **7805** (regulador de 5 V), el **LM358** (amplificador operacional), la família **74HC** (portes lògiques, tema 62) i el microcontrolador (tema 70).

La fabricació és, en essència, fotografia. Sobre una oblia de silici molt pur s'hi projecta el dibuix de cada capa, es grava, es dopa o es metal·litza, i es repeteix desenes de vegades. La més gran de les sales blanques de recerca d'Espanya és a prop de casa: la de l'Institut de Microelectrònica de Barcelona, del CSIC, a Cerdanyola del Vallès, amb **1.500 m²** (IMB-CNM, 2026). És una sortida possible amb batxillerat.

## 4.5 Reconèixer-los a la mà ★

![](img/album.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Tres preguntes davant d'un component desconegut.** Quantes **potes** té? Té alguna **marca de polaritat**: franja, anell, osca, pota llarga, costat pla? Què hi ha **escrit**? Amb la referència es busca el **full de dades** (*datasheet*) i s'hi miren quatre coses: tensió màxima, corrent màxim, potència i quina pota és quina.
:::

# ![](img/ic_soldador_D.png){height=0.55cm} 5 · Els que uneixen: procediments de connexió ★

::: {custom-style="Clau"}
**★ En una línia:** primer es prova en una connexió **temporal** (protoboard) i després es fa **permanent** (soldadura sobre placa perforada o circuit imprès). Una bona connexió té poca resistència elèctrica, aguanta mecànicament i es pot revisar.
:::

## 5.1 De l'esquema a la realitat

Un **esquema** diu què està connectat amb què, i prou. No diu on va cada peça ni quina mida té. Es dibuixa amb símbols normalitzats (IEC 60617), amb l'alimentació a dalt, la massa a baix i el senyal d'esquerra a dreta. Dos cables que s'uneixen porten un **punt**; si s'encreuen sense punt, no es toquen.

El primer error de l'alumnat és voler que el muntatge «s'assembli» al dibuix. Ajuda parlar de **nusos**: tots els punts units per un cable són el mateix lloc elèctric. Si el circuit té cinc nusos, el muntatge també n'ha de tenir cinc, amb la forma que sigui. És topologia, i com a professor de matemàtiques ho puc explotar.

## 5.2 La protoboard: provar sense compromís ★

![](img/protoboard.png){width=16.5cm}

La **placa de proves** té forats amb pinces metàl·liques a sota. Els carrils llargs porten l'alimentació. Els grups de cinc forats formen un nus. La ranura central permet clavar un xip sense que les potes d'un costat toquin les de l'altre. Tot es pot treure i reutilitzar.

Els límits: contactes que s'afluixen, corrents de menys d'1 A aproximadament i capacitats paràsites entre columnes, que la fan inadequada per a alta freqüència. I un detall traïdor: en moltes plaques llargues els carrils d'alimentació estan **tallats per la meitat**. Es comprova amb el tester en deu segons.

## 5.3 La soldadura tova ★

És unir dos metalls amb un tercer que fon a una temperatura més baixa. L'aliatge no funciona com una cola: reacciona amb el coure i forma una capa molt fina de compost intermetàl·lic, i per això condueix. Es parla de soldadura **tova** per sota de 450 °C i **forta** o **dura** per sobre.

![](img/soldar.png){width=16.5cm}

Els aliatges clàssics d'estany i plom fonien a **183 °C** (63 % d'estany i 37 % de plom). Els actuals, sense plom, són d'estany amb una mica de coure o plata i fonen entre **217 i 227 °C**. La punta del soldador es posa a uns 350 °C perquè la calor ha de passar de pressa: escalfar poc i molta estona fa més mal al component que escalfar bé dos segons.

A dins del fil hi ha el **flux**, una resina que neteja l'òxid. És el que fa el fum. Quan s'ha evaporat, l'estany ja no mulla, i per això no serveix de res fondre'l a la punta i portar-lo després a la junta.

**L'ordre de muntatge** és de més baix a més alt: ponts, resistències i díodes; sòcols; condensadors ceràmics i transistors; electrolítics i connectors al final. Així la placa es pot girar sobre la taula sense que caiguin les peces. Per **dessoldar**, bomba de buit o malla de coure.

::: {custom-style="Alerta"}
**⚠ Plom: el que diuen les normes.** El fil amb un **0,3 % o més de plom** no es pot vendre al públic general (REACH, annex XVII, entrada 30), i els aparells nous estan limitats al 0,1 % per la directiva RoHS, amb excepcions que es van tancant. En el treball, el límit a l'aire ha baixat a **0,03 mg/m³** (RD 846/2026, en vigor des del 24 d'octubre). Conclusió per a l'aula: **sempre sense plom**. I compte amb la confusió habitual: el fum que es veu surt sobretot del **flux**, irrita i pot causar asma. L'aliatge sense plom **no** estalvia l'extracció.
:::

## 5.4 El circuit imprès ★

Una placa aïllant, normalment **FR-4** (fibra de vidre i resina epoxi), amb pistes de coure d'unes 35 µm de gruix. L'austríac Paul Eisler en va desenvolupar la idea als anys trenta i quaranta. Abans, cada connexió era un cable soldat a mà.

Avui es dissenya amb un programa com **KiCad**, que és lliure. Es dibuixa l'esquema, s'assigna una forma física a cada component, es tracen les pistes i el programa comprova que no hi hagi curtcircuits ni distàncies massa petites. En surten uns fitxers (*Gerber*) que qualsevol fabricant entén. El procés industrial és una seqüència de capes:

1. **Imatge:** es protegeix amb una resina fotosensible el coure que ha de quedar.
2. **Atac químic:** es dissol el coure sobrant.
3. **Foradat i metal·litzat** dels forats, que uneixen les cares.
4. **Màscara** verda, que impedeix ponts d'estany, i **serigrafia** amb els noms.

A l'institut hi ha tres camins raonables: la **placa perforada**, on el circuit es fa amb ponts; una **fresadora CNC** que aïlla les pistes rascant coure (amb aspiració, perquè la pols de fibra de vidre és irritant); o **encarregar-la**. L'atac casolà amb salfumant i aigua oxigenada que recomanen els temaris antics **no és per a una aula**: desprèn vapors corrosius i deixa un residu amb coure que no pot anar a l'aigüera.

**Forat passant o superficial?** Els components de **forat passant** (THT) tenen potes que travessen la placa: són robustos i fàcils de soldar. Els de **muntatge superficial** (SMD) es posen a sobre: una resistència 0805 fa 2 × 1,25 mm. La indústria els col·loca amb màquines sobre pasta d'estany i els solda tots alhora en un forn. Són el motiu pel qual costa tant reparar un mòbil a casa.

## 5.5 Altres unions

No tot se solda. Els **bornes de cargol** i els **connectors** permeten desmuntar. El **crimpat** deforma un terminal metàl·lic al voltant del cable, i ben fet amb l'eina adequada aguanta millor les vibracions que l'estany; per això és la unió habitual en cotxes i avions. L'**enrotllat** (*wire wrap*) va ser el sistema de les centrals telefòniques. Dins dels xips, els contactes es fan amb **fils** d'or, coure o alumini més prims que un cabell. I una **tinta conductora** permet dibuixar un circuit sobre paper, ideal per a 1r d'ESO.

## 5.6 I si no funciona? ★

::: {custom-style="Memoria"}
**◆ Diagnosi en quatre passos: «A-P-C-T».** **Alimentació:** hi ha tensió als carrils? **Polaritat:** LED, electrolítics, díodes i xips ben girats? **Continuïtat:** amb el circuit **sense tensió**, el tester xiula on ha de xiular, i només allà? **Tensions:** amb el circuit engegat, es mesura nus a nus i es compara amb el que s'havia calculat. A l'aula, la majoria d'avaries cauen als tres primers passos.
:::

La funció de **díode** del multímetre és una gran aliada. En directa marca uns 0,6 V en un díode de silici i en inversa indica circuit obert. Amb la mateixa funció es comprova un transistor bipolar, perquè des de la base es veuen dos díodes. Si marca zero en els dos sentits, està curtcircuitat.

# ![](img/ic_xip_D.png){height=0.55cm} 6 · L'electrònica avui

::: {custom-style="Clau"}
**★ En una línia:** el mercat el porten els xips de memòria i de càlcul per a la IA, però cap no funciona sense els components humils del costat, i la normativa empeny cap a aparells sense plom i més fàcils de reparar.
:::

![](img/xifres_avui.png){width=16.5cm}

**Un mercat desbocat.** Les vendes mundials de semiconductors van ser de 795.600 milions de dòlars el 2025, i la previsió per al 2026 és d'**1,8 bilions**, un 127 % més (WSTS, desembre de 2026). Més de la meitat són memòries. És una **previsió**, i la mateixa organització havia dit un any abans que serien 0,975 bilions: convé citar-la amb prudència.

**Els petits hi continuen sent.** Els components **discrets**, els díodes i transistors d'un en un d'aquest tema, eren uns 33.200 milions en la previsió de primavera, el **2,2 %** del total d'aleshores (WSTS, juny de 2026). Pocs diners i una dependència enorme: entre 2020 i 2022, fàbriques senceres de cotxes es van aturar per falta de xips que valien pocs euros.

**Menys plom.** Fins ara la indústria tenia una excepció general per als aliatges d'alta temperatura, amb un 85 % o més de plom. L'Ordre PJC/904/2026 l'ha partida en usos concrets: la general caduca el **30 de juny de 2027** i les específiques, el 31 de desembre del mateix any.

**Reparar.** Una peça de cèntims pot enviar a la deixalleria un aparell de centenars d'euros. Aprendre a localitzar un condensador inflat i canviar-lo és tecnologia, economia i sostenibilitat alhora. D'aquí surt la situació d'aprenentatge.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple resolt: el llum de guàrdia ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Volem un LED blanc (3 V, 20 mA) que s'encengui sol a les fosques, alimentat a 5 V. La LDR val **100 kΩ** de nit i **3 kΩ** de dia al lloc on anirà. **a)** Calcula la resistència del LED. **b)** Dissenya el control amb un BC547 (β mínima de 200, $V_{BE}=0{,}7$ V). **c)** Comprova'l de dia. **d)** Repeteix-ho amb un MOSFET 2N7000 (llindar entre 0,8 i 3 V). *(Valors de la LDR d'exemple: a l'aula es mesuren.)*
:::

**a) El LED.** El transistor saturat es queda 0,2 V:

$$R_2=\frac{5-3-0{,}2}{0{,}020}=90\ \Omega\;;\;\;\text{triem } 100\ \Omega\;;\;\;I=\frac{1{,}8}{100}=18\ \text{mA}$$

Dissipa $0{,}018^2\cdot 100=0{,}03$ W: n'hi ha de sobres amb 1/4 W.

**b) La base.** El mínim és $18/200=0{,}09$ mA. Per saturar bé en donem deu vegades més, 0,9 mA. De nit la LDR gairebé no compta:

$$R_1=\frac{5-0{,}7}{0{,}9\ \text{mA}}=4{,}8\ \text{k}\Omega\;;\;\;\text{triem } 4{,}7\ \text{k}\Omega$$

**c) I de dia?** Per R1 continuen passant 4,3/4,7 = 0,91 mA. La LDR, amb 0,7 V i 3 kΩ, se n'endú 0,23. A la base n'hi arriben **0,68 mA**, set vegades més del mínim. El llum **no s'apaga**.

![](img/exemple.png){width=16.5cm}

**d) Amb un MOSFET.** La porta no demana corrent, i podem triar una R1 gran, de 22 kΩ. El divisor treballa net:

$$V_\text{nit}=5\cdot\frac{100}{22+100}=4{,}1\ \text{V}\;;\;\;V_\text{dia}=5\cdot\frac{3}{22+3}=0{,}6\ \text{V}$$

De nit supera els 3 V del pitjor cas. De dia no arriba als 0,8 V del millor. **Funciona amb qualsevol exemplar.**

::: {custom-style="Clau"}
**★ Conclusió:** l'esquema era el mateix i els càlculs del primer eren correctes. Fallava la **tria del component**. Es dissenya amb el **pitjor cas** del full de dades, i es comproven tots els estats, també el que no ens interessa. Una R1 més gran també milloraria el BC547, però aleshores saturaria amb molt menys marge.
:::

**Consum.** Són 18 mA a 5 V, 90 mW. Deu hores cada nit durant un any fan 0,33 kWh: menys del que gasta una estufa de 1.000 W en vint minuts.

**Variant per a l'ESO (3r).** Una llanterna amb tres piles (4,5 V) i un LED vermell de 2 V a 15 mA. Surt $R=2{,}5/0{,}015=167\ \Omega$, i s'agafa la de 180 Ω. El corrent real és de 13,9 mA. La pregunta bona: per què s'arrodoneix cap amunt i no cap avall?

**Variant de batxillerat: el llum que s'apaga sol.** Un polsador carrega un condensador de 470 µF a 5 V, que es descarrega per una resistència de 100 kΩ. Quant tarda la porta a baixar fins al llindar, si és de 2,1 V?

$$t=RC\,\ln\frac{V}{V_\text{th}}=47\cdot\ln\frac{5}{2{,}1}=41\ \text{s}$$

Amb els extrems del full de dades, 3 V i 0,8 V, el temps va de 24 a 86 s. És una lliçó sobre logaritmes i sobre toleràncies en un sol exercici.

# ![](img/ic_alumnes_D.png){height=0.55cm} 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Llum de guàrdia» → avaluació i DUA → seguretat. L'alumnat fabrica un llum automàtic per a una persona gran que coneix, i li entrega amb una fitxa de reparació.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, crit. 3.1: fabricar objectes aplicant fonaments d'estructures, mecanismes, **electricitat i electrònica**, amb seguretat | Muntatge d'esquemes i **circuits elèctrics o electrònics, físics o simulats**: interpretació, càlcul, disseny i aplicació en projectes |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar. **CE5**, crit. 5.2: simuladors. **CE6**, crit. 6.1 i 6.3: ús responsable i servei a la comunitat | *Operadors tecnològics*: identificació dels **components electrònics analògics bàsics i la seva simbologia**, anàlisi i muntatge, físic i simulat, de circuits elementals |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.3: experimentar, mesurar i resoldre problemes de circuits electrònics en corrent continu | *Sistemes elèctrics i electrònics*: interpretació i representació d'esquemes de circuits electrònics analògics |

La resposta curta per al tribunal: és un saber **explícit** de Tecnologia de 4t. Abans s'hi arriba amb circuits senzills de LED i sensors, i després es formalitza a batxillerat. **Progressió:** a 1r i 2n, circuit de paper i LED amb resistència; a 3r, LDR amb una placa programable; a 4t, transistor i soldadura; a batxillerat, recta de càrrega, pitjor cas i constant de temps. **Interdisciplinarietat:** Matemàtiques (proporcions, exponencial, logaritme), Física i Química (enllaç, semiconductors) i Valors Cívics (cura de les persones).

## 8.2 Mini situació d'aprenentatge: «Llum de guàrdia» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** moltes persones grans s'aixequen de nit a les fosques. Cada equip entrevista un avi, una àvia o un veí, tria amb ell un punt fosc de casa seva i li construeix un llum que s'encén sol. El llum s'entrega **amb l'esquema i una fitxa de reparació** que un altre equip ha de saber seguir.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Escoltar (1 s) | Entrevista curta: on fa falta, quanta llum, què molesta. Fotografien el lloc i pacten les condicions | CE1 · 1.1 |
| 2 Reconèixer (2 s) | Àlbum de components amb peces reals i tester. Mesuren la LDR de dia i de nit **al lloc real** | *Operadors tecnològics* |
| 3 Provar (2 s) | Simulen i munten a la protoboard, primer amb BC547. Descobreixen que de dia no s'apaga i proven el MOSFET | CE5 · 5.2 · CE2 · 2.3 |
| 4 Soldar (2 s) | Placa de pràctica de cinc juntes, placa definitiva i caixa amb cargols, no enganxada | CE2 · 2.2 · CE6 · 6.1 |
| 5 Entregar (1 s) | Una setmana de prova, ajustos i entrega. La persona usuària hi diu la seva | CE6 · 6.3 |

**El moment clau** és la sessió 5. L'equip ho ha calculat tot bé, s'encén de nit, tothom ho celebra, i algú apuja la persiana. El llum no s'apaga. No els ho aviso abans. Aquell quart d'hora de mesurar nus a nus ensenya més sobre transistors que qualsevol esquema a la pissarra.

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: identificació i **funció** dels components, càlcul justificat amb el full de dades, qualitat de la connexió (coavaluada amb les fotos de juntes de referència) i utilitat per a la persona. La fitxa de reparació la prova un altre equip amb una avaria que jo provoco: una pota dessoldada o un LED girat. Un llum que no va, amb la diagnosi ben feta, pot treure la nota màxima.

**DUA.** Els components es toquen, es veuen ampliats i es descriuen en veu alta. Els símbols, en targetes grans amb el nom en les llengües de l'aula. Tres vies de connexió, amb el mateix objectiu: soldar, bornes de cargol o connectors de palanca. Rols rotatius de muntatge, mesura, documentació i relació amb la persona usuària. **Ampliació:** el temporitzador de l'apartat 7 o el disseny de la placa amb KiCad. **Perspectiva de gènere:** Lynn Conway a la línia del temps, i el soldador passa per totes les mans, amb torns fixats, perquè no se'l quedi sempre el mateix.

**Context local.** Es pot vincular al servei comunitari i a una residència o casal de gent gran de Caldes de Montbui, amb l'acord previ de la direcció i de l'entitat.

**Sense soldadors?** El mateix circuit funciona amb regleta de connexions, i el de paper amb cinta de coure i una pila de botó serveix a 1r. En aquest cas, atenció: les **piles de botó** són molt perilloses si algú se les empassa, i s'han de comptar en repartir-les i en recollir-les.

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Elèctrica:** només **molt baixa tensió**: piles, o un carregador USB comercial amb marcatge CE. **Mai** un muntatge propi connectat a 230 V, ni oberts carregadors o fonts, que guarden càrrega als condensadors. **Tèrmica:** soldador sempre al suport, cables recollits, i el que ha tocat estany crema encara que no ho sembli. **Química:** aliatge sense plom, extracció al punt de treball, no menjar al taller i mans rentades. **Mecànica:** ulleres, també en tallar potes, que surten disparades. **Per a l'usuari:** caixa tancada, sense peces accessibles, i cap bateria de liti solta. Més detall, als temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 9 · Conclusió ★

::: {custom-style="Clau"}
Un circuit electrònic és un equip de components que **frenen, guarden, trien i manen**, units per fer amb un senyal alguna cosa útil. Les resistències, els condensadors i les bobines obeeixen equacions senzilles. El díode i el transistor neixen d'una mateixa idea, la unió de dos silicis amb impureses diferents, i han acabat cabent per milers de milions en un xip. Cap no serveix de res sense una bona connexió: temporal per provar, permanent per durar, i sempre revisable. A l'aula, el que ha de quedar no és una llista de peces. És saber **entendre, triar, unir i reparar**.
:::

Connecta amb els temes 54 i 55 (lleis i càlcul de circuits), 58 a 60 (circuits analògics i de commutació), 62 a 64 (digital), 66 (sensors), 70 (control programat), 17 a 19 (seguretat) i 4 (residus).

# ![](img/ic_llibre_D.png){height=0.55cm} 10 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** WSTS, resultats del 2025 (6 de març de 2026), previsió de primavera (juny de 2026) i de tardor (1 de desembre de 2026) · RD 846/2026, de 21 d'octubre (BOE del 23 d'octubre), límits del plom en el treball · Ordre PJC/904/2026, de 26 d'agost (BOE del 29 d'agost), exempcions RoHS · Directiva 2011/65/UE (RoHS) i RD 219/2013 · Reglament (CE) 1907/2006 (REACH), annex XVII, entrada 30 · IMB-CNM (CSIC), dades de la Sala Blanca · ITU i UNITAR, *Global E-waste Monitor 2024*.

**Fulls de dades:** BC547 (onsemi), 2N7000 (onsemi), 1N4007 i 1N4148 (Vishay).

**Normes tècniques:** IEC 60617 (símbols) · IEC 60062 (codis de marcatge) · IEC 60063 (sèries de valors).

**Llibres de consulta:** Malvino i Bates, *Principios de electrónica* · Boylestad i Nashelsky, *Electrónica: teoría de circuitos* · Horowitz i Hill, *The Art of Electronics* · Mead i Conway, *Introduction to VLSI Systems* (1980).

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria.

**Material base:** Oposinet T1/Tema 57, contrastat amb T3/Temes 57A i 57B. Del tema 54 s'aprofiten la constant de temps i el díode de lliure circulació; del 55, el divisor de tensió.

# ![](img/ic_alerta_D.png){height=0.55cm} 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «Llei d'Ohm: V = R / I» (T1) | $V=R\,I$ |
| En paral·lel, «R = 1/(r1+r2+r3)» (T1) | L'invers de la **suma dels inversos** (tema 55) |
| 1 C = 6,23·10¹⁸ electrons (T1, T3) | 6,24·10¹⁸ |
| Fleming va usar la vàlvula díode el 1897 (T1, T3) | La va patentar el **1904** |
| Shockley inventa el transistor el 1951 (T3) | Bardeen i Brattain, desembre de **1947**; el 1951 s'anuncia el d'unió |
| El LED té «dues unions» (T1, T3) | En té **una** |
| El LED es basa en la fotoluminescència (T3) | És **electroluminescència** |
| El LED vermell és el més difós; blaus i verds, cars (T1, T3) | Des dels noranta hi ha blaus eficients; domina el **blanc** |
| Els dos tipus de transistor són PNP i PNP (T3) | **NPN** i PNP |
| En saturació, la tensió de l'emissor passa al col·lector (T1) | $V_{CE}$ cau a uns **0,2 V** i el corrent el fixa la càrrega |
| El tiristor es manté perquè queda tensió a la porta (T1, T3) | Es manté pel **corrent principal**, per realimentació interna |
| Tot transformador té nucli de ferrita (T1, T3) | A 50 Hz, **acer al silici**; ferrita a alta freqüència |
| Estany amb 37 % de plom com a norma (T1, T3) | **Sense plom**; fon a 217-227 °C |
| Atacador ràpid a l'aula i plaques de baquelita (T1) | Placa perforada, CNC o encàrrec; material **FR-4** |
| Cap referència a MOSFET (T1), SMD ni KiCad | Apartats 4.2 i 5.4 |

## 11.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **58 Circuits analògics** | Corba del díode i recta de càrrega (3.2) · Zener (3.3) · muntatges del BJT (4.1) |
| **60 Commutació amb transistors** | Zones i saturació (4.1) · exemple BC547 i 2N7000 (7) |
| **59 Commutació amb relès** | Relé i díode de protecció (2.3) |
| **63 Tecnologies de portes** | MOSFET i BJT (4.1 i 4.2) |
| **66 i 69 Sensors i actuadors** | LDR, NTC, PTC (2.1) · triac i optoacoblador (4.3) |
| **17 a 19 Seguretat** | Plom, flux i soldadura (5.3 i 8.3) |
| **Part pràctica** | Àlbum per identificar components (4.5) · símbols · càlcul de R per a LED (7) |
