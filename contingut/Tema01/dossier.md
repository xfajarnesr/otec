# Tema 1 · Dossier de consulta

*Producció i transformació de les distintes formes d'energia · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors**. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

| # | Apartat | Idea que cal dir (★) | Pàg. visual |
|--|------------------|----------------------------------------------|--------|
| 1 | Introducció | L'energia es conserva, però es degrada. El repte és transformar-la bé | — |
| 2 | Magnituds i unitats | **kW ≠ kWh**. 1 kWh = 3,6 MJ. 1 tep ≈ 11.630 kWh | Escala d'energies |
| 3 | Formes i lleis | Sis formes. $\eta_{tot}=\eta_1\eta_2\eta_3$. Carnot limita la calor | Mapa de transformacions |
| 4 | No renovables | Caldera → turbina → alternador. Cicle combinat ~60 %, PWR ~33 % | Central tèrmica i Sankey |
| 5 | Renovables | Hidràulica $\rho gQH\eta$. Eòlica $\propto v^3$ (Betz 59 %). FV 20-23 % | Tres camins |
| 6 | Emmagatzematge i H₂ | Bombeig 79 % contra hidrogen 32 %: cada tecnologia per al seu ús | Dues cadenes |
| 7 | Xifres actuals | Món 33,8 % renovable · Espanya 55,5 % · Catalunya 56,5 % nuclear | Mix 2025 |
| 8 | Aula | TiD CE7 · T&E CE6 crit. 6.1 · SA «L'institut, una central elèctrica?» | Fases de la SA |

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «U-F-P-E-X-A».** **U**nitats → **F**ormes i lleis → **P**roducció → **E**mmagatzematge → **X**ifres → **A**ula. Cada bloc acaba amb una frase que enllaça amb el següent.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *l'energia no es crea ni es destrueix, però es degrada.* Cada transformació té un rendiment més petit que 1, i el repte tecnològic és triar cadenes de conversió curtes i eficients a partir de fonts amb poc impacte.
:::

L'energia és la magnitud que fa possible qualsevol procés tecnològic. Escalfar, moure, il·luminar, comunicar o fabricar vol dir, sempre, transformar energia d'una forma a una altra. Per això aquest tema és el **fonament de tot el bloc d'energia** del temari. El tema 2 hi afegeix com transportem l'energia, el tema 3 quanta en consumim i com l'estalviem, i el tema 4 quin impacte té obtenir-la. També enllaça amb les màquines tèrmiques i elèctriques (temes 47-49) i amb les instal·lacions (tema 53).

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** El 2025 les renovables van superar per primera vegada en un segle el carbó en la generació elèctrica mundial: **33,8 % contra 33,0 %** (Ember, 2026). A Espanya, les renovables generen **més de la meitat** de l'electricitat. A Catalunya, la **nuclear** encara en produeix **més de la meitat**. Aquest contrast és el fil de l'exposició.
:::

**Relació amb el currículum.** Correspon als sabers de *Tecnologia sostenible* de Tecnologia i Digitalització d'ESO (Decret 175/2022) i a la competència específica 6 de Tecnologia i Enginyeria de batxillerat (Decret 171/2022). En parlem a l'apartat 8.

# 2 · Concepte, magnituds i unitats ★

::: {custom-style="Clau"}
**★ En una línia:** l'energia és la capacitat de produir canvis (treball, calor o radiació); la potència és el ritme al qual es transfereix. **kW ≠ kWh.**
:::

## 2.1 Energia, treball i potència

L'**energia** és la capacitat d'un sistema per produir canvis. La definició clàssica, «capacitat de fer un treball», es queda curta: per culpa del segon principi, l'energia tèrmica d'un cos a temperatura ambient no es pot convertir tota en treball. Convé dir-ho al tribunal, perquè mostra rigor.

$$W = \vec F \cdot \Delta \vec r = F\,d\cos\alpha \;;\;\; P = \frac{\mathrm dE}{\mathrm dt} \;;\;\; E = P\,t$$

L'última igualtat val si la potència és constant.

