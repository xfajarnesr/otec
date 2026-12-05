# Tema 56 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Potència en corrent altern. Correcció del factor de potència*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada, una fórmula o un exemple numèric curt. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si et demanen un càlcul, dibuixa el triangle abans de començar i acaba comprovant que la P no ha canviat.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · (Tema 54) Si la potència reactiva no fa feina, per què la necessiten els motors?

::: {custom-style="Clau"}
**▶ Perquè és l'energia que crea i manté el camp magnètic: sense camp no hi ha parell. No es consumeix, s'intercanvia amb la xarxa dues vegades per cicle.**
:::

En un motor d'inducció, el corrent magnetitzant crea el camp giratori. En cada mig cicle el camp s'omple d'energia ($\frac12Li^2$) i després la torna: és la part de $p(t)$ que oscil·la a 100 Hz amb mitjana zero. Per això el motor en buit té un cos φ de només 0,2: gairebé tot el corrent és magnetitzant. El problema no és que existeixi, sinó que **viatgi per la xarxa**: si un condensador al costat del motor fa l'intercanvi, la reactiva no surt de l'edifici.

### 2 · (Tema 55) Per què els condensadors de correcció es connecten en paral·lel i no en sèrie?

::: {custom-style="Clau"}
**▶ Perquè en paral·lel el receptor continua rebent la tensió nominal i funcionant igual; només baixa el corrent que ve de la línia.**
:::

En sèrie, el condensador modificaria la tensió del receptor, hauria de suportar tot el corrent de càrrega i podria provocar ressonàncies de tensió perilloses. En paral·lel és la ressonància de corrents del tema 55: entre el motor i el condensador circula un corrent reactiu intern i, per Boucherot, la xarxa només veu $Q-Q_C$. A més, es pot connectar i desconnectar per esglaons sense tocar el receptor, que és el que fa una bateria automàtica.

### 3 · (Temes 1-3) Per què a la xarxa li interessa un cos φ alt, si l'energia activa és la mateixa?

::: {custom-style="Clau"}
**▶ Perquè la xarxa es dimensiona i perd energia segons el corrent, i amb un cos φ baix cal més corrent per la mateixa potència: més pèrdues, més caiguda de tensió i més capacitat ocupada.**
:::

$I=P/(U\cos\varphi)$: amb 0,7, un 43 % més de corrent i el doble de pèrdues $RI^2$. Un transformador de 630 kVA dona 600 kW amb 0,95 i només 441 kW amb 0,7. Per això la CNMC cobra als subministraments de més de 15 kW l'excés de reactiva sobre el 33 % de l'activa (cos φ < 0,95), a 0,041554 o 0,062332 €/kvarh segons el tram. I avui la reactiva serveix també per controlar la tensió: el 2026 ha començat a retribuir-se el servei de control de tensió, on poden participar els inversors.

### 4 · (Tema 42) Com mesuraries el cos φ d'un motor trifàsic sense neutre?

::: {custom-style="Clau"}
**▶ Amb el mètode dels dos vatímetres (Aron): $P=P_1+P_2$ i, si és equilibrat, $\tan\varphi=\sqrt3\,(P_1-P_2)/(P_1+P_2)$.**
:::

Les bobines de corrent van a dues línies i les de tensió, entre cada línia i la tercera. Si les lectures són iguals, cos φ = 1; si una és negativa, cos φ < 0,5 (cal invertir-la i restar-la). Una alternativa senzilla és mesurar U, I i P i fer $\cos\varphi=P/(\sqrt3UI)$. Avui ho fa directament una pinça vatimètrica o un analitzador de xarxa, que també dona el FP real amb harmònics. A la factura: $\cos\varphi=E_a/\sqrt{E_a^2+E_r^2}$.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Quines concepcions prèvies té l'alumnat sobre la potència en CA?

::: {custom-style="Clau"}
**▶ «La reactiva es perd», «potència = tensió × corrent sempre» i «el condensador fa gastar menys al motor». Les treballo mesurant abans de calcular.**
:::

Faig que prediguin el corrent d'una bobina amb nucli i que després el mesurin: hi ha corrent però el vatímetre marca gairebé zero. Aquest conflicte obre el concepte de reactiva. Després afegeixen un condensador en paral·lel i el corrent de línia baixa mentre el vatímetre no es mou: la P no ha canviat. La gràfica de $p(t)$ al simulador (Falstad) fa visible que la reactiva va i ve. L'analogia de la gerra ajuda, però en dic els límits.

