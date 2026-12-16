# 06. Ingeniería Inversa: VentEducation / VentSim

- **URL analizada**: `https://venteducation.com/#/` (y `Vent Academy` en `/#/learn`)
- **Acceso**: 100% gratuito y sin registro (simulador + 45 lecciones guiadas en 12 unidades; solo `/#/cme` está deshabilitado).
- **Fortaleza distintiva**: Es el simulador web con la **mayor cobertura de modos ventilatorios (14 modos: 11 invasivos + 3 VNI)**, perturbaciones clínicas realistas (secreciones en diente de sierra, fugas de circuito en %, broncodilatador, fallas de circuito/energía), bucles P–V / F–V y 15 escenarios docentes exportables en JSON.

---

## 1. Catálogo de los 14 Modos Ventilatorios (11 Invasivos + 3 VNI)

| Cat. | Modo | Disparo (Trigger) | Límite | Ciclado | Controles específicos clave | Ventajas / Precauciones |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| Inv | **`VC-AC`** | Tiempo / Paciente | Flujo (`Square`/`Decel`/`Sine`) | Volumen | `Rate`, `Vt`, `PEEP`, `FiO₂`, `Insp pause`, `Flow wave` | Garantiza $\dot{V}_E$; riesgo de barotrauma y hambre de flujo |
| Inv | **`PC-AC`** | Tiempo / Paciente | Presión (`Pinsp` sobre PEEP) | Tiempo (`Ti`) | `Rate`, `Pinsp`, `PEEP`, `FiO₂`, `Ti`, `Rise time` | Limita $P_{\text{pico}}$ y flujo desacelerante; $V_T$ variable con $C/R$ |
| Inv | **`Adaptive PC`** | Tiempo / Paciente | Presión autoajustada (PRVC) | Tiempo (`Ti`) | `Rate`, `Vt`, `PEEP`, `FiO₂`, `Ti`, `Rise`, `Insp pause` | Busca menor presión para $V_T$; caída paradójica de soporte ante esfuerzo alto |
| Inv | **`SIMV-VC`** | Tiempo (mand) / Pac (PS) | Flujo (mand) / Presión (PS) | Vol / Flujo | `Rate`, `Vt`, `PS`, `PEEP`, `FiO₂`, `Rise`, `Insp pause`, `Flow wave` | Combina mandatorios y espontáneos; riesgo de asincronía y WOB alto |
| Inv | **`SIMV-PC`** | Tiempo (mand) / Pac (PS) | Presión | Tiempo / Flujo | `Rate`, `Pinsp`, `PS`, `PEEP`, `FiO₂`, `Ti`, `Rise` | Mandatorios por presión + soporte espontáneo |
| Inv | **`PSV`** | Solo paciente | Presión (`PS` sobre PEEP) | Flujo (`Cycle-off %`) | `Rate` (apnea), `PS`, `PEEP`, `FiO₂`, `Rise`, `Cycle-off` | Ideal para destete; riesgo de apnea y retraso de ciclado con fugas |
| Inv | **`APRV`** | Tiempo + espontáneos | `Phigh` / `Plow` | `Thigh` / `Tlow` | `Phigh`, `Plow`, `Thigh`, `Tlow`, `FiO₂` | Alta $P_{\text{media}}$ con respiración espontánea; riesgo de atrapamiento |
| Inv | **`HFOV`** | Oscilación continua | `Mean Paw` + `Amplitude ΔP` | Frecuencia (`Hz`) | `Mean Paw`, `Amplitude ΔP`, `Frequency (Hz)`, `FiO₂` | Volúmenes mínimos alrededor de $P_{\text{media}}$ constante (conceptual) |
| Inv | **`Adaptive SV`** | Pac / Tiempo | Presión auto (ecuación de Otis) | Auto | `%MinVol`, `PEEP`, `FiO₂` | Elige automáticamente combinación FR/$V_T$ de menor trabajo |
| Inv | **`Neural`** | Actividad diafragmática (`Edi` / $P_{\text{mus}}$) | Proporcional a `Edi × ganancia` | Caída de `Edi` | `Rate`, `PS`, `PEEP`, `FiO₂`, `Rise` | Sincronía óptima proporcional al impulso neural |
| Inv | **`Prop Assist`** | Paciente | Proporcional al esfuerzo (`%`) | Flujo | `Rate`, `PS`, `PEEP`, `FiO₂`, `Rise` | Acompaña mecánica instantánea; riesgo de *runaway* si se sobreestima |
| VNI | **`CPAP`** | Paciente | Presión continua (`PEEP`) | Paciente | `PEEP`, `FiO₂` | Reclutamiento/CRF sin soporte ventilatorio |
| VNI | **`Bilevel`** | Paciente | `IPAP = EPAP + PS` | Flujo / respaldo | `Rate`, `PS`, `PEEP (EPAP)`, `FiO₂`, `Rise`, `Cycle-off` | VNI clásica; sensible a fugas |
| VNI | **`VAPS`** | Paciente | Presión autoajustada a $V_T$ | Flujo / respaldo | `Rate`, `Vt`, `PS`, `PEEP`, `FiO₂`, `Rise`, `Cycle-off` | Combina confort PS con $V_T$ medio asegurado |

