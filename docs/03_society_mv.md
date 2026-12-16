# 03. Ingeniería Inversa: Society of Mechanical Ventilation (SMV) — Directorio, SMV Vento y Ben Fabry

- **URL raíz analizada**: `https://societymechanicalventilation.org/simulators/`
- **Simuladores web interactivos explorados en profundidad**:
  1. **SMV Vento** (`https://smvventsim-kuycscfm.manus.space/`) — Simulador UCI completo a 50 Hz con 6 modos (`VCV`, `PCV`, `PSV`, `ASV`, `APRV`, `SIMV`), libro contable de **Poder Mecánico desglosado**, 9 disincronías y **Maniobra P–V cuasiestática con histéresis**.
  2. **Ben Fabry Mechanical Ventilation & Bronchoscopy** (`https://fabrylab.github.io/Bronchoscopy/`) — Modelo físico de resistencia no lineal de **tubo endotraqueal + broncoscopio**, válvula PEEP, presión traqueal vs. vía aérea y controlador de flujo a demanda.

---

## 1. Catálogo Completo de los 9 Simuladores Listados en SMV

| # | Nombre en SMV | URL | Tipo / Estado |
| :-: | :--- | :--- | :--- |
| 1 | **Vento (SMV – Realistic Ventilator Simulator)** | `https://smvventsim-kuycscfm.manus.space/` | App web interactiva (HTTP 200) |
| 2 | **Ventilator Waveforms – Ben Fabry** | `https://fabrylab.github.io/Bronchoscopy/` | App web interactiva (HTTP 200) |
| 3 | **Lung Capacity – Deep Breath** | `https://deepbreath.tech/calculations` | Enlace roto (HTTP 404) |
| 4–9 | **SIVA v11.1.21, Virtual-MV, EasyTrigger, CurviLin, Auto-Otisplus, B-Collapse** | `societymechanicalventilation.org/wp-content/uploads/.../*.xls` | 6 simuladores descargables en Excel (`.xls`) |

---

## 2. SMV Vento (`smvventsim-kuycscfm.manus.space`)

### 2.1 Los 6 Modos Ventilatorios y Controles Exactos
| Modo | Subtítulo | Controles mostrados | Rangos exactos (Defecto / Mín–Máx / Paso) |
| :--- | :--- | :--- | :--- |
| **VCV** | `Vt = target · Flow = set` | `RATE`, `PEEP`, `TIDAL VOLUME`, `INSP. FLOW`, `FLOW SHAPE` (`Constant`/`Descending`) | RR `15` (`5–35`), PEEP `5` (`0–20`), VT `500` (`250–900`, paso 10), Flujo `60` (`20–120`, paso 5) |
| **PCV** | `Paw = PEEP + Pinsp` | `RATE`, `PEEP`, `INSP. PRESSURE`, `INSP. TIME` | Pinsp `15` (`5–35`), Ti `1.0` (`0.2–2.0`, paso 0.1) |
| **PSV** | `Paw = PEEP + PS` | `PEEP`, `PRESSURE SUPPORT`, `INSP. TIME`, `EXP. SENSITIVITY` | PS `8` (`2–30`), Exp. Sens `25%` (`5–80%`, paso 5%) |
| **ASV** | `VT / RR = adaptive target` | `PATIENT GENDER`, `HEIGHT`, `% MINUTE VENT.`, `PEEP` (calcula IBW y Target VT) | Talla `175 cm` (`140–210`), `% MV 100%` (`50–200%`, paso 5%) |
| **APRV** | `PHigh / Plow · timed release` | `P HIGH`, `P LOW`, `T HIGH`, `T LOW`, `PSV` | P-high `25` (`10–40`), P-low `5` (`0–15`), T-high `4.0` (`1–12`), T-low `1.0` (`0.2–3.0`), PSV `8` (`0–20`) |
| **SIMV** | `Mandatory + Spontaneous` | `MANDATORY RATE`, `PEEP`, `MANDATORY BREATH` (`Volume-targeted` o `Pressure-targeted`) | Controles según tipo de ciclo mandatorio elegido |

