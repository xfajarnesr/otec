# Tema 46 · Dossier de consulta

*Mecanismes de retenció, acoblament i lubricació d'eixos · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 35 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar. Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Les relacions de transmissió i els rendiments són al tema 45, i la torsió, al 43. Aquí només s'afegeix una cosa nova: què li cal a un eix per treballar.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: quatre verbs i quatre colors.** **ATURA** (vermell: frens i trinquets), **UNEIX** (blau: acoblaments i embragatges), **AGUANTA** (verd: coixinets i rodaments) i **LLISCA** (groc: lubricació). Si et quedes en blanc, pensa en una bicicleta i ves de la mà al terra: la maneta frena, el pinyó lliure uneix quan pedales, la boixa aguanta la roda i l'oli fa lliscar la cadena.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bici_D.png){height=0.55cm} 1 · Introducció: què li cal a un eix ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *fer girar un eix és fàcil; el que costa és tot el que l'envolta.* Cal poder-lo **aturar**, **unir-lo** al següent, **aguantar-lo** al seu lloc i fer que **llisqui** sense gastar-se. I tot plegat va d'una sola força, el **fregament**: la volem tota en un fre i gens en un rodament.
:::

El 1854, a Nova York, Elisha Otis es va fer pujar en una plataforma davant del públic d'una exposició i va manar tallar la corda. La plataforma va baixar uns dits i es va quedar clavada: unes ungles s'havien encaixat a les guies dentades. Aquell dia no es va inventar l'ascensor, que ja existia. Es va inventar la confiança per pujar-hi. I la peça que la donava era un **mecanisme de retenció**.

## 1.1 Eix, arbre i les seves companyies

En el llenguatge de cada dia en diem «eix» de tot, però en mecànica es distingeixen dues peces:

