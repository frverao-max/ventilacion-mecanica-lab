# 09. Ingeniería Inversa de Código Fuente: Open Vent Sim (`fedebarra/open-vent-sim`)

- **Repositorio analizado**: `https://github.com/fedebarra/open-vent-sim` (versión **3.12.0**, licencia **MIT**, artículo científico: *Advances in Simulation* 2026, `doi:10.1186/s41077-026-00467-2`).
- **Tipo de extracción**: Inspección directa del **código fuente completo en TypeScript** (`motore.ts`, `fisica.ts`, `scambio.ts`, `parametri.ts`, `quadri.ts`, `prvc.ts`, `eadi.ts`, `asincronie.ts`, `eit.ts`, `remote/scenari.ts`, `docs/confronto-rtmaven.md` y `docs/spazio-morto.md`).
- **Fortaleza distintiva**: Es el simulador **open-source más completo del ecosistema**: combina **4 entornos clínicos** (Anestesia + circuito cerrado, UCI Invasiva, VNI con fugas reales y Alto Flujo Nasal con índice ROX), motor determinista a **200 Hz** validado contra RTMaven, **NAVA/NEURO con colocación real de catéter EAdi por 4 derivaciones ECG esofágicas**, **EIT 8 cortes**, intercambio gaseoso de **3 compartimentos de Riley + Cipulli 2026**, **racimos de asincronías del dataset real RAMIC-I (155 pacientes UCI)** y consola de instructor multi-dispositivo en LAN sin internet.

---

## 1. Los 4 Entornos Clínicos y 9 Modos (`parametri.ts`)

| Entorno (`Ambiente`) | Modos habilitados (`MODALITA_PER_AMBIENTE`) | Particularidades físicas y clínicas |
| :--- | :--- | :--- |
| **`anestesia`** | `VC`, `PC`, `PS` + selector **`manuale` (bolsa)** | Circuito semicerrado con vaporizadores (`Iso`, `Sevo`, `Des`, `N₂O`), `FGF`, `MAC` objetivo, consumo de **cal sodada** ($\uparrow \text{FiCO}_2$ al agotarse) y **válvula APL (`0–70 cmH₂O`)** |
| **`invasiva`** | `VC`, `PC`, `PRVC`, `PS`, `SIMV`, `CPAP`, `PAV`, `NEURO` | Ventilación invasiva UCI completa, `Sigh` (PROTECTION 2021), `A/C` configurable, EIT 8 cortes, maniobras `curva-lenta` (AOP), `rapporto-ri` (Chen 2020) y `reclutamento` (`40 cmH₂O × 60 s`) |
| **`niv`** | `PS`, `CPAP`, `PC`, `NEURO` | Fuga de mascarilla física por orificio ($\propto \sqrt{P_{\text{aw}}}$) y política ante **fuga > 95%** (mascarilla desprendida: continuar / pausa flujo alto / pausa flujo bajo con reinicio automático) |
| **`alto-flusso`** | `AF` (HFNC) | Interfaz `adulto` (`10–60 L/min`, `31/34/37 °C`) o `junior` (`2–25 L/min`, `31/34 °C`), **índice ROX**, consumo de agua, **boca abierta**, y fallas de cánula (`occlusa` 35% flujo, `staccata`, `dislocata` silenciosa) |

---

## 2. Catálogo Exacto de Parámetros y Rangos (`parametri.ts`)

