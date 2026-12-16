# 00. Matriz Comparativa Global de los 8 Ecosistemas (9 Simuladores Web/App + Planillas)

Esta tabla sintetiza la ingeniería inversa completa de las **8 plataformas de ventilación mecánica** exploradas (`xLung`, `RTMaven`, `SMV Vento`, `Ben Fabry`, `ICU 360 Ventilator OS`, `Vanderbilt CANVENT / SAVE-ME`, `VentEducation / VentSim`, `TracingsMD` y **`Open Vent Sim v3.12`**).

---

## 1. Comparación Técnica y Funcional Global

| Simulador | URL | Motor Físico | Modos (# y lista) | Presets / Escenarios | Curvas y Bucles | Gasometría / Ácido-Base | Hemodinámica | Diferenciador Único |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. xLung Live / Classic** | `trainer.xlung.net/xlung/demo` | Servidor RC + Berggren Shunt + Davenport | **4**: `VCV`, `PCV`, `PSV`, `CPAP` | 11 perfiles + 5 asincronías | `Paw`, `Palv`, `Pmus`, `Flow`, `Vol` (zonas seguras), `Capno` *(sin bucles)* | Completa (`pH, PaCO₂, HCO₃⁻, BE, PaO₂, SaO₂, P/F, EtCO₂`) + **Nomograma Davenport** | FC reactiva | **6 altitudes**, **7 estados metabólicos**, **Supino/Prono**, respuesta PEEP, **Xpharma (Cisatracurio)** |
| **2. RTMaven** | `sim.rtmaven.com` | RC + $R_{\text{exp}}$ impuesta + $C_{\text{cw}}$ + EFL + EIT | **6**: `VC`, `PC`, `PRVC`, `PS`, `PAV`, `APRV` | 6 presets + **14 escenarios** (Asinc., Pes, EIT) | `Paw`, `Flow`, `Vol`, **`Pes`, `PL`**, cargas Elást/Res, **`Pmus`** *(sin bucles; usa EIT)* | No (enfoque puro en mecánica y sincronía) | Oscilaciones cardíacas en Pes | **EIT de 8 regiones + Pendelluft + PEEP trial**, **Reverse Triggering**, **Espiración activa ($\Delta P_{\text{ga}}$)**, **Stress Index**, **AOP**, **R/I ratio** |
| **3A. SMV Vento** | `smvventsim-kuycscfm.manus.space` | 50 Hz RC + Sigmoide P–V + Poder Mecánico | **6**: `VCV`, `PCV`, `PSV`, `ASV`, `APRV`, `SIMV` | 3 presets + **9 disincronías** | 6 curvas (`Paw, Flow, Vol, Pmus, Pes, PL`) + **Maniobra P–V cuasiestática** | No | No | **Libro contable de Poder Mecánico en 5 componentes** (`Estát, Tidal, Res, Esp, PL`) + cursor de **histéresis P–V (`LIP`/`UIP`/`ΔV`)** + `Export CSV` |
| **3B. Ben Fabry** | `fabrylab.github.io/Bronchoscopy/` | Resistencia no lineal de TET + broncoscopio + PID | **2**: `PC` (espont.), `VC` | Manual | `Paw`, **`Ptraqueal`**, `Pmus`, `Flow`, `Vol` | No | No | Física exacta de **diámetro interno TET (6–10 mm) + broncoscopio (3.7–6 mm)**, válvula PEEP y ganancia integral PID |
| **4. ICU 360 Ventilator OS** | `icu360.in/tools/ventilator-os` | **5 lóbulos regionales** + $C_L$ y $C_{\text{cw}}$ en serie | **2**: `VC-A/C`, `PC-A/C` | 3 casos + 5 escenarios regionales | `Paw`, `-Pmus`, `Flow`, `Vol` + **Bucles P–V y F–V** + **Pulmón 2D/3D** | Direccional (`PaCO₂, PaO₂, SpO₂, pH, P/F, VD/VT, Shunt`) | No | **Aireación independiente por cada uno de los 5 lóbulos**, neumotórax derecho / intubación selectiva, *scrubbing* de `5 ms` |
| **5. Vanderbilt CANVENT** | `math.vanderbilt.edu/.../CANVENT` | Excel VBA no lineal ($\Delta t=0.01\text{ s}$) + cardiovascular | **2**: `VCV`, `PCV` | **100 pacientes** (5 arquetipos) | Flujo (hoja visible) + 5 series internas | Completa (`pH, PaCO₂, PaO₂, HCO₃⁻, SpO₂, SvO₂`) | **CO, MAP, $S_{\bar{v}}\text{O}_2$, Bolo de Fluidos** | **Acoplamiento cardiopulmonar completo** (hipotensión por PEEP/Auto-PEEP corregible con fluidos) + $R_{\text{exp}} > R_{\text{insp}}$ |
| **6. VentEducation (VentSim)** | `venteducation.com/#/` | RC unicompartimental + Shunt + fugas orificio | **14**: `VC-AC`, `PC-AC`, `Adaptive PC`, `SIMV-VC/PC`, `PSV`, `APRV`, `HFOV`, `ASV`, `Neural`, `PAV`, `CPAP`, `Bilevel`, `VAPS` | **16 presets** + **15 escenarios** + 45 lecciones | `Paw`, `Pes`, `Flow`, `Vol` + **Bucles P–V y F–V** | Completa + sparklines (`SpO₂, EtCO₂, pH, PaO₂, PaCO₂`) | `HR`, `NIBP`, `MAP` | **Máxima amplitud de modos (14, incl. VNI y HFOV)** + perturbaciones (`Secreciones`, `Fuga %`, `Desconexión`, `Broncodilatador`) |
| **7. TracingsMD** | `tracingsmd.com/ventilator/simulator/` | **Kitware Pulse 4.3.2 (50 Hz)** fisiología cuerpo entero | **3**: `VC-CMV`, `PC-CMV`, `PC (VT target)` | 6 presets + eventos en vivo + 5 casos | `Paw`, `Flow`, `Vol` + **Alvéolo dinámico** + **Bucles P–V/F–V** + tendencias | **ABG con demora 30s** (`Lactato, BE, A-a, P/F, Pa-Et`) + Live ABG | `HR`, `MAP`, `SpO₂` (barorreflejo real) | **Fast-forward (`+2/+5/+10 min`)**, cinética real $\text{CO}_2$ (20m) vs $\text{O}_2$ (5m), volumen pulmonar absoluto (CRF) |
| **8. Open Vent Sim v3.12 (MIT)** | `github.com/fedebarra/open-vent-sim` | **200 Hz determinista** + Starling EFL + EIT 8 cortes + **Riley 3 comp. (Cipulli 2026)** | **9** (4 entornos: Anestesia, UCI Inv, VNI, Alto Flujo): `VC`, `PC`, `PRVC`, `PS`, `SIMV`, `CPAP`, `PAV+`, **`NEURO (EAdi)`**, **`AF (HFNC)`** | 8 pulmones + 8 cuadros aditivos + **RAMIC-I** + 9 casos publicados | `Paw, Flow, Vol, Palv, Pmus, Pes, PL, EAdi, ECG esofágico` + **Bucles P–V/F–V** + **EIT** | Completa + **Bohr–Enghoff**, **VR**, **COHb/MetHb**, **NO inh.**, **apnea segura**, **ROX** | `HR`, `MAP`, `CO`, acoplamiento en reclutamiento `60 s` | **Código abierto MIT**; **4 máquinas en 1** (Anestesia/UCI/VNI/HFNC), **NAVA con colocación catéter ECG**, **racimos RAMIC-I**, **consola aula LAN** |

---

## 2. Mapa de Cobertura de Modos por Simulador

| Modo Ventilatorio | xLung | RTMaven | SMV Vento | Fabry | ICU 360 | CANVENT | VentSim | TracingsMD | **Open Vent Sim** | **Nuestro Sim v2** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **VCV (A/C Volumen)** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **PCV (A/C Presión)** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **PRVC / Adaptive PC** | — | ✅ | — | — | — | — | ✅ | ✅ | ✅ | ✅ |
| **PSV (Soporte de Presión)** | ✅ | ✅ | ✅ | — | — | — | ✅ | — | ✅ | ✅ |
| **CPAP** | ✅ | ✅ *(PS=0)* | — | — | — | — | ✅ | — | ✅ | ✅ |
| **APRV** | — | ✅ | ✅ | — | — | — | ✅ | — | — | ✅ |
| **SIMV (VC / PC)** | — | — | ✅ | — | — | — | ✅ | — | ✅ | *(Documentado)* |
| **PAV+ / NAVA (EAdi)** | — | ✅ *(PAV)* | — | — | — | — | ✅ | — | ✅ *(PAV+ & NEURO)* | *(Documentado)* |
| **ASV / HFOV / VNI / HFNC** | — | — | ✅ *(ASV)* | — | — | — | ✅ *(ASV/HFOV/VNI)* | — | ✅ *(VNI + HFNC + Anestesia)* | *(Documentado)* |

---

## 3. Guía Rápida: ¿Qué Simulador Usar según el Objetivo de Aprendizaje?

1. **Intercambio gaseoso, gasometría, Davenport, altitud, prono y farmaco-bloqueo**: **xLung** (y nuestro simulador v2).
2. **Presión esofágica ($P_{\text{es}}/P_L$), EIT, Stress Index, Reverse Triggering y espiración activa**: **RTMaven** y **Open Vent Sim**.
3. **Poder Mecánico desglosado en 5 componentes y curva P–V cuasiestática con histéresis**: **SMV Vento** (y nuestro simulador v2).
4. **Mecánica lobar heterogénea, neumotórax e intubación selectiva**: **ICU 360 Ventilator OS**.
5. **Impacto hemodinámico de PEEP/Auto-PEEP sobre Gasto Cardíaco, MAP y fluidos**: **Vanderbilt CANVENT** (y nuestro simulador v2).
6. **Catálogo completo de modos (14, incluyendo VNI/HFOV) y fallas/fugas/secreciones**: **VentEducation / VentSim**.
7. **Cinética real de equilibrio de gases en minutos (20 min $\text{CO}_2$ vs. 5 min $\text{O}_2$)**: **TracingsMD (Kitware Pulse)**.
8. **Código abierto completo (MIT), Anestesia + UCI + VNI + Alto Flujo (ROX), NAVA/EAdi con catéter ECG, espacio muerto de Cipulli 2026 y enseñanza en aula LAN**: **Open Vent Sim (`fedebarra/open-vent-sim`)**.
