# Tema 56 · Potència en corrent altern. Correcció del factor de potència

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Si demanes una gerra de cervesa i te la porten amb mig pam d'escuma, has pagat la gerra sencera però només beus una part. A la xarxa elèctrica passa el mateix: les companyies han de portar tota la gerra, però només una part fa feina. Avui parlaré de les tres potències del corrent altern i de com es treu l'escuma.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Base: tema 54 (fasors, valor eficaç) i 55 (impedàncies) |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | La xarxa porta **S**, només **P** treballa. Problema industrial: motors. > 15 kW es paga la reactiva |
| 2:00-4:30 | ![](img/icq_ona_G.png){height=0.35cm} **2. p(t)** | $p=UI\cos\varphi-UI\cos(2\omega t-\varphi)$: freqüència **doble**. R: tot positiu. L i C: agafen i tornen, **mitjana 0**, en contrafase |
| 4:30-7:30 | ![](img/icq_triangle_G.png){height=0.35cm} **3. Triangle** | **Esquema 1.** S = UI (VA), P (W), Q (var), $S^2=P^2+Q^2$, cos φ = P/S. $\mathbf S=\mathbf U\mathbf I^*$. **Boucherot**: P i Q se sumen, S no. FP ≠ cos φ amb harmònics (LED > 25 W: ≥ 0,9) |
| 7:30-10:00 | ![](img/icq_engranatge_G.png){height=0.35cm} **4. Trifàsica** | **Esquema 2.** Y: $U_L=\sqrt3U_f$; Δ: $I_L=\sqrt3I_f$; $P=\sqrt3U_LI_L\cos\varphi$. Mateixes Z: **Δ = 3 × Y** (arrencada Y-Δ). p(t) constant, 1891 |
| 10:00-11:00 | ![](img/icq_mesura_G.png){height=0.35cm} **5. Mesura** | Vatímetre = mitjana de $u\,i$. Aron: $P=P_1+P_2$, $Q=\sqrt3(P_1-P_2)$. Comptador: kWh i kvarh |
| 11:00-14:00 | ![](img/icq_condensador_G.png){height=0.35cm} **6. Correcció** | **Esquema 3.** cos φ 0,7 → I × 1,43, pèrdues × 2. **C en paral·lel**: $Q_C=P(\tan\varphi-\tan\varphi')$; Δ: 3 × menys C. Individual, grup, central automàtica; harmònics, sobrecompensació |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | 15 kW, 0,75 → 0,95: $Q_C$ = **8,3 kvar**, 55 μF/fase; I de 28,9 a 22,8 A; pèrdues 62 %; **206 € → 0 €/mes** |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | T&E II, **CE4**: CA i potències. SA «Qui paga la potència que no treballa?» (7 s): factura, mesura, full de càlcul, prova a 24 V. Rúbrica, DUA, condensadors carregats |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | P fa feina, Q va i ve, S es transporta. Corregir = acostar S a P. Frase de tancament |

![](img/xifres_G.png){width=15.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Monofàsic | $P=UI\cos\varphi\;\;;\;\;Q=UI\sin\varphi$ | Trifàsic | $P=\sqrt3\,U_LI_L\cos\varphi\;\;;\;\;S=\sqrt3\,U_LI_L$ |
| Triangle | $S^2=P^2+Q^2\;\;;\;\;\mathbf S=\mathbf U\,\mathbf I^*$ | Aron | $P=P_1+P_2\;\;;\;\;Q=\sqrt3(P_1-P_2)$ |
| Correcció | $Q_C=P(\tan\varphi-\tan\varphi')$ | Capacitat | $C=\dfrac{Q_C}{\omega U^2}\;\;;\;\;C_\Delta=\dfrac{Q_C}{3\omega U_L^2}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El triangle de potències** (i la gerra, per a l'ESO):

![](img/triangle_G.png){width=14.5cm}

**Esquema 2. Estrella i triangle** (el $\sqrt3$ va a la tensió o al corrent):

![](img/trifasica_G.png){width=14.5cm}

**Esquema 3. La correcció:** la P no es mou; el condensador escurça la Q.

![](img/correccio_G.png){width=14.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Recàrrec reactiva | > 15 kW; excés sobre el **33 %** de l'activa (cos φ < 0,95); excepte P6 | CNMC, Circ. 3/2020 (mod. 1/2025) |
| Preus | **0,041554 €/kvarh** (0,80-0,95) · **0,062332** (< 0,80) · capacitiva 0 € | Preus regulats vigents (2026) |
| Enllumenat | cos φ ≥ **0,90** per punt de llum; descàrrega: **1,8 ×** W | REBT, ITC-BT-09 i 44 |
| LED | ≥ 0,5 (5-10 W) · ≥ 0,7 (10-25 W) · **≥ 0,9 (> 25 W)** | Regl. (UE) 2019/2020 |
| Història | Lauffen-Frankfurt **1891** (trifàsica, ≈ 175 km) · Boucherot (c. 1900) · Aron (2 vatímetres) | Història |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «La reactiva no es veu, no es toca i no fa girar res, però omple els cables, escalfa els transformadors i surt a la factura. Quan un alumne mira una factura, mesura un motor i calcula el condensador que estalviarà dos-cents euros al mes, ha entès el corrent altern millor que amb cap fórmula. I ha entès una cosa més: que l'eficiència energètica comença per no transportar el que no es fa servir.»
:::