| Clave código | Parámetro | Unidad | Mín | Máx | Paso | Modos / Condición |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `volume` | Volumen corriente ($V_T$) | mL | `50` | `1500` | `10` | `VC`, `SIMV`, `PRVC` |
| `pressureTarget` | Presión inspiratoria sobre PEEP | cmH₂O | `5` | `40` | `1` | `PC`, `SIMV` (y NIV `PC`) |
| `frequency` | Frecuencia respiratoria | rpm | `4` | `60` | `1` | Todos salvo `CPAP`, `PAV`, `NEURO`, `AF` |
| `peep` | PEEP | cmH₂O | `0` | `30` | `1` | Anestesia mec. + UCI inv./VNI |
| `fio2` | $\text{FiO}_2$ | % | `21` | `100` | `5` | Todos los entornos |
| `psLevel` | Presión de soporte (PS) | cmH₂O | `0` | `40` | `1` | `PS`, `SIMV`, respaldo en `NEURO` |
| `triggerFlow` | Trigger por flujo | L/min | `0.5` | `10.0` | `0.1` | Todos asistidos / espontáneos |
| `inspiratoryPausePercent` | Pausa inspiratoria | % de $T_i$ | `0` | `30` | `1` | `VC`, `SIMV` |
| `inspiratoryRiseTimeSeconds` | Tiempo de subida (Rise time) | s | `0.00` | `0.40` | `0.05` | `PC`, `PRVC`, `PS`, `SIMV`, `NEURO` |
| `flowCycleOffPercent` | Ciclado por flujo | % pico | `5` | `70` | `5` | `PS`, `SIMV`, `PAV`, `NEURO` |
| `formaFlusso` | Onda de flujo en VC | enum | `0` | `1` | `1` | `0 = cuadrada` (requerida para Stress Index), `1 = desacelerante` (2× flujo medio a 0) |
| `triggerControllata` | Interruptor Asistida–Controlada (A/C) | bool | `0` | `1` | `1` | Abre/cierra trigger en `VC`, `PC`, `PRVC` |
| `sighRate` / `sighPressure` | Suspiros (PROTECTION Trial) | /min · cmH₂O | `0` / `25` | `2` / `45` | `1` | UCI invasiva controlada |
| `pavSupporto` | Porcentaje de soporte `PAV+` | % | `5` | `95` | `5` | `PAV` invasivo |
| `livelloNeuro` / `triggerEAdi` | Ganancia NAVA / Trigger neural | cmH₂O/µV · µV | `0` / `0.1` | `15` / `2.0` | `0.1` | `NEURO` (solo si catéter EAdi montado) |
| `backupPressure` / `backupFrequency` | Respaldo de apnea | cmH₂O · rpm | `5` / `5` | `40` / `30` | `1` | `PS`, `CPAP`, `PAV`, `NEURO` |
| `fgf` / `apl` / `targetMac` | Flujo gas fresco / Válvula APL / MAC | L/m · cmH₂O · MAC | `0` / `0` / `0.1` | `60` / `70` / `3.0` | `0.5` / `5` / `0.1` | Anestesia y Alto Flujo |

---

## 3. Presets Pulmonares (8) + Cuadros Sumables de Pared y Esfuerzo (8)

### 3.1 Los 8 Presets de Fisiología Pulmonar (`fisica.ts`)
| Preset | $C_{\text{rs}}$ (mL/cmH₂O) | $C_{\text{cw}}$ (pared) | Reclutabilidad | $R_{\text{aw}}$ | EFL (`limitazione`) | Secreciones | Drive (FR · Intens.) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`normale`** | `60` | `175` | `0.15` | `8` | `0` | `0` | `14 · 0.7` |
| **`bpco` (EPOC)** | `70` | `175` | `0.00` | `20` | `0.7` | `0.3` | `22 · 0.2` |
| **`ards` (SDRA)** | `30` | `120` | `0.50` | `12` | `0` | `0` | `25 · 0.5` |
| **`covid`** | `35` | `130` | `0.35` | `10` | `0` | `0` | `28 · 0.6` |
| **`anafilassi`** | `40` | `175` | `0.10` | `25` | `0.4` | `0` | `28 · 0.7` |
| **`edema-polmonare`** | `30` | `150` | `0.50` | `15` | `0` | `0` | `26 · 0.4` |
| **`polmonite`** | `35` | `175` | `0.20` | `14` | `0` | `0.6` | `24 · 0.3` |
| **`fibroscopia`** | `40` | `175` | `0.10` | `35` | `0` | `0` | `10 · 0.8` *(+freno esp. 0.5)* |

