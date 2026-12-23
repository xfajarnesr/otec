# Tema 70 · Control programat: tipus, elements i característiques

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Un semàfor de vianants dona catorze segons de verd. No els ha decidit el semàfor: els va escriure algú en un programa. Aquest tema va d'això: de màquines que decideixen perquè algú ha decidit abans.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **qui, què, com, en quina llengua i quan** |
| 1:00-3:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. La idea** | Del cable al codi. Definició: es canvia el programa, no el circuit. Jacquard 1804, Modicon 1969, Arduino 2005 |
| 3:00-5:30 | ![](img/icq_plc_G.png){height=0.35cm} **2. Tipus** | Micro**processador** ≠ micro**controlador**. PLC, PC industrial, FPGA, CNC i robot. Seqüència, regulació, supervisió. Decisió urgent, a baix |
| 5:30-8:00 | ![](img/icq_engranatge_G.png){height=0.35cm} **3. Elements** | **Esquema 1**. Entrades, CPU, memòria, sortides, font. A/D de 10 bits: 4,9 mV. 4-20 mA: un 0 és cable trencat |
| 8:00-10:30 | ![](img/icq_gir_G.png){height=0.35cm} **4. Scan** | **Esquema 2**. Foto, no vídeo. Exemple: 4 ms, 21 ms, 16,8 mm. `delay(1000)`: set ampolles perdudes de cada vuit |
| 10:30-13:00 | ![](img/icq_codi_G.png){height=0.35cm} **5. Codi** | **Esquema 3**. LD, FBD, ST i SFC; la IL, eliminada el 2025. Parada amb contacte NC: cable trencat, motor parat |
| 13:00-15:00 | ![](img/icq_check_G.png){height=0.35cm} **6. Triar** | Flexible però cíclic. Therac-25: la parada d'emergència no és només codi (ISO 13850). Stuxnet i Reglament 2023/1230 |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | TiD CE5 (5.3), 4t CE4 (4.1, 4.2), TiE I CE5 (5.1, 5.2). SA «El pas que t'espera» (4t, 9 s): GRAFCET, `millis()`, maqueta, prova de fallada. Rúbrica i DUA |
| 19:00-20:00 | ![](img/icq_diana_G.png){height=0.35cm} **Conclusió** | Llegir, decidir, actuar i tornar-hi |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Graó del conversor | $q=\dfrac{V_{ref}}{2^n}$ | Resposta màxima | $t_{max}=t_{filtre}+2\,T_{scan}+t_{sortida}$ |
| Marxa i parada | $KM=(M+KM)\cdot P$ | Temps de verd | $t=\dfrac{7\;\text{m}}{0{,}5\;\text{m/s}}=14$ s |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Els elements.** Arduino i el PLC tenen els mateixos blocs: canvia la robustesa.

![](img/elements_G.png){width=15.2cm}

**Esquema 2. El cicle de scan.** Si un impuls dura menys que el filtre i una volta, potser no el veu ningú.

![](img/scan_G.png){width=15.2cm}

**Esquema 3. Marxa i parada, la mateixa lògica en quatre versions.**

![](img/llenguatges_G.png){width=15.2cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Robots industrials al món, 2025 | **5.079.078**; 603.307 de nous | IFR, *World Robotics 2026* |
| Llenguatges de PLC, 4a edició | **IEC 61131-3:2025**, sense llista d'instruccions | IEC, maig del 2025 |
| Reglament de màquines | **(UE) 2023/1230**, des del 20 de gener de 2027 | DOUE, 2023 |
| Therac-25 | **6 sobredosis**, 1985-1987 | Leveson i Turner, 1993 |
| Semàfor per a 0,5 m/s o per a 1,2 m/s | cotxes en verd el **49 %** o el **61 %** | Càlcul propi |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Els meus alumnes viuran envoltats de màquines que decideixen. No tots les programaran, però tots han de saber fer la pregunta: qui ha escrit aquests catorze segons, i pensant en qui?»
:::
