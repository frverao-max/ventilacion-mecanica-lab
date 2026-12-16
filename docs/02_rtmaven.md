# 02. Ingeniería Inversa: RTMaven Mechanical Ventilator Simulator

- **URL analizada**: `https://sim.rtmaven.com/` (documentación pública en `https://sim.rtmaven.com/docs`)
- **Autores / Revisión**: Thomas Piraino (RRT, FCSRT, FAARC), revisión externa por Dr. Giacomo Bellani.
- **Fortaleza distintiva**: Es el simulador web más avanzado en **mecánica avanzada, presión esofágica/transpulmonar ($P_{\text{es}}, P_L$), asincronías complejas (incluyendo *Reverse Triggering* y espiración activa $\Delta P_{\text{ga}}$), limitación al flujo espiratorio (EFL), Stress Index, AOP, R/I ratio y Tomografía por Impedancia Eléctrica (EIT)** con ensayo de PEEP y cálculo de *pendelluft*.

---

## 1. Los 6 Modos Ventilatorios y Controles Específicos

| Modo | Etiqueta | Ciclado / Principio | Controles activos |
| :--- | :---: | :--- | :--- |
| **Volume Control (VC)** *(defecto)* | `VC-CMVs` | Volumen + Pausa insp. | `PEEP`, `Tidal Volume`, `Flow`, `Flow Pattern` (`Constant`/`Decel`), `Insp Pause`, `Rate`, `Trigger`, `FiO₂` |
| **Pressure Control (PC)** | `PC-CMVs` | Tiempo (`I-Time`) | `PEEP`, `PC (above PEEP)`, `I-Time`, `Rate`, `Trigger`, `FiO₂`, `Rise Time` |
| **PRVC** | `PC-CMVa` | Presión adaptativa ciclo a ciclo hacia `Target Vt` | `PEEP`, `Target Vt`, `I-Time`, `Pmax`, `Rate`, `Trigger`, `FiO₂`, `Rise Time` |
| **Pressure Support (PS)** | `PS` | Flujo (`Flow Cycle %`); `PS = 0` → CPAP | `PEEP`, `PS Level`, `Flow Cycle (%)`, `Trigger`, `FiO₂`, `Rise Time` |
| **PAV** *(Proportional Assist)* | `PAV` | Amplifica el esfuerzo del paciente: $P_{\text{vent}} = \frac{\%}{100-\%}\,P_{\text{mus}}$ | `PEEP`, `% Support`, `Pmax`, `Trigger`, `FiO₂` |
| **APRV** | `PC-IMVs,s` | CPAP de 2 niveles con liberación temporal (`P-high/T-high`, `P-low/T-low`) | `P-high`, `P-low`, `T-high`, `T-low`, `FiO₂` |

---

## 2. Catálogo Exhaustivo de Controles del Ventilador (DOM Exacto)

| Control | Modos | Unidad | Defecto | Mín | Máx | Paso | Opciones / Notas |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **PEEP** | PC, VC, PRVC, PS, PAV | cmH₂O | `5` | `0` | `30` | `1` | Independiente de `P-low` de APRV |
| **Tidal Volume / Target Vt** | VC, PRVC | mL | `500` | `2` | `1000` | `1` | Entrada numérica exacta |
| **Flow** | VC | L/min | `60` | `5` | `100` | `5` | Calcula `I-Time = VT/Flow` y relación `I:E` |
| **Flow Pattern** | VC | — | `Constant` | — | — | — | `Constant` (cuadrada) / `Decel` |
| **Insp Pause** | VC | s | `0.3` | `0` | `2` | `0.1` | Permite leer `Plateau` directamente |
| **PC (above PEEP)** | PC | cmH₂O | `12` | `5` | `60` | `1` | Presión inspiratoria sobre PEEP |
| **I-Time** | PC, PRVC | s | `1.0` | `0.3` | `3.0` | `0.05` | Calcula `I:E Ratio` automáticamente |
| **Pmax** | PRVC, PAV | cmH₂O | `35` | `15` | `50` | `1` | Techo de seguridad de presión |
| **PS Level** | PS | cmH₂O | `8` | `0` | `30` | `1` | `0` equivale a CPAP |
| **Flow Cycle** | PS | % | `25` | `10` | `90` | `5` | Porcentaje del flujo pico inspiratorio |
| **% Support** | PAV | % | `50` | `5` | `95` | `5` | Porcentaje del WOB asumido por el ventilador |
| **P-high / P-low** | APRV | cmH₂O | `25 / 0` | `1 / 0` | `35 / 29` | `1` | Siempre `P-low < P-high` |
| **T-high / T-low** | APRV | s | `4.5 / 0.50` | `1.0 / 0.10` | `59.5 / 3.0` | `0.1 / 0.01` | Muestra frecuencia de liberación y `% tiempo en P-high` |
| **Rate** | PC, VC, PRVC | rpm | `24` | `5` | `60` | `1` | Frecuencia mandatoria |
| **Trigger (`Flow` / `Pressure`)** | PC, VC, PRVC, PS, PAV | L/m o cmH₂O | `2` / `-2` | `1` / `-5` | `5` / `-1` | `0.5` | Selector de tipo y sensibilidad |
| **$\text{FiO}_2$** | Todos | % | `40%` | `21%` | `100%` | `1%` | Referencia en panel |
| **Rise Time** | PC, PRVC, PS | s | `0.10` | `0` | `0.40` | `0.05` | Velocidad de presurización |