- **Eix**: només **sosté** peces que giren. Treballa a flexió i pot estar quiet (l'eix de la roda davantera d'una bicicleta).
- **Arbre**: a més de sostenir, **transmet parell**. Treballa a flexió i a torsió, i sempre gira (l'arbre d'un motor o el d'una caixa de canvis).

El títol del tema parla d'eixos, i el farem servir en sentit ampli. Però convé dir la diferència al tribunal en la primera frase, perquè demostra ofici.

![](img/mapa.png){width=16.5cm}

La imatge és el mapa del tema: una màquina senzilla amb un motor, dos trams d'arbre i una càrrega. L'**acoblament** uneix els dos trams per sempre, i l'**embragatge**, a estones. Els **rodaments** aguanten l'arbre, el **fre** l'atura i el **lubricant** arriba on hi ha contacte. Si en falta un, la màquina no funciona, o no funciona gaire temps.

## 1.2 La bicicleta ho té tot

![](img/bici.png){width=16.5cm}

És el millor exemple per començar una classe, perquè tothom n'ha vist una i perquè es pot desmuntar amb quatre eines. El pinyó lliure és especialment interessant, perquè fa dues feines. Quan pedales, **uneix** el pinyó amb la roda. Quan deixes de pedalar, els separa, i el clic-clic que sents és un trinquet.

**D'on ve tot això.** Leonardo da Vinci ja dibuixava boles entre superfícies que giren. El 1794, el fabricant de ferro gal·lès Philip Vaughan va patentar un eix de carro amb un anell de boles. El 1883, a Schweinfurt, Friedrich Fischer va aconseguir polir boles d'acer totes iguals, i d'aquí neix la indústria del rodament. Aquell mateix any, a Londres, Beauchamp Tower va descobrir per accident com funciona l'oli (apartat 6). I el 1907, el suec Sven Wingquist va inventar el rodament que s'alinea sol i va fundar SKF.

# ![](img/ic_fre_D.png){height=0.55cm} 2 · ATURA: frens i trinquets ★

::: {custom-style="Clau"}
**★ En una línia:** un fre és una màquina de fer calor. Converteix l'energia cinètica en energia tèrmica amb el fregament, i el seu parell és $T=\mu\,N\,r$ per cada cara que frega. El **trinquet**, en canvi, no gasta res: deixa girar en un sentit i bloqueja l'altre.
:::

## 2.1 Què fa un fre

Hi ha tres feines diferents i val la pena separar-les. **Aturar** una massa que es mou: el fre absorbeix $E=\frac{1}{2}mv^2$. **Retenir** en una baixada: el fre dissipa de manera contínua l'energia potencial, $mgh$. I **mantenir** quiet: no es dissipa res, només cal prou força. Un fre que va bé per a l'última feina es pot cremar amb la segona.

El **parell de frenada** d'un fre de disc amb dues pastilles és:

$$T=2\,\mu\,N\,r_m$$

on $\mu$ és el coeficient de fregament (entre 0,3 i 0,45 en materials de fre), $N$ la força amb què prem cada pastilla i $r_m$ el radi mitjà on actuen. Només hi ha tres maneres de frenar més: un material que fregui més, prémer més fort o un disc més gran. Fixa't que **la superfície de la pastilla no surt a la fórmula**. Una pastilla més gran no frena més: es gasta menys i s'escalfa menys, perquè reparteix la pressió, $p=N/S$.

## 2.2 Els quatre frens que cal saber dibuixar

![](img/frens.png){width=16.5cm}

**Disc.** Una pinça prem dues pastilles contra un disc que gira amb l'eix. La pinça pot ser **fixa**, amb pistons a banda i banda, o **flotant**, amb pistons en un sol costat: quan el pistó empeny una pastilla, la reacció arrossega la pinça i prem l'altra. Es refreda bé, perquè el disc és a l'aire, i els discos ventilats tenen canals per dins. És el fre dels cotxes, les motos i cada cop més bicicletes.

**Tambor i sabates.** Dues sabates s'obren i premen per dins un tambor que gira. Té un avantatge curiós: a la sabata que mira cap al sentit de gir, el fregament l'estira encara més cap al tambor. És l'efecte **autoenergitzant**, i fa que calgui menys força al pedal. També està protegit de l'aigua i la pols. Però la calor queda a dins, i per això perd eficàcia abans. També hi ha **sabates exteriors**, que pincen una roda per fora, típiques de grues i muntacàrregues.

**Cinta.** Una cinta abraça un tambor i, en tensar-la, l'atura. Aquí el fregament s'acumula al llarg de l'angle abraçat, i la relació entre les dues tensions creix de manera exponencial:

$$\frac{T_1}{T_2}=e^{\mu\theta}\;;\;\;T=(T_1-T_2)\,r$$

Amb $\mu=0{,}3$ i tres quarts de volta, la tensió es multiplica per 4,1. Amb tres voltes senceres, per 286. Per això un mariner pot aguantar un vaixell amb una corda enrotllada a un noray. És un exemple magnífic per a la funció exponencial a batxillerat, i es pot provar a classe amb una corda, un tub i un dinamòmetre.

**Corrents paràsits (de Foucault).** Un disc metàl·lic gira entre imants o electroimants. S'hi indueixen corrents que creen un camp contrari, i el disc es frena **sense que res no el toqui**. No hi ha desgast, però té un límit important: si no hi ha velocitat, no hi ha força. Per això retarda, però no pot deixar una màquina quieta. S'utilitza en camions i autocars (el **ralentidor**), en trens i en atraccions de caiguda lliure.

::: {custom-style="Alerta"}
**⚠ El ralentidor no substitueix el fre.** Alleugereix els frens de fricció en les baixades llargues, però per parar del tot cal un fre que toqui. El mateix passa amb el fre motor i amb el fre regeneratiu a baixa velocitat.
:::

## 2.3 El problema de la calor

Si un fre treballa massa estona, el coeficient de fregament baixa de cop. És el **fading** o esvaïment. El conductor trepitja amb la mateixa força i el cotxe frena menys. Hi ha un segon perill en els frens hidràulics: si el líquid bull, es formen bombolles, i les bombolles es comprimeixen. El pedal s'enfonsa sense resistència. Com que el líquid de frens habitual absorbeix humitat de l'aire i això li abaixa el punt d'ebullició, **s'ha de canviar cada pocs anys encara que no en falti**.

**Els materials.** El 1897, l'anglès Herbert Frood va començar a fer folres per a frens de carro, i la seva marca, *Ferodo*, és un joc amb les lletres del seu cognom. Durant dècades aquests folres van portar **amiant**, que aguanta molt bé la calor però provoca càncer quan se'n respiren les fibres. A Espanya se'n va prohibir l'ús amb l'Ordre de 7 de desembre de 2001, que aplicava la Directiva 1999/77/CE. Avui les pastilles són barreges de resina, fibres, partícules metàl·liques, grafit i abrasius, o bé **sinteritzades** (pols metàl·lica premsada en calent), i el disc sol ser de fosa grisa.

## 2.4 Com s'acciona, i què passa si falla

L'accionament pot ser **mecànic** (cable, palanca, lleva), **hidràulic** (principi de Pascal, tema 61: la mateixa pressió multiplica la força segons la superfície dels pistons), **pneumàtic** (camions i trens), **elèctric** o combinat. El **servofre** ajuda el conductor: tradicionalment aprofita el buit de l'admissió del motor, i en els cotxes elèctrics ho fa un motor elèctric, perquè no hi ha admissió.

La pregunta que separa una bona exposició d'un catàleg és aquesta: **i si es talla l'energia?** En una bicicleta, si es trenca el cable, no hi ha fre. En un ascensor o una grua això és inacceptable. Per això hi ha **frens negatius** o de seguretat: unes molles frenen sempre, i cal energia per **alliberar-los**. Un electroimant els obre mentre hi ha corrent. Si marxa la llum, la màquina es queda clavada. Els camions fan el mateix amb l'aire: si es trenca un tub, les molles frenen.

::: {custom-style="Memoria"}
**◆ La regla de la seguretat:** el fre bo és el que no necessita res per frenar. L'energia s'ha de gastar per **deixar anar**, no per aturar. És la mateixa lògica que la parada d'emergència amb contacte normalment tancat (tema 59).
:::

## 2.5 Trinquets, rodes lliures i retenció axial

![](img/trinquet.png){width=16.5cm}

El **trinquet** és una roda amb dents inclinades i una ungla (o gallet) que hi cau, per pes o per molla. En un sentit, l'ungla rellisca per sobre de cada dent. En l'altre, topa amb la cara recta i bloqueja. El trobes en cabrestants, claus de carraca, brides de plàstic i cinturons de seguretat. Fa soroll i només pot aturar-se en posicions fixes: amb 12 dents, cada 30°.

La **roda lliure de rodets** fa el mateix sense dents. Uns rodets, empesos per petites molles, queden en un espai que s'estreny. En un sentit roden cap a la part ampla i queden solts. En l'altre s'encunyen i arrosseguen. És silenciosa i bloqueja a qualsevol angle. Va molt bé per a motors d'arrencada i per evitar que una bomba giri enrere.

Hi ha encara una altra retenció, la **axial**: evitar que un eix o un rodament es desplaci de costat. Es fa amb un **collar** (un canvi de diàmetre), una **anella elàstica** (*circlip*) en una ranura, una femella amb volandera de seguretat o un passador. No la confonguis amb la **xaveta**, que evita que una roda giri respecte de l'arbre: la xaveta transmet parell, i treballa a cisallament (tema 43).

# ![](img/ic_acoblament_D.png){height=0.55cm} 3 · UNEIX: acoblaments permanents ★

::: {custom-style="Clau"}
**★ En una línia:** un acoblament uneix dos arbres que giren junts. L'elecció depèn d'una sola pregunta: **com de torts estan?** Si estan perfectes, rígid. Si estan gairebé bé, elàstic. Si estan clarament desplaçats o en angle, mòbil.
:::

## 3.1 L'enemic: la desalineació

Dos arbres reals no estan mai perfectament alineats. Hi ha l'error de muntatge, la dilatació quan la màquina s'escalfa i el terra que cedeix. L'error pot ser **paral·lel** (un al costat de l'altre), **angular** (formen un angle) o **axial** (s'acosten i s'allunyen). Si l'acoblament no ho absorbeix, ho paguen els rodaments: a cada volta reben una empenta de més, vibren, s'escalfen i es trenquen.

