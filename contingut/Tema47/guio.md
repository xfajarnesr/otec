# Tema 47 · Màquines tèrmiques: funcionament, classificació i aplicacions

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Si toqueu la reixa del darrere d'una nevera, està calenta. Si poseu la mà al tub d'escapament d'un cotxe, també. No són defectes: és el preu que totes les màquines tèrmiques paguen al segon principi. Aquest tema explica com funcionen, com les classifiquem i per què el futur de la calefacció és, precisament, una nevera al revés.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Enllaç amb els temes 1, 4, 45, 50 i 52 |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Calor ↔ treball entre dos focus. Motors i màquines que reben treball. Newcomen 1712 → Watt → Carnot 1824 → Otto, Parsons, Diesel |
| 2:00-4:30 | ![](img/icq_termometre_G.png){height=0.35cm} **2. Termodinàmica** | $\Delta U=Q-W$; cicle: $Q_c=W+Q_f$. Kelvin-Planck i Clausius. **Carnot: $1-T_f/T_c$ (en K)**. COP > 1. **Esquema 1** |
| 4:30-5:30 | ![](img/icq_xarxa_G.png){height=0.35cm} **3. Classificació** | Tres preguntes: dona o rep treball? on es crema (interna / externa)? com es mou (pistó / turbina)? |
| 5:30-9:00 | ![](img/icq_pisto_G.png){height=0.35cm} **4. Motors** | 4 temps (2 voltes; només l'expansió fa treball). **Esquema 2**: Otto (espurna, V cte, r ≈ 10, picat) i dièsel (compressió, p cte, r ≈ 18). 2T, turbo, Wankel. Euro 7 |
| 9:00-11:30 | ![](img/icq_turbina_G.png){height=0.35cm} **5. Turbines** | Rankine: bomba, caldera, turbina, condensador (centrals, nuclears, termosolars). Brayton: compressor, cambra, turbina (avions, turbofan). **Cicle combinat 64,18 %** |
| 11:30-14:00 | ![](img/icq_floc_G.png){height=0.35cm} **6. Fred i bomba de calor** | **Esquema 3**: evaporador, compressor, condensador, vàlvula. COP 3-5 (Carnot 10). Absorció. Refrigerants: F-gas 2027, R-290 i CO₂ |
| 14:00-15:00 | ![](img/icq_rellotge_G.png){height=0.35cm} **7. Xifres** | Exemple: Otto r = 10 → 60 % ideal → **36 %** al cigonyal. Rècords: 53,09 % i 64,18 % |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | TiD CE7; T&E I CE6 (crit. 6.1); T&E II, *Sistemes mecànics*. SA «Com pot una nevera escalfar una casa?» (3r ESO, 7 s): reixa calenta → COP → mesura → informe a la direcció. Rúbrica, DUA, Caldes (74 °C). No obrir el circuit |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Baixar calor dona treball (però se'n llença); pujar-la en costa. Menys combustió, més bomba de calor |

![](img/xifres_G.png){width=16cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Primer principi | $\Delta U=Q-W$; cicle: $Q_c=W+Q_f$ | Carnot | $\eta=1-\dfrac{T_f}{T_c}$ (K) |
| Otto | $\eta=1-\dfrac{1}{r^{\gamma-1}}$ | Brayton | $\eta=1-\dfrac{1}{r_p^{(\gamma-1)/\gamma}}$ |
| Frigorífica | $COP=\dfrac{Q_f}{W}\le\dfrac{T_f}{T_c-T_f}$ | Bomba de calor | $COP=\dfrac{Q_c}{W}=COP_f+1$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Tres màquines, dos focus.** El motor baixa la calor i en roba treball; la frigorífica i la bomba de calor la pugen amb treball. Mateix circuit, diferent objectiu.

![](img/focus_G.png){width=14.5cm}

**Esquema 2. Otto contra dièsel en el diagrama p-V.** L'àrea tancada és el treball. Otto: calor a volum constant; dièsel: a pressió constant, amb una r gairebé doble.

![](img/pv_G.png){width=14cm}

**Esquema 3. El circuit frigorífic.** L'evaporador bull a baixa pressió i agafa $Q_f$; el compressor hi posa $W$; el condensador cedeix $Q_c$; la vàlvula baixa la pressió.

![](img/frigo_G.png){width=12cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Cicle combinat rècord | **64,18 %** (Keadby 2, Siemens Energy) | Guinness WR, 2024 |
| Dièsel rècord | **53,09 %** (Weichai, camió) | TÜV SÜD / DieselNet, 2024 |
| Bombes de calor | **2,88 M** venudes el 2025 (+13 %); parc de 29,3 M | EHPA, 2026 |
| Gasos fluorats | 1/1/2027: fora les bombes de calor partides aire-aigua ≤ 12 kW amb PCA ≥ 150 | Reglament (UE) 2024/573 |
| Euro 7 | Nous tipus des del **29/11/2026**; tots des del 29/11/2027 | Reglament (UE) 2024/1257 |
| Cotxes 2035 | Proposta: **−90 %** de CO₂ (no −100 %), en negociació | Comissió Europea, 2025 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Durant tres segles hem fet baixar la calor per moure el món, i hem acceptat llençar-ne més de la meitat. Ara aprenem a fer-la pujar: una bomba de calor dona quatre unitats de calor per cada una d'electricitat. Si a l'aula l'alumnat entén per què la nevera és calenta per darrere, ja entén el segon principi.»
:::
