# Tema 42 · Mesura de magnituds: instruments i procediments. L'error en la mesura

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Dono aquest cargol i un peu de rei a deu persones i em tornen quatre diàmetres diferents. Ningú no s'ha equivocat. Avui explicaré com es mesura bé i, sobretot, com es diu amb honestedat quant dubtem del resultat.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | El cargol. Mesurar, verificar i calibrar no és el mateix |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Número + unitat + dubte. Méchain a Barcelona: precís, però no exacte |
| 2:00-4:00 | ![](img/icq_atom_G.png){height=0.35cm} **2. SI i traçabilitat** | 7 unitats, 7 constants (2019). Segon: proposta per al 2030. Cadena BIPM → CEM → ENAC → taller. Mars Orbiter: ×4,45 |
| 4:00-7:00 | ![](img/icq_calibre_G.png){height=0.35cm} **3. Longitud** | **Esquema 1**. Nònius $r=D/n$; micròmetre $r=p/n$. Abbe. Blocs patró, comparador, passa-no-passa. Regla del 10 |
| 7:00-9:30 | ![](img/icq_mesura_G.png){height=0.35cm} **4. Elèctriques** | **Esquema 2**. V en paral·lel, A en sèrie. Wheatstone: mètode de zero. Efecte de càrrega: 5 V → 4,76 V |
| 9:30-10:30 | ![](img/icq_termometre_G.png){height=0.35cm} **5. Sensors** | Sensor → adaptar → ADC → corregir. Arduino: 4,9 mV per graó. So: +5,5 % de 0 a 30 °C |
| 10:30-12:30 | ![](img/icq_diana_G.png){height=0.35cm} **6. Error** | **Esquema 3**. Absolut i relatiu. Sistemàtic es corregeix; aleatori es redueix repetint. OPERA: 60 ns |
| 12:30-15:00 | ![](img/icq_gauss_G.png){height=0.35cm} **7. Incertesa i exemple** | $s/\sqrt{n}$, tipus A i B, $k=2$. Cilindre: (8,47 ± 0,02) g/cm³ → llautó. Amb regle, ±0,4: no ho sabem |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | TiD CE3, crit. 3.1 i 3.2; TiE I crit. 2.1, 4.1 i 4.3 (metrologia). SA «Encaixarà?» (3r ESO, 6 s): tolerància de la impressora 3D. DUA. Seguretat |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Unitat, instrument adequat i honestedat. Frase de tancament |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Errors | $e=x-x_{ref}$ ; $e_r=\dfrac{|e|}{|x_{ref}|}$ | Mitjana | $u_A=\dfrac{s}{\sqrt{n}}$ |
| Resolució | $r=\dfrac{D}{n}$ ; $r=\dfrac{p}{n}$ | Tipus B | $u_B=\dfrac{a}{\sqrt{3}}$ |
| Wheatstone | $R_x=\dfrac{R_3\,R_2}{R_1}$ | Resultat | $U=k\sqrt{u_A^2+u_B^2}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Llegir un nònius i un micròmetre** (els dibuixaré a la pissarra): sencers primer, i després la ratlla que coincideix.

![](img/lectures_G.png){width=16cm}

**Esquema 2. Voltímetre en paral·lel, amperímetre en sèrie i el pont de Wheatstone.**

![](img/electriques_G.png){width=15.5cm}

**Esquema 3. La diana: precisió no és exactitud.**

![](img/diana_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Metre (des del 1983) | llum en el buit en **1/299.792.458 s** | BIPM; RD 2032/2009 |
| Segon | proposta de nova definició per al **2030** | BIPM, 28a CGPM, Res. 4 (2026) |
| Mars Climate Orbiter | factor **4,45** (lbf·s i N·s) | NASA (1999) |
| Radars, verificació periòdica | fix, ±5 km/h o 5 %; mòbil, ±7 km/h o 7 % | Ordre ICT/155/2020 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Una mesura sense incertesa no és més segura: és menys sincera. Si un alumne surt de l'aula i, davant de qualsevol número, pregunta com l'han mesurat i amb quin marge, haurà après metrologia i també una mica de ciutadania.»
:::
