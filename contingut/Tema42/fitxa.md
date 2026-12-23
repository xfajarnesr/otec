# Tema 42 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Mesura de magnituds, instruments i error*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una fórmula o un objecte quotidià. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si cal, dibuixa la diana: serveix per a la meitat de les preguntes.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=15cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre precisió, exactitud i resolució?

::: {custom-style="Clau"}
**▶ Precisió és que les lectures s'assemblin entre elles; exactitud, que s'assemblin al valor vertader; i resolució, el canvi més petit que l'aparell pot mostrar.**
:::

Una bàscula digital que marca 71,4 kg cinc vegades seguides té bona resolució i és precisa, però si està mal calibrada pot fallar d'un quilo. Repetir no ho detecta: cal comparar amb un patró. És el que va passar a l'experiment OPERA el 2011, amb 60 ns de desviació per un connector.

### 2 · Per què el nònius permet llegir fraccions de mil·límetre?

::: {custom-style="Clau"}
**▶ Perquè $n$ divisions del nònius ocupen $n-1$ mil·límetres, i cada divisió és $1/n$ de mil·límetre més curta que les de la regla.**
:::

Amb vint divisions, la diferència és de 0,05 mm. Si la peça fa 0,65 mm més que un valor sencer, la ratlla que coincideix és la tretzena. L'ull no sap estimar cinc centèsimes, però és molt bo dient si dues ratlles estan alineades: el nònius canvia una estimació per una coincidència.

### 3 · Es pot eliminar l'error?

::: {custom-style="Clau"}
**▶ No. El sistemàtic es pot corregir si el detectem i l'aleatori es redueix repetint, però sempre queda una incertesa.**
:::

La incertesa de la mitjana baixa amb $1/\sqrt{n}$: per reduir-la a la meitat calen quatre vegades més mesures. A més, la part de tipus B (resolució, calibratge) no baixa repetint. L'objectiu no és l'error zero, sinó un error prou petit per prendre la decisió.

### 4 · Per què es va canviar la definició del quilogram?

::: {custom-style="Clau"}
**▶ Perquè depenia d'un objecte que podia canviar; des del 2019 surt del valor exacte de la constant de Planck.**
:::

El cilindre de Sèvres i les seves còpies s'havien separat uns 50 micrograms en un segle, i no es podia dir quin havia canviat. Ara es realitza amb una balança de Kibble. A la botiga no s'ha notat res: el valor es va triar perquè el quilogram nou coincidís amb el vell.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com introduiries l'error a l'ESO sense fórmules?

::: {custom-style="Clau"}
**▶ Fent que tota la classe mesuri la mateixa peça en secret i dibuixant l'histograma a la pissarra.**
:::

Surt una campana, i la discussió ve sola: qui té raó? Després, un grup mesura amb un regle que té el zero desplaçat i el seu munt surt apartat. Ja tenim l'error aleatori i el sistemàtic abans d'haver-ne dit el nom. És la primera sessió de la SA «Encaixarà?».

### 6 · Com avaluaries aquesta situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ Amb una rúbrica de la CE3 (crit. 3.1 i 3.2) que valora la tècnica, el registre i la decisió justificada, no qui s'acosta més al número.**
:::

L'evidència principal és la targeta de tolerància de la impressora: quin joc cal i amb quines dades. Hi afegeixo l'observació directa de la lectura del peu de rei i una coavaluació. Per al DUA: nònius gegant de cartolina, peus de rei digitals, full de càlcul amb bastida i informe escrit, oral o en vídeo.

### 7 · Si tenim peus de rei digitals, cal ensenyar el nònius?

::: {custom-style="Clau"}
**▶ Sí, una sessió: no pel valor pràctic, sinó perquè fa visible què és la resolució. Després, el digital per treballar.**
:::

Hi ha arguments a les dues bandes. El digital és més ràpid i inclusiu, i és el que es troben a l'empresa. El nònius és matemàtica que es toca: fraccions, diferències i alineació. Jo el faria construir en cartolina i reservaria el digital per al projecte.

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 10) Com afecta la incertesa el control de qualitat?

::: {custom-style="Clau"}
**▶ Es menja una part de la tolerància: per acceptar una peça, la lectura ha de quedar dins dels límits reduïts amb la incertesa (ISO 14253-1).**
:::

Un eix Ø25 h6 té un marge de 13 micròmetres. Amb un instrument de ±5, la zona on podem dir «és bona» amb seguretat queda en 3. Per això l'instrument ha de ser entre quatre i deu vegades millor que la tolerància: mesurar malament surt car.

### 9 · (Temes 54 i 55) Per què un voltímetre pot marcar menys del que hi ha?

::: {custom-style="Clau"}
**▶ Per l'efecte de càrrega: la seva resistència interna queda en paral·lel amb el circuit i el modifica.**
:::

Amb dues resistències d'1 MΩ i 10 V, el valor és de 5 V, però un multímetre de 10 MΩ marca 4,76 V. Amb resistències d'1 kΩ l'efecte no es nota. La regla és que el voltímetre tingui una resistència almenys cent vegades superior a la del circuit.

### 10 · (Tema 66) Com calibraries un sensor d'ultrasons amb Arduino?

::: {custom-style="Clau"}
**▶ El compararia amb una cinta mètrica en cinc o sis distàncies, dibuixaria la recta i en faria servir el pendent i l'ordenada per corregir la lectura.**
:::

L'ordenada a l'origen és l'error de zero, el pendent és l'error de guany i la dispersió és l'error aleatori. Hi afegiria un sensor de temperatura, perquè la velocitat del so canvia un 5,5 % entre 0 i 30 °C. És una funció lineal amb sentit i enllaça amb Matemàtiques.

::: {custom-style="Memoria"}
**◆ Comodí.** Si una pregunta et despista, torna a la idea central: *quina decisió hem de prendre → quina incertesa ens podem permetre → quin instrument la dona → contra quin patró està comprovat*. Explica-ho amb el cargol i acaba amb una connexió a l'aula.
:::
