# Tema 66 · Elements transductors i captadors en els circuits de control

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Entreu en una habitació a les fosques. Hi ha algú? On és? Us empeny? Fa calor? Una màquina s'ho pregunta cada mil·lisegon, i els sensors li responen. Avui veurem com ho fan i quan no se'ls ha de creure.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **fitxa, quatre preguntes i cables** |
| 1:00-2:30 | ![](img/icq_ull_G.png){height=0.35cm} **1. Mapa** | Canvia, i ho traduïm. Sensor, transductor, captador. Passius i actius. Seebeck (1821) |
| 2:30-4:00 | ![](img/icq_diana_G.png){height=0.35cm} **2. Fitxa** | Camp, sensibilitat, exactitud, resposta (63 % en una τ). Resolució no és exactitud |
| 4:00-6:00 | ![](img/icq_detector_G.png){height=0.35cm} **3. Hi és?** | **Esquema 1**. Tocar, imant, metall, qualsevol cosa, llum. Alumini: 0,4 de l'acer |
| 6:00-8:30 | ![](img/icq_encoder_G.png){height=0.35cm} **4. On és?** | **Esquema 2**. Potenciòmetre, LVDT, encoder i Gray, ultrasò, dinamo, acceleròmetre |
| 8:30-10:30 | ![](img/icq_galga_G.png){height=0.35cm} **5. Empeny?** | La força deforma. Galga i pont. Piezoelèctric: només cops. Nivell: 9,8 kPa per metre d'aigua |
| 10:30-12:30 | ![](img/icq_termometre_G.png){height=0.35cm} **6. Calor, llum** | NTC sensible, Pt100 exacta, termoparell K (unió freda). LDR amb cadmi, fototransistor |
| 12:30-14:00 | ![](img/icq_resistencia_G.png){height=0.35cm} **7. Cables** | **Esquema 3**. Divisor, pont, 4-20 mA. 737 MAX: un sol sensor. Dos de tres |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **Cas** | Nevera de vacunes: graons de 0,1 °C, error d'1 °C. Es calibra amb un got de gel |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | 4t: *sensors*, CE1, CE2, CE4, CE5. Batx.: CE4 i CE5. SA «Abans del cop» (8 s): **un abric invisible**. Fitxa honesta, DUA, 5 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Traduir i saber quan desconfiar |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Divisor | $V=V_{cc}\cdot\dfrac{R}{R+R_{NTC}}$ | Galga i pont | $V_o=V_{cc}\cdot K\cdot\varepsilon$ |
| Pt100 | $R=R_0(1+0{,}00385\,T)$ | Eco | $d=\dfrac{v\cdot t}{2}$ |

![](img/mapa_G.png){width=15.6cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Hi és? Cinc maneres de saber-ho.**

![](img/presencia_G.png){width=15.6cm}

**Esquema 2. On és? Comptar ranures o llegir un codi.**

![](img/encoder_G.png){width=15.6cm}

**Esquema 3. El divisor: la resistència fixa ha de valdre el mateix que el sensor al mig del camp.**

![](img/divisor_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Pt100 de classe A | **±0,15 °C** a 0 °C; 138,5 Ω a 100 °C | IEC 60751 |
| Inductiu amb alumini | **0,4** de la distància amb acer | ifm (2026) |
| Boeing 737 MAX | **346** morts en dos accidents; el sistema llegia un sol sensor | KNKT (2019) |
| Mercat MEMS | **33.000 milions** de peces i 17.100 M$ el 2025 | Yole Group (2026) |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un sensor no sap res del món: només canvia. Nosaltres hi posem la traducció, i també el dubte. Una bona màquina no és la que sempre té una resposta, sinó la que sap dir: això no ho sé.»
:::
