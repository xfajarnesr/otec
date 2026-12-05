# Tema 1 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Producció i transformació de les distintes formes d'energia*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## A. Preguntes de contingut

### 1 · Per què una central tèrmica moderna no passa del 40-45 % de rendiment, si la caldera ja aprofita més del 90 % del combustible?

::: {custom-style="Clau"}
**▶ Pel segon principi: Carnot limita la conversió de calor en treball (~64 % teòric, 35-45 % real).**
:::

La conversió de calor en treball està limitada pel rendiment de Carnot, $\eta = 1 - T_f/T_c$. Amb vapor a ~833 K i condensador a ~303 K, el límit teòric és del 64 %. Les irreversibilitats reals (fregaments, salts de temperatura a la caldera, pèrdues als fums) el deixen en el 35-45 %. El cicle combinat arriba al ~60 % perquè la turbina de gas treballa a ~1.400 °C, i amb la calor dels gasos d'escapament fa encara un cicle de vapor. *Lligam amb el tema 47.*

### 2 · Una bomba de calor té un COP de 4. Això no vulnera el primer principi?

::: {custom-style="Clau"}
**▶ No: el COP compara la calor lliurada amb el treball consumit; la bomba trasllada calor, no la crea.**
:::

El COP no és un rendiment de conversió: compara la calor lliurada amb el treball consumit, $COP = Q_c/W$. La bomba no crea energia. Fa servir 1 kWh elèctric per traslladar 3 kWh de calor de l'aire exterior (focus fred) a l'interior, i n'hi lliura 4. El balanç es compleix: $Q_c = Q_f + W$. El segon principi tampoc es vulnera, perquè hi ha un aport de treball. És la base de l'aerotèrmia, que surt als sabers de Tecnologia i Enginyeria I.

### 3 · Per què diem que l'hidrogen és un vector i no una font d'energia? Té futur l'hidrogen verd?

::: {custom-style="Clau"}
**▶ Perquè a la Terra no es troba hidrogen lliure: cal fabricar-lo, i costa més energia de la que retorna.**
:::

Cal fabricar-lo gastant-hi més energia de la que retornarà. Per això és un **vector**, com l'electricitat. El verd es fa per electròlisi amb electricitat renovable. Avui és menys de l'1 % de l'hidrogen mundial (IEA, 2025), i Espanya en té com a objectiu 12 GW d'electrolitzadors el 2030 (PNIEC). Té futur on no hi ha alternativa elèctrica directa (acer, fertilitzants, refineria, transport marítim, emmagatzematge estacional). Per tornar a fer electricitat cada dia és poc eficient: la cadena electròlisi-pila recupera el ~30 %, contra el ~80 % del bombeig.

### 4 · Què va passar en l'apagada del 28 d'abril de 2025? Es pot dir que la causa van ser les renovables?

::: {custom-style="Clau"}
**▶ Va ser una cascada de sobretensions amb causes múltiples (ENTSO-E): no es pot culpar només les renovables.**
:::

Segons ENTSO-E, va ser la primera apagada a Europa per una **cascada de sobretensions**. La tensió va pujar, unes centrals es van desconnectar, això va fer pujar més la tensió, i així successivament. L'informe final (2026) parla de causes múltiples: l'operació i la programació del control de tensió, el comportament de centrals de tots els tipus i un marc normatiu que no permetia que les renovables regulessin tensió. No es pot atribuir simplement a «les renovables». Sí que mostra que un sistema amb poca generació síncrona necessita control de tensió i inèrcia sintètica als inversors, i emmagatzematge. *Enllaça amb el tema 2.*

## B. Preguntes de didàctica

### 5 · Com treballaries la diferència entre potència i energia amb alumnat de 2n d'ESO que la confon?

::: {custom-style="Clau"}
**▶ Partint de la factura del centre i d'una analogia (cabal = potència, litres = energia), i mesurant.**
:::

Començaria per la factura de la llum del centre, o la d'un alumne. Hi apareix una **potència contractada en kW** i una **energia consumida en kWh**. Faria una analogia amb l'aixeta: el cabal (L/min) és la potència i els litres acumulats són l'energia. Després passaria a mesurar amb un wattímetre d'endoll l'assecador (2.000 W durant 5 min) i un portàtil carregant (60 W durant 3 h), i deixaria que l'alumnat descobrís que consumeixen una energia semblant (~170 Wh i ~180 Wh). Avaluaria amb preguntes de canvi conceptual a l'inici i al final.

### 6 · Com atendries la diversitat a la situació d'aprenentatge que has proposat?

::: {custom-style="Clau"}
**▶ Amb el DUA: diverses formes de representació, d'expressió i d'implicació, i bastides a tres nivells.**
:::

