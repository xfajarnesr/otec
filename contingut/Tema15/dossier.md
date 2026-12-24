# Tema 15 · Dossier de consulta

*Tècniques de planificació, organització i seguiment de la producció. La planificació tècnica en l'àmbit escolar · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Alerta"}
**⚠ Versió curta (unes 3.000 paraules): si trio aquest tema per aprofundir-hi, s'ha de desenvolupar més, fins a 5.000 paraules com a mínim, i cal fer-ne la fitxa del tribunal**
:::

::: {custom-style="Exemple"}
**Com fer-lo servir.** Es llegeix en 20 minuts. Els quadres **blaus ★** són imprescindibles; els **grocs ◆**, per recordar; els **vermells ⚠**, errors que no has de dir. Aquí s'explica com s'**ordena la feina en el temps**. Els tipus de procés i l'OEE són al tema 10, Taylor i Toyota al 7, i l'empresa, els diners i les compres al 16.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre: «pensa, xarxa, peça, mira, aula».** **Pensa** (què i quant) → **xarxa** (Gantt i PERT: quan) → **peça** (MRP i JIT: amb què) → **mira** (seguiment: com va) → **aula** (el mateix, amb alumnes).
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *un pla serveix per saber què has de moure quan alguna cosa falla.* Planificar no és endevinar el futur. És decidir l'ordre, saber quines tasques no tenen marge i mirar sovint si anem bé.
:::

Tota producció ha de respondre quatre preguntes: **què i quant** es fa, **quan**, **amb què** i **com va**. Les dues primeres són planificació i programació; la tercera, organització dels materials i de les màquines; la quarta, seguiment. El títol oficial hi afegeix l'escola, i amb raó: un equip de 3r d'ESO que ha d'acabar un prototip en vuit sessions té exactament el mateix problema que un taller amb una comanda, només que a una altra escala.

El tema val per a qualsevol sector. Una obra, un hospital o una nit d'estrena també tenen tasques que depenen les unes de les altres, recursos escassos i una data que no es mou.

# ![](img/ic_calendari_D.png){height=0.55cm} 2 · Planificar, organitzar i programar ★

::: {custom-style="Clau"}
**★ En una línia:** es planifica **de lluny a prop**. Com més s'acosta la data, més detall té el pla i menys es pot canviar.
:::

## 2.1 Els nivells del pla

![](img/nivells.png){width=16.5cm}

El **pla estratègic** decideix productes, fàbriques i inversions. El **pla agregat** treballa amb famílies de producte i mesos: quanta gent cal i si convé acumular estoc abans de la temporada alta. El **pla mestre** (MPS) ja diu quantes unitats de cada producte acabat surten cada setmana. D'aquí es calculen els **components** i, finalment, les **ordres** que arriben a cada màquina.

**Planificar** i **programar** no són sinònims. El pla diu *què, quant i en quin termini*. El programa diu *qui, en quina màquina i a quina hora*. **Organitzar** és fer-ho possible: repartir la feina, preparar els mitjans i deixar clar qui respon de què.

## 2.2 Càrrega i capacitat

Cap programa no val res si la feina no cap a les màquines. La **capacitat** és el temps realment disponible i la **càrrega**, el temps que demanen les ordres. Un centre de mecanitzat que treballa 16 h al dia, cinc dies, i que està disponible el 85 % del temps té $16\cdot5\cdot0{,}85=68$ h setmanals. Si ha de fer 900 peces de 4 minuts, més 3 h de preparacions, la càrrega és $\dfrac{900\cdot4}{60}+3=63$ h. L'ocupació és $\dfrac{63}{68}=93$ %: hi cap, però qualsevol avaria l'endarrereix.

Quan la càrrega passa del 100 % hi ha quatre sortides: hores extres, subcontractar, moure ordres a una altra setmana o renegociar el termini. La màquina més carregada és el **coll d'ampolla**, i és la que mana. La **teoria de les restriccions** (Goldratt, 1984) ho resumeix així: una hora perduda al coll és una hora perduda per a tota la fàbrica; una hora guanyada fora del coll no serveix de res.

