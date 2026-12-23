# Tema 69 · Elements actuants en els circuits de control

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Per obrir una caixa forta s'estira el passador, es gira la roda, s'apunta al número exacte i s'empeny la porta. Quatre gestos. Una màquina no en sap gaires més, i avui veurem qui els fa, amb quina energia, i com sabem que els ha fet.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **aixeta, quatre gestos i «i si falla?»** |
| 1:00-2:30 | ![](img/icq_robot_G.png){height=0.35cm} **1. Mapa** | Manar és barat, fer costa energia. Preactuador i actuador. Tot o res i proporcional |
| 2:30-4:30 | ![](img/icq_aixeta_G.png){height=0.35cm} **2. Aixeta** | **Esquema 1**. Transistor i díode. Pont en H: sentit. PWM: quanta. A la xarxa: relè, triac, variador |
| 4:30-6:00 | ![](img/icq_iman_G.png){height=0.35cm} **3. Estira** | Electroimant i molla. Doble de lluny, quarta part de força. Electrovàlvula NC i NO |
| 6:00-7:30 | ![](img/icq_motor_G.png){height=0.35cm} **4. Gira** | Tensió: velocitat. Corrent: parell. Encallat, tot és calor. Asíncron i variador: cub de la velocitat |
| 7:30-10:00 | ![](img/icq_diana_G.png){height=0.35cm} **5. Apunta** | **Esquema 2**. Pas a pas: compta i es refia. Servo: potenciòmetre i mira. Sense escombretes i encoder |
| 10:00-12:00 | ![](img/icq_pisto_G.png){height=0.35cm} **6. Empeny** | **Esquema 3**. Pressió per àrea. Aire ràpid i tou, oli fort i rígid. Vàlvula de control isopercentual |
| 12:00-14:00 | ![](img/icq_balanci_G.png){height=0.35cm} **7. I si falla?** | Ordre no és fet: Three Mile Island. Molla: gas tanca, refrigeració obre, fre frena |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **Cas** | Galliner: 0,30 N·m. Moure 0,017 Wh, aguantar 72, pensar 14 |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | 4t: *actuadors*, CE1, CE2, CE4, CE5. Batx.: CE4 i CE5. SA «Vacances a l'aquari» (8 s): **«servit», i encallat**. Rúbrica, DUA, 5 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Ordenar, fer i comprovar |

![](img/xifres_G.png){width=16.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| PWM | $V_m=D\cdot V_{cc}$ | Motor CC | $T=k\,I\;;\;\;V=k\,\omega+R\,I$ |
| Pas a pas | $\alpha=\dfrac{360}{N}$ | Cilindre | $F=p\cdot\dfrac{\pi D^2}{4}\cdot\eta$ |

![](img/mapa_G.png){width=15.6cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. L'aixeta: engegar, invertir i dosificar.**

![](img/potencia_G.png){width=15.6cm}

**Esquema 2. El pas a pas: qui el fa girar és l'ordre en què s'encenen les bobines.**

![](img/passos_G.png){width=15.6cm}

**Esquema 3. Cilindre de doble efecte: la tija resta àrea.**

![](img/cilindre_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Electricitat en motors | **53 %** del món; 72 % a la indústria | IEA 4E EMSA (2025) |
| Robots industrials | **5,08 milions** en servei; 603.000 de nous | IFR (2026) |
| Three Mile Island | 28 de març de **1979**; vàlvula encallada oberta | NRC |
| NEMA 17 aturat | **1,7 A** per fase, quasi 9 W sense moure res | MotionKing, full de dades |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Manar és barat. Fer costa energia, i comprovar-ho costa un sensor d'un euro. Un bon sistema de control no es pregunta només què ha ordenat, sinó què ha passat.»
:::
