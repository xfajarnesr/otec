# Tema 53 · Instal·lacions elèctriques en habitatges: elements i circuits

*Guió de l'exposició · Aspirant: [nom i cognoms] · Especialitat de Tecnologia*

::: {custom-style="Banda"}
**▶ FRASE D'OBERTURA.** «Si avui se us espatllés el termo i la carcassa quedés connectada a la fase, la persona que el toqués no notaria res. No és sort: és el diferencial, un aparell que compara dos corrents i talla en menys de tres dècimes de segon quan hi falten 30 mil·liampers. Avui seguiré el corrent des del carrer fins a l'endoll, i de l'endoll a terra.»
:::

![](img/timeline.png){width=18.4cm}

| Minuts | Part | Idees clau |
|------------|---------------------------|------------------------------------------------------------------------|
| 0:00-1:00 | **Obertura** | La frase del termo. Enllaç amb 54 (lleis), 56 (potència), 2 (xarxa) i 71 (seguretat) |
| 1:00-2:30 | ![](img/icq_casa_G.png){height=0.35cm} **1. Introducció** | Objectiu: **seguretat i normalització**. REBT, RD 842/2002, ITC-BT 01-52. Baixa tensió ≤ 1.000 V CA. Habitatge: **monofàsic a 230 V** |
| 2:30-4:30 | ![](img/icq_torre_G.png){height=0.35cm} **2. Enllaç** | **Esquema 1**: escomesa, CGP (**límit de propietat**), LGA, comptadors, derivació individual. Caigudes: 0,5 %, 1 % i 3 % |
| 4:30-8:00 | ![](img/icq_escut_G.png){height=0.35cm} **3. Quadre** | **Esquema 2**: ICP (avui al comptador), IGA ≥ 25 A, **ID 30 mA**, PIA i sobretensions. **PIA: bimetall (sobrecàrrega) i bobina (curtcircuit)**; corbes B, C i D. **ID: toroide, $I_1-I_2$** |
| 8:00-10:00 | ![](img/icq_endoll_G.png){height=0.35cm} **4. Interior** | Colors: marró/negre/gris, blau, verd-groc. 450/750 V en tub. Unions en caixa amb borns. **Bany: volums 0-3** |
| 10:00-12:30 | ![](img/icq_bombeta_G.png){height=0.35cm} **5. Circuits** | Bàsica 5.750 W i elevada 9.200 W. **C1-C5: 10, 16, 25, 20 i 16 A**; C6-C12; C13 (VE, 2014). **Esquema 3**: simple, commutada, creuament |
| 12:30-14:00 | ![](img/icq_llamp_G.png){height=0.35cm} **6. Terra** | Esquema **TT**. Anell de 35 mm² a la fonamentació, piquetes. **$R_a\,I_{\Delta n}\le 50$ V → $R_a\le$ 1.667 Ω** |
| 14:00-15:00 | ![](img/icq_formula_G.png){height=0.35cm} **7. Exemple** | C4: 15 A → PIA 20 A; ΔU = 1,22 %. **Termo en defecte: 184 V sense ID**; amb ID, salta |
| 15:00-19:00 | ![](img/icq_alumnes_G.png){height=0.35cm} **8. Aula** | Tecnologia 4t ESO; T&E I **CE4, crit. 4.3**. SA «Electrifiquem un pis de Caldes» (8 s): maqueta a 12 V, unifilar i butlletí. Rúbrica, DUA, mai 230 V |
| 19:00-20:00 | ![](img/icq_check_G.png){height=0.35cm} **Conclusió** | PIA protegeix el cable; ID protegeix la persona; la terra fa que el defecte es vegi. Frase de tancament |

![](img/xifres_G.png){width=15.5cm}

| Fórmules | | | |
|---------|------------------|---------|------------------------|
| Corrent | $I=\dfrac{P}{U\cos\varphi}$ | Caiguda (monofàsica) | $\Delta U=\dfrac{2\,L\,I\cos\varphi}{\gamma\,S}$ |
| Coordinació | $I_b\le I_n\le I_z$ | Contacte (TT) | $R_a\,I_{\Delta n}\le U_L$ (50 V o 24 V) |
| Previsió | $P=n\,P_a\,F_s\,F_u$ | Diferencial | $I_1-I_2=I_d$; salta si $I_d\ge I_{\Delta n}$ |

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

**Esquema 1. Instal·lació d'enllaç.** La CGP separa el que és de la distribuïdora del que és de l'edifici; la DI porta fase, neutre i protecció fins al quadre de l'habitatge.

![](img/enllac_G.png){width=15cm}

**Esquema 2. El quadre (CGMP), en l'ordre en què el corrent el travessa.** Un PIA per circuit, amb el calibre lligat a la secció.

![](img/quadre_G.png){width=15cm}

**Esquema 3. Comandament d'un punt de llum des d'1, 2 i 3 llocs** (el que demanen dibuixar a la pissarra):

![](img/comandaments_G.png){width=15cm}

**Dades que he de citar exactes**

| Dada | Valor | Font (any) |
|------------|---------------------------|---------------|
| Reglament | REBT, **RD 842/2002**, ITC-BT 01-51 + ITC-BT-52 (VE) | BOE 2002; RD 1053/2014 |
| Previsió per habitatge | Bàsica **5.750 W** (25 A); elevada **9.200 W** (40 A) | ITC-BT-10 i 25 |
| Diferencial | **30 mA**; un per cada 5 circuits a l'elevada | ITC-BT-25 |
| Caiguda de tensió | Interior **3 %**; DI 1 %; LGA 0,5 % (comptadors centralitzats) | ITC-BT-19, 15, 14 |
| Autoconsum | **9.590 MW** acumulats; 4,1 % de la demanda | APPA Renovables (2026) |
| Comptadors | **> 99 %** telegestionats (≤ 15 kW) | CNMC (2019-2020) |

::: {custom-style="Banda"}
**■ FRASE DE TANCAMENT.** «Un quadre elèctric té tres guardians: el PIA protegeix el cable, el diferencial protegeix la persona i la terra fa que el defecte es vegi. Si l'alumnat de 4t surt de l'aula sabent quin és cadascun i per què el diferencial té un botó de prova, la propera vegada que salti a casa no hi posaran cinta: buscaran l'avaria.»
:::
