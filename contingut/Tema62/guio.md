# Tema 62 · Portes lògiques. Tècniques de disseny i simplificació de funcions lògiques

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Aquest tribunal declara apte quan almenys dos dels tres membres voten sí. Sense saber-ho, acabeu de definir una funció lògica: $S=AB+AC+BC$. Avui explicaré com qualsevol decisió de sí o no es converteix en portes, i per què val la pena fer-la tan curta com es pugui.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase del tribunal. Enllaç amb els temes 63, 64, 61 i 70 |
| 1:00-2:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **1. Introducció** | Problema → taula → funció → circuit. Boole 1854 → Shannon 1938 (relés) → transistor 1947 → CI 1958-59 → FPGA 1985 |
| 2:30-4:30 | ![](img/icq_binari_G.png){height=0.35cm} **2. Numeració** | 45 = 101101₂ = 2D₁₆ = 55₈ (agrupar 4 i 3 bits). Complement a 2. BCD, Gray (1 bit), ASCII, paritat |
| 4:30-7:30 | ![](img/icq_porta_G.png){height=0.35cm} **3. Portes** | **Esquema 1**: NOT, AND, OR, NAND, NOR, XOR, XNOR; ANSI i IEC 60617. Sèrie = AND, paral·lel = OR, commutada = XOR. TTL: 2,0 / 0,8 V, marge 0,4 V |
| 7:30-9:30 | ![](img/icq_formula_G.png){height=0.35cm} **4. Àlgebra** | Huntington, dualitat (+ ↔ ·, 0 ↔ 1). Absorció. **De Morgan**. NAND i NOR universals |
| 9:30-11:00 | ![](img/icq_llapis_G.png){height=0.35cm} **5. Disseny** | 6 passos. Variables i què vol dir 1. $2^n$ files. Minterms (Σm, fila a 1) i maxterms (ΠM, fila a 0). X = indiferència |
| 11:00-14:00 | ![](img/icq_karnaugh_G.png){height=0.35cm} **6. Simplificar** | Algebraic → **Karnaugh** (Gray, grups de 2ᵏ, vores veïnes) → Quine-McCluskey → Espresso. **Esquema 2**: primers en BCD, $F=\overline{B}C+BD$, 1 xip 74HC00 |
| 14:00-15:00 | ![](img/icq_xip_G.png){height=0.35cm} **7. Avui** | Cablejada → FPGA (VHDL) → microcontrolador (`if`). 2.300 transistors (1971) → 208.000 M (2024) |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **Aula** | 4t ESO CE4 crit. 4.1 i CE2 crit. 2.2; TiE II CE4 crit. 4.5. SA «L'armari que vigila» (7 s): taula → Karnaugh → Logisim → 74HC00 i Arduino. DUA. Seguretat: 5 V, estàtica |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | Paraules (portes), gramàtica (Boole), estil (simplificar) |

![](img/xifres_G.png){width=17.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| De Morgan | $\overline{A+B}=\overline{A}\cdot\overline{B}$ ; $\overline{A\cdot B}=\overline{A}+\overline{B}$ | XOR | $A\oplus B=\overline{A}B+A\overline{B}$ |
| Absorció | $A+AB=A$ ; $A+\overline{A}B=A+B$ | A NAND | $AB+CD=\overline{\overline{AB}\cdot\overline{CD}}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Les set portes.** Símbol, expressió i columna de sortida de la taula (00, 01, 10, 11). Les dues universals, en vermell.

![](img/portes_G.png){width=16.5cm}

**Esquema 2. Karnaugh amb indiferències.** Gray a files i columnes; la fila de dalt toca la de baix. Amb X: dos grups de 4.

![](img/karnaugh_G.png){width=16.5cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Nivells TTL a 5 V | sortida ≥ 2,4 V / ≤ 0,4 V; entrada ≥ 2,0 V / ≤ 0,8 V; marge 0,4 V | Texas Instruments, 2017 |
| Escala | Intel 4004: 2.300 transistors; NVIDIA Blackwell: 208.000 milions | Intel, 1971; NVIDIA, 2024 |
| Història | Boole 1854; Shannon 1938; Karnaugh 1953; Quine 1952; McCluskey 1956 | Articles originals |
| Exemple | Canònica: 9 portes, ≈ 58 transistors; mínima: 4 NAND, 16 transistors (≈ 3,6 vegades menys) | Càlcul propi |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Les portes són les paraules, l'àlgebra de Boole és la gramàtica i simplificar és aprendre a escriure curt. Un alumne que fa la taula de veritat abans de tocar la protoboard està aprenent a pensar abans de muntar, i aquest és el pensament que després farà servir en un `if`, en un PLC o en una FPGA.»
:::
