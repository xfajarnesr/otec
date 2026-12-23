# Tema 47 · Dossier de consulta

*Màquines tèrmiques: funcionament, classificació i aplicacions · Adquisició de l'especialitat de Tecnologia (2027)*

::: {custom-style="Exemple"}
**Com fer-lo servir.** Està pensat per llegir-lo en 40 minuts durant la preparació. Si tens poc temps, llegeix només els **quadres de colors** i mira les **imatges**: cada apartat té la seva icona i la seva infografia, i la mateixa icona surt al guió. Els quadres **blaus ★** són imprescindibles per als 20 minuts. Els **grocs ◆** són per recordar (regles i trucs). Els **vermells ⚠** són errors que no has de dir. El text sense quadre serveix per a les preguntes del tribunal. Cada dada porta la font i l'any.
:::

## El tema d'un cop d'ull

![](img/cop_ull.png){width=16.5cm}

::: {custom-style="Memoria"}
**◆ Per recordar l'ordre de l'exposició: «T-C-M-T-F-A».** **T**ermodinàmica (dos focus i Carnot) → **C**lassificació (tres preguntes) → **M**otors alternatius (4 temps, Otto i dièsel) → **T**urbines (Rankine, Brayton i cicle combinat) → **F**red i bomba de calor (COP) → **A**ula. Imagina el viatge de la calor: baixa del focus calent al fred i, pel camí, li robem una part en forma de treball.
:::

```{=openxml}
<w:p><w:r><w:br w:type="page"/></w:r></w:p>
```

# ![](img/ic_bombeta_D.png){height=0.55cm} 1 · Introducció i rellevància ★

::: {custom-style="Clau"}
**★ Idea vertebradora:** *una màquina tèrmica només pot convertir calor en treball si fa baixar la calor d'un focus calent a un de fred, i sempre n'ha de llençar una part.* Aquest «impost» del segon principi explica per què un cotxe aprofita un 35 % del combustible, per què una central té torres de refrigeració i per què una bomba de calor dona tres o quatre vegades més calor de l'electricitat que consumeix.
:::