![](img/acoblaments.png){width=16.5cm}

## 3.2 Rígids i elàstics

**Rígids.** El **maneguet** és un tub que cobreix els dos extrems, amb xavetes o passadors. El de **brides o closques** està partit en dues meitats que es cargolen, i es munta sense separar els arbres. El de **plats** té dos discos units amb cargols, i si els cargols estan ben collats, el parell passa per **fregament** entre els plats i no per cisallament dels cargols. Són barats i no perden res, però no perdonen cap error.

**Elàstics.** Entre les dues meitats hi ha un element que cedeix: una estrella de goma, uns casquets, un pneumàtic petit o una molla. Fan tres coses alhora: accepten petits errors, **filtren les vibracions** i esmorteeixen les arrencades. L'acoblament d'estrella és el que uneix el motor i el reductor de moltes màquines, i el de molla d'alumini és el de les impressores 3D i les màquines CNC petites, entre el motor pas a pas i el cargol. La goma és la peça de desgast: es canvia ella i se salva la resta.

**Limitadors de parell.** Són acoblaments amb un punt feble a propòsit. El més simple és un **passador de cisallament**: si la càrrega es bloqueja, es trenca una peça d'uns cèntims i se salva el reductor. També n'hi ha de discos que patinen o de boles que salten, i aquests no s'han de canviar. És el fusible de la mecànica.

## 3.3 Mòbils: Oldham, cardan i homocinètiques

**Oldham.** Tres discos: els dels extrems tenen una ranura, i el del mig, dues llengüetes creuades a 90°. El del mig llisca mentre gira i permet unir arbres paral·lels que no coincideixen. La velocitat de sortida és exactament igual que la d'entrada.

**Cardan.** Dues forques i una creueta. Permet angles grans, i variables mentre gira. Porta el nom de Girolamo Cardano (segle XVI), i va ser Robert Hooke, al segle XVII, qui el va estudiar i utilitzar. Té un defecte que cal saber explicar: **la sortida no gira a velocitat constant**. En cada volta, accelera i frena dues vegades:

$$\frac{\omega_2}{\omega_1}=\frac{\cos\beta}{1-\sin^2\beta\,\cos^2\theta}$$

on $\beta$ és l'angle entre els arbres i $\theta$ el de gir. La relació oscil·la entre $\cos\beta$ i $1/\cos\beta$. Amb 30° i 1.000 min⁻¹ a l'entrada, la sortida va de 866 a 1.155 min⁻¹ dues vegades per volta, encara que la mitjana sigui 1.000.

![](img/cardan.png){width=16.5cm}

**La solució és elegant:** posar-ne dos. Si els dos angles són iguals i les forques del tram central estan en el mateix pla, el segon cardan desfà l'oscil·lació del primer. És la transmissió d'un camió o la presa de força d'un tractor. Si algú munta les forques girades 90°, en lloc d'anul·lar-se, els errors se sumen i la màquina vibra.

**Homocinètiques.** Com diu el nom, mantenen la velocitat igual. La més coneguda, la d'Alfred Rzeppa (anys vint), porta sis boles en unes ranures corbes que les obliguen a quedar sempre en el **pla bisector** de l'angle. És la que permet que les rodes davanteres d'un cotxe girin i empenyin alhora. Va plena de greix dins d'una funda de goma: si la funda es trenca, entra sorra i la junta comença a fer clac-clac a les corbes.

::: {custom-style="Alerta"}
**⚠ «Oldham», no «Oldman» ni «Oldhan».** I una corretja no és un acoblament: és una transmissió entre eixos paral·lels allunyats (tema 45). Un temari antic les posa al mateix sac.
:::

# ![](img/ic_embragatge_D.png){height=0.55cm} 4 · UNEIX a estones: embragatges ★

::: {custom-style="Clau"}
**★ En una línia:** un embragatge uneix i separa dos arbres **mentre el motor continua girant**. És un fre en què les dues peces es mouen: la fórmula és la mateixa, $T=n\,\mu\,N\,r_m$, amb $n$ cares que freguen.
:::

![](img/embragatge.png){width=16.5cm}

**Per què cal.** Un motor de combustió no pot arrencar amb càrrega: per sota d'un cert règim, es cala (tema 47). L'embragatge deixa que el motor giri i li acosta la càrrega a poc a poc. Mentre patina, iguala les velocitats. També permet canviar de marxa. Un motor elèctric dona parell des de zero, i per això un cotxe elèctric no en necessita (temes 48 i 49).

**De dents.** Dues corones que encaixen. No pateix lliscament i transmet molt parell, però només es pot connectar amb la màquina aturada o amb les dues parts a la mateixa velocitat. És el que hi ha dins d'una caixa de canvis, amb uns **sincronitzadors** que abans igualen les velocitats fregant.

**De fricció.** Una molla de **diafragma** prem un disc amb folre entre el volant i el plat de pressió. El conductor, amb el pedal, venç la molla. Atenció a la lògica: **la posició de repòs és embragat**. En les motos hi ha molts discos petits en bany d'oli (**multidisc**): amb més cares, el parell es multiplica sense augmentar el diàmetre. El **cònic** fa servir l'efecte de falca: amb una força axial petita s'obté una força normal gran, $N=F_a/\sin\alpha$.

**Centrífug.** Unes masses giren amb el motor. Quan va prou de pressa, s'obren i freguen una campana. Ningú no ha de prémer res. És el de les motoserres, els escúters i els karts, i és **el veritable embragatge automàtic**.

