# Tema 58 · Circuits electrònics analògics bàsics

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Tots hem sentit xiular un micròfon en un acte. En aquell xiulet hi ha el tema sencer: una font que alimenta, un amplificador que engrandeix i un so que torna a entrar i es torna a amplificar. Avui els explicaré com es construeix cada part, i com es fa perquè deixi de xiular.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **alimenta, amplifica, opera i oscil·la** |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. El megàfon** | Senyal analògic. Donar a l'energia la forma d'un senyal. Realimentació: negativa frena, positiva empeny (Black, 1927) |
| 2:30-6:00 | ![](img/icq_endoll_G.png){height=0.35cm} **2. Alimenta** | **Esquema 1**: transforma, rectifica, filtra, estabilitza. Pont: 2 díodes, 1,4 V. 7805: 7 V. Lineal = aixeta; commutada = 80-95 % |
| 6:00-8:30 | ![](img/icq_transistor_G.png){height=0.35cm} **3. Amplifica** | Emissor comú: polaritzar, punt Q, surt invertit. Guany, impedància, banda. Classes A, B, AB i D |
| 8:30-11:30 | ![](img/icq_triangle_G.png){height=0.35cm} **4. Opera** | **Esquema 2**. Dues regles d'or: no hi entra corrent; entrades iguals. Sumador, restador, filtres. Sense realimentar: comparador |
| 11:30-13:30 | ![](img/icq_ona_G.png){height=0.35cm} **5. Oscil·la** | **Esquema 3**: Barkhausen. So, RC; ràdio, LC; hora exacta, quars; pampallugues, 555 |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **6. Exemple** | Font de 5 V i 0,5 A: el pont aguanta un −10 % de xarxa; un sol díode, no. 2,6 W de calor. **Es dissenya pel pitjor cas** |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | Tecnologia 4t: *Operadors tecnològics*, CE1, CE2, CE5, CE6. SA «Que se'm senti» (8 s): escoltar, mesurar, amplificar, domar, parlar. Rúbrica, DUA, seguretat |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Quatre verbs i una idea: la realimentació |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Rectificar | $V_m=\dfrac{2V_p}{\pi}$ ; $V_p=\sqrt{2}\,V_{ef}$ | No inversor | $V_o=\left(1+\dfrac{R_2}{R_1}\right)V_i$ |
| Filtrar | $\Delta V\approx\dfrac{I}{2fC}$ | Inversor | $V_o=-\dfrac{R_2}{R_1}\,V_i$ |
| Calor | $P=(V_e-V_s)\,I$ | RC i Wien | $f=\dfrac{1}{2\pi RC}$ |

![](img/megafon_G.png){width=13.2cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. La font: quatre passos i quatre ones.** Es dibuixa només l'ona de cada pas.

![](img/font_G.png){width=15.6cm}

**Esquema 2. L'operacional: dues resistències decideixen el guany.**

![](img/oper_G.png){width=15.6cm}

**Esquema 3. L'oscil·lador: un amplificador que s'escolta.** Sense entrada, però amb alimentació.

![](img/oscil_G.png){width=15.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Mercat de xips analògics | **103.757 milions de dòlars** el 2026 (+19,9 %) | WSTS i ESIA, des. 2026 |
| Pes en el total de xips | **5,8 %** (11 % el 2025) | Càlcul amb les mateixes dades |
| Consum en buit d'un carregador petit | 0,10 W ara → **0,075 W** (14-12-2028) | Reglaments UE 2019/1782 i 2025/2052 |
| µA741 | del 1968; full de dades revisat el 2026 | Texas Instruments, 2026 |
| Quars de rellotge | **32.768 Hz** = 2¹⁵ | Valor normalitzat |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un amplificador i un xiulet són el mateix circuit: només canvia què fem amb el que torna. Ensenyar electrònica analògica també és això, escoltar el que torna de l'aula i ajustar el guany. I que, al final, a tothom se'l senti.»
:::