El programa es pot fer **endavant**, començant avui i mirant quan s'acaba, o **enrere**, partint de la data de lliurament per saber l'últim dia que es pot començar.

# ![](img/ic_nodes_D.png){height=0.55cm} 3 · Gantt i PERT: ordenar el temps ★

::: {custom-style="Clau"}
**★ En una línia:** el **Gantt** ensenya **quan** es fa cada tasca; el **PERT** ensenya **de què depèn** i quines no es poden endarrerir. No competeixen: amb la xarxa es calcula i amb les barres es comunica.
:::

## 3.1 El diagrama de Gantt

És un gràfic amb les tasques a les files i el calendari a les columnes. Cada barra comença i acaba quan toca, i es va omplint a mesura que la feina avança. **Henry Gantt**, col·laborador de Taylor, el va popularitzar entre el 1910 i el 1915. L'enginyer polonès **Karol Adamiecki** n'havia ideat un de semblant el 1896, però el va publicar tard i en polonès.

El seu punt fort és que l'entén tothom. El feble és que, en la versió clàssica, **no diu per què** una tasca va després d'una altra. Els programes actuals ho arreglen dibuixant-hi fletxes.

## 3.2 PERT i CPM

A finals dels anys cinquanta van néixer gairebé alhora dos mètodes de xarxa. El **CPM** (*Critical Path Method*, 1957) és de DuPont i Remington Rand, per a aturades de plantes químiques: durades conegudes i interès pel cost. El **PERT** (*Program Evaluation and Review Technique*, 1958) és de la marina dels Estats Units, per al míssil Polaris: durades incertes i probabilitats. Avui es fan servir junts.

El càlcul té tres passos:

1. **Cap endavant.** L'inici més aviat d'una tasca és el final més tardà de les que la precedeixen: $ES=\max(EF_{prec})$ i $EF=ES+d$.
2. **Cap enrere.** El final més tard és l'inici més primerenc de les que la segueixen: $LF=\min(LS_{seg})$ i $LS=LF-d$.
3. **Marge.** $M=LS-ES$. Les tasques amb marge zero formen el **camí crític**, que és el **més llarg** de la xarxa i fixa la durada mínima.

Quan la durada és incerta, el PERT demana tres estimacions, optimista ($a$), més probable ($m$) i pessimista ($b$), i en treu una mitjana i una desviació:

$$t_e=\frac{a+4m+b}{6} \;;\;\; \sigma=\frac{b-a}{6}$$

La xarxa es pot dibuixar amb les tasques a les **fletxes** (el PERT original, que de vegades necessita tasques fictícies) o als **nodes** (el mètode de **Roy**, dels potencials). La majoria de programes actuals fan servir els nodes, i és la notació d'aquest tema.

::: {custom-style="Alerta"}
**⚠ No diguis** que el camí crític és el més curt, el més difícil ni el més important. És el **més llarg en temps**. I pot canviar: si una tasca amb poc marge s'endarrereix prou, passa a ser crítica.
:::

# ![](img/ic_contenidor_D.png){height=0.55cm} 4 · MRP i JIT: ordenar els materials ★

::: {custom-style="Clau"}
**★ En una línia:** el **MRP** calcula què caldrà i **empeny**; el **JIT** espera que algú ho demani i **estira**. El primer necessita bones dades; el segon, processos estables.
:::

## 4.1 MRP: calcular enrere

El **MRP** (*Material Requirements Planning*) el va desenvolupar Joseph Orlicky a IBM als anys seixanta. Parteix d'una distinció: la **demanda independent** (taules que comprarà el client) s'ha de preveure; la **dependent** (potes, tacs, cargols) es **calcula**. Necessita tres dades: el **pla mestre**, la **llista de materials** en forma d'arbre i l'**estoc**, amb els terminis de cada proveïdor.