::: {custom-style="Alerta"}
**⚠ Error clàssic (de l'alumnat i de la premsa):** confondre la potència (kW) amb l'energia (kWh). Un parc fotovoltaic «de 50 MW» és una potència. El que produeix en un any és energia (MWh o GWh) i depèn de les hores equivalents de funcionament.
:::

## 2.2 Unitats i equivalències ★

| Unitat | Àmbit d'ús | Equivalència |
|------------|--------------------------|---------------------------|
| joule (J) | Unitat del SI | 1 J = 1 N·m = 1 W·s |
| caloria (cal) | Calor, nutrició (kcal) | 1 cal = 4,184 J |
| kilowatt hora (kWh) | Electricitat, factures | **1 kWh = 3,6·10⁶ J** |
| tona equivalent de petroli (tep) | Balanços energètics (IEA, IDAE, ICAEN) | **1 tep = 41,868 GJ ≈ 11.630 kWh** |
| tona equivalent de carbó (tec) | Estadístiques antigues | 1 tec ≈ 29,3 GJ |
| electronvolt (eV) | Física atòmica i nuclear | 1 eV = 1,602·10⁻¹⁹ J |
| BTU | Climatització | 1 BTU ≈ 1.055 J |

![Ordres de magnitud de l'energia, de la poma a la demanda d'Espanya.](img/escala.png){width=16cm}

::: {custom-style="Memoria"}
**◆ Tres números per tenir al cap:** un habitatge consumeix ~**3.500 kWh/any**, un reactor nuclear té ~**1.000 MW** elèctrics i un aerogenerador terrestre actual té **3-6 MW**. Recorda també **1 kWh = 3,6 MJ**: és «3,6 perquè una hora té 3.600 s».
:::

## 2.3 Energia primària, final i útil

| Nivell | Què és | Exemple |
|----------|------------------------------------------|---------------------------------|
| Primària | La que hi ha a la natura abans de transformar-la | Cru, gas, urani, vent, radiació solar |
| Final | La que arriba al consumidor | Electricitat a l'endoll, gasoil al dipòsit |
| Útil | La que fa el servei | Llum, moviment, calor a l'habitació |

Entre un nivell i el següent hi ha pèrdues de transformació, de transport i d'ús (tema 3). L'electricitat és una **energia secundària** o **vector energètic**: no es troba a la natura en una forma aprofitable, i cal produir-la.

# 3 · Formes d'energia i lleis de la transformació ★

::: {custom-style="Clau"}
**★ En una línia:** hi ha sis formes d'energia; totes es poden transformar en altres complint el **primer principi** (conservació), i el **segon principi** obliga que en cada pas una part es degradi en calor ($\eta<1$, límit de Carnot).
:::

## 3.1 Les sis formes d'energia

| Forma | Equació clau | Què cal dir |
|-----------|------------------------|-------------------------------------------------|
| **Mecànica** | $E_c=\frac{1}{2}mv^2$ ; $E_p=mgh$ ; $E_m=E_c+E_p$ | Es conserva si no hi ha fregament. En una molla, $E_p=\frac{1}{2}kx^2$ |
| **Tèrmica** (interna) | $Q=m\,c_e\,\Delta T$ ; $Q=mL$ | La calor és energia en **trànsit**. Es transmet per conducció, convecció i radiació |
| **Química** | $Q=m\cdot PC$ | És l'energia dels enllaços. PCI: H₂ 120 MJ/kg · gas natural ~50 · gasoil ~43 · hulla 25-30 · fusta 15-18 |
| **Elèctrica** | $E=VIt$ ; $P_J=I^2R$ | És la forma **més versàtil**: es transporta lluny i es converteix amb rendiments alts |
| **Radiant** | $E=hf$ | El Sol és la font de gairebé totes les altres, menys la nuclear, la geotèrmica i la mareomotriu |
| **Nuclear** | $E=\Delta m\,c^2$ | Una fissió d'U-235 allibera ~200 MeV. 1 kg fissionat equival a ~2.800 t de carbó |

::: {custom-style="Memoria"}
**◆ Les sis formes: «Mai Tinc Que Explicar Res Nou».** **M**ecànica · **T**èrmica · **Q**uímica · **E**lèctrica · **R**adiant · **N**uclear. És el mateix ordre en què les dibuixes al mapa.
:::

::: {custom-style="Alerta"}
**⚠** No diguis que «l'energia elèctrica no es pot emmagatzemar». Directament es pot guardar en quantitats petites, en condensadors i bobines superconductores. A gran escala es converteix en una altra forma i es recupera després (apartat 6).
:::

## 3.2 Primer principi: conservació ★

$$\Delta U = Q - W$$

*L'energia ni es crea ni es destrueix, es transforma.* El principi es deu a Mayer, Joule i Helmholtz (1842-1847), **no a Lavoisier**, que va formular la conservació de la massa.

## 3.3 Segon principi, rendiment i Carnot ★

En totes les transformacions reals, una part de l'energia acaba com a calor a baixa temperatura, que ja no es pot aprofitar. L'energia es conserva en **quantitat**, però en perd **qualitat**: és la degradació, o augment d'entropia.

$$\eta = \frac{E_{\text{útil}}}{E_{\text{absorbida}}} < 1 \;;\;\; \eta_{\text{total}} = \eta_1 \cdot \eta_2 \cdots \eta_n \;;\;\; \eta_{\text{Carnot}} = 1 - \frac{T_f}{T_c}$$

::: {custom-style="Exemple"}
**▶ Exemple ràpid de Carnot.** El vapor d'una central entra a 560 °C (833 K) i el condensador és a 30 °C (303 K). Llavors $\eta_{\max} = 1 - 303/833 \approx 0{,}64$. Les centrals reals es queden en el 35-45 %. El cicle combinat, amb gasos a ~1.400 °C, arriba al ~60 %. Les conversions que no passen per calor, com la hidràulica o l'elèctrica-mecànica, poden superar el 90 %.
:::

**Bomba de calor.** Mou calor d'un focus fred a un de calent consumint treball. El seu coeficient d'operació és $COP = Q_c/W$, que típicament val de 3 a 5. No vulnera cap principi: aprofita la calor de l'ambient (tema 47 i aerotèrmia de batxillerat).

## 3.4 Mapa de transformacions ★

![El mapa que cal dibuixar a la pissarra: sis formes, convertidors i rendiments.](img/mapa_D.png){width=16.5cm}

| De → A | Convertidor | η típic |
|----------------|------------------------------|--------------|
| Química → Tèrmica | Caldera, combustió | 85-95 % (condensació ~98 % sobre el PCI) |
| Tèrmica → Mecànica | Turbina de vapor, motor tèrmic | 30-45 % (gasolina ~25-35 %, dièsel ~35-45 %) |
| Mecànica → Elèctrica | Alternador, dinamo | 95-99 % |
| Elèctrica → Mecànica | Motor elèctric | 85-96 % |
| Elèctrica → Tèrmica | Resistència (efecte Joule) | ~100 % |
| Elèctrica ↔ Química | Electròlisi i bateria / pila de combustible | 65-95 % / 45-95 % |
| Radiant → Elèctrica | Cèl·lula FV | 20-23 % |
| Radiant → Tèrmica | Captador solar tèrmic | 50-70 % |
| Radiant → Química | Fotosíntesi | < 2 % |
| Nuclear → Tèrmica | Reactor de fissió | Tota la fissió → calor |

## 3.5 Els tres camins per produir electricitat ★

![](img/tres_camins.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Per què importen els tres camins:** el camí 1 està limitat per Carnot i per això perd més de la meitat de l'energia. Els camins 2 i 3 no passen per calor. Aquesta és la raó física per la qual l'eòlica i la FV han canviat les regles del joc.
:::

# 4 · Producció a partir de fonts no renovables

::: {custom-style="Clau"}
**★ En una línia:** carbó, gas, nuclear i també biomassa i termosolar comparteixen el mateix cor: **caldera → turbina → alternador → condensador** (cicle de Rankine). Només canvia la font de calor.
:::

## 4.1 El cor comú: el cicle de Rankine

![](img/central_termica.png){width=16.5cm}

La bomba porta l'aigua a pressió, la caldera la vaporitza, el vapor s'expandeix a la turbina i el condensador el torna líquid. L'eix de la turbina mou l'**alternador**, que genera corrent altern trifàsic a 50 Hz per **inducció electromagnètica** ($\varepsilon=-N\,\mathrm d\Phi/\mathrm dt$). El transformador eleva la tensió per al transport (tema 2).

::: {custom-style="Memoria"}
**◆ El condensador i la torre de refrigeració no són un defecte de disseny:** són el «focus fred» que exigeix el segon principi. Sense focus fred no hi ha màquina tèrmica.
:::

## 4.2 Combustibles fòssils i tecnologies

| Tecnologia | Principi | η | CO₂ | Cal saber |
|---------------|--------------------------|-------|----------|------------------------------|
| **Carbó** | Combustió i Rankine | 35-40 % | ~0,9-1 kg/kWh | Torba < lignit < hulla < antracita. A Espanya és residual (Aboño II, REE, 2026) |
| **Petroli** | Destil·lació fraccionada i craqueig | — | — | Transport i petroquímica. Ja gairebé no s'usa per fer electricitat a la península |
| **Gas natural** | Combustió | — | — | Metà. **Més lleuger que l'aire** (~0,6). Arriba per gasoducte o com a GNL |
| **Cicle combinat** | Turbina de gas (Brayton) i vapor amb els gasos d'escapament (Rankine) | **55-62 %** | ~0,35-0,40 kg/kWh | La «reserva flexible» del sistema. **Aprofitament en cascada** |
| **Cogeneració** | Electricitat i calor útil alhora | 75-90 % global | — | El 8 % de la generació a Catalunya (REE, 2026) |

## 4.3 Energia nuclear

**Fissió.** Un neutró lent impacta un nucli d'U-235, que es divideix en dos nuclis mitjans i allibera 2 o 3 neutrons i ~200 MeV. La reacció en cadena és **controlada** quan el factor de multiplicació és $k = 1$.

| Element d'un PWR (les tres centrals catalanes) | Funció |
|------------------------|----------------------------------------------|
| Combustible | Pastilles d'UO₂ enriquit al 3-5 % en U-235 |
| Moderador | Aigua lleugera que frena els neutrons |
| Barres de control | De bor o de cadmi: absorbeixen neutrons i regulen la potència |
| Circuit primari | Aigua a ~155 bar i ~300 °C, que no bull |
| Generador de vapor i circuit secundari | Fan el vapor que mou la turbina (Rankine) |

El rendiment elèctric és de ~33 %. **A favor:** no emet CO₂ en l'operació, és estable i aporta **inèrcia** a la xarxa. **En contra:** els residus d'alta activitat, el risc d'accident i el cost i el termini de construcció.

**Fusió.** El deuteri i el triti formen heli, un neutró i 17,6 MeV. Cal un plasma a més de 100 milions de graus, confinat magnèticament (tokamak) o per inèrcia (làser). El 2022, el NIF dels EUA va obtenir més energia de fusió que l'energia làser aportada a la càpsula. L'ITER començarà a operar el 2034 i farà les operacions amb deuteri-triti el 2039 (ITER, 2024).

::: {custom-style="Alerta"}
**⚠** La fusió **no estarà disponible aquesta dècada**, i la «fusió freda» que esmenta algun temari **no és ciència acceptada**.
:::

# 5 · Producció a partir de fonts renovables ★

::: {custom-style="Clau"}
**★ En una línia:** la hidràulica i l'eòlica converteixen energia mecànica directament (rendiment alt). La FV converteix llum en electricitat sense parts mòbils. La termosolar, la biomassa i la geotèrmica tornen al cicle tèrmic.
:::

## 5.1 Fitxes tècniques comparades

| Font | Principi i fórmula | η | Dada 2025 | + | − |
|-------------|----------------------|------|-----------|-----------|-----------|
| **Hidràulica** | $P=\rho gQH\eta$. Turbines Pelton, Francis i Kaplan | 80-90 % | 12,4 % a Espanya | Gestionable en minuts; el bombeig fa d'emmagatzematge | Impacte al riu; depèn de les pluges |
| **Eòlica** | $P=\frac{1}{2}\rho Av^3C_p$ ; $C_p\le\frac{16}{27}$ | $C_p$ 0,45-0,50 | **1a font d'Espanya: 21,6 %** | No emet; terrestre barata | Variable; impacte paisatgístic i sobre les aus |
| **Fotovoltaica** | Unió p-n, efecte FV, gap ~1,1 eV; CC → inversor | 20-23 % | 18,4 % a Espanya; +8,8 GW el 2025 | Modular; la més barata | Només de dia; ocupa sòl |
| **Termosolar** | Concentració (cilindres parabòlics o torre) → vapor | 15-20 % anual | Espanya ~2,3 GW | **Emmagatzema calor en sals** | Cara; necessita radiació directa |
| **Biomassa** | Combustió, gasificació, piròlisi; biogàs, bioetanol | 20-35 % elèctric | — | Gestionable; aprofita residus | Neutra en CO₂ **només si es reposa** |
| **Geotèrmica** | Gradient ~30 °C/km; alta i baixa entalpia | — | — | Constant | Molt local |
| **Marines** | Marea (La Rance, 240 MW), ones, corrents | — | — | Previsible (marea) | Prototips; impacte als estuaris |

::: {custom-style="Memoria"}
**◆ Turbines hidràuliques: de dalt a baix, «P-F-K».** **P**elton per a salts grans i cabals petits · **F**rancis per al mig, la més comuna · **K**aplan per a salts petits i cabals grans (com un riu pla). **◆ Eòlica:** si el vent es duplica, la potència es multiplica per **8** ($2^3$).
:::

## 5.2 Detalls que el tribunal pot preguntar

**Hidràulica.** Les centrals poden ser **fluents** (sense embassament), de **regulació** (amb embassament) o de **bombeig** (reversibles: bomben aigua cap amunt quan sobra electricitat i turbinen quan cal). El bombeig és l'emmagatzematge massiu més gran del món.

**Eòlica.** Té tres pales, eix horitzontal i control d'orientació (*yaw*) i de pas de pala (*pitch*). El generador pot ser asíncron amb multiplicadora o síncron d'imants permanents amb accionament directe. Arrenca amb uns 3 m/s, arriba a la potència nominal a uns 12 m/s i s'atura cap als 25 m/s.

**Fotovoltaica.** Una cèl·lula fa ~0,5-0,6 V. Les cèl·lules es connecten en sèrie per sumar tensió i en paral·lel per sumar corrent. La potència pic (Wp) es mesura a 1.000 W/m² i 25 °C. Al món, la FV va cobrir **tres quartes parts** del creixement de la demanda elèctrica el 2025 (Ember, 2026). La **solar tèrmica** de baixa temperatura (ACS < 90 °C) és obligatòria pel Codi Tècnic de l'Edificació.

**Geotèrmica.** La de **baixa entalpia** s'usa amb bomba de calor per climatitzar edificis i és la que surt als sabers de batxillerat. **Exemple local:** les aigües termals de Caldes de Montbui, que surten a ~70 °C, s'usen des de l'època romana.

::: {custom-style="Alerta"}
**⚠** La termosolar **no és «experimental»** i la geotèrmica **no és «només Larderello»**, com diuen els temaris antics. Totes dues són comercials arreu del món.
:::

# 6 · Vectors energètics i emmagatzematge ★

::: {custom-style="Clau"}
**★ En una línia:** la xarxa ha d'equilibrar generació i demanda **a cada instant** (50 Hz). Amb molta renovable variable calen emmagatzematge, gestió de la demanda, interconnexions i control de tensió i de freqüència. L'apagada del 28/04/2025 ho va demostrar.
:::

## 6.1 Per què cal emmagatzemar

Segons ENTSO-E, l'apagada general de la península del 28 d'abril de 2025 va ser la primera a Europa causada per una **cascada de sobretensions**. L'informe final (2026) l'atribueix a **diversos factors**: l'operació del sistema, el comportament de centrals convencionals i renovables, i el marc regulador. No n'atribueix la culpa a «les renovables» per si mateixes.

## 6.2 Tecnologies d'emmagatzematge

| Tecnologia | Principi | η d'anada i tornada | Escala i temps |
|-------------------|------------------|--------------|---------------------|
| **Bombeig hidràulic** | $E_p=mgh$ | **70-80 %** | GW · hores-dies |
| **Bateries de liti** | Electroquímica | **85-95 %** | kW-centenars de MW · 1-4 h |
| Sals foses (termosolar) | Calor sensible | ~90 % (de la calor) | Centenars de MW · 6-15 h |
| Aire comprimit (CAES) | Pressió | 40-70 % | Centenars de MW · hores |
| Volants d'inèrcia, supercondensadors | $\frac{1}{2}I\omega^2$, $\frac{1}{2}CV^2$ | > 90 % | Segons-minuts |
| **Hidrogen** | Electròlisi → pila o turbina | **25-40 %** | Estacional |

A Espanya, l'emmagatzematge va integrar 9.213 GWh el 2025 i al final de l'any n'hi havia 3.427 MW de potència (REE, 2026). El PNIEC en preveu **22,5 GW el 2030**.

## 6.3 Hidrogen verd ★

| Color | Com es fabrica | CO₂ |
|---------|----------------------------------|----------|
| Gris | Reformat de gas natural | Sí |
| Blau | Igual, però capturant el CO₂ | Reduït |
| **Verd** | **Electròlisi** de l'aigua amb electricitat renovable | No |

$$2\,\mathrm{H_2O} \overset{\text{electricitat}}{\longrightarrow} 2\,\mathrm{H_2} + \mathrm{O_2} \;;\;\; \Delta H \approx 286\ \text{kJ/mol}$$

Els electrolitzadors són **alcalins**, **PEM** o **d'òxid sòlid**, amb un rendiment del 60-70 % sobre el PCI. L'hidrogen s'emmagatzema comprimit (350-700 bar) o liquat (−253 °C), o es transforma en amoníac o metanol. Torna a donar electricitat en una **pila de combustible** (40-60 %) o s'usa directament a l'acer, els fertilitzants, la refineria o el transport marítim.

::: {custom-style="Clau"}
**★ Dades:** la demanda mundial d'hidrogen és de ~100 Mt, i el de baixes emissions n'és **menys de l'1 %** (~1 Mt el 2025). L'electròlisi instal·lada era de ~2 GW el 2024, el 65 % a la Xina (IEA, 2025). El PNIEC espanyol té com a objectiu **12 GW d'electrolitzadors el 2030**. **Missatge:** l'hidrogen és un **vector**, no una font. Té sentit per a la indústria i l'emmagatzematge estacional, però no per tornar a fer electricitat cada dia.
:::

## 6.4 Exemple numèric resolt: què fem amb un excedent solar? ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un migdia de primavera, un parc FV té un excedent de **10 MWh**. Es comparen dues opcions. **A) Bombeig:** $\eta_b$ = 0,88 (motor i bomba), $\eta_t$ = 0,90 (turbina i alternador), salt de 300 m. **B) Hidrogen:** $\eta_e$ = 0,65 (electròlisi, sobre el PCI), $\eta_c$ = 0,90 (compressió), $\eta_p$ = 0,55 (pila de combustible). El PCI de l'hidrogen és de 33,3 kWh/kg.
:::

![](img/emmagatzematge.png){width=16.5cm}

**A) Bombeig.** L'energia que queda emmagatzemada com a potencial i el volum d'aigua que cal pujar són:

$$E_p = 10 \times 0{,}88 = 8{,}8\ \text{MWh} = 3{,}17\cdot10^{10}\ \text{J} \;;\;\; V = \frac{E_p}{\rho\,g\,H} = \frac{3{,}17\cdot10^{10}}{1000\cdot 9{,}81\cdot 300} \approx 1{,}08\cdot10^{4}\ \text{m}^3$$

Són unes quatre piscines olímpiques. L'energia recuperada és $E_A = 8{,}8 \times 0{,}90 = 7{,}9$ MWh, i per tant $\eta_A = 0{,}79$.

**B) Hidrogen.** L'energia química produïda i la massa d'hidrogen són:

