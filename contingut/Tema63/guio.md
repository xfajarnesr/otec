# Tema 63 · Construcció de portes lògiques amb diverses tecnologies

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Una porta pot ser de fusta, de ferro o de vidre, i continua sent una porta. Avui n'obriré quatre que fan exactament la mateixa feina, i veurem que el que les separa no és què fan, sinó què els costa fer-ho.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **quatre preguntes i quatre portes** |
| 1:00-2:30 | ![](img/icq_porta_G.png){height=0.35cm} **1. Mapa** | Família lògica. Z3 amb relès (1941), Apollo amb 5.000 NOR, 7400 (1966), CMOS (1963-1968) |
| 2:30-5:30 | ![](img/icq_diana_G.png){height=0.35cm} **2. Preguntes** | **Esquema 1**. S'entén? Marge de soroll. Empeny? Fan-out. Triga? Se suma. Gasta? Repòs i canvi |
| 5:30-7:30 | ![](img/icq_rele_G.png){height=0.35cm} **3. Primeres** | Resistència a dalt, camí a baix: sèrie NAND, paral·lel NOR. Díodes: no neguen. RTL i DTL |
| 7:30-9:30 | ![](img/icq_transistor_G.png){height=0.35cm} **4. TTL** | Multiemissor i tòtem: un empeny, l'altre estira. Schottky: no satura. 5 V estrictes |
| 9:30-12:00 | ![](img/icq_giratoria_G.png){height=0.35cm} **5. CMOS** | **Esquemes 2 i 3**. Porta giratòria. Per què NAND: els P són lents. Entrada a l'aire, estàtica |
| 12:00-13:30 | ![](img/icq_nodes_G.png){height=0.35cm} **6. Triar** | TTL a CMOS: *pull-up* o HCT. Col·lector obert (I²C), tres estats (bus). SSI a ULSI |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | Marcador: 7400 i 74HC00 no són intercanviables. Bateria: 10 dies o 10 anys |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | Tecnologia 4t: *Operadors tecnològics*, CE1, CE2, CE5. SA «Portes obertes» (8 s): portes gegants per a 6è i la **porta fantasma**. Rúbrica, DUA, 5 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | La lògica es queda, la tecnologia canvia |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Soroll | $NM_H=V_{OH}-V_{IH}$ | Fan-out | $N=\min\left(\dfrac{I_{OL}}{I_{IL}}\;,\;\dfrac{I_{OH}}{I_{IH}}\right)$ |
| Soroll | $NM_L=V_{IL}-V_{OL}$ | Potència | $P=V_{CC}I_{CC}+CV_{CC}^2f$ |

![](img/mapa_G.png){width=15.2cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El contracte: què promet la sortida i què demana l'entrada.**

![](img/nivells_G.png){width=15.6cm}

**Esquema 2. CMOS: dues xarxes, i el que és sèrie a baix és paral·lel a dalt.**

![](img/cmos_G.png){width=15.6cm}

**Esquema 3. Tres rectes planes i una que puja: on el CMOS deixa de ser estalviador.**

![](img/families_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Marge de soroll del 7400 | **0,4 V**, i retard màxim de 22 ns | Texas Instruments, SDLS025D (2017) |
| Capacitat interna del 74HC00 | **20 pF** per porta, de 2 a 6 V | Texas Instruments, SCLS181H (2021) |
| Densitat del node N2 de TSMC | **313 milions** de transistors/mm² | TechInsights, estimació (2025) |
| Vendes de circuits lògics | prop de **700.000 M$** el 2027, +49 % | WSTS, desembre de 2026 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Hem obert quatre portes i a dins hi havia sempre el mateix: interruptors que es posen d'acord. Si una nena de primària surt de l'institut sabent això, aquell dia les portes hauran estat obertes de debò.»
:::