$$\text{Necessitat neta}=\text{necessitat bruta}-\text{estoc disponible}-\text{comandes pendents}$$

![](img/materials.png){width=16.5cm}

En l'exemple de la figura, 40 taules demanen 160 tacs. N'hi ha 50 al magatzem i en falten 110. Si el proveïdor només en serveix capses de 100, se'n demanen 200, i si triga 5 dies, la comanda surt 5 dies abans que calguin. El programa ho repeteix per a cada component i per a cada setmana.

El MRP inicial no mirava si la fàbrica tenia prou capacitat. El **MRP II** hi va afegir les màquines, les persones i els costos, i l'**ERP** ho va estendre a tota l'empresa. La limitació és sempre la mateixa: si l'inventari o els terminis són falsos, el resultat també.

## 4.2 JIT: només el que es demana

El **just a temps** (tema 7) produeix el que cal, quan cal i en la quantitat que cal. El que interessa aquí és com es **programa**: no hi ha una ordre central per a cada lloc. Només es programa el muntatge final, i cada procés reposa el que el següent li ha pres. El permís per fabricar és una targeta, el **kanban**, i el nombre de targetes limita l'estoc:

$$N=\frac{D\cdot T\,(1+\alpha)}{C}$$

amb $D$ la demanda per hora, $T$ el temps de reposició, $\alpha$ el coixí de seguretat i $C$ les peces per contenidor. Amb 60 peces per hora, mitja hora de reposició, un 20 % de coixí i contenidors de 10, $N=3{,}6$: calen **4 targetes**. Si se'n treu una, els problemes amagats surten a la llum.

| | MRP (empènyer) | JIT (estirar) |
|----------------|------------------------------|------------------------------|
| **Qui mou la feina** | El pla, des de l'oficina | El consum del lloc següent |
| **Va bé per a** | Molta varietat, terminis llargs, comandes grans | Demanda regular i producció repetitiva |
| **Estoc** | Calculat, amb coixí | Mínim i visible |
| **Es trenca si** | Les dades són dolentes | Falla un proveïdor o un transport |

A la pràctica es combinen: MRP per a les compres a llarg termini i kanban dins del taller.

::: {custom-style="Alerta"}
**⚠ No diguis** que el JIT és «no tenir estoc». És tenir-ne **poc i controlat**. La pandèmia i la falta de xips del 2021 van fer que moltes empreses tornessin a guardar coixins de les peces difícils d'aconseguir.
:::

# ![](img/ic_ull_D.png){height=0.55cm} 5 · Seguiment: saber com va ★

::: {custom-style="Clau"}
**★ En una línia:** fer seguiment és **comparar** el que ha passat amb el pla i **actuar** a temps. Sense la segona part, només és omplir taules.
:::

Els manuals clàssics el divideixen en tres accions. El **llançament** autoritza la feina: comprova que hi ha material, eina, plànol i persona, i obre l'ordre. La **impulsió** vigila que es compleixi el programa, sobretot al coll d'ampolla. La **correcció** recupera el retard: reforçar, subcontractar, canviar prioritats o parlar amb el client.

Les eines van del més simple al més automàtic:

- **Tauler visual** amb tres columnes: *per fer, en curs, fet*. La regla que el fa funcionar és **limitar les tasques en curs**.
- **Reunió curta** cada dia, dempeus, davant del tauler.
- **Gantt de seguiment**, amb la barra real sota la prevista i una línia que marca avui.
- **Indicadors**: percentatge de comandes lliurades a temps, peces defectuoses, estoc en curs i OEE (tema 10).
- **MES** (*Manufacturing Execution System*): les màquines envien les dades soles i el pla es corregeix gairebé en temps real.

Per als projectes hi ha una eina molt útil, el **valor guanyat**, que ajunta temps i diners. Imagina una comanda de 8.000 €. Avui el pla diu que se n'hauria d'haver fet el 50 % ($PV=4.000$ €), se n'ha fet el 40 % ($EV=3.200$ €) i s'han gastat 3.600 € ($AC$):

