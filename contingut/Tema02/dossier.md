# Tema 2 · Dossier de consulta

*Transport i distribució de l'energia · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «F-E-X-O-C-A».** **F**ísica (I²R i transformador) → **E**sglaons de tensió → **X**arxa (elements i proteccions) → **O**peració i reptes → **C**ombustibles i calor → **A**ula. Imagina la muntanya de l'esglaó: pujar per transportar, baixar per consumir.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *l'energia gairebé mai no es consumeix on es produeix.* Transportar-la vol dir triar el **vector** (electricitat, combustible, calor o hidrogen) i la **forma** (tensió, pressió, estat) que perden menys i costen menys per kWh lliurat.
:::

Al tema 1 hem vist que les centrals es construeixen on hi ha el recurs: el salt d'aigua, el vent, el port on arriba el gas o el riu que refrigera la nuclear. El consum, en canvi, és a les ciutats i als polígons. Entre els dos punts hi ha centenars de quilòmetres, i omplir aquest buit és la feina de les xarxes de transport i distribució. Són infraestructures cares, que duren 40 o 50 anys i que, per això, condicionen les decisions energètiques de tota una generació.

El tema té quatre vectors, però no pesen igual. **L'electricitat** és el centre: és el vector que creix (vehicle elèctric, bomba de calor, centres de dades) i el que concentra els reptes tècnics, perquè s'ha de produir en el mateix instant en què es consumeix. Els **combustibles** (petroli, gas, carbó) es mouen per tub, vaixell, tren o camió i, a diferència de l'electricitat, es poden emmagatzemar. La **calor** només es transporta uns pocs quilòmetres. I l'**hidrogen** apareix com el vector del futur, amb el primer hidroducte internacional projectat des de Barcelona.

