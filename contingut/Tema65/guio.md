# Tema 65 · Sistemes de control: elements, variables, funció de transferència i diagrama funcional

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Tots hem fet de sistema de control avui al matí, a la dutxa. Volíem 38 graus, hem tocat l'aigua, hem girat l'aixeta i hem esperat. I qui no ha sabut esperar s'ha cremat i s'ha gelat. Aquest tema explica per què.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **peces, G(s), blocs i «s'està quiet?»** |
| 1:00-2:30 | ![](img/icq_dutxa_G.png){height=0.35cm} **1. Mapa** | Mirar què ha passat i tornar-hi. Watt 1788, Maxwell 1868 |
| 2:30-4:00 | ![](img/icq_llacos_G.png){height=0.35cm} **2. Llaços** | Obert: se'n refia. Tancat: mira. Rentadora: respecte de quina variable? |
| 4:00-6:00 | ![](img/icq_sumador_G.png){height=0.35cm} **3. Peces** | **Esquema 1**. Cinc elements. *r, e, u, m, y, b, d*. Controlada i manipulada |
| 6:00-8:30 | ![](img/icq_corba_G.png){height=0.35cm} **4. G(s)** | Laplace: derivar és multiplicar per *s*. Primer ordre: *K* i τ. Pols i zeros |
| 8:30-10:30 | ![](img/icq_bloc_G.png){height=0.35cm} **5. Blocs** | **Esquema 2**. Deduir G/(1+GH). Si GH és gran, 1/H: només mana el sensor |
| 10:30-12:30 | ![](img/icq_oscil_G.png){height=0.35cm} **6. Estable?** | **Esquema 3**. Pols a l'esquerra. Routh: els de dins guanyen els de fora. Retard |
| 12:30-14:00 | ![](img/icq_plc_G.png){height=0.35cm} **7. PID** | Tot o res i histèresi. P present, I passat, D futur |
| 14:00-15:00 | ![](img/icq_cotxe_G.png){height=0.35cm} **Cas** | Cotxe, pujada del 4 %: perd 42, 2,6 o 0 km/h |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | 4t: CE4, CE5. T&E II: CE5, crit. 5.1, *àlgebra de blocs, estabilitat*. SA «La pilota que flota» (6 s): **«quan ho veig ja ha passat!»**. Rúbrica, DUA, 12 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Saber corregir i saber esperar |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Primer ordre | $G=\dfrac{K}{\tau s+1}$ | Llaç | $\dfrac{Y}{R}=\dfrac{G}{1+G\,H}$ |
| Routh (3r grau) | $a_2\,a_1>a_3\,a_0$ | PID | $K_p\left(1+\dfrac{1}{T_i\,s}+T_d\,s\right)$ |

![](img/mapa_G.png){width=15.6cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El diagrama funcional: cinc peces i set variables.**

![](img/elements_G.png){width=15.6cm}

**Esquema 2. Les tres regles dels blocs.**

![](img/blocs_G.png){width=15.6cm}

**Esquema 3. La mateixa dutxa, amb tres paciències. L'aigua triga 2 s a arribar.**

![](img/dutxa3_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Controladors PID | **97 %** de més d'11.000 llaços | Desborough i Miller (2000) |
| Estat dels llaços | **50 %** bé, 25 % poc eficaç, 25 % malament | Åström i Hägglund (2020) |
| Apagada del 28/04/2025 | oscil·lacions de **0,63 i 0,21 Hz**; causes múltiples | ENTSO-E (2026) |
| Un grau més al termòstat | prop d'un **7 %** més de consum | IDAE |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Una màquina que mira el que ha fet és millor que una que se'n refia. Però a la dutxa, a l'autopista i a l'aula, tan important com saber corregir és saber esperar.»
:::