### 6 · Com ensenyaries el triangle de potències a qui encara no domina la trigonometria?

::: {custom-style="Clau"}
**▶ Amb el triangle dibuixat a escala sobre paper quadriculat i el teorema de Pitàgores: 3 de P i 4 de Q donen 5 de S, i el cos φ és 3/5.**
:::

A 4t d'ESO el concepte s'entén amb la factura i amb la gerra; el càlcul es fa amb Pitàgores i amb proporcions. A batxillerat introdueixo la trigonometria a partir del mateix dibuix i, a 2n, els nombres complexos ($\mathbf S=P+jQ$), coordinant-ho amb Matemàtiques. El full de càlcul amb les fórmules a la vista fa de bastida: l'alumne canvia el cos φ i veu com creixen el corrent i el recàrrec.

### 7 · Com atendries la diversitat i com avaluaries la situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ DUA (diverses representacions, expressions i implicacions) i avaluació formativa amb la rúbrica de la CE4, amb la baixada del corrent mesurat com a prova real.**
:::

Guia de mesura amb fotos, plantilla de full de càlcul, triangle a escala per a qui no faci servir la trigonometria i rols rotatius (mesura, càlcul, informe i presentació). El producte final pot ser escrit, oral o en vídeo. Avaluo el diari de laboratori (prediccions i mesures), la rúbrica i la coavaluació de l'informe. La prova objectiva: el corrent baixa el que el model preveu. Ampliació: per què el FP d'un carregador no millora amb un condensador (harmònics). Per a l'alumnat NESE, el seu pla de suport.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 54) D'on surt la fórmula $P=UI\cos\varphi$?

::: {custom-style="Clau"}
**▶ De fer la mitjana de la potència instantània $p=u\,i$ en un període: el terme que oscil·la a $2\omega$ s'anul·la i queda $UI\cos\varphi$.**
:::

Amb $u=\sqrt2U\sin\omega t$ i $i=\sqrt2I\sin(\omega t-\varphi)$, el producte de sinus dona $UI\cos\varphi-UI\cos(2\omega t-\varphi)$. Els valors eficaços són justament els que fan que la mitjana surti sense factors: per això es defineixen com a valor quadràtic mitjà. Amb fasors: $\mathbf S=\mathbf U\mathbf I^*$, i la part real és la P. En CC, $\varphi=0$ i es recupera $P=VI$.

### 9 · (Tema 49) Què passa amb la potència d'un motor quan es connecta en estrella o en triangle?

::: {custom-style="Clau"}
**▶ Amb la mateixa xarxa, en triangle cada bobinat rep $\sqrt3$ vegades més tensió i el motor absorbeix 3 vegades més potència i corrent de línia que en estrella.**
:::

És el principi de l'arrencada estrella-triangle: s'arrenca en estrella, amb un terç del corrent i del parell, i es commuta a triangle quan ha agafat velocitat. Amb tres resistències de 52,9 Ω a 400 V: 3 kW en estrella i 9 kW en triangle. Per compensar un motor que arrenca en Y-Δ, el condensador no es pot connectar directament als borns, i en tots els casos la $Q_C$ ha de quedar per sota del 90 % de la reactiva en buit per evitar l'autoexcitació.

### 10 · (Tema 53) Per què a casa no paguem la reactiva?

::: {custom-style="Clau"}
**▶ Perquè el recàrrec només s'aplica als subministraments de més de 15 kW; a casa la majoria de receptors són resistius o electrònics i la reactiva és petita.**
:::

El comptador digital la registra igualment, però la tarifa 2.0TD no la cobra. El que sí limita l'interruptor de control de potència és el **corrent**, i per tant la potència aparent: amb 25 A a 230 V, 5,75 kVA. Un receptor amb cos φ baix ocupa més potència contractada de la que fa servir. En enllumenat, el REBT exigeix un cos φ ≥ 0,90 per punt de llum (ITC-BT-09 i 44), i la UE, ≥ 0,9 als LED de més de 25 W.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** la potència de distorsió dels harmònics (FP ≠ cos φ) i els filtres actius; els inversors fotovoltaics que regulen la reactiva i el nou servei de control de tensió (2026); els compensadors STATCOM; i el full de càlcul de la factura com a context real per a la trigonometria de Matemàtiques.
:::