---

## 2. Rangos Exactos de Controles, Perturbaciones y Alarmas

| Grupo | Parámetro | Unidad | Defecto | Mín | Máx | Paso |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Ventilador** | `Rate` / `Tidal Vol` / `Pinsp` / `PS` | /m, mL, cmH₂O | `16` / `450` / `15` / `12` | `4` / `150` / `5` / `0` | `40` / `800` / `40` / `30` | `1` / `10` / `1` / `1` |
| **Ventilador** | `PEEP` / `FiO₂` / `Insp pause` / `Ti` | cmH₂O, %, s | `5` / `40` / `0.0` / `1.0` | `0` / `21` / `0` / `0.4` | `24` / `100` / `1.0` / `2.0` | `1` / `1` / `0.1` / `0.05` |
| **Ventilador** | `Rise time` / `Cycle-off` / `Flow sens` / `Press sens` | s, %, L/m, cmH₂O | `0.15` / `25` / `2.0` / `2.0` | `0.02` / `5` / `0.5` / `0.5` | `0.60` / `60` / `10` / `10` | `0.02` / `5` / `0.5` / `0.5` |
| **APRV / HFOV / ASV** | `Phigh`/`Plow`/`Thigh`/`Tlow` · `MAP`/`ΔP`/`Hz` · `%MinVol` | varios | `28/5/4.5/0.6` · `25/60/5` · `100` | `10/0/2/0.2` · `15/20/3` · `30` | `40/15/8/1.5` · `40/90/12` · `250` | `1/1/0.25/0.05` · `1/5/0.5` · `5` |
| **Paciente** | `Height` / `Compliance` / `Resistance` / `Shunt` / `Dead space` | cm, mL/cmH₂O, R, % | `170` / `60` / `8` / `5` / `30` | `140` / `10` / `4` / `2` / `20` | `200` / `90` / `40` / `55` / `60` | `1` |
| **Drive y Perturb.** | `Spont rate` / `Pmus` / `Bronchodilator` / `Leak` / `Air-trap` / `Ineff. eff.` | /m, cmH₂O, % | `0` | `0` | `40` / `20` / `100` / `60` / `100` / `80` | `1` / `1` / `5` |
| **Alarmas (6)** | `Pmax` / `Low Vt` / `High Vt` / `Low MV` / `High MV` / `Apnea` | varios | `40` / `250` / `800` / `3.0` / `14.0` / `20s` | `20` / `50` / `400` / `1` / `8` / `10` | `60` / `500` / `1200` / `8` / `25` / `60` | `1` / `10` / `10` / `0.5` / `0.5` / `5` |

- **16 Presets de paciente**: `Normal post-op`, `ARDS (stiff lungs)`, `COPD`, `Asthma`, `Obesity / restrictive`, `Neuromuscular failure`, `Normal (awake)`, `Pulm edema / CHF`, `Pneumonia (lobar)`, `Cystic fibrosis`, `Single-lung ventilation`, `Pneumothorax`, `Mucus plugging`, `ARDS (proned)`, `Bronchopleural fistula`, `Tracheostomy cuff leak`.
- **Perturbaciones especiales**: `Secretions` (genera oscilaciones en *diente de sierra* en la curva de flujo), `Circuit leak` (orificio dependiente de presión con discrepancia $V_{Ti} - V_{Te}$), `Disconnect circuit`, `FiO₂ sensor fault`, `Battery low`.

---

## 3. Matriz de Experimentos Sistemáticos (VentSim)

