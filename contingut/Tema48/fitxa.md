# Tema 48 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Màquines elèctriques de corrent continu: constitució, funcionament i aplicacions*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un motor de CC consumeix tant corrent a l'arrencada?

::: {custom-style="Clau"}
**▶ Perquè, aturat, no té fcem: el corrent només el limita la resistència de l'induït, que és de dècimes d'ohm, i pot arribar a 15-30 vegades el nominal.**
:::

En marcha, $V=E+I_aR_a$ i la fcem $E=k\Phi\omega$ és gairebé tota la tensió. Amb $\omega=0$, $I=V/R_a$: en un motor de 230 V i 0,5 Ω serien 460 A en lloc de 20. Es limita amb un reòstat d'arrencada que es va retirant a mesura que apareix la fcem, o arrencant amb una rampa de tensió des d'un convertidor. Per la mateixa raó un motor encallat s'escalfa: no gira, no hi ha fcem i el corrent és màxim.

### 2 · Quina funció té el col·lector?

::: {custom-style="Clau"}
**▶ És un rectificador mecànic: inverteix la connexió de cada bobina cada mitja volta, de manera que la fem alterna dels conductors surt contínua a les escombretes (i, en el motor, manté el parell sempre en el mateix sentit).**
:::

Cada bobina de l'induït veu alternativament un pol nord i un pol sud, i la seva fem és alterna, de freqüència $p\,n/60$. Les escombretes són fixes a la línia neutra i el col·lector canvia la delga que toquen just quan la fem canvia de signe. Amb moltes bobines la tensió és quasi constant. El preu és el fregament, les espurnes i el manteniment, i per això els motors moderns el substitueixen per electrònica (*brushless*).

### 3 · Per què es diu que el motor sèrie «s'embala»? On el faries servir?

::: {custom-style="Clau"}
**▶ Perquè el flux depèn del corrent: en buit el corrent és petit, el flux també i, com que $n\propto1/\Phi$, la velocitat creix fins a destruir el motor. És ideal per a la tracció i les grues, sempre acoblat a la càrrega.**
:::

Amb $\Phi\propto I$, el parell és $T\propto I^2$: dona un parell d'arrencada molt alt. La velocitat s'adapta sola a la càrrega, lenta i forta en pujada, ràpida en pla, i la potència es manté gairebé constant. Per això va moure tramvies i trens durant un segle, i encara és el motor d'arrencada dels cotxes i, en versió universal, el de les eines elèctriques. Mai no s'hi posa una corretja que pugui saltar.

### 4 · Com es regula la velocitat d'un motor de CC i quin mètode és millor?

::: {custom-style="Clau"}
**▶ De $\omega=(V-I_aR_a)/k\Phi$: variant la tensió (el millor, sense pèrdues i a parell constant), afegint resistència (senzill però amb pèrdues) o afeblint el flux (per anar per sobre de la nominal, a potència constant).**
:::

Avui la tensió es varia electrònicament: un rectificador controlat de tiristors per a motors connectats a la xarxa, o un chopper amb PWM per a motors alimentats amb bateria o CC. És la versió moderna del grup Ward-Leonard. Per sobre de la velocitat base es fa debilitament de camp. I la inversió del gir s'aconsegueix invertint el corrent de l'induït o el del camp, mai tots dos.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Quines concepcions prèvies té l'alumnat sobre els motors i com les treballaries?

::: {custom-style="Clau"}
**▶ «Com més pes, més corrent no»; «el motor gasta el mateix sempre»; «l'imant empeny el rotor i prou»: les faria xocar amb una mesura de corrent i velocitat amb càrrega creixent.**
:::

Abans de mesurar, cada grup escriu una predicció: què passarà amb la velocitat i el corrent si posem més pes al muntacàrregues. Després mesuren amb el multímetre i un tacòmetre del mòbil i fan la gràfica. Descobreixen que el corrent puja i la velocitat baixa una mica: el corrent fa el parell. Ho rematem encallant el motor un instant i tocant-lo: s'escalfa. El conflicte entre predicció i dada és el que canvia la idea.

