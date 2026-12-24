# Tema 53 · Dossier de consulta

*Instal·lacions elèctriques en habitatges: elements components i el seu funcionament. Circuits característics · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «segueix el corrent».** **C**arrer (enllaç: CGP, LGA, comptador, DI) → **Q**uadre (IGA, diferencial, PIA) → **P**aret (conductors, tubs, caixes, mecanismes) → **E**ndoll (circuits C1-C13) → **T**erra (si hi ha un defecte). «**C**ada **Q**uadre **P**rotegeix **E**l **T**eu pis.» Després, l'exemple i l'aula.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_casa_D.png){height=0.55cm} 1 · Introducció i marc normatiu ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** la instal·lació d'un habitatge porta l'energia de la xarxa de distribució fins a cada receptor amb **dues condicions**: que sigui **segura** per a les persones i els béns, i que sigui **normalitzada**, de manera que qualsevol instal·lador o inspector l'entengui. El REBT (RD 842/2002) i les seves ITC en fixen les regles. La seguretat descansa en **tres protectors**: el **PIA** protegeix el cable, el **diferencial** protegeix la persona i la **posada a terra** fa que el defecte es pugui detectar.
:::

Fa poc més d'un segle que l'electricitat va arribar als habitatges, i en aquest temps han canviat els materials, la potència que es demana, el nombre d'aparells i, sobretot, la normativa. El primer Reglament Electrotècnic per a Baixa Tensió modern és del 1973 (Decret 2413/1973, amb les instruccions «MI BT»); el vigent és el **Reglament Electrotècnic per a Baixa Tensió**, aprovat pel **RD 842/2002**, amb les **Instruccions Tècniques Complementàries ITC-BT-01 a 51**. El 2014 s'hi va afegir la **ITC-BT-52** per a la recàrrega del vehicle elèctric (RD 1053/2014). El REBT considera de **baixa tensió** les instal·lacions de fins a **1.000 V en altern** i **1.500 V en continu**.

Per a aquest tema, les ITC clau són poques i convé saber-ne el número: la **ITC-BT-10** (previsió de càrregues), les **ITC-BT-11 a 17** (de l'escomesa al quadre de l'habitatge), la **ITC-BT-18** i la **26** (posada a terra), les **ITC-BT-19 a 24** (instal·lacions interiors i proteccions) i les **ITC-BT-25 a 27** (específiques d'habitatges: circuits, prescripcions generals i banys). L'habitatge rep el subministrament **monofàsic a 230 V i 50 Hz** (fase i neutre), excepte si la potència és alta i es contracta en trifàsic a 400 V.

![](img/mapa_tema.png){width=16.5cm}

El REBT classifica els edificis en quatre tipus segons l'ús (habitatges; comercials o d'oficines; destinats a una indústria; destinats a una concentració d'indústries). Aquí ens interessa el primer. El tema es pot estudiar en dues parts, que són les del títol: els **elements** de la instal·lació, en l'ordre en què els travessa el corrent, i els **circuits característics**, que són el que l'usuari veu: punts de llum i preses de corrent.

# ![](img/ic_torre_D.png){height=0.55cm} 2 · La instal·lació d'enllaç ★

::: {custom-style="Clau"}
**★ En una línia:** és la part que uneix la xarxa de distribució amb la instal·lació de cada usuari: **escomesa → caixa general de protecció (CGP) → línia general d'alimentació (LGA) → comptadors → derivació individual (DI) → quadre de l'habitatge (CGMP)**. La **CGP** marca el **límit de propietat** entre la distribuïdora i l'edifici.
:::

![](img/enllac.png){width=16.5cm}

## 2.1 Escomesa i caixa general de protecció

L'**escomesa** (ITC-BT-11) és la part de la xarxa de distribució que arriba fins a la CGP. És **propietat de la distribuïdora** i, en general, n'hi ha una per edifici; pot ser aèria, subterrània o mixta, amb conductors aïllats de 0,6/1 kV, normalment d'alumini. La **caixa general de protecció** (ITC-BT-13) allotja els **fusibles** que protegeixen la línia general d'alimentació. Es col·loca a la façana o en un nínxol accessible des de la via pública, i és el punt on comença la propietat de l'edifici. En habitatges unifamiliars, la CGP i el comptador es poden agrupar en una sola caixa (CPM, caixa de protecció i mesura), i aleshores no hi ha LGA.

## 2.2 Línia general d'alimentació

La **LGA** (ITC-BT-14) uneix la CGP amb la centralització de comptadors. El REBT del 1973 l'anomenava «**línia repartidora**» i, si pujava per l'edifici, «columna muntant». És **trifàsica** (tres fases i neutre), amb conductors de coure o alumini aïllats a **0,6/1 kV**, **no propagadors de l'incendi i amb baixa emissió de fums i opacitat reduïda**, i amb una secció mínima de 10 mm² en coure. Com que la xarxa és trifàsica i cada habitatge és monofàsic, els habitatges es reparteixen entre les tres fases perquè la càrrega quedi **equilibrada**. La caiguda de tensió màxima a la LGA és del **0,5 %** si els comptadors estan totalment centralitzats i de l'1 % si ho estan per plantes.

## 2.3 Comptadors

Els **comptadors** (ITC-BT-16) mesuren l'energia activa consumida, en kWh. En edificis d'habitatges van **centralitzats** en un local o en un armari, amb un fusible de seguretat per a cada derivació. Avui són **digitals i telegestionats**: la distribuïdora els llegeix a distància i registren el consum hora a hora. El pla de substitució es va tancar el 2018, i a finals del 2019 més del **99 %** dels comptadors de fins a 15 kW ja estaven integrats en la telegestió (CNMC, 2020). Això ha canviat un element clàssic del tema: l'**interruptor de control de potència (ICP)**, que limitava la potència contractada, avui és una **funció del comptador**, que talla quan es supera la potència contractada i es rearma a distància.

## 2.4 Derivació individual

La **derivació individual** (ITC-BT-15) va del comptador fins al quadre de l'habitatge. Porta **fase, neutre i conductor de protecció**, i també un fil de comandament per a la tarifa. Els conductors són de coure, de **6 mm²** com a mínim, aïllats a 450/750 V si van en tub, i també han de ser no propagadors de l'incendi. Va per canaladures de l'edifici (normalment per l'escala) i amb la caiguda de tensió limitada a l'**1 %** si els comptadors estan centralitzats.