![](img/mapa_vectors.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Les xarxes s'han convertit en el coll d'ampolla de la transició energètica. L'apagada del 28 d'abril de 2025 va posar el sistema elèctric a la portada; entre el 2020 i el 2024 es van rebutjar **més de 100 GW** de sol·licituds de connexió de demanda per falta de capacitat (PwC, 2025); i el Govern tramita la planificació de la xarxa de transport **amb més inversió de la història, més de 17.000 M€ fins al 2030** (MITECO, 2026).
:::

# ![](img/ic_llamp_D.png){height=0.55cm} 2 · La física del transport elèctric ★

::: {custom-style="Clau"}
**★ En una línia:** per a la mateixa potència, si es multiplica la tensió per 10, el corrent es divideix per 10 i les **pèrdues per efecte Joule es divideixen per 100**. Per això cal el transformador, i per això el sistema és de corrent altern.
:::

## 2.1 Les pèrdues: el quadrat del corrent

Una línia trifàsica transporta una potència $P=\sqrt3\,V I\cos\varphi$, on $V$ és la tensió entre fases. Cada conductor té una resistència $R=\rho\,L/S$, i les pèrdues de la línia són:

$$P_p=3\,I^2R=\dfrac{P^2\,R}{V^2\cos^2\varphi}$$

La fórmula diu tres coses que el tribunal vol sentir. Primera: les pèrdues van amb **el quadrat del corrent**, i per tant amb **l'invers del quadrat de la tensió**. Segona: un $\cos\varphi$ baix fa circular més corrent per a la mateixa potència útil, i les pèrdues hi pugen (vegeu el tema 56). Tercera: si fixem el percentatge de pèrdues admissible, la secció necessària és inversament proporcional a $V^2$; és a dir, l'alta tensió estalvia **metall**, i no només energia.

![](img/perdues_tensio.png){width=16.5cm}

La gràfica és el càlcul de l'exemple de l'apartat 7 per a cinc tensions. A 400 kV es perd mig punt; a 66 kV, gairebé una cinquena part; a 20 kV, les «pèrdues» superarien la potència enviada, cosa que vol dir que la línia, simplement, no es podria fer.

## 2.2 El transformador: per què guanya el corrent altern ★

El transformador eleva o redueix la tensió amb dos debanats sobre un nucli de xapa magnètica, sense parts mòbils i amb rendiments del **99 % o més** en les grans unitats:

$$\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$$

Com que funciona per inducció, **només treballa amb corrent altern**. Aquest és el motiu tècnic de la «guerra dels corrents» de finals del segle XIX: el sistema de Tesla i Westinghouse (CA) va guanyar al d'Edison (CC) perquè permetia elevar la tensió per transportar i baixar-la per consumir. Les seves pèrdues són al ferro (histèresi i corrents de Foucault, constants) i al coure (Joule, amb la càrrega), i els grans transformadors es refreden amb oli i radiadors. A la xarxa espanyola de transport hi ha **96.025 MVA** de transformació (REE, 2025).

**La guerra dels corrents, amb dates.** La primera central comercial d'Edison, la de Pearl Street (Nova York, 1882), donava corrent continu a uns 110 V i només podia abastir clients en un radi d'uns pocs centenars de metres: més enllà, les pèrdues i la caiguda de tensió als cables eren inacceptables, i calia construir una central a cada barri. La resposta va arribar amb el transformador i el sistema trifàsic. El 1891, a l'Exposició Electrotècnica de Frankfurt, es va transportar energia en corrent altern trifàsic des de Lauffen, a uns 175 km, amb una tensió de l'ordre de 15 a 25 kV i un rendiment al voltant del 75 %. Va ser la prova que decidia la discussió: amb CA es podia elevar la tensió, transportar lluny i baixar-la a prop del consum. Seixanta anys després, el corrent continu va tornar per una altra porta: el 1954 l'enllaç submarí de Gotland, a Suècia, va ser el primer HVDC comercial, amb 20 MW a 100 kV i un cable de 96 km (IEEE, 2017). Avui els dos sistemes conviuen: el CA per a la xarxa mallada i el CC per a les distàncies llargues i els cables.

![](img/historia_transport.png){width=16.5cm}

::: {custom-style="Exemple"}
**▶ Pregunta probable: «Si les pèrdues van amb $1/V^2$, per què la xarxa de distribució perd més que la de transport?»** Perquè treballa a tensions molt més baixes i té molts més quilòmetres. La xarxa de transport, a 400 i 220 kV, perd un 1-2 %; la distribució, que arriba fins als 230 V de cada habitatge, en perd unes quantes vegades més. Per això és important que la tensió baixi tan a prop del consum com es pugui, i per això els centres de transformació són a cada barri. També explica per què l'autoconsum, que produeix l'energia al mateix lloc on es consumeix, s'estalvia les pèrdues de les dues xarxes.
:::

## 2.3 Per què no pugem a 1.000 kV?

Si la tensió és tan bona, per què el límit habitual a Europa és de 400 kV? Perquè cada esglaó de tensió encareix els **aïlladors**, les **distàncies** entre fases i a terra, i les **torres**. A més, per sobre d'uns 100 kV apareix l'**efecte corona**: el camp elèctric a la superfície del conductor ionitza l'aire, que brunzeix i perd energia, i provoca interferències. Es combat amb **conductors en feix** (dúplex o tríplex), que reparteixen el camp. La tensió de transport és, doncs, un compromís econòmic entre pèrdues i inversió. Hi ha països que pugen més: la Xina opera línies de ±1.100 kV en corrent continu per portar l'energia milers de quilòmetres.

::: {custom-style="Alerta"}
**⚠ No diguis** que «les pèrdues són proporcionals a la distància i prou», ni la regla antiga dels temaris («la tensió en kV és la meitat de la longitud en km»). Les pèrdues depenen de $I^2R$: de la distància (via $R$), però sobretot del corrent.
:::

# ![](img/ic_transformador_D.png){height=0.55cm} 3 · Del generador a l'endoll: els esglaons ★

::: {custom-style="Clau"}
**★ En una línia:** generació a 6-25 kV → elevació → **transport a 400/220 kV** (REE) → subestacions → distribució a 132-45 kV → **mitjana tensió a 25-11 kV** → centre de transformació → **baixa tensió a 400/230 V**.
:::

![](img/escala_tensions.png){width=16.5cm}

## 3.1 Els esglaons, un per un

L'**alternador** de la central genera entre 6 i 25 kV; més tensió seria difícil d'aïllar dins la màquina. Al costat hi ha el **transformador elevador**, que porta la tensió al nivell de la **xarxa de transport**: a la península, **400 i 220 kV**; a les Balears i Canàries, 220, 132 i 66 kV (REE). Aquesta xarxa és única a tot l'Estat, la gestiona **Red Eléctrica** com a transportista i operador del sistema, i té **46.155 km de circuit** (REE, 2025).

A les **subestacions** la tensió baixa a la **distribució en alta tensió** (132, 110, 66 o 45 kV), que porta l'energia a les comarques. Després ve la **mitjana tensió** (25, 20, 15 o 11 kV; a Catalunya és molt habitual el 25 kV), que arriba als **centres de transformació (CT)**: les casetes de barri o els transformadors de pal. Del CT surt la **baixa tensió** a **400 V entre fases i 230 V entre fase i neutre**, que arriba a l'escomesa de l'edifici (tema 53). La distribució és de les empreses distribuïdores (a Caldes de Montbui, e-distribución, del grup Endesa), que no són les comercialitzadores que ens facturen.

::: {custom-style="Memoria"}
**◆ Qui és qui al sector elèctric (Llei 24/2013).** La **generació** i la **comercialització** són activitats lliures, en competència. El **transport** i la **distribució** són monopolis naturals —no té sentit fer dues xarxes paral·leles— i per això són **activitats regulades**: la CNMC en fixa la retribució, i els consumidors la paguen amb els **peatges** de la factura. Red Eléctrica és, a més, l'**operador del sistema**.
:::

**Caiguda de tensió.** A més de les pèrdues, la resistència i la reactància de la línia fan que la tensió al final sigui més baixa que al principi. En una línia curta, $\Delta V\approx\sqrt3\,I\,(R\cos\varphi+X\sin\varphi)$. Les distribuïdores han de mantenir la tensió al client dins de ±7 % del valor nominal, i per això els transformadors de les subestacions tenen **reguladors en càrrega** que canvien automàticament la relació de transformació.

![](img/xarxa_km.png){width=16.5cm}

::: {custom-style="Alerta"}
**⚠ Dades antigues que no has de repetir:** «transport a 380 kV» (és **400 kV**), «baixa tensió a 220/380 V» o «127/220 V» (és **230/400 V**, harmonitzada amb la norma europea i el REBT del 2002) i «xarxa de transport a 110-132 kV» (a la península el transport és a 400 i 220 kV).
:::

## 3.2 Com es connecten: les topologies

![](img/topologies.png){width=16.5cm}

La **xarxa radial** és un arbre: barata i fàcil de protegir, però una avaria deixa sense servei tot el que penja per sota. És la de les zones rurals de baixa tensió. La **xarxa en anell** uneix els extrems, de manera que cada punt es pot alimentar per dos costats; en mitjana tensió **s'opera oberta** en un punt i, si hi ha una avaria, es tanca l'interruptor de l'anell i es reposa el servei per l'altre camí. La **xarxa mallada** connecta cada nus amb diversos nusos: és la de la xarxa de transport, la que dona més seguretat (criteri **N-1**: el sistema ha d'aguantar la pèrdua de qualsevol element), però també la que exigeix proteccions més complexes.

# ![](img/ic_escut_D.png){height=0.55cm} 4 · Elements de la xarxa i proteccions

::: {custom-style="Clau"}
**★ En una línia:** línia aèria (conductor, aïllador, suport, cable de guarda) o subterrània (cable aïllat i apantallat, 5-10 vegades més cara); subestacions; i proteccions que **detecten i aïllen la falta** de manera sensible, selectiva, ràpida i fiable.
:::

## 4.1 Línies aèries i subterrànies

![](img/torre.png){width=13.5cm}

Una línia aèria d'alta tensió té quatre elements. Els **conductors** són nus, d'**alumini amb ànima d'acer** (l'alumini condueix i és lleuger; l'acer aguanta la tracció); el coure només es fa servir en ambients corrosius. Els **aïlladors**, de vidre, porcellana o composite, formen cadenes més llargues com més tensió hi ha. Els **suports** són torres de gelosia d'acer (40-60 m a 400 kV) o pals de formigó en mitjana tensió, i han d'aguantar el pes dels cables, el vent i el gel. A dalt de tot hi ha el **cable de guarda**, connectat a terra, que protegeix dels llamps i sovint porta **fibra òptica** per a les comunicacions de la xarxa.

**Mecànica de la línia.** Un cable penjat entre dues torres forma una **catenària**, que per a vans normals s'aproxima a una paràbola; la **fletxa** és la distància entre el punt més baix i la recta que uneix els suports. Amb la calor el cable es dilata i baixa, i amb el gel i el vent la tracció augmenta: el reglament (RD 223/2008, ITC-LAT 07) fixa les hipòtesis de càlcul i les **distàncies mínimes** al terreny, als edificis i a la vegetació. Per això les torres són tan altes: no per «allunyar el perill» en abstracte, sinó perquè la fletxa a 50 °C, més la distància d'aïllament de 400 kV, més un marge de seguretat, sumen desenes de metres. És un bon problema per lligar amb els temes 43-44 (esforços i estructures).

**Impacte ambiental.** Les línies tenen impacte visual i sobre el territori, i poden electrocutar o fer xocar els ocells: el RD 1432/2008 obliga a aïllar i senyalitzar les línies en zones de protecció de l'avifauna. Els camps electromagnètics de freqüència industrial (50 Hz) estan regulats per la Recomanació europea 1999/519/CE, i els valors habituals sota una línia són molt inferiors als límits.

Les **línies subterrànies** fan servir cables aïllats (XLPE) i apantallats, amb empalmaments i arquetes de registre. Costen de **5 a 10 vegades** més que una aèria, però no tenen impacte visual i són obligades en nuclis urbans. Les avaries hi són menys freqüents, però més difícils de localitzar i reparar.

## 4.2 Subestacions i proteccions ★

Una subestació és un nus de la xarxa: hi entren i en surten línies, hi ha transformadors de potència, **interruptors** (capaços de tallar el corrent de curtcircuit, amb SF₆ o buit), **seccionadors** (per deixar un tram sense tensió de manera visible, sense càrrega), transformadors de mesura i el sistema de control, operat a distància. Les proteccions han de ser **sensibles** (detectar la falta), **selectives** (desconnectar només el tram afectat), **ràpides** i **fiables**.

![](img/proteccions.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Truc: «què mira cada protecció».** El **magnetotèrmic** mira el **corrent** (massa corrent: sobrecàrrega o curtcircuit). El **diferencial** mira la **diferència** entre el corrent que entra i el que surt: si en falta 30 mA, és que passa per una persona o per terra. El **relé de distància** mira la **impedància** que veu la línia. L'**autovàlvula** mira la **tensió**.
:::

# ![](img/ic_diana_D.png){height=0.55cm} 5 · Operació del sistema i reptes d'avui ★

::: {custom-style="Clau"}
**★ En una línia:** l'electricitat no s'emmagatzema a la xarxa, i la generació ha d'igualar la demanda a cada instant (la **freqüència de 50 Hz** n'és el termòmetre). Els reptes són la **inèrcia** i el **control de tensió** amb poca generació síncrona, les **interconnexions**, l'**HVDC** i una xarxa **bidireccional i intel·ligent**.
:::

## 5.1 L'equilibri a 50 Hz

Red Eléctrica, com a **operador del sistema**, equilibra des dels seus centres de control la producció i el consum segon a segon. Si la demanda supera la generació, els alternadors frenen i la freqüència baixa; si sobra generació, puja. Les grans màquines síncrones (tèrmiques, nuclears, hidràuliques) aporten **inèrcia** amb la massa que gira, i això dona uns segons de marge. Les plaques i els aerogeneradors es connecten amb **inversors** i, per defecte, no n'aporten; d'aquí l'interès pels inversors «grid-forming», els volants d'inèrcia i les bateries. La **tensió** també s'ha de controlar, i depèn d'un altre equilibri: el de la **potència reactiva**. Una línia d'alta tensió poc carregada es comporta com un condensador i genera reactiva, que fa pujar la tensió als nusos (efecte Ferranti); els generadors, les reactàncies i els STATCOM l'han d'absorbir. L'apagada del 28 d'abril va ser, justament, un fracàs d'aquest segon equilibri.

## 5.2 L'apagada del 28 d'abril de 2025 ★

::: {custom-style="Clau"}
**★ En una línia:** no va ser una falta de generació ni un excés de demanda, sinó una **pujada descontrolada de la tensió**: cada central que es desconnectava per sobretensió feia pujar encara més la tensió, i en uns **90 segons** tota la península es va quedar a zero. L'informe final d'ENTSO-E (març del 2026) conclou que hi va haver **múltiples causes** i que el problema de fons va ser el **control de tensió**, no les renovables en si.
:::

A les 12:33 la península Ibèrica es va quedar sense electricitat. Espanya va perdre **25.638 MW**, el 100 % de la càrrega, i Portugal 5.900 MW (ENTSO-E, 2026). Uns 60 milions de persones es van veure afectats, i és l'incident més greu del sistema elèctric europeu en dues dècades.

![](img/apagada_28A.png){width=16.5cm}

**La seqüència.** Aquell matí el sistema complia el criteri de seguretat N-1 en tots els càlculs dels operadors. 30 i 10 minuts abans hi va haver **oscil·lacions de potència** (la xarxa «ballava»). A les 12:32 van començar els primers trets de generació. En segons, a la zona de Badajoz es van desconnectar de cop més de 700 MW de fotovoltaica i termosolar, i en els 2 segons següents gairebé 1.000 MW més a cinc províncies. La tensió de la xarxa de 400 kV va superar els 435 kV, i les desconnexions es van alimentar a si mateixes. Després es va disparar la interconnexió amb el Marroc, la península va perdre el **sincronisme** amb la resta d'Europa i van caure els enllaços amb França. El deslastre automàtic de càrregues es va activar, però ja no podia aturar la cascada. A les **12:33:29**, apagada total.

**Per què una sobretensió ho apaga tot?** Els generadors estan protegits per relés que els desconnecten si la tensió supera un límit. Però, mentre estan connectats, són ells els que **absorbeixen la reactiva** que fa pujar la tensió. Quan un se'n va, la tensió puja, en salta un altre, i així successivament: és un **cercle viciós**, el mateix mecanisme de cascada que, en altres apagades, ha passat amb la freqüència.

![](img/apagada_causes.png){width=16.5cm}

**Les tres causes que destaca l'informe.** La primera és el **control de tensió**: la majoria de renovables funcionaven a factor de potència fix, no en mode de control de tensió; alguns grups convencionals no van aportar la reactiva programada, i les reactàncies es gestionaven manualment. A més, la norma espanyola permetia operar la xarxa de 400 kV fins a 435 kV, per sobre del marge europeu de 380-420 kV. La segona són les **proteccions**: alguns relés de sobretensió no complien els requisits europeus, i almenys deu desconnexions no eren conformes. La tercera és la **visibilitat**: la fotovoltaica de menys d'1 MW es va desconnectar en massa, i les distribuïdores no en tenien dades en temps real (ENTSO-E, 2026).

**La recuperació** es va fer amb centrals capaces d'arrencar soles (sobretot hidràuliques) i amb el suport de França i el Marroc. Va durar 12 hores a Portugal i 16 a Espanya. L'informe proposa una vintena de recomanacions: que la generació renovable ajudi a controlar la tensió, revisar les proteccions, millorar els models i donar visibilitat a la generació distribuïda.

**No és la primera gran apagada.** El tribunal pot preguntar si l'apagada del 28A era «inèdita». No ho era en magnitud, tot i que sí en el mecanisme. El 14 d'agost de 2003, el nord-est dels Estats Units i el Canadà van quedar a les fosques, amb uns 50 milions de persones afectades: unes línies sobrecarregades van tocar arbres que no s'havien podat, i una fallada del programari d'alarmes va impedir que els operadors veiessin què passava. Sis setmanes després, el 28 de setembre de 2003, gairebé tota Itàlia, amb uns 56 milions d'habitants, es va quedar sense electricitat després que una línia d'interconnexió a Suïssa toqués un arbre i la resta d'enllaços no aguantessin la sobrecàrrega. I el 4 de novembre de 2006, la desconnexió programada d'una línia a Alemanya per deixar passar un vaixell va partir el sistema europeu en tres trossos i va deixar uns 15 milions de clients sense servei. Totes tres van ser cascades de **sobrecàrrega i freqüència**; la del 28A va ser la primera de **sobretensió**. La lliçó comuna és la mateixa: el criteri N-1 protegeix contra una fallada, però no contra una cadena de fallades que es retroalimenten.

::: {custom-style="Alerta"}
**⚠ No diguis** que l'apagada «la van causar les renovables» ni que «va ser un ciberatac». El president d'ENTSO-E ho va resumir dient que el problema no van ser les renovables, sinó el control de tensió. Les renovables poden regular tensió amb els inversors. El que va fallar és que no se'ls demanava ni se'ls retribuïa.
:::

::: {custom-style="Memoria"}
**◆ A l'aula:** l'apagada és un cas excel·lent per a la CE7 i el criteri 6.1. L'alumnat pot comparar titulars del 29 d'abril amb les conclusions de l'informe final, i distingir **opinió**, **hipòtesi** i **evidència**. Alhora, és una manera de fer visible una cosa invisible: que la xarxa es manté en equilibri segon a segon.
:::

## 5.3 Interconnexions i HVDC

La península és gairebé una «illa elèctrica»: la capacitat d'intercanvi amb França és de **2,8 GW**, molt lluny de l'objectiu europeu d'interconnexió del 15 % per al 2030. La línia **Baixàs-Santa Llogaia** (2015), que travessa el Pirineu soterrada al costat del TGV, va ser el primer gran pas. El segon és la interconnexió pel **Golf de Biscaia**, en construcció: dos enllaços en **corrent continu** de Gatika (Biscaia) a Cubnezais (Gironda), amb uns **276 km de cable submarí**, que afegiran **2.200 MW** i portaran la capacitat a **5 GW el 2028** (REE, 2026; BEI, 2025).

![](img/ca_cc.png){width=16.5cm}

Per què en continu? En **CC no hi ha potència reactiva** ni efecte pell, i un parell de conductors basten. El cost està en les **estacions convertidores** dels extrems, que avui fan servir transistors **IGBT** (tecnologia VSC). Per això l'HVDC compensa en línies aèries molt llargues (a partir d'uns 600-800 km) i, sobretot, en **cables submarins o soterrats** de més de 50-80 km, perquè un cable llarg en CA es comporta com un condensador enorme que consumeix tota la seva capacitat. A més, permet connectar sistemes no sincronitzats.

**Per què hi ha una distància de tall?** El cost total d'un enllaç té dues parts: les estacions dels extrems i la línia. En corrent altern, les estacions són senzilles (subestacions amb transformadors), però la línia és cara: tres conductors i, en cable, una potència reactiva que creix amb la longitud. En corrent continu passa el contrari: les estacions convertidores són molt cares, però la línia és més barata per quilòmetre i no té límit de longitud per la reactiva. Si es dibuixen els dos costos en funció de la distància, les rectes es creuen: per sobre d'uns 600-800 km en línia aèria, o d'uns 50-80 km en cable, guanya el CC. El Golf de Bizkaia és un cas de llibre, perquè gairebé tot el recorregut és submarí. Les obres avancen segons el calendari: l'agost del 2026 el vaixell cabler va començar a estendre el cable submarí des de Lemoiz (REE, 2026), a l'octubre ja s'havien instal·lat tots els cables marins del tram biscaí i els trams davant de Guipúscoa estan previstos entre el novembre del 2026 i el febrer del 2027, amb l'objectiu de posar l'enllaç en servei el 2028.

## 5.4 Una xarxa que ja no va en un sol sentit

La xarxa es va dissenyar perquè l'energia baixés de les centrals als consumidors. Ara, amb l'**autoconsum**, les comunitats energètiques i, aviat, el vehicle elèctric que pot retornar energia (V2G), **el flux és bidireccional** a la mitjana i baixa tensió. Els **comptadors intel·ligents** (instal·lats a pràcticament tots els habitatges espanyols) i la digitalització de les subestacions permeten la **xarxa intel·ligent** (*smart grid*): mesurar, preveure i gestionar la demanda. El problema és la **capacitat**: les distribuïdores denuncien una saturació gairebé total dels nusos de distribució (Aelec, 2025), i per això el RD de plans d'inversió del juliol del 2026 autoritza **17.900 M€** addicionals en xarxes fins al 2030 (MITECO, 2026).

# ![](img/ic_flama_D.png){height=0.55cm} 6 · Combustibles, calor i hidrogen

::: {custom-style="Clau"}
**★ En una línia:** el petroli viatja per oleoducte i vaixell; el gas, per gasoductes a 72-80 bar o liquat a −162 °C en metaners; la calor, només pocs quilòmetres; i l'hidrogen, aviat per hidroducte (BarMar, 2032).
:::

![](img/gas_cadena.png){width=16.5cm}

**Petroli.** El cru arriba en **petroliers** (fins a centenars de milers de tones) a les refineries de la costa, com la de Tarragona. Els productes refinats es distribueixen per una xarxa d'**oleoductes** (a Espanya, la de l'empresa Exolum, abans CLH) amb bombes intercalades, i l'últim tram, en camió cisterna. El **carbó**, que avui té un paper residual, viatja en vaixells graners i trens.

