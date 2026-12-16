# 14. Auditoría Experimental Completa de Simuladores Externos de APRV (31 Combinaciones Verificadas)

Investigación empírica directa en navegador en vivo sobre **5 plataformas externas que anuncian modo APRV**, probando sistemáticamente combinaciones de `P-high`, `P-low`, `T-high`, `T-low`, esfuerzo espontáneo (`Pmus`) y patologías (`Normal`, `SDRA`, `EPOC`).

---

## 1. Resumen Ejecutivo: Disponibilidad Real y Brechas Encontradas

| # | Simulador externo | URL | Estado real en APRV | Corridas medidas | Fortalezas | Limitaciones / Errores detectados empíricamente |
| :-: | :--- | :--- | :--- | :-: | :--- | :--- |
| 1 | **RTMaven** | `https://sim.rtmaven.com/` | **Activo y completo en mecánica** | **8** | Calcula `% PEF` real (`End flow %`), respiración espontánea real sobre `T-high`, `Pes`/`PL`, y **EIT + Pendelluft `% VT`** (`2%` SDRA, `6%` EPOC). | **Sin intercambio gaseoso** (`SpO₂`, `PaCO₂`, `pH`), **sin hemodinamia** (`MAP`, `CO`), **sin Poder Mecánico**. `Insp/Exp Hold` no muestran diálogo en APRV. |
| 2 | **SMV Vento** | `https://smvventsim-kuycscfm.manus.space/` | **Activo (con errores de modelo en APRV)** | **12** | Libro contable de **5 componentes de Poder Mecánico** (`J/min`), `Pes`/`PL`, `τexp`, `Auto-PEEP`. | **Errores críticos en APRV:** 1) `APRV Release Vol` ignora cambios en `T-low` (`0.3 s` vs `1.2 s` deja `820 mL` fijo); 2) `Spont MV` marca valores imposibles (`57.6–151.2 L/min`); 3) Bajar `P-low` de `5→0` sube paradójicamente `Paw` de `34.8→39.8`; 4) Sin respiraciones espontáneas independientes sobre `T-high`; 5) Sin `% PEF`, sin gases ni hemodinamia. |
| 3 | **VentEducation / VentSim** | `https://venteducation.com/#/` | **Activo con gases y hemodinamia** | **11** | Único externo con **`SpO₂/PaO₂/PaCO₂/pH` + `MAP/HR` + alarmas** en APRV + comparativa con `Bilevel` VNI. | **Sin `% PEF`**, **sin `Pes`/`PL`**, **sin Pendelluft**. `Auto-PEEP` marca falsamente `0.0` a `T-low 0.35 s` en pulmón normal. **Error en telemetría espontánea:** el volumen espontáneo se suma a `VTi` (`571→877 mL`) pero no a `VTe`/`MVe`/`RR tot`, generando una **fuga falsa del `33%` (`290 mL`)** con fuga de circuito en `0%`. Perilla `Rate` inerte en APRV. |
| 4 | **VentLab (Dr. Hafiz Dzulkafli)** | `https://drhafizdzulkafli.com/` | **Acceso restringido (requiere login de clase)** | 0 | El índice lista 8 modos incluyendo `APRV` y `DuoLevel`. | Redirige a portal de inicio de sesión (`/class/?next=...`); no es de acceso público libre. |
| 5 | **VIHA DV10 Simulator** | `https://avihealthcare.com/viha-dv10-ventilator-simulator/` | **No tiene APRV interactivo** | 0 | Interfaz visual de monitor 15.6" interactivo. | Aunque el texto comercial menciona `APRV` y `BIVENT`, el menú interactivo real solo ofrece 7 modos (`PC-CMV`, `PC-ACV`, `PC-SIMV`, `PRVC-CMV`, `VC-CMV`, `HFNO`, `AUTOWEAN`). |

> **Conclusión objetiva de la auditoría:** Ningún simulador web público existente reúne simultáneamente: **(a)** mecánica bicompartimental con Pendelluft y `PL` oculta, **(b)** corte TCAV™ real (`% PEF` 50–75% con `Vrel` y `Auto-PEEP` coherentes), **(c)** respiración espontánea real sobre `T-high` sin bugs de "fuga falsa", **(d)** espacio muerto dinámico (`VD/VT`) e intercambio gaseoso (`PaCO₂`/`pH`/`SpO₂`), **(e)** hemodinamia de ventrículo derecho (`MAP`/`CO`) y **(f)** narración didáctica en español.