### 3.2 Los 8 Cuadros Aditivos de Mecánica (`quadri.ts`)
Se **suman** encima de cualquier pulmón (p. ej., `ARDS + obesita`):
1. **`obesita`**: $C_{\text{cw}} = 70$, $P_{\text{es,basal}} = 16$, AOP (`aperturaVie`) $= 9\text{ cmH}_2\text{O}$ (Chen 2018).
2. **`addome-teso` (Hipertensión abdominal)**: $C_{\text{cw}} = 45$, $P_{\text{es,basal}} = 18$.
3. **`chiusura-vie` (Cierre de vía aérea)**: AOP $= 12\text{ cmH}_2\text{O}$ (bajo 12 el pulmón queda aislado).
4. **`sforzo-vigoroso` (Riesgo P-SILI)**: FR `28`, intensidad `1.0`, subida `0.35 s`, meseta `0.05 s`, descenso `0.35 s` ($P_{0.1} > 4$).
5. **`respiro-irregolare`**: variabilidad gaussiana determinista `0.8` en amplitud, duración e instante.
6. **`oscillazioni-cardiache`**: `0.6` (causa autodisparo con trigger a `1 L/min`).
7. **`grugnito` (Quejido / freno glótico espiratorio)**: `sforzoEspiratorio = 0.7`.
8. **`espirio-attivo` (Músculos abdominales)**: `espirioAttivo = 0.7` ($P_{\text{mus}}$ negativa al final de la espiración).

---

## 4. Ecuaciones Exactas y Modelos Únicos Extraídos del Código

1. **Regulador PRVC real (`prvc.ts`)**:
   - Arranca con ciclo de prueba `PRVC_PROVA = 10 cmH₂O`.
   - En cada ciclo calcula sobre la media de los últimos 3 ciclos del motor:
     $$\Delta P_{\text{corr}} = \text{clamp}\!\left(-3,\; +3,\; \frac{V_{T,\text{obj}} - \bar{V}_{T,\text{erog}}}{C_{\text{rs}}}\right), \qquad P_{\text{next}} = \text{clamp}(5,\; 40,\; P + \Delta P_{\text{corr}})$$
   - Si el paciente hace esfuerzo inspiratorio, $\bar{V}_{T,\text{erog}}$ sube y el PRVC **baja paradójicamente el soporte**, reproduciendo el fenómeno clínico real.
2. **Actividad Eléctrica Diafragmática (`eadi.ts`, modo `NEURO` / NAVA)**:
   $$\text{EAdi}(t) = \text{EAdi}_{\text{tónica}} + \frac{P_{\text{mus}}^+(t + \delta)}{\text{NME}}, \qquad P_{\text{aw}}(t) = \text{PEEP} + \text{nivel}_{\text{NEURO}} \cdot (\text{EAdi} - \text{EAdi}_{\text{min}})$$
   - Retardo electromecánico $\delta = 60\text{ ms}$, eficiencia neuromecánica $\text{NME} \in [0.1, 3.0]\text{ cmH}_2\text{O}/\mu\text{V}$ (normal `1.0`; debilidad `0.38–0.71`, Doorduin 2018).
   - **Lesión del nervio frénico** ($l \in [0,1]$): los músculos accesorios conservan hasta un `30%` de $P_{\text{mus}}$ (`QUOTA_ACCESSORI = 0.3`), pero $\text{EAdi}$ desaparece.
   - **Posición del catéter esofágico**: `giusto` (ganancia `1.0`, sin ECG), `profondo` (ganancia `0.55` + señal abdominal espiratoria), `superficiale` (ganancia `0.50` + artefacto QRS/P `14 µV`), `staccato` (solo ruido; tras `80 s` en respaldo activa alarma).
3. **Resistor de Starling y No Linealidad P–V (`motore.ts` / `confronto-rtmaven.md`)**:
   - En limitación al flujo espiratorio (EPOC/Asma), usa un **resistor de Starling** con presión crítica $P_{\text{crit}}$: la PEEP externa **reemplaza** a la Auto-PEEP hasta $P_{\text{crit}}$ (regla del 80%) en lugar de sumarse.
   - Curva elástica no lineal $P_{\text{el}}(V) = E_1 V + E_2 V^2$: el **Stress Index** emerge directamente de la curvatura en VC de flujo constante.
   - **Test de oclusión espiratoria** (Bertoni 2019): $P_{\text{mus,est}} = 0.75 \cdot |\Delta P_{\text{occ}}|$, más **Flow Index** (Albani 2021) y **P0.1** (Telias 2018).
