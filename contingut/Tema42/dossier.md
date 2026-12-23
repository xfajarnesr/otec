# Tema 42 · Dossier de consulta

*Mesura de magnituds: instruments i procediments. L'error en la mesura · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 25 minuts durant la preparació. Si vas just de temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició:** «**U**na **L**ectura **E**s **E**quivoca **S**empre». **U**nitats (l'SI) → **L**ongitud (peu de rei i micròmetre) → **E**lèctriques (i la resta de magnituds) → **E**rror → **S**ortida (el resultat, amb el seu ±). La frase, a més, és la idea del tema: tota lectura té error, i l'ofici és saber quant.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una mesura no és un número, és un número, una unitat i un dubte ben calculat.* Sense unitat no sabem de què parlem; sense dubte (la **incertesa**), no sabem quant ens en podem refiar.
:::

Dona el mateix cargol i el mateix peu de rei a deu persones i demana'n el diàmetre. Sortiran tres o quatre valors diferents, i ningú no haurà fet res malament. **Mesurar** és comparar una magnitud amb una altra de la mateixa espècie que prenem com a unitat, i en tota comparació hi intervenen un objecte, un instrument, un procediment, una persona i un ambient. Cadascun hi posa la seva part de dubte. La **metrologia** és la ciència que ho estudia, i té tres branques: la **científica** (definir les unitats i fer-ne patrons), la **industrial** (que les peces encaixin) i la **legal** (que la balança del mercat no enganyi).

Convé separar tres verbs que sovint es barregen. **Mesurar** és obtenir un valor. **Verificar** és comprovar si una cosa compleix un requisit, encara que no en sapiguem el valor: un calibre passa-no-passa verifica, però no mesura. **Calibrar** és comparar un instrument amb un patró i anotar-ne la diferència. Calibrar no és reparar ni ajustar: després del calibratge l'instrument pot continuar marcant malament, però ja sabem quant.

![](img/mapa.png){width=16.5cm}

**Una història que passa per Barcelona.** El 1791 l'Assemblea francesa va decidir que el metre seria la deumilionèsima part del quadrant de meridià. Per saber-ne la llargada, Delambre i Méchain van mesurar per triangulació l'arc entre Dunkerque i Barcelona, del 1792 al 1798. A Barcelona, Méchain va determinar la latitud des del castell de Montjuïc i, després, des d'un hostal de la ciutat, i els dos resultats no lligaven per uns 3 segons d'arc. Ho va amagar i se'n va turmentar fins a la mort, com explica l'historiador Ken Alder (2002). Les seves lectures eren molt repetibles; el problema era un efecte que afectava totes les mesures de la mateixa manera. Méchain havia topat, sense tenir-ne la paraula, amb la diferència entre **precisió** i **exactitud**, que és el cor d'aquest tema. El metre, per cert, va sortir uns 0,2 mm massa curt, sobretot perquè la Terra no és l'el·lipsoide que suposaven.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** L'octubre del 2026, la 28a Conferència General de Pesos i Mesures va fixar el camí per redefinir el **segon** amb rellotges òptics: la proposta s'ha de presentar el **2030** (BIPM, 2026). I des del 2019 cap unitat no depèn ja d'un objecte: el quilogram surt de la constant de Planck.
:::

# ![](img/ic_atom_D.png){height=0.55cm} 2 · Magnituds, unitats i traçabilitat ★

::: {custom-style="Clau"}
**★ En una línia:** l'**SI** té **set unitats bàsiques**, i des del 20 de maig del 2019 totes es defineixen fixant el valor de **set constants**. La **traçabilitat** és la cadena de calibratges que uneix el peu de rei del taller amb aquestes constants.
:::

## 2.1 Magnituds

