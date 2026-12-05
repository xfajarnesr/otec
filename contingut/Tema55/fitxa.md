# Tema 55 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits en sèrie, paral·lel i mixtos: càlcul de magnituds*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada, una fórmula o un exemple numèric curt. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si et demanen un càlcul, digues el mètode abans de començar i acaba amb una comprovació (Kirchhoff o balanç de potències).
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què la resistència equivalent d'un paral·lel és més petita que la menor de les resistències?

::: {custom-style="Clau"}
**▶ Perquè cada branca afegeix un camí nou al corrent: les conductàncies se sumen, $G_{eq}=\sum G_i$, i la $R_{eq}$ és la inversa d'una suma més gran.**
:::

Amb la mateixa tensió, el corrent total és la suma dels corrents de cada branca, i ja només el de la branca més conductora és el que donaria la resistència menor tota sola. Si n'hi afegim més, el corrent total encara creix, i per tant $R_{eq}=V/I$ baixa. Per això, com més aparells endollem a casa, més corrent circula per la línia general, i per això calen els magnetotèrmics. A l'aula ho comprovo amb la terna 2, 4 i 6 Ω: en paral·lel, 1,09 Ω, per sota dels 2 Ω de la menor.

### 2 · (Tema 49) Com resols un circuit que no es pot reduir en sèrie i paral·lel?

::: {custom-style="Clau"}
**▶ Amb la transformació estrella-triangle (Kennelly, 1899), si hi ha un pont, o amb un mètode general: malles o nusos.**
:::

El cas típic és el pont de cinc resistències. Si transformo un triangle del pont en estrella, apareixen associacions en sèrie i en paral·lel i el circuit ja és reduïble. Les fórmules: de Δ a Y, producte de les dues que toquen el vèrtex dividit per la suma; de Y a Δ, suma de productes dividida per la del davant; si són iguals, $R_Y=R_\Delta/3$. Si el pont està en equilibri ($R_1R_4=R_2R_3$), la diagonal no porta corrent i es pot treure. És la mateixa equivalència que fa servir l'arrencada estrella-triangle dels motors: en estrella, cada bobinat rep $1/\sqrt3$ de la tensió i el corrent d'arrencada es divideix per 3.

### 3 · (Temes 1-3) Per què no es poden connectar en paral·lel dues bateries diferents?

::: {custom-style="Clau"}
**▶ Perquè si tenen fem diferents circula un corrent de la més carregada a la menys carregada, limitat només per les resistències internes, que són molt petites.**
:::

Dues bateries de 12,6 V i 11,8 V amb 10 mΩ cadascuna: $I=0{,}8/0{,}02=40$ A sense cap càrrega connectada. S'escalfen i es degraden, i en el liti hi ha risc d'incendi. Per això els paquets de vehicle elèctric fan servir cel·les idèntiques i un BMS que equilibra cada grup. Un Tesla Model 3 LR és 96s46p: 96 grups en sèrie per a la tensió (≈ 350 V) i 46 cel·les iguals en paral·lel per a la capacitat (CleanTechnica, 2018). En sèrie el risc és un altre: la cel·la més feble es descarrega abans i pot quedar polaritzada al revés.

### 4 · (Tema 56) En un circuit RL paral·lel, per què el corrent total no és la suma dels dos corrents?

::: {custom-style="Clau"}
**▶ Perquè els corrents estan desfasats 90° i se sumen com a fasors: $I=\sqrt{I_R^2+I_L^2}$, no $I_R+I_L$.**
:::

Amb 30 Ω en paral·lel amb $X_L=40\ \Omega$ a 230 V: $I_R=7{,}67$ A i $I_L=5{,}75$ A, però el total és 9,58 A, i no 13,42 A. Per això en CA es treballa amb impedàncies complexes en sèrie i amb admitàncies, $\mathbf Y=G+jB$, en paral·lel. És el mateix fenomen que explica la compensació del factor de potència: un condensador en paral·lel aporta un corrent capacitiu que anul·la part del corrent inductiu del motor, i el corrent de línia baixa sense que canviï la potència activa.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Quines concepcions prèvies té l'alumnat sobre els circuits sèrie i paral·lel?

::: {custom-style="Clau"}
**▶ «La pila dona sempre el mateix corrent», «la primera bombeta s'emporta més corrent» i «en paral·lel hi ha més resistència perquè hi ha més elements». Les treballo amb predicció, mesura i discussió.**
:::

Faig que escriguin què passarà abans de connectar: dues bombetes en sèrie, en paral·lel, i què passa si en trec una. Després mesuren amb el multímetre i contrasten. El conflicte entre la predicció i la mesura és el que fa canviar la idea. L'analogia hidràulica ajuda (canonades en sèrie i en paral·lel), però cal dir-ne els límits. El simulador PhET o Tinkercad permet repetir-ho moltes vegades sense cremar res, i el vídeo de la garlanda antiga dona context.