$$E_{\mathrm{H_2}} = 10 \times 0{,}65 = 6{,}5\ \text{MWh} \;;\;\; m = \frac{6500\ \text{kWh}}{33{,}3\ \text{kWh/kg}} \approx 195\ \text{kg}$$

L'energia recuperada és $E_B = 10 \times 0{,}65\times0{,}90\times0{,}55 = 3{,}2$ MWh, i per tant $\eta_B \approx 0{,}32$.

::: {custom-style="Clau"}
**★ Conclusió:** el bombeig recupera **2,5 vegades més** energia. L'hidrogen guanya en **durada i transportabilitat**: 195 kg ocupen poc, es poden guardar mesos i es poden usar en una indústria. **Cada tecnologia per al seu ús.** És el raonament que demana el currículum: rendiment en cadena més criteri d'ús.
:::

*Variant per a 3r d'ESO:* quanta aigua cal pujar a 10 m per guardar la bateria d'un cotxe elèctric de 60 kWh? Uns 2.200 m³. Fa veure que l'emmagatzematge gravitatori necessita volums enormes.

# 7 · L'energia avui en xifres ★

![Mix elèctric del 2025. Fonts: Ember (2026) per al món i REE (2026) per a Espanya i Catalunya.](img/mix_2025.png){width=16.5cm}

