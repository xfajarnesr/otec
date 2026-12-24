# Tema 61 · Dossier de consulta

*Circuits hidràulics i pneumàtics: elements components i circuits típics de potència i control · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «P-A-O-V-A-C-S».** **P**rincipis (Pascal i els gasos) → **A**ire (compressor i tractament) → **O**li (grup hidràulic) → **V**àlvules (com es llegeixen) → **A**ctuadors (el cilindre) → **C**ircuits típics → **S**eqüències (cascada i GRAFCET). És el mateix camí que fa l'energia: es genera, es prepara, es dirigeix i acaba fent força.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un fluid a pressió transporta energia i informació.* Tots els circuits de fluids tenen les mateixes quatre parts: **generar** la pressió (compressor o bomba), **preparar** el fluid (filtres, regulador, dipòsit), **dirigir-lo** (vàlvules) i **convertir-lo en treball** (cilindres i motors). La **pneumàtica** fa servir aire: és ràpida, neta i barata d'instal·lar, però fa poca força. La **hidràulica** fa servir oli: fa molta força amb poc volum i és precisa, però és més cara i bruta.
:::

La **pneumàtica** és la tècnica que fa servir l'aire comprimit per transmetre energia i fer treball, i l'**oleohidràulica** (o simplement hidràulica) fa el mateix amb un líquid, gairebé sempre oli mineral. Totes dues són **tècniques de transmissió de potència per fluids**: no produeixen energia, la transporten des d'un motor elèctric o tèrmic fins al punt on cal fer força. També transporten **informació**: un senyal de pressió pot pilotar una vàlvula, i amb vàlvules es poden fer funcions lògiques i automatismes sencers sense cap component elèctric.