**Gas natural.** Per **gasoducte**, el gas es comprimeix i viatja a **72-80 bar** per la xarxa troncal d'Enagás (més de 11.000 km); a les **estacions de regulació i mesura (ERM)** la pressió baixa per esglaons fins a uns 20 mbar a casa, i s'hi afegeix un **odoritzant**, perquè el gas natural no fa olor. Per mar viatja com a **GNL**: a −162 °C el volum es redueix unes 600 vegades, els **metaners** el porten a pressió atmosfèrica i les **regasificadores** el tornen a l'estat gasós. Espanya en té sis, i la del port de **Barcelona (1969)** va ser la primera; avui fins i tot aprofita el fred de la regasificació per a una xarxa urbana de fred (Enagás, Veolia i Ajuntament de Barcelona, 2024).

**Calor.** Es transporta amb un fluid (aigua calenta, vapor) per canonades aïllades, però les pèrdues només permeten distàncies curtes. Les **xarxes de calor i fred** urbanes (*district heating*), com Districlima a Barcelona, en són l'exemple. **Hidrogen.** El corredor **H2Med** preveu l'hidroducte submarí **BarMar** de Barcelona a Marsella: **455 km**, fins a 2 Mt d'hidrogen l'any i una estació de compressió de 140 MW a Barcelona. Va entrar en enginyeria de detall el juliol del 2026, i l'objectiu és posar-lo en servei el **2032** (H2Med, 2026). **Mercaderies perilloses.** Els combustibles i el material radioactiu per carretera segueixen l'**ADR** (acord europeu, revisat cada dos anys) i el RD 97/2014; el combustible nuclear gastat es guarda a les piscines i als magatzems temporals de les centrals, i el gestiona ENRESA.

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Una línia trifàsica de 100 km ha de portar **100 MW** amb $\cos\varphi=0{,}95$. Cada fase té una resistència de 0,07 Ω/km. Compara les pèrdues si la línia treballa a **132 kV** o a **400 kV**. Quanta energia s'estalvia en un any?
:::

