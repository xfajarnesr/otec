# Tema 67 · Elements comparadors en els circuits de control

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Una balança de plats no sap quant pesa res. Només sap quin costat pesa més. I amb això n'hi ha prou per governar una màquina de vapor, un avió o la calefacció de casa.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **la família Balança**, sis generacions, cada cop més lleugeres |
| 1:00-2:30 | ![](img/icq_balanci_G.png){height=0.35cm} **Mapa** | e = r − b. Dues preguntes: quant falta? s'ha passat? Zero, signe i no molestar |
| 2:30-4:00 | ![](img/icq_palanca_G.png){height=0.35cm} **1. Palanca** | Watt 1788. Molla del regulador de gas. Tovera i paleta: 0,2-1 bar, sense espurnes |
| 4:00-6:30 | ![](img/icq_resistencia_G.png){height=0.35cm} **2. Cursor** | **Esquema 1**. 33 mV per grau. Resolució i desgast. Càrrega: el zero no es mou |
| 6:30-8:00 | ![](img/icq_transformador_G.png){height=0.35cm} **3. Nucli** | Transformador en E i LVDT: simetria. El costat, a la fase. Capacitiu, llum, Silverstat |
| 8:00-10:00 | ![](img/icq_gir_G.png){height=0.35cm} **4. Sincro** | **Esquema 2**. Tres fils, una sola fase. Repetidor copia, convertidor compara. Zero fals. Resolver |
| 10:00-12:30 | ![](img/icq_triangle_G.png){height=0.35cm} **5. Xip** | Restador: quant. Comparador: qui. LM393, col·lector obert. **Esquema 3**. Finestra |
| 12:30-13:48 | ![](img/icq_binari_G.png){height=0.35cm} **6. Codi** | XNOR. Trampes: 359 i 1; 3 − 5 = 65.534; mai ==. El xip mira sempre |
| 13:48-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **Cas** | Terrari: 2,44 i 2,56 V, R3 = 220 kΩ. Cable trencat: 0 V, i la làmpada no para. Finestra |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | 4t: *automatització*, CE1, CE2, CE4, CE5. Batx.: CE4 i CE5. SA «El gira-sol» (8 s): **el panell que tremola**. DUA, no mirar el sol |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Zero bo, signe, i saber quines diferències no importen |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Pont de cursors | $V_e=\dfrac{V_T}{\theta_T}(\theta_r-\theta_c)$ | Cursor carregat | $\dfrac{V}{V_T}=\dfrac{\alpha}{1+\alpha(1-\alpha)R_p/R_L}$ |
| Sincro | $V_e=V_{max}\sin(\theta_r-\theta_c)$ | Restador | $V_e=\dfrac{R_2}{R_1}(V_r-V_b)$ |

![](img/mapa_G.png){width=14.6cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El pont de potenciòmetres: l'error, en volts.**

![](img/pots_G.png){width=15.5cm}

**Esquema 2. El sincro: tres fils que porten un angle.**

![](img/sincro_G.png){width=15.5cm}

**Esquema 3. La histèresi: dos llindars i una mica de memòria.**

![](img/histeresi_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| LM393B | Offset típic de **0,37 mV**; resposta d'1 µs | Texas Instruments (2025) |
| TLV3801 | Respon en **225 ps** | Texas Instruments (2023) |
| AD2S1210, per a resolvers | **±2,5 minuts d'arc** més un graó; fins a 16 bits | Analog Devices, full de dades |
| ESP32-P4 | El comparador mira a ritme de rellotge | Espressif (2026) |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «La balança ha passat de ser de ferro a ser una línia de codi, i encara fa la mateixa pregunta: el que tens s'assembla prou al que volies? Educar també és ensenyar a posar bé aquest "prou".»
:::