Les trobem a la indústria (manipulació, embalatge, premses, injecció de plàstic), al transport (frens d'aire, portes d'autobús, tren d'aterratge), a l'obra pública (excavadores, grues) i al taller (gats, eines pneumàtiques).

![](img/mapa.png){width=16.5cm}

**Una mica d'història.** El principi de **Pascal** és del segle XVII. **Joseph Bramah** va patentar la premsa hidràulica el 1795. L'aire comprimit es va fer industrial amb les perforadores del **túnel del Fréjus** (Mont Cenis), acabat el 1871. A mitjan segle XX la pneumàtica es va convertir en la tècnica de l'automatització de baix cost, amb lògica de vàlvules. Des dels anys setanta, l'**autòmat programable** (PLC) fa el control i les vàlvules només fan la potència: és l'**electropneumàtica** i l'**electrohidràulica** d'avui.

![](img/comparativa.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** L'aire comprimit és una de les energies més cares de la fàbrica. A la Unió Europea consumeix al voltant del **10 % de l'electricitat industrial**, més de **80 TWh l'any**, i s'hi podria estalviar de manera rendible **més del 30 %** (Radgen i Blaustein, Fraunhofer ISI, 2001). Per fer 1 kWh de treball amb un motor d'aire cal subministrar **7-8 kWh elèctrics** al compressor, i el rendiment global d'una instal·lació típica és del **10-15 %**. Les **fuites** se'n porten sovint el **20-30 %** (US DOE, 2004). Per això avui la pregunta no és només «com funciona», sinó **quan convé** l'aire, quan l'oli i quan un actuador elèctric.
:::

**Relació amb el currículum.** El tema és saber explícit de Tecnologia de 4t d'ESO i de Tecnologia i Enginyeria II de batxillerat, i a 1r-3r d'ESO hi entra a través dels mecanismes i de les maquetes. En parlem a l'apartat 11.

# ![](img/ic_mesura_D.png){height=0.55cm} 2 · Principis físics ★

::: {custom-style="Clau"}
**★ En una línia:** la pressió és força per unitat de superfície, $p=F/S$; en un fluid en repòs es transmet **igual a tots els punts** (Pascal), i per això un cilindre gran fa més força que un de petit. El cabal i la velocitat van lligats per $Q=A\,v$, i la potència del fluid és $P=p\,Q$. L'aire, a més, es comprimeix segons la llei dels gasos.
:::

## 2.1 Pressió i unitats

$$p=\frac{F}{S} \;;\;\; 1\ \text{bar}=10^5\ \text{Pa} \;;\;\; 1\ \text{atm}=1{,}013\ \text{bar} \;;\;\; 1\ \text{psi}\approx 6{,}9\ \text{kPa}$$

A la indústria es treballa amb **pressió relativa** (la que marca el manòmetre, per sobre de l'atmosfèrica). En els càlculs de gasos cal la **pressió absoluta**: $p_{abs}=p_{rel}+p_{atm}$. Una xarxa a «6 bar» té uns 7 bar absoluts.

::: {custom-style="Alerta"}
**⚠** Els temaris antics donen la pressió en **kg/cm²** i la potència en **CV**. Fes servir el SI: bar o MPa, i kW. Per fer-te una idea, 1 kgf/cm² ≈ 0,98 bar.
:::

## 2.2 Principi de Pascal i multiplicació de la força ★

La pressió que s'exerceix sobre un fluid tancat es transmet amb la mateixa intensitat a tots els punts del fluid i a les parets del recipient. Si dos èmbols de seccions $A_1$ i $A_2$ comparteixen el mateix fluid:

$$p=\frac{F_1}{A_1}=\frac{F_2}{A_2} \;;\;\; \frac{F_2}{F_1}=\frac{A_2}{A_1}=\left(\frac{D_2}{D_1}\right)^2 \;;\;\; A_1x_1=A_2x_2$$

![Premsa de Pascal: 200 N sobre un èmbol de Ø 20 mm aixequen 5.000 N en un de Ø 100 mm.](img/pascal.png){width=16.5cm}

La força es multiplica per la relació d'àrees, però el **volum desplaçat és el mateix**: l'èmbol gran es mou 25 vegades menys. El treball, $F_1x_1=F_2x_2$, es conserva (sense pèrdues). És el mateix principi que la palanca o la politja: **es guanya força i es perd recorregut**.

::: {custom-style="Memoria"}
**◆ Doble diàmetre, quàdruple força.** La força va amb el **quadrat** del diàmetre. Un cilindre de Ø 100 mm fa 4 vegades la força d'un de Ø 50 mm a la mateixa pressió.
:::

## 2.3 Cabal, continuïtat i potència

El **cabal** és el volum que passa per unitat de temps. Si el fluid no es comprimeix, el cabal es conserva al llarg del conducte (equació de continuïtat):

$$Q=A\,v \;;\;\; A_1v_1=A_2v_2 \;;\;\; P_{hid}=p\,Q \;;\;\; P_{motor}=\frac{p\,Q}{\eta_t}$$

Per això la **velocitat d'un cilindre la posa el cabal** ($v=Q/A$) i la **força la posa la pressió**. Un tub estret accelera el fluid i, segons **Bernoulli**, hi baixa la pressió: és l'**efecte Venturi**. El fregament dins dels tubs, els colzes i les vàlvules provoca **pèrdues de càrrega**: per això les canonades es dimensionen per una velocitat màxima del fluid.

**Com es dimensiona un tub.** La pèrdua de càrrega creix aproximadament amb el **quadrat de la velocitat**: si un tub fa la meitat de diàmetre, la secció es divideix per quatre, la velocitat es multiplica per quatre i les pèrdues, per molt més. Per això els fabricants donen velocitats orientatives. En oli: a l'**aspiració**, molt lenta (al voltant d'1 m/s), perquè la bomba no cavités; a la **pressió**, de 3 a 6 m/s, i al **retorn**, de 2 a 4 m/s. En una xarxa d'aire, la caiguda de pressió entre el compressor i l'últim consumidor s'intenta mantenir per sota d'unes dècimes de bar. Amb $Q=A\,v$ es dimensiona el tub: per portar 20 L/min d'oli a 4 m/s cal una secció de $3{,}33\cdot10^{-4}/4\approx8{,}3\cdot10^{-5}$ m², és a dir, un diàmetre interior d'uns 10 mm. A l'aspiració, a 1 m/s, en caldrien uns 21 mm: per això el tub d'aspiració d'una bomba sempre és el més gruixut.

::: {custom-style="Memoria"}
**◆ «Aspiració lenta, pressió ràpida».** A l'aspiració l'oli s'ha de moure a poc a poc (≈ 1 m/s) perquè no faci bombolles de vapor (**cavitació**), que fan soroll i es mengen la bomba. És un detall que el tribunal agraeix.
:::

## 2.4 L'aire com a gas ideal

$$p_1V_1=p_2V_2\ (T\ \text{constant}) \;;\;\; \frac{V_1}{T_1}=\frac{V_2}{T_2}\ (p\ \text{constant}) \;;\;\; \frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}$$

La primera és la llei de **Boyle-Mariotte**, i totes treballen amb pressions i temperatures **absolutes** (K). L'aire es mesura sovint com a **aire lliure** (a pressió atmosfèrica): un litre d'aire a 6 bar relatius conté uns 6,9 litres d'aire lliure. Quan es comprimeix l'aire, s'escalfa; quan es refreda, la humitat que portava es **condensa**. Per això cal assecar-lo i purgar-lo.

::: {custom-style="Alerta"}
**⚠** Els temaris creuen els noms de les lleis a pressió i a volum constants (Charles i Gay-Lussac), i cada llibre els reparteix d'una manera. Al tribunal, escriu l'equació i digues la condició («a pressió constant…»): així no t'hi equivoques.
:::

## 2.5 L'oli: viscositat

La **viscositat** és la resistència interna del fluid a lliscar. Avui es classifica amb el grau **ISO VG** (ISO 3448): el número és la viscositat cinemàtica a 40 °C en mm²/s (cSt). Un oli hidràulic típic és un ISO VG 32, 46 o 68. L'**índex de viscositat** mesura com varia la viscositat amb la temperatura: com més alt, més estable. Un oli massa fluid fa fuites internes; un de massa viscós augmenta les pèrdues i escalfa. Els graus **Engler** dels temaris antics i les classes **SAE** (que són de motor i de transmissions) no són les que fa servir la hidràulica industrial.

# ![](img/ic_vent_D.png){height=0.55cm} 3 · Producció i tractament de l'aire comprimit

::: {custom-style="Clau"}
**★ En una línia:** el **compressor** aspira aire i el comprimeix; el **refrigerador** el refreda i en condensa l'aigua; el **dipòsit** l'acumula; l'**assecador** i els **filtres** el netegen; la **xarxa** el reparteix, i a peu de màquina la unitat **FRL** el filtra, en regula la pressió i, si cal, el lubrica.
:::

![](img/aire.png){width=16.5cm}

## 3.1 Compressors

| Tipus | Com funciona | Quan es fa servir |
|----------------|--------------------------------------|----------------------------|
| **Alternatiu de pistó** | Biela-manivela; una etapa (fins a ~10 bar) o dues amb refrigeració intermèdia | Tallers i consums intermitents; barat |
| **Rotatiu de cargol** | Dos rotors helicoidals que engranen | Indústria, servei continu; cabal uniforme i poc soroll |
| **Rotatiu de paletes** | Rotor excèntric amb paletes | Cabals petits i mitjans; silenciós |
| **De membrana** | Una membrana fa de pistó, sense contacte amb l'oli | Aire o gasos molt nets (laboratori, sanitari) |
| **Dinàmics** (turbocompressors radials i axials) | Acceleren l'aire i el frenen en un difusor | Cabals molt grans a pressions moderades |

Un compressor es defineix pel **cabal d'aire lliure** que dona (L/min o m³/min) i per la **pressió** final. Es regula per tot-o-res amb un pressòstat, per càrrega i buit o, avui, amb **variador de velocitat**, que és la regulació més eficient quan el consum varia.

## 3.2 Del compressor a la màquina

**Refrigerador posterior.** És un intercanviador aire-aire o aire-aigua que refreda l'aire calent del compressor; en refredar-se, condensa la major part de l'aigua, que es purga.

**Dipòsit.** Acumula aire, esmorteeix les pulsacions dels compressors de pistó, cobreix les puntes de consum i evita que el compressor arrenqui contínuament; també refreda i decanta. Porta **vàlvula de seguretat**, **manòmetre** i **purga**. És un equip a pressió i se li apliquen les inspeccions del **Reglament d'equips a pressió** (RD 809/2021, en vigor des del 2 de gener de 2022), que va substituir el de 2008.

**Assecador.** Pot ser **frigorífic** (refreda l'aire fins a pocs graus per condensar-ne l'aigua) o **d'adsorció** (un dessecant reté el vapor; aconsegueix aire molt sec).

**Xarxa de distribució.** Es fa sovint en **anell**, perquè l'aire arribi per dos camins i caigui menys la pressió, amb una **lleugera inclinació** cap a punts de purga i amb les preses **per dalt** de la canonada, perquè no s'hi escoli l'aigua. Es fa d'acer galvanitzat, coure, alumini o polímers tècnics, amb racords ràpids.

**Unitat de manteniment (FRL).** És el darrer filtre abans de la màquina: **filtre** (partícules i condensat, amb purga), **regulador** (manté la pressió de treball constant, sovint a 6 bar, encara que la xarxa en tingui més) amb **manòmetre**, i **lubricador** (afegeix una boira d'oli).

::: {custom-style="Memoria"}
**◆ Els tres enemics de l'aire comprimit: aigua, brutícia i oli.** El refrigerador i l'assecador treuen l'aigua, els filtres treuen la brutícia i l'oli. La puresa de l'aire es classifica per classes de partícules, aigua i oli amb la norma **ISO 8573-1**.
:::

::: {custom-style="Alerta"}
**⚠** No diguis que el lubricador és obligatori. Molts components actuals porten **lubricació de per vida** i, si un dia es lubrica l'aire, després ja cal fer-ho sempre, perquè l'oli s'emporta el greix original. A la indústria alimentària o farmacèutica l'aire ha de ser sense oli.
:::

## 3.3 Quant costa una fuita: el segon exemple ★

L'aire comprimit és invisible i no fa brutícia quan s'escapa, i per això les fuites es toleren molt més que un degoteig d'oli. Però es pot quantificar. Segons un fabricant de compressors, **un sol forat de 3 mm a 7 bar perd uns 11 L/s d'aire** i malbarata uns **35.000 kWh l'any**, perquè la fuita no s'atura quan s'acaba el torn (Atlas Copco, 2025).

![](img/fuita.png){width=16.5cm}

::: {custom-style="Exemple"}
**▶ Exemple 2 (batxillerat).** Comprova la dada anterior i calcula'n el cost. Suposa que el compressor consumeix **0,11 kWh per m³ d'aire lliure** (un valor habitual per a un compressor de cargol a 7 bar), que la xarxa està en pressió 8.000 hores l'any i que l'electricitat costa 0,15 €/kWh.
:::

El cabal perdut és $11\ \text{L/s}\cdot3.600=39{,}6\ \text{m}^3/\text{h}$. La potència elèctrica que s'hi gasta és $39{,}6\cdot0{,}11\approx4{,}4$ kW: un motor de 4 kW funcionant tot l'any només per alimentar un forat. L'energia anual és $4{,}4\cdot8.000\approx35.000$ kWh, i el cost, uns **5.200 € l'any**. Com que el cabal que passa per un orifici és proporcional a la seva **àrea**, un forat d'1 mm perd unes nou vegades menys: uns 1,2 L/s, que el mateix fabricant xifra en 300-400 € l'any. Festo dona un ordre de magnitud semblant: gairebé 180 € l'any per una fuita d'1 mm a 6 bar (Festo, 2024).

::: {custom-style="Clau"}
**★ Conclusió de l'exemple:** **una fuita de 3 mm costa com un motor de 4 kW encès tot l'any**. Les mesures més rendibles són buscar-les (per ultrasons o amb aigua i sabó), reparar-les i **no pujar la pressió** per compensar-les: cada bar de més augmenta el consum del compressor un **6-8 %** (Festo, 2024; Atlas Copco, 2025).
:::

**Per què pujar la pressió és un mal remei.** Davant d'una màquina que «no arriba», el primer impuls és pujar el pressòstat del compressor. Però això augmenta el consum de tota la xarxa i, a més, fa que **totes les fuites perdin més aire**, perquè el cabal que surt per un forat creix amb la pressió. La solució correcta és buscar la caiguda de pressió (un filtre brut, un tub massa estret, una mànega llarga) i corregir-la al lloc on és.

# ![](img/ic_gota_D.png){height=0.55cm} 4 · El grup hidràulic i el fluid ★

::: {custom-style="Clau"}
**★ En una línia:** un **motor** mou la **bomba**, que aspira oli del **dipòsit** i l'envia al circuit; una **vàlvula limitadora** protegeix la instal·lació, el **distribuïdor** envia l'oli al **cilindre** i l'oli torna al dipòsit per la canonada de retorn. La hidràulica treballa en **circuit tancat**.
:::

![](img/hidraulic.png){width=16.5cm}

## 4.1 Bombes

Les bombes hidràuliques són **volumètriques**: a cada volta desplacen un volum fix $V_g$ (la cilindrada), i el cabal és $Q=V_g\,n\,\eta_v$. **La bomba no fa pressió, fa cabal**: la pressió apareix quan el cabal troba una resistència, que és la càrrega del cilindre. Si el cilindre arriba al final i no hi ha cap sortida, la pressió pujaria fins a trencar alguna cosa; per això la **limitadora** és obligatòria.

![](img/grup_hidraulic.png){width=16.5cm}

**D'engranatges** (externs o interns): barates i robustes, de cabal fix, per a pressions mitjanes. **De paletes**: silencioses i de cabal molt uniforme; n'hi ha de cabal variable. **De pistons** axials o radials: les de més pressió i millor rendiment, i les més cares; amb plat inclinat variable, permeten el **cabal variable** i la regulació per pressió, que estalvia molta energia.

## 4.2 Dipòsit, filtres, acumulador i conduccions

El **dipòsit** guarda l'oli, deixa separar l'aire i decantar la brutícia i dissipa calor. Com a regla pràctica, té entre **3 i 5 vegades el cabal per minut** de la bomba, i porta indicador de nivell, tap de respiració amb filtre i una paret que separa l'aspiració del retorn. Els **filtres** poden anar a l'aspiració, a la pressió o al retorn: la neteja de l'oli és la primera causa de vida o de mort d'una instal·lació. Si el dipòsit no basta, s'hi afegeix un **refrigerador** d'oli.

L'**acumulador** guarda oli a pressió comprimint un gas (nitrogen) dins una **bufeta** o darrere d'una membrana o d'un pistó. Serveix de reserva per a puntes de cabal, d'emergència si falla la bomba i d'esmorteïdor de cops d'ariet. Les canonades són d'acer sense soldadura, les **mànegues** (amb trenes d'acer) van on hi ha moviment i les **juntes** impedeixen les fuites.

**Fluids.** El més comú és l'oli mineral amb additius. On hi ha risc d'incendi (siderúrgia, mines) es fan servir **fluids difícilment inflamables**, com l'aigua-glicol, i on hi ha risc ambiental (agricultura, obra pública), **fluids biodegradables**. La classificació és a la norma ISO 6743-4.

::: {custom-style="Alerta"}
**⚠** Els acumuladors **queden carregats** quan s'atura la bomba: abans de desmuntar res, cal descarregar-los. I mai no es busca una fuita d'oli a pressió amb la mà: un raig fi d'oli pot **injectar-se a la pell**, i és una urgència quirúrgica.
:::

# ![](img/ic_valvula_D.png){height=0.55cm} 5 · Vàlvules i simbologia ★

::: {custom-style="Clau"}
**★ En una línia:** una vàlvula es dibuixa amb **una casella per posició**; a dins hi ha el camí del fluid i a fora, l'accionament. Es nomena per **vies/posicions** (3/2, 5/2, 4/3). El símbol és **funcional** (ISO 1219-1): diu què fa, no com és per dins.
:::

## 5.1 Com es llegeix un símbol ★

![](img/llegir_valvula.png){width=16.5cm}

Les regles de la norma **ISO 1219-1** són poques. Cada **quadrat** és una posició; les **fletxes** indiquen per on passa el fluid i en quin sentit; una **T** és una via tancada. Les **connexions** es dibuixen a la casella de **repòs**, que és la del costat de la molla. Per saber què passa en l'altra posició, cal imaginar que les caselles «llisquen» fins que la casella activa queda sobre les connexions. El **triangle** és un escapament (buit en pneumàtica, ple en hidràulica), i un **cercle amb un triangle** és una font de pressió.

**Numeració de les vies.** En pneumàtica es fan servir números (ISO 5599-3): **1** alimentació, **2** i **4** treball, **3** i **5** escapament, i **12** i **14** pilotatges (el **14** és el pilot que uneix l'1 amb el 4). En hidràulica i en esquemes antics surten lletres: **P** pressió, **A** i **B** treball, **T** retorn al dipòsit (R i S per als escapaments pneumàtics), i X, Y, Z per als pilotatges.

**Accionaments.** Poden ser **musculars** (polsador, palanca, pedal), **mecànics** (molla, tija, **rodet** de final de cursa), **pneumàtics o hidràulics** (pilotatge per pressió) i **elèctrics** (bobina: **electrovàlvula**), sovint combinats (servopilotatge). Una vàlvula és **monoestable** si una molla la torna al repòs, i **biestable** si es queda en l'última posició fins que rep l'ordre contrària: una vàlvula biestable és una **memòria**.

::: {custom-style="Memoria"}
**◆ «Primer les caselles, després les vies».** 5/2 vol dir 5 vies i 2 posicions. Les vies es compten en **una sola** casella. Una 3/2 **NT** (normalment tancada) no deixa passar l'aire en repòs; una **NO** (normalment oberta), sí.
:::

## 5.2 Tipus de vàlvules

![](img/valvules.png){width=16.5cm}

| Família | Vàlvules | Què cal dir |
|--------------|------------------------------------|------------------------------------------|
| **Distribuïdores** | 2/2, 3/2 NT/NO, 4/2, 5/2, 4/3 i 5/3 | La 3/2 mou un cilindre de simple efecte; la 5/2 (pneumàtica) i la 4/2 o 4/3 (hidràulica), un de doble efecte |
| **Centres de les 4/3** | Tancat, tàndem, obert, flotant | Centre **tancat**: bloqueja el cilindre. **Tàndem**: bloqueja el cilindre i envia la bomba al dipòsit **sense pressió** (no escalfa l'oli) |
| **De bloqueig** | Antiretorn, selectora (O), simultaneïtat (I), escapament ràpid | Són **funcions lògiques** amb aire: enllaç amb el tema 62 |
| **De cabal** | Estranguladora bidireccional i **unidireccional** (estrangulació + antiretorn) | Regulen la **velocitat** de l'actuador |
| **De pressió** | Limitadora (de seguretat), reductora o reguladora, de seqüència | La limitadora obre quan la pressió supera la tarada; la de seqüència dona pas a un segon moviment quan el primer ha fet pressió |
| **Temporitzadors** | Estrangulació + volum + 3/2 pilotada | El volum s'omple a poc a poc i, quan arriba a la pressió de commutació, la vàlvula canvia |

# ![](img/ic_pisto_D.png){height=0.55cm} 6 · Actuadors

::: {custom-style="Clau"}
**★ En una línia:** els **cilindres** transformen la pressió en moviment lineal i els **motors**, en gir. En un cilindre de doble efecte, l'avanç fa més força que el retorn perquè **la tija resta àrea**.
:::

![](img/cilindre.png){width=16.5cm}

$$F_{av}=p\,\frac{\pi D^2}{4}\,\eta \;;\;\; F_{ret}=p\,\frac{\pi\left(D^2-d^2\right)}{4}\,\eta \;;\;\; v=\frac{Q}{A}$$

El rendiment $\eta$ (0,85-0,95) recull el fregament de les juntes. Un cilindre té **camisa**, **culates**, **èmbol** amb juntes, **tija** amb rascador i, sovint, **amortiment** regulable al final de la cursa per evitar el cop.

**Tipus de cilindres.** De **simple efecte** (empeny en un sentit i torna amb molla o pel pes), de **doble efecte** (treballa en els dos sentits), de **doble tija** (la mateixa àrea i velocitat en els dos sentits), **tàndem** (dos èmbols en sèrie: el doble de força amb el mateix diàmetre), **telescòpic** (molta cursa amb poca longitud plegada: bolquets), **sense tija** (el carro llisca per la camisa: estalvia espai) i **giratori** (cremallera i pinyó o paleta). També són actuadors pneumàtics les **pinces** i les **ventoses**, que fan el buit per efecte Venturi.

**Motors.** N'hi ha d'engranatges, de paletes i de pistons, com les bombes, però funcionant a l'inrevés. Els motors pneumàtics mouen eines (trepants, claus d'impacte) i suporten bé les sobrecàrregues; els hidràulics donen molt parell a poca velocitat (cabrestants, rodes de maquinària).

**Com es tria un cilindre.** El procediment té quatre passos. Primer es calcula la **força necessària** i s'hi aplica un coeficient de càrrega: en moviments ràpids es fa treballar el cilindre al 50-70 % de la seva força teòrica, perquè una part de la pressió es gasta a accelerar la massa i a vèncer els fregaments. Segon, es tria el **diàmetre normalitzat** immediatament superior; la sèrie habitual (ISO 3320) és 8, 10, 12, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250 i 320 mm. Tercer, es comprova la **tija** a vinclament si la cursa és llarga. I quart, es calcula el **consum d'aire** o el **cabal d'oli** per saber si el compressor o la bomba hi arriben. Aquest ordre (força, diàmetre, vinclament, consum) és el que un tribunal espera sentir quan pregunta «com dimensionaries aquest cilindre?».

::: {custom-style="Alerta"}
**⚠** En cilindres llargs que empenyen, el que limita no és la pressió sinó el **vinclament de la tija** (càrrega crítica d'Euler, tema 43). I els cilindres pneumàtics **no s'aturen amb precisió a mig recorregut**: l'aire es comprimeix. Si cal posicionar, es fa servir hidràulica, un servopneumàtic o un actuador elèctric.
:::

# ![](img/ic_engranatge_D.png){height=0.55cm} 7 · Circuits típics de potència i control ★

::: {custom-style="Clau"}
**★ En una línia:** amb una desena d'esquemes es fan gairebé tots els automatismes: **mando directe** i **indirecte**, **regulació de velocitat**, funcions **O** i **I**, **retorn automàtic** amb final de cursa, **temporització** i **cicle continu**. En hidràulica s'hi afegeixen la **limitadora**, els **centres** de la 4/3, la **seqüència** i el **contrapès**.
:::

![](img/circuits.png){width=16.5cm}

## 7.1 Circuits pneumàtics

**Mando directe (a).** El polsador d'una 3/2 NT alimenta un cilindre de simple efecte; en deixar-lo anar, la molla el torna. Només serveix per a cilindres petits, perquè tot el cabal passa per la vàlvula de mando.

**Mando indirecte (b).** Els polsadors només piloten una vàlvula de **potència** gran (5/2 pilotada). Si la 5/2 és **biestable**, n'hi ha prou amb un impuls per a cada moviment: la vàlvula recorda l'ordre.

**Regulació de velocitat (c).** Es fa amb estranguladors unidireccionals. En els cilindres de doble efecte s'estrangula l'**aire que surt** (regulació a l'escapament): l'èmbol queda «entre dues pressions» i el moviment és més suau. En els de simple efecte només es pot estrangular l'entrada.

**Funcions lògiques.** Una **selectora** (O) permet manar un cilindre des de dos llocs. Una vàlvula de **simultaneïtat** (I) exigeix dues condicions alhora: per exemple, peça present **i** porta tancada, o el **mando bimanual** de les premses, que obliga a tenir les dues mans fora de la zona de perill.

**Retorn automàtic (d).** El polsador de marxa fa avançar el cilindre; quan la tija toca el **final de cursa a1**, aquest pilota l'altre costat de la 5/2 i el cilindre torna. Si en lloc del final de cursa hi posem un **temporitzador**, el cilindre torna al cap d'un temps; si hi posem una **vàlvula de seqüència**, torna quan ha fet una força determinada (premsar). Amb dos finals de cursa que es piloten mútuament s'obté el **cicle continu**, que s'atura amb una vàlvula de marxa i paro.

::: {custom-style="Memoria"}
**◆ «Força amb pressió, velocitat amb cabal, ordre amb vàlvula».** Si et demanen més força, toca la pressió o el diàmetre; si et demanen més velocitat, toca el cabal (l'estrangulador); si et demanen un altre moviment, toca la lògica de vàlvules o el programa.
:::

## 7.2 Circuits hidràulics

El circuit bàsic (apartat 4) ja inclou la **limitadora** i el **distribuïdor 4/3**. A partir d'aquí: el **centre tàndem** descarrega la bomba al dipòsit quan no es treballa, i l'oli no s'escalfa; la velocitat es regula a l'**entrada**, a la **sortida** o **en derivació** (aquesta última és la més eficient, però la menys precisa); la **vàlvula de seqüència** fa que un segon cilindre (premsar) no actuï fins que el primer (subjectar) ha arribat a una pressió; la **vàlvula de contrapès o de fre** impedeix que una càrrega vertical baixi sola o s'embali; el **circuit regeneratiu** envia l'oli de la cambra de la tija a la de l'èmbol per fer un avanç ràpid. Amb una **bomba de cabal variable** compensada per pressió, la bomba només dona el cabal que cal, i s'estalvia energia.

**Electropneumàtica i electrohidràulica.** Quan el control és elèctric, l'esquema es divideix en dos: l'**esquema de potència** (fluid: cilindres i electrovàlvules) i l'**esquema de mando** (polsadors, sensors, relés o PLC). Els finals de cursa passen a ser **sensors** (magnètics, inductius) i les vàlvules es munten en **illes de vàlvules** amb bus de camp.

## 7.3 Com es dissenya un circuit i on s'equivoca l'alumnat

![](img/disseny.png){width=16.5cm}

El mètode de disseny és sempre el mateix. Es comença per l'**actuador** (quin moviment, quina força, quina velocitat), es tria la **vàlvula de potència** que el mou (3/2 per a un simple efecte; 5/2 o 4/2 per a un doble efecte; 4/3 si s'ha d'aturar a mig camí en hidràulica), es decideixen els **accionaments** (manual, final de cursa, temporitzador, sensor) i al final es dibuixa l'**alimentació** (FRL o grup hidràulic) i els elements de **seguretat** (limitadora, bimanual, parada d'emergència). Dibuixar de dalt a baix, de l'actuador a la font, evita la majoria d'errors.

Els errors típics de l'alumnat són previsibles i convé tenir-los a punt per a l'apartat d'aula. **Connecten les vies a la casella equivocada** (les connexions van sempre a la casella de repòs). **Estrangulen l'entrada** d'un cilindre de doble efecte, i el moviment surt a batzegades. **Confonen el símbol de la limitadora amb el de la reductora**: la limitadora llegeix la pressió de l'entrada i desvia l'excés al dipòsit, i la reductora llegeix la de la sortida i la manté constant. I **dibuixen el final de cursa sense dir on és** de la tija: cada final de cursa s'ha de marcar sobre la cursa del cilindre (a0, a1) i, a més, a l'esquema de vàlvules. Una bona activitat és donar un esquema amb tres errors i demanar que els trobin.

# ![](img/ic_xip_D.png){height=0.55cm} 8 · Seqüències: diagrames, cascada i GRAFCET

::: {custom-style="Clau"}
**★ En una línia:** una seqüència es descriu amb **A+, B+, B−, A−** i es dibuixa amb el **diagrama espai-fase**. Si un pilot queda actiu quan ha d'actuar el contrari, hi ha un **senyal permanent** que bloqueja la vàlvula: es resol amb el **mètode de cascada** (pneumàtica pura) o amb un **GRAFCET** programat en un PLC.
:::

![](img/seq.png){width=16.5cm}

## 8.1 Nomenclatura i diagrames

Els cilindres s'anomenen **A, B, C…**; **A+** és la sortida de la tija i **A−** l'entrada. Els finals de cursa s'anomenen **a0** (A a dins) i **a1** (A a fora). El **diagrama espai-fase** representa l'estat de cada cilindre (0 o 1) en cada fase, i el **diagrama espai-temps** hi afegeix la durada real de cada moviment. Les normes de dibuix (ISO 1219-2) demanen els cilindres en horitzontal a dalt, les vàlvules de potència a sota i els senyals a baix, tot en posició de repòs. Els elements es numeren: als manuals clàssics, 1.0 el cilindre, 1.1 la seva vàlvula de potència i 1.2, 1.3… els senyals; la ISO 1219-2 actual fa servir codis com 1A1 (actuador), 1V1 (vàlvula) i 1S1 (sensor).

## 8.2 Senyals permanents i mètode de cascada ★

En la seqüència A+ B+ B− A−, el final de cursa **b0** dona l'ordre A−, però ja està trepitjat al començament, quan el cilindre A ha de sortir: la 5/2 d'A rep ordres contràries alhora i es bloqueja. A la de B li passa el mateix amb a1, que continua trepitjat quan B ha de tornar. El **mètode de cascada** ho resol tallant l'aire als senyals que no toquen. Els passos són aquests.

1. Es divideix la seqüència en **grups** perquè cap lletra hi surti dues vegades: A+ B+ / B− A−. És el mínim nombre de grups.
2. Es fan tantes **línies de pressió** com grups, i s'hi posen **grups − 1** vàlvules 5/2 de selecció connectades en cascada: només una línia té aire en cada moment.
3. El primer moviment de cada grup el dona directament la línia del grup (amb la vàlvula de **marxa** al primer).
4. Els finals de cursa s'alimenten de la línia del seu grup; l'últim de cada grup **canvia de grup**.

Per a seqüències llargues hi ha el mètode **pas a pas** (una memòria per fase) o, avui sobretot, el **PLC**.

**La cascada resolta per a A+ B+ B− A−.** És l'exemple que el tribunal pot demanar dibuixat a la pissarra. Hi ha dos grups (I: A+ B+; II: B− A−), per tant **dues línies** (L1 i L2) i **una sola vàlvula 5/2** de selecció. El cicle és aquest: el polsador de **marxa**, en sèrie amb **a0**, posa aire a L1. **L1** dona directament **A+**. Quan A arriba al final, **a1** (alimentat des de L1) dona **B+**. Quan B arriba, **b1**, que és l'últim senyal del grup I, **canvia la selectora a L2**. **L2** dona directament **B−**; quan B torna, **b0** (alimentat des de L2) dona **A−**, i quan A torna, **a0** queda a punt per a un nou cicle. Com que b0 i a1 només tenen aire quan la seva línia està activa, el senyal permanent desapareix.

![](img/cascada.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Regla de la cascada: «la línia mou el primer, el final de cursa mou el següent, l'últim canvia de línia».** Amb aquesta frase es reconstrueix qualsevol cascada de dos o tres grups.
:::

## 8.3 GRAFCET

El **GRAFCET** (gràfic funcional de control d'etapes i transicions, normalitzat a la IEC 60848) descriu un automatisme amb **etapes** (quadrats numerats; la inicial és doble) que tenen **accions** associades, i **transicions** (ratlles horitzontals) que porten una **receptivitat**: la condició per passar. Les regles d'evolució són cinc: la situació inicial són les etapes inicials actives; una transició es franqueja si l'etapa anterior és activa i la receptivitat és certa; franquejar-la activa les etapes següents i desactiva les anteriors; les transicions simultànies es franquegen alhora, i si una etapa s'ha d'activar i desactivar a la vegada, queda activa. El GRAFCET es pot passar directament a un programa de PLC en llenguatge **SFC**, un dels llenguatges de la IEC 61131-3 (tema 70).

::: {custom-style="Memoria"}
**◆ Cascada = tallar l'aire; GRAFCET = ordenar els estats.** Tots dos fan el mateix: que cada ordre només arribi quan toca.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 9 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un cilindre pneumàtic de doble efecte té **D = 50 mm**, tija **d = 20 mm** i cursa de 200 mm, treballa a **6 bar** relatius amb $\eta=0{,}9$ i fa 12 cicles per minut. **a)** Calcula'n les forces d'avanç i de retorn. **b)** Calcula'n el consum d'aire lliure. **c)** Una premsa ha de fer **50 kN**: quin diàmetre caldria en pneumàtica (6 bar, $\eta=0{,}9$) i en hidràulica (100 bar, $\eta=0{,}95$)? **d)** La bomba hidràulica dona 20 L/min a 100 bar amb un rendiment total de 0,85: quina potència ha de tenir el motor i a quina velocitat avança el cilindre?
:::

![](img/exemple.png){width=16.5cm}

**a) Forces.** Amb $A=\pi D^2/4=1{,}963\cdot10^{-3}$ m² i l'àrea anular $\pi(D^2-d^2)/4=1{,}649\cdot10^{-3}$ m²:

$$F_{av}=6\cdot10^{5}\cdot1{,}963\cdot10^{-3}\cdot0{,}9\approx1.060\ \text{N} \;;\;\; F_{ret}=6\cdot10^{5}\cdot1{,}649\cdot10^{-3}\cdot0{,}9\approx891\ \text{N}$$

**b) Consum d'aire.** Per cicle s'omplen les dues cambres: $V=(1{,}963+1{,}649)\cdot10^{-3}\cdot0{,}2=0{,}72$ L d'aire a 6 bar. Passat a aire lliure, amb pressions absolutes:

$$V_{lliure}=V\,\frac{p_{rel}+p_{atm}}{p_{atm}}=0{,}72\cdot\frac{7{,}013}{1{,}013}\approx5{,}0\ \text{L} \;;\;\; 12\ \text{cicles/min}\;\Rightarrow\;\approx60\ \text{L/min}$$

**c) Diàmetre per fer 50 kN.** De $F=p\,(\pi D^2/4)\,\eta$:

$$D=\sqrt{\frac{4F}{\pi\,p\,\eta}} \;;\;\; D_{pneu}=\sqrt{\frac{4\cdot5\cdot10^4}{\pi\cdot6\cdot10^5\cdot0{,}9}}\approx343\ \text{mm} \;;\;\; D_{hid}=\sqrt{\frac{4\cdot5\cdot10^4}{\pi\cdot10^7\cdot0{,}95}}\approx82\ \text{mm}$$

**d) Bomba i velocitat.** La potència hidràulica és $P=p\,Q=10^7\cdot\dfrac{20\cdot10^{-3}}{60}=3{,}33$ kW, i la del motor, $3{,}33/0{,}85\approx3{,}9$ kW. Amb el diàmetre normalitzat de 100 mm ($A=7{,}85\cdot10^{-3}$ m²), el cilindre fa 74,6 kN i avança a $v=Q/A=3{,}33\cdot10^{-4}/7{,}85\cdot10^{-3}\approx0{,}042$ m/s, és a dir, uns 4,2 cm/s.

::: {custom-style="Clau"}
**★ Conclusió:** per fer la mateixa força, l'oli a 100 bar necessita un cilindre **quatre vegades més estret** (unes disset vegades menys àrea) que l'aire a 6 bar. Però l'aire és ràpid: el cilindre pneumàtic fa un cicle cada cinc segons, mentre que l'hidràulic triga gairebé cinc segons a fer només l'avanç de 200 mm. **La pressió decideix la força; el cabal, la velocitat.**
:::

*Variant per a 3r d'ESO (braç hidràulic de xeringues):* una xeringa de Ø 12 mm empeny aigua cap a una de Ø 20 mm. Si l'alumne fa 10 N, la xeringa gran fa $10\cdot(20/12)^2\approx28$ N, però es mou 2,8 vegades menys. L'alumnat ho mesura amb un dinamòmetre i un regle, i descobreix Pascal i la conservació del treball.

# ![](img/ic_rellotge_D.png){height=0.55cm} 10 · Pneumàtica i hidràulica avui en xifres

![](img/xifres_avui.png){width=16.5cm}

L'aire comprimit és còmode, segur en atmosferes explosives i barat de comprar, però és **car de fer servir**. A la UE consumeix uns **80 TWh l'any**, el ~10 % de l'electricitat industrial, i s'hi podria estalviar més del 30 % amb mesures rendibles: reparar fuites, baixar la pressió de la xarxa, fer servir variadors, recuperar la calor del compressor i eliminar usos inadequats, com bufar per netejar (Radgen i Blaustein, Fraunhofer ISI, 2001).

![Només un 10-15 % de l'electricitat que entra al compressor acaba fent treball útil (US DOE, 2004).](img/pictograma.png){width=16.5cm}

Per això a la indústria hi ha un debat obert. **A favor de l'aire:** és simple, barat d'instal·lar, robust, net, sense risc elèctric ni d'incendi i molt ràpid en moviments de dues posicions. **A favor de l'actuador elèctric:** consumeix menys energia, posiciona amb precisió i es programa. La resposta tècnica depèn de l'ús: moviments simples i ràpids, aire; posicionament i cicles llargs, electricitat; forces molt grans, oli.

**Normativa vigent.** Símbols: **ISO 1219-1:2012** (amb l'esmena de 2016; confirmada el 2017) i ISO 1219-2 per als esquemes. Seguretat dels sistemes: **ISO 4414** (pneumàtica) i **ISO 4413** (hidràulica). Recipients: **RD 809/2021** (Reglament d'equips a pressió). Màquines noves: el **Reglament (UE) 2023/1230**, que s'aplica a partir del 20 de gener de 2027 en lloc de la Directiva 2006/42/CE (EU-OSHA, 2025). Control: GRAFCET (IEC 60848) i PLC (IEC 61131-3).

::: {custom-style="Memoria"}
**◆ La frase de les xifres: «deu, trenta, set a u».** L'aire és el **10 %** de l'electricitat industrial, se'n perd el **20-30 %** en fuites i calen **7-8 kWh** elèctrics per fer-ne **1** d'útil.
:::

# ![](img/ic_alumnes_D.png){height=0.55cm} 11 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «L'estació que classifica» → avaluació i DUA → seguretat.
:::

## 11.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **criteri 3.1**: fabricar objectes o maquetes aplicant estructures, mecanismes, electricitat i electrònica, amb seguretat | Bloc *Procés de resolució de problemes i de projectes*. La pneumàtica no hi surt explícitament: s'hi arriba amb maquetes (braç hidràulic de xeringues) |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE4**, **criteri 4.1**: «dissenyar, construir, controlar i/o simular sistemes automàtics programables i robots», aplicant coneixements de mecànica, electrònica, **pneumàtica** i components dels sistemes de control | Bloc *Operadors tecnològics*: representació, anàlisi, disseny, simulació i muntatge de **circuits pneumàtics bàsics**. Bloc *Pensament computacional, automatització i robòtica*: controladors, sensors i actuadors |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022, consolidat amb el Decret 103/2026) | **CE4**, **criteri 4.3**: «interpretar, dissenyar, simular o construir circuits pneumàtics d'automatització». **Criteri 4.4**: «interpretar, dissenyar i simular circuits oleohidràulics» | Bloc *Sistemes mecànics*: pneumàtica i hidràulica, components i principis físics; automatismes pneumàtics i electropneumàtics; circuits oleohidràulics |

**Interdisciplinarietat:** Física (pressió, Pascal, gasos ideals), Matemàtiques (proporcionalitat quadràtica, $F\propto D^2$, i funcions lògiques), Tecnologia i Enginyeria I (automatització i programació de PLC). El Decret 103/2026 reescriu la introducció dels sabers i els horaris, però no toca les competències ni els criteris de Tecnologia i Enginyeria.

## 11.2 Mini situació d'aprenentatge: «L'estació que classifica» ★

::: {custom-style="Clau"}
**★ Repte (2n de batxillerat, Tecnologia i Enginyeria II, 6 sessions):** una empresa del polígon ens demana el prototip d'una estació que **separi peces** d'una cinta segons la mida, sense tocar-les amb la mà. L'alumnat ha de dissenyar el circuit, simular-lo, muntar-lo i presentar-ne el full tècnic.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Repte | Vídeo d'una línia real; descripció de la seqüència amb A+ B+ B− A− i el diagrama espai-fase | Comprensió del problema |
| 2 Símbols | Lectura de vàlvules (vies/posicions, numeració ISO); cada grup dibuixa els símbols que farà servir | CE4 · crit. 4.3 |
| 3 Simulació | Circuit amb simulador (FluidSIM o similar): primer el mando, després el retorn automàtic i la cascada; càlcul de forces i consum | CE4 · crit. 4.3 i 4.4 |
| 4 Muntatge | Kit didàctic a 6 bar o maqueta; versió electropneumàtica amb relés o PLC | Automatització |
| 5 Informe | Full tècnic: esquema, GRAFCET, càlculs i consum d'aire; vídeo de funcionament | Comunicació |

**Avaluació:** rúbrica de la CE4 (lectura i disseny de l'esquema, càlculs), llista de control del muntatge segur i coavaluació del vídeo. **DUA:** símbols en targetes manipulables, simulador amb animació del flux, rols al grup (disseny, muntatge, càlcul, documentació) i lliurament escrit, gràfic o oral; ampliació: versió amb PLC i GRAFCET, o el càlcul del cost energètic d'una fuita. **Context local:** a Caldes de Montbui i als polígons del Vallès hi ha moltes empreses de manipulació i embalatge; una visita o un vídeo d'una línia real dona sentit al repte.

## 11.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** pressió màxima de **6 bar** al kit, amb la unitat FRL i la vàlvula de tall general a la vista. **Mai no s'apunta l'aire a una persona** ni es fa servir per netejar-se la roba: pot entrar a la pell o a les orelles. Abans de connectar o desconnectar tubs, **es talla l'aire i es purga** el circuit; un tub que s'amolla fa cops de fuet. Ulleres, tubs ben subjectats i cap mà dins el recorregut del cilindre. En hidràulica didàctica, només baixa pressió o maquetes amb aigua; els acumuladors, descarregats. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 1215/1997 (equips de treball), ISO 4414 i ISO 4413, i normes de l'aula-taller (temes 17-19).
:::

## 11.4 Preguntes probables del tribunal

![](img/preguntes.png){width=16.5cm}

**«Per què un cilindre pneumàtic no es pot aturar a mig recorregut amb precisió?»** Perquè l'aire és compressible: si la càrrega canvia, el volum d'aire de la cambra també canvia i la tija es mou. Una 5/3 de centre tancat atura el cilindre, però no el manté exactament al lloc. Si cal posicionar, la solució és la hidràulica (l'oli gairebé no es comprimeix), un servopneumàtic amb sensor de posició o un actuador elèctric.

**«Què passa si es tanca la sortida d'una bomba hidràulica?»** Com que la bomba és volumètrica, continua empenyent el mateix volum per volta; la pressió puja fins que alguna cosa cedeix. Per això la **limitadora** és el primer element de qualsevol grup hidràulic, i la seva tarada és la pressió màxima de tota la instal·lació.

**«Per què es regula la velocitat a l'escapament?»** Perquè l'èmbol queda entre l'aire que entra i l'aire que no surt prou de pressa, i això el frena de manera uniforme. Si s'estrangula l'entrada, l'aire s'ha de comprimir fins que vença el fregament estàtic, la tija arrenca de cop, la pressió cau i es torna a aturar: és l'efecte **stick-slip** (moviment a batzegades).

**«Pneumàtica o actuador elèctric?»** La resposta adequada no és ideològica sinó d'aplicació: per a moviments de dues posicions, ràpids i en entorns humits o explosius, l'aire; per a posicionament, molts cicles i control fi, l'elèctric; per a forces molt grans, l'oli. I sempre comptant el cost d'ús, no només el d'instal·lació (apartat 10).

# ![](img/ic_check_D.png){height=0.55cm} 12 · Conclusió ★

::: {custom-style="Clau"}
Pneumàtica i hidràulica són dues maneres de fer el mateix: portar l'energia d'un motor fins al punt on cal fer força, a través d'un fluid a pressió. Totes dues comparteixen l'estructura (generar, preparar, dirigir i treballar), el llenguatge (els símbols ISO 1219) i la lògica (vàlvules, seqüències, cascada i GRAFCET). Les separa el fluid: l'aire és ràpid, net i barat d'instal·lar, però car de fer servir; l'oli fa forces enormes amb precisió, però és car, brut i delicat. El repte d'avui és triar bé: aire per a moviments simples, oli per a grans forces i electricitat per a posicionar, i fer-ho tot amb eficiència.
:::

A l'aula, el tema és ideal per aprendre a **llegir un esquema** i a **pensar en seqüència**: el que l'alumnat aprèn amb vàlvules i cilindres és el mateix que després programarà en un PLC (tema 70).

# ![](img/ic_llibre_D.png){height=0.55cm} 13 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** Radgen, P. i Blaustein, E. (ed.), *Compressed Air Systems in the European Union. Energy, emissions, savings potential and policy actions* (Fraunhofer ISI, LOG_X Verlag, 2001) · US DOE, *Compressed Air Tip Sheets* núm. 1 i 3 (2004) i *Improving Compressed Air System Performance: A Sourcebook for Industry* (2003) · RD 809/2021, Reglament d'equips a pressió (BOE 11/10/2021) · Reglament (UE) 2023/1230 de màquines · ISO 1219-1:2012/Amd 1:2016 i ISO 1219-2 · ISO 5599-3 · ISO 8573-1 · ISO 3448 · ISO 6743-4 · ISO 4413 i ISO 4414 · IEC 60848 (GRAFCET) · IEC 61131-3.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Llibres:** Festo Didactic, manuals de pneumàtica, electropneumàtica i hidràulica (nivell bàsic i avançat) · Bosch Rexroth, *The Hydraulic Trainer*, vol. 1 · Carnicer Royo, *Oleohidráulica* i *Aire comprimido* (Paraninfo) · Deppert i Stoll, *Aplicaciones de la neumática* (Marcombo) · Serrano Nicolás, *Neumática práctica* (Paraninfo) · llibres de text de Tecnologia i Enginyeria II · TERMCAT, *Diccionari de mecànica*.

**Recursos per a l'aula:** simuladors de circuits pneumàtics i hidràulics (FluidSIM i similars) · kits didàctics de pneumàtica a 6 bar · maquetes de xeringues.

**Material base:** Oposinet T6/Tema 61, contrastat amb T3/Tema 61, la versió catalana (Tema 61-1) i T6/Tema 61-2.

# ![](img/ic_alerta_D.png){height=0.55cm} 14 · Annexos

## 14.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Pressió en kg/cm², potència en CV, viscositat en graus Engler (T6, CAT) | SI: bar o MPa, kW i mm²/s (cSt); olis per grau ISO VG |
| L'índex de viscositat dona «la variació de densitat» amb la temperatura (T6) | Dona la variació de la **viscositat** amb la temperatura |
| Classificació SAE per als olis hidràulics (T6) | La SAE és d'olis de motor i de transmissions; la hidràulica fa servir ISO VG |
| Dipòsit d'aire regulat per la «RAP-ITC-MIE-AP17» (T6) | Reglament d'equips a pressió, RD 809/2021 (abans, RD 2060/2008) |
| Simbologia «DIN/ISO 1219» i recomanació del CETOP (T6) | ISO 1219-1:2012 (símbols) i ISO 1219-2 (esquemes) |
| «1 psi = 7.000 Pa» i «1 bar = 1 atm» (CAT) | 1 psi ≈ 6.895 Pa; 1 atm = 1,013 bar |
| Els turbocompressors són «màquines tèrmiques… amb l'ajuda d'una turbina» (CAT) | Són compressors **dinàmics**: acceleren l'aire amb un rodet i el frenen en un difusor |
| Lleis de Charles i Gay-Lussac amb els noms intercanviats (T6) | Cal escriure l'equació i la condició (p o V constant) |
| El lubricador és imprescindible (T6) | Molts components són de lubricació de per vida; l'aire sense oli és la norma en alimentació |

## 14.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **43 Esforços** | Pressió i força (2.1-2.2) · vinclament de la tija (6) |
| **62 Portes lògiques** | Selectora (O), simultaneïtat (I) i memòries biestables (5.2, 7.1) |
| **69-70 Actuadors i control programat** | Electropneumàtica, sensors i illes de vàlvules (7.2) · GRAFCET i PLC (8.3) |
| **49 Motors de CA** | El compressor i la bomba com a càrrega d'un motor amb variador (3.1, 4.1) |
| **3-4 Consum i eficiència** | Les xifres de l'aire comprimit i les fuites (10) |
| **17-19 Seguretat** | Riscos de l'aire i de l'oli a pressió (4.2, 11.3) |
| **Comú** | Encaix de 4t d'ESO i TiE II (11.1), la SA (11.2) i les infografies dels símbols i dels circuits |
