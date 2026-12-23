# Tema 43 · Esforços mecànics: composició, representació i càlcul en peces simples

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Agafo un regle de plàstic i el doblego de pla: cedeix amb un dit. El giro de cantell i no hi ha manera. És la mateixa peça i el mateix material. Avui explicaré per què, i com es calcula si una peça aguantarà abans de construir-la.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | El regle. Rígid contra deformable. Enllaç amb els temes 44-46 i 29-38 |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | **Esquema 1**: càrregues → reaccions → esforços → tensions → comprovar. Resistència, rigidesa, estabilitat. Galileu 1638, Hooke 1678, Euler 1744 |
| 2:00-4:00 | ![](img/icq_vector_G.png){height=0.35cm} **2. Forces** | $\sum F=0$, $\sum M=0$. Suports: mòbil 1, articulació 2, encastament 3. Isostàtic o hiperestàtic. Paral·lelogram i polígon, Varignon |
| 4:00-6:30 | ![](img/icq_barra_G.png){height=0.35cm} **3. Esforços** | Mètode de les seccions: N, V, M, T. Tracció, compressió, tallant, flexió, torsió i vinclament, amb un exemple de cada. Esforç ≠ tensió |
| 6:30-9:00 | ![](img/icq_molla_G.png){height=0.35cm} **4. Tensió** | $\sigma=N/A$, $\varepsilon=\Delta L/L$, $\sigma=E\varepsilon$. Assaig de tracció: $f_y$, $f_u$, dúctil o fràgil. $E$ acer 210 GPa, fusta 11. Estats límit (CTE 2006) |
| 9:00-12:00 | ![](img/icq_biga_G.png){height=0.35cm} **5. Diagrames** | **Esquema 2**. $V=dM/dx$. $PL/4$, $qL^2/8$, $PL$. $\sigma=M/W$, $W=bh^2/6$: el cantell mana. Doble T |
| 12:00-13:30 | ![](img/icq_gir_G.png){height=0.35cm} **6. Torsió i vinclament** | $\tau=T/W_t$, tub buit. Euler $\pi^2EI/L_p^2$, $\beta$ = 2; 1; 0,7; 0,5. Inestabilitat, no resistència |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | Prestatge C24 de 45 × 95, 2 m: $M=0{,}75$ kN·m. Cantell 11,1 MPa i 5,9 mm (compleix); pla 23,4 MPa i 26 mm (no) |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | TiD CE3 crit. 3.1-3.2; TiE I crit. 4.2; TiE II crit. 4.1. SA «Una passarel·la sobre la riera» (3r ESO, 6 s). DUA. Ulleres als assajos |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Resistència, rigidesa, estabilitat. La forma importa. Frase de tancament |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Equilibri | $\sum F_x=\sum F_y=0$ ; $\sum M=0$ | Hooke | $\sigma=E\varepsilon$ ; $\Delta L=\dfrac{NL}{EA}$ |
| Flexió | $\sigma=\dfrac{M}{W}$ ; $W=\dfrac{bh^2}{6}$ | Fletxa | $f=\dfrac{5qL^4}{384EI}$ |
| Torsió | $\tau=\dfrac{T}{W_t}$ ; $W_t=\dfrac{\pi d^3}{16}$ | Euler | $P_{cr}=\dfrac{\pi^2EI}{(\beta L)^2}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El camí del càlcul** (el dibuixaré a la pissarra): cinc caixes i les tres condicions a sota.

![](img/mapa_G.png){width=16cm}

**Esquema 2. Diagrames de tallants i moments en els tres casos bàsics.** Els faré en aquest ordre i remarcaré on és el moment màxim.

![](img/diagrames_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Acer brut 2025 | **1.803,8 Mt** (70 països, ~98 %); Xina 960,8 Mt | worldsteel, 2026 |
| Consum d'acer | **209 kg** per persona i any | worldsteel, 2026 |
| Acer | $E=210.000$ N/mm²; S275: $f_y=275$ MPa | CTE DB SE-A, 2006; EN 10025-2, 2019 |
| Fusta C24 | $f_{m,k}=24$ MPa; $E=11.000$ MPa | EN 338, 2016 |
| Fletxa | $L/300$ (aparença); $L/500$ (envans fràgils) | CTE DB SE, 2006 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Una peça no ha de ser forta: ha de ser prou forta, prou rígida i prou estable, amb el mínim material. Si un alumne surt de l'aula girant el regle de cantell i sabent explicar per què aguanta més, ja pensa com un enginyer.»
:::
