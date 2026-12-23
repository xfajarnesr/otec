# Tema 56 · Dossier de consulta

*Potència en corrent altern. Correcció del factor de potència · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any. El tema 54 (fasors, valor eficaç, impedància) i el 55 (associació d'impedàncies) són la base: aquí no es repeteixen, s'apliquen.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «p-T-T-M-C».** **p**(t): què fa la potència instant a instant en R, L i C → **T**riangle: P, Q, S, cos φ i Boucherot → **T**rifàsica: estrella, triangle i $\sqrt3$ → **M**esura: vatímetre, Aron i comptador → **C**orrecció: per què, quant ($Q_C$) i on (individual, grup, central). És l'ordre lògic: primer entendre d'on surt la reactiva, després comptar-la, i al final eliminar-la.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** en corrent altern, **la xarxa ha de transportar tota la potència aparent S** (és a dir, tot el corrent), però **només la potència activa P fa feina** i és la que es converteix en calor, llum o moviment. La diferència és la **potència reactiva Q**, l'energia que les bobines i els condensadors agafen i tornen dues vegades per cicle. El **factor de potència**, $\cos\varphi=P/S$, diu quina part del que es transporta s'aprofita. **Corregir-lo** és acostar S a P posant condensadors en paral·lel.
:::

En corrent continu, la potència és simplement $P=V\,I$. En corrent altern, aquesta multiplicació ja no és tota la història: si el corrent està desfasat respecte de la tensió, una part de l'energia va i ve entre el generador i el receptor sense fer cap treball útil. És un tema clau per tres motius. Primer, perquè explica una part important del cost i de les pèrdues del sistema elèctric: un motor amb un cos φ de 0,7 fa circular un 43 % més de corrent que si fos 1, i duplica les pèrdues a la línia. Segon, perquè té una traducció econòmica directa: a l'Estat, els subministraments de més de 15 kW paguen la reactiva que passa del 33 % de l'activa. Tercer, perquè connecta tot el bloc d'electricitat: les lleis (tema 54), els circuits (55), les instal·lacions (53), la mesura (42) i les màquines (49).

El títol té dues parts. La **potència en CA** inclou la potència instantània, les tres potències (activa, reactiva i aparent), el triangle de potències, el teorema de Boucherot i els sistemes trifàsics, que són els que es fan servir per generar, transportar i distribuir l'energia. La **correcció del factor de potència** inclou per què cal, com es calcula el condensador i on es col·loca. Hi afegeixo la **mesura**, perquè és la manera com tot això es fa visible en una instal·lació real i en una factura.

![](img/mapa_tema.png){width=16.5cm}

**Notació que es fa servir.** Majúscules per als valors eficaços ($U$, $I$) i minúscules per als instantanis ($u$, $i$, $p$). L'angle $\varphi$ és el desfasament entre la tensió i el corrent, positiu si el corrent va **endarrerit** (càrrega inductiva). Les unitats són el **watt (W)** per a P, el **voltampere reactiu (var)** per a Q i el **voltampere (VA)** per a S. Totes tres són dimensionalment iguals; el nom diferent serveix per saber de quina potència es parla.

# ![](img/ic_ona_D.png){height=0.55cm} 2 · La potència instantània en R, L i C ★

::: {custom-style="Clau"}
**★ En una línia:** la potència instantània $p=u\,i$ oscil·la al **doble de la freqüència** de la xarxa. En una **R** sempre és positiva: tot es consumeix. En una **L** o una **C** ideals és positiva la meitat del temps i negativa l'altra meitat: l'energia s'emmagatzema i es torna, i la **mitjana és zero**. En un receptor real, la mitjana és $P=U\,I\cos\varphi$.
:::

![](img/pt_rlc.png){width=16.5cm}

Si $u=\sqrt2\,U\sin\omega t$ i el corrent està desfasat un angle $\varphi$, $i=\sqrt2\,I\sin(\omega t-\varphi)$, el producte es pot desenvolupar amb la fórmula del producte de sinus:

$$p(t)=u\,i=U\,I\cos\varphi-U\,I\cos(2\omega t-\varphi)$$

L'expressió té dos termes. El primer és **constant**: és la potència mitjana o **activa**, $P=U\,I\cos\varphi$. El segon és una oscil·lació de **freqüència doble** (100 Hz a la xarxa europea) que, en un cicle sencer, no aporta res. Fixa't que $P$ no és el producte dels valors eficaços: hi ha el factor $\cos\varphi$, que depèn del receptor.

**Resistència pura** ($\varphi=0$). La tensió i el corrent estan en fase i el producte és sempre positiu: oscil·la entre 0 i $2UI$, amb mitjana $P=UI=RI^2=U^2/R$. Tota l'energia que arriba es transforma en calor (efecte Joule) o en llum.

**Bobina ideal** ($\varphi=+90°$). El corrent va endarrerit un quart de període. Mentre el corrent creix, la bobina agafa energia per crear el camp magnètic ($\frac12 Li^2$); mentre decreix, la torna. La potència és positiva i negativa a parts iguals i la mitjana és zero. L'amplitud d'aquesta oscil·lació és la **potència reactiva** $Q_L=U\,I=X_L I^2$, positiva per conveni.

**Condensador ideal** ($\varphi=-90°$). El corrent va avançat, i el condensador agafa i torna energia del camp elèctric ($\frac12 Cu^2$). La mitjana també és zero, però l'intercanvi va en **contrafase** amb el de la bobina: quan la bobina agafa energia, el condensador en torna. Per això la seva reactiva es compta amb signe negatiu, $Q_C=-X_C I^2$. Aquesta contrafase és tota la base de la correcció del factor de potència: un condensador al costat d'un motor pot donar-li l'energia reactiva que necessita, i la xarxa ja no l'ha de portar.

**Receptor real** (per exemple, un motor, que és R i L alhora). La potència és negativa una petita part del cicle, i la mitjana és positiva: $P=UI\cos\varphi$. Com més gran és $\varphi$, més gran és la part que va i ve.

::: {custom-style="Alerta"}
**⚠ No diguis** que la potència reactiva «es perd» o que «la consumeixen» les bobines. No es consumeix: **s'intercanvia**. El que es perd és la calor que el corrent reactiu provoca als cables ($I^2R$). Tampoc no diguis que la potència instantània té la mateixa freqüència que la tensió: té el **doble**.
:::

# ![](img/ic_triangle_D.png){height=0.55cm} 3 · Activa, reactiva i aparent: el triangle ★

::: {custom-style="Clau"}
**★ En una línia:** $S=U\,I$ (VA), $P=U\,I\cos\varphi$ (W) i $Q=U\,I\sin\varphi$ (var) formen un **triangle rectangle**: $S^2=P^2+Q^2$. El **factor de potència** és $\cos\varphi=P/S$. En una instal·lació amb molts receptors, les **P se sumen i les Q se sumen amb signe** (Boucherot), però les S no se sumen.
:::

![](img/triangle.png){width=16.5cm}

## 3.1 Les tres potències

La **potència aparent** $S=U\,I$ és el producte dels valors eficaços. No té sentit energètic directe, però és la que **dimensiona** les instal·lacions: un transformador, un alternador, un cable o un SAI es dimensionen en VA o kVA, perquè el que els escalfa és el corrent, sigui actiu o reactiu. La **potència activa** $P=S\cos\varphi$ és la mitjana de $p(t)$, la que fa treball útil i la que compta el comptador d'energia (kWh). La **potència reactiva** $Q=S\sin\varphi$ mesura l'amplitud de l'intercanvi d'energia amb els camps magnètics i elèctrics. És imprescindible per al funcionament de motors, transformadors i reactàncies (sense camp magnètic no giren), però no fa feina.

Si es multipliquen els costats del **triangle d'impedàncies** (R, X, Z) per $I^2$ s'obté el triangle de potències: $P=RI^2$, $Q=XI^2$, $S=ZI^2$. Són dos triangles semblants amb el mateix angle $\varphi$. Amb nombres complexos, tot queda en una sola expressió, la **potència complexa**:

$$\mathbf S=\mathbf U\,\mathbf I^{*}=P+jQ\;\;;\;\;|\mathbf S|=S=U\,I$$

L'asterisc indica el **conjugat** del corrent. Sense el conjugat, el signe de Q sortiria al revés i, a més, apareixeria un angle que no té sentit físic.

## 3.2 El factor de potència

El **factor de potència** (FP) és el quocient $P/S$. Amb tensions i corrents sinusoïdals coincideix amb $\cos\varphi$, i per això se'n diu així. Va de 0 a 1 i s'acompanya de la paraula **inductiu** (corrent endarrerit) o **capacitiu** (corrent avançat). Un FP d'1 vol dir que tot el corrent fa feina; un de 0,5 vol dir que per fer la mateixa feina cal el doble de corrent.

::: {custom-style="Memoria"}
**◆ La gerra de cervesa.** La cervesa líquida és **P** (el que realment beus), l'escuma és **Q** (ocupa lloc, però no et treu la set) i la gerra sencera és **S** (el que el cambrer ha de portar). Un bon FP és una gerra amb poca escuma. **Límits de l'analogia:** l'escuma no es «suma» amb la cervesa en angle recte, i la reactiva no desapareix, va i ve. Serveix a l'ESO i al principi de batxillerat; després cal el triangle.
:::

Amb **corrents no sinusoïdals** (rectificadors, carregadors, fonts commutades, variadors de freqüència, drivers de LED), FP i cos φ ja no són el mateix. El cos φ només té en compte el desfasament de l'harmònic fonamental (se'n diu **factor de desplaçament**), mentre que el FP real també té en compte la distorsió: $FP=\cos\varphi_1\cdot\dfrac{I_1}{I}$. Un carregador barat pot tenir un cos φ proper a 1 i un FP de 0,5, perquè absorbeix el corrent en pics curts. Aquesta potència «de distorsió» no es corregeix amb condensadors, sinó amb filtres o amb etapes de correcció activa (PFC). Per això el Reglament (UE) 2019/2020 d'ecodisseny de fonts de llum fixa un mínim per al factor de desplaçament dels LED de xarxa: cap límit fins a 5 W, 0,5 entre 5 i 10 W, 0,7 entre 10 i 25 W i **0,9 per sobre de 25 W** (UE, 2019).

