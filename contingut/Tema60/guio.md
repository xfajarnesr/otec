# Tema 60 · Circuits de commutació mitjançant transistors

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Una bicicleta de nit: el botó recorda, el llum de fre espera, el del darrere parpelleja i el far decideix si ja és fosc. Són quatre conductes i una sola peça, el transistor, fent la cosa més simple del món: obrir i tancar.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **obre i tanca, recorda, espera, parpelleja, decideix** |
| 1:00-2:30 | ![](img/icq_bici_G.png){height=0.35cm} **1. La bici** | Commutar: dos estats, mai al mig. Eccles i Jordan (1918), Schmitt (1934), programadores de l'ENIAC |
| 2:30-6:30 | ![](img/icq_interruptor_G.png){height=0.35cm} **2. Obre i tanca** | **Esquema 1**. Tall i saturació. Base: un desè de IC. Obrir costa més que tancar (285 i 35 ns). MOSFET: mana una tensió. Bobines: díode |
| 6:30-10:00 | ![](img/icq_quadrada_G.png){height=0.35cm} **3. Multivibradors** | **Esquema 2**. Compto condensadors: 0, 1, 2. Base sota zero i recàrrega: ln 2. Parany: màxim 6 V a la base |
| 10:00-12:00 | ![](img/icq_histeresi_G.png){height=0.35cm} **4. Schmitt** | **Esquema 3**. RE compartida, dos llindars. 20 canvis o 2. Termòstat, fanals |
| 12:00-13:30 | ![](img/icq_engranatge_G.png){height=0.35cm} **5. Usos** | Informació: CMOS només gasta en canviar. Energia: PWM, pont en H, font commutada. El relè aïlla |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **6. Exemple** | Ventilador de 12 V i 2 A: TIP120, 4 W i 275 °C; IRLZ44N, 0,1 W i 31 °C. **Mana qui pot donar el corrent** |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | Tecnologia 4t: *Operadors tecnològics*, CE1, CE2, CE5, CE6. SA «Fes-te veure» (8 s): el llum que es mira a si mateix. Rúbrica, DUA, màxim 3 llampades per segon |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Dos transistors que es vigilen |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Base | $R_B=\dfrac{V_{in}-V_{BE}}{I_B}$ ; $I_B\approx\dfrac{I_C}{10}$ | Monoestable | $t=0{,}69\,RC$ |
| Pitjor punt | $P_{max}=\dfrac{V_{CC}^2}{4R_C}$ | Astable | $f=\dfrac{0{,}72}{R_BC}$ ; $R_B<\beta R_C$ |
| MOSFET | $P=R_{DS(on)}\,I^2$ | PWM i CMOS | $V_m=D\,V_{CC}$ ; $P=CV^2f$ |

![](img/mapa_G.png){width=13.6cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Per què no es pot quedar al mig.** La paràbola de la potència, amb els dos extrems freds.

![](img/recta_G.png){width=15.6cm}

**Esquema 2. Tres circuits, zero, un i dos condensadors.** Dos cercles i dues fletxes creuades.

![](img/multi_G.png){width=15.6cm}

**Esquema 3. Schmitt: dos llindars i s'acaba el tremolor.**

![](img/schmitt_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Transistors en una ungla (prototip) | gairebé **100.000 milions**, en dues capes | IBM, juny de 2026 |
| Vendes de semiconductors discrets | **+16 %** el 2026 | WSTS, desembre de 2026 |
| Cotxes elèctrics a 400 V | més del **80 %** el 2026 | Yole Group i PCIM, 2026 |
| Resistència d'un IRLZ44N tancat | **25 mΩ** com a màxim, amb 5 V | Infineon, full de dades |
| Llampades per segon | **3** com a màxim | W3C, WCAG 2.2 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un transistor sol obre i tanca. Dos que s'escolten recorden, esperen i decideixen. A l'aula passa el mateix: el salt no el fa cap peça sola, el fa la connexió. I si, a més, aquell vespre algú arriba a casa ben visible, el circuit ha funcionat del tot.»
:::
