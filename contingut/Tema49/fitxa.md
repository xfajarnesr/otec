# Tema 49 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Màquines elèctriques de corrent altern: constitució, funcionament i aplicacions*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=13cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un motor asíncron no pot girar mai a la velocitat de sincronisme?

::: {custom-style="Clau"}
**▶ Perquè el parell neix de la inducció: si el rotor girés igual que el camp, les barres no veurien cap variació de flux, no hi hauria corrent i no hi hauria parell.**
:::

La diferència relativa és el lliscament, $s=(n_s-n)/n_s$, d'un 2-5 % a plena càrrega. Amb més càrrega, el rotor s'endarrereix una mica més, el corrent induït creix i el parell també, fins a equilibrar-se: és la zona estable de la corba. La freqüència del rotor és $f_2=s\,f$, d'un o dos hertz. I la potència que es perd al rotor és $s\,P_a$: per això un motor que treballa amb molt lliscament s'escalfa.

### 2 · Per què es transporta l'electricitat a 400 kV i quin paper hi té el transformador?

::: {custom-style="Clau"}
**▶ Perquè les pèrdues de la línia són $RI^2$: amb deu vegades més tensió, el corrent és deu vegades menor i les pèrdues, cent vegades menors. El transformador és la màquina que permet pujar i baixar la tensió amb rendiments de més del 99 %.**
:::

L'alternador genera a uns 20 kV, l'elevador la puja a 400 o 220 kV, les subestacions la baixen a mitja tensió i els centres de transformació la deixen a 400/230 V. És la raó per la qual el corrent altern va guanyar la guerra dels corrents: el transformador només funciona amb CA. Avui les línies HVDC transporten en continu a molt llarga distància, però necessiten convertidors electrònics a cada extrem.

### 3 · Com arrencaries un motor d'11 kW i què diu el reglament?

::: {custom-style="Clau"}
**▶ La ITC-BT-47 limita el corrent d'arrencada a 2 vegades el nominal entre 5 i 15 kW; l'arrencada directa (≈ 7 $I_n$) i fins i tot l'estrella-triangle (≈ 2,3 $I_n$) el superen, de manera que faria servir un arrencador suau o un variador.**
:::

En estrella, cada fase rep $1/\sqrt3$ de la tensió, i el corrent de línia i el parell es divideixen per 3. Per això funciona amb càrregues lleugeres a l'arrencada (bombes, ventiladors), però no amb una cinta carregada. El variador arrenca a freqüència baixa amb el parell nominal i un corrent proper al nominal, i a més permet regular la velocitat. La distribuïdora pot autoritzar altres solucions en casos concrets.

### 4 · Com es regula la velocitat d'un motor d'inducció?

::: {custom-style="Clau"}
**▶ De $n=\frac{60f}{p}(1-s)$: canviant el nombre de pols (velocitats fixes, motor Dahlander), augmentant el lliscament (amb pèrdues) o canviant la freqüència amb un variador, que és el mètode actual.**
:::

El variador rectifica la tensió de la xarxa i, amb un inversor d'IGBT i PWM, genera una trifàsica de freqüència i tensió variables. Fins a 50 Hz manté $U/f$ constant, de manera que el flux i el parell disponible són constants; per sobre, treballa a potència constant. En bombes i ventiladors l'estalvi és enorme per la llei del cub: un 20 % menys de velocitat és la meitat de la potència.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com faries entendre el camp giratori a l'alumnat?

::: {custom-style="Clau"}
**▶ Primer amb el cos i després amb un simulador: tres alumnes en triangle que alcen i baixen el braç desfasats un terç de cicle fan «girar» la direcció en què hi ha més braços alçats; després ho veiem amb un simulador i una brúixola dins un estator.**
:::

L'activitat física converteix una idea abstracta (tres sinusoides desfasades) en una cosa visible. Després, el full de càlcul: sumen els tres vectors en quatre instants i veuen que el mòdul no canvia. Amb una brúixola o una llauna d'alumini penjada dins un estator vell alimentat a baixa tensió pel docent, el disc gira: és el principi del motor d'inducció i del comptador de disc antic.

### 6 · Quines concepcions prèvies cal treballar?

