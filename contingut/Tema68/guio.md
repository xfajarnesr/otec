# Tema 68 · Amplificació i adaptació de senyals en els circuits de control

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Algú us diu un número a cau d'orella, enmig d'una festa. L'heu d'entendre, l'heu de cridar a un amic que és a l'altra punta, i ell l'ha d'apuntar bé. Això és el que li passa al senyal de qualsevol sensor.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **sis verbs**, d'anada i de tornada |
| 1:00-2:30 | ![](img/icq_veu_G.png){height=0.35cm} **1. Mapa** | Petit, feble, brut, d'una altra mena, i el receptor vol números. De 3-15 psi a 4-20 mA |
| 2:30-4:00 | ![](img/icq_orella_G.png){height=0.35cm} **2. Escolta** | Divisor amagat: Ri 100 vegades Rs. Elèctrode de pH. Seguidor. No sempre s'igualen |
| 4:00-6:30 | ![](img/icq_triangle_G.png){height=0.35cm} **3. Amplia** | **Esquema 1**. Guany = camp / camp. Zero i abast: y = mx + n. Mode comú. L'error d'abans creix |
| 6:30-8:30 | ![](img/icq_filtre_G.png){height=0.35cm} **4. Neteja** | **Esquema 2**. Trenar, apantallar, una massa. RC: 50 Hz al 3 %. Filtrar és esperar |
| 8:30-10:00 | ![](img/icq_cable_G.png){height=0.35cm} **5. Envia** | El corrent és igual a tot el cable. 250 Ω: d'1 a 5 V. Zero viu: 0 mA és avaria |
| 10:00-12:30 | ![](img/icq_graons_G.png){height=0.35cm} **6. Anota** | **Esquema 3**. Bits i graó. Nyquist i aliàsing. Flaix, SAR, doble rampa, sigma-delta. R-2R |
| 12:30-13:48 | ![](img/icq_aixeta_G.png){height=0.35cm} **7. Respon** | De 20 mA a amperes. Lineal: 6 W perduts. Commutat: 0,2 W |
| 13:48-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **Cas** | Bàscula del rusc: 3,5 mV, × 400, 9,6 mA, 491. Offset: 1,5 kg abans, 4 g després |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | 4t: *analògica bàsica*, CE1, CE2, CE4, CE5. Batx.: CE4 i CE5. SA «El menjador que parla baix» (8 s): **un crit que sembla silenci**. DUA, no es grava |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Perdre com menys millor, i es decideix al primer pas |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Càrrega | $V=V_s\cdot\dfrac{R_i}{R_s+R_i}$ | Instrumentació | $V_o=\left(1+\dfrac{2R}{R_G}\right)(V_2-V_1)$ |
| Filtre RC | $f_c=\dfrac{1}{2\pi RC}$ | A/D | $N=\dfrac{V}{V_{ref}}\cdot 2^n$ |

![](img/mapa_G.png){width=15.2cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. L'amplificador d'instrumentació: només la diferència.**

![](img/instrumentacio_G.png){width=15.5cm}

**Esquema 2. El filtre passabaix: net, però tard.**

![](img/filtre_G.png){width=15.5cm}

**Esquema 3. Del volt al número: mostreja, arrodoneix i codifica.**

![](img/adc_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| AD620, guany 100 | Rebuig mínim de **110 dB** | Analog Devices (rev. H) |
| Avaria en 4-20 mA | **≤ 3,6** o **≥ 21 mA** | NAMUR NE 43 |
| ADS1220 | 24 bits, fins a **20** d'efectius; guany fins a 128 | Texas Instruments (2026) |
| Arduino UNO R4 | A/D de **14 bits**, D/A de 12 i operacional | Arduino, full de dades |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Cap amplificador no fa més cert un senyal: només el fa més gran. La feina de debò és que, quan el número arriba a la pantalla, encara digui el mateix que el sensor va dir a cau d'orella.»
:::
