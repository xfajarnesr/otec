# Tema 48 · Màquines elèctriques de corrent continu: constitució, funcionament i aplicacions característiques

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Si agafeu el motor d'un cotxe de joguina i li feu girar l'eix amb els dits, encén un led. Si hi connecteu una pila, gira. És la mateixa peça. Aquest tema explica aquesta màquina reversible, la de corrent continu: què té a dins, per què la tensió en marca la velocitat i el corrent el parell, i per què avui la controlem amb un Arduino.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Enllaç amb els temes 49, 54, 45 i 69 |
| 1:00-2:00 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Màquina rotativa reversible. Faraday 1831 → Pixii 1832 → Siemens 1866 → Gramme 1871 → Fontaine 1873 (Viena) |
| 2:00-4:00 | ![](img/icq_iman_G.png){height=0.35cm} **2. Lleis** | **Esquema 1**. Faraday $e=Blv$ (mà dreta); Laplace $F=BIl$ (mà esquerra). Lenz → fcem. $V=E\pm I_aR_a$ |
| 4:00-6:00 | ![](img/icq_engranatge_G.png){height=0.35cm} **3. Constitució** | Estator = inductor (culata, pols, pols de commutació); rotor = induït (xapa Fe-Si, bobinat); col·lector i escombretes de grafit; entreferro |
| 6:00-8:30 | ![](img/icq_ona_G.png){height=0.35cm} **4. Funcionament** | Col·lector = rectificador mecànic. **$E=k\Phi\omega$; $T=k\Phi I_a$**, mateixa $k$. Reacció d'induït i commutació: pols auxiliars |
| 8:30-10:00 | ![](img/icq_llamp_G.png){height=0.35cm} **5. Generadors** | Independent, sèrie, derivació, composta. Autoexcitació (romanència). Avui: rectificadors, frenada regenerativa, tacodinamo |
| 10:00-14:00 | ![](img/icq_motor_G.png){height=0.35cm} **6. Motor** | **Esquemes 2 i 3**. Arrencada: $I=V/R_a$ (×23) → reòstat o rampa. Regulació: V (parell cte), R (pèrdues), Φ (potència cte). Sèrie: s'embala. Gir: inductor **o** induït. Frenades |
| 14:00-15:00 | ![](img/icq_xip_G.png){height=0.35cm} **7. Avui** | PMDC, universal, *brushless*. Pont H (sentit) + PWM (velocitat). Imants: 94 % Xina. Tracció 3 kV CC amb motors de CA |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | TiD CE3 i CE5; T&E I CE4; T&E II, *Sistemes automàtics*. SA «Un muntacàrregues per al taller» (3r ESO, 7 s): desmuntar → $n(I)$ → pont H i PWM → prova pública. Rúbrica, DUA, bici a Sant Sebastià. Molt baixa tensió |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | La tensió fa la velocitat; el corrent fa el parell. El *brushless* és la màquina de CC amb col·lector de silici |

![](img/xifres_G.png){width=16cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Fem | $E=\dfrac{pN}{60a}\,n\Phi=k\Phi\omega$ | Parell | $T=k\Phi I_a$ ; $E\,I_a=T\omega$ |
| Motor / generador | $V=E+I_aR_a$ / $V=E-I_aR_a$ | Velocitat | $\omega=\dfrac{V-I_aR_a}{k\Phi}$ |
| Arrencada | $I_{arr}=\dfrac{V}{R_a+R_{arr}}$ | PWM i rendiment | $V_{mitj}=D\,V_{cc}$ ; $\eta=\dfrac{P_u}{P_{abs}}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Dues lleis, una màquina.** Moviment dins el camp → fem (generador). Corrent dins el camp → força (motor). Lenz: cadascun s'oposa a l'altre (fcem i parell resistent).

![](img/lleis_G.png){width=14.5cm}

**Esquema 2. Circuit equivalent del motor.** La fcem limita el corrent; a l'arrencada $E=0$ i el corrent es dispara. D'aquí surten les tres maneres de regular la velocitat.

![](img/circuit_G.png){width=14.5cm}

**Esquema 3. Velocitat-parell segons l'excitació.** Derivació: quasi plana (màquines eina). Sèrie: hipèrbola, gran parell (tracció, grues), però s'embala en buit.

![](img/corbes_G.png){width=13cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Imants permanents | **94 %** dels sinteritzats fets a la Xina; restriccions d'exportació l'abril del 2025 | IEA, 2026 |
| Bicicletes elèctriques | **5,1 M** venudes el 2023 (UE i Regne Unit), amb motor *brushless* | CONEBI, 2024 |
| Ecodisseny | Classe mínima IE2, IE3 o IE4 (segons els kW) per a motors d'**inducció** de 0,12-1.000 kW; els de CC no hi són | Reglament (UE) 2019/1781 |
| Tracció ferroviària | Xarxa convencional a **3 kV CC** (pla de 1946); AVE a 25 kV CA | Técnica Industrial, 2013 |
| Exemple (230 V, $R_a=0{,}5\ \Omega$, 20 A) | $E=220$ V · $T=28$ N·m · $\eta=84{,}9$ % · arrencada directa **460 A** | Càlcul propi |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «La màquina de corrent continu ens ensenya la idea més neta de l'electrotècnia: la tensió decideix la velocitat i el corrent decideix el parell. Ha perdut la guerra dels corrents i ha deixat la tracció, però la seva lògica viu a cada pont H i a cada motor *brushless*. Si l'alumnat entén per què el motor encallat s'escalfa, ja ha entès la fcem.»
:::
