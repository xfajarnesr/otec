# Tema 1 · Producció i transformació de les distintes formes d'energia

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «La llum que ara ens il·lumina era, fa uns segons, el gir d'un alternador. Abans va ser vapor, vent o aigua, i d'aquí a un instant serà calor en aquesta sala. Aquest tema explica aquest viatge: com produïm l'energia, com la transformem i per què a cada pas en perdem una part.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. El tema és la base del bloc d'energia (temes 2-4) i de les màquines (47-49) |
| 1:00-2:30 | **1. Introducció i rellevància** | Transició energètica, ODS 7. Fil conductor: «l'energia es conserva, però es degrada» |
| 2:30-4:30 | **2. Concepte, magnituds i unitats** | Energia, treball i potència. **kW ≠ kWh**. J, kWh, tep, eV. Energia primària, final i útil; l'electricitat com a vector |
| 4:30-8:00 | **3. Formes d'energia i lleis** | Les sis formes amb la seva equació. Primer principi. Segon principi: rendiment, cadena i Carnot. **Esquema 1**: mapa de transformacions. Bomba de calor (COP > 1) |
| 8:00-11:30 | **4. Producció d'electricitat** | Tres camins (tèrmic, mecànic directe, sense parts mòbils). **Esquema 2**: Rankine. Cicle combinat, PWR, fusió (ITER 2039). Hidràulica, eòlica (v³, Betz), FV, termosolar |
| 11:30-13:30 | **5. Emmagatzematge i hidrogen verd** | Per què cal emmagatzemar (equilibri a 50 Hz, apagada del 28A). Bombeig, bateries, sals, H₂. **Esquema 3**: exemple numèric |
| 13:30-15:00 | **6. L'energia avui en xifres** | Món, Espanya i Catalunya. PNIEC 2030 |
| 15:00-19:00 | **7. Aplicació a l'aula** | Decret 175/2022 (TiD: CE7, *Tecnologia sostenible*) i Decret 171/2022 (T&E: CE6, crit. 6.1). SA «L'institut, una central elèctrica?» (3r d'ESO, 8 sessions): repte → mesura → cadena a escala → PVGIS → presentació al consell escolar. Avaluació (rúbrica CE3-CE7, coavaluació), DUA i seguretat (≤ 24 V, liti, H₂ en kits) |
| 19:00-20:00 | **Conclusió** | Del «produir» a «integrar». Frase de tancament |

![](img/tres_camins_G.png){width=14cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Mecànica | $E_c=\frac{1}{2}mv^2$ ; $E_p=mgh$ | Tèrmica i química | $Q=m\,c_e\,\Delta T$ ; $Q=m\cdot PC$ |
| Elèctrica | $E=V I t$ ; $P=I^2R$ | Radiant i nuclear | $E=hf$ ; $E=\Delta m\,c^2$ |
| Primer principi | $\Delta U=Q-W$ | Rendiment | $\eta=\dfrac{E_\text{útil}}{E_\text{abs}}$ ; $\eta_\text{tot}=\eta_1\eta_2\eta_3$ |
| Carnot | $\eta_\text{C}=1-\dfrac{T_f}{T_c}$ (en K) | Hidràulica | $P=\rho g Q H \eta$ |
| Eòlica | $P=\frac{1}{2}\rho A v^3 C_p$ ; $C_p\le\frac{16}{27}$ | Bomba de calor | $COP=\dfrac{Q_c}{W}\approx 3\text{-}5$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Mapa de transformacions** (el dibuixaré a la pissarra):

![](img/mapa_G.png){width=15.5cm}

![](img/central_termica_G.png){width=13cm}

**Esquema 2. Central tèrmica (cicle de Rankine) i Sankey.** Combustible o reactor → **caldera** → vapor → **turbina** → **alternador** (50 Hz) → transformador → xarxa. El vapor de la turbina va al **condensador** (focus fred) i una **bomba** el retorna a la caldera. Sankey: de 100 unitats de combustible, unes 60 surten com a calor (condensador i fums) i unes 40 com a electricitat. El cicle combinat arriba al ~60 % i el PWR al ~33 %.

**Esquema 3. Exemple: excedent fotovoltaic de 10 MWh.**

| Opció | Cadena | Recuperat |
|------------|------------------|------------------------|
| A) Bombeig (H = 300 m) | 0,88 · 0,90 = **0,79** | **7,9 MWh** (cal pujar ~10.800 m³) |
| B) Hidrogen | 0,65 · 0,90 · 0,55 = **0,32** | **3,2 MWh** (~195 kg de H₂) |

::: {custom-style="Clau"}
**Conclusió de l'exemple:** el bombeig és més eficient, i l'hidrogen dura més i es pot transportar. **Criteri: cada tecnologia per al seu ús.**
:::

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Renovables en l'electricitat mundial | **33,8 %** (més que el carbó, 33,0 %, per primera vegada en 100 anys) | Ember, 2026 (dades del 2025) |
| Renovables a Espanya | **55,5 %** (rècord el 2024: 56,8 %) | REE, 2026 |
| Mix d'Espanya | eòlica 21,6 %, nuclear 19,0 %, FV 18,4 %, cicle combinat 16,8 %, hidràulica 12,4 % | REE, 2026 |
| Nuclear a Catalunya | **56,5 %** de la generació; renovables ~18 %; importacions 12,4 % de la demanda | REE, 2026; ICAEN, 2026 |
| Tancament nuclear a Catalunya | Ascó I 2030, Ascó II 2032, Vandellòs II 2035 | Protocol del 2019 / MITECO |
| Hidrogen de baixes emissions | **< 1 %** de ~100 Mt; electròlisi ~2 GW | IEA, 2025 |
| PNIEC 2030 | **81 %** d'electricitat renovable; 22,5 GW d'emmagatzematge; 12 GW d'electrolitzadors | MITECO, 2024 |
| Apagada del 28/04/2025 | Primera apagada per **cascada de sobretensions**; causes múltiples | ENTSO-E, 2025-2026 |
| ITER | Operació 2034; deuteri-triti 2039 | ITER, 2024 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «L'energia no es crea ni es destrueix, però es degrada. Per això la tecnologia no consisteix a *fer* energia, sinó a *transformar-la amb seny*. Si a l'aula aconseguim que l'alumnat ho entengui amb números, haurem format ciutadans capaços de llegir una factura o un debat energètic sense prejudicis.»
:::
