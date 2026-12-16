# 05. Ingeniería Inversa: Vanderbilt CANVENT / Proyecto SAVE-ME

- **URL analizada**: `https://math.vanderbilt.edu/crookeps/CANVENT/upload.html`
- **Autores / Proyecto**: John Hotchkiss, Philip Crooke, Jonathan Paladino, Chris Brackney (AHRQ grant `R18 HS023453-01`, Proyecto **SAVE-ME**).
- **Hallazgo de arquitectura**: No es una calculadora HTML/JS en navegador, sino un portal de distribución de libros de Microsoft Excel con macros VBA (`Vent_Sim_2018_Hotchkiss_Crooke.xls` y `Ventilator_Training_Simulator_V32–V34.xls`). Se descargaron e inspeccionaron estáticamente las hojas ocultas (`Sheet1`–`Sheet3`) y visibles (`Sheet4`, `Performance assessment`, `Survey`) de `Vent_Sim_2018` y `V34`.

---

## 1. Modos y Controles del Ventilador (`Sheet4` y `V34`)

| Celda (`Sheet4`) | Parámetro | Unidad | Valor guardado (Pt #1) | Rango observado (25 pacientes) |
| :--- | :--- | :---: | :---: | :--- |
| `B1` | Modo (`1 = VCV`, `2 = PCV`) | enum | `1` (`VCV`) | `1` (VCV), `2` (PCV en V34) |
| `B2` | Guía clínica automática (`y`/`n`) | bool | `y` | Genera mentoría en `E17:E20` |
| `B3` | `Set tidal volume` | mL | `500` | `375 – 600 mL` |
| `B4` | `Set frequency` (FR) | rpm | `20` | `10 – 26 rpm` |
| `B5` | `Inspired oxygen` ($\text{FiO}_2$) | % | `21` | `21%, 50%, 60%` |
| `B6` | `Set PEEP` | cmH₂O | `10` | `5 – 15 cmH₂O` |
| `B7` | `Set peak inspiratory flow` | L/min | `60` | `40 – 90 L/min` |
| `B8` | `Inspiratory pause duration` | s | `0.00` | `0.0 – 0.5 s` |
| **Acción hemodinámica** | `Push to administer fluid bolus` | bolos | `0` | Corrige hipotensión (PAM < 65) inducida por PEEP / Auto-PEEP |

---

## 2. Población Virtual (100 Pacientes) y 5 Arquetipos Clínicos

Extraído del vector fisiológico de 25 parámetros (`Sheet1`, filas `55–79`) que alimenta el integrador numérico VBA ($\Delta t = 0.01\text{ s}$):

| Parámetro inferido (`Sheet1` fila) | Clase 1: `Recruitable` | Clase 2: `Asthma` | Clase 3: `COPD` (Pt #1) | Clase 4: `Restrictive` | Clase 5: `Unrecruitable` (SDRA) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **$R_{\text{insp}}$** (fila 55, cmH₂O/L/s) | `12.0` | `60.0` | `20.0` | `12.0` | `11.3` |
| **$R_{\text{exp}}$** (fila 56, cmH₂O/L/s) | `12.0` | `80.0` | `25.0` | `12.0` | `13.1` |
| **$C_1 / C_2$** (filas 57–58, L/cmH₂O) | `0.10 / 0.08` | `0.08 / 0.08` | `0.12 / 0.12` | `0.03 / 0.03` | `0.02 / 0.00` |
| **Presión apertura / elastancia** (filas 59–61) | `20 / 20 / 25` | `8 / 30 / 25` | `8 / 30 / 25` | `8 / 30 / 25` | `31 / 31 / 49.6` |
| **Fracción shunt / compartim. no ventilado** (67–68) | `0.40 / 0.20` | `0.00 / 0.00` | `0.00 / 0.00` | `0.20 / 0.10` | `0.50 / 0.08` |
| **$\text{HCO}_3^-$ basal** (fila 72, mEq/L) | `24.0` | `24.0` | `30.0` *(retenedor crónico)* | `20.0` | `25.2` |
| **Hemoglobina / Gasto / Precarga** (filas 73–79) | Hb `13`, MAP `85` | Hb `13`, MAP `85` | Hb `13`, MAP `85` | Hb `13`, MAP `85` | Hb `12.7`, MAP `85` |

---

## 3. Corridas de Referencia Extraídas de los Libros

| Corrida almacenada | Entradas | Salidas exactas registradas y guía clínica |
| :--- | :--- | :--- |
| **`Vent_Sim_2018` Pt #1 (EPOC)** | VCV, $V_T$ 500 mL, FR 20, $\text{FiO}_2$ 21%, PEEP 10, Flujo 60, Pausa 0 s, $T_i$ 1 s | $V_T$ `500.5 mL`, $\dot{V}_E$ `10.01 L/min`, $P_{\text{pico}}$ `34`, $P_{\text{plat}}$ `18`, **Auto-PEEP `14`**, $P_{\text{med}}$ `15.74`, $\text{SpO}_2$ `96%`, pH `7.45`, $P_a\text{O}_2$ `94.0`, $P_a\text{CO}_2$ `44.9`, $\text{HCO}_3^-$ `30.5`, **$S_{\bar{v}}\text{O}_2$ `56%`**, **CO `3.07 L/min`**, **MAP `52 mmHg`** *(Alerta: "MAP too low. Consider decreasing frequency, tidal volume, or PEEP OR giving fluid bolus")*. |
| **`V34` Muestra almacenada** | VCV, $V_T$ 500 mL, PEEP 5, Flujo 60, FR 20, Pausa 0 s, $\text{FiO}_2$ 21% | $V_T$ `0.5 L`, $\dot{V}_E$ `10.0 L/min`, $P_{\text{pico}}$ `29.0`, $P_{\text{med}}$ `10.0`, $I/E = 0.5$, $P_{\text{plat}}$ `13.0`, $\text{PEEP}_{\text{tot}}$ `9.0` (Auto-PEEP `4.0`). |

---

## 4. Aportes Únicos Aprendidos de CANVENT / SAVE-ME
1. **Acoplamiento cardiopulmonar explícito**: la presión intratorácica media ($P_{\text{media}}$, PEEP y Auto-PEEP) comprime el retorno venoso, reduciendo el **Gasto Cardíaco (`CO`)**, la **Presión Arterial Media (`MAP`, meta ≥ 65 mmHg)** y la saturación venosa mixta (**$S_{\bar{v}}\text{O}_2$**), con intervención directa de **bolos de fluidos**.
2. **Asimetría de resistencia inspiratoria vs. espiratoria ($R_{\text{exp}} > R_{\text{insp}}$)**: en Asma (`60 / 80`) y EPOC (`20 / 25`), la compresión dinámica de la vía aérea en espiración agrava la Auto-PEEP mucho más que un modelo con $R$ simétrica.
3. **Metas terapéuticas simultáneas en 4 ejes**: $\text{SpO}_2 \ge 90\%$, $\text{pH} \in [7.35, 7.45]$, $\text{MAP} \ge 65\text{ mmHg}$ y $P_{\text{meseta}} \le 30\text{ cmH}_2\text{O}$ (con evaluación de complicaciones: hipoxia, hipotensión, acidosis, alcalosis e hiperinsuflación).