### 2.2 Presets de Paciente, 9 Disincronías y Maniobra P–V Cuasiestática
- **Presets**: `Normal` (`C 50, R 5, Pmus 8`), `ARDS` (`C 25, R 12, Pmus 8`), `COPD` (`C 70, R 20, Pmus 8`). Rangos manuales: `C` (`15–100`), `R` (`1–20`), `Pmus` (`0–20`).
- **9 escenarios de Disincronía**: `Normal`, `Missed Trigger`, `Delayed Trigger`, `Auto-Trigger`, `Early Trigger`, `Double Trigger`, `Early Cycling`, `Delayed Cycling`, `Expiratory Work`.
- **6 Curvas a 50 Hz**: `Paw`, `Flow`, `Vol`, `Pmus`, `Pes`, `PL` + `Freeze`, `Cursor`, `Export CSV`, `Inspiratory Hold`, `Expiratory Hold`.
- **Maniobra P–V Cuasiestática**: `Start Pressure` (`0–25`), `End Pressure` (`10–45`), `Hold` (`5–10 s`), cursor interactivo de histéresis midiendo **LIP**, **UIP**, volumen de insuflación/desinflación y **$\Delta V$ de histéresis** (`172 mL` en Normal; `208 mL` en EPOC a `18 cmH₂O`).

### 2.3 Matriz de Experimentos Sistemáticos (SMV Vento)
Basal: `VCV`, RR `15`, PEEP `5`, VT `500`, Flujo `60` (`Constant`), `C=50`, `R=5`, `Pmus=8`.

| # | Cambio | $P_{\text{pico}}$ | $P_{\text{plat}}$ | Auto-PEEP | $V_T$ | FR | PIF / PEF | $\tau$ | $P_{\text{es}} / P_L$ | Poder Mecánico Total (J/min) `[Estát / Tidal / Res / Esp / PL]` |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **0** | **Basal (VCV)** | `17.2` | `15.0` | `0.0` | `500` | `15` | `70 / -74` | `0.25` | `10.7 / 10.0` | `11.03` `[3.68 / 3.68 / 1.84 / 1.84 / 2.21]` |
| **1** | **$\uparrow V_T$ (`500 → 700`)** | `21.2` | `19.0` | `0.0` | `700` | `15` | `70 / -74` | `0.25` | `10.7 / 14.0` | `17.49` `[5.15 / 7.20 / 2.57 / 2.57 / 5.15]` |
| **2** | **$\uparrow \text{FR}$ (`15 → 30`)** | `17.2` | `15.0` | `0.1` | `500` | `30` | `70 / -74` | `0.25` | `10.7 / 10.0` | `22.05` `[7.35 / 7.35 / 3.68 / 3.68 / 4.41]` |
| **3** | **$\uparrow \text{Flujo}$ (`60 → 100`)** | `20.5` | `15.0` | `0.0` | `500` | `15` | `110 / -117` | `0.25` | `10.7 / 10.0` | `12.25` `[3.68 / 3.68 / 3.06 / 1.84 / 2.21]` |
| **4** | **$\uparrow \text{PEEP}$ (`5 → 15`)** | `27.2` | `25.0` | `0.0` | `500` | `15` | `70 / -74` | `0.25` | `15.2 / 10.0` | `22.05` `[11.03 / 3.68 / 1.84 / 5.51 / 2.21]` |
| **5** | **Modo → `PCV`** (`Pinsp 15, Ti 1s`) | `22.7` | `22.7` | `0.0` | `860` | `15` | `70 / -74` | `0.25` | `10.7 / 17.7` | `23.83` `[6.32 / 11.19 / 3.16 / 3.16 / 8.66]` |
| **6a** | **Modo → `PSV`** (`PS 8, Esens 25%`) | `16.1` | `16.1` | `0.0` | `418` | `15` | `70 / -74` | `0.25` | `10.7 / 11.1` | `9.55` `[3.07 / 3.40 / 1.54 / 1.54 / 2.17]` |
| **6b** | **Modo → `ASV`** (`100% MV, H 175`) | `11.6` | `9.4` | `0.0` | `221` | `32` | `70 / -74` | `0.25` | `10.7 / 4.4` | `8.44` `[3.46 / 1.52 / 1.73 / 1.73 / 0.14]` |
| **6c** | **Modo → `APRV`** (`25/5, 4/1s, PSV 8`) | `34.8` | `32.6` | `0.5` | `1120` | `12` | `70 / -74` | `0.25` | `10.7 / 27.6` | `31.35` `[6.59 / 18.18 / 3.29 / 3.29 / 15.54]` |
| **7** | **Preset `ARDS`** (`C 25, R 12`) | `34.2` | `25.0` | `0.0` | `500` | `15` | `84 / -97` | `0.30` | `11.2 / 20.0` | `17.27` `[3.68 / 7.35 / 4.41 / 1.84 / 5.88]` |
| **8** | **Preset `COPD`** (`C 70, R 20`) | `29.3` | `12.1` | `3.7` | `500` | `15` | `100 / -125` | `1.40` | `11.8 / 7.1` | `15.49` `[3.68 / 2.63 / 7.35 / 1.84 / 1.16]` |