**Hidrodinàmic.** Dos rodets amb pales, cara a cara, dins d'una carcassa amb oli. El primer llança l'oli i el segon el rep. És com dos ventiladors encarats: un d'endollat fa girar l'altre. No hi ha contacte ni desgast, i l'arrencada és molt suau. A canvi, sempre hi ha una mica de lliscament, i aquesta diferència escalfa l'oli. Si s'hi afegeix un reactor al mig, es converteix en un **convertidor de parell**, que a més multiplica el parell en arrencar. És el dels canvis automàtics clàssics.

**Electromagnètic.** Una bobina atreu el disc. Es connecta i desconnecta amb un senyal elèctric, i va perfecte per automatitzar: el compressor de l'aire condicionat d'un cotxe, una fotocopiadora o una impressora.

::: {custom-style="Memoria"}
**◆ Fre o embragatge?** Mira què passa amb l'altra peça. Si està fixada al bastidor, **frena**. Si pot girar, **embraga**. Tots dos fan servir el mateix parell i pateixen el mateix problema, la calor.
:::

# ![](img/ic_rodament_D.png){height=0.55cm} 5 · AGUANTA: coixinets i rodaments ★

::: {custom-style="Clau"}
**★ En una línia:** un coixinet sosté l'eix i el deixa girar. El de **fricció** llisca, i el de **rodament** roda. Rodar costa molt menys que lliscar, sobretot en arrencar; però amb una bona pel·lícula d'oli, el de fricció pot durar més que cap altre.
:::

## 5.1 Lliscar o rodar

![](img/escala.png){width=16.5cm}

L'escala és logarítmica: cada divisió és deu vegades més. Entre l'acer sec i un rodament de boles hi ha un factor de **quatre-cents**. Són valors orientatius, i depenen de l'acabat i de la càrrega, però l'ordre de magnitud és el que importa. A dalt hi ha el que volem en un fre, i a baix, el que volem en un coixinet.

![](img/rodaments.png){width=16.5cm}

**Coixinets de fricció.** Són un casquet d'un material més tou que l'eix: bronze, metall antifricció, tefló o niló. Que sigui més tou és volgut, perquè si s'ha de gastar algú, que sigui el casquet, que és barat. N'hi ha d'**autolubricats**, de bronze porós amarat d'oli. Són silenciosos, petits, aguanten cops i es poden fer en dues meitats. Per això el **cigonyal** d'un motor hi recolza: no hi hauria manera d'enfilar un rodament sencer entre les seves colzades.

**Rodaments.** Tenen quatre peces: anell exterior, anell interior, elements rodants i una **gàbia** que els separa. Les **boles** toquen en un punt i fan de tot una mica. Els **rodets** toquen en una línia i aguanten més càrrega radial. Les **agulles** són rodets llargs i prims, per quan no hi ha lloc. Els **cònics** aguanten càrrega radial i axial, però només en un sentit, i per això es munten per parelles. N'hi ha també d'**axials**, per a eixos verticals, i d'**oscil·lants**, que accepten que l'eix es torci.

**Com es llegeix un número.** En un **6205**, el 6 vol dir rígid de boles, el 2 és la sèrie de dimensions, i 05 per 5 dona el diàmetre interior: **25 mm**. Els sufixos indiquen les tapes: 2Z, dues de metàl·liques, i 2RS, dues de goma. La regla del cinc funciona a partir del codi 04.

## 5.2 Quant dura un rodament

Encara que estigui ben muntat i greixat, un rodament es cansa. Cada bola que passa flexiona una mica l'acer, i al cap de milions de voltes en salta un tros. La vida es calcula així (ISO 281):

$$L_{10}=\left(\frac{C}{P}\right)^{p}$$

en milions de voltes, on $C$ és la capacitat de càrrega dinàmica del catàleg, $P$ la càrrega real i $p$ val 3 per a boles i 10/3 per a rodets. El subíndex 10 vol dir que el **90 %** dels rodaments iguals arribaran a aquesta xifra, i que un 10 % no. És una dada estadística, no una garantia.

L'exponent és la clau: si la càrrega es dobla, la vida **es divideix per vuit**. I funciona també a l'inrevés: triar un rodament una mica més gran surt molt a compte.

::: {custom-style="Alerta"}
**⚠ El gran error de muntatge:** picar l'anell equivocat. Si el rodament entra a pressió a l'eix, s'ha d'empènyer l'anell **interior**. Si es pica l'exterior, la força passa per les boles i deixa marques a la pista. El rodament neix ferit, i al cap de poc fa soroll.
:::

# ![](img/ic_gota_D.png){height=0.55cm} 6 · LLISCA: la lubricació ★

::: {custom-style="Clau"}
**★ En una línia:** el lubricant posa una pel·lícula entre dues peces perquè **no es toquin**. En un coixinet que gira prou ràpid, l'eix mateix arrossega l'oli, es crea pressió i l'eix **flota**. La corba de Stribeck ho explica tot.
:::

## 6.1 El tap que saltava

El 1883, Beauchamp Tower assajava coixinets de vagons de tren a Londres. Va fer un forat a la part de dalt del coixinet per posar-hi oli, i l'oli, en lloc d'entrar, en va **sortir**. Va tapar el forat amb un tap de fusta, i el tap va anar sortint sol. Quan hi va posar un manòmetre, la pressió va passar del màxim de l'escala, molt per sobre de la pressió mitjana de la càrrega (STLE, 2012). L'oli no era un simple sabó: **estava aguantant el pes**. El 1886, Osborne Reynolds en va fer les equacions.

La idea és la mateixa que l'**aquaplaning** d'un cotxe. L'eix no queda centrat al coixinet, sinó una mica desplaçat, i deixa un espai en forma de falca. En girar arrossega l'oli cap a la part estreta, la pressió puja i l'eix s'aixeca. A la carretera és un perill, i en un coixinet, un miracle.