---

## 3. Perfiles Clínicos, 14 Escenarios y Parámetros Fisiológicos Avanzados

### 3.1 Los 6 Presets Clínicos Base
| Preset | Compliance ($C_{\text{rs}}$) | Resistance ($R_{\text{insp}}$) | $R_{\text{exp}}$ impuesta | Limitación al flujo espiratorio (EFL) |
| :--- | :---: | :---: | :---: | :--- |
| **Normal** | `50` mL/cmH₂O | `10` | `4` | Off |
| **ARDS Mild** | `30` | `12` | `4` | Colapso aéreo leve (`Pcrit 4`, `k 14`) |
| **ARDS Mod** | `25` | `12` | `4` | Colapso aéreo leve (`Pcrit 4`, `k 14`) |
| **ARDS Severe** | `20` | `12` | `4` | Colapso aéreo leve (`Pcrit 4`, `k 14`) |
| **COPD** | `60` | `22` | `4` | Colapso aéreo moderado (`Pcrit 7`, `k 6`) |
| **Asthma** | `40` | `30` | `4` | Broncoespasmo severo (no responde a PEEP) |

### 3.2 Los 14 Escenarios Preconfigurados
- **Asincronías (7)**: `Reverse Triggering PC`, `Reverse Triggering VC`, `Ineffective Efforts`, `Early Cycling`, `Late Cycling`, `Breath-Stacking`, `Auto-trigger (False Trigger)`.
- **Presión Esofágica (4)**: `Passive Normal Chest Wall` ($E_L/E_{\text{rs}}=0.5$), `Obesity (High Baseline Pes)`, `Abdominal Hypertension (Stiff Chest Wall)`, `Strong Effort on PC`.
- **EIT (3)**: `Recruitable ARDS`, `Non-recruitable ARDS`, `Strong Effort with Pendelluft`.

### 3.3 Parámetros Fisiológicos Avanzados (4 Pestañas de `Patient Setup`)
- **Pulmón**: `Compliance` (`1–100`), `Resistance` (`1–200`), `Imposed exp. resistance` (`0–15`, $\tau_{\text{exp}} = (R + R_{\text{imp}})\cdot C$), `Stress Index` (`Normal` / `Tidal recruitment` / `Overdistended`), `UIP` (`20–40 cmH₂O`), `Recruited Volume` (`0–500 mL` para índice R/I), `AOP` (`0–20 cmH₂O`), `Elastic Recoil` (`0–50%`).
- **Esfuerzo respiratorio**: `Spontaneous Rate` (`0–60`), `Pmus` (`0–25`), `Responsive Pmus` (`10–100%`), forma de onda de $P_{\text{mus}}$ (`Trise 0.1–1.0 s`, `Thold 0–1.0 s`, `Tdecay/PIIA 0.1–1.5 s`, perfiles `Linear / Smoothstep / Half-cosine / Exponential`), `Reverse Triggering` (`1:1`, `1:2`, `1:3`, retardo `0.50 s`).
- **Espiración**: **Espiración activa ($\Delta P_{\text{ga}}$ `1–15 cmH₂O`)**, inicio (`0–80%`), patrón (`Augmenting` / `Early plateau`), **EFL** (`Airway collapse` con `Pcrit` vs `Bronchospasm`).
- **Monitorización**: `Chest Wall Compliance Ccw` (`55–500`), `Baseline Pes` (`0–30`), `Cardiac Artifact` (`0–8`), `Cardiac Oscillations / HR` (`50–150 lpm`), `Natural Variability` (`5–20%`).