$$SPI=\frac{EV}{PV}=\frac{3200}{4000}=0{,}80 \;;\;\; CPI=\frac{EV}{AC}=\frac{3200}{3600}=0{,}89$$

Els dos índexs són inferiors a 1: es va **tard** i **car**. Si no canvia res, la comanda acabarà costant $\dfrac{8000\cdot3600}{3200}=9.000$ €. Fixa't que, mirant només la despesa, semblaria que s'estan estalviant 400 €.

::: {custom-style="Memoria"}
**◆ El verb de cada eina.** Gantt **ensenya**, PERT **calcula**, MRP **empeny**, kanban **estira**, el tauler **avisa**.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 6 · Exemple resolt: 40 taules i una data ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un taller rep una comanda de 40 taules d'aula. Tasques (durada en dies laborables; entre parèntesis, les precedents): **A** Plànols i llista de materials 4 (cap); **B** Compra de tub i taulers 6 (A); **C** Fer l'utillatge de soldadura 3 (A); **D** Tallar i soldar estructures 5 (B, C); **E** Tallar i cantejar sobres 4 (B); **F** Pintura 3 (D); **G** Muntatge i embalatge 2 (E, F); **H** Revisió i lliurament 1 (G). (a) Durada, camí crític i marges. (b) El client les vol en 23 dies: quina probabilitat hi ha de complir? (c) El proveïdor ofereix servir en 4 dies en comptes de 6 per 90 €. Val la pena?
:::

**(a)** Cap endavant: A 0-4, B 4-10, C 4-7. D espera B i C, i va de 10 a 15; E, de 10 a 14; F, de 15 a 18. G espera E i F: 18-20. H: 20-21. **Durada mínima: 21 dies.** Cap enrere, C pot acabar el dia 10 i E, el 18: $M_C=3$ dies i $M_E=4$ dies. La resta no té marge. **Camí crític: A-B-D-F-G-H.**

![](img/xarxa.png){width=16cm}

**(b)** Estimacions ($a$, $m$, $b$) de les tasques crítiques: A (3, 4, 5), B (4, 5, 12), D (4, 5, 6), F (2, 3, 4), G (1, 2, 3) i H (1, 1, 1). Les mitjanes sumen 21 dies. Se sumen les **variàncies**, no les desviacions:

$$\sigma^2=4\cdot\left(\frac{2}{6}\right)^2+\left(\frac{8}{6}\right)^2=2{,}22 \;;\;\; \sigma=1{,}49\;\text{dies} \;;\;\; z=\frac{23-21}{1{,}49}=1{,}34$$

A la taula normal, $P(T\le23)=0{,}91$: un **91 %**. Prometre 21 dies seria jugar-s'ho a cara o creu, un 50 %. Per tenir un 95 % cal $21+1{,}645\cdot1{,}49=23{,}5$, és a dir, 24 dies. El càlcul suposa que les durades són independents i que només compta el camí crític, i per això és una mica optimista.

**(c)** Amb B de 4 dies, la durada baixa a **19 dies** i el camí crític no canvia, però C es queda amb un sol dia de marge. Són 45 € per dia guanyat i, sobretot, s'ataca la tasca més incerta: B aporta el 80 % de la variància ($1{,}78$ de $2{,}22$).

::: {custom-style="Clau"}
**★ Conclusió:** pagar per accelerar els sobres (E) no hauria servit de res, perquè té quatre dies de marge. El PERT no diu només quan s'acaba: diu **on val la pena posar els diners** i quina data es pot prometre.
:::

**Variant per a l'ESO.** Només l'apartat (a), amb targetes i llana a la paret: cada tasca és un paper i cada dependència, un fil. El camí més llarg es troba resseguint-lo amb el dit.