::: {custom-style="Memoria"}
**◆ Les caigudes de tensió, «0,5 - 1 - 3».** LGA 0,5 %, DI 1 % i interior 3 % (comptadors centralitzats). En total, menys d'un 5 %: un aparell que rep 230 V a la xarxa no ha de rebre menys de ≈ 219 V a l'endoll més llunyà.
:::

# ![](img/ic_escut_D.png){height=0.55cm} 3 · El quadre general de comandament i protecció ★

::: {custom-style="Clau"}
**★ En una línia:** el **CGMP** (ITC-BT-17) és a l'**entrada de l'habitatge**, entre 1,4 i 2 m d'alçada, i conté com a mínim: l'**interruptor general automàtic (IGA)**, un **interruptor diferencial (ID) de 30 mA** i un **petit interruptor automàtic (PIA) per a cada circuit**, més el protector de **sobretensions** quan calgui (ITC-BT-23). El PIA protegeix contra **sobrecàrregues i curtcircuits**; el diferencial, contra els **contactes indirectes**.
:::

![](img/quadre.png){width=16.5cm}

## 3.1 Composició i ordre dels aparells

En l'ordre en què el corrent els travessa: primer hi havia la caixa de l'**ICP**, precintable i en un compartiment independent, que avui ja no s'instal·la perquè en fa la funció el comptador. Després hi ha l'**IGA**, que és de tall **omnipolar** (talla fase i neutre a la vegada), es pot accionar a mà i té protecció magnetotèrmica. El seu calibre defineix la **capacitat màxima** de la instal·lació: **25 A** en electrificació bàsica i **40 A** en elevada, com a mínim, amb un **poder de tall ≥ 4.500 A**. Segueix el **diferencial general**, de 30 mA i amb un calibre igual o superior al de l'IGA. Després hi ha els **PIA**, un per circuit. Al quadre hi ha també el **born de terra**, on arriben tots els conductors de protecció.

Quan hi ha més de cinc circuits (electrificació elevada), cal **un diferencial per cada cinc circuits**, perquè una fuga en un circuit no deixi tota la casa a les fosques. El **protector contra sobretensions (SPD)** és obligatori quan la instal·lació pot rebre sobretensions transitòries d'origen atmosfèric (ITC-BT-23); en habitatges nous és habitual i en zones amb línies aèries, imprescindible.

## 3.2 El magnetotèrmic (IGA i PIA)

![](img/corba_pia.png){width=16.5cm}

Un magnetotèrmic té **dos dispositius de desconnexió** que actuen sobre el mateix mecanisme d'enclavament i un contacte mòbil amb una molla. El **dispositiu tèrmic** és una **làmina bimetàl·lica** per on passa el corrent (o que l'escalfa). Si el corrent supera el nominal durant un temps, la làmina s'escalfa, es corba perquè els dos metalls es dilaten de manera diferent i allibera el mecanisme. Com més sobrecàrrega, més ràpid: és una corba de **temps invers**, i protegeix contra les **sobrecàrregues** (massa aparells en un circuit). El **dispositiu magnètic** és una **bobina** amb un nucli mòbil. Quan el corrent és molt gran, la força magnètica atreu el nucli i dispara en mil·lisegons: protegeix contra els **curtcircuits**. El tall es completa en una **cambra d'extinció** que allarga i refreda l'arc elèctric.

La norma UNE-EN 60898-1 fixa dos punts de la zona tèrmica (amb 1,13 vegades el corrent nominal no ha de saltar en una hora, i amb 1,45 vegades ha de saltar en menys d'una hora) i tres **corbes** per a la zona magnètica: la **B** (salta entre 3 i 5 vegades $I_n$, per a cables llargs i electrònica), la **C** (entre 5 i 10 vegades, la **d'ús general en habitatges**) i la **D** (entre 10 i 20 vegades, per a motors i transformadors amb grans corrents d'arrencada).

El principi que lliga el PIA amb el cable és la **coordinació**: $I_b\le I_n\le I_z$. El corrent de disseny del circuit ($I_b$) ha de ser més petit que el calibre del PIA ($I_n$), i aquest, més petit que el corrent admissible del cable ($I_z$). Per això **el PIA protegeix el cable, no l'aparell**: si es posa un PIA de 25 A en un circuit d'1,5 mm², el cable es pot escalfar i cremar abans que el PIA salti.

## 3.3 L'interruptor diferencial

![](img/diferencial.png){width=16.5cm}

El **diferencial** fa passar la fase i el neutre per un **nucli toroïdal** amb una bobina detectora. En funcionament normal, el corrent que va per la fase torna pel neutre: $I_1=I_2$, els dos camps magnètics s'anul·len i el flux net és zero. Si hi ha una **fuga a terra** (un aparell amb un defecte d'aïllament i una persona que toca la carcassa, o la mateixa connexió de protecció), una part del corrent no torna pel neutre: $I_1-I_2=I_d$. Aleshores el flux ja no s'anul·la, la bobina detectora genera un corrent i un **relé** obre els contactes. La **sensibilitat** $I_{\Delta n}$ és el corrent de fuga que el fa saltar: **30 mA** (alta sensibilitat) als habitatges, i ho ha de fer en **menys de 0,3 s**. Té un **botó de prova** que simula una fuga i que s'hauria de prémer periòdicament.

