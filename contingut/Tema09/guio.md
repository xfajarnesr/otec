# Tema 9 · Sistemes informàtics: estructura, elements components i la seva funció en el conjunt. Programes: tipus i característiques

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Quan premo la lletra A, la veig a la pantalla abans d'acabar d'aixecar el dit. Entremig, aquella lletra ha travessat un sistema sencer: un circuit, una memòria, un sistema operatiu i un programa. Els propers vint minuts seguiré el seu camí.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase. Pla: **mou, guarda, mana** = estructura, elements, programes |
| 1:00-2:30 | ![](img/icq_ordinador_G.png){height=0.35cm} **1. El sistema** | Màquina de propòsit general. Capes: maquinari, SO, aplicacions, persones. Tot són bits: A = 65. kB ≠ KiB, Mb ≠ MB |
| 2:30-6:00 | ![](img/icq_xip_G.png){height=0.35cm} **2. Estructura** | Von Neumann 1945; les sis de l'ENIAC. **Esquema 1**: CPU (UC, UAL, registres), memòria, E/S, 3 busos. Cicle: busca, descodifica, executa, desa. Nuclis, segmentació, GPU |
| 6:00-9:00 | ![](img/icq_ram_G.png){height=0.35cm} **3. Elements** | Placa base. **Esquema 2**: jerarquia i escala humana. RAM volàtil ≠ disc. HDD, SSD. Regla 3-2-1. Perifèrics. USB-C obligatori |
| 9:00-12:00 | ![](img/icq_finestra_G.png){height=0.35cm} **4. Programes** | **Esquema 3**: sistema, programació, aplicació. SO: 5 feines; nucli i CrowdStrike. Compilat i interpretat (Hopper 1952). Lliure ≠ gratuït. ISO/IEC 25010 |
| 12:00-13:30 | ![](img/icq_nodes_G.png){height=0.35cm} **5. Xarxes i avui** | LAN, WAN, IP, client-servidor. Núvol: on són les dades? Android 45 %. Preu de la RAM. Residus: 22,3 % reciclat |
| 13:30-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **6. Exemple** | Projecte de 4 GB: 39 s. CPU doble, 36 s; SSD, 14 s. Amdahl: **primer mesura, després compra** |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **7. Aula** | TiD CE6 (6.1, 6.2, 6.3), CE5, CE7 (7.3). Digitalització 4t CE1. SA «Segona vida» (3r, 8 s): diagnosticar, obrir, recuperar, mesurar, entregar. Rúbrica, DUA, dades i seguretat |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Mesurar, diagnosticar i decidir |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Adreces | $2^{32}\ \text{bytes}=4\ \text{GiB}$ | Període de rellotge | $T=\dfrac{1}{f}$ ; $3{,}5\ \text{GHz}\to 0{,}29$ ns |
| Llei d'Amdahl | $S=\dfrac{1}{(1-p)+p/s}=2{,}8$ | Memòria cau | $t=1+0{,}05\cdot 80=5$ ns |

**El fil: el viatge de la lletra A.** Cada parada és una part del tema.

![](img/viatge_G.png){width=17cm}

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. L'estructura de Von Neumann.** Dades i instruccions a la mateixa memòria. Tres busos: on, què, i llegir o escriure.

![](img/vonneumann_G.png){width=16.6cm}

**Esquema 2. La jerarquia de memòria.** Si un cicle de CPU durés un segon, el disc dur trigaria un any.

![](img/jerarquia_G.png){width=16.6cm}

**Esquema 3. Els programes.** Tres famílies: fer anar la màquina, fer programes i fer la feina.

![](img/programari_G.png){width=16.6cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------------------|------------------------------|----------------------|
| Llars catalanes amb ordinador | **86,8 %** (mòbil, 99,6 %) | Idescat, 2025 |
| Sistema operatiu més usat | **Android 45,2 %**; Windows 28,0 % (totes les pantalles) | StatCounter, nov. 2026 |
| Superordinador núm. 1 | LineShine, **2,198 exaflops** | TOP500, nov. 2026 |
| Residus electrònics | 62 Mt el 2022; **22,3 %** reciclat | ONU, 2024 |
| CrowdStrike | **8,5 milions** d'equips aturats | Microsoft, 2024 |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Les peces que avui he anomenat caducaran. El que voldria que quedés és el gest: davant d'una màquina que no va, no llençar-la ni resar, sinó obrir-la, mesurar i entendre què espera.»
:::
