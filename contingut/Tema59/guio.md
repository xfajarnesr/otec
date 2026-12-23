# Tema 59 · Circuits de commutació amb relès

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Un botó de plàstic, una persiana de cent quilos i, entremig, un "clac". No hi ha cap fil que uneixi el dit amb el motor. En vint minuts obriré la caixa que fa aquest soroll: un interruptor que en prem un altre.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **separa, recorda, exclou, espera, protegeix** |
| 1:00-2:30 | ![](img/icq_persiana_G.png){height=0.35cm} **1. La persiana** | Força i comandament. Henry (1835), Shannon (1937), l'arna del Mark II (1947) |
| 2:30-5:00 | ![](img/icq_rele_G.png){height=0.35cm} **2. Separa i protegeix** | Bobina, NA i NC. L'arc: AC-1 i AC-3. Fusible, curtcircuit; tèrmic, sobrecàrrega: obre 95-96 i **talla el contactor** |
| 5:00-8:00 | ![](img/icq_ram_G.png){height=0.35cm} **3. Recorda** | **Esquema 1**. Retenció en paral·lel. La parada domina i és NC: si es talla el cable, s'atura. No arrenca sol |
| 8:00-11:00 | ![](img/icq_cadenat_G.png){height=0.35cm} **4. Exclou** | **Esquema 2**. Dues fases creuades. Enclavament elèctric i mecànic: evita el curtcircuit |
| 11:00-13:30 | ![](img/icq_rellotge_G.png){height=0.35cm} **5. Espera** | **Esquema 3**. Estrella-triangle: un terç de corrent i de parell. Cas de 4 kW: 55,6 A no compleix; 18,5 A sí. Canvi massa d'hora: 5,4 $I_N$ |
| 13:30-15:00 | ![](img/icq_fabrica_G.png){height=0.35cm} **6. Avui** | El PLC li pren la lògica; ell es queda la frontera. Cotxe elèctric, SF₆, màquines 2027 |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | Tecnologia 4t: CE1, CE2, CE4, CE5, CE6. SA «Pujar a l'escenari» (9 s): la retenció que s'ha de treure. Prova d'avaria, DUA, 6 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Un, dos, tres contactors |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Retenció | $KM=(S_2+KM)\cdot\overline{S_1}$ | Estrella | $I_Y=\dfrac{I_\Delta}{3}$ ; $T_Y=\dfrac{T_\Delta}{3}$ |
| Nominal | $I_N=\dfrac{P}{\sqrt{3}\,U\,\eta\cos\varphi}$ | Contactors | KM1 i KM2: $\dfrac{I_N}{\sqrt{3}}$ ; KM3: $\dfrac{I_N}{3}$ |

![](img/mapa_G.png){width=15.5cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Marxa i parada: el contacte que recorda.** Un camí de dalt a baix i un pont en paral·lel.

![](img/marxa_G.png){width=15.6cm}

**Esquema 2. Inversió: si jo hi soc, tu no.** Dues fases que es creuen i dos contactes NC creuats.

![](img/inversio_G.png){width=15.6cm}

**Esquema 3. Estrella i després triangle: KM1 sempre, KM3 primer, KM2 després.**

![](img/estrella.png){width=13.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Arrencada, de 1,5 a 5 kW | com a màxim **3** vegades $I_N$ | ITC-BT-47 (REBT, 2002) |
| Contactor de 9 A en AC-3 | **25 A** en AC-1 · 12-22 ms | Schneider, LC1D09 |
| Reglament de màquines | des del **20 de gener de 2027** | Reglament (UE) 2023/1230 |
| Cel·les noves fins a 24 kV | **sense SF₆** des de l'1/1/2026 | Reglament (UE) 2024/573 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un relè que es prem a si mateix recorda. I un equip que decideix treure aquest cable, perquè hi ha una persona a sobre, ha après alguna cosa més que electricitat. El "clac" és el mateix; el que canvia és saber per a qui sona.»
:::