**Resistència per fase:** $R=0{,}07\cdot100=7\ \Omega$.

**A 132 kV:** $I=\dfrac{P}{\sqrt3\,V\cos\varphi}=\dfrac{100\cdot10^6}{\sqrt3\cdot132\cdot10^3\cdot0{,}95}=460\ \text{A}$ $\;\;\;$ $P_p=3\,I^2R=3\cdot460^2\cdot7=4{,}45\ \text{MW}$ (**4,5 %**).

**A 400 kV:** $I=152\ \text{A}$ $\;\;\;$ $P_p=3\cdot152^2\cdot7=0{,}48\ \text{MW}$ (**0,5 %**).

![](img/exemple.png){width=16.5cm}

**Relació:** $\dfrac{P_{p,132}}{P_{p,400}}=\left(\dfrac{400}{132}\right)^2=9{,}2$. La diferència, 3,97 MW, durant les 8.760 h de l'any (si la línia anés plena) són **≈ 35.000 MWh**, el consum d'unes **10.000 llars** (a ~3,5 MWh per llar i any, ordre de magnitud).

::: {custom-style="Clau"}
**★ Conclusió:** triplicar la tensió divideix les pèrdues per nou. Si volguéssim les mateixes pèrdues a 132 kV, caldria una secció 9 vegades més gran: més alumini, més pes i torres més robustes. **L'alta tensió estalvia energia i metall.**
:::

