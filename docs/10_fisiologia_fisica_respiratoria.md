# 10. Fisiología y Física Completa del Sistema Respiratorio Humano

Este tratado recorre el viaje completo del aire desde el ambiente hasta el capilar pulmonar y la mitocondria, detallando las leyes físicas exactas, los gradientes de presión, la mecánica toracopulmonar y las interacciones hemodinámicas que sustentan la respiración normal y la ventilación mecánica.

---

## 1. Arquitectura Funcional y Recorrido del Aire (Las 23 Generaciones de Weibel)

El árbol respiratorio se divide en **23 generaciones dicotómicas** agrupadas en dos zonas funcionalmente opuestas:

| Zona | Generaciones (Weibel) | Estructuras | Área transversal total | Mecanismo de transporte | Función principal |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **Vía aérea superior** | — | Nariz, faringe, laringe | ~2–4 $\text{cm}^2$ | Flujo turbulento | Calienta a $37\,^\circ\text{C}$, humidifica al 100% ($P_{\text{H}_2\text{O}} = 47\text{ mmHg}$) y filtra partículas $> 5\text{–}10\,\mu\text{m}$ (~50% de la resistencia total en respiración nasal) |
| **Zona de conducción** | `0 – 16` | Tráquea (`0`), bronquios principales (`1`), lobares/segmentarios (`2–4`), bronquiolos terminales (`16`) | Tráquea `2.5 cm²` → Bronquiolos termin. `~180 cm²` | Convección (flujo másico) | Conduce el aire sin intercambio gaseoso; constituye el **espacio muerto anatómico** ($V_{DA} \approx 2\text{ mL/kg} \approx 150\text{ mL}$) |
| **Zona respiratoria** | `17 – 23` | Bronquiolos respiratorios (`17–19`), conductos alveolares (`20–22`), sacos alveolares (`23`, ~300–500 millones de alvéolos) | Explosión exponencial: **`> 10,000 cm²`** (superficie total `~70–100 m²`) | **Difusión molecular** (la velocidad convectiva cae casi a 0) | Intercambio gaseoso a través de la membrana alveolocapilar (espesor `0.2–0.5 μm`) |

---

## 2. Física del Flujo Aéreo y Resistencia ($R_{\text{aw}}$)

Para que el aire entre a los pulmones debe existir un gradiente de presión $\Delta P = P_{\text{boca}} - P_{\text{alv}}$. La oposición a ese flujo es la **resistencia de la vía aérea ($R_{\text{aw}}$)**:

$$\dot{V} = \frac{\Delta P}{R_{\text{aw}}} \iff \Delta P_{\text{resistivo}} = R_{\text{aw}} \cdot \dot{V}$$

### 2.1 Regímenes de flujo: Poiseuille, Reynolds y Rohrer
1. **Flujo laminar** (vías aéreas pequeñas, baja velocidad, número de Reynolds $Re < 2000$):
   $$R = \frac{8 \cdot \eta \cdot L}{\pi \cdot r^4}$$
   * **Ley de la cuarta potencia ($r^4$)**: reducir el radio de una vía aérea a la mitad (por broncoespasmo, edema o moco) **multiplica su resistencia por 16 veces** ($2^4 = 16$).
   * $\eta$ es la viscosidad del gas (por eso el *Heliox* —helio/oxígeno— ayuda en obstrucción de vía aérea grande, aunque más por densidad $\rho$ que por viscosidad).
2. **Número de Reynolds ($Re$)** (predice turbulencia):
   $$Re = \frac{2 \cdot r \cdot v \cdot \rho}{\eta}$$
   donde $\rho$ es la densidad del gas y $v$ la velocidad lineal. En tráquea y bronquios grandes (alta velocidad y bifurcaciones), $Re > 2000$ → **flujo turbulento**.
3. **Ecuación de Rohrer (flujo turbulento + transicional)**:
   $$\Delta P = K_1 \dot{V} + K_2 \dot{V}^2$$
   En flujo turbulento (tráquea, laringe, tubo endotraqueal), la presión necesaria crece con el **cuadrado del flujo** y depende de la **densidad $\rho$** del gas.

### 2.2 La gran paradoja de la resistencia en las vías pequeñas
* Aunque un bronquiolo individual tiene un radio diminuto, existen **millones en paralelo**. Como las resistencias en paralelo se suman por inversos ($\frac{1}{R_{\text{tot}}} = \sum \frac{1}{R_i}$), **más del 80% de la resistencia total reside en la tráquea y bronquios de mediano calibre (generaciones 0–7)**, mientras que las vías aéreas pequeñas ($< 2\text{ mm}$) aportan solo `~10–20%` en el sano ("zona silente del pulmón": pueden enfermarse gravemente antes de alterar la espirometría).
* **Tracción radial dependiente del volumen pulmonar**: a mayor volumen pulmonar, el parénquima tracciona hacia afuera las paredes bronquiolares abriéndolas → **$R_{\text{aw}}$ cae hiperbólicamente al subir el volumen pulmonar** y se dispara cerca del Volumen Residual.