El diferencial **no protegeix contra sobrecàrregues ni curtcircuits** entre fase i neutre (el corrent d'anada i el de tornada són iguals), i tampoc protegeix una persona que toqui la fase i el neutre alhora sense estar en contacte amb terra. Protegeix contra els **contactes indirectes** (tocar una massa que ha quedat en tensió per un defecte) i és una **protecció complementària** contra els **contactes directes** (tocar una part activa).

::: {custom-style="Alerta"}
**⚠ No diguis** que el diferencial «es recomana» de 30 mA: als habitatges és **obligatori** (ITC-BT-25). Tampoc no diguis que el diferencial «protegeix la instal·lació»: protegeix **les persones**. I compte amb el tipus: el diferencial clàssic **tipus AC** només detecta fuites sinusoidals; amb electrònica de potència (plaques d'inducció, rentadores amb variador, carregadors de VE) cal el **tipus A**, i la revisió del REBT en tràmit el vol fer obligatori (vegeu l'apartat 8).
:::

## 3.4 Selectivitat, poder de tall i salts «sense motiu»

![](img/tipus_diferencial.png){width=16.5cm}

Un quadre ben fet no només protegeix: també **talla el mínim possible**. És la idea de **selectivitat**. Si hi ha un curtcircuit a la presa del menjador, ha de saltar el PIA del C2 i no l'IGA; si hi ha una fuga a la rentadora, ha de saltar el diferencial del seu grup i no el de tota la casa. Entre magnetotèrmics s'aconsegueix escalonant calibres i corbes (IGA de 40 A corba C, PIA de 10-25 A). Entre diferencials, quan n'hi ha dos en sèrie, el d'aigües amunt ha de ser **selectiu (tipus S)**, amb un petit retard intencionat, perquè el de 30 mA del circuit tingui temps de disparar primer.

El **poder de tall** és el corrent de curtcircuit més gran que un aparell pot interrompre sense destruir-se. Prop del transformador el corrent de curtcircuit pot ser de milers d'ampers; per això la ITC-BT-17 demana a l'IGA un poder de tall de com a mínim **4.500 A**, i als quadres d'habitatge és habitual trobar PIA de 4.500 o 6.000 A (el valor apareix imprès dins d'un rectangle a la carcassa).

Una queixa típica de les famílies és que «el diferencial salta sol». Gairebé mai és màgia: cada aparell electrònic (ordinador, televisor, carregador, inducció) té filtres antiparasitaris que deriven a terra **fuites permanents** d'una fracció de mil·liampere. La norma permet que un diferencial de 30 mA salti a partir de la meitat de la seva sensibilitat, és a dir, entre **15 i 30 mA**. Si en un mateix diferencial s'hi pengen massa circuits, les fuites se sumen i qualsevol pic (una tempesta, l'arrencada d'un compressor) el fa disparar. Les solucions són repartir circuits entre més diferencials, fer servir diferencials **superimmunitzats (SI)**, menys sensibles a les pertorbacions d'alta freqüència, i triar el **tipus** adequat al receptor (figura).

::: {custom-style="Memoria"}
**◆ «AC < A < F < B».** Cada lletra detecta tot el que detecta l'anterior i una mica més: sinusoidal (AC), continu polsant (A), freqüències mixtes (F) i continu llis (B). Com més electrònica hi ha darrere el diferencial, més a la dreta de la cadena cal anar.
:::

# ![](img/ic_endoll_D.png){height=0.55cm} 4 · La instal·lació interior: elements i funcionament ★

::: {custom-style="Clau"}
**★ En una línia:** de cada PIA surt un circuit format per **conductors** de coure (marró, negre o gris per a la fase; blau per al neutre; verd-groc per a la protecció), que van dins de **tubs** encastats, s'uneixen dins de **caixes** amb borns i acaben en **mecanismes** (interruptors, commutadors) i **preses de corrent**, totes amb terra. Al **bany**, els volums 0 a 3 limiten què s'hi pot posar.
:::

## 4.1 Conductors

![](img/conductors.png){width=16.5cm}

Els conductors de l'interior de l'habitatge són de **coure**, aïllats, normalment del tipus **H07V-K** (flexible, 450/750 V) o H07V-U/R (rígid), dins de tubs. La identificació per colors és obligatòria: **marró, negre o gris** per a les fases; **blau clar** per al neutre; i **verd-groc** per al conductor de protecció. La secció es tria per dos criteris que s'han de complir tots dos: el **corrent admissible** del cable segons com està instal·lat (ITC-BT-19 i UNE-HD 60364-5-52) i la **caiguda de tensió**, que a l'interior d'un habitatge ha de ser inferior al **3 %** de la nominal. Les seccions mínimes les fixa la ITC-BT-25 per a cada circuit: **1,5 mm²** per a la il·luminació, **2,5 mm²** per a les preses d'ús general, **4 mm²** per a la rentadora i el termo, i **6 mm²** per a la cuina i el forn.

## 4.2 Tubs, caixes i unions

Els conductors van dins de **tubs protectors** (ITC-BT-21), que els protegeixen dels cops, la humitat i el foc, i permeten substituir-los sense obres. En habitatges s'utilitzen sobretot tubs **flexibles corrugats de PVC encastats**, no propagadors de la flama, de 16, 20 o 25 mm de diàmetre segons el circuit. En muntatge superficial es fan servir tubs rígids o canals. Els circuits no poden compartir tub si no tenen el mateix aïllament, i els tubs elèctrics es mantenen separats de les canonades d'aigua, gas i calefacció.

Les **caixes de registre i derivació** permeten passar els conductors i fer-hi les unions. Totes les **connexions es fan dins de caixes**, amb **borns** o regletes adequats, mai per simple retorciment o amb cinta aïllant. Les caixes de mecanismes, encastades, allotgen interruptors i preses.

## 4.3 Mecanismes i preses de corrent

Els **mecanismes** són els elements de comandament: l'**interruptor** (un punt de llum des d'un lloc), el **commutador** (des de dos llocs), el **creuament** (a partir de tres llocs, intercalat entre dos commutadors) i el **polsador**, que actua sobre un telerruptor o un automàtic d'escala. L'interruptor sempre ha de tallar la **fase**, no el neutre, perquè el portalàmpades quedi sense tensió quan s'apaga el llum.