**Variant per a l'ESO (la maqueta de la SA).** Una làmpada de 12 W s'alimenta amb 2 × 10 m de cable de coure de 0,5 mm²: $R=\rho\dfrac{L}{S}=0{,}0172\cdot\dfrac{20}{0{,}5}=0{,}69\ \Omega$. **A 6 V:** $I=2\ \text{A}$ i $P_p=I^2R=2{,}8\ \text{W}$ (23 %, i la làmpada fa poca llum). **A 24 V**, amb un transformador elevador a l'inici i un de reductor al final: $I=0{,}5\ \text{A}$ i $P_p=0{,}17\ \text{W}$ (1,4 %). Quatre vegades més tensió, **setze vegades menys pèrdues**.

## 7.1 Segon exemple (batxillerat): quina secció ha de tenir la línia del taller? ★

::: {custom-style="Exemple"}
**▶ Enunciat (Tecnologia i Enginyeria I).** El taller de l'institut és a 60 m del quadre general i necessita una línia trifàsica de **20 kW a 400 V** amb $\cos\varphi=0{,}9$. Els conductors són de coure ($\rho=0{,}0172\ \Omega\cdot\text{mm}^2/\text{m}$). **a)** Quin corrent hi circula? **b)** Quina secció mínima cal perquè la caiguda de tensió no passi del 5 %? **c)** Quines pèrdues hi haurà amb la secció comercial que es triï? **d)** Què passaria si la mateixa potència s'alimentés en monofàsica a 230 V?
:::

