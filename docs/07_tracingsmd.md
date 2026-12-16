# 07. Ingeniería Inversa: TracingsMD MV Simulator

- **URL analizada**: `https://www.tracingsmd.com/ventilator/simulator/` (lecciones en `/ventilator/learn/` y 5 casos guiados en `/ventilator/cases/`)
- **Motor físico subyacente**: **Kitware Pulse Physiology Engine 4.3.2** (código abierto Apache 2.0) ejecutando fisiología cardiopulmonar y metabólica completa a **50 Hz nativos**.
- **Fortaleza distintiva**: Realismo fisiológico de cuerpo entero (incluye **volumen pulmonar absoluto / CRF**, **lactato**, compensación barorrefleja de FC ante PEEP alto, **avance rápido de tiempo fisiológico `+2 / +5 / +10 min`** para observar la cinética real de lavado de $\text{CO}_2$ vs. $\text{O}_2$, y extracción de gasometrías con retardo simulado de 30 s).

---

## 1. Modos Ventilatorios (3 Modos Mandatorios Controlados)

*(Nota documentada por la plataforma: la respiración espontánea / PSV todavía no está habilitada en la versión web actual.)*

| Modo | Control de tiempo | Flujo inspiratorio | Controles activos |
| :--- | :--- | :--- | :--- |
| **`VC-CMV`** | `Fixed Ti` o `Fixed I:E` | `Constant (square)` / `Decelerating ramp` | `VT`, `RR`, `PEEP`, `FiO₂`, `Ti` (o `I:E`), `Tpause` |
| **`PC-CMV`** | `Fixed Ti` o `Fixed I:E` | Desacelerante natural | `Pinsp` (sobre PEEP), `RR`, `PEEP`, `FiO₂`, `Ti`, `Rise time` |
| **`PC (VT target)`** *(PRVC)* | `Fixed Ti` o `Fixed I:E` | Desacelerante natural | `VT` objetivo, `RR`, `PEEP`, `FiO₂`, `Ti`, `Rise time`, `P limit` *(mantiene $P_{\text{insp}}$ 5 cmH₂O bajo el límite)* |

---

## 2. Controles, Eventos Clínicos y Alarmas

| Grupo | Parámetro | Unidad | Defecto | Mín | Máx | Paso | Notas |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Ventilador** | `VT` / `Pinsp` / `RR` / `PEEP` / `FiO₂` | mL, cmH₂O, /m, % | `400` / `15` / `16` / `5` / `30` | `150` / `2` / `6` / `0` / `21` | `1000` / `40` / `40` / `24` / `100` | `10` / `1` | Paciente base: H 62a, 163 cm, PBW `60.0 kg` (`6.7 mL/kg`) |
| **Ventilador** | `Ti` / `Tpause` / `Rise` / `P limit` | s, cmH₂O | `1.0` / `0.3` / `0.10` / `40` | `0.3` / `0` / `0` / `20` | `3.0` / `1.5` / `0.4` / `60` | `0.05` / `0.1` / `0.05` / `1` | Vistas `Basic` y `Advanced` |
| **Maniobras** | `Insp. hold` / `Exp. hold` | s | `0.5–3 s` / `1–5 s` | — | — | — | Además `Fast-forward (+2/+5/+10 min / settle)` |
| **Eventos** | `Compliance ×` / `Resistance ×` | factor | `×1.0` | `×0.25` / `×1.0` | `×2.0` / `×5.0` | discreto | + `Bronchospasm`, `Airway obstruction`, `Fixed shunt` (`Off/Mild/Mod/Sev`), `Tension pneumothorax` (con descompresión con aguja y fuga residual) |
| **Alarmas (6)** | `Paw` (`auto 10–40`), `VTe` (`auto 280–600`), `MV` (`auto 4.5–9.6`), `RR` (`>35`), `EtCO₂` (`25–50`), `Apnea` (`20s`) | varios | Autoajustables | — | — | — | Alarma solo acústica/visual (no cicla el ventilador) |

---

## 3. Matriz de Experimentos Sistemáticos (Kitware Pulse Engine 4.3.2)

Basal: `VC-CMV`, $V_T$ `400 mL`, FR `16`, PEEP `5`, $\text{FiO}_2$ `30%`, $T_i$ `1.0 s`, $T_{\text{pause}}$ `0.3 s` (`Flujo 34 L/min`, `Square`), H 62a PBW `60 kg`.