Amb el **DUA**:

- **diverses formes de presentar la informació**: vídeo, guia amb fotos, esquema;
- **diverses formes d'expressió**: infografia, presentació oral o informe escrit;
- **diverses formes d'implicació**: rols rotatius al grup (cap de muntatge, de mesura, de càlcul, de comunicació) i un repte real.

Hi hauria fitxes de càlcul amb tres nivells de bastida i extensions per a l'alumnat d'alt rendiment (per exemple, el rendiment d'anada i tornada o un estudi de viabilitat amb PVGIS). Per a l'alumnat NESE, els ajustaments que marqui el seu pla de suport individualitzat (PI).

### 7 · Quines mesures de seguretat aplicaries en una pràctica amb hidrogen o bateries?

::: {custom-style="Clau"}
**▶ Volums petits, ventilació, sense flames, baixa tensió i el docent fa les demostracions de risc.**
:::

- **Hidrogen:** només kits didàctics PEM de petit volum, ventilació, cap flama ni guspira a prop, res d'emmagatzemar-lo a pressió. Les demostracions de combustió, només les fa el docent amb pocs mL i amb ulleres.
- **Bateries de liti:** carregador adequat, ni curtcircuits ni deformacions, retirada de les inflades i un contenidor ignífug a l'aula.
- **Electricitat:** sempre ≤ 24 V en CC i fonts limitades en corrent.

El marc és la Llei 31/1995 de prevenció de riscos laborals i les normes d'aula-taller del centre (temes 17-19).

## C. Preguntes de connexió amb altres temes

### 8 · (Tema 2) Per què transportem l'electricitat en alta tensió?

::: {custom-style="Clau"}
**▶ Perquè, per a la mateixa potència, més tensió vol dir menys corrent, i les pèrdues van amb el quadrat del corrent.**
:::

Per a una potència donada, $P = \sqrt3\,V\,I\cos\varphi$ en trifàsica, augmentar la tensió redueix el corrent. Les pèrdues a la línia són $P_{\text{pèrd}} = 3\,I^2 R$: si es multiplica la tensió per 10, les pèrdues es divideixen per 100. Per això s'eleva a 220 o 400 kV amb un transformador (η ≈ 99 %), que només funciona en corrent altern: aquest és el motiu històric de la victòria del CA sobre el CC. Avui, per a distàncies molt llargues o enllaços submarins, s'usa l'**HVDC** (per exemple, la interconnexió França-Espanya per Baixàs-Santa Llogaia).

### 9 · (Temes 3 i 4) Si la nuclear no emet CO₂, per què es tanca? I què passaria a Catalunya?

::: {custom-style="Clau"}
**▶ És un debat obert: el presentaria amb arguments a les dues bandes, sense opinió personal.**
:::

**A favor de mantenir-la:** no emet CO₂ en l'operació, és estable, aporta inèrcia, i a Catalunya fa més de la meitat de la generació (56,5 %, REE, 2025). **A favor del tancament:** els residus d'alta activitat, el risc d'accident, el cost de les inversions per allargar-ne la vida i el fet que la seva rigidesa resta espai a les renovables. El calendari previst és Ascó I el 2030, Ascó II el 2032 i Vandellòs II el 2035. Almaraz s'ha prorrogat fins al 2030 (agost del 2026). A Catalunya, substituir-la exigeix accelerar molt les renovables, que el 2025 van cobrir només el ~15 % de la demanda (OBERCat), a més d'emmagatzematge i interconnexions. A l'aula és ideal per a un debat argumentat amb dades (CE7).

### 10 · (Tema 47) Quina relació hi ha entre aquest tema i les màquines tèrmiques?

::: {custom-style="Clau"}
**▶ Són els convertidors tèrmica → mecànica: la fletxa de rendiment més baix del mapa, regida per Carnot.**
:::

Estan regides pel segon principi i pel límit de Carnot. Hi entren la turbina de vapor (cicle de Rankine, centrals), la turbina de gas (cicle de Brayton, cicle combinat), els motors alternatius (cicles d'Otto i Diesel, $\eta_{Otto} = 1 - 1/r^{\gamma-1}$) i, en sentit invers, les màquines frigorífiques i les bombes de calor. Al tema 1 n'expliquem el paper en la producció d'energia, i al 47, el funcionament i els cicles. A batxillerat, les màquines tèrmiques són sabers de Tecnologia i Enginyeria II.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** autoconsum i comunitats energètiques (19 GW al PNIEC; 2.588 GWh d'autoconsum a Catalunya el 2025, REE), recàrrega del VE i mercats elèctrics (preu marginal), que surten al criteri 6.1 de batxillerat.
:::
