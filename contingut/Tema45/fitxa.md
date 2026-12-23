# Tema 45 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Mecanismes de transmissió i transformació de moviments*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una fórmula o un exemple quotidià. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa dues rodes i una fletxa a la pissarra.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Si un reductor multiplica el parell, per què no multiplica la potència?

::: {custom-style="Clau"}
**▶ Perquè el parell augmenta en la mateixa proporció que baixa la velocitat: $P=T\omega$ es conserva, i en realitat disminueix pel rendiment.**
:::

Amb una relació $i$, la velocitat de sortida és $\omega_1/i$ i el parell ideal és $T_1\cdot i$; el producte no canvia. En un mecanisme real, $P_2=\eta P_1$, amb $\eta$ entre el 40 % d'un sense fi i el 99 % d'un engranatge cilíndric. És la mateixa idea que el polipast: estalvia força, no treball.

### 2 · Per què un cargol sense fi pot ser autoblocant i un engranatge cilíndric no?

::: {custom-style="Clau"}
**▶ Perquè el contacte del sense fi és de lliscament i, si l'angle d'hèlix és petit, el fregament impedeix que la roda faci girar el cargol.**
:::

És el mateix que passa en un pla poc inclinat: el bloc no rellisca sol. Si l'angle d'avanç és més petit que l'angle de fregament, la força de la roda sobre el cargol no el pot fer girar. Això dona seguretat (portes, elevadors, clavilles de guitarra), però té un preu: un sense fi irreversible té un rendiment inferior al 50 %. Un engranatge cilíndric treballa per rodolament i és sempre reversible.

### 3 · Quina diferència hi ha entre una corretja trapezial i una de dentada? Quan triaries cadascuna?

::: {custom-style="Clau"}
**▶ La trapezial transmet per fregament i rellisca una mica; la dentada encaixa i és síncrona. Trapezial per protegir i esmorteir; dentada per sincronitzar.**
:::

La trapezial s'encaixa a la gola de la politja i multiplica la força normal, cosa que permet més potència que la plana; el lliscament fa de fusible davant d'un bloqueig. La dentada no rellisca i manté la fase exacta entre eixos: és la de la distribució d'un motor o la dels eixos X i Y d'una impressora 3D. Totes dues necessiten tensor, i la cadena és l'alternativa quan hi ha més parell o brutícia.

### 4 · Què vol dir que dues rodes dentades han de tenir el mateix mòdul?

::: {custom-style="Clau"}
**▶ Que els dents han de ser de la mateixa mida: el mòdul $m=d/z$ fixa el pas $p=\pi m$, i dues rodes amb pas diferent no encaixen.**
:::

El mòdul és la relació entre el diàmetre primitiu i el nombre de dents, en mil·límetres. Amb el mateix mòdul, el diàmetre és proporcional al nombre de dents i la relació es pot calcular amb dents o amb diàmetres. A més, cal el mateix angle de pressió (20° normalitzat). A l'aula és la primera dada que es tria quan s'imprimeix un engranatge en 3D: un mòdul d'1 a 2 mm és el més habitual.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com treballaries la relació de transmissió amb alumnat de 2n d'ESO que no domina la proporcionalitat inversa?

::: {custom-style="Clau"}
**▶ Comptant abans de calcular: marcar una dent, girar la roda petita i comptar voltes de la gran, i arribar a la fórmula des de la taula de dades.**
:::

Començaria manipulant: dues rodes de LEGO (8 i 24 dents), una marca de guix a cada una i comptar quantes voltes fa la petita mentre la gran en fa una. Després, una taula amb diverses parelles i la pregunta «quina regla hi veieu?», fins que surti $n_1 z_1=n_2 z_2$. La bicicleta del mateix alumne serveix de context. Avaluaria amb una predicció abans del muntatge i una explicació escrita després, i coordinaria la proporcionalitat inversa amb el departament de Matemàtiques.

### 6 · Com atendries la diversitat en la situació d'aprenentatge de la grua?

