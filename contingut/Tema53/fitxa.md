# Tema 53 · Fitxa de preguntes del tribunal

*10 preguntes probables (fins a 10 minuts) · Instal·lacions elèctriques en habitatges: elements i circuits característics*

::: {custom-style="Exemple"}
**Com respondre.** Primer, una frase de resposta directa. Després, una justificació amb una dada, una ITC o una fórmula. Per acabar, si escau, una connexió amb l'aula. Calcula uns 45-60 segons per resposta. Si no saps una xifra, dona l'ordre de magnitud i digues on la buscaries (normalment, a la ITC-BT-25 o a la guia tècnica del REBT).
:::

![Mapa de connexions: quina pregunta enllaça amb cada tema.](img/connexions.png){width=10.5cm}

## ![](img/ic_bombeta_F.png){height=0.5cm} A. Preguntes de contingut

### 1 · Quina diferència hi ha entre el PIA i el diferencial?

::: {custom-style="Clau"}
**▶ El PIA protegeix el cable contra sobrecàrregues i curtcircuits; el diferencial protegeix les persones contra les fuites a terra.**
:::

El PIA mesura **quant** corrent passa: si n'hi ha massa durant un temps, el bimetall dispara (sobrecàrrega), i si n'hi ha moltíssim, la bobina dispara en mil·lisegons (curtcircuit). El diferencial mesura si **el que va per la fase torna pel neutre**: si en falten 30 mA, és que se n'escapen cap a terra, potser a través d'una persona, i talla en menys de 0,3 s. Un no substitueix l'altre: en un defecte de 2 A a terra el PIA de 20 A no salta, i en un curtcircuit entre fase i neutre el diferencial no veu res.

### 2 · Per què el C3 té un PIA de 25 A i 6 mm², i el C1, de 10 A i 1,5 mm²?

::: {custom-style="Clau"}
**▶ Perquè el calibre del PIA depèn de la potència prevista del circuit i ha de ser més petit que el corrent admissible del cable: $I_b\le I_n\le I_z$.**
:::

La placa de cocció i el forn són els aparells de més potència de la casa (la ITC-BT-25 preveu 5.400 W per a C3), i això demana un corrent de l'ordre de 23 A. La il·luminació, en canvi, amb 30 punts de 200 W i factors de simultaneïtat i d'utilització baixos, no arriba a 10 A. La secció es tria perquè el cable aguanti el corrent sense escalfar-se (Joule, tema 54) i perquè la caiguda de tensió no passi del 3 %. Si es posés un PIA més gros en un cable prim, el cable es podria cremar sense que el PIA saltés: és l'error més perillós d'una reforma feta per un aficionat.

### 3 · Què és l'electrificació elevada i quan cal?

::: {custom-style="Clau"}
**▶ És el grau amb una previsió mínima de 9.200 W (IGA de 40 A) i circuits addicionals C6-C12, obligatori amb més de 160 m², calefacció o aire condicionat elèctrics, automatització o més aparells dels previstos.**
:::

La bàsica (5.750 W, 25 A) té cinc circuits. L'elevada hi afegeix els circuits que calguin: més il·luminació (C6) o més preses (C7), calefacció (C8), aire condicionat (C9), assecadora (C10), domòtica (C11) i circuits addicionals de cuina o rentadora (C12). A més, cal un diferencial per cada cinc circuits. Amb la bomba de calor i el cotxe elèctric (C13), cada vegada més habitatges nous són d'electrificació elevada: és la tendència de l'electrificació de l'habitatge.

### 4 · (Tema 42) Com comprovaries que la posada a terra i el diferencial funcionen?

::: {custom-style="Clau"}
**▶ La terra, amb un mesurador de resistència de terra (tel·luròmetre); el diferencial, amb el botó de prova i, de manera professional, amb un comprovador que injecta un corrent de fuga i mesura el temps de tall.**
:::

La resistència de terra ha de complir $R_a\,I_{\Delta n}\le 50$ V; amb 30 mA, menys de 1.667 Ω, tot i que a la pràctica es busquen valors de desenes d'ohms. El comprovador d'instal·lacions mesura també la continuïtat del conductor de protecció, l'aïllament (amb un megòhmmetre, a 500 V en CC) i el temps de disparament del diferencial a $I_{\Delta n}$ i a $5I_{\Delta n}$. El botó de prova només comprova el mecanisme, no la terra.

## ![](img/ic_alumnes_F.png){height=0.5cm} B. Preguntes de didàctica

### 5 · Com treballaries les instal·lacions de l'habitatge sense que l'alumnat toqui 230 V?

::: {custom-style="Clau"}
**▶ Amb maquetes a 12 V, simuladors i l'observació guiada del quadre de casa: el contingut és el mateix, i el risc, zero.**
:::