## 6.2 La corba de Stribeck

![](img/stribeck.png){width=16.5cm}

Richard Stribeck va mesurar-ho el 1902. A l'eix horitzontal hi ha la combinació de viscositat, velocitat i pressió. Hi ha tres zones:

- **Límit.** L'eix va a poc a poc o arrenca. No hi ha prou pel·lícula, les rugositats es toquen i el metall només queda protegit per una capa finíssima d'additius.
- **Mixta.** Una part de la càrrega la porta l'oli, i l'altra, el metall. El fregament cau en picat.
- **Hidrodinàmica.** L'oli ho porta tot i no hi ha desgast. Si continuem augmentant la velocitat, el fregament torna a pujar una mica, perquè costa remenar l'oli.

En els rodaments, el contacte és tan petit que la pressió arriba a deformar l'acer i a espessir l'oli. És la lubricació **elastohidrodinàmica**, amb pel·lícules de menys d'un micròmetre.

::: {custom-style="Clau"}
**★ La conseqüència pràctica:** el moment més dolent per a un coixinet és **l'arrencada**, quan encara no hi ha pel·lícula. Per això els motors es gasten més en trajectes curts i en fred, i per això les turbines grosses injecten oli a pressió **abans** de començar a girar.
:::

## 6.3 Triar el lubricant

La **viscositat** és la resistència a fluir. Baixa amb la temperatura, i l'**índex de viscositat** diu com de poc baixa. Massa fina, i no aguanta la càrrega. Massa espessa, i escalfa i malgasta energia.

**Olis de motor: SAE J300.** En un **5W-30**, el 5W parla del **fred** (W ve de *winter*) i el 30 de la **calor**. Un 5W ha de permetre engegar el motor a -30 °C i s'ha de poder bombar a -35 °C. Un 30 ha de tenir a 100 °C una viscositat d'entre 9,3 i 12,5 mm²/s. El 30 no és la viscositat, sinó el nom d'un esglaó. Avui l'escala arriba a graus molt fluids, com el SAE 8, per estalviar combustible (SAE J300, 2021).

**Olis industrials: ISO VG** (ISO 3448). Aquí el número sí que és la viscositat, en mm²/s, a **40 °C** i amb un marge del 10 %. Un ISO VG 46 és típic d'hidràulica, i un VG 220, de reductors.

**Greixos.** Un greix és una **esponja d'oli**: un 80 o 90 % d'oli dins d'un sabó, sovint de liti, que el va deixant anar. Es queda al lloc i, a més, fa de tap contra la pols. No refreda ni arrossega la brutícia. La consistència es mesura en graus **NLGI**, i el 2 és el més habitual. **Sòlids:** grafit, disulfur de molibdè i tefló, per a molta temperatura, per al buit o per a un pany.

**Additius.** Protegeixen l'oli (antioxidants), protegeixen el metall (antidesgast, anticorrosió), netegen (detergents i dispersants) i en milloren la conducta (índex de viscositat, antiescuma).

**Les cinc feines de l'oli:** reduir el fregament, **refredar**, **netejar**, protegir de la corrosió i ajudar a segellar. Per això un oli negre no vol dir que sigui dolent: vol dir que està fent la feina.

## 6.4 Com hi arriba: sistemes de greixatge

| Sistema | Com funciona | On |
|------------------|------------------------------------------|--------------------------|
| **A mà** | Setrill, pinzell, o greix a pressió per un **broc** amb bola | Cadenes, frontisses, tractors |
| **Degoteig o metxa** | Un dipòsit deixa caure gotes, regulades amb una agulla o per capil·laritat | Màquines antigues |
| **Anella** | Una anella penja de l'eix, se submergeix i en puja l'oli | Motors i ventiladors grossos |
| **Bany i barboteig** | Els engranatges se submergeixen i ho esquitxen tot | Reductors, motors petits |
| **Circulació forçada** | Bomba, filtre, conductes i retorn al càrter | Motors de cotxe, turbines |
| **Boira d'oli** | Aire comprimit amb gotes | Eines pneumàtiques, eixos ràpids |
| **Per a tota la vida** | Greix tancat amb tapes 2RS | Electrodomèstics, bicicletes, ventiladors |

En un motor de cotxe, la bomba aspira l'oli del càrter, el fa passar pel **filtre** i l'envia als coixinets del cigonyal i a l'arbre de lleves. Els filtres porten una **vàlvula de derivació**: si s'embussen, l'oli passa sense filtrar. Val més oli brut que cap oli. Quan s'encén el llum de pressió, no vol dir «canvia l'oli aviat», sinó «para el motor ara».

**I que no s'escapi.** Els **retens** són anells de goma amb un llavi que frega l'eix, i les **juntes tòriques** segellen peces quietes. Molts rodaments moren perquè el retén s'ha gastat i ha deixat entrar aigua.

::: {custom-style="Alerta"}
**⚠ Més greix no és millor.** Un rodament ple del tot s'escalfa, perquè les boles han de remenar el greix a cada volta. La recomanació habitual és omplir només una part de l'espai lliure, sovint un terç. I no barregis greixos de sabons diferents: es poden desfer.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 7 · El fregament avui en xifres

![](img/xifres_avui.png){width=16.5cm}

**Gairebé una quarta part de l'energia.** Kenneth Holmberg i Ali Erdemir van calcular que el **23 %** del consum mundial d'energia ve de contactes amb fregament: un 20 % per vèncer-lo i un 3 % per refer les peces gastades. Amb tecnologia nova de superfícies i lubricants, aquestes pèrdues es podrien reduir un 40 % en quinze anys (revista *Friction*, 2017). La ciència que ho estudia es diu **tribologia**, i és una de les vies menys conegudes d'estalvi energètic (tema 3).