![](img/cosphi_receptors.png){width=16.5cm}

La gràfica mostra per què el problema és sobretot **industrial**. Les resistències (estufes, forns, termos) tenen FP 1. Els motors d'inducció, que són la càrrega més important de la indústria, tenen un cos φ d'uns 0,85 a plena càrrega, però **baixa molt quan treballen poc carregats**, perquè necessiten gairebé la mateixa reactiva per magnetitzar-se, facin la feina que facin. Un motor sobredimensionat és un mal factor de potència assegurat.

**Si la reactiva no es consumeix, per què costa diners?** És la pregunta que el tribunal fa més sovint, i la resposta té tres passos. Primer, el corrent d'un receptor es pot descompondre en una **component activa**, $I_a=I\cos\varphi$, en fase amb la tensió, i una **component reactiva**, $I_r=I\sin\varphi$, desfasada 90°. Segon, els cables i els bobinats dels transformadors no distingeixen entre l'una i l'altra: tots dos components circulen pel coure i l'escalfen, i les pèrdues són $R\,I^2=R\,(I_a^2+I_r^2)$. Tercer, l'energia de la reactiva va i torna cada 10 ms entre el receptor i el generador, i durant aquest viatge ocupa capacitat de la xarxa. La reactiva no es paga per ella mateixa, sinó per **la calor i la capacitat que fa malbaratar** en el camí. Per això el millor lloc per produir-la és al costat del receptor, que és exactament el que fa el condensador.

Un exemple ajuda a fixar-ho: un motor de 15 kW amb un cos φ de 0,75 absorbeix 28,9 A a 400 V, dels quals 21,7 A són actius i 19,1 A són reactius. Si la xarxa només hagués de portar la part activa, les pèrdues a la línia serien un 44 % menors ($0{,}75^2=0{,}56$).

## 3.3 El teorema de Boucherot