Una **màquina tèrmica** és un sistema que fa evolucionar un fluid (aire i gasos de combustió, vapor d'aigua o un refrigerant) en un **cicle** i, en cada volta, intercanvia calor amb dos focus i treball amb l'exterior. Si el treball surt, és un **motor**: el del cotxe, la turbina d'una central, el reactor d'un avió. Si el treball entra, la màquina fa anar la calor «costa amunt», del fred al calent: és una **màquina frigorífica** o una **bomba de calor**. Els dos grups són la mateixa física llegida en sentits contraris.

El tema té tres capes que el tribunal vol veure ben ordenades. La primera és la **termodinàmica**: el primer principi (l'energia es conserva) i el segon (no tota la calor es pot convertir en treball), amb el límit de Carnot. La segona és la **classificació** i el **funcionament** de cada família: motors alternatius de combustió interna, turbines de vapor i de gas, i màquines frigorífiques. La tercera són les **aplicacions** i el context d'avui: el transport, la generació elèctrica i la climatització.

![](img/historia.png){width=16.5cm}

Les màquines tèrmiques van obrir la Revolució Industrial. La màquina de **Newcomen** (1712) bombava aigua de les mines de carbó; **Watt** (1769) hi va afegir el condensador separat i va multiplicar el rendiment. La teoria va arribar després que la pràctica: **Sadi Carnot** (1824) es va preguntar quin és el màxim que es pot treure d'un foc, i **Clausius** i **Kelvin** (1850-1851) van formular el segon principi. Al final del segle XIX van néixer les màquines d'avui: el motor de quatre temps d'**Otto** (1876), la turbina de vapor de **Parsons** (1884) i el motor d'encesa per compressió de **Diesel** (1893). Al segle XX, el turboreactor (Whittle i von Ohain, anys 1930) i la refrigeració domèstica.

::: {custom-style="Clau"}
**★ Per què és d'actualitat.** Tres debats d'avui passen per aquest tema. El **motor de combustió**: la Comissió Europea va proposar el desembre del 2025 rebaixar l'objectiu del 2035 de −100 % a **−90 % de CO₂** respecte del 2021, cosa que permetria vendre híbrids i alguns motors de combustió més enllà del 2035 (proposta en negociació; Comissió Europea, 2025). La **bomba de calor**, eix de la descarbonització de la calefacció: a Europa se'n van vendre **2,88 milions** el 2025, un 13 % més que el 2024 (EHPA, 2026). I els **cicles combinats**, que després de l'apagada del 28 d'abril de 2025 han tingut més pes per garantir l'estabilitat de la xarxa (REE, 2026; vegeu el tema 2).
:::

# ![](img/ic_termometre_D.png){height=0.55cm} 2 · Fonaments de termodinàmica ★

::: {custom-style="Clau"}
**★ En una línia:** el **primer principi** diu que $Q_c=W+Q_f$ (no es pot fer treball del no-res); el **segon**, que $Q_f$ no pot ser zero (no es pot convertir tota la calor en treball). El màxim teòric és el de **Carnot**: $\eta_{max}=1-T_f/T_c$, amb les temperatures en **kelvin**.
:::

## 2.1 Calor, treball i primer principi

Calor i treball són energia **en trànsit**: la calor passa per diferència de temperatura; el treball, per una força que es desplaça (un pistó, un eix que gira). En un sistema tancat, el **primer principi** s'escriu:

$$\Delta U=Q-W$$

on $U$ és l'energia interna (una funció d'estat), $Q$ la calor que entra al sistema i $W$ el treball que el sistema fa (conveni de la física; alguns llibres fan servir el signe contrari, i cal dir-ho). En un **cicle** el fluid torna a l'estat inicial, $\Delta U=0$ i, per tant, el treball net és la calor neta: $W=Q_c-Q_f$. En un diagrama $p$-$V$, el treball d'un procés és l'àrea sota la corba, i el treball net d'un cicle és **l'àrea tancada** pel cicle. Aquesta idea gràfica és la clau per entendre per què un motor amb més relació de compressió fa més treball.

**Les quatre transformacions bàsiques** d'un gas ideal ($pV=nRT$) són la **isòcora** ($V$ constant, no hi ha treball), la **isòbara** ($p$ constant, $W=p\,\Delta V$), la **isoterma** ($pV$ constant, $\Delta U=0$ i $Q=W$) i l'**adiabàtica** ($Q=0$, $pV^{\gamma}$ constant, amb $\gamma=c_p/c_v\approx1{,}4$ per a l'aire). Tots els cicles del tema es construeixen combinant aquestes quatre peces.

## 2.2 Segon principi i límit de Carnot ★

El segon principi té dos enunciats equivalents. **Kelvin-Planck:** no es pot construir una màquina cíclica que converteixi íntegrament en treball la calor d'un sol focus; sempre cal llençar calor a un focus més fred. **Clausius:** la calor no passa per si sola d'un cos fred a un de calent; per fer-ho cal aportar treball. El primer enunciat governa els motors; el segon, les neveres i les bombes de calor.

![](img/focus.png){width=16.5cm}

Carnot va demostrar que cap màquina que treballi entre dues temperatures pot superar una de **reversible** que treballi entre les mateixes temperatures, i que totes les reversibles tenen el mateix rendiment:

$$\eta=\dfrac{W}{Q_c}=1-\dfrac{Q_f}{Q_c}\;\;\;\;\;\;\eta_{Carnot}=1-\dfrac{T_f}{T_c}$$

Per a les màquines que reben treball no es parla de rendiment, sinó de **coeficient d'operació (COP)**, que pot ser més gran que 1 perquè no «crea» energia, sinó que la **trasllada**:

$$COP_{frig}=\dfrac{Q_f}{W}\le\dfrac{T_f}{T_c-T_f}\;\;\;\;\;\;COP_{BdC}=\dfrac{Q_c}{W}\le\dfrac{T_c}{T_c-T_f}=COP_{frig}+1$$

El **cicle de Carnot** és el cicle reversible format per dues isotermes (on entra i surt la calor) i dues adiabàtiques. És un model teòric: les isotermes serien infinitament lentes i el treball net, molt petit. Per això les màquines reals segueixen altres cicles, que es poden dibuixar en el mateix diagrama:

![](img/cicles_pv.png){width=16.5cm}

**Entropia: la manera curta de dir el segon principi.** Clausius va definir una magnitud, l'**entropia** $S$, que en un procés reversible canvia en $\Delta S=Q/T$. El segon principi diu que l'entropia d'un sistema aïllat **mai no disminueix**: en els processos reals augmenta, i aquest augment és la mesura de l'energia que s'ha degradat. D'aquí surt Carnot en dues línies. En un cicle, la màquina torna a l'estat inicial i la seva entropia no canvia; la calor $Q_c$ treu entropia $Q_c/T_c$ del focus calent, i la $Q_f$ n'ha de portar com a mínim la mateixa quantitat al focus fred, $Q_f/T_f\ge Q_c/T_c$. Per tant, $Q_f/Q_c\ge T_f/T_c$, i el rendiment no pot passar de $1-T_f/T_c$. La calor llençada no és un defecte: és el «vehicle» que s'emporta l'entropia.

**Els mòbils perpetus.** Un mòbil perpetu de **primera espècie** produiria treball del no-res i vulneraria el primer principi. Un de **segona espècie** convertiria en treball tota la calor d'un sol focus, per exemple l'aigua del mar, i vulneraria el segon. Per això un vaixell no pot navegar refredant l'oceà, encara que l'oceà tingui una quantitat immensa d'energia interna: no té cap focus més fred on llençar-ne una part.

::: {custom-style="Exemple"}
**▶ Pregunta probable: «Per què una central nuclear té un rendiment tan baix, d'un 33 %, si el reactor és a milers de graus?»** Perquè el combustible pot ser molt calent, però el vapor que arriba a la turbina no ho és. En un reactor d'aigua a pressió, l'aigua del circuit primari està a uns 300 °C i el vapor del secundari se'n queda per sota. Amb el condensador a 30 °C, Carnot permet $1-303/560\approx0{,}46$, i les pèrdues reals el deixen en un 33 %. El límit no el posa la temperatura de la fissió, sinó la dels materials i de l'aigua a pressió. Una turbina de gas, que treballa amb gasos a més de 1.500 °C, arriba molt més amunt.
:::

::: {custom-style="Memoria"}
**◆ Tres maneres de pujar el rendiment, totes surten de Carnot:** pujar $T_c$ (turbines amb àlabs refrigerats i materials ceràmics), baixar $T_f$ (condensadors i torres de refrigeració) i acostar el cicle real al reversible (menys fricció, menys pèrdues de calor, millor combustió). Al tribunal, digues-ho en aquest ordre.
:::

::: {custom-style="Alerta"}
**⚠ No diguis** $\eta=1-T_f/T_c$ **amb graus Celsius**: entre 500 °C i 20 °C el resultat és 62 % (en kelvin), no 96 %. Tampoc no diguis que el segon principi «el va establir Carnot»: Carnot el va intuir el 1824, amb la teoria del calòric; l'enunciat és de Clausius (1850) i Kelvin (1851).
:::

# ![](img/ic_xarxa_D.png){height=0.55cm} 3 · Classificació

::: {custom-style="Clau"}
**★ En una línia:** tres preguntes classifiquen qualsevol màquina tèrmica: **dona o rep treball?** (motors / frigorífiques i bombes de calor), **on es crema el combustible?** (combustió interna / externa) i **com es mou?** (alternativa amb pistó / rotativa amb turbina).
:::

![](img/classificacio.png){width=16.5cm}

En els **motors de combustió interna** el fluid de treball són els mateixos gasos de la combustió: el motor de gasolina i el dièsel (alternatius), la turbina de gas en cicle obert i els reactors (rotatius) i el motor Wankel (de pistó rotatiu). En els **de combustió externa** la calor passa a un fluid intermedi a través d'una paret: la màquina de vapor i el motor Stirling (alternatius) i la **turbina de vapor** (rotativa), que pot rebre calor de carbó, gas, biomassa, sol concentrat o un reactor nuclear. Aquest és el gran avantatge de la combustió externa: **no importa d'on ve la calor**. La de la interna és la compacitat i el pes, imprescindibles en el transport.

Hi ha dues classificacions secundàries que el tribunal pot preguntar. Segons el **fluid**: condensable (vapor d'aigua, refrigerants) o no condensable (aire, gasos). Segons el **procés**: intermitent (pistons, el fluid entra i surt per cicles) o continu (turbines, el fluid hi passa sense parar). Els **compressors**, que també consumeixen treball per pujar la pressió d'un gas, s'hi inclouen sovint com a màquines tèrmiques generadores (volumètrics o turbocompressors).

# ![](img/ic_pisto_D.png){height=0.55cm} 4 · Motors alternatius de combustió interna ★

::: {custom-style="Clau"}
**★ En una línia:** un pistó es mou entre el punt mort superior (PMS) i l'inferior (PMI), i el mecanisme de **biela-manovella** converteix el moviment alternatiu en rotació. El cicle té **quatre temps** (admissió, compressió, expansió i escapament); el de **gasolina** encén amb espurna (cicle **Otto**) i el **dièsel**, per compressió (cicle **Dièsel**).
:::

## 4.1 Els quatre temps

![](img/quatre_temps.png){width=16.5cm}

En un motor de **quatre temps** el cicle dura **dues voltes** del cigonyal. **Admissió:** el pistó baixa i, amb la vàlvula d'admissió oberta, entra aire (en el dièsel i en la gasolina d'injecció directa) o mescla d'aire i combustible. **Compressió:** el pistó puja amb les vàlvules tancades; el volum passa de $V_1$ a $V_2$, i la **relació de compressió** és $r=V_1/V_2$. **Expansió:** prop del PMS salta l'espurna de la bugia (gasolina) o s'injecta el gasoil, que s'encén sol perquè l'aire comprimit és a més de 500 °C; la pressió empeny el pistó. És **l'únic temps que fa treball**; el volant d'inèrcia acumula energia per als altres tres. **Escapament:** el pistó puja i expulsa els gasos per la vàlvula d'escapament. En el motor real les vàlvules s'obren i es tanquen amb **avançaments i retards** (l'encreuament de vàlvules), perquè els gasos tenen inèrcia.

Els elements principals són el bloc i la culata, el pistó amb els segments, la biela, el cigonyal, el volant i la distribució (l'arbre de lleves, que gira a la meitat de velocitat del cigonyal, obre les vàlvules). Hi ha, a més, els sistemes d'alimentació (injecció), encesa, lubricació i refrigeració. La cilindrada és $V_D=\dfrac{\pi D^2}{4}\,s$ per cilindre, on $D$ és el diàmetre i $s$ la carrera, i la potència és $P=M\,\omega$ (parell per velocitat angular).

## 4.2 Otto contra dièsel ★

| | Gasolina (cicle Otto) | Dièsel |
|----------------|----------------------------------|----------------------------------|
| Encesa | Espurna de la bugia | Autoinflamació per compressió |
| Aportació de calor (cicle ideal) | A volum constant | A pressió constant |
| Relació de compressió | 8-12,5 (límit: el **picat**) | 15-22 |
| Rendiment real | 30-40 % | 40-45 % (camió rècord: 53 %) |
| Regulació de la potència | Papallona: estrangula l'aire | Quantitat de gasoil injectat |
| Emissions crítiques | CO, HC, NOx (catalitzador de tres vies) | NOx i partícules (filtre i urea) |

El rendiment del **cicle Otto** ideal depèn només de $r$:

$$\eta_{Otto}=1-\dfrac{1}{r^{\gamma-1}}\;\;\;\;\;\;\eta_{D}=1-\dfrac{1}{r^{\gamma-1}}\cdot\dfrac{r_c^{\gamma}-1}{\gamma\,(r_c-1)}$$

on $\eta_D$ és el rendiment del dièsel i $r_c$ la relació d'injecció (volum al final de la combustió dividit pel volum al PMS). Si $r$ és la mateixa, l'Otto rendeix més. Però el motor de gasolina no pot comprimir gaire, perquè la mescla s'encendria sola abans d'hora i faria **picar** el motor (detonació); per això el dièsel, que només comprimeix aire, treballa amb una $r$ gairebé doble i, a la pràctica, rendeix més.

![](img/casos_motors.png){width=16.5cm}

**Casos reals: on és avui el límit.** El rendiment efectiu d'un motor de cotxe de carrer era del 25-30 % fa vint anys. Toyota va presentar el 2017 motors de gasolina de sèrie del 40-41 %, i el motor de la Fórmula 1 de Mercedes va superar el **50 %** a la bancada el 2017, quan el primer motor híbrid de l'equip, del 2014, en feia un 44 % (Motorsport, 2017). En aquest motor hi ha gairebé tot el que explica el tema: injecció directa, combustió pobra, turbocompressor i, sobretot, recuperació de la calor dels gasos d'escapament amb un generador elèctric acoblat al turbo. El rècord dels camions és el dièsel de Weichai, amb un 53 % (DieselNet, 2024). I els grans dièsels marins de dos temps se situen al voltant del 52 %.

**El cicle Atkinson dels híbrids.** Els motors de gasolina dels cotxes híbrids fan servir sovint un cicle **Atkinson** (o Miller): tanquen la vàlvula d'admissió tard, de manera que la compressió efectiva és curta i l'expansió és llarga. Així eviten el picat amb una relació d'expansió alta i aprofiten millor l'energia dels gasos. A canvi, el motor dona menys potència per cilindrada, però en un híbrid aquesta mancança la cobreix el motor elèctric. És un bon exemple de com la termodinàmica i l'electrificació es combinen.

![](img/otto_diesel.png){width=16.5cm}

## 4.3 Dos temps, sobrealimentació i Wankel

El motor de **dos temps** fa el cicle en una sola volta: el pistó obre i tanca les **lumbreres** de la paret del cilindre, i l'admissió i l'escapament se solapen. És senzill, lleuger i dona molta potència per cilindrada, però part de la mescla fresca s'escapa sense cremar i, en els de cicle Otto petits, l'oli es barreja amb la gasolina: **consumeix més i contamina més**. Per això ha desaparegut de les motos de carretera i queda en eines petites. A l'altre extrem, els grans **dièsels marins lents de dos temps**, amb vàlvula d'escapament i escombratge per bufador, són els motors tèrmics més eficients que existeixen, per sobre del 50 %.

La **sobrealimentació** fa entrar més aire al cilindre per cremar més combustible amb el mateix motor. El **turbocompressor** aprofita l'energia dels gasos d'escapament per moure una turbina que fa girar un compressor; l'**intercooler** refreda l'aire comprimit perquè sigui més dens. Permet el *downsizing*: motors més petits amb la mateixa potència i menys consum.

El **motor Wankel** substitueix el pistó per un rotor triangular que gira dins una carcassa en forma d'epitrocoide; els tres vèrtexs delimiten tres cambres on passen els quatre temps alhora. És compacte i no vibra, però té problemes d'estanquitat i consum. Mazda el va deixar de fer servir com a motor principal el 2012 i l'ha recuperat com a generador per allargar l'autonomia d'un cotxe elèctric (MX-30 R-EV, 2023).

::: {custom-style="Alerta"}
**⚠ No diguis** «motor d'explosió» com a nom tècnic: la combustió normal és una **deflagració** ràpida i controlada; l'explosió (detonació) és justament l'avaria, el picat. Tampoc no diguis que el dos temps «consumeix menys»: consumeix més per la mescla que s'escapa.
:::

# ![](img/ic_turbina_D.png){height=0.55cm} 5 · Turbines i cicle combinat ★

::: {custom-style="Clau"}
**★ En una línia:** la **turbina de vapor** segueix el **cicle de Rankine** i genera la major part de l'electricitat tèrmica i nuclear del món; la **turbina de gas** segueix el **cicle de Brayton** i mou els avions i moltes centrals. Si s'aprofita la calor de l'escapament de la de gas per fer vapor, s'obté el **cicle combinat**: **64,18 %**, rècord del 2024 (Siemens Energy, Keadby 2).
:::

## 5.1 Turbina de vapor i cicle de Rankine

En una central tèrmica, una **bomba** puja la pressió de l'aigua líquida; a la **caldera** l'aigua s'escalfa, s'evapora i se sobreescalfa a pressió constant; a la **turbina** el vapor s'expandeix i fa girar el rotor; i al **condensador** torna a líquid, cedint calor al riu, al mar o a una torre de refrigeració. És el **cicle de Rankine**, la versió pràctica del de Carnot per a un fluid que canvia de fase: la calor entra i surt a **pressió constant**. Com que el líquid gairebé no es comprimeix, la bomba consumeix molt poc treball comparat amb el que dona la turbina; aquest és el gran avantatge del cicle.

$$\eta_{Rankine}=1-\dfrac{Q_{condensador}}{Q_{caldera}}$$

Per pujar-ne el rendiment es fa servir el **sobreescalfament**, el **reescalfament** entre etapes de turbina, la **regeneració** (escalfar l'aigua d'alimentació amb vapor extret de la turbina) i les **pressions supercrítiques**. Una central de carbó clàssica arriba al 38-45 %. Les turbines poden ser **d'acció** (el vapor s'expandeix a les toberes fixes i empeny els àlabs mòbils, com la de De Laval) o **de reacció** (també s'expandeix als àlabs mòbils, com la de Parsons); les grans són d'etapes múltiples i combinen els dos principis. Les nuclears espanyoles i les termosolars de torre o de cilindres parabòlics fan servir també el cicle de Rankine: només canvia d'on ve la calor.

## 5.2 Turbina de gas i cicle de Brayton

La turbina de gas té tres parts sobre un mateix eix: un **compressor** que aspira l'aire i en puja la pressió (relacions de 15 a 40), una **cambra de combustió** on es crema el combustible a pressió constant, i una **turbina** on s'expandeixen els gasos calents. La turbina mou el compressor, que se'n queda més de la meitat del treball, i la resta és el treball útil. El cicle ideal és el **de Brayton** (dues adiabàtiques i dues isòbares):

$$\eta_{Brayton}=1-\dfrac{1}{r_p^{(\gamma-1)/\gamma}}$$

on $r_p$ és la relació de pressions. El límit és la **temperatura d'entrada a la turbina** (avui més de 1.500 °C, amb àlabs de superaliatges monocristal·lins, refrigerats per dins i amb recobriments ceràmics). En cicle simple el rendiment és del 35-42 %. Els avantatges són la potència per quilo, l'arrencada en minuts i el fet que pot cremar gas natural, querosè, biogàs i, cada cop més, barreges amb hidrogen.

**A l'aviació**, la turbina mou un reactor. En el **turboreactor** pur, tota l'empenta ve del raig de gasos. En el **turboventilador** (*turbofan*) dels avions comercials, un gran ventilador mou molt d'aire per fora del nucli; la relació de derivació arriba a 10:1 o més, i això fa el motor més eficient i menys sorollós. El **turbohèlix** mou una hèlice i és habitual en avions regionals.

## 5.3 El cicle combinat ★

Una turbina de gas llença els gasos a uns 600 °C: és calor de molta qualitat que es perdria per la xemeneia. En un **cicle combinat**, aquests gasos passen per una **caldera de recuperació** que genera vapor per a una turbina de vapor. És la suma de dos cicles en cascada: el Brayton aprofita la temperatura alta i el Rankine, la mitjana.

![](img/cicle_combinat.png){width=16.5cm}

El rècord mundial és del **64,18 %**, assolit per Siemens Energy a la central Keadby 2 (Regne Unit) i verificat el maig del 2024 (Guinness World Records, 2024). Les primeres centrals de cicle combinat a Espanya van entrar en servei fa uns vint anys, i avui són la tecnologia gestionable que dona estabilitat al sistema quan les renovables no hi arriben: després de l'apagada del 28 d'abril de 2025, Red Eléctrica va operar en un «mode reforçat» amb més cicles combinats (REE, 2026). La **cogeneració** és una idea germana: aprofitar la calor residual d'un motor o d'una turbina per a un procés industrial o per a la calefacció.

::: {custom-style="Memoria"}
**◆ Truc per no confondre Rankine i Brayton:** **R**ankine = **R**ecanvi de fase (aigua ↔ vapor, condensador, combustió externa). **B**rayton = **B**ufa aire (compressor, gasos, combustió interna). Els dos reben i cedeixen la calor a pressió constant.
:::

**Altres motors de combustió externa.** El **motor Stirling** treballa amb un gas tancat (aire, heli o hidrogen) que passa entre una zona calenta i una de freda a través d'un **regenerador**. El seu cicle ideal (dues isotermes i dues isòcores amb regeneració) té el rendiment de Carnot. És silenciós i accepta qualsevol font de calor, per això s'ha fet servir en submarins, plats solars, cogeneració domèstica i aplicacions espacials. La **màquina de vapor alternativa**, finalment, avui només té interès històric i museístic.

# ![](img/ic_floc_D.png){height=0.55cm} 6 · Màquines frigorífiques i bomba de calor ★

::: {custom-style="Clau"}
**★ En una línia:** un **compressor** consumeix treball i fa circular un refrigerant que **s'evapora** a baixa pressió (absorbeix calor del focus fred) i **es condensa** a alta pressió (cedeix calor al focus calent). Si volem el fred, és una **nevera**; si volem la calor, és una **bomba de calor**. És la mateixa màquina: una bomba de calor amb **COP 3-5** dona de 3 a 5 kWh de calor per cada kWh elèctric.
:::

## 6.1 El cicle de compressió de vapor

![](img/frigorific.png){width=16.5cm}

El circuit té quatre elements. A l'**evaporador** el refrigerant, a baixa pressió i baixa temperatura (per exemple, −10 °C), bull i absorbeix la calor $Q_f$ de l'interior de la nevera. El **compressor**, mogut per un motor elèctric, aspira el vapor i en puja la pressió i la temperatura; aquí entra el treball $W$. Al **condensador** (la reixa negra del darrere de la nevera, o la unitat exterior de l'aire condicionat a l'estiu) el refrigerant es condensa i cedeix $Q_c=Q_f+W$. La **vàlvula d'expansió** o el tub capil·lar fa baixar la pressió de cop, sense fer treball, i el líquid surt molt fred cap a l'evaporador. Les bombes de calor reversibles tenen una **vàlvula de quatre vies** que inverteix el sentit del circuit: l'hivern escalfen la casa i l'estiu la refreden.

**La refrigeració per absorció** substitueix el compressor per un «compressor tèrmic»: un absorbent dissol el vapor de refrigerant a baixa pressió i, escalfant la dissolució, se separa a alta pressió. Funciona amb calor (gas, sol, calor residual) i gairebé sense electricitat. Hi ha dues parelles clàssiques: **aigua (refrigerant) i bromur de liti (absorbent)** per a climatització, i **amoníac (refrigerant) i aigua (absorbent)** per a temperatures sota zero i neveres de càmping.

## 6.2 El COP: l'energia que es trasllada ★

![](img/cop.png){width=16.5cm}

El límit de Carnot per a una bomba de calor que escalfa aigua a 35 °C amb aire exterior a 5 °C és $COP=308/30=10{,}3$. Les reals donen de 3 a 5, perquè els intercanvis de calor necessiten diferències de temperatura i el compressor té pèrdues. Dues conseqüències pràctiques: el COP **baixa quan fa més fred a fora** i **quan l'aigua de calefacció ha d'estar més calenta**. Per això la bomba de calor funciona millor amb terra radiant (30-35 °C) que amb radiadors antics (70 °C), i la **geotèrmica**, que agafa la calor del subsòl a una temperatura estable, té COP més alts. A les fitxes tècniques el rendiment estacional es dona com a **SCOP** (calefacció) i **SEER** (refrigeració). Les normes europees consideren renovable la calor que la bomba de calor extreu de l'aire, l'aigua o el terreny.

**Funciona quan fa molt de fred?** Sí, però amb un COP més baix, perquè la diferència de temperatures creix. Una bomba de calor aire-aigua moderna pot treballar a −15 o −20 °C exteriors, i els països nòrdics, que són els que tenen més bombes de calor per habitant d'Europa, ho demostren cada hivern. A temperatures properes a 0 °C i amb humitat, la bateria exterior es gela i la màquina ha de fer cicles de **desglaç** invertint el circuit uns minuts, cosa que també en rebaixa el rendiment estacional. Per això el que compta a la factura és el SCOP i no el COP d'una fitxa a 7 °C.

## 6.3 Els refrigerants: de la capa d'ozó al clima

Els primers refrigerants (amoníac, diòxid de sofre, clorur de metil) eren tòxics. Els **CFC** (freons), segurs i estables, van resultar destruir l'ozó i el **Protocol de Montreal** (1987) els va prohibir. Els seus substituts, els **HFC** (com el R-134a o el R-410A), no afecten l'ozó, però tenen un **potencial d'escalfament global (PCA)** de milers de vegades el del CO₂. El **Reglament (UE) 2024/573** de gasos fluorats n'accelera l'eliminació: a partir de l'**1 de gener de 2027** queden prohibides les bombes de calor partides aire-aigua de fins a 12 kW amb refrigerants de PCA ≥ 150; el 2029 s'hi afegeixen els splits aire-aire, i el **2035** no s'hi podrà fer servir cap gas fluorat (Reglament (UE) 2024/573; Comissió Europea). Per això el sector torna als **refrigerants naturals**: **R-290** (propà, PCA ≈ 3), **R-744** (CO₂, PCA 1) i **R-717** (amoníac, en la indústria). El propà és inflamable i obliga a limitar-ne la càrrega.

::: {custom-style="Alerta"}
**⚠ No diguis** que una bomba de calor té «un rendiment del 400 %»: no crea energia. El COP de 4 vol dir que per cada kWh elèctric en treu 3 de l'aire i en lliura 4 a casa; el primer principi es compleix. Tampoc no diguis que la vàlvula d'expansió és «una turbina»: és una laminació sense treball.
:::

# ![](img/ic_formula_D.png){height=0.55cm} 7 · Exemple numèric resolt ★

::: {custom-style="Exemple"}
**▶ Enunciat.** Un motor de gasolina té una relació de compressió $r=10$ i treballa amb aire ($\gamma=1{,}4$). (a) Calcula el rendiment del cicle Otto ideal. (b) Si el cicle real (indicat) aprofita el 70 % del treball ideal i les pèrdues mecàniques s'emporten un 15 % del que queda, quina energia arriba al cigonyal per cada 100 kJ de combustible? (c) Compara-ho amb el límit de Carnot si la combustió arriba a 2.500 K i l'ambient és a 300 K.
:::

**(a) Rendiment ideal:** $\eta_{Otto}=1-\dfrac{1}{10^{0{,}4}}=1-\dfrac{1}{2{,}512}=0{,}602$, és a dir, un **60,2 %**.

**(b) Cadena de rendiments:** $\eta_{total}=0{,}602\cdot0{,}70\cdot0{,}85=0{,}358$. De cada 100 kJ en surten uns **36 kJ** al cigonyal.

![](img/exemple.png){width=16.5cm}

**(c) Carnot:** $\eta_{Carnot}=1-\dfrac{300}{2.500}=0{,}88$, un **88 %**. El cicle Otto no hi arriba perquè la calor no entra tota a la temperatura màxima: entra mentre la temperatura puja de la del final de la compressió a la màxima, i surt a temperatures molt per sobre de l'ambient.

::: {custom-style="Clau"}
**★ Conclusió:** el motor de gasolina llença dos terços de l'energia del combustible: un 40 % l'exigeix el segon principi, i la resta són irreversibilitats (calor a les parets, combustió no instantània, fregaments). Pujar $r$ milloraria el rendiment, però topa amb el picat: és un **compromís tècnic**, i explica per què el dièsel rendeix més i per què els cotxes híbrids fan treballar el motor tèrmic en el seu punt òptim.
:::

**Variant per a l'ESO (la nevera de la SA).** Una nevera consumeix 0,3 kWh al dia i té un COP de 2. Quanta calor treu de dins? $Q_f=COP\cdot W=2\cdot0{,}3=0{,}6\ \text{kWh}$. Quanta en llença a la cuina? $Q_c=Q_f+W=0{,}9\ \text{kWh}$. Per això la reixa del darrere és calenta, i per això deixar la porta oberta **no refreda la cuina**: la nevera hi tira més calor de la que n'agafa.

## 7.1 Segon exemple: el cicle combinat en cascada ★

::: {custom-style="Exemple"}
**▶ Enunciat.** En un cicle combinat, la turbina de gas té un rendiment del 40 %. La caldera de recuperació i la turbina de vapor converteixen en treball el 35 % de la calor que surt per l'escapament de la turbina de gas. Quin és el rendiment global? Quant combustible s'estalvia respecte d'una central de cicle simple del 40 % per produir la mateixa electricitat?
:::

![](img/cascada.png){width=16.5cm}

De cada 100 unitats de combustible, la turbina de gas en converteix 40 en treball i en deixa sortir 60 amb els gasos calents. El cicle de vapor en recupera el 35 %, és a dir, 21 més. En general:

$$\eta_{cc}=\eta_g+\eta_v\,(1-\eta_g)=0{,}40+0{,}35\cdot0{,}60=0{,}61$$

Per produir 61 unitats d'electricitat, una turbina de gas sola necessitaria $61/0{,}40=152{,}5$ unitats de combustible; el cicle combinat en fa servir 100. L'estalvi és d'un **34 %** de combustible, i el mateix percentatge de CO₂.

::: {custom-style="Clau"}
**★ Conclusió:** el cicle combinat no viola Carnot: posa dues màquines **en sèrie tèrmica**, una que treballa entre ~1.500 °C i ~600 °C i una altra entre ~600 °C i ~30 °C. La fórmula és la mateixa que farem servir per a qualsevol aprofitament en cascada, com la cogeneració, i explica per què el rècord de Keadby 2 (64 %) és impossible per a qualsevol de les dues màquines per separat.
:::

## 7.2 Variant de batxillerat: com escalfem una casa? ★

::: {custom-style="Exemple"}
**▶ Enunciat (Tecnologia i Enginyeria I, criteri 6.1).** Un habitatge necessita 10.000 kWh de calor l'any. Compara el cost i les emissions de tres sistemes: una resistència elèctrica ($\eta=1$), una caldera de gas de condensació ($\eta=0{,}95$) i una bomba de calor aire-aigua amb un SCOP de 3,5. Hipòtesis, impostos inclosos: electricitat a 0,15 €/kWh i 0,145 kg CO₂/kWh; gas a 0,065 €/kWh i 0,20 kg CO₂/kWh.
:::

**Energia que cal comprar.** Resistència: 10.000 kWh elèctrics. Caldera: $10.000/0{,}95=10.526$ kWh de gas. Bomba de calor: $10.000/3{,}5=2.857$ kWh elèctrics.

**Cost.** Resistència: 1.500 €. Caldera: 684 €. Bomba de calor: 429 €. **Emissions.** Resistència: 1.450 kg. Caldera: 2.105 kg. Bomba de calor: 414 kg.

![](img/calefaccio.png){width=16.5cm}

::: {custom-style="Clau"}
**★ Conclusió:** la bomba de calor és la més barata i la que menys emet; la resistència és la més cara, i la caldera la que més emet. L'alumnat de batxillerat ha de saber justificar també els **límits del càlcul**: el resultat depèn dels preus, que el 2026 han variat molt (el terme variable de la TUR.2 de gas, sense impostos, va passar de 4,05 a 5,04 c€/kWh entre gener i octubre, BOE), del factor d'emissió de l'electricitat, que a Espanya ronda els 145 g CO₂ eq/kWh en cicle de vida (LowCarbonPower, 2026), de la inversió inicial, que és més alta en la bomba de calor, i de la temperatura d'impulsió de l'edifici.
:::

# ![](img/ic_rellotge_D.png){height=0.55cm} 8 · Les màquines tèrmiques avui en xifres ★

![](img/xifres_avui.png){width=16.5cm}

![](img/rendiments.png){width=16.5cm}

| Dada | Valor | Font (any) |
|----------------------|------------------------------------------|---------------|
| Rècord de cicle combinat | **64,18 %**, Keadby 2 (Regne Unit), turbina de Siemens Energy, verificat el 21 de maig de 2024 | Guinness World Records, 2024 |
| Rècord de dièsel | **53,09 %** de rendiment efectiu en un dièsel de camió de Weichai Power, certificat per TÜV SÜD (abril del 2024) | DieselNet, 2024 |
| Bombes de calor | **2,88 milions** venudes el 2025 en 21 països europeus (+13 %); parc de 29,3 milions | EHPA, 2026 |
| Gasos fluorats | Des de l'1/1/2027, prohibides les bombes de calor partides aire-aigua ≤ 12 kW amb PCA ≥ 150; 2035, cap gas fluorat en splits ≤ 12 kW | Reglament (UE) 2024/573 |
| Euro 7 | Nous tipus de turismes i furgonetes des del **29/11/2026**; totes les matriculacions des del 29/11/2027; inclou partícules de frens i pneumàtics i 200.000 km o 10 anys de durabilitat | Reglament (UE) 2024/1257 |
| CO₂ dels cotxes 2035 | Proposta de passar de −100 % a **−90 %** respecte del 2021 (en negociació) | Comissió Europea, desembre del 2025 |

## 8.1 Preguntes probables del tribunal, amb la resposta

**«Si el dièsel rendeix més, per què contamina més?»** Perquè rendiment i emissions locals són coses diferents. El dièsel emet menys CO₂ per km, justament perquè rendeix més, però treballa amb excés d'aire i a temperatures de combustió altes, que afavoreixen els **NOx**, i la injecció de gasoil líquid genera **partícules**. Per això necessita filtre de partícules i un sistema de reducció catalítica amb urea (AdBlue). El motor de gasolina, amb una mescla estequiomètrica, pot fer servir el catalitzador de tres vies, molt eficaç.

**«Per què un cotxe elèctric és més eficient que un de combustió?»** Perquè el motor elèctric no és una màquina tèrmica: converteix electricitat en treball amb un 90 % de rendiment, sense passar per calor ni topar amb Carnot. El debat honest és d'on ve l'electricitat (tema 1): si ve d'una central tèrmica, una part del límit de Carnot s'ha pagat a la central, però amb un rendiment de cicle combinat (~60 %) molt més alt que el d'un motor de cotxe en ciutat.

**«Què és la cogeneració i per què és eficient?»** És produir electricitat i calor útil alhora amb el mateix combustible. La calor que una central llençaria al condensador s'aprofita en un procés industrial o en una xarxa de calor. El rendiment elèctric no canvia, però el **global** passa del 40 % al 75-90 %. És la mateixa idea de la cascada de l'apartat 7.1, amb una màquina tèrmica i un usuari de calor.

**«Com explicaria el COP a un alumnat de 3r?»** Amb una analogia: la bomba de calor és com un ascensor de calor. L'electricitat és el que paguem per pujar la calor de fora (més freda) a dins (més calenta); com que no la fabriquem, sinó que la traslladem, en podem pujar més de la que paguem. I després ho mesurem amb la nevera de l'aula, que és el millor laboratori.

# ![](img/ic_alumnes_D.png){height=0.55cm} 9 · Aplicació a l'aula (LOMLOE)

::: {custom-style="Clau"}
**★ En una línia (4 minuts):** on encaixa (Decret 175/2022 i Decret 171/2022) → la SA «Com pot una nevera escalfar una casa?» → avaluació i DUA → seguretat.
:::

## 9.1 On encaixa

| Etapa i matèria | Competència i criteri | Sabers |
|------------------|--------------------------|----------------------------------|
| **Tecnologia i Digitalització, 1r-3r d'ESO** (Decret 175/2022) | **CE7**: ús sostenible de la tecnologia i valoració del seu impacte | Bloc *Tecnologia sostenible*: l'energia, l'eficiència i el consum responsable (etiqueta energètica de la nevera i de la bomba de calor) |
| **Tecnologia, 4t d'ESO** (optativa) | Aprofundiment amb càlcul i projecte | Energia, màquines i instal·lacions de l'habitatge (calefacció i climatització) |
| **Tecnologia i Enginyeria I, 1r de batx.** (Decret 171/2022) | **CE6**, **criteri 6.1**: analitzar i avaluar sistemes energètics i calcular-ne l'eficiència i l'impacte | Bloc *Tecnologia sostenible*: rendiment, cicles i eficiència energètica |
| **Tecnologia i Enginyeria II, 2n de batx.** | Anàlisi de sistemes mecànics (verifica el número de la CE i del criteri a la versió consolidada) | Bloc *Sistemes mecànics*: **màquines tèrmiques** (motors, màquina frigorífica i bomba de calor), cicles i rendiments |

**Interdisciplinarietat:** Física i Química (calor, temperatura, gasos, primer principi), Matemàtiques (funcions potència, logaritmes en el rendiment d'Otto, àrees en el diagrama $p$-$V$), Biologia i Ciències de la Terra (canvi climàtic, gasos d'efecte d'hivernacle) i Història (Revolució Industrial). *Nota: el Decret 171/2022 es va modificar el 2026; abans de la prova, comprova la versió consolidada.*

## 9.2 Mini situació d'aprenentatge: «Com pot una nevera escalfar una casa?» ★

::: {custom-style="Clau"}
**★ Repte (3r d'ESO, 7 sessions):** l'institut ha de canviar la caldera de gasoil. La direcció dubta entre una caldera de gas i una bomba de calor, i ha llegit que la bomba de calor «és com una nevera al revés». L'alumnat ho ha de comprovar amb mesures i fer-li una recomanació argumentada.
:::

![](img/sa_fases.png){width=16.5cm}

| Fase | Què fan | Saber o competència |
|------------|------------------------------------------------|----------------|
| 1 Activació | Toquen la reixa del darrere de la nevera de l'institut: per què és calenta si la nevera fa fred? Predicció escrita. Concepcions prèvies: «el fred entra», «la nevera fabrica fred» | Pensament crític |
| 2 Investigació | Focus calent i fred, $Q_c=W+Q_f$, COP; vídeo del circuit frigorífic; lectura d'una etiqueta energètica | CE7 |
| 3 Mesura | Amb un endoll mesurador (kWh) i termòmetres, mesuren el consum de la nevera i calculen la calor que llença; si l'institut té split, mesuren la temperatura de l'aire a l'entrada i la sortida de la unitat interior | Mesura, càlcul i incertesa |
| 4 Decisió | Comparen el cost i les emissions per kWh de calor: resistència, caldera de gas i bomba de calor (COP 3,5) | CE7 i matemàtiques |
| 5 Comunicació | Informe breu i infografia per a la direcció, amb la recomanació i els seus límits | Comunicació |

**Avaluació:** rúbrica de la CE7 (argumentació amb dades) i del procés de mesura, diari de laboratori i coavaluació de l'informe. **DUA:** guia de mesura amb fotos, full de càlcul amb les fórmules com a bastida, rols rotatius al grup (mesura, càlcul, redacció, disseny) i lliurament escrit, oral o en vídeo. **Context local:** a Caldes de Montbui l'aigua termal brolla a uns 74 °C a la Font del Lleó; com a ampliació, l'alumnat pot discutir per què aquesta aigua escalfa sense bomba de calor (és més calenta que la calefacció) i com una bomba de calor podria aprofitar l'aigua termal un cop refredada.

## 9.3 Seguretat

::: {custom-style="Alerta"}
**⚠ A l'aula:** **no s'obre mai el circuit frigorífic**. La manipulació de refrigerants requereix un professional certificat (RD 115/2017), i el R-290 és inflamable. L'alumnat només mesura per fora: no toca connexions de 230 V, el mesurador s'endolla i es desendolla amb l'aparell aturat i les superfícies del condensador i dels tubs poden cremar. **⚠ Motors:** mai no s'engega un motor de combustió en un espai tancat (monòxid de carboni); els combustibles es guarden en recipients homologats. Si es fa una maqueta de motor Stirling, s'escalfa amb una espelma o aigua calenta, mai amb un fogonet. **Marc:** Llei 31/1995 de prevenció de riscos laborals i normes d'aula-taller (temes 17-19).
:::

## 9.4 Idees prèvies i progressió per cursos

Les idees prèvies d'aquest tema són de les més estudiades en didàctica de les ciències. L'alumnat confon **calor i temperatura** («aquest jersei fa calor»), pensa que el fred és una substància que entra o que es fabrica, creu que la calor «puja» (confonent-la amb l'aire calent que puja per convecció) i que una màquina ben feta podria aprofitar tota l'energia del combustible. També és molt comú pensar que deixar la nevera oberta refreda la cuina. L'estratègia que funciona és fer **prediccions que fallen**: tocar la reixa de la nevera, mesurar la temperatura de la cuina amb la porta oberta, o comparar el consum d'un escalfador de resistència i d'una bomba de calor amb un endoll mesurador. La idea que cal deixar ben instal·lada és que **la calor sempre va del calent al fred**, i que per fer-la anar al revés cal pagar amb treball.

![](img/progressio.png){width=16.5cm}

La **progressió** comença per la diferència entre calor i temperatura a 1r i 2n d'ESO. A 3r arriba la idea de la nevera que trasllada calor i la lectura de l'etiqueta energètica, que és on encaixa la SA del tema. A 4t, la calefacció de l'habitatge i el COP amb càlcul. A 1r de batxillerat, el rendiment, les centrals i els cicles des del punt de vista energètic (criteri 6.1), i a 2n, l'estudi tècnic de les màquines: Otto, dièsel, Rankine, Brayton i el cicle frigorífic, amb el diagrama $p$-$V$.

::: {custom-style="Memoria"}
**◆ Frase per a l'aula: «la calor baixa sola; per pujar-la, cal pagar».** Resumeix els dos enunciats del segon principi i serveix igual per al motor que per a la nevera.
:::

# ![](img/ic_check_D.png){height=0.55cm} 10 · Conclusió ★

::: {custom-style="Clau"}
Totes les màquines tèrmiques fan el mateix: moure calor entre dos focus. Si la calor baixa, en traiem treball, però el **segon principi** ens obliga a llençar-ne una part: per això un motor de cotxe no passa del 40 % i el millor cicle combinat arriba al 64 %. Si fem pujar la calor amb treball, tenim la nevera i la **bomba de calor**, que lliura més calor que l'electricitat que consumeix. El repte d'aquesta dècada és fer menys combustió i més bomba de calor, i fer la combustió que quedi, la més eficient possible.
:::

A l'aula, el tema permet passar de «la nevera fabrica fred» a «la nevera trasllada calor», i de «el motor gasta benzina» a «el motor només en pot aprofitar una part, i podem saber quina». Connecta amb els temes 1 (centrals), 3 (consum i transport), 4 (impacte i emissions), 45 (biela-manovella), 50 (electrodomèstics) i 52 (calefacció).

# ![](img/ic_llibre_D.png){height=0.55cm} 11 · Bibliografia i fonts

**Dades i normativa (consultades el desembre del 2026):** Guinness World Records, *Most efficient combined cycle power plant* (Keadby 2, 2024) · DieselNet, *Weichai launches a 53% BTE heavy-duty diesel engine* (abril del 2024) · EHPA, *European heat pump sales increased 13 % last year* (2026) i *Pump it up* (març del 2026) · Reglament (UE) 2024/573 sobre gasos fluorats i Comissió Europea, fitxa d'aire condicionat i bombes de calor · Reglament (UE) 2024/1257 (Euro 7) · Comissió Europea, proposta de revisió de les normes de CO₂ de turismes i furgonetes (16 de desembre de 2025) · REE, notes sobre l'operació reforçada després del 28A.

**Normativa d'aula i currículum:** Decret 175/2022 (ESO) i Decret 171/2022 (batxillerat) · RD 1027/2007 (RITE) · RD 115/2017 (gasos fluorats, certificació de manipuladors) · Llei 31/1995.

**Llibres:** Çengel i Boles, *Termodinámica* (McGraw-Hill) · Mataix, *Turbomáquinas térmicas* (Dossat) · Muñoz Torralbo, *Motores de combustión interna* · Moran i Shapiro, *Fundamentos de termodinámica técnica* (Reverté) · llibres de text de Tecnologia i Enginyeria I i II · TERMCAT, terminologia de la termodinàmica.

**Material base:** Oposinet T5/Tema 47, contrastat amb T2/Tema 47 i T1/Tema 47 (i l'índex de T4/Tema 47).

# ![](img/ic_alerta_D.png){height=0.55cm} 12 · Annexos

## 12.1 Errors dels temaris antics

::: {custom-style="Alerta"}
**⚠ No els repeteixis.** Si el tribunal hi insisteix, corregeix-los amb elegància.
:::

| El temari diu | El correcte |
|----------------------------------|------------------------------------------|
| El segon principi «el va establir Carnot» | Carnot (1824) en va posar les bases; l'enunciat és de **Clausius** (1850) i **Kelvin** (1851) |
| La frigorífica funciona «consumint calor» | Consumeix **treball** (o calor d'alta temperatura, en l'absorció) |
| Balanç: «el treball que entra és igual al que surt» | Balanç d'un cicle: $Q_c=W+Q_f$ |
| Turbines «de combustió a volum constant: cicle Brayton» | El Brayton aporta la calor a **pressió constant** |
| Rankine: «compressió isocòrica de 4 a 1» | És el **bombament** adiabàtic del líquid; el volum quasi no canvia perquè el líquid és incompressible |
| Avantatges del dos temps: «menor consum» | **Més consum** i més emissions (mescla que s'escapa) |
| Turbina de gas «només per sota de 100 MW» | Les grans turbines de gas passen de **500 MW**; en cicle combinat, fins al 64 % |
| Absorció: «l'aigua absorbeix el bromur de liti, que fa de refrigerant» | En el LiBr-aigua el **refrigerant és l'aigua** i el LiBr l'absorbent; en l'amoníac-aigua el refrigerant és l'amoníac |
| Refrigerants R-14 o R-30 (clorur de metil) com a exemples | Avui: R-32, R-290, R-744, R-1234yf; els HFC d'alt PCA s'eliminen (Reglament (UE) 2024/573) |
| «Rendiment» de la frigorífica amb $\eta$ | Es parla de **COP** (o EER, SCOP i SEER), que pot ser > 1 |

## 12.2 Reaprofitament per a altres temes

| Tema | Què se n'aprofita (apartat) |
|------------|--------------------------------------------------|
| **1 Producció d'energia** | Rankine i centrals (5.1) · cicle combinat i 64 % (5.3) · Carnot i torres de refrigeració (2.2) |
| **3 Consum** | Rendiments del transport (8) · bombes de calor i eficiència (6) |
| **4 Impacte ambiental** | Emissions de motors i Euro 7 (4.2 i 8) · refrigerants i PCA (6.3) |
| **45 Mecanismes** | Biela-manovella i volant d'inèrcia (4.1) |
| **50 Electrodomèstics** | La nevera i l'aire condicionat (6.1) · variant de l'exemple (7) |
| **52 Calefacció** | Bomba de calor, COP i temperatura d'impulsió (6.2) · cogeneració (5.3) |
| **Comú** | Introducció històrica (1), encaix al currículum (9.1), bibliografia (11) i la infografia dels tres focus |