**Els frens també contaminen.** El reglament europeu **Euro 7** (Reglament UE 2024/1257) limita per primera vegada les partícules que deixen anar els frens: **7 mg/km** per als cotxes amb motor de combustió i híbrids, i **3 mg/km** per als elèctrics purs. S'aplica als models nous des del 29 de novembre de 2026, i a tots els cotxes nous des del 29 de novembre de 2027. Acaba d'entrar en vigor. El límit de l'elèctric és més baix perquè frena sobretot amb el motor.

**El fre que recupera.** En la frenada regenerativa, el motor fa de generador i l'energia torna a la bateria (tema 48). El fre de disc queda per a les emergències i per als últims metres. Té un efecte inesperat: com que s'usa poc, els discos **es rovellen**, i alguns fabricants els recobreixen o tornen al tambor al darrere. Una tecnologia que donàvem per vella torna per una bona raó.

**Per què es trenca un rodament.** Segons SKF, de les avaries **precoces**, el 36 % són per mala lubricació, el 34 % per fatiga, el 16 % per un mal muntatge i el 14 % per contaminació. Atenció: són percentatges dels que es trenquen abans d'hora, no de tots. Avui els sensors de vibració i temperatura permeten el **manteniment predictiu**: la màquina avisa abans de parar, i un canvi de dues hores es fa el dissabte i no a mitja producció.

# ![](img/ic_formula_D.png){height=0.55cm} 8 · Exemple resolt: el muntacàrregues ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un muntacàrregues puja 300 kg a 0,5 m/s amb un cable que s'enrotlla en un tambor de 0,1 m de radi. Entre el motor i el tambor hi ha un reductor d'$i=30$. **a)** Quin parell cal per aguantar la càrrega? **b)** El fre és de disc, amb $\mu=0{,}35$ i $r_m=0{,}12$ m. Quina força ha de fer cada pastilla, amb un coeficient de seguretat 2, si el posem al tambor? I si el posem al motor? **c)** Si falla el motor i es baixa 6 m només amb el fre, quant s'escalfa un disc d'1 kg de fosa? **d)** El tambor recolza en dos rodaments 6205 ($C=14{,}8$ kN). Quant duraran?
:::

**a) Parell al tambor.** $T=m\,g\,r=300\cdot 9{,}81\cdot 0{,}1=294$ N·m. El tambor gira a $\omega=v/r=5$ rad/s, uns 47,7 min⁻¹. El motor, 30 vegades més ràpid: 1.432 min⁻¹.

**b) On posem el fre?** Al tambor, amb coeficient 2:

$$N=\frac{2\cdot 294}{2\,\mu\,r_m}=\frac{588{,}6}{2\cdot 0{,}35\cdot 0{,}12}=7.007\ \text{N}$$

A l'eix del motor, el parell és 30 vegades més petit, $294/30=9{,}8$ N·m, i la força també: **234 N**. És la diferència entre una pinça hidràulica i una molla que cap a la mà. (Sense comptar els rendiments del reductor, que aquí ajudarien el fre.)

![](img/exemple.png){width=16.5cm}

**Aleshores, per què no es posa sempre al motor?** Perquè si es trenca el reductor, el fre queda a l'altra banda de l'avaria i la càrrega cau. La solució real és posar-n'hi dos: el fre de servei a l'eix ràpid, i un segon dispositiu, l'hereu d'Otis, que actua directament sobre les guies.

**c) La calor.** L'energia que es perd és $E=mgh=300\cdot 9{,}81\cdot 6=17{,}7$ kJ. Amb la calor específica de la fosa, 0,46 kJ/(kg·K):

$$\Delta T=\frac{17{,}7}{1\cdot 0{,}46}\approx 38\ \text{K}$$

Una baixada no és res. Però deu de seguides, sense temps per refredar-se, són gairebé 400 graus, i el fre ja no frena igual.

**d) Els rodaments.** Entre la càrrega i el pes del tambor, uns 1,5 kN per rodament:

$$L_{10}=\left(\frac{14{,}8}{1{,}5}\right)^3=960\ \text{milions de voltes}$$

A 47,7 min⁻¹, són unes **335.000 hores**: 38 anys sense parar. A l'eix del motor, amb la mateixa càrrega, duraria 30 vegades menys, unes 11.000 hores. El rodament del tambor no s'ha triat per la vida, sinó perquè l'eix ha de fer 25 mm.

::: {custom-style="Clau"}
**★ Conclusió:** el mateix fre necessita 30 vegades menys força a l'eix ràpid, i el mateix rodament hi dura 30 vegades menys. El reductor ho canvia tot. I la solució més barata no és sempre la més segura.
:::

**Variant per a l'ESO: per què el fre de disc de la bici és hidràulic.** Una persona amb la bici fa 80 kg i va a 20 km/h (5,56 m/s). Vol parar en 5 metres. L'energia és $\frac{1}{2}\cdot 80\cdot 5{,}56^2\approx 1.235$ J, i la força al terra, $1.235/5=247$ N. La roda fa 0,34 m de radi. Amb un fre de **llanta**, que actua a 0,31 m, les sabates han de fregar amb 271 N. Amb un **disc** de 0,07 m de radi efectiu, amb **1.200 N**. El disc és més petit i per tant ha d'estrènyer 4,4 vegades més. És una palanca, i s'entén amb una porta: empènyer prop de la frontissa costa molt més. Per què es posa disc, doncs? Perquè frena igual amb pluja, no gasta la llanta, i l'oli s'encarrega de multiplicar la força.

**Variant de batxillerat: un embragatge de cotxe.** Ha de transmetre 250 N·m amb un marge del 30 %. El folre va de 75 a 115 mm de radi, amb dues cares i $\mu=0{,}35$. Amb el radi mitjà de 95 mm:

$$N=\frac{1{,}3\cdot 250}{2\cdot 0{,}35\cdot 0{,}095}=4.890\ \text{N}\;;\;\;p=\frac{N}{\pi(0{,}115^2-0{,}075^2)}=0{,}2\ \text{MPa}$$