| # | Experimento | $V_{Ti}/V_{Te}$ (`mL/kg`) | $\dot{V}_E$ | $P_{\text{pico}}/P_{\text{plat}}/\text{PEEP}/\Delta P$ | $P_{\text{med}}/\text{iPEEP}/R_{\text{aw}}/C_{\text{st}}$ | Monitor (FC / $\text{SpO}_2$ / MAP / $\text{EtCO}_2$) | ABG Vivo (pH / $P_a\text{CO}_2$ / $P_a\text{O}_2$ / $\text{HCO}_3^-$) |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | **Basal (`VC-CMV`)** | `377 / 378` (`6.3`) | `6.0` | `18 / 12 / 5 / 6–7` | `7 / 0.1 / 11 / 56` | `70 / 99% / 95 / 38` | `7.38 / 43.3 / 139 / 26.0` *(CRF 1.7 L)* |
| **1** | **$\uparrow V_T$ (`400 → 600`, +13 min)** | `566 / 566` (**`9.4`**) | **`9.0`** | **`24 / 15 / 5 / 10`** | `-- / 0.1 / 10 / 57` | `66 / 100% / 95 / 22` *(Alarma EtCO₂)* | `7.62 / 23.9 / 152 / 24.7` *(Lac 1.5, BE +3.2, A-a 32)* |
| **2** | **$\uparrow \text{FR}$ (`16 → 26`, +2 min)** | `376 / 376` (`6.3`) | **`9.7`** | `18 / 12 / 5 (tot 6) / 6` | `9 / 0.7 / 10 / 56` | `67 / 100% / 95 / 22` | Flujo esp. no llega a 0 (`iPEEP 0.7`, `I:E 1:1.4`) |
| **3** | **$\uparrow \text{PEEP}$ (`5 → 15`, +2 min)** | `377 / 377` (`6.3`) | `6.0` | **`27 / 21 / 15 / 6`** | **`17 / 0.1 / 10 / 68`** | **FC 75** `/ 99% / 95 / 27` | CRF sube `1.8 → 2.3 L`; $C_{\text{st}}$ sube `56 → 68`; **FC compensa MAP** |
| **4** | **Modo `PC-CMV` (`Pinsp 15`)** | **`667 / 667` (`11.1`)** | **`10.6`** | `20 / -- / 5 / --` | `9 / 0.1 / -- / --` | `65 / 100% / 96 / 20` | Paw cuadrada (`20`), flujo desacelerante |
| **5** | **`PC-CMV` + $C \times 0.50$ (Pulmón rígido)** | **`299`** *(cayó >55%)* | **`4.5`** | `20 / -- / 5 / --` | `9 / 0.0 / -- / --` | `65 / 100% / 96 / 22` | Alarmas `Low MV` (High) + `Low VTe` (Med); CRF `1.4 L` |
| **6** | **Modo `PC (VT target)` (`400`, $C \times 0.50$)** | **`416 / 416` (`6.9`)** | **`6.6`** | `20 / -- / 5 / --` | `9 / 0.0 / -- / --` | `69 / 99% / 95 / 25` | Autoajusta $P_{\text{insp}}$ recuperando el volumen objetivo |
| **7** | **`VC-CMV` + `Bronchospasm Severe`** | `376 / 376` (`6.3`) | `6.0` | **`32 / 13 / 5 (tot 7) / 6`** | `10 / 1.5 / 33 / 54` | `69 / 99% / 96 / 25` | $R_{\text{aw}}$ se triplica (`11 → 33`), $P_{\text{pico}}$ sube `18 → 32`, $P_{\text{plat}}$ intacta |

---

## 4. Aportes Únicos Aprendidos de TracingsMD
1. **Cinética temporal fisiológica real**: enseña explícitamente que **$P_a\text{O}_2$ tarda ~5 min en estabilizarse, mientras $P_a\text{CO}_2$ tarda ~20 min** (por el gran reservorio tisular de bicarbonato/$\text{CO}_2$), advirtiendo cuando una gasometría se toma antes del estado estacionario.
2. **Compensación cardiovascular barorrefleja**: al subir PEEP de `5 → 15 cmH₂O`, el volumen pulmonar absoluto sube `1.8 → 2.3 L` y la frecuencia cardíaca sube (`67 → 75 lpm`) para defender la presión arterial media (`95 mmHg`).
3. **Diferencia entre $V_T$ programado y $V_T$ entregado por compresibilidad del circuito**: `400 mL` programados entregan `~377 mL` efectivos al paciente (efecto real de cumplimiento del circuito respiratorio).