Una **magnitud** és una propietat que es pot expressar amb un número i una referència. N'hi ha de **bàsiques** (longitud, massa, temps, corrent, temperatura, quantitat de matèria i intensitat lluminosa) i de **derivades**, que surten de les bàsiques amb una equació: la velocitat, la força, la tensió. N'hi ha d'**escalars**, que queden definides amb un valor, i de **vectorials**, que necessiten també direcció i sentit. I segons com les obtenim, la mesura és **directa** (llegim el valor a l'instrument) o **indirecta** (el calculem a partir d'altres mesures): la densitat d'una peça és indirecta gairebé sempre. Aquesta distinció tornarà a l'apartat 7, perquè en una mesura indirecta els errors es **propaguen**.

L'**anàlisi dimensional** és el control de qualitat més barat que hi ha. Si calculem una pressió i ens surten kg·m/s², hem calculat una força. L'alumnat ho pot fer servir a qualsevol problema abans de tocar la calculadora.

## 2.2 El Sistema Internacional, versió 2019

![](img/si.png){width=16.5cm}

Fins al 2019, el quilogram era un cilindre de platí-iridi guardat a Sèvres. Tenia un inconvenient de fons: era el quilogram **per definició**, de manera que, si perdia un gra de pols, qui canviava de massa era la resta de l'univers. En les comparacions amb les còpies oficials s'havien trobat diferències d'uns 50 micrograms en un segle. Ara el valor de la constant de Planck és exacte, i una **balança de Kibble**, que compara potència mecànica i potència elèctrica, permet realitzar el quilogram en qualsevol laboratori ben equipat.

El metre explica el mateix canvi pas a pas: fracció del meridià (1791), barra de platí-iridi (1889), 1.650.763,73 longituds d'ona del criptó 86 (1960) i, des del **1983**, la distància que recorre la llum en el buit en 1/299.792.458 de segon. La idea és sempre la mateixa: passar d'un objecte, que es pot perdre o gastar, a una constant de la natura, que és igual per a tothom.

::: {custom-style="Memoria"}
**◆ Com s'escriuen les unitats (RD 2032/2009):** espai entre número i símbol (**25 mm**, també 20 °C i 5 %); símbols **sense punt ni plural** (kg, no kgs. ni Kg); majúscula només si ve d'un nom propi (**N, Pa, V**, però m i s); el nom de la unitat, sempre en minúscula (newton, volt); i el prefix **k** de quilo, en minúscula. Un «Km» en un guió davant del tribunal fa mal.
:::

**Quan la unitat falla, tot falla.** El setembre del 1999 la NASA va perdre la sonda **Mars Climate Orbiter**. Un programa de terra lliurava l'impuls dels motors en lliures-força segon i el de navegació el llegia com a newtons segon: un factor **4,45**. La sonda va arribar a Mart uns 170 km massa avall (NASA, 1999 i 2009). La comissió d'investigació hi va afegir un matís que val per a l'aula: l'error d'unitats era petit i corregible; el que va fallar és que ningú no va comprovar la mesura.

## 2.3 La traçabilitat i qui la garanteix

Si el peu de rei del taller marca 25,00 mm, per què ens ho hem de creure? Perquè s'ha comparat amb uns blocs patró, que s'han comparat amb uns de millors, que s'han comparat amb un làser estabilitzat, que realitza la definició del metre. Aquesta cadena ininterrompuda de calibratges documentats, cadascun amb la seva incertesa, és la **traçabilitat**.

![](img/tracabilitat.png){width=16.5cm}

A dalt de tot hi ha el **BIPM**, l'oficina internacional de Sèvres. A cada país hi ha un institut nacional: a Espanya, el **Centro Español de Metrología** (CEM). A sota hi ha els laboratoris de calibratge acreditats per l'**ENAC** segons la norma ISO/IEC 17025, i finalment, les empreses. La **Llei 32/2014, de metrologia**, i el RD 244/2016 regulen el control dels aparats que afecten la butxaca, la seguretat o la justícia: comptadors, bàscules, sortidors, taxímetres, etilòmetres i radars. Quan compres fruita, l'adhesiu de verificació de la bàscula és l'última baula de la cadena.

# ![](img/ic_calibre_D.png){height=0.55cm} 3 · Mesurar longituds i angles ★

::: {custom-style="Clau"}
**★ En una línia:** el **peu de rei** guanya resolució amb el **nònius** (0,1, 0,05 o 0,02 mm) i el **micròmetre**, amb un **cargol** de pas conegut (0,01 mm). Resolució = divisió de l'escala principal entre nombre de divisions de l'auxiliar.
:::

## 3.1 Les paraules que descriuen un instrument

Abans de triar un instrument cal llegir-ne la fitxa. El **camp de mesura** és l'interval on funciona (de 0 a 150 mm). La **resolució** és el canvi més petit que es pot llegir. La **sensibilitat** és quant canvia la indicació quan canvia la magnitud: 10 mV per grau en un sensor LM35. La **repetibilitat** és la proximitat entre lectures fetes en les mateixes condicions; la **reproductibilitat**, entre lectures fetes per persones, llocs o aparells diferents. I l'**error màxim permès** és el límit que el fabricant o la norma garanteix.

::: {custom-style="Alerta"}
**⚠ Resolució no és exactitud.** Una balança de bany digital que marca 71,4 kg té una resolució de 0,1 kg i es pot equivocar d'un quilo. Més decimals a la pantalla no volen dir més veritat. És la confusió més estesa entre l'alumnat i també en els temaris antics.
:::

## 3.2 Regles, cintes i peu de rei

La **cinta** i la **regla** graduada, amb una resolució d'1 mm o 0,5 mm, serveixen per traçar i per a fusta. El ganxo d'una cinta mètrica es mou una mica, i no és un defecte: es desplaça just el seu gruix, perquè la mesura sigui igual tant si s'enganxa per fora com si s'empeny per dins.

El **peu de rei** té una escala fixa en mil·límetres i un cursor amb una segona escala, el **nònius** (pel portuguès Pedro Nunes; la forma lineal actual és de Pierre Vernier, 1631). Mesura exteriors amb les boques grans, interiors amb les petites i fondàries amb la vareta. El truc és que $n$ divisions del nònius ocupen $n-1$ mil·límetres. Cada divisió és una mica més curta que un mil·límetre, i la diferència és la resolució:

$$r=D-d=D-\frac{n-1}{n}D=\frac{D}{n}$$

Amb 10 divisions, $r=0{,}1$ mm; amb 20, 0,05 mm; amb 50, 0,02 mm. **Com es llegeix:** els mil·límetres sencers són els que queden a l'esquerra del zero del nònius, i la fracció la dona l'única ratlla del nònius que **coincideix** amb una de la regla. Avui la majoria són digitals, amb un sensor capacitiu i una resolució de 0,01 mm, però amb un error permès típic de ±0,02 o ±0,03 mm: un altre exemple que resolució i exactitud no són el mateix.

![](img/lectures.png){width=16.5cm}

## 3.3 El micròmetre

El **micròmetre** o pàlmer (per Jean Laurent Palmer, 1848) converteix un gir en un avanç. Amb un cargol de pas $p=0{,}5$ mm i un tambor de 50 divisions, cada divisió val $r=p/n=0{,}5/50=0{,}01$ mm. **Com es llegeix:** mil·límetres i mitjos mil·límetres visibles al cilindre, més les divisions del tambor. L'error clàssic és no veure la ratlla del mig mil·límetre i equivocar-se de 0,5 mm justos. El **trinquet** limita la força i fa que tothom premi igual: l'instrument està dissenyat per eliminar una font d'error humana.

**Per què és més exacte que el peu de rei?** No només per la resolució. Al micròmetre, la peça està alineada amb l'escala; al peu de rei, l'escala queda al costat i, si la boca mòbil balla una mica, la lectura canvia. És el **principi d'Abbe** (1890): *la longitud que es mesura i l'escala han d'estar sobre la mateixa línia*. És una resposta que distingeix un aspirant.

## 3.4 Comparar en lloc de mesurar

El **rellotge comparador** no dona una cota, sinó una **diferència**. El palpador mou una cremallera i uns engranatges que amplifiquen el desplaçament, i cada divisió val 0,01 mm (0,001 mm en els mil·lesimals). Es posa a zero amb un patró i després s'hi passa la peça. Serveix també per comprovar si un eix gira centrat o si la taula d'una fresadora és plana.

El patró són els **blocs patró** (Carl Edvard Johansson, cap al 1896): paral·lelepípedes d'acer trempat, ceràmica o carbur, tan plans que s'adhereixen quan els fas lliscar l'un sobre l'altre. Un bloc de grau 0 de fins a 10 mm té una desviació permesa de ±0,12 µm (ISO 3650). Es combinen: per formar 41,385 mm es parteix de l'últim decimal, $1{,}005+1{,}38+9+30$. Amb un joc de 87 peces es poden formar desenes de milers de mides.

A la indústria, sovint no cal saber la mida, sinó si la peça és bona. El **calibre passa-no-passa** té dos extrems, un amb la mida mínima del forat i l'altre amb la màxima: el primer ha d'entrar i el segon, no. És ràpid i no deixa lloc a la interpretació. Per a sèries llargues o formes complexes hi ha la **màquina de mesura per coordenades** (CMM), que palpa punts en tres dimensions, i els **projectors de perfils** i escàners òptics, que mesuren sense tocar.

![](img/escala.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ La regla del 10:** l'instrument ha de ser unes **deu vegades** millor que la tolerància que vols comprovar (com a mínim, entre tres i quatre). Per a una tolerància de ±0,5 mm n'hi ha prou amb el peu de rei; per a ±0,05 mm cal el micròmetre. I al revés: mesurar un llistó de fusta amb micròmetre és perdre el temps, perquè la fusta canvia més amb la humitat.
:::

## 3.5 Angles i grans distàncies

Els angles es mesuren amb el **transportador** (1°), amb el **goniòmetre** universal, que té un nònius circular de 5 minuts, i, quan cal més exactitud, amb la **regla de sinus**: una barra sobre dos cilindres separats una distància $L$, que s'inclina amb blocs patró d'alçada $H$. L'angle surt de $\sin\alpha=H/L$: amb $L=100$ mm i $H=25{,}88$ mm, $\alpha=15{,}0°$. És una idea preciosa per a l'aula: un angle mesurat amb longituds. El **nivell** compara amb l'horitzontal, i l'**inclinòmetre** del mòbil ho fa amb un acceleròmetre.

Per a distàncies grans, la cinta deixa pas a la llum. El **distanciòmetre làser** mesura el desfasament o el temps de vol d'un feix. L'**estació total** hi afegeix els angles i és l'eina del topògraf. Els sistemes per satèl·lit (**GNSS**: GPS, Galileo) mesuren el temps que triga el senyal de quatre satèl·lits o més, perquè hi ha quatre incògnites: $x$, $y$, $z$ i l'error del rellotge del receptor. Un nanosegon són 30 cm. Un mòbil es queda en uns metres; amb correccions diferencials (RTK) s'arriba al centímetre.

# ![](img/ic_mesura_D.png){height=0.55cm} 4 · Mesures elèctriques ★

::: {custom-style="Clau"}
**★ En una línia:** el **voltímetre** va en **paral·lel** i té molta resistència; l'**amperímetre** va en **sèrie** i en té molt poca; l'**ohmímetre**, sempre **sense tensió**. L'instrument ideal no altera el circuit; el real, sempre una mica.
:::

## 4.1 Connectar bé

![](img/electriques.png){width=16.5cm}

L'instrument analògic clàssic és el **galvanòmetre de bobina mòbil**: el corrent crea un parell en una bobina dins del camp d'un imant, i una molla l'equilibra. Amb ell es construeixen els altres dos. Si un galvanòmetre de 50 Ω arriba al fons d'escala amb 1 mA, per fer-ne un voltímetre de 10 V hi posem una resistència en sèrie de $10/0{,}001-50=9.950$ Ω. Per fer-ne un amperímetre d'1 A hi posem un **shunt** en paral·lel de $0{,}05/0{,}999\approx0{,}050$ Ω, per on passa gairebé tot el corrent. Els **digitals** converteixen la tensió en un número amb un convertidor analògic-digital, i tota la resta de magnituds es transforma primer en tensió.

La **resistència** es mesura fent passar un corrent conegut i llegint la tensió. Per a valors molt petits, els cables ja compten: si tenen 0,2 Ω i mesurem un shunt d'1 Ω, l'error és del 20 %. La solució és el **mètode de quatre fils** o de Kelvin, que porta el corrent per dos cables i llegeix la tensió per dos més, per on gairebé no passa corrent (el tema 29 en parla com a «quatre puntes»). Per a aïllaments es fa servir el **megaòhmmetre**, amb 500 V de contínua.

El **pont de Wheatstone** és un mètode de **zero**: s'ajusta una resistència coneguda fins que el galvanòmetre no marca res, i aleshores $R_x=R_3\,R_2/R_1$. La gràcia és que el resultat no depèn de la tensió de la pila ni de la calibració del galvanòmetre, que només ha de saber dir «zero». Una balança de plats funciona igual. Avui el pont viu dins les bàscules electròniques i les galgues extensomètriques.

## 4.2 Potència, energia i formes d'ona

En contínua, $P=U\,I$, i n'hi ha prou amb dos aparells. En alterna, el producte de voltímetre i amperímetre dona la potència **aparent**; per a l'activa cal un **vatímetre**, amb un circuit de corrent en sèrie i un de tensió en paral·lel, perquè té en compte el desfasament (tema 56). El **comptador** integra la potència en el temps i dona kWh. El de disc giratori funcionava amb corrents induïts; el digital mostreja tensió i corrent i envia les lectures a distància.

La **pinça amperimètrica** mesura el corrent sense obrir el circuit, perquè detecta el camp magnètic al voltant del cable. S'ha d'abraçar **un sol conductor**: si s'hi posen la fase i el neutre alhora, marca zero, i si no marca zero hi ha una fuita. L'**oscil·loscopi** dibuixa la tensió en funció del temps, i permet veure el que cap número no diu: soroll, rebots, desfasaments. I amb ones no sinusoidals només és fiable un aparell de **veritable valor eficaç** (*true RMS*).

## 4.3 L'efecte de càrrega: mesurar canvia el que es mesura

Dues resistències d'1 MΩ en sèrie amb 10 V: a cadascuna hi ha 5 V exactes. Si hi connectem un multímetre amb 10 MΩ de resistència interna, en paral·lel amb una d'elles, la combinació val 0,909 MΩ i la pantalla marca **4,76 V**. L'aparell funciona perfectament; el que passa és que, en connectar-lo, hem canviat el circuit. És un error del **4,8 %** que no surt a cap manual, i no és exclusiu de l'electricitat: un termòmetre fred refreda la mostra, un palpador deforma una goma i un manòmetre treu una mica d'aire del pneumàtic.

::: {custom-style="Memoria"}
**◆ Com es llegeix «±(0,5 % + 2 dígits)».** És l'error d'un multímetre digital: el 0,5 % **de la lectura** més 2 unitats de l'última xifra. A l'escala de 20 V, amb resolució de 0,01 V, una lectura de 5,02 V té un error màxim de $0{,}005\cdot5{,}02+0{,}02=0{,}045$ V. En els analògics es parla de **classe**: classe 1,5 vol dir l'1,5 % **del fons d'escala**, sigui quina sigui la lectura.
:::

**Conseqüència pràctica.** Un voltímetre analògic de classe 1,5 i 300 V es pot equivocar de ±4,5 V a qualsevol punt. Si llegeix 240 V, és un 1,9 %; si llegeix 30 V, és un **15 %**. Per això es tria sempre l'escala que faci treballar l'agulla a l'últim terç. Es comença per la més alta, per seguretat, i es baixa.

![](img/classe.png){width=16.5cm}

# ![](img/ic_termometre_D.png){height=0.55cm} 5 · Altres magnituds i mesura amb sensors

::: {custom-style="Clau"}
**★ En una línia:** gairebé tots els instruments actuals fan el mateix camí: un **sensor** converteix la magnitud en un senyal elèctric, un circuit l'**adapta**, un convertidor el fa **número** i un programa el **corregeix**.
:::

![](img/altres.png){width=16.5cm}

**Massa i força.** Una balança de plats compara masses i donaria el mateix a la Lluna. Una bàscula electrònica mesura una **força** amb una cèl·lula de càrrega i la divideix per $g$, i per això les de laboratori s'ajusten al lloc on són: entre l'equador i els pols, $g$ canvia un 0,5 %. **Massa i pes no són el mateix**, i els instruments també ho diuen.

**Temperatura.** El termòmetre de líquid i el bimetall aprofiten la dilatació. La **Pt100** és una resistència de platí que val 100 Ω a 0 °C i 138,5 Ω a 100 °C: estable i lineal. El **termoparell** genera una tensió entre dues unions de metalls diferents (uns 41 µV per grau en el tipus K) i arriba a més de 1.000 °C. L'**NTC** és barata i molt sensible, però gens lineal. El termòmetre d'**infrarojos** mesura sense tocar, i depèn de l'**emissivitat** de la superfície: davant d'una cassola d'acer polit dona un valor molt més baix que el real. Un tros de cinta aïllant negra enganxat a la cassola ho arregla.

**Pressió, cabal, velocitat i temps.** El manòmetre de **Bourdon** és un tub corbat que es redreça amb la pressió; mesura la pressió **relativa**, i per a l'absoluta cal sumar-hi l'atmosfèrica (1.013 hPa de mitjana al nivell del mar). El tub de **Pitot** dona la velocitat d'un fluid a partir d'una diferència de pressions. El **tacòmetre** i l'encoder compten voltes, i l'**estroboscopi** les congela amb llampades. El **temps** és la magnitud que mesurem amb més exactitud, amb diferència, i per això convé convertir-hi les altres: la distància d'un radar, d'un sonar o d'un satèl·lit és, en realitat, un temps.

## 5.1 Mesurar amb un Arduino

L'aula-taller té avui un laboratori de metrologia per pocs euros. El convertidor d'un Arduino UNO divideix 5 V en 1.024 graons: **4,9 mV** per graó. Amb un LM35, que dona 10 mV per grau, la resolució és d'uns 0,5 °C. Però si l'ordinador alimenta la placa a 4,8 V en lloc de 5, **totes** les lectures surten un 4 % altes: és un error sistemàtic de manual, i es corregeix mesurant la tensió de referència amb un multímetre.

El sensor d'ultrasons HC-SR04 mesura el temps d'anada i tornada d'un pols: $d=v\,t/2$. Si $t=1.166$ µs i $v=343$ m/s, $d=20{,}0$ cm. La velocitat del so, però, depèn de la temperatura, $v\approx331{,}3+0{,}606\,T$: entre 0 °C i 30 °C canvia un **5,5 %**. Un termòmetre al costat i una línia de codi ho compensen. Són tres idees del tema en un sol muntatge: resolució, error sistemàtic i correcció.

**Calibrar un sensor en deu minuts.** Es mesuren entre cinc i sis valors coneguts repartits per tot el camp (per exemple, l'ultrasò a 5, 10, 20, 40 i 80 cm d'una paret, amb la cinta mètrica com a referència) i es dibuixa la lectura en funció del valor de referència. Si l'aparell fos perfecte, sortiria una recta de pendent 1 que passa per l'origen. L'ordenada a l'origen és l'**error de zero**; el pendent diferent d'1 és l'**error de guany**; i la dispersió dels punts al voltant de la recta és l'error aleatori. La recta de regressió, girada, és la correcció que s'escriu al programa. A Matemàtiques Aplicades hi ha una sessió sencera de funció lineal amb sentit.

# ![](img/ic_diana_D.png){height=0.55cm} 6 · L'error en la mesura ★

::: {custom-style="Clau"}
**★ En una línia:** l'**error sistemàtic** desvia totes les lectures cap al mateix costat i es **corregeix**; l'**aleatori** les escampa i es redueix **repetint**. Precisió és poca dispersió; exactitud, ser a prop del valor vertader.
:::

## 6.1 Error absolut i relatiu

L'**error absolut** és la diferència entre el valor mesurat i el de referència, $e=x-x_{ref}$. Té unitats i signe. L'**error relatiu** és el quocient $e_r=|e|/|x_{ref}|$, i se sol donar en tant per cent. És el que permet comparar: un error d'1 mm en una taula d'1 m és un 0,1 %; el mateix mil·límetre en una rosca de 5 mm és un 20 %. El primer no el nota ningú, i el segon fa inservible la peça.

Hi ha un problema que cal dir en veu alta: **el valor vertader no es coneix mai**. Si el sabéssim, no caldria mesurar. L'error només es pot calcular quan comparem amb un patró o amb un valor acceptat. En tots els altres casos parlem d'**incertesa** (apartat 7).

## 6.2 Precisió i exactitud

![](img/diana.png){width=16.5cm}

La diana ho explica en deu segons. **Precisió** és que els impactes estiguin junts. **Veracitat** és que el seu centre coincideixi amb el de la diana. **Exactitud** és que passin totes dues coses. El cas perillós és el segon: impactes molt junts i lluny del centre. Els números són tan iguals que fan confiança, i estan malament.

**Un cas famós.** El setembre del 2011, l'experiment **OPERA** va anunciar que uns neutrins enviats del CERN al Gran Sasso arribaven uns 60 nanosegons abans que la llum. Havien analitzat unes 16.000 deteccions i la incertesa estadística era de pocs nanosegons. El 2012 es va trobar una connexió de fibra òptica mal ajustada que retardava el senyal del rellotge. Milers de repeticions no havien servit de res, perquè **la mitjana no cura un error sistemàtic**. Els científics, a més, ho van fer bé: van publicar les dades i van demanar que algú els trobés l'error.

## 6.3 D'on vénen els errors

![](img/fonts.png){width=16.5cm}

Dels **instruments** vénen l'error de zero (un peu de rei que tancat marca 0,05 mm), el desgast, la deformació i la falta de linealitat. De la **persona**, el **paral·laxi**, que es produeix quan no mirem l'escala perpendicularment (els bons aparells d'agulla porten un mirall per evitar-lo), l'estimació entre dues ratlles, la pressió i el temps de reacció, d'unes dues dècimes de segon. Del **mètode**, l'efecte de càrrega o una fórmula simplificada. De l'**ambient**, la temperatura, la humitat, les vibracions i el soroll elèctric. I de la **peça** mateixa, que mai no és perfectament rodona ni plana.

**La temperatura mereix un càlcul.** Totes les cotes industrials es refereixen a **20 °C** (ISO 1). Un eix d'acer de 200 mm mesurat a 30 °C s'ha allargat $\Delta L=\alpha\,L\,\Delta T=11{,}5\cdot10^{-6}\cdot200\cdot10=0{,}023$ mm: més de dues divisions del micròmetre. Si l'instrument també és d'acer i és a la mateixa temperatura, els dos efectes gairebé es compensen. Si la peça és d'alumini, que es dilata el doble, no.

Les **equivocacions** (llegir 5,28 en lloc de 5,78, copiar malament, oblidar la unitat) no són errors en sentit metrològic: són *pífies*, i s'eviten repetint i revisant. Un valor estrany, però, no s'esborra perquè ens molesti: s'investiga la causa i, si no se'n troba cap, s'aplica un criteri estadístic decidit per endavant.

::: {custom-style="Memoria"}
**◆ Prova ràpida per saber de quin tipus és un error:** repeteix la mesura. Si el valor balla, és **aleatori**. Si surt sempre igual però no lliga amb un altre instrument o un altre mètode, és **sistemàtic**. Per això el control no es fa amb la mateixa eina, sinó amb una de diferent.
:::

# ![](img/ic_gauss_D.png){height=0.55cm} 7 · Del conjunt de lectures al resultat: la incertesa ★

::: {custom-style="Clau"}
**★ En una línia:** el resultat es dona com a **mitjana ± incertesa expandida**, amb unitat i nivell de confiança: *d = (25,00 ± 0,02) mm, k = 2*. La incertesa no diu que ens hàgim equivocat, sinó on és raonable que hi hagi el valor.
:::

## 7.1 Repetir: mitjana, desviació i campana

Quan hi ha moltes causes petites i independents, les lectures es reparteixen segons la **campana de Gauss**. El centre s'estima amb la **mitjana** $\overline{x}$ i l'amplada, amb la **desviació estàndard**:

$$s=\sqrt{\frac{\sum(x_i-\overline{x})^2}{n-1}} \;;\;\; u(\overline{x})=\frac{s}{\sqrt{n}}$$

![](img/gauss.png){width=16.5cm}

Es divideix per $n-1$ perquè la mitjana s'ha calculat amb les mateixes dades i «gasta» una informació. La segona fórmula diu una cosa molt útil: la mitjana és més fiable que una lectura sola, però **guanya amb l'arrel**. Per reduir la incertesa a la meitat calen quatre vegades més mesures; per reduir-la a la dècima part, cent. Hi ha un moment en què surt més a compte un instrument millor que no pas continuar repetint.

## 7.2 Incertesa de tipus A i de tipus B

La guia internacional que ho regula és la **GUM** (JCGM 100:2008). Distingeix dues maneres d'avaluar una incertesa. La de **tipus A** surt de l'estadística de les nostres repeticions: $s/\sqrt{n}$. La de **tipus B** surt de tota la resta: el manual, el certificat de calibratge, l'experiència. Si només sabem que l'error és dins de $\pm a$, sense cap valor més probable que un altre, suposem una distribució rectangular i $u=a/\sqrt{3}$.

Totes dues es combinen en quadratura, com els catets d'un triangle: $u=\sqrt{u_A^2+u_B^2}$. Finalment es multiplica per un **factor de cobertura**, normalment $k=2$, que correspon aproximadament a un **95 %** de confiança: $U=k\,u$. Amb molt poques mesures, el factor hauria de ser més gran (distribució *t* de Student): 2,78 amb cinc lectures si tota la incertesa ve de la repetició.

## 7.3 Propagació: quan el resultat es calcula

En una mesura indirecta, $y=f(a,b,\ldots)$, la incertesa de cada dada passa al resultat segons com hi influeix:

$$u_y^2=\left(\frac{\partial f}{\partial a}\right)^2u_a^2+\left(\frac{\partial f}{\partial b}\right)^2u_b^2$$

A la pràctica n'hi ha prou amb dues regles. En **sumes i restes** es combinen les incerteses **absolutes**. En **productes i quocients**, les **relatives**, multiplicades per l'exponent. A l'ESO i a batxillerat se sol fer servir la versió prudent, que les suma directament en lloc de fer-ho en quadratura: dona un marge una mica més gran, i val la pena dir que és una **cota màxima**.

::: {custom-style="Memoria"}
**◆ L'exponent mana.** Un 1 % d'error en el costat d'un cub és un **3 %** en el volum; un 1 % en el diàmetre d'un cilindre és un **2 %** en la secció. Mesura amb més cura el que va elevat a una potència. I compte amb les **restes**: $50{,}0-49{,}8=0{,}2$, amb ±0,1 a cada terme, dona un resultat amb un 70 % d'incertesa.
:::

## 7.4 Escriure bé el resultat

La incertesa s'arrodoneix a **una o dues xifres significatives**, i el valor, a la **mateixa posició decimal**: (8,47 ± 0,02) g/cm³, i no 8,46873 ± 0,0190. La calculadora dona deu xifres, però la mesura no les té. I un resultat de 5,0 V diu més que un de 5 V: el zero també és informació.

**Comparar i decidir.** Dos resultats són **compatibles** quan els seus intervals se solapen; no cal que siguin iguals. I si hem de decidir si una peça compleix una tolerància, la incertesa també compta. Un eix Ø25 h6 ha de fer entre 24,987 i 25,000 mm. Si el mesurem amb un micròmetre d'incertesa ±0,005 mm i llegim 24,998, no en podem garantir la conformitat. La norma ISO 14253-1 estableix que, per acceptar-la, la lectura ha de quedar dins la tolerància **reduïda** amb la incertesa. És el pont amb el control de qualitat (tema 10): una part de la tolerància se la menja qui mesura malament.

**El mateix passa a la carretera.** La velocitat d'un cotxe és una mesura, i la llei hi aplica un marge. En la verificació periòdica, l'error màxim permès d'un radar fix és de ±5 km/h fins a 100 km/h i del 5 % per sobre; en un de mòbil, de ±7 km/h i del 7 % (Ordre ICT/155/2020). La multa no surt de la lectura, sinó de la lectura **amb l'error descomptat**. És metrologia legal: el dubte es resol a favor del ciutadà.

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Trobem al taller un cilindre daurat sense marca i volem saber si és **llautó** (CuZn39Pb3, 8,47 g/cm³) o **bronze** (CuSn8, uns 8,8 g/cm³). Amb un micròmetre de 0,01 mm (error màxim ±0,004 mm) en mesurem cinc vegades el diàmetre: 24,98; 25,01; 24,99; 25,03 i 24,99 mm. Amb un peu de rei (error màxim ±0,05 mm), l'altura: 40,10 mm. Amb una balança (error màxim ±0,1 g), la massa: 166,7 g. Quina densitat té, amb la seva incertesa, i de quin material és?
:::

**(a) Diàmetre.** La mitjana és $\overline{d}=25{,}000$ mm i la desviació, $s=0{,}020$ mm. Tipus A: $u_A=0{,}020/\sqrt{5}=0{,}0089$ mm. Tipus B, per la resolució ($\pm0{,}005$) i per l'error màxim ($\pm0{,}004$): $0{,}005/\sqrt{3}=0{,}0029$ i $0{,}004/\sqrt{3}=0{,}0023$ mm. En quadratura, $u_d=0{,}0097$ mm: un 0,039 %.

**(b) Altura i massa.** Amb una sola lectura només hi ha tipus B: $u_h=0{,}05/\sqrt{3}=0{,}029$ mm (0,072 %) i $u_m=0{,}1/\sqrt{3}=0{,}058$ g (0,035 %).

**(c) Densitat.** El volum és $V=\dfrac{\pi\,\overline{d}^2}{4}\,h=\dfrac{\pi\cdot2{,}5^2}{4}\cdot4{,}010=19{,}68$ cm³, i $\rho=\dfrac{m}{V}=\dfrac{166{,}7}{19{,}68}=8{,}469$ g/cm³.

**(d) Incertesa.** El diàmetre va al quadrat i compta doble:

$$\frac{u_\rho}{\rho}=\sqrt{(2\cdot0{,}039)^2+0{,}072^2+0{,}035^2}\;\%=0{,}11\;\%$$

Per tant, $u_\rho=0{,}0094$ i, amb $k=2$, $U=0{,}019\approx0{,}02$ g/cm³.

![](img/exemple.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** ρ = **(8,47 ± 0,02) g/cm³**, amb $k=2$. És compatible amb el **llautó**, i el bronze (8,8) queda molt lluny de l'interval. El que més pesa és el diàmetre, tot i que l'hem mesurat millor que l'altura, perquè va al quadrat.
:::

**I amb un regle?** Si mesurem $d$ i $h$ amb un regle de mil·límetres (±0,5 mm), les incerteses relatives són d'un $1{,}15$ % i d'un $0{,}72$ %, i el resultat és (8,5 ± 0,4) g/cm³. Aquest interval va de 8,1 a 8,9 i **conté els dos materials**: la mesura és correcta, però no serveix per respondre la pregunta. L'instrument es tria segons el que hem de decidir.

**Variant per a l'ESO (la pila de monedes).** Volem el gruix d'una moneda d'1 € i només tenim un regle. Una sola moneda fa «una mica més de 2 mm», amb ±0,5 mm: un 20 % d'error. N'apilem **vint** i mesurem 47 mm, amb el mateix ±0,5 mm. Dividint per vint, el gruix és de $2{,}35\pm0{,}03$ mm: un 1 %. El valor oficial és de 2,33 mm. Hem multiplicat per vint la qualitat de la mesura sense gastar res. El mateix truc serveix per al gruix d'un full (un paquet de 500), el pes d'un clip o el període d'un pèndol (deu oscil·lacions).

**Variant per a batxillerat (llei d'Ohm).** Un multímetre marca 5,02 V, amb ±(0,5 % + 2 dígits), i 10,63 mA, amb ±(1,0 % + 3 dígits). La resistència és $R=5{,}02/0{,}01063=472$ Ω. Els errors màxims són de 0,045 V (0,90 %) i 0,136 mA (1,28 %). Sumats, donen una cota d'un **2,2 %**: $472\pm10$ Ω. Amb la GUM, $U=2\cdot\sqrt{0{,}90^2+1{,}28^2}/\sqrt{3}=1{,}8$ %, és a dir, ±9 Ω. És compatible amb una resistència comercial de 470 Ω ± 5 %.

# ![](img/ic_rellotge_D.png){height=0.55cm} 9 · La mesura avui en xifres

![](img/xifres_avui.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Revisió de l'SI | En vigor des del **20 de maig del 2019**; incorporada al dret espanyol pel RD 493/2020 | BIPM (2019); BOE (29/04/2020) |
| Nova definició del segon | Encara **sense consens** sobre quin àtom o conjunt d'àtoms; proposta per al **2030** | BIPM, 28a CGPM, Resolució 4 (2026) |
| Rellotges de cesi | Exactitud relativa de l'ordre de **10⁻¹⁶**; els òptics la superen | CCTF (2026) |
| Segons intercalars | **27** des del 1972; se'n deixaran d'afegir el **20 de maig del 2027** | Euronews (16/10/2026) |
| Radars, verificació periòdica | Fix: ±5 km/h o 5 %; mòbil: ±7 km/h o 7 % (fins a 100 km/h o per sobre) | Ordre ICT/155/2020 |

El missatge per al tribunal és que la metrologia no és un capítol tancat. S'està decidint ara mateix què és un segon i, amb la **transformació digital**, els certificats de calibratge passen a ser fitxers que una màquina pot llegir. A la indústria, la mesura ja no es fa només al final: els sensors controlen la peça mentre es fabrica i corregeixen la màquina en temps real (tema 65).

# ![](img/ic_alumnes_D.png){height=0.55cm} 10 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Encaixarà?» → avaluació i DUA → seguretat.
:::

## 10.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE3**, **crit. 3.1**: fabricar objectes o models emprant **instruments de mesura**, eines i màquines adequades. **CE3**, **crit. 3.2**: avaluar el resultat amb l'observació i l'ús d'**instruments de mesura** | Bloc *Procés de resolució de problemes i de projectes*: eines i tècniques de manipulació i mecanització, fabricació digital, seguretat |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE2**, **crit. 2.1**: cicle de vida del producte i mesures de **control de qualitat**. **CE4**, **crit. 4.1 i 4.3**: experimentar, **mesurar**, interpretar i resoldre problemes de sistemes mecànics i de circuits | Bloc *Projectes de recerca i desenvolupament*: **metrologia i normalització, control de qualitat**. Bloc *Sistemes elèctrics i electrònics*: muntatge i mesura de circuits |
| **Tecnologia i Enginyeria II, 2n de batx.** (Decret 171/2022) | **CE2**, **crit. 2.1**: idoneïtat dels materials per a productes de qualitat | Bloc *Materials i fabricació*: procediments d'assaig |

La metrologia és, doncs, currículum literal a 1r de batxillerat, i a l'ESO és una eina de treball diària. **Interdisciplinarietat:** Matemàtiques (mitjana, desviació, funció lineal, xifres significatives, semblança en el nònius), Física i Química (SI, mètode experimental) i Ciències Socials (la Revolució Francesa i el sistema mètric).

## 10.2 Mini situació d'aprenentatge: «Encaixarà?» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 6 sessions):** a l'institut cada any es trenquen peces petites (tapes, passadors, potes de cadira) i les podríem imprimir en 3D. Però una peça de recanvi que no encaixa és plàstic a les escombraries. **Quin joc hem de deixar perquè un eix entri en un forat fet amb la nostra impressora?**
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|------------|------------------------------------------------|----------------|
| 1 Dubtar | Tothom mesura la mateixa peça en secret; es fa l'histograma de la classe. Per què no surt igual? | CE3, crit. 3.2 |
| 2 Aprendre | Estacions de peu de rei i micròmetre, amb un nònius gegant de cartolina; comproven el zero | CE3, crit. 3.1 |
| 3 Fabricar | Dissenyen i imprimeixen un eix de 10 mm i una placa amb forats de 10,0 a 10,6 mm | CE3, crit. 3.1 |
| 4 Mesurar | Cinc lectures per cota; full de càlcul amb mitjana, rang i diferència amb el disseny | CE3, crit. 3.2 |
| 5 Decidir | Fan la **targeta de tolerància** de la impressora i reparen una peça real del centre | CE3, crit. 3.2 |

El moment clau és la fase 4. Els forats solen sortir més petits que al disseny i els eixos, una mica més grans, i **tots els grups** troben la desviació cap al mateix costat. Aleshores la distinció entre error sistemàtic i aleatori deixa de ser una definició: el sistemàtic es corregeix al fitxer (compensació) i l'aleatori és el joc que cal deixar. El producte final és útil de veritat, perquè la targeta es queda enganxada al costat de la màquina.

**Avaluació:** rúbrica de la CE3 (tècnica de mesura, registre, tractament de dades i decisió justificada), observació directa de la lectura del peu de rei i coavaluació de la targeta. No es valora qui té «el número bo», sinó qui sap dir quant se'n refia. **DUA:** nònius gegant manipulable, vídeo curt amb la lectura pas a pas, peus de rei digitals per a qui té dificultats visuals o de motricitat, full de càlcul amb tres nivells de bastida i informe escrit, oral o en vídeo. **Ampliació:** histograma i desviació estàndard, o repetir l'estudi amb la talladora làser i comparar-les.

**Concepcions alternatives que cal fer aflorar.** Que hi ha un valor «de veritat» i que qui no el troba s'ha equivocat; que un aparell digital no falla; que com més decimals, millor; que la mitjana arregla qualsevol error; i que el zero del regle és la vora del plàstic. La fase 1, amb l'histograma de la classe, desmunta les tres primeres en un quart d'hora.

**Progressió per cursos.** A 1r es mesura amb regle i cinta i s'escriuen bé les unitats. A 2n s'introdueix el peu de rei i el multímetre. A 3r es repeteixen mesures i es parla de mitjana i rang. A 4t es fan servir sensors calibrats. A 1r de batxillerat hi entren l'error relatiu, la propagació i les toleràncies. Convé acordar-ho amb els departaments de Matemàtiques i de Física i Química: si cadascú arrodoneix a la seva manera, l'alumnat conclou que és una mania del professor.

## 10.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** mai no es mesura una peça que **gira** o que encara és subjecta a una màquina en marxa: s'atura, s'espera i es mesura. Les puntes del peu de rei tallen, i les peces acabades de serrar tenen rebaves i cremen. Amb el multímetre, només circuits de **molt baixa tensió** (piles i fonts de 12 V com a màxim); la xarxa de 230 V no la mesura mai l'alumnat, i el professorat necessita puntes i aparell de **categoria** adequada (CAT II per a endolls, CAT III per a quadres). L'amperímetre en paral·lel és un curtcircuit. Els punters i distanciòmetres làser no s'apunten mai als ulls, i els termòmetres de mercuri ja no es fan servir. **Marc:** Llei 31/1995, RD 1215/1997 i normes de l'aula-taller (temes 17-19 i 71).
:::

# ![](img/ic_check_D.png){height=0.55cm} 11 · Conclusió ★

::: {custom-style="Clau"}
Mesurar és comparar, i comparar vol tres coses: una **unitat** que tothom comparteixi, un **instrument** adequat a la decisió que hem de prendre i l'**honestedat** de dir quant dubtem. L'error sistemàtic es busca i es corregeix; l'aleatori s'accepta i es redueix repetint; i el que queda s'escriu darrere del signe **±**. Una mesura sense incertesa no és més segura: és menys sincera.
:::

El tema és transversal. Dona sentit als assaigs de materials (29), al control de qualitat (10), als circuits (54-56), als sensors (66) i als sistemes de control (65), que no poden regular allò que no mesuren. I té una lectura ciutadana: davant d'una enquesta, d'una analítica o d'un titular amb un número, la pregunta és la mateixa que davant del peu de rei. *Com ho han mesurat, i amb quin marge?*

# ![](img/ic_llibre_D.png){height=0.55cm} 12 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** BIPM, *28a reunió de la CGPM* i Resolució 4 (2026), «On the future definition of the second» (bipm.org) · N. Dimarcq i P. Tavella, *Roadmap towards the redefinition of the SI second*, CCTF (2026) · Euronews, 16/10/2026, sobre la fi dels segons intercalars · NASA, *Mars Climate Orbiter Mishap Investigation Board, Phase I Report* (1999) i *System Failure Case Studies*, 3 (5), 2009 · Marges dels radars: Concello da Coruña, informe tècnic sobre l'Ordre ICT/155/2020, i *Híbridos y Eléctricos*, 21/08/2026.

**Normativa:** RD 2032/2009, d'unitats legals de mesura, modificat pel RD 493/2020 · Llei 32/2014, de metrologia · RD 244/2016 · Ordre ICT/155/2020, de control metrològic (text consolidat, última modificació del 27/12/2024).

**Normes i guies:** JCGM 100:2008 (GUM) i JCGM 200:2012 (VIM), gratuïtes a bipm.org; el CEM en publica la versió castellana · ISO 1 (temperatura de referència) · ISO 3650 (blocs patró) · ISO 14253-1 (regles de decisió) · ISO/IEC 17025 (laboratoris) · IEC 61010 (seguretat dels aparells).

**Currículum:** Decret 175/2022 (ESO), annex de Tecnologia i Digitalització · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria. *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la numeració al text consolidat.*

**Llibres:** Ken Alder, *La medida de todas las cosas* (Taurus) · J. R. Taylor, *Introducción al análisis de errores* (Reverté) · llibres de text de Tecnologia i Enginyeria I · TERMCAT, vocabularis de metrologia.

**Material base:** Oposinet T4/Tema 42B, contrastat amb T3/Tema 42 i T6/Tema 42.

# ![](img/ic_alerta_D.png){height=0.55cm} 13 · Annexos

## 13.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El metre es defineix amb el criptó 86 (T4, T3) o amb el mercuri 198 i el cadmi (T6) | Des del **1983**, amb la **velocitat de la llum**; el criptó va ser vigent del 1960 al 1983 |
| El metre era la «milionèsima part» del quadrant (T3) | La **deumilionèsima** part |
| Precisió és «l'exactitud en la lectura» (T4) | **Precisió** és poca dispersió; **exactitud**, proximitat al valor vertader. El que es descriu és la resolució |
| Els errors sistemàtics són «l'error absolut i el relatiu» (T3) | Són dues classificacions diferents: per la **causa** (sistemàtic o aleatori) i per l'**expressió** (absolut o relatiu) |
| L'error sistemàtic només es corregeix amb aparells més precisos (T2) | Es corregeix **calibrant** i aplicant la correcció, o canviant de mètode |
| Una polzada són 25,4 mm «mesurats a 0 °C» i «1136 iardes» (T6) | Són 25,4 mm exactes i **1/36** de iarda; la temperatura de referència és de **20 °C** (ISO 1) |
| El comptador mesura «vats per hora» (T4) | Mesura energia: vats **hora** (W·h), un producte i no un quocient |
| Els satèl·lits GPS orbiten a 17.440 km (T4) | A uns **20.200 km** d'altitud. A més, avui hi ha també Galileo, GLONASS i BeiDou |
| La pressió al nivell del mar és de 750 mm de mercuri (T3) | **760 mm** (1.013 hPa) |
| El distanciòmetre és més precís com més gran és la distància (T4) | L'error absolut **creix** amb la distància; és el relatiu el que pot millorar |

## 13.2 Reaprofitament per a altres temes

**10:** toleràncies, passa-no-passa i regla de decisió. **29:** incertesa d'un assaig i mètode de quatre fils. **54-56:** connexió d'aparells, efecte de càrrega i classe. **66:** sensors, resolució del convertidor i calibratge amb una recta. **65 i 70:** la mesura com a entrada del control. **17-19:** seguretat elèctrica i categories CAT. Icones noves al kit: calibre i gauss.
