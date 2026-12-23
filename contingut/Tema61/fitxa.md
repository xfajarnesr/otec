# Tema 61 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Circuits hidràulics i pneumàtics: elements components i circuits típics*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues d'on la trauries.
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=13cm}

## ![](img/icq_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Per què un cilindre hidràulic fa molta més força que un de pneumàtic de la mateixa mida?

::: {custom-style="Clau"}
**▶ Perquè la força és pressió per àrea, i l'oli treballa a 100-350 bar mentre que l'aire treballa a uns 6 bar.**
:::

Amb $F=p\,A\,\eta$, a igual diàmetre la força és proporcional a la pressió. Per fer 50 kN, a 6 bar caldria un cilindre de Ø 343 mm; a 100 bar n'hi ha prou amb Ø 82 mm. L'aire no es fa servir a pressions altes perquè és compressible: emmagatzema molta energia i, si una peça falla, l'allibera de cop. A més, comprimir aire fins a pressions altes l'escalfa i és car.

### 2 · La bomba hidràulica fa la pressió?

::: {custom-style="Clau"}
**▶ No: la bomba fa cabal; la pressió apareix quan el cabal troba la resistència de la càrrega.**
:::

Les bombes són volumètriques: a cada volta desplacen un volum fix, $Q=V_g\,n\,\eta_v$. Si el cilindre empeny una càrrega petita, la pressió és baixa; si arriba al final de la cursa, la pressió pujaria sense límit. Per això la **vàlvula limitadora** és obligatòria: obre cap al dipòsit a la pressió tarada. La potència que consumeix la bomba és $P=pQ/\eta_t$: amb 20 L/min a 100 bar, uns 3,9 kW.

### 3 · Què vol dir una vàlvula 5/2 monoestable pilotada? Com la dibuixes?

::: {custom-style="Clau"}
**▶ Té 5 vies i 2 posicions, torna al repòs amb una molla i canvia de posició amb un senyal de pressió.**
:::

Es dibuixen dues caselles; a la del repòs, al costat de la molla, hi van les cinc connexions: 1 alimentació, 2 i 4 treball, 3 i 5 escapaments. A l'altre costat, el pilot 14, que uneix l'1 amb el 4. El símbol és funcional (ISO 1219-1): no diu si és de corredora o de seient. Si fos biestable, tindria pilot als dos costats i es quedaria en l'última posició: seria una memòria.

### 4 · Com regularies la velocitat d'un cilindre pneumàtic de doble efecte? Per què?

::: {custom-style="Clau"}
**▶ Amb estranguladors unidireccionals que frenin l'aire d'escapament, perquè el moviment és més uniforme.**
:::

Si s'estrangula l'entrada, l'aire s'ha de comprimir fins a vèncer el fregament i el cilindre avança a batzegades. Estrangulant la sortida, l'èmbol queda entre dues pressions i el moviment és més suau i controlat. L'antiretorn deixa entrar l'aire lliurement. En els cilindres de simple efecte només es pot estrangular l'entrada. En hidràulica, que no té aquest problema, es pot regular a l'entrada, a la sortida o en derivació.

## ![](img/icq_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com introduiries el principi de Pascal a 3r d'ESO?

::: {custom-style="Clau"}
**▶ Amb un braç hidràulic de xeringues: l'alumnat mesura forces i recorreguts i descobreix la relació d'àrees.**
:::

Dues xeringues de Ø 12 mm i Ø 20 mm unides amb un tub amb aigua. Amb un dinamòmetre veuen que la gran fa unes 2,8 vegades més força, $(20/12)^2$, i amb un regle, que es mou 2,8 vegades menys: es guanya força i es perd recorregut, com en una palanca. Després construeixen el braç (CE3, crit. 3.1) i, a 4t, passen al kit pneumàtic i a la simulació.

### 6 · Com atendries la diversitat a la situació d'aprenentatge?

::: {custom-style="Clau"}
**▶ Amb el DUA: símbols manipulables i simulador animat, rols al grup i lliuraments diversos.**
:::

Els símbols ISO en targetes que es poden muntar damunt la taula ajuden l'alumnat que té dificultats d'abstracció. El simulador mostra el flux en colors i permet provar sense por d'equivocar-se. Al grup hi ha rols rotatius (disseny, muntatge, càlcul i documentació), i el resultat es pot presentar per escrit, en vídeo o oralment. Per a l'alumnat avançat, la versió amb PLC i GRAFCET; per a l'alumnat NESE, els ajustaments del seu pla de suport individualitzat.

### 7 · Quines normes de seguretat posaries amb un kit pneumàtic?

::: {custom-style="Clau"}
**▶ Màxim 6 bar, mai no apuntar l'aire a ningú, tallar i purgar abans de tocar tubs, ulleres i mans fora del recorregut.**
:::

L'aire comprimit sembla inofensiu, però pot entrar a la pell, a les orelles o als ulls, i un tub que s'amolla fa cops de fuet. Cal una vàlvula de tall general a la vista, la unitat FRL ajustada i una revisió dels racords abans de començar. En hidràulica, només maquetes de baixa pressió i acumuladors descarregats. El marc és la Llei 31/1995, el RD 1215/1997 i les normes de l'aula-taller (temes 17-19).

## ![](img/icq_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 70) Si avui tot es fa amb PLC, per què ensenyar el mètode de cascada?

::: {custom-style="Clau"}
**▶ Perquè fa veure el problema dels senyals permanents, que és el mateix que resol el GRAFCET quan es programa.**
:::

La cascada obliga a pensar en estats: en cada moment només té aire la línia del grup actiu, i així una ordre no arriba quan no toca. El GRAFCET (IEC 60848) formalitza la mateixa idea amb etapes i transicions, i es programa al PLC en SFC (IEC 61131-3). A més, encara hi ha màquines de lògica pneumàtica pura en atmosferes explosives o sense electricitat. A l'aula, primer cascada i després PLC.

### 9 · (Tema 62) Quina relació hi ha entre les vàlvules i les portes lògiques?

::: {custom-style="Clau"}
**▶ Les vàlvules fan funcions lògiques amb pressió: la selectora és una O, la de simultaneïtat és una I i la 3/2 NO és una NO.**
:::

Un senyal de pressió és un 1 i l'absència de pressió, un 0. Amb una selectora, n'hi ha prou amb una entrada (O); amb la de simultaneïtat, calen totes dues (I); una 3/2 normalment oberta inverteix el senyal (NO); una 5/2 biestable és una memòria, com una bàscula RS. El mando bimanual d'una premsa és una funció I de seguretat. Per això les equacions lògiques del tema 62 es poden muntar amb vàlvules.

### 10 · (Temes 3 i 17) Què li diries a una empresa que vol estalviar energia a la instal·lació d'aire?

::: {custom-style="Clau"}
**▶ Que comenci per les fuites i per la pressió: l'aire comprimit és el ~10 % de l'electricitat industrial a la UE i se'n pot estalviar més del 30 %.**
:::

Cal detectar i reparar fuites, que sovint són el 20-30 % de l'aire (US DOE, 2004); baixar la pressió de la xarxa al mínim necessari; posar un compressor amb variador; recuperar la calor del compressor per escalfar aigua o naus, i eliminar usos inadequats, com bufar per netejar. Recorda que calen 7-8 kWh elèctrics per fer 1 kWh de treball amb aire. Per a posicionaments i cicles llargs, potser convé un actuador elèctric.

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** la servopneumàtica i els actuadors elèctrics, les illes de vàlvules amb IO-Link i la Indústria 4.0, la hidràulica dels avions (fly-by-wire) i la robòtica tova amb músculs pneumàtics.
:::
