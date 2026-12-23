# Tema 45 · Mecanismes de transmissió i transformació de moviments

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Un motor de cotxe elèctric gira a milers de voltes per minut i fa poc parell; una roda en vol deu vegades menys i molt més parell. Entre tots dos hi ha un mecanisme que no crea res: només reparteix. Avui explicaré com es fa aquest repartiment, de la palanca d'Arquimedes al reductor d'un robot.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Motor → mecanisme → receptor. Enllaç amb els temes 43-44, 46-49 i 69 |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Transmissió (mateix moviment) i transformació (canvia). **Esquema 1**: mapa. Arquimedes, Anticitera, Watt 1781, Reuleaux 1875 |
| 2:30-4:30 | ![](img/icq_gir_G.png){height=0.35cm} **2. Magnituds** | $\omega=2\pi n/60$, $T=F r$, $P=T\omega$. **$i=n_1/n_2$**: reductor si $i>1$. Trens: les $i$ i les $\eta$ es multipliquen. Definir la convenció |
| 4:30-6:30 | ![](img/icq_palanca_G.png){height=0.35cm} **3. Palanca i politja** | $F b_F=R b_R$; tres gèneres (fulcre, resistència o força al mig). Fixa $F=R$; mòbil $R/2$; polipast $R/2n$. Força, no treball |
| 6:30-10:00 | ![](img/icq_engranatge_G.png){height=0.35cm} **4. Gir a gir** | Fricció ($\mu N$), corretja ($D_2/D_1$, rellisca), cadena i engranatges (síncrons). $d=mz$, evolvent, 20°. Cilíndrics, cònics, sense fi $i=z/e$ (autoblocant). Trens compost i planetari. η: 97-99 % contra 40-90 % |
| 10:00-13:00 | ![](img/icq_biela_G.png){height=0.35cm} **5. Transformació** | Cremallera $v=\omega d/2$; cargol $a=p\,e$. Biela-manovella: cursa $2r$, PMS-PMI, motor o compressor. Grashof $s+l\le p+q$. Lleva, excèntrica, Malta, trinquet |
| 13:00-14:00 | ![](img/icq_formula_G.png){height=0.35cm} **6. Exemple** | **Esquema 2**: porta corredissa, $i=50$, $\eta=0{,}665$, 2,5 → 83,9 N·m, 12 cm/s, 2.100 N |
| 14:00-15:00 | ![](img/icq_rellotge_G.png){height=0.35cm} **7. Avui** | 542.076 robots (IFR, 2025). Cotxe elèctric 9,03:1. Eòlica 97:1 o *direct drive* |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | TiD CE3 crit. 3.1 i 3.2; 4t CE4 crit. 4.1; TiE I CE4 crit. 4.1 i 4.2. SA «Una grua per al taller» (2n ESO, 7 s): repte → estacions → càlcul → tren reductor → prova. DUA. Seguretat: atrapament, carcasses |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | El mecanisme reparteix, no crea. Frase de tancament |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Relació | $i=\dfrac{n_1}{n_2}=\dfrac{D_2}{D_1}=\dfrac{z_2}{z_1}$ | Potència | $P=T\omega$ ; $T_2=T_1\,i\,\eta$ |
| Engranatge | $d=mz$ ; $a=\frac{m(z_1+z_2)}{2}$ | Sense fi | $i=z/e$ |
| Palanca | $F\,b_F=R\,b_R$ | Polipast | $F=\dfrac{R}{2n}$ |
| Cremallera | $v=\omega\dfrac{d}{2}$ | Biela i cargol | $\text{cursa}=2r$ ; $a=p\,e$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Mapa dels mecanismes** (el dibuixaré a la pissarra): dues branques i cinc caixes, amb la regla d'or a sota.

![](img/mapa_G.png){width=16.5cm}

**Esquema 2. Porta corredissa: motor → corretja → sense fi → pinyó-cremallera.** Cada caixa porta la velocitat, la relació i el rendiment; la conclusió, en vermell.

![](img/tren_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Robots industrials | **542.076** instal·lats el 2024; 4,66 milions en servei | IFR, 2025 |
| Cotxe elèctric | Una sola velocitat, **9,03:1** | Tesla, manual del Model 3 (2026) |
| Aerogenerador de referència de 5 MW | Rotor 12,1 min⁻¹ → generador 1.173,7 min⁻¹: **97:1** | NREL, 2009 |
| Rendiments | Engranatge 97-99 % per etapa; sense fi 40-90 % | Budynas i Nisbett, 2015 |
| Història | Watt, sol i planeta 1781; Reuleaux 1875; Grashof 1883 | Obres originals |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un mecanisme no fa miracles: reparteix la potència entre força i velocitat, i en perd una mica a cada pas. Si un alumne surt de l'aula sabent per què la roda petita gira més de pressa i la gran fa més força, entendrà igual de bé el canvi de la seva bicicleta que el reductor d'un robot.»
:::
