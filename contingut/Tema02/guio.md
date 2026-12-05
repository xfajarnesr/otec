# Tema 2 · Transport i distribució de l'energia

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «L'electricitat que encén aquesta llum ha viatjat centenars de quilòmetres en una fracció de segon, ha pujat fins a 400.000 volts i ha tornat a baixar a 230. Aquest tema explica aquest viatge: per què el fem així, què hi perdem pel camí i per què, avui, la xarxa és el coll d'ampolla de la transició energètica.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Base: tema 1 (producció); enllaç amb 3, 49, 53 i 56 |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | L'energia no es consumeix on es produeix. Quatre vectors: electricitat, combustibles, calor, H₂. Xarxes = coll d'ampolla (> 100 GW rebutjats) |
| 2:30-5:00 | ![](img/icq_llamp_G.png){height=0.35cm} **2. Física** | $P_p=3I^2R$. **V × 10 → pèrdues ÷ 100**. Transformador (η ≈ 99 %, només CA: Tesla contra Edison). Límit: corona, aïllament → feixos dúplex. **Esquema 2** |
| 5:00-8:00 | ![](img/icq_transformador_G.png){height=0.35cm} **3. Esglaons** | **Esquema 1**: 6-25 kV → 400/220 kV (REE, 46.155 km) → 132-45 → 25-11 kV → CT → 400/230 V. Radial, anell (obert), mallada (N-1). Activitats regulades |
| 8:00-10:00 | ![](img/icq_escut_G.png){height=0.35cm} **4. Elements** | Torre: Al-acer, aïlladors, cable de guarda amb fibra. Fletxa i distàncies (ITC-LAT). Subterrània 5-10× més cara. Proteccions: magnetotèrmic, diferencial 30 mA, relé de distància, autovàlvula |
| 10:00-12:30 | ![](img/icq_diana_G.png){height=0.35cm} **5. Reptes** | 50 Hz i inèrcia. **28A**: cascada de sobretensions en 90 s (cada central que salta fa pujar la tensió); causa de fons, el control de tensió → STATCOM. «Illa elèctrica»: 2,8 → 5 GW (Golf de Biscaia, 2028). **Esquema 3**: HVDC. Xarxa bidireccional, comptadors, saturació |
| 12:30-14:00 | ![](img/icq_flama_G.png){height=0.35cm} **6. Combustibles** | Oleoductes (Exolum), gas a 72-80 bar i ERM, GNL −162 °C (Barcelona, 1969). Calor: pocs km. H₂: BarMar 2032. ADR |
| 14:00-15:00 | ![](img/icq_rellotge_G.png){height=0.35cm} **7. Xifres** | Exemple: 100 MW a 100 km, 132 kV contra 400 kV: **4,5 % contra 0,5 %** (÷ 9) |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | TiD CE3 (crit. 3.1), CE7; T&E I **CE6, crit. 6.1** («generació i distribució»). SA «Per què les torres són tan altes?» (3r ESO, 7 s): maqueta 6 V / 24 V → poble de paper → defensa. Rúbrica, DUA, ≤ 24 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Alta tensió + CA; HVDC on cal. Xarxa en dos sentits. Frase de tancament |

![](img/xifres_G.png){width=16cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Potència trifàsica | $P=\sqrt3\,V I\cos\varphi$ | Pèrdues | $P_p=3I^2R=\dfrac{P^2R}{V^2\cos^2\varphi}$ |
| Resistència | $R=\rho\dfrac{L}{S}$ | Transformador | $\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$ |
| Caiguda de tensió | $\Delta V\approx\sqrt3 I(R\cos\varphi+X\sin\varphi)$ | Fase i línia | $V_L=\sqrt3\,V_F$ (400 = √3 · 230) |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Els esglaons de tensió** (la «muntanya»: pujar per transportar, baixar per consumir):

![](img/escala_G.png){width=15cm}

**Esquema 2. Per què alta tensió.** $P$ fixa; si $V$ es multiplica per 10, $I$ es divideix per 10 i $I^2R$ per 100. Exemple: a 132 kV, 460 A i 4,45 MW perduts; a 400 kV, 152 A i 0,48 MW. Estalvi ≈ 35.000 MWh/any ≈ 10.000 llars.

![](img/i2r_G.png){width=13cm}

**Esquema 3. CA contra HVDC.** El continu té convertidors cars als extrems, però perd menys per km i no té reactiva: compensa a partir de ~700 km en aeri i ~50-80 km en cable submarí.

![](img/ca_cc_G.png){width=13cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Xarxa de transport | **46.155 km** (22.316 a 400 kV; 20.488 a 220 kV) | REE, 2026 |
| Interconnexió França | **2,8 GW → 5 GW** (Golf de Biscaia, HVDC, 2028) | REE, 2026 |
| Planificació 2030 | **> 17.000 M€** (en tramitació) | MITECO, 2026 |
| Saturació | **> 100 GW** de demanda rebutjada (2020-2024) | PwC, 2025 |
| Pèrdues | Transport 1-2 %; distribució 3-4 % tècniques | REE (ordre de magnitud) |
| Apagada 28A | **12:33:29**; ≈ 90 s; 25.638 MW a Espanya (100 %); 16 h per recuperar-se | ENTSO-E, 2026 |
| BarMar (H₂) | 455 km, 2 Mt/any, servei el 2032 | H2Med, 2026 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Durant un segle, la xarxa va ser un camí d'anada: de les centrals a les cases. Ara ha de ser un camí d'anada i tornada, amb milers de petits productors. Si a l'aula l'alumnat entén per què una torre fa 50 metres, també entendrà per què la transició energètica no es fa només amb plaques, sinó amb cables.»
:::