---

## 2. Inventario Exacto de Perillas APRV por Simulador

| Parámetro | RTMaven | SMV Vento | VentEducation / VentSim |
| :--- | :--- | :--- | :--- |
| **P-high** | `1–35 cmH₂O` (paso `1`, def `25`) | `10–40 cmH₂O` (paso `1`, def `25`) | `10–40 cmH₂O` (paso `1`, def `28`) |
| **P-low** | `0–29 cmH₂O` (paso `1`, def `0`) | `0–15 cmH₂O` (paso `1`, def `5`) | `0–15 cmH₂O` (paso `1`, def `5`) |
| **T-high** | `1.0–59.5 s` (paso `0.1`, def `4.5`) | `1.0–12.0 s` (paso `0.5`, def `4.0`) | `2.00–8.00 s` (paso `0.25`, def `4.50`) |
| **T-low** | `0.10–3.00 s` (paso `0.01`, def `0.50`) | `0.2–3.0 s` (paso `0.1`, def `1.0`) | `0.20–1.50 s` (paso `0.05`, def `0.60`) |
| **FiO₂** | `21–100%` (def `40%`) | No disponible | `21–100%` (def `40%`) |
| **PS sobre P-high** | No (CPAP puro sin asistencia) | `PSV 0–20 cmH₂O` (def `8`) | No (CPAP puro sin asistencia) |
| **Esfuerzo del paciente** | `Spont RR 0–60`, `Pmus 0–25`, `Trise/Thold/Tdecay` | `Pmus Peak 0–20` (1 onda por ciclo máquina) | `Spont RR 0–40`, `Pmus 0–20` (oscilaciones en `Phigh`) |

---

## 3. Resultados Empíricos: RTMaven (`8 combinaciones`)

Pulmón normal basal: `C = 50 mL/cmH₂O`, `R = 10`, `Rexp = 4`, `τexp = 0.63 s`.

| Combo | Condición y ajustes (`Phigh / Plow / Thigh / Tlow`) | RR rel (`/min`) & `%Thigh` | PIP / PEEPtot / Pmean (`cmH₂O`) | MV (`L/min`) & Vrel (`mL`) | PEF (`L/min`) & **End Flow (`% PEF`)** | `Pes,ee / PL,ee / PL,ei / PL,max` (`cmH₂O`) | Espontáneo & **EIT / Pendelluft** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **A: Basal** | Normal pasivo · `25 / 0 / 4.5 / 0.50` | `12.0` (`90%`) | `25 / 4 / 23.0` | `7.5` · `623` | `107` · **`46%`** | `6.7 / -3.1 / 14.2 / 18.0` | Pasivo · EIT `VT 622`, ROI `26/19/28/27%` |
| **B: Phigh alto** | Normal pasivo · `32 / 0 / 4.5 / 0.50` | `12.0` (`90%`) | `33 / 4 / 29.3` | `6.2*` · **`730`** | `137` · **`40%`** | `6.6 / -2.9 / 20.6 / 25.1` | Pasivo · EIT `VT 731` |
| **C: Tlow muy corto** | Normal pasivo · `25 / 0 / 4.5 / 0.30` | `12.5` (`94%`) | `25 / 5 / 23.8` | `7.1` · **`429`** | `107` · **`64%`** | `7.9 / -2.1 / 14.4 / 17.2` | Pasivo · EIT `VT 436` (en meta TCAV) |
| **D: Tlow largo** | Normal pasivo · `25 / 0 / 4.5 / 1.10` | `10.7` (`80%`) | `26 / 1 / 20.6` | `9.6` · **`964`** | `107` · **`19%`** | `4.8 / -3.7 / 13.9 / 20.5` | Pasivo · Pérdida de Auto-PEEP, `VT 929` |
| **E1: Plow alto** | Normal pasivo · `25 / 6 / 4.5 / 0.50` | `12.0` (`90%`) | `25 / 9 / 23.4` | `9.2` · **`472`** | `81` · **`48%`** | `7.3 / +1.7 / 14.6 / 16.8` | Pasivo · Menor gradiente `Phigh−Plow` → menor PEF |
| **E2: Thigh corto** | Normal pasivo · `25 / 0 / 3.0 / 0.50` | `17.1` (`86%`) | `26 / 4 / 22.1` | `5.5*` · `599` | `107` · **`45%`** | `6.4 / -2.2 / 14.7 / 16.0` | Pasivo · Mayor frecuencia de releases |
| **F1: SDRA + Esfuerzo fuerte** | `C 25, R 12`, Spont `20/m, Pmus 15` · `25 / 0 / 4.5 / 0.50` | `12.0` (`90%`) | `26 / 2 / 23.2` | `8.2` · `425` | `68` · **`49%`** | `5.6 / -3.3 / 17.1 /` **`33.4`** | `MV spont 37–44%`, **Pendelluft `2% VT`**, desvío dorsal `17/12/36/35%` |
| **F2: EPOC + Esfuerzo fuerte** | `C 60, R 22`, EFL on, `Pmus 15` · `25 / 0 / 4.5 / 0.50` | `12.0` (`90%`) | `26 / 4 / 23.3` | `6.0` · **`200`** | `27` · **`84%`** | `10.9 / -7.4 / 13.2 /` **`29.5`** | `MV spont 66%`, **Pendelluft `6% VT`**, atrapamiento severo |

