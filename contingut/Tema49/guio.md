# Tema 49 · Màquines elèctriques de corrent altern: constitució, funcionament i aplicacions característiques

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Més de la meitat de l'electricitat del món no s'acaba en una bombeta ni en una pantalla: s'acaba fent girar un eix. Bombes, ventiladors, compressors, ascensors, cotxes elèctrics. I gairebé tota aquesta electricitat l'ha fabricat un alternador i l'han portat fins aquí una cadena de transformadors. Aquest tema explica aquestes tres màquines de corrent altern i la idea que les uneix: un camp magnètic que gira sense que res es mogui.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Enllaç amb els temes 48, 54, 56 i 1-2 |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Estàtiques (transformador) i rotatives (asíncrona i síncrona). Ferraris 1885 → Tesla 1888 → Dolivo-Dobrovolski 1889 → Lauffen-Frankfurt 1891 |
| 2:30-4:30 | ![](img/icq_gir_G.png){height=0.35cm} **2. Principis** | **Esquema 1**. Faraday-Lenz. Tres bobines a 120° + trifàsica = **camp giratori** de mòdul constant. $n_s=60f/p$ |
| 4:30-7:30 | ![](img/icq_transformador_G.png){height=0.35cm} **3. Transformador** | **Esquema 2**. Nucli de xapa Fe-Si, primari i secundari. $u_1/u_2=N_1/N_2=m$; no canvia $f$. Buit (Fe) i curtcircuit (Cu). Trifàsics Dyn11. Per què 400 kV: $P_J=RI^2$ |
| 7:30-11:30 | ![](img/icq_motor_G.png){height=0.35cm} **4. Asíncron** | Gàbia d'esquirol; Y o Δ a la placa. Lliscament $s$ (2-5 %), $f_2=sf$. **Esquema 3**: corba T-n. Arrencada ≈ 7·$I_n$ → Y-Δ (÷3), autotransformador, arrencador suau, variador; ITC-BT-47. Gir: canviar 2 fases. Monofàsic amb condensador |
| 11:30-14:00 | ![](img/icq_turbina_G.png){height=0.35cm} **5. Síncrona** | Excitació en CC al rotor. Pols llisos (3.000 min⁻¹) o sortints (hidràulica). 4 condicions d'acoblament. Motor: $\cos\varphi$ regulable, sense parell d'arrencada. Imants permanents: cotxe elèctric |
| 14:00-15:00 | ![](img/icq_termometre_G.png){height=0.35cm} **6. Rendiment** | Pèrdues Cu, Fe i mecàniques. IE3 obligatori (0,75-1.000 kW) i IE4 (75-200 kW). Variador: bomba a 40 Hz, ~50 % de potència |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | TiE I CE4 crit. 4.3 (màquines rotatives) i CE6 crit. 6.1; TiD CE3 crit. 3.1. SA «Quant gasta la bomba de la piscina?» (1r batx., 6 s): placa → corba → mesura a 50/40/30 Hz → model $P\propto n^3$ → informe. DUA. Seguretat: 400 V només el docent |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Un camp que gira: el transformador el fa variar, l'asíncron el persegueix i el síncron hi va enganxat |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Transformador | $\dfrac{u_1}{u_2}=\dfrac{N_1}{N_2}=m=\dfrac{i_2}{i_1}$ | Sincronisme i lliscament | $n_s=\dfrac{60f}{p}$ ; $s=\dfrac{n_s-n}{n_s}$ |
| Rotor | $f_2=s\,f$ ; $P_{Cu2}=s\,P_a$ | Potència trifàsica | $P=\sqrt3\,U_LI_L\cos\varphi$ |
| Parell | $T=\dfrac{P_u}{\omega}$ ; $\omega=\dfrac{2\pi n}{60}$ | Y-Δ i rendiment | $I_{Y}=\dfrac{I_{\Delta}}{3}$ ; $\eta=\dfrac{P_u}{P_{abs}}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. El camp giratori.** Tres bobines a 120° i tres corrents desfasats 120°: camp de mòdul constant que gira a $n_s$.

![](img/camp_giratori_G.png){width=15.5cm}

**Esquema 2. Transformador.** Flux comú: tensions proporcionals a les espires, corrents a la inversa. Només amb CA.

![](img/trafo_G.png){width=15.5cm}

**Esquema 3. Corba parell-velocitat.** Arrenca amb ≈ 2,2 $T_n$ i ≈ 7 $I_n$; treballa a la zona estable, a prop de $n_s$.

![](img/corba_parell_G.png){width=15.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Motors elèctrics | **53 %** de l'electricitat mundial el 2023 (72 % a la indústria) | IEA 4E EMSA, 2025 |
| Ecodisseny | IE3 per a 0,75-1.000 kW des del juliol del 2021; IE4 per a 75-200 kW des del juliol del 2023 | Reglament (UE) 2019/1781 |
| Arrencada | Límit $I_{arr}/I_n$: 4,5 (0,75-1,5 kW), 3 (1,5-5 kW), **2 (5-15 kW)**, 1,5 (> 15 kW) | ITC-BT-47 (REBT, 2002) |
| Cotxe elèctric | > 1/5 dels cotxes venuts el 2024; > 75 % porten motor síncron d'imants | IEA, 2025; IDTechEx, 2023 |
| Rendiments | Transformador gran > 99 %; motor d'inducció industrial 85-95 % | Fraile Mora, 2008 |
| Exemple (11 kW, 4 pols) | $s=2{,}67$ % · $P_u=10{,}84$ kW · $T=70{,}9$ N·m · $\eta=90{,}3$ % · Y-Δ: 47,6 A | Càlcul propi |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Tres màquines i una sola idea: un camp magnètic que canvia. El transformador el fa variar quiet al seu lloc, el motor asíncron el persegueix sense atrapar-lo mai, i l'alternador hi gira enganxat. Si l'alumnat entén per què el motor sempre va una mica més lent que el camp, ja ha entès el lliscament, el parell i per què un variador estalvia la meitat de l'energia d'una bomba.»
:::