### 2.3 Punto de Igual Presión (EPP) y Resistor de Starling (Compresión Dinámica Espiratoria)
Durante una espiración pasiva tranquila, $P_{\text{pl}}$ permanece negativa (`-5 cmH₂O`), manteniendo las vías abiertas. En espiración forzada o en obstrucción, los músculos espiratorios hacen positiva $P_{\text{pl}}$ (p. ej. `+20 cmH₂O`):
* En el alvéolo: $P_{\text{alv}} = P_{\text{pl}} + P_{\text{el}} = +20 + 10 = +30\text{ cmH}_2\text{O}$.
* A medida que el aire sale hacia la boca, pierde presión por fricción resistiva ($R\cdot\dot{V}$). En un punto del bronquio la presión intraluminal cae hasta igualar a $P_{\text{pl}}$ (`+20 cmH₂O`): ese es el **Punto de Igual Presión (EPP)**.
* Aguas abajo del EPP (hacia la boca), $P_{\text{lumen}} < P_{\text{pl}}$ → la presión transmural se vuelve negativa y **comprime dinámicamente la vía aérea** (mecanismo de **resistor de Starling**). Desde ese instante, empujar más fuerte con los músculos abdominales aumenta $P_{\text{pl}}$ y $P_{\text{alv}}$ por igual pero **NO aumenta el flujo espiratorio** (limitación al flujo espiratorio, EFL): el flujo queda fijado solo por $P_{\text{el}} / R_{\text{upstream}}$.

---

## 3. Estática Pulmonar: Presiones, Interacción Pulmón–Pared y Tensión Superficial

### 3.1 Mapa completo de presiones respiratorias
* **$P_{\text{atm}}$ ($P_B$)**: presión atmosférica (`760 mmHg` a nivel del mar; se toma como `0 cmH₂O` de referencia).
* **$P_{\text{alv}}$**: presión dentro del alvéolo (`0 cmH₂O` al final de espiración e inspiración sin flujo; `-1 a -2 cmH₂O` durante inspiración tranquila; `+1 a +2 cmH₂O` en espiración tranquila).
* **$P_{\text{pl}}$** (estimada en clínica por **$P_{\text{es}}$**): presión intrapleural (`-5 cmH₂O` en CRF; cae a `-8 a -10 cmH₂O` en inspiración tranquila). Es negativa porque el pulmón tiende a colapsarse hacia adentro y la caja torácica tiende a expandirse hacia afuera.
* **Presión Transpulmonar ($P_L$)**: es la **única presión que realmente distiende (o lesiona) el parénquima pulmonar**:
  $$P_L = P_{\text{alv}} - P_{\text{pl}}$$
* **Presión Transtorácica ($P_{\text{cw}}$)**: distiende la pared torácica: $P_{\text{cw}} = P_{\text{pl}} - P_{\text{atm}}$.
* **Presión Transrespiratoria ($P_{\text{rs}}$)**: $P_{\text{rs}} = P_{\text{alv}} - P_{\text{atm}} = P_L + P_{\text{cw}}$.

```mermaid
flowchart LR
    C["Centro Respiratorio\n(Complejo pre-Bötzinger)"] --> M["Contracción Diafragma\n(P_mus ↑)"]
    M --> P["Caída P_pl\n(-5 → -9 cmH₂O)"]
    P --> PL["Aumento P_L = P_alv - P_pl\n(+5 → +9 cmH₂O)"]
    PL --> V["Expansión Alveolar\n(P_alv cae a -1.5 cmH₂O)"]
    V --> F["Gradiente P_atm > P_alv\n→ Ingreso de Flujo (V̇ = ΔP/R_aw)"]
    F --> G["Difusión Alveolocapilar\n(Ley de Fick · V/Q · Hb)"]
```