---

## 4. Matriz de Experimentos Sistemáticos (Entrada $\rightarrow$ Respuesta Empírica)

Basal: `VC`, PEEP `5`, $V_T$ `500`, Flujo `60` (`Constant`), Pausa `0.3 s`, FR `24`, Normal ($C=50, R=10, R_{\text{imp}}=4$).

| # | Cambio aplicado | PIP | Plateau | PEEP | FR | VTE (mL) | MV (L/min) | I-Time / I:E / Observación |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **0** | **Basal (VC)** | `25` | `15–16` | `5` | `24` | `500` | `12.0` | `0.50s + 0.3s` · `I:E 1:3.4` (`VC-CMVs`) |
| **1** | **$\uparrow V_T$ (`500 → 700`)** | `30` | `21` | `5` | `24` | `690` | `16.4` | `0.70s + 0.3s` · `I:E 1:2.1` |
| **2** | **$\uparrow \text{FR}$ (`24 → 35`)** | `26` | `18` | `6` *(Auto)* | `35` | `433` | `15.1` | `I:E 1:1.8` · Hiperinsuflación dinámica |
| **3** | **$\uparrow \text{Flujo}$ (`60 → 90`)** | `30` | `16` | `5` | `24` | `511` | `12.2` | `0.33s + 0.3s` · `I:E 1:5.6` · +5 cmH₂O resistivo |
| **4** | **$\uparrow \text{PEEP}$ (`5 → 15`)** | `35` | `26` | `15` | `24` | `490` | `11.6` | Desplaza PIP y Plat +10 cmH₂O |
| **5** | **Modo → `PC`** (`PC 12, Ti 1.0s`) | `17` | `—` | `5` | `24` | `451` | `10.7` | `I:E 1:1.5` · Flujo desacelerante (`PC-CMVs`) |
| **6** | **Modo → `APRV`** (`25/0, 4.5s/0.5s`) | `26` | `—` | `3` | `16` | `Vrel 654` | `7.8` | `PEF 107`, `End flow 47%`, `Pmean 22.7`, `90% en P-high` |
| **7** | **$\downarrow C$ (`ARDS Severe`, $C=20, R=12$)** | `41` | `30` | `5` | `24` | — | — | Driving pressure $\Delta P$ salta de `10` a `25 cmH₂O` |
| **8** | **$\uparrow R$ (`Asthma`, $C=40, R=30$, EFL Sev.)** | `82` | `51` | `6` | `12` | `424` | `5.0` | Limitación plana de flujo espiratorio → atrapamiento masivo |
| **9** | **Modo → `PRVC` (Asma, Target 500, Pmax 35)** | `17→` | `—` | `5` | `25` | `374→` | `9.2` | Ajuste adaptativo ciclo a ciclo hasta techo `Pmax` (`PC-CMVa`) |

---

## 5. Ecuaciones y Aportes Clave de RTMaven
- **Presión esofágica y transpulmonar**:
  $$P_{\text{es}} = P_{\text{es,basal}} + \frac{V}{C_{\text{cw}}} - P_{\text{mus}} + \text{artefacto cardíaco}, \qquad P_L = P_{\text{aw}} - P_{\text{es}}, \qquad \frac{1}{C_L} = \frac{1}{C_{\text{rs}}} - \frac{1}{C_{\text{cw}}}$$
- **Constante de tiempo espiratoria real**: $\tau_{\text{exp}} = (R_{\text{aw}} + R_{\text{impuesta}}) \cdot C_{\text{rs}}$.
- **Stress Index**: ajuste de potencia sobre $P_{\text{aw}}(t)$ en VC flujo constante (`SI < 0.9` reclutamiento tidal, `0.9–1.1` lineal, `> 1.1` sobredistensión).
- **APRV**: monitoriza `% flujo final respecto a PEF` (meta clínica clásica: 50–75% del PEF para prevenir colapso alveolar).
