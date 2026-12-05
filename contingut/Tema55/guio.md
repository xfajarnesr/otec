# Tema 55 · Circuits en sèrie, paral·lel i mixtos: càlcul de magnituds

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Si a les garlandes de Nadal dels nostres avis es fonia una bombeta, s'apagava tota la garlanda. Les tires de LED d'avui no ho fan. La diferència no és la tecnologia del LED: és com estan connectats. Avui parlaré de sèrie, paral·lel i mixtos, i de com es calcula qualsevol circuit.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Base: tema 54 (Kirchhoff + Ohm). Surt a tots els pràctics |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Calcular = I, V i P de cada element. Nus, branca, malla. Sèrie: un nus lliure; paral·lel: dos nusos comuns |
| 2:00-5:00 | ![](img/icq_llamp_G.png){height=0.35cm} **2. Sèrie i paral·lel** | **Esquema 1.** Sèrie: I comuna, $R_{eq}=\sum R$ (> la major). Paral·lel: V comuna, $1/R_{eq}=\sum 1/R$ (< la menor). Divisors de V i de I. 2, 4 i 6 Ω: de 1,09 a 12 Ω |
| 5:00-6:30 | ![](img/icq_bateria_G.png){height=0.35cm} **3. Fonts, L i C** | Piles: sèrie suma V, paral·lel suma Ah (només iguals). **96s46p ≈ 350 V**. L com R; **C al revés** |
| 6:30-9:00 | ![](img/icq_xarxa_G.png){height=0.35cm} **4. Mixtos** | **Esquema 2**: reduir de dins a fora i desfer. Pont → **Y-Δ** (Kennelly 1899), $R_Y=R_\Delta/3$. Wheatstone: $R_1R_4=R_2R_3$ |
| 9:00-11:30 | ![](img/icq_engranatge_G.png){height=0.35cm} **5. Mètodes** | **Esquema 3**. Malles $[R][I]=[E]$ (Cramer), nusos $[G][V]=[I]$ (SPICE). Superposició (lineal, no P). Thévenin i Norton; $R_L=R_{Th}$: 50 % |
| 11:30-14:00 | ![](img/icq_ona_G.png){height=0.35cm} **6. Altern** | Sèrie suma **Z**, paral·lel suma **Y**: complexos, no mòduls (30 Ω ∥ 40 Ω → 9,58 A, no 13,4). Ressonància sèrie (Z mín.) i paral·lel (Z màx.) |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | 24 V, 4 + 12 ∥ (2+4) = 8 Ω → 3 A; 1 A i 2 A; 72 W = 72 W. Thévenin: 18 V, 5 Ω → 2 A ✓ |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | TiD CE3 (crit. 3.1); T&E I **CE4, crit. 4.3**; T&E II, CA. SA «La tira de LED que no s'apaga» (3r ESO, 7 s): 3 LED + 150 Ω a 12 V. Rúbrica, DUA, ≤ 12 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Kirchhoff + V-I de cada element. Validar amb el balanç de potències. Frase de tancament |

![](img/xifres_G.png){width=15.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Sèrie | $R=\sum R_i\;\;;\;\;\dfrac1C=\sum\dfrac1{C_i}$ | Paral·lel | $\dfrac1R=\sum\dfrac1{R_i}\;\;;\;\;C=\sum C_i$ |
| Divisors | $V_2=V\dfrac{R_2}{R_1+R_2}\;\;;\;\;I_1=I\dfrac{R_2}{R_1+R_2}$ | Δ → Y | $R_1=\dfrac{R_{12}R_{31}}{R_{12}+R_{23}+R_{31}}$ |
| Thévenin | $I_L=\dfrac{V_{Th}}{R_{Th}+R_L}$, $P_{màx}=\dfrac{V_{Th}^2}{4R_{Th}}$ | CA | $\mathbf Z=\sum\mathbf Z_i\;\;;\;\;\mathbf Y=\sum\mathbf Y_i$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Sèrie contra paral·lel** (amb les mateixes tres resistències i la mateixa font):

![](img/serie_paralel_G.png){width=14.5cm}

**Esquema 2. Reduir de dins a fora** i després desfer el camí per trobar cada corrent:

![](img/reduccio_G.png){width=14.5cm}

**Esquema 3. Quin mètode faig servir?** (el que el tribunal vol veure: criteri, no només fórmules)

![](img/metodes_G.png){width=14.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Paquet del Tesla Model 3 LR | **96s46p**: 4.416 cel·les, ≈ 350 V, ≈ 233 Ah | CleanTechnica (2018) |
| 800 V | Porsche Taycan: 610-835 V; la majoria de VE, 400 V | Porsche (2019) |
| Valors normalitzats | **E12** (±10 %), E24 (±5 %) … E192 | IEC 60063:2015 |
| Aïllament | ≥ **0,5 MΩ** (circuits fins a 500 V) | REBT, ITC-BT-19 |
| Història | Wheatstone 1843 · Kirchhoff 1845 · Thévenin 1883 · Kennelly 1899 · Norton 1926 | Història |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Les fórmules de la sèrie i del paral·lel s'aprenen en deu minuts. El que costa és entendre per què dues bombetes en sèrie fan menys llum que una. Quan un alumne ho prediu, ho mesura i ho explica, ja no calcula circuits: els entén. I això és el que necessitarà per dissenyar la tira de LED, la bateria d'un cotxe o la instal·lació de casa seva.»
:::
