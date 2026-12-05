# Tema 54 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Fenòmens, magnituds i lleis dels circuits en CC i CA*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què diem que Kirchhoff es compleix sempre i Ohm, no?

::: {custom-style="Clau"}
**▶ Perquè Kirchhoff són lleis de conservació (càrrega i energia) i Ohm és el comportament d'un tipus de material.**
:::

La primera llei de Kirchhoff és la conservació de la càrrega: en un nus no se n'acumula, i el que entra surt. La segona és la conservació de l'energia: una càrrega que fa una volta tancada torna amb la mateixa energia. Valen per a qualsevol element, lineal o no, en CC i en CA (amb valors instantanis o amb fasors), sempre que el circuit sigui petit davant de la longitud d'ona: a 50 Hz, 6.000 km. La llei d'Ohm, en canvi, és empírica i només la compleixen els conductors òhmics a temperatura constant. Una làmpada de filament, un díode o un LED no la compleixen.

### 2 · (Temes 57-58) Un LED compleix la llei d'Ohm? Com en calcules la resistència de protecció?

::: {custom-style="Clau"}
**▶ No: és un díode, amb una corba V-I exponencial; es protegeix amb una resistència en sèrie, $R=(V_f-V_{LED})/I$.**
:::

Per sota de la tensió directa (≈ 2 V en un LED vermell) gairebé no condueix, i per sobre el corrent creix molt de pressa. Per això no es pot connectar directament a una pila: el corrent el limitaria només la resistència interna i el LED es cremaria. Amb una pila de 9 V i 20 mA: $R=7/0{,}02=350\ \Omega$, i es tria el normalitzat superior, 390 Ω, que dissipa 0,13 W (n'hi ha prou amb 1/4 W). És la primera activitat de la SA i un exemple perfecte de Kirchhoff (la tensió es reparteix) i d'Ohm (a la resistència, no al LED).

### 3 · (Tema 55) Què diu el teorema de Thévenin i per a què serveix?

::: {custom-style="Clau"}
**▶ Qualsevol xarxa lineal vista des de dos borns equival a una font $V_{Th}$ en sèrie amb una resistència $R_{Th}$.**
:::

$V_{Th}$ és la tensió en buit entre els borns i $R_{Th}$ és la resistència que s'hi veu amb les fonts anul·lades (les de tensió en curtcircuit i les de corrent en circuit obert). Serveix per estudiar què passa quan canviem una càrrega sense haver de resoldre tot el circuit cada vegada. El cas més conegut és la pila real: $V=\varepsilon-rI$, que és un equivalent de Thévenin. En surt també la màxima transferència de potència ($R_L=R_{Th}$, amb rendiment del 50 %), que s'usa en electrònica i no en potència. Norton n'és el dual, amb una font de corrent en paral·lel.

### 4 · Què vol dir que la tensió de casa és de 230 V, si la sinusoide arriba a 325 V?

::: {custom-style="Clau"}
**▶ 230 V és el valor eficaç: la tensió contínua que faria la mateixa calor en una resistència; el pic és $230\sqrt2=325$ V.**
:::

El valor eficaç és l'arrel de la mitjana del quadrat (RMS). En una sinusoide surt $U=U_m/\sqrt2$. És el valor que interessa perquè la potència en una resistència és $U^2/R$ amb $U$ eficaç, igual que en continu. El valor mitjà en un període és zero, i en un semiperíode és $2U_m/\pi=207$ V. Els aïllaments, en canvi, s'han de dimensionar per al pic. Un multímetre barat mesura el valor mitjà i el multiplica per 1,11; només un *true RMS* mesura bé ones distorsionades, com les dels carregadors o els variadors.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Quines concepcions prèvies té l'alumnat sobre els circuits i com les treballaries?

::: {custom-style="Clau"}
**▶ «El corrent es gasta a la bombeta» i «la pila dona sempre el mateix corrent»: les faria xocar amb mesures fetes pels alumnes.**
:::

Primer, una predicció escrita: quin corrent hi haurà abans i després d'una bombeta? Després, mesura amb dos amperímetres: el corrent és el mateix. Per a la segona concepció, mesurar el corrent d'una pila amb una, dues i tres bombetes en paral·lel: la tensió es manté (gairebé) i el corrent canvia. Hi afegiria l'analogia hidràulica (amb els seus límits) i el simulador PhET. El conflicte entre la predicció i la mesura és el que fa canviar la idea.

### 6 · Com treballaries la seguretat elèctrica a l'aula?

::: {custom-style="Clau"}
**▶ Sempre molt baixa tensió (≤ 12 V), cap manipulació de la xarxa i entendre que el perill és el corrent que passa pel cos.**
:::

L'alumnat treballa amb piles i fonts limitades; no es curtcircuiten les piles ni les bateries de liti; els condensadors electrolítics tenen polaritat; i l'amperímetre no es connecta mai en paral·lel. Aprofitaria la IEC 60479: 0,5 mA es noten, uns 10 mA ja no deixen anar i 30 mA durant 1 s poden provocar fibril·lació. D'aquí surt el diferencial de 30 mA (tema 53) i la idea que la pell mullada redueix molt la resistència del cos. El marc és la Llei 31/1995, el RD 614/2001 i les normes d'aula-taller (temes 17-19 i 71).

### 7 · Com atendries la diversitat i com avaluaries la situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ DUA (diverses representacions, expressions i implicacions) i avaluació formativa amb rúbrica de la CE3 i la maqueta com a prova real.**
:::

Guia de muntatge amb fotos i esquemes amb colors, calculadora de resistències en full de càlcul com a bastida i rols rotatius (muntatge, mesura, càlcul i comunicació). El producte final pot ser escrit, oral o en vídeo. Avaluaria amb el diari de laboratori (mesures i càlculs), la rúbrica de la CE3 i la coavaluació de la fitxa tècnica. La prova final és objectiva: cap LED cremat i una durada prevista de la pila que s'acosti a la real. Ampliació: un LDR que encengui la maqueta quan es fa fosc; per a l'alumnat NESE, el seu pla de suport.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 42) Com es connecten l'amperímetre i el voltímetre, i quin error introdueixen?