**a) Corrent.** $I=\dfrac{P}{\sqrt3\,V\cos\varphi}=\dfrac{20.000}{\sqrt3\cdot400\cdot0{,}9}=32{,}1\ \text{A}$.

**b) Secció per caiguda de tensió.** Amb una línia curta, la reactància es pot negligir i $\Delta V\approx\sqrt3\,I\,R\cos\varphi$, amb $R=\rho L/S$. El 5 % de 400 V són 20 V, i per tant:

$$S\ge\dfrac{\sqrt3\,I\,\rho\,L\cos\varphi}{\Delta V}=\dfrac{\sqrt3\cdot32{,}1\cdot0{,}0172\cdot60\cdot0{,}9}{20}\approx2{,}6\ \text{mm}^2$$

La secció comercial immediatament superior és de **4 mm²**. Però el REBT obliga a comprovar també el **corrent admissible** del cable (ITC-BT-19), que depèn de l'aïllament i de com s'instal·la: per a 32 A, en la majoria de casos cal anar a **6 mm²**. El criteri que mana és el més exigent dels dos.

![](img/seccio.png){width=16.5cm}

**c) Pèrdues amb 6 mm².** $R=0{,}0172\cdot60/6=0{,}172\ \Omega$ per conductor, i $P_p=3\,I^2R=3\cdot32{,}1^2\cdot0{,}172\approx531\ \text{W}$, un **2,7 %**; la caiguda de tensió és de 8,6 V, un 2,1 %.

**d) En monofàsica a 230 V.** $I=20.000/(230\cdot0{,}9)=96{,}6\ \text{A}$, tres vegades més. Amb la mateixa secció, les pèrdues per conductor es multiplicarien per nou i caldrien conductors molt més gruixuts. Per això les potències grans s'alimenten en trifàsica.

::: {custom-style="Clau"}
**★ Conclusió:** el mateix raonament de la línia de 400 kV serveix per a la línia del taller. El corrent mana: més corrent vol dir més caiguda de tensió, més pèrdues i més coure. A escala d'edifici, el REBT fixa la caiguda màxima i el corrent admissible; a escala de país, el càlcul econòmic fixa la tensió de transport. És el mateix $I^2R$.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · El transport d'energia avui en xifres ★

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Xarxa de transport | **46.155 km** de circuit: 22.316 km a 400 kV, 20.488 km a 220 kV, 3.351 km a < 220 kV; 96.025 MVA de transformació | REE, 2026 (dades del 2025) |
| Pèrdues de xarxa | Transport: **1-2 %**. Distribució: 3-4 % tècniques i altres tantes no tècniques | REE, citat per Consumer (dada antiga: ordre de magnitud) |
| Interconnexió amb França | **2,8 GW** → **5 GW** el 2028 amb el Golf de Biscaia (HVDC, 276 km de cable submarí, +2.200 MW) | REE, 2026; BEI, 2025 |
| Planificació de transport 2030 | Proposta inicial de 13.600 M€ per atendre 27,7 GW de demanda; després de les al·legacions, **> 17.000 M€** (en tramitació) | MITECO, 2025 i 2026 |
| Plans d'inversió | **17.900 M€** addicionals en transport i distribució fins al 2030 | RD de plans d'inversió, MITECO, juliol del 2026 |
| Saturació | **> 100 GW** de sol·licituds de connexió de demanda rebutjades (2020-2024) | PwC, 2025 |
| Gas | Xarxa troncal a **72-80 bar**, > 11.000 km; 6 regasificadores (Barcelona, 1969) | Enagás; BOE, 2024 |
| Hidrogen | **BarMar**: 455 km, 2 Mt/any, enginyeria de detall des del juliol del 2026, servei previst el 2032 | H2Med / NaTran, 2026 |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

## 8.1 Preguntes probables del tribunal, amb la resposta

**«Per què els ocells es poden posar sobre un cable d'alta tensió i no s'electrocuten?»** Perquè les dues potes són al mateix conductor, al mateix potencial, i no circula corrent pel seu cos. El perill és quan toquen alhora dos conductors o un conductor i la torre, connectada a terra: per això el RD 1432/2008 obliga a aïllar les zones de les torres on es posen.

**«Per què les línies subterrànies no es fan servir a tot arreu, si no tenen impacte visual?»** Per cost (de 5 a 10 vegades més) i per física: un cable soterrat es comporta com un condensador gran i, en corrent altern, la reactiva limita la longitud. A més, les avaries són més lentes de reparar. Per això es soterren les línies urbanes i les que travessen zones sensibles, i, quan cal molta distància soterrada o submarina, es passa a HVDC.

