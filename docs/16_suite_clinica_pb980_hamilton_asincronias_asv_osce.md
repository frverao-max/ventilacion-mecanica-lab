# Suite Clínica PB-980 / Hamilton, 6 Asincronías en Vivo (`Pmus` + `IntelliSync+`), ASV (Otis + Mead) y Casos OSCE

## 1. Arquitectura Modular Unificada (`assets/vm-clinical-suite.js` + `.css`)

Para llevar los 5 simuladores clínicos (`pb980/`, `index.html`, `aprv/`, `aprv-beca/`, `aprv-monitor/`) al nivel de una estación de entrenamiento UCI sin duplicar código ni alterar la estabilidad visual (`0 px` de salto), diseñamos una **Suite Clínica compartida** montada como *overlay* fijo de bisel inferior (*PB-980 / Hamilton Bezel Bar*) y conectada a cada simulador mediante un adaptador ligero (`window.__VM_SUITE_ADAPTER`).

> **Nota de ingeniería y propiedad intelectual:** esta suite es una **réplica funcional (clean-room)** basada exclusivamente en manuales clínicos públicos y ecuaciones publicadas en literatura revisada por pares (Otis 1950, Mead 1960, Akoumianaki 2013, Arnal/Hamilton ASV 1.1, protocolos PRACTICAL de pausa inspiratoria/espiratoria). No contiene ni copia código ni firmware binario propietario de Medtronic o Hamilton Medical.

---

## 2. Consola Clínica de Ventilador (Teclas de Bisel, Alarmas, SST y ASV)

### A. Maniobras físicas de oclusión y preoxigenación
1. **Pausa Inspiratoria (`⏸ Pausa Insp`, oclusión 2,0 s):** cierra simultáneamente las válvulas inspiratoria y espiratoria al final de la inspiración (`Flujo = 0 L/min`). La caída desde `Ppico` a una meseta plana revela:
   - **`Pmeseta` (`Pplat`):** presión elástica alveolar real (meta `< 30 cmH₂O`).
   - **`Driving Pressure` (`ΔP = Pmeseta − PEEP_total`):** mejor predictor mecánico de sobrecarga en SDRA (meta `< 15 cmH₂O`).
   - **`Cstat = Vt / ΔP`** (mL/cmH₂O) y **`Rstat = (Ppico − Pmeseta) / Flujo`** (cmH₂O/L/s).
   - **Alerta de artefacto `Pmus`:** advierte automáticamente si el paciente tiene esfuerzo muscular activo que invalida la meseta pasiva.
2. **Pausa Espiratoria (`⏸ Pausa Esp`, oclusión 2,0 s):** detiene el flujo al final de la espiración para equilibrar alvéolo y circuito, midiendo **`PEEP Total`** y **`Auto-PEEP (PEEPi = PEEP_total − PEEP_programada)`**.
3. **Preoxigenación `O₂ 100%` (2 minutos):** eleva `FiO₂` a `100%` con cuenta regresiva en vivo y restaura automáticamente la `FiO₂` previa al finalizar o cancelar.

### B. Sistema de Alarmas Reales PB-980 / Hamilton
- **8 límites editables en vivo:** `Ppico máx`, `VM mín`, `VM máx`, `FR máx`, `Vt mín`, `Vt máx`, `SpO₂ mín`, `EtCO₂ máx`.
- **Auto-Ajuste `±20%`:** recalcula automáticamente los márgenes en torno a los valores actuales del paciente.
- **Jerarquía visual y registro:** banner flotante de **Prioridad Alta (rojo)** y **Prioridad Media (ámbar)** sin desplazar el layout, botón **`🔇 Silenciar 2m`**, tono UCI opcional (Web Audio API, apagado por defecto) y **Alarm Log** con marca horaria.

