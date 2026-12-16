# 04. Ingeniería Inversa: ICU 360 — Ventilator OS

- **URL analizada**: `https://icu360.in/tools/ventilator-os`
- **Arquitectura destacada**: Simulador interactivo en navegador basado en un **modelo pulmonar regional de 5 lóbulos** (Lóbulo Superior Derecho, Medio Derecho, Inferior Derecho, Superior Izquierdo e Inferior Izquierdo), cada uno con su propia distensibilidad, resistencia y presión de cierre, acoplado a una pared torácica en serie (`C_cw ≈ 0.24 L/cmH₂O`), visualización pulmonar 2D/3D, curvas en vivo, bucles P–V / F–V, maniobras de pausa y control temporal cuadro por cuadro (`5 ms`, `0.25×` a `4×`, *scrubbing*).

---

## 1. Modos Ventilatorios y Escenarios Regionales

| Modo / Selector | Controles específicos | Principio físico-clínico |
| :--- | :--- | :--- |
| **`VC-A/C`** *(defecto)* | `Flow pattern` (`Square` / `Decelerating`), `Tidal volume` (mL), `Inspiratory flow` (L/min, calcula `Ti ≈ VT / Flow`) | Controlado por volumen; limitado por presión en el `High-pressure limit`; ciclado por volumen + pausa inspiratoria opcional de `0.5 s` |
| **`PC-A/C`** | `Inspiratory pressure above PEEP` (cmH₂O), `Inspiratory time` (s) | Controlado por presión (`PEEP + Pinsp`), ciclado por tiempo; $V_T$ dependiente de mecánica regional |
| **Escenarios Regionales (`Lungs: regional behaviour`)** | `VC-CMV`, `PC-CMV`, `ARDS lung-protective`, `COPD / bronchospasm`, `Right pneumothorax / mainstem intubation`, `Custom` | Expone selector `I:E` (`1:1`, `1:1.5`, `1:2`, `1:3`, `1:4`) y exclusión lobar individual |

---

## 2. Catálogo Completo de Controles del Ventilador

| Control | Modos | Unidad | Defecto | Mín | Máx | Paso | Opciones / Detalles |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Flow pattern** | VC-A/C | — | `Square` | — | — | — | `Square`, `Decelerating` |
| **Tidal volume ($V_T$)** | VC-A/C | mL | `450` | `200` | `800` | `10` | Muestra mL/kg PBW (PBW ref. 71 kg → `6.4 mL/kg`) |
| **Inspiratory flow** | VC-A/C | L/min | `60` | `30` | `120` | `5` | Muestra `Ti ≈ VT / Flow` (`0.45 s` a 450/60) |
| **Inspiratory pressure above PEEP** | PC-A/C | cmH₂O | `6` | `4` | `30` | `1` | Reemplaza $V_T$ y flujo en PC-A/C |
| **Inspiratory time ($T_i$)** | PC-A/C | s | `1.0` | `0.3` | `2.5` | `0.1` | Duración inspiratoria ciclada por tiempo |
| **Set rate (FR)** | Ambos | /min | `14` | `6` | `35` | `1` | Frecuencia mandatoria / respaldo |
| **PEEP** | Ambos | cmH₂O | `5` | `0` | `20` | `1` | Presión positiva al final de la espiración |
| **$\text{FiO}_2$** | Ambos | fracción | `0.40` | `0.21` | `1.00` | `0.01` | Fracción inspirada de oxígeno |
| **High-pressure limit** | Ambos | cmH₂O | `40` | `15` | `60` | `1` | Techo de limitación de presión y alarma roja |
| **Trigger type** | Ambos | — | `Flow` | — | — | — | `Flow` / `Pressure` |
| **Flow trigger** | Ambos | L/min | `3` | `1` | `30` | `0.5` | Sensibilidad por flujo |
| **Pressure trigger** | Ambos | cmH₂O | `2` | `0.5` | `10` | `0.5` | Caída bajo PEEP para disparo |
| **Routine insp. pause 0.5 s** | Ambos | s | Off | — | — | — | Pausa teleinspiratoria automática en cada ciclo |
| **Maniobras** | Ambos | — | — | — | — | — | `Inspiratory hold`, `Expiratory hold`, `Manual breath` |
| **Control temporal** | Global | — | `1×` | `0.25×` | `4×` | `5 ms` | Play/Pause, ±5 ms, +200 ms, scrubbing, Reset |