| Indicador (2025) | Món | Espanya | Catalunya |
|--------------------------|-----------|-----------------|-----------|
| **Renovables** | **33,8 %** | **55,5 %** (56,6 % amb autoconsum) | ~18 % |
| **Nuclear** | 8,9 % | 19,0 % | **56,5 %** |
| Gas (cicle combinat) | 21,8 % (tot el gas) | 16,8 % | 13,9 % |
| Eòlica / FV | 8,5 % / 8,7 % | 21,6 % / 18,4 % | 5,8 % / 5,2 % |
| Hidràulica | 14 % | 12,4 % | 9,5 % |
| Carbó | 33,0 % | residual | 0 % |

**Espanya (REE, 2026).** La potència instal·lada és de 142,5 GW, amb 10 GW renovables nous el 2025. El 75,5 % de la generació va ser lliure de CO₂. La demanda va ser de 256.086 GWh (+2,8 %). El rècord de renovables és del 2024 (56,8 %). El 2025 la producció renovable va créixer fins al màxim històric (150.988 GWh), però el percentatge va baixar perquè la generació total va créixer més (+3,7 % contra +1,3 %).

**Catalunya.** La demanda va ser de 44.638 GWh (REE). Les **importacions** van cobrir el 12,4 % de la demanda, el màxim des del 2010 (ICAEN, 2026). Les renovables només en van cobrir el 15,3 % (OBERCat, 2026), lluny de l'objectiu català del 50 % el 2030.

