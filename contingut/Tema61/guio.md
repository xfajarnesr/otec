# Tema 61 · Circuits hidràulics i pneumàtics: elements components i circuits típics de potència i control

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Quan un autobús obre les portes amb aquell xiuxiueig, hi ha aire comprimit. Quan una excavadora aixeca tones amb un braç prim, hi ha oli a pressió. I totes dues màquines fan servir la mateixa idea de Pascal: empènyer un fluid aquí perquè faci força allà. Aquest tema explica com es genera, es prepara, es dirigeix i es converteix en treball aquesta pressió.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Enllaç amb els temes 43, 62, 69-70 i 17-19 |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Quatre parts: generar → preparar → dirigir → treballar. Aire: ràpid i net; oli: força i precisió. Bramah 1795 → Fréjus 1871 → PLC |
| 2:00-3:30 | ![](img/icq_mesura_G.png){height=0.35cm} **2. Principis** | $p=F/S$, bar. **Pascal**: $F_2/F_1=(D_2/D_1)^2$, el treball es conserva. $Q=Av$, $P=pQ$. Boyle-Mariotte, pressió absoluta. ISO VG |
| 3:30-5:00 | ![](img/icq_vent_G.png){height=0.35cm} **3. Aire** | Compressor (pistó, cargol) → refrigerador → dipòsit (RD 809/2021) → assecador → xarxa en anell → **FRL** a 6 bar |
| 5:00-6:30 | ![](img/icq_gota_G.png){height=0.35cm} **4. Grup hidràulic** | Bomba volumètrica: **fa cabal, no pressió**. Engranatges, paletes, pistons. Limitadora obligatòria. Dipòsit, filtres, acumulador |
| 6:30-8:30 | ![](img/icq_valvula_G.png){height=0.35cm} **5. Vàlvules** | **Esquema 1**: una casella per posició, vies/posicions, repòs al costat de la molla; 1-2/4-3/5-12/14. Monoestable i biestable (memòria). O, I, cabal, pressió |
| 8:30-9:30 | ![](img/icq_pisto_G.png){height=0.35cm} **6. Actuadors** | SE, DE, tàndem, sense tija; ventoses Venturi. $F_{av}>F_{ret}$. Exemple: Ø 50 a 6 bar → 1.060 N; 50 kN: Ø 343 (aire) contra Ø 82 (oli) |
| 9:30-12:00 | ![](img/icq_engranatge_G.png){height=0.35cm} **7. Circuits** | Directe, indirecte, velocitat a l'escapament, O/I (bimanual). **Esquema 2**: retorn automàtic. Hidràulica: centre tàndem, seqüència, contrapès. Potència + mando |
| 12:00-14:00 | ![](img/icq_xip_G.png){height=0.35cm} **8. Seqüències** | **Esquema 3**: A+ B+ B− A−, senyal permanent → cascada (grups − 1 vàlvules) o GRAFCET (IEC 60848) → PLC |
| 14:00-15:00 | ![](img/icq_rellotge_G.png){height=0.35cm} **Xifres** | 10 % de l'electricitat industrial UE, fuites 20-30 %, 7-8 kWh per 1 útil. Debat: aire, oli o elèctric |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | 4t ESO CE4 crit. 4.1; TiE II CE4 crit. 4.3 i 4.4. SA «L'estació que classifica» (2n batx., 6 s): repte → símbols → simulació → muntatge → informe. DUA. Xeringues a 3r. Seguretat: 6 bar, tallar i purgar |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Força amb pressió, velocitat amb cabal, ordre amb vàlvula |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Pressió i Pascal | $p=\dfrac{F}{S}$ ; $\dfrac{F_2}{F_1}=\left(\dfrac{D_2}{D_1}\right)^2$ | Cabal i potència | $Q=A\,v$ ; $P=p\,Q$ ; $P_m=\dfrac{pQ}{\eta_t}$ |
| Cilindre | $F_{av}=p\dfrac{\pi D^2}{4}\eta$ ; $F_{ret}=p\dfrac{\pi(D^2-d^2)}{4}\eta$ | Gasos | $p_1V_1=p_2V_2$ ; $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$ (absolutes) |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Com es llegeix una vàlvula.** Caselles = posicions; vies comptades en una casella; repòs al costat de la molla.

![](img/llegir_valvula_G.png){width=15.5cm}

**Esquema 2. Retorn automàtic.** Marxa pilota el 14 (A+); el final de cursa a1 pilota el 12 (A−). La 5/2 biestable és la memòria.

![](img/auto_G.png){width=10.5cm}

**Esquema 3. Seqüència A+ B+ B− A−.** b0 (ordre A−) ja és actiu quan A ha de sortir, i a1 (ordre B+), quan B ha de tornar: senyals permanents. Cascada: 2 grups, 1 vàlvula de grup; o GRAFCET al PLC.

![](img/seq_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Aire comprimit a la UE | **~10 %** de l'electricitat industrial, > 80 TWh/any; estalvi rendible > 30 % | Fraunhofer ISI, 2001 |
| Eficiència i fuites | 7-8 kWh elèctrics per 1 kWh útil (η 10-15 %); fuites **20-30 %** | US DOE, 2004 |
| Normativa | ISO 1219-1:2012 (símbols); RD 809/2021 (equips a pressió); Reglament (UE) 2023/1230 (màquines, des del 20/1/2027) | ISO, 2012; BOE, 2021; EU-OSHA, 2025 |
| Exemple | Ø 50/20 a 6 bar: 1.060 N / 891 N; 5,0 L d'aire lliure per cicle; 50 kN: Ø 343 mm (6 bar) / Ø 82 mm (100 bar) | Càlcul propi |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Aire o oli, el llenguatge és el mateix: la pressió decideix la força, el cabal decideix la velocitat i les vàlvules decideixen l'ordre. Si l'alumnat aprèn a llegir aquests símbols i a pensar en seqüència, està aprenent a pensar com un automatisme, i això és exactament el que després programarà en un PLC.»
:::
