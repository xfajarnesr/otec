# Tema 64 · Circuits seqüencials: elements components i aplicacions

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «El timbre de casa calla quan treus el dit. El llum del menjador, no. El timbre només sap què passa ara; l'interruptor recorda què va passar abans. Avui parlaré dels circuits que recorden.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **tres peces i tres obres** |
| 1:00-2:30 | ![](img/icq_cicle_G.png){height=0.35cm} **1. Mapa** | Combinacional respon, seqüencial recorda. L'estat. Eccles i Jordan (1918), Colossus |
| 2:30-4:30 | ![](img/icq_balanci_G.png){height=0.35cm} **2. RS** | Dues portes creuades: *set*, *reset*, recorda, prohibit. És la marxa-parada. Treu els rebots |
| 4:30-7:00 | ![](img/icq_rellotge_G.png){height=0.35cm} **3. Rellotge** | **Esquema 1**. Nivell = finestra; flanc = foto. D copia, T inverteix, JK ho fa tot |
| 7:00-8:30 | ![](img/icq_galleda_G.png){height=0.35cm} **4. Registres** | Cadena de galledes. Sèrie i paral·lel: 74HC595, 8 LED amb 3 pins. Desplaçar = per dos |
| 8:30-11:30 | ![](img/icq_odometre_G.png){height=0.35cm} **5. Comptadors** | **Esquema 2**. Asíncron: dominó, números falsos. Síncron: tots alhora. Mòdul M. Anell n, Johnson 2n |
| 11:30-13:30 | ![](img/icq_armari_G.png){height=0.35cm} **6. Memòria** | SRAM 6T, DRAM que es refresca, flash. **Esquema 3**: màquina d'estats, semàfor. Moore i Mealy |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | Cronòmetre: quinze biestables fins a 1 Hz; desenes de mòdul 6; i si surt un 6? Torna sol |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | 4t: *circuits digitals senzills*, CE1, CE2, CE4, CE5. 2n batx.: crit. 4.5. SA «Cada volta compta» (8 s): **una volta en marca quatre**. Acta, DUA, 5 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Un cable que torna enrere |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| RS | $Q_{t+1}=S+\overline{R}\cdot Q_t$ | Divisor | $f_n=\dfrac{f_{CLK}}{2^n}$ |
| Mòdul M | $2^n\geq M$ | Síncron | $T_{min}=t_p+t_{portes}+t_{su}$ |

![](img/mapa_G.png){width=15.2cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Quatre biestables: què fa cadascun quan arriba el rellotge.**

![](img/biestables_G.png){width=15.6cm}

**Esquema 2. Comptador asíncron: en vertical, compta; en horitzontal, divideix per dos.**

![](img/comptador_G.png){width=15.6cm}

**Esquema 3. La recepta general: portes que decideixen i biestables que recorden.**

![](img/maquina_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Temps del 74HC74 a 4,5 V | **35 ns** de retard màxim, 20 ns d'establiment | Texas Instruments, SCLS094F (2021) |
| Rebots d'un polsador | **1,6 ms** de mitjana, 6,2 de màxim (16 de 18) | Ganssle (2008) |
| Refresc de la DRAM | **64 ms** la DDR4, **32 ms** la DDR5 | HiRA, arXiv (2022) |
| Vendes de memòria | **1,02 bilions** de $ el 2026, el 56,7 % dels xips | WSTS, previsió (desembre de 2026) |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Tot surt d'un cable que torna enrere. Amb ell, dues portes aprenen a recordar, i d'aquí surten un cronòmetre, un semàfor i un ordinador. Saber on ets depèn de recordar d'on vens. Als circuits, també.»
:::