::: {custom-style="Clau"}
**▶ Amb el DUA: maquetes i simulador per representar, tres nivells de bastida per calcular i diverses maneres d'expressar el resultat.**
:::

Diverses formes de representació: maquetes manipulables, vídeo curt i simulador d'engranatges. Diverses formes d'acció i expressió: informe escrit, explicació oral o vídeo de la prova. Diverses formes d'implicació: rols rotatius dins del grup i un repte real amb una prova pública. Les fitxes de càlcul tenen tres nivells, de la taula guiada al disseny lliure, i qui va avançat pot dissenyar un engranatge en CAD. Per a l'alumnat NESE, els ajustaments que marqui el seu pla de suport individualitzat (PI).

### 7 · Quins riscos té una pràctica de mecanismes i com els controlaries?

::: {custom-style="Clau"}
**▶ El principal és l'atrapament entre parts que giren: carcasses, res de manipular amb el motor en marxa, cabells recollits i ulleres.**
:::

Els punts d'atrapament són on una corretja entra a la politja o dos engranatges es troben. A l'aula es treballa amb motors de 6-12 V i parells petits, però un dit o un cabell llarg es poden enganxar igual. També hi ha molles i gomes que salten, i càrregues que poden caure. Al taller, el trepant de columna i el torn porten les corretges tapades i s'aturen per canviar de velocitat. El marc és la Llei 31/1995, el RD 1215/1997 i les normes d'aula-taller (temes 17-19 i 71).

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Temes 47-49) Per què un cotxe elèctric no té caixa de canvis i un de gasolina sí?

::: {custom-style="Clau"}
**▶ Perquè el motor elèctric dona parell des de zero voltes i té un rang de velocitats ampli; amb un sol reductor (9,03:1 al Model 3) n'hi ha prou.**
:::

Un motor tèrmic només dona un parell útil en una franja estreta de voltes i no pot arrencar en càrrega: necessita embragatge i diverses relacions. El motor elèctric, controlat per un variador, arrenca amb el parell màxim i arriba a moltes milers de voltes per minut, de manera que una sola relació cobreix tota la gamma (Tesla, 2026). El reductor continua sent imprescindible: la roda no pot girar tan de pressa com el motor.

### 9 · (Tema 69) Com convertiries el gir d'un motor en un moviment lineal precís per a una màquina CNC?

::: {custom-style="Clau"}
**▶ Amb un cargol de boles (o una corretja dentada) i un motor pas a pas o servo: cada volta avança exactament un pas.**
:::

Amb un cargol de pas 5 mm i un motor de 200 passos per volta, cada pas mou l'eix 0,025 mm. El cargol de boles substitueix el fregament de lliscament per rodolament i té un rendiment alt, de manera que és reversible i cal frenar-lo si l'eix és vertical. A les impressores 3D, els eixos X i Y solen anar amb corretja dentada (més ràpida) i el Z amb cargol (més precís i autoblocant).

### 10 · (Temes 43 i 46) Per què un engranatge pot trencar-se encara que la relació estigui ben calculada?

::: {custom-style="Clau"}
**▶ Perquè cada dent és una biga en voladís que treballa a flexió i a fatiga; si el parell és massa gran per al mòdul i l'amplada, es trenca.**
:::

La força tangencial és $F_t=2T/d$: com més petit és el pinyó, més força rep cada dent. Es calcula com una biga encastada (tema 43), i també cal calcular la pressió de contacte, que desgasta la superfície. La lubricació i els coixinets (tema 46) allarguen la vida dels engranatges i redueixen pèrdues. Per això els reductors grans augmenten el mòdul i l'amplada de dent a l'última etapa, que és la que fa més parell.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna a la idea central: *el mecanisme no crea potència, la reparteix entre força i velocitat ($P=T\omega$), i en perd una part a cada pas*. Explica-ho amb la bicicleta i acaba amb una connexió a l'aula.
:::