Quan hi ha diversos receptors, sigui quina sigui la connexió (sèrie, paral·lel o mixta), la potència activa total és la suma de les actives i la reactiva total és la suma algebraica de les reactives, comptant les inductives positives i les capacitives negatives. És una conseqüència de la conservació de l'energia i es coneix com a **teorema de Boucherot** (Paul Boucherot, enginyer francès, a principis del segle XX):

$$P_T=\sum P_i\;\;;\;\;Q_T=\sum Q_i\;\;;\;\;S_T=\sqrt{P_T^2+Q_T^2}\neq\sum S_i$$

![](img/boucherot.png){width=16.5cm}

Gràficament, els triangles de cada receptor es posen un darrere l'altre i la hipotenusa total tanca la figura. Les S no se sumen perquè no tenen la mateixa direcció: en l'exemple, la suma aritmètica dona 20,3 kVA, però la potència aparent real és 19,5 kVA. És el mètode més pràctic per calcular instal·lacions amb molts receptors, molt més ràpid que associar impedàncies, i és el que fa servir el càlcul de la correcció: el condensador és, simplement, un receptor més amb Q negativa.

::: {custom-style="Alerta"}
**⚠ No diguis** «la potència aparent total és la suma de les aparents» ni «$\mathbf S=\mathbf U\cdot\mathbf I$» en forma complexa (sense conjugat). I escriu les unitats bé: **var** i **kvar** (en minúscula, segons la IEC), no «VAR» ni «KVAR».
:::

# ![](img/ic_engranatge_D.png){height=0.55cm} 4 · Sistemes trifàsics ★

::: {custom-style="Clau"}
**★ En una línia:** tres tensions iguals desfasades 120°. Es connecten en **estrella** ($U_L=\sqrt3\,U_f$, $I_L=I_f$) o en **triangle** ($U_L=U_f$, $I_L=\sqrt3\,I_f$). En totes dues, $P=\sqrt3\,U_L I_L\cos\varphi$. Amb les mateixes impedàncies i la mateixa xarxa, en triangle es consumeix **3 vegades més** que en estrella.
:::

![](img/trifasica.png){width=16.5cm}

## 4.1 Per què trifàsica

Un alternador amb tres bobinats separats 120° genera tres fem iguals desfasades un terç de període. La primera transmissió trifàsica a llarga distància va ser la de Lauffen-Frankfurt, el 1891, amb uns 175 km. Té tres avantatges que expliquen per què tota la generació i el transport es fan així. **Estalvi de conductor:** per transportar la mateixa potència a la mateixa tensió, calen menys quilos de coure que amb tres línies monofàsiques, perquè en un sistema equilibrat la suma dels tres corrents és zero i el neutre no porta corrent. **Camp magnètic giratori:** tres bobinats alimentats amb corrents desfasats creen un camp que gira sol, que és el principi dels motors d'inducció (tema 49), robustos i sense escombretes. **Potència instantània constant:** la suma de les tres potències instantànies d'un sistema equilibrat no oscil·la, $p_T(t)=3\,U_f I_f\cos\varphi$, i per això els motors trifàsics fan un parell sense vibracions, a diferència dels monofàsics.

## 4.2 Estrella i triangle

En la connexió en **estrella (Y)**, els finals de les tres fases s'uneixen en un punt comú, el **neutre**. Cada fase rep la **tensió de fase** (entre fase i neutre) i el corrent de línia és el mateix que el de fase. La tensió entre dues línies és la diferència de dues tensions de fase desfasades 120°, i el seu mòdul és $\sqrt3$ vegades més gran: a la xarxa de baixa tensió europea, **230 V de fase i 400 V de línia**. En la connexió en **triangle (Δ)**, cada fase es connecta entre dues línies: rep la tensió de línia, i el corrent de línia és la diferència de dos corrents de fase, $\sqrt3$ vegades més gran. No hi ha neutre.

Un sistema és **equilibrat** si les tres impedàncies són iguals: aleshores els corrents tenen el mateix valor i el mateix desfasament, i n'hi ha prou de calcular una fase i multiplicar per 3. Si és **desequilibrat** (habitatges i receptors monofàsics repartits entre les tres fases), en estrella amb neutre cada fase es calcula per separat i pel neutre circula la suma fasorial dels tres corrents. Sense neutre, el punt central es desplaça i les tensions de fase deixen de ser iguals: per això les xarxes de distribució de BT porten neutre.

**Variant de batxillerat: quant corrent porta el neutre?** Suposem tres receptors resistius en estrella amb neutre que absorbeixen 10 A (fase L1), 5 A (L2) i res (L3). Els corrents estan en fase amb les seves tensions, i per tant desfasats 120° entre ells. La suma fasorial és $\mathbf I_N=10\angle0°+5\angle{-120°}=10-2{,}5-j\,4{,}33=7{,}5-j\,4{,}33$, de mòdul **8,7 A**. El neutre porta gairebé tant com la fase més carregada; si les tres fases portessin 10 A, en portaria zero. Per això els instal·ladors **reparteixen els circuits monofàsics entre les tres fases**, i per això el REBT no deixa reduir la secció del neutre a la lleugera.