---

## 4. Resultados Empíricos: SMV Vento (`12 combinaciones`)

| Combo | Condición y ajustes (`Phigh / Plow / Thigh / Tlow / PSV`) | RR (`/min`) | Paw / Pplat / Auto-PEEP (`cmH₂O`) | Vt / **Vrel** (`mL`) | PEF / τexp (`L/m · s`) | Pes / PL (`cmH₂O`) | Poder Mecánico Total (`J/min`) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **A: Basal** | Normal (`C 50, R 5, Pmus 8`) · `25 / 5 / 4 / 1 / 8` | `12` | `34.8 / 32.6 / 0.5` | `1120 / 820` | `-74 / 0.25` | `10.7 / 27.6` | **`31.35`** |
| **B: Phigh alto** | Normal · `32 / 5 / 4 / 1 / 8` | `12` | `41.8 / 39.6 / 0.7` | `1400 / 1107` | `-74 / 0.25` | `10.7 / 34.6` | **`44.95`** |
| **C: Tlow corto** | Normal · `25 / 5 / 4 / 0.3 / 8` | `14` | `34.8 / 32.6 /` **`9.0`** | `1120 / 820` *(bug)* | `-74 / 0.25` | `10.7 / 27.6` | **`36.45`** |
| **D: Tlow largo** | Normal · `25 / 5 / 4 / 1.2 / 8` | `12` | `34.8 / 32.6 / 0.2` | `1120 / 820` *(bug)* | `-74 / 0.25` | `10.7 / 27.6` | **`30.14`** |
| **E1a: Plow 0** | Normal · `25 / 0 / 4 / 1 / 8` | `12` | `39.8 / 37.6 / 0.6` *(bug)* | `1370 / 1025` | `-74 / 0.25` | `10.7 / 32.6` | **`42.37`** |
| **E1b: Plow 8** | Normal · `25 / 8 / 4 / 1 / 8` | `12` | `31.8 / 29.6 / 0.5` | `970 / 697` | `-74 / 0.25` | `10.7 / 24.6` | **`25.44`** |
| **E2a: Thigh corto** | Normal · `25 / 5 / 2.5 / 1 / 8` | `17` | `34.8 / 32.6 / 0.5` | `1120 / 820` | `-74 / 0.25` | `10.7 / 27.6` | **`44.78`** |
| **E2b: Thigh largo** | Normal · `25 / 5 / 6.0 / 1 / 8` | `9` | `34.8 / 32.6 / 0.5` | `1120 / 820` | `-74 / 0.25` | `10.7 / 27.6` | **`22.39`** |
| **E3: PSV 0** | Normal · `25 / 5 / 4 / 1 / 0` | `12` | `32.4 / 30.2 / 0.5` | `1000 / 820` | `-74 / 0.25` | `10.7 / 25.2` | **`26.58`** |
| **F1a: SDRA** | `C 25, R 12, Pmus 8` · `25 / 5 / 4 / 1 / 8` | `12` | `41.8 / 32.6 / 1.3` | `560 / 410` | `-97 / 0.30` | `11.2 / 27.6` | **`17.98`** |
| **F1b: SDRA + Pmus 15** | `C 25, R 12, Pmus 15` · `25 / 5 / 4 / 1 / 8` | `12` | `43.9 / 37.1 / 1.4` | `560 / 410` | `-97 / 0.30` | `11.2 / 32.1` | **`19.48`** |
| **F2: EPOC + Pmus 15** | `C 70, R 20, Pmus 15` · `25 / 5 / 4 / 1 / 8` | `12` | `51.9 / 37.1 /` **`23.0`** | `1400 / 1148` | `-125 / 1.40` | `11.8 / 32.1` | **`55.28`** |