**Variant de batxillerat.** Amb un full de càlcul i nombres aleatoris se simulen 1.000 projectes i es compara el percentatge que acaba en 23 dies amb el 91 % teòric.

# ![](img/ic_rellotge_D.png){height=0.55cm} 7 · La planificació avui en xifres

| Dada | Valor | Font (any) |
|--------------------------------|------------------------------|-------------------------|
| Empreses de la UE amb ERP, 2025 | **41 %** de les petites, **89 %** de les grans | Eurostat (2026) |
| Empreses de la UE amb algun programari de gestió, 2025 | **53 %**; Espanya, 66 % | Eurostat (2026) |
| Empreses de la UE que fan servir IA, 2025 | 17 % de les petites, **55 %** de les grans | Eurostat (2025) |

La planificació digital és normal a les empreses grans i encara no ho és a les petites. La IA comença a servir per preveure la demanda i per proposar programes, però la decisió continua sent de qui coneix el taller.

# ![](img/ic_llapis_D.png){height=0.55cm} 8 · La planificació tècnica a l'escola ★

::: {custom-style="Clau"}
**★ En una línia:** a l'aula es planifica amb les mateixes eines, però el resultat important no és l'objecte: és que l'alumnat **aprengui a preveure**.
:::

Dins del procés tecnològic, la planificació va entre el disseny i la construcció (tema 10; les idees es trien abans, amb les eines del 14). Hi conviuen **dos plans**: el del professorat, que quadra sessions, espais i màquines (tema 71), i el de l'equip, que és el que s'avalua.

| Indústria | Aula-taller | Document de l'alumnat |
|----------------|--------------------------|------------------------------|
| Pla mestre | Data de presentació i fites | Calendari del projecte |
| Llista de materials | Peces del disseny | Especejament i pressupost |
| Full de ruta | Ordre d'operacions, eina i temps | Full de procés |
| Càrrega de màquina | Torns de trepant o d'impressora 3D | Graella de reserva |
| Seguiment | Tauler i diari | Tauler *per fer, en curs, fet* |

**Progressió.** A 1r, ordenar les operacions i assignar responsables. A 2n i 3r, un Gantt senzill amb full de càlcul i un pressupost. A 4t, dependències, marges i tauler amb límit de tasques. A batxillerat, PERT amb probabilitats.

Hi ha tres errors habituals. El **Gantt decoratiu**, fet l'últim dia per entregar-lo: s'evita revisant-lo a cada sessió. L'**optimisme**, perquè tothom creu que anirà més de pressa del que va: s'evita comparant sempre el temps previst amb el real. I **la persona que ho fa tot**: s'evita posant un nom a cada targeta.

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

| Etapa i matèria | Competència i criteri | Sabers |
|--------------------|--------------------------------|--------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE2**, crit. 2.2: planificar i organitzar temps, materials, eines i tasques. **CE3**, crit. 3.2: avaluar el resultat | Bloc *Procés de resolució de problemes i de projectes* |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.2 i 1.3: gestió col·laborativa i iterativa de projectes | Estratègies de gestió de projectes col·laboratius |
| **Tecnologia i Enginyeria I** (Decret 171/2022) | **CE1**, crit. 1.2 i 1.3: coordinació de projectes. **CE2**, crit. 2.1: control de qualitat | Bloc *Projectes de recerca i desenvolupament* |

::: {custom-style="Clau"}
**★ Mini situació d'aprenentatge: «Portes obertes en deu dies» (3r d'ESO, 6 sessions).** D'aquí a deu dies lectius l'institut obre les portes i Tecnologia ha de tenir a punt cinc estands. Què hem de fer, en quin ordre i què no es pot endarrerir ni un dia?
:::

![](img/sa_fases.png){width=16.5cm}

Cada equip s'encarrega d'un estand. Escriu les tasques en targetes, les uneix amb llana i troba el camí més llarg. Després passa el pla a un full de càlcul. A mitja feina, el professor llegeix un **imprevist** («la impressora 3D no funciona fins dijous») i cada equip ha de refer el pla en deu minuts. És el moment en què es veu si el pla servia.