La SA «Electrifiquem un pis de Caldes» construeix una maqueta amb LED a 12 V, interruptors, commutada i creuament, i un fusible rearmable que fa de PIA. El funcionament del diferencial i del magnetotèrmic es veu amb vídeos, peces desmuntades sense connexió i simuladors (CADe SIMU, Tinkercad). A casa, l'alumnat només fotografia el quadre amb un adult i identifica els aparells. La normativa (RD 614/2001) diu que només un treballador qualificat treballa en tensió; aquesta és, en ella mateixa, una lliçó.

### 6 · (Tema 71) Com explicaries el risc elèctric i la seguretat?

::: {custom-style="Clau"}
**▶ El que fa mal és el corrent que passa pel cos i el temps que hi passa: per això la protecció es basa a limitar la tensió de contacte i a tallar en mil·lisegons.**
:::

Segons la IEC 60479, 0,5 mA es noten, uns 10 mA ja no et deixen anar i uns 30 mA durant un segon poden provocar fibril·lació. Amb la pell mullada la resistència del cos baixa i 230 V hi poden fer passar centenars de mil·liampers: per això el bany té volums. La resposta tècnica són els tres guardians (terra, diferencial i aïllament) i, per al treball, les cinc regles d'or: tallar, bloquejar, verificar l'absència de tensió, posar a terra i senyalitzar.

### 7 · Com atendries la diversitat i com avaluaries la SA?

::: {custom-style="Clau"}
**▶ DUA (plànol base, símbols en fitxes, simulador com a alternativa a la maqueta i rols) i avaluació formativa amb rúbrica del projecte i la maqueta com a prova real.**
:::

L'alumnat amb dificultats parteix d'un plànol amb els punts ja situats i fa l'esquema amb fitxes de símbols; qui va més avançat calcula un C2 amb $P=n\,P_a\,F_s\,F_u$ o hi afegeix un C13. Els rols (dissenyador, calculista, muntador i comunicador) roten. Avaluaria amb el diari de taller, la rúbrica i la coavaluació. La prova objectiva és que la maqueta s'encengui des dels llocs previstos i que el «PIA» salti en un curtcircuit provocat. L'alumnat NESE té el seu pla de suport.

## ![](img/ic_xarxa_F.png){height=0.5cm} C. Preguntes de connexió amb altres temes

### 8 · (Tema 54) Per què la caiguda de tensió limita la longitud d'un circuit?

::: {custom-style="Clau"}
**▶ Perquè el cable té resistència, $R=\rho\,2L/S$, i la caiguda $\Delta U=R\,I$ creix amb la longitud: com més lluny, més secció.**
:::

En monofàsic el corrent fa el camí d'anada i tornada, per això hi ha el factor 2: $\Delta U=2LI\cos\varphi/(\gamma S)$. A l'exemple del dossier, 18 m amb 15 A i 4 mm² donen 2,81 V (1,22 %). El REBT limita la caiguda a l'interior al 3 % perquè els aparells rebin prou tensió i perquè la caiguda és potència perduda en forma de calor ($I^2R$). Amb γ = 48 per al coure calent (70 °C) en lloc de 56 (20 °C), el càlcul queda del costat de la seguretat: és la llei d'Ohm i la dependència de la resistivitat amb la temperatura, totes dues del tema 54.

### 9 · (Temes 1-2) Què canvia a la instal·lació d'un habitatge amb autoconsum?

::: {custom-style="Clau"}
**▶ Passa a ser una instal·lació generadora (ITC-BT-40, RD 244/2019): hi ha un tram en continu, un inversor i el comptador mesura en els dos sentits.**
:::

Les plaques donen corrent continu, que l'inversor converteix en altern sincronitzat amb la xarxa. Cal una protecció específica per al tram de continu (l'arc no s'apaga sol perquè el corrent no passa per zero), proteccions de l'inversor i, si hi ha excedents, un comptador bidireccional. A Espanya hi havia 9.590 MW d'autoconsum a finals del 2025, el 4,1 % de la demanda (APPA, 2026). Per això la revisió del REBT preveu una ITC-BT-53 per a les instal·lacions de corrent continu.

### 10 · (Tema 56) Per què salta l'ICP i què té a veure amb la potència contractada?

::: {custom-style="Clau"}
**▶ Perquè es supera la potència contractada (en kW): avui el limitador és dins del comptador digital i talla quan la suma de potències actives la supera durant uns segons.**
:::

La potència contractada (per exemple, 4,6 kW, que són 20 A a 230 V) és un terme fix de la factura; la prevista (5.750 W) és la capacitat de la instal·lació. Si s'encenen alhora el forn, la rentadora i una estufa, la potència supera la contractada i el comptador talla; es rearma sol o pujant l'IGA. Amb motors (càrrega inductiva), el corrent és més gran per a la mateixa potència activa, $I=P/(U\cos\varphi)$: d'aquí la importància del factor de potència (tema 56).

::: {custom-style="Memoria"}
**◆ Comodí («Què hi afegiries?»):** la revisió del REBT (diferencial tipus A i ITC-BT-53 de corrent continu), el C13 per al vehicle elèctric, la domòtica i la gestió de càrregues i les instal·lacions antigues sense terra (debat sobre pobresa energètica a batxillerat).
:::
