# Tema 54 · Fenòmens, magnituds i lleis dels circuits en CC i CA

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Aquest matí he carregat el mòbil en corrent continu, he escalfat la llet amb corrent altern i he obert la porta amb una targeta que funciona amb microamperes. Són tres circuits molt diferents, però tots obeeixen les mateixes dues lleis: la càrrega no es crea ni es destrueix, i l'energia es conserva.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Base de tot el bloc I: enllaç amb 53, 55, 56, 48-49 i 57-60 |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Circuit = camí tancat que porta energia. 3 magnituds + 2 lleis de conservació. Paràmetres concentrats: $\lambda$ = 6.000 km a 50 Hz |
| 2:30-5:00 | ![](img/icq_atom_G.png){height=0.35cm} **2. Fenòmens** | $q=ne$ (e exacta, 2019) i es conserva. Coulomb, camp, potencial. Ørsted 1820, Faraday-Lenz 1831-34. 6 efectes. **Electrons a 0,07 mm/s** |
| 5:00-7:00 | ![](img/icq_llamp_G.png){height=0.35cm} **3. Magnituds** | Q, I, V, fem, R, P, E i els instruments. Amperímetre en sèrie, voltímetre en paral·lel. $R=\rho L/S$; ρ: 31 ordres de magnitud. $V=\varepsilon-rI$ |
| 7:00-9:30 | ![](img/icq_xarxa_G.png){height=0.35cm} **4. Lleis** | Ohm = llei de **material** (el LED no la compleix). Joule. **Kirchhoff = conservació: Esquema 1**. Thévenin i màxima potència |
| 9:30-11:00 | ![](img/icq_bateria_G.png){height=0.35cm} **5. Elements** | Fonts ideals i reals. **R dissipa, L i C guarden (Esquema 3)**. Transitori: $\tau=RC$, 63 % i 5τ |
| 11:00-14:00 | ![](img/icq_ona_G.png){height=0.35cm} **6. Altern** | Per què sinusoide. **Esquema 2**: 325 V de pic, 230 eficaços, 20 ms. Fasor i $Z=R+jX$: Ohm i Kirchhoff complexos. Ressonància. P, Q, S i trifàsica (√3) |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | RLC a 230 V: Z = 42,8 Ω, I = 5,37 A, φ = 20,9°. **$U_L$ = 253 V > 230 V**: fasors |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | TiD CE3 (crit. 3.1); T&E I **CE4, crit. 4.3**; T&E II, CA. SA «Il·luminem la Font del Lleó» (2n ESO, 7 s): LED a 9 V → 390 Ω. Rúbrica, DUA, ≤ 12 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Kirchhoff no falla mai; Ohm és un material; en CA, fasors. Frase de tancament |

![](img/xifres_G.png){width=15.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Ohm i Joule | $V=RI\;\;;\;\;P=I^2R$ | Kirchhoff | $\sum i=0\;\;;\;\;\sum v=0$ |
| Resistència | $R=\rho\dfrac{L}{S}$, $R_T=R_{20}(1+\alpha\Delta T)$ | Reactàncies | $X_L=\omega L\;\;;\;\;X_C=\dfrac{1}{\omega C}$ |
| Eficaç | $U=\dfrac{U_m}{\sqrt2}$, $\omega=2\pi f$ | Impedància | $Z=\sqrt{R^2+(X_L-X_C)^2}$, $f_0=\dfrac{1}{2\pi\sqrt{LC}}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Kirchhoff: dues lleis de conservació.** Nus: el que entra surt (càrrega). Malla: la fem és igual a la suma de caigudes (energia).

![](img/kirchhoff_G.png){width=14.5cm}

**Esquema 2. La sinusoide i el seu fasor.** 230 V eficaços = 325 V de pic; $T$ = 20 ms. El fasor gira a ω; el desfasament φ és l'angle entre $U$ i $I$.

![](img/sinusoide_G.png){width=14.5cm}

**Esquema 3. R, L i C en continu i en altern** (el que el tribunal pregunta sempre):

![](img/rlc_G.png){width=14.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Càrrega elemental | **1,602176634·10⁻¹⁹ C** exacta; 1 A ≈ 6,24·10¹⁸ e/s | BIPM, SI 2019 |
| Xarxa | **230/400 V, 50 Hz**; ±10 % (±7 % a Espanya) | EN 50160; RD 1955/2000 |
| Cos humà (50 Hz) | Percepció **0,5 mA**; no deixar anar ≈ 10 mA; fibril·lació 30 mA·1 s | IEC TS 60479-1 (2016) |
| Diferencial | **30 mA** | REBT, RD 842/2002 |
| USB-C PD 3.1 | **240 W** = 48 V × 5 A | USB-IF, 2021 |
| Lleis | Coulomb 1785 · Ohm 1827 · Faraday 1831 · Joule 1841 · Kirchhoff 1845 | Història |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Molts alumnes de 2n d'ESO creuen que la bombeta "es menja" el corrent. Aquest tema és la resposta: el corrent no es gasta, es conserva; el que es transforma és l'energia. Si a l'aula ho descobreixen mesurant amb el multímetre i no copiant una fórmula, hauran entès la llei més important de l'electricitat.»
:::