Basal: `VC-AC`, FR `16`, $V_T$ `450 mL`, PEEP `5`, $\text{FiO}_2$ `40%`, flujo `Decel`, `C 60`, `R 8`, pasivo (`IBW 65.9 kg`).

| # | Experimento | $V_{Ti}/V_{Te}$ (mL) | $\dot{V}_E$ | $P_{\text{pico}}/P_{\text{plat}}/P_{\text{med}}$ | $C_{\text{st}}/C_{\text{dyn}}$ | Auto-PEEP | Gasometría ($P_a\text{CO}_2/\text{EtCO}_2/\text{pH}/P_a\text{O}_2$) | Hemodinámica (FC / PA / MAP) |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | **Basal (`VC-AC` Decel)** | `450 / 450` (`6.8/kg`) | `7.2` | `14 / 13 / 7` | `60 / 48` | `0.0` | `34 / 29 / 7.45 / 237` | `78 · 120/72 (88)` |
| **1** | **$\uparrow V_T$ (`450 → 650`)** | `650 / 650` (`9.9/kg`) | `10.4` | `18 / 16 / 8` | `60 / 48` | `0.0` | `29 / 24 / 7.46 / 240` | `78 · 120/72 (88)` |
| **2** | **$\uparrow \text{FR}$ (`16 → 26`)** | `450 / 450` | `9.8→` | `15 / 13 / 9` | `60 / 46` | **`0.4`** | `28 / 23 / 7.49 / 244` | `78 · 120/72 (88)` |
| **3** | **$\uparrow \text{PEEP}$ (`5 → 15`)** | `450 / 450` | `8.6` | **`24 / 23 / 17`** | `60 / 48` | `0.0` | `26 / 21 / 7.52 / 248` | `78 · 115/69` (**MAP 85**) |
| **4** | **`Square` + Pausa `0.3 s`** | `450 / 450` | `7.2` | **`16 / 13 / 8`** | `60 / 40` | `0.0` | `34 / 29 / 7.45 / 237` | `78 · 120/72 (88)` |
| **5** | **$\uparrow R_{\text{aw}}$ (`8 → 30`)** | `450 / 384` | `6.1` | **`27 / 14 / 11`** | `60 / 17` | **`2.2`** | `38 / 32 / 7.43 / 235` | `78 · 119/71 (87)` |
| **6** | **$\downarrow C_{\text{st}}$ (`60 → 25`)** | `450 / 450` | `7.2` | **`27 / 23 / 10`** | **`25 / 21`** | `0.0` | `34 / 29 / 7.44 / 237` | `78 · 120/72 (88)` |
| **7a** | **Modo `PC-AC` (`Pinsp 15, C 60`)** | **`773 / 773`** | `12.4` | `20 / 18 / 9` | `60 / 52` | `0.0` | `27 / 22 / 7.46 / 240` | `78 · 120/72 (88)` |
| **7b** | **`PC-AC` + $\downarrow C_{\text{st}}$ (`60 → 25`)** | **`372 / 372`** | **`5.9`** | `20 / 20 / 9` | `25 / 25` | `0.0` | `32 / 27 / 7.50 / 246` | `78 · 120/72 (88)` |
| **8** | **Modo `PSV` (`PS 12, Pmus 8`)** | **`898 / 897`** *(Alarma)* | `14.5` | `17 / 20 / 7` | `60 / 75` | `0.0` | `20 / 16 / 7.53 / 251` | `78 · 120/72 (88)` |

---

## 4. Aportes Únicos Aprendidos de VentEducation
1. **Separación visual inmediata entre patología resistiva vs. elástica**: en el Exp #5 ($\uparrow R_{\text{aw}}$), $C_{\text{dyn}}$ cae de `40 → 17` mientras $C_{\text{stat}}$ permanece en `60` y la brecha $P_{\text{pico}}-P_{\text{plat}}$ salta a `13`; en el Exp #6 ($\downarrow C_{\text{st}}$), tanto $P_{\text{pico}}$ como $P_{\text{plat}}$ suben en paralelo manteniendo la brecha resistiva en `4`.
2. **Perturbaciones clínicas de UCI de gran valor docente**: fugas dependientes de presión ($V_{Ti} \ne V_{Te}$), secreciones en diente de sierra, fístula broncopleural y falla de sensor/desconexión.
3. **Currículo estructurado completo (`Vent Academy`)**: 12 unidades / 45 lecciones que cubren desde las perillas básicas hasta DOPE, APRV, VNI y Auto-PEEP.