::: {custom-style="Exemple"}
**▶ Calendari nuclear i debat.** El calendari de tancament previst és Ascó I l'octubre del 2030, Ascó II el 2032 i Vandellòs II el febrer del 2035. Almaraz s'ha prorrogat fins al juny del 2030 (Ordre TED/864/2026, agost del 2026), però es manté el 2035 com a data de tancament de tot el parc. Si te'n pregunten, presenta-ho com un **debat obert** amb arguments tècnics a les dues bandes, i no hi donis una opinió personal.
:::

**Objectius del PNIEC 2023-2030 (MITECO, 2024).** 81 % d'electricitat renovable · 48 % de renovables en l'energia final · 76 GW de FV (19 GW d'autoconsum) · 62 GW d'eòlica · 22,5 GW d'emmagatzematge · 12 GW d'electrolitzadors.

::: {custom-style="Memoria"}
**◆ La frase de les xifres: «el món avança el carbó, Espanya passa de la meitat, Catalunya ha de substituir la meitat nuclear».** Els números van en ordre creixent: **33,8 → 55,5 → 56,5** (el darrer és nuclear).
:::

# 8 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «L'institut, una central elèctrica?» → avaluació i DUA → seguretat.
:::

## 8.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE7**: ús ètic, sostenible i responsable de la tecnologia, i el seu impacte. CE3: solucions amb fonaments d'electricitat (crit. 3.1) | Bloc *Tecnologia sostenible*: «Valoració de l'energia com a factor tecnològic clau del desenvolupament sostenible. Eficiència energètica, consum responsable i energies renovables» |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment en el càlcul i els projectes | Potència, energia i rendiment |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE6**, **criteri 6.1**: «analitzar i avaluar els diferents sistemes de generació i distribució d'energia elèctrica i les característiques dels mercats energètics, desenvolupant els càlculs necessaris per determinar-ne i valorar-ne l'eficiència i l'impacte» | Bloc *Tecnologia sostenible*: sistemes i mercats energètics, fonts primàries, transició renovable, autoconsum FV, geotèrmia i aerotèrmia |
| **Tecnologia i Enginyeria II, 2n de batx.** | Màquines tèrmiques (bloc *Sistemes mecànics*) | Enllaç amb el tema 47 |

**Interdisciplinarietat:** Física i Química, Matemàtiques (proporcionalitat, $v^3$, percentatges) i Ciències Socials (geopolítica de l'energia). **Vectors:** sostenibilitat i perspectiva de gènere. *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 8.2 Mini situació d'aprenentatge: «L'institut, una central elèctrica?» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 8 sessions):** el consell escolar vol saber quina part del consum elèctric del centre es podria cobrir amb plaques al terrat i què passaria amb l'energia que sobra a l'agost. L'alumnat ha de fer una proposta argumentada amb dades.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Analitzar la factura de la llum del centre: potència o energia? Detectar concepcions prèvies («l'energia es gasta») | kW ≠ kWh |
| 2 Investigació | Llegir el comptador, mesurar aparells amb un wattímetre d'endoll i fer la fitxa de les formes d'energia de l'aula | CE7 |
| 3 Experimentació | Cadena a escala: mòdul FV de 5-10 W → motor CC que puja un pes → el mateix motor fa de generador i encén un LED. Mesurar amb el multímetre i calcular $mgh$, $VIt$ i η de cada etapa | CE3, crit. 3.1. Descobreixen que $\eta_{tot}=\eta_1\eta_2\eta_3$ |
| 4 Disseny | Simular el terrat amb PVGIS i decidir què fer amb l'excedent: bateria, comunitat energètica o desplaçar consums | CE7 |
| 5 Comunicació | Infografia o presentació al consell escolar | Comunicació |

**Avaluació:** rúbrica de la CE7 (argumentació) i de la CE3 (muntatge i mesura), coavaluació de la presentació i diari de laboratori. **DUA:** guies amb fotos, fitxes de càlcul amb tres nivells de bastida, rols rotatius al grup i presentació oral, escrita o visual. **Context local:** a Caldes de Montbui, una sessió optativa sobre l'aigua termal (geotèrmia de baixa temperatura).

## 8.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Electricitat:** treballar a ≤ 24 V en CC, amb fonts limitades en corrent; res a 230 V sense una carcassa homologada. **⚠ Liti:** no curtcircuitar les bateries, ni punxar-les, ni deformar-les; carregador adequat; retirar les inflades i tenir un contenidor ignífug. **⚠ Hidrogen:** només kits PEM de pocs mL, amb ventilació i sense flames a prop; no emmagatzemar-lo; les demostracions, només el docent. **⚠ Calor i òptica:** les lents de Fresnel i els forns solars fan cremades i mal als ulls; cal portar ulleres. **⚠ Mecànica:** assegurar els pesos i protegir les politges. **Marc:** Llei 31/1995 de prevenció de riscos laborals i normes d'aula-taller (temes 17-19).
:::

# 9 · Conclusió ★

::: {custom-style="Clau"}
L'energia no es crea ni es destrueix: es transforma, i a cada transformació se'n degrada una part. Aquesta idea explica per què una central tèrmica perd més de la meitat del combustible, per què un cicle combinat és millor que una de carbó i per què la FV i l'eòlica, que no passen per calor, han canviat les regles del joc. El repte d'aquesta dècada ja no és tant **produir** electricitat renovable com **integrar-la**: emmagatzemar-la, gestionar-la i mantenir l'estabilitat de la xarxa. A Catalunya, a més, cal substituir la meitat nuclear abans del 2035.
:::

A l'aula, el tema permet passar de «l'energia es gasta» a «l'energia es transforma i es degrada», i aprendre a decidir amb números: el rendiment, l'ordre de magnitud i la cadena de conversió. Aquest tema és la base dels temes 2, 3 i 4.

# 10 · Bibliografia i fonts

**Dades i informes (consultats el novembre del 2026):** REE, *Informe del sistema eléctrico español 2025* (març del 2026) i *El sistema eléctrico en Cataluña 2025* (2026) · Ember, *Global Electricity Review 2026* · IEA, *Global Hydrogen Review 2025* · MITECO, *PNIEC 2023-2030* (BOE-A-2024-19048) · ICAEN, *Balanç elèctric de Catalunya 2025* · OBERCat, *Situació 2025 de les renovables a Catalunya* · ENTSO-E, informe factual (octubre del 2025) i informe final (març del 2026) sobre l'apagada del 28 d'abril de 2025 · ITER Organization, *New baseline* (2024).

**Normativa:** Decret 175/2022 (DOGC 8762) · Decret 171/2022 i les modificacions del 2026 · Llei 31/1995.

**Llibres:** Çengel i Boles, *Termodinámica* (McGraw-Hill) · Fraile Mora, *Máquinas eléctricas* (McGraw-Hill) · MacKay, *Sustainable Energy — without the hot air* (2009, lliure a withouthotair.com) · Llibres de text de Tecnologia i Enginyeria I · TERMCAT, *Diccionari d'energia*.

**Material base:** Oposinet T3/Tema 1, contrastat amb T1/Tema 1A i 1B, T5/Tema 1 i T6/Tema 1.

# 11 · Annexos

## 11.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| «L'energia elèctrica no es pot emmagatzemar» | Es pot emmagatzemar en petites quantitats (condensadors) i a gran escala convertida en una altra forma |
| «Hidròlisi» per fer hidrogen | **Electròlisi** |
| «Tot cos calent emet ultraviolat» | A temperatures habituals emet sobretot **infraroig** |
| La geotèrmica només és a Larderello · la termosolar és experimental | Totes dues són comercials (Espanya té ~2,3 GW de termosolar) |
| $E_p=(m\cdot a)\,d$ | $E_p=mgh$ |
| La conservació de l'energia és el «principi de Lavoisier» | Mayer, Joule i Helmholtz |
| Les transformacions són «en general reversibles» | Totes les reals són **irreversibles** |
| El gas natural és més pesat que l'aire | És **més lleuger**; el butà i el propà, sí, són més pesats |
| La «fusió freda» és una energia del futur | No és ciència acceptada |
| Les renovables són el 5 % (1997) | Són el 33,8 % de l'electricitat mundial (2025) |

## 11.2 Reaprofitament per als temes 2, 3 i 4

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **2 Transport** | L'alternador i els 50 Hz (4.1) · $I^2R$ i l'alta tensió (3.1) · el transformador (3.4) · l'apagada, la inèrcia i les interconnexions (6.1, 7) · els gasoductes i el GNL (4.2) |
| **3 Consum** | Energia primària, final i útil (2.3) · tep i kWh (2.2) · **tota la taula de xifres i el PNIEC (7)** · renovables (5) · bomba de calor (3.3) · hidrogen (6.3) · la SA, reenfocada cap a l'estalvi (8.2) |
| **4 Impacte** | CO₂ per kWh (4.2) · residus nuclears (4.3) · impacte de les renovables (5.1) · CO₂ «neutre» de la biomassa · sostenibilitat a la CE7 i al crit. 6.1 (8.1) |
| **Comú** | La introducció (1), l'encaix al currículum (8.1) i la bibliografia de dades (10) |