### 6 · Com ensenyaries a resoldre circuits mixtos a 3r d'ESO sense que sigui una recepta?

::: {custom-style="Clau"}
**▶ Amb una rutina visible: marcar els nusos, redibuixar, reduir de dins a fora, desfer el camí i comprovar amb el balanç de potències.**
:::

Primer etiqueten els nusos amb lletres, que és el que permet decidir de veritat què està en sèrie i què en paral·lel. Després redibuixen cada pas (com a l'esquema de reducció), calculen la $R_{eq}$ i la comproven amb l'ohmímetre al muntatge real. Desfent el camí, cada valor calculat es pot mesurar. La comprovació final és Kirchhoff a cada nus o la suma de potències. Bastides: plantilla de reducció, calculadora en full de càlcul i exercicis graduats; per als que van més de pressa, el pont de Wheatstone o el mètode de malles.

### 7 · Com atendries la diversitat i com avaluaries la situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ DUA (diverses representacions, expressions i implicacions) i avaluació formativa amb la rúbrica de la CE3, amb la tira de LED com a prova real.**
:::

Guia de muntatge amb fotos i esquemes amb colors, calculadora de resistències com a bastida i rols rotatius (muntatge, mesura, càlcul i comunicació). El producte final pot ser escrit, oral o en vídeo. Avaluo amb el diari de laboratori (prediccions i mesures), la rúbrica de la CE3 i la coavaluació de la fitxa tècnica. La prova objectiva: cap LED cremat i, si en traiem un, només s'apaga el seu tram. Ampliació: què passa si un LED d'un tram queda en curtcircuit. Per a l'alumnat NESE, el seu pla de suport.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 54) Què té a veure la resistència equivalent amb les lleis de Kirchhoff?

::: {custom-style="Clau"}
**▶ Les fórmules de la sèrie i del paral·lel són Kirchhoff aplicat a un cas senzill: la de malles dona la sèrie i la de nusos, el paral·lel.**
:::

En sèrie, la segona llei diu que la fem és la suma de caigudes, i amb Ohm surt $R_{eq}=\sum R_i$. En paral·lel, la primera llei diu que el corrent total és la suma dels de les branques, i surt $1/R_{eq}=\sum1/R_i$. Els mètodes de malles i de nusos són la generalització sistemàtica de la mateixa idea. Per això la sèrie i el paral·lel valen per a qualsevol element amb una relació proporcional (R, L, i reactàncies), però els condensadors van al revés: la seva relació és $Q=CV$, i el que es comparteix en sèrie és la càrrega.

### 9 · (Tema 53) Per què a casa els receptors van en paral·lel i les proteccions, en sèrie?

::: {custom-style="Clau"}
**▶ Els receptors, en paral·lel perquè tots rebin 230 V i funcionin independentment; les proteccions, en sèrie perquè quan s'obren tallin tot el circuit que protegeixen.**
:::

Si els receptors anessin en sèrie, la tensió es repartiria entre ells i, en apagar-ne un, s'apagarien tots. En paral·lel, cada receptor rep la tensió nominal i el corrent de la línia és la suma dels corrents. El fusible, el magnetotèrmic i l'interruptor van en sèrie amb el circuit que protegeixen: per ells passa tot el corrent, i en obrir-se l'interrompen. El diferencial compara el corrent d'anada i de tornada (primera llei de Kirchhoff): si no coincideixen, hi ha una fuita, i dispara a 30 mA.

### 10 · (Tema 42) Com s'amplia l'escala d'un amperímetre i d'un voltímetre?

::: {custom-style="Clau"}
**▶ L'amperímetre, amb una resistència petita en paral·lel (*shunt*, divisor de corrent); el voltímetre, amb una resistència gran en sèrie (resistència multiplicadora, divisor de tensió).**
:::

Si un galvanòmetre de 100 Ω arriba a fons d'escala amb 1 mA i el vull fer servir fins a 1 A, el *shunt* ha de portar 0,999 A amb la mateixa tensió (0,1 V): $R_s=0{,}1/0{,}999\approx0{,}1\ \Omega$. Per fer-lo voltímetre de 10 V, la resistència total ha de ser 10 kΩ: cal afegir-ne 9,9 kΩ en sèrie. El pont de Wheatstone és l'altra aplicació clàssica: mesura una resistència desconeguda per comparació, sense dependre de l'exactitud de l'instrument.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** la dualitat (tot circuit pla té un dual en què la sèrie i el paral·lel s'intercanvien, la tensió i el corrent, i L i C); l'anàlisi nodal modificada dels simuladors SPICE; el mètode de malles com a context real per a les matrius de Matemàtiques II; i el debat sèrie-paral·lel a les plaques solars (díodes de bypass i microinversors).
:::