4. **Intercambio Gaseoso de 3 Compartimentos de Riley + Espacio Muerto de Cipulli 2026 (`scambio.ts`)**:
   - Acoplado a 8 cortes EIT (cortes cerrados = shunt, sobredistendidos = espacio muerto) + **vasoconstricción hipóxica (HPV)** en dos fases (rápida/lenta), inhibida por MAC de anestésicos o vasodilatadores y modulada por NO inhalado (`20 ppm`).
   - **Efecto del shunt sobre $\text{CO}_2$**:
     $$P_a\text{CO}_2 = P_A\text{CO}_2 + Q_s\cdot(P_{\bar{v}}\text{CO}_2 - P_A\text{CO}_2)$$
     Esto reproduce fielmente la **sobreestimación del espacio muerto de Bohr–Enghoff** cuando $Q_s/Q_t > 40\%$ (`+0.081` a 40%, `+0.159` a 60% de shunt).
   - **Espacio muerto negativo ($\text{EtCO}_2 > P_a\text{CO}_2$)**: en obstrucción con $\text{PEEP}_i > 2$, los alvéolos atrapados vacían gas a $P_{\bar{v}}\text{CO}_2$ al final de la espiración (fracción $(\text{PEEP}_i - 2)/14$ hasta `0.85`).
   - **Fowler dependiente de PEEP**: el espacio muerto anatómico crece `+0.045 mL/kg` por cada cmH₂O sobre PEEP 5 (`~3 mL/cmH₂O` en 70 kg; Johns 2006 / Tusman 2019).
   - **Índices completos**: $V_D/V_T$ alveolare $(P_a\text{CO}_2 - \text{EtCO}_2)/P_a\text{CO}_2$, fisiológico $(P_a\text{CO}_2 - P_E\text{CO}_2)/P_a\text{CO}_2$, **Ventilatory Ratio** $\text{VR} = \frac{\dot{V}_E \cdot P_a\text{CO}_2}{100 \cdot \text{kg} \cdot 37.5}$, **$\dot{V}_E$ estandarizada** $= \dot{V}_E \cdot P_a\text{CO}_2 / 40$, $\text{COHb}$, $\text{MetHb}$, lactato y **minutos de apnea segura hasta $\text{SpO}_2 = 90\%$**.

---

## 5. Validación Empírica Publicada en el Propio Repositorio

| Caso de validación (`docs/spazio-morto.md` & `confronto-rtmaven.md`) | Programación | Referencia publicada | Resultado Open Vent Sim |
| :--- | :--- | :--- | :--- |
| **Cipulli 2026 Caso 1 (ARDS H1N1)** | VC, $V_T$ 480, FR 24, PEEP 12, $\text{FiO}_2$ 65% | $P_a\text{CO}_2$ `48`, $Q_s$ `0.27`, $V_D$ `0.50`, P/F `146` | $P_a\text{CO}_2$ `48.7`, $Q_s$ `0.27`, $V_D$ `0.50`, P/F `129` |
| **Cipulli 2026 Caso 2 (ARDS Pneumococo)** | VC, $V_T$ 380, FR 28, PEEP 14, $\text{FiO}_2$ 100% | $P_a\text{CO}_2$ `57`, $Q_s$ `0.42`, $V_D$ `0.56` | $P_a\text{CO}_2$ `58.4`, $Q_s$ `0.42`, $V_D$ `0.56` (real `0.52`) |
| **Cipulli 2026 Caso 3 (Asma grave)** | VC, $V_T$ 650, FR 8, $\text{PEEP}_i$ 14, $\text{EtCO}_2$ 63 | $P_a\text{CO}_2$ `57`, $V_D$ **`-0.10`** *(negativo)* | $P_a\text{CO}_2$ `57.2`, $V_D$ **`-0.10`** |
| **Cipulli 2026 Caso 4 (COVID PEEP `18→10`)** | VC, $V_T$ 480, FR 18, $\text{FiO}_2$ 55%, PEEP `18→10` | $P_{\text{plat}}$ `30→18`, $C_{\text{rs}}$ `40→69`, $P_a\text{CO}_2$ `46→43` | $P_{\text{plat}}$ `30→18.1`, $C_{\text{rs}}$ `40→59`, $P_a\text{CO}_2$ `45.9→42.8` |
| **Validación cruzada vs. RTMaven** | PC, PC $T_i$ corto, PS 10, PS 5, PAV+, VC | RTMaven referencia | $V_T$ dentro de `1–2%`; $P_{\text{pico}}/P_{\text{plat}}$ dentro de `0.5 cmH₂O` |