::: {custom-style="Clau"}
**▶ «El transformador també funciona amb piles», «el motor gira a la velocitat que posa la placa sigui quina sigui la càrrega» i «més corrent vol dir que el motor va més ràpid»: totes es desmunten amb una predicció i una mesura.**
:::

Amb un transformador de seguretat i una pila de 9 V, veuen que al secundari no hi ha tensió si no s'obre i es tanca el circuit. Amb un tacòmetre de mòbil i un ventilador frenat suaument, veuen que la velocitat baixa una mica i el corrent puja: el corrent fa el parell. Escriure la predicció abans de mesurar és el que fa que el conflicte canviï la idea.

### 7 · Com avaluaries la SA de la bomba i com atendries la diversitat?

::: {custom-style="Clau"}
**▶ Amb una rúbrica de la CE4 (lectura de placa i càlculs) i de la CE6 (proposta energètica argumentada), el full de càlcul com a evidència i coavaluació de les propostes; amb DUA: diversos formats d'entrada i de lliurament.**
:::

Faria una avaluació formativa a cada fase: una mini prova de $n_s$ i $s$ amb plaques reals, la revisió del full de càlcul i la presentació final. Per al DUA, simulador i vídeo a més del text, una plantilla del full de càlcul com a bastida, rols al grup i lliurament escrit o oral. Per a l'alumnat amb més facilitat, el càlcul del retorn de la inversió d'un motor IE4. Per a l'alumnat NESE, el seu pla de suport individualitzat.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 54) Quina relació hi ha entre la llei de Faraday i el transformador?

::: {custom-style="Clau"}
**▶ El transformador és la llei de Faraday aplicada sense moviment: el flux altern del primari travessa el secundari i hi indueix una fem $E=4{,}44\,f\,N\,\Phi_{max}$, proporcional a les espires.**
:::

Com que el mateix flux travessa les dues bobines, el quocient de les fems és el de les espires. La llei de Lenz explica per què, quan connectem una càrrega, el primari absorbeix més corrent: el corrent del secundari crea un flux que s'oposa al principal, i el primari l'ha de compensar. I explica també per què amb CC no transforma: sense variació de flux no hi ha inducció.

### 9 · (Tema 48) Per què els trens i els cotxes elèctrics ja no porten motors de CC?

::: {custom-style="Clau"}
**▶ Perquè amb l'electrònica de potència els motors d'inducció i els síncrons d'imants es regulen tan bé com un de CC, i no tenen col·lector ni escombretes: menys manteniment, més potència per quilo i més rendiment.**
:::

El motor de CC va dominar la tracció perquè era l'únic fàcil de regular. Els inversors d'IGBT van canviar-ho. Avui la majoria de cotxes elèctrics porten motors síncrons d'imants permanents, i alguns fabricants, per no dependre de les terres rares, fan servir motors síncrons de rotor bobinat o d'inducció. En els trens, la catenària pot ser de CC, però els motors són de CA alimentats per inversors.

### 10 · (Temes 59 i 69) Com faries la inversió de gir d'un motor trifàsic en un quadre de maniobra?

::: {custom-style="Clau"}
**▶ Amb dos contactors que intercanvien dues fases, amb enclavament elèctric (contactes NC creuats) i mecànic perquè no es puguin tancar alhora, i un relé tèrmic de protecció.**
:::

Si es tanquessin tots dos contactors, hi hauria un curtcircuit entre fases. L'enclavament elèctric es fa posant un contacte normalment tancat de cada contactor en sèrie amb la bobina de l'altre; el mecànic, amb un dispositiu entre els dos. És un muntatge clàssic per a la simulació (CADe SIMU) i per a la programació amb un relé programable o un autòmat, que enllaça amb els temes de control.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** el variador de freqüència com a gran eina d'estalvi (53 % de l'electricitat mundial passa per motors, IEA 4E 2025), la dependència de les terres rares dels motors d'imants i les alternatives sense imants, l'apagada del 2025 i el paper dels alternadors síncrons en la inèrcia i el control de tensió de la xarxa, i el compensador síncron. Totes enllacen amb la CE6 de sostenibilitat i amb la CE4 de batxillerat.
:::