---

## 5. Resultados Empíricos: VentEducation / VentSim (`11 combinaciones`)

Modelo `65.9 kg IBW` (Normal post-op: `C = 60`, `R = 8`, `Shunt = 5%`, `VD = 30%`).

| Run | Condición y ajustes (`Phigh / Plow / Thigh / Tlow / FiO₂`) | VTi / **VTe** (`mL`) | Fuga reportada | MVe (`L/m`) & RR | Ppeak / Pplat / Pmean / iPEEP | `SpO₂ / PaO₂` | **`PaCO₂ / pH`** | HR / **MAP** | Alarma principal |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **T1** | Basal normal · `28 / 5 / 4.50 / 0.60 / 40%` | `996 /` **`987`** | `1%` | `11.6` · `12` | `28 / 21 / 25 / 0.0` | `100 / 254` | **`21 / 7.55`** | `78 / 79` | `HIGH TIDAL VOLUME` |
| **T1b** | Test perilla `Rate=6` (misma conf. que T1) | `996 / 987` | `1%` | `11.6` · `12` | `28 / 21 / 25 / 0.0` | `100 / 254` | `21 / 7.55` | `78 / 79` | *Perilla Rate inerte* |
| **T2** | Phigh alto (+7) · `35 / 5 / 4.50 / 0.60 / 40%` | `1299 /` **`1288`** | `1%` | `15.1` · `12` | `35 / 26 /` **`31`** `/ 0.0` | `100 / 257` | **`18 / 7.57`** | `78 /` **`75`** | `HIGH VT + HIGH MV` |
| **T5** | Plow en 0 · `28 / 0 / 4.50 / 0.60 / 40%` | `1212 /` **`1202`** | `1%` | `14.1` · `12` | `28 / 20 / 25 / 0.0` | `100 / 258` | **`18 / 7.58`** | `78 / 79` | `HIGH VT + HIGH MV` |
| **T3A** | Tlow corto · `28 / 5 / 4.50 / 0.35 / 40%` | `740 /` **`717`** | `3%` | `9.5` · `13` | `28 / 17 / 26 / 0.0*` | `100 / 251` | **`25 / 7.53`** | `78 / 78` | Ninguna |
| **T3B** | Tlow largo · `28 / 5 / 4.50 / 1.10 / 40%` | `1245 /` **`1243`** | `0%` | `14.1` · `11` | `28 / 26 / 23 / 0.0` | `100 / 256` | **`18 / 7.57`** | `78 / 80` | `HIGH VT + HIGH MV` |
| **T4A** | Thigh corto · `28 / 5 / 3.00 / 0.60 / 40%` | `994 / 986` | `1%` | `14.0` · `14` | `28 / 21 / 24 / 0.0` | `100 / 252` | **`20 / 7.54`** | `78 / 80` | `HIGH TIDAL VOLUME` |
| **T4B** | Thigh largo · `28 / 5 / 6.00 / 0.60 / 40%` | `996 / 987` | `1%` | `9.0` · `9` | `28 / 21 / 26 / 0.0` | `100 / 246` | **`27 / 7.50`** | `78 / 79` | `HIGH TIDAL VOLUME` |
| **T6A** | SDRA pasivo (`C 28, R 10, Qs 32%, Vd 40%`) · `28/5/4.5/0.6/80%` | `571 /` **`570`** | `0%` | `6.7` · `12` | `28 / 25 / 25 / 0.1` | `100 / 346` | **`47 / 7.34`** | `97 /` **`70`** | Ninguna |
| **T6B** | SDRA + Espontáneo (`RR 18, Pmus 8`) · `28/5/4.5/0.6/80%` | `877 /` **`588`** | **`33%` *(bug)*** | `6.9` · `12` | `28 / 26 / 25 / 0.1` | `100 / 346` | **`46 / 7.36`** | `96 / 70` | *Falsa fuga 290 mL* |
| **T7** | **EPOC severo** (`C 75, R 22, Vd 45%, trap 75%`) · `28/5/4.5/0.6/40%` | `263 /` **`209`** | `20%` *(bug)* | **`2.5`** · `12` | `28 / 29 / 25 /` **`21.3`** | `99 / 143` | **`110 / 6.90`** | `107 /` **`66`** | `HIGH: LOW MINUTE VOL` |

