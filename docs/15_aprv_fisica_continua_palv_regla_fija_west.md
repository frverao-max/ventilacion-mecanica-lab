# Física Continua APRV (`Paw` vs `Palv`), Regla Fija Anti-Mareo, Modelo Beca y Atlas Vascular (West)

## 1. El problema visual de la escala elástica por ciclo y la solución de la Regla Fija en Segundos Reales

En simuladores docentes iniciales de APRV, el eje horizontal suele normalizarse para mostrar siempre ~2 ciclos completos (`ancho_canvas = 2 × (T_alta + T_baja)`). Esa decisión provoca una **ilusión óptica severa** al mover controles en tiempo real:

- Si dejas `T baja = 2,00 s` fijo y subes `T alta` de `1,0 s` a `8,0 s`, la franja sombreada de `T baja` se comprime visualmente a un tercio de su ancho en píxeles (pasa del 67% al 20% del ciclo), haciendo creer al alumno que `T baja` se acortó cuando sigue durando exactamente `2,00 s`.
- Toda la grilla se desplaza como un acordeón, generando mareo e impidiendo ver qué parámetro cambió realmente.

### Solución implementada (Monitor UCI real — `aprv-monitor/` y `aprv-beca/`)
1. **Ventana de tiempo fija en segundos reales:** `WINDOW_SECONDS = 16 s` por defecto (con selector `10 s / 16 s / 20 s / 24 s`). En una ventana de `16 s`, **`1 segundo` mide siempre exactamente `plotWidth / 16` píxeles**, sin importar `T alta` ni `T baja`.
2. **Anclaje en `t = 0 s`:** el inicio del primer ciclo queda clavado al borde izquierdo; al estirar `T alta`, la meseta crece hacia la derecha y la franja ámbar de `T baja` se traslada manteniendo **exactamente el mismo ancho en píxeles** (verificado en navegador: `130,3 px` idénticos con `T alta = 1,0 s` y `T alta = 8,0 s` para `T baja = 2,00 s`).
3. **Auto-escala dinámica del eje de Flujo:** `Flujo_max = max(60, ceil(|Flujo_pico|))`, evitando recortes cuando baja la resistencia (`R = 5 cmH₂O/L/s` → picos > 250 L/min).

---

## 2. ¿Es "violenta" la liberación APRV (`28 → 0 → 28`)? Física continua RC (`Paw` vs `Palv`)

Una pregunta fisiológica fundamental surgida durante la construcción del ecosistema fue: *si el pulmón está a 28 cmH₂O, la liberación cae bruscamente a 0 y luego vuelve a 28, ¿no debería reventar el pulmón?*

La respuesta biofísica —y el error de los gráficos simplificados que solo dibujan una onda cuadrada— radica en **separar la presión del circuito (`Paw`) de la presión real dentro del alvéolo (`Palv`)**:

### Ecuación periódica monocompartimental RC exacta
Sea `C_L = C_mL / 1000` (en `L/cmH₂O`) y la constante de tiempo respiratoria `τ = R × C_L` (en segundos). Definiendo `a = exp(-T_alta / τ)` y `b = exp(-T_baja / τ)`, la continuidad ciclo a ciclo entrega las presiones alveolares reales exactas en estado estacionario:

- `Palv,high = (P_alta · (1 − a) + P_baja · (1 − b) · a) / (1 − a · b)`
- `Palv,low  = P_baja + (Palv,high − P_baja) · b`
- Durante `T alta`: `Palv(t) = P_alta − (P_alta − Palv,low) · exp(-t / τ)` (re-expansión progresiva, con `Flujo = (Paw − Palv) / R` y rampa de *Rise Time* de `0,10–0,14 s`).
- Durante `T baja`: `Palv(t) = P_baja + (Palv,high − P_baja) · exp(-t_rel / τ)` (vaciado pasivo por **retroceso elástico pulmonar**).

### Tabla fisiológica de referencia (`P alta = 28 cmH₂O`, `P baja = 0`, `C = 30 mL/cmH₂O`, `R = 10 cmH₂O/L/s` → `τ = 0,30 s`)

| `T baja` (s) | `Palv` residual (cmH₂O) | Fracción retenida (`% PEF`) | Comportamiento alveolar |
| ---: | ---: | ---: | --- |
| `0,10 s` | `20,1 cmH₂O` | `72 %` | `◯ → ○ → ◯` Disminución leve de volumen; alvéolo estable y abierto |
| `0,20 s` | `14,4 cmH₂O` | `51 %` | `◯ → ○ → ◯` Intercambio eficiente de CO₂ conservando reclutamiento |
| `0,30 s` | `10,3 cmH₂O` | `37 %` | `◯ → ○ → ◯` Limítrofe; empieza a aumentar `ΔP` alveolar (`17,7 cmH₂O`) |
| `0,60 s` | `3,8 cmH₂O` | `14 %` | Riesgo alto de cierre en unidades inestables |
| `0,90 s` | `1,4 cmH₂O` | `5 %` | `◯ → · → ◯` Vaciamiento casi total → colapso cíclico (**atelectrauma**) |

