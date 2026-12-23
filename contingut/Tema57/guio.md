# Tema 57 · Circuits electrònics: elements components i el seu funcionament. Procediments de connexió

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Un llum de passadís que s'encén sol quan es fa fosc costa quatre peces. Una frena, una guarda, una tria i una mana. Amb aquests quatre oficis es fa un llum de nit i es fa un ordinador. Avui els presentaré, i explicaré com s'uneixen.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **frena, guarda, tria, mana i uneix** |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. L'equip** | Electricitat = energia; electrònica = també informació. **Esquema 1**: el llum de guàrdia. Passius i actius. 1904, 1947, 1958 |
| 2:30-5:30 | ![](img/icq_resistencia_G.png){height=0.35cm} **2. Passius** | R: valor, tolerància, potència; colors, sèrie E12; LDR i NTC. C: 104 = 100 nF, polaritat, τ = RC. L: relé i transformador |
| 5:30-8:00 | ![](img/icq_diode_G.png){height=0.35cm} **3. Díode** | Dopatge, unió PN, 0,7 V. Recta de càrrega. LED, Zener, Schottky, fotodíode |
| 8:00-10:30 | ![](img/icq_transistor_G.png){height=0.35cm} **4. Transistor i xips** | **Esquema 2**: BJT i MOSFET; tall, activa, saturació. Tiristor i triac. Integrat: Kilby i Noyce |
| 10:30-13:30 | ![](img/icq_soldador_G.png){height=0.35cm} **5. Connexió** | Protoboard, soldadura (**Esquema 3**), circuit imprès, SMD. Diagnosi en quatre passos |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **6. Exemple** | BC547: encès també de dia. 2N7000: funciona. **La peça es tria amb el full de dades** |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | Tecnologia 4t: *Operadors tecnològics*, CE1, CE2, CE6 (6.3). SA «Llum de guàrdia» (8 s): escoltar, reconèixer, provar, soldar, entregar. Rúbrica, DUA, seguretat |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Entendre, triar, unir i reparar |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Resistència del LED | $R=\dfrac{V-V_\text{LED}}{I}$ ; $P=I^2R$ | Bipolar | $I_C=\beta\,I_B$ ; $I_E=I_C+I_B$ |
| Divisor amb LDR | $V_G=V\,\dfrac{R_\text{LDR}}{R_1+R_\text{LDR}}$ | Temps | $\tau=RC$ ; $t=RC\,\ln\dfrac{V}{V_\text{th}}$ |

![](img/album_G.png){width=13.2cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El llum de guàrdia: un circuit, cinc oficis.** De nit la LDR val molt i el transistor condueix.

![](img/equip_G.png){width=15.6cm}

**Esquema 2. Qui mana i com.** El bipolar, amb corrent. El MOSFET, amb tensió.

![](img/mana_G.png){width=15.6cm}

**Esquema 3. Soldar.** S'escalfa la junta, no l'estany.

![](img/soldar_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Mercat mundial de semiconductors | **1,8 bilions de dòlars** el 2026 (+127 %) | WSTS, des. 2026 |
| Components discrets | 33.200 milions: el **2,2 %** | WSTS, primavera 2026 |
| Transistors en un xip | 2.300 (1971) → **208.000 milions** (2024) | Intel; NVIDIA |
| Límit de plom a l'aire en el treball | **0,03 mg/m³** | RD 846/2026 |
| Soldadura al públic | prohibida amb ≥ 0,3 % de plom | REACH, annex XVII |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un component sol no fa res. Ni la millor resistència, ni el millor transistor. L'electrònica comença quan algú els uneix bé. I aquesta és una habilitat que es pot ensenyar en una aula-taller, amb un soldador, un tester i un problema que valgui la pena.»
:::