---

## 3. Perfiles Clínicos y Parámetros del Paciente (Modelo de 5 Lóbulos)

### 3.1 Casos Predefinidos
| Perfil | $C_{\text{lung}}$ (L/cmH₂O) | $R_{\text{aw}}$ (cmH₂O/L/s) | $V_T$ (mL) | FR | PEEP | $\text{FiO}_2$ | Flujo | Particularidad fisiológica |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Healthy adult** | `0.170` | `5` (+2 per.) | `450` | `14` | `5` | `0.40` | `60` | $C_{\text{cw}} = 0.24 \Rightarrow C_{\text{RS}} \approx 0.10\text{ L/cmH}_2\text{O}$; $R_{\text{tot}} \approx 7$ |
| **ARDS-like (heterogeneous)** | `0.070` | `5` | `420` | `20` | `10` | `0.60` | `60` | Colapso heterogéneo dependiente, Shunt `30%`, $V_D/V_T$ `48%` |
| **High-resistance obstruction (COPD)** | `0.250` | `8` (+14 per.) | `450` | `16` | `5` | `0.40` | `80` | Resistencia periférica heterogénea, atrapamiento aéreo ($\tau \approx 1.74\text{ s}$) |
| **Right pneumothorax / mainstem** | `0.170` | `5` | `450` | `14` | `5` | `0.40` | `60` | 3 lóbulos derechos excluidos (`0.35`), 2 izquierdos normales (`1.00`) |

### 3.2 Variables Ajustables del Paciente
| Parámetro | Unidad | Defecto | Mín | Máx | Paso |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Lung compliance ($C_L$)** | L/cmH₂O | `0.170` | `0.030` | `0.300` | `0.005` |
| **Airway resistance (central + tube)** | cmH₂O/L/s | `5` | `2` | `30` | `0.5` |
| **Patient inspiratory effort ($P_{\text{mus}}$)** | cmH₂O | `0` | `0` | `15` | `0.5` |
| **Spontaneous effort rate** | /min | `14` | `8` | `35` | `1` |
| **Aireación por lóbulo (5 sliders)** | fracción | `1.00` | `0.05` | `1.00` | `0.05` |

---

## 4. Matriz de Experimentos Sistemáticos (Entrada $\rightarrow$ Respuesta Empírica)