### 2.4 Glosario Exacto de Desglose de Poder Mecánico (SMV Vento)
- **Poder Estático Inspiratorio**: $0.098 \cdot \text{PEEP} \cdot V_T \cdot \text{FR}$
- **Poder Elástico Tidal**: $0.098 \cdot 0.5 \cdot \Delta P \cdot \dot{V}_E$
- **Poder Resistivo Inspiratorio**: $0.098 \cdot 0.5 \cdot (R \cdot \dot{V}) \cdot \dot{V}_E$
- **Poder Espiratorio**: $0.098 \cdot 0.5 \cdot \text{PEEP} \cdot \dot{V}_E$
- **Poder Transpulmonar ($P_L$)**: $0.098 \cdot 0.5 \cdot (\Delta P_{\text{aw}} - \Delta P_{\text{es}}) \cdot \dot{V}_E$

---

## 3. Ben Fabry — Simulador de Ventilación Mecánica y Broncoscopia (`fabrylab.github.io/Bronchoscopy/`)

### 3.1 Controles y Parámetros Únicos (Física de Tubo + Válvula)
- **Modos**: `Pressure Controlled` (con esfuerzo espontáneo y controlador PID de demanda) vs. `Volume controlled` (flujo constante ideal).
- **Tubo Endotraqueal y Broncoscopio**: `ETT ID` (`6.0–10.0 mm`, def. `7.0 mm`), `Bronchoscopy catheter OD` (`3.7–6.0 mm`, máx. `ETT_ID - 0.5 mm`). Calcula la caída no lineal de presión en el espacio anular del tubo (muestra simultáneamente **Presión en Vía Aérea** vs. **Presión Traqueal**).
- **Mecánica y Controlador**: `C` (`5–500 mL/mbar`), `Raw` (`1–100`), `PMusMax` (`0–100`), `mus_relax_time` (`0–1 s`), `Ti` / `Te` (`0.1–10 s`), `IPS` (`0–50`), `PEEP` (`0–50`), `VT` (`0–2500`), `R_PEEPvalve` (`0–20 mbar/(L/s)`), `Integral gain` (`0.01–10`), `Cutoff frequency` (`0.1–50 Hz`).

### 3.2 Experimentos Sistemáticos (Ben Fabry)
Basal: PC + Espontáneo, `ETT 7.0 mm`, `Cath 0.0 mm`, `C=50`, `Raw=1`, `PmusMax=5`, `Ti=1s`, `Te=1s` (FR 30, I:E 1:1), `IPS=15`, `PEEP=5`.

| # | Cambio aplicado | iPEEP (mbar) | VT resultante (mL) | Efecto físico clave |
| :-: | :--- | :---: | :---: | :--- |
| **0** | **Basal (PC + Spont)** | `10.5` | `563` | Resistencia del TET 7.0 + válvula PEEP ya genera iPEEP a FR 30 |
| **1** | **Insertar broncoscopio `OD 5.0 mm`** | `13.6` *(+3.1)* | `447` *(-116)* | Obstrucción anular crítica del TET → atrapamiento aéreo e hipoventilación |
| **2** | **$\downarrow C$ (`50 → 20`)** | `5.1` | `382` | $\tau$ más corta vacía mejor, pero en PC cae drásticamente el $V_T$ |
| **3** | **$\uparrow R_{\text{aw}}$ (`1 → 20`)** | `13.7` | `545` | Mayor constante de tiempo → atrapamiento (+3.2 mbar iPEEP) |
| **4** | **$\uparrow \text{PEEP}$ (`5 → 12`)** | `17.5` | `563` | Suma lineal directa a iPEEP (+7 mbar) sin cambiar $V_T$ en pulmón lineal |
| **5** | **$\uparrow \text{IPS}$ (`15 → 25`)** | `5.7` | `1120` | Duplica el volumen corriente al subir el gradiente de presión inspiratorio |
| **6a/b** | **Modo `VC` (`500 → 700 mL`)** | `6.7 → 8.5` | `499 → 698` | Garantiza el volumen a costa de mayor atrapamiento y presión pico |
