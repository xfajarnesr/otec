# Tema 2 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Transport i distribució de l'energia*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Si l'alta tensió redueix tant les pèrdues, per què no transportem a 1.000 kV?

::: {custom-style="Clau"}
**▶ Perquè és un compromís econòmic: més tensió vol dir aïlladors, distàncies i torres més cars, i efecte corona.**
:::

Les pèrdues baixen amb $1/V^2$, però el cost de la línia puja amb la tensió: cadenes d'aïlladors més llargues, més distància entre fases i a terra, torres més altes i subestacions més grans. A més, per sobre d'uns 100 kV apareix l'efecte corona, que es combat amb conductors en feix. A Europa l'òptim és 400 kV. Hi ha excepcions on les distàncies són enormes: la Xina té línies de ±1.100 kV en continu. És un bon exemple d'optimització per a batxillerat: cost total = inversió + valor de les pèrdues.

### 2 · Per què el sistema elèctric és de corrent altern, si l'HVDC perd menys?

::: {custom-style="Clau"}
**▶ Pel transformador: només funciona en CA i permet canviar de tensió de manera barata i amb un 99 % de rendiment.**
:::

El transformador va decidir la «guerra dels corrents» de Tesla i Westinghouse contra Edison. En CA, a més, els alternadors són senzills i el corrent passa per zero cada mig cicle, cosa que facilita que els interruptors tallin l'arc. L'HVDC necessita estacions convertidores cares (avui amb IGBT) i és punt a punt. Per això s'usa per a distàncies molt llargues, per a cables submarins de més de 50-80 km i per unir sistemes no sincronitzats: és el cas del Golf de Biscaia, que el 2028 portarà la interconnexió amb França de 2,8 a 5 GW.

### 3 · Per què la xarxa de transport és mallada i la de distribució, radial o en anell obert?

::: {custom-style="Clau"}
**▶ Per fiabilitat contra cost: el transport ha d'aguantar la pèrdua de qualsevol element (N-1); la distribució prioritza simplicitat i proteccions selectives.**
:::

Una avaria a 400 kV pot deixar sense llum una regió, i per això la xarxa de transport és mallada i compleix el criteri N-1. En mitjana tensió, una xarxa mallada faria que les proteccions fossin molt difícils de coordinar; la solució és l'**anell operat obert**: en servei normal funciona com dues radials i, si hi ha una avaria, s'aïlla el tram i es tanca l'anell per alimentar des de l'altre costat. En baixa tensió rural, la radial és la més barata.

### 4 · Què té a veure el factor de potència amb el transport?

::: {custom-style="Clau"}
**▶ Un cos φ baix fa circular més corrent per a la mateixa potència útil, i les pèrdues van amb el quadrat del corrent.**
:::

De $P=\sqrt3 VI\cos\varphi$ surt que, per a la mateixa $P$, $I$ és inversament proporcional a $\cos\varphi$. Passar de 0,95 a 0,8 fa pujar el corrent un 19 % i les pèrdues un 41 % ($1{,}19^2$). A més, la potència reactiva ocupa capacitat de la línia. Per això les tarifes penalitzen l'energia reactiva i les indústries instal·len bateries de condensadors (tema 56). Al sistema de transport, REE fa servir reactàncies i STATCOM per controlar la tensió.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Quines concepcions prèvies té l'alumnat sobre el transport elèctric i com les treballaries?

::: {custom-style="Clau"}
**▶ «L'electricitat es gasta pel camí» i «més tensió, més pèrdues»: les faria xocar amb una mesura a la maqueta.**
:::

Molts alumnes pensen que el corrent «s'acaba» als cables o que, si la tensió és perillosa, també deu perdre més. Començaria preguntant-los què passaria si portéssim l'electricitat a 230 V des de la central i deixaria que fessin una predicció escrita. A la maqueta mesurarien la tensió als dos extrems d'una línia de 20 m a 6 V i a 24 V, i calcularien $P_p=I^2R$. El conflicte entre la predicció i la mesura és el que fa canviar la idea. Ho tancaria amb la gràfica en escala logarítmica, que també treballa competència matemàtica.

### 6 · Quines mesures de seguretat aplicaries a la maqueta i quines idees de seguretat elèctrica treballaries?

::: {custom-style="Clau"}
**▶ Molt baixa tensió de seguretat (≤ 24 V), transformadors homologats i tancats, i mai manipular el costat de 230 V.**
:::