### Reglas pedagógicas integradas en los 5 simuladores APRV
1. **La zona café/ámbar (`T baja`) es exclusivamente un intervalo de tiempo** durante el cual permitimos actuar al **retroceso elástico** (*elastic recoil*) para exhalar CO₂.
2. **Bajar volumen (`◯ → ○ → ◯`) ≠ colapsar (`◯ → · → ◯`):** aunque el ventilador programe `P baja = 0`, el alvéolo **no ve cero** si el corte espiratorio ocurre precozmente (ej. ~75% PEF en SDRA restrictivo).
3. **Al volver a `P alta`, el ventilador NO golpea desde `0` a `28`:** re-expande desde la `Palv` residual positiva mediante flujo desacelerado limitado por resistencia (`R`) y rampa de presurización (*Rise Time*).
4. **Cuándo SÍ ocurre daño violento real en APRV:** (a) `T baja` demasiado largo (`Palv → 0`, atelectrauma), (b) SDRA focal no reclutable (toda la presión se desvía a Zona 1 generando sobredistensión/alta tasa de deformación), y (c) esfuerzo espontáneo intenso sobre `P alta` (**P-SILI**, `Ptp = Palv − Ppl` excesiva).

---

## 3. Modelo Fisiológico de Rodrigo (Acoplamiento Automático Shunt ↔ Reclutamiento ↔ Sobredistensión)

A partir de la retroalimentación docente de Rodrigo sobre la limitación de **xLung** (donde subir PEEP/P alta no bajaba el shunt ni inducía sobredistensión automáticamente sin intervención manual oculta), implementamos el **acoplamiento automático en curva en U** tanto en `pb980/` (convencional) como en `aprv-beca/` (APRV):

1. **Fase de reclutamiento (`Presión < Umbral`):** al elevar PEEP o `P alta` en un pulmón con shunt basal alto (`25 / 50 / 75%`), se reclutan unidades colapsadas, cae automáticamente el shunt efectivo y sube `SpO₂` sin tocar controles ocultos.
2. **Fase de sobredistensión (`Presión > Umbral`, ej. PEEP > 18 o `P alta` > umbral configurable):** los alvéolos ya abiertos no reclutan más parénquima; se sobredistienden, comprimen capilares perialveolares (Zona 1 de West), **sube automáticamente `Vd/Vt` (espacio muerto)**, aumenta `PaCO₂`, cae el retorno venoso/gasto cardíaco y empeoran `SpO₂` y **`DO₂`**.
3. **Comparador Sano vs Enfermo en tiempo real (`aprv-beca/`):** permite ver en paralelo cómo exactamente las mismas perillas reclutan un pulmón con SDRA mientras sobredistienden peligrosamente un pulmón sano (`C = 65`, umbral bajo).

---

## 4. Atlas Fisiopatológico APRV (`aprv-anatomia/`): Recorrido Completo y Batalla Vascular de West

Para responder cómo viaja la presión positiva desde el ventilador hasta la sangre capilar en un pulmón heterogéneo:

- **Cadena física continua:** `Ventilador (Paw vs Palv continua RC)` → `Corrugado` → `Tubo Endotraqueal (TOT, caída ΔP por ley de Poiseuille ~ 1/r⁴)` → `Tráquea y Bronquios` → **3 Zonas asimétricas**:
  - **Zona 1 (Ventral/Apical sana):** baja resistencia de apertura; recibe la presión primero y sobredistiende si `P alta` es excesiva.
  - **Zona 2 (Intermedia inestable):** depende de `P alta` sostenida + `T baja` corto (`◯→○→◯`) para mantenerse reclutada.
  - **Zona 3 (Dorsal consolidada/hepatizada):** el exudado bloquea el paso de gas (shunt intrapulmonar).
- **Zoom microscópico alvéolo-capilar (Zonas de West en mmHg; `1 mmHg = 1,36 cmH₂O`):**
  - **Zona 3 (`Pa > Pv > PA`):** la presión arterial pulmonar le gana holgadamente a la presión alveolar; flujo capilar libre y hematosis máxima.
  - **Zona 2 (`Pa > PA > Pv`):** efecto cascada (*waterfall*), estrangulación parcial venosa.
  - **Zona 1 (`PA ≥ Pa`):** la presión alveolar impuesta supera la presión arterial pulmonar, **aplasta el capilar**, dispara espacio muerto (`Vd/Vt`), frena al ventrículo derecho y desploma el objetivo final: **`DO₂ = GC × CaO₂ × 10`**.