| # | Experimento / Cambio | $P_{\text{pico}}$ | $P_{\text{plat}}$ | $\Delta P$ | $C_{\text{st}} / C_{\text{dyn}}$ | $V_{Ti}/V_{Te}$ | $\dot{V}_E$ | $I:E$ ($T_i / T_e$) | $P_{\text{med}}$ | Flujo teleesp. / Atrapam. | $P_a\text{CO}_2$ / pH | $P_a\text{O}_2$ / $\text{SpO}_2$ / P/F |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | **Basal (`Healthy adult`)** | `16.5` | `9.5` | `4.5` | `99 / 39` | `450 / 450` | `6.3` | `1:3.5` (0.95/3.34) | `6.5` | `0 L/m` | `41 / 7.39` | `192 / 100% / 479` |
| **1** | **$\uparrow V_T$ (`450 → 650 mL`)** | `23.3` | `16.3` | `6.6` | `99 / 48` | `650 / 650+` | `15.6` | `1:2.7` (1.15/3.14) | `8.6` | `-1 L/m` | `13 / 7.90` | `223 / 100% / 558` |
| **2** | **$\uparrow \text{FR}$ (`14 → 28 /min`)** | `16.5` | `9.6` | `4.6` | `99 / 39` | `450 / 372` | `10.4` | `1:1.3` (0.95/1.20) | `8.0` | `-7 L/m` (~82 mL) | `28 / 7.56` | `206 / 100% / 516` |
| **3** | **$\uparrow \text{PEEP}$ (`5 → 14`)** | `25.5` | `18.6` | `4.6` | `99 / 39` | `450 / 450` | `6.3` | `1:3.5` (0.95/3.34) | `15.5` | `0 L/m` | `41 / 7.39` | `192 / 100% / 479` |
| **4** | **$\uparrow \text{Flujo}$ (`60 → 100 L/m`)** | `21.2` | `9.5` | `4.5` | `99 / 28` | `450 / 450` | `6.3` | `1:4.6` (0.77/3.52) | `6.4` | `0 L/m` | `41 / 7.39` | `192 / 100% / 479` |
| **5** | **Onda `Square → Decelerating`** | `12.3` | `9.6` | `4.6` | `97 / 61` | `449 / 449` | `6.3` | `1:1.6` (1.66/2.64) | `7.2` | `-1 L/m` | `41 / 7.39` | `191 / 100% / 479` |
| **6** | **Modo `VC-A/C → PC-A/C`** (`Pinsp 6, Ti 1.0`) | `11.0` | `—` | `—` | `— / 74` | `442 / 442` | `6.2` | `1:3.3` (1.00/3.29) | `6.3` | `0 L/m` | `42 / 7.38` | `190 / 100% / 476` |
| **7** | **PC-A/C $\uparrow P_{\text{insp}}$ (`6 → 12`)** | `17.0` | `—` | `—` | `— / 74` | `883 / 883` | `12.4` | `1:3.3` (1.00/3.29) | `7.7` | `-1 L/m` | `17 / 7.78` | `219 / 100% / 547` |
| **8** | **Preset `ARDS-like`** | `25.4` | `17.9` | `7.9` | `53 / 27` | `420 / 419` | `8.4` | `1:2.3` (0.92/2.08) | `13.0` | `0 L/m` ($\tau$ 0.40s) | `39 / 7.41` | `69 / 93% / 115` |
| **9** | **Preset `High-resistance (COPD)`** | `40.0` *(límite)* | `10.7` | `5.7` | `79 / 13` | `450 / 450` | `7.2` | `1:3.5` (0.84/2.91) | `8.7` | `-5 L/m` (~236 mL) | `54 / 7.27` | `155 / 99% / 387` |
| **10** | **Esfuerzo ($P_{\text{mus}}$ 8, FR 20, VT 200)** | `12.7` | *(inválida)* | `—` | `— / 27` | `206 / 287` | `4.9` | `1:2.1` (1.15/2.37) | `5.2` | `+4 L/m` | `120 / 6.92` | `116 / 99% / 291` |
| **11** | **Neumotórax derecho / Intub. selectiva** | `40.0` *(límite)* | `—` | `—` | `— / 14` | `474 / 297` | `6.8` | `1:2.1` (0.84/1.78) | `10.3` | `+5 L/m` | `51 / 7.29` | `181 / 100% / 452` |

---

## 5. Aportes Únicos Aprendidos de ICU 360
1. **Acoplamiento pulmón–pared torácica en serie**: $\frac{1}{C_{\text{RS}}} = \frac{1}{C_L} + \frac{1}{C_{\text{cw}}}$ (permite explicar por qué la presión transpulmonar $P_L = P_{\text{alv}} - P_{\text{pl}}$ difiere de $P_{\text{plat}}$).
2. **Heterogeneidad regional de 5 lóbulos**: modela el efecto *pendelluft*, presiones de cierre por lóbulo, colapso dependiente en SDRA y exclusión unilateral en intubación monobronquial o neumotórax.
3. **Regla estricta de validez de $P_{\text{meseta}}$ y $R_{\text{aw}}$**: exige pausa inspiratoria $\ge 0.3\text{ s}$ y ausencia de $P_{\text{mus}}$ para validar $P_{\text{plat}}$, y exige `VC + onda cuadrada + pausa válida` para calcular $R_{\text{aw}} = (P_{\text{pico}} - P_{\text{plat}})/\dot{V}$.
4. **Limitación real de presión en VC-A/C**: cuando $P_{\text{aw}}$ toca el `High-pressure limit`, recorta el flujo y el volumen entregado cae por debajo del $V_T$ programado.