L'alumnat només treballa a ≤ 24 V, amb fonts limitades en corrent i transformadors de seguretat. Si un cable fi s'escalfa, és l'efecte Joule que estem estudiant, però cal tallar. Aprofitaria per treballar la seguretat a casa: què fa el diferencial (30 mA) i el magnetotèrmic, per què els ocells no s'electrocuten (no tanquen circuit), per què no s'han d'acostar estels ni drons a les línies i què cal fer si fa olor de gas. El marc és la Llei 31/1995, el RD 614/2001 i les normes d'aula-taller (temes 17-19).

### 7 · Com atendries la diversitat i com avaluaries la situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ DUA (diverses representacions, expressions i implicacions) i avaluació formativa amb rúbrica de la CE3 i la CE7.**
:::

Guia de muntatge amb fotos, full de càlcul amb les fórmules ja preparades com a bastida i rols rotatius al grup (muntatge, mesura, càlcul i comunicació). El producte final es pot lliurar com a pòster, presentació oral o vídeo. Avaluaria la CE3 amb el diari de laboratori (mesures i càlculs) i la CE7 amb la defensa del disseny del poble de paper, amb coavaluació entre grups. Per a l'alumnat d'alt rendiment, ampliació amb la caiguda de tensió i la comparació CA/CC; per a l'alumnat NESE, els ajustaments del seu pla de suport individualitzat.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 49) Com funciona un transformador i quines pèrdues té?

::: {custom-style="Clau"}
**▶ Per inducció mútua entre dos debanats sobre un nucli magnètic; perd al ferro (constant) i al coure (amb la càrrega).**
:::

El corrent altern del primari crea un flux variable al nucli, que indueix al secundari una tensió proporcional al nombre d'espires: $V_1/V_2=N_1/N_2$. Com que la potència es conserva (gairebé), $I_2/I_1=N_1/N_2$. Les pèrdues al ferro (histèresi i Foucault) es redueixen amb xapa magnètica laminada; les del coure són $I^2R$ dels debanats. Els grans transformadors arriben al 99 % i més, i es refreden amb oli. Si l'alimentem en continu, no hi ha flux variable i no funciona: per això el sistema és de CA.

### 9 · (Tema 53) Què passa entre el centre de transformació i l'endoll de casa?

::: {custom-style="Clau"}
**▶ Escomesa → caixa general de protecció → comptador → quadre amb IGA, diferencial i PIA → circuits interiors (REBT).**
:::

Del CT surt la xarxa de baixa tensió a 400/230 V. L'escomesa arriba a la **caixa general de protecció** (amb fusibles), la línia general d'alimentació porta l'energia als **comptadors** (avui intel·ligents) i, de cada comptador, una derivació individual arriba al **quadre** de l'habitatge, amb l'interruptor general automàtic, el **diferencial de 30 mA** i els petits interruptors automàtics de cada circuit. Tot ho regula el REBT (RD 842/2002) i les seves ITC-BT. A l'aula, una visita al quadre de l'institut és una activitat molt potent.

### 10 · (Temes 1 i 3) Com canvia la xarxa amb l'autoconsum, el vehicle elèctric i les renovables?

::: {custom-style="Clau"}
**▶ Passa de ser unidireccional a bidireccional, necessita més capacitat i ha de ser intel·ligent: mesurar, preveure i gestionar.**
:::

Abans l'energia baixava de les centrals als consumidors. Ara hi ha milers de productors a la baixa tensió, i el vehicle elèctric farà créixer la demanda i podrà retornar energia (V2G). Calen comptadors intel·ligents, automatització, emmagatzematge i, sobretot, capacitat: entre el 2020 i el 2024 es van rebutjar més de 100 GW de sol·licituds de connexió per falta de xarxa (PwC, 2025). Per això la planificació de transport a 2030 preveu més de 17.000 M€ (MITECO, 2026), i un RD del 2026 autoritza 17.900 M€ més en transport i distribució. Amb menys generació síncrona, cal també inèrcia i control de tensió (lliçó de l'apagada del 28A).

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** superconductors i cables HTS en ciutats, línies UHV de la Xina (±1.100 kV en CC), el mercat elèctric i els peatges de xarxa a la factura, i les interconnexions amb Portugal i el Marroc. Totes enllacen amb el criteri 6.1 de batxillerat («mercats energètics»).
:::