Totes les **preses de corrent** d'un habitatge són de **2P+T** (dos pols i terra). La base d'ús general és de **16 A** (tipus «schuko», amb contacte de terra lateral), i la de la cuina i el forn, de **25 A**. Cada presa té el seu límit de punts per circuit (apartat 5).

::: {custom-style="Alerta"}
**⚠ No diguis** que hi ha «endolls d'enllumenat sense terra» per a aparells petits: aquesta idea és de les instal·lacions antigues. Avui **totes** les bases porten contacte de terra, encara que l'aparell que s'hi connecti sigui de classe II (doble aïllament) i no el faci servir.
:::

## 4.4 Banys i dutxes (ITC-BT-27)

![](img/bany.png){width=16.5cm}

Al bany coincideixen l'aigua, el cos mullat (resistència molt baixa) i les canonades metàl·liques. Per això la ITC-BT-27 defineix quatre **volums**. El **volum 0** és l'interior de la banyera o del plat de dutxa: només s'hi admeten aparells de molt baixa tensió de seguretat (MBTS) de 12 V i grau **IPX7**. El **volum 1** va per damunt de la banyera fins a 2,25 m d'alçada: IPX4 i, com a màxim, MBTS de 12 V o un escalfador d'aigua fix. El **volum 2** s'estén 0,6 m més enllà del volum 1: lluminàries de classe II i cap presa de corrent convencional. El **volum 3** arriba 2,4 m més enllà: s'hi admeten preses, protegides amb el diferencial de 30 mA. Totes les parts metàl·liques accessibles del bany (canonades, banyera metàl·lica) s'uneixen amb una **connexió equipotencial suplementària** al conductor de protecció.

# ![](img/ic_bombeta_D.png){height=0.55cm} 5 · Circuits característics ★

::: {custom-style="Clau"}
**★ En una línia:** el **grau d'electrificació** fixa la potència mínima i els circuits. **Bàsica**: ≥ **5.750 W** (IGA 25 A) i **5 circuits** (C1 il·luminació, C2 preses, C3 cuina i forn, C4 rentadora-rentaplats-termo, C5 bany i auxiliars de cuina). **Elevada**: ≥ **9.200 W** (IGA 40 A), si hi ha més de 160 m², calefacció o aire condicionat elèctrics, automatització o assecadora, i s'hi afegeixen els circuits **C6 a C12**. El **C13** és per a la recàrrega del cotxe elèctric.
:::

## 5.1 Graus d'electrificació i previsió de potència

La ITC-BT-25 defineix dos graus. L'**electrificació bàsica** cobreix les necessitats normals d'un habitatge sense obres posteriors, i la potència prevista no pot ser inferior a **5.750 W a 230 V**, que correspon a un IGA de **25 A**. L'**electrificació elevada** s'aplica quan l'habitatge té més aparells dels previstos a la bàsica, calefacció elèctrica, aire condicionat, sistemes d'automatització o una superfície útil de més de **160 m²**; la potència mínima és de **9.200 W** (IGA de **40 A**). Els escalons de potència són els dels calibres normalitzats de l'IGA: 5.750 i 7.360 W (bàsica); 9.200, 11.500 i 14.490 W (elevada). La **potència prevista** no s'ha de confondre amb la **contractada**: la prevista és la capacitat de la instal·lació; la contractada és la que l'usuari tria i paga.