### 3.2 Capacidad Residual Funcional (CRF), Distensibilidad ($C$) y Elastancia ($E$)
* **CRF (~2.3–2.5 L)**: volumen de reposo al final de una espiración pasiva donde el retroceso elástico del pulmón hacia adentro iguala exactamente al retroceso de la caja torácica hacia afuera ($P_{\text{el,L}} + P_{\text{el,cw}} = 0$).
* **Distensibilidad (Compliance, $C = \Delta V / \Delta P$)** y **Elastancia ($E = 1/C = \Delta P / \Delta V$)**:
  * Pulmón sano: $C_L \approx 150\text{–}200\text{ mL/cmH}_2\text{O}$ ($E_L \approx 5\text{–}7\text{ cmH}_2\text{O/L}$).
  * Pared torácica sana: $C_{\text{cw}} \approx 150\text{–}200\text{ mL/cmH}_2\text{O}$ ($E_{\text{cw}} \approx 5\text{–}7\text{ cmH}_2\text{O/L}$).
  * **En serie (sistema respiratorio total)**:
    $$\frac{1}{C_{\text{rs}}} = \frac{1}{C_L} + \frac{1}{C_{\text{cw}}} \iff E_{\text{rs}} = E_L + E_{\text{cw}} \implies C_{\text{rs,sano}} \approx 75\text{–}100\text{ mL/cmH}_2\text{O}$$
  * **Transmisión de presión a la pleura**: $\frac{\Delta P_{\text{pl}}}{\Delta P_{\text{aw}}} = \frac{E_{\text{cw}}}{E_{\text{rs}}}$. A mayor rigidez de pared torácica (obesidad, hipertensión abdominal), **mayor fracción** de la presión del ventilador se transmite a la pleura y al corazón (reduciendo el retorno venoso), mientras que **menor fracción** distiende realmente el pulmón ($P_L$).

### 3.3 Tensión Superficial, Ley de Laplace, Surfactante e Interdependencia Alveolar
1. **Ley de Laplace para una esfera líquida (alvéolo)**:
   $$P_{\text{colapso}} = \frac{2 T}{r}$$
   Si la tensión superficial $T$ fuera constante (como en agua pura), un alvéolo pequeño ($r$ menor) tendría mayor presión interna y se vaciaría colapsándose dentro de un alvéolo grande vecino.
2. **Surfactante pulmonar** (producido por **neumocitos tipo II**, compuesto ~80% por fosfolípidos, principalmente **DPPC — dipalmitoilfosfatidilcolina**, y proteínas SP-A/B/C/D):
   * Reduce $T$ en un 70–90% y, crucialmente, **reduce $T$ proporcionalmente más cuanto más pequeño es el radio $r$** (al concentrarse las moléculas en la interfase al espirar). Así iguala las presiones entre alvéolos de distinto tamaño, aumenta $C_L$, mantiene los alvéolos secos (reduce la succión hidrostática capilar) y produce **histéresis** en la curva P–V.
3. **Interdependencia alveolar (Mead, 1970)**:
   * Los alvéolos comparten septos conectivos en una red tridimensional. Si un alvéolo tiende a colapsarse, los alvéolos vecinos inflados tiran de sus paredes manteniéndolo abierto; pero **si un alvéolo colapsa por completo** (como en SDRA), las paredes adyacentes sufren un **multiplicador de tensión local (*stress raiser*) de hasta $4\times$** la presión transpulmonar global!

### 3.4 Gravedad, Gradiente Pleural y Zonas de West
* Por el peso hidrostático del propio pulmón, $P_{\text{pl}}$ es más negativa en el ápex (`-8 a -10 cmH₂O`, o zona no dependiente) que en las bases (`-2 a -3 cmH₂O`, zona dependiente).
* **Consecuencia en ventilación**: en CRF los alvéolos apicales ya están muy distendidos (parte alta/plana de la curva P–V, menor compliance regional), mientras que los basales parten más pequeños (parte empinada de la curva P–V) y **reciben mayor ventilación por unidad de volumen** en respiración espontánea.
* **Zonas de West de perfusión**:
  * **Zona 1** ($P_A > P_a > P_v$): capilares colapsados → espacio muerto alveolar (no existe normalmente en reposo, pero **aparece con PEEP alto o hipovolemia**!).
  * **Zona 2** ($P_a > P_A > P_v$): flujo en "cascada" regulado por $P_a - P_A$.
  * **Zona 3** ($P_a > P_v > P_A$): capilares abiertos de forma continua → flujo máximo en bases.

---

## 4. Dinámica Respiratoria: Ecuación de Movimiento, Constante $\tau$ y Trabajo (WOB)

$$P_{\text{aw}}(t) + P_{\text{mus}}(t) = \underbrace{R_{\text{aw}} \cdot \dot{V}(t)}_{\text{Carga resistiva}} + \underbrace{\frac{V(t)}{C_{\text{rs}}}}_{\text{Carga elástica}} + \underbrace{\text{PEEP}_{\text{tot}}}_{\text{Carga umbral}}$$

* **Constante de tiempo ($\tau = R_{\text{aw}} \cdot C_{\text{rs}}$)**: tiempo necesario para que una unidad alveolar alcance el `63.2%` de su llenado o vaciado pasivo ante un escalón de presión (`1τ = 63%`, `2τ = 86%`, `3τ = 95%`, `4τ = 98%`).
  * Sano: $R \approx 5\text{–}8$, $C \approx 0.06\text{–}0.08 \implies \tau \approx 0.35\text{–}0.55\text{ s}$ (vaciado completo en `1.1–1.6 s`).