La molla de diafragma prem amb gairebé 500 kg de força, i el pedal l'ha de vèncer amb una cama. D'aquí surten la palanca del pedal i el circuit hidràulic. Pregunta per a l'alumnat: amb un segon disc, quina força caldria? La meitat, perquè hi ha quatre cares. És el truc de les motos.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE) ★

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Les bicis del traster» → avaluació i DUA → seguretat. L'alumnat de 3r repara bicicletes abandonades i descobreix que la roda acabada de greixar gira **menys** estona que la seca.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|--------------|------------------------------------------|----------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: definir problemes i buscar informació. **CE2**, crit. 2.2: planificar; crit. 2.3: sostenibilitat i cicle de vida. **CE3**, crit. 3.1 i 3.2: fabricar amb seguretat i avaluar. **CE7**, crit. 7.3: economia circular | *Procés de resolució de problemes i de projectes*: anàlisi i disseny de sistemes mecànics bàsics. *Tecnologia sostenible* |
| **Tecnologia, 4t d'ESO** (Decret 175/2022) | **CE1**, crit. 1.1: solucions que aportin valor a la comunitat. **CE2**, crit. 2.2 i 2.3: fabricar i justificar | *Operadors tecnològics*: elements mecànics amb una funció en una màquina |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE4**, crit. 4.1: mecanismes de transmissió i transformació; **crit. 4.2: sistemes de suport i d'unió, fixos i mòbils** | *Sistemes mecànics*: **suports i unió d'elements mecànics**; disseny, càlcul, muntatge i experimentació física o simulada |

És a **1r de batxillerat**, amb el criteri 4.2, on el tema té lloc propi: els coixinets són suports, i els acoblaments, unions mòbils. A l'ESO no s'anomena, però hi ha frens, rodes i eixos en gairebé tots els projectes.

**Progressió.** A 1r i 2n, per què una roda de maqueta grinyola i com s'arregla amb un casquet. A 3r, els quatre verbs en una màquina real. A 4t, un tren motriu amb acoblament per al robot. A batxillerat, parell de frenada, vida d'un rodament i corba de Stribeck. **Interdisciplinarietat:** Física (fregament, energia i calor), Matemàtiques (potències i exponencial), Educació Física (mobilitat en bicicleta) i Educació en Valors (reparar o llençar?).

## 9.2 Mini situació d'aprenentatge: «Les bicis del traster» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, Tecnologia i Digitalització, 8 sessions):** a molts trasters hi ha una bicicleta que ningú no fa servir perquè «no va bé». Cada equip n'ha de deixar una **segura i a punt** per a algú que la necessiti, amb una fitxa que digui què s'hi ha fet i cada quant s'ha de repetir.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Criteri |
|--------------|------------------------------------------------|----------------|
| 1 Rescatar (1 s) | Crida a les famílies. Fitxa d'entrada amb fotos, i preu d'una de nova | CE1 · 1.1 |
| 2 Mirar (1 s) | Enganxen etiquetes dels quatre colors: què atura, uneix, aguanta i llisca? | CE1 · 1.1 |
| 3 Mesurar (1 s) | Joc de la roda, cable del fre, i quants segons gira la roda a l'aire | CE2 · 2.2 |
| 4 Reparar (4 s) | Desmunten la boixa, netegen, compten les boles, greixen, ajusten i canvien sabates i cables | CE3 · 3.1 |
| 5 Tornar (1 s) | Segona mesura, llista de seguretat signada pel docent i lliurament | CE3 · 3.2 · CE7 · 7.3 |

**El moment clau** és a la fase 5. L'equip ha passat dues sessions netejant i greixant una boixa. Fan girar la roda i cronometren. I **gira menys estona que abans**. Hi ha cares llargues: ho hem fet malament? El docent treu dues rodes iguals que tenia preparades, una de desgreixada i una amb greix nou, i passa el mateix. Sense pes a sobre, el greix només fa nosa: és com remenar mel. Aleshores ve la bona pregunta: **si gira menys, per què ho greixem?** Un alumne s'asseu a la bici, i amb la càrrega canvia tot. Obren la boixa de la roda que ha rodat seca, i les boles estan picades. El greix no hi és perquè la roda giri més avui, sinó perquè giri d'aquí a deu anys. És la corba de Stribeck, sense haver-ne vist cap fórmula.

**La lliçó sobre mesurar.** També aprenen que havien triat malament la prova. Cronometrar una roda a l'aire és fàcil, però no respon la pregunta. Han de pensar-ne una altra: el joc lateral, el soroll, la temperatura després d'una estona, o l'estat de les boles. Triar bé què es mesura és tan important com mesurar-ho bé (tema 42).

**Avaluació.** Rúbrica compartida des del primer dia amb quatre files: identificació dels quatre verbs, qualitat de la reparació, **raonament amb dades** (també quan surten al revés del que esperaven) i treball segur. L'evidència central és la fitxa de manteniment, que ha d'entendre una persona que no ha vist mai una boixa. Pregunta individual final: «quina part de la bici vol fregament, i quina no?».

**DUA.** Els colors dels quatre verbs serveixen per al text, per a les etiquetes i per a les safates de peces. Hi ha fotos de cada pas, una boixa grossa tallada per veure-la per dins, i rols rotatius (mans, eines, mesures i fitxa). La fitxa es pot fer per escrit, amb dibuixos o en vídeo. Per a qui té dificultat de motricitat fina, un plat amb imant evita perdre boles. **Ampliació:** calcular la força de les sabates, o dissenyar i imprimir en 3D un acoblament Oldham i comprovar que funciona amb els eixos desplaçats.