**Avaluació:** rúbrica del criteri 2.2 (tasques completes, dependències correctes, repartiment equilibrat i reacció a l'imprevist), Gantt previst i real de costat, i una pregunta individual: «quina tasca vas calcular pitjor, i per què?». No es qualifica qui acaba abans. **DUA:** targetes amb pictogrames, plantilla amb dependències ja dibuixades per a qui ho necessiti i explicació oral o en vídeo. **Context local:** les famílies que visiten el centre a Caldes de Montbui són públic de veritat.

::: {custom-style="Alerta"}
**⚠ Seguretat:** les presses són un risc. El muntatge es planifica amb marge, ningú no puja a taules ni cadires, els cables no creuen els passos i les sortides queden lliures. Les màquines es fan servir en torns i amb supervisió, també l'última tarda.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Planificar és mirar lluny i anar-s'hi acostant. El **Gantt** ensenya el temps, el **PERT** en descobreix el camí crític, el **MRP** i el **JIT** fan arribar els materials i el **seguiment** corregeix. A l'escola, les mateixes eines ensenyen una cosa que serveix tota la vida: saber quina feina no pot esperar.
:::

Connecta amb els temes 7 (organització del treball), 10 (producció i projecte), 14 (idees), 16 (recursos de l'empresa) i 71 (treballs pràctics).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Eurostat, «Larger enterprises used more e-business apps in 2025» (20/05/2026; la xifra d'Espanya, a través de *The Brussels Times*) · Eurostat, *Use of artificial intelligence in enterprises* (dades extretes el desembre del 2025).

**Currículum:** Decret 175/2022 (ESO) i Decret 171/2022 (batxillerat), modificat pel Decret 103/2026.

**Llibres:** Heizer i Render, *Dirección de la producción y de operaciones* (Pearson) · Orlicky, *Material Requirements Planning* (1975) · Ohno, *El sistema de producción Toyota* (1988) · Goldratt i Cox, *La meta* (1984).

**Material base:** Oposinet T6/Tema 15, contrastat amb T2 i T5. L'exemple resolt i els càlculs són propis.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annex: errors dels temaris antics

| El temari diu | El correcte |
|-----------------------------------|-----------------------------------------|
| El temps per fer la feina ha de ser «igual o superior» al termini de lliurament (T2, T6) | És al revés: el **termini** ha de ser igual o superior al temps de feina |
| $T_e$ és «el menor temps possible» d'una tasca (T2) | És una **mitjana ponderada**; el menor temps és l'optimista |
| «Temps mitjà o més probable» (T2, T6) | Són coses diferents: el més probable és la **moda**; la mitjana és $t_e$ |
| Els Gantt són del 1918 (T6) | Es van difondre entre el 1910 i el 1915; Adamiecki, el 1896 |
| «Sistema Kamban» (T6) | S'escriu **kanban** |

# ![](img/ic_diana_D.png){height=0.55cm} 13 · Què cal ampliar si trio aquest tema

1. **Taula completa d'un MRP:** cinc setmanes, tres nivells d'arbre, mides de lot i terminis, resolta pas a pas.
2. **PERT avançat:** marge lliure i marge total, acceleració al mínim cost amb tres o quatre tasques, i anivellament de recursos quan dues tasques volen la mateixa persona.
3. **Seqüenciació de màquines:** regles FIFO, termini més proper i temps més curt, i la regla de Johnson per a dues màquines, amb un exemple.
4. **Mètodes àgils:** Scrum i tauler kanban, comparats amb la planificació clàssica, i quan va bé cadascun.
5. **Cas real d'una empresa del Vallès** amb MES o ERP, i un segon exemple d'aula amb les hores de la impressora 3D.
6. **Fitxa del tribunal** i 3 preguntes treballades: Gantt o PERT, MRP o JIT, i com s'avalua la planificació d'un equip.