---

## 6. Reglas Empíricas Consolidadas de Todas las Combinaciones APRV

| Si modificas... | Efecto verificado en los simuladores | Riesgo oculto que debes vigilar |
| :--- | :--- | :--- |
| **↑ P-high** (`25→32–35`) | ↑ `Pmean`, ↑ `Vrel` (`+17–30%`), ↓ `PaCO₂`, ↑ `PL`, ↑ Poder Mecánico (`+43%`), ↓ `MAP` (`79→75`) | Sobredistensión ventral (Zona 1 de West → ↑ espacio muerto `VD/VT`), barotrauma y caída del retorno venoso. |
| **↓ T-low** (`0.60→0.30–0.35 s`) | ↑ `% PEF` (`46%→64%`), ↑ `Auto-PEEP` (`0.5→9.0` en SMV; `4→5` en RTMaven), ↓ `Vrel` (`-27 a -31%`), ↑ `PaCO₂` (`21→25`) | Si baja demasiado (`> 75% PEF`), hipoventilación e hipercapnia severa. |
| **↑ T-low** (`0.50→1.10 s`) | ↓ `% PEF` (`46%→19%`), **pérdida de Auto-PEEP**, ↑↑ `Vrel` (`623→964 mL`), ↓ `Pmean` (`23→20.6`) | **Atelectrauma** (colapso y reapertura alveolar cíclica) + **volutrauma** (`Vrel > 12–18 mL/kg`). |
| **↓ P-low** (`5–8→0 cmH₂O`) | ↑ gradiente espiratorio (`PEF`), ↑ `Vrel` (`987→1202 mL`), ↓ `PaCO₂` (`21→18`) | En TCAV siempre `P-low = 0` para no frenar el flujo; la presión teleespiratoria la controla `T-low`, no `P-low`. |
| **↓ T-high** (`6.0→3.0 s`) | ↑ frecuencia de liberaciones (`9→14–17 /min`), ↑ `VE` (`9→14 L/m`), ↓ `PaCO₂` (`27→20`), ↑ Poder Mecánico (`22→45 J/m`) | Menor tiempo de reclutamiento sostenido (`%T-high` baja de `91%→83%`). |
| **↑ Esfuerzo (`Pmus 15`) en SDRA** | `Paw` sigue en `26 cmH₂O`, pero **`PL,max` oculta salta a `33.4 cmH₂O`** y aparece **Pendelluft** | **P-SILI oculto:** el monitor parece "seguro" (`Paw 26`) mientras el pulmón sufre estiramiento letal. |
| **APRV en EPOC (`R 22, C 75`)** | `End flow` sube a `84%`, `Auto-PEEP` explota a `21–23 cmH₂O`, `Vrel` colapsa a `200 mL`, **`PaCO₂ 110 / pH 6.90 / MAP 66`** | **Contraindicación clásica de APRV:** atrapamiento aéreo catastrófico, acidosis respiratoria letal y choque obstructivo. |