**«Què és una xarxa intel·ligent?»** Una xarxa amb comptadors digitals, sensors i comunicacions que permet saber en temps real què passa a la mitjana i a la baixa tensió, i gestionar la demanda i la generació distribuïda. Si a l'apagada del 28A les distribuïdores haguessin tingut visibilitat de la FV de menys d'1 MW, n'haurien entès abans el comportament. És una de les recomanacions de l'informe d'ENTSO-E.

**«Quina tensió arriba a casa i amb quina tolerància?»** 230 V entre fase i neutre i 400 V entre fases, a 50 Hz. La distribuïdora ha de mantenir-la dins de ±7 %, i la instal·lació interior de l'habitatge no pot fer caure més d'un 3 % en enllumenat i d'un 5 % en la resta d'usos (REBT).

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022, crit. 6.1 «generació i **distribució**») → la SA «Per què les torres són tan altes?» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**: solucions amb fonaments d'electricitat (crit. 3.1). **CE7**: ús sostenible de la tecnologia i el seu impacte | Bloc *Tecnologia sostenible*: l'energia com a factor clau, eficiència i consum responsable. Circuits: $V=IR$, $P=VI$ |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en el càlcul i els projectes | Potència, energia, instal·lacions de l'habitatge |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE6**, **criteri 6.1**: «analitzar i avaluar els diferents sistemes de generació i distribució d'energia elèctrica i les característiques dels mercats energètics, desenvolupant els càlculs necessaris per determinar-ne i valorar-ne l'eficiència i l'impacte» | Bloc *Tecnologia sostenible*: sistemes i mercats energètics, transició renovable, autoconsum |
| **Tecnologia i Enginyeria II / Electrotècnia** | Corrent altern, trifàsica, transformador | Enllaç amb els temes 49, 54 i 56 |

**Interdisciplinarietat:** Física i Química (llei de Joule, inducció), Matemàtiques (funció quadràtica i escala logarítmica, com a la gràfica de l'apartat 2) i Ciències Socials (el mapa de la xarxa i l'impacte territorial de les línies). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «Per què les torres són tan altes?» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 7 sessions):** des del pati de l'institut es veu una línia d'alta tensió. Una alumna pregunta per què no es porta l'electricitat a 230 V, com a casa, si seria més segur. L'alumnat ho ha d'esbrinar amb una maqueta i dissenyar la xarxa elèctrica d'un poble imaginari.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Foto de la línia i del CT més proper a l'institut. Detectar concepcions prèvies: «l'electricitat es gasta pel camí», «com més tensió, més pèrdues» | Pensament crític |
| 2 Investigació | Repassar $P=VI$ i $R=\rho L/S$; mesurar la resistència de 20 m de cable fi amb el multímetre | CE3, crit. 3.1 |
| 3 Experimentació | Maqueta: línia de 2 × 10 m alimentant una làmpada de 12 W, primer a 6 V i després a 24 V, amb transformadors homologats. Mesurar la tensió als dos extrems i calcular les pèrdues | Descobreixen que les pèrdues cauen amb el quadrat |
| 4 Disseny | Dibuixar la xarxa d'un poble de paper: on va la subestació, on van els CT, quina topologia (radial o en anell) i per què | CE3, CE7 |
| 5 Comunicació | Pòster tipus infografia i defensa davant d'un «ajuntament» (la resta del grup) | Comunicació |

**Avaluació:** rúbrica de la CE3 (muntatge, mesura i càlcul) i de la CE7 (argumentació), coavaluació de la defensa i diari de laboratori amb les mesures. **DUA:** guia amb fotos per al muntatge, full de càlcul amb les fórmules ja preparades com a bastida, rols rotatius (muntatge, mesura, càlcul, comunicació) i lliurament oral, escrit o visual. **Context local:** sortida curta per localitzar els CT del barri i les línies que arriben a Caldes de Montbui; amb el visor de mapes de l'ICGC es pot seguir el traçat.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Maqueta:** l'alumnat treballa sempre a **≤ 24 V** (molt baixa tensió de seguretat), amb transformadors de seguretat tancats i homologats; el costat de 230 V no es manipula mai. Fonts amb limitació de corrent i cables que no s'escalfin: si un cable fi s'escalfa, és justament l'efecte Joule, però cal tallar. **⚠ Línies reals:** mai no s'han d'acostar estels, drons ni canyes de pescar a una línia; a AT l'arc salta abans de tocar. Els ocells no s'electrocuten perquè no tanquen circuit entre dos punts amb diferència de potencial. **⚠ Gas:** si fa olor de gas, no s'encén cap llum ni interruptor, es ventila i es truca al 112. **Marc:** Llei 31/1995 de prevenció de riscos laborals, RD 614/2001 (risc elèctric) i normes d'aula-taller (temes 17-19).
:::

## 9.4 Idees prèvies i progressió per cursos

L'idea prèvia més forta és la del **consum de corrent**: l'alumnat creu que el corrent «es gasta» a la bombeta i que en torna menys pel cable de retorn. Associada a aquesta, hi ha la idea que «l'electricitat es perd pel camí» com l'aigua d'una canonada que goteja, que com més tensió hi ha més es perd (quan és al revés) i que l'electricitat ve de l'endoll, sense pensar en la xarxa que hi ha darrere. També és habitual creure que una línia d'alta tensió és perillosa només si la toques, quan l'arc pot saltar abans. Funciona molt bé mesurar el corrent als dos costats de la làmpada amb dos amperímetres (és el mateix) i mesurar la tensió als dos extrems d'un cable llarg (és diferent): així queda clar que el que es «perd» no és corrent, sinó energia, que es converteix en calor al cable.

![](img/progressio.png){width=16.5cm}

La **progressió** arrenca a 1r i 2n d'ESO amb el circuit, el generador i el receptor. A 3r, la potència, la llei de Joule i la maqueta de la SA. A 4t, la instal·lació de l'habitatge, des de la caixa general de protecció fins al quadre i els circuits, amb el REBT. A 1r de batxillerat, la xarxa elèctrica com a sistema, el mercat i el càlcul d'eficiència del criteri 6.1, amb exemples com el de l'apartat 7.1. I a 2n, o a Electrotècnia, la trifàsica, el factor de potència i el transformador.