![](img/neutre.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Un matís modern:** amb molts receptors electrònics (ordinadors, LED, carregadors), els **harmònics de rang 3** (150 Hz) dels tres corrents de fase **no s'anul·len al neutre: se sumen**. En un edifici d'oficines, el neutre pot portar més corrent que les fases encara que el repartiment sigui perfecte. És un altre motiu per no reduir-ne la secció i un bon exemple que la teoria sinusoïdal té límits.
:::

## 4.3 Potències en trifàsica

La potència total és la suma de les tres. En un sistema equilibrat, $P=3\,U_f I_f\cos\varphi$, i si s'expressa amb els valors de **línia**, que són els que es mesuren i els que figuren a les plaques, queda la mateixa fórmula per a totes dues connexions:

$$P=\sqrt3\,U_L I_L\cos\varphi\;\;;\;\;Q=\sqrt3\,U_L I_L\sin\varphi\;\;;\;\;S=\sqrt3\,U_L I_L$$

Compte: $\varphi$ continua sent l'angle **de cada fase** (el de la impedància), no el desfasament entre la tensió i el corrent de línia. Que la fórmula sigui la mateixa no vol dir que la potència sigui la mateixa. Si les **mateixes** tres resistències de 52,9 Ω es connecten a 400 V, en estrella cada una rep 230 V i el conjunt dissipa $3\cdot230^2/52{,}9=3$ kW; en triangle cada una rep 400 V i el conjunt dissipa 9 kW (càlcul propi). La relació és exactament 3, perquè la tensió de cada impedància és $\sqrt3$ vegades més gran. És el principi de l'**arrencada estrella-triangle** dels motors: s'arrenca en estrella, amb un terç del corrent i del parell, i es passa a triangle quan el motor ja gira.

::: {custom-style="Memoria"}
**◆ Regla del $\sqrt3$:** en **estrella** es multiplica la **tensió** («l'estel té punta»: $U_L=\sqrt3\,U_f$); en **triangle**, el **corrent** ($I_L=\sqrt3\,I_f$). La potència sempre porta un $\sqrt3$ si s'escriu amb valors de línia, i un 3 si s'escriu amb valors de fase.
:::

# ![](img/ic_mesura_D.png){height=0.55cm} 5 · La mesura de les potències

::: {custom-style="Clau"}
**★ En una línia:** la P es mesura amb el **vatímetre** (bobina de corrent en sèrie i bobina de tensió en paral·lel). En trifàsica: **1 vatímetre ×3** si és equilibrat amb neutre, **2 vatímetres (Aron)** amb tres fils i **3 vatímetres** si és desequilibrat amb neutre. Avui ho fan els analitzadors de xarxa i els **comptadors digitals**, que registren kWh, kvarh i el cos φ.
:::

![](img/mesura.png){width=16.5cm}

**Monofàsic.** El **vatímetre electrodinàmic** clàssic té una bobina fixa de corrent, en sèrie amb el receptor, i una bobina mòbil de tensió, en paral·lel. El parell sobre la bobina mòbil és proporcional al producte instantani $u\,i$ i, per la inèrcia de l'agulla, l'aparell n'indica la mitjana: la potència activa. Amb un voltímetre, un amperímetre i un vatímetre es tenen U, I i P, i d'aquí surten totes les altres: $S=UI$, $\cos\varphi=P/S$ i $Q=\sqrt{S^2-P^2}$. El **varímetre** és un vatímetre en què la tensió aplicada a la bobina voltimètrica es desfasa 90°, i indica Q. El **fasímetre** o **cosfímetre** indica directament el cos φ.

**Trifàsic.** Si el sistema és **equilibrat i té neutre**, n'hi ha prou amb un vatímetre en una fase i multiplicar per 3. Sense neutre accessible, es pot crear un neutre artificial amb dues resistències iguals a la del circuit voltimètric. El **mètode dels dos vatímetres** o d'**Aron** és el més utilitzat en sistemes de **tres fils**, equilibrats o no: les bobines de corrent van en dues línies, les de tensió entre cada una d'aquestes línies i la tercera, i la potència total és la **suma algebraica** de les dues lectures, $P=P_1+P_2$. En un sistema equilibrat, a més, $Q=\sqrt3\,(P_1-P_2)$, i d'aquí surt el cos φ. Si les dues lectures són iguals, la càrrega és resistiva; si una és negativa (cal invertir la bobina de tensió i restar-la), el cos φ és inferior a 0,5. Amb **quatre fils i càrregues desequilibrades** cal un vatímetre per fase i sumar les tres lectures.

**Avui.** Les mesures es fan amb **pinces vatimètriques** i **analitzadors de xarxa** digitals, que mostregen la tensió i el corrent milers de vegades per segon i calculen P, Q, S, el FP real, el cos φ i els harmònics. Els **comptadors digitals** amb telegestió dels subministraments domèstics registren l'energia activa i reactiva per hores. A la factura d'un subministrament de més de 15 kW hi surten els kWh i els kvarh de cada període, i amb aquests dos números es calcula el cos φ mitjà: $\cos\varphi=E_a/\sqrt{E_a^2+E_r^2}$.

**Exemple 2: què marquen els dos vatímetres?** En un sistema equilibrat, amb seqüència directa i els vatímetres connectats de la manera habitual, les dues lectures són $P_1=U_L I_L\cos(30°+\varphi)$ i $P_2=U_L I_L\cos(30°-\varphi)$. Per al motor de l'apartat 7 (400 V, 28,9 A, $\varphi=41{,}4°$):

$$P_1=400\cdot28{,}9\cdot\cos71{,}4°\approx3{,}68\ \text{kW} \;;\;\; P_2=400\cdot28{,}9\cdot\cos(-11{,}4°)\approx11{,}32\ \text{kW}$$

La suma és 15,0 kW, la potència activa, i $\sqrt3\,(P_2-P_1)=13{,}2$ kvar, la reactiva. Les fórmules expliquen les tres situacions de la regla: si $\varphi=0$, les dues lectures són iguals; si $\varphi=60°$ (cos φ = 0,5), $P_1=0$; i si $\varphi>60°$, $P_1$ és negativa. És un exercici excel·lent de batxillerat perquè relaciona trigonometria, fasors i un aparell real.

::: {custom-style="Alerta"}
**⚠ No diguis** que el mètode d'Aron «només val per a sistemes equilibrats»: la suma $P_1+P_2$ és correcta en **qualsevol** sistema de tres fils; només la fórmula de Q necessita equilibri. Tampoc no diguis que el vatímetre mesura $U\cdot I$: mesura la **mitjana de $u\cdot i$**, que és $UI\cos\varphi$.
:::

# ![](img/ic_condensador_D.png){height=0.55cm} 6 · La correcció del factor de potència ★

::: {custom-style="Clau"}
**★ En una línia:** un cos φ baix fa circular **més corrent** per la mateixa feina: més pèrdues ($\propto1/\cos^2\varphi$), més caiguda de tensió, cables i transformadors més grans i recàrrec a la factura. Es corregeix amb **condensadors en paral·lel**, que aporten la reactiva al costat del receptor: $Q_C=P\,(\tan\varphi-\tan\varphi')$. La P no canvia; baixen Q, S i I.
:::

## 6.1 Per què cal corregir-lo

Amb la mateixa potència activa i la mateixa tensió, el corrent és $I=P/(U\cos\varphi)$. Tot el que depèn del corrent empitjora quan el cos φ baixa:

![](img/corba_cosphi.png){width=16.5cm}

Les **pèrdues** a les línies i als transformadors ($RI^2$) creixen amb $1/\cos^2\varphi$: amb un cos φ de 0,7 es dupliquen respecte d'un d'1. La **caiguda de tensió** a la línia augmenta, i els receptors del final reben menys tensió. Els **cables, les proteccions i els transformadors** s'han de dimensionar per al corrent total i per a la potència aparent: un transformador de 630 kVA pot donar 600 kW amb un cos φ de 0,95, però només 441 kW amb un de 0,7. I la **factura** puja, perquè les empreses distribuïdores cobren la reactiva que els obliga a sobredimensionar la xarxa.

**El recàrrec a la factura.** La metodologia de peatges de la CNMC (Circular 3/2020, modificada per la Circular 1/2025) manté un terme de facturació per energia reactiva per als subministraments amb potència contractada de **més de 15 kW**. Es factura, a cada període (menys el P6), l'excés de reactiva inductiva per sobre del **33 % de l'activa**, que equival a un **cos φ de 0,95**. El preu és de **0,041554 €/kvarh** si el cos φ és entre 0,80 i 0,95, i de **0,062332 €/kvarh** si és inferior a 0,80. La reactiva **capacitiva** (sobrecompensar) té, de moment, un preu de 0 €/kvarh (CNMC; preus vigents el 2026). Els subministraments domèstics (fins a 15 kW) no paguen la reactiva, però el seu comptador també la registra.

## 6.2 Com es calcula el condensador

La solució més senzilla i barata és connectar condensadors **en paral·lel** amb el receptor. El condensador aporta una reactiva negativa que compensa la inductiva del receptor: l'energia que la bobina necessita per magnetitzar-se la hi dona el condensador veí, en contrafase, i ja no ha de venir de la central. Per Boucherot, la nova reactiva és $Q'=Q-Q_C$, i la P no canvia (un condensador ideal no consumeix potència activa). Si es vol passar d'un angle $\varphi$ a un angle $\varphi'$:

$$Q_C=Q-Q'=P\,(\tan\varphi-\tan\varphi')$$

![](img/correccio.png){width=16.5cm}

La capacitat surt de $Q_C=U^2/X_C=\omega C U^2$, on U és la tensió que rep el condensador:

$$\text{monofàsic: }C=\frac{Q_C}{\omega U^2}\;\;;\;\;\text{trifàsic en }\Delta:\;C=\frac{Q_C}{3\,\omega U_L^2}\;\;;\;\;\text{trifàsic en Y: }C=\frac{Q_C}{3\,\omega U_f^2}=\frac{Q_C}{\omega U_L^2}$$

Les bateries trifàsiques gairebé sempre es connecten en **triangle**: com que cada condensador rep la tensió de línia, cal **tres vegades menys capacitat** que en estrella per a la mateixa $Q_C$, i els condensadors són més petits i més barats. A la pràctica, els fabricants donen els condensadors directament en kvar a una tensió (per exemple, 10 kvar a 400 V), i les taules de correcció donen el factor $(\tan\varphi-\tan\varphi')$ per multiplicar per la P.

![](img/factors.png){width=16.5cm}

La gràfica és la taula dels catàlegs convertida en barres: indica quants kvar de condensadors calen per cada kW de càrrega per arribar a 0,95. La lectura és immediata: un taller amb un cos φ de 0,70 i 40 kW de càrrega necessita uns $40\cdot0{,}69\approx28$ kvar, i un altre amb 0,90 només en necessita uns 6. Es veu també que **com pitjor és el cos φ inicial, més ràpid creix la bateria**, perquè la tangent es dispara quan l'angle s'acosta a 90°. Fer aquest càlcul de memòria, amb $\tan(\arccos x)=\sqrt{1-x^2}/x$, és un recurs elegant a la pissarra: per a 0,8, $\sqrt{0{,}36}/0{,}8=0{,}75$.

**Per què en paral·lel i no en sèrie?** En sèrie, el condensador canviaria la tensió que rep el receptor i, a més, hauria de portar tot el corrent de la càrrega. En paral·lel, el receptor continua rebent la tensió nominal i funcionant exactament igual: només canvia el corrent que **ve de la línia**. És un exemple directe de la ressonància de corrents del tema 55: entre el motor i el condensador circula un corrent reactiu que ja no passa per la xarxa.

**Fins on corregir?** L'objectiu habitual és un cos φ d'entre 0,95 i 0,98, no 1. Per sobre de 0,95 ja no hi ha recàrrec, i l'últim tram és el menys rendible: passar de 0,95 a 1 demana 0,33 kvar per kW, gairebé tant com passar de 0,80 a 0,95 (0,42 kvar per kW). A més, si es corregeix fins a 1 i la càrrega baixa, la instal·lació queda **sobrecompensada** (cos φ capacitiu) i la tensió puja.

## 6.3 On es posen els condensadors

![](img/compensacio.png){width=16.5cm}

La **compensació individual** posa un condensador als borns de cada receptor important (motors grans amb funcionament continu, transformadors, làmpades de descàrrega). Es connecta i es desconnecta amb el receptor, i és la més eficaç, perquè el corrent reactiu només circula pel tros de cable entre el condensador i el receptor. La **compensació en grup** posa una bateria a cada quadre secundari per a un conjunt de receptors semblants que funcionen alhora. La **compensació central** posa una sola bateria al quadre general, i és la més barata i la que aprofita millor la potència instal·lada perquè no tots els receptors funcionen a la vegada, però no descarrega els cables interiors. Totes tres es poden combinar.

Com que la càrrega d'una fàbrica canvia al llarg del dia, les bateries centrals són **automàtiques**: un **regulador de reactiva** mesura el cos φ i connecta o desconnecta esglaons de condensadors amb contactors. A les instal·lacions amb molts variadors de freqüència i rectificadors, els condensadors poden entrar en **ressonància** amb la inductància de la xarxa a la freqüència d'un harmònic (el 5è, a 250 Hz, o el 7è) i amplificar-lo; per això s'instal·len **bateries amb filtres de rebuig** (una bobina en sèrie amb cada esglaó, sintonitzada per sota del 5è harmònic). Les grans instal·lacions i la mateixa xarxa fan servir també **compensadors electrònics** (SVC i STATCOM) i, històricament, **compensadors síncrons** (motors síncrons sobreexcitats).

**Dues precaucions.** Un condensador desconnectat pot quedar **carregat**: per això tots porten resistències de descàrrega que en baixen la tensió a un valor segur en pocs minuts (la IEC 60831-1 fixa 75 V en 3 minuts), i el REBT ho exigeix als condensadors de les làmpades de descàrrega (ITC-BT-44). I en la compensació individual de motors, si el condensador és massa gran, quan el motor es desconnecta i continua girant per inèrcia pot **autoexcitar-se** i generar sobretensions: es recomana que la $Q_C$ no passi del 90 % de la reactiva del motor en buit.

::: {custom-style="Alerta"}
**⚠ No diguis** que la correcció «redueix el consum» del motor: la potència activa és la mateixa, i el motor funciona igual. El que baixa és el **corrent de línia**, les **pèrdues** a la instal·lació i a la xarxa, i la **factura de la reactiva**. Tampoc no diguis que l'objectiu és cos φ = 1 sempre: la sobrecompensació també és un problema.
:::

## 6.4 Preguntes probables del tribunal

![](img/preguntes.png){width=16.5cm}

**«Què passa si es posa massa condensador?»** La instal·lació queda **capacitiva**: el corrent torna a pujar (ara avançat), la tensió de la instal·lació augmenta, sobretot en hores de poca càrrega, i, tot i que avui la capacitiva no es factura, el distribuïdor pot exigir-ne la desconnexió. Per això els reguladors automàtics treballen per esglaons i les bateries fixes es dimensionen per a la càrrega mínima, no per a la màxima.

**«Un motor síncron pot corregir el factor de potència?»** Sí: si se'l **sobreexcita**, absorbeix corrent avançat i es comporta com un condensador. Si treballa en buit, només per fer reactiva, s'anomena **compensador síncron**. Ara tornen a instal·lar-se a les xarxes amb molta renovable, perquè a més de reactiva aporten inèrcia, que és el que els inversors no donen.

**«Per què una llar no paga la reactiva?»** Perquè els receptors domèstics tenen un FP raonablement alt, la potència és petita i el cost de mesurar-la i facturar-la a milions de clients no compensaria. El comptador digital, però, ja la registra, i la normativa podria canviar. Per sobre dels 15 kW, el recàrrec és el que fa rendible instal·lar la bateria.

**«Un condensador millora el FP d'un carregador de mòbil?»** No. El problema d'aquests aparells no és el desfasament sinó la **distorsió**: absorbeixen el corrent en pics. Un condensador pot fins i tot empitjorar-ho, perquè amb els harmònics pot entrar en ressonància. La solució és un filtre o una etapa de **PFC activa** dins de l'aparell (apartat 3.2).

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un taller de Caldes de Montbui, amb una potència contractada de més de 15 kW, té un motor trifàsic que absorbeix 15 kW de la xarxa de 400 V, 50 Hz, amb un cos φ de 0,75 (inductiu). Calcula Q, S i el corrent de línia. Calcula la bateria de condensadors en triangle per portar el cos φ a 0,95, i compara el corrent, les pèrdues a la línia i el recàrrec mensual abans i després si el motor treballa 400 h al mes.
:::

**Abans:** $\tan\varphi=\tan(\arccos0{,}75)=0{,}882$ $\;\;;\;\;$ $Q=15\cdot0{,}882=13{,}2$ kvar $\;\;;\;\;$ $S=\dfrac{15}{0{,}75}=20$ kVA $\;\;;\;\;$ $I=\dfrac{20\,000}{\sqrt3\cdot400}=28{,}9$ A.

**Bateria:** $\tan\varphi'=\tan(\arccos0{,}95)=0{,}329$ $\;\;;\;\;$ $Q_C=15\,(0{,}882-0{,}329)=8{,}3$ kvar. En triangle, cada condensador rep 400 V: $C=\dfrac{8\,300}{3\cdot314{,}2\cdot400^2}=55\ \mu$F per fase (en estrella en caldrien 165 μF).

**Després:** $Q'=13{,}2-8{,}3=4{,}9$ kvar $\;\;;\;\;$ $S'=\dfrac{15}{0{,}95}=15{,}8$ kVA $\;\;;\;\;$ $I'=\dfrac{15\,789}{\sqrt3\cdot400}=22{,}8$ A. El corrent baixa un 21 % i les pèrdues a la línia baixen al $(0{,}75/0{,}95)^2=62$ %.

![](img/exemple.png){width=16.5cm}

**Factura (un mes, 400 h).** Energia activa: $E_a=15\cdot400=6\,000$ kWh. Reactiva abans: $E_r=13{,}2\cdot400=5\,291$ kvarh. Excés: $5\,291-0{,}33\cdot6\,000=3\,311$ kvarh, i com que el cos φ és inferior a 0,80, el preu és el més alt: $3\,311\cdot0{,}062332\approx206$ €/mes. Després: $E_r=4{,}93\cdot400=1\,972$ kvarh, que és menys que $0{,}33\cdot6\,000=1\,980$: **0 €** (càlcul propi amb els preus de la CNMC vigents el 2026, suposant que les hores no són del període P6).

::: {custom-style="Clau"}
**★ Conclusió:** la P no canvia (15 kW abans i després); el condensador només aporta la reactiva que abans portava la xarxa. Es comprova amb Boucherot ($13{,}2-8{,}3=4{,}9$ kvar) i amb el triangle ($\sqrt{15^2+4{,}9^2}=15{,}8$ kVA). El mateix motor fa la mateixa feina amb un 21 % menys de corrent, un 38 % menys de pèrdues a la línia i sense recàrrec.
:::

**Variant per a l'ESO: el comptador no ho veu tot.** Un aparell connectat a 230 V absorbeix 2 A amb un cos φ de 0,5. La companyia ha de portar-hi $230\cdot2=460$ VA, però l'aparell només converteix en treball $460\cdot0{,}5=230$ W. Si poséssim un condensador que portés el cos φ a 1, el corrent baixaria a 1 A amb la mateixa feina. Amb una calculadora i el dibuix del triangle sobre paper quadriculat (3 quadrets de P i 4 de Q fan 5 de S), l'alumnat de 4t entén el concepte sense trigonometria.

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El tema avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Recàrrec per reactiva | Subministraments **> 15 kW**; excés sobre el **33 %** de l'activa (cos φ < 0,95), per període, excepte P6 | CNMC, Circular 3/2020 (mod. Circular 1/2025) |
| Preus de la reactiva | **0,041554 €/kvarh** (0,80 ≤ cos φ < 0,95) · **0,062332 €/kvarh** (cos φ < 0,80) · capacitiva: 0 € | Iberdrola i Roams, preus vigents (2026) |
| Enllumenat | cos φ de cada punt de llum **≥ 0,90**; càrrega mínima de les làmpades de descàrrega: **1,8 ×** la potència en W | REBT, ITC-BT-09 i ITC-BT-44 (RD 842/2002) |
| LED de xarxa | factor de desplaçament ≥ 0,5 (5-10 W), ≥ 0,7 (10-25 W), **≥ 0,9 (> 25 W)** | Reglament (UE) 2019/2020 |
| Xarxa de BT | **230/400 V**, 50 Hz, trifàsica amb neutre | REBT (RD 842/2002) i UNE-EN 60038 |
| Descàrrega de condensadors | ≤ **75 V** en 3 minuts després de desconnectar | IEC 60831-1 |

![](img/escala_potencies.png){width=16.5cm}

**Un debat actual: qui ha de controlar la reactiva?** Amb milers d'inversors fotovoltaics, bateries i carregadors de vehicles connectats a la xarxa, la reactiva ja no és només un problema de les fàbriques. Els inversors moderns poden injectar o absorbir reactiva a voluntat i ajudar a controlar la tensió, i el 2026 l'operador del sistema ha començat a retribuir i a penalitzar el **servei de control de tensió** (CNMC, informe de seguiment del control de tensió, 2026). Uns defensen que tots els generadors distribuïts hi participin obligatòriament, perquè tenen la capacitat sense cost afegit; altres adverteixen que fer-ho redueix la potència activa que poden donar els inversors i que la complexitat de la regulació no compensa en instal·lacions petites. És un bon debat per a 2n de batxillerat.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 171/2022, **Tecnologia i Enginyeria II**, CE4: circuits de corrent altern i potències; a l'ESO, la factura i el consum) → la SA «Qui paga la potència que no treballa?» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: solucions tecnològiques amb fonaments d'electricitat (crit. 3.1); consum i eficiència | Potència i energia elèctrica, lectura del consum, ús responsable de l'energia |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en instal·lacions i en l'estalvi energètic | Instal·lacions de l'habitatge, **factura elèctrica** i potència contractada |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4, criteri 4.3** (circuits de CC) | Base: potència en CC, energia i rendiment |
| **Tecnologia i Enginyeria II, 2n de batx.** | **CE4**, amb criteris de 2n (comprova'n el número) | Bloc *Sistemes elèctrics i electrònics*: **circuits de corrent altern**, **potències** i **factor de potència**, càlcul i simulació |

**Interdisciplinarietat:** Matemàtiques (trigonometria i teorema de Pitàgores a 4t; funcions trigonomètriques, nombres complexos i la identitat del producte de sinus a batxillerat), Física (inducció i camp elèctric) i Economia (la factura com a context). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «Qui paga la potència que no treballa?» ★

::: {custom-style="Clau"}
**★ Repte (2n de batxillerat, Tecnologia i Enginyeria II, 7 sessions):** una empresa d'un polígon industrial de Caldes de Montbui rep cada mes un recàrrec per energia reactiva. L'alumnat ha d'esbrinar d'on ve, mesurar el comportament de diversos receptors, dimensionar la bateria de condensadors i presentar a l'empresa una proposta amb l'estalvi previst.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Una factura real (anonimitzada) amb kWh, kvarh i el recàrrec. Per què es paga una energia que «no es fa servir»? Predicció escrita | Concepcions prèvies, context |
| 2 Investigació | Mesurar U, I, P i cos φ de receptors (estufa, LED, motor petit, fluorescent amb reactància) amb un mesurador d'endoll; calcular S i Q | CE4. Triangle de potències |
| 3 Model | Full de càlcul: dades de la factura → cos φ mitjà, excés de kvarh i € → $Q_C$ i C necessaris | Boucherot, $Q_C=P(\tan\varphi-\tan\varphi')$ |
| 4 Prova | Al laboratori, a 24 V CA (transformador de seguretat): bobina amb nucli + condensadors en paral·lel. Mesurar el corrent abans i després. Simulació amb Falstad | Correcció, mesura |
| 5 Informe | Proposta tècnica i econòmica (bateria, tipus de compensació, amortització) presentada a l'empresa | Comunicació, sostenibilitat |

**Avaluació:** rúbrica de la CE4 (mesura, càlcul, interpretació i justificació de la proposta), diari de laboratori amb les prediccions i les mesures, i coavaluació de l'informe. La prova objectiva és que el corrent mesurat a la fase 4 baixi el que el model preveu (±10 %). **DUA:** guia de mesura amb fotos, plantilla de full de càlcul amb les fórmules a la vista com a bastida, triangle dibuixat a escala per a qui no domini la trigonometria i producte final escrit, oral o en vídeo. Per a l'alumnat d'alt rendiment: estudiar per què el FP d'un carregador de mòbil no millora amb un condensador (harmònics). **Context local:** el teixit industrial del Vallès Oriental, i l'empresa real si se'n troba una de col·laboradora, donen sentit al repte i connecten amb la FP del mateix institut.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** les mesures a **230 V** només amb aparells comercials tancats (mesuradors d'endoll); mai muntatges oberts a la xarxa. Els muntatges de correcció, a **molt baixa tensió** (≤ 24 V CA amb transformador de seguretat) o simulats. Els **condensadors poden quedar carregats**: es descarreguen amb una resistència abans de tocar-los, i es fan servir condensadors no polaritzats i amb una tensió nominal adequada. **Marc:** Llei 31/1995, RD 614/2001 (risc elèctric), REBT (ITC-BT-44) i normes d'aula-taller (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
En corrent altern, la potència té tres cares. La **P** fa la feina i es paga en kWh; la **Q** és l'energia que bobines i condensadors agafen i tornen, imprescindible però improductiva; i la **S** és la que la xarxa ha de transportar i la que dimensiona les instal·lacions. El **cos φ** diu quina part de la S s'aprofita. En **trifàsica**, tot es multiplica per $\sqrt3$ amb els valors de línia. Un cos φ baix vol dir més corrent, més pèrdues i recàrrec, i es corregeix amb **condensadors en paral·lel** calculats amb $Q_C=P(\tan\varphi-\tan\varphi')$ i col·locats tan a prop del receptor com sigui raonable.
:::

A l'aula, el tema és l'oportunitat de passar de la fórmula a la factura: entendre que una part de l'energia que circula no es fa servir, mesurar-la i decidir com evitar-la. És eficiència energètica de veritat, amb números que una empresa entén. Connecta amb els temes 54 (CA i fasors), 55 (impedàncies i ressonància), 53 (habitatge i potència contractada), 42 (mesura), 49 (motors i arrencada Y-Δ) i 1-3 (energia i xarxa).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** Circular 3/2020 de la CNMC, de peatges de transport i distribució, modificada per la Circular 1/2025 (BOE, 5-2-2025) · Iberdrola, *Energia reactiva* (preus regulats) i Roams, *Energía reactiva en la factura* (2026) · CNMC, *Informe de seguiment del control de tensió, abril-juny 2026* (IS/DE/036/26) · RD 842/2002 (REBT), ITC-BT-09 i ITC-BT-44 · Reglament (UE) 2019/2020, d'ecodisseny de fonts de llum · IEC 60831-1, condensadors de potència en paral·lel · UNE-EN 60038, tensions normalitzades · Llei 31/1995 i RD 614/2001 · Decret 175/2022 i Decret 171/2022.

**Llibres:** Fraile Mora, *Circuitos eléctricos* i *Máquinas eléctricas* (Pearson / McGraw-Hill) · Castejón i Santamaría, *Tecnología eléctrica* (McGraw-Hill) · Edminister i Nahvi, *Circuitos eléctricos* (Schaum) · Alexander i Sadiku, *Fundamentos de circuitos eléctricos* (McGraw-Hill) · catàlegs tècnics de correcció del factor de potència (Circutor, Schneider Electric) · llibres de text de Tecnologia i Enginyeria II · TERMCAT, *Diccionari d'electrotècnia*.

**Recursos per a l'aula:** simulador de circuits de Falstad · PhET Colorado, *Circuit Construction Kit: AC* · full de càlcul de la factura · mesuradors de potència d'endoll i pinça vatimètrica.

**Material base:** Oposinet T1/Tema 56 (estructura completa amb trifàsica i mesura), contrastat amb T4/Tema 56 (tipus de compensació, autoexcitació, lluminàries) i T5/Tema 56 (Boucherot i mesura de l'energia); consultats T2/56A, T3 i T6.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «La potència total és igual al producte de la tensió per la intensitat (en forma vectorial)» (T1) | $\mathbf S=\mathbf U\,\mathbf I^{*}$: cal el **conjugat** del corrent |
| La reactiva «no produeix cap efecte útil» i és energia perduda (T1) | No fa treball, però és **imprescindible** per magnetitzar motors i transformadors, i **no es perd**: s'intercanvia |
| Xarxa de **380/220 V** i motor de «380 V» (T4) | **400/230 V** des de la UNE-EN 60038 i el REBT del 2002 |
| Compensació en grup «per a làmpades de descàrrega» amb cebadors (T4) | Avui l'enllumenat és LED amb driver electrònic; el que importa és el FP real i els harmònics |
| Unitats «Kvar», «KVA» (T4) | **kvar** i **kVA** (k minúscula) |
| Mètode d'Aron per a sistemes «tant equilibrats com desequilibrats», sense matisos (T1) | Correcte per a P en **tres fils**; per a Q cal equilibri, i amb quatre fils desequilibrats no serveix |
| P₁ > P₂ «vol dir inductiu» sense condicions (T1) | Depèn de l'**ordre de fases** i de com es connecten els vatímetres |
| Penalitzacions i bonificacions per cos φ < 0,90 (temaris antics, tarifes integrals) | Avui: recàrrec per sobre del 33 % (cos φ < 0,95), > 15 kW, CNMC |
| «El factor de potència és el cos φ» sempre (tots) | Només amb ones **sinusoïdals**; amb harmònics, $FP=\cos\varphi_1\cdot I_1/I$ |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **54 Lleis dels circuits** | p(t) en R, L i C (2) · potència complexa (3.1) |
| **55 Circuits** | Boucherot com a alternativa a associar impedàncies (3.3) · ressonància de corrents i compensació (6.2) |
| **53 Instal·lacions d'habitatge** | Potència contractada, comptador digital (5) · ITC-BT-44 (6.3) |
| **42 Mesura** | Vatímetre, varímetre, Aron i analitzador de xarxa (5) |
| **48-49 Màquines** | Estrella-triangle i $P_\Delta=3P_Y$ (4.3) · cos φ del motor segons la càrrega (3.2) · autoexcitació (6.3) |
| **1-3 Energia** | Trifàsica i transport (4.1) · control de tensió i renovables (8) · pèrdues i cos φ (6.1) |
| **Comú del bloc I** | Encaix al currículum (9.1) · bibliografia (11) · infografies del triangle, la trifàsica i la correcció |