### C. Calibración Pre-Uso (`SST PB-980` / `Pre-Use Check Hamilton`)
Secuencia interactiva de 5 verificaciones previas a conectar paciente:
1. Prueba de estanqueidad / fugas del circuito (`< 200 mL/min`).
2. Compliance compresible del circuito corrugado (`~1,72 mL/cmH₂O`).
3. Resistencia de rama inspiratoria/espiratoria y filtro HME (`< 5 cmH₂O/L/s`).
4. Calibración de cero y *span* del sensor de flujo proximal.
5. Calibración de celda de O₂ (`21% → 100%`) y válvula espiratoria.
- Incluye casilla docente **"Simular fallo de fuga/sensor"** para mostrar cómo un ventilador real bloquea la aprobación (`SST FALLIDO · Fuga 460 mL/min`) hasta resolver la fuga o deriva.

### D. Modo Hamilton ASV (Adaptive Support Ventilation — Otis 1950 + Mead ASV 1.1)
El clínico programa únicamente **`PBW` (peso ideal)**, **`%MinVol`** (`100% = 100 mL/kg/min`), **`Pasv máx`**, `PEEP` y `FiO₂`. El algoritmo calcula:
- Espacio muerto anatómico estimado: `VD = 2,2 × PBW` (mL).
- Constante de tiempo espiratoria: `RCe = R × C` (s).
- Frecuencia de mínimo trabajo respiratorio de **Otis (1950)**:
  `f_Otis = (√(1 + 2 · a · RCe · (VA / VD)) − 1) / (a · RCe)` donde `a = 2π² / 60 ≈ 0,329`.
- Mezcla con **Mead (mínima fuerza media, ASV 1.1)** para limitar volúmenes corrientes excesivos en SDRA, acotada dentro de las **fronteras de seguridad oficiales**:
  - `Vt ∈ [4,4 · PBW, min(12 · PBW, (Pasv − PEEP) · C)]`
  - `FR ∈ [5, 60 / (3 · RCe + 0,9)]` (frontera anti-AutoPEEP de 3 constantes de tiempo).
- **Ventana de Seguridad ASV en Canvas:** grafica en tiempo real `FR` vs `Vt`, la caja verde de seguridad, la hipérbola de `VM` objetivo, el punto actual del paciente y el objetivo óptimo ASV, con opción de **Aplicar ahora** o **Lazo Cerrado ASV Auto** (se adapta solo al pasar de Pulmón Normal → SDRA → EPOC).

---

## 3. Motor de 6 Asincronías Inyectables en Tiempo Real (`Pmus`) + `IntelliSync+`

Mediante la barra flotante **`⚡ Asincronías`** (ubicada arriba del osciloscopio con botón `⬇/⬆` para no tapar nunca las curvas), se deforma muestra a muestra la física de `Presión`, `Flujo`, `Volumen` y `Pmus`:

| Asincronía | Deformación visible en curva (`Paw` / `Flujo` / `Vol`) | Corrección clínica real | Efecto de `IntelliSync+` (análisis de forma de onda) |
| --- | --- | --- | --- |
| **1. Doble gatillo (*Breath stacking*)** | `Ti_neural > Ti_vent`: dos ciclos apilados sin espirar entre ellos; `Vt` acumulado ≈ `1,7×` y pico de `Paw`. | Subir `Ti`/`Vt`, pasar de VCV a PCV/PSV, ajustar `%ESENS` y analgesia/drive. | **Alto (~78%):** alarga `Ti` para acoplarlo al esfuerzo sostenido y reduce `AI%`. |
| **2. Flujo insuficiente (*Flow starvation*)** | Concavidad (*scooping*) en la rampa ascendente de `Paw` con `Pmus` intenso negativo. | Subir flujo inspiratorio (`≥ 60–80 L/min`), usar flujo desacelerado o cambiar a PCV/PSV. | **Limitado (~25% · aviso honesto):** detecta el *scooping* pero no puede vencer un flujo fijo bajo en VCV sin cambiar perilla/modo. |
| **3. Ciclado prematuro** | Ventilador corta inspiración antes del fin de `Pmus` → muesca positiva hacia cero al inicio del flujo espiratorio. | Alargar `Ti` o bajar criterio de ciclado (`%ESENS` a 15–20%). | **Alto (~82%):** detecta inflexión teleinspiratoria y retrasa el ciclado al fin real de `Pmus`. |
| **4. Ciclado tardío** | Ventilador sigue presurizando tras terminar `Pmus` → espiga ("gancho") al final de `Paw`. | Acortar `Ti` o subir `%ESENS` a 40–50% (clásico en EPOC). | **Alto (~84%):** cicla precozmente al detectar la caída pasiva/inicio espiratorio. |
| **5. Esfuerzo inefectivo** | Durante espiración (típico con Auto-PEEP): caída negativa de `Paw` + muesca positiva en flujo espiratorio sin disparar ciclo. | Bajar Auto-PEEP (bajar `FR`/alargar `Te`), sensibilizar trigger, titular PEEP externa (~80% PEEPi). | **Alto (~85%):** reduce retardo de gatillo (~210 ms → ~75 ms) al detectar cambio de pendiente en flujo espiratorio. |
| **6. Disparo reverso (*Reverse triggering*)** | Ciclo mandatorio pasivo seguido (0,4–0,7 s) por contracción diafragmática refleja tardía que hunde `Paw`/flujo y puede apilar otro ciclo. | Bajar profundidad de sedación, bajar `FR` mandatoria para permitir drive espontáneo o BNM en SDRA severo. | **Limitado (~22% · aviso honesto):** alerta el arrastre reflejo (*entrainment*), pero requiere modificar sedación o `FR` mandatoria. |

---

## 4. Casos Clínicos Guiados (OSCE) con Evolución Temporal y Evaluación `0–100`

A diferencia de un *sandbox* estático, el motor OSCE incorpora un **reloj clínico evolutivo (`1× / 3×`)**: mientras los objetivos críticos estén incumplidos (`SpO₂ < 88%`, `ΔP > 18`, `Auto-PEEP > 6`, `AI > 18%`), la **estabilidad fisiológica cae** y el **lactato sube** con registro de eventos clínicos. Mantener todos los objetivos en meta durante `12 s` continuos (o pulsar **`Evaluar ahora`**) emite una boleta `0–100` con **debriefing clínico**.

| Caso | Escenario Clínico Real | Objetivos Evaluados |
| --- | --- | --- |
| **Caso 1** | Neumonía Multifocal SDRA recién intubado *(Caso Rodrigo, `SpO₂ 80%`, Shunt `75%`)* | `SpO₂ ≥ 92%`, `ΔP ≤ 15`, `Pmes ≤ 30`, sin sobredistensión, ejecutar **Pausa Insp**. |
| **Caso 2** | EPOC exacerbado (`Raw 24`, `FR 26`) con Auto-PEEP y **Esfuerzo Inefectivo** | `Auto-PEEP ≤ 3,5`, `AI < 10%`, `SpO₂ ≥ 90%`, ejecutar **Pausa Esp**. |
| **Caso 3** | Shock Séptico con **Flujo Insuficiente + Doble Gatillo** (`Pmus 15`) | `AI < 10%`, subir flujo / pasar a PCV o `IntelliSync+`, `Pmes ≤ 30`, `SpO₂ ≥ 92%`. |
| **Caso 4** | SDRA profundamente sedado con **Disparo Reverso (*Reverse Triggering*)** | Romper *entrainment* (`FR ≤ 16` / sincronizar), `SpO₂ ≥ 92%`, `ΔP ≤ 15`, **Pausa Insp**. |
| **Caso 5** | SDRA Severo rescate en APRV con **`T baja = 1,35 s`** y colapso (`◯→·→◯`) | Corte flujo `50–80%` PEF, `SpO₂ ≥ 92%`, `PaCO₂ ≤ 52`, sin sobredistensión. |
| **Caso 6** | Optimización protectora postoperatoria con **ASV (Otis + Mead)** | Aplicar objetivo ASV, `ΔP ≤ 14`, `SpO₂ ≥ 94%`, confirmar con **Pausa Insp**. |