* **Trabajo respiratorio (WOB, Diagrama de Campbell)**:
  * En reposo, el WOB consume apenas `~2–3%` del $\dot{V}\text{O}_2$ total (`~0.3–0.5 J/L`), pero en insuficiencia respiratoria grave puede escalar al `25–40%` del consumo total de oxígeno, robando perfusión a otros órganos y precipitando acidosis láctica.
  * **Principio de mínimo trabajo (Otis, 1950)**: a $V_T$ alto predomina el trabajo elástico; a FR alta predomina el trabajo resistivo y el espacio muerto. Por eso el paciente restrictivo respira **rápido y superficial** y el obstructivo tiende a respirar **lento y profundo**.

---

## 5. Control de la Respiración

1. **Generador de ritmo**: **Complejo pre-Bötzinger** (bulbo ventrolateral), grupos respiratorios dorsal (DRG, inspiración) y ventral (VRG, espiración activa), modulados por centros protuberanciales (neumotáxico y apnéustico).
2. **Quimiorreceptores centrales** (superficie ventral del bulbo): sensan el **pH del LCR**, que refleja casi instantáneamente la $P_a\text{CO}_2$ arterial (el $\text{CO}_2$ cruza libremente la barrera hematoencefálica). Aportan `~70–80%` del impulso ventilatorio normal.
3. **Quimiorreceptores periféricos** (cuerpos carotídeos y aórticos): sensan **hipoxemia ($P_a\text{O}_2 < 60\text{ mmHg}$)**, acidosis metabólica ($\text{H}^+$) e hipercapnia rápida.
4. **Mecanorreceptores**: reflejo de estiramiento de **Hering–Breuer** (fibras vagales que inhiben la inspiración ante insuflación excesiva), receptores J yuxtacapilares (sensan congestión intersticial → taquipnea) y receptores de irritación (tos, broncoconstricción).

---

## 6. Intercambio Gaseoso Alveolocapilar y Transporte de Gases

1. **Ley de Difusión de Fick**:
   $$\dot{V}_{\text{gas}} = \frac{A \cdot D \cdot (P_1 - P_2)}{T}, \qquad D \propto \frac{\text{Solubilidad}}{\sqrt{\text{PM}}}$$
   El $\text{CO}_2$ difunde **~20 veces más rápido** que el $\text{O}_2$ por su solubilidad en agua mucho mayor. En reposo, la sangre capilar tarda `0.75 s` en cruzar el alvéolo y alcanza equilibrio de $\text{O}_2$ en apenas `0.25 s` (en ejercicio el tránsito cae a `0.25 s`, desenmascarando defectos de difusión como en fibrosis pulmonar!).
2. **Espectro $V/Q$**:
   * **Espacio muerto ($V/Q = \infty$)**: alvéolo ventilado sin perfusión (TEP, sobredistensión por PEEP) → aumenta $P_a\text{CO}_2$ y gradiente $P_{(a-et)}\text{CO}_2$.
   * **Shunt ($V/Q = 0$)**: alvéolo perfundido sin ventilación (SDRA, atelectasia, edema, neumonía) → **hipoxemia refractaria a $\text{FiO}_2$** (porque la sangre del shunt nunca ve el oxígeno alveolar; además, si $Q_s/Q_t > 40\%$, eleva $P_a\text{CO}_2$ y sobreestima el espacio muerto de Bohr–Enghoff).
   * **Vasoconstricción Pulmonar Hipóxica (HPV)**: mecanismo adaptativo único de la circulación pulmonar que contrae las arteriolas de alvéolos hipóxicos ($P_A\text{O}_2 < 60\text{ mmHg}$) para desviar la sangre hacia zonas bien ventiladas.
3. **Efectos Bohr y Haldane**:
   * **Efecto Bohr**: $\uparrow \text{H}^+$ ($\downarrow \text{pH}$), $\uparrow P\text{CO}_2$, $\uparrow T$ y $\uparrow 2,3\text{-DPG}$ desplazan la curva $\text{O}_2$-Hb a la derecha ($\uparrow P_{50}$), facilitando la descarga de $\text{O}_2$ en tejidos metabólicamente activos.
   * **Efecto Haldane**: la hemoglobina desoxigenada transporta mucho mejor $\text{CO}_2$ (como carbaminohemoglobina y amortiguador de $\text{H}^+$); en el pulmón, la oxigenación de la Hb ayuda a expulsar $\text{CO}_2$, pero administrar $\text{FiO}_2$ excesiva en un EPOC retenedor desplaza $\text{CO}_2$ de la Hb y suprime la HPV, empeorando la hipercapnia.