Per a un **edifici**, la ITC-BT-10 suma la càrrega dels habitatges (amb un **coeficient de simultaneïtat**, perquè no tots consumeixen al màxim alhora), la dels serveis generals (ascensor, enllumenat de l'escala, bombes) i la dels locals comercials, a raó de **100 W/m²** amb un mínim de 3.450 W per local.

## 5.2 Els circuits

![](img/circuits.png){width=16.5cm}

Cada circuit té un **PIA** propi i una **secció mínima**, i la potència prevista es calcula amb $P=n\,P_a\,F_s\,F_u$: nombre de preses × potència per presa × factor de simultaneïtat × factor d'utilització. Per exemple, al C2 (20 preses de 3.450 W, $F_s=0{,}2$ i $F_u=0{,}25$) en surten 3.450 W, és a dir, 15 A, coherents amb el PIA de 16 A. En electrificació elevada s'hi afegeixen aquests circuits:

| Circuit | Ús | PIA i secció |
|-----------|------------------------------------------------------|------------------|
| **C6** | Il·luminació addicional, per cada 30 punts de llum més | 10 A · 1,5 mm² |
| **C7** | Preses addicionals, per cada 20 preses més o si > 160 m² | 16 A · 2,5 mm² |
| **C8** | Calefacció elèctrica | 25 A · 6 mm² |
| **C9** | Aire condicionat | 25 A · 6 mm² |
| **C10** | Assecadora independent | 16 A · 2,5 mm² |
| **C11** | Automatització, gestió tècnica de l'energia i seguretat | 10 A · 1,5 mm² |
| **C12** | Addicional de tipus C3 o C4, o de C5 si hi ha més de 6 preses | segons el tipus |
| **C13** | Recàrrega del vehicle elèctric (ITC-BT-52, des del 2015) | segons l'esquema de recàrrega |

## 5.3 Circuits de comandament de l'enllumenat

![](img/comandaments.png){width=16.5cm}

Són els circuits que el tribunal demana dibuixar. En l'**enllumenat simple**, un interruptor talla la fase que va a la làmpada. En l'**enllumenat commutat**, dos commutadors units per dos conductors (els «**ponts**») permeten encendre i apagar des de dos llocs: un passadís o una escala. Per a **tres o més punts**, s'intercalen **creuaments** entre els dos commutadors: cada creuament inverteix la connexió dels ponts. Altres circuits típics són els de **polsadors amb telerruptor** (quan hi ha molts punts, el polsador només dona un impuls de comandament), l'**automàtic d'escala** (temporitzat), el **regulador** (dimmer) i, en domòtica, el comandament per **bus** o sense fil (C11 i tema 64). En tots, la regla és la mateixa: el mecanisme talla la **fase**.

::: {custom-style="Memoria"}
**◆ Els cinc circuits i els seus PIA: «10-16-25-20-16».** C1 llum, 10 A (1,5 mm²) · C2 preses, 16 A (2,5) · C3 cuina, 25 A (6) · C4 rentadora, 20 A (4) · C5 bany, 16 A (2,5). Truc: el C3 és el més gros perquè la placa i el forn són els aparells de més potència; el C4 en té tres de més de 2 kW, però no funcionen tots alhora.
:::

# ![](img/ic_llamp_D.png){height=0.55cm} 6 · Posada a terra i protecció de les persones ★

::: {custom-style="Clau"}
**★ En una línia:** la **posada a terra** és una unió directa, **sense cap protecció**, entre les masses metàl·liques i el terreny. En l'esquema **TT** dels habitatges, el neutre es posa a terra al transformador i les masses, a la terra de l'edifici. Si hi ha un defecte, el corrent torna pel terreny i el **diferencial** el detecta. La condició és $R_a\,I_{\Delta n}\le 50$ V (24 V en locals humits).
:::

![](img/esquema_tt.png){width=16.5cm}

## 6.1 Per a què serveix i com es fa

La posada a terra (ITC-BT-18) té tres finalitats: **limitar la tensió** que poden adquirir les masses metàl·liques respecte a terra, **assegurar que actuïn les proteccions** i reduir el risc d'una avaria. En un edifici nou (ITC-BT-26), es col·loca un **anell de conductor de coure nu de 35 mm²** al fons dels fonaments, completat si cal amb **piquetes** verticals d'acer coure de 2 m. El conjunt és la **presa de terra**. D'allà surt la **línia d'enllaç amb terra** fins al **punt de posada a terra**, on comença la **línia principal de terra**, que puja per l'edifici; d'aquesta en surten les **derivacions** fins al born de terra de cada CGMP i, d'allà, el **conductor de protecció** (verd-groc) de cada circuit, fins a cada presa i cada massa. Les canonades d'aigua o de gas **no es poden fer servir com a presa de terra**. La profunditat mínima és de 0,5 m, i la resistència no ha d'augmentar amb la sequera o el gel.

## 6.2 L'esquema TT i la tensió de contacte

L'esquema de distribució dels habitatges és el **TT** (ITC-BT-08): la primera T vol dir que el neutre de la distribuïdora està connectat directament a terra al centre de transformació ($R_b$); la segona, que les masses de l'usuari van a una terra pròpia ($R_a$). Si una fase toca la carcassa d'un aparell, el corrent de defecte fa el camí fase → carcassa → conductor de protecció → $R_a$ → terreny → $R_b$ → neutre. La carcassa queda a una **tensió de contacte** $U_c=R_a\,I_d$. Perquè no sigui perillosa, la ITC-BT-24 exigeix que $R_a\,I_{\Delta n}\le U_L$, amb $U_L$ = **50 V** en locals secs i **24 V** en locals humits. Amb un diferencial de 30 mA, n'hi ha prou amb $R_a\le 50/0{,}03=$ **1.667 Ω**, un valor fàcil d'aconseguir. Per això en l'esquema TT **el diferencial és imprescindible**: el magnetotèrmic no detectaria un defecte de pocs ampers.

![](img/efectes_cos.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Errors freqüents.** «Si tinc diferencial, no cal terra»: fals; sense terra el defecte no circula fins que algú toca la carcassa, i aleshores el corrent passa per la persona (el diferencial salta, però el contacte s'ha produït). «Si tinc terra, no cal diferencial»: fals en TT; la terra sola deixa la carcassa a desenes de volts durant un defecte. I **mai** no es posa un fusible ni un interruptor al conductor de protecció.
:::

## 6.3 Com es comprova: mesures i certificat

![](img/verificacio.png){width=16.5cm}

Una instal·lació no es dona per acabada quan s'encén el llum, sinó quan l'instal·lador autoritzat l'ha **verificada** (ITC-BT-05 i UNE-HD 60364-6) i n'ha emès el **certificat d'instal·lació elèctrica (CIE)**, el «butlletí» de tota la vida, que es registra davant de l'administració competent en indústria (a Catalunya, en línia a través de Canal Empresa) i que la distribuïdora demana per donar subministrament. Les comprovacions segueixen un ordre lògic, de la més segura a la que demana tensió.

Primer hi ha la **inspecció visual**: colors dels conductors, seccions, tubs, graus IP del bany, etiquetatge del quadre. Després, sense tensió, la **continuïtat del conductor de protecció**, que ha d'arribar sense interrupcions des del born de terra fins a cada presa i cada massa. Segueix la **resistència d'aïllament**, mesurada amb un megòhmmetre que aplica **500 V en continu** entre conductors actius i entre aquests i terra: el REBT exigeix com a mínim **0,5 MΩ** en circuits de fins a 500 V, i la norma UNE-HD 60364-6 actual eleva el llindar a 1 MΩ. Amb tensió, es mesura la **resistència de terra** amb un **telurímetre** (mètode de les tres piquetes: s'injecta corrent entre la presa de terra i una piqueta auxiliar llunyana i es mesura la tensió amb una tercera piqueta col·locada a uns dos terços de la distància) i es comprova que els **diferencials** disparen dins del temps i del corrent previstos, amb un comprovador que injecta una fuga controlada.

Els habitatges individuals **no tenen inspecció periòdica obligatòria**; sí que en tenen, cada deu anys, les instal·lacions comunes dels edificis d'habitatges de més de 100 kW de potència instal·lada (ITC-BT-05). Per això tantes instal·lacions antigues arriben a avui sense terra o sense diferencial: és un argument social per al debat de l'apartat 8 i una bona pregunta per acabar una situació d'aprenentatge.

::: {custom-style="Exemple"}
**▶ Pregunta probable del tribunal: «Com sabries si la terra de l'institut és bona?»** Resposta treballada: amb un telurímetre, mesurant $R_a$ i comprovant que $R_a\,I_{\Delta n}\le 50$ V; amb diferencials de 30 mA això vol dir $R_a\le 1.667\ \Omega$, però una bona terra d'edifici sol quedar per sota de 10-20 Ω, perquè el marge cobreix la humitat variable del terreny i les sequeres.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** El circuit **C4** d'un pis alimenta un termo de 3.450 W, situat a 18 m del quadre, a 230 V ($\cos\varphi=1$). Comprova (1) el calibre del PIA, (2) la caiguda de tensió amb la secció de la ITC-BT-25 (4 mm², $\gamma=48$ m/(Ω·mm²) per al coure a 70 °C) i (3) la protecció si el termo té un defecte d'aïllament, sabent que $R_a=80\ \Omega$ i $R_b=20\ \Omega$.
:::

**1. Corrent i PIA:** $I_b=\dfrac{P}{U}=\dfrac{3.450}{230}=15$ A. Amb PIA de **20 A** i cable de 4 mm² (que en tub encastat admet més de 20 A), es compleix $I_b\le I_n\le I_z$.

**2. Caiguda de tensió:** $\Delta U=\dfrac{2\,L\,I}{\gamma\,S}=\dfrac{2\cdot18\cdot15}{48\cdot4}=2{,}81$ V, és a dir, **1,22 %** de 230 V, per sota del 3 %. Amb 2,5 mm² seria del 1,96 %: també compliria per caiguda, però no seria coherent amb el PIA de 20 A.

**3. Defecte al termo:** $I_d=\dfrac{230}{R_a+R_b}=\dfrac{230}{80+20}=2{,}3$ A. Sense diferencial, la carcassa quedaria a $U_c=R_a\,I_d=80\cdot2{,}3=$ **184 V**, i el PIA de 20 A **no saltaria** (2,3 A és molt menys que el seu calibre). Amb el diferencial de 30 mA: $R_a\,I_{\Delta n}=80\cdot0{,}03=2{,}4$ V ≤ 50 V. Salta.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** el PIA i el diferencial no fan la mateixa feina. El PIA dimensiona i protegeix el **cable** (15 A en un circuit de 20 A); el diferencial protegeix la **persona**, i ho fa davant d'un defecte de només 2,3 A que el PIA no veuria mai. La carcassa a 184 V és el millor argument per explicar a l'aula per què hi ha diferencial **i** terra.
:::

**Variant per a l'ESO: «per què salta el PIA?».** Al circuit de preses de la sala (C2, PIA de 16 A) tenim una estufa de 2.000 W, una planxa de 2.200 W i un assecador de cabells de 1.800 W. Amb tots tres aparells encesos alhora, $I=\dfrac{6.000}{230}=26{,}1$ A, 1,6 vegades el nominal: el PIA salta al cap d'una estona (zona tèrmica, sobrecàrrega). Només amb l'estufa i l'assecador serien 16,5 A, i el PIA aguantaria: fins a 1,13 vegades el nominal no ha de saltar en una hora (apartat 3.2). Si en canvi un cable pelat fa contacte entre fase i neutre, el corrent es dispara a centenars d'ampers i el PIA salta a l'instant (zona magnètica). La pregunta que es fa als alumnes és: «I si el que salta és el diferencial, què vol dir?» Vol dir que hi ha una fuga a terra, normalment per un aparell mullat o malmès.

**Variant per a batxillerat: la potència d'un edifici (ITC-BT-10).** Un bloc de Caldes té **8 habitatges** d'electrificació bàsica (5.750 W), un ascensor de 4.500 W, enllumenat comú i bombes per valor de 1.500 W i un **local comercial de 80 m²**. Els habitatges no se sumen directament: la taula 1 de la ITC-BT-10 dona un **coeficient de simultaneïtat** de **7** per a 8 habitatges (en lloc de 8). Per tant, la càrrega és:

$$P=7\cdot5.750+4.500+1.500+80\cdot100=40.250+6.000+8.000=54.250\ \text{W}$$

A la LGA trifàsica (400 V, $\cos\varphi=0{,}9$): $I=\dfrac{P}{\sqrt{3}\,U\,\cos\varphi}=\dfrac{54.250}{\sqrt{3}\cdot400\cdot0{,}9}=87{,}0$ A, i la CGP es protegiria amb fusibles del calibre normalitzat superior, **100 A**. Sense el coeficient, la càrrega dels habitatges seria de 46.000 W en lloc de 40.250: un 14 % més de cable i de fusible pagats per una situació (tots els pisos al màxim alhora) que estadísticament no passa. És una bona porta per lligar el tema amb la probabilitat de 1r de batxillerat.

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El tema avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Autoconsum fotovoltaic | **1.214 MW** nous el 2025 (368 MW residencials) i **9.590 MW** acumulats; cobreix el **4,1 %** de la demanda | APPA Renovables, *Informe anual d'autoconsum 2025* (febrer del 2026) |
| Comptadors intel·ligents | Més del **99 %** dels comptadors de fins a 15 kW, integrats en la telegestió (27,2 milions) | CNMC, informe INF/DE/018/20 (2020) |
| Recàrrega del VE | ITC-BT-52 i circuit **C13**; preinstal·lació a les places dels aparcaments d'edificis nous | RD 1053/2014; modificació del 2022 |
| Revisió del REBT | Nova **ITC-BT-53** (instal·lacions en corrent continu) i **diferencial tipus A** obligatori (adéu al tipus AC), amb un període transitori de 2 anys | Projecte de RD (Ministeri d'Indústria, 2022-2023); publicació prevista el 2026 |
| Autoconsum, marc legal | Instal·lacions generadores de baixa tensió (ITC-BT-40), amb o sense excedents | RD 244/2019 |

**L'habitatge del 2027 ja no és només consumidor.** Les plaques fotovoltaiques, les bateries, la bomba de calor i el cotxe elèctric han convertit la instal·lació en un **sistema bidireccional**: el corrent pot anar de la casa a la xarxa, part de la instal·lació treballa en **continu** i els receptors electrònics generen fuites que el diferencial clàssic no detecta. Per això el REBT està en revisió (la reforma més important des del 2002), amb tres canvis clau: una ITC nova per a les instal·lacions de corrent continu, el diferencial tipus A obligatori i l'actualització de la ITC-BT-40 per a l'autoconsum. És un bon debat per a batxillerat. A favor de l'electrificació total de l'habitatge: més eficiència (bomba de calor), autoconsum i menys emissions. En contra, o amb reserves: cal més potència contractada, les instal·lacions antigues no estan preparades (moltes no tenen terra ni diferencial) i el cost de l'adequació recau en famílies que no sempre s'ho poden permetre.

::: {custom-style="Alerta"}
**⚠ Abans de la prova, comprova si la modificació del REBT ja s'ha publicat al BOE.** A data d'aquest dossier (desembre del 2026) es donava com a imminent. Si s'ha publicat, cita-la amb el número de RD; si no, parla de «la revisió en tràmit».
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 a l'ESO; Decret 171/2022 a batxillerat, **CE4, crit. 4.3**, que esmenta explícitament les **instal·lacions elèctriques**) → la SA «Electrifiquem un pis de Caldes» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: solucions tecnològiques amb fonaments d'electricitat (crit. 3.1) | Magnituds, circuits sèrie i paral·lel, simbologia; seguretat elèctrica |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en projectes i instal·lacions | **Instal·lacions de l'habitatge**: elèctrica, domòtica, estalvi energètic |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, **criteri 4.3**: «experimentar, mesurar, interpretar i resoldre problemes associats a sistemes de circuits electrònics i d'**instal·lacions elèctriques**, tot aplicant els fonaments dels circuits de corrent continu» | Bloc *Sistemes elèctrics i electrònics*: esquemes normalitzats, càlcul, muntatge i simulació |
| **Tecnologia i Enginyeria II, 2n de batx.** | La mateixa CE4 (comprova'n el número de criteri) | Corrent altern i potència; eficiència energètica |
| **FP (referència)**: CFGM d'Instal·lacions Elèctriques i Automàtiques | Mòdul d'instal·lacions elèctriques d'interior | Útil per a l'orientació de 4t d'ESO |

**Interdisciplinarietat:** Física i Química (corrent, potència, efectes del corrent), Matemàtiques (proporcionalitat i ús de fórmules; la caiguda de tensió és un bon exemple de funció lineal), Ciències Naturals (efectes del corrent en el cos humà) i Educació en Valors Socials i Ètics (pobresa energètica). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada i el número exacte dels criteris de 4t d'ESO.*

## 9.2 Mini situació d'aprenentatge: «Electrifiquem un pis de Caldes» ★

::: {custom-style="Clau"}
**★ Repte (4t d'ESO, Tecnologia, 8 sessions):** una família ha comprat un pis antic al nucli de Caldes de Montbui i el vol rehabilitar. La instal·lació no té diferencial ni terra. Cada grup ha de fer el **plànol i l'esquema unifilar** de la nova instal·lació segons la ITC-BT-25, triar-ne els PIA i les seccions, i construir-ne una **maqueta a 12 V** amb enllumenat commutat. El producte final és una **memòria tècnica** (com un butlletí simplificat) que es presenta a la «família».
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Foto del quadre de casa (amb un adult i sense obrir-lo): identificar IGA, ID i PIA i comptar circuits. Pregunta: «per què salta?» | Detecció de concepcions |
| 2 Investigació | Funcionament del PIA i del diferencial amb vídeos i un simulador; el botó de prova; la corba de disparament | Fonaments i seguretat |
| 3 Disseny | Plànol del pis a escala, punts de llum i preses; esquema unifilar; taula de circuits C1-C5 i càlcul d'un C2 | CE4 (batx.) / projectes (4t) |
| 4 Construcció | Maqueta de cartró ploma amb LED a 12 V, interruptor, commutada i creuament; un fusible rearmable com a «PIA» | Muntatge, simbologia |
| 5 Comunicació | Memòria tècnica i presentació a la «família»; coavaluació | Comunicació tècnica |

**Avaluació:** rúbrica del projecte (plànol, unifilar, càlculs i maqueta), diari de taller i coavaluació de la presentació. La prova objectiva és la maqueta: s'encén des dels llocs previstos i el «PIA» salta en un curtcircuit provocat. **DUA:** plànol base i fitxes de símbols normalitzats, simulador (CADe SIMU o Tinkercad) com a alternativa a la maqueta, rols rotatius (dissenyador, calculista, muntador, comunicador) i producte final en format escrit, oral o en vídeo. Per a l'alumnat d'alt rendiment: el C13 per a un punt de recàrrega o un circuit domòtic amb Arduino i relé (sempre a 12 V). **Context local:** el nucli antic de Caldes té moltes cases velles en rehabilitació; es pot convidar un instal·lador autoritzat del poble o l'alumnat del CFGM d'Instal·lacions Elèctriques, si n'hi ha a la comarca.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula, mai 230 V:** les maquetes funcionen amb una **font de 12 V** (MBTS) o amb piles. L'alumnat **no obre** el quadre de casa ni manipula preses; a casa només observa i fotografia amb un adult. Els quadres didàctics de 230 V del taller (si n'hi ha) els manipula només el professorat, amb el diferencial provat i sense tensió durant el muntatge. A la fase 2 s'explica per què: un corrent de 30 mA ja pot ser perillós, i amb la pell mullada 230 V en poden fer passar molts més. Regla d'or de qualsevol instal·lador: **tallar, bloquejar, verificar l'absència de tensió, posar a terra i senyalitzar** (les «cinc regles d'or» del RD 614/2001). **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 614/2001 (risc elèctric), REBT i normes d'aula-taller (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
La instal·lació d'un habitatge es pot explicar seguint el corrent: entra per l'**escomesa**, passa per la **CGP**, la **LGA**, el **comptador** i la **derivació individual**, i arriba al **quadre**, on l'**IGA**, el **diferencial** i els **PIA** el reparteixen en circuits normalitzats (**C1 a C5** com a mínim, fins al C13). Tres elements fan que sigui segura: el **PIA**, que protegeix el cable de sobrecàrregues i curtcircuits; el **diferencial**, que protegeix les persones de les fuites; i la **posada a terra**, que fa que el defecte circuli i es detecti. El REBT del 2002 ho fixa, i la revisió en curs l'adapta a un habitatge que ara també produeix, emmagatzema i carrega el cotxe.
:::

A l'aula, el tema és una oportunitat per lligar la física dels circuits (tema 54) amb la seguretat de casa i amb un ofici amb molta demanda. Connecta amb els temes 2 (xarxa de distribució), 42 (mesura de la terra i proves del diferencial), 54 (lleis), 55 (càlcul de circuits), 56 (potència i factor de potència), 64 (domòtica) i 71 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Normativa (consultada el desembre del 2026):** RD 842/2002, Reglament Electrotècnic per a Baixa Tensió i ITC-BT-01 a 51 · RD 1053/2014, ITC-BT-52 (recàrrega del VE) i les seves modificacions · Ministeri d'Indústria, *Guia tècnica d'aplicació del REBT* (ITC-BT-10, 17, 18, 24, 25, 26 i 27) i *Guia de la ITC-BT-52* (2024) · RD 244/2019 (autoconsum) · projecte de RD de modificació del REBT i nova ITC-BT-53 (consulta pública 2022-2023) · UNE-EN 60898-1 (interruptors automàtics) · UNE-EN 61008-1 (interruptors diferencials) · IEC TS 60479-1 (efectes del corrent) · Llei 31/1995 i RD 614/2001 · Decret 175/2022 i Decret 171/2022.

**Dades:** APPA Renovables, *Informe anual d'autoconsum fotovoltaic i emmagatzematge 2025* (febrer del 2026) · CNMC, informes de substitució i integració de comptadors (2019 i 2020) · Interempresas i Schneider Electric, articles sobre la revisió del REBT i el diferencial tipus A (2025-2026).

**Llibres:** *Instal·lacions elèctriques d'interior* (Editex o McGraw-Hill, CFGM) · *Instalaciones eléctricas de interior* (Paraninfo, CFGM) · llibres de text de Tecnologia de 4t d'ESO i de Tecnologia i Enginyeria I · TERMCAT, *Diccionari d'electrotècnia*.

**Recursos per a l'aula:** CADe SIMU (esquemes elèctrics) · Tinkercad Circuits · fitxes de simbologia UNE-EN 60617.

**Material base:** Oposinet T3 (2006, l'estructura més clara: elements i circuits), contrastat amb T5 (CGMP, PIA i comptadors) i T2 (graus d'electrificació antics, ITC del 1973), i consultat T1 (igual que T3).

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Graus d'electrificació «mínima, mitjana, elevada i especial» (3.000, 5.000 i 8.000 W) segons la «MI BT-010» (T2, T5) | Normativa del **1973**, derogada. Avui: **bàsica (5.750 W)** i **elevada (9.200 W)**, ITC-BT-25 |
| «Línia repartidora» i «columna muntant» (T1, T2, T3, T5) | Des del 2002: **línia general d'alimentació (LGA)**, ITC-BT-14 |
| Aïllament de «750 V els rígids i 500 V els flexibles» (T1, T3, T5) | **450/750 V** a l'interior (H07V); **0,6/1 kV** a la LGA i, sovint, a la DI |
| PIA de «10, 2 × 15, 20 i 25 A» (T5) | No hi ha PIA de 15 A a la ITC-BT-25: **10, 16, 25, 20 i 16 A** (C1-C5) |
| «Se recomienda que el diferencial sea de 30 mA» (T1, T3, T5) | És **obligatori** als habitatges (ITC-BT-25) |
| «Enchufe de alumbrado» sense terra, només fase i neutre (T1, T3, T5) | **Totes** les bases són 2P+T (16 A o 25 A) |
| L'ICP com a aparell del quadre (tots) | Avui és una **funció del comptador telegestionat** (> 99 %, CNMC 2020) |
| «Al ser la diferencia nula el relleno actúa» (T3) | Errata: amb diferència nul·la el **relé no actua** |
| Locals comercials «100 W/m², mínim 3.000 W» (T2) | ITC-BT-10: 100 W/m² amb un mínim de **3.450 W** |
| Cap esment de C13, autoconsum ni diferencial tipus A (tots, 2006 o abans) | **ITC-BT-52 (2014)**, **RD 244/2019** i **revisió del REBT** (2026) |
| «Fase: marró o negre» (T1, T3) | **Marró, negre o gris** |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **54 Lleis dels circuits** | Efectes fisiològics i escala del corrent (6.2) · exemple del PIA per a l'ESO (7) |
| **55 Circuits sèrie, paral·lel i mixtos** | Circuits de comandament (5.3) · preses en paral·lel (5.2) |
| **56 Potència en CA** | ICP i potència contractada (2.3, 5.1) · caiguda de tensió amb $\cos\varphi$ (guió) |
| **42 Mesura** | Mesura de la resistència de terra i prova del diferencial (6, 3.3) |
| **2 Transport i distribució** | Escomesa i esquema TT (2, 6.2) · autoconsum (8) |
| **64 Domòtica** | Circuit C11, polsadors i telerruptors (5.2, 5.3) |
| **71 Seguretat i PRL** | Cinc regles d'or, efectes del corrent, volums del bany (4.4, 9.3) |
| **Comú del bloc I** | Encaix al currículum (9.1) · infografies del quadre, del diferencial i de l'esquema TT |