**Context local.** Es pot fer amb una entitat social o esportiva de Caldes de Montbui que distribueixi les bicicletes, i completar-ho amb una visita al **mNACTEC** de Terrassa, on es veuen embarrats i transmissions tèxtils amb els seus coixinets i greixadors.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ Parts que giren:** roda, cadena i disc atrapen dits. Cabells recollits, sense mànigues amples, i ningú no fa girar els pedals mentre un altre hi té les mans. **Disc de fre:** talla i crema; no s'hi posa mai un dit pel forat, ni oli ni greix a prop, perquè deixaria de frenar. **Productes:** guants de nitril, desgreixant a base d'aigua, lloc ventilat, i els draps i l'oli usats a la deixalleria. **Molles i cables:** ulleres. **Frens antics de cotxe:** no es porten a l'aula ni es bufen, perquè poden tenir amiant. **Abans de sortir al carrer:** cap bici s'entrega sense la revisió del docent, i es prova al pati, amb casc. Marc: Llei 31/1995, RD 1215/1997 i temes 17 a 19.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Un eix necessita quatre verbs. **Atura**: el fre fa calor, i el trinquet diu que no. **Uneix**: l'acoblament accepta que el món està una mica tort, i l'embragatge deixa triar el moment. **Aguanta**: el rodament canvia lliscar per rodar. **Llisca**: l'oli fa que dues peces treballin juntes tota la vida sense tocar-se. I per sota de tot hi ha una sola força, que el bon disseny posa on toca i treu d'on fa nosa. A l'aula, el dia que la roda greixada gira menys que la seca, l'alumnat entén que mantenir no és fer que una cosa vagi millor avui, sinó que hi sigui demà.
:::

Connecta amb els temes 45 (transmissions i rendiments), 43 (torsió, cisallament i xavetes), 29 i 38 (desgast, duresa i acers), 42 (mesura i ajustos), 47 a 49 (motors i frenada regenerativa), 61 (frens hidràulics) i 17 a 19 (seguretat).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades (consultades el desembre del 2026):** Holmberg i Erdemir, «Influence of tribology on global energy consumption, costs and emissions», *Friction* 5 (2017) · Reglament (UE) 2024/1257 (Euro 7), consolidat el setembre de 2026, i nota d'Electrive (30 de novembre de 2026) · SKF, causes d'avaria precoç dels rodaments (material de formació i manteniment) · SKF, rodament 6205: $C=14{,}8$ kN i $C_0=7{,}8$ kN (fitxa de RS) · SAE J300 (abril de 2021), taula recollida per Petro-Canada Lubricants · E. Zabawski, «Hydrodynamic Lubrication Redux», *TLT*, STLE (2012), per a l'experiment de Tower.

**Normes:** ISO 281 (vida dels rodaments) · ISO 3448 (viscositat ISO VG) · Directiva 1999/77/CE i Ordre de 7 de desembre de 2001 (prohibició de l'amiant).

**Llibres de consulta:** Budynas i Nisbett, *Diseño en ingeniería mecánica de Shigley* · Norton, *Diseño de máquinas* · llibres de text de Tecnologia i Enginyeria I. Els coeficients de fregament i les desalineacions admissibles són valors orientatius: cada fabricant dona els seus.

**Currículum:** Decret 175/2022 (ESO), annexos de Tecnologia i Digitalització i de Tecnologia · Decret 171/2022 (batxillerat), annex de Tecnologia i Enginyeria, modificat pel Decret 103/2026.

**Material base:** Oposinet T2/Tema 46, contrastat amb T5/Tema 46. Del tema 45 s'aprofiten la roda lliure, els rendiments i l'encaix curricular, i del 71 i el 10, els criteris de projecte.

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| Els folres són de «teixit d'amiant» (T2 i T5) | **Prohibit** a Espanya des de l'Ordre de 7/12/2001. Avui, orgànics o sinteritzats |
| Els materials de fre volen «alta conductivitat elèctrica» (T5) | **Tèrmica**: es tracta de treure la calor |
| La calor del fre es dissipa «per radiació» (T2) | Sobretot per **convecció** amb l'aire. La radiació només compta a molta temperatura |
| L'embragatge electromagnètic actua sol «segons les revolucions» (T2 i T5) | L'activa un **corrent elèctric**. El que depèn de les revolucions és el **centrífug**, que no hi surt |
| En l'embragatge cònic, la pressió és «radial» (T2 i T5) | S'hi fa una força **axial**, i el con la converteix en una força normal més gran |
| «Junta Oldman» (T2) o «Oldhan», descrita com una creu amb monyons (T5) | **Oldham**: tres discos, amb llengüetes creuades al del mig |
| Dos cardans són una «junta homocinètica» (T5) | Dos cardans **compensen** si els angles són iguals i les forques coincideixen. L'homocinètica típica és la de **boles** (Rzeppa) |
| El passador es trenca per excés de velocitat (T5) | Per excés de **parell** |
| La corretja, com a tipus d'acoblament (T2) | És una **transmissió** (tema 45) |
| SAE: «la W vol dir que és més fluid» (T2 i T5) | W ve de *winter*: classifica el comportament **en fred** |
| El greix, només per sota de 1.000 min⁻¹ (T5) | Molts motors a 3.000 min⁻¹ porten rodaments amb greix **per a tota la vida** |
| Cap fórmula de parell, ni Stribeck, ni vida dels rodaments | Apartats 2.1, 5.2 i 6.2 |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|--------------------|--------------------------------------------------|
| **69 Actuadors** | Acoblaments per a motors (3.2) · frens negatius (2.4) · embragatge electromagnètic (4) |
| **65 Sistemes de control** | El fregament com a pertorbació (6.2) · manteniment predictiu (7) |
| **41 Acabats i tractaments** | Desgast i lubricants sòlids (6.3) |
| **50 Electrodomèstics** | Rodaments per a tota la vida i retens (6.4) |
| **8 Història del transport** | Otis, Fischer, Cardano, Tower (1 i 6.1) |
| **Part pràctica** | Muntacàrregues, embragatge i fre de bici (8) · full «Superformulari»: $T=2\mu N r$, $L_{10}$ i $e^{\mu\theta}$ |