### 6 · Com introduiries el motor de CC a 1r d'ESO?

::: {custom-style="Clau"}
**▶ Construint-lo: un motor elemental amb una pila, un imant i un fil de coure esmaltat, i després desmuntant un motor de joguina per reconèixer-hi les mateixes parts.**
:::

El motor homopolar (pila, imant de neodimi i fil) i el motor de clip mostren que corrent més camp fa moviment. Després, al motor de joguina hi troben els imants (estator), el rotor amb el bobinat i el col·lector amb les escombretes. Per acabar, inverteixen la pila i veuen que canvia el sentit de gir: és el pas previ al pont H. Tot amb pocs volts, i amb l'avís que l'imant de neodimi pot pinçar els dits.

### 7 · Com atendries la diversitat i com avaluaries la SA?

::: {custom-style="Clau"}
**▶ DUA (diverses representacions, expressions i implicacions) i avaluació formativa amb rúbrica de la CE3 i la CE5, diari de taller i coavaluació de la prova pública.**
:::

Fitxa de muntatge amb fotos, codi base amb comentaris com a bastida i rols rotatius al grup (muntatge, programació, mesura i documentació). L'informe es pot lliurar escrit, oral o en vídeo. Valoraria el procés amb el diari de taller i el producte amb la prova pública (puja, baixa i para suau?). Ampliació: calcular $k\Phi$ a partir de la gràfica $n(V)$. Per a l'alumnat NESE, el seu pla de suport individualitzat.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 54) Què tenen a veure les lleis de Faraday i de Lenz amb un motor?

::: {custom-style="Clau"}
**▶ En un motor que gira els conductors es mouen dins el camp i, per Faraday, s'hi indueix una fem que, per Lenz, s'oposa a la tensió aplicada: la fcem, que és la que limita el corrent.**
:::

Faraday explica el generador ($e=Blv$) i Laplace el motor ($F=BIl$), però totes dues lleis actuen sempre alhora. La conservació de l'energia queda a la vista: la potència $E\,I_a$ que «desapareix» a la fcem és exactament la potència mecànica $T\,\omega$. És un bon exemple per a la interdisciplinarietat amb Física i Química.

### 9 · (Tema 49) Per què avui els trens i els cotxes elèctrics porten motors de corrent altern?

::: {custom-style="Clau"}
**▶ Perquè els inversors electrònics permeten regular els motors d'inducció i els síncrons d'imants tan bé com un de CC, i aquests no tenen col·lector: menys manteniment, més potència per quilo i més rendiment.**
:::

El motor de CC va dominar la tracció perquè era l'únic fàcil de regular. Quan l'electrònica de potència (IGBT) va permetre variar la freqüència, els motors de CA van guanyar. Tot i així, la catenària de la xarxa convencional espanyola continua sent de 3 kV CC: el tren la converteix a CA trifàsica de freqüència variable. A més, la frenada regenerativa permet tornar energia a la catenària.

### 10 · (Temes 59-60 i 69) Com controlaries un motor de CC amb un Arduino?

::: {custom-style="Clau"}
**▶ Amb un pont H (per exemple, un L298N): dues sortides digitals fixen el sentit i una sortida PWM, amb `analogWrite()`, en regula la velocitat, perquè $V_{mitj}=D\,V_{cc}$.**
:::

L'Arduino no pot donar el corrent del motor directament: el pont H fa d'etapa de potència amb transistors, que és el que es veu al tema 60. Cal una alimentació separada per al motor, una massa comuna i díodes de roda lliure (ja integrats) per a les sobretensions de la bobina. Amb un encoder o una tacodinamo es pot tancar el llaç i fer un control de velocitat, que connecta amb els temes de control.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** el motor *brushless* com a «màquina de CC amb col·lector electrònic», la dependència dels imants de terres rares (94 % de la producció a la Xina, IEA 2026) i els motors sense imants (reluctància commutada, inducció), la frenada regenerativa a la catenària de CC i la robòtica educativa. Totes enllacen amb la CE de sostenibilitat i amb la programació de l'ESO.
:::