::: {custom-style="Clau"}
**▶ Amperímetre en sèrie i amb resistència mínima; voltímetre en paral·lel i amb resistència màxima. Tots dos modifiquen una mica el circuit (error de càrrega).**
:::

Un amperímetre ideal tindria resistència zero i un voltímetre ideal, infinita. Un multímetre digital té uns 10 MΩ en voltímetre, i per això mesura bé gairebé sempre, però no en circuits d'alta impedància. En amperímetre, la resistència de la derivació (*shunt*) fa caure una mica de tensió. Per mesurar resistències (ohmímetre), el circuit ha d'estar sense tensió. La pinça amperimètrica mesura el camp magnètic del conductor sense obrir el circuit, que és una aplicació directa d'Ørsted i Faraday.

### 9 · (Tema 49) Quina relació hi ha entre la llei de Faraday i el corrent altern?

::: {custom-style="Clau"}
**▶ Un flux magnètic variable indueix una fem, $\varepsilon=-N\,d\Phi/dt$: és el principi de l'alternador i del transformador.**
:::

En un alternador, una espira que gira a velocitat constant dins d'un camp veu un flux que varia com un cosinus, i la fem induïda és sinusoidal: per això el corrent de la xarxa té aquesta forma, i la freqüència depèn de la velocitat i dels parells de pols ($f=pn/60$). En un transformador, el flux variable del primari indueix tensió al secundari, i la relació de tensions és la relació d'espires. En continu no hi ha flux variable i el transformador no funciona: és la raó per la qual el sistema elèctric és de CA.

### 10 · (Tema 56) Què és el factor de potència i què té a veure amb la impedància?

::: {custom-style="Clau"}
**▶ És $\cos\varphi$, el cosinus de l'angle de la impedància: la fracció de la potència aparent que es converteix en treball útil.**
:::

En un circuit amb $\underline Z=R+jX$, el desfasament entre tensió i corrent és $\varphi=\arctan(X/R)$, i les potències són $P=S\cos\varphi$ i $Q=S\sin\varphi$. A l'exemple del dossier (RLC a 230 V), $\cos\varphi=0{,}934$: 1.154 W útils de 1.235 VA. Un factor de potència baix fa circular més corrent per a la mateixa potència útil, amb més pèrdues als cables i més capacitat ocupada a la xarxa. Per això les indústries, que tenen molts motors (inductius), compensen amb bateries de condensadors, i es penalitza l'energia reactiva a la factura.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** els superconductors (resistència zero, ressonància magnètica), la revisió del SI del 2019 (el volt i l'ohm, lligats a $h$ i $e$ amb els efectes Josephson i Hall quàntic), les equacions de Maxwell com a síntesi de tot el tema i el debat del corrent continu a casa (USB-C de 240 W, autoconsum i bateries).
:::