::: {custom-style="Memoria"}
**◆ Frase per a l'aula: «el corrent no es gasta; l'energia sí que es transforma, i als cables es transforma en calor».** És la idea que fa entendre per què pugem la tensió.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Transportar energia és triar el vector i la forma que perden menys. Per a l'electricitat, això vol dir **alta tensió**, perquè les pèrdues van amb el quadrat del corrent, i **corrent altern**, perquè el transformador ho fa possible; l'HVDC hi és on la distància o el mar ho exigeixen. El repte d'aquesta dècada ja no és només portar l'energia de les centrals a les ciutats, sinó **fer una xarxa en dos sentits**: més interconnectada, més digital i amb prou capacitat per a l'autoconsum, el vehicle elèctric i la nova indústria. Sense xarxa no hi ha transició energètica.
:::

A l'aula, el tema permet passar de «l'electricitat es gasta pel camí» a «l'energia es transforma en calor als cables, i podem decidir quanta». Connecta amb els temes 1 (producció), 3 (consum i autoconsum), 49 (transformador), 53 (instal·lacions de l'habitatge), 54-55 (circuits) i 56 (factor de potència).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i informes (consultats el novembre del 2026):** REE, *El sistema eléctrico* (fullets autonòmics 2025, publicats el juliol del 2026) i *Folleto corporativo 2026* · REE, notes de premsa sobre el Golf de Biscaia (juliol i agost del 2026) i la subestació de San Fernando amb STATCOM (gener del 2026) · CNMC, acord CNMC-CRE sobre el Golf de Biscaia · BEI, finançament del Golf de Biscaia (juny del 2025) · MITECO, *Propuesta de desarrollo de la red de transporte con horizonte 2030* (octubre del 2025) i nova proposta (setembre del 2026) · MITECO, RD de plans d'inversió de les xarxes (juliol del 2026) · PwC, *Redes eléctricas, transición energética e industrialización* (2025) · H2Med / NaTran, *BarMar enters FEED phase* (juliol del 2026) · Enagás, catàleg d'activitats i plantes de GNL · ENTSO-E, informes sobre l'apagada del 28 d'abril de 2025.

**Normativa:** RD 223/2008 (línies d'alta tensió, ITC-LAT) · RD 337/2014 (subestacions i centres de transformació) · RD 842/2002 (REBT) · RD 919/2006 (combustibles gasosos) · ADR i RD 97/2014 (mercaderies perilloses) · Llei 31/1995 i RD 614/2001 · Decret 175/2022 i Decret 171/2022.

**Llibres:** Checa, *Líneas de transporte de energía* (Marcombo) · Fraile Mora, *Máquinas eléctricas* (McGraw-Hill) · Grainger i Stevenson, *Análisis de sistemas de potencia* (McGraw-Hill) · MacKay, *Sustainable Energy — without the hot air* (2009) · llibres de text de Tecnologia i Enginyeria I i d'Electrotècnia · TERMCAT, *Diccionari d'electrotècnia*.

**Material base:** Oposinet T3/Tema 2, contrastat amb T1/Tema 2A i 2B, T2/Tema 2, T5/Tema 2 i T6/Tema 2.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Transport a 380 kV; BT a 220/380 V o 127/220 V | Transport a **400 kV**; BT a **230/400 V** |
| Els conductors són «de coure, perquè és més barat» | Les línies aèries són d'**alumini amb ànima d'acer**; el coure és més car i pesat |
| «La CC seria millor, però no es pot generar a alta tensió»; rectificadors de mercuri | L'**HVDC** existeix des de fa dècades, amb convertidors de tiristors i avui d'**IGBT** (Baixàs-Santa Llogaia, 2015; Golf de Biscaia, 2028) |
| «L'electricitat no es pot emmagatzemar» | No s'emmagatzema a la xarxa, però sí convertida (bombeig, bateries): vegeu el tema 1 |
| El gas «s'emmagatzema en gasòmetres» | Gasòmetres eren del gas ciutat; el gas natural es guarda en **emmagatzematges subterranis** i tancs de GNL |
| Mitja pressió < 0,4 bar i baixa < 0,05 bar | Classificació actual (RD 919/2006): AP B > 16 bar, AP A 4-16, MP B 0,4-4, MP A 0,05-0,4, BP ≤ 0,05 bar |
| RD 74/1992 de mercaderies perilloses | Derogat: s'aplica l'**ADR** i el **RD 97/2014** |
| Països amb molt de gas: «URSS» | Rússia; avui els grans exportadors de GNL són els EUA, Qatar i Austràlia |
| Regla «kV = km/2» | Regla empírica antiga; la tensió es tria per estudi econòmic |
| Les xarxes en anell de MT funcionen tancades | En MT s'operen **obertes** en un punt i es tanquen en cas d'avaria |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **3 Consum** | Pèrdues de xarxa (8) · autoconsum i flux bidireccional (5.4) · interconnexions (5.3) · l'apagada del 28A (5.2) |
| **49 Màquines de CA** | Transformador: relació, pèrdues, refrigeració (2.2) |
| **53 Instal·lacions d'habitatge** | De CT a l'escomesa (3.1) · diferencial i magnetotèrmic (4.2) · seguretat elèctrica (9.3) |
| **54-55 Circuits** | $R=\rho L/S$ i la variant ESO de l'exemple (7) |
| **56 Potència en CA** | $P_p$ amb $\cos\varphi$ (2.1) · per què es penalitza la reactiva |
| **54-56 i 65** | L'apagada com a cas de cascada i control de tensió (5.2) |
| **17-19 Seguretat** | Risc elèctric, RD 614/2001, línies i estels (9.3) |
| **Comú** | Introducció (1), encaix al currículum (9.1), bibliografia (11) i la infografia de l'escala de tensions |
