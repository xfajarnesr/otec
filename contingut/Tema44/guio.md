# Tema 44 · Estructures resistents als esforços

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Faig un quadrat amb quatre palets i quatre xinxetes i l'empenyo: es torça en un rombe. Hi poso una diagonal i ja no es mou. Aquest gest explica per què les grues, les torres elèctriques i la Torre Eiffel són plenes de triangles. Avui parlaré de com es dissenyen i es calculen les estructures perquè aguantin amb el mínim material.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | El quadrat i la diagonal. Enllaç amb els temes 43, 45 i 29-38 |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | **Esquema 1**: estructura real → model → classificar → esforços → dimensionar. Resistent, rígida, estable. Whipple 1847, Ritter 1862, Cremona 1872 |
| 2:00-3:30 | ![](img/icq_torre_G.png){height=0.35cm} **2. Tipus** | Massives i arcs (compressió), penjades (tracció), entramats (flexió), de barres (axial), laminars. Gelosia, entramat i màquina |
| 3:30-6:00 | ![](img/icq_gelosia_G.png){height=0.35cm} **3. Triangle** | Hipòtesis: nusos articulats, càrregues als nusos → només $N$. Quadrat = mecanisme. $b=2n-3$; espai $b=3n-6$. Pratt i Howe. Barres de força nul·la |
| 6:00-8:00 | ![](img/icq_biga_G.png){height=0.35cm} **4. GH** | $GH=b+r-2n$; biga $GH=r-3-a$. Hipo, iso, hiper. Condició necessària, no suficient. Gerber. Avantatges de cada una |
| 8:00-11:00 | ![](img/icq_vector_G.png){height=0.35cm} **5. Mètodes** | Reaccions primer. Nusos: 2 equacions per nus, tot a tracció i el signe mana. Ritter: tall per 3 barres i moments. Cremona: polígon tancat |
| 11:00-13:00 | ![](img/icq_portic_G.png){height=0.35cm} **6. Bigues i pòrtics** | 12-3-2 i 48-5-1. Nus rígid: el moment passa al pilar, $K=4EI/L$. Resisteix el vent sense diagonals |
| 13:00-15:00 | ![](img/icq_diana_G.png){height=0.35cm} **7. Exemple** | **Esquema 2**. Encavallada 6 × 2 m: $R=7$ kN; cabiró $-12{,}6$; tirant $+10{,}5$; pendoló $+4$. Ø8 contra tub 50 × 3: × 9 de massa |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | TiD CE3 crit. 3.1; TiE I CE4 crit. 4.2; TiE II CE4 crit. 4.1. SA «La grua del taller» (2n ESO, 6 s). DUA. Ulleres i càrregues baixes |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Triangle, GH, mètodes. La tracció és barata. Frase de tancament |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Gelosia | $b=2n-3$ ; $GH=b+r-2n$ | Nus | $\sum F_x=0$ ; $\sum F_y=0$ |
| Ritter | $\sum M_P=0$ (P: tall de 2 barres) | Encavallada | $H=\dfrac{P}{2\tan\alpha}$ |
| Biga | $\dfrac{qL^2}{8}$ ; $\dfrac{qL^2}{12}$ ; $\dfrac{qL^2}{2}$ | Barra | $A=\dfrac{N\gamma_{M0}}{f_y}$ ; $P_{cr}=\dfrac{\pi^2EI}{L^2}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El camí del càlcul** (el dibuixaré a la pissarra): cinc caixes i les tres condicions a sota.

![](img/mapa_G.png){width=16cm}

**Esquema 2. L'encavallada resolta.** Primer el triangle i les càrregues; després les reaccions; i, al final, les barres en vermell (compressió) i en blau (tracció).

![](img/exemple_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Torre Eiffel | **18.038** peces, **2,5 milions** de reblons, **7.300 t** de ferro | Web oficial de la tour Eiffel (2026) |
| Pont de Çanakkale 1915 | **2.023 m** de llum central, rècord mundial | KGM; Guinness World Records (2022) |
| Sobrecàrrega d'ús | Habitatge **2 kN/m²**; aula **3 kN/m²** | CTE DB SE-AE, taula 3.1 (2006, mod. 2009) |
| Acer S275 | $f_y=275$ MPa; $E=210.000$ N/mm²; $\gamma_{M0}=1{,}05$ | EN 10025-2 (2019); CTE DB SE-A (2006) |
| Història | Whipple **1847**; Ritter **1862**; Maxwell **1864**; Cremona **1872** | Timoshenko, *History of Strength of Materials* (1953) |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Una bona estructura no és la que té més material, sinó la que fa arribar les càrregues al terra pel camí més curt, amb cada barra estirant o empenyent. Si un alumne surt de l'aula buscant triangles a les grues del poble i sap dir quina barra estira, ja pensa com un enginyer.»
:::
